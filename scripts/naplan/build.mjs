// NAPLAN Prep item builder (Phase 4). Source: scripts/naplan/src/<domain>-y<year>/*.mjs (compact, hand-written).
// Output: worker/naplan/items/<domain>-y<year>.json, forms/y<year>-<domain>-<form>.json, examples/<domain>-y<year>.json.
// Run: node scripts/naplan/build.mjs            (all banks)
//      node scripts/naplan/build.mjs numeracy-y3
//
// Versioning: each built item is compared with the one already in the JSON (content hash). Same content keeps
// version, status and review notes. Changed content of a reviewed/approved item gets version + 1 and status
// "draft" (review and approval start again, so an admin approval never covers text it did not see). A draft
// that was never reviewed keeps its version.
//
// Compact item (one object in a strand file's default export):
//   { n: 2, lv: "f"|"y"|"a", obj, stem, fig?, alt?, mc?: [4 texts], ans?: "a".."d", short?: [accepted…], cs?,
//     why: { b: "…" } | { "53": "…" }, hints: [...], u, uf?, s, sf?, c, cf?, compute?: ["38+25", "63"], form?: "A", audio?: "spoken text" }
// Example (worked example) object in the file's `examples` export:
//   { lv, title, stem, fig?, answer, steps: [[phase, text, fig?], …] }
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { audioFile } from "./audio-name.mjs";
import { koFor, koForExample } from "./ko-src.mjs";

// --check: build in memory and report files that differ from what is on disk (used by npm test N8).
const CHECK = process.argv.includes("--check");
const stale = [];
function write(file, text) {
  if (CHECK) { if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== text) stale.push(path.relative(ROOT, file)); return; }
  fs.writeFileSync(file, text);
}

const ROOT = new URL("../..", import.meta.url).pathname;
const SRC = path.join(ROOT, "scripts/naplan/src");
const CODE = { numeracy: "num", conventions: "col", reading: "rd" };
const LV = { f: "foundation", y: "yearlevel", a: "advanced" };
const PH = { u: "understand", s: "solve", c: "check" };

const readJson = (f, d) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : d);
// key-order independent JSON, so moving a field in the source is not a "change"
const canon = (v) => Array.isArray(v) ? `[${v.map(canon).join(",")}]` : v && typeof v === "object" ? `{${Object.keys(v).sort().map((k) => JSON.stringify(k) + ":" + canon(v[k])).join(",")}}` : JSON.stringify(v);
const hash = (o) => crypto.createHash("sha1").update(canon(o)).digest("hex").slice(0, 12);

