// Koala Study Mate — the Word List's "My words" list, kept inside `progress` so it syncs between devices.
//
// Pure logic only (no DOM, no storage, no network): app.js owns `progress` and calls in here, and the same
// file loads in Node for tests/wordlist-mine.test.js.
//
// Why it lives in `progress`: the usual flow is a parent spotting an unknown word, adding it on a phone,
// and the child then practising it on a tablet or desktop. `progress` is what already syncs (premium/admin),
// per child profile, so the list goes with it.
//
//   progress.wlMine = {
//     v: 1,
//     words: { "<lang>:<lower word>": { word, definition, example, level, lang, at, del? } },
//     hide:  { "<lang>:<lower word>": { on, at } }   // a word the account typed in (➕ Add Word), taken off the list
//   }
// One list for both screen languages: keys still carry the language the word was saved in (older data), but
// every read looks at the word only — the newest change to a word under either language wins.
// Removing a saved word keeps a tombstone (del: true + time) so another device's older copy can't bring it
// back; two devices are merged key by key, the later `at` wins. Tombstones older than TOMBSTONE_DAYS go.
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.WordlistMine = api;
})(typeof self !== "undefined" ? self : this, function () {
  const TOMBSTONE_DAYS = 180;
  const DAY = 86400000;

  const keyOf = (lang, word) => `${lang || "en"}:${String(word || "").trim().toLowerCase()}`;

  function ensure(p) {
    if (!p.wlMine || typeof p.wlMine !== "object") p.wlMine = { v: 1, words: {}, hide: {} };
    if (!p.wlMine.words || typeof p.wlMine.words !== "object") p.wlMine.words = {};
    if (!p.wlMine.hide || typeof p.wlMine.hide !== "object") p.wlMine.hide = {};
    p.wlMine.v = 1;
    return p.wlMine;
  }

  const wordOfKey = (k) => k.slice(k.indexOf(":") + 1);
  // lower-case word -> newest entry of a map, whatever language key it sits under
  function newestByWord(map) {
    const out = new Map();
    Object.keys(map || {}).forEach((k) => {
      const v = map[k];
      if (!v) return;
      const w = wordOfKey(k);
      const cur = out.get(w);
      if (!cur || (v.at || 0) > (cur.at || 0)) out.set(w, v);
    });
    return out;
  }
  const keysOf = (map, low) => Object.keys(map || {}).filter((k) => wordOfKey(k) === low);

  // The saved words (both languages), oldest first. `lang` on each says which screen language it was saved in.
  function list(p) {
    const s = p && p.wlMine;
    if (!s || !s.words) return [];
    return Array.from(newestByWord(s.words).values())
      .filter((w) => !w.del)
      .sort((a, b) => (a.at || 0) - (b.at || 0))
      .map((w) => ({ word: w.word, definition: w.definition || "", example: w.example || "", level: w.level, lang: w.lang || "en", addedAt: w.at || 0 }));
  }

  function hidden(p) {
    const out = new Set();
    const s = p && p.wlMine;
    if (!s || !s.hide) return out;
    newestByWord(s.hide).forEach((h, w) => { if (h.on) out.add(w); });
    return out;
  }

  // entries: [{ word, definition, example, level }]. Returns how many were saved (already-saved words are skipped).
  function add(p, lang, entries, now) {
    const s = ensure(p);
    let added = 0;
    (entries || []).forEach((e, i) => {
      const word = String((e && e.word) || "").trim();
      if (!word) return;
      const k = keyOf(lang, word);
      const cur = newestByWord(s.words).get(word.toLowerCase());
      if (cur && !cur.del) return;
      s.words[k] = { word, definition: String(e.definition || "").trim(), example: String(e.example || "").trim(), level: e.level, lang, at: now + i };
      added++;
    });
    return added;
  }

  // Drops saved words (tombstone). Returns the set of lower-case words that were saved and are now gone.
  function remove(p, lang, words, now) {
    const s = ensure(p);
    const gone = new Set();
    (words || []).forEach((w) => {
      const low = String(w).trim().toLowerCase();
      const cur = newestByWord(s.words).get(low);
      if (!cur || cur.del) return;
      // tombstone every language key of the word, so no older copy under the other language shows through
      keysOf(s.words, low).forEach((k) => { s.words[k] = { word: cur.word, lang: s.words[k].lang || cur.lang, del: true, at: now }; });
      gone.add(low);
    });
    return gone;
  }

  function setHidden(p, lang, word, on, now) {
    const s = ensure(p);
    const low = String(word || "").trim().toLowerCase();
    const cur = newestByWord(s.hide).get(low);
    if (!!(cur && cur.on) === !!on) return false;
    keysOf(s.hide, low).forEach((k) => { s.hide[k] = { on: !!on, at: now }; });
    s.hide[keyOf(lang, word)] = { on: !!on, at: now };
    return true;
  }

  const newer = (a, b) => ((b && (b.at || 0)) > ((a && a.at) || 0) ? b : a);

  // Key-by-key union of two copies (this device's and the server's); the later change to a word wins.
  // Returns a new wlMine object (or undefined when neither side has one).
  function merge(a, b, now) {
    if (!a && !b) return undefined;
    const out = { v: 1, words: {}, hide: {} };
    [a, b].forEach((s) => {
      if (!s) return;
      Object.keys(s.words || {}).forEach((k) => { out.words[k] = newer(out.words[k], s.words[k]); });
      Object.keys(s.hide || {}).forEach((k) => { out.hide[k] = newer(out.hide[k], s.hide[k]); });
    });
    prune(out, now);
    return out;
  }

  function prune(s, now) {
    const cut = (now || Date.now()) - TOMBSTONE_DAYS * DAY;
    Object.keys(s.words).forEach((k) => { const w = s.words[k]; if (!w || (w.del && (w.at || 0) < cut)) delete s.words[k]; });
    Object.keys(s.hide).forEach((k) => { const h = s.hide[k]; if (!h || (!h.on && (h.at || 0) < cut)) delete s.hide[k]; });
  }

  // Same content? (so a merge that changed nothing doesn't trigger a save)
  function same(a, b) {
    return JSON.stringify(sorted(a)) === JSON.stringify(sorted(b));
  }
  function sorted(s) {
    if (!s) return null;
    const o = (m) => Object.keys(m || {}).sort().map((k) => [k, m[k]]);
    return { words: o(s.words), hide: o(s.hide) };
  }

  // One-time move of the old device-only lists (localStorage) into progress.
  // oldList: [{ word, definition, example, level, lang, addedAt }], oldHidden: { en: [words], ko: [...] }
  function importLegacy(p, oldList, oldHidden, now) {
    const s = ensure(p);
    let n = 0;
    (Array.isArray(oldList) ? oldList : []).forEach((w) => {
      if (!w || !w.word) return;
      const lang = w.lang || "en";
      const k = keyOf(lang, w.word);
      if (newestByWord(s.words).has(String(w.word).trim().toLowerCase())) return;
      s.words[k] = { word: String(w.word).trim(), definition: w.definition || "", example: w.example || "", level: w.level, lang, at: w.addedAt || now };
      n++;
    });
    Object.keys(oldHidden && typeof oldHidden === "object" ? oldHidden : {}).forEach((lang) => {
      (Array.isArray(oldHidden[lang]) ? oldHidden[lang] : []).forEach((w) => {
        const k = keyOf(lang, w);
        if (newestByWord(s.hide).has(String(w).trim().toLowerCase())) return;
        s.hide[k] = { on: true, at: now };
        n++;
      });
    });
    return n;
  }

  return { keyOf, ensure, list, hidden, add, remove, setHidden, merge, same, importLegacy, TOMBSTONE_DAYS };
});
