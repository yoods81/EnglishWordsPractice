// Make the listen-and-write mp3s (Phase 4). For every item with accessibility.audioFile that is not yet in
// public/naplan-audio/, ask ElevenLabs (Australian voice, see audio-name.mjs) to read audioText:
// "word. sentence. word." with a pause after each part. Run after build.mjs:
//   node scripts/naplan/audio.mjs            (needs network access to api.elevenlabs.io; the key comes from
//                                             ELEVENLABS_API_KEY or the session's network proxy)
//   node scripts/naplan/audio.mjs --check    (list missing files, exit 1 if any — used by npm test N11)
// File names come from the text + a salt, so they do not show the word. Files no item uses are listed, not deleted.
import fs from "node:fs";
import path from "node:path";
import { AUDIO_VOICE } from "./audio-name.mjs";

const ROOT = new URL("../..", import.meta.url).pathname;
const OUT = path.join(ROOT, "public/naplan-audio");
const CHECK = process.argv.includes("--check");
const items = fs.readdirSync(path.join(ROOT, "worker/naplan/items")).filter((f) => f.endsWith(".json"))
  .flatMap((f) => JSON.parse(fs.readFileSync(path.join(ROOT, "worker/naplan/items", f), "utf8")));
const want = new Map();
for (const it of items) { const a = it.accessibility || {}; if (a.audioFile) want.set(a.audioFile, { id: it.id, text: a.audioText }); }
fs.mkdirSync(OUT, { recursive: true });
const have = new Set(fs.readdirSync(OUT));
const missing = [...want].filter(([f]) => !have.has(f));
const unused = [...have].filter((f) => f.endsWith(".mp3") && !want.has(f));
if (CHECK) {
  if (missing.length) { console.log("missing audio (run node scripts/naplan/audio.mjs): " + missing.map(([, v]) => v.id).join(", ")); process.exit(1); }
  console.log(`audio up to date (${want.size} files${unused.length ? `, ${unused.length} unused` : ""})`);
  process.exit(0);
}
// a short pause between "word. sentence. word." so the child can tell the parts apart
const spoken = (t) => t.replace(/\. /g, '. <break time="1.2s" /> ');
for (const [file, { id, text }] of missing) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${AUDIO_VOICE}?output_format=mp3_44100_64`, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "audio/mpeg", "xi-api-key": process.env.ELEVENLABS_API_KEY || "proxy" },
    body: JSON.stringify({ text: spoken(text), model_id: "eleven_multilingual_v2", voice_settings: { stability: 0.7, similarity_boost: 0.8, style: 0, speed: 0.9 } }),
  });
  if (!res.ok) { console.error(`${id}: ElevenLabs ${res.status} ${(await res.text()).slice(0, 200)}`); process.exit(1); }
  fs.writeFileSync(path.join(OUT, file), Buffer.from(await res.arrayBuffer()));
  console.log(`${id} → ${file}`);
}
console.log(`${missing.length} made, ${want.size} in use${unused.length ? `; not used by any item: ${unused.join(", ")}` : ""}`);
