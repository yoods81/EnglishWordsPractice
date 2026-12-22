// NAPLAN Prep API (worker/naplan.js). Run: node --experimental-sqlite --test tests/worker-naplan.test.mjs
// Uses a fixture bank (approved practice items + a Year 7 numeracy form with a lock screen) instead of the real items.
import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import worker from "../worker/index.js";
import { getBank, __setBankForTests } from "../worker/naplan/bank.js";

const db = new DatabaseSync(":memory:");
db.exec(fs.readFileSync(new URL("../schema.sql", import.meta.url), "utf8"));
const tick = () => new Promise((r) => setImmediate(r));
const wrap = (sql) => { let a = []; const st = { bind: (...x) => { a = x; return st; }, first: async () => { await tick(); return db.prepare(sql).get(...a) ?? null; }, all: async () => { await tick(); return { results: db.prepare(sql).all(...a) }; },
  run: async () => { await tick(); const r = db.prepare(sql).run(...a); return { meta: { changes: Number(r.changes) } }; }, _exec: () => db.prepare(sql).run(...a) }; return st; };
const env = { SESSION_SECRET: "secret", DB: { prepare: wrap, batch: async (s) => { s.forEach((x) => x._exec()); return []; } } };
async function cookie(id, role) { const exp = Date.now() + 1e6, p = `${id}.${role}.${exp}`; const k = await crypto.subtle.importKey("raw", new TextEncoder().encode("secret"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return `${p}.${Buffer.from(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(p))).toString("hex")}`; }
async function call(who, method, path, body, extra) {
  const h = Object.assign({ "content-type": "application/json" }, extra || {});
  if (who) h.cookie = `ywp_session=${encodeURIComponent(await cookie(who.id, who.role))}`;
  const res = await worker.fetch(new Request("https://x.test/api" + path, { method, headers: h, body: body ? JSON.stringify(body) : undefined }), env);
  return { status: res.status, data: await res.json().catch(() => null) };
}
const free = { id: "f1", role: "free" }, free2 = { id: "f2", role: "free" }, paid = { id: "p1", role: "paid" }, admin = { id: "admin", role: "admin" }, paid2 = { id: "p2", role: "paid" };
for (const [id, name, role] of [["f1", "kid@x.au", "free"], ["f2", "kid2@x.au", "free"], ["p1", "prem@x.au", "paid"], ["p2", "prem2@x.au", "paid"], ["admin", "admin", "admin"]])
  db.prepare("INSERT INTO users (id,username,password_hash,password_salt,role,created_at,email,email_verified_at) VALUES (?,?,?,?,?,?,?,1)").run(id, name, "h", "s", role, 1, name === "admin" ? null : name);

// ---- fixture bank ----
const real = getBank().items;
const clone = (o) => structuredClone(o);
const mc = real.find((i) => i.id === "num-y3-placevalue-001");
const short = real.find((i) => i.id === "num-y3-addition-001");
const items = [
  Object.assign(clone(mc), { status: "approved" }),                                   // live
  Object.assign(clone(short), { status: "approved" }),                                // live
  Object.assign(clone(real.find((i) => i.id === "num-y3-fractions-001")), { status: "draft" }),     // never shown
  Object.assign(clone(real.find((i) => i.id === "num-y3-money-001")), { status: "reviewed" }),      // admin can approve
  Object.assign(clone(real.find((i) => i.id === "num-y3-time-001")), { status: "approved" }),       // live
];
const formItem = (n, calc) => Object.assign(clone(mc), { id: `num-y7-placevalue-00${n}`, year: 7, status: "approved", calculator: calc, testEligibility: "form:y7-numeracy-A" });
const f1 = formItem(1, false), f2 = formItem(2, false), f3 = formItem(3, true), f4 = formItem(4, true);
items.push(f1, f2, f3, f4);
const form = { id: "y7-numeracy-A", version: 1, year: 7, domain: "numeracy", title: "Test T", parts: [{ id: "nocalc", items: [f1.id, f2.id] }, { id: "calc", items: [f3.id, f4.id] }] };
const realEx = getBank().examples;
const exAdd = Object.assign(clone(realEx.find((e) => e.id === "ex-num-y3-addition-yearlevel")), { status: "approved" });
const exDraft = Object.assign(clone(exAdd), { id: "ex-num-y3-addition-advanced", level: "advanced", status: "draft" });
__setBankForTests({ items, forms: [form], examples: [exAdd, exDraft] });
test.after(() => __setBankForTests(null));

// option letters come from the build (balanced answer positions), so look them up instead of hard-coding them
const hundredsSlip = Object.keys(mc.distractorAnalysis).find((k) => /hundreds/.test(mc.distractorAnalysis[k]));
const keyOf = (id) => items.find((i) => i.id === id).answer;
const SECRET_KEYS = ["answer", "explain", "hints", "distractorAnalysis", "check"];
const noSecrets = (items) => { for (const it of items) for (const k of SECRET_KEYS) assert.ok(!(k in it), `item ${it.id} has ${k}`); };

test("W1 meta counts only live practice items", async () => {
  const r = await call(null, "GET", "/naplan/meta");
  assert.equal(r.status, 200);
  assert.deepEqual(r.data.counts["3:numeracy"], { foundation: 1, yearlevel: 1, advanced: 1 });
  assert.equal(r.data.counts["7:numeracy"], undefined, "test items are not practice items");
  assert.equal(typeof r.data.minutes["3:numeracy"], "number", "Full Test tiles show the test length");
  assert.equal(r.data.open, false, "entrances stay hidden for guests until NAPLAN_PUBLIC is on");
  // Full Test tile locks until every item of a form is approved: meta.tests matches /naplan/forms
  for (const k of ["3:numeracy", "7:numeracy"]) {
    const [y, d] = k.split(":");
    const n = (await call(null, "GET", `/naplan/forms?year=${y}&domain=${d}`)).data.forms.length;
    assert.equal(r.data.tests[k] || 0, n, `tests count for ${k}`);
  }
  assert.equal((await call(free, "GET", "/naplan/meta")).data.open, false);
  assert.equal((await call(admin, "GET", "/naplan/meta")).data.open, true, "admin sees the entrances before launch");
  env.NAPLAN_PUBLIC = "on";
  try { assert.equal((await call(null, "GET", "/naplan/meta")).data.open, true); } finally { delete env.NAPLAN_PUBLIC; }
  assert.ok(!JSON.stringify(r.data).includes("answer"), "meta carries no answers");
});

test("W2 guest practice: no answers sent, drafts never shown, exclude works", async () => {
  const r = await call(null, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy" });
  assert.equal(r.status, 200); assert.equal(r.data.attemptId, null);
  assert.deepEqual(r.data.items.map((i) => i.id).sort(), ["num-y3-addition-001", "num-y3-placevalue-001", "num-y3-time-001"]);
  noSecrets(r.data.items);
  assert.equal(r.data.items.find((i) => i.id === "num-y3-placevalue-001").hintCount, 3);
  const r2 = await call(null, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy", exclude: ["num-y3-addition-001", "num-y3-placevalue-001"] });
  assert.deepEqual(r2.data.items.map((i) => i.id), ["num-y3-time-001"]);
  const r3 = await call(null, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy", level: "advanced", exclude: ["num-y3-time-001"] });
  assert.equal(r3.data.reason, "done_today");
  assert.equal((await call(null, "POST", "/naplan/practice/start", { year: 4, domain: "numeracy" })).status, 400);
});

test("W3 practice grading on the server, with the mistake note", async () => {
  let r = await call(null, "POST", "/naplan/practice/answer", { itemId: "num-y3-placevalue-001", answer: hundredsSlip });
  assert.equal(r.data.correct, false); assert.equal(r.data.answer, mc.answer);
  assert.match(r.data.mistake, /hundreds/);
  assert.equal(r.data.explain.steps.length, 3);
  r = await call(null, "POST", "/naplan/practice/answer", { itemId: "num-y3-addition-001", answer: " 63 " });
  assert.equal(r.data.correct, true); assert.equal(r.data.mistake, null);
  r = await call(null, "POST", "/naplan/practice/answer", { itemId: "num-y3-addition-001", answer: "53" });
  assert.equal(r.data.correct, false); assert.match(r.data.mistake, /carry/);
  assert.equal((await call(null, "POST", "/naplan/practice/answer", { itemId: "num-y3-placevalue-001", answer: "zz" })).status, 400);
  assert.equal((await call(null, "POST", "/naplan/practice/answer", { itemId: "num-y3-fractions-001", answer: "b" })).status, 404, "draft");
  assert.equal((await call(null, "POST", "/naplan/practice/answer", { itemId: f1.id, answer: "b" })).status, 404, "a test item cannot be graded in Practice");
  assert.equal((await call(null, "POST", "/naplan/practice/hint", { itemId: f1.id, n: 1 })).status, 404);
});

test("W4 signed-in practice: hints counted on the server, one answer per item, not again today", async () => {
  const s = await call(free, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy" });
  const id = s.data.attemptId; assert.ok(id);
  const h = await call(free, "POST", "/naplan/practice/hint", { attemptId: id, itemId: "num-y3-placevalue-001", n: 2 });
  assert.equal(h.data.hints.length, 2);
  let a = await call(free, "POST", "/naplan/practice/answer", { attemptId: id, itemId: "num-y3-placevalue-001", answer: "a", hintsUsed: 0 });
  assert.equal(a.data.correct, false); assert.equal(a.data.hintsUsed, 2, "hints seen on the server still count");
  a = await call(free, "POST", "/naplan/practice/answer", { attemptId: id, itemId: "num-y3-placevalue-001", answer: "b" });
  assert.equal(a.data.alreadyAnswered, true); assert.equal(a.data.correct, false, "the first answer stands");
  assert.equal((await call(free2, "POST", "/naplan/practice/answer", { attemptId: id, itemId: "num-y3-placevalue-001", answer: "b" })).status, 400, "someone else's attempt");
  const again = await call(free, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy" });
  assert.ok(!again.data.items.some((i) => i.id === "num-y3-placevalue-001"), "answered today -> not drawn again");
  const other = await call(free2, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy" });
  assert.equal(other.data.items.length, 3, "another account is not affected");
  for (const it of s.data.items) if (it.id !== "num-y3-placevalue-001") await call(free, "POST", "/naplan/practice/answer", { attemptId: id, itemId: it.id, answer: it.type === "short" ? "63" : keyOf(it.id) });
  const row = db.prepare("SELECT status, score, total FROM naplan_attempts WHERE id = ?").get(id);
  assert.equal(row.status, "submitted"); assert.equal(row.total, 3); assert.equal(row.score, 2);
});

test("W5 a free account's child slot is always 0; Premium keeps its slot", async () => {
  const s = await call(free2, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy", slot: 2 });
  assert.equal(db.prepare("SELECT slot FROM naplan_attempts WHERE id = ?").get(s.data.attemptId).slot, 0);
  const p = await call(paid, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy", slot: 2 });
  assert.equal(db.prepare("SELECT slot FROM naplan_attempts WHERE id = ?").get(p.data.attemptId).slot, 2);
});

let attemptId;
test("W6 Full Test: sign-in needed, no answers sent, parts unlock in order", async () => {
  assert.equal((await call(null, "POST", "/naplan/test/start", { formId: form.id })).status, 401);
  const forms = await call(free, "GET", "/naplan/forms?year=7&domain=numeracy");
  assert.deepEqual(forms.data.forms.map((f) => [f.id, f.minutes, f.itemCount]), [[form.id, 65, 4]]);
  const s = await call(free, "POST", "/naplan/test/start", { formId: form.id });
  assert.equal(s.status, 200); attemptId = s.data.attemptId;
  assert.ok(Math.abs(s.data.deadlineAt - s.data.startedAt - 65 * 60000) < 5);
  assert.deepEqual(s.data.parts.map((p) => [p.id, p.reachable, p.locked, p.items.length, p.calculator]), [["nocalc", true, false, 2, false], ["calc", false, false, 0, true]]);
  assert.ok(s.data.parts[1].tools.includes("calculator") && !s.data.parts[0].tools.includes("calculator"));
  noSecrets(s.data.parts[0].items);
  let a = await call(free, "POST", "/naplan/test/answer", { attemptId, itemId: f1.id, answer: "b" });
  assert.deepEqual(Object.keys(a.data).sort(), ["remainingMs", "saved", "savedAt"], "no correctness during the test");
  a = await call(free, "POST", "/naplan/test/answer", { attemptId, itemId: f3.id, answer: "b" });
  assert.equal(a.status, 403); assert.equal(a.data.error, "not_reached");
  assert.equal((await call(free, "POST", "/naplan/test/lock", { attemptId, part: "calc" })).status, 400, "only the current lockable part");
  const l = await call(free, "POST", "/naplan/test/lock", { attemptId, part: "nocalc" });
  assert.deepEqual(l.data.parts.map((p) => [p.id, p.reachable, p.locked, p.items.length]), [["nocalc", false, true, 0], ["calc", true, false, 2]]);
  a = await call(free, "POST", "/naplan/test/answer", { attemptId, itemId: f2.id, answer: "b" });
  assert.equal(a.data.error, "locked");
  assert.equal((await call(free, "POST", "/naplan/test/answer", { attemptId, itemId: f3.id, answer: "a", flagged: true })).status, 200);
  assert.equal((await call(free, "POST", "/naplan/test/answer", { attemptId, itemId: "num-y3-time-001", answer: "b" })).data.error, "not_in_test");
  assert.equal((await call(free, "GET", "/naplan/test/result?attemptId=" + attemptId)).status, 409, "no result before the end");
  assert.equal((await call(free2, "GET", "/naplan/test/state?attemptId=" + attemptId)).status, 404, "another account cannot read it");
});

test("W7 refresh / another device resumes the same sitting; a stale answer does not overwrite", async () => {
  await call(free, "POST", "/naplan/test/pause", { attemptId });
  assert.equal(db.prepare("SELECT status FROM naplan_attempts WHERE id = ?").get(attemptId).status, "paused");
  const s = await call(free, "POST", "/naplan/test/start", { formId: form.id });
  assert.equal(s.data.attemptId, attemptId); assert.equal(s.data.status, "active");
  assert.deepEqual(s.data.answers[f3.id], { answer: "a", flagged: true });
  assert.equal(s.data.answers[f1.id], undefined, "answers of a locked part are not sent back");
  await call(free, "POST", "/naplan/test/answer", { attemptId, itemId: f4.id, answer: "b", clientTs: 2000 });
  await call(free, "POST", "/naplan/test/answer", { attemptId, itemId: f4.id, answer: "c", clientTs: 1000 });
  assert.equal(db.prepare("SELECT answer FROM naplan_answers WHERE attempt_id = ? AND item_id = ?").get(attemptId, f4.id).answer, '"b"');
  await call(free, "POST", "/naplan/test/answer", { attemptId, itemId: f4.id, flagged: true, clientTs: 3000 });
  assert.equal(db.prepare("SELECT answer, flagged FROM naplan_answers WHERE attempt_id = ? AND item_id = ?").get(attemptId, f4.id).flagged, 1);
  assert.equal(db.prepare("SELECT answer FROM naplan_answers WHERE attempt_id = ? AND item_id = ?").get(attemptId, f4.id).answer, '"b"', "flag only keeps the answer");
});

test("W8 submit twice (or time-out + submit together) gives one result", async () => {
  const [r1, r2] = await Promise.all([call(free, "POST", "/naplan/test/submit", { attemptId }), call(free, "POST", "/naplan/test/submit", { attemptId })]);
  assert.equal(r1.status, 200); assert.deepEqual(r1.data, r2.data);
  assert.equal(r1.data.status, "submitted"); assert.equal(r1.data.total, 4); assert.equal(r1.data.answered, 3); assert.equal(r1.data.score, 2);
  const it3 = r1.data.items.find((x) => x.item.id === f3.id);
  assert.equal(it3.myAnswer, "a"); assert.equal(it3.correct, false); assert.equal(it3.answer, "b"); assert.ok(it3.mistake);
  assert.equal((await call(free, "POST", "/naplan/test/answer", { attemptId, itemId: f4.id, answer: "a" })).status, 409, "closed");
  const r3 = await call(free, "GET", "/naplan/test/result?attemptId=" + attemptId);
  assert.equal(r3.data.score, 2);
});

test("W9 time runs out on the server clock: no answers after the deadline", async () => {
  const s = await call(paid2, "POST", "/naplan/test/start", { formId: form.id });
  const id = s.data.attemptId;
  await call(paid2, "POST", "/naplan/test/answer", { attemptId: id, itemId: f1.id, answer: "b" });
  db.prepare("UPDATE naplan_attempts SET deadline_at = ? WHERE id = ?").run(Date.now() - 60000, id);
  const a = await call(paid2, "POST", "/naplan/test/answer", { attemptId: id, itemId: f2.id, answer: "b" });
  assert.equal(a.status, 409); assert.equal(a.data.status, "expired");
  const st = await call(paid2, "GET", "/naplan/test/state?attemptId=" + id);
  assert.deepEqual(st.data, { closed: true, status: "expired" });
  const r = await call(paid2, "GET", "/naplan/test/result?attemptId=" + id);
  assert.equal(r.data.score, 1); assert.equal(r.data.answered, 1);
  const again = await call(paid2, "POST", "/naplan/test/start", { formId: form.id });
  assert.notEqual(again.data.attemptId, id, "a finished sitting is not reopened");
});

test("W10 admin: preview with answers, approve only reviewed items, switch off at once, change log", async () => {
  assert.equal((await call(free, "GET", "/admin/naplan/items")).status, 403);
  const l = await call(admin, "GET", "/admin/naplan/items?year=3");
  assert.equal(l.status, 200);
  const money = l.data.items.find((i) => i.id === "num-y3-money-001");
  assert.equal(money.answer, keyOf("num-y3-money-001")); assert.equal(money.state.visible, false); assert.deepEqual(money.problems, []);
  const s = await call(admin, "GET", "/admin/naplan/items?q=sticker");
  assert.deepEqual(s.data.items.map((i) => i.id), ["num-y3-addition-001"]);
  assert.equal((await call(admin, "POST", "/admin/naplan/flag", { itemId: "num-y3-fractions-001", kind: "approve" })).data.error, "not_reviewed");
  let f = await call(admin, "POST", "/admin/naplan/flag", { itemId: "num-y3-money-001", kind: "approve" });
  assert.equal(f.data.state.visible, true);
  let p = await call(null, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy", n: 20 });
  assert.ok(p.data.items.some((i) => i.id === "num-y3-money-001"), "approved -> students see it");
  assert.equal((await call(admin, "POST", "/admin/naplan/flag", { itemId: "num-y3-time-001", kind: "disable" })).data.error, "reason_required");
  f = await call(admin, "POST", "/admin/naplan/flag", { itemId: "num-y3-time-001", kind: "disable", reason: "Clock picture is wrong" });
  assert.equal(f.data.state.visible, false);
  p = await call(null, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy", n: 20 });
  assert.ok(!p.data.items.some((i) => i.id === "num-y3-time-001"), "switched off -> gone at once");
  assert.equal((await call(null, "POST", "/naplan/practice/answer", { itemId: "num-y3-time-001", answer: "b" })).status, 404);
  const dis = await call(admin, "GET", "/admin/naplan/items?status=disabled");
  assert.deepEqual(dis.data.items.map((i) => i.id), ["num-y3-time-001"]);
  await call(admin, "POST", "/admin/naplan/flag", { itemId: "num-y3-time-001", kind: "enable", reason: "fixed" });
  const log = await call(admin, "GET", "/admin/naplan/log?itemId=num-y3-time-001");
  assert.deepEqual(log.data.rows.map((r) => r.kind), ["enable", "disable"]);
  assert.equal(log.data.rows[1].reason, "Clock picture is wrong");
});

test("W11 a switched-off test item hides the whole form", async () => {
  await call(admin, "POST", "/admin/naplan/flag", { itemId: f2.id, kind: "disable", reason: "typo" });
  assert.deepEqual((await call(free, "GET", "/naplan/forms")).data.forms, []);
  assert.equal((await call(paid, "POST", "/naplan/test/start", { formId: form.id })).status, 404);
  await call(admin, "POST", "/admin/naplan/flag", { itemId: f2.id, kind: "enable" });
  assert.equal((await call(free, "GET", "/naplan/forms")).data.forms.length, 1);
});

test("W12 error reports: signed-in only, shown to the admin, resolvable", async () => {
  assert.equal((await call(null, "POST", "/naplan/report", { itemId: "num-y3-addition-001", reason: "typo" })).status, 401);
  assert.equal((await call(free, "POST", "/naplan/report", { itemId: "num-y3-addition-001", reason: "" })).status, 400);
  assert.equal((await call(free, "POST", "/naplan/report", { itemId: "num-y3-addition-001", reason: "Stickers is spelt wrong" })).status, 200);
  let l = await call(admin, "GET", "/admin/naplan/items?status=reported");
  assert.deepEqual(l.data.items.map((i) => [i.id, i.state.openReports]), [["num-y3-addition-001", 1]]);
  await call(admin, "POST", "/admin/naplan/flag", { itemId: "num-y3-addition-001", kind: "resolve" });
  l = await call(admin, "GET", "/admin/naplan/items?status=reported");
  assert.equal(l.data.items.length, 0);
});

test("W13 every student response is free of answers before answering", async () => {
  const start = await call(paid, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy", n: 20 });
  const text = JSON.stringify(start.data);
  for (const it of items) {
    for (const st of it.explain.steps) assert.ok(!text.includes(st.text), "explanation in a start response");
    for (const hnt of it.hints) assert.ok(!text.includes(hnt), "hint in a start response");
  }
  const t = await call(paid, "POST", "/naplan/test/start", { formId: form.id });
  assert.ok(!/"answer"\s*:\s*"b"/.test(JSON.stringify(t.data.parts)), "no correct answers in the test state");
});

test("W14 closing an account removes its NAPLAN records and keeps reports without the name", async () => {
  assert.ok(db.prepare("SELECT COUNT(*) AS n FROM naplan_attempts WHERE user_id = 'f1'").get().n > 0);
  const r = await call(admin, "POST", "/admin/users/delete", { userId: "f1" });
  assert.equal(r.status, 200);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM naplan_attempts WHERE user_id = 'f1'").get().n, 0);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM naplan_answers WHERE attempt_id NOT IN (SELECT id FROM naplan_attempts)").get().n, 0);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM naplan_item_flags WHERE by_user = 'f1'").get().n, 0);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM naplan_item_flags WHERE kind = 'report'").get().n, 1);
});

test("W15 worked examples: only approved ones, nearest level; meta lists topics per level", async () => {
  const r = await call(null, "GET", "/naplan/example?year=3&domain=numeracy&strand=addition&level=advanced");
  assert.equal(r.status, 200);
  assert.equal(r.data.example.id, "ex-num-y3-addition-yearlevel", "the draft advanced example is not shown; nearest approved one is");
  assert.ok(r.data.example.steps.length >= 2 && r.data.example.answerText);
  assert.equal((await call(null, "GET", "/naplan/example?year=3&domain=numeracy&strand=time&level=foundation")).data.example, null);
  const m = await call(null, "GET", "/naplan/meta");
  assert.deepEqual(m.data.strands["3:numeracy"].addition, { foundation: 0, yearlevel: 1, advanced: 0 });
  assert.equal(m.data.strands["3:numeracy"].fractions, undefined, "draft-only topics are not listed");
});

test("W16 NAPLAN_DEV_DRAFTS shows drafts only to a visitor on this machine", async () => {
  const at = async (ip) => {
    const res = await worker.fetch(new Request("https://koalastudymate.com/api/naplan/practice/start", { method: "POST", headers: { "content-type": "application/json", "cf-connecting-ip": ip }, body: JSON.stringify({ year: 3, domain: "numeracy", n: 20 }) }), env);
    return (await res.json()).items.map((i) => i.id);
  };
  env.NAPLAN_DEV_DRAFTS = "on";
  try {
    assert.ok(!(await at("203.0.113.9")).includes("num-y3-fractions-001"), "never for a real visitor");
    assert.ok((await at("127.0.0.1")).includes("num-y3-fractions-001"), "drafts show locally");
  } finally { delete env.NAPLAN_DEV_DRAFTS; }
  assert.ok(!(await at("127.0.0.1")).includes("num-y3-fractions-001"), "off again without the var");
});

test("W17 admin topics + bulk approve (sample first, practice only) + worked-example approval", async () => {
  const pick = (id, st) => Object.assign(clone(real.find((i) => i.id === id)), { status: st });
  const m2 = pick("num-y3-money-002", "reviewed"), m3 = pick("num-y3-money-003", "reviewed"), m4 = pick("num-y3-money-004", "reviewed"),
    m5 = pick("num-y3-money-005", "draft"), m9 = pick("num-y3-money-009", "reviewed");
  const exR = Object.assign(clone(realEx.find((e) => e.id === "ex-num-y3-money-yearlevel")), { status: "reviewed" });
  __setBankForTests({ items: [m2, m3, m4, m5, m9], forms: [], examples: [exR] });
  try {
    assert.equal((await call(free, "POST", "/admin/naplan/bulk-approve", { year: 3, domain: "numeracy", strand: "money" })).status, 403);
    let t = (await call(admin, "GET", "/admin/naplan/topics?year=3&domain=numeracy")).data.topics.find((x) => x.strand === "money");
    assert.deepEqual(t, { strand: "money", practice: 4, reviewed: 3, live: 0, sample: false, form: 1, formLive: 0 });
    assert.equal((await call(admin, "POST", "/admin/naplan/bulk-approve", { year: 3, domain: "numeracy", strand: "money" })).data.error, "need_sample");
    // a "bulk" reason cannot fake a one-by-one sample
    await call(admin, "POST", "/admin/naplan/flag", { itemId: m2.id, kind: "approve", reason: "bulk" });
    t = (await call(admin, "GET", "/admin/naplan/topics?year=3&domain=numeracy")).data.topics.find((x) => x.strand === "money");
    assert.equal(t.sample, true); assert.equal(t.live, 1); assert.equal(t.reviewed, 2);
    const b = await call(admin, "POST", "/admin/naplan/bulk-approve", { year: 3, domain: "numeracy", strand: "money" });
    assert.equal(b.data.approved, 2, "m3 + m4; the draft and the test-form item stay out");
    const list = (await call(admin, "GET", "/admin/naplan/items?year=3&strand=money")).data.items;
    const st = Object.fromEntries(list.map((i) => [i.id, i.state]));
    assert.equal(st[m3.id].visible, true); assert.equal(st[m3.id].approvedBulk, true); assert.equal(st[m2.id].approvedBulk, false);
    assert.equal(st[m5.id].visible, false); assert.equal(st[m9.id].visible, false);
    assert.deepEqual((await call(admin, "GET", "/admin/naplan/items?year=3&use=form")).data.items.map((i) => i.id), [m9.id]);
    assert.equal((await call(admin, "GET", "/admin/naplan/items?year=3&use=practice")).data.items.length, 4);
    // the sample was taken back -> no new bulk approvals until another one-by-one approval
    await call(admin, "POST", "/admin/naplan/flag", { itemId: m2.id, kind: "unapprove" });
    t = (await call(admin, "GET", "/admin/naplan/topics?year=3&domain=numeracy")).data.topics.find((x) => x.strand === "money");
    assert.equal(t.sample, false, "bulk-approved items are not samples");
    // worked example: hidden until approved in the admin tab
    const exUrl = "/naplan/example?year=3&domain=numeracy&strand=money";
    assert.equal((await call(null, "GET", exUrl)).data.example, null);
    const exs = (await call(admin, "GET", "/admin/naplan/examples?year=3&domain=numeracy")).data.examples;
    assert.equal(exs[0].state.effective, "reviewed"); assert.deepEqual(exs[0].problems, []);
    assert.equal((await call(admin, "POST", "/admin/naplan/flag", { itemId: exR.id, kind: "approve" })).status, 200);
    assert.equal((await call(null, "GET", exUrl)).data.example.id, exR.id);
    await call(admin, "POST", "/admin/naplan/flag", { itemId: exR.id, kind: "disable", reason: "check wording" });
    assert.equal((await call(null, "GET", exUrl)).data.example, null, "switched off at once");
  } finally { __setBankForTests({ items, forms: [form], examples: [exAdd, exDraft] }); }
});

test("W18 Full Test list: Resume and last score per account; result compares only with the same test", async () => {
  const guest = await call(null, "GET", "/naplan/forms?year=7&domain=numeracy");
  assert.equal(guest.data.forms[0].open, undefined, "guests get no sitting info");
  assert.deepEqual(guest.data.forms[0].parts.map((p) => [p.id, p.count]), [["nocalc", 2], ["calc", 2]]);
  const l1 = (await call(paid2, "GET", "/naplan/forms?year=7&domain=numeracy")).data.forms[0];
  assert.ok(l1.open && l1.open.attemptId && l1.open.remainingMs > 0, "the sitting started in W9 can be resumed");
  assert.equal(l1.last.score, 1, "the expired sitting is the last result");
  const r = await call(paid2, "POST", "/naplan/test/submit", { attemptId: l1.open.attemptId });
  assert.deepEqual([r.data.previous.score, r.data.previous.total], [1, 4]);
  assert.equal(r.data.year, 7); assert.equal(r.data.domain, "numeracy");
  const l2 = (await call(paid2, "GET", "/naplan/forms?year=7&domain=numeracy")).data.forms[0];
  assert.equal(l2.open, null); assert.equal(l2.last.attemptId, l1.open.attemptId);
  const other = (await call(paid, "GET", "/naplan/forms?year=7&domain=numeracy")).data.forms[0];
  assert.equal(other.last, null, "another account sees none of it");
});

test("W19 Korean edition: X-Lang ko sends Korean hints, steps, mistake notes, tip and worked example; English otherwise", async () => {
  const it = items.find((i) => i.id === "num-y3-addition-001"), ex = exAdd;
  const wrongKey = Object.keys(it.distractorAnalysis)[0];
  it.ko = { hints: it.hints.map((_, k) => `힌트 ${k + 1}`), steps: it.explain.steps.map((_, k) => `단계 ${k + 1}`),
    why: Object.fromEntries(Object.keys(it.distractorAnalysis).map((k) => [k, "받아올림을 잊었어요."])), tip: "팁이에요." };
  ex.ko = { title: "예시 제목", steps: ex.steps.map((_, k) => `예시 ${k + 1}`) };
  const KO = { "x-lang": "ko" };
  try {
    let r = await call(null, "POST", "/naplan/practice/answer", { itemId: it.id, answer: wrongKey }, KO);
    assert.equal(r.data.correct, false);
    assert.deepEqual(r.data.hints, it.ko.hints);
    assert.deepEqual(r.data.explain.steps.map((s) => s.text), it.ko.steps);
    assert.deepEqual(r.data.explain.steps.map((s) => s.figure), it.explain.steps.map((s) => s.figure || null).map((f, k) => it.explain.steps[k].figure), "figures stay");
    assert.equal(r.data.mistake, "받아올림을 잊었어요.");
    assert.equal(r.data.tip, "팁이에요.");
    r = await call(null, "POST", "/naplan/practice/answer", { itemId: it.id, answer: wrongKey });
    assert.deepEqual(r.data.hints, it.hints, "English screen keeps English");
    assert.ok(!("tip" in r.data) || r.data.tip == null);
    assert.deepEqual((await call(null, "POST", "/naplan/practice/hint", { itemId: it.id, n: 1 }, KO)).data.hints, ["힌트 1"]);
    const e = await call(null, "GET", "/naplan/example?year=3&domain=numeracy&strand=addition&level=yearlevel&lang=ko");
    assert.equal(e.data.example.title, "예시 제목"); assert.equal(e.data.example.steps[0].text, "예시 1");
    // a Korean block that does not match the English (wrong number of steps) is ignored
    it.ko.steps = ["하나"];
    r = await call(null, "POST", "/naplan/practice/answer", { itemId: it.id, answer: wrongKey }, KO);
    assert.deepEqual(r.data.hints, it.hints);
  } finally { delete it.ko; delete ex.ko; }
});

test("W20 admin editor: edit -> new version waits for approval, history, revert to the file", async () => {
  db.exec(fs.readFileSync(new URL("../migrations/0025_naplan_item_edits.sql", import.meta.url), "utf8"));
  const id = "num-y3-placevalue-001", it0 = items.find((i) => i.id === id);
  assert.equal((await call(free, "POST", "/admin/naplan/edit", { itemId: id, fields: { stem: "x" } })).status, 403);
  // a broken edit is refused with the check problems
  let r = await call(admin, "POST", "/admin/naplan/edit", { itemId: id, fields: { hints: [] } });
  assert.equal(r.status, 400); assert.ok(r.data.problems.length);
  r = await call(admin, "POST", "/admin/naplan/edit", { itemId: id, fields: { stem: it0.stem + " (edited)" }, note: "clearer" });
  assert.equal(r.status, 200); assert.equal(r.data.version, it0.version * 100 + 1); assert.equal(r.data.status, "reviewed");
  assert.equal(getBank().byId.get(id).stem, it0.stem + " (edited)");
  // students no longer get it until the admin approves the edited version
  let pr = await call(null, "POST", "/naplan/practice/answer", { itemId: id, answer: mc.answer });
  assert.equal(pr.status, 404);
  assert.equal((await call(admin, "POST", "/admin/naplan/flag", { itemId: id, kind: "approve", version: r.data.version })).status, 200);
  pr = await call(null, "POST", "/naplan/practice/answer", { itemId: id, answer: mc.answer });
  assert.equal(pr.status, 200);
  const h = await call(admin, "GET", `/admin/naplan/edits?itemId=${id}`);
  assert.equal(h.data.edits.length, 1); assert.equal(h.data.edits[0].note, "clearer");
  // back to the file text: the file version again (approved in the file)
  r = await call(admin, "POST", "/admin/naplan/edit", { itemId: id, revertTo: "file" });
  assert.equal(r.data.version, it0.version); assert.equal(getBank().byId.get(id).stem, it0.stem);
});

test("W21 adaptive practice (Phase 10): stage 1 year-level, stage 2 picked by the score; Auto hidden from students while off", async () => {
  const { adaptLevel } = await import("../worker/naplan.js");
  assert.equal(adaptLevel(5), "advanced"); assert.equal(adaptLevel(4), "advanced"); assert.equal(adaptLevel(3), "yearlevel"); assert.equal(adaptLevel(1.5), "yearlevel"); assert.equal(adaptLevel(1), "foundation");
  assert.equal((await call(null, "GET", "/naplan/meta")).data.adaptive, false);
  assert.equal((await call(admin, "GET", "/naplan/meta")).data.adaptive, true);
  const r = await call(null, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy", level: "auto", n: 10 });
  assert.equal(r.status, 200); assert.ok(r.data.items.length <= 5); assert.ok(r.data.adaptive);
  const n = await call(null, "POST", "/naplan/practice/next", { year: 3, domain: "numeracy", score: 5, stage1: r.data.items.map((i) => i.id) });
  assert.equal(n.status, 200); assert.equal(n.data.level, "advanced");
  for (const it of n.data.items) assert.ok(!r.data.items.some((x) => x.id === it.id), "stage 2 does not repeat stage 1");
  assert.equal((await call(null, "POST", "/naplan/practice/next", { year: 3, domain: "reading", score: 5 })).status, 400);
});

test("W22 reading practice: a round is 2 whole texts at the text's level, each text's questions in written order", async () => {
  const bankItems = (await import("../worker/naplan/items/reading-y3.json", { with: { type: "json" } })).default
    .filter((i) => i.testEligibility === "practice").map((i) => Object.assign(JSON.parse(JSON.stringify(i)), { status: "approved" }));
  __setBankForTests({ items: bankItems, forms: [], examples: [] });
  try {
    const plv = new Map(bankItems.map((i) => [i.passage.id, i.passage.level]));
    const meta = (await call(null, "GET", "/naplan/meta")).data;
    const pc = meta.passages["3:reading"];
    assert.equal(pc.foundation.texts + pc.yearlevel.texts + pc.advanced.texts, plv.size);
    for (const level of ["foundation", "yearlevel", "advanced"]) {
      const r = await call(null, "POST", "/naplan/practice/start", { year: 3, domain: "reading", level, strand: "inference", n: 10 });
      assert.equal(r.status, 200);
      const ids = [...new Set(r.data.items.map((i) => i.passage.id))];
      assert.equal(ids.length, Math.min(2, pc[level].texts), "two texts per round");
      for (const pid of ids) {
        assert.equal(plv.get(pid), level, "every text is at the chosen level (topic is ignored for reading)");
        const qs = r.data.items.filter((i) => i.passage.id === pid);
        assert.ok(qs.length <= 5);
        const no = qs.map((i) => Number(i.id.match(/(\d+)$/)[1]));
        assert.deepEqual(no, [...no].sort((a, b) => a - b), "written order");
        assert.equal(qs.length, Math.min(5, bankItems.filter((i) => i.passage.id === pid).length), "a text's questions come together");
      }
      // same day, done questions excluded: the guest's seen list is left out next time
      const again = await call(null, "POST", "/naplan/practice/start", { year: 3, domain: "reading", level, n: 10, exclude: r.data.items.map((i) => i.id) });
      for (const it of again.data.items || []) assert.ok(!r.data.items.some((x) => x.id === it.id));
    }
  } finally { __setBankForTests({ items, forms: [form], examples: [exAdd, exDraft] }); }
});
