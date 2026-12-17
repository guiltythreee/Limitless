#!/usr/bin/env node
// The useViewHistory hook in a real React render: Back / Forward must change what the page shows.
// Run: node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./scripts/ts-resolve-hook.mjs scripts/test-view-history-hook.mjs
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const freshWindow = () => {
  const dom = new JSDOM('<!doctype html><div id="root"></div>', { url: "http://localhost/mt201/", pretendToBeVisual: true });
  globalThis.window = dom.window;
  globalThis.document = dom.window.document;
};

const { act, createElement: h, StrictMode, useState } = await import("react");
const { createRoot } = await import("react-dom/client");
const { useViewHistory } = await import("../app/platform/useViewHistory.ts");

const traverse = (direction) => act(async () => {
  await new Promise((resolve, reject) => {
    const onPop = () => {
      clearTimeout(timeout);
      resolve();
    };
    const timeout = setTimeout(() => {
      window.removeEventListener("popstate", onPop);
      reject(new Error(`Timed out waiting for history.${direction} popstate`));
    }, 1000);
    window.addEventListener("popstate", onPop, { once: true });
    window.history[direction]();
  });
});
const goBack = () => traverse("back");
const goForward = () => traverse("forward");

// A stand-in page built the way MT201-203 are: view lives in useState, set by clicks.
function Page() {
  const [view, setView] = useState({ kind: "overview" });
  useViewHistory(view, setView, { kind: "overview" });
  const go = (v) => () => setView(v);
  return h("div", null,
    h("button", { id: "bm", onClick: go({ kind: "bookmarks" }) }, "Bookmarks"),
    h("button", { id: "study", onClick: go({ kind: "study", ch: "ch02", questionId: "ch02-q4" }) }, "Chapter 2"),
    h("button", { id: "exam", onClick: go({ kind: "exam" }) }, "Exam"),
    h("p", { id: "now" }, view.kind + (view.ch ? ":" + view.ch + ":" + view.questionId : "")));
}
const now = () => document.getElementById("now").textContent;
const click = (id) => act(async () => { document.getElementById(id).click(); });

for (const strict of [false, true]) {
  const label = strict ? "StrictMode (effects run twice)" : "normal";
  freshWindow();
  const root = createRoot(document.getElementById("root"));
  await act(async () => { root.render(strict ? h(StrictMode, null, h(Page)) : h(Page)); });
  const start = window.history.length;

  assert.equal(now(), "overview", label);
  await click("bm"); await click("study"); await click("exam");
  assert.equal(now(), "exam");
  assert.equal(window.history.length, start + 3, `${label}: one history entry per new view, no duplicates`);

  await click("exam");                                  // same view again
  assert.equal(window.history.length, start + 3, `${label}: repeating the current view adds nothing`);

  await goBack();
  assert.equal(now(), "study:ch02:ch02-q4", `${label}: Back returns to the previous view, with its details`);
  await goBack();
  assert.equal(now(), "bookmarks", label);
  await goBack();
  assert.equal(now(), "overview", `${label}: Back reaches the starting view`);
  assert.equal(window.location.pathname, "/mt201/", `${label}: Back stayed on the page`);

  await goForward();
  assert.equal(now(), "bookmarks", `${label}: Forward works`);
  assert.equal(window.history.length, start + 3, `${label}: restoring a view adds no entries`);

  await click("exam");                                  // new view after Back drops the old forward branch
  await goBack();
  assert.equal(now(), "bookmarks", `${label}: history after a Back-then-new-view is consistent`);

  await act(async () => root.unmount());
  const len = window.history.length;
  await goBack();                                        // unmounted: must neither throw nor react
  assert.equal(window.history.length, len, `${label}: nothing listens after unmount`);
}

console.log("view history hook: all checks passed");
