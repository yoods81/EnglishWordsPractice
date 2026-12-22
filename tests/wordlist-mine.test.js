// "My words" kept in progress.wlMine and merged between devices. Run with: npm test
const test = require("node:test");
const assert = require("node:assert/strict");
const W = require("../public/js/wordlist-mine.js");

test("add skips words already saved and keeps languages apart", () => {
  const p = {};
  assert.equal(W.add(p, "en", [{ word: "Apple", definition: "a fruit" }, { word: "apple" }, { word: "kite" }], 100), 2);
  assert.equal(W.add(p, "ko", [{ word: "apple" }], 100), 1);
  assert.deepEqual(W.list(p, "en").map((w) => w.word), ["Apple", "kite"]);
  assert.equal(W.list(p, "ko").length, 1);
});

test("remove leaves a tombstone that wins over an older copy from another device", () => {
  const phone = {}, desk = {};
  W.add(phone, "en", [{ word: "kite" }, { word: "moon" }], 100);
  desk.wlMine = JSON.parse(JSON.stringify(phone.wlMine)); // desktop synced earlier
  assert.deepEqual([...W.remove(phone, "en", ["kite"], 200)], ["kite"]);
  const merged = W.merge(desk.wlMine, phone.wlMine, 300);
  assert.deepEqual(W.list({ wlMine: merged }, "en").map((w) => w.word), ["moon"]);
  // and the other way round gives the same result
  assert.ok(W.same(merged, W.merge(phone.wlMine, desk.wlMine, 300)));
});

test("words added on two devices are both kept; re-adding after a remove brings it back", () => {
  const a = {}, b = {};
  W.add(a, "en", [{ word: "phone-word" }], 100);
  W.add(b, "en", [{ word: "desk-word" }], 110);
  const m = { wlMine: W.merge(a.wlMine, b.wlMine, 200) };
  assert.deepEqual(W.list(m, "en").map((w) => w.word), ["phone-word", "desk-word"]);
  W.remove(m, "en", ["phone-word"], 300);
  assert.equal(W.add(m, "en", [{ word: "phone-word" }], 400), 1);
  assert.equal(W.list({ wlMine: W.merge(a.wlMine, m.wlMine, 500) }, "en").length, 2);
});

test("hidden typed-in words merge by time and old tombstones are pruned", () => {
  const a = {}, b = {};
  W.setHidden(a, "en", "Typed", true, 100);
  W.setHidden(b, "en", "typed", false, 50);
  assert.ok(W.hidden({ wlMine: W.merge(a.wlMine, b.wlMine, 200) }, "en").has("typed"));
  W.setHidden(b, "en", "typed", true, 60);
  W.setHidden(b, "en", "typed", false, 150);
  assert.ok(!W.hidden({ wlMine: W.merge(a.wlMine, b.wlMine, 200) }, "en").has("typed"));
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
  assert.deepEqual(W.list(p, "en").map((w) => [w.word, w.addedAt]), [["lighthouse", 5]]);
  assert.ok(W.hidden(p, "en").has("typed"));
  assert.equal(W.importLegacy(p, [{ word: "lighthouse", lang: "en" }], null, 10), 0);
});
