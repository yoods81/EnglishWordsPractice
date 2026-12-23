// Script table (.md) → render props. Stops with a clear message when the table breaks a rule we can check up front.
import fs from "fs"; import path from "path"; import { execFileSync } from "child_process"; import { fileURLToPath } from "url";
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../..");
export const PROMO = path.join(ROOT, "promo"), PUB = path.join(PROMO, "public"), OUT = path.join(PROMO, "out");
export const FPS = 30, FORMATS = ["9x16", "4x5", "16x9"], CARDS = ["holiday", "offer", "end"];
export const TAIL = 0.55; // every sound stops this long before the end
const fr = (s) => Math.round(s * FPS);
export const wavLength = (f) => Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString());
export const estimate = (text) => text.length / 20; // seconds, for lines that have no recording yet

// Wording the owner has ruled out (auto-billing, "free until", gambling emoji).
const BANNED = [/auto[- ]?(renew|bill|charge|pay)/i, /cancel (any ?time|before)/i, /unless you cancel/i, /자동\s*결제/, /해지.*결제/, /free until/i, /[\u{1F3B4}\u{1F3B2}\u{1F0CF}\u{1F3B0}\u2660-\u2667]/u];

const load = (f) => JSON.parse(fs.readFileSync(f, "utf8"));
const offset = (s) => { const m = s.match(/^\+([\d.]+)\s+(.*)$/s); return m ? [Number(m[1]), m[2]] : [0.1, s]; };

