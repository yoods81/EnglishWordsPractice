// NAPLAN Prep — Practice player (Phase 3, design P1 — 2026-12-06).
// Start box (level + topic) -> [worked example the first time a topic comes up] -> question -> hints -> Check ->
// result + mistake note + all explanation steps at once (P1) -> next -> round result (no-hint / hint split, topics,
// look again). Grading, hints and explanations come from the server (worker/naplan.js); nothing secret lives here.
// Questions answered today never come back: the server remembers for members, this device (ywp_nap_seen_v1) for guests.
// Keyboard: 1-4 / A-D pick an option, Enter checks or goes on, H opens a hint.
// Uses app.js globals: currentLang, progress, saveProgress, goToTab, kidConfirm, speak, escapeHtml, activeProfileNum,
// currentUser, playCorrectSfx, playWrongSfx; TypingCore.sydneyDay; NaplanFigures; NaplanHub.
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const L = (en, ko) => (currentLang === "ko" ? ko : en);
  const esc = (s) => escapeHtml(String(s == null ? "" : s));
  const play = $("nap-play"), hub = $("nap-hub");
  if (!play || !hub || !window.NaplanHub) return;

  const LEVELS = [["foundation", "Foundation", "기초"], ["yearlevel", "Year-level", "학년 수준"], ["advanced", "Advanced", "심화"]];
  const DOMAIN = { numeracy: ["Numeracy", "수리력"], conventions: ["Conventions of Language", "언어 규칙"], reading: ["Reading", "읽기"] };
  const STRAND = {
    placevalue: ["Place value", "자릿값"], addition: ["Addition & subtraction", "덧셈·뺄셈"], multiplication: ["Multiplication & division", "곱셈·나눗셈"],
    fractions: ["Fractions", "분수"], money: ["Money", "돈"], time: ["Time", "시간"], measurement: ["Measurement", "측정"],
    shape: ["Shape & area", "도형·넓이"], location: ["Location", "위치·이동"], data: ["Data & chance", "자료·가능성"], patterns: ["Patterns", "규칙·패턴"],
    spelling: ["Spelling", "철자"], punctuation: ["Punctuation", "문장 부호"], grammar: ["Grammar", "문법"], wordclass: ["Word classes", "품사"], sentence: ["Sentences", "문장 구조"],
    // Phase 9: Year 7/9 Numeracy and Reading
    integers: ["Integers & powers", "정수·거듭제곱"], percentages: ["Fractions, decimals & %", "분수·소수·백분율"], algebra: ["Algebra", "대수"],
    "main-idea": ["Main idea", "중심 생각"], detail: ["Finding details", "세부 내용"], inference: ["Reading between the lines", "추론"],
    purpose: ["Author's purpose", "글쓴이의 목적"], vocab: ["Words in context", "문맥 속 낱말"], structure: ["How the text works", "글의 짜임"],
  };
  const PHASE = { understand: ["Understand", "이해"], solve: ["Solve", "풀이"], check: ["Check", "확인"] };
  const strandName = (k) => (STRAND[k] ? L(STRAND[k][0], STRAND[k][1]) : k);
  const levelName = (k) => { const x = LEVELS.find((l) => l[0] === k); return x ? L(x[1], x[2]) : ""; };
  const DISCLAIMER = () => L("Koala Study Mate provides independently developed NAPLAN-style practice materials. It is not affiliated with, endorsed by, or operated by ACARA or any Australian government education authority. Practice results are not official NAPLAN results.",
    "Koala Study Mate는 NAPLAN 형식을 참고해 직접 만든 연습 자료를 제공합니다. ACARA나 호주 정부 교육 기관과 관련이 없으며, 그 기관이 인정하거나 운영하는 서비스가 아닙니다. 연습 결과는 공식 NAPLAN 결과가 아닙니다.");

  /* ---------- small helpers ---------- */
  async function api(path, body) {
    // X-Lang: the server sends Korean hints, explanations and mistake notes to the Korean screen (Phase 8)
    const lang = currentLang === "ko" ? "ko" : "en";
    const res = await fetch("/api" + path, body === undefined ? { credentials: "same-origin", cache: "no-store", headers: { "x-lang": lang } }
      : { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json", "x-lang": lang }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => null);
    if (!res.ok) { const e = new Error((data && data.error) || "http_" + res.status); e.status = res.status; e.data = data; throw e; }
    return data;
  }
  // **bold** and __underlined word__ (spelling and grammar questions point at a word this way), line breaks kept by CSS (pre-line); everything else is plain text
  const md = (s) => esc(s).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/__([A-Za-z][^_]*?)__/g, "<u>$1</u>");
  const plain = (s) => String(s || "").replace(/\*\*/g, "").replace(/__([A-Za-z][^_]*?)__/g, "$1").replace(/_{3,}/g, " blank ");
  const slot = () => { try { return activeProfileNum(); } catch (e) { return 0; } };
  const today = () => (window.TypingCore ? TypingCore.sydneyDay(Date.now()) : new Date().toISOString().slice(0, 10));
  const prefs = () => { try { return (progress.naplanPrefs = progress.naplanPrefs || {}); } catch (e) { return {}; } };
  const savePrefs = () => { try { saveProgress(); } catch (e) { /* ignore */ } };
  // guests: ids answered today on this device (members: the server knows)
  const SEEN_KEY = "ywp_nap_seen_v1";
  function guestSeen() {
    try { const v = JSON.parse(localStorage.getItem(SEEN_KEY) || "null"); return v && v.day === today() && Array.isArray(v.ids) ? v.ids : []; } catch (e) { return []; }
  }
  function addGuestSeen(id) {
    if (currentUser) return;
    const ids = guestSeen(); if (!ids.includes(id)) ids.push(id);
    try { localStorage.setItem(SEEN_KEY, JSON.stringify({ day: today(), ids: ids.slice(-1000) })); } catch (e) { /* ignore */ }
  }
  function fig(f, cls, alt) {
    const node = f && window.NaplanFigures ? NaplanFigures.render(f, alt) : null;
    if (!node) return "";
    const id = "npf" + Math.random().toString(36).slice(2, 9);
    figQueue.push([id, node]);
    return `<div class="np-fig ${cls || ""}" id="${id}"></div>`;
  }
  const altOf = (it) => (it && it.accessibility && it.accessibility.figureAlt) || "";
  let figQueue = [];
  function paint(html) {
    figQueue = figQueue || [];
    play.innerHTML = html;
    flushFigs();
  }
  /* ---------- coins: koala coin line + "coins fly in and the number counts up" (2026-12-08, design 1) ---------- */
  function coinHtml(n, before, after) {
    const ico = typeof COIN_SVG !== "undefined" ? COIN_SVG : "";
    return `<p class="np-coin" data-np-coin="${Number(n) || 0}"><span class="np-coin-ico">${ico}</span><span>${esc(before)}<b class="np-coin-n">+${Number(n) || 0}</b>${esc(after)}</span></p>`;
  }
  function animateCoins(root) {
    const line = root && root.querySelector("[data-np-coin]");
    if (!line) return;
    const n = Number(line.dataset.npCoin) || 0;
    const ico = line.querySelector(".np-coin-ico"), num = line.querySelector(".np-coin-n");
    if (!n || !ico || !num) return;
    try { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; } catch (e) { /* ignore */ }
    const cx = ico.offsetLeft + ico.offsetWidth / 2, cy = ico.offsetTop + ico.offsetHeight / 2;
    for (let k = 0; k < 6; k++) {
      const f = document.createElement("span");
      f.className = "np-coin-fly";
      f.setAttribute("aria-hidden", "true");
      f.innerHTML = ico.innerHTML;
      f.style.left = cx + "px"; f.style.top = cy + "px";
      f.style.setProperty("--sx", Math.round(Math.random() * 280 - 120) + "px");
      f.style.setProperty("--sy", Math.round(-30 - Math.random() * 60) + "px");
      f.style.animationDelay = k * 0.08 + "s";
      line.appendChild(f);
      setTimeout(() => f.remove(), 1500);
    }
    num.textContent = "+0";
    const step = Math.max(1, Math.ceil(n / 10));
    let v = 0;
    setTimeout(function tick() {
      v = Math.min(n, v + step);
      num.textContent = "+" + v;
      if (v < n) setTimeout(tick, 70);
      else { ico.classList.remove("bump"); void ico.offsetWidth; ico.classList.add("bump"); }
    }, 650);
  }
  function flushFigs() { figQueue.splice(0).forEach(([id, node]) => { const d = $(id); if (d) d.appendChild(node); }); }

  /* ---------- state ---------- */
  let S = null; // { year, domain, level, strand, items, i, attemptId, res:[], hints:[], t0, picked, answered, busy, examples:{} }
  const active = () => !!S && !play.hidden;
  function show(on) {
    play.hidden = !on; hub.hidden = on;
    document.body.classList.toggle("nap-playing", on && !!S && S.items && S.items.length > 0 && S.screen !== "result" && S.screen !== "start");
  }
  function setScreen(name) { S.screen = name; document.body.classList.toggle("nap-playing", name !== "result" && name !== "start"); window.scrollTo(0, 0); }

  /* ---------- start box ---------- */
  function strandsFor(year, domain) {
    const m = NaplanHub.meta;
    return (m && m.strands && m.strands[year + ":" + domain]) || {};
  }
  // Reading: texts per level ({ texts, questions }) — a text is served whole at its own level
  function textsFor(year, level) {
    const m = NaplanHub.meta, p = m && m.passages && m.passages[year + ":reading"];
    return (p && p[level]) || { texts: 0, questions: 0 };
  }
  // a Reading question shows its text's level (the level the round was picked by)
  const lvOf = (it) => (it.passage && it.passage.level) || it.level;
  function countFor(year, domain, level, strand) {
    if (domain === "reading") return textsFor(year, level).questions;
    const st = strandsFor(year, domain);
    return Object.keys(st).filter((k) => !strand || k === strand).reduce((a, k) => a + (st[k][level] || 0), 0);
  }
  // Reading start line: what one round holds at the chosen level (the server serves up to 2 texts, the first 5 questions of each —
  // worker/naplan.js READING_PASSAGES / READING_PER_PASSAGE), not how many texts the level has in all (that is on the level buttons).
  function readingRoundText() {
    const tl = textsFor(S.year, S.level), rt = Math.min(2, tl.texts), q = Math.min(rt * 5, tl.questions);
    if (!rt) return L(`Year ${S.year}`, `${S.year}학년`);
    return L(`Year ${S.year} · each round: ${rt === 1 ? "1 text" : `${rt} texts`} · ${q} questions`, `${S.year}학년 · 한 판에 지문 ${rt}개 · ${q}문제`);
  }
  // Phase 10: the Auto level (adaptive) — shown when the admin switched it on (admins always), not for Reading
  const autoOk = () => !!(NaplanHub.meta && NaplanHub.meta.adaptive) && S && S.domain !== "reading";
  function openStart(req) {
    const p = prefs();
    S = { year: req.year, domain: req.domain, strand: req.domain === "reading" ? null : req.strand || null, level: req.level || p.level || "yearlevel", items: [], i: 0, res: [], examples: {}, heard: {}, screen: "start" };
    if (S.level === "auto" && !autoOk()) S.level = "yearlevel";
    if (S.level !== "auto" && !countFor(S.year, S.domain, S.level, S.strand)) { const l = LEVELS.find((x) => countFor(S.year, S.domain, x[0], S.strand)); if (l) S.level = l[0]; }
    show(true); setScreen("start"); renderStart();
  }
  function renderStart(msg, limited) {
    const reading = S.domain === "reading";
    const strands = Object.keys(strandsFor(S.year, S.domain));
    const segs = LEVELS.map(([k]) => {
      const n = countFor(S.year, S.domain, k, S.strand), t = reading ? textsFor(S.year, k).texts : 0;
      const sub = !n ? L("none yet", "준비 중") : reading ? L(t === 1 ? "1 text in all" : `${t} texts in all`, `전체 지문 ${t}개`) : L(n === 1 ? "1 question" : `${n} questions`, `${n}문제`);
      return `<button type="button" class="np-seg-btn${k === S.level ? " on" : ""}" role="radio" aria-checked="${k === S.level}" data-np-level="${k}"${n ? "" : " disabled"}>${esc(levelName(k))}<small>${esc(sub)}</small></button>`;
    }).join("") + (autoOk() ? `<button type="button" class="np-seg-btn${S.level === "auto" ? " on" : ""}" role="radio" aria-checked="${S.level === "auto"}" data-np-level="auto">${esc(L("Auto", "자동"))}<small>${esc(L("adjusts to you", "실력에 맞춤"))}</small></button>` : "");
    const cats = [`<button type="button" class="np-cat${!S.strand ? " on" : ""}" data-np-strand="">${esc(L("All topics", "전체 주제"))}</button>`]
      .concat(strands.map((k) => `<button type="button" class="np-cat${S.strand === k ? " on" : ""}" data-np-strand="${esc(k)}">${esc(strandName(k))}</button>`)).join("");
    const total = S.level === "auto" ? LEVELS.reduce((a, [k]) => a + countFor(S.year, S.domain, k, S.strand), 0) : countFor(S.year, S.domain, S.level, S.strand);
    paint(`<div class="np">
      <button type="button" class="np-back" data-np-hub>← ${esc(L("NAPLAN Prep", "NAPLAN 준비"))}</button>
      <div class="np-start">
        <h2 class="np-start-title">✏️ ${esc(L(DOMAIN[S.domain][0] + " Practice", DOMAIN[S.domain][1] + " 연습"))}</h2>
        <p class="np-start-sub">${esc(reading ? readingRoundText() : L(`Year ${S.year} · 10 questions · hints and picture answers`, `${S.year}학년 · 10문제 · 힌트와 그림 해설`))}</p>
        ${S.level === "auto" ? `<p class="np-auto-note">${esc(L("Auto: 5 year-level questions first, then 5 more that are easier or harder depending on how you went. This is Koala Study Mate's own rule, not the real NAPLAN test's.", "자동: 먼저 학년 수준 5문제를 풀고, 결과에 따라 더 쉬운 문제나 더 어려운 문제 5개가 나와요. 코알라 스터디 메이트가 정한 규칙이고, 실제 NAPLAN 방식과는 달라요."))}</p>` : ""}
        <p class="np-lbl" id="np-lv-l">${esc(L("Level", "난이도"))}</p>
        <div class="np-seg" role="radiogroup" aria-labelledby="np-lv-l">${segs}</div>
        ${reading ? "" : `<p class="np-lbl" id="np-tp-l">${esc(L("Topic", "주제"))}</p>
        <div class="np-cats" role="group" aria-labelledby="np-tp-l"><button type="button" class="np-arr" data-np-scroll="-1" aria-label="${esc(L("Previous topics", "이전 주제"))}">‹</button><div class="np-cat-row" id="np-cat-row">${cats}</div><button type="button" class="np-arr" data-np-scroll="1" aria-label="${esc(L("More topics", "다음 주제"))}">›</button></div>`}
        ${msg ? `<p class="np-msg" role="status">${esc(msg)}</p>` : ""}
        <button type="button" class="np-go" data-np-go${total && !limited ? "" : " disabled"}>${esc(L("Start practice", "연습 시작"))} <span aria-hidden="true">→</span></button>
        <p class="np-note">${esc(L("Needs the internet · questions you did today won't come back", "인터넷이 필요해요 · 오늘 푼 문제는 다시 나오지 않아요"))}</p>
      </div></div>`);
    const row = $("np-cat-row"), on = row && row.querySelector(".np-cat.on");
    if (on) row.scrollLeft = Math.max(0, on.offsetLeft - row.firstElementChild.offsetLeft - 24);
    syncArrows();
  }
  function syncArrows() {
    const row = $("np-cat-row"); if (!row) return;
    const max = row.scrollWidth - row.clientWidth;
    play.querySelectorAll("[data-np-scroll]").forEach((b) => { b.disabled = max <= 2 || (b.dataset.npScroll === "-1" ? row.scrollLeft <= 2 : row.scrollLeft >= max - 2); });
  }
  async function startRound() {
    if (S.busy) return; S.busy = true;
    const p = prefs(); p.level = S.level; savePrefs();
    try {
      const r = await api("/naplan/practice/start", { year: S.year, domain: S.domain, level: S.level, strand: S.strand || undefined, n: S.level === "auto" ? 5 : 10, slot: slot(), exclude: currentUser ? undefined : guestSeen() });
      S.busy = false;
      if (!r.items || !r.items.length) {
        if (r.reason === "limit") return renderStart(limitMsg(r.limit), true);
        renderStart(r.reason === "done_today" ? (S.domain === "reading" ? L("You've done every question here today. Try another level, or come back tomorrow!", "오늘 여기 문제를 모두 풀었어요. 다른 난이도를 고르거나 내일 다시 와요!") : L("You've done every question here today. Try another level or topic, or come back tomorrow!", "오늘 여기 문제를 모두 풀었어요. 다른 난이도나 주제를 고르거나 내일 다시 와요!")) : L("No questions here yet.", "아직 문제가 없어요."));
        return;
      }
      Object.assign(S, { items: r.items, attemptId: r.attemptId, i: 0, res: [], exShown: false, adaptive: r.adaptive ? { stage: 1, path: ["yearlevel"] } : null });
      nextItem();
    } catch (e) {
      S.busy = false;
      renderStart(L("Couldn't reach the server. Check the internet and try again.", "서버에 연결하지 못했어요. 인터넷을 확인하고 다시 해 보세요."));
    }
  }

  // Phase 6: today's Practice allowance is used up (guests 10, free 30 per domain — admin NAPLAN settings)
  function limitMsg(l) {
    const cap = l && l.cap != null ? l.cap + " " : "";
    if (l && l.tier === "guest") return L(`That's today's ${cap}free ${DOMAIN[S.domain][0]} questions. Sign up free for more every day, or come back tomorrow!`, `오늘 ${DOMAIN[S.domain][1]} 무료 ${String(cap).trim()}문제를 다 풀었어요. 무료 가입하면 하루에 더 풀 수 있어요. 아니면 내일 다시 와요!`);
    return L(`That's today's ${cap}${DOMAIN[S.domain][0]} questions. Premium has no daily limit — or come back tomorrow!`, `오늘 ${DOMAIN[S.domain][1]} ${String(cap).trim()}문제를 다 풀었어요. 프리미엄은 하루 제한이 없어요. 아니면 내일 다시 와요!`);
  }

  /* ---------- worked example ---------- */
  const exKey = (strand) => `${S.year}:${S.domain}:${strand}`;
  async function getExample(strand) {
    if (S.examples[strand] !== undefined) return S.examples[strand];
    try { const r = await api(`/naplan/example?year=${S.year}&domain=${S.domain}&strand=${encodeURIComponent(strand)}&level=${S.level}`); S.examples[strand] = r.example || null; }
    catch (e) { S.examples[strand] = null; }
    return S.examples[strand];
  }
  function exampleSeen(strand) { try { return !!(progress.naplanExamples && progress.naplanExamples[exKey(strand)]); } catch (e) { return false; } }
  function markExample(strand) { try { progress.naplanExamples = progress.naplanExamples || {}; progress.naplanExamples[exKey(strand)] = 1; saveProgress(); } catch (e) { /* ignore */ } }
  function renderExample(ex, again) {
    setScreen("example");
    const steps = (ex.steps || []).map((st, k) => stepHtml(st, k)).join("");
    paint(`<div class="np">${topBar()}
      <div class="np-card np-ex">
        <p class="np-ex-tag">📘 ${esc(L("Worked example", "예제"))} · ${esc(strandName(ex.strand))}</p>
        <h3 class="np-ex-title">${esc(ex.title)}</h3>
        <p class="np-stem">${md(ex.stem)}</p>${fig(ex.figure)}
        <div class="np-steps">${steps}</div>
        <p class="np-ex-ans">${esc(L("Answer:", "답:"))} <b>${esc(ex.answerText)}</b></p>
        <button type="button" class="np-btn wide" data-np-exdone>${esc(again ? L("Back to the question", "문제로 돌아가기") : L("Got it — let's try one!", "알겠어요, 풀어 볼게요!"))}</button>
      </div></div>`);
    focusFirst("[data-np-exdone]");
  }

  /* ---------- question ---------- */
  function topBar() {
    const n = S.adaptive && S.adaptive.stage === 1 ? S.items.length * 2 : S.items.length, k = Math.min(S.i + (S.screen === "answered" ? 1 : 0), n);
    return `<div class="np-top"><button type="button" class="np-x" data-np-close aria-label="${esc(L("Stop practice", "연습 그만하기"))}">✕</button>
      <div class="np-prog" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${k}" aria-label="${esc(L("Progress", "진행"))}"><i style="width:${(k / n) * 100}%"></i></div>
      <span class="np-count">${Math.min(S.i + 1, n)} / ${n}</span></div>`;
  }
  async function nextItem() {
    const it = S.items[S.i];
    if (!it) return renderResult();
    Object.assign(S, { hints: [], picked: null, answered: null, t0: Date.now() });
    // a new topic gets its worked example first; in an All-topics round only one example per round (the rest come in later rounds)
    if (!exampleSeen(it.strand) && !S.exShown) {
      const ex = await getExample(it.strand);
      if (ex) { S.pendingExample = it.strand; S.exShown = true; return renderExample(ex); }
    }
    renderQuestion();
  }
  // long choices -> one per row (see longOptions in app.js)
  function optCls(it) { return window.longOptions && window.longOptions((it.options || []).map((o) => o.text), 24) ? " one-col" : ""; }
  function optionsHtml(it, a) {
    if (window.NaplanInputs && NaplanInputs.isNew(it)) return NaplanInputs.html(it, S.picked, a ? { answer: a.answer, given: a.given } : null);
    if (it.type === "mc") {
      return `<div class="np-opts${optCls(it)}" role="radiogroup" aria-label="${esc(L("Answer choices", "보기"))}">${it.options.map((o, k) => {
        let cls = "";
        if (a) cls = o.id === a.answer ? " ok" : o.id === a.given ? " bad" : "";
        else if (S.picked === o.id) cls = " pick";
        return `<button type="button" class="np-opt${cls}" role="radio" aria-checked="${S.picked === o.id || (a && a.given === o.id)}" data-np-opt="${esc(o.id)}"${a ? " disabled" : ""}><b aria-hidden="true">${"ABCD"[k] || k + 1}</b><span>${md(o.text)}</span></button>`;
      }).join("")}</div>`;
    }
    const v = a ? a.given : (S.typed || "");
    return `<div class="np-input"><input id="np-ans" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" ${it.domain === "numeracy" && it.numeric !== false ? 'inputmode="decimal"' : ""} aria-label="${esc(L("Your answer", "내 답"))}" value="${esc(v)}"${a ? " disabled" : ""} maxlength="40">${!a && it.year >= 7 && it.domain === "numeracy" && it.numeric !== false ? `<button type="button" class="np-neg" data-ni-neg="np-ans" aria-label="${esc(L("Add or remove a minus sign", "빼기 기호 넣기·빼기"))}">±</button>` : ""}${a ? "" : `<button type="button" class="np-btn" data-np-check>${esc(L("Check", "확인"))}</button>`}</div>`;
  }
  // Reading (Phase 9): the text before the question; the next question on the same text starts with it folded on phones
  function passageHtml(it, i) {
    if (!it.passage || !window.NaplanInputs) return "";
    const prev = S.items[i - 1], wide = matchMedia("(min-width: 900px)").matches;
    return NaplanInputs.passage(it, !wide && !!(prev && prev.passage && prev.passage.id === it.passage.id));
  }
  const rdWrap = (it, inner, i) => (it.passage ? `<div class="ni-rd">${passageHtml(it, i)}<div class="ni-rd-q">${inner}</div></div>` : inner);
  const canCheck = (it) => (it.type === "mc" ? !!S.picked : window.NaplanInputs && NaplanInputs.isNew(it) ? NaplanInputs.ready(it, S.picked) : true);
  function hintsHtml(it) {
    const shown = S.hints.map((h, k) => `<p><b>${esc(L("Hint", "힌트"))} ${k + 1}</b>${md(h)}</p>`).join("");
    return shown ? `<div class="np-hints" aria-live="polite">${shown}</div>` : "";
  }
  function renderQuestion(focusInput) {
    setScreen("question");
    const it = S.items[S.i];
    const left = it.hintCount - S.hints.length;
    const hintBtn = left > 0 ? `<button type="button" class="np-hintbtn" data-np-hint>💡 ${esc(S.hints.length ? L(`Show another hint (${S.hints.length} of ${it.hintCount} used)`, `힌트 더 보기 (${it.hintCount}개 중 ${S.hints.length}개 봄)`) : L("Need a hint?", "힌트가 필요해요?"))}</button>` : `<span></span>`;
    const exLink = S.examples[it.strand] ? `<button type="button" class="np-exlink" data-np-exagain>📘 ${esc(L("See the example again", "예제 다시 보기"))}</button>` : "";
    paint(`<div class="np">${topBar()}
      <p class="np-meta">${esc(L(DOMAIN[it.domain][0], DOMAIN[it.domain][1]))} · ${esc(strandName(it.strand))} · ${esc(levelName(lvOf(it)))}</p>
      ${rdWrap(it, `<div class="np-card">
        <div class="np-stem-row"><p class="np-stem" id="np-stem">${md(it.stem)}</p>${sayBtn(it)}</div>
        ${audioOf(it) ? `<button type="button" class="np-playword" data-np-audio>🔊 ${esc(L("Hear the word", "단어 듣기"))}</button><p class="np-err" id="np-audio-err" role="alert" hidden></p>` : ""}
        ${fig(it.figure, "", altOf(it))}
        ${optionsHtml(it, null)}
        <div class="np-hintbar">${hintBtn}${it.type !== "short" ? `<button type="button" class="np-btn" data-np-check${canCheck(it) ? "" : " disabled"}>${esc(L("Check", "확인"))}</button>` : ""}</div>
        ${hintsHtml(it)}
        <p class="np-err" id="np-err" role="alert" hidden></p>
        ${exLink}
      </div>`, S.i)}</div>`);
    if (focusInput !== false) { const inp = $("np-ans"); if (inp && matchMedia("(pointer: fine)").matches) inp.focus(); }
    // listen-and-write: play the word once when the question first appears
    if (audioOf(it) && !S.heard[it.id]) { S.heard[it.id] = true; playWord(it); }
  }
  // Spelling: a read-aloud of the question would say the misspelt word as the right one, so spelling questions get
  // no read-aloud button; listen-and-write questions play their recorded word instead (pre-made mp3, no word in the URL).
  const audioOf = (it) => (it.accessibility && it.accessibility.audioUrl) || "";
  function sayBtn(it) {
    if (it.strand === "spelling") return "";
    return `<button type="button" class="np-say" data-np-say aria-label="${esc(L("Read the question aloud", "문제 읽어 주기"))}">🔊</button>`;
  }
  let player = null;
  function playWord(it) {
    try { if (player) player.pause(); } catch (e) { /* ignore */ }
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    player = new Audio(audioOf(it));
    const fail = () => { const e = $("np-audio-err"); if (e) { e.textContent = L("The sound could not play. Check your volume and try again.", "소리를 재생하지 못했어요. 음량을 확인하고 다시 눌러 주세요."); e.hidden = false; } };
    player.addEventListener("error", fail);
    const p = player.play();
    if (p && p.catch) p.catch((err) => { if (err && err.name !== "NotAllowedError") fail(); });
  }
  async function showHint() {
    const it = S.items[S.i];
    if (S.busy || S.answered || S.hints.length >= it.hintCount) return;
    S.busy = true;
    const inp = $("np-ans"); if (inp) S.typed = inp.value;
    try {
      const r = await api("/naplan/practice/hint", { attemptId: S.attemptId, itemId: it.id, n: S.hints.length + 1 });
      S.hints = r.hints || S.hints;
    } catch (e) { /* keep the question as it is */ }
    S.busy = false;
    renderQuestion(false);
    const last = play.querySelector(".np-hints p:last-child"); if (last) last.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  async function check() {
    const it = S.items[S.i];
    if (S.busy || S.answered) return;
    let given;
    if (it.type === "mc") { if (!S.picked) return; given = S.picked; }
    else if (window.NaplanInputs && NaplanInputs.isNew(it)) { if (!NaplanInputs.ready(it, S.picked)) return; given = S.picked; }
    else { const inp = $("np-ans"); given = inp ? inp.value.trim() : ""; S.typed = given; if (!given) { if (inp) inp.focus(); return; } }
    S.busy = true;
    const btn = play.querySelector("[data-np-check]"); if (btn) btn.disabled = true;
    try {
      const r = await api("/naplan/practice/answer", { attemptId: S.attemptId, itemId: it.id, answer: given, hintsUsed: S.hints.length, ms: Date.now() - S.t0 });
      S.busy = false;
      S.answered = Object.assign({ given }, r);
      // Phase 6 coins: the server says how much (first answer only, half with a hint, daily cap); the wallet key pays once
      const coins = window.naplanCoins ? naplanCoins(r.coins, "naplan") : 0;
      S.answered.coinsNow = coins;
      S.res[S.i] = { item: it, given, correct: !!r.correct, hintsUsed: r.hintsUsed || S.hints.length, exp: r, coins };
      addGuestSeen(it.id);
      try { if (r.correct) playCorrectSfx(); else playWrongSfx(); } catch (e) { /* sounds are optional */ }
      renderAnswered();
    } catch (e) {
      S.busy = false;
      if (e.status === 429) { // today's allowance ran out mid-round
        S.limitNote = limitMsg(e.data && e.data.limit);
        if (S.res.filter(Boolean).length) return renderResult();
        return renderStart(S.limitNote, true);
      }
      if (btn) btn.disabled = false;
      const err = $("np-err");
      if (err) { err.hidden = false; err.textContent = L("Couldn't check your answer. Check the internet and try again.", "답을 확인하지 못했어요. 인터넷을 확인하고 다시 해 보세요."); }
    }
  }
  function answerText(it, a) {
    if (window.NaplanInputs && NaplanInputs.isNew(it)) return NaplanInputs.text(it, a.answer);
    if (it.type === "mc") { const k = it.options.findIndex((o) => o.id === a.answer); return k >= 0 ? `${"ABCD"[k]}: ${it.options[k].text}` : String(a.answer); }
    if (a.answer && Array.isArray(a.answer.accept)) return a.answer.accept[0];
    return String(a.answer);
  }
  function givenText(it, given) {
    if (it.type === "mc") { const k = it.options.findIndex((o) => o.id === given); return k >= 0 ? `${"ABCD"[k]}: ${it.options[k].text}` : given; }
    if (window.NaplanInputs && NaplanInputs.isNew(it)) return NaplanInputs.text(it, given);
    return given;
  }
  function stepHtml(st, k) {
    const ph = PHASE[st.phase];
    return `<div class="np-step"><span class="np-step-n" aria-hidden="true">${k + 1}</span><div class="np-step-tx">${ph ? `<h4>${esc(L(ph[0], ph[1]))}</h4>` : ""}<p>${md(st.text)}</p></div>${fig(st.figure, "np-step-fig")}</div>`;
  }
  // add a full stop unless the text already ends with one (".", "?", "!")
  function endStop(t) { return /[.?!]$/.test(String(t || "").trim()) ? "" : "."; }
  function resultBlock(it, a) {
    const hinted = a.correct && (a.hintsUsed || 0) > 0;
    const head = a.correct
      ? `<div class="np-res ${hinted ? "np-res-hint" : "ok"}"><span class="np-res-ic" aria-hidden="true">${hinted ? "💡" : "✓"}</span><div><h3>${esc(hinted ? L("Correct — with a hint", "정답 — 힌트를 썼어요") : L("Correct!", "정답이에요!"))}</h3><p>${esc(hinted ? L("Next time, try it without the hint.", "다음엔 힌트 없이 해 봐요.") : L("Great thinking.", "잘 생각했어요."))}</p></div></div>`
      : window.NaplanInputs && NaplanInputs.isNew(it)
        ? `<div class="np-res bad"><span class="np-res-ic" aria-hidden="true">!</span><div><h3>${esc(L("Not quite", "아쉬워요"))}</h3><p>${esc(it.type === "drag" ? L("Green cards are in the right place. The right order is shown above.", "초록 카드는 맞는 자리예요. 알맞은 순서는 위에 있어요.") : L("The right answer is marked in green above.", "정답은 위에 초록색으로 표시했어요."))}</p></div></div>`
      : `<div class="np-res bad"><span class="np-res-ic" aria-hidden="true">!</span><div><h3>${esc(L("Not quite", "아쉬워요"))}</h3><p>${esc(L("The answer is", "정답은"))} <b>${esc(answerText(it, a))}</b>${esc(L(endStop(answerText(it, a)) + (it.type === "mc" ? " You chose " : " You wrote "), ". 내 답: "))}${esc(givenText(it, a.given))}${esc(L(endStop(givenText(it, a.given)), ""))}</p></div></div>`;
    const mistake = !a.correct && a.mistake ? `<p class="np-mistake"><b>${esc(L("What happened:", "왜 틀렸을까:"))}</b> ${md(a.mistake)}</p>` : "";
    const steps = ((a.explain && a.explain.steps) || []).map((st, k) => stepHtml(st, k)).join("");
    return `${head}${mistake}<div class="np-steps">${steps}</div>${tipHtml(a)}`;
  }
  // Korean edition (Phase 8): a common mistake for Korean-speaking students, sent only with Korean explanations
  function tipHtml(a) {
    return a && a.tip && currentLang === "ko" ? `<p class="np-tip"><b>${esc("한국 학생 팁")}</b> ${md(a.tip)}</p>` : "";
  }
  function renderAnswered() {
    setScreen("answered");
    const it = S.items[S.i], a = S.answered, last = S.i >= S.items.length - 1;
    paint(`<div class="np">${topBar()}
      <p class="np-meta">${esc(L(DOMAIN[it.domain][0], DOMAIN[it.domain][1]))} · ${esc(strandName(it.strand))} · ${esc(levelName(lvOf(it)))}</p>
      ${rdWrap(it, `<div class="np-card">
        <p class="np-stem">${md(it.stem)}</p>${fig(it.figure, "", altOf(it))}
        ${optionsHtml(it, a)}
        ${hintsHtml(it)}
      </div>`, S.i)}
      <div class="np-card np-explain" aria-live="polite">${resultBlock(it, a)}${coinLine(a)}
        <button type="button" class="np-btn wide" data-np-next>${esc(last ? L("See my results", "결과 보기") : L("Next question →", "다음 문제 →"))}</button>
      </div></div>`);
    const ex = play.querySelector(".np-explain");
    if (ex) setTimeout(() => ex.scrollIntoView({ block: "start", behavior: "smooth" }), 60);
    focusFirst("[data-np-next]", true);
  }
  function coinLine(a) {
    if (a.coinsNow) return coinHtml(a.coinsNow, "", L(" Koala Coins", " 코알라 코인"));
    if (a.coins && a.coins.capped) return `<p class="np-coin np-coin-off">${esc(L("You've earned all of today's NAPLAN coins. Keep practising!", "오늘 NAPLAN 코인은 다 모았어요. 연습은 계속할 수 있어요!"))}</p>`;
    return "";
  }
  function focusFirst(sel, noScroll) { const b = play.querySelector(sel); if (b) b.focus({ preventScroll: !!noScroll }); }

  /* ---------- round result ---------- */
  // Phase 10: after stage 1, ask the server for 5 more at the level the result points to
  async function adaptiveNext() {
    if (S.busy) return; S.busy = true;
    const res = S.res.filter(Boolean);
    const score = res.reduce((a, r) => a + (r.correct ? (r.hintsUsed ? 0.5 : 1) : 0), 0);
    let r = null;
    try { r = await api("/naplan/practice/next", { attemptId: S.attemptId, year: S.year, domain: S.domain, strand: S.strand || undefined, score, stage1: S.items.map((x) => x.id), exclude: currentUser ? undefined : guestSeen() }); }
    catch (e) { r = null; }
    S.busy = false;
    S.adaptive.stage = 2;
    if (!r || !r.items || !r.items.length) { if (r && r.limit && r.limit.left <= 0) S.limitNote = limitMsg(r.limit); return renderResult(); }
    S.adaptive.path.push(r.level);
    S.items = S.items.concat(r.items);
    setScreen("example");
    const up = r.level === "advanced", down = r.level === "foundation";
    paint(`<div class="np">${topBar()}<div class="np-card np-stage">
      <p class="np-ex-tag">${esc(L("Part 2", "2단계"))}</p>
      <h3 class="np-ex-title">${esc(up ? L("Great work — here come some harder ones!", "잘했어요! 이번엔 조금 더 어려운 문제예요.") : down ? L("Let's build up with some easier ones.", "조금 쉬운 문제로 차근차근 다져 봐요.") : L("Nice — 5 more at this level.", "좋아요! 같은 수준으로 5문제 더 풀어요."))}</h3>
      <p>${esc(L(`Part 1: ${score} out of 5. Next: ${levelName(r.level)}.`, `1단계: 5문제 중 ${score}점 · 다음: ${levelName(r.level)}`))}</p>
      <button type="button" class="np-btn wide" data-np-stage2>${esc(L("Keep going →", "계속하기 →"))}</button></div></div>`);
    focusFirst("[data-np-stage2]");
  }
  function renderResult() {
    setScreen("result");
    const res = S.res.filter(Boolean), n = res.length;
    const right = res.filter((r) => r.correct), noHint = right.filter((r) => !r.hintsUsed).length, withHint = right.length - noHint;
    const byStrand = {};
    res.forEach((r) => { (byStrand[r.item.strand] = byStrand[r.item.strand] || []).push(r); });
    const topics = Object.keys(byStrand).map((k) => {
      const list = byStrand[k], ok = list.filter((r) => r.correct).length;
      const squares = list.map((r) => `<i class="${r.correct ? (r.hintsUsed ? "h" : "ok") : "x"}"></i>`).join("");
      return `<div class="np-topic"><b>${esc(strandName(k))}</b><span class="np-mini" aria-hidden="true">${squares}</span><span class="np-topic-n">${ok}/${list.length}</span></div>`;
    }).join("");
    const wrong = res.map((r, k) => ({ r, k: S.res.indexOf(r) })).filter((x) => !x.r.correct);
    const weakest = Object.keys(byStrand).sort((a, b) => byStrand[b].filter((r) => !r.correct).length - byStrand[a].filter((r) => !r.correct).length)[0];
    const weakWrong = weakest && byStrand[weakest].some((r) => !r.correct);
    const coins = res.reduce((t, r) => t + (r.coins || 0), 0);
    const cheer = n && right.length === n ? L("Perfect round! 🌟", "모두 맞혔어요! 🌟") : right.length >= n * 0.7 ? L("Great effort! 🐨", "아주 잘했어요! 🐨") : L("Good practice — every try helps! 🐨", "좋은 연습이었어요. 하나씩 늘고 있어요! 🐨");
    paint(`<div class="np">
      <div class="np-card np-score-card"><div class="np-split np-split3"><div class="np-score"><div class="np-big">${right.length}<small>/${n}</small></div><p>${esc(cheer)}</p></div><div><b>${noHint}</b><span>${esc(L("right without hints", "힌트 없이 맞힘"))}</span></div><div class="h"><b>${withHint}</b><span>${esc(L("right with a hint", "힌트 쓰고 맞힘"))}</span></div></div>
        ${coins ? coinHtml(coins, L("This round ", "이번 라운드 "), L(" Koala Coins", " 코알라 코인")) : ""}
        ${S.adaptive ? `<p class="np-auto-note">${esc(L("Auto path: ", "자동 경로: "))}${S.adaptive.path.map((l) => esc(levelName(l))).join(" → ")}</p>` : ""}
        ${S.limitNote ? `<p class="np-msg" role="status">${esc(S.limitNote)}</p>` : ""}</div>
      <h3 class="np-sec-title">${esc(L("Topics", "주제별"))}</h3>
      <div class="np-card np-topics">${topics}<p class="np-key"><i class="ok"></i>${esc(L("no hint", "힌트 없이"))} <i class="h"></i>${esc(L("with a hint", "힌트 씀"))} <i class="x"></i>${esc(L("not yet", "다시 해 봐요"))}</p></div>
      ${wrong.length ? `<h3 class="np-sec-title">${esc(L(`Look again (${wrong.length})`, `다시 보기 (${wrong.length})`))}</h3><div class="np-wrongs">${wrong.map(({ r, k }) => `<button type="button" class="np-wrong" data-np-review="${k}"><span>${esc(plain(r.item.stem).replace(/\s+/g, " ").slice(0, 70))}${plain(r.item.stem).length > 70 ? "…" : ""}</span><em>${esc(L("See how →", "풀이 보기 →"))}</em></button>`).join("")}</div>` : ""}
      <div class="np-btns">
        ${weakWrong ? `<button type="button" class="np-btn wide" data-np-again="${esc(weakest)}">${esc(L(`Practise ${strandName(weakest)} again`, `${strandName(weakest)} 다시 연습`))}</button>` : `<button type="button" class="np-btn wide" data-np-again="">${esc(L("Another round", "한 번 더"))}</button>`}
        <button type="button" class="np-btn wide ghost" data-np-hub>${esc(L("Back to NAPLAN Prep", "NAPLAN 준비로 돌아가기"))}</button>
      </div>
      <p class="np-disc">${esc(DISCLAIMER())}</p></div>`);
    // start at the top so the score and the coins flying in are seen (the buttons still get keyboard focus)
    focusFirst(".np-btns .np-btn", true);
    try { play.scrollIntoView({ block: "start" }); } catch (e) { /* ignore */ }
    if (coins && !S.coinsShown) { S.coinsShown = true; animateCoins(play); } // once per round (not again after "Back to my results")
  }
  function renderReview(k) {
    const r = S.res[k]; if (!r) return;
    setScreen("review");
    document.body.classList.remove("nap-playing");
    const a = Object.assign({ given: r.given }, r.exp);
    paint(`<div class="np">
      <button type="button" class="np-back" data-np-results>← ${esc(L("Back to my results", "결과로 돌아가기"))}</button>
      ${r.item.passage && window.NaplanInputs ? NaplanInputs.passage(r.item, false) : ""}
      <div class="np-card"><p class="np-meta">${esc(strandName(r.item.strand))} · ${esc(levelName(lvOf(r.item)))}</p><p class="np-stem">${md(r.item.stem)}</p>${fig(r.item.figure, "", altOf(r.item))}${optionsHtml(r.item, a)}</div>
      <div class="np-card np-explain">${resultBlock(r.item, a)}<button type="button" class="np-btn wide ghost" data-np-results>${esc(L("Back to my results", "결과로 돌아가기"))}</button></div></div>`);
    focusFirst("[data-np-results]");
  }

  /* ---------- leaving ---------- */
  function toHub() {
    S = null;
    document.body.classList.remove("nap-playing");
    play.hidden = true; play.innerHTML = ""; hub.hidden = false;
    window.scrollTo(0, 0);
  }
  async function closeRound() {
    const mid = S && (S.screen === "question" || S.screen === "answered" || S.screen === "example") && S.res.filter(Boolean).length < S.items.length;
    if (mid) {
      let ok = true;
      try { ok = await kidConfirm(L("Stop this round? Questions you've answered still count as done today.", "이번 라운드를 그만할까요? 이미 푼 문제는 오늘 푼 것으로 남아요."), L("Stop", "그만하기"), L("Keep going", "계속하기")); } catch (e) { ok = true; }
      if (!ok) return;
    }
    toHub();
  }

  /* ---------- events ---------- */
  play.addEventListener("click", (e) => {
    const t = e.target.closest("button"); if (!t || t.disabled || !S) return;
    // Phase 9 answer types (multi / drag / hotspot)
    if (S.screen === "question" && !S.answered && window.NaplanInputs) {
      const it = S.items[S.i];
      if (it && NaplanInputs.isNew(it)) {
        const v = NaplanInputs.click(t, it, S.picked);
        if (v !== undefined) {
          const sel = t.dataset.niOpt ? `[data-ni-opt="${t.dataset.niOpt}"]` : t.dataset.niWord ? `[data-ni-word="${t.dataset.niWord}"]` : "[data-ni-put], [data-ni-take], [data-np-check]";
          S.picked = v; renderQuestion(false);
          const f = play.querySelector(sel); if (f) f.focus({ preventScroll: true });
          return;
        }
      }
    }
    if (t.hasAttribute("data-np-hub")) return toHub();
    if (t.hasAttribute("data-np-close")) return closeRound();
    if (t.dataset.npLevel) { S.level = t.dataset.npLevel; return renderStart(); }
    if (t.dataset.npStrand !== undefined) {
      S.strand = t.dataset.npStrand || null;
      if (S.level !== "auto" && !countFor(S.year, S.domain, S.level, S.strand)) { const l = LEVELS.find((x) => countFor(S.year, S.domain, x[0], S.strand)); if (l) S.level = l[0]; }
      return renderStart();
    }
    if (t.dataset.npScroll) { const row = $("np-cat-row"); if (row) { row.scrollBy({ left: Number(t.dataset.npScroll) * row.clientWidth * 0.7, behavior: "smooth" }); setTimeout(syncArrows, 350); } return; }
    if (t.hasAttribute("data-np-go")) return startRound();
    if (t.hasAttribute("data-np-exdone")) { if (S.pendingExample) { markExample(S.pendingExample); S.pendingExample = null; } return renderQuestion(); }
    if (t.hasAttribute("data-np-exagain")) { const ex = S.examples[S.items[S.i].strand]; const inp = $("np-ans"); if (inp) S.typed = inp.value; if (ex) renderExample(ex, true); return; }
    if (t.dataset.npOpt) { if (S.answered) return; S.picked = t.dataset.npOpt; play.querySelectorAll("[data-np-opt]").forEach((b) => { const on = b.dataset.npOpt === S.picked; b.classList.toggle("pick", on); b.setAttribute("aria-checked", on); }); const c = play.querySelector("[data-np-check]"); if (c) c.disabled = false; return; }
    if (t.hasAttribute("data-np-hint")) return showHint();
    if (t.hasAttribute("data-np-check")) return check();
    if (t.hasAttribute("data-np-audio")) { const e2 = $("np-audio-err"); if (e2) e2.hidden = true; return playWord(S.items[S.i]); }
    if (t.hasAttribute("data-np-say")) { try { speak(plain(S.items[S.i].stem)); } catch (err) { /* no speech */ } return; }
    if (t.hasAttribute("data-np-next")) { S.i++; S.typed = ""; if (S.adaptive && S.adaptive.stage === 1 && S.i >= S.items.length) return adaptiveNext(); return nextItem(); }
    if (t.hasAttribute("data-np-stage2")) return nextItem();
    if (t.dataset.npReview) return renderReview(Number(t.dataset.npReview));
    if (t.hasAttribute("data-np-results")) return renderResult();
    if (t.dataset.npAgain !== undefined) { const req = { year: S.year, domain: S.domain, level: S.level, strand: t.dataset.npAgain || S.strand }; openStart(req); return startRound(); }
  });
  play.addEventListener("scroll", syncArrows, true);
  play.addEventListener("input", (e) => { if (e.target.id === "np-ans") S.typed = e.target.value; });
  document.addEventListener("keydown", (e) => {
    if (!active() || e.altKey || e.ctrlKey || e.metaKey) return;
    if (document.querySelector(".kid-confirm-overlay:not([hidden]), #kid-confirm-overlay:not([hidden])")) return;
    const inInput = e.target && e.target.id === "np-ans";
    if (e.key === "Enter") {
      // a focused option: Enter checks (Space still picks); any other focused button handles Enter itself
      const onOpt = e.target && e.target.matches && e.target.matches("[data-np-opt]");
      if (e.target && e.target.matches && e.target.matches("[data-ni-opt], [data-ni-word], [data-ni-put], [data-ni-take], [data-ni-reset]")) return; // the button itself handles Enter
      if (onOpt && S.screen === "question" && S.picked != null) { e.preventDefault(); check(); return; }
      if (e.target && e.target.tagName === "BUTTON" && !inInput && !onOpt) return;
      if (S.screen === "question") { e.preventDefault(); check(); }
      else if (S.screen === "answered") { e.preventDefault(); S.i++; S.typed = ""; if (S.adaptive && S.adaptive.stage === 1 && S.i >= S.items.length) adaptiveNext(); else nextItem(); }
      return;
    }
    if (inInput || S.screen !== "question") return;
    const it = S.items[S.i];
    if (e.key === "h" || e.key === "H") { e.preventDefault(); showHint(); return; }
    if (it.type === "mc") {
      const k = "1234".indexOf(e.key) >= 0 ? "1234".indexOf(e.key) : "abcd".indexOf(e.key.toLowerCase());
      if (k >= 0 && it.options[k]) { e.preventDefault(); const b = play.querySelector(`[data-np-opt="${it.options[k].id}"]`); if (b) { b.click(); b.focus(); } }
    }
  });

  // shared with the Full Test player (naplan-test.js): same question text, pictures and explanation blocks
  window.NaplanUI = { coinHtml, animateCoins, optCls, api, md, esc, plain, fig, flushFigs, altOf, audioOf, stepHtml, resultBlock, tipHtml, answerText, givenText, strandName, slot, DOMAIN, DISCLAIMER, L };
  window.NaplanPractice = {
    open: openStart,
    leave() { if (S) toHub(); },
    get active() { return active(); },
    // the site language changed: redraw the start box or results now; a question being answered keeps the
    // pick/typing and its hints, and the next question comes in the new language
    relocalize() { if (!S || !active()) return; if (S.screen === "start") renderStart(); else if (S.screen === "result") renderResult(); },
  };
  // the hub's Practice tiles start here
  const prevStart = NaplanHub.onStart;
  NaplanHub.onStart = (req) => { if (req.mode === "practice") return openStart(req); if (typeof prevStart === "function") return prevStart(req); return NaplanHub.notReady(req); };
})();
