// NAPLAN Prep API (Phase 1, 2026-12-06). Plan: docs/naplan/plan-v2.md. Tables: migrations/0023_naplan.sql.
// Items, forms and rules: worker/naplan/ (never under public/). The browser only ever gets publicItem()s until an
// item is answered (Practice) or the test is over (Full Test).
//
// Students
//   GET  /api/naplan/meta                                   -> { years, domains, levels, counts: { "3:numeracy": { foundation, yearlevel, advanced } } }
//   POST /api/naplan/practice/start  { year, domain, level?, strand?, n?, slot?, exclude? }
//        -> { attemptId|null, items:[publicItem], reason? }      (guests: attemptId null, nothing stored, exclude = ids seen today)
//   POST /api/naplan/practice/hint   { attemptId?, itemId, n } -> { hints:[...first n], hintCount }
//   POST /api/naplan/practice/answer { attemptId?, itemId, answer, hintsUsed?, ms? }
//        -> { correct, hintsUsed, answer, explain, hints, distractorAnalysis, mistake, alreadyAnswered? }
//   GET  /api/naplan/example?year=&domain=&strand=&level=     -> { example|null }   (worked example, Phase 3)
//   GET  /api/naplan/forms?year=&domain=                    -> { forms:[{ id, title, version, minutes, itemCount }] }
//   POST /api/naplan/test/start   { formId, slot? }          -> state      (sign-in needed; resumes an open sitting)
//   GET  /api/naplan/test/state?attemptId=                   -> state | { closed:true, status }
//   POST /api/naplan/test/answer  { attemptId, itemId, answer?, flagged?, ms?, clientTs? } -> { saved, savedAt, remainingMs }
//   POST /api/naplan/test/lock    { attemptId, part }        -> state
//   POST /api/naplan/test/pause   { attemptId }              -> { ok }
//   POST /api/naplan/test/submit  { attemptId }              -> result     (twice = same result)
//   GET  /api/naplan/test/result?attemptId=                  -> result     (only once submitted / expired)
//   POST /api/naplan/report       { itemId, reason }         -> { ok }     (signed-in error report)
// Admin
//   GET  /api/admin/naplan/items?q=&year=&domain=&status=    -> { items:[item + state + problems], forms, rulesVersion }
//   POST /api/admin/naplan/flag   { itemId, kind, reason? }  -> { state }  kind: approve | unapprove | disable | enable | resolve
//   GET  /api/admin/naplan/log?itemId=                       -> { rows }
//   GET  /api/admin/naplan/topics?year=&domain=              -> { topics:[{ strand, practice, reviewed, live, sample, form, formLive }] }   (Phase 4)
//   POST /api/admin/naplan/bulk-approve { year, domain, strand } -> { approved }  reviewed practice items of a topic whose
//        sample the admin approved one by one (decision 8). Test-form items are never bulk-approved.
//   GET  /api/admin/naplan/examples?year=&domain=            -> { examples:[example + state + problems] }   (approve via /flag with the example id)
import TypingCore from "../public/js/typing-core.js";
import { getBank, publicItem, explanation, grade, mistakeFor, hintsFor, exampleFor, langOf, testRules, syncEdits, fileItem as fileItemOf, EDITABLE, YEARS, DOMAINS, LEVELS } from "./naplan/bank.js";
import { itemProblems, exampleProblems } from "./naplan/validate.js";
import { readNapSettings, tierOf, isPremium, napWho, napCap, napLimit, napTake, practiceCoins, testBonus, handleNaplanProgress } from "./naplan-progress.js";

const GRACE_MS = 15000;          // answers already on the way when time runs out still count
const MAX_ROUND = 20;
const DEFAULT_ROUND = 10;
const MAX_REPORTS_PER_DAY = 20;
const OPEN = ["active", "paused"];

