// Mark draft items/examples "reviewed" after the review agent's findings were fixed (Phase 4).
//   node scripts/naplan/mark-reviewed.mjs <domain>-y<year> "<review note>"
// Only drafts that pass the automatic checks are marked; the note is stored in review.reviewer with today's date.
// Build keeps status/review while the content is unchanged, and resets both to draft when it changes.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { itemProblems, exampleProblems } from "../../worker/naplan/validate.js";

const [, , set, note] = process.argv;
if (!/^[a-z]+-y\d$/.test(set || "") || !note) { console.error('usage: mark-reviewed.mjs numeracy-y3 "note"'); process.exit(1); }
const day = new Date().toISOString().slice(0, 10);
for (const [dir, check] of [["items", itemProblems], ["examples", exampleProblems]]) {
  const file = new URL(`../../worker/naplan/${dir}/${set}.json`, import.meta.url);
  const list = JSON.parse(readFileSync(file, "utf8"));
  let n = 0, skipped = [], noAudio = [];
  for (const it of list) {
    if (it.status !== "draft") continue;
    if (check(it).length) { skipped.push(it.id); continue; }
    // listen-and-write: stays a draft (so it cannot be approved) until its recording exists
    const af = it.accessibility && it.accessibility.audioFile;
    if (af && !existsSync(new URL(`../../public/naplan-audio/${af}`, import.meta.url))) { noAudio.push(it.id); continue; }
    it.status = "reviewed";
    it.review = { autoCheck: day, reviewer: `${day} · review agent · ${note}` };
    n++;
  }
  writeFileSync(file, JSON.stringify(list, null, 2) + "\n");
  console.log(`${dir}/${set}: ${n} marked reviewed${skipped.length ? ", skipped (check problems): " + skipped.join(", ") : ""}${noAudio.length ? `; waiting for audio (run scripts/naplan/audio.mjs): ${noAudio.length}` : ""}`);
}
