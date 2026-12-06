// Short figure builders for the item sources. Each returns { kind, props } (see docs/naplan/item-format.md).
export const nl = (from, to, tick, jumps, minor) => ({ kind: "numberLine", props: { from, to, tick, ...(minor ? { minor } : {}), jumps: jumps.map(([a, b, label]) => ({ from: a, to: b, label })) } });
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
