// Draws flashcard pictures from Microsoft Fluent Emoji (MIT licence) for words listed in
// emoji-map.txt ("word=icon", "word=big+small" (small one bottom-right) or "word=a|b" (side by side)). Used when no drawn picture is available.
// Run in a scratch folder with:  npm i @iconify-json/fluent-emoji sharp
//   then  node emoji.mjs <out-folder>  (copy emoji-map.txt next to it), and copy the .webp files
//   into public/img/words/ and run build.mjs.
import { createRequire } from "node:module";
import { readFileSync, mkdirSync } from "node:fs";
const require = createRequire(import.meta.url);
const sharp = require("sharp");
const set = require("@iconify-json/fluent-emoji/icons.json");
const out = process.argv[2]; mkdirSync(out, { recursive: true });
function svg(name, size) {
  const ic = set.icons[name]; if (!ic) throw new Error("no " + name);
  const w = ic.width || set.width || 32, h = ic.height || set.height || 32;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${w} ${h}">${ic.body}</svg>`;
}
const lines = readFileSync(process.argv[3] || "emoji-map.txt", "utf8").trim().split("\n");
const done = [];
for (const l of lines) {
  const [word, spec] = l.split("="); if (!spec) continue;
  const side = spec.includes("|");
  const parts = spec.split(/[+|]/);
  const slug = word.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  let img;
  if (parts.length === 1) {
    img = await sharp({ create: { width: 160, height: 160, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite([{ input: Buffer.from(svg(parts[0], 132)), left: 14, top: 14 }]);
  } else if (side) {
    img = await sharp({ create: { width: 160, height: 160, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite([{ input: Buffer.from(svg(parts[0], 76)), left: 2, top: 42 }, { input: Buffer.from(svg(parts[1], 76)), left: 82, top: 42 }]);
  } else {
    img = await sharp({ create: { width: 160, height: 160, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite([{ input: Buffer.from(svg(parts[0], 92)), left: 6, top: 18 }, { input: Buffer.from(svg(parts[1], 76)), left: 80, top: 70 }]);
  }
  await img.webp({ quality: 80, alphaQuality: 90 }).toFile(`${out}/${slug}.webp`);
  done.push(word);
}
console.log(done.length, "rendered");