// Option order. Authors write the correct option anywhere (often first); the built item must not give the answer
// away by position. All-number options (e.g. "35", "$12", "7 cm") are sorted small → large, as NAPLAN does;
// other options get a fixed shuffle seeded by the item id (same result every build). Options that name figure
// labels ("A", "B", …) keep their order, `fixed: true` keeps the authored order, `last: true` keeps the last
// option last ("They are all the same."). Ids are re-lettered a, b, c … in the new order; answer and why follow.
// numbers may have thousands groups ("24 500", "24,500") and a unit; the old units keep Year 3 orders unchanged
const NUM_RE = /^\$?(\d{1,3}(?:[ ,]\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?)\s*(c|cm|m|mm|km|mL|L|g|kg|t|minutes|days|hours|seconds|weeks|years|cm²|m²|cm³|°|%)?$/;
function seeded(id) { let h = 2166136261; for (const ch of id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; }
// Fixed order (labels / fixed / all numbers) or null when the order is free to choose.
function fixedOrder(x) {
  const n = x.mc.length, idx = [...Array(n).keys()];
  if (x.fixed || x.mc.every((t, i) => String(t) === "ABCDE"[i])) return idx;
  const nums = x.mc.map((t) => { const m = NUM_RE.exec(String(t).trim()); return m ? Number(m[1].replace(/[ ,]/g, "")) : null; });
  if (nums.every((v) => v !== null)) return idx.sort((a, b) => nums[a] - nums[b]);
  return null;
}
// Free order: put the correct option at `target` (the least-used answer position so far, so A–D come out about
// even across a bank or a test), the others in a seeded shuffle around it.
function freeOrder(id, x, target) {
  const n = x.mc.length, ans = "abcde".indexOf(x.ans), rnd = seeded(id);
  const others = [...Array(n).keys()].filter((k) => k !== ans && !(x.last && k === n - 1));
  for (let i = others.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [others[i], others[j]] = [others[j], others[i]]; }
  const slots = x.last ? n - 1 : n, t = Math.min(target, slots - 1), out = [];
  for (let pos = 0, o = 0; pos < slots; pos++) out.push(pos === t ? ans : others[o++]);
  if (x.last) out.push(n - 1);
  return out;
}
// Decide option orders for all mc items of one group (practice, or one test form).
function planOrders(list) {
  const count = [0, 0, 0, 0, 0], plan = new Map();
  for (const { id, x } of list) { const f = fixedOrder(x); if (f) { plan.set(id, f); count[f.indexOf("abcde".indexOf(x.ans))]++; } }
  for (const { id, x } of list) {
    if (plan.has(id)) continue;
    const slots = x.last ? x.mc.length - 1 : x.mc.length, rnd = seeded(id + "#pos");
    let best = 0;
    for (let k = 1; k < slots; k++) if (count[k] < count[best] || (count[k] === count[best] && rnd() < 0.5)) best = k;
    const o = freeOrder(id, x, best); plan.set(id, o); count[best]++;
  }
  return plan;
}

// Listen-and-write items: the mp3 is made once by scripts/naplan/audio.mjs (ElevenLabs, Australian voice) and served
// from public/naplan-audio/<name>.mp3 (name: audio-name.mjs).

const makeId = (domain, year, strand, x) => `${CODE[domain]}-y${year}-${strand}-${String(x.n).padStart(3, "0")}`;
function expand(domain, year, strand, x, plan) {
  const id = makeId(domain, year, strand, x);
  if (x.mc) {
    const order = plan.get(id), L = "abcde", from = (k) => L[order.indexOf(k)];
    const why = {};
    for (const [k, v] of Object.entries(x.why)) why[from(L.indexOf(k))] = v;
    x = { ...x, mc: order.map((k) => x.mc[k]), ans: from(L.indexOf(x.ans)), why };
  }
  // Phase 9 types. multi: { multi: [texts], ans: ["a", "c"] } (letters in written order, order kept).
  // order: { order: [texts in the right order] } -> drag, shown in a fixed shuffled order, why needs "*".
  // hot: { hot: "The dog runned home.", ans: "runned" | ansAt: 3 } -> hotspot, one part per word; why keys = words or "*".
  let dragOpts = null, dragAns = null, hotOpts = null, hotAns = null, hotWhy = null;
  if (x.order) {
    const n = x.order.length, rnd = seeded(id + "#order");
    let perm;
    do { perm = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; } } while (perm.every((k, i) => k === i));
    dragOpts = perm.map((k, pos) => ({ id: "abcdef"[pos], text: String(x.order[k]) }));
    dragAns = [...Array(n).keys()].map((k) => "abcdef"[perm.indexOf(k)]);
  }
  if (x.hot) {
    const words = x.hot.trim().split(/\s+/), bare = (w) => w.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, "");
    hotOpts = words.map((w, i) => ({ id: "w" + (i + 1), text: w }));
    const at = x.ansAt ? x.ansAt - 1 : words.findIndex((w) => bare(w) === x.ans);
    if (at < 0 || (!x.ansAt && words.filter((w) => bare(w) === x.ans).length > 1)) throw new Error(`${id}: hot answer "${x.ans}" not found once — use ansAt`);
    hotAns = "w" + (at + 1);
    hotWhy = {};
    for (const [k, v] of Object.entries(x.why || {})) {
      if (k === "*") { hotWhy["*"] = v; continue; }
      const j = words.findIndex((w) => bare(w) === k);
      if (j < 0) throw new Error(`${id}: why word "${k}" not in the sentence`);
      hotWhy["w" + (j + 1)] = v;
    }
  }
  // multi: shown in a fixed shuffled order (written order usually puts the answers first); ids follow the shown
  // position, so answer letters and why keys are remapped to match
  let multiOpts = null, multiAns = null, multiWhy = null;
  if (x.multi) {
    const n = x.multi.length, rnd = seeded(id + "#multi");
    const perm = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
    const newId = (letter) => "abcdef"[perm.indexOf("abcdef".indexOf(letter))];
    multiOpts = perm.map((k, pos) => ({ id: "abcdef"[pos], text: String(x.multi[k]) }));
    multiAns = x.ans.map(newId).sort();
    multiWhy = Object.fromEntries(Object.entries(x.why || {}).map(([k, v]) => [/^[a-f]$/.test(k) ? newId(k) : k, v]));
  }
  const type = x.mc ? "mc" : x.multi ? "multi" : x.order ? "drag" : x.hot ? "hotspot" : "short";
  const steps = [["understand", x.u, x.uf], ["solve", x.s, x.sf], ["check", x.c, x.cf]]
    .concat(x.more || [])
    .filter((s) => s[1])
    .map(([phase, text, figure]) => ({ phase: PH[phase] || phase, text, figure: figure || null }));
  const it = {
    id, version: 1, status: "draft", year, domain, strand,
    learningObjective: x.obj, level: LV[x.lv], type, stem: x.stem, figure: x.fig || null,
    ...(x.passage ? { passage: { id: x.passage.id, title: x.passage.title || "", text: x.passage.text, kind: x.passage.kind || null, ...(x.passage.level ? { level: LV[x.passage.level] } : {}) } } : {}),
    options: x.mc ? x.mc.map((t, i) => ({ id: "abcde"[i], text: String(t) })) : x.multi ? multiOpts : dragOpts || hotOpts || null,
    answer: x.mc ? x.ans : x.multi ? multiAns : dragAns ? dragAns : hotAns ? hotAns : { accept: x.short.map(String), caseSensitive: !!x.cs },
    hints: x.hints, explain: { steps }, distractorAnalysis: hotWhy || multiWhy || x.why,
    accessibility: { figureAlt: x.alt || null, audio: !!x.audio, ...(x.audio ? { audioText: x.audio, audioFile: audioFile(x.audio) } : {}) },
    testEligibility: x.form ? `form:y${year}-${domain}-${x.form}` : "practice",
    calculator: year >= 7 && domain === "numeracy" ? !!x.calc : null,
    curriculumCode: null, difficultyScore: null, estimatedTime: null,
  };
  if (x.compute) it.check = { compute: x.compute[0], equals: String(x.compute[1]) };
  return it;
}