export function parse(file) {
  const src = fs.readFileSync(file, "utf8"); const bad = (m) => { throw new Error(`${path.basename(file)}: ${m}`); };
  const head = src.match(/^---\r?\n([\s\S]*?)\r?\n---/); if (!head) bad("the --- header (out, voice) is missing");
  const meta = Object.fromEntries(head[1].split(/\r?\n/).filter(Boolean).map((l) => l.split(/:\s*/, 2)));
  if (!/^[\w.-]+$/.test(meta.out || "") || !/^[\w.-]+$/.test(meta.voice || "")) bad("header needs `out:` and `voice:` (letters, digits, dashes)");
  const rows = src.split(/\r?\n/).filter((l) => l.startsWith("|")).map((l) => l.slice(1, l.lastIndexOf("|")).split("|").map((c) => c.trim()));
  if (rows.length < 3) bad("no script table found");
  const sfxMap = load(path.join(PUB, "clips30/sfx.json"));
  const scenes = [], lines = [], sfx = []; let prev = 0;
  for (const [name, time, screen, narration = "", caption = ""] of rows.slice(2)) {
    const no = (m) => bad(`scene "${name}": ${m}`);
    for (const t of [narration, caption]) for (const b of BANNED) if (b.test(t)) no(`wording not allowed (${b}): ${t}`);
    const tm = (time || "").match(/^([\d.]+)\s*[–-]\s*([\d.]+)$/); if (!tm) no(`time must look like 3–7.4, got "${time}"`);
    const start = fr(tm[1]), dur = fr(tm[2]) - start;
    if (start !== prev) no(`starts at ${tm[1]}s but the scene before ends at ${prev / FPS}s`);
    if (dur <= 0) no("ends before it starts"); prev = start + dur;
    const scene = { name, start, dur }; scenes.push(scene);
    const card = screen.match(/^card:(\w+)$/);
    if (card) { if (!CARDS.includes(card[1])) no(`unknown card ${card[1]} (have: ${CARDS.join(", ")})`); scene.card = card[1]; if (caption) no("cards already hold their text: leave the caption empty"); }
    else {
      let at = 0; const parts = screen.split(/\s*→\s*/);
      scene.cuts = parts.map((p, i) => {
        const [first, ...opts] = p.split(/\s+/); const m = first.match(/^([\w-]+)@([\d.]+)$/); if (!m) no(`cannot read screen "${p}" (want clip@seconds or card:name)`);
        const json = path.join(PUB, `clips30/${m[1]}.json`); if (!fs.existsSync(json)) no(`no recording "${m[1]}" in promo/public/clips30`);
        const data = load(json); const c = { clip: m[1], from: Number(m[2]), rate: 1, start: at, taps: data.taps }; let len, hold = false;
        for (const o of opts) {
          let x;
          if ((x = o.match(/^x([\d.]+)$/))) c.rate = Number(x[1]);
          else if ((x = o.match(/^for=([\d.]+)$/))) len = fr(x[1]);
          else if (o === "hold") { c.rate = 0.01; hold = true; }
          else if (o === "taps=none") c.taps = [];
          else if ((x = o.match(/^taps<([\d.]+)$/))) c.taps = c.taps.filter((t) => t.t < Number(x[1]));
          else if ((x = o.match(/^coins=(\d+)$/))) c.coins = Number(x[1]);
          else no(`unknown option "${o}"`);
        }
        if (len === undefined) { if (i < parts.length - 1) no(`"${p}" needs for=seconds (only the last cut may fill the rest)`); len = dur - at; }
        c.dur = len; at += len; if (c.dur <= 0) no("its cuts are longer than the scene");
        const end = c.from + (c.dur / FPS) * c.rate; if (end > data.duration + 0.05) no(`${m[1]} is ${data.duration}s long, but the cut runs to ${end.toFixed(1)}s`);
        c.taps = c.taps.filter((t) => t.t >= c.from - 0.05 && t.t <= end);
        // sounds tied to moments of the recording (promo/public/clips30/sfx.json)
        if (!hold) for (const e of sfxMap[m[1]] || []) {
          const tap = e.at.match(/^tap(\d+)$/); const base = tap ? data.taps[tap[1] - 1]?.t : data.marks[e.at];
          if (base === undefined) no(`sfx.json: ${m[1]} has no moment "${e.at}"`);
          const t = base + (e.shift || 0); if (t < c.from || t > end) continue;
          for (const r of e.repeat || [0]) sfx.push({ src: e.s, volume: e.v, start: start + c.start + fr((t - c.from) / c.rate) + (e.delay || 0) + r });
        }
        if (c.coins) { if (c.dur < 40) no("a coins= cut needs 1.34s or more, or the counter stops early"); for (const d of [0, 8, 16, 24, 32]) sfx.push({ src: "coin", volume: 0.45, start: start + c.start + 4 + d }); }
        return c;
      });
      if (at !== dur) no(`its cuts add up to ${(at / FPS).toFixed(2)}s, the scene is ${(dur / FPS).toFixed(2)}s`);
      if (caption) { const [o, text] = offset(caption); scene.caption = { text, start: caption.startsWith("+") ? fr(o) : 0 }; }
    }
    for (const n of narration.split(/<br\s*\/?>/).map((x) => x.trim()).filter(Boolean)) {
      const m = n.match(/^([\w-]+)(?:\s+\+([\d.]+))?:\s*(.+)$/s); if (!m) no(`narration must look like "id +0.2: text", got "${n}"`);
      lines.push({ id: m[1], text: m[3], start: start + fr(m[2] ?? 0.1), scene: name });
    }
  }
  const coins = [...new Set(scenes.flatMap((s) => s.cuts || []).map((c) => c.coins).filter(Boolean))];
  if (coins.length > 1) bad(`coin numbers do not match between scenes: ${coins.join(", ")}`);
  // narration: reuse a recording only when its text is the same
  const dir = path.join(PUB, "audio", meta.voice), book = path.join(dir, "lines.json"); const have = fs.existsSync(book) ? load(book) : {};
  let free = 0;
  for (const l of lines) {
    const f = path.join(dir, `${l.id}.wav`); l.file = f; l.ready = fs.existsSync(f) && have[l.id] === l.text;
    if (fs.existsSync(f) && have[l.id] !== l.text) l.changed = true;
    l.length = l.ready ? wavLength(f) : estimate(l.text); l.end = l.start / FPS + l.length;
    if (l.start / FPS < free) bad(`narration ${l.id} starts before the line before it ends (${free.toFixed(2)}s)`);
    if (l.end > prev / FPS - TAIL + 0.02) bad(`narration ${l.id} ends at ${l.end.toFixed(2)}s, must end by ${(prev / FPS - TAIL).toFixed(2)}s`);
    free = l.end;
  }
  return { ...meta, name: path.basename(file, ".md"), frames: prev, scenes, lines, sfx: sfx.filter((x) => x.start < prev - fr(TAIL)) };
}
export const props = (b, format) => ({
  format, frames: b.frames, scenes: b.scenes, loud: b.scenes[b.scenes.length - 1].start,
  voice: b.lines.filter((l) => l.ready).map((l) => ({ src: `audio/${b.voice}/${l.id}.wav`, start: l.start })), sfx: b.sfx,
});
export const boardFile = (n) => { const f = n.endsWith(".md") ? path.resolve(n) : path.join(PROMO, "storyboards", `${n}.md`); if (!fs.existsSync(f)) throw new Error(`no script table ${f}`); return f; };
