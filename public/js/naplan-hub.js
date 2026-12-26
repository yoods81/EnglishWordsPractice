// NAPLAN Prep hub (Phase 2, design A — 2026-12-06): view #view-naplan, the home "Test prep" card (H1),
// the desktop menu button and the small "NAPLAN Prep →" link under the Quiz / Spelling / Flashcards start boxes.
// Entrances stay hidden until GET /api/naplan/meta says { open: true } (admin now; everyone once NAPLAN_PUBLIC is on).
// The target NAPLAN year is kept in progress.naplanYear: per child profile for Premium (progress syncs per slot),
// on this device for guests and free accounts. Until a year is chosen it follows the study level.
// Uses app.js globals: currentLang, currentLevel, savedLevels, progress, saveProgress, goToTab, showNotice,
// currentViewName, escapeHtml. Practice (Phase 3) and Full Test (Phase 5) plug in through NaplanHub.onStart.
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const L = (en, ko) => (currentLang === "ko" ? ko : en);
  const esc = (s) => escapeHtml(String(s == null ? "" : s));
  const ALL_YEARS = [3, 5, 7, 9];
  const LEVEL_YEAR = { elem_low: 3, elem_high: 5, middle: 7, high: 9 };
  const DISCLAIMER = {
    en: "Koala Study Mate provides independently developed NAPLAN-style practice materials. It is not affiliated with, endorsed by, or operated by ACARA or any Australian government education authority. Practice results are not official NAPLAN results.",
    ko: "Koala Study Mate는 NAPLAN 형식을 참고해 직접 만든 연습 자료를 제공합니다. ACARA나 호주 정부 교육 기관과 관련이 없으며, 그 기관이 인정하거나 운영하는 서비스가 아닙니다. 연습 결과는 공식 NAPLAN 결과가 아닙니다.",
  };
  let meta = null;     // /api/naplan/meta answer (null until it arrives or when it fails)
  let metaAt = 0;
  let loading = null;

  /* ---------- target year ---------- */
  function defaultYear() {
    let lv = null;
    try { lv = (savedLevels && savedLevels.en) || currentLevel; } catch (e) { /* app.js not ready */ }
    return LEVEL_YEAR[lv] || 3;
  }
  // Year from a public NAPLAN page (/?naplan=5): used for this visit and this child only, until a year is tapped.
  // Not saved for members, so the link can't change the year a child has chosen.
  let link = null; // { year, who }
  const who = () => `${(typeof currentUser !== "undefined" && currentUser && currentUser.id) || ""}:${typeof activeProfileNum === "number" ? activeProfileNum : 0}`;
  function targetYear() {
    if (link && link.who === who()) return link.year;
    let y = null;
    try { y = progress && progress.naplanYear; } catch (e) { /* ignore */ }
    return ALL_YEARS.includes(y) ? y : defaultYear();
  }
  function setTargetYear(y) {
    if (!ALL_YEARS.includes(y)) return;
    link = null;
    try { progress.naplanYear = y; saveProgress(); } catch (e) { /* storage unavailable: keep for this visit only */ }
  }
  const liveYears = () => (meta && Array.isArray(meta.years) ? meta.years : [3, 5]);

  /* ---------- server meta ---------- */
  function loadMeta(force) {
    if (loading) return force ? loading.then(() => loadMeta(true)) : loading;
    if (!force && meta && Date.now() - metaAt < 60000) return Promise.resolve(meta);
    loading = fetch("/api/naplan/meta", { credentials: "same-origin", cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null)).catch(() => null)
      .then((m) => { loading = null; if (m) { meta = m; metaAt = Date.now(); } syncEntrances(); return meta; });
    return loading;
  }
  const isOpen = () => !!(meta && meta.open);

  /* ---------- entrances: home card, desktop menu, Study start-box links ---------- */
  const STUDY_SCREENS = ["quiz-start-screen", "spelling-start-screen", "flash-start-screen"];
  function ensureStudyLinks() {
    STUDY_SCREENS.forEach((id) => {
      const screen = $(id);
      // inside the start card (the start screen itself is a flex row), so it hides with the start box during a round
      const box = screen && (screen.querySelector(".sp-start-card") || screen);
      if (!box || box.querySelector(".nap-study-link")) return;
      const p = document.createElement("p");
      p.className = "nap-study-link nap-entry";
      p.hidden = true;
      p.innerHTML = '<button type="button" class="nap-study-btn" data-nap-go></button>';
      box.appendChild(p);
    });
  }
  function syncEntrances() {
    ensureStudyLinks();
    const open = isOpen();
    document.querySelectorAll(".nap-entry").forEach((el) => { el.hidden = !open; });
    document.querySelectorAll(".nap-study-btn").forEach((b) => {
      b.textContent = L("Getting ready for NAPLAN? NAPLAN Prep →", "NAPLAN 준비 중이라면? NAPLAN 준비 →");
    });
    renderHomeHero();
    const d = $("nap-home-desc");
    const doms = liveYears().includes(targetYear()) && meta && meta.liveDomains ? (meta.liveDomains[targetYear()] || []) : ["numeracy", "conventions"];
    const names = doms.map((k) => L(DOMAIN_INFO[k].en.replace(" of Language", ""), DOMAIN_INFO[k].ko));
    if (d) d.textContent = liveYears().includes(targetYear()) ? L(`Year ${targetYear()} · ${names.join(", ")} practice and full tests`, `${targetYear()}학년 · ${names.join("·")} 연습과 실전 시험`)
      : L(`Years 3 & 5 practice and full tests · Year ${targetYear()} coming soon`, `3·5학년 연습과 실전 시험 · ${targetYear()}학년은 준비 중`);
    // Someone who lost access (reload with the hub open, switch turned off) goes back home.
    if (!open && meta && typeof currentViewName === "function" && currentViewName() === "naplan") goToTab("landing");
  }

  /* ---------- home hero card: gold card + D-day to the next NAPLAN (mockups 4 + 2, 2026-12-08) ---------- */
  function sydneyToday() {
    try { return new Date().toLocaleDateString("en-CA", { timeZone: "Australia/Sydney" }); } catch (e) { return new Date().toISOString().slice(0, 10); }
  }
  function daysTo(ymd) {
    const a = Date.parse(sydneyToday() + "T00:00:00Z"), b = Date.parse(ymd + "T00:00:00Z");
    return isNaN(a) || isNaN(b) ? null : Math.round((b - a) / 86400000);
  }
  function renderHomeHero() {
    const box = $("nap-hero");
    if (!box) return;
    const w = meta && meta.nextWindow;
    const n = w && w.from ? daysTo(w.from) : null;
    const end = w && w.to ? daysTo(w.to) : null;
    const yr = w && w.from ? w.from.slice(0, 4) : "";
    let dday = "";
    if (n != null && n > 0) {
      dday = `<div class="nap-hero-dd"><span class="nap-hero-num">D-${n}<small>NAPLAN ${esc(yr)}</small></span><span class="nap-hero-left">${currentLang === "ko" ? `NAPLAN까지<br>${n}일 남았어요!` : esc(`${n} day${n > 1 ? "s" : ""} to NAPLAN!`)}</span></div>`;
    } else if (n != null && end != null && end >= 0) {
      dday = `<div class="nap-hero-dd"><span class="nap-hero-num">D-DAY<small>NAPLAN ${esc(yr)}</small></span><span class="nap-hero-left">${esc(L("NAPLAN is on now — good luck!", "지금 NAPLAN 기간이에요. 힘내요!"))}</span></div>`;
    }
    box.innerHTML = `${dday}
      <div class="nap-hero-t">${esc(L("Practise like the real test", "실제 시험처럼 연습하는"))}<br><b>${esc(L("NAPLAN Prep", "NAPLAN 준비"))}</b></div>
      <ul class="nap-hero-f"><li>✏️ ${esc(L("Hints & picture answers", "힌트·그림 해설"))}</li><li>⏱️ ${esc(L("Timed full tests", "실전 타이머 시험"))}</li><li>📈 ${esc(L("Progress by topic", "주제별 실력 확인"))}</li></ul>
      <button type="button" class="nap-hero-go" data-nap-go>${esc(L("Start →", "시작하기 →"))}</button>`;
  }

  /* ---------- hub ---------- */
  const DOMAIN_INFO = {
    numeracy: { ico: "123", en: "Numeracy", ko: "수리력", practice: ["Examples, hints & picture answers", "예시·힌트·그림 해설"] },
    conventions: { ico: "Aa", en: "Conventions of Language", ko: "언어 규칙", practice: ["Spelling, grammar & punctuation", "철자·문법·문장 부호"] },
    reading: { ico: "📖", en: "Reading", ko: "읽기", practice: ["Read a text, answer questions", "글을 읽고 문제 풀기"] },
  };
  // Phase 9: a domain shows its tiles once the year has it (meta.liveDomains); older servers: Reading not yet
  const domainLive = (y, d) => (meta && meta.liveDomains ? (meta.liveDomains[y] || []).includes(d) : d !== "reading");
  function practiceCount(year, domain) {
    const c = meta && meta.counts && meta.counts[year + ":" + domain];
    return c ? Object.values(c).reduce((a, b) => a + (Number(b) || 0), 0) : 0;
  }
  function tile({ ico, title, desc, attrs, locked }) {
    return `<button type="button" class="landing-tile nap-tile${locked ? " nap-tile-lock" : ""}" ${attrs || ""}>
      <span class="landing-tile-icon" aria-hidden="true">${ico}</span>
      <span class="landing-tile-body"><span class="landing-tile-title">${esc(title)}</span><span class="landing-tile-desc">${esc(desc)}</span></span>
      ${locked && ico !== "🔒" ? '<span class="nav-badge landing-tile-badge" aria-hidden="true">🔒</span>' : ""}
    </button>`;
  }
  function fmtWindow(w) {
    if (!w || !w.from || !w.to) return "";
    const a = new Date(w.from + "T00:00:00"), b = new Date(w.to + "T00:00:00");
    if (isNaN(a) || isNaN(b)) return "";
    const mon = (d) => d.toLocaleString(currentLang === "ko" ? "ko-KR" : "en-AU", { month: "long" });
    return currentLang === "ko"
      ? `다음 NAPLAN: ${a.getFullYear()}년 ${a.getMonth() + 1}월 ${a.getDate()}일 ~ ${b.getMonth() + 1}월 ${b.getDate()}일`
      : `Next NAPLAN: ${a.getDate()}–${b.getDate()} ${mon(b)} ${b.getFullYear()}`;
  }
  // tests missing from meta (older server) = treat as ready, the test screen then explains
  const testReady = (y, d) => !(meta && meta.tests) || (meta.tests[y + ":" + d] || 0) > 0;
  function render() {
    const box = $("nap-hub");
    if (!box) return;
    const year = targetYear();
    const live = liveYears().includes(year);
    const bar = ALL_YEARS.map((y) => {
      const soon = !liveYears().includes(y);
      return `<button type="button" class="nap-year${y === year ? " on" : ""}${soon ? " soon" : ""}" role="radio" aria-checked="${y === year}" data-nap-year="${y}">${esc(L(`Year ${y}`, `${y}학년`))}${soon ? `<small>${esc(L("soon", "준비 중"))}</small>` : ""}</button>`;
    }).join("");
    const sections = Object.keys(DOMAIN_INFO).map((d) => {
      const info = DOMAIN_INFO[d];
      const mins = meta && meta.minutes && meta.minutes[year + ":" + d];
      const ready = live && practiceCount(year, d) > 0;
      const tiles = live && (domainLive(year, d) || d !== "reading")
        ? tile({ ico: "✏️", title: L("Practice", "연습"), desc: ready ? L(...info.practice) : L("Questions coming soon", "문제 준비 중"), attrs: `data-nap-start="practice" data-domain="${d}"`, locked: !ready })
          + tile({ ico: "⏱️", title: L("Full Test", "실전 시험"), desc: !testReady(year, d) ? L("Test coming soon", "시험 준비 중") : mins ? L(`${mins} min · like the real test`, `${mins}분 · 실제 시험처럼`) : L("Like the real test", "실제 시험처럼"), attrs: `data-nap-start="test" data-domain="${d}"`, locked: !testReady(year, d) })
        : tile({ ico: "🔒", title: L("Coming soon", "준비 중"), desc: d === "reading" && live ? L("Reading texts are on the way", "읽기 지문을 준비하고 있어요") : L(`Year ${year} is on the way`, `${year}학년 문제를 준비하고 있어요`), attrs: "data-nap-soon", locked: true });
      return `<h3 class="nap-sec"><span class="nap-sec-ico" aria-hidden="true">${info.ico}</span>${esc(L(info.en, info.ko))}</h3><div class="nap-tiles">${tiles}</div>`;
    }).join("");
    const when = fmtWindow(meta && meta.nextWindow);
    box.innerHTML = `
      <div class="nap-head"><h2 class="nap-title">📝 ${esc(L("NAPLAN Prep", "NAPLAN 준비"))}</h2><span class="nap-tag">${esc(L("NAPLAN-style practice", "NAPLAN 형식 연습"))}</span></div>
      ${when ? `<p class="nap-sub">${esc(when)}</p>` : ""}
      <p class="nap-label" id="nap-year-label">${esc(L("Preparing for", "목표 학년"))}</p>
      <div class="nap-yearbar" role="radiogroup" aria-labelledby="nap-year-label">${bar}</div>
      <div id="nap-review" hidden></div>
      ${meta ? sections : `<p class="nap-empty">${esc(L("Loading…", "불러오는 중…"))}</p>`}
      <p class="nap-left" id="nap-left" hidden></p>
      <p class="nap-disc">${esc(currentLang === "ko" ? DISCLAIMER.ko : DISCLAIMER.en)}</p>`;
    // Phase 6: review card (Premium) + today's Practice allowance (guests / free) — naplan-records.js
    if (meta && live && window.NaplanRecords) NaplanRecords.renderHubExtras($("nap-review"), $("nap-left"));
  }

  /* ---------- clicks ---------- */
  const NaplanHub = {
    refresh(view) {
      if (view === "naplan") {
        render(); loadMeta().then(render);
        // a Practice round or Full Test open on top of the hub redraws in the new language too
        if (window.NaplanPractice && NaplanPractice.relocalize) NaplanPractice.relocalize();
        if (window.NaplanTest && NaplanTest.relocalize) NaplanTest.relocalize();
      }
      else { syncEntrances(); if (window.NaplanPractice) NaplanPractice.leave(); if (window.NaplanTest) NaplanTest.leave(); } // leaving the page ends a round
      if (view === "landing" || view === "quiz" || view === "spelling" || view === "flashcards") loadMeta();
    },
    targetYear,
    setTargetYear,
    openLink(year) {
      if (ALL_YEARS.includes(year)) {
        if (typeof currentUser !== "undefined" && currentUser) link = { year, who: who() };
        else setTargetYear(year);
      }
      loadMeta().then(() => { if (isOpen()) { goToTab("naplan"); window.scrollTo(0, 0); } });
    },
    // Phase 3 (Practice) and Phase 5 (Full Test) set this: ({ mode, year, domain }) => void
    onStart: null,
    get meta() { return meta; },
    notReady(req) {
      showNotice("warn", L("Almost ready", "거의 다 됐어요"), req.mode === "test"
        ? L("Full Tests open in a coming update.", "실전 시험은 다음 업데이트에서 열려요.")
        : L("Practice opens in the next update.", "연습은 다음 업데이트에서 열려요."));
    },
    // app.js updateAdminUI(): signing in or out changes who may see the entrances.
    onAuthChange() { loadMeta(true); },
  };
  window.NaplanHub = NaplanHub;

  document.addEventListener("click", (e) => {
    const go = e.target.closest("[data-nap-go]");
    if (go) { goToTab("naplan"); return; }
    const hub = $("nap-hub");
    if (!hub || !hub.contains(e.target)) return;
    const yb = e.target.closest("[data-nap-year]");
    if (yb) {
      const y = Number(yb.dataset.napYear);
      if (y !== targetYear()) { setTargetYear(y); render(); syncEntrances(); }
      return;
    }
    if (e.target.closest("[data-nap-soon]")) {
      showNotice("warn", L("Coming soon", "준비 중이에요"), L("This part of NAPLAN Prep is on its way. Try Year 3 or Year 5 Numeracy and Conventions for now.", "이 부분은 준비하고 있어요. 지금은 3·5학년 수리력과 언어 규칙을 해 보세요."));
      return;
    }
    const st = e.target.closest("[data-nap-start]");
    if (st) {
      const req = { mode: st.dataset.napStart, year: targetYear(), domain: st.dataset.domain };
      if (st.classList.contains("nap-tile-lock")) {
        // the tile may be out of date (questions approved after this page loaded): ask the server again first
        loadMeta(true).then(() => {
          render();
          const ready = req.mode === "test" ? testReady(req.year, req.domain) : practiceCount(req.year, req.domain) > 0;
          if (ready && typeof NaplanHub.onStart === "function") return NaplanHub.onStart(req);
          showNotice("warn", L("Coming soon", "준비 중이에요"), L("Questions for this part are on their way. Please check back soon!", "이 부분 문제를 준비하고 있어요. 곧 다시 와 주세요!"));
        });
        return;
      }
      if (typeof NaplanHub.onStart === "function") { NaplanHub.onStart(req); return; }
      NaplanHub.notReady(req);
    }
  });
  // Arrow keys move along the year bar (radiogroup).
  document.addEventListener("keydown", (e) => {
    const yb = e.target.closest && e.target.closest("[data-nap-year]");
    if (!yb || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const i = ALL_YEARS.indexOf(Number(yb.dataset.napYear)) + (e.key === "ArrowRight" ? 1 : -1);
    if (i < 0 || i >= ALL_YEARS.length) return;
    e.preventDefault();
    setTargetYear(ALL_YEARS[i]); render(); syncEntrances();
    const nb = document.querySelector(`[data-nap-year="${ALL_YEARS[i]}"]`);
    if (nb) nb.focus();
  });

  ensureStudyLinks();
  syncEntrances();
  loadMeta(true);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) loadMeta(); });
})();