// fields that make up "the content" (what a reviewer and the admin approved)
// Korean text (Phase 8, scripts/naplan/ko/) is not content: adding or fixing a translation keeps the English approval.
// ko (translation) and passage.level (Reading Practice: which level a whole text is served at) are not part of what was
// reviewed or approved, so changing them keeps the version and status
const contentOf = (it) => {
  const { version, status, review, ko, ...rest } = it;
  if (rest.passage && rest.passage.level) { const { level, ...p } = rest.passage; rest.passage = p; }
  return rest;
};

async function buildBank(name) {
  const [domain, y] = name.split("-y"), year = Number(y), dir = path.join(SRC, name);
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mjs") && !f.startsWith("_")).sort();
  const items = [], examples = [], formOrder = {}, raw = [];
  for (const f of files) {
    const strand = f.replace(/^\d+-/, "").replace(/\.mjs$/, "");
    const mod = await import(path.join(dir, f) + "?t=" + Date.now());
    for (const x of mod.default || []) raw.push({ strand: x.strand || strand, x, id: makeId(domain, year, x.strand || strand, x) });
    for (const e of mod.examples || []) examples.push({
      id: `ex-${CODE[domain]}-y${year}-${e.strand || strand}-${LV[e.lv]}`, version: 1, status: "draft", year, domain, strand: e.strand || strand, level: LV[e.lv],
      title: e.title, stem: e.stem, figure: e.fig || null, answerText: e.answer,
      steps: e.steps.map(([phase, text, figure]) => ({ phase: PH[phase] || phase, text, figure: figure || null })),
    });
    if (mod.formOrder) Object.assign(formOrder, mod.formOrder);
  }
  // option orders, balanced per group: practice, and each test form on its own
  const plan = new Map(), groups = {};
  for (const r of raw) if (r.x.mc) (groups[r.x.form || "practice"] = groups[r.x.form || "practice"] || []).push(r);
  for (const g of Object.values(groups)) for (const [k, v] of planOrders(g)) plan.set(k, v);
  for (const r of raw) items.push(expand(domain, year, r.strand, r.x, plan));
  // keep version/status/review for unchanged content; bump + reset when content changed
  const keep = (outFile, list) => {
    const old = new Map(readJson(outFile, []).map((o) => [o.id, o]));
    let changed = 0;
    for (const it of list) {
      const o = old.get(it.id);
      if (!o) continue;
      if (hash(contentOf(o)) === hash(contentOf(it))) { it.version = o.version; it.status = o.status; if (o.review) it.review = o.review; }
      else if (o.status === "draft" && !o.review) { it.version = o.version; changed++; } // never reviewed: nothing to protect yet
      else { it.version = o.version + 1; it.status = "draft"; changed++; }
    }
    return changed;
  };
  const itemsFile = path.join(ROOT, `worker/naplan/items/${name}.json`), exFile = path.join(ROOT, `worker/naplan/examples/${name}.json`);
  const ch = keep(itemsFile, items), che = keep(exFile, examples);
  // Korean edition: attach translations whose fingerprint matches the English they were made from
  const koFile = path.join(ROOT, `scripts/naplan/ko/${name}.json`), tr = readJson(koFile, {});
  let koN = 0, koMissing = 0;
  for (const it of items) { const k = koFor(it, tr[it.id]); if (k) { it.ko = k; koN++; } else koMissing++; }
  for (const ex of examples) { const k = koForExample(ex, tr[ex.id]); if (k) { ex.ko = k; koN++; } else koMissing++; }
  write(itemsFile, JSON.stringify(items, null, 2) + "\n");
  write(exFile, JSON.stringify(examples, null, 2) + "\n");
  // forms: items with form "A" → forms/y3-numeracy-A.json, in formOrder (strand order) then source order
  const byForm = {};
  for (const it of items) { const m = /^form:(.+)$/.exec(it.testEligibility); if (m) (byForm[m[1]] = byForm[m[1]] || []).push(it); }
  for (const [fid, list] of Object.entries(byForm)) {
    const file = path.join(ROOT, `worker/naplan/forms/${fid}.json`), old = readJson(file, null);
    const rank = { foundation: 0, yearlevel: 1, advanced: 2 };
    const order = (formOrder[fid] || []);
    // Reading keeps the written order (questions stay with their text); others go easy -> hard
    const sorted = order.length ? order.map((short) => list.find((it) => it.id.endsWith(short)) || (() => { throw new Error(`${fid}: no item ${short}`); })())
      : domain === "reading" ? list : [...list].sort((a, b) => rank[a.level] - rank[b.level]);
    if (sorted.length !== list.length) throw new Error(`${fid}: formOrder lists ${sorted.length} of ${list.length} items`);
    const parts = domain === "conventions" ? [
      { id: "spelling", items: sorted.filter((it) => it.strand === "spelling").map((it) => it.id) },
      { id: "grammar-punctuation", items: sorted.filter((it) => it.strand !== "spelling").map((it) => it.id) },
    ] : domain === "numeracy" && year >= 7 ? [
      { id: "nocalc", items: sorted.filter((it) => !it.calculator).map((it) => it.id) },
      { id: "calc", items: sorted.filter((it) => it.calculator).map((it) => it.id) },
    ] : [{ id: "main", items: sorted.map((it) => it.id) }];
    const form = { id: fid, title: `Test ${fid.split("-").pop()}`, year, domain, version: 1, rulesVersion: "2026-1", parts };
    if (old) { const same = JSON.stringify(old.parts) === JSON.stringify(parts) && old.title === form.title; form.version = same ? old.version : old.version + 1; }
    write(file, JSON.stringify(form, null, 2) + "\n");
  }
  const lv = (l) => items.filter((i) => i.testEligibility === "practice" && i.level === l).length;
  if (!CHECK) console.log(`${name}: ${items.length} items (practice f/y/a ${lv("foundation")}/${lv("yearlevel")}/${lv("advanced")}, forms ${Object.entries(byForm).map(([k, v]) => k + " " + v.length).join(", ") || "none"}), ${examples.length} examples; content changed: ${ch} items, ${che} examples; Korean ${koN}, needs translation ${koMissing}`);
}

