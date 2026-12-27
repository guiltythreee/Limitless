import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { fetchPublicTextFiles, useRetryableTextFiles } from "../app/platform/useRetryableTextFiles.ts";

const dom = new JSDOM("<!doctype html><html><body><div id=root></div></body></html>", {
  url: "http://localhost/metallurgy/",
  pretendToBeVisual: true,
});
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.Event = dom.window.Event;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const { act, createElement: h } = await import("react");
const { createRoot } = await import("react-dom/client");
const settle = () => act(async () => { await new Promise((resolve) => setTimeout(resolve, 0)); });

let failSolutions = true;
let requests = 0;
globalThis.fetch = async (input) => {
  requests += 1;
  const url = String(input);
  if (failSolutions && url.includes("solutions")) {
    return { ok: false, status: 503, body: null };
  }
  return { ok: true, text: async () => url.includes("questions") ? "Question source" : "Solution source" };
};

let state;
function Harness({ version }) {
  state = useRetryableTextFiles(
    ["/questions-" + version, "/solutions-" + version],
    ["question paper", "model solutions"],
  );
  return h("div", null,
    h("p", { role: "status" }, state.loading ? "Loading" : state.error || "Ready"),
    h("button", { onClick: state.retry }, "Retry paper sources"),
    h("p", null, state.texts.join("|")),
  );
}

const root = createRoot(document.getElementById("root"));
await act(async () => root.render(h(Harness, { version: 1 })));
await settle();
assert.equal(requests, 2);
assert.match(state.error, /model solutions could not be loaded \(HTTP 503\)/i);
assert.equal(state.loading, false);

// Manual retry fetches both required public files and recovers the paired content.
failSolutions = false;
await act(async () => {
  document.querySelector("button").click();
  await new Promise((resolve) => setTimeout(resolve, 0));
});
await settle();
assert.equal(state.error, "");
assert.deepEqual(state.texts, ["Question source", "Solution source"]);

// A failed second paper installs a reconnect listener; online triggers one fresh attempt.
failSolutions = true;
await act(async () => root.render(h(Harness, { version: 2 })));
await settle();
assert.match(state.error, /model solutions could not be loaded/i);
const beforeReconnect = requests;
failSolutions = false;
await act(async () => {
  window.dispatchEvent(new dom.window.Event("online"));
  await new Promise((resolve) => setTimeout(resolve, 0));
});
await settle();
assert.equal(requests, beforeReconnect + 2);
assert.deepEqual(state.texts, ["Question source", "Solution source"]);
assert.equal(state.error, "");

// Changing the selected paper aborts both requests from the previous selection.
const pendingSignals = [];
globalThis.fetch = (_input, init = {}) => new Promise((_resolve, reject) => {
  pendingSignals.push(init.signal);
  init.signal.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")), { once: true });
});
await act(async () => root.render(h(Harness, { version: 3 })));
await settle();
assert.equal(pendingSignals.length, 2);
await act(async () => root.render(h(Harness, { version: 4 })));
assert.ok(pendingSignals[0].aborted && pendingSignals[1].aborted,
  "changing paper selection cancels both stale source requests");
await act(async () => root.unmount());

// The request and response-body read share one bounded deadline.
const timeoutFetch = (_input, init = {}) => new Promise((_resolve, reject) => {
  init.signal.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")), { once: true });
});
await assert.rejects(
  fetchPublicTextFiles(["/slow"], ["question paper"], { fetchImpl: timeoutFetch, timeoutMs: 5 }),
  /timed out/i,
);
const timeoutBodyFetch = async (_input, init = {}) => ({
  ok: true,
  text: () => new Promise((_resolve, reject) => {
    init.signal.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")), { once: true });
  }),
});
await assert.rejects(
  fetchPublicTextFiles(["/slow-body"], ["model solutions"], { fetchImpl: timeoutBodyFetch, timeoutMs: 5 }),
  /timed out/i,
  "the same deadline must cover response-body reads",
);

// Route wiring: both practice workspaces use the same tested recovery owner.
const mt200 = readFileSync(new URL("../app/mt200/practice/page.tsx", import.meta.url), "utf8");
const wo200 = readFileSync(new URL("../app/wo200/practice/page.tsx", import.meta.url), "utf8");
const helper = readFileSync(new URL("../app/lib/mt200-papers.ts", import.meta.url), "utf8");
for (const source of [mt200, wo200]) {
  assert.match(source, /useRetryableTextFiles/);
  assert.match(source, /paperSources\.retry/);
}
assert.match(helper, /fetchPublicTextFiles/);
assert.match(mt200, /fetchPublicTextFiles/);
assert.match(mt200, /retryOnReconnect/);

console.log("public paper source retry/reconnect, timeout, stale-request cancellation and route wiring passed.");
