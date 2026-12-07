// Cloudflare Worker: serves the static app and a small API for user accounts
// and the shared word list. Passwords are never stored or compared in
// plaintext — only their PBKDF2 hash ever touches the database — and the
// legacy single ADMIN_PASSWORD Worker secret is used exactly once, to
// bootstrap the first "admin" account into the users table.

import { sendEmail, templates, emailSettings } from "./email.js";
import { handleSupport } from "./support.js";
import { handleBilling, closeBillingForUser } from "./billing.js";
import KoalaCore from "../public/js/koala-core.js";
import TypingCore from "../public/js/typing-core.js";
import { handleHouse, houseRowKey, houseRowKeys, houseGate } from "./house.js";
import { handleUsage } from "./usage.js";
import { handleTyping } from "./typing.js";
import { handleTrial, runTrialJobs, startWantedTrial } from "./trial.js";
import { handlePhoto, photoPlan, takePhoto } from "./photo.js";
import { handleNaplan, isNaplanRoute } from "./naplan.js";
import { naplanWeek } from "./naplan-progress.js";

const SESSION_COOKIE = "ywp_session";
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const MAX_WORDS_PER_REQUEST = 200;
const MAX_FIELD_LENGTH = 2000;
const MAX_PROGRESS_JSON_LENGTH = 500000;
const PBKDF2_ITERATIONS = 100000;
const ADMIN_BOOTSTRAP_USERNAME = "admin";

// Builds the same report the browser sends, from the progress copy saved on the
// server (accounts that sync progress), for the last 7 days in the user's own time zone.
function reportFromProgress(progress, tzOffset, lang) {
  const ko = lang === "ko";
  const day = 86400000;
  const keyOf = (ms) => new Date(ms + tzOffset * 60000).toISOString().slice(0, 10);
  const today = Date.now();
  const modeDefs = [["quiz", ko ? "퀴즈" : "Quiz"], ["spelling", ko ? "스펠링" : "Spelling"], ["typing", ko ? "타이핑 게임" : "Typing Game"], ["tt", ko ? "구구단" : "Times Table"], ["flash", ko ? "플래시카드" : "Flashcards"]];
  const daily = (progress && progress.daily) || {};
  const perMode = {};
  modeDefs.forEach(([m]) => (perMode[m] = [0, 0]));
  const series = [];
  let activeDays = 0, correct = 0, total = 0;
  for (let i = 6; i >= 0; i--) {
    const ms = today - i * day;
    const rec = daily[keyOf(ms)] || {};
    let c = 0, t = 0;
    modeDefs.forEach(([m]) => { if (rec[m]) { c += rec[m][0]; t += rec[m][1]; perMode[m][0] += rec[m][0]; perMode[m][1] += rec[m][1]; } });
    correct += c; total += t; if (t) activeDays++;
    series.push({ l: new Date(ms + tzOffset * 60000).toLocaleDateString(ko ? "ko-KR" : "en-AU", { weekday: "narrow", timeZone: "UTC" }), c, t });
  }
  const fmt = (ms) => new Date(ms + tzOffset * 60000).toLocaleDateString(ko ? "ko-KR" : "en-AU", { day: "numeric", month: "short", timeZone: "UTC" });
  const stages = [0, 0, 0, 0, 0];
  Object.values((progress && progress.srs) || {}).forEach((e) => { const b = Math.min(5, Math.max(1, (e && e.box) || 1)); stages[b - 1]++; });
  const tricky = Object.entries((progress && progress.wordStats) || {})
    .filter(([k, v]) => !/^\d+x\d+$/.test(k) && v && v.incorrect > 0 && v.incorrect >= v.correct)
    .sort((a, b) => b[1].incorrect - a[1].incorrect).slice(0, 6).map(([k]) => k);
  const tips = [];
  if (!activeDays) tips.push(ko ? "이 기간에는 학습 기록이 없어요. 저녁 식사 후 5분부터 시작해 보세요." : "No practice this week. Five minutes after dinner is a great place to start.");
  else if (activeDays < 4) tips.push(ko ? `7일 중 ${activeDays}일 학습했어요. 매일 조금씩이 효과적이에요.` : `Practised ${activeDays} of 7 days. Short daily sessions work best.`);
  else tips.push(ko ? `7일 중 ${activeDays}일 학습했어요. 좋은 습관이에요!` : `Practised ${activeDays} of 7 days — a great routine!`);
  return {
    lang: ko ? "ko" : "en", range: `${fmt(today - 6 * day)} – ${fmt(today)}`,
    days: 7, activeDays, answers: total, pct: total ? Math.round((correct / total) * 100) : null,
    streak: (progress && progress.streak && progress.streak.count) || 0, known: stages[2] + stages[3] + stages[4],
    modes: modeDefs.map(([m, name]) => ({ name, c: perMode[m][0], t: perMode[m][1] })).filter((x) => x.t > 0),
    series, stages, tricky, tips,
    typing: TypingCore.weekTyping(progress && progress.typingLog, today, 7),
  };
}

// Every child's report for an account with 2+ children. `override` lets the
// browser-supplied report stand in for one slot (the child currently open on
// the device, whose latest progress may not have reached the server yet).
async function childrenReports(env, userId, tzOffset, lang, override) {
  let profiles = [];
  try {
    const row = await env.DB.prepare("SELECT progress_json FROM user_progress WHERE account_key = ?").bind(`${userId}:profiles`).first();
    if (row) profiles = cleanProfiles((JSON.parse(row.progress_json) || {}).profiles);
  } catch (e) { return []; }
  if (profiles.length < 2) return [];
  const out = [];
  for (const p of profiles) {
    if (override && override.slot === p.slot) { override.report.naplan = await naplanWeek(env, userId, p.slot); out.push({ name: p.name, avatar: p.avatar, report: override.report }); continue; }
    let progress = null;
    try {
      const row = await env.DB.prepare("SELECT progress_json FROM user_progress WHERE account_key = ?").bind(p.slot === 0 ? userId : `${userId}:p${p.slot}`).first();
      if (row) progress = JSON.parse(row.progress_json);
    } catch (e) { /* treated as no activity */ }
    const rep = reportFromProgress(progress, tzOffset, lang);
    rep.naplan = await naplanWeek(env, userId, p.slot); // NAPLAN Prep one line (Phase 6)
    out.push({ name: p.name, avatar: p.avatar, report: rep });
  }
  return out;
}

async function sendWeeklyReports(env) {
  let rows;
  try {
    rows = (await env.DB.prepare(
      `SELECT p.user_id, p.tz_offset, p.lang, p.last_sent_at, u.username, u.email, u.email_verified_at, u.role
       FROM weekly_report_prefs p JOIN users u ON u.id = p.user_id WHERE p.enabled = 1`
    ).all()).results || [];
  } catch (e) {
    return;
  }
  for (const r of rows) {
    if (!r.email || (!r.email_verified_at && r.role !== "admin")) continue;
    if (r.last_sent_at && Date.now() - r.last_sent_at < 5 * 86400000) continue;
    let progress = null;
    try {
      const row = await env.DB.prepare("SELECT progress_json FROM user_progress WHERE account_key = ?").bind(r.user_id).first();
      if (row) progress = JSON.parse(row.progress_json);
    } catch (e) { /* send an empty-week report rather than nothing */ }
    const report = reportFromProgress(progress, Number(r.tz_offset) || 0, r.lang);
    report.naplan = await naplanWeek(env, r.user_id, 0);
    const kids = await childrenReports(env, r.user_id, Number(r.tz_offset) || 0, r.lang, null);
    if (kids.length > 1) report.children = kids;
    const sent = await sendEmail(env, { to: r.email, kind: "weekly_report_auto", ...templates.weeklyReport(report, r.username) });
    if (sent.ok) {
      try { await env.DB.prepare("UPDATE weekly_report_prefs SET last_sent_at = ? WHERE user_id = ?").bind(Date.now(), r.user_id).run(); } catch (e) { /* ignore */ }
    }
  }
}

// One account's report for the trial emails (worker/trial.js), the same shape as the weekly report.
async function trialReportFor(env, userId, lang) {
  let progress = null, tz = 660;
  try {
    const p = await env.DB.prepare("SELECT tz_offset FROM weekly_report_prefs WHERE user_id = ?").bind(userId).first();
    if (p && Number.isFinite(Number(p.tz_offset))) tz = Number(p.tz_offset);
    const row = await env.DB.prepare("SELECT progress_json FROM user_progress WHERE account_key = ?").bind(userId).first();
    if (row) progress = JSON.parse(row.progress_json);
  } catch (e) { /* an empty-week report rather than nothing */ }
  const report = reportFromProgress(progress, tz, lang);
  report.naplan = await naplanWeek(env, userId, 0);
  const kids = await childrenReports(env, userId, tz, lang, null);
  if (kids.length > 1) report.children = kids;
  return report;
}

export default {
  async scheduled(event, env, ctx) {
    // Daily (22:00 UTC = 9am in Sydney): free-trial report + reminders. Mondays 00:00 UTC: weekly reports.
    if (event.cron === "0 22 * * *") ctx.waitUntil(runTrialJobs(env, { sendEmail, templates, reportFor: (id, lang) => trialReportFor(env, id, lang) }));
    else ctx.waitUntil(sendWeeklyReports(env));
  },
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) return handleApi(request, env, url);
    if (url.pathname === "/house" || url.pathname.startsWith("/house/")) return houseGate(request, env, url, getSessionUser);
    return env.ASSETS.fetch(request);
  },
};

/* ---------- helpers ---------- */

// Which user_progress row a request means: profile 0 (the default) is the
// account's own row exactly as before; ?p=1..3 picks one of the extra children.
/* ---------- Wallet sync safety (Koala House stage 5, A bundle) ----------
   Every saved wallet row has a rev. An app that knows revs (x-app-version >= SYNC_APP_MIN) sends the rev it started
   from; the server writes only if the row is still at that rev (UPDATE ... WHERE rev = ?), otherwise 409 "stale"
   with the server copy so the app can merge and send again. Code from before revs (no x-app-version — e.g. a tab left
   open on v262) is never refused (a refusal makes it resend on every save): the server merges what it sends into the
   saved wallet with KoalaCore.mergeRewards, so moved marks, keys and the other side's keyed coins are never lost.
   An app that knows revs but is older than SYNC_APP_REFRESH gets 409 "upgrade" (reload) — used for later versions.
   sync_stats keeps day/kind counts only (no account, no wallet) for the admin Overview. */
const SYNC_APP_MIN = 263;
const SYNC_APP_REFRESH = 263;
const WALLET_MAX = 100000;
const WALLET_FIT = 80000;
async function syncBump(env, kind) {
  try {
    await env.DB.prepare("INSERT INTO sync_stats (day, kind, n) VALUES (?, ?, 1) ON CONFLICT(day, kind) DO UPDATE SET n = n + 1")
      .bind(new Date().toISOString().slice(0, 10), kind).run();
  } catch (e) { /* counting must never break saving */ }
}
const appVersionOf = (request) => { const v = Number(request.headers.get("x-app-version")); return Number.isFinite(v) && v > 0 ? Math.floor(v) : 0; };
const parseJson = (t) => { try { return JSON.parse(t); } catch (e) { return null; } };
// Merges a wallet slice an old app sent into the saved one. Returns { slice, merged, coinsDown }.
function serverMergeWallet(saved, incoming) {
  const keep = { koala: saved.koala, streak: saved.streak || {}, badges: saved.badges || {} };
  const before = JSON.stringify(keep);
  const expected = KoalaCore.mergeExpectedCoins(saved.koala, incoming.koala);
  KoalaCore.mergeRewards(keep, { koala: incoming.koala, streak: incoming.streak || {}, badges: incoming.badges || {} });
  return { slice: keep, merged: JSON.stringify(keep) !== before, coinsDown: keep.koala.coins < expected };
}
// Keeps a wallet under the size limit by dropping old keys. Returns how many were dropped.
function fitKoala(holder) { return holder && holder.koala ? KoalaCore.fitWallet(holder, WALLET_FIT) : 0; }
// UPDATE ... WHERE rev = ? (or INSERT when there is no row yet — rev null). Returns the new rev, or null if someone wrote first.
// Rows saved before revs existed are at rev 0 and are updated like any other (not inserted).
async function writeIfRev(env, table, keyCol, key, jsonCol, text, rev, now) {
  if (rev == null) {
    const r = await env.DB.prepare(`INSERT INTO ${table} (${keyCol}, ${jsonCol}, updated_at, rev) VALUES (?, ?, ?, 1) ON CONFLICT(${keyCol}) DO NOTHING`).bind(key, text, now).run();
    return r && r.meta && r.meta.changes ? 1 : null;
  }
  const r = await env.DB.prepare(`UPDATE ${table} SET ${jsonCol} = ?, updated_at = ?, rev = rev + 1 WHERE ${keyCol} = ? AND rev = ?`).bind(text, now, key, rev).run();
  return r && r.meta && r.meta.changes ? rev + 1 : null;
}

function progressKey(session, url) {
  const p = Number(url.searchParams.get("p"));
  return Number.isInteger(p) && p >= 1 && p <= 3 ? `${session.id}:p${p}` : session.id;
}

