// Script table → mp4 per ratio (-14 LUFS) → checks → one contact sheet.
// node make.mjs trial30,trial15 --formats 4x5,16x9 [--check] [--draft] [--sheet name]
import fs from "fs"; import path from "path"; import { execFile } from "child_process"; import { promisify } from "util";
import { FORMATS, FPS, OUT, PROMO, boardFile, parse, props } from "./storyboard.mjs";
const run = async (cmd, args, o = {}) => { try { return await promisify(execFile)(cmd, args, { maxBuffer: 1 << 26, ...o }); } catch (e) { throw new Error(`${cmd} ${args[0]} failed:\n${(e.stderr || e.message).slice(-2500)}`); } };
const args = process.argv.slice(2); const opt = (k, d) => { const i = args.indexOf(k); return i < 0 ? d : args[i + 1]; };
const names = (args[0] || "").startsWith("--") ? [] : (args[0] || "").split(",").filter(Boolean);
const formats = opt("--formats", "9x16").split(","); const only = args.includes("--check"), draft = args.includes("--draft");
if ((!names.length && !args.includes("--comp")) || formats.some((f) => !FORMATS.includes(f))) { console.log(`usage: make.mjs <table,table> --formats ${FORMATS.join(",")} [--check] [--draft] [--sheet name]`); process.exit(1); }
const TARGET = -14, PEAK = -1.0;
const TMP = path.join(OUT, ".tmp"); fs.mkdirSync(TMP, { recursive: true });

async function loudness(file, extra = "") {
  const { stderr } = await run("ffmpeg", ["-hide_banner", "-i", file, "-vn", "-af", `${extra}ebur128=peak=true`, "-f", "null", "-"]);
  const s = stderr.slice(stderr.lastIndexOf("Summary:"));
  return { i: Number(s.match(/I:\s+(-?[\d.]+)/)[1]), peak: Number(s.match(/Peak:\s+(-?[\d.]+|-inf)/)[1]) };
}
// Gain to -14 LUFS with a peak limiter; a few rounds because the limiter takes a little loudness back.
async function level(raw, out, seconds) {
  let gain = 0, af = "";
  for (let i = 0; i < 6; i++) {
    af = `volume=${gain.toFixed(2)}dB,alimiter=limit=0.82:level=disabled:attack=2:release=60,`;
    const l = await loudness(raw, af); if (Math.abs(l.i - TARGET) < 0.15) break; gain += TARGET - l.i;
  }
  await run("ffmpeg", ["-y", "-v", "error", "-i", raw, "-c:v", "copy", "-af", af.slice(0, -1), "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-t", String(seconds), "-movflags", "+faststart", out]);
}

const frameCount = async (f) => Number((await run("ffprobe", ["-v", "error", "-select_streams", "v", "-show_entries", "stream=nb_frames", "-of", "csv=p=0", f])).stdout.trim().replace(/,$/, ""));
async function check(b, format, file) {
  const bad = [], secs = b.frames / FPS;
  const j = JSON.parse((await run("ffprobe", ["-v", "error", "-show_streams", "-show_format", "-of", "json", file])).stdout);
  const v = j.streams.find((s) => s.codec_type === "video"), a = j.streams.find((s) => s.codec_type === "audio");
  const want = { "9x16": [1080, 1920], "4x5": [1080, 1350], "16x9": [1920, 1080] }[format];
  if (v.width !== want[0] || v.height !== want[1]) bad.push(`size ${v.width}x${v.height}`);
  if (Number(v.nb_frames) !== b.frames) bad.push(`${v.nb_frames} frames, want ${b.frames}`);
  if (Number(j.format.duration) > secs + 0.03) bad.push(`file is ${j.format.duration}s, want ${secs}s`);
  if (!a) return { bad: [...bad, "no sound track"] };
  const l = await loudness(file);
  if (Math.abs(l.i - TARGET) > 0.7) bad.push(`loudness ${l.i} LUFS`); if (l.peak > PEAK) bad.push(`true peak ${l.peak} dBTP`);
  // silence: none in the middle, and the sound stops 0.5-0.6s before the end
  const { stderr } = await run("ffmpeg", ["-hide_banner", "-i", file, "-af", "silencedetect=n=-50dB:d=0.3", "-vf", "blackdetect=d=0.1:pic_th=0.98", "-f", "null", "-"]);
  const st = [...stderr.matchAll(/silence_start: (-?[\d.]+)/g)].map((m) => Number(m[1])), en = [...stderr.matchAll(/silence_end: (-?[\d.]+)/g)].map((m) => Number(m[1]));
  const tail = st.length && (en[st.length - 1] === undefined || en[st.length - 1] > secs - 0.1) ? secs - st.pop() : 0;
  st.forEach((s, i) => bad.push(`silent ${s.toFixed(2)}-${en[i]?.toFixed(2)}s`));
  if (tail < 0.45 || tail > 0.8) bad.push(`sound stops ${tail.toFixed(2)}s before the end (want 0.5-0.6)`);
  if (/black_start/.test(stderr)) bad.push("black frames");
  for (const x of b.lines) if (!x.ready) bad.push(`narration ${x.id} not recorded`);
  return { bad, note: `${Number(j.format.duration).toFixed(2)}s ${v.width}x${v.height} ${l.i} LUFS peak ${l.peak} tail ${tail.toFixed(2)}s ${(j.format.size / 1e6).toFixed(1)}MB` };
}

