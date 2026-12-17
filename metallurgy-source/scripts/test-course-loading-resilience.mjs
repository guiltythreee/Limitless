#!/usr/bin/env node
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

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
    if (calls === 1) throw new Error("temporary network failure");
    return [{ topicId: "t1", title: "Recovered", lesson: { sections: [], formulas: [], examples: [] } }];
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
assert.match(document.body.textContent, /Could not load the course content/);
assert.equal(api.items.length, 0);
await act(async () => { document.querySelector("button").click(); });
await act(async () => { await Promise.resolve(); await Promise.resolve(); });
assert.equal(calls, 2, "retry performs a fresh load");
assert.equal(api.error, "");
assert.equal(api.items[0].title, "Recovered");
await act(async () => root.unmount());

const originalFetch = globalThis.fetch;
for (const [path, id] of [
  ["../app/mt201/types.ts", "ch18-resilience-test"],
  ["../app/mt202/types.ts", "ch10-resilience-test"],
]) {
  let fetches = 0;
  globalThis.fetch = async () => {
    fetches++;
    if (fetches === 1) return { ok: false, status: 503 };
    return { ok: true, json: async () => ({ id, num: 1, title: "Recovered chapter", topics: [], questions: [] }) };
  };
  const module = await import(path);
  await assert.rejects(module.loadChapter(id), /503/);
  const chapter = await module.loadChapter(id);
  assert.equal(chapter.title, "Recovered chapter");
  assert.equal(fetches, 2, "the failed promise was removed from the cache");
}
globalThis.fetch = originalFetch;
console.log("course loading resilience: all checks passed");
