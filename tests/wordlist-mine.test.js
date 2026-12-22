// "My words" kept in progress.wlMine and merged between devices. Run with: npm test
const test = require("node:test");
const assert = require("node:assert/strict");
const W = require("../public/js/wordlist-mine.js");

test("add skips words already saved, in either screen language", () => {
  const p = {};
  assert.equal(W.add(p, "en", [{ word: "Apple", definition: "a fruit" }, { word: "apple" }, { word: "kite" }], 100), 2);
  assert.equal(W.add(p, "ko", [{ word: "apple" }, { word: "moon", definition: "달" }], 200), 1);
  // one list: words saved on the Korean screen show on the English one and the other way round
  assert.deepEqual(W.list(p).map((w) => [w.word, w.lang]), [["Apple", "en"], ["kite", "en"], ["moon", "ko"]]);
});

test("removing on one language's screen takes the word off for both", () => {
  const p = {};
  W.add(p, "ko", [{ word: "moon" }], 100);
  assert.deepEqual([...W.remove(p, "en", ["Moon"], 200)], ["moon"]);
  assert.equal(W.list(p).length, 0);
  // an older device that still has it under "ko" can't bring it back
  const old = {}; W.add(old, "ko", [{ word: "moon" }], 100);
  assert.equal(W.list({ wlMine: W.merge(old.wlMine, p.wlMine, 300) }).length, 0);
  // saving again (other language) brings it back
  assert.equal(W.add(p, "en", [{ word: "moon" }], 400), 1);
  assert.deepEqual(W.list(p).map((w) => w.word), ["moon"]);
});

test("v330 data saved per language still reads as one list", () => {
  const p = { wlMine: { v: 1, hide: { "ko:typed": { on: true, at: 5 } }, words: {
    "en:kite": { word: "kite", lang: "en", at: 1 },
    "ko:kite": { word: "kite", lang: "ko", at: 3, definition: "연" },
    "ko:sun": { word: "sun", lang: "ko", at: 2 },
  } } };
  assert.deepEqual(W.list(p).map((w) => [w.word, w.lang]), [["sun", "ko"], ["kite", "ko"]]);
  assert.ok(W.hidden(p).has("typed"));
  W.setHidden(p, "en", "typed", false, 9);
  assert.ok(!W.hidden(p).has("typed"));
});

test("remove leaves a tombstone that wins over an older copy from another device", () => {
  const phone = {}, desk = {};
  W.add(phone, "en", [{ word: "kite" }, { word: "moon" }], 100);
  desk.wlMine = JSON.parse(JSON.stringify(phone.wlMine)); // desktop synced earlier
  assert.deepEqual([...W.remove(phone, "en", ["kite"], 200)], ["kite"]);
  const merged = W.merge(desk.wlMine, phone.wlMine, 300);
  assert.deepEqual(W.list({ wlMine: merged }).map((w) => w.word), ["moon"]);
  // and the other way round gives the same result
  assert.ok(W.same(merged, W.merge(phone.wlMine, desk.wlMine, 300)));
});

test("words added on two devices are both kept; re-adding after a remove brings it back", () => {
  const a = {}, b = {};
  W.add(a, "en", [{ word: "phone-word" }], 100);
  W.add(b, "en", [{ word: "desk-word" }], 110);
  const m = { wlMine: W.merge(a.wlMine, b.wlMine, 200) };
  assert.deepEqual(W.list(m).map((w) => w.word), ["phone-word", "desk-word"]);
  W.remove(m, "en", ["phone-word"], 300);
  assert.equal(W.add(m, "en", [{ word: "phone-word" }], 400), 1);
  assert.equal(W.list({ wlMine: W.merge(a.wlMine, m.wlMine, 500) }).length, 2);
});

test("hidden typed-in words merge by time and old tombstones are pruned", () => {
  const a = {}, b = {};
  W.setHidden(a, "en", "Typed", true, 100);
  W.setHidden(b, "en", "typed", false, 50);
  assert.ok(W.hidden({ wlMine: W.merge(a.wlMine, b.wlMine, 200) }).has("typed"));
  W.setHidden(b, "en", "typed", true, 60);
  W.setHidden(b, "en", "typed", false, 150);
  assert.ok(!W.hidden({ wlMine: W.merge(a.wlMine, b.wlMine, 200) }).has("typed"));
  const old = {};
  W.add(old, "en", [{ word: "gone" }], 1);
  W.remove(old, "en", ["gone"], 2);
  const later = 2 + (W.TOMBSTONE_DAYS + 1) * 86400000;
  assert.deepEqual(W.merge(old.wlMine, null, later).words, {});
});

test("importLegacy moves the old device-only lists in once", () => {
  const p = {};
  const n = W.importLegacy(p, [{ word: "lighthouse", lang: "en", level: "elem_low", addedAt: 5 }], { en: ["Typed"] }, 9);
  assert.equal(n, 2);
  assert.deepEqual(W.list(p).map((w) => [w.word, w.addedAt]), [["lighthouse", 5]]);
  assert.ok(W.hidden(p).has("typed"));
  assert.equal(W.importLegacy(p, [{ word: "lighthouse", lang: "en" }], null, 10), 0);
});
