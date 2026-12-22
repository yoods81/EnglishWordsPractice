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
  let items = [], meta = null, open = new Set(), loading = false, timer = null, topics = [], strand = "";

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
          <select id="nap-adm-year" class="nap-adm-select"><option value="">All years</option><option value="3">Year 3</option><option value="5">Year 5</option><option value="7">Year 7</option><option value="9">Year 9</option></select>
          <select id="nap-adm-domain" class="nap-adm-select"><option value=""></option><option value="numeracy">Numeracy</option><option value="conventions">Conventions</option><option value="reading">Reading</option></select>
          <select id="nap-adm-status" class="nap-adm-select"></select>
          <select id="nap-adm-use" class="nap-adm-select"></select>
        </div>
        <div class="nap-adm-topics" id="nap-adm-topics" hidden></div>
        <p class="nap-adm-sum" id="nap-adm-sum" aria-live="polite"></p>
        <div class="nap-adm-list" id="nap-adm-list"></div>
      </div>
      <div class="card" id="nap-adm-set"></div>`;
    loadSettings();
    $("nap-adm-q").addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(load, 250); });
    ["nap-adm-year", "nap-adm-domain"].forEach((id) => $(id).addEventListener("change", () => { strand = ""; load(); }));
    ["nap-adm-status", "nap-adm-use"].forEach((id) => $(id).addEventListener("change", load));
    $("nap-adm-list").addEventListener("click", onClick);
    $("nap-adm-topics").addEventListener("click", onTopic);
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
    const u = $("nap-adm-use"), cu = u.value;
    u.innerHTML = [["", L("Practice + tests", "연습 + 시험지")], ["practice", L("Practice only", "연습 문제만")], ["form", L("Test forms only", "시험지 문제만")], ["examples", L("Worked examples", "풀이 예시")]]
      .map(([v, t]) => `<option value="${v}">${esc(t)}</option>`).join("");
    u.value = cu;
    u.setAttribute("aria-label", L("Kind", "종류"));
  }

  // Topic panel (decision 8): approve one sample per topic yourself, then the topic's other reviewed practice items at once.
  async function loadTopics() {
    const box = $("nap-adm-topics"), year = $("nap-adm-year").value, domain = $("nap-adm-domain").value;
    if (!year || !domain || $("nap-adm-use").value === "examples") { box.hidden = true; topics = []; return; }
    try { topics = (await api(`/admin/naplan/topics?year=${year}&domain=${domain}`)).topics || []; } catch (e) { topics = []; }
    if (!topics.length) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = `<h4>${esc(L("Approve by topic", "주제별 승인"))}</h4>
      <p class="nap-adm-hint">${esc(L("1) Open one practice question of the topic and approve it yourself (the sample). 2) Then approve the topic's other reviewed practice questions at once. Test-form questions are always approved one by one.",
        "① 주제마다 연습 문제 하나를 직접 열어 보고 승인(샘플) ② 그다음 그 주제의 나머지 검토 완료 연습 문제를 한 번에 승인. 시험지 문제는 늘 하나씩 승인합니다."))}</p>
      <div class="nap-adm-tt">${topics.map((t) => `<div class="nap-adm-trow${strand === t.strand ? " on" : ""}">
        <button type="button" class="nap-adm-tname" data-strand="${esc(t.strand)}" aria-pressed="${strand === t.strand}">${esc(t.strand)}</button>
        <span>${esc(L(`Practice ${t.live}/${t.practice} live`, `연습 ${t.practice}개 중 ${t.live}개 공개`))}</span>
        <span class="${t.sample ? "ok" : "no"}">${t.sample ? "✓ " + esc(L("sample approved", "샘플 승인")) : esc(L("needs a sample", "샘플 필요"))}</span>
        <span>${esc(L(`Test ${t.formLive}/${t.form}`, `시험지 ${t.form}개 중 ${t.formLive}개`))}</span>
        ${!t.reviewed ? `<span class="nap-adm-tdone">${esc(t.live === t.practice ? L("All practice live", "연습 문제 모두 공개") : L("Nothing reviewed to approve", "승인할 검토 완료 문제 없음"))}</span>`
          : `<button type="button" class="adm-sq-btn adm-sq-go" data-bulk="${esc(t.strand)}" ${t.sample ? "" : "disabled"}>${esc(t.sample ? L(`Approve ${t.reviewed} reviewed`, `검토 완료 ${t.reviewed}개 승인`) : L(`Approve a sample first (${t.reviewed} waiting)`, `샘플 먼저 승인 (${t.reviewed}개 대기)`))}</button>`}
      </div>`).join("")}</div>`;
  }

  async function onTopic(e) {
    const n = e.target.closest("[data-strand]"), b = e.target.closest("[data-bulk]");
    if (n) { strand = strand === n.dataset.strand ? "" : n.dataset.strand; load(); return; }
    if (!b) return;
    const t = topics.find((x) => x.strand === b.dataset.bulk);
    if (!t || !confirm(L(`Approve ${t.reviewed} reviewed practice questions in "${t.strand}"? Students will see them straight away.`,
      `'${t.strand}' 주제의 검토 완료 연습 문제 ${t.reviewed}개를 승인할까요? 학생에게 바로 보입니다.`))) return;
    b.disabled = true;
    try {
      const r = await api("/admin/naplan/bulk-approve", { method: "POST", body: JSON.stringify({ year: Number($("nap-adm-year").value), domain: $("nap-adm-domain").value, strand: t.strand }) });
      alert(L(`${r.approved} approved.`, `${r.approved}개 승인했어요.`));
      await load();
    } catch (err) {
      alert(err.data && err.data.error === "need_sample" ? L("Approve one sample question of this topic yourself first.", "이 주제의 샘플 문제 하나를 먼저 직접 승인해 주세요.")
        : L("Could not save that. Please try again.", "저장하지 못했어요. 다시 시도해 주세요."));
      b.disabled = false;
    }
  }

  async function load() {
    shell(); localize();
    if (loading) return;
    loading = true;
    const qs = new URLSearchParams();
    for (const [k, id] of [["q", "nap-adm-q"], ["year", "nap-adm-year"], ["domain", "nap-adm-domain"], ["status", "nap-adm-status"], ["use", "nap-adm-use"]]) if ($(id).value) qs.set(k, $(id).value.trim());
    if (strand) qs.set("strand", strand);
    const ex = $("nap-adm-use").value === "examples";
    try {
      await loadTopics();
      if (ex) {
        const r = await api("/admin/naplan/examples?" + qs);
        const q = $("nap-adm-q").value.trim().toLowerCase(), want = $("nap-adm-status").value;
        const all = (r.examples || []).map((x) => Object.assign(x, { isExample: true }));
        items = all.filter((x) => (!q || (x.id + " " + x.title + " " + x.stem).toLowerCase().includes(q)) && (!want || x.state.effective === want));
        meta = { total: all.length, rulesVersion: "", forms: [] };
      } else {
        const r = await api("/admin/naplan/items?" + qs);
        items = r.items || []; meta = r;
      }
      render();
    } catch (e) {
      $("nap-adm-list").innerHTML = `<div class="nap-adm-empty">${esc(L("Could not load the items. Please try again.", "문제를 불러오지 못했어요. 다시 시도해 주세요."))}</div>`;
    } finally { loading = false; }
  }

  function render() {
    const S = STATUS();
    const live = items.filter((i) => i.state.visible).length;
    const exView = $("nap-adm-use").value === "examples";
    $("nap-adm-sum").textContent = exView ? L(`${items.length} worked examples shown of ${meta.total} · ${live} live`, `풀이 예시 ${meta.total}개 중 ${items.length}개 · 학생에게 보임 ${live}개`)
      : L(`${items.length} shown of ${meta.total} · ${live} live · rules ${meta.rulesVersion} · ${meta.forms.length} test forms${strand ? " · topic " + strand : ""}`,
      `전체 ${meta.total}개 중 ${items.length}개 · 학생에게 보임 ${live}개 · 규칙 ${meta.rulesVersion} · 시험지 ${meta.forms.length}개${strand ? " · 주제 " + strand : ""}`);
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
        <p class="nap-adm-meta">Year ${esc(it.year)} · ${esc(DOMAIN()[it.domain] || it.domain)} · ${esc(it.strand)} · ${esc(LEVEL()[it.level] || it.level)} · ${it.isExample ? esc(L("worked example", "풀이 예시")) : esc(it.type) + " · " + esc(it.testEligibility)}${it.state.approvedBulk ? " · " + esc(L("bulk approved", "한꺼번에 승인")) : ""}</p>
        ${it.isExample ? `<p class="nap-adm-stem"><b>${esc(it.title)}</b></p>` : ""}
        <p class="nap-adm-stem">${md(it.stem)}</p>
        ${isOpen ? body(it) : ""}
      </article>`;
    }).join("");
    $("nap-adm-list").querySelectorAll(".nap-adm-item").forEach((card) => {
      const it = items.find((x) => x.id === card.dataset.id);
      if (!it || !open.has(it.id)) return;
      const put = (sel, fig) => { const host = card.querySelector(sel), f = window.NaplanFigures && NaplanFigures.render(fig); if (host && f) host.appendChild(f); };
      put(".nap-adm-qfig", it.figure);
      ((it.isExample ? it.steps : it.explain.steps) || []).forEach((s, i) => put(`[data-step="${i}"]`, s.figure));
    });
  }

  // Korean edition (Phase 8): what the Korean screen shows instead of the English hints / steps / mistake notes
  function koHtml(it) {
    const k = it.ko;
    if (!k) return `<h4>한국어판</h4><p class="nap-adm-hint">${esc(L("No Korean version yet — the Korean screen shows the English text.", "아직 한국어판이 없어요. 한국어 화면에도 영어 해설이 나와요."))}</p>`;
    const why = Object.entries(k.why || {}).map(([key, v]) => `<li>${esc(key)} — ${esc(v)}</li>`).join("");
    return `<details class="nap-adm-ko"><summary>한국어판${k.tip ? " · 한국 학생 팁 있음" : ""}</summary>
      ${k.title ? `<h4>제목</h4><p>${esc(k.title)}</p>` : ""}
      ${k.hints ? `<h4>힌트</h4><ol>${k.hints.map((h) => `<li>${esc(h)}</li>`).join("")}</ol>` : ""}
      <h4>해설</h4>${(k.steps || []).map((t) => `<p>${md(t)}</p>`).join("")}
      ${why ? `<h4>실수 설명</h4><ul>${why}</ul>` : ""}
      ${k.tip ? `<h4>한국 학생 팁</h4><p>${md(k.tip)}</p>` : ""}</details>`;
  }
  function body(it) {
    const P = PHASE(), st = it.state;
    if (it.isExample) it = Object.assign({}, it, { options: [], hints: [], learningObjective: "", explain: { steps: it.steps }, distractorAnalysis: {} });
    let answer = it.isExample ? `<ul class="nap-adm-opts"><li class="ok">✓ ${esc(it.answerText)}</li></ul>` : "";
    if (it.type === "drag") {
      const t = (id) => (it.options.find((o) => o.id === id) || {}).text || id;
      answer = `<p class="nap-adm-hint">${esc(L("Shown to students in this order:", "학생에게 보이는 순서:"))} ${it.options.map((o) => esc(o.id + ". " + o.text)).join(" / ")}</p><ol class="nap-adm-opts">${it.answer.map((id) => `<li class="ok">${esc(t(id))}</li>`).join("")}</ol>${it.distractorAnalysis["*"] ? `<p><small>${esc(L("Mistake: ", "실수: "))}${esc(it.distractorAnalysis["*"])}</small></p>` : ""}`;
    } else if (it.type === "hotspot") {
      answer = `<p>${it.options.map((o) => o.id === it.answer ? `<b class="nap-adm-hot">✓ ${esc(o.text)}</b>` : esc(o.text)).join(" ")}</p><ul class="nap-adm-opts">${Object.entries(it.distractorAnalysis).map(([k, v]) => `<li>${esc(k === "*" ? L("any other word", "다른 낱말") : (it.options.find((o) => o.id === k) || {}).text || k)}<small>${esc(L("Mistake: ", "실수: "))}${esc(v)}</small></li>`).join("")}</ul>`;
    } else if (it.type === "mc" || it.type === "multi") {
      const right = it.type === "mc" ? [it.answer] : it.answer;
      answer = `<ul class="nap-adm-opts">${it.options.map((o) => `<li class="${right.includes(o.id) ? "ok" : ""}">${right.includes(o.id) ? "✓ " : ""}${esc(o.id)}. ${esc(o.text)}${!right.includes(o.id) && it.distractorAnalysis[o.id] ? `<small>${esc(L("Mistake: ", "실수: "))}${esc(it.distractorAnalysis[o.id])}</small>` : ""}</li>`).join("")}</ul>`;
    } else if (it.type === "short") {
      answer = `<ul class="nap-adm-opts"><li class="ok">✓ ${esc(L("Accepted: ", "정답: "))}${it.answer.accept.map(esc).join(" / ")}</li>${Object.entries(it.distractorAnalysis).map(([k, v]) => `<li>${esc(k)}<small>${esc(L("Mistake: ", "실수: "))}${esc(v)}</small></li>`).join("")}</ul>`;
    }
    const canApprove = (it.status === "reviewed" || it.status === "approved") && !it.problems.length && !st.visible && !st.disabled;
    const approveHint = it.status === "draft" ? L("Draft: run the review agent first (status: reviewed).", "초안: 먼저 검토 에이전트를 통과해야 해요(status: reviewed).")
      : it.problems.length ? L("Fix the check problems first.", "검사 문제를 먼저 고쳐야 해요.") : "";
    return `<div class="nap-adm-body">
      ${it.passage ? `<details class="nap-adm-ko"><summary>📖 ${esc(it.passage.title || it.passage.id)} (${esc(it.passage.kind || "")}, ${esc(String(it.passage.text.split(/\s+/).length))} ${esc(L("words", "낱말"))})</summary>${it.passage.text.split(/\n\s*\n/).map((x) => `<p>${esc(x)}</p>`).join("")}</details>` : ""}
      <div class="nap-adm-qfig"></div>
      ${it.accessibility && it.accessibility.audioFile ? `<h4>${esc(L("Recorded word (students hear this)", "녹음된 단어 (학생이 듣는 소리)"))}</h4><p>${esc(it.accessibility.audioText || "")}</p><audio controls preload="none" src="/naplan-audio/${esc(it.accessibility.audioFile)}"></audio>` : ""}
      <h4>${esc(L("Answer", "정답"))}</h4>${answer}
      ${it.isExample ? "" : `<h4>${esc(L("Learning objective", "학습 목표"))}</h4><p>${esc(it.learningObjective)}</p>
      <h4>${esc(L("Hints", "힌트"))}</h4><ol>${it.hints.map((h) => `<li>${esc(h)}</li>`).join("")}</ol>`}
      <h4>${esc(it.isExample ? L("Steps", "풀이 단계") : L("Explanation", "해설"))}</h4>
      ${it.explain.steps.map((s, i) => `<div class="nap-adm-step"><b>${esc(P[s.phase] || s.phase)}</b><p>${md(s.text)}</p><div data-step="${i}"></div></div>`).join("")}
      ${koHtml(it)}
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
        ${it.isExample ? "" : `<button type="button" class="adm-manage-btn" data-act="edit">✏️ ${esc(L("Edit", "고치기"))}</button><button type="button" class="adm-manage-btn" data-act="edits">${esc(L("Edit history", "고친 기록"))}</button>`}
      </div>
      ${!canApprove && !st.visible && !st.disabled && approveHint ? `<p class="nap-adm-hint">${esc(approveHint)}</p>` : ""}
      <ul class="nap-adm-log" hidden></ul>
      <div class="nap-adm-edits" hidden></div>
      <div class="nap-adm-editor" hidden></div>
    </div>`;
  }

  /* ---- Phase 9: item editor (text fields; saved in D1 as a new version that needs approval) ---- */
  const ta = (name, v, rows) => `<textarea class="nap-ed-f" data-f="${esc(name)}" rows="${rows || 2}">${esc(v == null ? "" : v)}</textarea>`;
  const inp = (name, v) => `<input type="text" class="nap-ed-f" data-f="${esc(name)}" value="${esc(v == null ? "" : v)}">`;
  function editorHtml(it) {
    const k = it.ko || {};
    const opts = Array.isArray(it.options) && it.type !== "hotspot"
      ? `<h4>${esc(L("Choices", "보기"))}</h4>${it.options.map((o) => `<label class="nap-ed-row"><b>${esc(o.id)}</b>${inp("opt:" + o.id, o.text)}</label>`).join("")}` : "";
    const ans = it.type === "short" ? `<h4>${esc(L("Accepted answers (one per line)", "정답으로 받을 답 (한 줄에 하나)"))}</h4>${ta("accept", it.answer.accept.join("\n"), 3)}`
      : `<h4>${esc(L("Answer", "정답"))}</h4>${inp("answer", JSON.stringify(it.answer))}<p class="nap-adm-hint">${esc(L('Choice id(s) as JSON: "b", ["a","c"]; order for drag.', '보기 id(JSON): "b", ["a","c"], 순서 맞추기는 순서대로.'))}</p>`;
    const why = Object.keys(it.distractorAnalysis || {}).map((key) => `<label class="nap-ed-row"><b>${esc(key)}</b>${ta("why:" + key, it.distractorAnalysis[key])}</label>`).join("");
    const steps = it.explain.steps.map((st, i) => `<label class="nap-ed-row"><b>${esc(st.phase)}</b>${ta("step:" + i, st.text, 3)}</label>`).join("");
    const koPart = it.ko ? `<details class="nap-adm-ko" open><summary>한국어판</summary>
        <h4>힌트 (한 줄에 하나)</h4>${ta("ko:hints", (k.hints || []).join("\n"), 3)}
        <h4>해설</h4>${(k.steps || []).map((t, i) => `<label class="nap-ed-row"><b>${i + 1}</b>${ta("ko:step:" + i, t, 3)}</label>`).join("")}
        <h4>실수 설명</h4>${Object.keys(k.why || {}).map((key) => `<label class="nap-ed-row"><b>${esc(key)}</b>${ta("ko:why:" + key, k.why[key])}</label>`).join("")}
        <h4>한국 학생 팁 (비우면 없음)</h4>${ta("ko:tip", k.tip || "", 2)}</details>` : "";
    return `<div class="nap-ed">
      <p class="nap-adm-hint">${esc(L("Saving makes a new version. Students stop seeing this question (and, for a test question, that whole test) until you approve the new version.", "저장하면 새 버전이 돼요. 새 버전을 승인할 때까지 이 문제는 학생에게 보이지 않아요(시험지 문제면 그 시험지 전체가 안 보여요)."))}</p>
      ${it.passage ? `<h4>${esc(L("Reading text", "읽기 지문"))}</h4>${inp("ptitle", it.passage.title)}${ta("ptext", it.passage.text, 10)}<p class="nap-adm-hint">${esc(L("The same text is used by other questions: edit them too so they match.", "같은 지문을 쓰는 다른 문제도 똑같이 고쳐야 해요."))}</p>` : ""}
      <h4>${esc(L("Question", "문제"))}</h4>${ta("stem", it.stem, 3)}
      <h4>${esc(L("Level", "난이도"))}</h4><select class="nap-ed-f" data-f="level">${["foundation", "yearlevel", "advanced"].map((l) => `<option${l === it.level ? " selected" : ""}>${l}</option>`).join("")}</select>
      ${opts}${ans}
      <h4>${esc(L("Mistake notes", "실수 설명"))}</h4>${why}
      <h4>${esc(L("Hints (one per line)", "힌트 (한 줄에 하나)"))}</h4>${ta("hints", it.hints.join("\n"), 3)}
      <h4>${esc(L("Explanation", "해설"))}</h4>${steps}
      <h4>${esc(L("Learning objective", "학습 목표"))}</h4>${inp("obj", it.learningObjective)}
      ${koPart}
      <h4>${esc(L("What did you change? (for the history)", "무엇을 고쳤나요? (기록용)"))}</h4>${inp("note", "")}
      <p class="nap-adm-problems" hidden></p>
      <div class="nap-adm-actions"><button type="button" class="adm-sq-btn adm-sq-go" data-act="edsave">${esc(L("Save as new version", "새 버전으로 저장"))}</button><button type="button" class="adm-manage-btn" data-act="edcancel">${esc(L("Cancel", "취소"))}</button></div></div>`;
  }
  function editorFields(card, it) {
    const v = (name) => { const el = card.querySelector(`.nap-ed-f[data-f="${name}"]`); return el ? el.value : null; };
    const lines = (t) => String(t || "").split("\n").map((x) => x.trim()).filter(Boolean);
    const f = {};
    f.stem = v("stem"); f.level = v("level"); f.learningObjective = v("obj");
    if (Array.isArray(it.options) && it.type !== "hotspot") f.options = it.options.map((o) => ({ id: o.id, text: v("opt:" + o.id) }));
    if (it.type === "short") f.answer = Object.assign({}, it.answer, { accept: lines(v("accept")) });
    else { try { f.answer = JSON.parse(v("answer")); } catch (e) { throw new Error(L("The answer is not valid JSON.", "정답 칸이 JSON 형식이 아니에요.")); } }
    f.distractorAnalysis = Object.fromEntries(Object.keys(it.distractorAnalysis || {}).map((k) => [k, v("why:" + k)]));
    f.hints = lines(v("hints"));
    f.explain = Object.assign({}, it.explain, { steps: it.explain.steps.map((st, i) => Object.assign({}, st, { text: v("step:" + i) })) });
    if (it.passage) f.passage = Object.assign({}, it.passage, { title: v("ptitle"), text: v("ptext") });
    if (it.ko) {
      const ko = Object.assign({}, it.ko, { hints: lines(v("ko:hints")), steps: it.ko.steps.map((_, i) => v("ko:step:" + i)), why: Object.fromEntries(Object.keys(it.ko.why || {}).map((k) => [k, v("ko:why:" + k)])) });
      const tip = (v("ko:tip") || "").trim(); if (tip) ko.tip = tip; else delete ko.tip;
      f.ko = ko;
    }
    return { fields: f, note: v("note") };
  }
  async function showEdits(card, id) {
    const box = card.querySelector(".nap-adm-edits");
    if (!box.hidden) { box.hidden = true; return; }
    try {
      const r = await api("/admin/naplan/edits?itemId=" + encodeURIComponent(id));
      box.innerHTML = (r.edits.length ? `<ul class="nap-adm-log">${r.edits.map((x) => `<li>${esc(new Date(x.at).toLocaleString())} · v${esc(x.version)} · ${esc(x.toFile ? L("back to the file text", "파일 원문으로 되돌림") : x.note || "")}${x.toFile ? "" : ` <button type="button" class="adm-manage-btn" data-act="edrevert" data-edit="${esc(x.id)}">${esc(L("Use this text again", "이 글로 되돌리기"))}</button>`}</li>`).join("")}</ul>` : `<p class="nap-adm-hint">${esc(L("Not edited yet — this is the file text.", "아직 고친 적 없어요 (파일 원문)."))}</p>`)
        + (r.edits.length ? `<button type="button" class="adm-manage-btn" data-act="edrevert" data-edit="file">${esc(L("Back to the original file text", "파일 원문으로 되돌리기"))}</button>` : "");
      box.hidden = false;
    } catch (err) { alert(L("Could not load the history.", "기록을 불러오지 못했어요.")); }
  }

  let approveAsked = false;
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
    if (act === "edit" || act === "edcancel") {
      const ed = card.querySelector(".nap-adm-editor"), it = items.find((x) => x.id === id);
      if (act === "edcancel" || !ed.hidden) { ed.hidden = true; ed.innerHTML = ""; return; }
      ed.innerHTML = editorHtml(it); ed.hidden = false; return;
    }
    if (act === "edits") return showEdits(card, id);
    if (act === "edsave" || act === "edrevert") {
      const it = items.find((x) => x.id === id), probs = card.querySelector(".nap-adm-problems");
      let payload;
      try { payload = act === "edsave" ? Object.assign({ itemId: id }, editorFields(card, it)) : { itemId: id, revertTo: b.dataset.edit }; }
      catch (err) { alert(err.message); return; }
      if (act === "edrevert" && !confirm(L("Go back to this text? It becomes a new version that needs approval.", "이 글로 되돌릴까요? 새 버전이 되어 다시 승인해야 해요."))) return;
      b.disabled = true;
      try {
        const r = await api("/admin/naplan/edit", { method: "POST", body: JSON.stringify(payload) });
        alert(payload.revertTo === "file" ? L(`Back to the file text (v${r.version}).`, `파일 원문(v${r.version})으로 되돌렸어요.`) : L(`Saved as v${r.version}. Approve it to show it to students.`, `v${r.version}(으)로 저장했어요. 승인해야 학생에게 보여요.`));
        await load();
      } catch (err) {
        const pr = err.data && err.data.problems;
        if (probs && pr) { probs.textContent = pr.join(" · "); probs.hidden = false; } else alert(L("Could not save that. Please try again.", "저장하지 못했어요. 다시 시도해 주세요."));
        b.disabled = false;
      }
      return;
    }
    const reason = card.querySelector(".nap-adm-why") ? card.querySelector(".nap-adm-why").value.trim() : "";
    if (act === "disable" && !reason) { card.querySelector(".nap-adm-why").focus(); alert(L("Write why you are switching it off.", "끄는 이유를 적어 주세요.")); return; }
    // ask once per page visit: test forms are approved one question at a time, so 40+ pop-ups would be too many
    if (act === "approve" && !approveAsked) {
      if (!confirm(L(`Approve ${id}? Students will see it straight away.\n\n(Other questions you approve on this page will not ask again until you reload.)`, `${id} 문제를 승인할까요? 학생에게 바로 보입니다.\n\n(이 페이지를 새로 고치기 전까지 다른 문제는 다시 묻지 않아요.)`))) return;
      approveAsked = true;
    }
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

  /* ---- Phase 6: daily limits and coins (site_settings "naplan_settings", change log kept) ---- */
  const SET_FIELDS = () => [
    ["guestDaily", L("Guests: Practice questions a day, per area", "비회원: 영역별 하루 연습 문제 수")],
    ["freeDaily", L("Free accounts: Practice questions a day, per area", "무료 회원: 영역별 하루 연습 문제 수")],
    ["coinCorrect", L("Coins for a first-time right answer (half with a hint)", "처음 푼 문제 정답 코인(힌트 쓰면 절반)")],
    ["coinDailyCap", L("Most Practice coins a day", "하루 연습 코인 최대")],
    ["testBonus", L("Full Test finished: bonus coins (once per test)", "실전 시험 완료 보너스(시험마다 한 번)")],
    ["testBonusMinPct", L("…when at least this % of questions are answered", "…문제를 이 % 이상 답했을 때")],
    ["adaptive", L("Adaptive practice 'Auto' level for students (0 = off, 1 = on; admins always see it)", "학생에게 적응형 연습 'Auto' 난이도 보이기 (0 = 끔, 1 = 켬, 관리자는 항상 보임)")],
  ];
  async function loadSettings(msg) {
    const box = $("nap-adm-set");
    if (!box) return;
    let d;
    try { d = await api("/admin/naplan/settings"); } catch (e) { box.innerHTML = `<p>${esc(L("Couldn't load the NAPLAN settings.", "NAPLAN 설정을 불러오지 못했어요."))}</p>`; return; }
    const perDay = d.settings.coinCorrect ? Math.ceil(d.settings.coinDailyCap / d.settings.coinCorrect) : 0;
    box.innerHTML = `<h3>${esc(L("NAPLAN limits and coins", "NAPLAN 이용 제한·코인"))}</h3>
      <p class="nap-adm-note">${esc(L("Premium and admin accounts have no daily limit. Free accounts sit Test A of each area once; other tests and retakes are Premium (fixed in code).", "프리미엄·관리자는 하루 제한이 없어요. 무료 회원은 영역마다 Test A를 한 번 칠 수 있고, 다른 시험·재응시는 프리미엄이에요(코드 규칙)."))}</p>
      <div class="nap-adm-setgrid">${SET_FIELDS().map(([k, label]) => `<label><span>${esc(label)}</span><input type="number" inputmode="numeric" min="${d.ranges[k][0]}" max="${d.ranges[k][1]}" data-nap-set="${k}" value="${d.settings[k]}"><small>${esc(L(`default ${d.defaults[k]} · ${d.ranges[k][0]}–${d.ranges[k][1]}`, `기본 ${d.defaults[k]} · ${d.ranges[k][0]}–${d.ranges[k][1]}`))}</small></label>`).join("")}</div>
      <p class="nap-adm-note">${esc(L(`Preview: a child reaches today's coin cap after about ${perDay} first-time right answers without hints.`, `미리 보기: 힌트 없이 처음 맞힌 문제 약 ${perDay}개면 오늘 코인 한도에 닿아요.`))}</p>
      ${msg ? `<p class="nap-adm-note" role="status"><b>${esc(msg)}</b></p>` : ""}
      <button type="button" class="pill accent small" id="nap-adm-save">${esc(L("Save", "저장"))}</button>
      ${d.log.length ? `<details class="nap-adm-setlog"><summary>${esc(L("Change log", "변경 기록"))} (${d.log.length})</summary><ul>${d.log.map((x) => `<li>${esc(new Date(x.at).toLocaleString())} — ${esc(Object.keys(x.after).filter((k) => x.before[k] !== x.after[k]).map((k) => `${k}: ${x.before[k]} → ${x.after[k]}`).join(", ") || L("no change", "변경 없음"))} <button type="button" class="nt-link" data-nap-undo="${encodeURIComponent(JSON.stringify(x.before))}">${esc(L("Restore before", "이전 값으로"))}</button></li>`).join("")}</ul></details>` : ""}`;
    $("nap-adm-save").onclick = () => saveSettings(Object.fromEntries([...box.querySelectorAll("[data-nap-set]")].map((i) => [i.dataset.napSet, Number(i.value)])));
    box.querySelectorAll("[data-nap-undo]").forEach((b) => { b.onclick = () => saveSettings(JSON.parse(decodeURIComponent(b.dataset.napUndo))); });
  }
  async function saveSettings(body) {
    try {
      await api("/admin/naplan/settings", { method: "PUT", body: JSON.stringify(body) });
      loadSettings(L("Saved.", "저장했어요."));
    } catch (e) { loadSettings(L("Not saved: a number is outside its range.", "저장 안 됨: 범위를 벗어난 숫자가 있어요.")); }
  }

  window.NaplanAdmin = { load };
})();
