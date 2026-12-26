// node record.mjs extract,flash,quiz,spell [--coins 100] [--install]     films scenes from the local app into promo/out/rec
// Add a new scene: write a function below (one start()…end() per clip), press things only with tap()/drag(), mark() the moments.
import fs from "fs"; import path from "path";
import { OUT, PROMO, PUB, ROOT } from "./storyboard.mjs";
import { BASE, PHOTO, api, openApp } from "./recorder.mjs";
import { DICT, WORDS } from "../../../../promo/scripts/v2/mocks.mjs";
const install = process.argv.includes("--install"), names = (process.argv[2] || "").split(",");
const coins = Number(process.argv[process.argv.indexOf("--coins") + 1]) * process.argv.includes("--coins"); // extra coins for the test account
const dir = path.join(OUT, "rec"); fs.mkdirSync(dir, { recursive: true });
const DEMO = [...new Set([...WORDS, ...Object.keys(DICT)])];
const needWords = async (r) => { if (!(await r.p.evaluate((ws) => customWords.some((w) => ws.includes(w.word)), WORDS))) throw new Error("the demo words are not in this account yet: film `extract` first"); };

const SCENES = {
  // photo → words found → added
  async extract(r) {
    await r.p.evaluate((ws) => { for (let i = customWords.length - 1; i >= 0; i--) if (ws.includes(customWords[i].word)) customWords.splice(i, 1); saveCustomWords(); }, DEMO);
    await r.view("addword"); await r.start("extract"); await r.wait(700);
    await r.tap("#ocr-choose-btn", 0); // the phone's own picker can't be filmed: the file is handed over right after the press
    await r.p.keyboard.press("Escape"); await r.p.setInputFiles("#ocr-file-input", PHOTO); r.mark("chosen"); await r.wait(1000);
    await r.tap("#ocr-dropzone-anim", 200); r.mark("extract");
    await r.p.waitForSelector("#ocr-review:not([hidden])", { timeout: 20000 }); r.mark("found"); await r.wait(400);
    await r.p.evaluate(() => window.scrollTo({ top: document.querySelector("#ocr-review").getBoundingClientRect().top + scrollY - 70, behavior: "smooth" })); await r.wait(1300);
    await r.tap("#ocr-select-all-btn", 1000); r.mark("selected");
    await r.tap("#ocr-add-btn", 300); r.mark("adding");
    await r.p.waitForFunction(() => document.querySelector("#ocr-review")?.hidden, null, { timeout: 30000 }); r.mark("added"); await r.wait(600);
    await r.p.evaluate(() => { const h = [...document.querySelectorAll("h3, h2, summary")].find((x) => /My added words/i.test(x.textContent)); if (h) window.scrollTo({ top: h.getBoundingClientRect().top + scrollY - 20, behavior: "smooth" }); });
    r.mark("list"); await r.wait(2500); await r.end();
  },
  async flash(r, name = "flash") {
    await needWords(r); await r.view("flashcards"); await r.start(name); await r.wait(600);
    await r.tap("#flash-start-btn", 1500); r.mark("card1"); await r.tap("#flash-speak", 1300); r.mark("speak");
    await r.tap("#flashcard", 2600); r.mark("flipped"); await r.tap("#flash-next", 1200); r.mark("card2");
    await r.tap("#flashcard", 2000); r.mark("flipped2"); await r.end();
  },
  // the same as flash, without "earns Coins" in the tip under the card (owner's rule: no coins in promos). Use this one in new videos.
  async flash2(r) {
    await r.p.evaluate(() => { const el = document.querySelector("#flash-info-note"), cut = () => { const s = el.textContent.split(" · ")[0]; if (el.textContent !== s) el.textContent = s; }; cut(); new MutationObserver(cut).observe(el, { childList: true, characterData: true, subtree: true }); });
    await SCENES.flash(r, "flash2");
  },
  // every answer right, to the result page
  async quiz(r) {
    await needWords(r); await r.view("quiz"); await r.p.evaluate(() => document.querySelector('#quiz-round-seg [data-round="10"]')?.click());
    await r.start("quiz"); await r.wait(600); await r.tap("#quiz-start-btn", 1400); r.mark("q1");
    for (let n = 0; n < 12 && await r.p.evaluate(() => quizPhase === "play" && quizIndex < quizQuestions.length); n++) {
      const i = await r.p.evaluate(() => { const q = quizCurrent(); return q.options.indexOf(q.answer); });
      const btn = r.p.locator("#quiz-options .option-btn").nth(i); if (!(await btn.count())) break;
      await r.tap(btn, n ? (n < 2 ? 1300 : 500) : 1300); if (!n) r.mark("a1");
      if (await r.p.locator("#quiz-next").isVisible().catch(() => false)) await r.tap("#quiz-next", n ? 350 : 900);
    }
    r.mark("result"); await r.wait(3000); await r.end();
  },
  async spell(r) {
    await needWords(r); await r.view("spelling"); await r.p.evaluate(() => document.querySelector('#spelling-round-seg [data-round="10"]')?.click());
    await r.start("spell"); await r.wait(500); await r.tap("#spelling-start-btn", 1500); r.mark("s1");
    const word = await r.p.evaluate(() => spellingDeck[spellingIndex].word); await r.p.focus("#spelling-input"); r.mark("typing");
    await r.p.keyboard.type(word, { delay: 170 }); await r.wait(300); await r.tap("#spelling-check", 2200); r.mark("checked"); await r.end();
  },
  // one real NAPLAN-style question: read it, answer it, open the picture explanation
  async naplan(r) {
    const ID = "num-y3-data-003", [year, strand] = [3, "data"];
    const bank = JSON.parse(fs.readFileSync(path.join(ROOT, `worker/naplan/items/numeracy-y${year}.json`), "utf8")); const item = (bank.items || bank).find((x) => x.id === ID);
    // the server picks the round; only the order is changed so that this question comes first
    await r.ctx.route("**/api/naplan/practice/start", async (route) => {
      const res = await route.fetch(), d = await res.json(); const i = (d.items || []).findIndex((x) => x.id === ID);
      if (i < 0) throw new Error(`${ID} was not in the round (already answered today?)`); d.items.unshift(...d.items.splice(i, 1)); await route.fulfill({ response: res, json: d });
    });
    // parents see this: the coin line under the explanation is left out (owner's rule: no coins in promos)
    await r.ctx.route("**/api/naplan/practice/answer", async (route) => { const res = await route.fetch(), d = await res.json(); delete d.coins; await route.fulfill({ response: res, json: d }); });
    await r.p.evaluate(([y, s]) => { progress.naplanYear = y; (progress.naplanExamples = progress.naplanExamples || {})[`${y}:numeracy:${s}`] = 1; (progress.naplanPrefs = progress.naplanPrefs || {}).level = "yearlevel"; saveProgress(); }, [year, strand]);
    await r.view("naplan"); await r.start("naplan"); await r.wait(900);
    await r.tap('[data-nap-start="practice"][data-domain="numeracy"]', 1000); r.mark("start");
    await r.tap(`[data-np-strand="${strand}"]`, 600); await r.tap("[data-np-go]", 1500); r.mark("question"); await r.wait(500);
    await r.tap(`[data-np-opt="${item.answer}"]`, 600); await r.tap("[data-np-check]", 300); r.mark("answered"); await r.wait(3500); await r.end();
  },
  // buy a cap with coins and wear it
  async wardrobe(r) {
    await r.view("koala"); await r.wait(2500); await r.start("wardrobe"); await r.wait(800);
    const card = r.p.locator('[data-wear="hat:bluecap"]'), label = () => r.p.evaluate(() => document.querySelector("[data-primary]")?.textContent.trim() || "");
    await r.tap(card);
    if (/Buy/i.test(await label())) { await r.tap("[data-primary]", 1100); r.mark("bought"); await r.tap(card); }
    if (/Wear/i.test(await label())) await r.tap("[data-primary]", 600);
    await r.p.evaluate(() => window.scrollTo({ top: 0, behavior: "smooth" })); await r.wait(1300); r.mark("worn1"); await r.end();
  },
  // five pieces of furniture dragged into an empty room
  async house(r) {
    await r.view("koala"); await r.wait(1500); await r.p.evaluate(() => document.querySelector('[data-koala-tab="room"]')?.click()); await r.wait(2500);
    await r.start("house"); await r.wait(500); await r.tap("[data-house-open]", 7000); r.mark("open");
    const f = r.p.frames().find((x) => x.url().includes("/house/")); if (!f) throw new Error("the house did not open");
    const box = async (open) => { if (!!(await f.locator(".kh-item:visible").count()) !== open) await r.tap(f.locator(".kh-handle").first()); };
    const closePop = async () => { const x = f.locator("button:visible", { hasText: /^[✕×]$/ }); if (await x.count()) await r.tap(x.first(), 400); };
    await box(true);
    const empty = f.locator(".kh-item, button", { hasText: "Empty a room" }).first(); // clears what an earlier take left
    if (await empty.count()) {
      await empty.click(); await r.wait(700); const room = f.locator("button", { hasText: "Living room" }).first();
      if (await room.count() && await room.isEnabled()) { await room.click(); await r.wait(700); const y = f.locator("button", { hasText: "Put them away" }).first(); if (await y.count()) await y.click(); } else await closePop();
      await r.wait(1200);
    }
    await closePop(); await box(false); r.mark("empty"); await r.wait(1200);
    console.log(`coins on screen: ${(await f.locator("body").innerText()).match(/\d[\d,]*/)?.[0]} (small in the corner is fine; keep it the same in every scene)`);
    for (const [i, [name, x, y]] of [["Round rug", 200, 385], ["Sofa", 135, 330], ["Bookcase", 270, 315], ["Big plant", 320, 395], ["Floor lamp", 75, 385]].entries()) {
      await closePop(); await box(true); const ok = f.locator(".coach-ok:visible"); if (await ok.count()) await r.tap(ok, 400);
      const it = f.locator(".kh-item", { hasText: name }).first(); if (!(await it.count())) throw new Error(`no "${name}" in the furniture box`);
      await r.drag(it, x, y); r.mark(`p${i + 1}`);
    }
    await closePop(); await box(false); await closePop(); await r.p.keyboard.press("Escape"); await r.wait(300);
    r.mark("done"); await r.wait(2500); await r.end();
  },
};

