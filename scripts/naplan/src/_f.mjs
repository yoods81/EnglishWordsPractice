// Short figure builders for the item sources. Each returns { kind, props } (see docs/naplan/item-format.md).
export const nl = (from, to, tick, jumps, minor, o = {}) => ({ kind: "numberLine", props: { from, to, tick, ...(minor ? { minor } : {}), ...o, jumps: jumps.map(([a, b, label]) => ({ from: a, to: b, label })) } });
export const pv = (hundreds, tens, ones, highlight, labels) => ({ kind: "placeValue", props: { hundreds, tens, ones, ...(highlight ? { highlight } : {}), ...(labels === false ? { labels: false } : {}) } });
export const frBar = (parts, shaded, count) => ({ kind: "fraction", props: { shape: "bar", parts, shaded, ...(count ? { count: true } : {}) } });
export const frCircle = (parts, shaded) => ({ kind: "fraction", props: { shape: "circle", parts, shaded } });
export const clock = (time, label) => ({ kind: "clock", props: { time, ...(label === undefined ? {} : { label }) } });
export const elapsed = (from, to, steps = []) => ({ kind: "clock", props: { from, to, steps } });
export const cash = (set) => ({ kind: "coins", props: { set } });
export const change = (start, target, items) => ({ kind: "coins", props: { start, target, items } });
export const arr = (rows, cols, o = {}) => ({ kind: "array", props: { rows, cols, ...o } });
export const bars = (rows, total) => ({ kind: "barModel", props: { rows: rows.map((r) => (Array.isArray(r) ? { parts: r } : r)), ...(total != null ? { total } : {}) } });
export const part = (value, label, unknown) => ({ value, ...(label != null ? { label } : {}), ...(unknown ? { unknown: true } : {}) });
export const grid = (props) => ({ kind: "grid", props });
export const shapes = (items, o = {}) => ({ kind: "shape", props: { items: items.map((x) => (typeof x === "string" ? { kind: x } : x)), ...o } });
export const ruler = (to, item, o = {}) => ({ kind: "ruler", props: { to, ...(item ? { item } : {}), ...o } });
export const jug = (max, step, value, o = {}) => ({ kind: "jug", props: { max, step, value, ...o } });
export const table = (head, rows, o = {}) => ({ kind: "table", props: { head, rows, ...o } });
export const graph = (type, labels, values, o = {}) => ({ kind: "graph", props: { type, labels, values, ...o } });
export const sentence = (text, marks) => ({ kind: "sentence", props: { text, marks } });
// Conventions (Phase 4)
export const syl = (word, parts, focus, rule) => ({ kind: "syllables", props: { word, parts, ...(focus != null ? { focus } : {}), ...(rule ? { rule } : {}) } });
export const punc = (before, after) => ({ kind: "punctuation", props: { before, after } });
// pos("The/ sleepy/adjective koala/noun") — word/class pairs, a bare word has no class
export const pos = (s) => ({ kind: "posColour", props: { words: s.split(" ").map((t) => { const [w, p] = t.split("/"); return { w, pos: p || null }; }) } });
// marks name a bare word; the sentence figure matches whole tokens, so find the token ("Friday." for "Friday")
const tok = (text, w) => { const t = text.split(" "); return t.find((x) => x === w) || t.find((x) => x.replace(/^[^\w']+|[^\w']+$/g, "") === w) || (() => { throw new Error(`no word "${w}" in: ${text}`); })(); };
export const marks = (text, list) => sentence(text, list.map(([word, type, value]) => ({ word: tok(text, word), type, ...(value ? { value } : {}) })));
export const fix = (text, ...words) => marks(text, words.map((w) => [w, "fix"]));
export const wrong = (text, ...words) => marks(text, words.map((w) => [w, "wrong"]));
export const clue = (text, ...words) => marks(text, words.map((w) => [w, "clue"]));

// Phase 9 (Years 7/9): coordinate plane, box plots, shapes with labelled sides
export const plane = (o) => ({ kind: "plane", props: o });                       // { xmin, xmax, ymin, ymax, points: [{x,y,label}], lines: [[x1,y1,x2,y2]], polygon: [[x,y]] }
export const boxplot = (from, to, tick, rows) => ({ kind: "boxplot", props: { from, to, tick, rows } }); // rows: [{ label, min, q1, med, q3, max }]
export const sides = (shape, sideLabels, angles) => ({ kind: "sides", props: { shape, sides: sideLabels, ...(angles ? { angles } : {}) } }); // shape: right-triangle | triangle | rectangle
