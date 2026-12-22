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

  // The saved words for one language, oldest first (same order as before).
  function list(p, lang) {
    const s = p && p.wlMine;
    if (!s || !s.words) return [];
    return Object.values(s.words)
      .filter((w) => w && !w.del && (w.lang || "en") === lang)
      .sort((a, b) => (a.at || 0) - (b.at || 0))
      .map((w) => ({ word: w.word, definition: w.definition || "", example: w.example || "", level: w.level, lang: w.lang || "en", addedAt: w.at || 0 }));
  }

  function hidden(p, lang) {
    const out = new Set();
    const s = p && p.wlMine;
    if (!s || !s.hide) return out;
    Object.keys(s.hide).forEach((k) => {
      const h = s.hide[k];
      if (h && h.on && k.indexOf(`${lang}:`) === 0) out.add(k.slice(lang.length + 1));
    });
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
      const cur = s.words[k];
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
      const k = keyOf(lang, w);
      const cur = s.words[k];
      if (!cur || cur.del) return;
      s.words[k] = { word: cur.word, lang, del: true, at: now };
      gone.add(String(w).trim().toLowerCase());
    });
    return gone;
  }

  function setHidden(p, lang, word, on, now) {
    const s = ensure(p);
    const k = keyOf(lang, word);
    const cur = s.hide[k];
    if (!!(cur && cur.on) === !!on) return false;
    s.hide[k] = { on: !!on, at: now };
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
      if (s.words[k]) return;
      s.words[k] = { word: String(w.word).trim(), definition: w.definition || "", example: w.example || "", level: w.level, lang, at: w.addedAt || now };
      n++;
    });
    Object.keys(oldHidden && typeof oldHidden === "object" ? oldHidden : {}).forEach((lang) => {
      (Array.isArray(oldHidden[lang]) ? oldHidden[lang] : []).forEach((w) => {
        const k = keyOf(lang, w);
        if (s.hide[k]) return;
        s.hide[k] = { on: true, at: now };
        n++;
      });
    });
    return n;
  }

  return { keyOf, ensure, list, hidden, add, remove, setHidden, merge, same, importLegacy, TOMBSTONE_DAYS };
});
