import crypto from "crypto";
const payload = `adm1.admin.${Date.now() + 3600e3}`; const sig = crypto.createHmac("sha256", "localtestsecret123").update(payload).digest("hex");
const H = { cookie: "ywp_session=" + encodeURIComponent(`${payload}.${sig}`), "content-type": "application/json" };
const r = await fetch("http://127.0.0.1:8787/api/admin/koala/grant", { method: "POST", headers: H, body: JSON.stringify({ userId: process.argv[2], amount: Number(process.argv[3]), note: "promo video recording (local)" }) });
console.log(r.status, await r.text());
