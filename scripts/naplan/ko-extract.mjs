// Phase 8 helper: list the English text that still needs Korean, in chunks, for translators.
//   node scripts/naplan/ko-extract.mjs <outDir> [chunkSize]   -> <outDir>/<bank>-<n>.json
// Each entry carries `src` (the fingerprint to copy into the translation) and the question for context.
// Merge finished chunks back with scripts/naplan/ko-merge.mjs.
import fs from "node:fs";
import path from "node:path";
import { itemSrc, exampleSrc, koFor, koForExample } from "./ko-src.mjs";

const ROOT = new URL("../..", import.meta.url).pathname;
const [, , out, size = "70"] = process.argv;
if (!out) { console.error("usage: ko-extract.mjs <outDir> [chunkSize]"); process.exit(1); }
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, "worker/naplan/items"))) {
  const bank = f.replace(/\.json$/, "");
  const items = JSON.parse(fs.readFileSync(path.join(ROOT, "worker/naplan/items", f), "utf8"));
  const exFile = path.join(ROOT, "worker/naplan/examples", f);
  const examples = fs.existsSync(exFile) ? JSON.parse(fs.readFileSync(exFile, "utf8")) : [];
  const koFile = path.join(ROOT, "scripts/naplan/ko", f), tr = fs.existsSync(koFile) ? JSON.parse(fs.readFileSync(koFile, "utf8")) : {};
  const todo = [];
  for (const it of items) if (!koFor(it, tr[it.id])) todo.push({ id: it.id, kind: "item", src: itemSrc(it), domain: it.domain, strand: it.strand, stem: it.stem,
    options: it.options ? it.options.map((o) => `${o.id}) ${o.text}`) : null, answer: it.answer, hints: it.hints, steps: it.explain.steps.map((s) => s.text), why: it.distractorAnalysis });
  for (const ex of examples) if (!koForExample(ex, tr[ex.id])) todo.push({ id: ex.id, kind: "example", src: exampleSrc(ex), domain: ex.domain, strand: ex.strand, stem: ex.stem,
    title: ex.title, answerText: ex.answerText, steps: ex.steps.map((s) => s.text) });
  for (let i = 0, n = 1; i < todo.length; i += Number(size), n++) fs.writeFileSync(path.join(out, `${bank}-${n}.json`), JSON.stringify(todo.slice(i, i + Number(size)), null, 1));
  console.log(`${bank}: ${todo.length} to translate`);
}
