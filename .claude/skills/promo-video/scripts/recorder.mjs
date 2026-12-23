// Films the real app on the LOCAL server at 390x693 (= 1080x1920) and writes down where and when every tap lands.
// The API calls that need keys (photo reading, dictionary) are answered by promo/scripts/v2/mocks.mjs.
import crypto from "crypto"; import fs from "fs"; import path from "path"; import { createRequire } from "module"; import { execFileSync } from "child_process";
import { ROOT, PROMO } from "./storyboard.mjs";
import { installMocks } from "../../../../promo/scripts/v2/mocks.mjs";
export const BASE = "http://127.0.0.1:8787"; // never the real site: do not make this configurable
const SECRET = "localtestsecret123", W = 390, H = 693, DSF = 1080 / W;
const cookie = (id, role) => { const p = `${id}.${role}.${Date.now() + 6 * 3600e3}`; return encodeURIComponent(`${p}.${crypto.createHmac("sha256", SECRET).update(p).digest("hex")}`); };
const USERS = { admin: "adm1", paid: "paid1", free: "free1" };
export async function api(method, url, body) { // local admin calls (coins, 3D house switch)
  const r = await fetch(BASE + "/api" + url, { method, headers: { cookie: `ywp_session=${cookie("adm1", "admin")}`, "content-type": "application/json" }, body: body && JSON.stringify(body) });
  if (!r.ok) throw new Error(`${url} ${r.status} ${(await r.text()).slice(0, 200)}`); return r.json();
}

export async function openApp({ role = "paid", out, lang = "en" }) {
  const { chromium } = createRequire(path.join(ROOT, ".claude/skills/browser-test/package.json"))("playwright-core");
  const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium", args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] });
  const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: DSF });
  await ctx.addCookies([{ name: "ywp_session", value: cookie(USERS[role], role), url: BASE }]);
  await ctx.addInitScript((lang) => { try { localStorage.setItem("ywp_levels_v1", JSON.stringify({ en: "elem_low", ko: "elem_low" })); localStorage.setItem("ywp_intro_done", "1"); localStorage.setItem("ywp_scope_v1", "mine"); localStorage.setItem("ywp_lang_v1", lang); } catch (e) {} }, lang);
  await installMocks(ctx);
  // filming only: hide the house app's short-lived placement warnings while a drag is still in progress
  await ctx.addInitScript(() => {
    const bad = /^(It goes outside the room|Put it inside a room|It overlaps something else)$/;
    const hide = () => document.querySelectorAll("div,span,p").forEach((el) => { if (el.childElementCount === 0 && bad.test((el.textContent || "").trim())) (el.closest("[class]") || el).style.visibility = "hidden"; });
    new MutationObserver(hide).observe(document, { childList: true, subtree: true, characterData: true });
  });
  const p = await ctx.newPage(); p.on("pageerror", (e) => console.log("PAGE ERROR", e.message));
  const cdp = await ctx.newCDPSession(p); let seg = null;
  cdp.on("Page.screencastFrame", (f) => {
    cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {}); if (!seg) return;
    const file = path.join(seg.dir, `${String(seg.frames.length).padStart(5, "0")}.jpg`);
    fs.writeFileSync(file, Buffer.from(f.data, "base64")); seg.frames.push({ file, t: Date.now() });
  });
  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: 1080, maxHeight: 1920 });
  const nudge = (n) => p.evaluate((n) => { document.body.style.outline = `${n}px solid transparent`; }, n); // forces a fresh frame
  const now = () => (Date.now() - seg.t0) / 1000;
  const r = {
    p, ctx, close: () => b.close(), wait: (ms) => p.waitForTimeout(ms),
    async start(name) {
      const dir = path.join(out, `frames-${name}`); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
      seg = { name, dir, frames: [], t0: Date.now(), taps: [], marks: {} }; await nudge(0.01); await r.wait(150);
    },
    mark: (k) => { seg.marks[k] = now(); },
    // Every press goes through tap()/drag(): that is what puts the cursor ring in the video.
    async tap(sel, after = 900) {
      const el = typeof sel === "string" ? p.locator(sel).first() : sel; await el.scrollIntoViewIfNeeded().catch(() => {});
      const bb = await el.boundingBox(); if (!bb) throw new Error("cannot see " + sel);
      const x = bb.x + bb.width / 2, y = bb.y + bb.height / 2; seg?.taps.push({ t: now(), x: x * DSF, y: y * DSF });
      await p.mouse.click(x, y); await r.wait(after);
    },
    async drag(el, tx, ty) {
      await el.scrollIntoViewIfNeeded(); const bb = await el.boundingBox(); const x = bb.x + bb.width / 2, y = bb.y + bb.height / 2;
      seg.taps.push({ t: now(), x: x * DSF, y: y * DSF, drag: [tx * DSF, ty * DSF] });
      await p.mouse.move(x, y); await p.mouse.down(); await r.wait(150);
      await p.mouse.move(tx, ty + 12, { steps: 2 }); await p.mouse.move(tx, ty, { steps: 8 }); await r.wait(200); await p.mouse.up(); await r.wait(900);
    },
    async view(v) { await p.evaluate((v) => document.querySelector(`.tab-btn[data-view="${v}"]`).click(), v); await r.wait(1500); await p.evaluate(() => window.scrollTo(0, 0)); await r.wait(300); },
    async end() {
      await nudge(0.02); await r.wait(250); const s = seg, tEnd = Date.now(); seg = null;
      if (!s.frames.length) throw new Error(`no frames filmed for ${s.name}`);
      const list = s.frames.map((f, i) => `file '${f.file}'\nduration ${Math.max(0.001, ((s.frames[i + 1]?.t ?? tEnd) - (i ? f.t : s.t0)) / 1000).toFixed(3)}\n`).join("") + `file '${s.frames.at(-1).file}'\n`;
      fs.writeFileSync(path.join(s.dir, "list.txt"), list);
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", path.join(s.dir, "list.txt"), "-vf", "fps=30,scale=1080:1920,format=yuv420p", "-c:v", "libx264", "-crf", "15", "-preset", "medium", path.join(out, `${s.name}.mp4`)]);
      fs.writeFileSync(path.join(out, `${s.name}.json`), JSON.stringify({ duration: (tEnd - s.t0) / 1000, taps: s.taps, marks: s.marks }, null, 1));
      fs.rmSync(s.dir, { recursive: true, force: true }); console.log(`filmed ${s.name} ${((tEnd - s.t0) / 1000).toFixed(1)}s, ${s.taps.length} taps, marks ${JSON.stringify(s.marks)}`);
    },
  };
  await p.goto(BASE + "/"); await r.wait(3000); return r;
}
export const PHOTO = path.join(PROMO, "public/img/homework.jpg");
