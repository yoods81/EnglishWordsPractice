// NAPLAN Prep item bank (Phase 1). The items, forms and rules live only inside the Worker bundle:
// nothing under worker/ is published (wrangler serves ./public only), so answers never reach a browser
// except through grading responses. See docs/naplan/item-format.md.
//
// Items, forms and examples are generated from scripts/naplan/src by scripts/naplan/build.mjs (Phase 4).
// Add a new item file: import it below and list it in ITEM_FILES. Add a form: import it into FORM_FILES.
import numeracyY3 from "./items/numeracy-y3.json" with { type: "json" };
import numeracyY5 from "./items/numeracy-y5.json" with { type: "json" };
import conventionsY3 from "./items/conventions-y3.json" with { type: "json" };
import conventionsY5 from "./items/conventions-y5.json" with { type: "json" };
import rules2026 from "./rules-2026.json" with { type: "json" };
import formY3NumA from "./forms/y3-numeracy-A.json" with { type: "json" };
import formY3ColA from "./forms/y3-conventions-A.json" with { type: "json" };
import formY5NumA from "./forms/y5-numeracy-A.json" with { type: "json" };
import formY5ColA from "./forms/y5-conventions-A.json" with { type: "json" };
import exNumeracyY3 from "./examples/numeracy-y3.json" with { type: "json" };
import exNumeracyY5 from "./examples/numeracy-y5.json" with { type: "json" };
import exConventionsY3 from "./examples/conventions-y3.json" with { type: "json" };
import exConventionsY5 from "./examples/conventions-y5.json" with { type: "json" };

const ITEM_FILES = [numeracyY3, numeracyY5, conventionsY3, conventionsY5];
const FORM_FILES = [formY3NumA, formY3ColA, formY5NumA, formY5ColA]; // forms/*.json (Phase 4: Test A per year and domain), built by scripts/naplan/build.mjs
const EXAMPLE_FILES = [exNumeracyY3, exNumeracyY5, exConventionsY3, exConventionsY5]; // worked examples (Phase 3)

export const YEARS = [3, 5];
export const DOMAINS = ["numeracy", "conventions"];
export const LEVELS = ["foundation", "yearlevel", "advanced"];

function build(items, forms, rules, examples) {
  const byId = new Map();
  for (const it of items) byId.set(it.id, it);
  const formById = new Map();
  for (const f of forms) formById.set(f.id, f);
  return { items, byId, forms, formById, rules, examples: examples || [] };
}

let bank = build(ITEM_FILES.flat(), FORM_FILES, rules2026, EXAMPLE_FILES.flat());

export function getBank() { return bank; }
// Tests swap in a fixture bank (approved items, a sample form) and restore the real one.
export function __setBankForTests(b) { bank = b ? build(b.items || [], b.forms || [], b.rules || rules2026, b.examples || []) : build(ITEM_FILES.flat(), FORM_FILES, rules2026, EXAMPLE_FILES.flat()); }

// What a student's browser may see of an item: no answer, no explanation, no hints, no review notes.
export function publicItem(it) {
  return {
    id: it.id, version: it.version, year: it.year, domain: it.domain, strand: it.strand, level: it.level, type: it.type,
    stem: it.stem, figure: it.figure || null,
    options: Array.isArray(it.options) ? it.options.map((o) => ({ id: o.id, text: o.text })) : null,
    hintCount: Array.isArray(it.hints) ? it.hints.length : 0,
    // short answers that are numbers get the number keypad on phones; letters (E2, circle) need the full keyboard
    numeric: it.type === "short" && Array.isArray(it.answer && it.answer.accept) && it.answer.accept.some((a) => asNumber(norm(a, false)) !== null),
    accessibility: { figureAlt: (it.accessibility && it.accessibility.figureAlt) || null, audio: !!(it.accessibility && it.accessibility.audio),
      // listen-and-write mp3 (name does not show the word); never audioText, which spells the answer
      audioUrl: it.accessibility && it.accessibility.audioFile ? "/naplan-audio/" + it.accessibility.audioFile : null },
  };
}

