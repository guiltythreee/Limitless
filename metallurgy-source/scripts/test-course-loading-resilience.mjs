#!/usr/bin/env node
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

const { loadCourseLessons, CourseLessonsLoadError } = await import("../app/platform/course-lessons.ts");
const lesson = { title: "Loaded lesson", sections: [{ heading: "Core", body: "Content" }], formulas: [], memorise: [], examples: [] };
const builtIn = { topicId: "t1", title: "Built-in fallback", sections: [{ heading: "Fallback", body: "Available offline" }], formulas: [], memorise: [], examples: [] };
const index = {
  lessons: { t1: { sections: 1, formulas: 0, examples: 0, memorise: 0 } },
  examples: { t2: 1 },
};
let online = false;
const fetchJson = async (url) => {
  if (!online) throw new Error("503 temporary network failure");
  if (url.endsWith("/lessons/t1.json")) return lesson;
  if (url.endsWith("/examples/t2.json")) return [{ title: "Example", problem: "Problem", steps: ["Step"] }];
  throw new Error("Unexpected request: " + url);
};
const options = {
  course: "test",
  basePath: "",
  index,
  fetchJson,
  topics: [{ id: "t1", title: "Topic one" }, { id: "t2", title: "Topic two" }],
  builtIn: (id) => id === "t1" ? builtIn : null,
};
let firstError;
try {
  await loadCourseLessons(options);
  assert.fail("failed indexed files must not be treated as empty content");
} catch (error) {
  firstError = error;
}
assert.ok(firstError instanceof CourseLessonsLoadError);
assert.equal(firstError.failures.length, 2);
assert.equal(firstError.items.length, 1, "compiled fallback remains available while the network file is unavailable");
assert.equal(firstError.items[0].lesson.title, "Built-in fallback");
online = true;
const recovered = await loadCourseLessons(options);
assert.equal(recovered.length, 2);
assert.equal(recovered[0].lesson.title, "Loaded lesson");
assert.equal(recovered[1].lesson.examples[0].title, "Example");

// The shared hook must expose a fresh manual retry and retain partial data on failure.
const dom = new JSDOM("<!doctype html><div id=root></div>", { url: "http://localhost/", pretendToBeVisual: true });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const { act, createElement: h } = await import("react");
const { createRoot } = await import("react-dom/client");
const { useCourseLessons } = await import("../app/platform/useCourseLessons.ts");
let calls = 0;
let api;
function Harness({ enabled }) {
  const state = useCourseLessons(async () => {
    calls++;
    if (calls === 1) throw new CourseLessonsLoadError([{ topicId: "t1", title: "Topic one", lesson: builtIn }], ["Topic two examples: offline"]);
    return recovered;
  }, enabled);
  api = state;
  return h("div", null,
    state.error ? h("p", { role: "alert" }, state.error) : null,
    h("span", null, state.items === null ? "loading" : state.items[0]?.title ?? "empty"),
    h("button", { onClick: state.retry }, "Retry"));
}
const root = createRoot(document.getElementById("root"));
await act(async () => { root.render(h(Harness, { enabled: true })); });
await act(async () => { await Promise.resolve(); await Promise.resolve(); });
assert.equal(calls, 1);
assert.match(api.error, /Topic two examples/);
assert.equal(api.items[0].title, "Topic one", "partial content is retained after a failed request");
await act(async () => { document.querySelector("button").click(); });
await act(async () => { await Promise.resolve(); await Promise.resolve(); });
assert.equal(calls, 2, "retry performs a fresh load");
assert.equal(api.error, "");
assert.equal(api.items[0].lesson.title, "Loaded lesson");
await act(async () => root.unmount());

// Reconnection is a recovery hint and starts a fresh request after an offline failure.
let reconnectCalls = 0;
function ReconnectHarness() {
  const state = useCourseLessons(async () => {
    reconnectCalls++;
    throw new Error("still offline");
  }, true);
  return h("p", null, state.error);
}
const reconnectRoot = createRoot(document.createElement("div"));
await act(async () => { reconnectRoot.render(h(ReconnectHarness)); });
await act(async () => { await Promise.resolve(); await Promise.resolve(); });
assert.equal(reconnectCalls, 1);
await act(async () => {
  window.dispatchEvent(new dom.window.Event("online"));
  await Promise.resolve();
  await Promise.resolve();
});
assert.equal(reconnectCalls, 2, "the online event starts a fresh request");
await act(async () => reconnectRoot.unmount());
console.log("course loading resilience: all checks passed");
