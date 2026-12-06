/* NAPLAN Prep admin preview (Phase 1): the "NAPLAN" admin tab. Search the item bank, see each item as the
   student will plus its answer, hints, explanation (with figures), mistake notes and automatic-check problems,
   then approve / switch off / switch on / resolve reports. Everything comes from /api/admin/naplan/* (admin only):
   this file holds no items or answers. Loaded after app.js (api, rwL, escapeHtml) and admin-cs.js. */
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const L = (en, ko) => rwL(en, ko);
  const esc = (s) => escapeHtml(s == null ? "" : String(s));
  const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/__([A-Za-z][^_]*?)__/g, "<u>$1</u>");
  const pane = () => $("nap-adm");
  let items = [], meta = null, open = new Set(), loading = false, timer = null;

  const STATUS = () => ({ live: L("Live", "학생에게 보임"), draft: L("Draft", "초안"), reviewed: L("Reviewed", "검토 완료"),
    disabled: L("Switched off", "꺼짐"), retired: L("Retired", "은퇴"), approved: L("Approved", "승인") });
  const PHASE = () => ({ understand: L("1 · Understand", "1 · 이해"), solve: L("2 · Work it out", "2 · 풀이"), check: L("3 · Check", "3 · 확인") });
  const LEVEL = () => ({ foundation: L("Foundation", "기초"), yearlevel: L("Year-level", "학년 수준"), advanced: L("Advanced", "심화") });
  const DOMAIN = () => ({ numeracy: "Numeracy", conventions: "Conventions of Language", reading: "Reading" });
  const KIND = () => ({ approve: L("Approved", "승인"), unapprove: L("Approval removed", "승인 취소"), disable: L("Switched off", "끔"),
    enable: L("Switched on", "켬"), report: L("Error report", "오류 신고"), resolve: L("Reports resolved", "신고 처리") });

  function shell() {
    const p = pane();
    if (p.dataset.ready) return;
    p.dataset.ready = "1";
    p.innerHTML = `
      <div class="card">
        <h3 id="nap-adm-title"></h3>
        <p class="nap-adm-note" id="nap-adm-note"></p>
        <div class="nap-adm-tools">
          <input type="search" id="nap-adm-q" class="wordlist-search" autocomplete="off" />
          <select id="nap-adm-year" class="nap-adm-select"><option value="">Year 3·5</option><option value="3">Year 3</option><option value="5">Year 5</option></select>
          <select id="nap-adm-domain" class="nap-adm-select"><option value=""></option><option value="numeracy">Numeracy</option><option value="conventions">Conventions</option></select>
          <select id="nap-adm-status" class="nap-adm-select"></select>
        </div>
        <p class="nap-adm-sum" id="nap-adm-sum" aria-live="polite"></p>
        <div class="nap-adm-list" id="nap-adm-list"></div>
      </div>`;
    $("nap-adm-q").addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(load, 250); });
    ["nap-adm-year", "nap-adm-domain", "nap-adm-status"].forEach((id) => $(id).addEventListener("change", load));
    $("nap-adm-list").addEventListener("click", onClick);
  }

  function localize() {
    $("nap-adm-title").textContent = L("NAPLAN Prep items", "NAPLAN 문제");
    $("nap-adm-note").textContent = L(
      "Students only see items that are approved and switched on. Approve here after the automatic checks and the review agent (status: reviewed). Switching an item off takes effect at once, without a deploy.",
      "학생에게는 승인되고 켜진 문제만 보입니다. 자동 검사와 검토 에이전트를 통과한(status: reviewed) 문제를 여기서 승인하세요. 끄기는 배포 없이 바로 적용됩니다.");
    $("nap-adm-q").placeholder = L("Search id, question, topic…", "번호·문제·주제 검색…");
    $("nap-adm-q").setAttribute("aria-label", L("Search items", "문제 검색"));
    $("nap-adm-domain").options[0].textContent = L("All areas", "전체 영역");
    $("nap-adm-year").setAttribute("aria-label", L("Year", "학년"));
    $("nap-adm-domain").setAttribute("aria-label", L("Area", "영역"));
    const st = $("nap-adm-status"), cur = st.value, S = STATUS();
    st.innerHTML = [["", L("All statuses", "전체 상태")], ["live", S.live], ["draft", S.draft], ["reviewed", S.reviewed], ["disabled", S.disabled], ["reported", L("Error reports", "오류 신고")], ["retired", S.retired]]
      .map(([v, t]) => `<option value="${v}">${esc(t)}</option>`).join("");
    st.value = cur;
    st.setAttribute("aria-label", L("Status", "상태"));
  }

  async function load() {
    shell(); localize();
    if (loading) return;
    loading = true;
    const qs = new URLSearchParams();
    for (const [k, id] of [["q", "nap-adm-q"], ["year", "nap-adm-year"], ["domain", "nap-adm-domain"], ["status", "nap-adm-status"]]) if ($(id).value) qs.set(k, $(id).value.trim());
    try {
      const r = await api("/admin/naplan/items?" + qs);
      items = r.items || []; meta = r;
      render();
    } catch (e) {
      $("nap-adm-list").innerHTML = `<div class="nap-adm-empty">${esc(L("Could not load the items. Please try again.", "문제를 불러오지 못했어요. 다시 시도해 주세요."))}</div>`;
    } finally { loading = false; }
  }

  function render() {
    const S = STATUS();
    const live = items.filter((i) => i.state.visible).length;
    $("nap-adm-sum").textContent = L(`${items.length} shown of ${meta.total} · ${live} live · rules ${meta.rulesVersion} · ${meta.forms.length} test forms`,
      `전체 ${meta.total}개 중 ${items.length}개 · 학생에게 보임 ${live}개 · 규칙 ${meta.rulesVersion} · 시험지 ${meta.forms.length}개`);
    if (!items.length) { $("nap-adm-list").innerHTML = `<div class="nap-adm-empty">${esc(L("No items match.", "맞는 문제가 없어요."))}</div>`; return; }
    $("nap-adm-list").innerHTML = items.map((it) => {
      const eff = it.state.effective, isOpen = open.has(it.id);
      return `<article class="nap-adm-item" data-id="${esc(it.id)}">
        <div class="nap-adm-head">
          <span class="nap-adm-st ${esc(eff)}">${esc(S[eff] || eff)}</span>
          ${it.state.openReports ? `<span class="nap-adm-st rep">⚠ ${esc(L(`${it.state.openReports} report(s)`, `신고 ${it.state.openReports}건`))}</span>` : ""}
          ${it.problems.length ? `<span class="nap-adm-st rep">✗ ${esc(L(`${it.problems.length} check problem(s)`, `검사 문제 ${it.problems.length}개`))}</span>` : ""}
          <span class="nap-adm-id">${esc(it.id)} · v${esc(it.version)}</span>
          <button type="button" class="adm-manage-btn nap-adm-toggle" data-act="toggle" aria-expanded="${isOpen}">${esc(isOpen ? L("Close", "닫기") : L("Preview", "미리보기"))}</button>
        </div>
        <p class="nap-adm-meta">Year ${esc(it.year)} · ${esc(DOMAIN()[it.domain] || it.domain)} · ${esc(it.strand)} · ${esc(LEVEL()[it.level] || it.level)} · ${esc(it.type)} · ${esc(it.testEligibility)}</p>
        <p class="nap-adm-stem">${md(it.stem)}</p>
        ${isOpen ? body(it) : ""}
      </article>`;
    }).join("");
    $("nap-adm-list").querySelectorAll(".nap-adm-item").forEach((card) => {
      const it = items.find((x) => x.id === card.dataset.id);
      if (!it || !open.has(it.id)) return;
      const put = (sel, fig) => { const host = card.querySelector(sel), f = window.NaplanFigures && NaplanFigures.render(fig); if (host && f) host.appendChild(f); };
      put(".nap-adm-qfig", it.figure);
      (it.explain.steps || []).forEach((s, i) => put(`[data-step="${i}"]`, s.figure));
    });
  }

  function body(it) {
    const P = PHASE(), st = it.state;
    let answer = "";
    if (it.type === "mc" || it.type === "multi") {
      const right = it.type === "mc" ? [it.answer] : it.answer;
      answer = `<ul class="nap-adm-opts">${it.options.map((o) => `<li class="${right.includes(o.id) ? "ok" : ""}">${right.includes(o.id) ? "✓ " : ""}${esc(o.id)}. ${esc(o.text)}${!right.includes(o.id) && it.distractorAnalysis[o.id] ? `<small>${esc(L("Mistake: ", "실수: "))}${esc(it.distractorAnalysis[o.id])}</small>` : ""}</li>`).join("")}</ul>`;
    } else if (it.type === "short") {
      answer = `<ul class="nap-adm-opts"><li class="ok">✓ ${esc(L("Accepted: ", "정답: "))}${it.answer.accept.map(esc).join(" / ")}</li>${Object.entries(it.distractorAnalysis).map(([k, v]) => `<li>${esc(k)}<small>${esc(L("Mistake: ", "실수: "))}${esc(v)}</small></li>`).join("")}</ul>`;
    }
    const canApprove = (it.status === "reviewed" || it.status === "approved") && !it.problems.length && !st.visible && !st.disabled;
    const approveHint = it.status === "draft" ? L("Draft: run the review agent first (status: reviewed).", "초안: 먼저 검토 에이전트를 통과해야 해요(status: reviewed).")
      : it.problems.length ? L("Fix the check problems first.", "검사 문제를 먼저 고쳐야 해요.") : "";
    return `<div class="nap-adm-body">
      <div class="nap-adm-qfig"></div>
      <h4>${esc(L("Answer", "정답"))}</h4>${answer}
      <h4>${esc(L("Learning objective", "학습 목표"))}</h4><p>${esc(it.learningObjective)}</p>
      <h4>${esc(L("Hints", "힌트"))}</h4><ol>${it.hints.map((h) => `<li>${esc(h)}</li>`).join("")}</ol>
      <h4>${esc(L("Explanation", "해설"))}</h4>
      ${it.explain.steps.map((s, i) => `<div class="nap-adm-step"><b>${esc(P[s.phase] || s.phase)}</b><p>${md(s.text)}</p><div data-step="${i}"></div></div>`).join("")}
      ${it.accessibility && it.accessibility.figureAlt ? `<h4>${esc(L("Picture description", "그림 설명(화면 읽기용)"))}</h4><p>${esc(it.accessibility.figureAlt)}</p>` : ""}
      ${it.problems.length ? `<div class="nap-adm-problems"><b>${esc(L("Automatic check problems", "자동 검사 문제"))}</b><ul>${it.problems.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>` : ""}
      ${st.disabled ? `<p class="nap-adm-hint">${esc(L("Switched off: ", "꺼진 이유: "))}${esc(st.disabledReason || "")}</p>` : ""}
      <div class="nap-adm-actions">
        ${st.visible && st.approvedVersion === it.version && it.status !== "approved" ? `<button type="button" class="adm-sq-btn adm-sq-no" data-act="unapprove">${esc(L("Remove approval", "승인 취소"))}</button>` : ""}
        ${!st.visible && !st.disabled ? `<button type="button" class="adm-sq-btn adm-sq-go" data-act="approve" ${canApprove ? "" : "disabled"}>${esc(L("Approve this version", "이 버전 승인"))}</button>` : ""}
        ${st.disabled ? `<button type="button" class="adm-sq-btn adm-sq-go" data-act="enable">${esc(L("Switch on", "켜기"))}</button>`
          : `<input type="text" class="nap-adm-why" maxlength="300" placeholder="${esc(L("Reason (needed to switch off)", "끄는 이유(필수)"))}" aria-label="${esc(L("Reason", "이유"))}"><button type="button" class="adm-sq-btn adm-sq-no" data-act="disable">${esc(L("Switch off", "끄기"))}</button>`}
        ${st.openReports ? `<button type="button" class="adm-sq-btn adm-sq-go" data-act="resolve">${esc(L("Mark reports resolved", "신고 처리 완료"))}</button>` : ""}
        <button type="button" class="adm-manage-btn" data-act="log">${esc(L("Change log", "변경 기록"))}</button>
      </div>
      ${!canApprove && !st.visible && !st.disabled && approveHint ? `<p class="nap-adm-hint">${esc(approveHint)}</p>` : ""}
      <ul class="nap-adm-log" hidden></ul>
    </div>`;
  }

  async function onClick(e) {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const card = b.closest(".nap-adm-item"), id = card && card.dataset.id;
    const act = b.dataset.act;
    if (act === "toggle") { open.has(id) ? open.delete(id) : open.add(id); render(); return; }
    if (act === "log") {
      const ul = card.querySelector(".nap-adm-log");
      if (!ul.hidden) { ul.hidden = true; return; }
      try {
        const r = await api("/admin/naplan/log?itemId=" + encodeURIComponent(id));
        const K = KIND();
        ul.innerHTML = r.rows.length ? r.rows.map((x) => `<li>${esc(new Date(x.at).toLocaleString())} · v${esc(x.version)} · ${esc(K[x.kind] || x.kind)}${x.reason ? " — " + esc(x.reason) : ""}</li>`).join("") : `<li>${esc(L("No changes yet.", "아직 변경 기록이 없어요."))}</li>`;
        ul.hidden = false;
      } catch (err) { alert(L("Could not load the log.", "기록을 불러오지 못했어요.")); }
      return;
    }
    const reason = card.querySelector(".nap-adm-why") ? card.querySelector(".nap-adm-why").value.trim() : "";
    if (act === "disable" && !reason) { card.querySelector(".nap-adm-why").focus(); alert(L("Write why you are switching it off.", "끄는 이유를 적어 주세요.")); return; }
    if (act === "approve" && !confirm(L(`Approve ${id}? Students will see it straight away.`, `${id} 문제를 승인할까요? 학생에게 바로 보입니다.`))) return;
    b.disabled = true;
    try {
      await api("/admin/naplan/flag", { method: "POST", body: JSON.stringify({ itemId: id, kind: act, reason }) });
      await load();
    } catch (err) {
      const code = err.data && err.data.error;
      alert(code === "not_reviewed" ? L("Only reviewed items can be approved.", "검토 완료 문제만 승인할 수 있어요.")
        : code === "has_problems" ? L("Fix the check problems first.", "검사 문제를 먼저 고쳐야 해요.")
        : L("Could not save that. Please try again.", "저장하지 못했어요. 다시 시도해 주세요."));
      b.disabled = false;
    }
  }

  window.NaplanAdmin = { load };
})();