// The part of an item a student sees after answering (Practice) or after the test (Full Test).
// lang "ko" (Phase 8): hints, step texts and mistake notes in Korean when the item has a Korean version
// (built from scripts/naplan/ko/, only when it matches the current English); figures and the question stay as they are.
export function explanation(it, lang) {
  const k = koOf(it, lang);
  if (!k) return { answer: it.answer, explain: it.explain, hints: it.hints, distractorAnalysis: it.distractorAnalysis };
  return { answer: it.answer, hints: k.hints, distractorAnalysis: k.why, tip: k.tip || null,
    explain: { ...it.explain, steps: it.explain.steps.map((st, i) => ({ ...st, text: k.steps[i] })) } };
}
const koOf = (it, lang) => (lang === "ko" && it && it.ko && Array.isArray(it.ko.steps) && it.ko.steps.length === it.explain.steps.length ? it.ko : null);
export function hintsFor(it, lang) { const k = koOf(it, lang); return k ? k.hints : it.hints; }
// A worked example as the student sees it, in Korean when there is a Korean version.
export function exampleFor(ex, lang) {
  const k = lang === "ko" && ex.ko && Array.isArray(ex.ko.steps) && ex.ko.steps.length === ex.steps.length ? ex.ko : null;
  return { id: ex.id, version: ex.version, strand: ex.strand, level: ex.level, title: k ? k.title : ex.title, stem: ex.stem, figure: ex.figure || null,
    answerText: (k && k.answerText) || ex.answerText, steps: k ? ex.steps.map((st, i) => ({ ...st, text: k.steps[i] })) : ex.steps };
}
// The language a request asks for: header X-Lang (the app's api helpers send it) or ?lang=.
export function langOf(request, url) {
  const v = (request && request.headers && request.headers.get("x-lang")) || (url && url.searchParams && url.searchParams.get("lang")) || "";
  return v === "ko" ? "ko" : "en";
}

// spaces between a number and its unit do not matter ("74 mm" = "74mm"), and cm2/m2 mean cm²/m²
const norm = (s, cs) => { let v = String(s == null ? "" : s).trim().replace(/\s+/g, " ").replace(/(\d) (?=[a-zA-Z°²%])/g, "$1").replace(/(\d)(c?m|mm)2\b/g, "$1$2²"); if (!cs) v = v.toLowerCase(); return v; };
// "24 500", "24,500" and "24500" are the same number (Australian style groups thousands with a space)
const plainNum = (s) => String(s).replace(/(\d)[ ,](?=\d{3}(?!\d))/g, "$1");
const asNumber = (s) => (/^-?\d+(\.\d+)?$/.test(plainNum(s)) ? Number(plainNum(s)) : null);
// A unit word typed after a correct number ("100 cm", "45 mins", "12 edges") is fine when it is the unit the question
// asks for ("How many centimetres …?"): words are compared after plurals and common short forms are folded together.
const UNIT = { cm: "centimetre", mm: "millimetre", m: "metre", km: "kilometre", g: "gram", kg: "kilogram", ml: "millilitre", l: "litre",
  min: "minute", mins: "minute", h: "hour", hr: "hour", hrs: "hour", sec: "second", secs: "second", centimeter: "centimetre",
  millimeter: "millimetre", meter: "metre", kilometer: "kilometre", milliliter: "millilitre", liter: "litre" };
const unitWord = (w) => { w = w.toLowerCase(); if (UNIT[w]) return UNIT[w]; if (w.length > 3 && w.endsWith("s")) w = w.slice(0, -1); return UNIT[w] || w; };
function numberWithUnit(it, g) {
  const m = /^(-?[\d.]+) ?([a-z]+)$/i.exec(plainNum(g));
  if (!m) return null;
  const asked = /how many \**([a-z]+)/i.exec(String(it.stem || ""));
  return asked && unitWord(asked[1]) === unitWord(m[2]) ? Number(m[1]) : null;
}

// Returns { valid, correct, given } — valid=false for an answer that is the wrong shape for the item type.
export function grade(it, given) {
  if (it.type === "mc") {
    if (typeof given !== "string" || !it.options.some((o) => o.id === given)) return { valid: false };
    return { valid: true, correct: given === it.answer, given };
  }
  if (it.type === "multi") {
    if (!Array.isArray(given) || !given.every((g) => typeof g === "string")) return { valid: false };
    const a = [...new Set(given)].sort(), b = [...it.answer].sort();
    return { valid: true, correct: a.length === b.length && a.every((x, i) => x === b[i]), given: a };
  }
  if (it.type === "short") {
    if (typeof given !== "string" || !given.trim() || given.length > 100) return { valid: false };
    const cs = !!it.answer.caseSensitive, g = norm(given, cs), gn = asNumber(g) ?? numberWithUnit(it, String(given).trim().replace(/\s+/g, " "));
    const correct = it.answer.accept.some((a) => { const an = asNumber(a); return norm(a, cs) === g || (an !== null && gn !== null && an === gn); });
    return { valid: true, correct, given: given.trim() };
  }
  return { valid: false }; // drag / hotspot: Phase 9
}

// The mistake note for a wrong answer (by option id, or by the typed value for short answers).
export function mistakeFor(it, given, lang) {
  const k = koOf(it, lang);
  const d = (k ? k.why : it.distractorAnalysis) || {};
  if (typeof given === "string") return d[given] || d[norm(given, false)] || null;
  return null;
}

// Rules for one test: { minutes, parts:[{ id, calculator, locksOnExit, tools?, audio? }] } or null.
export function testRules(year, domain) {
  const t = bank.rules.tests && bank.rules.tests["y" + year];
  return (t && t[domain]) || null;
}
