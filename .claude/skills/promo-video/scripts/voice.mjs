// ElevenLabs narration for the lines of a script table that have no recording yet.
// node voice.mjs trial30          lists what is ready, missing or changed (free)
// node voice.mjs trial30 --make   records only the missing or changed lines (uses the owner's credits: only with their OK)
import fs from "fs"; import os from "os"; import path from "path"; import { execFileSync } from "child_process";
import { PROMO, PUB, boardFile, parse, wavLength } from "./storyboard.mjs";
const names = (process.argv[2] || "").split(",").filter(Boolean), make = process.argv.includes("--make");
if (!names.length) { console.log("usage: voice.mjs <table,table> [--make]"); process.exit(1); }
for (const n of names) {
  const b = parse(boardFile(n)), todo = b.lines.filter((l) => !l.ready);
  for (const l of b.lines) console.log(`${l.ready ? "ready  " : l.changed ? "changed" : "missing"} ${l.id} ${l.ready ? "" : "~"}${l.length.toFixed(2)}s  ${l.text}`);
  if (!todo.length) { console.log(`${b.name}: every line is recorded, nothing to make`); continue; }
  console.log(`${b.name}: ${todo.length} to record, ${todo.reduce((s, l) => s + l.text.length, 0)} characters`);
  if (!make) continue;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "voice-")), dir = path.join(PUB, "audio", b.voice), book = path.join(dir, "lines.json"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(tmp, "lines.json"), JSON.stringify(b.lines.map(({ id, text }) => ({ id, text })))); // all lines, so each one is read in context
  execFileSync("node", [path.join(PROMO, "scripts/v2/tts.mjs"), path.join(tmp, "lines.json"), tmp, todo.map((l) => l.id).join(",")], { stdio: "inherit" });
  const have = fs.existsSync(book) ? JSON.parse(fs.readFileSync(book, "utf8")) : {};
  for (const l of todo) { fs.copyFileSync(path.join(tmp, `${l.id}.wav`), path.join(dir, `${l.id}.wav`)); have[l.id] = l.text; console.log(`recorded ${l.id} ${wavLength(path.join(dir, `${l.id}.wav`)).toFixed(2)}s`); }
  fs.writeFileSync(book, JSON.stringify(have, null, 1));
  parse(boardFile(n)); // stops here if a new line turned out too long for its scene
}
