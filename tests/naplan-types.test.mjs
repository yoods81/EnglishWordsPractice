// Phase 9 answer types and Reading rounds (worker/naplan/bank.js grade / mistakeFor / publicItem).
import test from "node:test";
import assert from "node:assert/strict";
import { grade, mistakeFor, publicItem, getBank } from "../worker/naplan/bank.js";

const bank = getBank();
const byType = (t) => bank.items.find((i) => i.type === t);

test("T1 drag: full order only, exact order is right", () => {
  const it = byType("drag"); assert.ok(it, "a drag item exists");
  assert.equal(grade(it, it.answer.slice(0, -1)).valid, false, "a partly placed order is not an answer");
  assert.equal(grade(it, [...it.answer, it.answer[0]]).valid, false);
  assert.equal(grade(it, it.answer).correct, true);
  const swapped = it.answer.slice(); [swapped[0], swapped[1]] = [swapped[1], swapped[0]];
  const g = grade(it, swapped); assert.equal(g.valid, true); assert.equal(g.correct, false);
  assert.ok(mistakeFor(it, swapped), "the general note is shown");
  const pub = publicItem(it);
  assert.ok(!("answer" in pub)); assert.notDeepEqual(pub.options.map((o) => o.id), it.answer, "cards are not shown in the right order");
});

test("T2 hotspot: one part, mistake note by part or general", () => {
  const it = byType("hotspot"); assert.ok(it);
  assert.equal(grade(it, it.answer).correct, true);
  const other = it.options.find((o) => o.id !== it.answer).id;
  assert.equal(grade(it, other).correct, false);
  assert.ok(mistakeFor(it, other));
  assert.equal(grade(it, "w999").valid, false);
});

test("T3 multi: order does not matter, choose count is public", () => {
  const it = byType("multi"); assert.ok(it);
  assert.equal(grade(it, it.answer.slice().reverse()).correct, true);
  assert.equal(publicItem(it).choose, it.answer.length);
  const wrong = it.options.find((o) => !it.answer.includes(o.id)).id;
  assert.equal(grade(it, [it.answer[0], wrong]).correct, false);
  assert.equal(mistakeFor(it, [it.answer[0], wrong]), it.distractorAnalysis[wrong]);
});

test("T4 reading items carry their text to the student, and one text has one wording", () => {
  const rd = bank.items.filter((i) => i.domain === "reading");
  assert.ok(rd.length > 0);
  for (const it of rd) { const p = publicItem(it).passage; assert.ok(p && p.id && p.text.length > 100, it.id); }
  const texts = new Map();
  for (const it of rd) { const t = texts.get(it.passage.id); if (t) assert.equal(t, it.passage.text); else texts.set(it.passage.id, it.passage.text); }
});