const PROFILE_AVATARS = ["koala", "kangaroo", "parrot", "turtle", "dolphin", "owl"];
// 1-4 learners, each { slot, name, avatar }. The slot (0-3) is the learner's
// fixed storage row, so removing one child never shifts another child's data.
// Slot 0 always exists. Anything invalid is dropped or defaulted.
function cleanProfiles(list) {
  const seen = new Set();
  const out = [];
  (Array.isArray(list) ? list : []).forEach((p) => {
    const slot = Number(p && p.slot);
    if (!Number.isInteger(slot) || slot < 0 || slot > 3 || seen.has(slot) || out.length >= 4) return;
    seen.add(slot);
    const name = String((p && p.name) || "").replace(/[<>]/g, "").trim().slice(0, 20) || `Child ${slot + 1}`;
    const avatar = PROFILE_AVATARS.includes(p && p.avatar) ? p.avatar : PROFILE_AVATARS[slot % PROFILE_AVATARS.length];
    out.push({ slot, name, avatar });
  });
  if (!seen.has(0)) out.push({ slot: 0, name: "Child 1", avatar: "koala" });
  return out.sort((a, b) => a.slot - b.slot).slice(0, 4);
}

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });
}

function toHex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// Constant-time-ish comparison so a wrong password can't be narrowed down by
// timing the response.
function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function hmac(value, secret) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  return toHex(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value)));
}

function fromHex(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(hex.substr(i * 2, 2), 16);
  return bytes;
}

// PBKDF2-SHA256 with a random 16-byte salt. Returns hex strings so both can
// sit in ordinary TEXT columns. Pass an existing saltHex back in to verify a
// password against a stored hash (same salt in, same hash out iff it matches).
async function hashPassword(password, saltHex) {
  const salt = saltHex ? fromHex(saltHex) : crypto.getRandomValues(new Uint8Array(16));
  const keyMaterial = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, [
    "deriveBits",
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: PBKDF2_ITERATIONS, hash: "SHA-256" },
    keyMaterial,
    256
  );
  return { hash: toHex(bits), salt: toHex(salt) };
}

async function verifyPassword(password, saltHex, expectedHashHex) {
  const { hash } = await hashPassword(password, saltHex);
  return safeEqual(hash, expectedHashHex);
}

// The session cookie carries the user id and role directly (HMAC-signed, so
// it can't be forged or edited client-side) rather than a server-side
// session store — same stateless approach the old admin-only cookie used.
async function makeSessionToken(env, userId, role) {
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const payload = `${userId}.${role}.${expiresAt}`;
  return `${payload}.${await hmac(payload, env.SESSION_SECRET)}`;
}

// Returns { id, role } for a valid session cookie whose account still exists,
// or null — the caller re-reads the user row from the DB when it needs
// anything beyond id/role (e.g. username), since those can't change mid-session.
async function getSessionUser(request, env) {
  const cookies = request.headers.get("cookie") || "";
  const match = cookies.match(new RegExp(`(?:^|;\\s*)${SESSION_COOKIE}=([^;]+)`));
  if (!match) return null;
  const parts = decodeURIComponent(match[1]).split(".");
  if (parts.length !== 4) return null;
  const [userId, role, expiresAt, signature] = parts;
  if (!userId || !role || !expiresAt || !signature) return null;
  if (Number(expiresAt) < Date.now()) return null;
  const payload = `${userId}.${role}.${expiresAt}`;
  if (!safeEqual(signature, await hmac(payload, env.SESSION_SECRET))) return null;
  // The signed cookie proves *who* this is, but the role is re-read from the
  // database on every request: a subscription that just ended (or an admin
  // change) takes effect immediately instead of when the cookie expires, and
  // a closed account's cookie stops working the moment the row is gone.
  const row = await env.DB.prepare("SELECT role FROM users WHERE id = ?").bind(userId).first();
  if (!row) return null;
  return { id: userId, role: row.role };
}

function sessionCookie(token, maxAgeSeconds) {
  return `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAgeSeconds}`;
}

// Password policy: 8+ characters with at least one uppercase letter, one digit
// and one special character. (The frontend shows the same rules; the server
// is the real check.)
function validPassword(password) {
  return (
    typeof password === "string" &&
    password.length >= 8 &&
    password.length <= 200 &&
    /[A-Z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^A-Za-z0-9]/.test(password)
  );
}

function normalizeEmail(email) {
  return typeof email === "string" ? email.trim().toLowerCase() : "";
}

