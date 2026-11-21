#!/usr/bin/env node
// Behaviour of useQuestionDraft in a real React render (jsdom). The stand-in quiz mimics how the
// MT201/202/203 players work: answers live per question, a stopwatch ref is reset by an effect
// when the question changes, and the hook is called AFTER that effect.
// Run: node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./scripts/ts-resolve-hook.mjs scripts/test-question-draft-hook.mjs
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

const dom = new JSDOM("<!doctype html><div id=root></div>", { url: "http://localhost/", pretendToBeVisual: true });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let hidden = false;
Object.defineProperty(dom.window.document, "hidden", { get: () => hidden, configurable: true });

const React = (await import("react")).default ?? (await import("react"));
const { act, createElement: h, useEffect, useRef, useState } = await import("react");
const { createRoot } = await import("react-dom/client");
const { createDraftStore } = await import("../app/platform/course-drafts.ts");
const { useQuestionDraft } = await import("../app/platform/useQuestionDraft.ts");

const store = createDraftStore("mm-hooktest-drafts-v1");
let api; // lets the test drive the stand-in quiz

function Quiz({ qkey, locked }) {
  const [answers, setAnswers] = useState({});
  const elapsed = useRef(0);
  const answer = qkey ? answers[qkey] ?? "" : "";

  // Same pattern as the real players: the stopwatch restarts on every new question.
  useEffect(() => { elapsed.current = 0; }, [qkey]);

  useQuestionDraft({
    store,
    key: qkey,
    locked,
    answer,
    getElapsedMs: () => elapsed.current,
    restore: (d) => {
      elapsed.current = d.ms;
      if (d.answer) setAnswers((a) => ({ ...a, [qkey]: d.answer }));
    },
  });

  api = { pick: (v) => setAnswers((a) => ({ ...a, [qkey]: v })), elapsed, answer };
  return h("div", { id: "view" }, `${qkey}:${answer}:${elapsed.current}`);
}

const root = createRoot(document.getElementById("root"));
const render = async (props) => act(async () => { root.render(h(Quiz, props)); });

// 1. fresh question, nothing stored
await render({ qkey: "q1", locked: false });
assert.equal(store.get("q1"), undefined);

// 2. picking saves a draft immediately
await act(async () => { api.elapsed.current = 8000; api.pick("B"); });
assert.equal(store.get("q1")?.answer, "B");

// 3. moving to another question stores q1's answer + clock, and q2 starts clean and untouched
await render({ qkey: "q2", locked: false });
assert.equal(store.get("q1")?.answer, "B");
assert.equal(store.get("q1")?.ms, 8000, "the clock at the moment of leaving is kept");
assert.equal(store.get("q2"), undefined, "q1's answer is never saved under q2");
assert.equal(api.answer, "", "q2 starts with no answer");
assert.equal(api.elapsed.current, 0, "q2 starts with a fresh clock");

// 4. coming back restores BOTH the answer and the clock (the reset effect must not win)
await render({ qkey: "q1", locked: false });
assert.equal(api.answer, "B", "answer restored");
assert.equal(api.elapsed.current, 8000, "elapsed time restored, not reset to 0");

// 5. leaving the tab saves the latest clock
await act(async () => { api.elapsed.current = 12_500; });
hidden = true;
await act(async () => { document.dispatchEvent(new dom.window.Event("visibilitychange")); });
hidden = false;
assert.equal(store.get("q1")?.ms, 12_500);

// 6. submitting (locked) clears the draft and later leaving does not bring it back
await render({ qkey: "q1", locked: true });
assert.equal(store.get("q1"), undefined, "a submitted answer is not a draft");
await render({ qkey: "q2", locked: false });
assert.equal(store.get("q1"), undefined, "leaving a submitted question saves nothing");

// 7. a locked question opened later never restores or saves anything
store.save("q9", { answer: "A", ms: 9000 });
await render({ qkey: "q9", locked: true });
assert.equal(store.get("q9"), undefined, "opening an already-answered question clears a stale draft");

// 8. no question on screen: nothing happens
await render({ qkey: undefined, locked: false });
assert.equal(store.count(), 0);

// 9. an answer with an empty clock and then cleared leaves no draft behind
await render({ qkey: "q3", locked: false });
await act(async () => { api.pick("C"); });
assert.equal(store.get("q3")?.answer, "C");
await act(async () => { api.pick(""); });
assert.equal(store.get("q3"), undefined, "clearing the answer removes the draft");

// 10. REGRESSION: moving between two UNANSWERED questions, then picking, must save at once.
// (An earlier version skipped that first pick, so a tab kill would have lost it.)
await render({ qkey: "q5", locked: false });
await render({ qkey: "q6", locked: false });
await act(async () => { api.pick("D"); });
assert.equal(store.get("q6")?.answer, "D", "first pick after switching questions is saved immediately");

act(() => root.unmount());
console.log("question-draft hook: all checks passed");
