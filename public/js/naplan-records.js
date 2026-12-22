// NAPLAN Prep records (Phase 6, 2026-12-07 — mockups docs/naplan/mockups/phase6-records.html, A + A + A):
//   ① My Progress → Overview: the NAPLAN card (topic list with the 4-step indicator: coloured words + 4 small cells, no pills),
//      recent full tests, Premium: weekly trend + "try next" topics.
//   ② My Progress → Mistakes: a "NAPLAN" sub-tab (newest first, my answer ✗ · answer ✓, "See why" opens the picture explanation).
//      Free: the last 10. Premium: all.
//   ③ NAPLAN hub: the review card (Premium) under the year bar + today's Practice allowance (guests / free).
// Data: GET /api/naplan/progress, /api/naplan/mistakes, /api/naplan/limits (worker/naplan-progress.js).
// Uses app.js globals: currentLang, currentUser, goToTab, escapeHtml, canUseAccountFeatures, openAuthOverlay; NaplanUI, NaplanHub.
(function () {
  "use strict";
  const L = (en, ko) => (currentLang === "ko" ? ko : en);
  // form titles are stored as "Test A" / "Test B"; the Korean screen says 시험지 A / 시험지 B
  const formTitle = (t) => (currentLang === "ko" ? String(t || "").replace(/^Test ([A-Z])$/, "시험지 $1") : String(t || ""));
  const esc = (s) => escapeHtml(String(s == null ? "" : s));
  const STEPS = {
    starting: { n: 1, en: "Starting out", ko: "첫걸음" },
    practising: { n: 2, en: "Practising", ko: "연습 중" },
    nearly: { n: 3, en: "Nearly there", ko: "거의 다 왔어요" },
    gotit: { n: 4, en: "Got it!", ko: "익혔어요" },
  };
  const DOMAINS = ["numeracy", "conventions", "reading"];
  const domainName = (d) => (d === "numeracy" ? L("Numeracy", "수리력") : L("Conventions of Language", "언어 규칙"));
  const U = () => window.NaplanUI;
  const strandName = (k) => (U() ? U().strandName(k) : k);
  const slot = () => (U() ? U().slot() : 0);
  const year = () => (window.NaplanHub ? NaplanHub.targetYear() : 3);
  const available = () => !!(window.NaplanHub && NaplanHub.meta && NaplanHub.meta.open);
  async function get(path) {
    const r = await fetch("/api" + path, { credentials: "same-origin", cache: "no-store", headers: { "x-lang": currentLang === "ko" ? "ko" : "en" } });
    if (!r.ok) throw new Error("http_" + r.status);
    return r.json();
  }
  let cache = null; // { key, at, data } — progress for the open child + year, 20 s
  function loadProgress(force) {
    const key = `${slot()}:${year()}`;
    if (!force && cache && cache.key === key && Date.now() - cache.at < 20000) return Promise.resolve(cache.data);
    return get(`/naplan/progress?slot=${slot()}&year=${year()}`).then((d) => { cache = { key, at: Date.now(), data: d }; return d; });
  }
  const forget = () => { cache = null; };

  function stepHtml(s) {
    if (!s.step) {
      return `<span class="nr-st nr-sq">${esc(L(`${s.need} more question${s.need > 1 ? "s" : ""}`, `${s.need}문제 더 풀면 알려 줄게요`))}<span class="nr-cells" aria-hidden="true"><i></i><i></i><i></i><i></i></span></span>`;
    }
    const st = STEPS[s.step];
    return `<span class="nr-st nr-s${st.n}">${esc(L(st.en, st.ko))}<span class="nr-cells" aria-hidden="true">${[1, 2, 3, 4].map((k) => `<i${k <= st.n ? ' class="on"' : ""}></i>`).join("")}</span></span>`;
  }
  // practise one topic: open the hub, then the Practice start box on that topic
  function practise(domain, strand) {
    try { goToTab("naplan"); } catch (e) { return; }
    if (window.NaplanHub && typeof NaplanHub.onStart === "function") NaplanHub.onStart({ mode: "practice", year: year(), domain, strand: strand || null });
  }

  /* ---------- ① My Progress card ---------- */
  async function renderProgress(el) {
    if (!el) return;
    if (!available() || !currentUser) { el.hidden = true; el.innerHTML = ""; return; }
    let d;
    try { d = await loadProgress(true); } catch (e) { el.hidden = true; return; }
    if (!d || d.tier === "guest") { el.hidden = true; return; }
    const y = year();
    const premium = d.tier === "premium" || d.tier === "admin";
    const bySection = DOMAINS.map((dom) => {
      const rows = d.strands.filter((s) => s.year === y && s.domain === dom).sort((a, b) => b.last - a.last);
      if (!rows.length) return "";
      return `<h4 class="nr-dh">${esc(domainName(dom))}</h4>` + rows.map((s) =>
        `<button type="button" class="nr-topic" data-nr-practise="${esc(dom)}" data-strand="${esc(s.strand)}"><span class="nr-tn">${esc(strandName(s.strand))}</span>${stepHtml(s)}</button>`).join("");
    }).join("");
    const tests = d.tests.filter((t) => t.year === y);
    const testsHtml = tests.length ? `<h4 class="nr-dh">${esc(L("Recent full tests", "최근 실전 시험"))}</h4><div class="nr-tests">${tests.map((t) =>
      `<div><span>${esc(domainName(t.domain))} · ${esc(formTitle(t.title))}</span><b>${t.score} / ${t.total}</b></div>`).join("")}</div>` : "";
    let extra = "";
    if (premium) {
      const rec = (d.recommend || []).filter((r) => r.year === y);
      if (rec.length) extra += `<h4 class="nr-dh">${esc(L("Try next", "다음에 해 볼 주제"))}</h4><div class="nr-next">${rec.map((r) =>
        `<button type="button" class="nr-nextbtn" data-nr-practise="${esc(r.domain)}" data-strand="${esc(r.strand)}">${esc(strandName(r.strand))} →</button>`).join("")}</div>`;
      const trend = d.trend || {};
      const doms = DOMAINS.filter((k) => trend[k] && trend[k].some((c) => c.n));
      if (doms.length) {
        extra += `<h4 class="nr-dh">${esc(L("Last 6 weeks", "최근 6주"))}</h4>` + doms.map((k) => {
          const cells = trend[k];
          const now = cells[cells.length - 1];
          return `<div class="nr-trend"><span class="nr-trend-l">${esc(domainName(k))}</span><span class="nr-spark" role="img" aria-label="${esc(L(`${domainName(k)}: share right each week, this week ${now.pct == null ? "no answers" : now.pct + "%"}`, `${domainName(k)}: 주마다 맞힌 비율, 이번 주 ${now.pct == null ? "기록 없음" : now.pct + "%"}`))}">${cells.map((c) =>
            `<i style="height:${c.pct == null ? 3 : Math.max(8, c.pct)}%"${c.pct == null ? ' class="none"' : ""}></i>`).join("")}</span><span class="nr-trend-n">${now.pct == null ? "–" : now.pct + "%"}</span></div>`;
        }).join("");
      }
    } else {
      extra += `<p class="nr-more">${esc(L("Premium adds a 6-week trend, topics to try next and a review card for your mistakes.", "프리미엄은 6주 추이, 다음에 해 볼 주제, 오답 복습 카드를 더 보여 줘요."))}</p>`;
    }
    const empty = !bySection && !testsHtml;
    el.hidden = false;
    el.innerHTML = `<div class="nr-card">
      <h3 class="nr-h">📝 ${esc(L(`NAPLAN Prep · Year ${y}`, `NAPLAN 준비 · ${y}학년`))}</h3>
      <p class="nr-sub">${esc(empty ? L("Answer a few Practice questions and your topics will show here.", "연습 문제를 몇 개 풀면 여기에 주제별 기록이 나와요.") : L("Based on your last 10 answers in each topic.", "주제마다 최근 10문제로 보여 줘요."))}</p>
      ${bySection}${testsHtml}${empty ? "" : extra}
      <button type="button" class="nr-open" data-nr-open>${esc(L("Open NAPLAN Prep", "NAPLAN 준비 열기"))} →</button></div>`;
  }

  /* ---------- ② Mistakes notebook: NAPLAN sub-tab ---------- */
  let mist = null; // last list, for "See why"
  async function renderMistakes(el) {
    if (!el) return;
    el.innerHTML = `<p class="wrong-hint">${esc(L("Loading…", "불러오는 중…"))}</p>`;
    let d;
    try { d = await get(`/naplan/mistakes?slot=${slot()}&year=${year()}`); } catch (e) {
      el.innerHTML = `<p class="wrong-hint">${esc(L("Couldn't load your NAPLAN mistakes. Check the internet and try again.", "NAPLAN 오답을 불러오지 못했어요. 인터넷을 확인하고 다시 해 보세요."))}</p>`;
      return;
    }
    mist = d;
    const premium = d.tier === "premium" || d.tier === "admin";
    if (!d.items.length) {
      el.innerHTML = `<div class="wrong-empty"><div class="wrong-empty-koala"><span class="kface" aria-hidden="true"></span>✨</div><p>${esc(L(`No Year ${year()} NAPLAN mistakes. Great job!`, `${year()}학년 NAPLAN 오답이 없어요. 잘했어요!`))}</p></div>`;
      return;
    }
    const ui = U();
    const when = (at) => {
      const d0 = new Date(at), now = new Date();
      if (d0.toDateString() === now.toDateString()) return L("Today", "오늘");
      return d0.toLocaleDateString(currentLang === "ko" ? "ko-KR" : "en-AU", { weekday: "short", day: "numeric", month: "short" });
    };
    const cards = d.items.map((x, k) => {
      const it = x.item;
      const src = x.source.mode === "test" ? `${formTitle(x.source.title)} · ${domainName(it.domain)}` : `${L("Practice", "연습")} · ${strandName(it.strand)}`;
      const stem = ui ? ui.plain(it.stem).replace(/\s+/g, " ") : it.stem;
      const mine = ui ? ui.givenText(it, x.myAnswer) : x.myAnswer;
      const right = ui ? ui.answerText(it, x) : "";
      return `<li class="nr-mist"><div class="nr-src"><span>${esc(src)}</span><span>${esc(when(x.at))}</span></div>
        <p class="nr-q">${esc(stem.length > 140 ? stem.slice(0, 140) + "…" : stem)}</p>
        <p class="nr-ans"><span class="no">✗ ${esc(mine)}</span><span class="ok">✓ ${esc(right)}</span></p>
        <button type="button" class="nr-why" data-nr-why="${k}" aria-expanded="false">${esc(L("See why", "풀이 보기"))} ▾</button>
        <div class="nr-exp" id="nr-exp-${k}" hidden></div></li>`;
    }).join("");
    const more = !premium
      ? `<p class="wrong-hint wrong-trial-note">${esc(L(`Free shows your last ${d.items.length < 10 ? 10 : d.items.length} NAPLAN mistakes${d.total > d.items.length ? ` (${d.total - d.items.length} older ones are kept)` : ""}. Premium keeps them all and brings them back for review.`,
        `무료는 최근 NAPLAN 오답 10개까지 보여 줘요${d.total > d.items.length ? `(예전 오답 ${d.total - d.items.length}개는 보관 중)` : ""}. 프리미엄은 전부 보여 주고 복습 카드로 다시 불러와요.`))}</p><div class="wrong-actions wrong-actions-static"><button type="button" class="pill accent small" data-rw-upgrade>${esc(L("See what Premium adds", "프리미엄 알아보기"))}</button></div>`
      : "";
    el.innerHTML = `<p class="wrong-hint">${esc(L(`Year ${year()} questions you missed, newest first. Get one right in Practice and it leaves this list.`, `${year()}학년에서 틀린 문제예요(최근 순). 연습에서 맞히면 목록에서 빠져요.`))}</p><ul class="nr-mists">${cards}</ul>${more}`;
  }
  function toggleWhy(btn) {
    const k = Number(btn.dataset.nrWhy), box = document.getElementById("nr-exp-" + k), x = mist && mist.items[k], ui = U();
    if (!box || !x) return;
    const open = box.hidden;
    if (open && !box.dataset.done && ui) {
      const a = Object.assign({}, x, { given: x.myAnswer, correct: false });
      box.innerHTML = `<p class="np-stem">${ui.md(x.item.stem)}</p>${ui.fig(x.item.figure, "", ui.altOf(x.item))}${ui.resultBlock(x.item, a)}`;
      ui.flushFigs();
      box.dataset.done = "1";
    }
    box.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? L("Hide", "접기") + " ▴" : L("See why", "풀이 보기") + " ▾";
  }

  /* ---------- ③ hub: review card + today's allowance ---------- */
  async function renderHubExtras(el, limitEl) {
    if (limitEl) {
      get("/naplan/limits").then((l) => {
        const parts = DOMAINS.filter((k) => l.domains[k]).map((k) => L(`${domainName(k)} ${l.domains[k].left} left`, `${domainName(k)} ${l.domains[k].left}문제 남음`));
        limitEl.hidden = !parts.length;
        limitEl.textContent = parts.length ? L("Practice today: ", "오늘 연습: ") + parts.join(" · ") : "";
      }).catch(() => { limitEl.hidden = true; });
    }
    if (!el) return;
    el.hidden = true;
    if (!currentUser) return;
    let d;
    try { d = await loadProgress(true); } catch (e) { return; }
    const rv = d && d.review;
    if (!rv) return;
    const topics = rv.topics.filter((t) => t.year === year());
    const n = topics.reduce((s, t) => s + t.count, 0);
    if (!n) return;
    const first = topics[0];
    el.hidden = false;
    el.innerHTML = `<div class="nr-rev"><span class="nr-rev-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h10l4 4v12H5z"/><path d="M15 4v4h4"/><path d="M8.5 14.5l2.2 2.2 4.8-5"/></svg></span><div class="nr-rev-tx"><b>${esc(L(`${n} question${n > 1 ? "s" : ""} to review`, `복습할 문제 ${n}개`))}</b><small>${esc(topics.slice(0, 3).map((t) => `${strandName(t.strand)} ${t.count}`).join(" · "))}</small></div>
      <button type="button" class="np-btn nr-rev-go" data-nr-practise="${esc(first.domain)}" data-strand="${esc(first.strand)}">${esc(L("Review", "복습"))}</button></div>`;
  }

  document.addEventListener("click", (e) => {
    const p = e.target.closest("[data-nr-practise]");
    if (p) { forget(); practise(p.dataset.nrPractise, p.dataset.strand); return; }
    if (e.target.closest("[data-nr-open]")) { try { goToTab("naplan"); } catch (err) { /* ignore */ } return; }
    const w = e.target.closest("[data-nr-why]");
    if (w) toggleWhy(w);
  });

  window.NaplanRecords = { available, renderProgress, renderMistakes, renderHubExtras, forget };
})();