function validEmail(email) {
  return email.length <= 254 && /^[^\s@<>"'`\\]+@[^\s@<>"'`\\]+\.[^\s@<>"'`\\]{2,}$/.test(email);
}

const VERIFY_TTL_MS = 24 * 60 * 60 * 1000;
const RESET_TTL_MS = 30 * 60 * 1000;
const EMAIL_COOLDOWN_MS = 60 * 1000;

// One-time email tokens. The raw token only ever lives in the emailed link;
// the database keeps an HMAC of it, so a leaked table can't be replayed.
async function makeEmailToken(env, userId, kind, ttlMs) {
  const raw = toHex(crypto.getRandomValues(new Uint8Array(32)));
  const now = Date.now();
  await env.DB.prepare("UPDATE email_tokens SET used_at = ? WHERE user_id = ? AND kind = ? AND used_at IS NULL")
    .bind(now, userId, kind)
    .run();
  await env.DB.prepare(
    "INSERT INTO email_tokens (token_hash, user_id, kind, created_at, expires_at) VALUES (?, ?, ?, ?, ?)"
  )
    .bind(await hmac(raw, env.SESSION_SECRET), userId, kind, now, now + ttlMs)
    .run();
  return raw;
}

// Looks up a still-valid, unused token and marks it used. Returns its row or null.
async function consumeEmailToken(env, raw, kind) {
  if (typeof raw !== "string" || !/^[0-9a-f]{64}$/.test(raw)) return null;
  const tokenHash = await hmac(raw, env.SESSION_SECRET);
  const now = Date.now();
  const row = await env.DB.prepare(
    "SELECT * FROM email_tokens WHERE token_hash = ? AND kind = ? AND used_at IS NULL AND expires_at > ?"
  )
    .bind(tokenHash, kind, now)
    .first();
  if (!row) return null;
  await env.DB.prepare("UPDATE email_tokens SET used_at = ? WHERE token_hash = ?").bind(now, tokenHash).run();
  return row;
}

// True if a token of this kind was made for this account in the last minute
// (stops someone using the forms to flood an inbox).
async function recentlyEmailed(env, userId, kind) {
  const row = await env.DB.prepare("SELECT created_at FROM email_tokens WHERE user_id = ? AND kind = ? ORDER BY created_at DESC LIMIT 1")
    .bind(userId, kind)
    .first();
  return !!row && Date.now() - row.created_at < EMAIL_COOLDOWN_MS;
}

async function sendVerificationEmail(env, user, email) {
  const link = `${emailSettings(env).appUrl}/?verify=${await makeEmailToken(env, user.id, "verify", VERIFY_TTL_MS)}`;
  return sendEmail(env, { to: email, kind: "verify", ...templates.verifyEmail(link, user.username) });
}

function publicUser(row) {
  return {
    id: row.id,
    username: row.username,
    role: row.role,
    email: row.email || null,
    emailVerified: !!row.email_verified_at,
  };
}

function genId() {
  return crypto.randomUUID();
}

// A voucher code an admin generates and hands to someone directly (no email
// step) so they can sign up as a paid account. Readable groups, no visually
// ambiguous characters (0/O, 1/I/L) since it may be typed by hand.
function genSpecialCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const group = () =>
    Array.from(crypto.getRandomValues(new Uint8Array(4)))
      .map((b) => chars[b % chars.length])
      .join("");
  return `${group()}-${group()}-${group()}-${group()}`;
}

/* ---------- word shape ---------- */

function rowToWord(row) {
  return {
    id: row.id,
    word: row.word,
    definitionEn: row.definition_en,
    definitionKo: row.definition_ko,
    levelEn: row.level_en,
    levelKo: row.level_ko,
    pos: row.pos || null,
    example: row.example || "",
    noDefinitionEn: !!row.no_definition_en,
    noDefinitionKo: !!row.no_definition_ko,
    source: row.source,
    ownerId: row.owner_id || null,
    createdAt: row.created_at,
  };
}

function text(value) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, MAX_FIELD_LENGTH);
}

// Returns a sanitised word, or null if it isn't usable.
function cleanWord(raw) {
  if (!raw || typeof raw !== "object") return null;
  const word = text(raw.word);
  const id = text(raw.id);
  if (!word || !id) return null;
  return {
    id,
    word,
    definition_en: text(raw.definitionEn),
    definition_ko: text(raw.definitionKo),
    level_en: text(raw.levelEn),
    level_ko: text(raw.levelKo),
    pos: text(raw.pos),
    example: text(raw.example) || "",
    no_definition_en: raw.noDefinitionEn ? 1 : 0,
    no_definition_ko: raw.noDefinitionKo ? 1 : 0,
    source: text(raw.source),
    created_at: Number.isFinite(raw.createdAt) ? raw.createdAt : Date.now(),
  };
}

// A free account may have an upgrade request in flight — null for anyone
// else, or once it's been dismissed.
async function fetchPendingUpgradeRequest(env, userId, role) {
  if (role !== "free") return null;
  const reqRow = await env.DB.prepare(
    "SELECT id, status, code FROM upgrade_requests WHERE user_id = ? AND status != 'dismissed' ORDER BY requested_at DESC LIMIT 1"
  )
    .bind(userId)
    .first();
  return reqRow ? { id: reqRow.id, status: reqRow.status, code: reqRow.code || null } : null;
}

/* ---------- API ---------- */

// Removes an account and everything that belongs to it. A deleted account's
// own private words (owner_id = them) go with it — admin-shared words
// (owner_id NULL) are never touched, since they don't belong to any one
// account. Pending requests go too; a redeemed code's redeemed_by is left
// as-is, a harmless dangling reference kept for the audit trail rather than
// erased. Used by both the admin "delete user" tool and self-service closing.
async function purgeUser(env, userId) {
  await env.DB.batch([
    env.DB.prepare("DELETE FROM shared_words WHERE owner_id = ?").bind(userId),
    env.DB.prepare("DELETE FROM upgrade_requests WHERE user_id = ?").bind(userId),
    env.DB.prepare("DELETE FROM koala_grants WHERE user_id = ?").bind(userId),
    env.DB.prepare("DELETE FROM user_koala WHERE user_id = ?").bind(userId),
    env.DB.prepare("DELETE FROM user_rewards WHERE user_id = ?").bind(userId),
    env.DB.prepare("DELETE FROM user_progress WHERE account_key IN (?, ?, ?, ?, ?)").bind(userId, `${userId}:p1`, `${userId}:p2`, `${userId}:p3`, `${userId}:profiles`),
    env.DB.prepare("DELETE FROM house_saves WHERE account_key IN (?, ?, ?, ?)").bind(...houseRowKeys(userId)), // Koala House saves (S3)
    env.DB.prepare("DELETE FROM email_tokens WHERE user_id = ?").bind(userId),
    env.DB.prepare("DELETE FROM weekly_report_prefs WHERE user_id = ?").bind(userId),
    env.DB.prepare("DELETE FROM typing_scores WHERE user_id = ?").bind(userId),
    env.DB.prepare("DELETE FROM naplan_answers WHERE attempt_id IN (SELECT id FROM naplan_attempts WHERE user_id = ?)").bind(userId), // NAPLAN Prep records
    env.DB.prepare("DELETE FROM naplan_attempts WHERE user_id = ?").bind(userId),
    env.DB.prepare("DELETE FROM naplan_coins WHERE user_id = ?").bind(userId),
    env.DB.prepare("UPDATE naplan_item_flags SET by_user = NULL WHERE by_user = ?").bind(userId), // keep the error report, forget who sent it
    env.DB.prepare("DELETE FROM subscriptions WHERE user_id = ?").bind(userId),
    env.DB.prepare("DELETE FROM support_messages WHERE ticket_id IN (SELECT id FROM support_tickets WHERE user_id = ?)").bind(userId),
    env.DB.prepare("DELETE FROM support_tickets WHERE user_id = ?").bind(userId),
    env.DB.prepare("DELETE FROM customer_notes WHERE user_id = ?").bind(userId),
    env.DB.prepare("DELETE FROM users WHERE id = ?").bind(userId),
  ]);
}

async function handleApi(request, env, url) {
  const route = url.pathname.slice("/api".length);

  // Visitor count for the admin Overview: the app sends this once a day per device (and again after signing in).
  // Before the email gate so an account still confirming its email is counted too. Admin sessions are not counted.
  if (route === "/visit" && request.method === "POST") {
    let body = null;
    try { body = await request.json(); } catch (e) { /* bad body */ }
    const vid = body && typeof body.vid === "string" ? body.vid : "";
    if (!/^[A-Za-z0-9_-]{8,40}$/.test(vid)) return json({ error: "bad_request" }, 400);
    const session = await getSessionUser(request, env);
    if (session && session.role === "admin") return json({ ok: true, counted: false });
    const tz = Math.max(-840, Math.min(840, Math.round(Number(body.tz) || 0)));
    const now = Date.now();
    const day = Math.floor((now - tz * 60000) / 86400000);
    try {
      await env.DB.prepare(
        "INSERT INTO site_visits (day, vid, member) VALUES (?, ?, ?) ON CONFLICT(day, vid) DO UPDATE SET member = MAX(member, excluded.member)"
      ).bind(day, vid, session ? 1 : 0).run();
      // Keep about 13 months; tidy up now and then rather than on every visit.
      if (Math.random() < 0.02) await env.DB.prepare("DELETE FROM site_visits WHERE day < ?").bind(day - 400).run();
    } catch (e) { /* counting must never break the app */ }
    return json({ ok: true, counted: true });
  }

  // A signed-in account whose email is on file but not yet confirmed can only
  // use the /auth/* routes (to confirm, resend, change email, or log out) —
  // nothing else on the site works until the link in the email is opened.
  // Admins and older accounts with no email on file are not affected.
  // /support/* and /announcement stay open too: someone stuck on the
  // confirmation step is exactly who needs to be able to write to us.
  // /billing/* stays open too: a new Premium sign-up pays before confirming the email.
  if (!route.startsWith("/auth/") && !route.startsWith("/support/") && !route.startsWith("/billing/") && route !== "/announcement") {
    const gateSession = await getSessionUser(request, env);
    if (gateSession && gateSession.role !== "admin") {
      const gateRow = await env.DB.prepare("SELECT email, email_verified_at FROM users WHERE id = ?").bind(gateSession.id).first();
      if (gateRow && gateRow.email && !gateRow.email_verified_at) return json({ error: "email_not_verified" }, 403);
    }
  }

  // Daily question limits counted on the server (guest / free) — worker/usage.js
  if (route === "/usage") return handleUsage(request, env, url, { json, getSessionUser });

  // Typing page leaderboard (auto nicknames, best per child) — worker/typing.js
  if (route === "/typing/score" || route === "/typing/board") return handleTyping(route, request, env, url, { json, getSessionUser });

  // NAPLAN Prep: practice, full tests, error reports, admin preview — worker/naplan.js
  if (isNaplanRoute(route)) return handleNaplan(route, request, env, url, { json, getSessionUser });

  // Customer support: inquiries, admin inbox, customer notes, announcement.
  // Koala House settings (S12) and house saves (S3) — worker/house.js
  if (route === "/house" || route === "/house/config" || route === "/house/report" || route.startsWith("/admin/config") || route.startsWith("/admin/house/") || route === "/admin/badges") {
    const res = await handleHouse(route, request, env, url, getSessionUser);
    if (res) return res;
  }

  if (route.startsWith("/support/") || route.startsWith("/admin/support/") || route.startsWith("/admin/customer") || route === "/admin/overview" || route === "/admin/announcement" || route === "/announcement") {
    const res = await handleSupport({
      route, request, env, url,
      h: { json, getSessionUser, genId, normalizeEmail, validEmail, hmac, rowToAdminUser: (r) => ({
        id: r.id, username: r.username, role: r.role, createdAt: r.created_at, upgradedAt: r.upgraded_at || null,
        email: r.email || null, emailVerified: !!r.email_verified_at,
      }) },
    });
    if (res) return res;
  }

  // 1-month free trial without a card + its admin settings — worker/trial.js
  if (route === "/billing/trial" || route.startsWith("/billing/trial/") || route === "/admin/promo") {
    const res = await handleTrial(route, request, env, url, { json, getSessionUser });
    if (res) return res;
  }

  // Premium subscriptions (Stripe checkout, webhook, cancel/resume).
  if (route.startsWith("/billing/")) {
    const res = await handleBilling({
      route, request, env, url,
      h: { json, getSessionUser, makeSessionToken, sessionCookie, SESSION_TTL_MS },
    });
    if (res) return res;
  }

  if (route === "/words" && request.method === "GET") {
    // Admin-shared words (owner_id NULL) are visible to everyone, signed in
    // or not. A paid account additionally sees its own private words — no
    // one else's, and a free/anonymous visitor never sees any private words.
    const session = await getSessionUser(request, env);
    const query =
      session && session.role === "paid"
        ? env.DB.prepare("SELECT * FROM shared_words WHERE owner_id IS NULL OR owner_id = ? ORDER BY created_at DESC").bind(
            session.id
          )
        : env.DB.prepare("SELECT * FROM shared_words WHERE owner_id IS NULL ORDER BY created_at DESC");
    const { results } = await query.all();
    return json({ words: (results || []).map(rowToWord) });
  }

  if (route === "/auth/me" && request.method === "GET") {
    const session = await getSessionUser(request, env);
    if (!session) return json({ user: null });
    const row = await env.DB.prepare("SELECT id, username, role, created_at, upgraded_at, email, email_verified_at FROM users WHERE id = ?")
      .bind(session.id)
      .first();
    if (!row) return json({ user: null });
    const pendingUpgradeRequest = await fetchPendingUpgradeRequest(env, row.id, row.role);
    const user = {
      ...publicUser(row),
      createdAt: row.created_at,
      upgradedAt: row.upgraded_at || null,
    };
    return json({ user, pendingUpgradeRequest });
  }

  if (route === "/auth/signup" && request.method === "POST") {
    if (!env.SESSION_SECRET) return json({ error: "server_not_configured" }, 500);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const password = typeof body?.password === "string" ? body.password : "";
    const specialCode = typeof body?.specialCode === "string" ? body.specialCode.trim() : "";
    // The login ID is the email address itself (lower-cased), so the email
    // doubles as the unique username.
    const email = normalizeEmail(body?.email);
    const username = email;

    if (!validEmail(email)) return json({ error: "invalid_email" }, 400);
    if (!validPassword(password)) return json({ error: "invalid_password" }, 400);
    // Account owner must be an adult guardian who accepted the terms.
    if (body?.agreedTerms !== true || body?.isGuardian !== true) return json({ error: "consent_required" }, 400);

    // Taken if it's already someone's login ID or the email on any account
    // (older accounts may still carry the email in a separate column).
    const existing = await env.DB.prepare("SELECT id FROM users WHERE username = ? OR email = ?").bind(username, email).first();
    if (existing) return json({ error: "email_taken" }, 409);

    let role = "free";
    let redeemedCode = null;
    if (specialCode) {
      // A code targeted at a specific user's upgrade request presumes an
      // account that already exists — signup only accepts a general,
      // untargeted code.
      const codeRow = await env.DB.prepare(
        "SELECT code FROM special_codes WHERE code = ? AND redeemed_by IS NULL AND target_user_id IS NULL"
      )
        .bind(specialCode)
        .first();
      if (!codeRow) return json({ error: "invalid_code" }, 400);
      role = "paid";
      redeemedCode = specialCode;
    }

    const { hash, salt } = await hashPassword(password);
    const id = genId();
    const now = Date.now();
    const upgradedAt = role === "paid" ? now : null;
    await env.DB.prepare(
      "INSERT INTO users (id, username, password_hash, password_salt, role, created_at, upgraded_at, email) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    )
      .bind(id, username, hash, salt, role, now, upgradedAt, email)
      .run();

    if (redeemedCode) {
      await env.DB.prepare("UPDATE special_codes SET redeemed_by = ?, redeemed_at = ? WHERE code = ?")
        .bind(id, now, redeemedCode)
        .run();
    }

    // Ask them to confirm the address. A failed send never blocks signup —
    // they can resend it from My Account.
    let verificationSent = false;
    try {
      verificationSent = (await sendVerificationEmail(env, { id, username }, email)).ok;
    } catch (e) {
      verificationSent = false;
    }

    const token = await makeSessionToken(env, id, role);
    return json(
      { user: { id, username, role, email, emailVerified: false }, verificationSent },
      200,
      { "set-cookie": sessionCookie(token, SESSION_TTL_MS / 1000) }
    );
  }

  if (route === "/auth/login" && request.method === "POST") {
    if (!env.SESSION_SECRET) return json({ error: "server_not_configured" }, 500);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    // The login ID is the email address. "admin" stays accepted as the one
    // non-email ID (the bootstrap admin account); anything else that isn't an
    // email gets a specific answer so the login window can explain the change.
    const rawId = typeof body?.email === "string" ? body.email : typeof body?.username === "string" ? body.username : "";
    const password = typeof body?.password === "string" ? body.password : "";
    const isBootstrapAdmin = rawId.trim() === ADMIN_BOOTSTRAP_USERNAME;
    const username = isBootstrapAdmin ? ADMIN_BOOTSTRAP_USERNAME : normalizeEmail(rawId);
    if (!username || !password) return json({ error: "invalid_credentials" }, 401);
    if (!isBootstrapAdmin && !validEmail(username)) return json({ error: "login_use_email" }, 401);

    let user = await env.DB.prepare("SELECT * FROM users WHERE username = ?").bind(username).first();

    // One-time bootstrap: the first time anyone logs in as "admin" with the
    // legacy ADMIN_PASSWORD secret, create the real admin account for it and
    // sign them straight in — every login after this one goes through the
    // normal password-hash check below like any other account.
    if (!user && username === ADMIN_BOOTSTRAP_USERNAME && env.ADMIN_PASSWORD && safeEqual(password, env.ADMIN_PASSWORD)) {
      const { hash, salt } = await hashPassword(password);
      const id = genId();
      await env.DB.prepare(
        "INSERT INTO users (id, username, password_hash, password_salt, role, created_at) VALUES (?, ?, ?, ?, 'admin', ?)"
      )
        .bind(id, username, hash, salt, Date.now())
        .run();
      const token = await makeSessionToken(env, id, "admin");
      return json(
        { user: { id, username, role: "admin" } },
        200,
        { "set-cookie": sessionCookie(token, SESSION_TTL_MS / 1000) }
      );
    }

    if (!user) return json({ error: "invalid_credentials" }, 401);
    if (!(await verifyPassword(password, user.password_salt, user.password_hash))) {
      return json({ error: "invalid_credentials" }, 401);
    }

    const token = await makeSessionToken(env, user.id, user.role);
    const pendingUpgradeRequest = await fetchPendingUpgradeRequest(env, user.id, user.role);
    return json(
      { user: publicUser(user), pendingUpgradeRequest },
      200,
      { "set-cookie": sessionCookie(token, SESSION_TTL_MS / 1000) }
    );
  }

  if (route === "/auth/logout" && request.method === "POST") {
    return json({ ok: true }, 200, { "set-cookie": sessionCookie("", 0) });
  }

  if (route === "/auth/change-password" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session) return json({ error: "unauthorized" }, 401);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const currentPassword = typeof body?.currentPassword === "string" ? body.currentPassword : "";
    const newPassword = typeof body?.newPassword === "string" ? body.newPassword : "";
    if (!currentPassword || !validPassword(newPassword)) return json({ error: "bad_request" }, 400);

    const user = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(session.id).first();
    if (!user) return json({ error: "unauthorized" }, 401);
    if (!(await verifyPassword(currentPassword, user.password_salt, user.password_hash))) {
      return json({ error: "wrong_current_password" }, 400);
    }

    const { hash, salt } = await hashPassword(newPassword);
    await env.DB.prepare("UPDATE users SET password_hash = ?, password_salt = ? WHERE id = ?")
      .bind(hash, salt, session.id)
      .run();
    return json({ ok: true });
  }

  // Self-service account closing. Password re-entered to confirm; the admin
  // account can't be closed this way. A live Stripe subscription is cancelled
  // first (customer deleted) — if that fails nothing is deleted, so a closed
  // account can never keep being charged.
  if (route === "/auth/delete-account" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session) return json({ error: "unauthorized" }, 401);
    if (session.role === "admin") return json({ error: "cannot_delete_admin" }, 400);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const password = typeof body?.password === "string" ? body.password : "";
    const user = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(session.id).first();
    if (!user) return json({ error: "unauthorized" }, 401);
    if (!password || !(await verifyPassword(password, user.password_salt, user.password_hash))) {
      return json({ error: "wrong_current_password" }, 400);
    }
    if (!(await closeBillingForUser(env, user.id))) return json({ error: "billing_cancel_failed" }, 502);
    await purgeUser(env, user.id);
    return json({ ok: true }, 200, { "set-cookie": sessionCookie("", 0) });
  }

  // Add or change the account's email address (existing accounts that signed
  // up before email was required use this too). Password re-entered to confirm.
  if (route === "/auth/set-email" && request.method === "POST") {
    if (!env.SESSION_SECRET) return json({ error: "server_not_configured" }, 500);
    const session = await getSessionUser(request, env);
    if (!session) return json({ error: "unauthorized" }, 401);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const email = normalizeEmail(body?.email);
    const password = typeof body?.password === "string" ? body.password : "";
    if (!validEmail(email)) return json({ error: "invalid_email" }, 400);
    const user = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(session.id).first();
    if (!user) return json({ error: "unauthorized" }, 401);
    if (!password || !(await verifyPassword(password, user.password_salt, user.password_hash))) {
      return json({ error: "wrong_current_password" }, 400);
    }
    // The email is the login ID, so it must not belong to anyone else —
    // either as their ID or as the address on their account.
    const clash = await env.DB.prepare("SELECT id FROM users WHERE id != ? AND (username = ? OR email = ?)")
      .bind(user.id, email, email)
      .first();
    if (clash) return json({ error: "email_taken" }, 409);
    // The admin account keeps its "admin" login ID; everyone else's ID follows the email.
    if (user.role === "admin") {
      await env.DB.prepare("UPDATE users SET email = ?, email_verified_at = NULL WHERE id = ?").bind(email, user.id).run();
    } else {
      await env.DB.prepare("UPDATE users SET email = ?, username = ?, email_verified_at = NULL WHERE id = ?")
        .bind(email, email, user.id)
        .run();
    }
    const sent = await sendVerificationEmail(env, { ...user, username: email }, email);
    return json({ ok: true, email, emailVerified: false, verificationSent: sent.ok });
  }

  // Sends the signed-in user's own report to their own (verified) address.
  // The report numbers come from the browser (progress lives on the device),
  // so the template clamps and escapes them; the recipient is always the
  // address on the account, never something the request supplies.
  if (route === "/report/send" && request.method === "POST") {
    if (!env.SESSION_SECRET) return json({ error: "server_not_configured" }, 500);
    const session = await getSessionUser(request, env);
    if (!session) return json({ error: "unauthorized" }, 401);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    if (!body || typeof body !== "object") return json({ error: "bad_request" }, 400);
    const user = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(session.id).first();
    if (!user || !user.email) return json({ error: "no_email" }, 400);
    if (!user.email_verified_at && user.role !== "admin") return json({ error: "email_not_verified" }, 403);
    const recent = await env.DB.prepare("SELECT created_at FROM email_log WHERE to_addr = ? AND kind = 'weekly_report' ORDER BY created_at DESC LIMIT 1")
      .bind(user.email)
      .first();
    if (recent && Date.now() - recent.created_at < EMAIL_COOLDOWN_MS) return json({ error: "too_soon" }, 429);
    // 2+ children: add the others' reports (from the server) next to the one
    // the browser sent for the child that is open on the device.
    delete body.children;
    const prefs = await env.DB.prepare("SELECT tz_offset FROM weekly_report_prefs WHERE user_id = ?").bind(user.id).first().catch(() => null);
    const tz = Number.isFinite(Number(body.tzOffset)) ? Math.max(-840, Math.min(840, Number(body.tzOffset))) : Number(prefs && prefs.tz_offset) || 0;
    const slot = Number.isInteger(Number(body.activeSlot)) ? Number(body.activeSlot) : 0;
    body.naplan = await naplanWeek(env, user.id, slot); // server numbers only, never the browser's
    const kids = await childrenReports(env, user.id, tz, body.lang === "ko" ? "ko" : "en", { slot, report: body });
    if (kids.length > 1) body.children = kids;
    const sent = await sendEmail(env, { to: user.email, kind: "weekly_report", ...templates.weeklyReport(body, user.username) });
    return json({ ok: sent.ok, error: sent.ok ? undefined : sent.error }, sent.ok ? 200 : 502);
  }

  // "Send me this report every week": a per-account switch read by the weekly cron.
  if (route === "/report/auto" && (request.method === "GET" || request.method === "PUT")) {
    if (!env.SESSION_SECRET) return json({ error: "server_not_configured" }, 500);
    const session = await getSessionUser(request, env);
    if (!session) return json({ error: "unauthorized" }, 401);
    try {
      if (request.method === "GET") {
        const row = await env.DB.prepare("SELECT enabled FROM weekly_report_prefs WHERE user_id = ?").bind(session.id).first();
        return json({ enabled: !!(row && row.enabled) });
      }
      let body;
      try { body = await request.json(); } catch (e) { return json({ error: "bad_request" }, 400); }
      const user = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(session.id).first();
      if (!user || !user.email) return json({ error: "no_email" }, 400);
      if (!user.email_verified_at && user.role !== "admin") return json({ error: "email_not_verified" }, 403);
      const enabled = body && body.enabled ? 1 : 0;
      const tz = Math.max(-720, Math.min(840, Math.round(Number(body && body.tzOffset) || 0)));
      const lang = body && body.lang === "ko" ? "ko" : "en";
      await env.DB.prepare(
        `INSERT INTO weekly_report_prefs (user_id, enabled, tz_offset, lang, updated_at) VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(user_id) DO UPDATE SET enabled = excluded.enabled, tz_offset = excluded.tz_offset, lang = excluded.lang, updated_at = excluded.updated_at`
      ).bind(session.id, enabled, tz, lang, Date.now()).run();
      return json({ ok: true, enabled: !!enabled });
    } catch (e) {
      return json({ error: "not_ready" }, 503);
    }
  }

  if (route === "/auth/resend-verification" && request.method === "POST") {
    if (!env.SESSION_SECRET) return json({ error: "server_not_configured" }, 500);
    const session = await getSessionUser(request, env);
    if (!session) return json({ error: "unauthorized" }, 401);
    const user = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(session.id).first();
    if (!user || !user.email) return json({ error: "no_email" }, 400);
    if (user.email_verified_at) return json({ ok: true, alreadyVerified: true });
    if (await recentlyEmailed(env, user.id, "verify")) return json({ error: "too_soon" }, 429);
    const sent = await sendVerificationEmail(env, user, user.email);
    return json({ ok: sent.ok, verificationSent: sent.ok }, sent.ok ? 200 : 502);
  }

  // The link in the verification email lands on /?verify=TOKEN; the page posts it here.
  if (route === "/auth/verify-email" && request.method === "POST") {
    if (!env.SESSION_SECRET) return json({ error: "server_not_configured" }, 500);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const row = await consumeEmailToken(env, body?.token, "verify");
    if (!row) return json({ error: "invalid_token" }, 400);
    await env.DB.prepare("UPDATE users SET email_verified_at = ? WHERE id = ? AND email IS NOT NULL")
      .bind(Date.now(), row.user_id)
      .run();
    // Asked for the free month at sign-up? It starts now that the email is confirmed.
    const trial = await startWantedTrial(env, row.user_id);
    return json({ ok: true, trialStarted: !!trial.ok });
  }

  // "I forgot my password": emails a one-time reset link to the address on
  // file — but only if that address was verified. The answer is always the
  // same, so the form can't be used to find out which usernames exist.
  if (route === "/auth/forgot-password" && request.method === "POST") {
    if (!env.SESSION_SECRET) return json({ error: "server_not_configured" }, 500);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const idRaw = typeof body?.email === "string" ? body.email : typeof body?.username === "string" ? body.username : "";
    const username = normalizeEmail(idRaw);
    if (!username) return json({ error: "bad_request" }, 400);
    // Login ID is the email; fall back to the address column for any older
    // account whose ID wasn't converted.
    const user = await env.DB.prepare("SELECT * FROM users WHERE username = ? OR email = ? ORDER BY (username = ?) DESC LIMIT 1")
      .bind(username, username, username)
      .first();
    if (user && user.role !== "admin" && user.email && user.email_verified_at && !(await recentlyEmailed(env, user.id, "reset"))) {
      const link = `${emailSettings(env).appUrl}/?reset=${await makeEmailToken(env, user.id, "reset", RESET_TTL_MS)}`;
      await sendEmail(env, { to: user.email, kind: "reset", ...templates.resetPassword(link, user.username) });
    }
    return json({ ok: true });
  }

  // "I forgot my username": emails the usernames registered with a verified
  // address. Same always-the-same answer as above.
  if (route === "/auth/forgot-username" && request.method === "POST") {
    if (!env.SESSION_SECRET) return json({ error: "server_not_configured" }, 500);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const email = normalizeEmail(body?.email);
    if (!validEmail(email)) return json({ error: "invalid_email" }, 400);
    const { results } = await env.DB.prepare(
      "SELECT username FROM users WHERE email = ? AND email_verified_at IS NOT NULL AND role != 'admin' ORDER BY created_at"
    )
      .bind(email)
      .all();
    const names = (results || []).map((r) => r.username);
    if (names.length) {
      const recent = await env.DB.prepare(
        "SELECT created_at FROM email_log WHERE to_addr = ? AND kind = 'forgot_username' ORDER BY created_at DESC LIMIT 1"
      )
        .bind(email)
        .first();
      if (!recent || Date.now() - recent.created_at >= EMAIL_COOLDOWN_MS) {
        await sendEmail(env, { to: email, kind: "forgot_username", ...templates.usernames(names, emailSettings(env).appUrl) });
      }
    }
    return json({ ok: true });
  }

  // The reset link lands on /?reset=TOKEN; the page posts the token and a new password here.
  if (route === "/auth/reset-password" && request.method === "POST") {
    if (!env.SESSION_SECRET) return json({ error: "server_not_configured" }, 500);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const newPassword = typeof body?.newPassword === "string" ? body.newPassword : "";
    if (!validPassword(newPassword)) return json({ error: "invalid_password" }, 400);
    const row = await consumeEmailToken(env, body?.token, "reset");
    if (!row) return json({ error: "invalid_token" }, 400);
    const user = await env.DB.prepare("SELECT username FROM users WHERE id = ?").bind(row.user_id).first();
    if (!user) return json({ error: "invalid_token" }, 400);
    const { hash, salt } = await hashPassword(newPassword);
    await env.DB.prepare("UPDATE users SET password_hash = ?, password_salt = ? WHERE id = ?").bind(hash, salt, row.user_id).run();
    return json({ ok: true, username: user.username });
  }

  // Redeems a voucher code against an already-existing free account, moving
  // it to paid — the same one-time code mechanism signup already uses,
  // just for someone who signed up before deciding to upgrade.
  if (route === "/auth/upgrade" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session) return json({ error: "unauthorized" }, 401);
    if (session.role !== "free") return json({ error: "not_eligible" }, 400);

    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const specialCode = typeof body?.specialCode === "string" ? body.specialCode.trim() : "";
    if (!specialCode) return json({ error: "invalid_code" }, 400);

    // A general code (no target) redeems for anyone; a code targeted at a
    // specific user's upgrade request only redeems for that one account.
    const codeRow = await env.DB.prepare(
      "SELECT code FROM special_codes WHERE code = ? AND redeemed_by IS NULL AND (target_user_id IS NULL OR target_user_id = ?)"
    )
      .bind(specialCode, session.id)
      .first();
    if (!codeRow) return json({ error: "invalid_code" }, 400);

    const now = Date.now();
    await env.DB.prepare("UPDATE users SET role = 'paid', upgraded_at = ? WHERE id = ?").bind(now, session.id).run();
    await env.DB.prepare("UPDATE special_codes SET redeemed_by = ?, redeemed_at = ? WHERE code = ?")
      .bind(session.id, now, specialCode)
      .run();

    const user = await env.DB.prepare("SELECT id, username, role FROM users WHERE id = ?").bind(session.id).first();
    const token = await makeSessionToken(env, user.id, user.role);
    return json({ user }, 200, { "set-cookie": sessionCookie(token, SESSION_TTL_MS / 1000) });
  }

  // A free account asks to be upgraded — admin will see this in the pending
  // requests list and, on approval, generate a code bound to this account.
  // Idempotent: re-requesting while one is already pending just returns it.
  if (route === "/auth/upgrade-request" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session) return json({ error: "unauthorized" }, 401);
    if (session.role !== "free") return json({ error: "not_eligible" }, 400);

    const existing = await env.DB.prepare("SELECT id, status, code FROM upgrade_requests WHERE user_id = ? AND status = 'pending'")
      .bind(session.id)
      .first();
    if (existing) return json({ request: existing });

    const id = genId();
    const now = Date.now();
    await env.DB.prepare("INSERT INTO upgrade_requests (id, user_id, status, requested_at) VALUES (?, ?, 'pending', ?)")
      .bind(id, session.id, now)
      .run();
    return json({ request: { id, status: "pending", code: null } });
  }

  if (route === "/admin/codes" && request.method === "GET") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    const { results } = await env.DB.prepare(
      `SELECT sc.code, sc.created_at, sc.redeemed_at, u.username AS redeemed_by_username
       FROM special_codes sc
       LEFT JOIN users u ON sc.redeemed_by = u.id
       ORDER BY sc.created_at DESC`
    ).all();
    return json({
      codes: (results || []).map((r) => ({
        code: r.code,
        createdAt: r.created_at,
        redeemedAt: r.redeemed_at || null,
        redeemedByUsername: r.redeemed_by_username || null,
      })),
    });
  }

  if (route === "/admin/codes" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    const code = genSpecialCode();
    const now = Date.now();
    await env.DB.prepare("INSERT INTO special_codes (code, created_by, created_at) VALUES (?, ?, ?)")
      .bind(code, session.id, now)
      .run();
    return json({ code: { code, createdAt: now, redeemedAt: null, redeemedByUsername: null } });
  }

  if (route === "/admin/codes/delete" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const code = typeof body?.code === "string" ? body.code : "";
    if (!code) return json({ error: "bad_request" }, 400);
    await env.DB.prepare("DELETE FROM special_codes WHERE code = ?").bind(code).run();
    return json({ ok: true });
  }

  const VALID_ROLES = ["free", "paid", "admin"];

  function rowToAdminUser(r) {
    return {
      id: r.id,
      username: r.username,
      role: r.role,
      createdAt: r.created_at,
      upgradedAt: r.upgraded_at || null,
      pendingRequestId: r.pending_request_id || null,
      email: r.email || null,
      emailVerified: !!r.email_verified_at,
    };
  }

  // ---- Admin: review / fix / remove the private words paid accounts added ----
  // These live in shared_words with owner_id set. The normal /words routes
  // deliberately never let an admin touch them; this is the one audited door.
  if (route === "/admin/user-words" && request.method === "GET") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    const { results } = await env.DB.prepare(
      `SELECT w.*, u.username AS owner_username
       FROM shared_words w
       JOIN users u ON u.id = w.owner_id
       WHERE w.owner_id IS NOT NULL
       ORDER BY w.created_at DESC`
    ).all();
    return json({
      words: (results || []).map((r) => ({ ...rowToWord(r), ownerUsername: r.owner_username, updatedAt: r.updated_at || null })),
    });
  }

  if (route === "/admin/user-words/update" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const w = cleanWord(body);
    if (!w) return json({ error: "bad_request" }, 400);
    const result = await env.DB.prepare(
      `UPDATE shared_words SET word = ?, definition_en = ?, definition_ko = ?, level_en = ?, level_ko = ?, pos = ?,
              example = ?, no_definition_en = ?, no_definition_ko = ?, updated_at = ?
       WHERE id = ? AND owner_id IS NOT NULL`
    )
      .bind(
        w.word, w.definition_en, w.definition_ko, w.level_en, w.level_ko, w.pos, w.example,
        w.definition_en ? 0 : 1, w.definition_ko ? 0 : 1, Date.now(), w.id
      )
      .run();
    const changes = result && result.meta ? result.meta.changes : 0;
    if (!changes) return json({ error: "not_found" }, 404);
    return json({ ok: true });
  }

  if (route === "/admin/user-words/delete" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const ids = Array.isArray(body && body.ids) ? body.ids.filter((id) => typeof id === "string") : [];
    if (ids.length === 0) return json({ error: "bad_request" }, 400);
    if (ids.length > MAX_WORDS_PER_REQUEST) return json({ error: "too_many" }, 413);
    await env.DB.batch(ids.map((id) => env.DB.prepare("DELETE FROM shared_words WHERE id = ? AND owner_id IS NOT NULL").bind(id)));
    return json({ deleted: ids.length });
  }

  // Copy chosen premium-member words into the admin's shared pool (owner_id
  // NULL => everyone sees them). The member's original stays untouched. Words
  // already in the shared pool (same spelling, case-insensitive) are skipped.
  if (route === "/admin/user-words/promote" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const ids = Array.isArray(body && body.ids) ? [...new Set(body.ids.filter((id) => typeof id === "string"))] : [];
    if (ids.length === 0) return json({ error: "bad_request" }, 400);
    if (ids.length > MAX_WORDS_PER_REQUEST) return json({ error: "too_many" }, 413);

    const { results: sources } = await env.DB.prepare(
      `SELECT * FROM shared_words WHERE owner_id IS NOT NULL AND id IN (${ids.map(() => "?").join(",")})`
    )
      .bind(...ids)
      .all();
    const { results: existing } = await env.DB.prepare("SELECT word FROM shared_words WHERE owner_id IS NULL").all();
    const taken = new Set((existing || []).map((r) => String(r.word).trim().toLowerCase()));

    const now = Date.now();
    const stmts = [];
    let skipped = 0;
    for (const r of sources || []) {
      const key = String(r.word).trim().toLowerCase();
      if (taken.has(key)) {
        skipped++;
        continue;
      }
      taken.add(key);
      stmts.push(
        env.DB.prepare(
          `INSERT INTO shared_words
             (id, word, definition_en, definition_ko, level_en, level_ko, pos, example,
              no_definition_en, no_definition_ko, source, owner_id, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?)`
        ).bind(
          genId(), r.word, r.definition_en, r.definition_ko, r.level_en, r.level_ko, r.pos ?? null, r.example,
          r.no_definition_en, r.no_definition_ko, r.source ?? null, now, now
        )
      );
    }
    if (stmts.length) await env.DB.batch(stmts);
    return json({ added: stmts.length, skipped, missing: ids.length - (sources || []).length });
  }

  if (route === "/admin/users" && request.method === "GET") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    const q = (url.searchParams.get("q") || "").trim();
    // A pending upgrade request (if any) rides along on the same row, so the
    // frontend can show one merged Users list instead of two separate ones.
    const base = `SELECT u.id, u.username, u.role, u.created_at, u.upgraded_at, u.email, u.email_verified_at,
                    (SELECT ur.id FROM upgrade_requests ur WHERE ur.user_id = u.id AND ur.status = 'pending'
                     ORDER BY ur.requested_at DESC LIMIT 1) AS pending_request_id
                   FROM users u`;
    const query = q
      ? env.DB.prepare(`${base} WHERE u.username LIKE ? OR u.email LIKE ? ORDER BY u.created_at DESC`).bind(`%${q}%`, `%${q}%`)
      : env.DB.prepare(`${base} ORDER BY u.created_at DESC`);
    const { results } = await query.all();
    return json({ users: (results || []).map(rowToAdminUser) });
  }

  // ---- Admin: email system status, test send, send log ----
  if (route === "/admin/email/status" && request.method === "GET") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    const s = emailSettings(env);
    const counts = await env.DB.prepare(
      "SELECT COUNT(*) AS total, COALESCE(SUM(status = 'failed'), 0) AS failed FROM email_log WHERE created_at > ?"
    )
      .bind(Date.now() - 7 * 24 * 60 * 60 * 1000)
      .first()
      .catch(() => null);
    const noEmail = await env.DB.prepare("SELECT COUNT(*) AS n FROM users WHERE role != 'admin' AND (email IS NULL OR email = '')")
      .first()
      .catch(() => null);
    const unverified = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM users WHERE role != 'admin' AND email IS NOT NULL AND email != '' AND email_verified_at IS NULL"
    )
      .first()
      .catch(() => null);
    return json({
      configured: s.configured,
      from: s.from,
      replyTo: s.replyTo,
      appUrl: s.appUrl,
      last7Days: { total: counts ? counts.total : 0, failed: counts ? counts.failed : 0 },
      usersWithoutEmail: noEmail ? noEmail.n : 0,
      usersUnverified: unverified ? unverified.n : 0,
    });
  }

  if (route === "/admin/email/test" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const to = normalizeEmail(body?.to);
    if (!validEmail(to)) return json({ error: "invalid_email" }, 400);
    const result = await sendEmail(env, { to, kind: "test", ...templates.test() });
    return json({ ok: result.ok, error: result.error }, result.ok ? 200 : 502);
  }

  if (route === "/admin/email/log" && request.method === "GET") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    const { results } = await env.DB.prepare(
      "SELECT id, to_addr, kind, subject, status, error, created_at FROM email_log ORDER BY created_at DESC, id DESC LIMIT 50"
    ).all();
    return json({
      log: (results || []).map((r) => ({
        id: r.id, to: r.to_addr, kind: r.kind, subject: r.subject, status: r.status, error: r.error || null, createdAt: r.created_at,
      })),
    });
  }

  if (route === "/admin/users/set-role" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const userId = typeof body?.userId === "string" ? body.userId : "";
    const role = typeof body?.role === "string" ? body.role : "";
    if (!userId || !VALID_ROLES.includes(role)) return json({ error: "bad_request" }, 400);
    if (userId === session.id) return json({ error: "cannot_change_own_role" }, 400);

    const target = await env.DB.prepare("SELECT id FROM users WHERE id = ?").bind(userId).first();
    if (!target) return json({ error: "not_found" }, 404);

    if (role === "paid") {
      await env.DB.prepare("UPDATE users SET role = ?, upgraded_at = ? WHERE id = ?").bind(role, Date.now(), userId).run();
    } else {
      await env.DB.prepare("UPDATE users SET role = ? WHERE id = ?").bind(role, userId).run();
    }
    const updated = await env.DB.prepare(
      "SELECT id, username, role, created_at, upgraded_at FROM users WHERE id = ?"
    )
      .bind(userId)
      .first();
    return json({ user: rowToAdminUser(updated) });
  }

  if (route === "/admin/users/set-password" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const userId = typeof body?.userId === "string" ? body.userId : "";
    const newPassword = typeof body?.newPassword === "string" ? body.newPassword : "";
    if (!userId || !validPassword(newPassword)) return json({ error: "bad_request" }, 400);

    const target = await env.DB.prepare("SELECT id FROM users WHERE id = ?").bind(userId).first();
    if (!target) return json({ error: "not_found" }, 404);

    const { hash, salt } = await hashPassword(newPassword);
    await env.DB.prepare("UPDATE users SET password_hash = ?, password_salt = ? WHERE id = ?")
      .bind(hash, salt, userId)
      .run();
    return json({ ok: true });
  }

  if (route === "/admin/users/delete" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const userId = typeof body?.userId === "string" ? body.userId : "";
    if (!userId) return json({ error: "bad_request" }, 400);
    if (userId === session.id) return json({ error: "cannot_delete_self" }, 400);

    const target = await env.DB.prepare("SELECT id FROM users WHERE id = ?").bind(userId).first();
    if (!target) return json({ error: "not_found" }, 404);

    // Don't leave a live Stripe subscription behind a deleted account.
    if (!(await closeBillingForUser(env, userId))) return json({ error: "billing_cancel_failed" }, 502);
    await purgeUser(env, userId);
    return json({ ok: true });
  }

  /* ---------- Koala Coins: admin gifts + balance summary ---------- */
  const clampInt = (v, max) => {
    const n = Math.floor(Number(v));
    return Number.isFinite(n) ? Math.max(0, Math.min(max, n)) : 0;
  };

  // The child's Koala world (coins, items, streak, badges), saved per account.
  if (route === "/koala/data" && request.method === "GET") {
    const session = await getSessionUser(request, env);
    if (!session) return json({ error: "unauthorized" }, 401);
    const row = await env.DB.prepare("SELECT reward_json, updated_at, rev FROM user_rewards WHERE user_id = ?").bind(session.id).first();
    if (!row) return json({ data: null, updatedAt: null, rev: 0 });
    let data = null;
    try { data = JSON.parse(row.reward_json); } catch (e) { /* treat as empty */ }
    return json({ data, updatedAt: row.updated_at, rev: row.rev || 0 });
  }

  if (route === "/koala/data" && request.method === "PUT") {
    const session = await getSessionUser(request, env);
    if (!session) return json({ error: "unauthorized" }, 401);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const d = body && body.data;
    if (!d || typeof d !== "object" || Array.isArray(d) || typeof d.koala !== "object" || d.koala === null) return json({ error: "bad_request" }, 400);
    // The account's chosen study level per language (e.g. { en: "elem_high" }).
    const levels = {};
    ["en", "ko"].forEach((l) => {
      const v = d.levels && d.levels[l];
      if (typeof v === "string" && /^[a-z_]{2,20}$/.test(v)) levels[l] = v;
    });
    const app = appVersionOf(request), retry = Number(request.headers.get("x-sync-retry")) || 0;
    await syncBump(env, "wallet_put");
    // size first (as before): a wallet that can't fit even after dropping old keys is refused
    {
      const incoming = { koala: d.koala, streak: d.streak || {}, badges: d.badges || {} };
      if (JSON.stringify(Object.assign({}, incoming, { levels })).length > WALLET_MAX) {
        if (fitKoala(incoming)) await syncBump(env, "wallet_keys_trimmed");
        if (JSON.stringify(Object.assign({}, incoming, { levels })).length > WALLET_MAX) return json({ error: "too_large" }, 413);
        d.koala = incoming.koala;
      }
    }
    if (app && app < SYNC_APP_REFRESH) { await syncBump(env, "wallet_old_app"); return json({ error: "upgrade" }, 409); }
    for (let attempt = 0; attempt < 3; attempt++) {
      const row = await env.DB.prepare("SELECT reward_json, rev FROM user_rewards WHERE user_id = ?").bind(session.id).first();
      const savedRev = row ? row.rev || 0 : 0;
      let slice = { koala: d.koala, streak: d.streak || {}, badges: d.badges || {} };
      if (app < SYNC_APP_MIN) {
        // an app from before revs: merge into the saved wallet instead of overwriting it
        if (!attempt) await syncBump(env, "wallet_old_app");
        const saved = row ? parseJson(row.reward_json) : null;
        if (saved && saved.koala) {
          const m = serverMergeWallet(saved, slice);
          slice = m.slice;
          if (m.merged && !attempt) await syncBump(env, "wallet_server_merge");
          if (m.coinsDown) await syncBump(env, "wallet_merge_coins_down");
        }
      } else if (Number(body.rev) !== savedRev) {
        await syncBump(env, retry >= 2 ? "wallet_409_loop" : "wallet_409_stale");
        return json({ error: "stale", rev: savedRev, data: row ? parseJson(row.reward_json) : null }, 409);
      }
      let text = JSON.stringify(Object.assign({}, slice, { levels }));
      if (text.length > WALLET_FIT) {
        const dropped = fitKoala(slice);
        if (dropped) await syncBump(env, "wallet_keys_trimmed");
        text = JSON.stringify(Object.assign({}, slice, { levels }));
      }
      if (text.length > WALLET_MAX) return json({ error: "too_large" }, 413);
      const now = Date.now();
      const rev = await writeIfRev(env, "user_rewards", "user_id", session.id, "reward_json", text, row ? savedRev : null, now);
      if (rev != null) return json({ ok: true, updatedAt: now, rev });
      if (app >= SYNC_APP_MIN) {
        // someone wrote between our read and write (two tabs, two devices at the same moment)
        await syncBump(env, "wallet_409_stale");
        const fresh = await env.DB.prepare("SELECT reward_json, rev FROM user_rewards WHERE user_id = ?").bind(session.id).first();
        return json({ error: "stale", rev: fresh ? fresh.rev || 0 : 0, data: fresh ? parseJson(fresh.reward_json) : null }, 409);
      }
      // old app: read again and merge again
    }
    return json({ error: "busy" }, 503);
  }

  // The signed-in child's device asks for gifts it hasn't applied yet.
  if (route === "/koala/grants" && request.method === "GET") {
    const session = await getSessionUser(request, env);
    if (!session) return json({ error: "unauthorized" }, 401);
    const { results } = await env.DB.prepare(
      "SELECT id, amount, note, created_at FROM koala_grants WHERE user_id = ? AND applied_at IS NULL ORDER BY id ASC LIMIT 50"
    ).bind(session.id).all();
    return json({ grants: results || [] });
  }

  // ...and confirms the ones it applied, so they aren't handed out twice.
  if (route === "/koala/grants/ack" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session) return json({ error: "unauthorized" }, 401);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const ids = Array.isArray(body?.ids) ? body.ids.map(Number).filter((n) => Number.isInteger(n)).slice(0, 50) : [];
    if (ids.length) {
      const now = Date.now();
      await env.DB.batch(
        ids.map((id) =>
          env.DB.prepare("UPDATE koala_grants SET applied_at = ? WHERE id = ? AND user_id = ? AND applied_at IS NULL").bind(now, id, session.id)
        )
      );
    }
    return json({ ok: true });
  }

  // The device reports its balance so the admin can see it. Informational
  // only — the real balance stays with the child's own progress.
  if (route === "/koala/summary" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session) return json({ error: "unauthorized" }, 401);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const max = 100000000;
    await env.DB.prepare(
      `INSERT INTO user_koala (user_id, coins, earned, streak, best_streak, updated_at) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(user_id) DO UPDATE SET coins = excluded.coins, earned = excluded.earned,
         streak = excluded.streak, best_streak = excluded.best_streak, updated_at = excluded.updated_at`
    ).bind(session.id, clampInt(body?.coins, max), clampInt(body?.earned, max), clampInt(body?.streak, 100000), clampInt(body?.best, 100000), Date.now()).run();
    return json({ ok: true });
  }

  if (route === "/admin/koala" && request.method === "GET") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    const q = (url.searchParams.get("q") || "").trim();
    const base = `SELECT u.id, u.username, u.role, k.coins, k.earned, k.streak, k.best_streak, k.updated_at AS reported_at,
                    (SELECT COALESCE(SUM(g.amount), 0) FROM koala_grants g WHERE g.user_id = u.id AND g.applied_at IS NULL) AS pending
                  FROM users u LEFT JOIN user_koala k ON k.user_id = u.id`;
    const query = q
      ? env.DB.prepare(`${base} WHERE u.username LIKE ? ORDER BY u.username COLLATE NOCASE ASC LIMIT 200`).bind(`%${q}%`)
      : env.DB.prepare(`${base} ORDER BY u.username COLLATE NOCASE ASC LIMIT 200`);
    const { results } = await query.all();
    const recent = await env.DB.prepare(
      `SELECT g.id, g.amount, g.note, g.created_at, g.applied_at, u.username
         FROM koala_grants g LEFT JOIN users u ON u.id = g.user_id ORDER BY g.id DESC LIMIT 15`
    ).all();
    return json({
      users: (results || []).map((r) => ({
        id: r.id, username: r.username, role: r.role,
        coins: r.coins == null ? null : r.coins, earned: r.earned || 0,
        streak: r.streak || 0, best: r.best_streak || 0,
        reportedAt: r.reported_at || null, pending: r.pending || 0,
      })),
      recent: (recent.results || []).map((g) => ({
        id: g.id, amount: g.amount, note: g.note || "", createdAt: g.created_at, appliedAt: g.applied_at || null, username: g.username || "(deleted)",
      })),
    });
  }

  if (route === "/admin/koala/grant" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const userId = typeof body?.userId === "string" ? body.userId : "";
    const amount = Number(body?.amount);
    const note = typeof body?.note === "string" ? body.note.trim().slice(0, 80) : "";
    if (!userId || !Number.isInteger(amount) || amount === 0 || Math.abs(amount) > 100000) return json({ error: "bad_request" }, 400);
    const target = await env.DB.prepare("SELECT id FROM users WHERE id = ?").bind(userId).first();
    if (!target) return json({ error: "not_found" }, 404);
    await env.DB.prepare("INSERT INTO koala_grants (user_id, amount, note, created_by, created_at) VALUES (?, ?, ?, ?, ?)")
      .bind(userId, amount, note, session.id, Date.now()).run();
    return json({ ok: true });
  }

  if (route === "/admin/upgrade-requests" && request.method === "GET") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    const status = url.searchParams.get("status");
    const query = status
      ? env.DB.prepare(
          `SELECT ur.id, ur.user_id, ur.status, ur.requested_at, ur.fulfilled_at, ur.code, u.username
           FROM upgrade_requests ur JOIN users u ON ur.user_id = u.id
           WHERE ur.status = ? ORDER BY ur.requested_at DESC`
        ).bind(status)
      : env.DB.prepare(
          `SELECT ur.id, ur.user_id, ur.status, ur.requested_at, ur.fulfilled_at, ur.code, u.username
           FROM upgrade_requests ur JOIN users u ON ur.user_id = u.id
           ORDER BY ur.requested_at DESC`
        );
    const { results } = await query.all();
    return json({
      requests: (results || []).map((r) => ({
        id: r.id,
        userId: r.user_id,
        username: r.username,
        status: r.status,
        requestedAt: r.requested_at,
        fulfilledAt: r.fulfilled_at || null,
        code: r.code || null,
      })),
    });
  }

  // Approves a pending upgrade request: generates a fresh voucher code bound
  // to that one requester (target_user_id) and stores it on the request row
  // so the requester's own /auth/me response can surface it as "ready to
  // redeem" — no separate delivery channel needed.
  if (route === "/admin/upgrade-requests/approve" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const requestId = typeof body?.requestId === "string" ? body.requestId : "";
    if (!requestId) return json({ error: "bad_request" }, 400);

    const reqRow = await env.DB.prepare("SELECT id, user_id, status FROM upgrade_requests WHERE id = ?").bind(requestId).first();
    if (!reqRow) return json({ error: "not_found" }, 404);
    if (reqRow.status !== "pending") return json({ error: "not_pending" }, 400);

    const code = genSpecialCode();
    const now = Date.now();
    await env.DB.prepare("INSERT INTO special_codes (code, created_by, created_at, target_user_id) VALUES (?, ?, ?, ?)")
      .bind(code, session.id, now, reqRow.user_id)
      .run();
    await env.DB.prepare("UPDATE upgrade_requests SET status = 'fulfilled', fulfilled_at = ?, code = ? WHERE id = ?")
      .bind(now, code, requestId)
      .run();
    return json({ request: { id: requestId, status: "fulfilled", code, fulfilledAt: now } });
  }

  if (route === "/admin/upgrade-requests/dismiss" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const requestId = typeof body?.requestId === "string" ? body.requestId : "";
    if (!requestId) return json({ error: "bad_request" }, 400);

    const reqRow = await env.DB.prepare("SELECT id, status FROM upgrade_requests WHERE id = ?").bind(requestId).first();
    if (!reqRow) return json({ error: "not_found" }, 404);
    if (reqRow.status !== "pending") return json({ error: "not_pending" }, 400);

    await env.DB.prepare("UPDATE upgrade_requests SET status = 'dismissed' WHERE id = ?").bind(requestId).run();
    return json({ ok: true });
  }

  // Per-account learning progress (word stats, spaced-repetition schedule) —
  // admin and paid accounts only, same role gate as writing shared words
  // below. account_key is just the session's own user id, so an account can
  // only ever read or write its own row; this has nothing to do with, and
  // grants no access to, the shared_words table admin manages.
  if (route === "/progress" && request.method === "GET") {
    const session = await getSessionUser(request, env);
    if (!session || (session.role !== "admin" && session.role !== "paid")) {
      return json({ error: "unauthorized" }, 401);
    }
    const row = await env.DB.prepare("SELECT progress_json, updated_at, rev FROM user_progress WHERE account_key = ?")
      .bind(progressKey(session, url))
      .first();
    if (!row) return json({ progress: null, updatedAt: null, rev: 0 });
    let progress;
    try {
      progress = JSON.parse(row.progress_json);
    } catch (e) {
      return json({ progress: null, updatedAt: null, rev: row.rev || 0 });
    }
    return json({ progress, updatedAt: row.updated_at, rev: row.rev || 0 });
  }

  if (route === "/progress" && request.method === "PUT") {
    const session = await getSessionUser(request, env);
    if (!session || (session.role !== "admin" && session.role !== "paid")) {
      return json({ error: "unauthorized" }, 401);
    }
    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    if (!body || typeof body.progress !== "object" || body.progress === null) {
      return json({ error: "bad_request" }, 400);
    }
    // Same wallet safety as /koala/data: a child 1-3's Koala wallet lives inside this row (and child 0's copy too).
    const app = appVersionOf(request), retry = Number(request.headers.get("x-sync-retry")) || 0, key = progressKey(session, url);
    await syncBump(env, "progress_put");
    if (app && app < SYNC_APP_REFRESH) { await syncBump(env, "progress_old_app"); return json({ error: "upgrade" }, 409); }
    for (let attempt = 0; attempt < 3; attempt++) {
      const row = await env.DB.prepare("SELECT progress_json, rev FROM user_progress WHERE account_key = ?").bind(key).first();
      const savedRev = row ? row.rev || 0 : 0;
      const progress = attempt ? JSON.parse(JSON.stringify(body.progress)) : body.progress;
      if (app < SYNC_APP_MIN) {
        // old app: the rest of progress is last-write-wins as before, but the Koala wallet is merged, never overwritten
        if (!attempt) await syncBump(env, "progress_old_app");
        const saved = row ? parseJson(row.progress_json) : null;
        if (saved && saved.koala && progress.koala) {
          const m = serverMergeWallet({ koala: saved.koala, streak: saved.streak, badges: saved.badges }, { koala: progress.koala, streak: progress.streak, badges: progress.badges });
          progress.koala = m.slice.koala; progress.streak = m.slice.streak; progress.badges = m.slice.badges;
          if (m.merged && !attempt) await syncBump(env, "progress_server_merge");
          if (m.coinsDown) await syncBump(env, "progress_merge_coins_down");
        } else if (saved && saved.koala && !progress.koala) progress.koala = saved.koala;
      } else if (Number(body.rev) !== savedRev) {
        await syncBump(env, retry >= 2 ? "progress_409_loop" : "progress_409_stale");
        return json({ error: "stale", rev: savedRev, progress: row ? parseJson(row.progress_json) : null }, 409);
      }
      let progressJson = JSON.stringify(progress);
      if (progressJson.length > MAX_PROGRESS_JSON_LENGTH) return json({ error: "too_large" }, 413);
      if (progress.koala && JSON.stringify(progress.koala).length > WALLET_FIT) {
        if (fitKoala(progress)) await syncBump(env, "progress_keys_trimmed");
        progressJson = JSON.stringify(progress);
      }
      const now = Date.now();
      const rev = await writeIfRev(env, "user_progress", "account_key", key, "progress_json", progressJson, row ? savedRev : null, now);
      if (rev != null) return json({ ok: true, updatedAt: now, rev });
      if (app >= SYNC_APP_MIN) {
        await syncBump(env, "progress_409_stale");
        const fresh = await env.DB.prepare("SELECT progress_json, rev FROM user_progress WHERE account_key = ?").bind(key).first();
        return json({ error: "stale", rev: fresh ? fresh.rev || 0 : 0, progress: fresh ? parseJson(fresh.progress_json) : null }, 409);
      }
    }
    return json({ error: "busy" }, 503);
  }
  // Photo -> vocabulary words using a vision model. Paid/admin only (same gate
  // as the other premium routes), with a per-user daily cap to bound API cost.
  // Photo allowance (worker/photo.js): how many photos each account may still read, and its admin numbers.
  if (route === "/extract-words/usage" || route === "/admin/photo-limits") {
    const res = await handlePhoto(route, request, env, { json, getSessionUser });
    if (res) return res;
  }

  if (route === "/extract-words" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    // guest: none · free: 10 in total · free-month trial: 10/day · Premium: 30/day · admin: unlimited (worker/photo.js)
    const plan = await photoPlan(env, session);
    if (!session || plan.scope === "none") return json({ error: "unauthorized" }, 401);
    if (!env.ANTHROPIC_API_KEY) return json({ error: "server_not_configured" }, 500);

    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }
    const image = typeof body?.image === "string" ? body.image : "";
    const mediaType = ["image/jpeg", "image/png", "image/webp"].includes(body?.mediaType) ? body.mediaType : "";
    if (!image || !mediaType || image.length > 5000000) return json({ error: "bad_image" }, 400);

    const taken = await takePhoto(env, session, plan);
    if (!taken.ok) return json({ error: taken.error, scope: plan.scope, limit: plan.limit, left: taken.left ?? 0 }, 429);
    const refund = taken.refund;
    const photo = { scope: plan.scope, limit: plan.limit, left: taken.left };

    try {
      console.log("extract-words calling anthropic, imageChars", image.length, "keyLen", env.ANTHROPIC_API_KEY.length);
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-api-key": env.ANTHROPIC_API_KEY,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: "claude-haiku-5-5",
          max_tokens: 4000,
          thinking: { type: "disabled" },
          system:
            "You extract vocabulary words from a photo of a school worksheet for a primary-school English learner. " +
            "Words the student underlined, circled, highlighted or wrote a note next to are the learning targets: always include them first. " +
            "Then add other useful, moderately difficult words from the main text. " +
            "Convert every word to its base form (buried -> bury, devastated -> devastate). " +
            "Ignore people's names, background objects, toys, page furniture (headers, footers, page numbers, logos), " +
            "show-through from the other side of the paper, and partly cut-off text. " +
            "Return at most 20 lowercase English words that are real dictionary words. " +
            'Reply with JSON only, exactly like {"words":["bury","firebreak"]}.',
          messages: [
            {
              role: "user",
              content: [
                { type: "image", source: { type: "base64", media_type: mediaType, data: image } },
                { type: "text", text: "Extract the vocabulary words from this page." },
              ],
            },
          ],
        }),
      });
      if (!resp.ok) {
        await refund();
        // 크레딧 부족, 키 오류, 모델 이름 오류는 관리자가 직접 고쳐야 하니 메일로 알린다 (24시간에 1번).
        const errText = await resp.text().catch(() => "");
        console.error("extract-words upstream error", resp.status, errText.slice(0, 500));
        let reason = "";
        if (/credit balance/i.test(errText)) reason = "크레딧 부족 / Credit balance too low";
        else if (resp.status === 401 || resp.status === 403) reason = "API 키 오류 / API key rejected";
        else if (resp.status === 404) reason = "모델 이름 오류 / Model not found";
        if (reason) {
          try {
            const recent = await env.DB.prepare(
              "SELECT created_at FROM email_log WHERE kind = 'api_credit_alert' ORDER BY created_at DESC LIMIT 1"
            ).first();
            if (!recent || Date.now() - recent.created_at > 24 * 60 * 60 * 1000) {
              const subject = `[Koala Study Mate] 사진 단어 추출 API 문제: ${reason}`;
              const text =
                `사진 단어 추출(Anthropic API) 호출이 실패했습니다.\n\n원인: ${reason}\nHTTP 상태: ${resp.status}\n\n` +
                `console.anthropic.com 의 Billing 에서 크레딧과 키를 확인하세요.\n` +
                `그동안 앱은 자동으로 기존 방식(Tesseract)으로 동작합니다.`;
              await sendEmail(env, {
                to: env.MAIL_REPLY_TO,
                kind: "api_credit_alert",
                subject,
                text,
                html: `<div style="font-family:system-ui,sans-serif;font-size:15px;white-space:pre-wrap">${text
                  .replace(/&/g, "&amp;")
                  .replace(/</g, "&lt;")}</div>`,
              });
            }
          } catch (mailErr) {
            console.warn("credit alert mail failed", mailErr);
          }
        }
        return json({ error: "extract_failed" }, 502);
      }
      const data = await resp.json();
      console.log("extract-words response", JSON.stringify((data.content || []).map((x) => x.type)), data.stop_reason, JSON.stringify(data.usage));
      const text = (data?.content || []).map((c) => c.text || "").join("");
      const match = text.match(/\{[\s\S]*\}/);
      const parsed = match ? JSON.parse(match[0]) : { words: [] };
      const words = Array.from(
        new Set(
          (Array.isArray(parsed.words) ? parsed.words : [])
            .map((w) => String(w).toLowerCase().trim())
            .filter((w) => /^[a-z][a-z'-]{2,24}$/.test(w))
        )
      ).slice(0, 25);
      console.log("extract-words raw", text.slice(0, 300), "final", JSON.stringify(words));
      return json({ words, photo });
    } catch (e) {
      console.error("extract-words exception", String(e), String(e && e.stack).slice(0, 400));
      await refund();
      return json({ error: "extract_failed" }, 502);
    }
  }
  // Child profiles (premium: up to 4 learners per account). Profile 0 is the
  // account's own progress row; profiles 1-3 are extra rows keyed "<id>:p<n>"
  // in the same user_progress table, and the list of names/avatars is one more
  // row keyed "<id>:profiles". Every key starts with the session's own id, so
  // an account can only ever reach its own children.
  if (route === "/profiles" && request.method === "GET") {
    const session = await getSessionUser(request, env);
    if (!session || (session.role !== "admin" && session.role !== "paid")) return json({ error: "unauthorized" }, 401);
    const row = await env.DB.prepare("SELECT progress_json FROM user_progress WHERE account_key = ?").bind(`${session.id}:profiles`).first();
    let profiles = null;
    try { profiles = row ? JSON.parse(row.progress_json).profiles : null; } catch (e) { profiles = null; }
    return json({ profiles: cleanProfiles(profiles) });
  }

  if (route === "/profiles" && request.method === "PUT") {
    const session = await getSessionUser(request, env);
    if (!session || (session.role !== "admin" && session.role !== "paid")) return json({ error: "unauthorized" }, 401);
    let body;
    try { body = await request.json(); } catch (e) { return json({ error: "bad_request" }, 400); }
    if (!body || !Array.isArray(body.profiles)) return json({ error: "bad_request" }, 400);
    const profiles = cleanProfiles(body.profiles);
    await env.DB.prepare(
      `INSERT INTO user_progress (account_key, progress_json, updated_at) VALUES (?, ?, ?)
       ON CONFLICT(account_key) DO UPDATE SET progress_json = excluded.progress_json, updated_at = excluded.updated_at`
    ).bind(`${session.id}:profiles`, JSON.stringify({ profiles }), Date.now()).run();
    return json({ ok: true, profiles });
  }

  // Removes one extra child's saved progress (the learner slot itself is
  // dropped from the list by the client's PUT /profiles).
  if (route === "/profiles/progress" && request.method === "DELETE") {
    const session = await getSessionUser(request, env);
    if (!session || (session.role !== "admin" && session.role !== "paid")) return json({ error: "unauthorized" }, 401);
    const n = Number(url.searchParams.get("p"));
    if (!Number.isInteger(n) || n < 1 || n > 3) return json({ error: "bad_request" }, 400);
    await env.DB.prepare("DELETE FROM user_progress WHERE account_key = ?").bind(`${session.id}:p${n}`).run();
    await env.DB.prepare("DELETE FROM house_saves WHERE account_key = ?").bind(houseRowKey(session.id, n)).run(); // the removed child's Koala House
    return json({ ok: true });
  }

  if (route === "/words" && (request.method === "PUT" || request.method === "DELETE")) {
    const session = await getSessionUser(request, env);
    if (!session || (session.role !== "admin" && session.role !== "paid")) {
      return json({ error: "unauthorized" }, 401);
    }
    // Admin writes land in the shared pool (owner_id NULL, visible to
    // everyone); a paid account's writes are scoped to its own owner_id and
    // never touch anyone else's words, admin's shared pool included.
    const ownerId = session.role === "admin" ? null : session.id;

    let body;
    try {
      body = await request.json();
    } catch (e) {
      return json({ error: "bad_request" }, 400);
    }

    if (request.method === "DELETE") {
      const ids = Array.isArray(body && body.ids) ? body.ids.filter((id) => typeof id === "string") : [];
      if (ids.length === 0) return json({ error: "bad_request" }, 400);
      if (ids.length > MAX_WORDS_PER_REQUEST) return json({ error: "too_many" }, 413);
      await env.DB.batch(
        ids.map((id) =>
          ownerId === null
            ? env.DB.prepare("DELETE FROM shared_words WHERE id = ? AND owner_id IS NULL").bind(id)
            : env.DB.prepare("DELETE FROM shared_words WHERE id = ? AND owner_id = ?").bind(id, ownerId)
        )
      );
      return json({ deleted: ids.length });
    }

    const words = Array.isArray(body && body.words) ? body.words.map(cleanWord).filter(Boolean) : [];
    if (words.length === 0) return json({ error: "bad_request" }, 400);
    if (words.length > MAX_WORDS_PER_REQUEST) return json({ error: "too_many" }, 413);

    const now = Date.now();
    // withPos=false is the pre-migration shape (no pos column yet), used only if
    // the live database hasn't had migrations/0010 applied when this is deployed.
    const buildStatements = (withPos) =>
      words.map((w) =>
        env.DB.prepare(
          `INSERT INTO shared_words
             (id, word, definition_en, definition_ko, level_en, level_ko, ${withPos ? "pos, " : ""}example,
              no_definition_en, no_definition_ko, source, owner_id, created_at, updated_at)
           VALUES (${withPos ? "?, " : ""}?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(id) DO UPDATE SET
             word = excluded.word,
             definition_en = excluded.definition_en,
             definition_ko = excluded.definition_ko,
             level_en = excluded.level_en,
             level_ko = excluded.level_ko,
             ${withPos ? "pos = excluded.pos," : ""}
             example = excluded.example,
             no_definition_en = excluded.no_definition_en,
             no_definition_ko = excluded.no_definition_ko,
             source = excluded.source,
             updated_at = excluded.updated_at
           WHERE shared_words.owner_id IS excluded.owner_id`
        ).bind(
          ...[w.id, w.word, w.definition_en, w.definition_ko, w.level_en, w.level_ko],
          ...(withPos ? [w.pos] : []),
          ...[w.example, w.no_definition_en, w.no_definition_ko, w.source, ownerId, w.created_at, now]
        )
      );
    let posSaved = true;
    try {
      await env.DB.batch(buildStatements(true));
    } catch (e) {
      if (!/\bpos\b/i.test(String(e && e.message))) throw e;
      // The live table has no pos column yet (migration 0010 not applied).
      // Previously this silently saved every word WITHOUT its part of speech,
      // so it vanished on the next login. Add the column on the spot and
      // retry; only if that is impossible fall back to the old shape — and
      // then say so in the response instead of hiding it.
      try {
        await env.DB.prepare("ALTER TABLE shared_words ADD COLUMN pos TEXT").run();
        await env.DB.batch(buildStatements(true));
      } catch (e2) {
        await env.DB.batch(buildStatements(false));
        posSaved = false;
      }
    }
    return json({ saved: words.length, posSaved });
  }

  // My Koala item management (admin-added items only — see migrations/0014_koala_items.sql
  // for why the built-in items stay hardcoded in public/js/koala-core.js instead of living
  // here too). The client merges these additively on top of its built-in catalog.
  // Stage 5 S9 (2026-11-17): the old Study Room and Pop-out house are gone, so only the 3D
  // wardrobe's clothing ('character') can be created or edited. Old 'studyroom' / 'house'
  // rows can still be read (wallets that own them keep them) and deleted.
  const KOALA_ITEM_KINDS = ["character", "studyroom", "house"];
  const KOALA_ITEM_WRITE_KINDS = ["character"];
  const KOALA_UNLOCK_TYPES = ["free", "coins", "streak", "badge"];
  function itemRowToJson(r) {
    return {
      id: r.id, kind: r.kind, cat: r.cat,
      name: { ko: r.name_ko, en: r.name_en },
      unlock: { type: r.unlock_type, value: r.unlock_value },
      price: r.price || 0,
      season: r.season_from && r.season_to ? { from: JSON.parse(r.season_from), to: JSON.parse(r.season_to) } : null,
      w: r.w ?? null, d: r.d ?? null, where: r.where_placement || null,
      parts: r.parts_json ? JSON.parse(r.parts_json) : null,
      imageKey: r.image_key || null, imageKey2d: r.image_key_2d || null,
      fit: r.fit_json ? JSON.parse(r.fit_json) : null,
      fit2d: r.fit2d_json ? JSON.parse(r.fit2d_json) : null,
      sortOrder: r.sort_order || 0,
    };
  }
  // where a picture sits on the koala: {x,y,w,h}. 3D: pixels of the 3D koala picture (~1000 wide); 2D: units of the flat koala (200 wide)
  function parseFit(f, minSide = 20, maxSide = 2000) {
    if (!f || typeof f !== "object") return null;
    const x = Number(f.x), y = Number(f.y), w = Number(f.w), h = Number(f.h);
    if (![x, y, w, h].every(Number.isFinite) || w < minSide || h < minSide || w > maxSide || h > maxSide || Math.abs(x) > 3000 || Math.abs(y) > 3000) return null;
    const r1 = (v) => Math.round(v * 10) / 10;
    return JSON.stringify({ x: r1(x), y: r1(y), w: r1(w), h: r1(h) });
  }
  function categoryRowToJson(r) {
    return { kind: r.kind, id: r.id, label: { ko: r.label_ko, en: r.label_en }, iconUrl: itemImageUrl(r.icon_path), sortOrder: r.sort_order || 0 };
  }
  function itemImageUrl(key) {
    if (!key) return null;
    return key.startsWith("r2:") ? `/api/items/image/${encodeURIComponent(key.slice(3))}` : key;
  }

  if (route === "/items" && request.method === "GET") {
    const kind = url.searchParams.get("kind");
    if (!KOALA_ITEM_KINDS.includes(kind)) return json({ error: "bad_request" }, 400);
    const { results } = await env.DB.prepare("SELECT * FROM items WHERE kind = ? AND active = 1 ORDER BY sort_order ASC, created_at ASC").bind(kind).all();
    const items = (results || []).map(itemRowToJson).map((it) => Object.assign(it, {
      imageUrl: itemImageUrl(it.imageKey), imageUrl2d: itemImageUrl(it.imageKey2d),
    }));
    return json({ items });
  }

  if (route === "/item-categories" && request.method === "GET") {
    const kind = url.searchParams.get("kind");
    if (!KOALA_ITEM_KINDS.includes(kind)) return json({ error: "bad_request" }, 400);
    const { results } = await env.DB.prepare("SELECT * FROM item_categories WHERE kind = ? AND active = 1 ORDER BY sort_order ASC, created_at ASC").bind(kind).all();
    return json({ categories: (results || []).map(categoryRowToJson) });
  }

  if (route === "/items/manifest" && request.method === "GET") {
    // House-only: the admin-added items reshaped into /img/house/manifest.json's
    // own format, so koala-house-ui.js can merge it straight into KoalaHouse.setManifest().
    const { results } = await env.DB.prepare("SELECT id, image_key, w, d FROM items WHERE kind = 'house' AND active = 1 AND image_key IS NOT NULL").all();
    const manifest = {};
    for (const r of results || []) {
      const src = itemImageUrl(r.image_key);
      if (src) manifest[r.id] = { src, wpx: Math.max(60, (r.w || 1) * 64), ratio: r.d && r.w ? r.d / r.w : 1, ax: 0.5, ay: 0.9 };
    }
    return json(manifest);
  }

  if (route.startsWith("/items/image/") && request.method === "GET") {
    if (!env.ITEM_IMAGES) return json({ error: "not_found" }, 404);
    const key = decodeURIComponent(route.slice("/items/image/".length));
    const obj = await env.ITEM_IMAGES.get(key);
    if (!obj) return json({ error: "not_found" }, 404);
    return new Response(obj.body, {
      headers: { "content-type": obj.httpMetadata?.contentType || "image/webp", "cache-control": "public, max-age=31536000, immutable" },
    });
  }

  if (route === "/admin/items/upload-image" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    if (!env.ITEM_IMAGES) return json({ error: "server_not_configured" }, 500);
    let body;
    try { body = await request.json(); } catch (e) { return json({ error: "bad_request" }, 400); }
    const image = typeof body?.image === "string" ? body.image : "";
    const mediaType = ["image/jpeg", "image/png", "image/webp"].includes(body?.mediaType) ? body.mediaType : "";
    if (!image || !mediaType || image.length > 8000000) return json({ error: "bad_image" }, 400);
    let bytes;
    try {
      const bin = atob(image);
      bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    } catch (e) {
      return json({ error: "bad_image" }, 400);
    }
    const ext = mediaType === "image/png" ? "png" : mediaType === "image/jpeg" ? "jpg" : "webp";
    const key = `items/${genId()}.${ext}`;
    await env.ITEM_IMAGES.put(key, bytes, { httpMetadata: { contentType: mediaType } });
    return json({ imageKey: `r2:${key}` });
  }

  if (route === "/admin/item-categories" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    let body;
    try { body = await request.json(); } catch (e) { return json({ error: "bad_request" }, 400); }
    const kind = KOALA_ITEM_WRITE_KINDS.includes(body?.kind) ? body.kind : "";
    const id = typeof body?.id === "string" ? body.id.trim().slice(0, 40) : "";
    const labelKo = typeof body?.label?.ko === "string" ? body.label.ko.trim().slice(0, 40) : "";
    const labelEn = typeof body?.label?.en === "string" ? body.label.en.trim().slice(0, 40) : "";
    if (!kind || !/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(id) || !labelKo || !labelEn) return json({ error: "bad_request" }, 400);
    const exists = await env.DB.prepare("SELECT 1 FROM item_categories WHERE kind = ? AND id = ?").bind(kind, id).first();
    if (exists) return json({ error: "duplicate" }, 409);
    const iconPath = typeof body?.iconKey === "string" && body.iconKey ? body.iconKey.slice(0, 200) : null;
    const now = Date.now();
    await env.DB.prepare(
      "INSERT INTO item_categories (kind, id, label_ko, label_en, icon_path, sort_order, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    ).bind(kind, id, labelKo, labelEn, iconPath, Number.isInteger(body?.sortOrder) ? body.sortOrder : 0, now, now).run();
    return json({ ok: true });
  }

  if (route.startsWith("/admin/item-categories/") && (request.method === "PUT" || request.method === "PATCH")) {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    const parts = route.slice("/admin/item-categories/".length).split("/");
    const kind = parts[0], id = decodeURIComponent(parts[1] || "");
    if (!KOALA_ITEM_WRITE_KINDS.includes(kind) || !id) return json({ error: "bad_request" }, 400);
    let body;
    try { body = await request.json(); } catch (e) { return json({ error: "bad_request" }, 400); }
    const row = await env.DB.prepare("SELECT * FROM item_categories WHERE kind = ? AND id = ?").bind(kind, id).first();
    if (!row) return json({ error: "not_found" }, 404);
    if (request.method === "PATCH") {
      const active = body?.active ? 1 : 0;
      await env.DB.prepare("UPDATE item_categories SET active = ?, updated_at = ? WHERE kind = ? AND id = ?").bind(active, Date.now(), kind, id).run();
      return json({ ok: true });
    }
    const labelKo = typeof body?.label?.ko === "string" ? body.label.ko.trim().slice(0, 40) : row.label_ko;
    const labelEn = typeof body?.label?.en === "string" ? body.label.en.trim().slice(0, 40) : row.label_en;
    const sortOrder = Number.isInteger(body?.sortOrder) ? body.sortOrder : row.sort_order;
    if (!labelKo || !labelEn) return json({ error: "bad_request" }, 400);
    await env.DB.prepare("UPDATE item_categories SET label_ko = ?, label_en = ?, sort_order = ?, updated_at = ? WHERE kind = ? AND id = ?")
      .bind(labelKo, labelEn, sortOrder, Date.now(), kind, id).run();
    return json({ ok: true });
  }

  // Delete an admin-added category. Refused while any item still sits in it, so nothing is orphaned.
  if (route.startsWith("/admin/item-categories/") && request.method === "DELETE") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    const parts = route.slice("/admin/item-categories/".length).split("/");
    const kind = parts[0], id = decodeURIComponent(parts[1] || "");
    if (!KOALA_ITEM_KINDS.includes(kind) || !id) return json({ error: "bad_request" }, 400);
    const row = await env.DB.prepare("SELECT 1 FROM item_categories WHERE kind = ? AND id = ?").bind(kind, id).first();
    if (!row) return json({ error: "not_found" }, 404);
    const used = await env.DB.prepare("SELECT COUNT(*) AS n FROM items WHERE kind = ? AND cat = ?").bind(kind, id).first();
    if (used && used.n > 0) return json({ error: "not_empty", count: used.n }, 409);
    await env.DB.prepare("DELETE FROM item_categories WHERE kind = ? AND id = ?").bind(kind, id).run();
    return json({ ok: true });
  }

  // Delete an admin-added item for good, and its pictures. Built-in items are not in this table.
  if (route.startsWith("/admin/items/") && request.method === "DELETE") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    const id = decodeURIComponent(route.slice("/admin/items/".length));
    if (!id) return json({ error: "bad_request" }, 400);
    const row = await env.DB.prepare("SELECT image_key, image_key_2d FROM items WHERE id = ?").bind(id).first();
    if (!row) return json({ error: "not_found" }, 404);
    await env.DB.prepare("DELETE FROM items WHERE id = ?").bind(id).run();
    if (env.ITEM_IMAGES) {
      for (const k of [row.image_key, row.image_key_2d]) {
        if (k && k.startsWith("r2:")) { try { await env.ITEM_IMAGES.delete(k.slice(3)); } catch (e) { /* the row is gone; a leftover picture is harmless */ } }
      }
    }
    return json({ ok: true });
  }

  if (route === "/admin/items" && request.method === "POST") {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    let body;
    try { body = await request.json(); } catch (e) { return json({ error: "bad_request" }, 400); }
    const kind = KOALA_ITEM_WRITE_KINDS.includes(body?.kind) ? body.kind : "";
    const id = typeof body?.id === "string" ? body.id.trim().slice(0, 40) : "";
    const cat = typeof body?.cat === "string" ? body.cat.trim().slice(0, 40) : "";
    const nameKo = typeof body?.name?.ko === "string" ? body.name.ko.trim().slice(0, 60) : "";
    const nameEn = typeof body?.name?.en === "string" ? body.name.en.trim().slice(0, 60) : "";
    const unlockType = KOALA_UNLOCK_TYPES.includes(body?.unlock?.type) ? body.unlock.type : "";
    const unlockValue = body?.unlock?.value != null ? String(body.unlock.value).slice(0, 40) : null;
    if (!kind || !/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(id) || !cat || !nameKo || !nameEn || !unlockType) return json({ error: "bad_request" }, 400);
    const exists = await env.DB.prepare("SELECT 1 FROM items WHERE id = ?").bind(id).first();
    if (exists) return json({ error: "duplicate" }, 409);
    const price = unlockType === "coins" ? Math.max(0, Math.min(100000, Number(unlockValue) || 0)) : 0;
    let w = null, d = null, wherePlacement = null, partsJson = null;
    if (kind === "house") {
      w = Math.max(1, Math.min(8, Number(body?.w) || 1));
      d = Math.max(1, Math.min(8, Number(body?.d) || 1));
      wherePlacement = ["in", "out", "both"].includes(body?.where) ? body.where : "in";
      // A simple flat placeholder box: just enough for the hit box / drag
      // handles, since the real picture is drawn from image_key instead
      // (see /img/house/manifest.json's mechanism, reused in /items/manifest).
      partsJson = JSON.stringify([{ t: "b", x: 0, y: 0, z: 0, w, d, h: 10, c: "#cfe8df" }]);
    }
    const seasonFrom = Array.isArray(body?.season?.from) ? JSON.stringify(body.season.from.slice(0, 2).map(Number)) : null;
    const seasonTo = Array.isArray(body?.season?.to) ? JSON.stringify(body.season.to.slice(0, 2).map(Number)) : null;
    const imageKey = typeof body?.imageKey === "string" ? body.imageKey.slice(0, 200) : null;
    const imageKey2d = kind !== "house" && typeof body?.imageKey2d === "string" ? body.imageKey2d.slice(0, 200) : null;
    const now = Date.now();
    await env.DB.prepare(
      `INSERT INTO items (id, kind, cat, name_ko, name_en, unlock_type, unlock_value, price, season_from, season_to, w, d, where_placement, parts_json, image_key, image_key_2d, fit_json, fit2d_json, created_by, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(id, kind, cat, nameKo, nameEn, unlockType, unlockValue, price, seasonFrom, seasonTo, w, d, wherePlacement, partsJson, imageKey, imageKey2d, kind === "character" ? parseFit(body?.fit) : null, kind === "character" ? parseFit(body?.fit2d, 3, 400) : null, session.id, now, now).run();
    return json({ ok: true, id });
  }

  if (route.startsWith("/admin/items/") && (request.method === "PUT" || request.method === "PATCH")) {
    const session = await getSessionUser(request, env);
    if (!session || session.role !== "admin") return json({ error: "unauthorized" }, 401);
    const id = decodeURIComponent(route.slice("/admin/items/".length));
    if (!id) return json({ error: "bad_request" }, 400);
    const row = await env.DB.prepare("SELECT * FROM items WHERE id = ?").bind(id).first();
    if (!row) return json({ error: "not_found" }, 404);
    let body;
    try { body = await request.json(); } catch (e) { return json({ error: "bad_request" }, 400); }
    if (request.method === "PATCH") {
      const active = body?.active ? 1 : 0;
      await env.DB.prepare("UPDATE items SET active = ?, updated_at = ? WHERE id = ?").bind(active, Date.now(), id).run();
      return json({ ok: true });
    }
    const nameKo = typeof body?.name?.ko === "string" ? body.name.ko.trim().slice(0, 60) : row.name_ko;
    const nameEn = typeof body?.name?.en === "string" ? body.name.en.trim().slice(0, 60) : row.name_en;
    const unlockType = KOALA_UNLOCK_TYPES.includes(body?.unlock?.type) ? body.unlock.type : row.unlock_type;
    const unlockValue = body?.unlock?.value != null ? String(body.unlock.value).slice(0, 40) : row.unlock_value;
    const price = unlockType === "coins" ? Math.max(0, Math.min(100000, Number(unlockValue) || 0)) : 0;
    const imageKey = typeof body?.imageKey === "string" && body.imageKey ? body.imageKey.slice(0, 200) : row.image_key;
    const imageKey2d = row.kind !== "house" && typeof body?.imageKey2d === "string" && body.imageKey2d ? body.imageKey2d.slice(0, 200) : row.image_key_2d;
    if (!nameKo || !nameEn) return json({ error: "bad_request" }, 400);
    await env.DB.prepare(
      "UPDATE items SET name_ko = ?, name_en = ?, unlock_type = ?, unlock_value = ?, price = ?, image_key = ?, image_key_2d = ?, fit_json = ?, fit2d_json = ?, updated_at = ? WHERE id = ?"
    ).bind(nameKo, nameEn, unlockType, unlockValue, price, imageKey, imageKey2d, row.kind === "character" && body?.fit ? (parseFit(body.fit) || row.fit_json) : row.fit_json, row.kind === "character" && body?.fit2d ? (parseFit(body.fit2d, 3, 400) || row.fit2d_json) : row.fit2d_json, Date.now(), id).run();
    return json({ ok: true });
  }

  return json({ error: "not_found" }, 404);
}
