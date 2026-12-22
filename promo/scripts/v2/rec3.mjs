// Full-screen 9:16 recording of the photo → words → flashcards → quiz → spelling flow (paid account, local server).
import { chromium } from "/home/user/EnglishWordsPractice/.claude/skills/browser-test/node_modules/playwright-core/index.mjs";
import crypto from "crypto"; import fs from "fs"; import { execSync } from "child_process";
import { installMocks } from "./mocks.mjs";
const BASE = "http://127.0.0.1:8787", OUT = process.argv[2], PHOTO = process.argv[3], ROLE = process.argv[4] || "paid";
const W = 390, H = 693, DSF = 1080 / 390;
fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium", args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: DSF, hasTouch: false });
const U = { admin: "adm1", paid: "paid1" };
const payload = `${U[ROLE]}.${ROLE}.${Date.now() + 6 * 3600e3}`; const sig = crypto.createHmac("sha256", "localtestsecret123").update(payload).digest("hex");
await ctx.addCookies([{ name: "ywp_session", value: encodeURIComponent(`${payload}.${sig}`), url: BASE }]);
await ctx.addInitScript(() => { try { localStorage.setItem("ywp_levels_v1", JSON.stringify({ en: "elem_low", ko: "elem_low" })); localStorage.setItem("ywp_intro_done", "1"); localStorage.setItem("ywp_scope_v1", "mine"); } catch (e) {} });
await installMocks(ctx);
// promo only: hide the house app's short-lived placement warnings while a drag is still in progress
await ctx.addInitScript(() => {
  const bad = /^(It goes outside the room|Put it inside a room|It overlaps something else)$/;
  const hide = () => document.querySelectorAll("div,span,p").forEach((el) => { if (el.childElementCount === 0 && bad.test((el.textContent || "").trim())) { const box = el.closest("[class]") || el; box.style.visibility = "hidden"; } });
  new MutationObserver(hide).observe(document, { childList: true, subtree: true, characterData: true });
});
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
// ---- 5a. wardrobe: buy + wear with coins ----
await go("koala"); await p.waitForTimeout(2500);
if (!process.env.SKIPW) {
console.log("coins", await p.evaluate(() => document.body.innerText.match(/(\d+)\s*coins?/i)?.[0]));
await start("wardrobe");
await p.waitForTimeout(800);
async function wear(id) {
  const slot = id.split(":")[0];
  if (!(await p.$(`[data-wear="${id}"]`))) {
    const lab = { face: "Face", neck: "Neck", hat: "Head" }[slot];
    const chip = p.locator("button:visible", { hasText: new RegExp("^\\W*" + lab + "$") }).first();
    if (await chip.count()) await tap(chip, { after: 700 });
  }
  const card = p.locator(`[data-wear="${id}"]`);
  await tap(card, { after: 900 });
  const lab = await p.evaluate(() => document.querySelector("[data-primary]")?.textContent.trim() || "");
  if (/Buy/i.test(lab)) { await tap("[data-primary]", { after: 1100 }); mark("bought"); await tap(card, { after: 900 }); }
  if (/Wear/i.test(await p.evaluate(() => document.querySelector("[data-primary]")?.textContent.trim() || ""))) { await tap("[data-primary]", { after: 600 }); }
  await p.evaluate(() => window.scrollTo({ top: 0, behavior: "smooth" })); await p.waitForTimeout(1300);
}
await wear("hat:bluecap"); mark("worn1");
await end();
}

// ---- 5b. Koala House: decorate the room ----
await p.evaluate(() => document.querySelector('[data-koala-tab="room"]')?.click()); await p.waitForTimeout(2500);
await start("house");
await p.waitForTimeout(500);
await tap("[data-house-open]", { after: 7000 }); mark("open");
const f = p.frames().find((x) => x.url().includes("/house/"));
const box = async (open) => { const isOpen = await f.locator(".kh-item:visible").count(); if (!!isOpen !== open) await tap(f.locator(".kh-handle"), { after: 900 }); };
const closePop = async () => { const x = f.locator("button:visible", { hasText: /^[✕×]$/ }); if (await x.count()) await tap(x.first(), { after: 400 }); };
async function place(name, tx, ty) {
  await closePop(); await box(true);
  const ok = f.locator(".coach-ok:visible"); if (await ok.count()) await tap(ok, { after: 400 });
  const it = f.locator(".kh-item", { hasText: name }).first();
  if (!(await it.count())) { console.log("missing item", name); return; }
  await it.scrollIntoViewIfNeeded(); const bb = await it.boundingBox(); const x = bb.x + bb.width / 2, y = bb.y + bb.height / 2;
  seg.taps.push({ t: now(), x: x * DSF, y: y * DSF, drag: [tx * DSF, ty * DSF] });
  await p.mouse.move(x, y); await p.mouse.down(); await p.waitForTimeout(150);
  // jump straight over the yard into the room, then settle (no "outside the room" warning on the way)
  await p.mouse.move(tx, ty + 12, { steps: 2 }); await p.mouse.move(tx, ty, { steps: 8 }); await p.waitForTimeout(200); await p.mouse.up(); await p.waitForTimeout(900);
}
// reset from earlier takes: everything back into the box
await box(true);
const er = f.locator(".kh-item, button", { hasText: "Empty a room" }).first();
if (await er.count()) { await er.click(); await p.waitForTimeout(700);
  const lr = f.locator("button", { hasText: "Living room" }).first();
  if (await lr.count()) { await lr.click(); await p.waitForTimeout(700); const y = f.locator("button", { hasText: "Put them away" }).first(); if (await y.count()) await y.click(); }
  else { const x = f.locator("button:visible", { hasText: /^[✕×]$/ }); if (await x.count()) await x.first().click(); }
  await p.waitForTimeout(1200); }
await closePop(); await box(false);
mark("empty"); await p.waitForTimeout(1200);
await place("Round rug", 200, 385); mark("p1");
await place("Sofa", 135, 330); mark("p2");
await place("Bookcase", 270, 315); mark("p3");
await place("Big plant", 320, 395); mark("p4");
await place("Floor lamp", 75, 385); mark("p5");
await closePop(); await box(false); await closePop();
await p.keyboard.press("Escape"); await p.waitForTimeout(300);
const pop = f.locator("button:visible", { hasText: "Clear away" });
if (await pop.count()) { const bb = await pop.boundingBox(); await p.mouse.click(bb.x + bb.width + 30, bb.y + bb.height / 2); await p.waitForTimeout(500); }
console.log("popup still", await f.locator("button:visible", { hasText: "Clear away" }).count());
mark("done"); await p.waitForTimeout(2500);
await end();
await b.close();
