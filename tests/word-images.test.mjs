// Flashcard pictures (public/img/words): the list file is up to date, every picture is a small
// 160x160 WebP, and nothing outside public/img/words is listed.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";

const DIR = new URL("../public/img/words/", import.meta.url);

test("word-images.js matches the pictures on disk", () => {
  execFileSync(process.execPath, [new URL("../scripts/word-images/build.mjs", import.meta.url).pathname, "--check"]);
});

test("every picture is a small 160x160 WebP with a plain slug name", () => {
  for (const f of readdirSync(DIR)) {
    assert.match(f, /^[a-z0-9]+(-[a-z0-9]+)*\.webp$/, f);
    const buf = readFileSync(new URL(f, DIR));
    assert.equal(buf.toString("ascii", 0, 4), "RIFF", f);
    assert.equal(buf.toString("ascii", 8, 12), "WEBP", f);
    // VP8X header (alpha): canvas width/height minus one, 24-bit little endian at bytes 24..29
    if (buf.toString("ascii", 12, 16) === "VP8X") {
      assert.equal(buf.readUIntLE(24, 3) + 1, 160, f);
      assert.equal(buf.readUIntLE(27, 3) + 1, 160, f);
    }
    assert.ok(statSync(new URL(f, DIR)).size <= 12 * 1024, `${f} is over 12 KB`);
  }
});

test("pictures follow the word's meaning and slug rules", async () => {
  const vm = await import("node:vm");
  const ctx = { window: {} }; vm.createContext(ctx);
  vm.runInContext(readFileSync(new URL("../public/js/word-images.js", import.meta.url), "utf8"), ctx);
  const url = ctx.window.wordImageUrl;
  // Apostrophes are dropped from the file name the same way the app looks it up.
  assert.equal(url("Mother's Day"), "/img/words/mothers-day.webp");
  // A picture that shows one meaning is hidden on cards with another meaning (senses.json).
  assert.ok(url("ruler", "A flat strip used to measure length and draw straight lines."));
  assert.equal(url("ruler", "A person who governs."), "");
  assert.ok(url("ruler", "자"));
  assert.equal(url("ruler", "통치자, 지배자"), "");
  assert.equal(url("patient", "참을성 있는, 환자"), "");
  assert.ok(url("patient", "환자"));
  assert.equal(url("bill", "A paper that shows how much you have to pay."), "");
  // Without a definition (or for a word with one meaning) the picture is used as before.
  assert.ok(url("ruler"));
  assert.ok(url("apron", "Anything at all"));
});
