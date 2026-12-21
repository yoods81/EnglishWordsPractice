// NAPLAN Prep Korean edition (Phase 8). The question (stem, options) stays in English — NAPLAN is an English test —
// but hints, explanation steps, mistake notes and worked examples get a Korean version, plus an optional tip about a
// mistake Korean students often make (articles, plurals, tense …) on Conventions items.
//
// Translations live in scripts/naplan/ko/<bank>.json, keyed by item / example id:
//   item:    { src, hints: [...], steps: [...one per explain step], why: { <key>: "..." }, tip?: "..." }
//   example: { src, title, steps: [...], answerText? }
// `src` is a fingerprint of the English text it was made from. When the English changes the fingerprint no longer
// matches, the build leaves that Korean text out (students see English) and lists it as "needs translation".
// Translations are not part of an item's content hash: adding Korean does not reset an English approval.
import crypto from "node:crypto";

const canon = (v) => Array.isArray(v) ? `[${v.map(canon).join(",")}]` : v && typeof v === "object" ? `{${Object.keys(v).sort().map((k) => JSON.stringify(k) + ":" + canon(v[k])).join(",")}}` : JSON.stringify(v);
const sha = (o) => crypto.createHash("sha1").update(canon(o)).digest("hex").slice(0, 10);

export const itemSrc = (it) => sha({ h: it.hints, s: it.explain.steps.map((s) => s.text), w: it.distractorAnalysis });
export const exampleSrc = (ex) => sha({ t: ex.title, s: ex.steps.map((s) => s.text), a: ex.answerText });

// The Korean block attached to a built item, or null when there is none or it is out of date.
export function koFor(it, tr) {
  if (!tr || tr.src !== itemSrc(it)) return null;
  const steps = it.explain.steps;
  const whyKeys = Object.keys(it.distractorAnalysis || {});
  if (!Array.isArray(tr.hints) || tr.hints.length !== it.hints.length) return null;
  if (!Array.isArray(tr.steps) || tr.steps.length !== steps.length) return null;
  if (!tr.why || whyKeys.some((k) => !tr.why[k])) return null;
  const out = { hints: tr.hints, steps: tr.steps, why: Object.fromEntries(whyKeys.map((k) => [k, tr.why[k]])) };
  if (tr.tip) out.tip = tr.tip;
  if (tr.reviewed) out.reviewed = tr.reviewed;
  return out;
}
export function koForExample(ex, tr) {
  if (!tr || tr.src !== exampleSrc(ex)) return null;
  if (!tr.title || !Array.isArray(tr.steps) || tr.steps.length !== ex.steps.length) return null;
  const out = { title: tr.title, steps: tr.steps };
  if (tr.answerText) out.answerText = tr.answerText;
  if (tr.reviewed) out.reviewed = tr.reviewed;
  return out;
}
