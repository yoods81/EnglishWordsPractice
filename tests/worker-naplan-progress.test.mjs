// NAPLAN Prep Phase 6 (worker/naplan-progress.js): tier limits, coins, indicators, mistakes, review card, weekly line.
// Run: node --experimental-sqlite --test tests/worker-naplan-progress.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import worker from "../worker/index.js";
import { getBank, __setBankForTests } from "../worker/naplan/bank.js";
import { indicator, rawStep, reviewDue, naplanWeek, NAP_DEFAULTS } from "../worker/naplan-progress.js";
import { templates } from "../worker/email.js";

const db = new DatabaseSync(":memory:");
db.exec(fs.readFileSync(new URL("../schema.sql", import.meta.url), "utf8"));
const tick = () => new Promise((r) => setImmediate(r));
const wrap = (sql) => { let a = []; const st = { bind: (...x) => { a = x; return st; }, first: async () => { await tick(); return db.prepare(sql).get(...a) ?? null; }, all: async () => { await tick(); return { results: db.prepare(sql).all(...a) }; },
  run: async () => { await tick(); const r = db.prepare(sql).run(...a); return { meta: { changes: Number(r.changes) } }; }, _exec: () => db.prepare(sql).run(...a) }; return st; };
const env = { SESSION_SECRET: "secret", DB: { prepare: wrap, batch: async (s) => { s.forEach((x) => x._exec()); return []; } } };
async function cookie(id, role) { const exp = Date.now() + 1e6, p = `${id}.${role}.${exp}`; const k = await crypto.subtle.importKey("raw", new TextEncoder().encode("secret"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return `${p}.${Buffer.from(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(p))).toString("hex")}`; }
// who: an account, null (a new guest each call) or { guest: "<cookie value>" }
async function call(who, method, path, body) {
  const h = { "content-type": "application/json" };
  if (who && who.guest) h.cookie = who.guest;
  else if (who) h.cookie = `ywp_session=${encodeURIComponent(await cookie(who.id, who.role))}`;
  const res = await worker.fetch(new Request("https://x.test/api" + path, { method, headers: h, body: body ? JSON.stringify(body) : undefined }), env);
  return { status: res.status, data: await res.json().catch(() => null), setCookie: res.headers.get("set-cookie") };
}
const free = { id: "f1", role: "free" }, free2 = { id: "f2", role: "free" }, paid = { id: "p1", role: "paid" }, admin = { id: "admin", role: "admin" };
for (const [id, name, role] of [["f1", "kid@x.au", "free"], ["f2", "kid2@x.au", "free"], ["p1", "prem@x.au", "paid"], ["admin", "admin", "admin"]])
  db.prepare("INSERT INTO users (id,username,password_hash,password_salt,role,created_at,email,email_verified_at) VALUES (?,?,?,?,?,?,?,1)").run(id, name, "h", "s", role, 1, name === "admin" ? null : name);

// ---- fixture bank: 14 Year 3 addition questions (mc), 2 conventions questions, forms A and B ----
const real = getBank().items;
const clone = (o) => structuredClone(o);
const mc = real.find((i) => i.id === "num-y3-placevalue-001");
const conv = real.find((i) => i.domain === "conventions" && i.year === 3 && i.type === "mc" && i.testEligibility === "practice");
const items = [];
for (let i = 1; i <= 14; i++) items.push(Object.assign(clone(mc), { id: `num-y3-addition-9${String(i).padStart(2, "0")}`, strand: "addition", level: i <= 4 ? "foundation" : "yearlevel", status: "approved" }));
for (let i = 1; i <= 2; i++) items.push(Object.assign(clone(conv), { id: `col-y3-grammar-9${i}`, status: "approved" }));
const formItem = (form, n) => Object.assign(clone(mc), { id: `num-y3-${form}-test-${n}`, strand: "addition", status: "approved", testEligibility: "form:" + form });
const fa = [1, 2, 3, 4, 5].map((n) => formItem("y3-numeracy-A", n)), fb = [1, 2].map((n) => formItem("y3-numeracy-B", n));
items.push(...fa, ...fb);
const formA = { id: "y3-numeracy-A", version: 1, year: 3, domain: "numeracy", title: "Test A", parts: [{ id: "main", items: fa.map((x) => x.id) }] };
const formB = { id: "y3-numeracy-B", version: 1, year: 3, domain: "numeracy", title: "Test B", parts: [{ id: "main", items: fb.map((x) => x.id) }] };
__setBankForTests({ items, forms: [formA, formB], examples: [] });
test.after(() => __setBankForTests(null));
const RIGHT = mc.answer, WRONG = ["a", "b", "c", "d"].find((x) => x !== mc.answer);
const setSettings = (s) => call(admin, "PUT", "/admin/naplan/settings", Object.assign({}, NAP_DEFAULTS, s));

test("P1 indicator: 5 answers before judging, hints count half, Got it! needs 8 clean answers incl. year level, drops after 2", () => {
  const a = (correct, hints = 0, level = "yearlevel") => ({ correct, hints, level });
  assert.deepEqual([indicator([a(1), a(1), a(1), a(1)]).step, indicator([a(1), a(1), a(1), a(1)]).need], [null, 1]);
  assert.equal(indicator([a(1), a(1), a(1), a(0), a(0)]).step, "practising", "3 of 5 = 60%");
  assert.equal(rawStep([a(1), a(1), a(1), a(0), a(0)]), 1);
  assert.equal(rawStep([a(0), a(0), a(0), a(0), a(1)]), 0);
  assert.equal(rawStep([a(1), a(1), a(1), a(1), a(1)]), 2, "100% but fewer than 8 answers: Nearly there");
  assert.equal(rawStep(Array(8).fill(a(1))), 3);
  assert.equal(rawStep(Array(8).fill(a(1, 0, "foundation"))), 2, "only Foundation questions: not Got it! yet");
  assert.equal(rawStep([...Array(8).fill(a(1)), a(1, 1), a(1, 1)]), 2, "90% with hints, but only 80% without: not Got it!");
  // one bad stretch does not drop a level, two in a row do
  const good = Array(10).fill(a(1));
  assert.equal(indicator([...good, a(0), a(0)]).step, "gotit", "80% once below -> still Got it!");
  assert.equal(indicator([...good, a(0), a(0), a(0)]).step, "nearly", "second time below -> drops");
});

test("P2 guests: daily Practice allowance per domain by the signed cookie, then 429", async () => {
  await setSettings({ guestDaily: 2 });
  const first = await call(null, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy" });
  assert.ok(first.setCookie && /ywp_gid=/.test(first.setCookie), "a guest gets the device cookie");
  const g = { guest: first.setCookie.split(";")[0] };
  const s = await call(g, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy" });
  assert.equal(s.data.items.length, 2, "the round is cut to what is left today");
  assert.deepEqual([s.data.limit.cap, s.data.limit.left, s.data.limit.tier], [2, 2, "guest"]);
  for (const it of s.data.items) assert.equal((await call(g, "POST", "/naplan/practice/answer", { itemId: it.id, answer: RIGHT })).status, 200);
  const over = await call(g, "POST", "/naplan/practice/answer", { itemId: items[5].id, answer: RIGHT });
  assert.equal(over.status, 429); assert.equal(over.data.error, "limit"); assert.ok(!("answer" in over.data), "no answer once over the limit");
  const s2 = await call(g, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy" });
  assert.deepEqual([s2.data.reason, s2.data.items.length], ["limit", 0]);
  assert.equal((await call(g, "POST", "/naplan/practice/start", { year: 3, domain: "conventions" })).data.items.length, 2, "each domain has its own allowance");
  assert.equal((await call(g, "GET", "/naplan/limits")).data.domains.numeracy.left, 0);
  await setSettings({});
});

test("P3 free: own daily allowance on every device; premium and admin unlimited", async () => {
  await setSettings({ freeDaily: 3 });
  const s = await call(free2, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy" });
  assert.equal(s.data.items.length, 3); assert.equal(s.data.limit.cap, 3);
  const r = await call(free2, "POST", "/naplan/practice/answer", { attemptId: s.data.attemptId, itemId: s.data.items[0].id, answer: RIGHT });
  assert.equal(r.data.limit.left, 2);
  const again = await call(free2, "POST", "/naplan/practice/answer", { attemptId: s.data.attemptId, itemId: s.data.items[0].id, answer: RIGHT });
  assert.equal(again.data.alreadyAnswered, true); assert.equal((await call(free2, "GET", "/naplan/limits")).data.domains.numeracy.left, 2, "the same answer twice counts once");
  const p = await call(paid, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy", n: 20 });
  assert.equal(p.data.limit, null); assert.equal(p.data.items.length, 14);
  assert.equal((await call(admin, "GET", "/naplan/limits")).data.domains.numeracy, null);
  await setSettings({});
});

test("P4 coins: first answer only, half with a hint, nothing when wrong, the same key when sent again, daily cap", async () => {
  await setSettings({ coinCorrect: 4, coinDailyCap: 10 });
  const s = await call(free, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy", n: 10 });
  const id = s.data.attemptId, its = s.data.items.map((x) => x.id);
  const ans = (i, answer, hintsUsed) => call(free, "POST", "/naplan/practice/answer", { attemptId: id, itemId: its[i], answer, hintsUsed });
  const a0 = await ans(0, RIGHT);
  assert.equal(a0.data.coins.n, 4); assert.equal(a0.data.coins.key, `nap:0:i:${its[0]}`);
  assert.deepEqual((await ans(0, RIGHT)).data.coins, { n: 4, key: `nap:0:i:${its[0]}` }, "sent again: same amount, same key (the wallet pays once)");
  assert.equal((await ans(1, RIGHT, 1)).data.coins.n, 2, "hint: half");
  assert.equal((await ans(2, WRONG)).data.coins.n, 0);
  const a3 = await ans(3, RIGHT);
  assert.equal(a3.data.coins.n, 4, "4 + 2 + 4 = 10 = the cap");
  const a4 = await ans(4, RIGHT);
  assert.deepEqual([a4.data.coins.n, a4.data.coins.capped], [0, true], "over the daily cap");
  // the wrongly answered question, answered right in a new round: not the first time -> nothing
  await setSettings({ coinCorrect: 4, coinDailyCap: 100 });
  const s2 = await call(free, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy", n: 14 });
  assert.ok(!s2.data.items.some((x) => x.id === its[2]), "not again on the same day");
  db.prepare("UPDATE naplan_answers SET day = '2000-01-01' WHERE item_id = ?").run(its[2]);
  const s3 = await call(free, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy", n: 14 });
  const r = await call(free, "POST", "/naplan/practice/answer", { attemptId: s3.data.attemptId, itemId: its[2], answer: RIGHT });
  assert.equal(r.data.coins.n, 0); assert.equal(r.data.coins.first, false);
  assert.equal((await call(null, "POST", "/naplan/practice/answer", { itemId: its[5], answer: RIGHT })).data.coins, null, "guests: no coins");
  await setSettings({});
});

test("P5 Full Test by tier: free sits Test A once, other forms and retakes are Premium; completion bonus once per form", async () => {
  await setSettings({ testBonus: 25, testBonusMinPct: 80 });
  const list = (await call(free2, "GET", "/naplan/forms?year=3&domain=numeracy")).data.forms;
  assert.deepEqual(list.map((f) => [f.id, f.locked]), [["y3-numeracy-A", null], ["y3-numeracy-B", "form"]]);
  const b = await call(free2, "POST", "/naplan/test/start", { formId: "y3-numeracy-B" });
  assert.deepEqual([b.status, b.data.reason], [403, "form"]);
  const st = await call(free2, "POST", "/naplan/test/start", { formId: "y3-numeracy-A" });
  assert.equal(st.status, 200);
  const id = st.data.attemptId;
  for (const x of fa.slice(0, 3)) await call(free2, "POST", "/naplan/test/answer", { attemptId: id, itemId: x.id, answer: RIGHT });
  const low = await call(free2, "POST", "/naplan/test/submit", { attemptId: id });
  assert.equal(low.data.bonus, null, "3 of 5 answered (60%) is under the 80% line: no bonus");
  const re = await call(free2, "POST", "/naplan/test/start", { formId: "y3-numeracy-A" });
  assert.deepEqual([re.status, re.data.reason], [403, "retake"]);
  assert.equal((await call(free2, "GET", "/naplan/forms?year=3&domain=numeracy")).data.forms[0].locked, "retake");
  // premium: any form, retakes; bonus once
  const sit = async () => {
    const p = await call(paid, "POST", "/naplan/test/start", { formId: "y3-numeracy-A" });
    for (const x of fa) await call(paid, "POST", "/naplan/test/answer", { attemptId: p.data.attemptId, itemId: x.id, answer: RIGHT });
    return call(paid, "POST", "/naplan/test/submit", { attemptId: p.data.attemptId });
  };
  const r1 = await sit();
  assert.deepEqual(r1.data.bonus, { n: 25, key: "nap:0:f:y3-numeracy-A" });
  assert.deepEqual((await call(paid, "POST", "/naplan/test/submit", { attemptId: r1.data.attemptId })).data.bonus, r1.data.bonus, "submit again: same key");
  assert.equal((await sit()).data.bonus, null, "retake: no second bonus");
  assert.equal((await call(paid, "POST", "/naplan/test/start", { formId: "y3-numeracy-B" })).status, 200);
  await setSettings({});
});

test("P6 progress + mistakes: free gets indicators and the last 10 mistakes, Premium all + trend + review card; open tests stay hidden", async () => {
  // free: wrong answers on 12 different questions (yesterday's rows are moved so they can be answered again)
  db.prepare("UPDATE naplan_answers SET day = '2000-01-01'").run();
  await setSettings({ freeDaily: 100 });
  const s = await call(free, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy", n: 14 });
  for (const x of s.data.items.slice(0, 12)) await call(free, "POST", "/naplan/practice/answer", { attemptId: s.data.attemptId, itemId: x.id, answer: WRONG });
  const pr = (await call(free, "GET", "/naplan/progress")).data;
  assert.equal(pr.tier, "free");
  const add = pr.strands.find((x) => x.strand === "addition");
  assert.equal(add.step, "starting");
  assert.equal(pr.review, undefined); assert.equal(pr.trend, undefined); assert.equal(pr.recommend, undefined);
  const m = (await call(free, "GET", "/naplan/mistakes")).data;
  assert.equal(m.items.length, 10); assert.ok(m.total >= 12);
  assert.ok(m.items[0].answer && m.items[0].explain, "answered questions come with the answer and explanation");
  assert.equal(m.items[0].source.mode, "practice");
  assert.ok(m.items[0].at >= m.items[1].at, "newest first");
  // premium: an open (unfinished) test never shows its answers
  const t = await call(paid, "POST", "/naplan/test/start", { formId: "y3-numeracy-B" });
  await call(paid, "POST", "/naplan/test/answer", { attemptId: t.data.attemptId, itemId: fb[0].id, answer: WRONG });
  const pm = (await call(paid, "GET", "/naplan/mistakes")).data;
  assert.ok(!pm.items.some((x) => x.item.id === fb[0].id), "open test answers are not in the notebook");
  await call(paid, "POST", "/naplan/test/submit", { attemptId: t.data.attemptId });
  const pm2 = (await call(paid, "GET", "/naplan/mistakes")).data;
  const fromTest = pm2.items.find((x) => x.item.id === fb[0].id);
  assert.deepEqual(fromTest.source, { mode: "test", title: "Test B" });
  const pp = (await call(paid, "GET", "/naplan/progress")).data;
  assert.equal(pp.tier, "premium"); assert.ok(pp.trend.numeracy.length === 6); assert.ok(Array.isArray(pp.recommend));
  assert.ok(pp.review.count >= 1, "today's mistake asks for review"); assert.ok(pp.tests.length >= 1);
  // the review card clears once that topic is practised after the mistake
  const ps = await call(paid, "POST", "/naplan/practice/start", { year: 3, domain: "numeracy", strand: "addition", n: 1 });
  await call(paid, "POST", "/naplan/practice/answer", { attemptId: ps.data.attemptId, itemId: ps.data.items[0].id, answer: RIGHT });
  assert.ok((await call(paid, "GET", "/naplan/progress")).data.review.count < pp.review.count);
  assert.equal((await call(null, "GET", "/naplan/progress")).data.tier, "guest");
  assert.equal((await call(null, "GET", "/naplan/mistakes")).status, 401);
  // child profiles: slot 2 sees nothing of slot 0; a free account always uses slot 0
  assert.equal((await call(paid, "GET", "/naplan/progress?slot=2")).data.answered, 0);
  assert.equal((await call(free, "GET", "/naplan/progress?slot=2")).data.slot, 0);
  await setSettings({});
});

test("P7 review card timing: same day, next day, 3 days later", () => {
  const D = (d) => new Date(Date.parse("2027-02-01T00:00:00Z") + d * 864e5).toISOString().slice(0, 10);
  const m = { id: "x", year: 3, domain: "numeracy", strand: "addition", correct: false, at: Date.parse("2027-02-01T01:00:00Z"), day: D(0), mode: "practice" };
  const p = (d) => ({ year: 3, domain: "numeracy", strand: "addition", correct: true, at: Date.parse(D(d) + "T05:00:00Z"), day: D(d), mode: "practice" });
  const at = (d) => Date.parse(D(d) + "T02:00:00Z") - 10 * 3600e3; // Sydney day d
  assert.equal(reviewDue([m], [m], at(0)).count, 1, "due the same day");
  assert.equal(reviewDue([m, p(0)], [m], at(0)).count, 0, "practised: cleared for today");
  assert.equal(reviewDue([m, p(0)], [m], at(1)).count, 1, "back the next day");
  assert.equal(reviewDue([m, p(0), p(1)], [m], at(2)).count, 0, "nothing on day 2");
  assert.equal(reviewDue([m, p(0), p(1)], [m], at(3)).count, 1, "back 3 days later");
  assert.equal(reviewDue([m, p(0), p(1), p(3)], [m], at(9)).count, 0, "done after three reviews");
});

test("P8 admin settings: admin only, ranges checked, change log kept", async () => {
  const nope = await call(free, "GET", "/admin/naplan/settings"); assert.equal(nope.status, 401, JSON.stringify(nope.data));
  const bad = await call(admin, "PUT", "/admin/naplan/settings", { guestDaily: 5000 });
  assert.equal(bad.status, 400); assert.deepEqual(bad.data.fields, ["guestDaily"]);
  const ok = await call(admin, "PUT", "/admin/naplan/settings", { guestDaily: 12 });
  assert.equal(ok.data.settings.guestDaily, 12); assert.equal(ok.data.settings.freeDaily, NAP_DEFAULTS.freeDaily);
  const g = (await call(admin, "GET", "/admin/naplan/settings")).data;
  assert.equal(g.log[0].after.guestDaily, 12); assert.equal(g.log[0].by, "admin");
  await setSettings({});
});

test("P9 weekly report line: server numbers, no official level names", async () => {
  const w = await naplanWeek(env, "p1", 0);
  assert.ok(w.n > 0 && w.tests >= 1);
  assert.equal(await naplanWeek(env, "p1", 3), null);
  const mail = templates.weeklyReportOne({ lang: "en", days: 7, naplan: { n: 20, right: 15, tests: 1 } }, "kid");
  assert.match(mail.text, /NAPLAN Prep: 15 of 20 questions right · 1 full test/);
  const ko = templates.weeklyReportOne({ lang: "ko", days: 7, naplan: { n: 20, right: 15, tests: 0 } }, "kid");
  assert.match(ko.text, /NAPLAN 대비: 20문제 중 15개 맞힘/);
  assert.ok(!/Exceeding|Strong|Developing|Needs additional/.test(mail.html + ko.html));
});

test("P10 closing an account removes NAPLAN coins", async () => {
  assert.ok(db.prepare("SELECT COUNT(*) AS n FROM naplan_coins WHERE user_id = 'f1'").get().n > 0);
  db.prepare("INSERT INTO users (id,username,password_hash,password_salt,role,created_at) VALUES ('zz','zz','h','s','free',1)").run();
  db.prepare("INSERT INTO naplan_coins (user_id, slot, key, n, day, at) VALUES ('zz', 0, 'i:x', 2, '2027-01-01', 1)").run();
  const r = await call(admin, "POST", "/admin/users/delete", { userId: "zz" });
  assert.ok([200, 204].includes(r.status), "admin delete user: " + r.status);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM naplan_coins WHERE user_id = 'zz'").get().n, 0);
});
