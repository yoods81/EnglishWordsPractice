// NAPLAN Prep item checks (docs/naplan/item-format.md "자동 검사 목록").
// Used by tests/naplan-items.test.mjs (with compute = true) and by the admin preview (problems per item).
// Pure functions: no Worker APIs, no network.

export const STRANDS = {
  numeracy: ["placevalue", "addition", "multiplication", "fractions", "money", "time", "measurement", "shape", "location", "data", "patterns", "integers", "percentages", "algebra"],
  conventions: ["spelling", "punctuation", "grammar", "wordclass", "sentence"],
  reading: ["main-idea", "detail", "inference", "purpose", "vocab", "structure"],
};
const DOMAIN_CODE = { numeracy: "num", conventions: "col", reading: "rd" };
const STATUSES = ["draft", "reviewed", "approved", "retired"];
const LEVELS = ["foundation", "yearlevel", "advanced"];
const TYPES = ["mc", "short", "multi", "drag", "hotspot"];
const PHASES = ["understand", "solve", "check"];
const FIGURES = ["numberLine", "placeValue", "barModel", "fraction", "clock", "coins", "sentence", "punctuation", "posColour", "syllables", "table", "graph", "grid", "shape", "ruler", "array", "jug", "plane", "boxplot", "sides"];
// American spellings that should be Australian in our text (whole words, case-insensitive).
const US_WORDS = ["color", "colors", "colored", "favorite", "favorites", "center", "centers", "centimeter", "centimeters", "meter", "meters", "liter", "liters", "neighbor", "neighbors", "behavior", "organize", "organized", "realize", "realized", "recognize", "practice\\b(?= (?:the|my|your|his|her|our|their))", "gray", "mom", "math", "candy", "cookie", "cookies", "soccer", "fall\\b(?= (?:season|leaves))", "jello", "traveling", "traveled", "jewelry", "theater"];
const US_RE = new RegExp("\\b(" + US_WORDS.join("|") + ")\\b", "i");

const isStr = (v) => typeof v === "string" && v.trim().length > 0;

function textOf(it) {
  const parts = [it.stem, it.passage && it.passage.title, it.passage && it.passage.text, it.learningObjective, ...(it.hints || []), ...((it.explain && it.explain.steps) || []).map((s) => s.text), ...Object.values(it.distractorAnalysis || {})];
  if (Array.isArray(it.options)) parts.push(...it.options.map((o) => o.text));
  return parts.filter((x) => typeof x === "string").join("\n");
}