// --comp Script30:KoalaStudyMate-30s   a hand-written composition instead of a table
const jobs = []; const comp = opt("--comp"); if (comp) { const [id, out] = comp.split(":"); jobs.push({ comp: id, f: "9x16", b: { name: id, out, lines: [], scenes: [] }, file: path.join(OUT, `${out}-9x16.mp4`) }); }
for (const n of names) {
  const b = parse(boardFile(n)); const missing = b.lines.filter((l) => !l.ready);
  console.log(`${b.name}: ${b.frames / FPS}s, ${b.scenes.length} scenes, narration ${b.lines.length - missing.length}/${b.lines.length} ready`);
  for (const m of missing) console.log(`  ${m.id}: ${m.changed ? "text changed" : "no recording"} (about ${m.length.toFixed(1)}s) "${m.text}"`);
  if (missing.length && !draft && !only) { console.log("  → record them with voice.mjs, or add --draft to render without them"); process.exit(1); }
  for (const f of formats) jobs.push({ b, f, file: path.join(OUT, `${b.out}-${f}${missing.length ? "-draft" : ""}.mp4`) });
}
if (!only) {
  const site = path.join(TMP, "site"); await run("npx", ["remotion", "bundle", "src/index.ts", "--out-dir", site, "--log=error"], { cwd: PROMO });
  for (const { b, f, file, comp } of jobs) {
    const t = Date.now(), base = path.join(TMP, `${b.name}-${f}`); if (!comp) fs.writeFileSync(`${base}.json`, JSON.stringify(props(b, f)));
    await run("npx", ["remotion", "render", site, comp || "Storyboard", `${base}.mp4`, ...(comp ? [] : [`--props=${base}.json`]), "--browser-executable=/opt/pw-browsers/chromium", "--crf=17", "--concurrency=100%", "--log=error"], { cwd: PROMO });
    if (comp) b.frames = await frameCount(`${base}.mp4`);
    await level(`${base}.mp4`, file, b.frames / FPS); console.log(`rendered ${path.relative(PROMO, file)} (${((Date.now() - t) / 1000).toFixed(0)}s)`);
  }
}
let failed = 0;
for (const j of jobs) if (j.comp) { if (!j.b.frames && fs.existsSync(j.file)) j.b.frames = await frameCount(j.file); j.b.scenes = Array.from({ length: 10 }, (_, i) => ({ card: "x", start: Math.floor((i * j.b.frames) / 10), dur: Math.floor(j.b.frames / 10) })); }
const results = await Promise.all(jobs.map(async (j) => (fs.existsSync(j.file) ? check(j.b, j.f, j.file) : { bad: ["not rendered"] })));
results.forEach((r, i) => { if (r.bad.length) failed++; console.log(`${r.bad.length ? "✗" : "✓"} ${path.basename(jobs[i].file)} ${r.note || ""}${r.bad.length ? "\n    " + r.bad.join("\n    ") : ""}`); });

// contact sheet: a named block per video, one frame per cut (cards near their end, cuts just after their first tap or at their middle)
const rows = [];
for (const [r, { b, f, file }] of jobs.entries()) {
  if (!fs.existsSync(file)) continue;
  const at = b.scenes.flatMap((s) => (s.card ? [s.start + s.dur - 8] : s.cuts.map((c) => { const t = c.taps.map((x) => Math.round(((x.t - c.from) / c.rate) * FPS)).find((x) => x >= 8 && x < c.dur - 3); return s.start + c.start + (t !== undefined ? t + 3 : Math.floor(c.dur / 2)); })));
  const row = path.join(TMP, `row${r}.png`), W = { "9x16": 240, "4x5": 300, "16x9": 480 }[f], cols = Math.min(at.length, Math.floor(2500 / (W + 12)));
  const time = "%{eif\\:floor(t)\\:d}.%{eif\\:mod(floor(t*10)\\,10)\\:d}s";
  await run("ffmpeg", ["-y", "-v", "error", "-i", file, "-vf", [`select='${at.map((x) => `eq(n,${x})`).join("+")}'`, `scale=${W}:-2`, "pad=iw+12:ih+34:6:28:white",
    `drawtext=text='${time}':x=8:y=5:fontsize=18:fontcolor=black`, `tile=${cols}x${Math.ceil(at.length / cols)}:color=white`, "pad=iw:ih+44:0:44:0xd4f1e6", `drawtext=text='${b.out}  ${f}':x=10:y=9:fontsize=26:fontcolor=black`].join(","), "-vsync", "0", "-frames:v", "1", row]);
  rows.push(row);
}
if (rows.length) {
  const sheet = path.join(OUT, `${opt("--sheet", names.join("-") || jobs[0].b.name)}-check.png`);
  const w = Math.max(...await Promise.all(rows.map(async (r) => Number((await run("ffprobe", ["-v", "error", "-show_entries", "stream=width", "-of", "csv=p=0", r])).stdout))));
  const pads = rows.map((_, i) => `[${i}]pad=${w}:ih:0:0:white[p${i}]`).join(";");
  await run("ffmpeg", ["-y", "-v", "error", ...rows.flatMap((r) => ["-i", r]), "-filter_complex", rows.length > 1 ? `${pads};${rows.map((_, i) => `[p${i}]`).join("")}vstack=${rows.length}` : "[0]null", "-frames:v", "1", sheet]);
  console.log(`contact sheet ${path.relative(PROMO, sheet)}: look at it before sending anything`);
}
process.exit(failed ? 1 : 0);
