// ElevenLabs narration (voice "Koala - Aussie Mum"). The API key is added by the session's network proxy.
// usage: node scripts/v2/tts.mjs <lines.json> <outdir> [only,these,ids]   lines.json = [{ "id": "t1", "text": "..." }, ...]
import fs from "fs"; import { execSync } from "child_process";
const [, , LINES, OUT, ONLY] = process.argv; const lines = JSON.parse(fs.readFileSync(LINES, "utf8"));
const VOICE = "kcjCa5jwrvdHcGsslTeQ";
fs.mkdirSync(OUT, { recursive: true });
for (let i = 0; i < lines.length; i++) {
  const l = lines[i]; if (ONLY && !ONLY.split(",").includes(l.id)) continue;
  const body = JSON.stringify({ text: l.text, model_id: "eleven_multilingual_v2", previous_text: lines[i - 1]?.text, next_text: lines[i + 1]?.text,
    voice_settings: { stability: 0.5, similarity_boost: 0.8, style: 0.2, use_speaker_boost: true, speed: 1.15 } });
  fs.writeFileSync(`${OUT}/${l.id}.json`, body);
  // curl goes through the session proxy (Node's fetch does not)
  const code = execSync(`curl -s -o ${OUT}/${l.id}.mp3 -w "%{http_code}" -X POST "https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_128" -H "xi-api-key: proxy-injected" -H "content-type: application/json" --data-binary @${OUT}/${l.id}.json`).toString();
  fs.rmSync(`${OUT}/${l.id}.json`);
  if (code !== "200") { console.log(l.id, code, fs.readFileSync(`${OUT}/${l.id}.mp3`, "utf8").slice(0, 200)); process.exit(1); }
  // trim leading/trailing silence → 48k mono wav
  execSync(`ffmpeg -v error -y -i ${OUT}/${l.id}.mp3 -af "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse" -ar 48000 -ac 1 ${OUT}/${l.id}.wav`);
  const d = execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${OUT}/${l.id}.wav`).toString().trim();
  console.log(l.id, d, l.text);
}
