#!/usr/bin/env node
// The course-wide content screens (theory, formula sheet, worked examples, tools) in a real render,
// and the rule that turns content into capability flags.
// Run: node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./scripts/ts-resolve-hook.mjs scripts/test-content-panels.mjs
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

const dom = new JSDOM("<!doctype html><div id=root></div>", { url: "http://localhost/", pretendToBeVisual: true });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const { act, createElement: h } = await import("react");
const { createRoot } = await import("react-dom/client");
const { TheoryPanel, FormulaSheetPanel, ExamplesPanel, ToolsPanel } = await import("../app/courses/ContentPanels.tsx");
const { contentCapabilities } = await import("../app/courses/content.ts");
const { courseUtilityItems } = await import("../app/platform/course-features.ts");
const { DEFAULT_CAPABILITIES } = await import("../app/courses/capabilities.ts");

const root = createRoot(document.getElementById("root"));
const show = (el) => act(async () => { root.render(el); });
const text = () => document.body.textContent;
const buttons = () => [...document.querySelectorAll("button")];
const click = async (label) => { const b = buttons().find((x) => x.textContent.trim() === label); assert.ok(b, `button "${label}"`); await act(async () => { b.click(); }); };
const type = (el, value) => act(async () => {
  Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value").set.call(el, value);
  el.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
});

const lesson = (id, title, extra = {}) => ({ topicId: id, title, sections: [], formulas: [], memorise: [], examples: [], ...extra });
const items = [
  { topicId: "m1", title: "Stress", lesson: lesson("m1", "Stress and strain", { aim: "Aim one", sections: [{ heading: "Intro", body: "Body one" }], formulas: [{ name: "Hooke", expr: "\\sigma = E\\varepsilon", note: "elastic range" }], examples: [{ title: "Steel bar", problem: "A bar of area 2.", steps: ["Find the load", "Divide by area"] }] }) },
  { topicId: "m2", title: "Hardness", lesson: lesson("m2", "Hardness testing", { sections: [{ heading: "Methods", body: "Brinell and Vickers" }], formulas: [{ name: "Brinell number", expr: "HB = \\frac{2P}{\\pi D}" }] }) },
  { topicId: "m3", title: "Only memorise", lesson: lesson("m3", "Memo", { memorise: ["x"] }) },
];

// ---- loading and empty states
await show(h(TheoryPanel, { items: null }));
assert.match(text(), /Loading/);
await show(h(TheoryPanel, { items: [] }));
assert.match(text(), /No theory notes yet/);
await show(h(FormulaSheetPanel, { items: [] }));
assert.match(text(), /No formulas yet/);
await show(h(ExamplesPanel, { items: [items[1]] }));
assert.match(text(), /No worked examples yet/);
await show(h(ToolsPanel, { tools: [] }));
assert.match(text(), /No subject tools yet/);
let retried = 0;
await show(h(TheoryPanel, { items: [], error: "Could not load the course content.", onRetry: () => retried++ }));
assert.match(text(), /Could not load/, "a load failure is shown, not hidden behind a generic empty state");
await click("Retry");
assert.equal(retried, 1, "the error state exposes a working retry callback");

// ---- theory: only topics with notes, first one open, switching works
await show(h(TheoryPanel, { items }));
assert.match(text(), /2 topics with notes/, "a topic with no theory sections is not listed");
assert.match(text(), /Aim one/);
assert.equal(buttons().some((b) => b.textContent.trim() === "Only memorise"), false);
await click("Hardness");
assert.match(text(), /Brinell and Vickers/);
assert.equal(text().includes("Aim one"), false);

// ---- formula sheet: all formulas by topic, and the filter
await show(h(FormulaSheetPanel, { items }));
assert.match(text(), /2 formulas across the course/);
assert.match(text(), /Hooke/);
assert.match(text(), /Brinell number/);
await type(document.querySelector('input[aria-label="Filter formulas"]'), "brinell");
assert.equal(text().includes("Hooke"), false, "filter hides non-matching formulas");
assert.match(text(), /Brinell number/);
assert.equal(text().includes("Stress"), false, "a topic with no matching formula disappears");
await type(document.querySelector('input[aria-label="Filter formulas"]'), "zzz");
assert.match(text(), /No formula matches that filter/);
await type(document.querySelector('input[aria-label="Filter formulas"]'), "elastic");
assert.match(text(), /Hooke/, "the filter also searches notes");

// ---- worked examples
await show(h(ExamplesPanel, { items }));
assert.match(text(), /1 worked example/);
assert.match(text(), /Steel bar/);
assert.match(text(), /Find the load/);
assert.match(text(), /Divide by area/);
assert.equal(text().includes("Hardness"), false, "topics without examples are not listed");

// ---- tools: lists them, loads the chosen one lazily
let loaded = 0;
const tools = [
  { id: "a", title: "Calc A", description: "First tool", load: async () => { loaded++; return { default: () => h("p", null, "Tool A body") }; } },
  { id: "b", title: "Calc B", load: async () => ({ default: () => h("p", null, "Tool B body") }) },
];
await show(h(ToolsPanel, { tools }));
await act(async () => { await new Promise((r) => setTimeout(r, 20)); });
assert.match(text(), /Tool A body/);
assert.match(text(), /First tool/);
await click("Calc B");
await act(async () => { await new Promise((r) => setTimeout(r, 20)); });
assert.match(text(), /Tool B body/);
assert.equal(loaded, 1);

// ---- capability flags follow the content
const idx = (lessons, examples = {}) => ({ lessons, examples });
const L = (o) => ({ sections: 0, formulas: 0, examples: 0, memorise: 0, ...o });
assert.deepEqual(contentCapabilities("x", idx({})), { theory: false, formulas: false, examples: false });
assert.deepEqual(contentCapabilities("x", idx({ m1: L({ sections: 2 }) })), { theory: true, formulas: false, examples: false });
assert.deepEqual(contentCapabilities("x", idx({ m1: L({ formulas: 1 }) })), { theory: false, formulas: true, examples: false });
assert.deepEqual(contentCapabilities("x", idx({}, { m1: 3 })), { theory: false, formulas: false, examples: true });
assert.deepEqual(contentCapabilities("x", idx({ m1: L({ sections: 1, formulas: 1, examples: 1 }) })), { theory: true, formulas: true, examples: true });
assert.deepEqual(contentCapabilities("nope"), { theory: false, formulas: false, examples: false }, "a course with no content gets nothing");

// ---- the menu: an entry exists exactly when its flag is on, and course opt-outs work
const ids = (caps, exclude) => courseUtilityItems({ ...DEFAULT_CAPABILITIES, ...caps }, { exclude }).map((i) => i.id);
assert.deepEqual(ids({}), [], "no flags, no menu");
assert.deepEqual(ids({ theory: true, formulas: true, examples: true, tools: true }), ["theory", "formulas", "examples", "tools"]);
assert.deepEqual(ids({ theory: true, formulas: true, tools: true }, ["theory", "tools"]), ["formulas"], "native screens opt out");
assert.deepEqual(ids({ formulas: true }), ["formulas"]);

await act(async () => root.unmount());
console.log("content panels: all checks passed");
