// Public NAPLAN search pages: sample questions are sound, are not taken from the question bank, and the built pages are complete.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { NAPLAN_YEARS, SAMPLES } from "../scripts/naplan-pages.mjs";
import { getBank } from "../worker/naplan/bank.js";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const page = (slug) => fs.readFileSync(path.join(ROOT, "public", `${slug}.html`), "utf8");

test("P1 every sample has four different choices, one right answer and a reason for each wrong one", () => {
  for (const y of NAPLAN_YEARS) {
    assert.deepEqual(SAMPLES[y].map((q) => q.area), ["Numeracy", "Language", "Reading"]);
    for (const q of SAMPLES[y]) {
      assert.equal(new Set(q.options.map((o) => o[0])).size, 4, q.stem);
      assert.equal(q.options.filter((o) => !o[1]).length, 1, q.stem);
      assert.ok(q.explain.length > 20);
    }
  }
});

test("P2 no sample question is in the question bank (its answer would be public)", () => {
  const bank = getBank().items;
  const texts = new Set(bank.map((i) => norm(i.passage && i.passage.text)).filter(Boolean));
  // general instructions ("Which sentence is punctuated correctly?") may repeat: compare the choices too
  const keys = new Set(bank.map((i) => norm(i.stem) + "|" + (i.options || []).map((o) => norm(o.text)).sort().join("|")));
  for (const q of Object.values(SAMPLES).flat()) {
    assert.ok(!keys.has(norm(q.stem) + "|" + q.options.map((o) => norm(o[0])).sort().join("|")), q.stem);
    if (q.text) assert.ok(!texts.has(norm(q.text)), q.text);
  }
});

test("P3 the pages are built, link into the app and are in the sitemap", () => {
  const map = fs.readFileSync(path.join(ROOT, "public/sitemap.xml"), "utf8");
  for (const slug of ["naplan-practice", ...NAPLAN_YEARS.map((y) => `naplan-year-${y}`)]) {
    const html = page(slug);
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, slug);
    assert.ok(html.includes(`<link rel="canonical" href="https://koalastudymate.com/${slug}" />`), slug);
    assert.ok(html.includes("Not affiliated with, endorsed by or operated by ACARA"), slug);
    assert.ok(map.includes(`<loc>https://koalastudymate.com/${slug}</loc>`), slug);
    assert.ok(!/undefined|NaN/.test(html), slug);
  }
  for (const y of NAPLAN_YEARS) assert.ok(page(`naplan-year-${y}`).includes(`href="/?naplan=${y}"`));
  assert.ok(page("learn").includes('href="/naplan-practice"'));
});
