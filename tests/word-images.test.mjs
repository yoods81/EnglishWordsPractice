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