// Safe arithmetic only: digits, operators, brackets, spaces, Math.floor/round, %, quotes for literal strings.
function compute(expr) {
  if (!/^[\d\s+\-*/().%'/A-Za-z]*$/.test(expr)) throw new Error("bad expression");
  if (/[A-Za-z]/.test(expr.replace(/Math\.(floor|round|ceil)/g, "").replace(/'[^']*'/g, ""))) throw new Error("bad expression");
  return String(Function(`"use strict"; return (${expr});`)());
}

// Problems with one item, as short English strings. opts.compute: also run check.compute (Node only).
export function itemProblems(it, opts = {}) {
  const p = [];
  const need = (k, ok) => { if (!ok) p.push("missing or bad " + k); };
  need("id", isStr(it.id));
  need("version", Number.isInteger(it.version) && it.version >= 1);
  need("status", STATUSES.includes(it.status));
  need("year", [3, 5, 7, 9].includes(it.year));
  need("domain", !!DOMAIN_CODE[it.domain]);
  need("strand", !!(STRANDS[it.domain] && STRANDS[it.domain].includes(it.strand)));
  need("learningObjective", isStr(it.learningObjective));
  need("level", LEVELS.includes(it.level));
  need("type", TYPES.includes(it.type));
  need("stem", isStr(it.stem));
  need("accessibility", it.accessibility && typeof it.accessibility === "object" && typeof it.accessibility.audio === "boolean");
  need("testEligibility", it.testEligibility === "practice" || /^form:[a-zA-Z0-9-]+$/.test(String(it.testEligibility)));
  if (isStr(it.id) && DOMAIN_CODE[it.domain]) {
    const re = new RegExp(`^${DOMAIN_CODE[it.domain]}-y${it.year}-${it.strand}-\\d{3}$`);
    if (!re.test(it.id)) p.push(`id should look like ${DOMAIN_CODE[it.domain]}-y${it.year}-${it.strand}-001`);
  }
  if (!Array.isArray(it.hints) || it.hints.length < 1 || it.hints.length > 3 || !it.hints.every(isStr)) p.push("hints: 1 to 3 needed");
  const steps = it.explain && Array.isArray(it.explain.steps) ? it.explain.steps : null;
  if (!steps || !steps.length) p.push("explain.steps missing");
  else {
    for (const ph of PHASES) if (!steps.some((s) => s.phase === ph)) p.push("explain missing " + ph + " step");
    const order = steps.map((s) => PHASES.indexOf(s.phase));
    if (order.some((x) => x < 0)) p.push("explain step with unknown phase");
    else if (order.some((x, i) => i && x < order[i - 1])) p.push("explain steps out of order");
    if (!steps.every((s) => isStr(s.text))) p.push("explain step without text");
  }
  const figs = [it.figure, ...(steps || []).map((s) => s.figure)].filter(Boolean);
  for (const f of figs) if (!FIGURES.includes(f.kind) || typeof f.props !== "object") p.push("unknown figure " + (f && f.kind));
  if (it.figure && !(it.accessibility && isStr(it.accessibility.figureAlt))) p.push("figure needs accessibility.figureAlt");
  const da = it.distractorAnalysis && typeof it.distractorAnalysis === "object" ? it.distractorAnalysis : null;
  if (!da || !Object.keys(da).length) p.push("distractorAnalysis missing");

  if (it.type === "mc" || it.type === "multi") {
    const opts2 = Array.isArray(it.options) ? it.options : [];
    if (opts2.length < 2 || opts2.length > (it.type === "multi" ? 6 : 5)) p.push(it.type === "multi" ? "options: 2 to 6 needed" : "options: 2 to 5 needed");
    if (it.type === "multi" && Array.isArray(it.answer) && (it.answer.length < 2 || it.answer.length >= opts2.length)) p.push("multi: choose at least 2 and not all");
    const ids = opts2.map((o) => o.id), txt = opts2.map((o) => { const t = String(o.text).trim(); return it.domain === "conventions" ? t : t.toLowerCase(); }); // capital letters matter in Conventions
    if (new Set(ids).size !== ids.length) p.push("duplicate option id");
    if (new Set(txt).size !== txt.length) p.push("duplicate option text");
    if (!opts2.every((o) => isStr(o.id) && isStr(o.text))) p.push("option without id or text");
    const ans = it.type === "mc" ? [it.answer] : Array.isArray(it.answer) ? it.answer : [];
    if (!ans.length || !ans.every((a) => ids.includes(a))) p.push("answer is not one of the options");
    if (da) for (const id of ids) {
      if (ans.includes(id) && da[id]) p.push("distractorAnalysis given for a correct option " + id);
      if (!ans.includes(id) && !isStr(da[id])) p.push("no distractorAnalysis for option " + id);
    }
  } else if (it.type === "drag") {
    // put every option in order: answer = all option ids in the right order; options shown in another order
    const ids = (Array.isArray(it.options) ? it.options : []).map((o) => o.id);
    if (ids.length < 3 || ids.length > 6) p.push("drag: 3 to 6 options needed");
    if (!(Array.isArray(it.options) && it.options.every((o) => isStr(o.id) && isStr(o.text)))) p.push("option without id or text");
    const ans = Array.isArray(it.answer) ? it.answer : [];
    if (ans.length !== ids.length || new Set(ans).size !== ids.length || !ans.every((a) => ids.includes(a))) p.push("drag: answer must list every option once");
    else if (ans.every((a, i) => a === ids[i])) p.push("drag: options are already in the right order");
    if (da && !isStr(da["*"])) p.push('drag: distractorAnalysis needs a general "*" note');
  } else if (it.type === "hotspot") {
    // tap one part of a sentence: options are the parts in reading order
    const opts2 = Array.isArray(it.options) ? it.options : [];
    if (opts2.length < 3 || opts2.length > 40) p.push("hotspot: 3 to 40 parts needed");
    if (!opts2.every((o) => isStr(o.id) && isStr(o.text))) p.push("option without id or text");
    if (!opts2.some((o) => o.id === it.answer)) p.push("answer is not one of the options");
    if (da) for (const k of Object.keys(da)) if (k !== "*" && !opts2.some((o) => o.id === k)) p.push("distractorAnalysis key is not a part: " + k);
    if (da && da[it.answer]) p.push("distractorAnalysis given for the correct part");
  } else if (it.type === "short") {
    const acc = it.answer && Array.isArray(it.answer.accept) ? it.answer.accept : [];
    if (!acc.length || !acc.every(isStr)) p.push("answer.accept needs at least one answer");
    if (da) for (const k of Object.keys(da)) if (acc.some((a) => a.trim().toLowerCase() === k.trim().toLowerCase())) p.push(`common wrong answer "${k}" is also accepted`);
  }
  // Reading: every question is about a text (shared by id with the other questions on it)
  if (it.domain === "reading") {
    const ps = it.passage;
    if (!ps || !isStr(ps.id) || !/^[a-z0-9-]+$/.test(ps.id) || !isStr(ps.text) || ps.text.trim().split(/\s+/).length < 40) p.push("reading: passage {id, title, text (40+ words)} needed");
  } else if (it.passage) p.push("passage is only for Reading");
  if (it.year >= 7 && it.domain === "numeracy" && typeof it.calculator !== "boolean") p.push("calculator must be true/false for Year 7/9 numeracy");

  if (opts.compute && it.check && it.check.compute) {
    try {
      const v = compute(it.check.compute);
      if (v !== String(it.check.equals)) p.push(`check.compute gives ${v}, expected ${it.check.equals}`);
    } catch (e) { p.push("check.compute could not run"); }
  }
  const usHit = textOf(it).match(US_RE);
  if (usHit) p.push(`American spelling "${usHit[1]}" — use Australian spelling`);
  return p;
}

// Whole-bank problems: per item + duplicates + forms. Returns [{ id, problem }].
export function bankProblems(items, forms = [], rules = null, opts = {}) {
  const out = [];
  const seen = new Set();
  for (const it of items) {
    if (seen.has(it.id)) out.push({ id: it.id, problem: "duplicate id" });
    seen.add(it.id);
    for (const problem of itemProblems(it, opts)) out.push({ id: it.id, problem });
  }
  const byId = new Map(items.map((i) => [i.id, i]));
  const formIds = new Set();
  for (const f of forms) {
    if (formIds.has(f.id)) out.push({ id: f.id, problem: "duplicate form id" });
    formIds.add(f.id);
    const r = rules && rules.tests && rules.tests["y" + f.year] && rules.tests["y" + f.year][f.domain];
    if (!r || !Array.isArray(r.parts)) { out.push({ id: f.id, problem: "no rules for this year/domain" }); continue; }
    const ruleParts = r.parts.map((x) => x.id);
    const parts = Array.isArray(f.parts) ? f.parts : [];
    if (parts.map((x) => x.id).join() !== ruleParts.join()) out.push({ id: f.id, problem: `parts must be ${ruleParts.join(", ")} in that order` });
    for (const part of parts) for (const iid of part.items || []) {
      const it = byId.get(iid);
      if (!it) out.push({ id: f.id, problem: "unknown item " + iid });
      else if (it.testEligibility !== "form:" + f.id) out.push({ id: f.id, problem: `item ${iid} is not marked testEligibility form:${f.id}` });
      else if (it.year !== f.year || it.domain !== f.domain) out.push({ id: f.id, problem: `item ${iid} is for another test` });
    }
  }
  // one Reading text, one wording: every item that names a passage id carries the same text
  const texts = new Map();
  for (const it of items) if (it.passage && it.passage.id) {
    const t = texts.get(it.passage.id);
    if (t === undefined) texts.set(it.passage.id, it.passage.text);
    else if (t !== it.passage.text) out.push({ id: it.id, problem: "passage " + it.passage.id + " has a different text in another item" });
  }
  // Reading Practice is served a whole text at a time, at the text's own level: every Practice text has one level
  const plv = new Map();
  for (const it of items) if (it.domain === "reading" && it.testEligibility === "practice" && it.passage) {
    const lv = it.passage.level;
    if (!["foundation", "yearlevel", "advanced"].includes(lv)) { out.push({ id: it.id, problem: "reading practice: passage.level (f/y/a on the text) needed" }); continue; }
    if (plv.has(it.passage.id) && plv.get(it.passage.id) !== lv) out.push({ id: it.id, problem: "passage " + it.passage.id + " has another level in another item" });
    plv.set(it.passage.id, lv);
  }
  for (const it of items) {
    const m = /^form:(.+)$/.exec(String(it.testEligibility));
    if (m && !formIds.has(m[1])) out.push({ id: it.id, problem: "testEligibility names a form that does not exist: " + m[1] });
    if (m && formIds.has(m[1]) && !forms.find((f) => f.id === m[1]).parts.some((pt) => (pt.items || []).includes(it.id))) out.push({ id: it.id, problem: "item is not listed in its form " + m[1] });
  }
  return out;
}

// Worked examples (worker/naplan/examples/*.json, Phase 3): one per strand and level, shown before the first
// question of a strand. Not secret (the whole point is the full working), but kept beside the items.
export function exampleProblems(ex) {
  const p = [];
  if (!ex || typeof ex !== "object") return ["not an object"];
  if (!/^ex-(num|col|rd)-y\d-[a-z0-9-]+$/.test(ex.id || "")) p.push("bad id " + ex.id);
  if (!Number.isInteger(ex.version) || ex.version < 1) p.push("version");
  if (!STATUSES.includes(ex.status)) p.push("status");
  if (![3, 5, 7, 9].includes(ex.year)) p.push("year");
  if (!STRANDS[ex.domain]) p.push("domain");
  else if (!STRANDS[ex.domain].includes(ex.strand)) p.push("strand " + ex.strand);
  if (!LEVELS.includes(ex.level)) p.push("level");
  if (ex.id && DOMAIN_CODE[ex.domain] && !ex.id.startsWith(`ex-${DOMAIN_CODE[ex.domain]}-y${ex.year}-`)) p.push("id does not match domain/year");
  if (!isStr(ex.title)) p.push("title");
  if (!isStr(ex.stem)) p.push("stem");
  if (!isStr(ex.answerText)) p.push("answerText");
  const steps = Array.isArray(ex.steps) ? ex.steps : [];
  if (steps.length < 2 || steps.length > 5) p.push("steps: 2-5 needed");
  steps.forEach((st, i) => {
    if (!isStr(st && st.text)) p.push(`step ${i + 1} text`);
    if (st && st.figure != null && (!FIGURES.includes(st.figure.kind) || typeof st.figure.props !== "object")) p.push("unknown figure " + (st.figure && st.figure.kind));
  });
  if (ex.figure != null && (!FIGURES.includes(ex.figure.kind) || typeof ex.figure.props !== "object")) p.push("unknown figure " + ex.figure.kind);
  const text = [ex.title, ex.stem, ex.answerText, ...steps.map((s) => s && s.text)].filter((x) => typeof x === "string").join("\n");
  const us = text.match(US_RE);
  if (us) p.push("US spelling: " + us[1]);
  return p;
}
