// NAPLAN Prep Phase 6 (2026-12-07): limits by tier, coins, learning indicators, mistakes, review card, weekly line.
// Decisions: docs/naplan/phase0-decisions.md (5 tiers, 7 hints & coins, 4-step indicator) and plan-v2.md Phase 6.
//
//   Tier      Practice (per domain per day)   Full Test                       Records
//   guest     settings.guestDaily (10)        none (sign in)                  none (round result only)
//   free      settings.freeDaily (30)         Test A of each domain, once     indicators, recent tests, last 10 mistakes
//   premium   unlimited                       every form, retakes             + trends, recommendations, all mistakes, review card
//   admin     like premium
// Counted in daily_usage (mode "nap:<domain>", day = days since 1970 of the Sydney date), one per question answered.
// Coins: naplan_coins (migration 0024) decides each amount once; the app adds it to the wallet with the key it gets.
//
//   GET /api/naplan/progress?slot=&year=     -> { tier, strands, tests, trend?, recommend?, review?, mistakes }
//   GET /api/naplan/mistakes?slot=&year=&domain= -> { tier, total, items:[{ item, myAnswer, answer, explain, hints, mistake, source, at }] }
//   GET/PUT /api/admin/naplan/settings       -> { settings, defaults, log }
import TypingCore from "../public/js/typing-core.js";
import { getBank, publicItem, explanation, mistakeFor, langOf, DOMAINS } from "./naplan/bank.js";
import { guestId } from "./usage.js";

// adaptive (Phase 10): 0 = the Auto level is hidden from students (admins still see it to try it), 1 = shown to everyone
export const NAP_DEFAULTS = { guestDaily: 10, freeDaily: 30, coinCorrect: 2, coinDailyCap: 40, testBonus: 30, testBonusMinPct: 80, adaptive: 0 };
const RANGE = { guestDaily: [0, 100], freeDaily: [0, 500], coinCorrect: [0, 20], coinDailyCap: [0, 500], testBonus: [0, 500], testBonusMinPct: [0, 100], adaptive: [0, 1] };
const KEY = "naplan_settings";
const FREE_MISTAKES = 10, MAX_MISTAKES = 200, HISTORY = 3000;
const REVIEW_GAPS = [0, 1, 3]; // a mistake asks for review the same day, the next day and 3 days later

export const LEVEL_IDS = ["starting", "practising", "nearly", "gotit"];
const day = (now) => TypingCore.sydneyDay(now);
const dayNum = (d) => Math.round(Date.parse(d + "T00:00:00Z") / 86400000);
const int = (v, lo, hi, d) => { const n = Math.floor(Number(v)); return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : d; };

/* ---------------- settings (admin: NAPLAN tab) ---------------- */

export function checkNapSettings(raw) {
  const out = { ...NAP_DEFAULTS }, errors = [];
  for (const k of Object.keys(RANGE)) {
    if (!raw || raw[k] === undefined) continue;
    const n = Number(raw[k]);
    if (!Number.isInteger(n) || n < RANGE[k][0] || n > RANGE[k][1]) errors.push(k);
    else out[k] = n;
  }
  return { settings: out, errors };
}
export async function readNapSettings(env) {
  try {
    const row = await env.DB.prepare("SELECT value FROM site_settings WHERE key = ?").bind(KEY).first();
    if (!row) return { settings: { ...NAP_DEFAULTS }, log: [] };
    const v = JSON.parse(row.value);
    return { settings: checkNapSettings(v).settings, log: Array.isArray(v.log) ? v.log : [] };
  } catch (e) {
    return { settings: { ...NAP_DEFAULTS }, log: [] };
  }
}

/* ---------------- tiers and the daily count ---------------- */

export function tierOf(session) {
  if (!session) return "guest";
  if (session.role === "admin") return "admin";
  if (session.role === "paid") return "premium";
  return "free";
}
export const isPremium = (tier) => tier === "premium" || tier === "admin";

