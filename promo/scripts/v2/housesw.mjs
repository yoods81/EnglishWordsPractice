import crypto from "crypto";
const payload = `adm1.admin.${Date.now() + 3600e3}`; const sig = crypto.createHmac("sha256", "localtestsecret123").update(payload).digest("hex");
const H = { cookie: "ywp_session=" + encodeURIComponent(`${payload}.${sig}`), "content-type": "application/json" };
const B = "http://127.0.0.1:8787/api";
const st = await (await fetch(B + "/admin/config", { headers: H })).json();
const base = Math.max(st.live?.version || 0, st.draft?.version || 0);
console.log("current HOUSE3D", st.live?.switches?.HOUSE3D, "MOVE", st.live?.switches?.MOVE, "base", base);
if (process.argv[2]) {
  const r = await fetch(B + "/admin/config/switches", { method: "POST", headers: H, body: JSON.stringify({ base, switches: { HOUSE3D: process.argv[2] } }) });
  console.log(r.status, (await r.text()).slice(0, 150));
}
