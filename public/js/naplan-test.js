// NAPLAN Prep — Full Test player (Phase 5, design A + C — 2026-12-06).
// Intro (rules, Resume, last score) -> one timed sitting on the server clock -> parts that lock (spelling first in
// Conventions) -> submit (or time runs out) -> result: score, topics, weakest two topics with Practice links,
// every question with my answer and the picture explanation.
// Phones: Back · Flag · Next at the bottom and a question sheet that slides up from "12 / 46 ▾" (design A).
// Tablets and desktops: the question board stays on the right (design C).
// Answers save the moment they change; offline they wait on this device (ywp_nap_q_<attempt>) and go when the
// connection is back (the server keeps the newest by clientTs). The clock never stops, like the real test.
// Answers and explanations only arrive after the test ends (worker/naplan.js). Needs a signed-in account.
// Uses app.js globals: currentLang, currentUser, kidConfirm, openAuthOverlay, goToTab, showNotice; NaplanUI, NaplanHub.
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const box = $("nap-test"), hub = $("nap-hub"), practice = $("nap-play");
  if (!box || !hub || !window.NaplanHub || !window.NaplanUI) return;
  const U = window.NaplanUI;
  const L = (en, ko) => (currentLang === "ko" ? ko : en);
  // form titles are stored as "Test A" / "Test B"; the Korean screen says 시험지 A / 시험지 B
  const formTitle = (t) => (currentLang === "ko" ? String(t || "").replace(/^Test ([A-Z])$/, "시험지 $1") : String(t || ""));
  const esc = U.esc, md = U.md;
  const PART = { spelling: ["Spelling", "철자"], "grammar-punctuation": ["Grammar & punctuation", "문법·문장 부호"], main: ["Questions", "문제"], nocalc: ["No calculator", "계산기 없이"], calc: ["Calculator allowed", "계산기 사용"] };
  const partName = (id) => (PART[id] ? L(PART[id][0], PART[id][1]) : id);
  const domainName = (d) => (U.DOMAIN[d] ? L(U.DOMAIN[d][0], U.DOMAIN[d][1]) : d);
  const WIDE = () => matchMedia("(min-width: 768px)").matches;

  let T = null; // { year, domain, form, forms, st, flat, pos, ans:{}, endAt, timer, screen, sheet, warned:{}, res, filter, saving, offline }

  function paint(html) { box.innerHTML = html; U.flushFigs(); }
  function show(on) {
    box.hidden = !on; hub.hidden = on; if (on && practice) practice.hidden = true;
  }
  function setScreen(name) {
    T.screen = name;
    document.body.classList.toggle("nap-playing", name === "question");
    window.scrollTo(0, 0);
  }
  const fmt = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  const minsLeft = (ms) => Math.max(1, Math.floor(ms / 60000));

  /* ---------- intro ---------- */
  async function open(req) {
    T = { year: req.year, domain: req.domain, screen: "intro", ans: {}, warned: {} };
    show(true); setScreen("intro");
    if (!currentUser) return renderLogin();
    paint(`<div class="np">${backLink()}<div class="np-card"><p class="nt-loading">${esc(L("Loading…", "불러오는 중…"))}</p></div></div>`);
    try {
      const r = await U.api(`/naplan/forms?year=${T.year}&domain=${T.domain}&slot=${U.slot()}`);
      T.forms = r.forms || [];
    } catch (e) { T.forms = null; }
    renderIntro();
  }
  const backLink = () => `<button type="button" class="np-back" data-nt-hub>← ${esc(L("NAPLAN Prep", "NAPLAN 준비"))}</button>`;
  function renderLogin() {
    paint(`<div class="np">${backLink()}<div class="np-card nt-intro">
      <h2 class="nt-h">⏱️ ${esc(L("Full Test", "실전 시험"))}</h2>
      <p class="nt-p">${esc(L("Full Tests keep your answers and the clock on our server, so you can carry on from any device. Please log in or make a free account first.", "실전 시험은 답과 시간을 서버에 저장해서 어느 기기에서든 이어서 칠 수 있어요. 먼저 로그인하거나 무료로 가입해 주세요."))}</p>
      <button type="button" class="np-btn wide" data-nt-login>${esc(L("Log in", "로그인"))}</button>
      <button type="button" class="np-btn wide ghost nt-gap" data-nt-signup>${esc(L("Make a free account", "무료로 가입하기"))}</button>
    </div><p class="np-disc">${esc(U.DISCLAIMER())}</p></div>`);
  }
  function renderIntro(msg) {
    const forms = T.forms;
    if (forms === null) return paint(`<div class="np">${backLink()}<div class="np-card nt-intro"><p class="nt-p">${esc(L("Couldn't reach the server. Check the internet and try again.", "서버에 연결하지 못했어요. 인터넷을 확인하고 다시 해 보세요."))}</p><button type="button" class="np-btn wide" data-nt-retry>${esc(L("Try again", "다시 해 보기"))}</button></div></div>`);
    if (!forms.length) return paint(`<div class="np">${backLink()}<div class="np-card nt-intro"><h2 class="nt-h">⏱️ ${esc(L("Full Test", "실전 시험"))}</h2><p class="nt-p">${esc(L(`The Year ${T.year} ${domainName(T.domain)} test is still being checked. Please come back soon!`, `${T.year}학년 ${domainName(T.domain)} 실전 시험은 아직 검토 중이에요. 곧 다시 와 주세요!`))}</p></div></div>`);
    const f = T.form = forms.find((x) => x.id === (T.form && T.form.id)) || forms[0];
    const picker = forms.length > 1 ? `<div class="nt-forms" role="radiogroup">${forms.map((x) => `<button type="button" class="np-seg-btn${x.id === f.id ? " on" : ""}" role="radio" aria-checked="${x.id === f.id}" data-nt-form="${esc(x.id)}">${esc(formTitle(x.title))}</button>`).join("")}</div>` : "";
    const parts = f.parts.map((p, i) => `<li><b>${esc(partName(p.id))}</b> (${p.count})${p.audio ? ` — ${esc(L("listen with 🔊", "🔊로 듣고 풀어요"))}` : ""}${p.locksOnExit ? `. ${esc(L("When you finish it, it locks.", "끝내면 잠겨요."))}` : ""}</li>`).join("");
    const resume = f.open;
    paint(`<div class="np">${backLink()}<div class="np-card nt-intro">
      <h2 class="nt-h">${esc(L(`Year ${f.year} ${domainName(f.domain)}`, `${f.year}학년 ${domainName(f.domain)}`))} · ${esc(formTitle(f.title))}</h2>
      ${picker}
      <div class="nt-stats"><div><b>${f.minutes}</b>${esc(L("minutes", "분"))}</div><div><b>${f.itemCount}</b>${esc(L("questions", "문제"))}</div><div><b>${f.parts.length}</b>${esc(L(f.parts.length === 1 ? "part" : "parts", "파트"))}</div></div>
      <ol class="nt-rules">${f.parts.length > 1 ? parts : ""}</ol>
      <ul class="nt-rules nt-ul">
        <li>⏱ ${esc(L("The clock keeps going if you leave, like the real test.", "시험 중에 나가도 시간은 계속 흘러요. 실제 시험처럼요."))}</li>
        <li>💾 ${esc(L("Every answer saves straight away.", "답은 고르는 즉시 저장돼요."))}</li>
        <li>⚑ ${esc(L("Flag a question to come back to it.", "다시 볼 문제는 깃발을 꽂아 두세요."))}</li>
        <li>🔍 ${esc(L("Answers and explanations come after you submit.", "정답과 해설은 제출한 뒤에 나와요."))}</li>
      </ul>
      ${msg ? `<p class="np-msg" role="status">${esc(msg)}</p>` : ""}
      ${!resume && f.locked ? `<p class="np-msg" role="status">${esc(lockMsg(f.locked))}</p><button type="button" class="np-btn wide" data-rw-upgrade>${esc(L("See what Premium adds", "프리미엄 알아보기"))}</button>`
        : resume ? `<button type="button" class="np-btn wide" data-nt-start>${esc(L(`Resume test (${minsLeft(resume.remainingMs)} min left)`, `이어서 치기 (${minsLeft(resume.remainingMs)}분 남음)`))}</button>`
        : `<button type="button" class="np-btn wide" data-nt-start>${esc(L("Start test", "시험 시작"))}</button>`}
      ${f.last ? `<p class="nt-last">${esc(L(`Last time: ${f.last.score} / ${f.last.total}`, `지난번: ${f.last.score} / ${f.last.total}`))} · <button type="button" class="nt-link" data-nt-lastres="${esc(f.last.attemptId)}">${esc(L("See results", "결과 보기"))}</button></p>` : ""}
    </div><p class="np-disc">${esc(U.DISCLAIMER())}</p></div>`);
    const b = box.querySelector("[data-nt-start]"); if (b) b.focus({ preventScroll: true });
  }

  // Phase 6 tiers: free accounts sit Test A of each domain once; other tests and retakes are Premium
  function lockMsg(why) {
    return why === "retake"
      ? L("You've taken this test. Premium lets you take it again and try every other test too.", "이 시험은 이미 쳤어요. 프리미엄이면 다시 칠 수 있고 다른 시험도 모두 칠 수 있어요.")
      : L("This test is part of Premium. With a free account you can take Test A once.", "이 시험은 프리미엄용이에요. 무료 계정은 시험지 A를 한 번 칠 수 있어요.");
  }

  /* ---------- sitting ---------- */
  async function start() {
    if (T.busy) return; T.busy = true;
    try {
      const st = await U.api("/naplan/test/start", { formId: T.form.id, slot: U.slot() });
      T.busy = false;
      load(st, true);
    } catch (e) {
      T.busy = false;
      if (e.status === 403 && e.data && e.data.error === "premium_needed") { T.form.locked = e.data.reason; return renderIntro(); }
      renderIntro(e.status === 404 ? L("This test isn't open right now.", "이 시험은 지금 열려 있지 않아요.") : L("Couldn't start the test. Check the internet and try again.", "시험을 시작하지 못했어요. 인터넷을 확인하고 다시 해 보세요."));
    }
  }
  // st = /naplan/test/state. first: jump to the first unanswered question of the open part.
  function load(st, first) {
    if (st.closed) return showResult(T.st ? T.st.attemptId : null);
    T.st = st;
    T.endAt = performance.now() + st.remainingMs;
    T.warnings = (st.warnings || [10, 5]).map(Number);
    // server answers, then anything this device still holds (newer by clientTs) on top
    T.ans = {};
    for (const [id, a] of Object.entries(st.answers || {})) T.ans[id] = { answer: a.answer, flagged: !!a.flagged };
    const q = queue();
    for (const [id, b] of Object.entries(q)) T.ans[id] = { answer: b.answer === undefined ? (T.ans[id] || {}).answer : b.answer, flagged: !!b.flagged };
    T.flat = [];
    let n = 0;
    st.parts.forEach((p, pi) => { p.items.forEach((it, k) => T.flat.push({ it, pi, no: n + k + 1 })); n += p.count; });
    if (first || T.pos == null || T.pos >= T.flat.length) {
      const open = st.parts.findIndex((p) => p.reachable && !p.locked);
      const inPart = T.flat.filter((x) => x.pi === open);
      const blank = inPart.find((x) => !answered(x.it.id));
      T.pos = Math.max(0, T.flat.indexOf(blank || inPart[0] || T.flat[0]));
    }
    T.heard = T.heard || {};
    startClock();
    flush();
    renderQuestion();
  }
  const itemOf = (id) => { const x = T.flat.find((f) => f.it.id === id); return x ? x.it : null; };
  // multi / drag / hotspot count as answered only when complete (that is also when they are saved)
  const answered = (id) => {
    const a = T.ans[id]; if (!a || a.answer == null || a.answer === "") return false;
    const it = itemOf(id);
    return it && window.NaplanInputs && NaplanInputs.isNew(it) ? NaplanInputs.ready(it, a.answer) : true;
  };
  const flagged = (id) => !!(T.ans[id] && T.ans[id].flagged);
  const cur = () => T.flat[T.pos];
  const partItems = (pi) => T.flat.filter((x) => x.pi === pi);
  const remaining = () => (T.endAt ? T.endAt - performance.now() : 0);

  /* ---------- clock ---------- */
  function startClock() {
    stopClock();
    T.timer = setInterval(tick, 500);
    T.sync = setInterval(resync, 60000);
    tick();
  }
  function stopClock() { if (T && T.timer) clearInterval(T.timer); if (T && T.sync) clearInterval(T.sync); if (T) { T.timer = T.sync = null; } }
  function tick() {
    if (!T || !T.st) return;
    const ms = remaining();
    const el = $("nt-timer");
    if (el) {
      el.textContent = fmt(ms);
      el.classList.toggle("warn", ms <= T.warnings[0] * 60000 && ms > T.warnings[1] * 60000);
      el.classList.toggle("hot", ms <= T.warnings[1] * 60000);
    }
    for (const w of T.warnings) {
      if (ms <= w * 60000 && ms > 0 && !T.warned[w]) {
        T.warned[w] = true;
        // a warning that only arrives after the sitting is resumed later than that point is not shown
        if (ms > (w - 1) * 60000) toast(L(`${w} minutes left`, `${w}분 남았어요`));
      }
    }
    if (ms <= 0 && !T.ending) timeUp();
  }
  function toast(text) {
    const t = $("nt-toast"); if (!t) return;
    t.textContent = "⏰ " + text; t.hidden = false;
    clearTimeout(T.toastT); T.toastT = setTimeout(() => { const x = $("nt-toast"); if (x) x.hidden = true; }, 6000);
  }
  async function resync() {
    if (!T || !T.st || T.ending) return;
    try {
      const st = await U.api(`/naplan/test/state?attemptId=${encodeURIComponent(T.st.attemptId)}`);
      if (st.closed) return showResult(T.st.attemptId);
      T.endAt = performance.now() + st.remainingMs; // the server clock wins over this device
    } catch (e) { /* offline: keep counting here */ }
  }
  async function timeUp() {
    T.ending = true; stopClock();
    closeOverlays();
    paint(`<div class="np"><div class="np-card nt-intro" role="alert"><h2 class="nt-h">⏰ ${esc(L("Time's up!", "시간이 끝났어요!"))}</h2><p class="nt-p" id="nt-up-msg">${esc(L("Saving your answers…", "답을 저장하는 중…"))}</p></div></div>`);
    document.body.classList.remove("nap-playing");
    await submitNow(true);
  }

  /* ---------- saving (with an offline queue on this device) ---------- */
  const qKey = () => "ywp_nap_q_" + (T && T.st ? T.st.attemptId : "x");
  function queue() { try { return JSON.parse(localStorage.getItem(qKey()) || "{}") || {}; } catch (e) { return {}; } }
  function setQueue(q) { try { if (Object.keys(q).length) localStorage.setItem(qKey(), JSON.stringify(q)); else localStorage.removeItem(qKey()); } catch (e) { /* full: keep in memory only */ } }
  function save(id, withAnswer) {
    const a = T.ans[id] || {};
    const body = { attemptId: T.st.attemptId, itemId: id, flagged: !!a.flagged, clientTs: Date.now() };
    if (withAnswer) {
      const it = itemOf(id);
      const partial = it && window.NaplanInputs && NaplanInputs.isNew(it) && !NaplanInputs.ready(it, a.answer);
      body.answer = a.answer == null || a.answer === "" || partial ? null : a.answer;
    }
    const q = queue();
    // a flag-only change keeps an answer that is still waiting to go
    if (!withAnswer && q[id] && q[id].answer !== undefined) body.answer = q[id].answer;
    q[id] = body; setQueue(q);
    flush();
  }
  async function flush() {
    if (!T || !T.st || T.flushing) return;
    T.flushing = true;
    let q = queue(), ids = Object.keys(q), failed = false;
    if (ids.length) setSaveState("saving");
    for (const id of ids) {
      const body = q[id];
      try {
        await U.api("/naplan/test/answer", body);
        q = queue(); if (q[id] && q[id].clientTs === body.clientTs) { delete q[id]; setQueue(q); }
      } catch (e) {
        if (e.status && e.status !== 0 && e.status < 500 && e.status !== 429) { q = queue(); delete q[id]; setQueue(q); if (e.status === 409) { T.flushing = false; return showResult(T.st.attemptId); } continue; }
        failed = true; break;
      }
    }
    T.flushing = false;
    if (failed) { setSaveState("offline"); clearTimeout(T.retryT); T.retryT = setTimeout(flush, 8000); return false; }
    if (Object.keys(queue()).length) return flush();
    setSaveState("saved");
    return true;
  }
  function setSaveState(s) {
    T.saving = s;
    const el = $("nt-save"); if (!el) return;
    el.className = "nt-save " + s;
    el.textContent = s === "saving" ? L("Saving…", "저장 중…") : s === "offline" ? L("Offline — saved on this device", "인터넷 끊김 — 이 기기에 보관 중") : L("Saved ✓", "저장됨 ✓");
  }
  window.addEventListener("online", () => { if (T && T.st) flush(); });

  /* ---------- question screen ---------- */
  function counts(list) {
    const l = list || T.flat;
    return { answered: l.filter((x) => answered(x.it.id)).length, blank: l.filter((x) => !answered(x.it.id)).length, flagged: l.filter((x) => flagged(x.it.id)).length };
  }
  function board(compact) {
    const st = T.st;
    let off = 0;
    const parts = st.parts.map((p, pi) => {
      const head = st.parts.length > 1 ? `<p class="nt-parth"><span>${esc(L(`Part ${pi + 1}`, `파트 ${pi + 1}`))} · ${esc(partName(p.id))}${p.locked ? " ✓" : !p.reachable ? " 🔒" : ""}</span><span>${p.count}</span></p>` : "";
      let cells;
      if (p.reachable) cells = partItems(pi).map((x) => `<button type="button" class="nt-n${answered(x.it.id) ? " a" : ""}${flagged(x.it.id) ? " fl" : ""}${x === cur() ? " cur" : ""}" data-nt-go="${T.flat.indexOf(x)}" aria-label="${esc(L(`Question ${x.no}`, `${x.no}번`))}${answered(x.it.id) ? esc(L(", answered", ", 답함")) : ""}${flagged(x.it.id) ? esc(L(", flagged", ", 깃발")) : ""}"${x === cur() ? ' aria-current="true"' : ""}>${x.no}</button>`).join("");
      else cells = Array.from({ length: p.count }, (_, k) => `<span class="nt-n lock" aria-hidden="true">${off + k + 1}</span>`).join("");
      const note = !p.reachable && !p.locked ? `<p class="nt-note">${esc(L(`Opens when you finish Part ${pi}. You can't go back to Part ${pi} after that.`, `파트 ${pi}를 끝내면 열려요. 그 뒤에는 파트 ${pi}로 돌아갈 수 없어요.`))}</p>`
        : p.locked ? `<p class="nt-note">${esc(L("Finished — locked.", "끝냄 — 잠김"))}</p>` : "";
      off += p.count;
      return `${head}<div class="nt-grid${compact ? " c" : ""}">${p.locked ? "" : cells}</div>${note}`;
    }).join("");
    const c = counts();
    const lockable = st.parts.findIndex((p) => p.reachable && !p.locked && p.locksOnExit && st.parts.some((q, k) => k > st.parts.indexOf(p) && !q.reachable));
    const action = lockable >= 0
      ? `<button type="button" class="np-btn wide" data-nt-lock="${lockable}">${esc(L(`Finish Part ${lockable + 1}`, `파트 ${lockable + 1} 끝내기`))}</button>`
      : `<button type="button" class="np-btn wide" data-nt-submit>${esc(L("Submit test", "시험 제출"))}</button>`;
    return `<p class="nt-legend"><span class="a">${esc(L("Answered", "답함"))} ${c.answered}</span><span class="b">${esc(L("Not yet", "안 함"))} ${c.blank}</span><span class="f">${esc(L("Flagged", "깃발"))} ${c.flagged}</span></p>${parts}${action}`;
  }
  function optionsHtml(it) {
    const a = T.ans[it.id] || {};
    if (window.NaplanInputs && NaplanInputs.isNew(it)) return NaplanInputs.html(it, a.answer, null);
    if (it.type === "mc") {
      return `<div class="np-opts${U.optCls(it)}" role="radiogroup" aria-label="${esc(L("Answer choices", "보기"))}">${it.options.map((o, k) => `<button type="button" class="np-opt${a.answer === o.id ? " pick" : ""}" role="radio" aria-checked="${a.answer === o.id}" data-nt-opt="${esc(o.id)}"><b aria-hidden="true">${"ABCD"[k] || k + 1}</b><span>${md(o.text)}</span></button>`).join("")}</div>`;
    }
    return `<div class="np-input"><input id="nt-ans" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" ${it.domain === "numeracy" && it.numeric !== false ? 'inputmode="decimal"' : ""} aria-label="${esc(L("Your answer", "내 답"))}" placeholder="${esc(L("Type your answer", "답을 쓰세요"))}" value="${esc(a.answer || "")}" maxlength="40">${it.year >= 7 && it.domain === "numeracy" && it.numeric !== false ? `<button type="button" class="np-neg" data-ni-neg="nt-ans" aria-label="${esc(L("Add or remove a minus sign", "빼기 기호 넣기·빼기"))}">±</button>` : ""}</div>`;
  }
  function renderQuestion() {
    if (!T || !T.st) return;
    setScreen("question");
    const x = cur(), it = x.it, p = T.st.parts[x.pi], total = T.flat.length ? T.st.parts.reduce((s, q) => s + q.count, 0) : 0;
    const c = counts();
    const inPart = partItems(x.pi), lastInPart = inPart[inPart.length - 1] === x;
    const nextPartLocked = T.st.parts.some((q, k) => k > x.pi && !q.reachable);
    const nextLabel = lastInPart && (nextPartLocked || T.pos === T.flat.length - 1)
      ? (nextPartLocked ? L(`Finish Part ${x.pi + 1}`, `파트 ${x.pi + 1} 끝내기`) : L("Finish test", "시험 끝내기"))
      : L("Next →", "다음 →");
    const audio = U.audioOf(it);
    const fl = flagged(it.id);
    paint(`<div class="np nt">
      <div class="np-top"><button type="button" class="np-x" data-nt-close aria-label="${esc(L("Leave the test", "시험 나가기"))}">✕</button>
        <span class="nt-title">${esc(L(`Year ${T.st.year} ${domainName(T.st.domain)}`, `${T.st.year}학년 ${domainName(T.st.domain)}`))} · ${esc(formTitle(T.st.title))}</span>
        <span class="nt-timer" id="nt-timer" role="timer" aria-label="${esc(L("Time left", "남은 시간"))}">${fmt(remaining())}</span></div>
      <div class="np-prog" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${c.answered}" aria-label="${esc(L("Answered", "답한 문제"))}"><i style="width:${total ? (c.answered / total) * 100 : 0}%"></i></div>
      <div class="nt-meta"><button type="button" class="nt-boardbtn" data-nt-sheet aria-haspopup="dialog">${T.st.parts.length > 1 ? esc(partName(p.id)) + " · " : ""}<b>${x.no} / ${total}</b> <span aria-hidden="true">▾</span></button><span class="nt-save ${T.saving || "saved"}" id="nt-save" aria-live="polite"></span></div>
      <p class="nt-toast" id="nt-toast" role="status" hidden></p>
      <div class="nt-wrap">
        <div class="nt-main">
          ${passageHtml(x)}
          ${p.calculator ? `<button type="button" class="nt-calcbtn" data-nt-calc>🧮 ${esc(L("Calculator", "계산기"))}</button>` : ""}
          <div class="np-card">
            <div class="nt-qn"><span>${esc(L(`Question ${x.no}`, `${x.no}번 문제`))}</span><button type="button" class="nt-flag${fl ? " on" : ""}" data-nt-flag aria-pressed="${fl}">⚑ ${esc(fl ? L("Flagged", "깃발 꽂음") : L("Flag", "깃발"))}</button></div>
            <p class="np-stem">${md(it.stem)}</p>
            ${audio ? `<button type="button" class="np-playword" data-nt-audio>🔊 ${esc(L("Hear the word", "단어 듣기"))}</button><p class="np-err" id="nt-audio-err" role="alert" hidden></p>` : ""}
            ${U.fig(it.figure, "", U.altOf(it))}
            ${optionsHtml(it)}
          </div>
          <div class="nt-bottom"><button type="button" class="np-btn ghost" data-nt-prev${T.pos === 0 || T.flat[T.pos - 1].pi !== x.pi ? " disabled" : ""}>← ${esc(L("Back", "이전"))}</button>
            <button type="button" class="np-btn ghost nt-flagbig${fl ? " on" : ""}" data-nt-flag aria-label="${esc(fl ? L("Remove flag", "깃발 빼기") : L("Flag this question", "이 문제에 깃발"))}" aria-pressed="${fl}">⚑</button>
            <button type="button" class="np-btn" data-nt-next>${esc(nextLabel)}</button></div>
        </div>
        <aside class="nt-side" aria-label="${esc(L("Questions", "문제 목록"))}"><p class="nt-side-h">${esc(L("Questions", "문제 목록"))}</p>${board(true)}</aside>
      </div>
      ${T.sheet ? sheetHtml() : ""}${T.modal ? T.modal() : ""}${T.calc && p.calculator && window.NaplanInputs ? NaplanInputs.calcHtml(T.calc, it.type === "short" ? "nt-ans" : null) : ""}
    </div>`);
    setSaveState(T.saving || "saved");
    if (!T.sheet && !T.modal) {
      const inp = $("nt-ans"); if (inp && matchMedia("(pointer: fine)").matches) inp.focus({ preventScroll: true });
    }
    if (audio && !T.heard[it.id]) { T.heard[it.id] = true; playWord(it); }
  }
  // Reading (Phase 9): the text above the question; folded on phones when the previous question used the same text
  function passageHtml(x) {
    const it = x.it; if (!it.passage || !window.NaplanInputs) return "";
    const prev = T.flat[T.pos - 1], wide = matchMedia("(min-width: 900px)").matches;
    return NaplanInputs.passage(it, !wide && !!(prev && prev.it.passage && prev.it.passage.id === it.passage.id));
  }
  function sheetHtml() {
    return `<div class="nt-dim" data-nt-closesheet></div><div class="nt-sheet" role="dialog" aria-modal="true" aria-label="${esc(L("Questions", "문제 목록"))}">
      <div class="nt-sheet-h"><b>${esc(L("Questions", "문제 목록"))}</b><button type="button" class="np-x" data-nt-closesheet aria-label="${esc(L("Close", "닫기"))}">✕</button></div>${board(false)}</div>`;
  }
  function closeOverlays() { if (T) { T.sheet = false; T.modal = null; } }
  function go(pos) {
    if (pos < 0 || pos >= T.flat.length) return;
    commitTyped();
    T.pos = pos; closeOverlays(); renderQuestion();
  }
  // short answers: saved while typing (short pause) and whenever the question changes
  function commitTyped() {
    const inp = $("nt-ans"); if (!inp || !T.st) return;
    const it = cur().it, v = inp.value.trim(), a = T.ans[it.id] || {};
    clearTimeout(T.typeT);
    if ((a.answer || "") === v) return;
    T.ans[it.id] = { answer: v || null, flagged: !!a.flagged };
    save(it.id, true);
  }
  let player = null;
  function playWord(it) {
    try { if (player) player.pause(); } catch (e) { /* ignore */ }
    player = new Audio(U.audioOf(it));
    const fail = () => { const e = $("nt-audio-err"); if (e) { e.textContent = L("The sound could not play. Check your volume and try again.", "소리를 재생하지 못했어요. 음량을 확인하고 다시 눌러 주세요."); e.hidden = false; } };
    player.addEventListener("error", fail);
    const pr = player.play(); if (pr && pr.catch) pr.catch((err) => { if (err && err.name !== "NotAllowedError") fail(); });
  }
  function next() {
    const x = cur(), inPart = partItems(x.pi);
    if (inPart[inPart.length - 1] !== x) return go(T.pos + 1);
    commitTyped();
    if (T.st.parts.some((q, k) => k > x.pi && !q.reachable)) return askLock(x.pi);
    if (T.pos < T.flat.length - 1) return go(T.pos + 1);
    askSubmit();
  }

  /* ---------- part lock and submit ---------- */
  function statBox(c) {
    return `<div class="nt-stats"><div><b>${c.answered}</b>${esc(L("answered", "답함"))}</div><div><b class="g">${c.blank}</b>${esc(L("not yet", "안 함"))}</div><div><b class="f">${c.flagged}</b>${esc(L("flagged", "깃발"))}</div></div>`;
  }
  function firstOpen(list) { return list.find((x) => !answered(x.it.id)) || list.find((x) => flagged(x.it.id)); }
  function modalHtml(title, body, okAttr, okLabel, list) {
    const c = counts(list), f = firstOpen(list);
    return `<div class="nt-dim" data-nt-closemodal></div><div class="nt-modal" role="dialog" aria-modal="true" aria-labelledby="nt-m-h"><h3 id="nt-m-h">${esc(title)}</h3>${statBox(c)}<p>${esc(body)}</p>
      ${f ? `<button type="button" class="np-btn wide ghost" data-nt-go="${T.flat.indexOf(f)}">${esc(answered(f.it.id) ? L(`Go to the first flagged question (Q ${f.no})`, `첫 깃발 문제로 (${f.no}번)`) : L(`Go to the first unanswered question (Q ${f.no})`, `안 푼 첫 문제로 (${f.no}번)`))}</button>` : ""}
      <button type="button" class="np-btn wide nt-gap" ${okAttr}>${esc(okLabel)}</button>
      <button type="button" class="nt-link nt-cancel" data-nt-closemodal>${esc(L("Keep working", "계속 풀기"))}</button></div>`;
  }
  function askLock(pi) {
    commitTyped();
    const p = T.st.parts[pi];
    T.sheet = false;
    T.modal = () => modalHtml(L(`Finish Part ${pi + 1} (${partName(p.id)})?`, `파트 ${pi + 1}(${partName(p.id)})을 끝낼까요?`),
      L(`After this you can't come back to ${partName(p.id)}. The clock keeps going.`, `끝내면 ${partName(p.id)} 파트로 돌아올 수 없어요. 시간은 계속 흘러요.`),
      `data-nt-dolock="${pi}"`, L(`Finish Part ${pi + 1}`, `파트 ${pi + 1} 끝내기`), partItems(pi));
    renderQuestion(); focusModal();
  }
  function askSubmit() {
    commitTyped();
    T.sheet = false;
    T.modal = () => modalHtml(L("Submit your test?", "시험을 제출할까요?"),
      L(`You still have ${minsLeft(remaining())} min. After you submit you can't change your answers.`, `아직 ${minsLeft(remaining())}분 남았어요. 제출하면 답을 바꿀 수 없어요.`),
      "data-nt-dosubmit", L("Submit", "제출하기"), T.flat);
    renderQuestion(); focusModal();
  }
  function focusModal() { const b = box.querySelector(".nt-modal [data-nt-dosubmit], .nt-modal [data-nt-dolock]"); if (b) b.focus(); }
  async function doLock(pi) {
    if (T.busy) return; T.busy = true;
    await flush();
    try {
      const st = await U.api("/naplan/test/lock", { attemptId: T.st.attemptId, part: T.st.parts[pi].id });
      T.busy = false; closeOverlays();
      T.pos = null; load(st, true);
    } catch (e) {
      T.busy = false;
      if (e.status === 409) return showResult(T.st.attemptId);
      toast(L("Couldn't finish the part. Check the internet and try again.", "파트를 끝내지 못했어요. 인터넷을 확인하고 다시 해 보세요."));
    }
  }
  async function submitNow(auto) {
    if (T.submitting) return; T.submitting = true;
    stopClock();
    await flush();
    let tries = 0;
    for (;;) {
      try {
        const r = await U.api("/naplan/test/submit", { attemptId: T.st.attemptId });
        T.submitting = false;
        try { localStorage.removeItem(qKey()); } catch (e) { /* ignore */ }
        return renderResult(r, auto);
      } catch (e) {
        tries++;
        const m = $("nt-up-msg");
        if (!auto && tries === 1) { T.submitting = false; startClock(); toast(L("Couldn't submit. Check the internet and try again.", "제출하지 못했어요. 인터넷을 확인하고 다시 해 보세요.")); return; }
        if (m) m.textContent = L("Waiting for the internet to save your test… (answers are kept on this device)", "인터넷이 돌아오면 시험을 저장해요… (답은 이 기기에 보관 중)");
        await new Promise((res) => setTimeout(res, 5000));
        await flush();
      }
    }
  }

  /* ---------- leaving ---------- */
  function pauseQuietly() {
    if (!T || !T.st || T.screen !== "question") return;
    const body = JSON.stringify({ attemptId: T.st.attemptId });
    try { if (navigator.sendBeacon && navigator.sendBeacon("/api/naplan/test/pause", new Blob([body], { type: "application/json" }))) return; } catch (e) { /* fall through */ }
    U.api("/naplan/test/pause", { attemptId: T.st.attemptId }).catch(() => {});
  }
  function toHub() {
    if (T) { stopClock(); clearTimeout(T.retryT); }
    T = null;
    document.body.classList.remove("nap-playing");
    box.hidden = true; box.innerHTML = ""; hub.hidden = false;
    window.scrollTo(0, 0);
  }
  async function leave() {
    if (T && T.screen === "question") {
      commitTyped();
      let ok = true;
      try { ok = await kidConfirm(L("Leave the test? Your answers are saved, but the clock keeps going, like the real test. Open Full Test again to carry on.", "시험에서 나갈까요? 답은 저장돼 있지만 시간은 계속 흘러요(실제 시험처럼). 실전 시험을 다시 열면 이어서 칠 수 있어요."), L("Leave", "나가기"), L("Keep going", "계속하기")); } catch (e) { ok = true; }
      if (!ok) return;
      await flush();
      pauseQuietly();
    }
    toHub();
  }
  window.addEventListener("pagehide", () => { if (T && T.st && T.screen === "question") { commitTyped(); pauseQuietly(); } });
  document.addEventListener("visibilitychange", () => { if (!T || !T.st || T.screen !== "question") return; if (document.hidden) commitTyped(); else { resync(); flush(); } });

  /* ---------- result ---------- */
  async function showResult(attemptId) {
    if (!attemptId) return toHub();
    stopClock();
    try { renderResult(await U.api(`/naplan/test/result?attemptId=${encodeURIComponent(attemptId)}`)); }
    catch (e) { paint(`<div class="np">${backLink()}<div class="np-card nt-intro"><p class="nt-p">${esc(L("Couldn't load the results. Check the internet and try again.", "결과를 불러오지 못했어요. 인터넷을 확인하고 다시 해 보세요."))}</p><button type="button" class="np-btn wide" data-nt-result="${esc(attemptId)}">${esc(L("Try again", "다시 해 보기"))}</button></div></div>`); }
  }
  function renderResult(r, timedOut) {
    if (!T) T = { ans: {}, warned: {} };
    T.res = r; T.st = null; T.year = r.year || T.year; T.domain = r.domain || T.domain;
    T.filter = T.filter || "all";
    setScreen("result");
    const mins = Math.floor(r.timeMs / 60000), secs = Math.round((r.timeMs % 60000) / 1000);
    const by = {};
    r.items.forEach((x) => { const k = x.item.strand; (by[k] = by[k] || { ok: 0, n: 0 }); by[k].n++; if (x.correct) by[k].ok++; });
    const keys = Object.keys(by);
    const bars = keys.map((k) => { const v = by[k], pct = Math.round((v.ok / v.n) * 100); return `<div class="nt-tbar"><span>${esc(U.strandName(k))}</span><div class="nt-tr" aria-hidden="true"><i class="${pct < 70 ? "lo" : ""}" style="width:${pct}%"></i></div><b>${v.ok}/${v.n}</b></div>`; }).join("");
    const weak = keys.filter((k) => by[k].ok < by[k].n).sort((a, b) => by[a].ok / by[a].n - by[b].ok / by[b].n || by[b].n - by[a].n).slice(0, 2);
    const weakHtml = weak.map((k) => `<div class="nt-go"><span>${esc(L("Practise", "연습하기:"))} <b>${esc(U.strandName(k))}</b></span><button type="button" class="np-btn" data-nt-practice="${esc(k)}">${esc(L("Practice →", "연습 →"))}</button></div>`).join("");
    const wrong = r.items.filter((x) => !x.correct).length;
    const status = r.status === "expired" || timedOut ? `<p class="nt-sub">${esc(L("Time ran out — your saved answers were marked.", "시간이 끝나서 저장된 답으로 채점했어요."))}</p>` : "";
    // Phase 6: completion bonus once per test (the server decides; the wallet key pays once)
    const bonus = r.bonus && window.naplanCoins ? naplanCoins(r.bonus, "naplanTest") : 0;
    const bonusHtml = r.bonus ? U.coinHtml(r.bonus.n, L("", "시험을 끝내서 "), L(" Koala Coins for finishing this test!", " 코알라 코인!")) : "";
    const prev = r.previous ? ` · ${esc(L(`last time ${r.previous.score} / ${r.previous.total}`, `지난번 ${r.previous.score} / ${r.previous.total}`))}` : "";
    paint(`<div class="np nt">${backLink()}
      <div class="np-card nt-score"><p class="nt-sub">${esc(L(`Year ${r.year} ${domainName(r.domain)}`, `${r.year}학년 ${domainName(r.domain)}`))} · ${esc(formTitle(r.title))}</p>
        <div class="np-big">${r.score}<small> / ${r.total}</small></div>
        <p class="nt-sub">${esc(L(`${r.answered} answered · ${mins} min ${secs} s`, `${r.answered}문제 답함 · ${mins}분 ${secs}초`))}${prev}</p>${status}${bonusHtml}</div>
      <h3 class="np-sec-title">${esc(L("By topic", "주제별"))}</h3>
      <div class="np-card">${bars}${weakHtml}</div>
      <h3 class="np-sec-title">${esc(L("Every question", "문제별"))}</h3>
      <div class="np-card"><div class="np-seg nt-tabs" role="radiogroup"><button type="button" class="np-seg-btn${T.filter === "all" ? " on" : ""}" role="radio" aria-checked="${T.filter === "all"}" data-nt-filter="all">${esc(L(`All ${r.total}`, `전체 ${r.total}`))}</button><button type="button" class="np-seg-btn${T.filter === "wrong" ? " on" : ""}" role="radio" aria-checked="${T.filter === "wrong"}" data-nt-filter="wrong">${esc(L(`To look at ${wrong}`, `다시 볼 문제 ${wrong}`))}</button></div>
        <div class="nt-items">${itemRows(r)}</div></div>
      <div class="np-btns">${typeof canUsePaidFeatures !== "function" || canUsePaidFeatures() ? `<button type="button" class="np-btn wide" data-nt-again>${esc(L("Take this test again", "이 시험 다시 치기"))}</button>` : `<button type="button" class="np-btn wide" data-rw-upgrade>${esc(L("Retakes come with Premium", "다시 치기는 프리미엄에서"))}</button>`}
        <button type="button" class="np-btn wide ghost" data-nt-hub>${esc(L("Back to NAPLAN Prep", "NAPLAN 준비로 돌아가기"))}</button></div>
      <p class="np-disc">${esc(L("Scores here are for practice only. They are not NAPLAN results and do not predict a NAPLAN proficiency level.", "여기 점수는 연습용이에요. NAPLAN 결과가 아니고, NAPLAN 성취 수준을 예측하지 않아요."))} ${esc(U.DISCLAIMER())}</p></div>`);
    if (bonus) U.animateCoins(box); // coins fly in only when this bonus was just added (not on a reopened result)
  }
  function itemRows(r) {
    let off = 0;
    return r.items.map((x, k) => {
      if (T.filter === "wrong" && x.correct) return "";
      const mk = x.myAnswer == null ? "sk" : x.correct ? "ok" : "no";
      const right = U.answerText(x.item, x);
      const sub = x.myAnswer == null ? L("not answered", "안 품") : x.correct ? right : L(`you: ${U.givenText(x.item, x.myAnswer)}`, `내 답: ${U.givenText(x.item, x.myAnswer)}`);
      off++;
      return `<button type="button" class="nt-it" data-nt-review="${k}"><span class="nt-mk ${mk}" aria-hidden="true">${mk === "ok" ? "✓" : mk === "no" ? "✕" : "–"}</span><span class="nt-it-t">${esc(L(`Q${k + 1}`, `${k + 1}번`))} · ${esc(U.strandName(x.item.strand))}${x.flagged ? " ⚑" : ""}<span class="sr-only">, ${esc(mk === "ok" ? L("right", "맞음") : mk === "no" ? L("wrong", "틀림") : L("not answered", "안 품"))}</span></span><small>${esc(String(sub).slice(0, 40))}</small></button>`;
    }).join("") || `<p class="nt-sub">${esc(L("Nothing to look at — every answer was right! 🌟", "다시 볼 문제가 없어요. 모두 맞혔어요! 🌟"))}</p>`;
  }
  function renderReview(k) {
    const x = T.res.items[k]; if (!x) return;
    setScreen("review");
    const it = x.item, given = x.myAnswer;
    const opts = window.NaplanInputs && NaplanInputs.isNew(it) ? NaplanInputs.html(it, given, { answer: x.answer, given })
      : it.type === "mc"
      ? `<div class="np-opts${U.optCls(it)}">${it.options.map((o, j) => `<button type="button" class="np-opt${o.id === x.answer ? " ok" : o.id === given ? " bad" : ""}" disabled><b aria-hidden="true">${"ABCD"[j]}</b><span>${md(o.text)}</span></button>`).join("")}</div>`
      : `<div class="np-input"><input type="text" value="${esc(given || "")}" disabled aria-label="${esc(L("Your answer", "내 답"))}"></div>`;
    const a = Object.assign({ given, hintsUsed: 0 }, x);
    const block = given == null
      ? `<div class="np-res bad"><span class="np-res-ic" aria-hidden="true">–</span><div><h3>${esc(L("Not answered", "안 푼 문제"))}</h3><p>${esc(L("The answer is", "정답은"))} <b>${esc(U.answerText(it, x))}</b></p></div></div><div class="np-steps">${((x.explain && x.explain.steps) || []).map((s, j) => U.stepHtml(s, j)).join("")}</div>${U.tipHtml(x)}`
      : U.resultBlock(it, a);
    paint(`<div class="np nt"><button type="button" class="np-back" data-nt-results>← ${esc(L("Back to my results", "결과로 돌아가기"))}</button>
      ${it.passage && window.NaplanInputs ? NaplanInputs.passage(it, false) : ""}
      <div class="np-card"><p class="np-meta">${esc(L(`Question ${k + 1}`, `${k + 1}번 문제`))} · ${esc(U.strandName(it.strand))}</p><p class="np-stem">${md(it.stem)}</p>${U.audioOf(it) ? `<button type="button" class="np-playword" data-nt-audioreview="${k}">🔊 ${esc(L("Hear the word", "단어 듣기"))}</button>` : ""}${U.fig(it.figure, "", U.altOf(it))}${opts}</div>
      <div class="np-card np-explain">${block}
        <div class="nt-revnav"><button type="button" class="np-btn ghost" data-nt-review="${k - 1}"${k === 0 ? " disabled" : ""}>← ${esc(L("Previous", "이전"))}</button><button type="button" class="np-btn ghost" data-nt-review="${k + 1}"${k >= T.res.items.length - 1 ? " disabled" : ""}>${esc(L("Next", "다음"))} →</button></div>
        <button type="button" class="np-btn wide ghost nt-gap" data-nt-results>${esc(L("Back to my results", "결과로 돌아가기"))}</button></div></div>`);
    const b = box.querySelector("[data-nt-results]"); if (b) b.focus({ preventScroll: true });
  }

  /* ---------- events ---------- */
  box.addEventListener("click", (e) => {
    const t = e.target.closest("button, [data-nt-closesheet], [data-nt-closemodal]"); if (!t || t.disabled || !T) return;
    const d = t.dataset;
    // calculator (Year 7/9 calculator part)
    if (d.ntCalc !== undefined) { T.calc = T.calc || { expr: "", shown: "0" }; return renderQuestion(); }
    if (d.niCalcclose !== undefined) { T.calc = null; return renderQuestion(); }
    if (T.calc && window.NaplanInputs) {
      if (d.niCalcput !== undefined) { NaplanInputs.calcPut(t, T.calc); return; } // the answer box flashes and "Saved" follows
      const c = NaplanInputs.calcKey(t, T.calc); if (c) { T.calc = c; NaplanInputs.calcSync(box, c); return; }
    }
    // Phase 9 answer types: change the answer, save it when it is complete
    if (T.screen === "question" && window.NaplanInputs && T.st) {
      const it = cur().it;
      if (NaplanInputs.isNew(it)) {
        const a = T.ans[it.id] || {}, v = NaplanInputs.click(t, it, a.answer);
        if (v !== undefined) {
          const sel = d.niOpt ? `[data-ni-opt="${d.niOpt}"]` : d.niWord ? `[data-ni-word="${d.niWord}"]` : "[data-ni-put], [data-ni-take], [data-nt-next]";
          T.ans[it.id] = { answer: v, flagged: !!a.flagged };
          save(it.id, true); renderQuestion();
          const f = box.querySelector(sel); if (f) f.focus({ preventScroll: true });
          return;
        }
      }
    }
    if (d.ntHub !== undefined) return T.screen === "question" ? leave() : toHub();
    if (d.ntClose !== undefined) return leave();
    if (d.ntLogin !== undefined) { try { openAuthOverlay("login", L("Log in to take a Full Test.", "실전 시험을 치려면 로그인해 주세요.")); } catch (err) { /* ignore */ } return; }
    if (d.ntSignup !== undefined) { try { openAuthOverlay("signup", L("Make a free account to take a Full Test.", "무료로 가입하면 실전 시험을 칠 수 있어요.")); } catch (err) { /* ignore */ } return; }
    if (d.ntRetry !== undefined) return open({ year: T.year, domain: T.domain });
    if (d.ntForm) { T.form = T.forms.find((f) => f.id === d.ntForm); return renderIntro(); }
    if (d.ntStart !== undefined) return start();
    if (d.ntLastres) return showResult(d.ntLastres);
    if (d.ntResult) return showResult(d.ntResult);
    if (d.ntOpt) {
      const it = cur().it, a = T.ans[it.id] || {};
      T.ans[it.id] = { answer: d.ntOpt, flagged: !!a.flagged };
      box.querySelectorAll("[data-nt-opt]").forEach((b) => { const on = b.dataset.ntOpt === d.ntOpt; b.classList.toggle("pick", on); b.setAttribute("aria-checked", on); });
      save(it.id, true); refreshBoard();
      return;
    }
    if (d.ntFlag !== undefined) { commitTyped(); const it = cur().it, a = T.ans[it.id] || {}; T.ans[it.id] = { answer: a.answer, flagged: !a.flagged }; save(it.id, false); return renderQuestion(); }
    if (d.ntPrev !== undefined) return go(T.pos - 1);
    if (d.ntNext !== undefined) return next();
    if (d.ntGo !== undefined) return go(Number(d.ntGo));
    if (d.ntSheet !== undefined) { commitTyped(); T.sheet = true; renderQuestion(); const c = box.querySelector(".nt-sheet .nt-n.cur, .nt-sheet .nt-n"); if (c) c.focus(); return; }
    if (d.ntClosesheet !== undefined || d.ntClosemodal !== undefined) { closeOverlays(); return renderQuestion(); }
    if (d.ntLock !== undefined) return askLock(Number(d.ntLock));
    if (d.ntSubmit !== undefined) return askSubmit();
    if (d.ntDolock !== undefined) return doLock(Number(d.ntDolock));
    if (d.ntDosubmit !== undefined) { closeOverlays(); return submitNow(false); }
    if (d.ntAudio !== undefined) { const e2 = $("nt-audio-err"); if (e2) e2.hidden = true; return playWord(cur().it); }
    if (d.ntAudioreview !== undefined) return playWord(T.res.items[Number(d.ntAudioreview)].item);
    if (d.ntFilter) { T.filter = d.ntFilter; return renderResult(T.res); }
    if (d.ntReview !== undefined) return renderReview(Number(d.ntReview));
    if (d.ntResults !== undefined) return renderResult(T.res);
    if (d.ntAgain !== undefined) { const req = { year: T.year, domain: T.domain }; const fid = T.res && T.res.formId; T = null; open(req).then(() => { if (T && T.forms && fid) { const f = T.forms.find((x) => x.id === fid); if (f) { T.form = f; renderIntro(); } } }); return; }
    if (d.ntPractice) { const req = { year: T.year, domain: T.domain, strand: d.ntPractice }; toHub(); if (window.NaplanPractice) NaplanPractice.open(req); return; }
  });
  // only the board and the progress bar change when an option is picked (no full redraw, so focus stays)
  function refreshBoard() {
    const side = box.querySelector(".nt-side"); if (side) { side.innerHTML = `<p class="nt-side-h">${esc(L("Questions", "문제 목록"))}</p>${board(true)}`; }
    const c = counts(), total = T.st.parts.reduce((s, q) => s + q.count, 0);
    const bar = box.querySelector(".np-prog"); if (bar) { bar.setAttribute("aria-valuenow", c.answered); const i = bar.querySelector("i"); if (i) i.style.width = (c.answered / total) * 100 + "%"; }
  }
  box.addEventListener("input", (e) => {
    if (e.target.id !== "nt-ans" || !T || !T.st) return;
    clearTimeout(T.typeT); T.typeT = setTimeout(() => { commitTyped(); refreshBoard(); }, 700);
  });
  document.addEventListener("keydown", (e) => {
    if (!T || box.hidden || e.altKey || e.ctrlKey || e.metaKey) return;
    if (document.querySelector("#kid-confirm-overlay:not([hidden]), .kid-confirm-overlay:not([hidden])")) return;
    if (e.key === "Escape" && (T.sheet || T.modal)) { e.preventDefault(); closeOverlays(); renderQuestion(); return; }
    if (T.screen !== "question" || T.sheet || T.modal) return;
    const inInput = e.target && e.target.id === "nt-ans";
    if (e.key === "Enter") {
      if (e.target && e.target.tagName === "BUTTON" && !(e.target.matches && e.target.matches("[data-nt-opt]"))) return;
      e.preventDefault(); next(); return;
    }
    if (inInput) return;
    if (e.key === "ArrowRight") { e.preventDefault(); next(); return; }
    if (e.key === "ArrowLeft") { e.preventDefault(); const b = box.querySelector("[data-nt-prev]"); if (b && !b.disabled) go(T.pos - 1); return; }
    if (e.key === "f" || e.key === "F") { e.preventDefault(); const b = box.querySelector(".nt-flag"); if (b) b.click(); return; }
    const it = cur().it;
    if (it.type === "mc") {
      const k = "1234".indexOf(e.key) >= 0 ? "1234".indexOf(e.key) : "abcd".indexOf(e.key.toLowerCase());
      if (k >= 0 && it.options[k]) { e.preventDefault(); const b = box.querySelector(`[data-nt-opt="${it.options[k].id}"]`); if (b) { b.click(); b.focus(); } }
    }
  });

  window.NaplanTest = {
    open,
    leave() { if (T) { if (T.screen === "question") { commitTyped(); pauseQuietly(); } toHub(); } },
    get active() { return !!T && !box.hidden; },
    // the site language changed: redraw what is on screen (answers live in T, typing is saved first)
    relocalize() {
      if (!T || box.hidden) return;
      if (T.screen === "question") { commitTyped(); renderQuestion(); }
      else if (T.screen === "result" && T.res) renderResult(T.res);
      else if (T.screen === "intro" && T.forms !== undefined) renderIntro();
    },
  };
  const prevStart = NaplanHub.onStart;
  NaplanHub.onStart = (req) => { if (req.mode === "test") { if (window.NaplanPractice) NaplanPractice.leave(); return open(req); } if (typeof prevStart === "function") return prevStart(req); return NaplanHub.notReady(req); };
})();