// Who is counted: the account (all devices, all child profiles share the parent's allowance — free has one profile) or the signed cookie.
export async function napWho(request, env, session) {
  if (session) return { who: "u:" + session.id, setCookie: null };
  const g = await guestId(request, env);
  return { who: "g:" + g.id, setCookie: g.setCookie };
}
export function napCap(tier, settings) {
  if (tier === "guest") return settings.guestDaily;
  if (tier === "free") return settings.freeDaily;
  return null;
}
export async function napUsed(env, who, domain, now) {
  const r = await env.DB.prepare("SELECT n FROM daily_usage WHERE day = ? AND who = ? AND mode = ?").bind(dayNum(day(now)), who, "nap:" + domain).first();
  return (r && Number(r.n)) || 0;
}
// Takes one question from today's allowance. false = none left (never goes past the cap, even with two tabs).
export async function napTake(env, who, domain, cap, now) {
  if (cap === null) return true;
  if (cap <= 0) return false;
  const r = await env.DB.prepare(
    "INSERT INTO daily_usage (day, who, mode, n) VALUES (?, ?, ?, 1) ON CONFLICT(day, who, mode) DO UPDATE SET n = daily_usage.n + 1 WHERE daily_usage.n < ? RETURNING n"
  ).bind(dayNum(day(now)), who, "nap:" + domain, cap).first();
  return !!r;
}
export async function napLimit(env, who, tier, settings, domain, now) {
  const cap = napCap(tier, settings);
  if (cap === null) return null;
  const used = await napUsed(env, who, domain, now);
  return { tier, cap, used, left: Math.max(0, cap - used) };
}

/* ---------------- coins ---------------- */

const coinKey = (slot, key) => `nap:${slot}:${key}`;

