/* Admin side of customer care: the tab bar, Overview ("needs your attention"),
   the customer inbox, the customer file (opened with "Manage" on an account),
   and the announcement banner editor. Loaded after app.js and support.js, so it
   shares their globals (api, rwL, escapeHtml, adminUsers, adminStats, ...). The
   account / coin / code / email lists themselves are still rendered by app.js. */
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const L = (en, ko) => rwL(en, ko);
  const CS = window.koalaCS;
  const esc = (s) => escapeHtml(s == null ? "" : s);

  const TABS = ["overview", "customers", "inbox", "coins", "system", "naplan"];
  let tab = "overview";
  let overview = null;
  let inboxFilter = "open";
  let inboxQuery = "";
  let inboxCounts = { open: 0, pending: 0, resolved: 0 };
  let openTicketId = null;
  let composeMode = "reply";

  const api2 = (path, body) => api(path, body === undefined ? {} : { method: "POST", body: JSON.stringify(body) });
  const warn = (msg) => alert(msg);

  /* Themed "new password" dialog (replaces window.prompt): characters hidden
     by default, an eye button on each box (added by addPasswordToggles in
     app.js), a confirm box, and the same rules list as sign-up. It saves
     through onSave and shows the result inside the dialog itself. */
  const pwOverlay = $("admin-pw-overlay");
  const pwForm = $("admin-pw-form");
  const pwInput = $("admin-pw-input");
  const pwConfirm = $("admin-pw-confirm");
  const pwError = $("admin-pw-error");
  const pwDone = $("admin-pw-done");
  const pwSaveBtn = $("admin-pw-save-btn");
  const pwCancelBtn = $("admin-pw-cancel-btn");
  let pwOnSave = null;
  let pwFinished = false;
  bindPasswordRules(pwInput, $("admin-pw-rules"));
  function closePwDialog() {
    pwOverlay.hidden = true;
    hidePasswords(pwForm);
    pwInput.value = "";
    pwConfirm.value = "";
    pwOnSave = null;
  }
  function openPwDialog(username, onSave) {
    $("admin-pw-who").textContent = t("adminPwWho", username);
    pwInput.value = "";
    pwConfirm.value = "";
    pwInput.dispatchEvent(new Event("input"));
    pwError.hidden = true;
    pwDone.hidden = true;
    $("admin-pw-fields").hidden = false;
    pwSaveBtn.textContent = t("adminPwSaveBtn");
    pwSaveBtn.disabled = false;
    pwCancelBtn.hidden = false;
    pwFinished = false;
    hidePasswords(pwForm);
    pwOnSave = onSave;
    pwOverlay.hidden = false;
    pwInput.removeAttribute("readonly");
    pwConfirm.removeAttribute("readonly");
    pwInput.focus();
  }
  pwForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (pwFinished) return closePwDialog();
    const fail = (key) => { pwError.textContent = t(key); pwError.hidden = false; };
    pwError.hidden = true;
    if (!passwordMeetsPolicy(pwInput.value)) return fail("authSignupErrorPassword");
    if (pwInput.value !== pwConfirm.value) return fail("resetMismatch");
    pwSaveBtn.disabled = true;
    try {
      await pwOnSave(pwInput.value);
      pwFinished = true;
      hidePasswords(pwForm);
      pwInput.value = "";
      pwConfirm.value = "";
      $("admin-pw-fields").hidden = true;
      pwDone.textContent = pwDone.dataset.msg || "";
      pwDone.hidden = false;
      pwCancelBtn.hidden = true;
      pwSaveBtn.textContent = t("noticeOkBtn");
    } catch (err) {
      fail("authSignupErrorGeneric");
    }
    pwSaveBtn.disabled = false;
  });
  pwCancelBtn.addEventListener("click", closePwDialog);
  pwOverlay.addEventListener("click", (e) => { if (e.target === pwOverlay) closePwDialog(); });
  document.addEventListener("keydown", (e) => {
    if (!pwOverlay.hidden && e.key === "Escape") { e.preventDefault(); e.stopPropagation(); closePwDialog(); }
  }, true);
  const failMsg = () => L("Could not save that. Please try again.", "저장하지 못했어요. 다시 시도해 주세요.");

  /* ---------- tabs ---------- */

  function setTab(name) {
    if (!TABS.includes(name)) name = "overview";
    tab = name;
    document.querySelectorAll("[data-admin-tab]").forEach((b) => {
      const on = b.dataset.adminTab === name;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    document.querySelectorAll("[data-admin-pane]").forEach((p) => (p.hidden = p.dataset.adminPane !== name));
    if (name === "inbox") loadInbox();
    if (name === "system") { fillNoticeCard(); loadHouseCard(); loadPromoCard(); loadPhotoCard(); }
    if (name === "naplan" && window.NaplanAdmin) window.NaplanAdmin.load();
  }

  function jump(name, opts = {}) {
    if (opts.inboxFilter) inboxFilter = opts.inboxFilter;
    if (opts.usersFilter) {
      api_usersFilter = opts.usersFilter;
      renderUserChips();
      if (typeof renderAdminUsers === "function") renderAdminUsers();
    }
    setTab(name);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-admin-tab]").forEach((b) => b.addEventListener("click", () => setTab(b.dataset.adminTab)));

  /* ---------- localisation of the static bits ---------- */

  function localize() {
    const tabs = { overview: L("Overview", "개요"), customers: L("Customers", "고객"), inbox: L("Inbox", "문의함"), coins: L("Coins", "코인"), system: L("System", "설정"), naplan: "NAPLAN" };
    document.querySelectorAll("[data-admin-label]").forEach((el) => (el.textContent = tabs[el.dataset.adminLabel] || ""));
    $("adm-range-days").textContent = L("30 days", "최근 30일");
    $("adm-range-months").textContent = L("12 months", "최근 12개월");
    renderOverviewCards();
    $("admin-attention-title").textContent = L("Needs your attention", "확인이 필요해요");
    $("admin-users-desc").textContent = L(
      "Find an account and tap Manage for its role, password, notes and messages. Upgrade requests are pinned to the top.",
      "계정을 찾아 '관리'를 누르면 등급·비밀번호·메모·메시지를 다룰 수 있어요. 업그레이드 요청은 맨 위에 고정돼요."
    );
    $("admin-inbox-title").textContent = L("💬 Customer inbox", "💬 고객 문의함");
    $("admin-inbox-desc").textContent = L(
      "Messages from the Contact us form. Answer here — signed-in customers read it in My Account, and it can be emailed too.",
      "'문의하기'로 들어온 메시지예요. 여기서 답장하면 로그인한 고객은 내 계정에서 보고, 이메일로도 보낼 수 있어요."
    );
    $("admin-inbox-search").placeholder = L("Search subject, name or email", "제목, 이름, 이메일 검색");
    $("admin-house-title").textContent = L("🏠 Koala House", "🏠 코알라 하우스");
    $("admin-house-desc").textContent = L("Who opens the new Koala House. Saved with the house settings and their change log.", "새 코알라 하우스를 누가 여는지 정해요. 집 설정·변경 기록에 같이 남아요.");
    $("admin-house-trial-lbl").textContent = L("Trial accounts (login email, one per line)", "체험 계정(로그인 이메일, 한 줄에 하나)");
    $("admin-house-save-btn").textContent = L("Save", "저장");
    paintHouseCard();
    $("admin-notice-title").textContent = L("📢 Announcement banner", "📢 공지 배너");
    $("admin-notice-desc").textContent = L(
      "Show a short notice at the top of the app for everyone (maintenance, new feature, holiday hours). Visitors can close it.",
      "모든 사용자의 앱 맨 위에 짧은 공지를 보여줘요 (점검, 새 기능, 휴무 안내 등). 사용자는 닫을 수 있어요."
    );
    $("admin-notice-text").placeholder = L("e.g. Short maintenance tonight at 9pm.", "예: 오늘 밤 9시에 짧은 점검이 있어요.");
    $("admin-notice-active-lbl").textContent = L("Show the banner", "배너 보이기");
    $("admin-notice-save-btn").textContent = L("Save", "저장");
    renderUserChips();
    renderInboxChips();
    renderAttention();
  }

  /* ---------- overview ---------- */

  async function loadOverview() {
    try {
      overview = await api("/admin/overview?tz=" + new Date().getTimezoneOffset());
    } catch (e) {
      overview = null;
      return;
    }
    renderOverviewCards();
    const badge = $("admin-inbox-badge");
    badge.hidden = !overview.openTickets;
    badge.textContent = overview.openTickets > 99 ? "99+" : String(overview.openTickets);
    renderAttention();
    if (tab === "system") fillNoticeCard();
  }

  /* ---------- overview cards with trend charts ---------- */

  let ovRange = "days";
  let visRange = "days"; // visitor card: days (30) / weeks (12) / months (12)
  const fmt = (n) => Number(n || 0).toLocaleString();

  // dayIndex (days since 1970, in the admin's own time zone) -> Date whose UTC fields read as local
  const dayDate = (d) => new Date(d * 86400000);
  const dayLabel = (d) => {
    const x = dayDate(d);
    return L(`${x.getUTCMonth() + 1}/${x.getUTCDate()}`, `${x.getUTCMonth() + 1}/${x.getUTCDate()}`);
  };

  // Turns {dayIndex: n} into 30 daily or 12 monthly points: [{label, add}], oldest first.
  function buckets(map, today, range) {
    const out = [];
    if (range === "days") {
      for (let d = today - 29; d <= today; d++) out.push({ label: dayLabel(d), add: map[d] || 0, from: d, to: d });
      return out;
    }
    const t = dayDate(today);
    for (let i = 11; i >= 0; i--) {
      const y = t.getUTCFullYear(), m = t.getUTCMonth() - i;
      const first = Math.floor(Date.UTC(y, m, 1) / 86400000);
      const last = Math.floor(Date.UTC(y, m + 1, 1) / 86400000) - 1;
      let add = 0;
      for (let d = first; d <= Math.min(last, today); d++) add += map[d] || 0;
      const mm = new Date(Date.UTC(y, m, 1)).getUTCMonth() + 1;
      out.push({ label: L(`${mm}`, `${mm}월`), add, from: first, to: Math.min(last, today) });
    }
    return out;
  }

  // Running total at the end of each bucket, counted back from today's known total.
  function runningTotals(pts, map, today, total) {
    return pts.map((p) => {
      let after = 0;
      for (const k in map) if (Number(k) > p.to && Number(k) <= today) after += map[k];
      return Math.max(0, total - after);
    });
  }

  function svgLine(values, labels, color, extra) {
    const W = 320, H = 110, padL = 4, padR = 4, padT = 10, padB = 4;
    const all = extra ? values.concat(extra) : values;
    const max = Math.max(1, ...all), min = Math.min(0, ...all);
    const x = (i) => padL + (values.length < 2 ? (W - padL - padR) / 2 : (i * (W - padL - padR)) / (values.length - 1));
    const y = (v) => padT + (H - padT - padB) * (1 - (v - min) / (max - min || 1));
    const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
    const area = `${x(0).toFixed(1)},${H - padB} ${pts} ${x(values.length - 1).toFixed(1)},${H - padB}`;
    let second = "";
    if (extra) second = `<polyline points="${extra.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")}" fill="none" stroke="#f0a21a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`;
    const last = values.length - 1;
    return `<svg class="adm-chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-hidden="true">
      <line x1="0" y1="${H - padB}" x2="${W}" y2="${H - padB}" stroke="currentColor" stroke-opacity=".15"/>
      <polygon points="${area}" fill="${color}" fill-opacity=".14"/>
      <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
      ${second}
      <circle cx="${x(last).toFixed(1)}" cy="${y(values[last]).toFixed(1)}" r="3.6" fill="${color}"/>
    </svg>${axis(labels)}`;
  }

  function svgBars(values, labels, color, color2, values2) {
    const W = 320, H = 110, padB = 4, padT = 8;
    const n = values.length, gap = n > 14 ? 2 : 6, bw = (W - gap * (n - 1)) / n;
    const max = Math.max(1, ...values, ...(values2 || []));
    const bar = (v, i, c, w, off) => {
      const h = v ? Math.max(3, ((H - padT - padB) * v) / max) : 0;
      return h ? `<rect x="${(i * (bw + gap) + off).toFixed(1)}" y="${(H - padB - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${c}"/>` : "";
    };
    let g = "";
    values.forEach((v, i) => {
      if (values2) { g += bar(v, i, color, bw / 2, 0) + bar(values2[i], i, color2, bw / 2, bw / 2); }
      else g += bar(v, i, color, bw, 0);
    });
    return `<svg class="adm-chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-hidden="true">
      <line x1="0" y1="${H - padB}" x2="${W}" y2="${H - padB}" stroke="currentColor" stroke-opacity=".15"/>${g}</svg>${axis(labels)}`;
  }

  function axis(labels) {
    const n = labels.length, pick = [0, Math.floor((n - 1) / 2), n - 1];
    return `<div class="adm-axis">${pick.map((i) => `<span>${esc(labels[i])}</span>`).join("")}</div>`;
  }

  const CAT_NAMES = {
    question: ["Question", "질문"], bug: ["Bug", "오류"], account: ["Account", "계정"], payment: ["Payment", "결제"], other: ["Other", "기타"],
  };

  // Visitors card: one device counted once per day / week / month (worker visitTrends).
  function visitorCard(o) {
    const V = o.visits || {}, D = V.days || {}, W = V.weeks || {}, M = V.months || {};
    const today = o.today;
    const get = (map, k) => map[k] || [0, 0];
    const monthKey = (y, m) => { const x = new Date(Date.UTC(y, m, 1)); return `${x.getUTCFullYear()}-${String(x.getUTCMonth() + 1).padStart(2, "0")}`; };
    const t = dayDate(today), ty = t.getUTCFullYear(), tm = t.getUTCMonth();
    const weekNow = Math.floor((today + 3) / 7);
    const stats = [
      [L("Today", "오늘"), get(D, today), L("Yesterday", "어제"), get(D, today - 1)],
      [L("This week", "이번 주"), get(W, weekNow), L("Last week", "지난주"), get(W, weekNow - 1)],
      [L("This month", "이번 달"), get(M, monthKey(ty, tm)), L("Last month", "지난달"), get(M, monthKey(ty, tm - 1))],
    ];
    let pts = [];
    if (visRange === "days") {
      for (let d = today - 29; d <= today; d++) pts.push([dayLabel(d), get(D, d)]);
    } else if (visRange === "weeks") {
      for (let w = weekNow - 11; w <= weekNow; w++) pts.push([dayLabel(w * 7 - 3) + L("", "~"), get(W, w)]);
    } else {
      for (let i = 11; i >= 0; i--) {
        const k = monthKey(ty, tm - i), mm = Number(k.slice(5));
        pts.push([L(`${mm}`, `${mm}월`), get(M, k)]);
      }
    }
    const sum = pts.reduce((a, p) => a + p[1][0], 0);
    const seg = [["days", L("Daily", "일별")], ["weeks", L("Weekly", "주별")], ["months", L("Monthly", "월별")]]
      .map(([k, label]) => `<button type="button" class="adm-seg-btn${visRange === k ? " active" : ""}" data-vis-range="${k}">${esc(label)}</button>`).join("");
    const note = { days: L("last 30 days", "최근 30일"), weeks: L("last 12 weeks (from Monday)", "최근 12주 (월요일 시작)"), months: L("last 12 months", "최근 12개월") }[visRange];
    return `
      <section class="adm-card adm-card-visits">
        <div class="adm-card-head"><h3>👣 ${esc(L("Visitors", "방문자"))}</h3>
          <div class="adm-seg" role="tablist" aria-label="${esc(L("Visitor range", "방문자 기간"))}">${seg}</div></div>
        <div class="adm-vis-stats">${stats.map(([label, [n, m], prevLabel, [pn]]) => `
          <div class="adm-vis-stat">
            <span class="adm-vis-label">${esc(label)}</span>
            <div class="adm-big">${fmt(n)}<small>${esc(L("", "명"))}</small></div>
            <span class="adm-muted">${esc(L(`Signed in ${fmt(m)}`, `회원 ${fmt(m)}명`))}<br>${esc(`${prevLabel} ${fmt(pn)}`)}</span>
          </div>`).join("")}
        </div>
        ${svgBars(pts.map((p) => p[1][0]), pts.map((p) => p[0]), "#5bbfa6", "#f0a21a", pts.map((p) => p[1][1]))}
        <p class="adm-legend"><span><i class="adm-dot" style="background:#5bbfa6"></i>${esc(L("All visitors", "전체 방문자"))}</span><span><i class="adm-dot" style="background:#f0a21a"></i>${esc(L("Signed in", "로그인 회원"))}</span><span class="adm-muted">${esc(note)}</span></p>
        <p class="adm-legend"><span class="adm-muted">${esc(L("Each device counts once per day, week or month. Admin visits are not counted.", "기기 하나를 하루·한 주·한 달에 한 번만 셉니다. 관리자 방문은 세지 않아요."))}</span></p>
      </section>`;
  }

  function renderOverviewCards() {
    const grid = $("adm-ov-grid");
    if (!grid) return;
    if (!overview || !overview.series) {
      grid.innerHTML = `<p class="admin-all-clear">${esc(L("Loading…", "불러오는 중…"))}</p>`;
      return;
    }
    const o = overview, T = o.totals, S = o.series, today = o.today;
    document.querySelectorAll("#adm-ov-range .adm-seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.range === ovRange));

    const uPts = buckets(S.users, today, ovRange);
    const uTotals = runningTotals(uPts, S.users, today, T.users);
    const pPts = buckets(S.premium, today, ovRange);
    const pTotals = runningTotals(pPts, S.premium, today, T.premium);
    const labels = uPts.map((p) => p.label);
    const newToday = S.users[today] || 0, newYest = S.users[today - 1] || 0;
    const delta = (n) => (n > 0 ? `+${n}` : String(n));
    const periodGain = uTotals[uTotals.length - 1] - uTotals[0];

    const tkPts = buckets(S.tickets, today, ovRange);
    const catRows = Object.keys(CAT_NAMES).map((k) => [k, (T.ticketsByCategory || {})[k] || 0]).filter((r) => r[1] > 0);
    const catChips = catRows.length
      ? catRows.map(([k, n]) => `<span class="adm-chip">${esc(L(CAT_NAMES[k][0], CAT_NAMES[k][1]))} <b>${n}</b></span>`).join("")
      : `<span class="adm-muted">${esc(L("No open inquiries 🎉", "대기 중인 문의가 없어요 🎉"))}</span>`;

    const cPts = buckets(S.coins, today, ovRange);
    const cPeriod = cPts.reduce((a, p) => a + p.add, 0);

    const mPts = buckets(S.codesMade, today, ovRange);
    const uuPts = buckets(S.codesUsed, today, ovRange);
    const codesUsed = Math.max(0, T.codes - T.codesUnused);
    const rate = T.codes ? Math.round((codesUsed / T.codes) * 100) : 0;

    const coin = '<svg class="koala-coin" viewBox="0 0 64 64" width="1.1em" height="1.1em" aria-hidden="true" focusable="false"><circle cx="32" cy="34" r="29" fill="#b97a10"/><circle cx="32" cy="31" r="29" fill="#f6c343" stroke="#c98a12" stroke-width="2"/><circle cx="27" cy="25" r="20" fill="#ffd86b" opacity=".55"/><circle cx="32" cy="31" r="22.5" fill="none" stroke="#e0a21a" stroke-width="1.6" stroke-dasharray="2 2.4"/><g fill="#c98a12"><circle cx="17" cy="23" r="9.5"/><circle cx="47" cy="23" r="9.5"/><ellipse cx="32" cy="34" rx="13.5" ry="12.5"/></g><g fill="#f0b733"><circle cx="17" cy="23" r="5"/><circle cx="47" cy="23" r="5"/></g><ellipse cx="32" cy="36" rx="5" ry="6.3" fill="#8a5a08"/><circle cx="26.5" cy="30" r="1.7" fill="#8a5a08"/><circle cx="37.5" cy="30" r="1.7" fill="#8a5a08"/><path d="M14 18a22 22 0 0 1 14-9" stroke="#fff6c9" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></svg>';

    grid.innerHTML = visitorCard(o) + `
      <section class="adm-card adm-card-users">
        <div class="adm-card-head"><h3>👥 ${esc(L("Members", "회원"))}</h3>
          <span class="adm-delta">${esc(L(`Today ${delta(newToday)} · Yesterday ${delta(newYest)}`, `오늘 ${delta(newToday)} · 어제 ${delta(newYest)}`))}</span></div>
        <div class="adm-big">${fmt(T.users)}<small>${esc(L("total", "명"))}</small></div>
        <div class="adm-sub">
          <span><i class="adm-dot" style="background:#f0a21a"></i>⭐ ${esc(L("Premium", "프리미엄"))} <b>${fmt(T.premium)}</b></span>
          <span><i class="adm-dot" style="background:#3fb984"></i>🆕 ${esc(L("New (7 days)", "신규 (7일)"))} <b>${fmt(o.newUsers7d)}</b></span>
          <span>${esc(L("Free", "일반"))} <b>${fmt(Math.max(0, T.users - T.premium))}</b></span>
        </div>
        ${svgLine(uTotals, labels, "#2fa77f", pTotals)}
        <p class="adm-legend"><span><i class="adm-dot" style="background:#2fa77f"></i>${esc(L("All members", "전체 회원"))}</span><span><i class="adm-dot" style="background:#f0a21a"></i>${esc(L("Premium", "프리미엄"))}</span><span class="adm-muted">${esc(ovRange === "days" ? L(`${delta(periodGain)} in 30 days`, `30일간 ${delta(periodGain)}`) : L(`${delta(periodGain)} in 12 months`, `12개월간 ${delta(periodGain)}`))}</span></p>
      </section>

      <section class="adm-card adm-card-tickets">
        <div class="adm-card-head"><h3>💬 ${esc(L("Inquiries", "문의"))}</h3>
          <button type="button" class="adm-link" data-ov-go="inbox">${esc(L("Open inbox ›", "문의함 열기 ›"))}</button></div>
        <div class="adm-big">${fmt(o.openTickets)}<small>${esc(L("awaiting reply", "답변 대기"))}</small></div>
        <div class="adm-chips">${catChips}</div>
        <div class="adm-sub"><span>${esc(L("Unread", "안 읽음"))} <b>${fmt(o.unreadTickets)}</b></span><span>${esc(L("Resolved", "해결됨"))} <b>${fmt(T.ticketsResolved)}</b></span></div>
        ${svgBars(tkPts.map((p) => p.add), labels, "#5b9be0")}
        <p class="adm-legend"><span class="adm-muted">${esc(L("New inquiries per " + (ovRange === "days" ? "day" : "month"), (ovRange === "days" ? "일별" : "월별") + " 신규 문의"))}</span></p>
      </section>

      <section class="adm-card adm-card-coins">
        <div class="adm-card-head"><h3>${coin} ${esc(L("Koala Coins", "코알라 코인"))}</h3>
          <button type="button" class="adm-link" data-ov-go="coins">${esc(L("Manage ›", "관리 ›"))}</button></div>
        <div class="adm-big">${fmt(T.coinsEarned + T.coinsGranted - T.coinsTaken)}<small>${esc(L("issued", "발급"))}</small></div>
        <div class="adm-sub">
          <span>${esc(L("Earned by learning", "학습으로 획득"))} <b>${fmt(T.coinsEarned)}</b></span>
          <span>${esc(L("Given by you", "관리자 지급"))} <b>${fmt(T.coinsGranted)}</b></span>
          <span>${esc(L("Held now", "현재 보유"))} <b>${fmt(T.coinsHeld)}</b></span>
          ${T.coinsPending ? `<span>${esc(L("Waiting to apply", "적용 대기"))} <b>${fmt(T.coinsPending)}</b></span>` : ""}
        </div>
        ${svgBars(cPts.map((p) => p.add), labels, "#f0a21a")}
        <p class="adm-legend"><span class="adm-muted">${esc(L("Coins you gave", "관리자 지급 코인") + (ovRange === "days" ? " · " + L("per day", "일별") : " · " + L("per month", "월별")) + ` · ${fmt(cPeriod)}`)}</span></p>
      </section>

      <section class="adm-card adm-card-codes">
        <div class="adm-card-head"><h3>🎟️ ${esc(L("Voucher codes", "바우처 코드"))}</h3>
          <button type="button" class="adm-link" data-ov-go="customers">${esc(L("Manage ›", "관리 ›"))}</button></div>
        <div class="adm-big">${fmt(T.codesUnused)}<small>${esc(L("unused", "미사용"))}</small></div>
        <div class="adm-sub">
          <span>${esc(L("Created", "발급"))} <b>${fmt(T.codes)}</b></span>
          <span>${esc(L("Redeemed", "사용됨"))} <b>${fmt(codesUsed)}</b></span>
          <span>${esc(L("Use rate", "사용률"))} <b>${rate}%</b></span>
        </div>
        <div class="adm-meter" aria-hidden="true"><i style="width:${rate}%"></i></div>
        ${svgBars(mPts.map((p) => p.add), labels, "#b8c4cf", "#3fb984", uuPts.map((p) => p.add))}
        <p class="adm-legend"><span><i class="adm-dot" style="background:#b8c4cf"></i>${esc(L("Created", "발급"))}</span><span><i class="adm-dot" style="background:#3fb984"></i>${esc(L("Redeemed", "사용"))}</span></p>
      </section>`;
    grid.querySelectorAll("[data-ov-go]").forEach((b) => b.addEventListener("click", () => jump(b.dataset.ovGo)));
    grid.querySelectorAll("[data-vis-range]").forEach((b) => b.addEventListener("click", () => { visRange = b.dataset.visRange; renderOverviewCards(); }));
  }

  $("adm-ov-range").addEventListener("click", (e) => {
    const b = e.target.closest("[data-range]");
    if (!b) return;
    ovRange = b.dataset.range;
    renderOverviewCards();
  });
  window.koalaRefreshOverview = () => { if (overview) loadOverview(); };

  function renderAttention() {
    const list = $("admin-attention-list");
    if (!list) return;
    if (!overview) {
      list.innerHTML = "";
      return;
    }
    const o = overview;
    const items = [];
    const n = (x, one, many) => (x === 1 ? one : many);
    if (o.openTickets) items.push(["💬", L(`${o.openTickets} ${n(o.openTickets, "inquiry needs", "inquiries need")} a reply`, `답변이 필요한 문의 ${o.openTickets}건`), () => jump("inbox", { inboxFilter: "open" })]);
    if (o.pendingUpgrades) items.push(["⭐", L(`${o.pendingUpgrades} upgrade ${n(o.pendingUpgrades, "request", "requests")} waiting`, `업그레이드 요청 ${o.pendingUpgrades}건 대기 중`), () => jump("customers", { usersFilter: "all" })]);
    if (!o.emailConfigured) items.push(["✉️", L("Email sending is not set up", "이메일 발송이 설정되지 않았어요"), () => jump("system")]);
    if (o.failedEmails7d) items.push(["⚠️", L(`${o.failedEmails7d} ${n(o.failedEmails7d, "email", "emails")} failed to send this week`, `이번 주 이메일 ${o.failedEmails7d}건 발송 실패`), () => jump("system")]);
    // wallet sync watch (Koala House A bundle): stop lines first, then the 7-day numbers while it is watched
    const sy = o.sync;
    if (sy) {
      const SYNC_TEXT = {
        merge_coins_down: L("a merge lost coins — stop and check", "합친 뒤 코인이 줄어듦 — 멈추고 확인"),
        "409_stale": L("old wallets keep being refused", "오래된 지갑 거절이 계속 늘어요"),
        "409_loop": L("an app keeps being refused after merging", "합친 뒤에도 계속 거절되는 앱이 있어요"),
        old_app: L("old app code is not going away", "예전 앱 코드가 줄지 않아요"),
        server_merge: L("server merges jumped", "서버 지갑 합치기가 갑자기 늘었어요"),
        keys_trimmed: L("many wallets hit the key limit", "키 기록 상한에 걸린 지갑이 많아요"),
      };
      (sy.flags || []).forEach((f) => {
        const [part, ...rest] = f.kind.split("_"), what = rest.join("_");
        items.push([f.level === "stop" ? "🛑" : "⚠️", `${part === "progress" ? L("Child wallets: ", "자녀 지갑: ") : L("Wallets: ", "지갑: ")}${SYNC_TEXT[what] || what} (${f.n})`, () => jump("overview")]);
      });
      if (sy.watching) {
        const w = sy.week || {}, v = (k) => (w["wallet_" + k] || 0) + (w["progress_" + k] || 0);
        items.push(["📊", L(`Wallet saves, 7 days: ${v("put")} saved · ${v("409_stale")} stale refused · ${v("old_app")} old app · ${v("server_merge")} server merges · ${v("merge_coins_down")} coins lost`,
          `지갑 저장 7일: 저장 ${v("put")} · 오래된 지갑 거절 ${v("409_stale")} · 예전 앱 ${v("old_app")} · 서버 합치기 ${v("server_merge")} · 코인 줄어듦 ${v("merge_coins_down")}`), () => jump("overview")]);
      }
    }
    if (o.unverified) items.push(["📭", L(`${o.unverified} ${n(o.unverified, "account hasn't", "accounts haven't")} confirmed their email`, `이메일 인증을 안 한 계정 ${o.unverified}개`), () => jump("customers", { usersFilter: "unconfirmed" })]);
    list.innerHTML = "";
    if (!items.length) {
      list.innerHTML = `<p class="admin-all-clear">${esc(L("🎉 All clear — nothing needs your attention.", "🎉 모두 확인했어요 — 처리할 일이 없어요."))}</p>`;
      return;
    }
    items.forEach(([ico, text, go]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "admin-attention-item";
      b.innerHTML = `<span class="admin-attention-ico" aria-hidden="true">${ico}</span><span class="admin-attention-text">${esc(text)}</span><span class="admin-attention-go" aria-hidden="true">›</span>`;
      b.addEventListener("click", go);
      list.appendChild(b);
    });
  }

  /* ---------- customers: filter chips (the list itself is app.js's renderAdminUsers) ---------- */

  let api_usersFilter = "all";
  const USER_FILTERS = [
    ["all", "All", "전체"],
    ["paid", "Premium", "프리미엄"],
    ["free", "Free", "일반"],
    ["unconfirmed", "Unverified", "미인증"],
  ];

  function userMatchesFilter(u, f) {
    if (f === "paid") return u.role === "paid";
    if (f === "free") return u.role === "free";
    if (f === "unconfirmed") return !!u.email && !u.emailVerified && u.role !== "admin";
    return true;
  }

  function renderUserChips() {
    const el = $("admin-users-filter");
    if (!el) return;
    const users = typeof adminUsers !== "undefined" ? adminUsers : [];
    el.innerHTML = USER_FILTERS.map(([k, en, ko]) => {
      const c = users.filter((u) => userMatchesFilter(u, k)).length;
      return `<button type="button" class="admin-chip${api_usersFilter === k ? " active" : ""}" data-users-filter="${k}">${esc(L(en, ko))}${k === "all" ? "" : ` <small>${c}</small>`}</button>`;
    }).join("");
  }
  $("admin-users-filter").addEventListener("click", (e) => {
    const b = e.target.closest("[data-users-filter]");
    if (!b) return;
    api_usersFilter = b.dataset.usersFilter;
    renderUserChips();
    renderAdminUsers();
  });

  /* ---------- inbox ---------- */

  const INBOX_FILTERS = [
    ["open", "Needs reply", "답변 필요"],
    ["pending", "Waiting", "고객 대기"],
    ["resolved", "Resolved", "해결"],
    ["all", "All", "전체"],
  ];

  function renderInboxChips() {
    const el = $("admin-inbox-filter");
    if (!el) return;
    el.innerHTML = INBOX_FILTERS.map(([k, en, ko]) => {
      const c = k === "all" ? inboxCounts.open + inboxCounts.pending + inboxCounts.resolved : inboxCounts[k];
      return `<button type="button" class="admin-chip${inboxFilter === k ? " active" : ""}" data-inbox-filter="${k}">${esc(L(en, ko))} <small>${c}</small></button>`;
    }).join("");
  }
  $("admin-inbox-filter").addEventListener("click", (e) => {
    const b = e.target.closest("[data-inbox-filter]");
    if (!b) return;
    inboxFilter = b.dataset.inboxFilter;
    loadInbox();
  });

  let inboxTimer = null;
  $("admin-inbox-search").addEventListener("input", (e) => {
    clearTimeout(inboxTimer);
    inboxTimer = setTimeout(() => {
      inboxQuery = e.target.value.trim();
      loadInbox();
    }, 250);
  });

  async function loadInbox() {
    showInboxList();
    try {
      const data = await api(`/admin/support/tickets?status=${encodeURIComponent(inboxFilter)}&q=${encodeURIComponent(inboxQuery)}`);
      inboxCounts = data.counts;
      renderInboxChips();
      const list = $("admin-inbox-list");
      const empty = $("admin-inbox-empty");
      empty.hidden = data.tickets.length > 0;
      empty.textContent = inboxQuery
        ? L("No messages match your search.", "검색 결과가 없어요.")
        : inboxFilter === "open"
        ? L("🎉 Nothing waiting for a reply.", "🎉 답변을 기다리는 문의가 없어요.")
        : L("Nothing here yet.", "아직 없어요.");
      list.innerHTML = data.tickets
        .map((t) => {
          const who = t.username || t.name || t.email || L("Visitor", "방문자");
          return `<button type="button" class="admin-ticket-row${t.unread ? " is-unread" : ""}" data-ticket="${esc(t.id)}">
            <span class="admin-ticket-main">
              <b>${t.unread ? "● " : ""}${esc(t.subject)}</b>
              <small>${esc(who)} · ${esc(CS.categoryLabel(t.category))} · ${esc(CS.ago(t.updatedAt))}</small>
              <span class="admin-ticket-preview">${t.lastFrom === "admin" ? esc(L("You: ", "나: ")) : ""}${esc(t.preview)}</span>
            </span>
            <span class="support-badge ${esc(t.status)}">${esc(CS.adminStatus(t.status))}</span>
          </button>`;
        })
        .join("");
      if (inboxCounts.open !== (overview && overview.openTickets)) {
        if (overview) overview.openTickets = inboxCounts.open;
        const badge = $("admin-inbox-badge");
        badge.hidden = !inboxCounts.open;
        badge.textContent = String(inboxCounts.open);
        renderOverviewCards();
        renderAttention();
      }
    } catch (e) {
      $("admin-inbox-list").innerHTML = "";
      $("admin-inbox-empty").hidden = false;
      $("admin-inbox-empty").textContent = L("Could not load the inbox.", "문의함을 불러오지 못했어요.");
    }
  }
  $("admin-inbox-list").addEventListener("click", (e) => {
    const row = e.target.closest("[data-ticket]");
    if (row) openTicket(row.dataset.ticket);
  });

  function showInboxList() {
    openTicketId = null;
    $("admin-inbox-list-view").hidden = false;
    $("admin-ticket-view").hidden = true;
  }

  /* ---------- ticket detail ---------- */

  const CANNED = [
    {
      key: "thanks",
      en: ["Thanks for writing", "Hi {name}, thanks for getting in touch! We've received your message and will look into it.\n\n— Koala Study Mate team"],
      ko: ["접수 확인", "{name}님, 문의해 주셔서 고마워요! 내용을 확인하고 곧 답변 드릴게요.\n\n— 코알라 스터디 메이트 팀"],
    },
    {
      key: "moreinfo",
      en: ["Need more details", "Hi {name}, could you tell us a little more? Which device and browser are you using, and what happened just before the problem? A screenshot helps a lot.\n\n— Koala Study Mate team"],
      ko: ["추가 정보 요청", "{name}님, 조금만 더 알려 주실 수 있을까요? 어떤 기기와 브라우저를 쓰고 계신지, 문제가 생기기 직전에 무엇을 하셨는지 알려 주세요. 화면 캡처가 있으면 큰 도움이 돼요.\n\n— 코알라 스터디 메이트 팀"],
    },
    {
      key: "password",
      en: ["Login / password help", "Hi {name}, you can choose a new password from the login screen with “Forgot password”. A link is sent to the email address on your account (check spam too). If nothing arrives, tell us the email you signed up with.\n\n— Koala Study Mate team"],
      ko: ["로그인·비밀번호 안내", "{name}님, 로그인 화면의 '비밀번호 찾기'로 새 비밀번호를 정할 수 있어요. 계정에 등록된 이메일로 링크가 가요 (스팸함도 확인해 주세요). 메일이 오지 않으면 가입할 때 쓴 이메일 주소를 알려 주세요.\n\n— 코알라 스터디 메이트 팀"],
    },
    {
      key: "fixed",
      en: ["Fixed — please refresh", "Hi {name}, this is fixed now. Please close and reopen the app (or refresh the page) and tell us if it still happens.\n\n— Koala Study Mate team"],
      ko: ["수정 완료 안내", "{name}님, 문제를 수정했어요. 앱을 닫았다가 다시 열거나 페이지를 새로고침해 보시고, 계속되면 알려 주세요.\n\n— 코알라 스터디 메이트 팀"],
    },
    {
      key: "premium",
      en: ["About Premium", "Hi {name}, Premium unlocks adding your own words (including from photos), your own flashcard deck and the wrong-answer notebook. Online payment is coming later — for now we can send you a voucher code. Would you like one?\n\n— Koala Study Mate team"],
      ko: ["프리미엄 안내", "{name}님, 프리미엄은 사진으로 단어 추가하기, 나만의 플래시카드, 오답 노트를 쓸 수 있어요. 온라인 결제는 곧 준비할 예정이고, 지금은 바우처 코드로 안내해 드리고 있어요. 코드를 보내 드릴까요?\n\n— 코알라 스터디 메이트 팀"],
    },
    {
      key: "solved",
      en: ["Closing — solved", "Hi {name}, we're marking this as solved. If anything else comes up, just write to us again any time!\n\n— Koala Study Mate team"],
      ko: ["해결 완료 안내", "{name}님, 이 문의는 해결된 것으로 처리할게요. 또 궁금한 점이 있으면 언제든 다시 문의해 주세요!\n\n— 코알라 스터디 메이트 팀"],
    },
  ];

  async function openTicket(id) {
    openTicketId = id;
    $("admin-inbox-list-view").hidden = true;
    const view = $("admin-ticket-view");
    view.hidden = false;
    view.innerHTML = `<p class="muted">…</p>`;
    let data;
    try {
      data = await api(`/admin/support/ticket?id=${encodeURIComponent(id)}`);
    } catch (e) {
      loadInbox();
      return;
    }
    const { ticket: t, messages } = data;
    const who = t.username || t.name || t.email || L("Visitor", "방문자");
    const first = String(who).split(" ")[0];
    const resolved = t.status === "resolved";
    const mailHint = t.canEmail
      ? L(`Also email this reply to ${t.email}`, `이 답장을 ${t.email} 로도 이메일로 보내기`)
      : t.userId
      ? L("No confirmed email — they will see it in My messages.", "인증된 이메일이 없어요 — 고객은 내 메시지에서 확인해요.")
      : L("No email address on file.", "이메일 주소가 없어요.");

    view.innerHTML = `
      <button type="button" class="support-back" id="admin-ticket-back">← ${esc(L("Inbox", "문의함"))}</button>
      <h3 class="support-thread-title">${esc(t.subject)}</h3>
      <div class="admin-ticket-meta">
        <span class="support-badge ${esc(t.status)}">${esc(CS.adminStatus(t.status))}</span>
        <span>${esc(CS.categoryLabel(t.category))}</span>
        <span>${esc(L("from", "보낸 사람"))} <b>${esc(who)}</b>${t.role ? ` <span class="admin-role-select" data-role="${esc(t.role)}">${esc(roleLabel(t.role))}</span>` : ""}</span>
        ${t.email ? `<span>${esc(t.email)}</span>` : ""}
        <span>${esc(CS.fmtTime(t.createdAt))}</span>
        ${t.userId ? `<button type="button" class="admin-link-btn" id="admin-ticket-file">${esc(L("Customer file", "고객 정보"))}</button>` : ""}
      </div>
      <div class="support-thread">${messages
        .map(
          (m) => `<div class="support-msg ${m.from === "admin" ? "from-team" : m.from === "note" ? "is-note" : "from-me"}">
            <div class="support-msg-who">${esc(m.from === "admin" ? L("You", "나") : m.from === "note" ? L("🔒 Private note", "🔒 비공개 메모") : who)} · ${esc(CS.fmtTime(m.createdAt))}${m.emailed ? " · ✉️" : ""}</div>
            <div class="support-msg-body">${esc(m.body)}</div>
          </div>`
        )
        .join("")}</div>
      <div class="admin-compose">
        <div class="admin-compose-modes">
          <button type="button" class="admin-chip active" data-compose-mode="reply">${esc(L("Reply to customer", "고객에게 답장"))}</button>
          <button type="button" class="admin-chip" data-compose-mode="note">${esc(L("Private note", "비공개 메모"))}</button>
        </div>
        <select id="admin-canned" class="admin-canned">
          <option value="">${esc(L("Quick reply…", "빠른 답장…"))}</option>
          ${CANNED.map((c) => `<option value="${c.key}">${esc(L(c.en[0], c.ko[0]))}</option>`).join("")}
        </select>
        <textarea id="admin-compose-text" class="admin-textarea" rows="4" maxlength="2000"></textarea>
        <label class="admin-check" id="admin-compose-mail-wrap"><input type="checkbox" id="admin-compose-mail" ${t.canEmail ? "checked" : "disabled"} /> <span>${esc(mailHint)}</span></label>
        <p id="admin-compose-error" class="auth-error" hidden></p>
        <div class="auth-actions auth-actions-start" id="admin-compose-actions"></div>
      </div>
      <div class="admin-ticket-foot">
        <button type="button" class="pill neutral small" id="admin-ticket-status-btn">${esc(resolved ? L("↩ Reopen", "↩ 다시 열기") : L("✓ Mark resolved", "✓ 해결로 표시"))}</button>
        <button type="button" class="pill neutral small admin-danger-btn" id="admin-ticket-delete">${esc(L("Delete", "삭제"))}</button>
      </div>`;

    composeMode = "reply";
    renderComposeActions(t, first);

    $("admin-ticket-back").addEventListener("click", () => { loadInbox(); loadOverview(); });
    const fileBtn = $("admin-ticket-file");
    if (fileBtn) fileBtn.addEventListener("click", () => openCustomerById(t.userId));
    view.querySelectorAll("[data-compose-mode]").forEach((b) =>
      b.addEventListener("click", () => {
        composeMode = b.dataset.composeMode;
        view.querySelectorAll("[data-compose-mode]").forEach((x) => x.classList.toggle("active", x === b));
        renderComposeActions(t, first);
      })
    );
    $("admin-canned").addEventListener("change", (e) => {
      const c = CANNED.find((x) => x.key === e.target.value);
      e.target.value = "";
      if (!c) return;
      const text = L(c.en[1], c.ko[1]).replace(/\{name\}/g, first);
      const ta = $("admin-compose-text");
      ta.value = ta.value.trim() ? `${ta.value.trim()}\n\n${text}` : text;
      ta.focus();
    });
    $("admin-ticket-status-btn").addEventListener("click", async () => {
      try {
        await api2("/admin/support/status", { ticketId: t.id, status: resolved ? "open" : "resolved" });
        openTicket(t.id);
        loadOverview();
      } catch (e) { warn(failMsg()); }
    });
    $("admin-ticket-delete").addEventListener("click", async () => {
      const ok = await kidConfirm(L("Delete this conversation for good?", "이 대화를 완전히 삭제할까요?"), L("Delete", "삭제"), L("Cancel", "취소"), { danger: true });
      if (!ok) return;
      try {
        await api2("/admin/support/delete", { ticketId: t.id });
        loadInbox();
        loadOverview();
      } catch (e) { warn(failMsg()); }
    });
    loadOverview(); // opening it marked it read
  }

  function renderComposeActions(t) {
    const note = composeMode === "note";
    const actions = $("admin-compose-actions");
    $("admin-canned").hidden = note;
    $("admin-compose-mail-wrap").hidden = note;
    $("admin-compose-text").placeholder = note ? L("Only you can see this note.", "나만 볼 수 있는 메모예요.") : L("Write your reply…", "답장을 적어 주세요…");
    actions.innerHTML = note
      ? `<button type="button" class="pill accent" id="admin-compose-send">${esc(L("Save note", "메모 저장"))}</button>`
      : `<button type="button" class="pill accent" id="admin-compose-send">${esc(L("Send", "보내기"))}</button>
         <button type="button" class="pill neutral" id="admin-compose-send-resolve">${esc(L("Send & resolve", "보내고 해결 처리"))}</button>`;
    const submit = async (status) => {
      const text = $("admin-compose-text").value.trim();
      const err = $("admin-compose-error");
      err.hidden = true;
      if (!text) return;
      actions.querySelectorAll("button").forEach((b) => (b.disabled = true));
      try {
        if (note) {
          await api2("/admin/support/note", { ticketId: t.id, note: text });
        } else {
          const r = await api2("/admin/support/reply", {
            ticketId: t.id, message: text, status, sendEmail: $("admin-compose-mail").checked,
          });
          if ($("admin-compose-mail").checked && !r.emailed) warn(L("Saved, but the email could not be sent. The customer can still read it in the app.", "저장했지만 이메일은 보내지 못했어요. 고객은 앱에서 볼 수 있어요."));
        }
        openTicket(t.id);
        loadOverview();
      } catch (e) {
        err.textContent = failMsg();
        err.hidden = false;
        actions.querySelectorAll("button").forEach((b) => (b.disabled = false));
      }
    };
    $("admin-compose-send").addEventListener("click", () => submit("pending"));
    const sr = $("admin-compose-send-resolve");
    if (sr) sr.addEventListener("click", () => submit("resolved"));
  }

  /* ---------- customer file ---------- */

  const sheetOverlay = $("admin-sheet-overlay");
  const sheet = $("admin-sheet");
  const roleLabelSafe = (r) => (typeof roleLabel === "function" ? roleLabel(r) : r);

  function closeSheet() {
    sheetOverlay.hidden = true;
    sheet.innerHTML = "";
  }
  sheetOverlay.addEventListener("click", (e) => {
    if (e.target === sheetOverlay) closeSheet();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !sheetOverlay.hidden) closeSheet();
  });

  function openCustomerById(id) {
    const u = (typeof adminUsers !== "undefined" ? adminUsers : []).find((x) => x.id === id);
    if (u) return openCustomer(u);
    openCustomer({ id, username: "…", role: "free" });
  }

  async function openCustomer(u) {
    sheetOverlay.hidden = false;
    sheet.innerHTML = `<p class="muted">…</p>`;
    let data;
    try {
      data = await api(`/admin/customer?userId=${encodeURIComponent(u.id)}`);
    } catch (e) {
      closeSheet();
      warn(failMsg());
      return;
    }
    renderSheet(data);
  }

  function renderSheet(data) {
    const u = data.user;
    const isSelf = currentUser && u.id === currentUser.id;
    const emailLine = u.email
      ? `${esc(u.email)} <span class="email-badge ${u.emailVerified ? "ok" : "wait"}">${esc(u.emailVerified ? L("confirmed", "인증됨") : L("not confirmed", "미인증"))}</span>`
      : `<span class="muted">${esc(L("No email on file", "등록된 이메일 없음"))}</span>`;
    const k = data.koala;
    const initial = esc((u.username || "?").trim().charAt(0).toUpperCase());
    const openCount = data.tickets.filter((x) => x.status !== "resolved" && x.status !== "closed").length;
    const coinIco = typeof COIN_SVG !== "undefined" ? COIN_SVG : "";
    const tile = (ico, label, val, cls) => `<div class="admin-sheet-tile ${cls || ""}"><span class="ast-ico" aria-hidden="true">${ico}</span><b>${val}</b><small>${esc(label)}</small></div>`;
    const verBadge = u.email ? `<span class="adm-badge adm-ver ${u.emailVerified ? "ok" : "wait"}">${esc(u.emailVerified ? L("Verified", "인증됨") : L("Unverified", "미인증"))}</span>` : "";
    const sec = (id, title, right, body, cls) => `<details class="admin-sheet-sec ${cls || ""}" id="${id}"><summary><span class="ass-t">${title}</span><span class="ass-r">${right || ""}</span><span class="ass-chev" aria-hidden="true">▾</span></summary><div class="ass-body">${body}</div></details>`;
    const noteText = (data.note || "").trim();
    sheet.innerHTML = `
      <button type="button" class="admin-sheet-close" id="admin-sheet-close" aria-label="${esc(L("Close", "닫기"))}">✕</button>
      <div class="admin-sheet-hero">
        <span class="adm-avatar admin-sheet-av" data-role="${esc(u.role)}" aria-hidden="true">${initial}</span>
        <h3 class="admin-sheet-name">${esc(u.username)} <span class="adm-badge" data-role="${esc(u.role)}">${esc(roleLabelSafe(u.role))}</span>${verBadge}${isSelf ? ` <span class="admin-sheet-you">${esc(L("You", "나"))}</span>` : ""}</h3>
      </div>
      <div class="admin-sheet-tiles">
        ${tile("📅", L("Joined", "가입일"), esc(formatDate(u.createdAt)))}
        ${tile(coinIco, L("Coins", "코인"), k ? esc(k.coins) : "–")}
        ${tile("🌿", L("Streak", "연속"), k ? esc(k.streak) + esc(L("d", "일")) : "–")}
        ${tile("💬", L("Open inquiries", "진행 중 문의"), esc(openCount), openCount ? "is-hot" : "")}
      </div>
      <div class="admin-sheet-emailrow"><span aria-hidden="true">✉️</span> ${u.email ? esc(u.email) : `<span class="muted">${esc(L("No email on file", "등록된 이메일 없음"))}</span>`}</div>
      ${u.upgradedAt ? `<p class="admin-sheet-note-line">⭐ ${esc(L("Premium since", "프리미엄 시작"))} ${esc(formatDate(u.upgradedAt))}</p>` : ""}
      ${data.failedEmails ? `<p class="admin-sheet-alert">⚠️ ${esc(L(`${data.failedEmails} email(s) to this address failed`, `이 주소로 보낸 메일 ${data.failedEmails}건 실패`))}</p>` : ""}

      <div class="admin-sheet-list">
      ${isSelf ? "" : `
      <div class="admin-sheet-sec admin-sheet-line">
        <span class="ass-t">🏷️ ${esc(L("Role", "등급"))}</span>
        <span class="ass-r">
          <select id="admin-sheet-role" class="admin-role-select" data-role="${esc(u.role)}">
            ${["free", "paid", "admin"].map((r) => `<option value="${r}"${r === u.role ? " selected" : ""}>${esc(roleLabelSafe(r))}</option>`).join("")}
          </select>
          <button type="button" class="pill accent small" id="admin-sheet-role-apply" disabled>${esc(L("Apply", "적용"))}</button>
        </span>
      </div>`}

      ${sec("admin-sheet-msg", `✉️ ${esc(L("Message", "메시지"))}`, `<span class="ass-hint">${esc(L("Write to this customer", "고객에게 메시지 보내기"))}</span>`, `
        <input id="admin-sheet-msg-subject" class="admin-input" maxlength="100" placeholder="${esc(L("Subject", "제목"))}" />
        <textarea id="admin-sheet-msg-body" class="admin-textarea" rows="3" maxlength="2000" placeholder="${esc(L("Message", "내용"))}"></textarea>
        <label class="admin-check"><input type="checkbox" id="admin-sheet-msg-mail" ${u.email && u.emailVerified ? "checked" : "disabled"} /> <span>${esc(u.email && u.emailVerified ? L("Also send by email", "이메일로도 보내기") : L("No confirmed email — they will see it in My messages.", "인증된 이메일이 없어요 — 고객은 내 메시지에서 확인해요."))}</span></label>
        <div class="auth-actions auth-actions-start"><button type="button" class="pill accent small" id="admin-sheet-msg-send">${esc(L("Send", "보내기"))}</button></div>`)}

      ${sec("admin-sheet-notebox", `📝 ${esc(L("Private note", "비공개 메모"))}`, `<span class="ass-hint" id="admin-sheet-note-preview">${noteText ? esc(noteText.replace(/\s+/g, " ")) : esc(L("Write a note", "메모 작성"))}</span>`, `
        <textarea id="admin-sheet-note" class="admin-textarea" rows="3" maxlength="2000" placeholder="${esc(L("Only you can see this (e.g. “parent prefers email”).", "나만 볼 수 있어요 (예: “학부모님은 이메일 선호”)."))}">${esc(data.note)}</textarea>
        <div class="auth-actions auth-actions-start">
          <button type="button" class="pill accent small" id="admin-sheet-note-save">${esc(L("Save note", "메모 저장"))}</button>
          <span id="admin-sheet-note-result" class="auth-hint" hidden></span>
        </div>`)}

      ${sec("admin-sheet-inq", `💬 ${esc(L("Inquiries", "문의 내역"))}`, `<span class="admin-sheet-count">${data.tickets.length}</span>`,
        data.tickets.length
          ? `<div class="admin-sheet-tickets">${data.tickets
              .map((t) => `<button type="button" class="admin-ticket-row" data-sheet-ticket="${esc(t.id)}"><span class="admin-ticket-main"><b>${esc(t.subject)}</b><small>${esc(CS.ago(t.updatedAt))}</small></span><span class="support-badge ${esc(t.status)}">${esc(CS.adminStatus(t.status))}</span></button>`)
              .join("")}</div>`
          : `<p class="muted admin-sheet-empty">${esc(L("No inquiries yet.", "문의 내역이 없어요."))}</p>`)}

      ${isSelf ? "" : `
      <div class="admin-sheet-sec admin-sheet-line admin-sheet-danger">
        <span class="ass-t">🔑 ${esc(L("Account", "계정 관리"))}</span>
        <span class="ass-r">
          <button type="button" class="pill neutral small" id="admin-sheet-reset">${esc(L("Reset password", "비밀번호 재설정"))}</button>
          <button type="button" class="pill neutral small admin-danger-btn" id="admin-sheet-delete">${esc(L("Delete account", "계정 삭제"))}</button>
        </span>
      </div>`}
      </div>`;

    $("admin-sheet-close").addEventListener("click", closeSheet);

    const roleSel = $("admin-sheet-role");
    if (roleSel) {
      const apply = $("admin-sheet-role-apply");
      roleSel.addEventListener("change", () => {
        roleSel.dataset.role = roleSel.value;
        apply.disabled = roleSel.value === u.role;
      });
      apply.addEventListener("click", async () => {
        const newRole = roleSel.value;
        if (newRole === u.role) return;
        const ok = await kidConfirm(t("adminUserConfirmRoleChange", u.username, roleLabelSafe(newRole)), L("Change", "바꾸기"), t("deleteConfirmNoBtn"));
        if (!ok) return;
        apply.disabled = true;
        try {
          await api("/admin/users/set-role", { method: "POST", body: JSON.stringify({ userId: u.id, role: newRole }) });
          const row = adminUsers.find((x) => x.id === u.id);
          const wasPaid = u.role === "paid";
          if (row) { row.role = newRole; if (newRole === "paid") row.upgradedAt = Date.now(); }
          if (wasPaid !== (newRole === "paid")) {
            adminStats.premiumUsers += newRole === "paid" ? 1 : -1;
            renderAdminStats();
          }
          renderAdminUsers();
          renderUserChips();
          openCustomer(u);
        } catch (e) {
          warn(failMsg());
          apply.disabled = false;
        }
      });
    }

    $("admin-sheet-msg").addEventListener("toggle", () => { if ($("admin-sheet-msg").open) $("admin-sheet-msg-subject").focus(); });
    $("admin-sheet-msg-send").addEventListener("click", async () => {
      const subject = $("admin-sheet-msg-subject").value.trim();
      const message = $("admin-sheet-msg-body").value.trim();
      if (!subject || !message) return;
      const btn = $("admin-sheet-msg-send");
      btn.disabled = true;
      try {
        const r = await api2("/admin/support/new", { userId: u.id, subject, message, sendEmail: $("admin-sheet-msg-mail").checked });
        if ($("admin-sheet-msg-mail").checked && !r.emailed) warn(L("Sent in the app, but the email could not be sent.", "앱으로는 보냈지만 이메일은 보내지 못했어요."));
        loadOverview();
        openCustomer(u);
      } catch (e) {
        warn(failMsg());
        btn.disabled = false;
      }
    });

    $("admin-sheet-note-save").addEventListener("click", async () => {
      const res = $("admin-sheet-note-result");
      try {
        await api2("/admin/customer/note", { userId: u.id, note: $("admin-sheet-note").value });
        res.textContent = L("Saved ✓", "저장했어요 ✓");
        const nv = $("admin-sheet-note").value.trim().replace(/\s+/g, " ");
        $("admin-sheet-note-preview").textContent = nv || L("Write a note", "메모 작성");
        data.note = nv;
        if (nv) $("admin-sheet-notebox").open = false;
      } catch (e) {
        res.textContent = failMsg();
      }
      res.hidden = false;
    });

    sheet.querySelectorAll("[data-sheet-ticket]").forEach((b) =>
      b.addEventListener("click", () => {
        closeSheet();
        jump("inbox");
        openTicket(b.dataset.sheetTicket);
      })
    );

    const reset = $("admin-sheet-reset");
    if (reset) {
      reset.addEventListener("click", () => {
        pwDone.dataset.msg = t("adminUserResetPasswordDone", u.username);
        openPwDialog(u.username, (newPassword) => api2("/admin/users/set-password", { userId: u.id, newPassword }));
      });
      $("admin-sheet-delete").addEventListener("click", async () => {
        const ok = await kidConfirm(t("adminUserConfirmDelete", u.username), t("deleteConfirmYesBtn"), t("deleteConfirmNoBtn"), { danger: true });
        if (!ok) return;
        try {
          await api2("/admin/users/delete", { userId: u.id });
          adminUsers = adminUsers.filter((x) => x.id !== u.id);
          adminStats.totalUsers = Math.max(0, adminStats.totalUsers - 1);
          if (u.role === "paid") adminStats.premiumUsers = Math.max(0, adminStats.premiumUsers - 1);
          renderAdminStats();
          renderAdminUsers();
          renderUserChips();
          closeSheet();
          loadOverview();
        } catch (e) { warn(failMsg()); }
      });
    }
  }

  /* ---------- announcement editor ---------- */

  function fillNoticeCard() {
    if (!overview) return;
    const text = $("admin-notice-text");
    if (document.activeElement !== text) text.value = overview.announcement.text;
    $("admin-notice-active").checked = !!overview.announcement.active;
  }
  $("admin-notice-save-btn").addEventListener("click", async () => {
    const res = $("admin-notice-result");
    const text = $("admin-notice-text").value.trim();
    const active = $("admin-notice-active").checked;
    try {
      await api2("/admin/announcement", { text, active });
      if (overview) overview.announcement = { text, active };
      res.textContent = active ? L("Saved — the banner is live ✓", "저장했어요 — 배너가 표시돼요 ✓") : L("Saved — the banner is hidden ✓", "저장했어요 — 배너는 숨겨져 있어요 ✓");
      if (window.koalaSupportUI) { try { sessionStorage.removeItem("ksm_notice_dismissed"); } catch (e) { /* private mode */ } }
    } catch (e) {
      res.textContent = (e && e.data && e.data.error === "text_required") ? L("Write the notice text first.", "공지 내용을 먼저 적어 주세요.") : failMsg();
    }
    res.hidden = false;
  });

  /* ---------- Koala House switches (stage 5 S12) ---------- */
  // Saved into the same settings as the house admin screen (/house/admin/) — same checks, same change log (source: site).
  // Off is the emergency stop: it works even if the house build is broken. MOVE (refund old rooms + move) can't be undone:
  // off -> on asks twice (the second time type MOVE), on -> off asks once.
  let house = null, houseChoice = "off";
  const HOUSE_OPTS = () => [
    ["off", L("Off", "끄기"), L("Saving stops the new house for everyone (emergency stop).", "저장하면 아무도 새 집을 볼 수 없어요(비상 정지)")],
    ["admin", L("Admins", "관리자만"), L("Only admin accounts open the new house.", "관리자 계정만 새 집을 열어요.")],
    ["trial", L("Trial", "체험 계정"), L("Admins and the trial accounts below (they get the draft settings).", "관리자와 아래 체험 계정(초안 설정을 받아요).")],
    ["all", L("Everyone", "모두"), L("Everyone opens the new house.", "모두 새 집을 열어요.")],
  ];
  const houseTop = () => Math.max(house.live.version, house.draft ? house.draft.version : 0);
  function paintHouseCard() {
    if (!house) return;
    const sw = house.live.switches, opts = HOUSE_OPTS(), name = (v) => (opts.find((o) => o[0] === v) || opts[0])[1];
    $("admin-house-now").textContent = L(`Now: ${name(sw.HOUSE3D)} · settings v${houseTop()}`, `지금: ${name(sw.HOUSE3D)} · 설정 v${houseTop()}`);
    const box = $("admin-house-choices");
    box.innerHTML = "";
    opts.forEach(([v, label]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "admin-house-choice" + (v === houseChoice ? " on" : "");
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", v === houseChoice ? "true" : "false");
      b.dataset.house = v;
      b.textContent = label;
      b.addEventListener("click", () => { houseChoice = v; paintHouseCard(); });
      box.appendChild(b);
    });
    const hint = $("admin-house-hint");
    hint.textContent = (opts.find((o) => o[0] === houseChoice) || opts[0])[2];
    hint.classList.toggle("is-stop", houseChoice === "off"); // red: Off is the emergency stop
    $("admin-house-move-now").textContent = sw.MOVE === "on" ? L("Refund & move (MOVE): on", "환불·이사(MOVE): 켜짐") : L("Refund & move (MOVE): off", "환불·이사(MOVE): 꺼짐");
    $("admin-house-move-btn").textContent = sw.MOVE === "on" ? L("Turn off…", "끄기…") : L("Turn on…", "켜기…");
  }
  // 🎁 Free month (1-month free trial without a card) — /api/admin/promo, worker/trial.js
  let promo = null, promoOn = true;
  function paintPromoCard() {
    $("admin-promo-title").textContent = L("🎁 Free month (trial)", "🎁 1개월 무료 체험");
    $("admin-promo-desc").textContent = L("Accounts that never had Premium can start a free month without a card, after confirming their email. Dates are Sydney days.",
      "프리미엄을 한 번도 안 쓴 계정이 이메일 인증 후 카드 없이 1개월 무료 체험을 시작해요. 날짜는 시드니 기준이에요.");
    $("admin-promo-start-lbl").textContent = L("Start", "시작일");
    $("admin-promo-end-lbl").textContent = L("Last day", "마지막 날");
    $("admin-promo-days-lbl").textContent = L("Trial days (7–60)", "체험 일수(7~60)");
    $("admin-promo-save-btn").textContent = L("Save", "저장");
    $("admin-promo-log-title").textContent = L("Change log", "변경 기록");
    if (!promo) return;
    $("admin-promo-now").textContent = L(`Now: ${promo.on ? "On" : "Off"} · ${promo.start} – ${promo.end} · ${promo.days} days`, `지금: ${promo.on ? "켜짐" : "꺼짐"} · ${promo.start} ~ ${promo.end} · ${promo.days}일`);
    const box = $("admin-promo-onoff");
    box.innerHTML = "";
    [[true, L("On", "켜기")], [false, L("Off", "끄기")]].forEach(([v, label]) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "admin-house-choice" + (v === promoOn ? " on" : "");
      b.setAttribute("role", "radio"); b.setAttribute("aria-checked", String(v === promoOn));
      b.textContent = label;
      b.addEventListener("click", () => { promoOn = v; paintPromoCard(); });
      box.appendChild(b);
    });
    const ul = $("admin-promo-log");
    ul.innerHTML = "";
    (promo.log || []).forEach((x) => {
      const li = document.createElement("li");
      const f = (p) => `${p.on ? L("on", "켬") : L("off", "끔")} ${p.start}~${p.end} ${p.days}${L("d", "일")}`;
      li.textContent = `${new Date(x.at).toLocaleString()} · ${f(x.before)} → ${f(x.after)}`;
      ul.appendChild(li);
    });
  }
  async function loadPromoCard() {
    try { promo = (await api("/admin/promo")).promo; } catch (e) { promo = null; $("admin-promo-now").textContent = failMsg(); paintPromoCard(); return; }
    promoOn = !!promo.on;
    $("admin-promo-start").value = promo.start; $("admin-promo-end").value = promo.end; $("admin-promo-days").value = promo.days;
    paintPromoCard();
  }
  $("admin-promo-save-btn").addEventListener("click", async () => {
    const res = $("admin-promo-result");
    try {
      promo = (await api("/admin/promo", { method: "PUT", body: JSON.stringify({ on: promoOn, start: $("admin-promo-start").value, end: $("admin-promo-end").value, days: Number($("admin-promo-days").value) }) })).promo;
      res.textContent = L("Saved ✓ (in the change log)", "저장했어요 ✓ (변경 기록에 남아요)");
      paintPromoCard();
    } catch (e) {
      const d = e && e.data;
      res.textContent = d && d.error === "invalid" ? L(`Check: ${(d.fields || []).join(", ")}`, `확인할 칸: ${(d.fields || []).join(", ")}`) : failMsg();
    }
    res.hidden = false;
  });
  // 📷 Photo reading limits — /api/admin/photo-limits, worker/photo.js
  let photoL = null, photoToday = 0;
  function paintPhotoCard() {
    $("admin-photo-title").textContent = L("📷 Photo reading limits", "📷 사진 단어 추출 한도");
    $("admin-photo-desc").textContent = L("Each photo uses the paid Claude API. Guests can't use it; admins are unlimited. The site limit stops everyone for the rest of the day (Sydney).",
      "사진 한 장마다 유료 Claude API를 써요. 비회원은 못 쓰고 관리자는 무제한이에요. 사이트 전체 한도에 닿으면 그날(시드니 기준)은 모두 멈춰요.");
    $("admin-photo-free-lbl").textContent = L("Free: photos in total", "무료: 평생 장수");
    $("admin-photo-trial-lbl").textContent = L("Free month: per day", "1개월 체험: 하루");
    $("admin-photo-paid-lbl").textContent = L("Premium: per day", "프리미엄: 하루");
    $("admin-photo-site-lbl").textContent = L("Whole site: per day", "사이트 전체: 하루");
    $("admin-photo-save-btn").textContent = L("Save", "저장");
    $("admin-photo-log-title").textContent = L("Change log", "변경 기록");
    if (!photoL) return;
    $("admin-photo-now").textContent = L(`Now: free ${photoL.freeTotal} total · trial ${photoL.trialDaily}/day · Premium ${photoL.paidDaily}/day · site ${photoL.siteDaily}/day (used today: ${photoToday})`,
      `지금: 무료 평생 ${photoL.freeTotal} · 체험 하루 ${photoL.trialDaily} · 프리미엄 하루 ${photoL.paidDaily} · 사이트 하루 ${photoL.siteDaily} (오늘 사용: ${photoToday})`);
    const ul = $("admin-photo-log");
    ul.innerHTML = "";
    (photoL.log || []).forEach((x) => {
      const li = document.createElement("li");
      const f = (p) => `${p.freeTotal}/${p.trialDaily}/${p.paidDaily}/${p.siteDaily}`;
      li.textContent = `${new Date(x.at).toLocaleString()} · ${f(x.before)} → ${f(x.after)}`;
      ul.appendChild(li);
    });
  }
  async function loadPhotoCard() {
    try { const r = await api("/admin/photo-limits"); photoL = r.limits; photoToday = r.siteToday || 0; } catch (e) { photoL = null; $("admin-photo-now").textContent = failMsg(); paintPhotoCard(); return; }
    $("admin-photo-free").value = photoL.freeTotal; $("admin-photo-trial").value = photoL.trialDaily; $("admin-photo-paid").value = photoL.paidDaily; $("admin-photo-site").value = photoL.siteDaily;
    paintPhotoCard();
  }
  $("admin-photo-save-btn").addEventListener("click", async () => {
    const res = $("admin-photo-result");
    try {
      photoL = (await api("/admin/photo-limits", { method: "PUT", body: JSON.stringify({ freeTotal: Number($("admin-photo-free").value), trialDaily: Number($("admin-photo-trial").value), paidDaily: Number($("admin-photo-paid").value), siteDaily: Number($("admin-photo-site").value) }) })).limits;
      res.textContent = L("Saved ✓ (in the change log)", "저장했어요 ✓ (변경 기록에 남아요)");
      paintPhotoCard();
    } catch (e) {
      const d = e && e.data;
      res.textContent = d && d.error === "invalid" ? L(`Check: ${(d.fields || []).join(", ")}`, `확인할 칸: ${(d.fields || []).join(", ")}`) : failMsg();
    }
    res.hidden = false;
  });
  async function loadHouseCard() {
    try { house = await api("/admin/config"); } catch (e) { house = null; $("admin-house-now").textContent = failMsg(); return; }
    houseChoice = house.live.switches.HOUSE3D;
    const t = $("admin-house-trial");
    if (document.activeElement !== t) t.value = (house.live.switches.trialAccounts || []).join("\n");
    paintHouseCard();
  }
  async function saveHouse(switches, extra) {
    const res = $("admin-house-result");
    try {
      house = await api2("/admin/config/switches", Object.assign({ base: houseTop(), switches }, extra || {}));
      houseChoice = house.live.switches.HOUSE3D;
      const unknown = house.trialUnknown || [];
      res.textContent = L("Saved ✓ (in the change log)", "저장했어요 ✓ (변경 기록에 남아요)")
        + (unknown.length ? L(` — not a signed-up account: ${unknown.join(", ")}`, ` — 가입한 계정이 아니에요: ${unknown.join(", ")}`) : "");
      res.classList.toggle("admin-house-warn", unknown.length > 0);
      paintHouseCard();
    } catch (e) {
      const d = e && e.data;
      res.textContent = d && d.error === "conflict" ? L("Someone changed the settings just now — loaded the latest, try again.", "방금 다른 곳에서 설정이 바뀌었어요 — 최신 값을 불러왔어요. 다시 해 주세요.")
        : d && d.error === "invalid" ? L(`Check: ${(d.fields || []).join(", ")}`, `확인할 칸: ${(d.fields || []).join(", ")}`) : failMsg();
      if (d && d.error === "conflict") await loadHouseCard();
    }
    res.hidden = false;
  }
  $("admin-house-save-btn").addEventListener("click", () => {
    if (!house) return;
    const trial = $("admin-house-trial").value.split(/[\n,]+/).map((x) => x.trim()).filter(Boolean);
    saveHouse({ HOUSE3D: houseChoice, trialAccounts: trial });
  });
  $("admin-house-move-btn").addEventListener("click", async () => {
    if (!house) return;
    if (house.live.switches.MOVE === "on") {
      if (await kidConfirm(L("Turn refunds & move off? Refunds already given stay.", "환불·이사를 끌까요? 이미 준 환불은 그대로예요."), L("Turn off", "끄기"), L("Cancel", "취소"))) saveHouse({ MOVE: "off" });
      return;
    }
    if (!(await kidConfirm(L("Refunds will really happen and can't be undone. Turn on refunds & move?", "환불이 실제로 일어나 되돌릴 수 없어요. 환불·이사를 켤까요?"), L("Next", "다음"), L("Cancel", "취소"), { danger: true }))) return;
    const typed = window.prompt(L("Type MOVE to turn it on.", "켜려면 MOVE를 입력하세요."));
    if (typed !== "MOVE") { const res = $("admin-house-result"); res.textContent = L("Not turned on.", "켜지 않았어요."); res.hidden = false; return; }
    saveHouse({ MOVE: "on" }, { confirm: "MOVE" });
  });

  /* ---------- hooks ---------- */

  function enter() {
    localize();
    renderUserChips();
    if (window.__admSortSync) window.__admSortSync();
    loadOverview();
    setTab(tab);
  }

  /* ---------- sort dropdown that opens inside the card ---------- */
  // A native <select> pops its list out in the browser's own layer (it can
  // spill past the card). This swaps in a small menu that stays inside the
  // "User Accounts" box; the real <select> stays in the DOM as the value store.
  (function enhanceSort() {
    const sel = $("admin-users-sort");
    if (!sel || sel.dataset.enhanced) return;
    sel.dataset.enhanced = "1";
    const wrap = document.createElement("div");
    wrap.className = "adm-dd";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "adm-dd-btn";
    btn.setAttribute("aria-haspopup", "listbox");
    const menu = document.createElement("ul");
    menu.className = "adm-dd-menu";
    menu.setAttribute("role", "listbox");
    menu.hidden = true;
    sel.classList.add("adm-dd-native");
    sel.parentNode.insertBefore(wrap, sel);
    wrap.append(sel, btn, menu);
    const label = () => (sel.options[sel.selectedIndex] || {}).textContent || "";
    const sync = () => { btn.textContent = label(); };
    const close = () => { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); };
    const open = () => {
      menu.innerHTML = "";
      Array.from(sel.options).forEach((o, i) => {
        const li = document.createElement("li");
        li.setAttribute("role", "option");
        li.textContent = o.textContent;
        if (i === sel.selectedIndex) li.className = "on";
        li.addEventListener("click", () => {
          sel.selectedIndex = i;
          sel.dispatchEvent(new Event("change", { bubbles: true }));
          sync();
          close();
        });
        menu.appendChild(li);
      });
      menu.hidden = false;
      btn.setAttribute("aria-expanded", "true");
    };
    btn.addEventListener("click", (e) => { e.stopPropagation(); menu.hidden ? open() : close(); });
    document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    sel.addEventListener("change", sync);
    // option text is re-translated by app.js on language switch
    new MutationObserver(sync).observe(sel, { childList: true, subtree: true, characterData: true, attributes: true });
    sync();
    window.__admSortSync = sync;
  })();

  window.adminCS = {
    enter,
    localize,
    openCustomer,
    renderUserChips,
    get usersFilter() { return api_usersFilter; },
    userMatchesFilter,
    reload() { loadOverview(); if (tab === "inbox") loadInbox(); },
  };
  localize();
})();
