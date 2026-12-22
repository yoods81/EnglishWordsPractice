// NAPLAN Prep item bank checks (worker/naplan/). Run: node --test tests/naplan-items.test.mjs
// Every item file, form and the rules file must pass these before anything ships. See docs/naplan/item-format.md.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { getBank, publicItem, grade } from "../worker/naplan/bank.js";
import { bankProblems, itemProblems, exampleProblems } from "../worker/naplan/validate.js";

const ROOT = new URL("..", import.meta.url).pathname;
const { items, forms, rules } = getBank();

test("N1 every item and form passes the automatic checks", () => {
  const problems = bankProblems(items, forms, rules, { compute: true });
  assert.deepEqual(problems, [], problems.map((p) => `${p.id}: ${p.problem}`).join("\n"));
});

test("N2 every item file in worker/naplan/items is loaded by bank.js", () => {
  const dir = path.join(ROOT, "worker/naplan/items");
  let n = 0;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json"))) n += JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")).length;
  assert.equal(items.length, n);
  for (const f of fs.readdirSync(dir)) {
    const m = /^(numeracy|conventions|reading)-y(\d)\.json$/.exec(f);
    assert.ok(m, "item file name: " + f);
    for (const it of JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"))) assert.ok(it.domain === m[1] && it.year === Number(m[2]), `${it.id} is in the wrong file ${f}`);
  }
});

test("N3 the checks really catch broken items", () => {
  const good = items.find((i) => i.type === "mc");
  const bad = (patch) => itemProblems(Object.assign(structuredClone(good), patch), { compute: true });
  assert.ok(bad({ answer: "z" }).some((p) => p.includes("answer is not one of the options")));
  assert.ok(bad({ hints: [] }).some((p) => p.includes("hints")));
  assert.ok(bad({ options: good.options.map((o) => ({ ...o, text: "same" })) }).some((p) => p.includes("duplicate option text")));
  assert.ok(bad({ distractorAnalysis: {} }).some((p) => p.includes("distractorAnalysis")));
  assert.ok(bad({ stem: "What is your favorite color?" }).some((p) => p.includes("American spelling")));
  assert.ok(bad({ explain: { steps: [{ phase: "solve", text: "x" }] } }).some((p) => p.includes("understand")));
  assert.ok(bad({ check: { compute: "38 + 25", equals: "53" } }).some((p) => p.includes("check.compute")));
  assert.ok(bad({ id: "num-y3-oops" }).some((p) => p.includes("id should look like")));
  const short = items.find((i) => i.type === "short");
  assert.ok(itemProblems(Object.assign(structuredClone(short), { distractorAnalysis: { [short.answer.accept[0]]: "x" } })).some((p) => p.includes("also accepted")));
});

test("N4 rules file: official 2026 durations, order and lock screens", () => {
  const want = { y3: [45, 45, 45], y5: [50, 45, 50], y7: [65, 45, 65], y9: [65, 45, 65] }; // reading, conventions, numeracy (nap.edu.au)
  for (const [y, [rd, col, num]] of Object.entries(want)) {
    assert.equal(rules.tests[y].reading.minutes, rd, y + " reading");
    assert.equal(rules.tests[y].conventions.minutes, col, y + " conventions");
    assert.equal(rules.tests[y].numeracy.minutes, num, y + " numeracy");
    assert.equal(rules.tests[y].conventions.parts[0].id, "spelling");
    assert.equal(rules.tests[y].conventions.parts[0].locksOnExit, true);
  }
  for (const y of ["y7", "y9"]) {
    const p = rules.tests[y].numeracy.parts;
    assert.deepEqual(p.map((x) => [x.id, x.calculator, x.locksOnExit]), [["nocalc", false, true], ["calc", true, false]]);
  }
  for (const y of ["y3", "y5"]) assert.ok(rules.tests[y].numeracy.parts.every((x) => !x.calculator), "no calculator in Year 3/5");
  assert.deepEqual(rules.defaults.warnings, [10, 5]);
  assert.equal(rules.tests.y3.writing.mode, "paper");
});

