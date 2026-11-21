#!/usr/bin/env node
// WrittenExam end to end in a real React render (jsdom), with a controllable clock.
// Run: node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./scripts/ts-resolve-hook.mjs scripts/test-written-exam.mjs
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

const dom = new JSDOM("<!doctype html><div id=root></div>", { url: "http://localhost/", pretendToBeVisual: true });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let now = 1_800_000_000_000;
const realNow = Date.now;
Date.now = () => now;

const { act, createElement: h } = await import("react");
const { createRoot } = await import("react-dom/client");
const WrittenExam = (await import("../app/courses/WrittenExam.tsx")).default;

const papers = [{ id: "I", title: "Paper one", minutes: 180 }, { id: "IV", title: "Paper four", minutes: 150 }];
const make = (n) => Array.from({ length: n }, (_, i) => ({ key: `I:A${i + 1}`, label: `A${i + 1}`, body: h("p", null, `Question ${i + 1}`), solution: h("p", null, `Solution ${i + 1}`) }));
const loads = [];
const loadQuestions = async (id) => { loads.push(id); if (id === "IV") return []; return make(3); };
const saved = [];

const root = createRoot(document.getElementById("root"));
const view = (props = {}) => act(async () => { root.render(h(WrittenExam, { papers, loadQuestions, onSave: (r) => saved.push(r), tickMs: 5, ...props })); });
const $ = (sel) => document.querySelector(sel);
const text = () => document.body.textContent;
const buttons = () => [...document.querySelectorAll("button")];
const btn = (label) => buttons().find((b) => b.textContent.trim().startsWith(label));
const click = async (label) => { const b = btn(label); assert.ok(b, `button "${label}" exists`); await act(async () => { b.click(); }); };
const type = async (el, value) => act(async () => {
  const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value").set;
  setter.call(el, value); el.dispatchEvent(new dom.window.Event(el.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
});
const tick = () => act(async () => { await new Promise((r) => setTimeout(r, 30)); });

// 1. setup: defaults to the paper's own duration; changing paper changes it
await view({ history: [] });
assert.match(text(), /No exams taken yet/);
assert.equal($('input[aria-label="Minutes allowed"]').value, "180");
await type($('select[aria-label="Exam paper"]'), "IV");
assert.equal($('input[aria-label="Minutes allowed"]').value, "150", "minutes follow the chosen paper");

// 2. a paper with no questions reports an error and stays on setup
await click("Start exam");
assert.match($('[role="alert"]').textContent, /no questions/i);
assert.ok(btn("Start exam"), "still on setup");

// 3. start Paper I with a 2-minute limit
await type($('select[aria-label="Exam paper"]'), "I");
await type($('input[aria-label="Minutes allowed"]'), "2");
await click("Start exam");
assert.deepEqual(loads.slice(-1), ["I"]);
assert.match(text(), /time left 02:00/);
assert.match(text(), /Question 1/);
assert.equal(text().includes("Solution 1"), false, "no model solution while the exam runs");

// 4. typing working marks the question; navigation works
await type($('textarea[aria-label="Your working for A1"]'), "dσ/dε = E");
assert.ok(btn("A1 ✓"), "a question with typed working is ticked");
await click("Next");
assert.match(text(), /Question 2/);

// 5. the countdown ends the exam when the deadline passes
now += 121_000;
await tick();
assert.match(text(), /Time is up/);
assert.match(text(), /Solution 1/, "solutions are available after the exam");
assert.match(text(), /dσ\/dε = E/, "your own working is shown back to you");

// 6. marking: toggle on and off, live score, ungraded counts as zero
await click("I got it right");                       // A1 right (first group)
assert.match(text(), /Marked 1 of 3/);
const partial = buttons().filter((b) => b.textContent.trim() === "Partly right");
await act(async () => { partial[1].click(); });      // A2 partly right
assert.match(text(), /Marked 2 of 3 · score 1\.5\/3 \(50%\)/);
await act(async () => { partial[1].click(); });      // toggle A2 off again
assert.match(text(), /Marked 1 of 3 · score 1\/3/);
await act(async () => { partial[1].click(); });      // and on again

// 7. save: one result with the right numbers
await click("Save result");
assert.equal(saved.length, 1);
const r = saved[0];
assert.equal(r.scope, "I");
assert.equal(r.total, 3);
assert.equal(r.score, 1.5);
assert.equal(r.correct, 1);
assert.equal(r.partial, 1);
assert.equal(r.answered, 2);
assert.equal(r.limitMs, 120_000);
assert.ok(r.ms <= r.limitMs && r.ms > 0, "time used is capped at the limit");
assert.deepEqual(r.items.map((i) => i.grade), ["correct", "partial", null]);
assert.equal(r.items[0].working, "dσ/dε = E");
assert.match(text(), /1\.5\/3/);

// 8. back to setup shows the best result from history
await click("Back to exam setup");
await view({ history: [{ ts: now, scope: "I", total: 3, score: 1.5 }, { ts: now - 5, scope: "I", total: 3, score: 2 }] });
assert.match(text(), /Best so far: 2\/3 \(67%\)/);

// 9. finishing early records the real time used
await type($('input[aria-label="Minutes allowed"]'), "30");
await click("Start exam");
now += 60_000;
await click("Finish exam");
await click("Save result");
assert.equal(saved.length, 2);
assert.equal(saved[1].ms, 60_000);
assert.equal(saved[1].answered, 0, "nothing marked means nothing recorded as answered");

await act(async () => root.unmount());
Date.now = realNow;
console.log("written exam: all checks passed");
