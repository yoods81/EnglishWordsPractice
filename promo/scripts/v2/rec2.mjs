// Full-screen 9:16 recording of the photo → words → flashcards → quiz → spelling flow (paid account, local server).
import { chromium } from "/home/user/EnglishWordsPractice/.claude/skills/browser-test/node_modules/playwright-core/index.mjs";
import crypto from "crypto"; import fs from "fs"; import { execSync } from "child_process";
import { installMocks } from "./mocks.mjs";
const BASE = "http://127.0.0.1:8787", OUT = process.argv[2], PHOTO = process.argv[3], ROLE = process.argv[4] || "paid";
const W = 390, H = 693, DSF = 1080 / 390;
fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: DSF, hasTouch: false });
const U = { admin: "adm1", paid: "paid1" };
const payload = `${U[ROLE]}.${ROLE}.${Date.now() + 6 * 3600e3}`; const sig = crypto.createHmac("sha256", "localtestsecret123").update(payload).digest("hex");
await ctx.addCookies([{ name: "ywp_session", value: encodeURIComponent(`${payload}.${sig}`), url: BASE }]);
await ctx.addInitScript(() => { try { localStorage.setItem("ywp_levels_v1", JSON.stringify({ en: "elem_low", ko: "elem_low" })); localStorage.setItem("ywp_intro_done", "1"); localStorage.setItem("ywp_scope_v1", "mine"); } catch (e) {} });
await installMocks(ctx);
const p = await ctx.newPage(); p.on("pageerror", (e) => console.log("PAGEERR", e.message));
const cdp = await ctx.newCDPSession(p);
let seg = null;
cdp.on("Page.screencastFrame", (f) => {
  cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
  if (!seg) return;
  const file = `${seg.dir}/${String(seg.frames.length).padStart(5, "0")}.jpg`;
  fs.writeFileSync(file, Buffer.from(f.data, "base64")); seg.frames.push({ file, t: Date.now() });
});
await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: 1080, maxHeight: 1920 });
async function start(name) {
  const dir = `${OUT}/frames-${name}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  seg = { name, dir, frames: [], t0: Date.now(), taps: [], marks: {} };
  // force one fresh frame so the clip starts with the current screen
  await p.evaluate(() => { document.body.style.outline = "0.01px solid transparent"; }); await p.waitForTimeout(150);
}
const now = () => (Date.now() - seg.t0) / 1000;
const mark = (k) => { seg.marks[k] = now(); };
async function tap(sel, opts = {}) {
  const el = typeof sel === "string" ? p.locator(sel).first() : sel;
  await el.scrollIntoViewIfNeeded().catch(() => {});
  const bb = await el.boundingBox(); if (!bb) throw new Error("no box " + sel);
  const x = bb.x + bb.width / 2, y = bb.y + bb.height / 2;
  seg.taps.push({ t: now(), x: x * DSF, y: y * DSF });
  await p.mouse.click(x, y); await p.waitForTimeout(opts.after ?? 900);
}
async function end() {
  const s = seg; await p.evaluate(() => { document.body.style.outline = "0.02px solid transparent"; }); await p.waitForTimeout(250);
  const tEnd = Date.now(); seg = null;
  let list = "";
  s.frames.forEach((f, i) => { const next = i + 1 < s.frames.length ? s.frames[i + 1].t : tEnd; const st = i === 0 ? s.t0 : f.t; list += `file '${f.file}'\nduration ${Math.max(0.001, (next - st) / 1000).toFixed(3)}\n`; });
  list += `file '${s.frames[s.frames.length - 1].file}'\n`;
  fs.writeFileSync(`${s.dir}/list.txt`, list);
  execSync(`ffmpeg -y -loglevel error -f concat -safe 0 -i ${s.dir}/list.txt -vf "fps=30,scale=1080:1920,format=yuv420p" -c:v libx264 -crf 15 -preset medium ${OUT}/${s.name}.mp4`);
  fs.writeFileSync(`${OUT}/${s.name}.json`, JSON.stringify({ duration: (tEnd - s.t0) / 1000, taps: s.taps, marks: s.marks }, null, 1));
  fs.rmSync(s.dir, { recursive: true, force: true });
  console.log("seg", s.name, ((tEnd - s.t0) / 1000).toFixed(1) + "s", JSON.stringify(s.marks));
}
const go = async (v) => { await p.evaluate((v) => document.querySelector(`.tab-btn[data-view="${v}"]`).click(), v); await p.waitForTimeout(1500); await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(300); };

await p.goto(BASE + "/"); await p.waitForTimeout(3000);
const ONLY = process.env.ONLY || "";
if (!ONLY) {
// clean any earlier demo words from this local test account so the flow is fresh
await p.evaluate(() => { const ws = ["curious","shallow","burrow","nocturnal","sense","ancient","unusual","protect","habitat","creek","mammal","generation","underwater"]; if (typeof customWords !== "undefined") { for (let i = customWords.length - 1; i >= 0; i--) if (ws.includes(customWords[i].word)) customWords.splice(i, 1); saveCustomWords(); } });
}
await p.evaluate(() => localStorage.setItem("ywp_scope_v1", "mine"));

// ---- 1. photo → words ----
if (!ONLY) {
await go("addword");
await start("extract");
await p.waitForTimeout(700);
await tap("#ocr-choose-btn", { after: 0 }).catch(() => {});
// the native picker can't be filmed: the file is handed over right after the tap
await p.keyboard.press("Escape"); await p.setInputFiles("#ocr-file-input", PHOTO); mark("chosen"); await p.waitForTimeout(1000);
await tap("#ocr-dropzone-anim", { after: 200 }); mark("extract");
await p.waitForSelector("#ocr-review:not([hidden])", { timeout: 20000 }); mark("found");
await p.waitForTimeout(400);
await p.evaluate(() => { const r = document.querySelector("#ocr-review"); window.scrollTo({ top: r.getBoundingClientRect().top + scrollY - 70, behavior: "smooth" }); });
await p.waitForTimeout(1300);
await tap("#ocr-select-all-btn", { after: 1000 }); mark("selected");
await tap("#ocr-add-btn", { after: 300 }); mark("adding");
await p.waitForFunction(() => document.querySelector("#ocr-review")?.hidden, null, { timeout: 30000 }); mark("added");
await p.waitForTimeout(600);
const listSel = await p.evaluate(() => { const h = [...document.querySelectorAll("h3, h2, summary")].find((x) => /My added words/i.test(x.textContent)); if (!h) return false; window.scrollTo({ top: h.getBoundingClientRect().top + scrollY - 20, behavior: "smooth" }); return true; });
mark("list"); await p.waitForTimeout(2500);
await end();

}
// ---- 2. flashcards (My words) ----
await go("flashcards");
await start("flash");
await p.waitForTimeout(600);
await tap("#flash-start-btn", { after: 1500 }); mark("card1");
await tap("#flash-speak", { after: 1300 }); mark("speak");
await tap("#flashcard", { after: 2600 }); mark("flipped");
await tap("#flash-next", { after: 1200 }); mark("card2");
await tap("#flashcard", { after: 2000 }); mark("flipped2");
await end();

if (ONLY === "flash") { await b.close(); process.exit(0); }
// ---- 3. quiz (My words) ----
await go("quiz");
await p.evaluate(() => document.querySelector('#quiz-round-seg [data-round="10"]')?.click());
await start("quiz");
await p.waitForTimeout(600);
await tap("#quiz-start-btn", { after: 1400 }); mark("q1");
let n = 0;
while (await p.evaluate(() => typeof quizPhase !== "undefined" && quizPhase === "play" && quizIndex < quizQuestions.length)) {
  const idx = await p.evaluate(() => { const q = quizCurrent(); return q.options.indexOf(q.answer); });
  const btn = p.locator("#quiz-options .option-btn").nth(idx);
  if (!(await btn.count())) break;
  await tap(btn, { after: n < 2 ? 1300 : 500 }); n++;
  if (n === 1) mark("a1");
  if (await p.locator("#quiz-next").isVisible().catch(() => false)) await tap("#quiz-next", { after: n < 2 ? 900 : 350 });
  if (n > 12) break;
}
mark("result"); await p.waitForTimeout(3000);
await end();

// ---- 4. spelling (My words) ----
await go("spelling");
await p.evaluate(() => document.querySelector('#spelling-round-seg [data-round="10"]')?.click());
await start("spell");
await p.waitForTimeout(500);
await tap("#spelling-start-btn", { after: 1500 }); mark("s1");
const word = await p.evaluate(() => spellingDeck[spellingIndex].word);
await p.focus("#spelling-input"); mark("typing");
await p.keyboard.type(word, { delay: 170 });
await p.waitForTimeout(300);
await tap("#spelling-check", { after: 2200 }); mark("checked");
await end();

await b.close();