const arg = process.argv.slice(2).find((a) => !a.startsWith("--"));
const want = arg ? [arg] : fs.readdirSync(SRC).filter((d) => fs.statSync(path.join(SRC, d)).isDirectory());
for (const n of want) await buildBank(n);
// worker/naplan/files.js: every items/forms/examples JSON, imported statically (Workers bundle them)
{
  const dir = (d) => fs.readdirSync(path.join(ROOT, "worker/naplan", d)).filter((f) => f.endsWith(".json")).sort();
  const v = (d, f) => d[0] + "_" + f.replace(/\.json$/, "").replace(/[^A-Za-z0-9]/g, "_");
  const lines = ["// Generated by scripts/naplan/build.mjs — do not edit by hand."];
  const lists = {};
  for (const d of ["items", "forms", "examples"]) { lists[d] = []; for (const f of dir(d)) { lines.push(`import ${v(d, f)} from "./${d}/${f}" with { type: "json" };`); lists[d].push(v(d, f)); } }
  lines.push(`export const ITEM_FILES = [${lists.items.join(", ")}];`, `export const FORM_FILES = [${lists.forms.join(", ")}];`, `export const EXAMPLE_FILES = [${lists.examples.join(", ")}];`, "");
  write(path.join(ROOT, "worker/naplan/files.js"), lines.join("\n"));
}
if (CHECK) { if (stale.length) { console.log("out of date (run node scripts/naplan/build.mjs): " + stale.join(", ")); process.exit(1); } else console.log("up to date"); }