// The first answer this child ever gave to a Practice question decides its coins (right: full, right with a hint: half,
// wrong: 0), up to the day's cap. Asked again (a re-sent answer) it returns the same row, so the wallet key pays once.
export async function practiceCoins(env, session, slot, it, correct, hintsUsed, attemptId, settings, now) {
  const key = "i:" + it.id;
  const old = await env.DB.prepare("SELECT n, ref FROM naplan_coins WHERE user_id = ? AND slot = ? AND key = ?").bind(session.id, slot, key).first();
  if (old) return old.ref === attemptId && Number(old.n) > 0 ? { n: Number(old.n), key: coinKey(slot, key), first: true } : { n: 0, first: false };
  let n = 0;
  if (correct) {
    n = hintsUsed > 0 ? Math.floor(settings.coinCorrect / 2) : settings.coinCorrect;
    const got = await env.DB.prepare("SELECT COALESCE(SUM(n), 0) AS s FROM naplan_coins WHERE user_id = ? AND slot = ? AND day = ? AND key LIKE 'i:%'").bind(session.id, slot, day(now)).first();
    n = Math.max(0, Math.min(n, settings.coinDailyCap - Number(got.s)));
  }
  const ins = await env.DB.prepare("INSERT OR IGNORE INTO naplan_coins (user_id, slot, key, n, day, ref, at) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .bind(session.id, slot, key, n, day(now), attemptId, now).run();
  if (!ins.meta || !ins.meta.changes) return { n: 0, first: false };
  return { n, key: n ? coinKey(slot, key) : null, first: true, capped: !!correct && n === 0 };
}

// Full Test completion bonus: once per form per child, when at least testBonusMinPct % of the questions were answered.
export async function testBonus(env, attempt, answered, settings, now) {
  const key = "f:" + attempt.form_id, slot = Number(attempt.slot) || 0;
  const total = Number(attempt.total) || 0;
  if (total && answered * 100 >= total * settings.testBonusMinPct && settings.testBonus > 0) {
    await env.DB.prepare("INSERT OR IGNORE INTO naplan_coins (user_id, slot, key, n, day, ref, at) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .bind(attempt.user_id, slot, key, settings.testBonus, day(now), attempt.id, now).run();
  }
  const row = await env.DB.prepare("SELECT n, ref, at FROM naplan_coins WHERE user_id = ? AND slot = ? AND key = ?").bind(attempt.user_id, slot, key).first();
  // handed out again only for a day (a result opened months later must not pay again once the wallet forgot the key)
  return row && row.ref === attempt.id && Number(row.n) > 0 && now - Number(row.at) < 86400000 ? { n: Number(row.n), key: coinKey(slot, key) } : null;
}

/* ---------------- learning indicator (4 steps) ---------------- */

// One answer: 1 right without hints, 0.5 right with a hint, 0 wrong.
const points = (a) => (a.correct ? (a.hints > 0 ? 0.5 : 1) : 0);
// The step for one window of the latest answers (-1 = fewer than 5, not judged yet).
export function rawStep(win) {
  const n = win.length;
  if (n < 5) return -1;
  const pct = win.reduce((s, a) => s + points(a), 0) / n;
  const clean = win.filter((a) => a.correct && !(a.hints > 0)).length / n;
  if (pct >= 0.85 && n >= 8 && clean >= 0.85 && win.some((a) => a.level !== "foundation")) return 3;
  if (pct >= 0.65) return 2;
  if (pct >= 0.4) return 1;
  return 0;
}
// Walks a topic's answers oldest first: going up is at once, going down only after 2 windows in a row below.
export function indicator(seq) {
  let cur = -1, below = 0;
  for (let i = 0; i < seq.length; i++) {
    const r = rawStep(seq.slice(Math.max(0, i - 9), i + 1));
    if (r < 0) continue;
    if (cur < 0 || r >= cur) { cur = r; below = 0; }
    else if (++below >= 2) { cur = r; below = 0; }
  }
  const win = seq.slice(-10);
  return {
    step: cur < 0 ? null : LEVEL_IDS[cur],
    need: cur < 0 ? Math.max(1, 5 - seq.length) : 0,
    pct: win.length ? Math.round((win.reduce((s, a) => s + points(a), 0) / win.length) * 100) : null,
    recent: win.length, answered: seq.length,
  };
}

/* ---------------- history ---------------- */

// Every answered question of a child (Practice + finished Full Tests — an open test never shows), oldest first.
async function history(env, userId, slot) {
  const { results } = await env.DB.prepare(
    `SELECT a.item_id, a.item_version, a.answer, a.correct, a.hints_used, a.saved_at, a.day, t.mode, t.form_id, t.id AS attempt_id, t.submitted_at
     FROM naplan_answers a JOIN naplan_attempts t ON t.id = a.attempt_id
     WHERE t.user_id = ? AND t.slot = ? AND a.answer IS NOT NULL AND (t.mode = 'practice' OR t.status IN ('submitted', 'expired'))
     ORDER BY a.saved_at DESC LIMIT ?`
  ).bind(userId, slot, HISTORY).all();
  const { byId, formById } = getBank();
  const out = [];
  for (const r of (results || []).reverse()) {
    const it = byId.get(r.item_id);
    if (!it) continue;
    const f = r.form_id ? formById.get(r.form_id) : null;
    out.push({ it, id: it.id, year: it.year, domain: it.domain, strand: it.strand, level: it.level, correct: !!r.correct, hints: Number(r.hints_used) || 0,
      at: Number(r.saved_at), day: r.day, mode: r.mode, formTitle: f ? f.title || f.id : null, attemptId: r.attempt_id, answer: r.answer, sameVersion: Number(r.item_version) === Number(it.version) });
  }
  return out;
}

// The latest answer per question that is still wrong: the mistakes notebook (newest first).
function mistakesOf(hist) {
  const last = new Map();
  for (const a of hist) last.set(a.id, a);
  // an answer given to an older version of a question (options or wording changed since) can't be shown against today's version
  return [...last.values()].filter((a) => !a.correct && a.sameVersion).sort((x, y) => y.at - x.at);
}

// Review card (Premium): a mistake asks for review on the day it happened, the next day and 3 days later. Any Practice
// answer in that topic on or after a due day (after the mistake) clears that step. Nothing is set automatically — it is only a count on a card.
export function reviewDue(hist, mistakes, now) {
  const today = dayNum(day(now));
  const practice = hist.filter((a) => a.mode === "practice");
  const byTopic = new Map();
  for (const m of mistakes) {
    const d0 = dayNum(m.day);
    let due = false;
    for (const gap of REVIEW_GAPS) {
      const dueDay = d0 + gap;
      if (dueDay > today) break;
      const done = practice.some((p) => p.year === m.year && p.domain === m.domain && p.strand === m.strand && p.at > m.at && dayNum(p.day) >= dueDay);
      if (!done) { due = true; break; }
    }
    if (!due) continue;
    const k = `${m.year}:${m.domain}:${m.strand}`;
    const t = byTopic.get(k) || { year: m.year, domain: m.domain, strand: m.strand, count: 0 };
    t.count++;
    byTopic.set(k, t);
  }
  const topics = [...byTopic.values()].sort((a, b) => b.count - a.count);
  return { count: topics.reduce((s, t) => s + t.count, 0), topics };
}

function weekStart(d) { const n = dayNum(d); return n - ((n + 3) % 7); } // Monday (1970-01-01 was a Thursday)

export async function progressFor(env, session, slot, year, now) {
  const tier = tierOf(session);
  const hist = (await history(env, session.id, slot)).filter((a) => !year || a.year === year);
  const topics = new Map();
  for (const a of hist) {
    const k = `${a.year}:${a.domain}:${a.strand}`;
    if (!topics.has(k)) topics.set(k, []);
    topics.get(k).push(a);
  }
  const strands = [...topics.entries()].map(([k, seq]) => Object.assign({ year: seq[0].year, domain: seq[0].domain, strand: seq[0].strand, last: seq[seq.length - 1].at }, indicator(seq)));
  const { results: tests } = await env.DB.prepare(
    "SELECT id, form_id, year, domain, score, total, submitted_at, status FROM naplan_attempts WHERE user_id = ? AND slot = ? AND mode = 'test' AND status IN ('submitted', 'expired') ORDER BY submitted_at DESC LIMIT 5"
  ).bind(session.id, slot).all();
  const { formById } = getBank();
  const mistakes = mistakesOf(hist);
  const out = {
    tier, slot, strands,
    tests: (tests || []).filter((t) => !year || Number(t.year) === year).map((t) => ({ attemptId: t.id, formId: t.form_id, title: (formById.get(t.form_id) || {}).title || t.form_id, year: Number(t.year), domain: t.domain, score: Number(t.score) || 0, total: Number(t.total) || 0, at: Number(t.submitted_at) })),
    mistakes: { total: mistakes.length, shown: isPremium(tier) ? Math.min(mistakes.length, MAX_MISTAKES) : Math.min(mistakes.length, FREE_MISTAKES) },
    answered: hist.length,
  };
  if (isPremium(tier)) {
    // Trend: share right (hint = half) per week, the last 6 weeks, per domain.
    const thisWeek = weekStart(day(now));
    const trend = {};
    for (const a of hist) {
      const w = (thisWeek - weekStart(a.day)) / 7;
      if (w < 0 || w > 5) continue;
      const t = (trend[a.domain] = trend[a.domain] || Array.from({ length: 6 }, (_, i) => ({ weeksAgo: 5 - i, n: 0, pts: 0 })));
      const cell = t[5 - w];
      cell.n++; cell.pts += points(a);
    }
    for (const d of Object.keys(trend)) trend[d] = trend[d].map((c) => ({ weeksAgo: c.weeksAgo, n: c.n, pct: c.n ? Math.round((c.pts / c.n) * 100) : null }));
    out.trend = trend;
    // Recommend: the 2 weakest judged topics that are not "Got it!" yet.
    out.recommend = strands.filter((s) => s.step && s.step !== "gotit").sort((a, b) => a.pct - b.pct || b.last - a.last).slice(0, 2)
      .map((s) => ({ year: s.year, domain: s.domain, strand: s.strand, step: s.step }));
    out.review = reviewDue(hist, mistakes, now);
  }
  return out;
}

export async function mistakesFor(env, session, slot, year, domain, lang) {
  const tier = tierOf(session);
  const hist = await history(env, session.id, slot);
  let list = mistakesOf(hist).filter((a) => (!year || a.year === year) && (!domain || a.domain === domain));
  const total = list.length;
  list = list.slice(0, isPremium(tier) ? MAX_MISTAKES : FREE_MISTAKES);
  return {
    tier, total,
    items: list.map((a) => {
      let given = null;
      try { given = JSON.parse(a.answer); } catch (e) { /* stored by the server, always JSON */ }
      return Object.assign({ item: publicItem(a.it), myAnswer: given, at: a.at, source: a.mode === "test" ? { mode: "test", title: a.formTitle } : { mode: "practice" } },
        explanation(a.it, lang), { mistake: mistakeFor(a.it, given, lang) });
    }),
  };
}

// One line for the weekly report: questions this week (Practice + finished tests), share right, tests finished.
export async function naplanWeek(env, userId, slot, now = Date.now()) {
  try {
    const since = now - 7 * 86400000;
    const r = await env.DB.prepare(
      `SELECT COUNT(*) AS n, COALESCE(SUM(a.correct), 0) AS r FROM naplan_answers a JOIN naplan_attempts t ON t.id = a.attempt_id
       WHERE t.user_id = ? AND t.slot = ? AND a.answer IS NOT NULL AND a.saved_at >= ? AND (t.mode = 'practice' OR t.status IN ('submitted', 'expired'))`
    ).bind(userId, slot, since).first();
    const t = await env.DB.prepare("SELECT COUNT(*) AS n FROM naplan_attempts WHERE user_id = ? AND slot = ? AND mode = 'test' AND status IN ('submitted', 'expired') AND submitted_at >= ?").bind(userId, slot, since).first();
    const n = Number(r && r.n) || 0, tests = Number(t && t.n) || 0;
    return n || tests ? { n, right: Number(r.r) || 0, tests } : null;
  } catch (e) { return null; }
}

/* ---------------- routes ---------------- */

export async function handleNaplanProgress(route, request, env, url, h, session, slotOf) {
  if (route === "/admin/naplan/settings") {
    if (!session || session.role !== "admin") return h.json({ error: "unauthorized" }, 401);
    if (request.method === "GET") { const s = await readNapSettings(env); return h.json({ settings: s.settings, defaults: NAP_DEFAULTS, ranges: RANGE, log: s.log }); }
    if (request.method === "PUT") {
      let body;
      try { body = await request.json(); } catch (e) { return h.json({ error: "bad_request" }, 400); }
      const { settings, errors } = checkNapSettings(body);
      if (errors.length) return h.json({ error: "invalid", fields: errors }, 400);
      const prev = await readNapSettings(env);
      const log = [{ at: Date.now(), by: session.id, before: prev.settings, after: settings }].concat(prev.log).slice(0, 20);
      await env.DB.prepare("INSERT INTO site_settings (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at")
        .bind(KEY, JSON.stringify({ ...settings, log }), Date.now()).run();
      return h.json({ settings, defaults: NAP_DEFAULTS, ranges: RANGE, log });
    }
    return h.json({ error: "method_not_allowed" }, 405);
  }
  if (request.method !== "GET") return null;
  const now = Date.now();
  const year = int(url.searchParams.get("year"), 0, 12, 0) || null;
  if (route === "/naplan/limits") {
    // today's Practice allowance per domain (guests: by the signed cookie)
    const { settings } = await readNapSettings(env);
    const tier = tierOf(session);
    const { who, setCookie } = await napWho(request, env, session);
    const out = { tier, domains: {} };
    for (const d of DOMAINS) out.domains[d] = await napLimit(env, who, tier, settings, d, now);
    return h.json(out, 200, setCookie ? { "set-cookie": setCookie } : {});
  }
  if (route === "/naplan/progress") {
    if (!session) return h.json({ tier: "guest" });
    return h.json(await progressFor(env, session, slotOf(url.searchParams.get("slot")), year, now));
  }
  if (route === "/naplan/mistakes") {
    if (!session) return h.json({ error: "login_required" }, 401);
    const domain = url.searchParams.get("domain") || null;
    return h.json(await mistakesFor(env, session, slotOf(url.searchParams.get("slot")), year, domain, langOf(request, url)));
  }
  return null;
}
