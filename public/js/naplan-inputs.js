/* NAPLAN Prep — Phase 9 answer types and Reading texts, shared by Practice (naplan-practice.js) and Full Test (naplan-test.js).
   multi   : choose N answers (the question says how many) — value = [option ids]
   drag    : put the cards in order — tap a card to add it to the next slot, tap a placed card to take it back
             (tap-to-place works the same with touch, mouse and keyboard) — value = [option ids in the chosen order]
   hotspot : tap the word in the sentence — value = one option id
   Reading : the text sits above the question on phones (folds away) and beside it from 900px.
   Uses app.js globals: currentLang. */
(function () {
  "use strict";
  const L = (en, ko) => (typeof currentLang !== "undefined" && currentLang === "ko" ? ko : en);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/__([A-Za-z][^_]*?)__/g, "<u>$1</u>");
  const NEW = ["multi", "drag", "hotspot"];
  const arr = (v) => (Array.isArray(v) ? v : []);

  function hint(it) {
    if (it.type === "multi") return L(`Choose ${it.choose || 2} answers.`, `답을 ${it.choose || 2}개 고르세요.`);
    if (it.type === "drag") return L("Tap the cards in the right order. Tap a placed card to take it back.", "카드를 알맞은 순서대로 눌러요. 놓은 카드를 누르면 빠져요.");
    if (it.type === "hotspot") return L("Tap the word.", "단어를 눌러요.");
    return "";
  }

  // a = graded answer ({ answer, given }) when showing the result; then nothing can be changed
  function html(it, value, a) {
    const dis = a ? " disabled" : "";
    if (it.type === "multi") {
      const v = arr(a ? a.given : value), right = a ? arr(a.answer) : [];
      return `<p class="ni-how">${esc(hint(it))}</p><div class="np-opts ni-multi${it.options.some((o) => o.text.length > 24) ? " one-col" : ""}" role="group" aria-label="${esc(L("Answer choices", "보기"))}">${it.options.map((o, k) => {
        const on = v.includes(o.id);
        let cls = on ? " pick" : "";
        if (a) cls = right.includes(o.id) ? (on ? " ok" : " ok miss") : on ? " bad" : "";
        return `<button type="button" class="np-opt ni-check${cls}" role="checkbox" aria-checked="${on}" data-ni-opt="${esc(o.id)}"${dis}><b aria-hidden="true">${on ? "✓" : "ABCDEF"[k]}</b><span>${md(o.text)}</span></button>`;
      }).join("")}</div>`;
    }
    if (it.type === "drag") {
      const v = arr(a ? a.given : value), right = a ? arr(a.answer) : [];
      const byId = (id) => it.options.find((o) => o.id === id);
      // not answered: just the right order
      if (a && !v.length) return `<p class="ni-how">${esc(L("Right order:", "알맞은 순서:"))}</p><ol class="ni-right">${right.map((id) => `<li>${md((byId(id) || {}).text || "")}</li>`).join("")}</ol>`;
      const slots = it.options.map((_, k) => {
        const id = v[k], o = id && byId(id);
        const mark = a && o ? (right[k] === id ? " ok" : " bad") : "";
        return o
          ? `<button type="button" class="ni-slot full${mark}" data-ni-take="${esc(id)}"${dis} aria-label="${esc(L(`Place ${k + 1}: ${o.text}. Tap to take it back.`, `${k + 1}번째: ${o.text}. 누르면 빠져요.`))}"><span class="ni-n" aria-hidden="true">${k + 1}</span><span>${md(o.text)}</span></button>`
          : `<span class="ni-slot" aria-hidden="true"><span class="ni-n">${k + 1}</span></span>`;
      }).join("");
      const pool = it.options.filter((o) => !v.includes(o.id)).map((o) => `<button type="button" class="ni-card" data-ni-put="${esc(o.id)}"${dis}>${md(o.text)}</button>`).join("");
      const correct = a && !right.every((id, k) => v[k] === id)
        ? `<p class="ni-how">${esc(L("Right order:", "알맞은 순서:"))}</p><ol class="ni-right">${right.map((id) => `<li>${md((byId(id) || {}).text || "")}</li>`).join("")}</ol>` : "";
      return `${a ? "" : `<p class="ni-how">${esc(hint(it))}</p>`}<div class="ni-order" role="list" aria-label="${esc(L("Your order", "내가 정한 순서"))}">${slots}</div>
        ${pool ? `<div class="ni-pool" aria-label="${esc(L("Cards to place", "놓을 카드"))}">${pool}</div>` : ""}
        ${!a && v.length ? `<button type="button" class="ni-reset" data-ni-reset>↺ ${esc(L("Start again", "처음부터"))}</button>` : ""}${correct}`;
    }
    if (it.type === "hotspot") {
      const v = a ? a.given : value;
      return `<p class="ni-how">${esc(hint(it))}</p><p class="ni-hot" role="group" aria-label="${esc(L("Words in the sentence", "문장의 단어"))}">${it.options.map((o) => {
        let cls = v === o.id ? " pick" : "";
        if (a) cls = o.id === a.answer ? " ok" : o.id === v ? " bad" : "";
        return `<button type="button" class="ni-word${cls}" aria-pressed="${v === o.id}" data-ni-word="${esc(o.id)}"${dis}>${esc(o.text)}</button>`;
      }).join(" ")}</p>`;
    }
    return "";
  }

  // a click inside the answer area -> the new value, or undefined when the click was not ours
  function click(t, it, value) {
    if (it.type === "multi") {
      const b = t.closest("[data-ni-opt]"); if (!b) return undefined;
      const id = b.dataset.niOpt, v = arr(value).slice(), i = v.indexOf(id);
      if (i >= 0) v.splice(i, 1); else v.push(id);
      return v;
    }
    if (it.type === "drag") {
      if (t.closest("[data-ni-reset]")) return [];
      const put = t.closest("[data-ni-put]"); if (put) return arr(value).concat(put.dataset.niPut);
      const take = t.closest("[data-ni-take]"); if (take) return arr(value).filter((x) => x !== take.dataset.niTake);
      return undefined;
    }
    if (it.type === "hotspot") {
      const w = t.closest("[data-ni-word]"); if (!w) return undefined;
      return w.dataset.niWord;
    }
    return undefined;
  }
  // ready to check: multi has the asked number, drag has every card placed, hotspot has a word
  function ready(it, v) {
    if (it.type === "multi") return arr(v).length === (it.choose || 2);
    if (it.type === "drag") return arr(v).length === it.options.length;
    if (it.type === "hotspot") return typeof v === "string" && !!v;
    return false;
  }
  // text of an answer (result lines, mistakes notebook)
  function text(it, v) {
    const t = (id) => { const o = (it.options || []).find((x) => x.id === id); return o ? o.text : id; };
    if (it.type === "multi") return arr(v).map(t).join(" + ");
    if (it.type === "drag") return arr(v).map(t).join(" → ");
    if (it.type === "hotspot") return v ? t(v) : "";
    return String(v == null ? "" : v);
  }
  // Reading text: a folding card on phones (open), a side column from 900px (css). Same text again -> starts folded on phones.
  function passage(it, folded) {
    const p = it.passage; if (!p) return "";
    const paras = String(p.text).split(/\n\s*\n/).map((x) => `<p>${md(x).replace(/\n/g, "<br>")}</p>`).join("");
    return `<details class="ni-passage"${folded ? "" : " open"}><summary><span>📖 ${esc(p.title || L("Read the text", "글 읽기"))}</span><small>${esc(L("text", "지문"))}</small></summary><div class="ni-ptext">${paras}</div></details>`;
  }

  /* ---------- on-screen calculator (Year 7/9 Numeracy, calculator part only) ---------- */
  // keys: digits . + − × ÷ ( ) = C ⌫ — the sum is worked out here with normal order (× ÷ before + −), never eval
  function calc(expr) {
    const toks = String(expr).replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").match(/\d+(?:\.\d+)?|[-+*/()]/g) || [];
    let i = 0;
    const peek = () => toks[i], next = () => toks[i++];
    function factor() {
      const t = next();
      if (t === "-") return -factor();
      if (t === "(") { const v = sum(); if (next() !== ")") throw new Error("bracket"); return v; }
      if (t === undefined || !/^\d/.test(t)) throw new Error("bad");
      return parseFloat(t);
    }
    function product() { let v = factor(); while (peek() === "*" || peek() === "/") { const op = next(), r = factor(); v = op === "*" ? v * r : v / r; } return v; }
    function sum() { let v = product(); while (peek() === "+" || peek() === "-") { const op = next(), r = product(); v = op === "+" ? v + r : v - r; } return v; }
    const v = sum();
    if (i < toks.length || !isFinite(v)) throw new Error("bad");
    return Math.round(v * 1e10) / 1e10;
  }
  const KEYS = ["C", "(", ")", "⌫", "7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ".", "=", "+"];
  // the display shows a plain number (not a sum in progress or "Error"): it can go into the answer box
  const calcNumber = (state) => /^-?\d+(\.\d+)?$/.test(String((state && state.shown) || ""));
  // putTarget: id of the short-answer box — adds "Put in answer box" under the keys (short-answer questions only)
  function calcHtml(state, putTarget) {
    return `<div class="ni-calc" role="dialog" aria-label="${esc(L("Calculator", "계산기"))}">
      <div class="ni-calc-h"><b>🧮 ${esc(L("Calculator", "계산기"))}</b><button type="button" class="np-x" data-ni-calcclose aria-label="${esc(L("Close", "닫기"))}">✕</button></div>
      <output class="ni-calc-d" aria-live="polite">${esc(state.shown || "0")}</output>
      <div class="ni-calc-k">${KEYS.map((k) => `<button type="button" data-ni-key="${esc(k)}"${k === "=" ? ' class="eq"' : /[÷×−+()]/.test(k) ? ' class="op"' : ""}>${esc(k)}</button>`).join("")}</div>
      ${putTarget ? `<button type="button" class="ni-calc-put" data-ni-calcput="${esc(putTarget)}"${calcNumber(state) ? "" : " disabled"}>↓ ${esc(L("Put in answer box", "답 칸에 넣기"))}</button>` : ""}</div>`;
  }
  // after a key: show the new display and switch the put button on/off
  function calcSync(root, state) {
    const o = root.querySelector(".ni-calc-d"); if (o) o.textContent = state.shown;
    const b = root.querySelector("[data-ni-calcput]"); if (b) b.disabled = !calcNumber(state);
  }
  // put the display's number into the answer box; an input event lets the page save it like typing
  function calcPut(btn, state) {
    const inp = document.getElementById(btn.dataset.niCalcput);
    if (!inp || inp.disabled || !calcNumber(state)) return false;
    inp.value = String(state.shown);
    inp.dispatchEvent(new Event("input", { bubbles: true }));
    inp.classList.remove("ni-put"); void inp.offsetWidth; inp.classList.add("ni-put");
    return true;
  }
  // returns the new state, or undefined when the click was not a calculator key
  function calcKey(t, state) {
    const b = t.closest("[data-ni-key]"); if (!b) return undefined;
    const k = b.dataset.niKey, st = Object.assign({ expr: "", shown: "0" }, state);
    if (k === "C") return { expr: "", shown: "0" };
    if (k === "⌫") { const e = st.done ? "" : st.expr.slice(0, -1); return { expr: e, shown: e || "0" }; }
    if (k === "=") { try { const v = String(calc(st.expr)); return { expr: v, shown: v, done: true }; } catch (e) { return { expr: st.expr, shown: L("Error", "오류") }; } }
    const e = (st.done && /[\d.(]/.test(k) ? "" : st.expr) + k;
    return { expr: e.slice(0, 40), shown: e.slice(0, 40) };
  }

  window.NaplanInputs = { calc, calcHtml, calcKey, calcSync, calcPut, isNew: (it) => NEW.includes(it.type), html, click, ready, text, passage, hint };
})();
/* ± key next to Year 7/9 number answers: phone number keypads have no minus sign. Toggles a leading "-" and
   fires an input event so the page saves/handles it like typing. */
document.addEventListener("click", function (e) {
  const b = e.target.closest && e.target.closest("[data-ni-neg]"); if (!b) return;
  const inp = document.getElementById(b.dataset.niNeg); if (!inp || inp.disabled) return;
  const v = inp.value.trim();
  inp.value = /^[-−]/.test(v) ? v.replace(/^[-−]\s*/, "") : "-" + v;
  inp.dispatchEvent(new Event("input", { bubbles: true }));
  inp.focus({ preventScroll: true });
});

/* Reading on wide screens: the text sits beside the questions. It stays in view while scrolling (sticky) only when it is
   shorter than the window; a longer text simply makes the page longer (no scrollbar inside the text), and then the
   question column stays in view instead. */
(function () {
  let queued = false;
  function fit() {
    queued = false;
    const room = window.innerHeight - 24;
    document.querySelectorAll(".ni-rd").forEach((rd) => {
      const ps = rd.querySelector(":scope > .ni-passage"); if (!ps) return;
      const fits = ps.offsetHeight <= room;
      ps.classList.toggle("ni-stick", fits);
      // a long text: the question beside it stays in view instead, so it is still there after reading down the text
      for (const el of rd.children) if (el !== ps) el.classList.toggle("ni-stick", !fits && el.offsetHeight <= room);
    });
  }
  const later = () => { if (!queued) { queued = true; requestAnimationFrame(fit); } };
  window.addEventListener("resize", later);
  const start = () => new MutationObserver((ms) => { if (ms.some((m) => m.addedNodes.length)) later(); }).observe(document.body, { childList: true, subtree: true });
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  if (window.NaplanInputs) window.NaplanInputs.fitPassage = fit;
})();
