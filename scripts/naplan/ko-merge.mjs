// Phase 8 helper: merge translated chunks into scripts/naplan/ko/<bank>.json, then rebuild.
//   node scripts/naplan/ko-merge.mjs <file.json>...   (each file: { "<id>": { src, hints, steps, why, tip? } | { src, title, steps, answerText? } })
import fs from "node:fs";
import path from "node:path";

const ROOT = new URL("../..", import.meta.url).pathname;
const BANK = { num: "numeracy", col: "conventions", rd: "reading" };
const byBank = {};
for (const f of process.argv.slice(2)) {
  const data = JSON.parse(fs.readFileSync(f, "utf8"));
  for (const [id, v] of Object.entries(data)) {
    const m = /^(?:ex-)?(num|col|rd)-y(\d)-/.exec(id);
    if (!m) { console.error("unknown id " + id); continue; }
    const bank = `${BANK[m[1]]}-y${m[2]}`;
    (byBank[bank] = byBank[bank] || {})[id] = v;
  }
}
for (const [bank, add] of Object.entries(byBank)) {
  const file = path.join(ROOT, "scripts/naplan/ko", bank + ".json");
  const cur = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
  Object.assign(cur, add);
  const sorted = Object.fromEntries(Object.keys(cur).sort().map((k) => [k, cur[k]]));
  fs.writeFileSync(file, JSON.stringify(sorted, null, 1) + "\n");
  console.log(`${bank}: +${Object.keys(add).length} (total ${Object.keys(cur).length})`);
}
