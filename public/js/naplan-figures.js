/* NAPLAN Prep explanation figures (shared SVG / HTML parts). window.NaplanFigures.render({ kind, props }) -> Element|null.
   One renderer per figure kind; every item uses the same parts (docs/naplan/item-format.md "그림 부품").
   Colours come from public/css/naplan.css classes (light + dark themes), never hard-coded here except coin metals.
   Each figure has role="img" + an aria-label. Motion is a short pop-in (off with prefers-reduced-motion).
   Used by the admin preview (Phase 1) and the Practice player (Phase 3: + barModel, punctuation). Phase 4 adds question figures: table, graph, grid, shape, ruler, array, jug, one-clock and money-set modes. */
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
    s.style.maxWidth = Math.min(560, Math.round(w * 1.05)) + "px"; // small figures (one clock, a pie) stay small on wide screens too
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


  // ---- shared helpers for Phase 4 question figures ----
  const money = (c) => (c >= 100 ? (c % 100 ? `$${(c / 100).toFixed(2)}` : `$${c / 100}`) : `${c}c`);
  const NOTE = { 500: "#c77bb5", 1000: "#4f8fd8", 2000: "#e0694c", 5000: "#e2b93b", 10000: "#3fa86a" };
  // Australian coins: $2 is smaller than $1, 50c has 12 sides.
  const COIN_R = { 5: 15, 10: 19, 20: 23, 50: 25, 100: 23, 200: 19 };
  function coinAt(g, cx, cy, c) {
    const gold = c >= 100, r = COIN_R[c] || 20;
    const fill = gold ? "#f4c542" : "#d9dde3", stroke = gold ? "#b88a12" : "#8d96a3";
    if (c === 50) {
      const pts = Array.from({ length: 12 }, (_, k) => { const a = (k * 30 + 15) * Math.PI / 180; return `${(cx + Math.sin(a) * r).toFixed(1)},${(cy - Math.cos(a) * r).toFixed(1)}`; }).join(" ");
      el(g, "polygon", { points: pts, fill, stroke, "stroke-width": 3 });
    } else el(g, "circle", { cx, cy, r, fill, stroke, "stroke-width": 3 });
    el(g, "text", { x: cx, y: cy + 5, "text-anchor": "middle", "font-size": r < 17 ? 11 : 13, "font-weight": 700, fill: "#333" }, money(c));
    return r * 2;
  }
  function noteAt(g, x, y, c) {
    el(g, "rect", { x, y, width: 96, height: 50, rx: 6, fill: NOTE[c] || "#9bb", stroke: "rgba(0,0,0,.35)", "stroke-width": 2 });
    el(g, "rect", { x: x + 6, y: y + 6, width: 84, height: 38, rx: 4, fill: "none", stroke: "rgba(255,255,255,.55)", "stroke-width": 1.5 });
    el(g, "text", { x: x + 48, y: y + 32, "text-anchor": "middle", "font-size": 20, "font-weight": 800, fill: "#fff", stroke: "rgba(0,0,0,.25)", "stroke-width": .6 }, money(c));
  }
  // props.set: amounts in cents (notes >= 500). Shown as they are, no totals (the question asks for them).
  function moneySet(p) {
    const items = p.set.map(Number), notes = items.filter((c) => c >= 500), coins = items.filter((c) => c < 500);
    const perRow = 5, rowsN = Math.ceil(notes.length / perRow) + Math.ceil(coins.length / 8);
    const H = 20 + Math.ceil(notes.length / perRow) * 64 + Math.ceil(coins.length / 8) * 64;
    // coins only: a narrower picture, so a few coins are not shrunk to badges on a phone
    const Wd = notes.length ? 540 : Math.max(200, Math.min(8, coins.length) * 62 + 28), mid = Wd / 2;
    const s = svg(Wd, Math.max(80, H), "Money: " + items.map(money).join(", ") + (p.label ? ". " + p.label : ""));
    let y = 14, k = 0;
    for (let i = 0; i < notes.length; i += perRow) {
      const row = notes.slice(i, i + perRow), x0 = mid - (row.length * 104 - 8) / 2;
      row.forEach((c, j) => noteAt(el(s, "g", { class: "nf-anim", style: delay(k++ * 120) }), x0 + j * 104, y, c));
      y += 64;
    }
    for (let i = 0; i < coins.length; i += 8) {
      const row = coins.slice(i, i + 8), x0 = mid - (row.length * 62 - 12) / 2;
      row.forEach((c, j) => coinAt(el(s, "g", { class: "nf-anim", style: delay(k++ * 120) }), x0 + j * 62 + 25, y + 28, c));
      y += 64;
    }
    void rowsN;
    return s;
  }
  // One analogue clock with numerals. label: false hides the digital time (when the question asks for it).
  function clockOne(p) {
    const [h, m] = String(p.time).split(":").map(Number), cx = 110, cy = 110, r = 92;
    const s = svg(220, p.label === false ? 224 : 256, p.label === false ? "An analogue clock" : `A clock showing ${p.time}`);
    el(s, "circle", { cx, cy, r, class: "nf-face", "stroke-width": 4 });
    for (let k = 0; k < 60; k++) {
      const a = (k * 6 * Math.PI) / 180, big = k % 5 === 0;
      el(s, "line", { x1: cx + Math.sin(a) * (r - (big ? 12 : 6)), y1: cy - Math.cos(a) * (r - (big ? 12 : 6)), x2: cx + Math.sin(a) * (r - 3), y2: cy - Math.cos(a) * (r - 3), class: "nf-axis", "stroke-width": big ? 2.5 : 1 });
    }
    for (let k = 1; k <= 12; k++) { const a = (k * 30 * Math.PI) / 180; el(s, "text", { x: cx + Math.sin(a) * (r - 27), y: cy - Math.cos(a) * (r - 27) + 7, "text-anchor": "middle", "font-size": 19, "font-weight": 700, class: "nf-t" }, k); }
    const ma = (m * 6 * Math.PI) / 180, ha = (((h % 12) * 30 + m * 0.5) * Math.PI) / 180;
    el(s, "line", { x1: cx, y1: cy, x2: cx + Math.sin(ha) * 48, y2: cy - Math.cos(ha) * 48, class: "nf-hand", "stroke-width": 7, "stroke-linecap": "round" });
    el(s, "line", { x1: cx, y1: cy, x2: cx + Math.sin(ma) * 72, y2: cy - Math.cos(ma) * 72, class: "nf-c0 nf-stroke", "stroke-width": 4, "stroke-linecap": "round" });
    el(s, "circle", { cx, cy, r: 6, class: "nf-dot" });
    if (p.label !== false) el(s, "text", { x: cx, y: 246, "text-anchor": "middle", "font-size": 26, "font-weight": 700, class: "nf-acc" }, p.label || p.time);
    return s;
  }
  const letters = (n) => Array.from({ length: n }, (_, i) => String.fromCharCode(65 + i));
  // regular polygon points
  const poly = (n, cx, cy, r, rot = 0) => Array.from({ length: n }, (_, k) => { const a = ((k * 360) / n + rot) * Math.PI / 180; return `${(cx + Math.sin(a) * r).toFixed(1)},${(cy - Math.cos(a) * r).toFixed(1)}`; }).join(" ");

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
        if (p.labels !== false) el(s, "text", { x: x0 + 72, y: 184, "text-anchor": "middle", "font-size": 22, "font-weight": 700, class: hl ? "nf-amber" : "nf-t" }, `${n}${k === "hundreds" ? "00" : k === "tens" ? "0" : ""}`);
      });
      return s;
    },

    numberLine(p) {
      const W = 540, L = 30, R = W - 30, Y = 130;
      const s = svg(W, 170, `Number line from ${p.from} to ${p.to}. ` + p.jumps.map((j) => `${j.label} to ${j.to}`).join(", "));
      const X = (v) => L + ((v - p.from) / (p.to - p.from)) * (R - L);
      el(s, "line", { x1: L - 10, y1: Y, x2: R + 10, y2: Y, class: "nf-axis", "stroke-width": 3, "stroke-linecap": "round" });
      const minor = Number(p.minor) || 1; // ticks every `minor` (1 by default), labels every `tick`
      // count in whole steps so decimal lines (0 to 1 by 0.1) do not drift (0.30000000000000004)
      const on = (v, t) => Math.abs(v / t - Math.round(v / t)) < 1e-6, fix = (v) => +v.toFixed(4);
      const lab = (v) => (p.money ? "$" + (Number.isInteger(v) ? v : v.toFixed(2)) : v); // money: true → $7.60
      // labels drawn at the start dot and at jump ends between ticks; a tick label too close to one is left out
      const own = [p.jumps[0].from, ...p.jumps.filter((j) => !on(j.to, p.tick)).map((j) => j.to)].filter((v) => !on(v, p.tick)).map(X);
      const crowded = (v) => own.some((x) => Math.abs(x - X(v)) < 40);
      for (let k = 0, v = p.from; v <= p.to + 1e-9; k++, v = fix(p.from + k * minor)) {
        const big = on(v, p.tick);
        el(s, "line", { x1: X(v), y1: Y - (big ? 9 : 5), x2: X(v), y2: Y + (big ? 9 : 5), class: "nf-axis", "stroke-width": big ? 2 : 1 });
        if (big && !crowded(v)) el(s, "text", { x: X(v), y: Y + 30, "text-anchor": "middle", "font-size": 14, class: "nf-t" }, lab(v));
      }
      p.jumps.forEach((j, i) => {
        const x1 = X(j.from), x2 = X(j.to), back = x2 < x1, hgt = Math.min((Y - 34) / 1.6, Math.max(28, Math.abs(x2 - x1) * 0.45)), c = "nf-c" + (i % 3);
        const g = el(s, "g", { class: "nf-anim " + c, style: delay(i * 450) });
        el(g, "path", { d: `M${x1},${Y - 4} Q${(x1 + x2) / 2},${Y - hgt * 1.6} ${x2},${Y - 4}`, fill: "none", "stroke-width": 3, class: "nf-stroke" });
        el(g, "path", { d: back ? `M${x2 + 7},${Y - 13} L${x2},${Y - 3} L${x2 - 3},${Y - 15}` : `M${x2 - 7},${Y - 13} L${x2},${Y - 3} L${x2 + 3},${Y - 15}`, fill: "none", "stroke-width": 3, "stroke-linejoin": "round", class: "nf-stroke" });
        el(g, "text", { x: (x1 + x2) / 2, y: Y - hgt * 0.8 - 8, "text-anchor": "middle", "font-size": 15, "font-weight": 700, class: "nf-fill" }, j.label);
        el(g, "circle", { cx: x2, cy: Y, r: 5, class: "nf-fill" });
        if (!on(j.to, p.tick)) el(g, "text", { x: x2, y: Y + 30, "text-anchor": "middle", "font-size": 14, "font-weight": 700, class: "nf-fill" }, lab(j.to));
      });
      const st = X(p.jumps[0].from);
      el(s, "circle", { cx: st, cy: Y, r: 6, class: "nf-dot" });
      el(s, "text", { x: st, y: Y + 30, "text-anchor": "middle", "font-size": 14, "font-weight": 700, class: "nf-t" }, lab(p.jumps[0].from));
      return s;
    },

    fraction(p) {
      if (p.shape === "circle") {
        const s = svg(220, 200, `A circle cut into ${p.parts} equal parts, ${p.shaded} shaded`), cx = 110, cy = 100, r = 86;
        for (let i = 0; i < p.parts; i++) {
          const a0 = (i / p.parts) * 2 * Math.PI, a1 = ((i + 1) / p.parts) * 2 * Math.PI;
          const d = p.parts === 1 ? `M${cx - r},${cy} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0` : `M${cx},${cy} L${cx + Math.sin(a0) * r},${cy - Math.cos(a0) * r} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${cx + Math.sin(a1) * r},${cy - Math.cos(a1) * r} Z`;
          el(s, "path", { d, class: (i < p.shaded ? "nf-shaded" : "nf-empty") + " nf-anim", style: delay(i * 70), "stroke-width": 2.5, "stroke-linejoin": "round" });
        }
        return s;
      }
      const s = svg(520, p.count ? 110 : 80, `A bar cut into ${p.parts} equal parts, ${p.shaded} shaded`);
      const w = 480 / p.parts;
      for (let i = 0; i < p.parts; i++) {
        el(s, "rect", { x: 20 + i * w, y: 10, width: w, height: 56, class: (i < p.shaded ? "nf-shaded" : "nf-empty") + " nf-anim", style: delay(i * 70), "stroke-width": 2 });
        if (p.count) el(s, "text", { x: 20 + i * w + w / 2, y: 92, "text-anchor": "middle", "font-size": 15, "font-weight": i < p.shaded ? 700 : 400, class: i < p.shaded ? "nf-acc" : "nf-mut" }, i + 1);
      }
      return s;
    },

    clock(p) {
      if (p.time) return clockOne(p);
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
          const [h0, m0] = times[i - 1].split(":").map(Number);
          let d = h * 60 + m - (h0 * 60 + m0);
          if (d < 0) d += 12 * 60; // 11:00 → 2:00 crosses noon on a 12-hour clock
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
      if (Array.isArray(p.set)) return moneySet(p);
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
      const s = svg(520, 150, `${p.word} split into parts: ${p.parts.join(", ")}`);
      const n = p.parts.length, w = Math.min(130, (500 - 14 * (n - 1)) / n), x0 = 260 - (n * (w + 14) - 14) / 2, fs = w < 110 ? 24 : 28; // 4-5 parts still fit at 390
      p.parts.forEach((pt, i) => {
        const f = i === p.focus, g = el(s, "g", { class: "nf-anim", style: delay(i * 300) });
        el(g, "rect", { x: x0 + i * (w + 14), y: 14, width: w, height: 64, rx: 14, class: f ? "nf-syl-on" : "nf-syl", "stroke-width": 2 });
        el(g, "text", { x: x0 + i * (w + 14) + w / 2, y: 56, "text-anchor": "middle", "font-size": fs, "font-weight": 700, class: f ? "nf-on-t" : "nf-t" }, pt);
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
        const m = (mk.type !== "insert" && w.match(/^([^\w']*)(.*?)([,;:.!?"”]*)$/)) || ["", "", w, ""];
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
      d.innerHTML = `<p class="nf-punc-before"><span class="nf-punc-tag">✗</span><span>${esc(a)}</span></p><p class="nf-punc-after"><span class="nf-punc-tag">✓</span><span>${html}</span></p>`;
      return d;
    },

    // Table: { head:[...], rows:[[...]], caption?, hl?: [row, col] | { row } | { col } }  (row/col are 0-based, body rows only)
    table(p) {
      const d = document.createElement("div");
      d.className = "nf nf-anim nf-table-wrap";
      const hl = p.hl || null, on = (r, c) => hl && ((Array.isArray(hl) && hl[0] === r && hl[1] === c) || (hl.row === r && hl.col == null) || (hl.col === c && hl.row == null));
      d.innerHTML = `<table class="nf-table">${p.caption ? `<caption>${esc(p.caption)}</caption>` : ""}<thead><tr>${(p.head || []).map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${(p.rows || []).map((row, r) => `<tr>${row.map((v, c) => c === 0 ? `<th scope="row"${on(r, c) ? ' class="nf-cell-hl"' : ""}>${esc(v)}</th>` : `<td${on(r, c) ? ' class="nf-cell-hl"' : ""}>${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      return d;
    },

    // Graph: { type: "column" | "picture" | "tally", title?, labels:[...], values:[...], step?, max?, yLabel?, icon?, key?, hl?: index }
    graph(p) {
      const n = p.labels.length, title = p.title || "";
      if (p.type === "picture" || p.type === "tally") {
        const key = Number(p.key) || 1, rowH = 46, top = title ? 36 : 10;
        const labW = Math.max(70, Math.max(...p.labels.map((l) => String(l).length)) * 10 + 26), big = Math.max(...p.values);
        // only as wide as the longest row, so the pictures stay big enough to count on a phone
        const content = p.type === "picture" ? labW + 18 + Math.ceil(big / key) * 36 : labW + 16 + Math.floor(big / 5) * 58 + (big % 5) * 10 + 10;
        const W = Math.min(540, Math.max(300, content + 16)), mid = W / 2;
        const H = top + n * rowH + (p.type === "picture" ? 40 : 10);
        const s = svg(W, H, `${p.type === "picture" ? "Picture graph" : "Tally chart"}${title ? " — " + title : ""}: ` + p.labels.map((l, i) => `${l} ${p.values[i]}`).join(", ") + (p.type === "picture" ? `. Each ${p.icon || "●"} means ${key}` : ""));
        if (title) el(s, "text", { x: mid, y: 24, "text-anchor": "middle", "font-size": 18, "font-weight": 700, class: "nf-t" }, title);
        p.labels.forEach((lab, i) => {
          const y = top + i * rowH, g = el(s, "g", { class: "nf-anim", style: delay(i * 160) });
          if (p.hl === i) el(g, "rect", { x: 4, y: y + 2, width: W - 8, height: rowH - 4, rx: 10, class: "nf-hl" });
          el(g, "text", { x: 14, y: y + rowH / 2 + 6, "font-size": 17, "font-weight": 700, class: "nf-t" }, lab);
          el(g, "line", { x1: labW, y1: y + 4, x2: labW, y2: y + rowH - 4, class: "nf-axis", "stroke-width": 1.5 });
          if (p.type === "picture") {
            const units = p.values[i] / key, whole = Math.floor(units), half = units - whole >= 0.5;
            for (let k = 0; k < whole + (half ? 1 : 0); k++) {
              const x = labW + 18 + k * 36, t = el(g, "text", { x, y: y + rowH / 2 + 9, "font-size": 26, "text-anchor": "middle" }, p.icon || "●");
              if (k === whole) { const id = `nfh${Math.random().toString(36).slice(2, 8)}`; const cp = el(s, "clipPath", { id }); el(cp, "rect", { x: x - 16, y, width: 16, height: rowH }); t.setAttribute("clip-path", `url(#${id})`); }
            }
          } else {
            const v = p.values[i];
            for (let k = 0; k < Math.floor(v / 5); k++) { const x0 = labW + 16 + k * 58; for (let j = 0; j < 4; j++) el(g, "line", { x1: x0 + j * 10, y1: y + 10, x2: x0 + j * 10, y2: y + rowH - 10, class: "nf-hand", "stroke-width": 3, "stroke-linecap": "round" }); el(g, "line", { x1: x0 - 6, y1: y + rowH - 14, x2: x0 + 36, y2: y + 14, class: "nf-hand", "stroke-width": 3, "stroke-linecap": "round" }); }
            const x1 = labW + 16 + Math.floor(v / 5) * 58; for (let j = 0; j < v % 5; j++) el(g, "line", { x1: x1 + j * 10, y1: y + 10, x2: x1 + j * 10, y2: y + rowH - 10, class: "nf-hand", "stroke-width": 3, "stroke-linecap": "round" });
          }
        });
        if (p.type === "picture") {
          const y = top + n * rowH + 26;
          el(s, "text", { x: mid, y, "text-anchor": "middle", "font-size": 17, "font-weight": 700, class: "nf-acc" }, `Key: ${p.icon || "●"} = ${key} ${p.keyUnit || ""}`.trim());
        }
        return s;
      }
      // column graph
      const max = Number(p.max) || Math.max(...p.values), step = Number(p.step) || (max <= 10 ? 1 : max <= 20 ? 2 : max <= 50 ? 5 : 10);
      const L = 62, R = 525, top = title ? 44 : 18, B = 250, H = 300;
      const s = svg(540, H, `Column graph${title ? " — " + title : ""}: ` + p.labels.map((l, i) => `${l} ${p.values[i]}`).join(", "));
      if (title) el(s, "text", { x: 290, y: 26, "text-anchor": "middle", "font-size": 18, "font-weight": 700, class: "nf-t" }, title);
      const Y = (v) => B - (v / max) * (B - top);
      for (let v = 0; v <= max + 1e-9; v += step) {
        el(s, "line", { x1: L, y1: Y(v), x2: R, y2: Y(v), class: "nf-axis", "stroke-width": v === 0 ? 2.5 : 1, "stroke-dasharray": v === 0 ? "" : "3 4", opacity: v === 0 ? 1 : .55 });
        el(s, "text", { x: L - 10, y: Y(v) + 5, "text-anchor": "end", "font-size": 14, class: "nf-t" }, +v.toFixed(2));
      }
      if (p.yLabel) { const t = el(s, "text", { x: 16, y: (top + B) / 2, "text-anchor": "middle", "font-size": 14, class: "nf-mut", transform: `rotate(-90 16 ${(top + B) / 2})` }, p.yLabel); void t; }
      const slot = (R - L) / n, bw = Math.min(64, slot * 0.6);
      p.labels.forEach((lab, i) => {
        const x = L + slot * i + (slot - bw) / 2, g = el(s, "g", { class: "nf-anim", style: delay(i * 140) });
        el(g, "rect", { x, y: Y(p.values[i]), width: bw, height: B - Y(p.values[i]), rx: 4, class: p.hl === i ? "nf-col-hl" : "nf-col", "stroke-width": 2 });
        el(g, "text", { x: x + bw / 2, y: B + 22, "text-anchor": "middle", "font-size": n > 6 ? 12 : 14, "font-weight": 700, class: "nf-t" }, lab);
      });
      return s;
    },

    // Grid / map: { cols, rows, colLabels?: true|[...], rowLabels?: true|[...], shaded?: [[c,r],..], cells?: [{c,r,text}], path?: [[c,r],..], compass?: true, size? }
    grid(p) {
      const cols = p.cols, rows = p.rows, labs = !!(p.colLabels || p.rowLabels);
      const cs = Math.min(Number(p.size) || 50, Math.floor((p.compass ? 430 : 490) / cols), Math.floor(340 / rows));
      const ox = labs ? 34 : 14, oy = labs ? 30 : 12, W = ox + cols * cs + (p.compass ? 90 : 16), H = oy + rows * cs + 14;
      const cl = p.colLabels === true ? letters(cols) : p.colLabels || [], rl = p.rowLabels === true ? Array.from({ length: rows }, (_, i) => String(i + 1)) : p.rowLabels || [];
      const compassOnly = p.compass && cols === 1 && rows === 1 && !(p.cells || []).length; // just the compass rose, no empty square
      const s = svg(W, H, p.alt || `Grid ${cols} by ${rows}` + ((p.cells || []).length ? ": " + p.cells.map((c) => `${c.text} at ${cl[c.c] || c.c + 1}${rl[c.r] || c.r + 1}`).join(", ") : ""));
      const sd = Math.min(30, 600 / Math.max(1, (p.shaded || []).length)); // big areas fill in at most ~0.6 s
      (p.shaded || []).forEach(([c, r], k) => el(s, "rect", { x: ox + c * cs, y: oy + r * cs, width: cs, height: cs, class: "nf-shaded nf-anim", style: delay(k * sd), "stroke-width": 1 }));
      if (!compassOnly) for (let c = 0; c <= cols; c++) el(s, "line", { x1: ox + c * cs, y1: oy, x2: ox + c * cs, y2: oy + rows * cs, class: "nf-axis", "stroke-width": 1.2 });
      if (!compassOnly) for (let r = 0; r <= rows; r++) el(s, "line", { x1: ox, y1: oy + r * cs, x2: ox + cols * cs, y2: oy + r * cs, class: "nf-axis", "stroke-width": 1.2 });
      cl.forEach((t, c) => el(s, "text", { x: ox + c * cs + cs / 2, y: oy - 9, "text-anchor": "middle", "font-size": 15, "font-weight": 700, class: "nf-acc" }, t));
      rl.forEach((t, r) => el(s, "text", { x: ox - 12, y: oy + r * cs + cs / 2 + 5, "text-anchor": "middle", "font-size": 15, "font-weight": 700, class: "nf-acc" }, t));
      (p.cells || []).forEach((c, k) => {
        const g = el(s, "g", { class: "nf-anim", style: delay(200 + k * 80) });
        if (c.hl) el(g, "rect", { x: ox + c.c * cs + 2, y: oy + c.r * cs + 2, width: cs - 4, height: cs - 4, rx: 6, class: "nf-hl" });
        el(g, "text", { x: ox + c.c * cs + cs / 2, y: oy + c.r * cs + cs / 2 + (String(c.text).length > 2 ? 4 : 8), "text-anchor": "middle", "font-size": String(c.text).length > 2 ? Math.max(9, cs / 4.4) : cs * 0.5, "font-weight": 700, class: "nf-t" }, c.text);
      });
      if (p.path && p.path.length > 1) {
        const d = p.path.map(([c, r], i) => `${i ? "L" : "M"}${ox + c * cs + cs / 2},${oy + r * cs + cs / 2}`).join(" ");
        el(s, "path", { d, fill: "none", class: "nf-c2 nf-stroke nf-anim", "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": "8 6", style: delay(400) });
      }
      if (p.compass) {
        const cx = ox + cols * cs + 48, cy = oy + 44;
        el(s, "path", { d: `M${cx},${cy - 32} L${cx + 9},${cy} L${cx},${cy - 6} L${cx - 9},${cy} Z`, class: "nf-acc", "stroke-width": 0 });
        el(s, "line", { x1: cx, y1: cy - 6, x2: cx, y2: cy + 26, class: "nf-axis", "stroke-width": 2 });
        el(s, "line", { x1: cx - 22, y1: cy, x2: cx + 22, y2: cy, class: "nf-axis", "stroke-width": 2 });
        el(s, "text", { x: cx, y: cy - 38, "text-anchor": "middle", "font-size": 16, "font-weight": 800, class: "nf-acc" }, "N");
        el(s, "text", { x: cx, y: cy + 44, "text-anchor": "middle", "font-size": 14, class: "nf-t" }, "S");
        el(s, "text", { x: cx + 32, y: cy + 5, "text-anchor": "middle", "font-size": 14, class: "nf-t" }, "E");
        el(s, "text", { x: cx - 32, y: cy + 5, "text-anchor": "middle", "font-size": 14, class: "nf-t" }, "W");
      }
      return s;
    },

    // Shapes and objects in a row, each with an optional label under it.
    // { items: [{ kind, label?, hl?, sym? }] }  kind: triangle | right-triangle | square | rectangle | rhombus | trapezium | parallelogram | kite |
    //   pentagon | hexagon | octagon | circle | semicircle | oval | cube | prism | cylinder | cone | sphere | pyramid | triangular-prism | angle
    //   angle items take deg (e.g. 90, 45, 120).
    shape(p) {
      const items = p.items || [], n = items.length, bw = Math.min(130, 520 / Math.max(n, 1)), H = 160;
      const W = Math.max(260, n * bw + 20), x0 = (W - n * bw) / 2; // centre a short row (one cube was hugging the left)
      const s = svg(W, H, "Shapes: " + items.map((it) => (it.label ? it.label + " " : "") + (p.hideNames ? "shape" : it.kind)).join(", "));
      items.forEach((it, i) => {
        const cx = x0 + i * bw + bw / 2, cy = 66, r = Math.min(50, bw / 2 - 10), g = el(s, "g", { class: "nf-anim", style: delay(i * 150) });
        const cls = it.hl ? "nf-shape-hl" : "nf-shape", a = { class: cls, "stroke-width": 3, "stroke-linejoin": "round" };
        const P = (pts) => el(g, "polygon", { ...a, points: pts.map((q) => q.join(",")).join(" ") });
        switch (it.kind) {
          case "triangle": el(g, "polygon", { ...a, points: poly(3, cx, cy + 8, r + 4) }); break;
          case "right-triangle": P([[cx - r, cy + r * .8], [cx - r, cy - r * .8], [cx + r, cy + r * .8]]); el(g, "path", { d: `M${cx - r},${cy + r * .8 - 14} h14 v14`, fill: "none", class: "nf-axis", "stroke-width": 2 }); break;
          case "square": P([[cx - r * .8, cy - r * .8], [cx + r * .8, cy - r * .8], [cx + r * .8, cy + r * .8], [cx - r * .8, cy + r * .8]]); break;
          case "rectangle": P([[cx - r, cy - r * .55], [cx + r, cy - r * .55], [cx + r, cy + r * .55], [cx - r, cy + r * .55]]); break;
          case "rhombus": P([[cx, cy - r], [cx + r * .7, cy], [cx, cy + r], [cx - r * .7, cy]]); break;
          case "kite": P([[cx, cy - r], [cx + r * .6, cy - r * .3], [cx, cy + r], [cx - r * .6, cy - r * .3]]); break;
          case "trapezium": P([[cx - r * .5, cy - r * .55], [cx + r * .5, cy - r * .55], [cx + r, cy + r * .55], [cx - r, cy + r * .55]]); break;
          case "parallelogram": P([[cx - r * .55, cy - r * .55], [cx + r, cy - r * .55], [cx + r * .55, cy + r * .55], [cx - r, cy + r * .55]]); break;
          case "pentagon": el(g, "polygon", { ...a, points: poly(5, cx, cy + 3, r) }); break;
          case "hexagon": el(g, "polygon", { ...a, points: poly(6, cx, cy, r, 30) }); break;
          case "octagon": el(g, "polygon", { ...a, points: poly(8, cx, cy, r, 22.5) }); break;
          case "circle": el(g, "circle", { ...a, cx, cy, r }); break;
          case "oval": el(g, "ellipse", { ...a, cx, cy, rx: r, ry: r * .6 }); break;
          case "semicircle": el(g, "path", { ...a, d: `M${cx - r},${cy + r * .4} A${r},${r} 0 0 1 ${cx + r},${cy + r * .4} Z` }); break;
          case "sphere": el(g, "circle", { ...a, cx, cy, r: r * .85 }); el(g, "ellipse", { cx, cy, rx: r * .85, ry: r * .25, fill: "none", class: "nf-axis", "stroke-width": 1.5, "stroke-dasharray": "4 4" }); break;
          case "cube": case "prism": {
            const w = it.kind === "cube" ? r * 1.15 : r * 1.5, h = r * 1.15, d = r * .45, x0 = cx - (w + d) / 2, y0 = cy - (h - d) / 2;
            P([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]]);
            P([[x0, y0], [x0 + d, y0 - d], [x0 + w + d, y0 - d], [x0 + w, y0]]);
            P([[x0 + w, y0], [x0 + w + d, y0 - d], [x0 + w + d, y0 + h - d], [x0 + w, y0 + h]]); break;
          }
          case "cylinder": { const rx = r * .6, ry = r * .2, h = r * 1.4, t = cy - h / 2; el(g, "path", { ...a, d: `M${cx - rx},${t} L${cx - rx},${t + h} A${rx},${ry} 0 0 0 ${cx + rx},${t + h} L${cx + rx},${t}` }); el(g, "ellipse", { ...a, cx, cy: t, rx, ry }); break; }
          case "cone": { const rx = r * .6, ry = r * .2, h = r * 1.5, t = cy - h / 2; el(g, "path", { ...a, d: `M${cx},${t} L${cx - rx},${t + h} A${rx},${ry} 0 0 0 ${cx + rx},${t + h} Z` }); el(g, "path", { d: `M${cx - rx},${t + h} A${rx},${ry} 0 0 1 ${cx + rx},${t + h}`, fill: "none", class: "nf-axis", "stroke-width": 1.5, "stroke-dasharray": "4 4" }); break; }
          case "pyramid": { const b = cy + r * .7, t = cy - r * .9; P([[cx, t], [cx - r * .8, b], [cx + r * .4, b + r * .15]]); P([[cx, t], [cx + r * .4, b + r * .15], [cx + r * .85, b - r * .25]]); el(g, "path", { d: `M${cx - r * .8},${b} L${cx - r * .35},${b - r * .4} L${cx + r * .85},${b - r * .25} M${cx},${t} L${cx - r * .35},${b - r * .4}`, fill: "none", class: "nf-axis", "stroke-width": 1.5, "stroke-dasharray": "4 4" }); break; }
          case "triangular-prism": { const w = r * 1.3, d = r * .5, h = r * 1.1, x0 = cx - (w + d) / 2, b = cy + h / 2 + d / 2; P([[x0 + w / 2, b - h], [x0 + w / 2 + d, b - h - d], [x0 + w + d, b - d], [x0 + w, b]]); P([[x0, b], [x0 + w / 2, b - h], [x0 + w, b]]); break; }
          case "angle": {
            if (it.straight) { // two angles on a straight line: { deg, straight: true, l1, l2 } — l1 is the angle at deg, l2 the rest of 180°
              const o0 = cx, oy1 = cy + r * .55, Lr = r * 1.2, an = (Number(it.deg) || 60) * Math.PI / 180, P2 = (a, d) => [o0 + Math.cos(a) * d, oy1 - Math.sin(a) * d];
              el(g, "line", { x1: o0 - Lr, y1: oy1, x2: o0 + Lr, y2: oy1, class: "nf-hand", "stroke-width": 4, "stroke-linecap": "round" });
              const [rx, ry] = P2(an, Lr); el(g, "line", { x1: o0, y1: oy1, x2: rx, y2: ry, class: "nf-acc-s", "stroke-width": 4, "stroke-linecap": "round" });
              const [a1x, a1y] = P2(an, 20), [a2x, a2y] = P2(an, 30);
              el(g, "path", { d: `M${o0 + 20},${oy1} A20,20 0 0 0 ${a1x},${a1y}`, fill: "none", class: "nf-amber-s", "stroke-width": 2.5 });
              el(g, "path", { d: `M${a2x},${a2y} A30,30 0 0 0 ${o0 - 30},${oy1}`, fill: "none", class: "nf-acc-s", "stroke-width": 2.5 });
              if (it.l1) { const [x, y] = P2(an / 2, 44); el(g, "text", { x, y: y + 5, "text-anchor": "middle", "font-size": 15, "font-weight": 700, class: "nf-amber" }, it.l1); }
              if (it.l2) { const [x, y] = P2((an + Math.PI) / 2, 50); el(g, "text", { x, y: y + 5, "text-anchor": "middle", "font-size": 15, "font-weight": 700, class: "nf-acc" }, it.l2); }
              break;
            }
            const deg = Number(it.deg) || 90, ox0 = cx - r * .7, oy0 = cy + r * .6, L = r * 1.5, ang = deg * Math.PI / 180;
            el(g, "line", { x1: ox0, y1: oy0, x2: ox0 + L, y2: oy0, class: it.hl ? "nf-acc-s" : "nf-hand", "stroke-width": 4, "stroke-linecap": "round" });
            el(g, "line", { x1: ox0, y1: oy0, x2: ox0 + Math.cos(ang) * L, y2: oy0 - Math.sin(ang) * L, class: it.hl ? "nf-acc-s" : "nf-hand", "stroke-width": 4, "stroke-linecap": "round" });
            if (deg === 90) el(g, "path", { d: `M${ox0 + 16},${oy0} v-16 h-16`, fill: "none", class: "nf-amber-s", "stroke-width": 2.5 });
            else el(g, "path", { d: `M${ox0 + 22},${oy0} A22,22 0 0 0 ${ox0 + Math.cos(ang) * 22},${oy0 - Math.sin(ang) * 22}`, fill: "none", class: "nf-amber-s", "stroke-width": 2.5 });
            break;
          }
          default: el(g, "circle", { ...a, cx, cy, r: 6 });
        }
        if (it.sym) el(g, "line", { x1: cx, y1: cy - r - 8, x2: cx, y2: cy + r + 8, class: "nf-amber-s", "stroke-width": 2.5, "stroke-dasharray": "6 5" });
        if (it.label) el(g, "text", { x: cx, y: 150, "text-anchor": "middle", "font-size": 17, "font-weight": 700, class: it.hl ? "nf-acc" : "nf-t" }, it.label);
      });
      return s;
    },

    // Ruler: { to: 10, unit: "cm", item?: { from, to, label? }, mark?: number }  0..to with half and tenth ticks; item = a bar above (pencil, ribbon …)
    ruler(p) {
      const to = Number(p.to) || 10, from = Number(p.from) || 0, L = 30, R = 510, X = (v) => L + ((v - from) / (to - from)) * (R - L), top = 70;
      const s = svg(540, 150, `A ruler from ${from} to ${to} ${p.unit || "cm"}` + (p.item ? `. ${p.item.label || "An object"} goes from ${p.item.from} to ${p.item.to}` : ""));
      if (p.item) {
        const g = el(s, "g", { class: "nf-anim" });
        el(g, "rect", { x: X(p.item.from), y: 22, width: X(p.item.to) - X(p.item.from), height: 30, rx: 8, class: "nf-bar-b", "stroke-width": 2.5 });
        if (p.item.label) el(g, "text", { x: (X(p.item.from) + X(p.item.to)) / 2, y: 43, "text-anchor": "middle", "font-size": 15, "font-weight": 700, class: "nf-t" }, p.item.label);
        el(g, "line", { x1: X(p.item.from), y1: 52, x2: X(p.item.from), y2: top, class: "nf-axis", "stroke-width": 1.5, "stroke-dasharray": "3 3" });
        el(g, "line", { x1: X(p.item.to), y1: 52, x2: X(p.item.to), y2: top, class: "nf-axis", "stroke-width": 1.5, "stroke-dasharray": "3 3" });
      }
      el(s, "rect", { x: L - 16, y: top, width: R - L + 32, height: 64, rx: 6, class: "nf-ruler", "stroke-width": 2 });
      for (let k = Math.round(from * 10); k <= Math.round(to * 10); k++) {
        const v = k / 10, big = k % 10 === 0, mid = k % 5 === 0;
        el(s, "line", { x1: X(v), y1: top, x2: X(v), y2: top + (big ? 22 : mid ? 15 : 9), class: "nf-axis", "stroke-width": big ? 2 : 1 });
        if (big) el(s, "text", { x: X(v), y: top + 42, "text-anchor": "middle", "font-size": 15, "font-weight": 700, class: "nf-t" }, v);
      }
      el(s, "text", { x: R + 4, y: top + 58, "text-anchor": "end", "font-size": 13, class: "nf-mut" }, p.unit || "cm");
      if (p.mark != null) el(s, "path", { d: `M${X(p.mark)},${top - 2} l-7,-12 h14 Z`, class: "nf-amber" });
      return s;
    },

    // Array of dots / pictures: { rows, cols, icon?, split?: col (dashed line after this column), label? }
    array(p) {
      const rows = p.rows, cols = p.cols, cs = Math.min(40, Math.floor(480 / cols), Math.floor(260 / rows));
      const W = cols * cs + 40, H = rows * cs + (p.label ? 44 : 20);
      const s = svg(Math.max(W, 200), H, `${rows} rows of ${cols}` + (p.label ? `. ${p.label}` : ""));
      const ox = (Math.max(W, 200) - cols * cs) / 2;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const x = ox + c * cs + cs / 2, y = 10 + r * cs + cs / 2, g = el(s, "g", { class: "nf-anim", style: delay(r * 90) });
        if (p.icon) el(g, "text", { x, y: y + cs * 0.3, "text-anchor": "middle", "font-size": cs * 0.8 }, p.icon);
        else el(g, "circle", { cx: x, cy: y, r: cs * 0.32, class: p.split != null && c >= p.split ? "nf-dot-b" : "nf-dot-a" });
      }
      if (p.split != null) el(s, "line", { x1: ox + p.split * cs, y1: 4, x2: ox + p.split * cs, y2: 16 + rows * cs, class: "nf-amber-s", "stroke-width": 2.5, "stroke-dasharray": "6 5" });
      if (p.label) el(s, "text", { x: Math.max(W, 200) / 2, y: H - 12, "text-anchor": "middle", "font-size": 18, "font-weight": 700, class: "nf-acc" }, p.label);
      return s;
    },

    // Measuring jug: { max, step, value, unit?: "mL", label? }  value drawn as liquid; labelled marks every step.
    jug(p) {
      const max = Number(p.max), step = Number(p.step), v = Number(p.value), top = 20, B = 230, x0 = 200, w = 140, Y = (q) => B - (q / max) * (B - top - 10);
      const s = svg(540, 250, `A measuring jug marked to ${max} ${p.unit || "mL"}` + (p.label === false ? "" : `, filled to ${v} ${p.unit || "mL"}`));
      el(s, "rect", { x: x0, y: Y(v), width: w, height: B - Y(v), class: "nf-liquid nf-anim" });
      el(s, "path", { d: `M${x0},${top} L${x0},${B} L${x0 + w},${B} L${x0 + w},${top} M${x0 + w},${top + 30} q38,8 34,60 q-4,40 -34,56`, fill: "none", class: "nf-axis", "stroke-width": 3.5, "stroke-linejoin": "round" });
      const minor = p.minor ? Number(p.minor) : 0;
      if (minor) for (let q = minor; q < max; q += minor) if (Math.abs(q / step - Math.round(q / step)) > 1e-9) el(s, "line", { x1: x0, y1: Y(q), x2: x0 + 14, y2: Y(q), class: "nf-axis", "stroke-width": 1.2 });
      for (let q = step; q <= max + 1e-9; q += step) {
        el(s, "line", { x1: x0, y1: Y(q), x2: x0 + 26, y2: Y(q), class: "nf-axis", "stroke-width": 2 });
        el(s, "text", { x: x0 - 10, y: Y(q) + 5, "text-anchor": "end", "font-size": 15, "font-weight": 700, class: "nf-t" }, `${q} ${p.unit || "mL"}`);
      }
      return s;
    },

    /* ---- Phase 9 (Years 7/9) ---- */
    // Cartesian plane: { xmin, xmax, ymin, ymax, points: [{x, y, label}], lines: [[x1, y1, x2, y2]], polygon: [[x, y]...], ticks? }
    plane(p) {
      const xmin = Number(p.xmin ?? -5), xmax = Number(p.xmax ?? 5), ymin = Number(p.ymin ?? -5), ymax = Number(p.ymax ?? 5);
      const nx = xmax - xmin, ny = ymax - ymin, cell = Math.max(18, Math.min(34, Math.floor(360 / Math.max(nx, ny)))), pad = 26;
      const W = nx * cell + pad * 2, H = ny * cell + pad * 2;
      const s = svg(W, H, p.label || "Coordinate plane");
      const X = (x) => pad + (x - xmin) * cell, Y = (y) => pad + (ymax - y) * cell;
      for (let x = xmin; x <= xmax; x++) el(s, "line", { x1: X(x), y1: Y(ymax), x2: X(x), y2: Y(ymin), class: "nf-gline", "stroke-width": 1 });
      for (let y = ymin; y <= ymax; y++) el(s, "line", { x1: X(xmin), y1: Y(y), x2: X(xmax), y2: Y(y), class: "nf-gline", "stroke-width": 1 });
      if (xmin <= 0 && xmax >= 0) el(s, "line", { x1: X(0), y1: Y(ymax) - 8, x2: X(0), y2: Y(ymin) + 8, class: "nf-axis", "stroke-width": 2.5 });
      if (ymin <= 0 && ymax >= 0) el(s, "line", { x1: X(xmin) - 8, y1: Y(0), x2: X(xmax) + 8, y2: Y(0), class: "nf-axis", "stroke-width": 2.5 });
      const step = Number(p.ticks || (Math.max(nx, ny) > 12 ? 2 : 1));
      const ax = ymin <= 0 && ymax >= 0 ? Y(0) : Y(ymin), ay = xmin <= 0 && xmax >= 0 ? X(0) : X(xmin);
      for (let x = xmin; x <= xmax; x++) if (x && x % step === 0) el(s, "text", { x: X(x), y: ax + 15, "text-anchor": "middle", "font-size": 12, class: "nf-t" }, String(x).replace("-", "−"));
      for (let y = ymin; y <= ymax; y++) if (y && y % step === 0) el(s, "text", { x: ay - 6, y: Y(y) + 4, "text-anchor": "end", "font-size": 12, class: "nf-t" }, String(y).replace("-", "−"));
      el(s, "text", { x: X(xmax) + 4, y: ax - 6, "font-size": 13, "font-style": "italic", class: "nf-t" }, "x");
      el(s, "text", { x: ay + 6, y: Y(ymax) - 4, "font-size": 13, "font-style": "italic", class: "nf-t" }, "y");
      if (Array.isArray(p.polygon) && p.polygon.length > 2) el(s, "polygon", { points: p.polygon.map(([x, y]) => `${X(x)},${Y(y)}`).join(" "), class: "nf-shape" });
      (p.lines || []).forEach(([x1, y1, x2, y2]) => el(s, "line", { x1: X(x1), y1: Y(y1), x2: X(x2), y2: Y(y2), class: "nf-amber-s", "stroke-width": 3, fill: "none" }));
      (p.points || []).forEach((pt, i) => {
        el(s, "circle", { cx: X(pt.x), cy: Y(pt.y), r: 5.5, class: "nf-dot nf-anim", style: delay(i * 120) });
        if (pt.label) el(s, "text", { x: X(pt.x) + 8, y: Y(pt.y) - 7, "font-size": 14, "font-weight": 700, class: "nf-t" }, pt.label);
      });
      return s;
    },
    // Box plots on one scale: { from, to, tick, rows: [{ label, min, q1, med, q3, max }] }
    boxplot(p) {
      // Row names sit above each box so the scale can use the full width: tick numbers stay readable on a 360px phone
      // (font 20 in a 500-wide drawing ≈ 12px there). If numbers would still touch, every 2nd (3rd…) one is written.
      const from = Number(p.from), to = Number(p.to), tick = Number(p.tick || 1), rows = p.rows || [];
      const L0 = 26, R = 474, rowH = 74, W = 500, H = rows.length * rowH + 52, FS = 20;
      const s = svg(W, H, p.label || "Box plot");
      const X = (v) => L0 + (v - from) / (to - from) * (R - L0);
      const axisY = rows.length * rowH + 12;
      el(s, "line", { x1: L0, y1: axisY, x2: R, y2: axisY, class: "nf-axis", "stroke-width": 2 });
      const ticks = []; for (let v = from; v <= to + 1e-9; v += tick) ticks.push(+v.toFixed(4));
      const gap = ticks.length > 1 ? (R - L0) / (ticks.length - 1) : R - L0;
      const wide = Math.max(...ticks.map((v) => String(v).length)) * FS * 0.56 + 4;
      const every = Math.max(1, Math.ceil(wide / gap));
      ticks.forEach((v, k) => {
        const big = k % every === 0;
        el(s, "line", { x1: X(v), y1: axisY, x2: X(v), y2: axisY + (big ? 8 : 5), class: "nf-axis", "stroke-width": 1.5 });
        if (big) el(s, "text", { x: X(v), y: axisY + 30, "text-anchor": "middle", "font-size": FS, class: "nf-t" }, String(v));
      });
      rows.forEach((r, i) => {
        const cy = i * rowH + 50;
        if (r.label) el(s, "text", { x: L0, y: cy - 22, "text-anchor": "start", "font-size": 20, "font-weight": 700, class: "nf-t" }, r.label);
        el(s, "line", { x1: X(r.min), y1: cy, x2: X(r.q1), y2: cy, class: "nf-axis", "stroke-width": 2 });
        el(s, "line", { x1: X(r.q3), y1: cy, x2: X(r.max), y2: cy, class: "nf-axis", "stroke-width": 2 });
        [r.min, r.max].forEach((v) => el(s, "line", { x1: X(v), y1: cy - 9, x2: X(v), y2: cy + 9, class: "nf-axis", "stroke-width": 2 }));
        el(s, "rect", { x: X(r.q1), y: cy - 15, width: Math.max(2, X(r.q3) - X(r.q1)), height: 30, rx: 3, class: "nf-shape nf-anim", style: delay(i * 150) });
        el(s, "line", { x1: X(r.med), y1: cy - 15, x2: X(r.med), y2: cy + 15, class: "nf-amber-s", "stroke-width": 3 });
      });
      return s;
    },
    // A triangle or rectangle with labelled sides: { shape: "right-triangle"|"triangle"|"rectangle", sides: ["6 cm", "8 cm", "?"], angles?: ["40°", …] }
    sides(p) {
      const W = 380, H = 250, s = svg(W, H, p.label || "Shape with labelled sides");
      const lab = (x, y, t, anchor) => t && el(s, "text", { x, y, "text-anchor": anchor || "middle", "font-size": 16, "font-weight": 700, class: "nf-t" }, t);
      const sd = p.sides || [], an = p.angles || [];
      if (p.shape === "rectangle") {
        el(s, "rect", { x: 70, y: 50, width: 240, height: 140, class: "nf-shape nf-anim" });
        lab(190, 40, sd[0]); lab(322, 125, sd[1], "start");
        return s;
      }
      const pts = p.shape === "right-triangle" ? [[80, 200], [80, 50], [300, 200]] : [[60, 200], [170, 50], [320, 200]];
      el(s, "polygon", { points: pts.map((q) => q.join(",")).join(" "), class: "nf-shape nf-anim" });
      if (p.shape === "right-triangle") el(s, "path", { d: "M80,184 h16 v16", fill: "none", class: "nf-axis", "stroke-width": 2 });
      const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const m0 = mid(pts[0], pts[1]), m1 = mid(pts[1], pts[2]), m2 = mid(pts[2], pts[0]);
      lab(m0[0] - 12, m0[1] + 5, sd[0], "end"); lab(m1[0] + 14, m1[1] - 6, sd[1], "start"); lab(m2[0], m2[1] + 26, sd[2]);
      if (an[0]) lab(pts[0][0] + 30, pts[0][1] - 10, an[0], "start");
      if (an[1]) lab(pts[1][0], pts[1][1] + 36, an[1]);
      if (an[2]) lab(pts[2][0] - 34, pts[2][1] - 10, an[2], "end");
      return s;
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

  // alt: the item's own picture description (accessibility.figureAlt). Question figures pass it so a screen reader
  // hears the same picture a sighted child sees, not an auto label that may read out the answer ("Dogs 6", "🏫 at B4").
  function render(fig, alt) {
    if (!fig || !FIG[fig.kind] || !fig.props) return null;
    try {
      const node = FIG[fig.kind](fig.props);
      if (node && alt && node.getAttribute("role") === "img") node.setAttribute("aria-label", alt);
      return node;
    } catch (e) { return null; }
  }

  window.NaplanFigures = { render, kinds: Object.keys(FIG) };
})();