const today = (now) => TypingCore.sydneyDay(now);
const parseIds = (s) => { try { const a = JSON.parse(s || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
const int = (v, lo, hi, d) => { const n = Math.floor(Number(v)); return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : d; };

function clampSlot(v, session) {
  if (!session || (session.role !== "paid" && session.role !== "admin")) return 0; // child profiles are Premium
  return int(v, 0, 3, 0);
}

// Current admin state of every item that has flags: latest approve/unapprove per version, disable/enable, open reports.
async function itemStates(env) {
  const { results } = await env.DB.prepare("SELECT item_id, item_version, kind, reason, created_at FROM naplan_item_flags ORDER BY id ASC").all();
  const m = new Map();
  for (const r of results || []) {
    const s = m.get(r.item_id) || { approvedVersion: null, approvedBulk: false, disabled: false, disabledReason: null, openReports: 0 };
    if (r.kind === "approve") { s.approvedVersion = Number(r.item_version); s.approvedBulk = r.reason === "bulk"; }
    else if (r.kind === "unapprove" && s.approvedVersion === Number(r.item_version)) { s.approvedVersion = null; s.approvedBulk = false; }
    else if (r.kind === "disable") { s.disabled = true; s.disabledReason = r.reason || null; }
    else if (r.kind === "enable") { s.disabled = false; s.disabledReason = null; }
    else if (r.kind === "report") s.openReports++;
    else if (r.kind === "resolve") s.openReports = 0;
    m.set(r.item_id, s);
  }
  return m;
}
const stateOf = (states, it) => states.get(it.id) || { approvedVersion: null, approvedBulk: false, disabled: false, disabledReason: null, openReports: 0 };
// A student only ever sees approved items (in the file, or approved by the admin for this exact version) that are not switched off.
// devDrafts: local testing only (wrangler dev --var NAPLAN_DEV_DRAFTS:on, visitor 127.0.0.1) — drafts and reviewed items show too.
let devDrafts = false;
// isLive: really live for students (what the admin tab shows and approves against); isVisible adds local drafts.
function isLive(it, st) {
  if (!it || it.status === "retired" || st.disabled) return false;
  return it.status === "approved" || st.approvedVersion === it.version;
}
function isVisible(it, st) { return isLive(it, st) || (devDrafts && !!it && it.status !== "retired" && !st.disabled); }
// Worked examples follow the same rule (Phase 4: the admin approves them in the NAPLAN tab, by example id).
const exampleVisible = (ex, st) => isVisible(ex, st || { approvedVersion: null, disabled: false });

async function readBody(request) { try { const b = await request.json(); return b && typeof b === "object" ? b : null; } catch (e) { return null; } }

function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

async function loadAttempt(env, id, session) {
  if (!session || typeof id !== "string" || !id) return null;
  const a = await env.DB.prepare("SELECT * FROM naplan_attempts WHERE id = ? AND user_id = ?").bind(id, session.id).first();
  return a || null;
}

/* ---------------- Practice ---------------- */

async function practiceStart(env, h, session, body, now, request) {
  const year = Number(body.year), domain = body.domain;
  if (!YEARS.includes(year) || !DOMAINS.includes(domain)) return h.json({ error: "bad_request" }, 400);
  // Phase 10 adaptive ("auto"): stage 1 is 5 year-level questions; /naplan/practice/next picks stage 2 from the result
  const auto = body.level === "auto" && domain !== "reading";
  const level = auto ? null : LEVELS.includes(body.level) ? body.level : null;
  const strand = typeof body.strand === "string" && body.strand ? body.strand : null;
  let n = int(body.n, 1, MAX_ROUND, DEFAULT_ROUND);
  // Phase 6: guests and free accounts have a daily number of Practice questions per domain (admin NAPLAN settings).
  const { settings } = await readNapSettings(env);
  const tier = tierOf(session);
  const { who, setCookie } = await napWho(request, env, session);
  const json = (data, status) => h.json(data, status || 200, setCookie ? { "set-cookie": setCookie } : {});
  const limit = await napLimit(env, who, tier, settings, domain, now);
  if (limit && limit.left <= 0) return json({ attemptId: null, items: [], reason: "limit", limit });
  if (limit) n = Math.min(n, limit.left);
  const slot = clampSlot(body.slot, session);
  const { items } = getBank();
  const states = await itemStates(env);
  // Reading: a whole text is one level (passage.level) and its questions come together, so the topic row does not apply
  const reading = domain === "reading", plv = reading ? passageLevels() : null;
  const pool = items.filter((it) => it.year === year && it.domain === domain && it.testEligibility === "practice"
    && (!level || (reading ? passageLevelOf(it, plv) : it.level) === level) && (reading || !strand || it.strand === strand) && isVisible(it, stateOf(states, it)));
  let seen;
  if (session) {
    const { results } = await env.DB.prepare(
      "SELECT a.item_id FROM naplan_answers a JOIN naplan_attempts t ON t.id = a.attempt_id WHERE t.user_id = ? AND t.slot = ? AND t.mode = 'practice' AND a.day = ? AND a.answer IS NOT NULL"
    ).bind(session.id, slot, today(now)).all();
    seen = new Set((results || []).map((r) => r.item_id));
  } else {
    seen = new Set(Array.isArray(body.exclude) ? body.exclude.slice(0, 1000).filter((x) => typeof x === "string") : []);
  }
  const fresh = pool.filter((it) => !seen.has(it.id));
  if (!fresh.length) return json({ attemptId: null, items: [], reason: pool.length ? "done_today" : "none", limit });
  if (auto) n = Math.min(n, ADAPT_STAGE);
  if (reading) n = Math.min(n, READING_PASSAGES * READING_PER_PASSAGE);
  const pick = reading ? pickByPassage(fresh, n) : auto ? pickAuto(fresh, n, "yearlevel") : shuffle(fresh.slice()).slice(0, n);
  let attemptId = null;
  if (session) {
    attemptId = crypto.randomUUID();
    await env.DB.prepare(
      "INSERT INTO naplan_attempts (id, user_id, slot, mode, year, domain, level, strand, status, item_ids, started_at, total, score, updated_at) VALUES (?, ?, ?, 'practice', ?, ?, ?, ?, 'active', ?, ?, ?, 0, ?)"
    ).bind(attemptId, session.id, slot, year, domain, auto ? "auto" : level, reading ? null : strand, JSON.stringify(pick.map((i) => i.id)), now, pick.length, now).run();
  }
  return json({ attemptId, items: pick.map(publicItem), limit, ...(auto ? { adaptive: { stage: 1, rule: ADAPT_RULE } } : {}) });
}

/* ---------- Phase 10: adaptive practice (our own branching rule, not the real NAPLAN algorithm) ----------
   Stage 1: 5 year-level questions. Stage 2 (5 more): 4–5 right -> advanced, 2–3 -> year-level, 0–1 -> foundation.
   Hints count as half right. When the chosen level has too few new questions, the nearest level fills in. */
const ADAPT_STAGE = 5;
export const ADAPT_RULE = { size: ADAPT_STAGE, up: 4, down: 1 };
export function adaptLevel(score) { return score >= ADAPT_RULE.up ? "advanced" : score <= ADAPT_RULE.down ? "foundation" : "yearlevel"; }
function pickAuto(fresh, n, want) {
  const order = { foundation: ["foundation", "yearlevel", "advanced"], yearlevel: ["yearlevel", "foundation", "advanced"], advanced: ["advanced", "yearlevel", "foundation"] }[want];
  const out = [];
  for (const lv of order) { if (out.length >= n) break; out.push(...shuffle(fresh.filter((it) => it.level === lv)).slice(0, n - out.length)); }
  return out;
}
async function practiceNext(env, h, session, body, now, request) {
  const year = Number(body.year), domain = body.domain;
  if (!YEARS.includes(year) || !DOMAINS.includes(domain) || domain === "reading") return h.json({ error: "bad_request" }, 400);
  const strand = typeof body.strand === "string" && body.strand ? body.strand : null;
  const { settings } = await readNapSettings(env);
  const tier = tierOf(session);
  const { who, setCookie } = await napWho(request, env, session);
  const json = (data, status) => h.json(data, status || 200, setCookie ? { "set-cookie": setCookie } : {});
  let score, stage1 = [], attempt = null;
  if (session) {
    attempt = await loadAttempt(env, body.attemptId, session);
    if (!attempt || attempt.mode !== "practice" || attempt.level !== "auto") return json({ error: "not_found" }, 404);
    stage1 = JSON.parse(attempt.item_ids || "[]");
    if (stage1.length > ADAPT_STAGE) return json({ error: "already" }, 409);
    const { results } = await env.DB.prepare("SELECT item_id, correct, hints_used FROM naplan_answers WHERE attempt_id = ?").bind(attempt.id).all();
    score = (results || []).filter((r) => stage1.includes(r.item_id) && r.correct).reduce((a, r) => a + (Number(r.hints_used) > 0 ? 0.5 : 1), 0);
  } else {
    // guests: the round result kept in the browser (nothing is stored for guests anyway)
    score = Math.max(0, Math.min(ADAPT_STAGE, Number(body.score) || 0));
    stage1 = Array.isArray(body.stage1) ? body.stage1.slice(0, ADAPT_STAGE).filter((x) => typeof x === "string") : [];
  }
  const want = adaptLevel(score);
  const limit = await napLimit(env, who, tier, settings, domain, now);
  let n = ADAPT_STAGE;
  if (limit) n = Math.min(n, Math.max(0, limit.left));
  const states = await itemStates(env);
  const slot = attempt ? attempt.slot : 0;
  let seen;
  if (session) {
    const { results } = await env.DB.prepare(
      "SELECT a.item_id FROM naplan_answers a JOIN naplan_attempts t ON t.id = a.attempt_id WHERE t.user_id = ? AND t.slot = ? AND t.mode = 'practice' AND a.day = ? AND a.answer IS NOT NULL"
    ).bind(session.id, slot, today(now)).all();
    seen = new Set((results || []).map((r) => r.item_id));
  } else seen = new Set(Array.isArray(body.exclude) ? body.exclude.slice(0, 1000).filter((x) => typeof x === "string") : []);
  for (const id of stage1) seen.add(id);
  const fresh = getBank().items.filter((it) => it.year === year && it.domain === domain && it.testEligibility === "practice" && (!strand || it.strand === strand)
    && isVisible(it, stateOf(states, it)) && !seen.has(it.id));
  const pick = n > 0 ? pickAuto(fresh, n, want) : [];
  if (attempt && pick.length) {
    const ids = stage1.concat(pick.map((i) => i.id));
    await env.DB.prepare("UPDATE naplan_attempts SET item_ids = ?, total = ?, updated_at = ? WHERE id = ?").bind(JSON.stringify(ids), ids.length, now, attempt.id).run();
  }
  return json({ items: pick.map(publicItem), level: want, score, rule: ADAPT_RULE, limit });
}

// Reading (Phase 9): a round is whole texts — random texts, each with its questions in the order they were written,
// until the round is full (the last text may be cut short so the daily allowance is never passed).
// Reading Practice: a round is READING_PASSAGES texts with up to READING_PER_PASSAGE questions each, in the order
// they were written (questions done today are left out). Texts are chosen at random. Only when today's allowance
// is smaller than one text does a round stop part-way through a text.
const READING_PASSAGES = 2, READING_PER_PASSAGE = 5;
const itemNo = (it) => Number((String(it.id).match(/(\d+)$/) || [])[1]) || 0;
function pickByPassage(fresh, n) {
  const groups = new Map();
  for (const it of fresh) { const k = (it.passage && it.passage.id) || it.id; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(it); }
  const sets = [...groups.values()].map((g) => g.sort((a, b) => itemNo(a) - itemNo(b)).slice(0, READING_PER_PASSAGE));
  const out = [];
  let texts = 0;
  for (const g of shuffle(sets)) {
    if (texts >= READING_PASSAGES) break;
    if (out.length + g.length > n) continue;
    out.push(...g); texts++;
  }
  if (!out.length && sets.length && n > 0) out.push(...shuffle(sets)[0].slice(0, n));
  return out;
}
// passage id -> level, read from the bank (an admin edit of one item's passage may drop the field)
function passageLevels() {
  const m = new Map();
  for (const it of getBank().items) if (it.passage && it.passage.level && !m.has(it.passage.id)) m.set(it.passage.id, it.passage.level);
  return m;
}
const passageLevelOf = (it, m) => (it.passage && (it.passage.level || m.get(it.passage.id))) || it.level;

// The item a Practice call is about: must be a visible Practice item, and part of the attempt when there is one.
async function practiceItem(env, h, session, body) {
  const it = getBank().byId.get(body.itemId);
  const states = await itemStates(env);
  if (!it || it.testEligibility !== "practice" || !isVisible(it, stateOf(states, it))) return { err: h.json({ error: "not_found" }, 404) };
  let attempt = null;
  if (body.attemptId != null) {
    attempt = await loadAttempt(env, body.attemptId, session);
    if (!attempt || attempt.mode !== "practice" || !parseIds(attempt.item_ids).includes(it.id)) return { err: h.json({ error: "bad_attempt" }, 400) };
  }
  return { it, attempt };
}

async function practiceHint(env, h, session, body, now, lang) {
  const { it, attempt, err } = await practiceItem(env, h, session, body);
  if (err) return err;
  const n = int(body.n, 1, it.hints.length, 1);
  if (attempt) {
    await env.DB.prepare(
      `INSERT INTO naplan_answers (attempt_id, item_id, item_version, hints_used, day, saved_at) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(attempt_id, item_id) DO UPDATE SET hints_used = MAX(naplan_answers.hints_used, excluded.hints_used) WHERE naplan_answers.answer IS NULL`
    ).bind(attempt.id, it.id, it.version, n, today(now), now).run();
  }
  return h.json({ hints: hintsFor(it, lang).slice(0, n), hintCount: it.hints.length });
}

async function practiceAnswer(env, h, session, body, now, request) {
  const { it, attempt, err } = await practiceItem(env, h, session, body);
  if (err) return err;
  const g = grade(it, body.answer);
  if (!g.valid) return h.json({ error: "bad_answer" }, 400);
  let hintsUsed = int(body.hintsUsed, 0, it.hints.length, 0);
  const { settings } = await readNapSettings(env);
  const tier = tierOf(session);
  const { who, setCookie } = await napWho(request, env, session);
  const lang = langOf(request);
  const reply = (correct, hints, given, extra) => h.json(Object.assign({ correct, hintsUsed: hints, ...explanation(it, lang), mistake: correct ? null : mistakeFor(it, given, lang) }, extra || {}), 200, setCookie ? { "set-cookie": setCookie } : {});
  const slot = attempt ? Number(attempt.slot) || 0 : 0;
  if (attempt) {
    const prev = await env.DB.prepare("SELECT answer, correct, hints_used FROM naplan_answers WHERE attempt_id = ? AND item_id = ?").bind(attempt.id, it.id).first();
    if (prev && prev.answer != null) {
      const c = await practiceCoins(env, session, slot, it, !!prev.correct, Number(prev.hints_used) || 0, attempt.id, settings, now);
      return reply(!!prev.correct, Number(prev.hints_used) || 0, JSON.parse(prev.answer), { alreadyAnswered: true, coins: c.n ? { n: c.n, key: c.key } : null });
    }
  }
  // one question from today's allowance (guests / free); none left = the round stops here
  if (!(await napTake(env, who, it.domain, napCap(tier, settings), now))) {
    return h.json({ error: "limit", limit: await napLimit(env, who, tier, settings, it.domain, now) }, 429, setCookie ? { "set-cookie": setCookie } : {});
  }
  let coins = null;
  if (attempt) {
    const prev = await env.DB.prepare("SELECT hints_used FROM naplan_answers WHERE attempt_id = ? AND item_id = ?").bind(attempt.id, it.id).first();
    hintsUsed = Math.max(hintsUsed, Number(prev && prev.hints_used) || 0);
    await env.DB.prepare(
      `INSERT INTO naplan_answers (attempt_id, item_id, item_version, answer, correct, hints_used, ms, day, saved_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(attempt_id, item_id) DO UPDATE SET answer = excluded.answer, correct = excluded.correct, hints_used = excluded.hints_used, ms = excluded.ms, item_version = excluded.item_version, saved_at = excluded.saved_at
       WHERE naplan_answers.answer IS NULL`
    ).bind(attempt.id, it.id, it.version, JSON.stringify(g.given), g.correct ? 1 : 0, hintsUsed, int(body.ms, 0, 3600000, null), today(now), now).run();
    const agg = await env.DB.prepare("SELECT COUNT(*) AS answered, COALESCE(SUM(correct), 0) AS right FROM naplan_answers WHERE attempt_id = ? AND answer IS NOT NULL").bind(attempt.id).first();
    const done = Number(agg.answered) >= Number(attempt.total);
    await env.DB.prepare("UPDATE naplan_attempts SET score = ?, status = ?, submitted_at = ?, updated_at = ? WHERE id = ?")
      .bind(Number(agg.right), done ? "submitted" : "active", done ? now : null, now, attempt.id).run();
    // Phase 6 coins: first time this child answers the question, full when right, half with a hint, daily cap
    const c = await practiceCoins(env, session, slot, it, g.correct, hintsUsed, attempt.id, settings, now);
    coins = { n: c.n, key: c.key || null, first: c.first, capped: !!c.capped };
  }
  const limit = await napLimit(env, who, tier, settings, it.domain, now);
  return reply(g.correct, hintsUsed, g.given, { coins, limit });
}

/* ---------------- Full Test ---------------- */

function formRules(form) { return testRules(form.year, form.domain); }
function formItemIds(form) { return form.parts.flatMap((p) => p.items); }
function partOfItem(form, itemId) { return form.parts.findIndex((p) => p.items.includes(itemId)); }

async function formVisible(env, form, states) {
  const { byId } = getBank();
  states = states || (await itemStates(env));
  return !!formRules(form) && formItemIds(form).every((id) => isVisible(byId.get(id), stateOf(states, byId.get(id))));
}

// Which parts can be answered now: everything up to and including the first lockable part that is not locked yet.
function partAccess(form, rules, locked) {
  const cur = rules.parts.findIndex((rp) => rp.locksOnExit && !locked.includes(rp.id));
  return form.parts.map((p, i) => ({ locked: locked.includes(p.id), reachable: !locked.includes(p.id) && (cur < 0 || i <= cur) }));
}

async function finish(env, attempt, status, at) {
  const agg = await env.DB.prepare("SELECT COALESCE(SUM(correct), 0) AS right FROM naplan_answers WHERE attempt_id = ? AND answer IS NOT NULL").bind(attempt.id).first();
  // Only the first finish counts: a time-out and a Submit click arriving together end the test once.
  await env.DB.prepare("UPDATE naplan_attempts SET status = ?, submitted_at = ?, score = ?, updated_at = ? WHERE id = ? AND status IN ('active', 'paused')")
    .bind(status, at, Number(agg.right), Date.now(), attempt.id).run();
  return env.DB.prepare("SELECT * FROM naplan_attempts WHERE id = ?").bind(attempt.id).first();
}

async function expireIfDue(env, attempt, now) {
  if (OPEN.includes(attempt.status) && attempt.deadline_at && now > Number(attempt.deadline_at) + GRACE_MS) return finish(env, attempt, "expired", Number(attempt.deadline_at));
  return attempt;
}

// Phase 6 tiers: a free account sits Test A of each domain once; other forms and retakes are Premium. null = may start.
const isFormA = (form) => /-A$/.test(form.id);
async function testBlock(env, session, slot, form) {
  if (isPremium(tierOf(session))) return null;
  if (!isFormA(form)) return "form";
  const done = await env.DB.prepare("SELECT 1 FROM naplan_attempts WHERE user_id = ? AND slot = ? AND form_id = ? AND mode = 'test' AND status IN ('submitted', 'expired') LIMIT 1").bind(session.id, slot, form.id).first();
  return done ? "retake" : null;
}

async function testState(env, h, attempt, now) {
  const form = getBank().formById.get(attempt.form_id);
  const rules = form && formRules(form);
  if (!form || !rules) return h.json({ error: "form_gone" }, 410);
  const locked = parseIds(attempt.locked_parts);
  const access = partAccess(form, rules, locked);
  const { byId } = getBank();
  const { results } = await env.DB.prepare("SELECT item_id, answer, flagged FROM naplan_answers WHERE attempt_id = ?").bind(attempt.id).all();
  const answers = {};
  for (const r of results || []) answers[r.item_id] = { answer: r.answer != null ? JSON.parse(r.answer) : null, flagged: !!r.flagged };
  return h.json({
    attemptId: attempt.id, formId: form.id, title: form.title || form.id, year: form.year, domain: form.domain,
    status: attempt.status, serverNow: now, startedAt: Number(attempt.started_at), deadlineAt: Number(attempt.deadline_at),
    remainingMs: Math.max(0, Number(attempt.deadline_at) - now), warnings: (getBank().rules.defaults && getBank().rules.defaults.warnings) || [10, 5],
    parts: form.parts.map((p, i) => {
      const rp = rules.parts[i] || {};
      return { id: p.id, calculator: !!rp.calculator, locksOnExit: !!rp.locksOnExit, tools: rp.tools || (getBank().rules.defaults || {}).tools || [], audio: !!rp.audio,
        count: p.items.length, locked: access[i].locked, reachable: access[i].reachable,
        items: access[i].reachable ? p.items.map((id) => publicItem(byId.get(id))) : [] };
    }),
    answers: Object.fromEntries(Object.entries(answers).filter(([id]) => access[partOfItem(form, id)] && access[partOfItem(form, id)].reachable)),
  });
}

async function testResult(env, h, attempt, now, lang) {
  const form = getBank().formById.get(attempt.form_id);
  const { byId } = getBank();
  const { results } = await env.DB.prepare("SELECT item_id, item_version, answer, correct, flagged FROM naplan_answers WHERE attempt_id = ?").bind(attempt.id).all();
  const mine = new Map((results || []).map((r) => [r.item_id, r]));
  const ids = parseIds(attempt.item_ids);
  const items = ids.map((id) => {
    const it = byId.get(id), r = mine.get(id);
    const given = r && r.answer != null ? JSON.parse(r.answer) : null;
    const correct = !!(r && r.correct);
    return Object.assign({ item: publicItem(it), myAnswer: given, correct, flagged: !!(r && r.flagged), versionShown: r ? Number(r.item_version) : it.version },
      explanation(it, lang), { mistake: given != null && !correct ? mistakeFor(it, given, lang) : null });
  });
  // Score change is shown only against an earlier sitting of the same test (plan: Test A and B are not compared).
  const prev = await env.DB.prepare("SELECT score, total, submitted_at FROM naplan_attempts WHERE user_id = ? AND slot = ? AND form_id = ? AND mode = 'test' AND status IN ('submitted', 'expired') AND id != ? AND submitted_at < ? ORDER BY submitted_at DESC LIMIT 1")
    .bind(attempt.user_id, attempt.slot, attempt.form_id, attempt.id, Number(attempt.submitted_at) || Date.now()).first();
  const answered = items.filter((x) => x.myAnswer != null).length;
  // Phase 6: completion bonus, once per form per child (the app adds it to the wallet with this key)
  const bonus = await testBonus(env, attempt, answered, (await readNapSettings(env)).settings, now || Date.now());
  return h.json({
    attemptId: attempt.id, formId: attempt.form_id, title: (form && form.title) || attempt.form_id, status: attempt.status, bonus,
    year: form ? form.year : attempt.year, domain: form ? form.domain : attempt.domain,
    previous: prev ? { score: Number(prev.score) || 0, total: Number(prev.total) || 0, at: Number(prev.submitted_at) } : null,
    score: Number(attempt.score) || 0, total: ids.length, answered,
    timeMs: Math.max(0, Number(attempt.submitted_at) - Number(attempt.started_at)), items,
  });
}

async function handleTest(route, request, env, url, h, session, now) {
  if (!session) return h.json({ error: "login_required" }, 401);
  const isGet = request.method === "GET";
  const body = isGet ? { attemptId: url.searchParams.get("attemptId") } : await readBody(request);
  if (!body) return h.json({ error: "bad_request" }, 400);

  if (route === "/naplan/test/start" && request.method === "POST") {
    const form = getBank().formById.get(body.formId);
    if (!form || !(await formVisible(env, form))) return h.json({ error: "not_found" }, 404);
    const slot = clampSlot(body.slot, session);
    let a = await env.DB.prepare("SELECT * FROM naplan_attempts WHERE user_id = ? AND slot = ? AND form_id = ? AND mode = 'test' AND status IN ('active', 'paused') ORDER BY started_at DESC LIMIT 1")
      .bind(session.id, slot, form.id).first();
    if (a) a = await expireIfDue(env, a, now);
    if (!(a && OPEN.includes(a.status))) {
      const why = await testBlock(env, session, slot, form);
      if (why) return h.json({ error: "premium_needed", reason: why }, 403);
    }
    if (a && OPEN.includes(a.status)) {
      if (a.status === "paused") { await env.DB.prepare("UPDATE naplan_attempts SET status = 'active', updated_at = ? WHERE id = ?").bind(now, a.id).run(); a.status = "active"; }
      return testState(env, h, a, now);
    }
    const rules = formRules(form);
    const id = crypto.randomUUID();
    await env.DB.prepare(
      "INSERT INTO naplan_attempts (id, user_id, slot, mode, year, domain, form_id, form_version, rules_version, status, item_ids, locked_parts, started_at, deadline_at, total, updated_at) VALUES (?, ?, ?, 'test', ?, ?, ?, ?, ?, 'active', ?, '[]', ?, ?, ?, ?)"
    ).bind(id, session.id, slot, form.year, form.domain, form.id, form.version || 1, getBank().rules.version, JSON.stringify(formItemIds(form)), now, now + rules.minutes * 60000, formItemIds(form).length, now).run();
    return testState(env, h, await env.DB.prepare("SELECT * FROM naplan_attempts WHERE id = ?").bind(id).first(), now);
  }

  let attempt = await loadAttempt(env, body.attemptId, session);
  if (!attempt || attempt.mode !== "test") return h.json({ error: "not_found" }, 404);
  attempt = await expireIfDue(env, attempt, now);
  const closed = !OPEN.includes(attempt.status);

  if (route === "/naplan/test/result" && isGet) return closed ? testResult(env, h, attempt, now, langOf(request, url)) : h.json({ error: "not_finished" }, 409);
  if (route === "/naplan/test/submit" && request.method === "POST") {
    if (!closed) attempt = await finish(env, attempt, "submitted", Math.min(now, Number(attempt.deadline_at) + GRACE_MS));
    return testResult(env, h, attempt, now, langOf(request, url));
  }
  if (closed) return h.json({ closed: true, status: attempt.status }, route === "/naplan/test/state" ? 200 : 409);
  if (route === "/naplan/test/state" && isGet) return testState(env, h, attempt, now);

  if (route === "/naplan/test/pause" && request.method === "POST") {
    await env.DB.prepare("UPDATE naplan_attempts SET status = 'paused', updated_at = ? WHERE id = ? AND status = 'active'").bind(now, attempt.id).run();
    return h.json({ ok: true });
  }

  const form = getBank().formById.get(attempt.form_id);
  const rules = form && formRules(form);
  if (!form || !rules) return h.json({ error: "form_gone" }, 410);
  const locked = parseIds(attempt.locked_parts);

  if (route === "/naplan/test/lock" && request.method === "POST") {
    const cur = rules.parts.find((rp) => rp.locksOnExit && !locked.includes(rp.id));
    if (!cur || cur.id !== body.part) return h.json({ error: "bad_part" }, 400);
    await env.DB.prepare("UPDATE naplan_attempts SET locked_parts = ?, status = 'active', updated_at = ? WHERE id = ?").bind(JSON.stringify([...locked, cur.id]), now, attempt.id).run();
    return testState(env, h, await env.DB.prepare("SELECT * FROM naplan_attempts WHERE id = ?").bind(attempt.id).first(), now);
  }

  if (route === "/naplan/test/answer" && request.method === "POST") {
    const pi = partOfItem(form, body.itemId);
    if (pi < 0) return h.json({ error: "not_in_test" }, 400);
    const acc = partAccess(form, rules, locked)[pi];
    if (acc.locked) return h.json({ error: "locked" }, 403);
    if (!acc.reachable) return h.json({ error: "not_reached" }, 403);
    const it = getBank().byId.get(body.itemId);
    let answer = null, correct = null;
    if (body.answer != null) {
      const g = grade(it, body.answer);
      if (!g.valid) return h.json({ error: "bad_answer" }, 400);
      answer = JSON.stringify(g.given); correct = g.correct ? 1 : 0;
    }
    const clientTs = body.clientTs == null ? null : int(body.clientTs, 0, 8.64e15, null);
    const flagOnly = body.answer === undefined;
    // An older copy of an answer (sent again after the connection came back) never replaces a newer one.
    await env.DB.prepare(
      `INSERT INTO naplan_answers (attempt_id, item_id, item_version, answer, correct, flagged, ms, day, saved_at, client_ts) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(attempt_id, item_id) DO UPDATE SET
         answer = CASE WHEN ? THEN naplan_answers.answer ELSE excluded.answer END,
         correct = CASE WHEN ? THEN naplan_answers.correct ELSE excluded.correct END,
         flagged = excluded.flagged, ms = COALESCE(excluded.ms, naplan_answers.ms), saved_at = excluded.saved_at, client_ts = excluded.client_ts
       WHERE excluded.client_ts IS NULL OR naplan_answers.client_ts IS NULL OR excluded.client_ts >= naplan_answers.client_ts`
    ).bind(attempt.id, it.id, it.version, answer, correct, body.flagged ? 1 : 0, int(body.ms, 0, 36e5, null), today(now), now, clientTs, flagOnly ? 1 : 0, flagOnly ? 1 : 0).run();
    if (attempt.status === "paused") await env.DB.prepare("UPDATE naplan_attempts SET status = 'active', updated_at = ? WHERE id = ?").bind(now, attempt.id).run();
    return h.json({ saved: true, savedAt: now, remainingMs: Math.max(0, Number(attempt.deadline_at) - now) });
  }
  return null;
}

/* ---------------- Admin ---------------- */

async function handleAdmin(route, request, env, url, h, session, now) {
  if (!session || session.role !== "admin") return h.json({ error: "forbidden" }, 403);
  const { items, forms, byId, rules } = getBank();

  if (route === "/admin/naplan/items" && request.method === "GET") {
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();
    const year = Number(url.searchParams.get("year")) || null, domain = url.searchParams.get("domain") || null;
    const status = url.searchParams.get("status") || null, use = url.searchParams.get("use") || null, strand = url.searchParams.get("strand") || null;
    const states = await itemStates(env);
    const out = [];
    for (const it of items) {
      if (year && it.year !== year) continue;
      if (domain && it.domain !== domain) continue;
      if (strand && it.strand !== strand) continue;
      if (use === "practice" && it.testEligibility !== "practice") continue;
      if (use === "form" && it.testEligibility === "practice") continue;
      const st = stateOf(states, it);
      const visible = isLive(it, st);
      const eff = it.status === "retired" ? "retired" : st.disabled ? "disabled" : visible ? "live" : it.status;
      if (status && status !== eff && !(status === "reported" && st.openReports > 0)) continue;
      if (q && ![it.id, it.stem, it.strand, it.learningObjective].join(" ").toLowerCase().includes(q)) continue;
      out.push(Object.assign({}, it, { state: { ...st, visible, effective: eff }, problems: itemProblems(it) }));
    }
    return h.json({
      items: out, total: items.length, rulesVersion: rules.version,
      forms: await Promise.all(forms.map(async (f) => ({ id: f.id, title: f.title, year: f.year, domain: f.domain, itemCount: formItemIds(f).length, visible: await formVisible(env, f, states) }))),
    });
  }

  /* Phase 9 editor: edit an item's text, see its edit history, go back to an older text or to the file */
  if (route === "/admin/naplan/edits" && request.method === "GET") {
    const id = url.searchParams.get("itemId") || "";
    const { results } = await env.DB.prepare("SELECT id, base_version, seq, body, note, by_user, created_at FROM naplan_item_edits WHERE item_id = ? ORDER BY id DESC LIMIT 50").bind(id).all();
    return h.json({ edits: (results || []).map((r) => ({ id: r.id, version: Number(r.base_version) * 100 + Number(r.seq), fileVersion: Number(r.base_version), toFile: r.body == null, body: r.body ? JSON.parse(r.body) : null, note: r.note, by: r.by_user, at: Number(r.created_at) })) });
  }
  if (route === "/admin/naplan/edit" && request.method === "POST") {
    const body = await readBody(request);
    const it = body && byId.get(body.itemId);
    if (!it) return h.json({ error: "not_found" }, 404);
    const fileItem = fileItemOf(it.id), fileVersion = fileItem.version;
    let fields = null;
    if (body.revertTo === "file") fields = null;
    else if (body.revertTo) {
      const old = await env.DB.prepare("SELECT body, base_version FROM naplan_item_edits WHERE id = ? AND item_id = ?").bind(Number(body.revertTo), it.id).first();
      if (!old || Number(old.base_version) !== fileVersion) return h.json({ error: "bad_request" }, 400);
      fields = old.body ? JSON.parse(old.body) : null;
    } else {
      if (!body.fields || typeof body.fields !== "object") return h.json({ error: "bad_request" }, 400);
      fields = {};
      for (const k of EDITABLE) if (k in body.fields) fields[k] = body.fields[k];
      if (JSON.stringify(fields).length > 60000) return h.json({ error: "too_big" }, 400);
      // the edited item must pass the same automatic checks as a built one
      const trial = Object.assign({}, fileItem, fields, { version: 1, status: "reviewed" });
      const problems = itemProblems(trial, { compute: false });
      if (problems.length) return h.json({ error: "problems", problems }, 400);
      if (fields.passage && fileItem.passage && fields.passage.id !== fileItem.passage.id) return h.json({ error: "problems", problems: ["passage id cannot change"] }, 400);
    }
    const last = await env.DB.prepare("SELECT MAX(seq) AS n FROM naplan_item_edits WHERE item_id = ? AND base_version = ?").bind(it.id, fileVersion).first();
    const seq = (Number(last && last.n) || 0) + 1;
    const note = typeof body.note === "string" ? body.note.trim().slice(0, 300) : "";
    await env.DB.prepare("INSERT INTO naplan_item_edits (item_id, base_version, seq, body, note, by_user, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .bind(it.id, fileVersion, seq, fields == null ? null : JSON.stringify(fields), note || (body.revertTo ? "revert" : "edit"), session.id, now).run();
    const nb = await syncEdits(env, true);
    const ni = nb.byId.get(it.id);
    return h.json({ ok: true, version: ni.version, status: ni.status });
  }

  if (route === "/admin/naplan/flag" && request.method === "POST") {
    const body = await readBody(request);
    const ex = body && !byId.get(body.itemId) ? getBank().examples.find((e) => e.id === body.itemId) : null;
    const it = body && (byId.get(body.itemId) || ex);
    const kinds = ["approve", "unapprove", "disable", "enable", "resolve"];
    if (!it || !kinds.includes(body.kind)) return h.json({ error: "bad_request" }, 400);
    // "bulk" is the bulk-approve marker; a one-by-one approval never carries it (the topic sample rule counts on that)
    const reason = typeof body.reason === "string" && body.reason.trim() !== "bulk" ? body.reason.trim().slice(0, 300) : "";
    if (body.kind === "approve") {
      if (it.status !== "reviewed" && it.status !== "approved") return h.json({ error: "not_reviewed" }, 400);
      if ((ex ? exampleProblems(it) : itemProblems(it)).length) return h.json({ error: "has_problems" }, 400);
    }
    if (body.kind === "disable" && !reason) return h.json({ error: "reason_required" }, 400);
    await env.DB.prepare("INSERT INTO naplan_item_flags (item_id, item_version, kind, reason, by_user, created_at) VALUES (?, ?, ?, ?, ?, ?)")
      .bind(it.id, it.version, body.kind, reason || null, session.id, now).run();
    const st = stateOf(await itemStates(env), it);
    return h.json({ state: { ...st, visible: isLive(it, st) } });
  }

  // Topic overview for approval (decision 8): per strand, how many practice items are reviewed / live, whether a
  // sample was approved one by one (needed before bulk approval), and the test-form items (always one by one).
  if (route === "/admin/naplan/topics" && request.method === "GET") {
    const year = Number(url.searchParams.get("year")), domain = url.searchParams.get("domain");
    const states = await itemStates(env), map = new Map();
    for (const it of items) {
      if (it.year !== year || it.domain !== domain || it.status === "retired") continue;
      const t = map.get(it.strand) || { strand: it.strand, practice: 0, reviewed: 0, live: 0, sample: false, form: 0, formLive: 0 };
      const st = stateOf(states, it), live = isLive(it, st);
      if (it.testEligibility === "practice") {
        t.practice++;
        if (it.status === "reviewed" && !live) t.reviewed++;
        if (live) { t.live++; if (it.status === "approved" || !st.approvedBulk) t.sample = true; }
      } else { t.form++; if (live) t.formLive++; }
      map.set(it.strand, t);
    }
    return h.json({ topics: [...map.values()] });
  }

  if (route === "/admin/naplan/bulk-approve" && request.method === "POST") {
    const body = await readBody(request) || {};
    const year = Number(body.year), domain = body.domain, strand = body.strand;
    const states = await itemStates(env);
    const list = items.filter((it) => it.year === year && it.domain === domain && it.strand === strand && it.testEligibility === "practice");
    if (!list.length) return h.json({ error: "bad_request" }, 400);
    const approvedNow = isLive;
    const sample = list.some((it) => { const st = stateOf(states, it); return approvedNow(it, st) && (it.status === "approved" || !st.approvedBulk); });
    if (!sample) return h.json({ error: "need_sample" }, 400);
    const todo = list.filter((it) => { const st = stateOf(states, it); return it.status === "reviewed" && !approvedNow(it, st) && !st.disabled && !itemProblems(it).length; });
    if (todo.length) await env.DB.batch(todo.map((it) => env.DB.prepare("INSERT INTO naplan_item_flags (item_id, item_version, kind, reason, by_user, created_at) VALUES (?, ?, 'approve', 'bulk', ?, ?)").bind(it.id, it.version, session.id, now)));
    return h.json({ approved: todo.length });
  }

  if (route === "/admin/naplan/examples" && request.method === "GET") {
    const year = Number(url.searchParams.get("year")) || null, domain = url.searchParams.get("domain") || null;
    const states = await itemStates(env);
    const out = getBank().examples.filter((ex) => (!year || ex.year === year) && (!domain || ex.domain === domain)).map((ex) => {
      const st = stateOf(states, ex), live = isLive(ex, st);
      return Object.assign({}, ex, { state: { ...st, visible: live, effective: ex.status === "retired" ? "retired" : st.disabled ? "disabled" : live ? "live" : ex.status }, problems: exampleProblems(ex) });
    });
    return h.json({ examples: out });
  }

  if (route === "/admin/naplan/log" && request.method === "GET") {
    const id = url.searchParams.get("itemId") || "";
    const { results } = await env.DB.prepare("SELECT item_version, kind, reason, by_user, created_at FROM naplan_item_flags WHERE item_id = ? ORDER BY id DESC LIMIT 200").bind(id).all();
    return h.json({ rows: (results || []).map((r) => ({ version: Number(r.item_version), kind: r.kind, reason: r.reason, by: r.by_user, at: Number(r.created_at) })) });
  }
  return null;
}

/* ---------------- Router ---------------- */

export function isNaplanRoute(route) { return route.startsWith("/naplan/") || route.startsWith("/admin/naplan/"); }

export async function handleNaplan(route, request, env, url, h) {
  const now = Date.now();
  // never on the real site: needs the var AND a visitor on this machine (wrangler dev rewrites the host to the real
  // domain, so the address Cloudflare reports is the check; at the edge it is always the real visitor's address)
  devDrafts = env.NAPLAN_DEV_DRAFTS === "on" && ["127.0.0.1", "::1"].includes(request.headers.get("cf-connecting-ip") || "");
  const session = await h.getSessionUser(request, env);
  await syncEdits(env); // Phase 9: admin edits from D1 on top of the bank files

  // Phase 6: limits, progress, mistakes, admin NAPLAN settings — worker/naplan-progress.js
  const prog = await handleNaplanProgress(route, request, env, url, h, session, (v) => clampSlot(v, session));
  if (prog) return prog;
  if (route.startsWith("/admin/naplan/")) return (await handleAdmin(route, request, env, url, h, session, now)) || h.json({ error: "not_found" }, 404);
  if (route.startsWith("/naplan/test/")) return (await handleTest(route, request, env, url, h, session, now)) || h.json({ error: "not_found" }, 404);

  if (route === "/naplan/meta" && request.method === "GET") {
    const { items } = getBank();
    const states = await itemStates(env);
    const counts = {}, strands = {}, passages = {}, readingQ = {}, plv = passageLevels();
    for (const it of items) {
      if (it.testEligibility !== "practice" || !isVisible(it, stateOf(states, it))) continue;
      const k = it.year + ":" + it.domain;
      counts[k] = counts[k] || { foundation: 0, yearlevel: 0, advanced: 0 };
      counts[k][it.level]++;
      // topics row on the Practice start box: strand -> questions per level
      strands[k] = strands[k] || {};
      strands[k][it.strand] = strands[k][it.strand] || { foundation: 0, yearlevel: 0, advanced: 0 };
      strands[k][it.strand][it.level]++;
      // Reading: texts per level (a text is served whole at its own level)
      if (it.domain === "reading" && it.passage) {
        passages[k] = passages[k] || { foundation: new Set(), yearlevel: new Set(), advanced: new Set() };
        const lv = passageLevelOf(it, plv);
        if (passages[k][lv]) passages[k][lv].add(it.passage.id);
        readingQ[k] = readingQ[k] || { foundation: 0, yearlevel: 0, advanced: 0 };
        if (readingQ[k][lv] != null) readingQ[k][lv]++;
      }
    }
    const passageCounts = {};
    for (const k of Object.keys(passages)) passageCounts[k] = Object.fromEntries(Object.entries(passages[k]).map(([lv, set]) => [lv, { texts: set.size, questions: readingQ[k][lv] }]));
    // Test lengths for the hub's Full Test tiles (all four years, so "coming soon" years can show them too).
    const minutes = {};
    for (const y of [3, 5, 7, 9]) for (const d of DOMAINS) { const t = testRules(y, d); if (t && t.minutes) minutes[y + ":" + d] = t.minutes; }
    // Full Test forms students can open now (every item approved), so the hub can lock the Full Test tile until then.
    const tests = {};
    for (const f of getBank().forms) if (await formVisible(env, f, states)) tests[f.year + ":" + f.domain] = (tests[f.year + ":" + f.domain] || 0) + 1;
    const rules = getBank().rules || {};
    // Entrances (home card, menu, Study link) stay admin-only until launch (Phase 7): set the NAPLAN_PUBLIC var to "on" to open them for everyone.
    const open = env.NAPLAN_PUBLIC === "on" || !!(session && session.role === "admin");
    // Phase 9: a year / domain shows on the hub once it has live practice items or an open test (3 and 5 always)
    const liveYears = YEARS.filter((y) => y <= 5 || Object.keys(counts).some((k) => k.startsWith(y + ":")) || Object.keys(tests).some((k) => k.startsWith(y + ":")));
    const liveDomains = {};
    for (const y of YEARS) liveDomains[y] = DOMAINS.filter((d) => counts[y + ":" + d] || tests[y + ":" + d]);
    const nap = await readNapSettings(env);
    const adaptive = nap.settings.adaptive === 1 || !!(session && session.role === "admin");
    return h.json({ open, adaptive, years: liveYears, liveDomains, domains: DOMAINS, levels: LEVELS, counts, strands, passages: passageCounts, minutes, tests, nextWindow: rules.nextWindow ? { from: rules.nextWindow.from, to: rules.nextWindow.to } : null, rulesVersion: rules.version || null });
  }

  // Worked example for a strand (shown before its first question): same level if there is one, else the nearest.
  if (route === "/naplan/example" && request.method === "GET") {
    const year = Number(url.searchParams.get("year")), domain = url.searchParams.get("domain"), strand = url.searchParams.get("strand"), level = url.searchParams.get("level");
    const order = { foundation: 0, yearlevel: 1, advanced: 2 };
    const states = await itemStates(env);
    const list = getBank().examples.filter((ex) => ex.year === year && ex.domain === domain && ex.strand === strand && exampleVisible(ex, stateOf(states, ex)));
    list.sort((a, b) => Math.abs((order[a.level] ?? 1) - (order[level] ?? 1)) - Math.abs((order[b.level] ?? 1) - (order[level] ?? 1)));
    const ex = list[0];
    return h.json({ example: ex ? exampleFor(ex, langOf(request, url)) : null });
  }

  if (route === "/naplan/forms" && request.method === "GET") {
    const year = Number(url.searchParams.get("year")), domain = url.searchParams.get("domain");
    const states = await itemStates(env);
    const out = [];
    for (const f of getBank().forms) {
      if ((year && f.year !== year) || (domain && f.domain !== domain)) continue;
      if (!(await formVisible(env, f, states))) continue;
      const rules = formRules(f);
      out.push({ id: f.id, title: f.title || f.id, version: f.version || 1, year: f.year, domain: f.domain, minutes: rules.minutes, itemCount: formItemIds(f).length,
        parts: f.parts.map((p, i) => ({ id: p.id, count: p.items.length, locksOnExit: !!(rules.parts[i] && rules.parts[i].locksOnExit), audio: !!(rules.parts[i] && rules.parts[i].audio) })) });
    }
    // Signed in: a sitting still going on (Resume) and the last finished score, for the chosen child slot.
    if (session && out.length) {
      const slot = clampSlot(url.searchParams.get("slot"), session);
      for (const f of out) {
        let a = await env.DB.prepare("SELECT * FROM naplan_attempts WHERE user_id = ? AND slot = ? AND form_id = ? AND mode = 'test' AND status IN ('active', 'paused') ORDER BY started_at DESC LIMIT 1").bind(session.id, slot, f.id).first();
        if (a) a = await expireIfDue(env, a, now);
        f.open = a && OPEN.includes(a.status) ? { attemptId: a.id, remainingMs: Math.max(0, Number(a.deadline_at) - now) } : null;
        const last = await env.DB.prepare("SELECT id, score, total, submitted_at FROM naplan_attempts WHERE user_id = ? AND slot = ? AND form_id = ? AND mode = 'test' AND status IN ('submitted', 'expired') ORDER BY submitted_at DESC LIMIT 1").bind(session.id, slot, f.id).first();
        f.last = last ? { attemptId: last.id, score: Number(last.score) || 0, total: Number(last.total) || 0, at: Number(last.submitted_at) } : null;
        f.locked = f.open ? null : await testBlock(env, session, slot, getBank().formById.get(f.id)); // "form" | "retake" = Premium
      }
    }
    return h.json({ forms: out });
  }

  if (request.method !== "POST") return h.json({ error: "not_found" }, 404);
  const body = await readBody(request);
  if (!body) return h.json({ error: "bad_request" }, 400);
  if (route === "/naplan/practice/start") return practiceStart(env, h, session, body, now, request);
  if (route === "/naplan/practice/hint") return practiceHint(env, h, session, body, now, langOf(request, url));
  if (route === "/naplan/practice/answer") return practiceAnswer(env, h, session, body, now, request);
  if (route === "/naplan/practice/next") return practiceNext(env, h, session, body, now, request);

  if (route === "/naplan/report") {
    if (!session) return h.json({ error: "login_required" }, 401);
    const it = getBank().byId.get(body.itemId);
    const reason = typeof body.reason === "string" ? body.reason.trim().slice(0, 300) : "";
    if (!it || !reason) return h.json({ error: "bad_request" }, 400);
    const c = await env.DB.prepare("SELECT COUNT(*) AS n FROM naplan_item_flags WHERE by_user = ? AND kind = 'report' AND created_at > ?").bind(session.id, now - 86400000).first();
    if (Number(c && c.n) >= MAX_REPORTS_PER_DAY) return h.json({ error: "too_many" }, 429);
    await env.DB.prepare("INSERT INTO naplan_item_flags (item_id, item_version, kind, reason, by_user, created_at) VALUES (?, ?, 'report', ?, ?, ?)")
      .bind(it.id, it.version, reason, session.id, now).run();
    return h.json({ ok: true });
  }
  return h.json({ error: "not_found" }, 404);
}