test("N5 a public item carries no answer, hint, explanation or review notes", () => {
  for (const it of items) {
    const p = publicItem(it), s = JSON.stringify(p);
    for (const k of ["answer", "hints", "explain", "distractorAnalysis", "check", "review", "testEligibility"]) assert.ok(!(k in p), `${it.id} public item has ${k}`);
    for (const h of it.hints) assert.ok(!s.includes(h), `${it.id} hint leaks`);
    for (const st of it.explain.steps) assert.ok(!s.includes(st.text), `${it.id} explanation leaks`);
  }
});

test("N6 nothing under public/ contains item ids, hints, explanations or mistake notes", () => {
  const secrets = new Set();
  for (const it of items) {
    secrets.add(it.id);
    for (const s of [...it.hints, ...it.explain.steps.map((x) => x.text), ...Object.values(it.distractorAnalysis)]) if (s.length >= 16) secrets.add(s);
  }
  for (const f of forms) secrets.add(f.id);
  const hits = [];
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.(html|js|mjs|json|css|txt|xml|svg|webmanifest)$/.test(e.name)) {
        const t = fs.readFileSync(p, "utf8");
        for (const s of secrets) if (t.includes(s)) hits.push(`${path.relative(ROOT, p)}: ${s.slice(0, 40)}`);
      }
    }
  };
  walk(path.join(ROOT, "public"));
  assert.deepEqual(hits, []);
});

test("N7 worked examples pass their checks, are all loaded, and have unique ids", () => {
  const { examples } = getBank();
  const dir = path.join(ROOT, "worker/naplan/examples");
  let n = 0;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json"))) {
    const m = /^(numeracy|conventions|reading)-y(\d)\.json$/.exec(f);
    assert.ok(m, "example file name: " + f);
    const list = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
    n += list.length;
    for (const ex of list) assert.ok(ex.domain === m[1] && ex.year === Number(m[2]), `${ex.id} is in the wrong file`);
  }
  assert.equal(examples.length, n, "every example file is imported in bank.js");
  const ids = new Set();
  for (const ex of examples) {
    assert.deepEqual(exampleProblems(ex), [], ex.id);
    assert.ok(!ids.has(ex.id), "duplicate " + ex.id); ids.add(ex.id);
  }
  assert.ok(exampleProblems({ id: "ex-num-y3-x", version: 1, status: "draft", year: 3, domain: "numeracy", strand: "addition", level: "foundation", title: "t", stem: "s", answerText: "a", steps: [{ text: "one" }] }).length > 0, "one step is too few");
  assert.ok(exampleProblems({ id: "ex-num-y3-x", version: 1, status: "draft", year: 3, domain: "numeracy", strand: "addition", level: "foundation", title: "My favorite color", stem: "s", answerText: "a", steps: [{ text: "one" }, { text: "two" }] }).some((x) => x.startsWith("US spelling")));
});

test("N8 item, form and example JSON are built from scripts/naplan/src (no hand edits)", () => {
  const out = execFileSync(process.execPath, [path.join(ROOT, "scripts/naplan/build.mjs"), "--check"], { encoding: "utf8" });
  assert.match(out, /up to date/);
});

test("N9 the correct option is spread over A–D (no position gives the answer away)", () => {
  const groups = {};
  for (const it of items.filter((i) => i.type === "mc")) (groups[`${it.domain}-y${it.year} ${it.testEligibility}`] ??= []).push(it);
  for (const [g, list] of Object.entries(groups)) {
    if (list.length < 12) continue; // too few to judge
    const n = { a: 0, b: 0, c: 0, d: 0 };
    for (const it of list) if (it.options.length === 4) n[it.answer]++;
    const total = Object.values(n).reduce((a, b) => a + b, 0);
    for (const [k, v] of Object.entries(n)) {
      assert.ok(v / total <= 0.4, `${g}: answer ${k.toUpperCase()} in ${v} of ${total}`);
      assert.ok(v / total >= 0.1, `${g}: answer ${k.toUpperCase()} only ${v} of ${total}`);
    }
  }
});

