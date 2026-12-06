/* NAPLAN Prep explanation figures (shared SVG / HTML parts). window.NaplanFigures.render({ kind, props }) -> Element|null.
   One renderer per figure kind; every item uses the same parts (docs/naplan/item-format.md "그림 부품").
   Colours come from public/css/naplan.css classes (light + dark themes), never hard-coded here except coin metals.
   Each figure has role="img" + an aria-label. Motion is a short pop-in (off with prefers-reduced-motion).
   Used by the admin preview (Phase 1) and the Practice player (Phase 3: + barModel, punctuation). table/graph/grid come with Phase 4 items. */
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function svg(w, h, label) {
    const s = document.createElementNS(NS, "svg");
    s.setAttribute("viewBox", `0 0 ${w} ${h}`);
    s.setAttribute("class", "nf nf-anim");
    s.setAttribute("role", "img");
    s.setAttribute("aria-label", label);
    return s;
  }
  function el(parent, tag, attrs, text) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    parent.appendChild(e);
    return e;
  }
  const delay = (ms) => `animation-delay:${ms}ms`;

  const FIG = {
    placeValue(p) {
      const s = svg(520, 200, `Place value blocks: ${p.hundreds} hundreds, ${p.tens} tens, ${p.ones} ones`);
      [["hundreds", p.hundreds, "Hundreds"], ["tens", p.tens, "Tens"], ["ones", p.ones, "Ones"]].forEach(([k, n, name], ci) => {
        const x0 = 20 + ci * 170, hl = p.highlight === k;
        if (hl) el(s, "rect", { x: x0 - 8, y: 4, width: 160, height: 192, rx: 14, class: "nf-hl" });
        el(s, "text", { x: x0 + 72, y: 26, "text-anchor": "middle", "font-size": 15, "font-weight": 700, class: "nf-t" }, name);
        for (let i = 0; i < n; i++) {
          const g = el(s, "g", { class: "nf-anim", style: delay((ci * 4 + i) * 60) });
          if (k === "hundreds") el(g, "rect", { x: x0 + (i % 2) * 56, y: 40 + Math.floor(i / 2) * 56, width: 50, height: 50, rx: 4, class: "nf-block" });
          if (k === "tens") el(g, "rect", { x: x0 + i * 22, y: 40, width: 14, height: 110, rx: 3, class: "nf-block" });
          if (k === "ones") el(g, "rect", { x: x0 + (i % 4) * 24, y: 40 + Math.floor(i / 4) * 24, width: 16, height: 16, rx: 3, class: "nf-block" });
        }
        el(s, "text", { x: x0 + 72, y: 184, "text-anchor": "middle", "font-size": 22, "font-weight": 700, class: hl ? "nf-amber" : "nf-t" }, `${n}${k === "hundreds" ? "00" : k === "tens" ? "0" : ""}`);
      });
      return s;
    },

    numberLine(p) {
      const W = 540, L = 30, R = W - 30, Y = 130;
      const s = svg(W, 170, `Number line from ${p.from} to ${p.to}. ` + p.jumps.map((j) => `${j.label} to ${j.to}`).join(", "));
      const X = (v) => L + ((v - p.from) / (p.to - p.from)) * (R - L);
      el(s, "line", { x1: L - 10, y1: Y, x2: R + 10, y2: Y, class: "nf-axis", "stroke-width": 3, "stroke-linecap": "round" });
      for (let v = p.from; v <= p.to; v++) {
        const big = v % p.tick === 0;
        el(s, "line", { x1: X(v), y1: Y - (big ? 9 : 5), x2: X(v), y2: Y + (big ? 9 : 5), class: "nf-axis", "stroke-width": big ? 2 : 1 });
        if (big) el(s, "text", { x: X(v), y: Y + 30, "text-anchor": "middle", "font-size": 14, class: "nf-t" }, v);
      }
      p.jumps.forEach((j, i) => {
        const x1 = X(j.from), x2 = X(j.to), hgt = Math.max(28, (x2 - x1) * 0.45), c = "nf-c" + (i % 3);
        const g = el(s, "g", { class: "nf-anim " + c, style: delay(i * 450) });
        el(g, "path", { d: `M${x1},${Y - 4} Q${(x1 + x2) / 2},${Y - hgt * 1.6} ${x2},${Y - 4}`, fill: "none", "stroke-width": 3, class: "nf-stroke" });
        el(g, "path", { d: `M${x2 - 7},${Y - 13} L${x2},${Y - 3} L${x2 + 3},${Y - 15}`, fill: "none", "stroke-width": 3, "stroke-linejoin": "round", class: "nf-stroke" });
        el(g, "text", { x: (x1 + x2) / 2, y: Y - hgt * 0.8 - 8, "text-anchor": "middle", "font-size": 15, "font-weight": 700, class: "nf-fill" }, j.label);
        el(g, "circle", { cx: x2, cy: Y, r: 5, class: "nf-fill" });
        if (j.to % p.tick !== 0) el(g, "text", { x: x2, y: Y + 30, "text-anchor": "middle", "font-size": 14, "font-weight": 700, class: "nf-fill" }, j.to);
      });
      const st = X(p.jumps[0].from);
      el(s, "circle", { cx: st, cy: Y, r: 6, class: "nf-dot" });
      el(s, "text", { x: st, y: Y + 30, "text-anchor": "middle", "font-size": 14, "font-weight": 700, class: "nf-t" }, p.jumps[0].from);
      return s;
    },

    fraction(p) {
      const s = svg(520, p.count ? 110 : 80, `A bar cut into ${p.parts} equal parts, ${p.shaded} shaded`);
      const w = 480 / p.parts;
      for (let i = 0; i < p.parts; i++) {
        el(s, "rect", { x: 20 + i * w, y: 10, width: w, height: 56, class: (i < p.shaded ? "nf-shaded" : "nf-empty") + " nf-anim", style: delay(i * 70), "stroke-width": 2 });
        if (p.count) el(s, "text", { x: 20 + i * w + w / 2, y: 92, "text-anchor": "middle", "font-size": 15, "font-weight": i < p.shaded ? 700 : 400, class: i < p.shaded ? "nf-acc" : "nf-mut" }, i + 1);
      }
      return s;
    },

    clock(p) {
      const times = [p.from, ...(p.steps || []), p.to];
      const s = svg(540, 210, `Clocks showing ${times.join(", ")}`);
      const gap = 540 / times.length;
      let total = 0;
      times.forEach((t, i) => {
        const [h, m] = t.split(":").map(Number), cx = gap * i + gap / 2, cy = 80, r = 52;
        const g = el(s, "g", { class: "nf-anim", style: delay(i * 350) });
        el(g, "circle", { cx, cy, r, class: "nf-face", "stroke-width": 3 });
        for (let k = 0; k < 12; k++) { const a = (k * 30 * Math.PI) / 180; el(g, "line", { x1: cx + Math.sin(a) * (r - 8), y1: cy - Math.cos(a) * (r - 8), x2: cx + Math.sin(a) * (r - 3), y2: cy - Math.cos(a) * (r - 3), class: "nf-axis", "stroke-width": 2 }); }
        const ma = (m * 6 * Math.PI) / 180, ha = (((h % 12) * 30 + m * 0.5) * Math.PI) / 180;
        el(g, "line", { x1: cx, y1: cy, x2: cx + Math.sin(ha) * 28, y2: cy - Math.cos(ha) * 28, class: "nf-hand", "stroke-width": 5, "stroke-linecap": "round" });
        el(g, "line", { x1: cx, y1: cy, x2: cx + Math.sin(ma) * 42, y2: cy - Math.cos(ma) * 42, class: "nf-c0 nf-stroke", "stroke-width": 3, "stroke-linecap": "round" });
        el(g, "circle", { cx, cy, r: 4, class: "nf-dot" });
        el(g, "text", { x: cx, y: 164, "text-anchor": "middle", "font-size": 24, "font-weight": 700, class: "nf-t" }, t);
        if (i > 0) {
          const [h0, m0] = times[i - 1].split(":").map(Number), d = h * 60 + m - (h0 * 60 + m0);
          total += d;
          el(g, "text", { x: cx - gap / 2, y: 20, "text-anchor": "middle", "font-size": 19, "font-weight": 700, class: "nf-c2 nf-fill" }, d >= 60 && d % 60 === 0 ? `+${d / 60} h` : `+${d} min`);
          el(g, "path", { d: `M${cx - gap + r + 6},${cy} L${cx - r - 8},${cy}`, class: "nf-c2 nf-stroke", "stroke-width": 2.5, "stroke-dasharray": "4 4" });
        }
      });
      const hh = Math.floor(total / 60), mm = total % 60;
      el(s, "text", { x: 270, y: 202, "text-anchor": "middle", "font-size": 22, "font-weight": 700, class: "nf-acc" }, `Total: ${hh ? hh + " h " : ""}${mm ? mm + " min" : ""}`.trim());
      return s;
    },

    coins(p) {
      const s = svg(560, 175, `Counting up from ${p.start} cents to ${(p.target / 100).toFixed(2)} dollars with ${p.items.map((c) => (c >= 100 ? "$" + c / 100 : c + "c")).join(", ")}`);
      const money = (c) => (c >= 100 ? `$${(c / 100).toFixed(2)}` : `${c}c`);
      const n = p.items.length, pos = Array.from({ length: n + 1 }, (_, i) => 60 + i * (440 / n));
      let at = p.start;
      el(s, "text", { x: pos[0], y: 40, "text-anchor": "middle", "font-size": 18, "font-weight": 700, class: "nf-t" }, money(p.start));
      el(s, "text", { x: pos[0], y: 62, "text-anchor": "middle", "font-size": 13, class: "nf-mut" }, "price");
      p.items.forEach((c, i) => {
        at += c;
        const x = pos[i + 1], g = el(s, "g", { class: "nf-anim", style: delay(i * 400) });
        const gold = c >= 100, r = gold ? 26 : c === 5 ? 18 : 22, cx = (pos[i] + x) / 2;
        el(g, "circle", { cx, cy: 112, r, fill: gold ? "#f4c542" : "#d9dde3", stroke: gold ? "#b88a12" : "#8d96a3", "stroke-width": 3 });
        el(g, "text", { x: cx, y: 117, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: "#333" }, gold ? `$${c / 100}` : `${c}c`);
        el(g, "path", { d: `M${pos[i] + 32},34 L${x - 32},34`, class: "nf-acc-s", "stroke-width": 2.5 });
        el(g, "text", { x, y: 40, "text-anchor": "middle", "font-size": 18, "font-weight": 700, class: at === p.target ? "nf-acc" : "nf-t" }, money(at));
      });
      el(s, "text", { x: 280, y: 166, "text-anchor": "middle", "font-size": 20, "font-weight": 700, class: "nf-acc" }, `Change: ${p.items.map(money).join(" + ")} = ${money(p.target - p.start)}`);
      return s;
    },

    syllables(p) {
      const s = svg(520, 150, `${p.word} split into syllables: ${p.parts.join(", ")}`);
      const w = 130, x0 = 260 - (p.parts.length * (w + 14) - 14) / 2;
      p.parts.forEach((pt, i) => {
        const f = i === p.focus, g = el(s, "g", { class: "nf-anim", style: delay(i * 300) });
        el(g, "rect", { x: x0 + i * (w + 14), y: 14, width: w, height: 64, rx: 14, class: f ? "nf-syl-on" : "nf-syl", "stroke-width": 2 });
        el(g, "text", { x: x0 + i * (w + 14) + w / 2, y: 56, "text-anchor": "middle", "font-size": 28, "font-weight": 700, class: f ? "nf-on-t" : "nf-t" }, pt);
      });
      if (p.rule) el(s, "text", { x: 260, y: 118, "text-anchor": "middle", "font-size": 20, "font-weight": 700, class: "nf-acc" }, p.rule);
      return s;
    },

    sentence(p) {
      const d = document.createElement("div");
      d.className = "nf nf-anim nf-sent";
      d.setAttribute("role", "img");
      d.setAttribute("aria-label", "Sentence: " + p.text);
      d.innerHTML = String(p.text).split(" ").map((w) => {
        const mk = (p.marks || []).find((m) => m.word === w);
        if (!mk) return `<span>${esc(w)}</span>`;
        const ins = mk.type === "insert" ? `<i class="nf-ins" aria-hidden="true">▼ ${esc(mk.value)}</i>` : "";
        // mark only the word; leading/trailing punctuation (e.g. "week,") stays outside the highlight
        const m = (mk.type !== "insert" && w.match(/^([^\w']*)(.*?)([,;:.!?"]*)$/)) || ["", "", w, ""];
        const core = m[2] || w, pre = m[2] ? m[1] : "", post = m[2] ? m[3] : "";
        return `${esc(pre)}<span class="nf-mk nf-${esc(mk.type)}">${ins}${esc(core)}</span>${esc(post)}`;
      }).join(" ");
      return d;
    },

    // Bar model: rows of bars whose parts are drawn to scale; an unknown part shows "?" (hatched). total = brace label above row 1.
    // props: { rows: [{ name?, parts: [{ value, label?, unknown? }] }], total? }
    barModel(p) {
      const rows = (p.rows || []).filter((r) => Array.isArray(r.parts) && r.parts.length);
      const nameW = rows.some((r) => r.name) ? 90 : 0, L = 20 + nameW, R = 520, top = p.total != null ? 54 : 14, rowH = 56, gap = 18;
      const s = svg(540, top + rows.length * (rowH + gap) - gap + 14, "Bar model: " + rows.map((r) => (r.name ? r.name + ": " : "") + r.parts.map((x) => x.unknown ? "unknown" : (x.label != null ? x.label : x.value)).join(" + ")).join("; ") + (p.total != null ? `. Total ${p.total}` : ""));
      const max = Math.max(...rows.map((r) => r.parts.reduce((a, x) => a + (Number(x.value) || 0), 0)), 1);
      const scale = (R - L) / max;
      rows.forEach((r, ri) => {
        const y = top + ri * (rowH + gap);
        if (r.name) el(s, "text", { x: 20, y: y + rowH / 2 + 6, "font-size": 17, "font-weight": 700, class: "nf-t" }, r.name);
        let x = L;
        r.parts.forEach((part, pi) => {
          const w = Math.max(30, (Number(part.value) || 0) * scale), g = el(s, "g", { class: "nf-anim", style: delay((ri * 3 + pi) * 260) });
          el(g, "rect", { x, y, width: w, height: rowH, rx: 8, class: part.unknown ? "nf-bar-q" : pi % 2 ? "nf-bar-b" : "nf-bar-a", "stroke-width": 2.5 });
          el(g, "text", { x: x + w / 2, y: y + rowH / 2 + 8, "text-anchor": "middle", "font-size": 22, "font-weight": 700, class: part.unknown ? "nf-amber" : "nf-t" }, part.unknown ? "?" : (part.label != null ? part.label : part.value));
          x += w;
        });
        if (ri === 0 && p.total != null) {
          const g = el(s, "g", { class: "nf-anim", style: delay(r.parts.length * 260 + 200) });
          el(g, "path", { d: `M${L},${top - 8} Q${L},${top - 22} ${L + 14},${top - 22} L${(L + x) / 2 - 10},${top - 22} L${(L + x) / 2},${top - 34} L${(L + x) / 2 + 10},${top - 22} L${x - 14},${top - 22} Q${x},${top - 22} ${x},${top - 8}`, fill: "none", "stroke-width": 2.5, class: "nf-acc-s" });
          el(g, "text", { x: (L + x) / 2, y: top - 40, "text-anchor": "middle", "font-size": 20, "font-weight": 700, class: "nf-acc" }, p.total);
        }
      });
      return s;
    },

    // Punctuation / capitals: the sentence before, then after with every added or changed character marked.
    // props: { before, after }
    punctuation(p) {
      const a = String(p.before || ""), b = String(p.after || "");
      // character LCS (sentences are short) -> which characters of `after` are new
      const n = a.length, m = b.length, dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
      for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      const added = new Array(m).fill(true);
      for (let i = 0, j = 0; i < n && j < m;) { if (a[i] === b[j]) { added[j] = false; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
      let html = "", run = "";
      const flush = (on) => { if (!run) return; html += on ? `<b class="nf-add">${esc(run)}</b>` : esc(run); run = ""; };
      for (let j = 0, cur = null; j <= m; j++) {
        const on = j < m ? added[j] && b[j] !== " " : null;
        if (on !== cur) { flush(cur); cur = on; }
        if (j < m) run += b[j];
      }
      const d = document.createElement("div");
      d.className = "nf nf-anim nf-punc";
      d.setAttribute("role", "img");
      d.setAttribute("aria-label", `Before: ${a}. After: ${b}`);
      d.innerHTML = `<p class="nf-punc-before"><span class="nf-punc-tag">✗</span>${esc(a)}</p><p class="nf-punc-after"><span class="nf-punc-tag">✓</span>${html}</p>`;
      return d;
    },

    posColour(p) {
      const d = document.createElement("div");
      d.className = "nf nf-anim nf-pos";
      d.setAttribute("role", "img");
      d.setAttribute("aria-label", "Word classes: " + p.words.filter((w) => w.pos).map((w) => `${w.w} ${w.pos}`).join(", "));
      d.innerHTML = p.words.map((w, i) => `<span class="nf-pw ${w.pos ? "nf-" + esc(w.pos) : ""} nf-anim" style="${delay(i * 150)}"><b>${esc(w.w)}</b><small>${w.pos ? esc(w.pos) : "&nbsp;"}</small></span>`).join("");
      return d;
    },
  };

  function render(fig) {
    if (!fig || !FIG[fig.kind] || !fig.props) return null;
    try { return FIG[fig.kind](fig.props); } catch (e) { return null; }
  }

  window.NaplanFigures = { render, kinds: Object.keys(FIG) };
})();
