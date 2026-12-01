import { chromium } from "/home/user/EnglishWordsPractice/.claude/skills/browser-test/node_modules/playwright-core/index.mjs";
const b = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
const p = await b.newPage({ viewport: { width: 1200, height: 1600 } });
await p.goto("file://" + process.argv[2]); await p.screenshot({ path: process.argv[3], type: "jpeg", quality: 90 }); await b.close();