test("N10 short answers accept their own worked result (check.equals)", () => {
  for (const it of items.filter((i) => i.type === "short" && i.check)) assert.ok(grade(it, String(it.check.equals)).correct, `${it.id}: ${it.check.equals} is not accepted`);
});

test("N11 listen-and-write: the mp3 name does not show the word, and students never get the spoken text", async () => {
  const { publicItem } = await import("../worker/naplan/bank.js");
  const audio = items.filter((it) => it.accessibility && it.accessibility.audio);
  assert.ok(audio.length >= 20, "Year 3 spelling has listen-and-write items");
  for (const it of audio) {
    const a = it.accessibility, word = it.answer.accept[0].toLowerCase();
    assert.match(a.audioFile, /^[0-9a-f]{20}\.mp3$/, it.id);
    assert.ok(a.audioText.toLowerCase().startsWith(word + "."), `${it.id}: the recording starts with the word`);
    const pub = JSON.stringify(publicItem(it));
    assert.ok(!pub.includes(a.audioText) && pub.includes("/naplan-audio/" + a.audioFile), it.id);
    assert.equal(it.strand, "spelling");
  }
});

test("N12 short answers: unit spacing, cm2 and thousands spaces do not matter", () => {
  const it = { type: "short", answer: { accept: ["74", "74 mm"], caseSensitive: false } };
  for (const g of ["74mm", "74 mm", "74  MM", "74"]) assert.ok(grade(it, g).correct, g);
  assert.ok(!grade(it, "7.4 cm").correct);
  const area = { type: "short", answer: { accept: ["10", "10 cm²"], caseSensitive: false } };
  for (const g of ["10cm²", "10 cm2", "10cm2"]) assert.ok(grade(area, g).correct, g);
  const big = { type: "short", answer: { accept: ["26409"], caseSensitive: false } };
  for (const g of ["26 409", "26,409", "26409"]) assert.ok(grade(big, g).correct, g);
  assert.ok(!grade(big, "264 09").correct);
});

test("N12 a unit word after the number is fine only when it is the unit the question asks for; letter answers get the full keyboard", () => {
  const cm = { type: "short", stem: "How many **centimetres** are in **1 metre**?", answer: { accept: ["100"], caseSensitive: false } };
  for (const g of ["100 cm", "100cm", "100 centimetres", "100 centimeters"]) assert.ok(grade(cm, g).correct, g);
  for (const g of ["100 m", "100 apples", "10 cm"]) assert.ok(!grade(cm, g).correct, g);
  const min = { type: "short", stem: "A show starts at 6:40 pm. How many minutes long is it?", answer: { accept: ["45"], caseSensitive: false } };
  for (const g of ["45 min", "45 mins", "45 minutes"]) assert.ok(grade(min, g).correct, g);
  assert.ok(!grade(min, "45 hours").correct);
  const items = getBank().items;
  assert.equal(publicItem(items.find((i) => i.id === "num-y3-location-007")).numeric, false, "E2 needs letters");
  assert.equal(publicItem(items.find((i) => i.id === "num-y3-time-003")).numeric, true);
});

test("N11 explanations never name an answer by its letter or place (the builder reorders choices)", () => {
  const re = /\b(option|choice|statement)\s+[A-E]\b|\b(first|second|third|fourth|fifth|last)\s+(option|choice|statement)\b/i;
  const bad = [];
  for (const it of getBank().items) {
    if (!it.options) continue;
    for (const t of [...it.explain.steps.map((s) => s.text), ...it.hints, ...Object.values(it.distractorAnalysis || {})]) if (re.test(t)) bad.push(it.id + ": " + t.slice(0, 60));
  }
  assert.deepEqual(bad, []);
});
