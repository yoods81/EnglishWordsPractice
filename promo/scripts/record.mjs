import { chromium } from "/home/user/EnglishWordsPractice/.claude/skills/browser-test/node_modules/playwright-core/index.mjs";
import crypto from "crypto"; import fs from "fs"; import { execSync } from "child_process";
const BASE = "http://127.0.0.1:8787", OUT = process.argv[2], only = process.argv[3];
const W = 390, H = 844, DSF = 2;
async function ctxFor(role, name, initLevel = true) {
  const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium", headless: true });
  const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: DSF });
  if (role) {
    const U = { admin: "adm1", paid: "paid1", free: "free1" };
    const payload = `${U[role]}.${role}.${Date.now() + 6 * 3600e3}`;
    const sig = crypto.createHmac("sha256", "localtestsecret123").update(payload).digest("hex");
    await ctx.addCookies([{ name: "ywp_session", value: encodeURIComponent(`${payload}.${sig}`), url: BASE }]);
  }
  if (initLevel) await ctx.addInitScript(() => { try { localStorage.setItem("ywp_levels_v1", JSON.stringify({ en: "elem_low", ko: "elem_low" })); localStorage.setItem("ywp_intro_done", "1"); } catch (e) {} });
  const p = await ctx.newPage();
  p.on("pageerror", (e) => console.log(name, "PAGEERR", e.message));
  const dir = OUT + "/frames-" + name; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const cdp = await ctx.newCDPSession(p); const frames = [];
  cdp.on("Page.screencastFrame", async (f) => {
    const i = frames.length; const file = `${dir}/${String(i).padStart(5, "0")}.jpg`;
    fs.writeFileSync(file, Buffer.from(f.data, "base64")); frames.push({ file, t: Date.now() });
    cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
  });
  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: W * DSF, maxHeight: H * DSF });
  const t0 = Date.now();
  return { b, ctx, p, t0, cdp, frames, dir };
}
async function finish({ b, ctx, p, t0, cdp, frames, dir }, name, marks) {
  await cdp.send("Page.stopScreencast").catch(() => {}); const tEnd = Date.now();
  await ctx.close(); await b.close();
  // concat list with per-frame durations, timeline starts at t0
  const fr = frames.filter((f) => f.t >= t0 - 2000);
  let list = ""; let prevT = t0;
  fr.forEach((f, i) => { const next = i + 1 < fr.length ? fr[i + 1].t : tEnd; const start = Math.max(f.t, t0); const d = Math.max(0.001, (next - start) / 1000); if (next > t0) list += `file '${f.file}'\nduration ${d.toFixed(3)}\n`; });
  list += `file '${fr[fr.length - 1].file}'\n`;
  fs.writeFileSync(`${dir}/list.txt`, list);
  execSync(`ffmpeg -y -loglevel error -f concat -safe 0 -i ${dir}/list.txt -vf "fps=30,scale=${W * DSF}:${H * DSF},format=yuv420p" -c:v libx264 -crf 16 -preset medium ${OUT}/${name}.mp4`);
  fs.writeFileSync(`${OUT}/${name}.json`, JSON.stringify(marks));
  console.log("done", name, marks);
}
const mark = (c, marks, k) => (marks[k] = (Date.now() - c.t0) / 1000);
const clips = {
  async taste() {
    const c = await ctxFor(null, "taste", false); const { p } = c; const m = {};
    await p.goto(BASE + "/"); await p.waitForTimeout(2500);
    await p.evaluate(() => document.querySelector("#intro-tiles").scrollIntoView({ block: "center" }));
    await p.waitForTimeout(1200); mark(c, m, "start");
    for (const ch of "friend") {
      await p.evaluate((ch) => [...document.querySelectorAll("#intro-tiles button")].find((x) => x.textContent === ch && !x.disabled).click(), ch);
      await p.waitForTimeout(450);
    }
    mark(c, m, "solved"); await p.waitForTimeout(2500); mark(c, m, "end");
    await finish(c, "taste", m);
  },
  async spelling() {
    const c = await ctxFor("paid", "spelling"); const { p } = c; const m = {};
    await p.goto(BASE + "/"); await p.waitForTimeout(2500);
    await p.evaluate(() => document.querySelector('.tab-btn[data-view="spelling"]').click()); await p.waitForTimeout(1500);
    mark(c, m, "start");
    await p.click("#spelling-start-btn"); await p.waitForTimeout(1800);
    const word = await p.evaluate(() => spellingDeck[spellingIndex].word);
    mark(c, m, "typing");
    await p.focus("#spelling-input"); await p.keyboard.type(word, { delay: 200 });
    await p.waitForTimeout(400); await p.click("#spelling-check"); mark(c, m, "checked");
    await p.waitForTimeout(3000); mark(c, m, "end");
    m.word = word; await finish(c, "spelling", m);
  },
  async wardrobe() {
    const c = await ctxFor("admin", "wardrobe"); const { p } = c; const m = {};
    await p.goto(BASE + "/"); await p.waitForTimeout(2500);
    await p.evaluate(() => document.querySelector('.tab-btn[data-view="koala"]').click()); await p.waitForTimeout(3500);
    mark(c, m, "start");
    const items = await p.$$eval("[data-wear]", (els) => els.map((e) => e.getAttribute("data-wear")));
    m.items = items.slice(0, 12);
    await p.addStyleTag({ content: ".kh-admin-add-item{display:none!important}" });
    for (const id of ["hat:crown", "face:sunglasses", "neck:scarf"]) {
      if (!(await p.$(`[data-wear="${id}"]`))) {
        const lab = { face: "Face", neck: "Neck" }[id.split(":")[0]];
        await p.evaluate((lab) => { const b = [...document.querySelectorAll("button")].find((x) => x.offsetParent && x.textContent.trim() === lab); b && b.click(); }, lab);
        await p.waitForTimeout(600);
      }
      if (!(await p.$(`[data-wear="${id}"]`))) { console.log("missing", id); continue; }
      await p.evaluate((id) => { const el = document.querySelector(`[data-wear="${id}"]`); el.scrollIntoView({ block: "center" }); }, id);
      await p.waitForTimeout(500);
      // silently own it first (buy popup off-camera is not possible, so buy fast then close), then tap → Wear
      for (let tries = 0; tries < 3; tries++) {
        await p.evaluate((id) => document.querySelector(`[data-wear="${id}"]`).click(), id); await p.waitForTimeout(tries ? 700 : 900);
        const lab = await p.evaluate(() => document.querySelector("[data-primary]")?.textContent.trim() || "");
        if (/Wear/i.test(lab)) { await p.click("[data-primary]"); break; }
        if (/Buy/i.test(lab)) { await p.click("[data-primary]"); await p.waitForTimeout(500); }
        if (await p.$("[data-no]")) { await p.click("[data-no]").catch(() => {}); await p.waitForTimeout(300); }
        await p.keyboard.press("Escape").catch(() => {});
      }
      await p.waitForTimeout(400);
      await p.evaluate(() => window.scrollTo({ top: 0, behavior: "smooth" }));
      await p.waitForTimeout(1500);
    }
    mark(c, m, "end"); await p.waitForTimeout(1000);
    await finish(c, "wardrobe", m);
  },
  async typing() {
    const c = await ctxFor("paid", "typing"); const { p } = c; const m = {};
    await p.goto(BASE + "/"); await p.waitForTimeout(2500);
    await p.evaluate(() => document.querySelector('.tab-btn[data-view="typegame"]').click()); await p.waitForTimeout(2000);
    mark(c, m, "hub");
    const tiles = await p.$$eval("#tp-tiles [data-tp]", (els) => els.map((e) => e.getAttribute("data-tp")));
    m.tiles = tiles;
    await p.evaluate(() => document.querySelector('#tp-tiles [data-tp="sentence"]')?.click()); await p.waitForTimeout(2500);
    mark(c, m, "start");
    const text = await p.evaluate(() => document.querySelector("#tp-text")?.innerText || "");
    m.text = text;
    await p.focus("#tp-input", { timeout: 5000 }); await p.keyboard.type(text.replace(/\s+/g, " ").trim().slice(0, 60), { delay: 110 });
    mark(c, m, "end"); await p.waitForTimeout(1500);
    await finish(c, "typing", m);
  },
  async home() {
    const c = await ctxFor("paid", "home"); const { p } = c; const m = {};
    await p.goto(BASE + "/"); await p.waitForTimeout(3000); mark(c, m, "start");
    for (let i = 0; i < 40; i++) { await p.mouse.wheel(0, 30); await p.waitForTimeout(60); }
    await p.waitForTimeout(800); mark(c, m, "end");
    await finish(c, "home", m);
  },
};
for (const [k, f] of Object.entries(clips)) if (!only || only.split(",").includes(k)) await f().catch((e) => console.log(k, "ERR", e.message));