const unknown = names.filter((n) => !SCENES[n]); if (unknown.length) { console.log(`usage: record.mjs <${Object.keys(SCENES).join(",")}> [--coins N] [--install]`); process.exit(1); }
if (!(await fetch(BASE + "/").catch(() => null))) { console.log("start the local server first: npx wrangler dev --port 8787"); process.exit(1); }
if (coins) await api("POST", "/admin/koala/grant", { userId: "paid1", amount: coins, note: "promo filming (local)" });
if (names.includes("house")) {
  const st = await api("GET", "/admin/config"); const base = Math.max(st.live?.version || 0, st.draft?.version || 0);
  if (st.live?.switches?.HOUSE3D !== "all") await api("POST", "/admin/config/switches", { base, switches: { HOUSE3D: "all" } });
}
const r = await openApp({ role: "paid", out: dir }); let failed = 0;
for (const n of names) await SCENES[n](r).catch((e) => { failed++; console.log(`${n} FAILED: ${e.message}`); });
await r.close();
if (install && !failed) for (const n of names) { // replaces the shared footage: every video that uses the clip changes
  fs.copyFileSync(path.join(dir, `${n}.mp4`), path.join(PUB, `clips30/${n}.mp4`)); fs.copyFileSync(path.join(dir, `${n}.json`), path.join(PUB, `clips30/${n}.json`));
  fs.copyFileSync(path.join(dir, `${n}.json`), path.join(PROMO, `src/data/${n}.json`)); console.log(`installed ${n}`);
}
process.exit(failed ? 1 : 0);
