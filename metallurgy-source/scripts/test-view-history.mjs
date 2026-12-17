#!/usr/bin/env node
// Browser Back / Forward must walk through a page's in-app views instead of leaving the page.
// Real History API (jsdom), no React. The same module serves Metallurgy and Probability.
// Run: node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./scripts/ts-resolve-hook.mjs scripts/test-view-history.mjs
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

const dom = new JSDOM("<!doctype html><body></body>", { url: "http://localhost/mt201/", pretendToBeVisual: true });
const win = dom.window;
const KEY = "__limitlessView";
const traverse = (direction) => new Promise((resolve, reject) => {
  const onPop = (event) => {
    clearTimeout(timeout);
    resolve(event);
  };
  const timeout = setTimeout(() => {
    win.removeEventListener("popstate", onPop);
    reject(new Error(`Timed out waiting for history.${direction} popstate`));
  }, 1000);
  win.addEventListener("popstate", onPop, { once: true });
  win.history[direction]();
});
const back = () => traverse("back");
const forward = () => traverse("forward");

// ---- 0. THE BUG: with plain state, in-app view changes never touch history, so Back leaves the page.
{
  const before = win.history.length;
  let view = { kind: "overview" };
  for (const next of [{ kind: "bookmarks" }, { kind: "study", ch: "ch01" }, { kind: "exam" }]) view = next; // what setView does today
  assert.equal(win.history.length, before, "plain React state adds no history entries (this is why Back leaves the page)");
}

const { createViewHistory } = await import("../../shared/studies/view-history.ts");

const make = (initial, extra = {}) => {
  const restored = [];
  const vh = createViewHistory({ key: KEY, initial, onRestore: (v) => restored.push(v), win, ...extra });
  const detach = vh.attach();
  return { vh, restored, detach };
};
const OV = { kind: "overview" };
const lengthNow = () => win.history.length;

// ---- 1. each NEW view adds exactly one entry; repeating the current view adds none
{
  const { vh, restored, detach } = make(OV);
  const start = lengthNow();
  vh.sync(OV);                                  // initial view: nothing to record
  assert.equal(lengthNow(), start, "the initial view is not recorded");
  vh.sync({ kind: "bookmarks" });
  assert.equal(lengthNow(), start + 1);
  vh.sync({ kind: "bookmarks" });               // same view again
  assert.equal(lengthNow(), start + 1, "the same view twice adds one entry");
  vh.sync({ kind: "study", ch: "ch01", questionId: "ch01-q3" });
  vh.sync({ kind: "exam" });
  assert.equal(lengthNow(), start + 3);

  // ---- 2. Back walks the views in reverse and finally returns to the initial view
  await back(); await back();
  assert.deepEqual(restored, [{ kind: "study", ch: "ch01", questionId: "ch01-q3" }, { kind: "bookmarks" }]);
  await back();
  assert.deepEqual(restored.at(-1), OV, "the first entry restores the initial view");

  // ---- 3. Forward walks them again
  await forward();
  assert.deepEqual(restored.at(-1), { kind: "bookmarks" });
  await forward();
  assert.deepEqual(restored.at(-1), { kind: "study", ch: "ch01", questionId: "ch01-q3" });
  detach();
}

// ---- 4. restoring a view does not itself create a new entry (no Back loop)
{
  const { vh, restored, detach } = make(OV);
  vh.sync({ kind: "history" });
  vh.sync({ kind: "goals" });
  const len = lengthNow();
  await back();
  assert.deepEqual(restored.at(-1), { kind: "history" });
  vh.sync(restored.at(-1));                     // the page re-renders with the restored view
  assert.equal(lengthNow(), len, "syncing a restored view must not push");
  // a NEW view after going back replaces the forward branch, as in any browser
  vh.sync({ kind: "mistakes" });
  assert.equal(lengthNow(), len, "pushing after Back drops the old forward entry");
  detach();
}

// ---- 5. other state on the entry survives (Next.js keeps its own router state there)
{
  win.history.replaceState({ __NA: true, __PRIVATE_NEXTJS_INTERNALS_TREE: [1] }, "", win.location.href);
  const { vh, detach } = make(OV);
  vh.sync({ kind: "revision" });
  assert.equal(win.history.state.__NA, true);
  assert.deepEqual(win.history.state.__PRIVATE_NEXTJS_INTERNALS_TREE, [1]);
  assert.deepEqual(win.history.state[KEY], { kind: "revision" });
  await back();
  assert.equal(win.history.state.__NA, true, "the entry we return to keeps its original state");
  assert.equal(win.history.state[KEY], undefined);
  detach();
}

// ---- 6. a view that cannot be stored never breaks the page
{
  const { vh, restored, detach } = make(OV);
  const before = lengthNow();
  assert.doesNotThrow(() => vh.sync({ kind: "weird", fn: () => 1 }));
  assert.equal(lengthNow(), before, "an unstorable view is simply not recorded");
  vh.sync({ kind: "mastery" });
  assert.equal(lengthNow(), before + 1, "later views still work");
  detach();
}

// ---- 7. detaching stops listening
{
  const { vh, restored, detach } = make(OV);
  vh.sync({ kind: "tools" });
  detach();
  await back();
  assert.equal(restored.length, 0, "no callbacks after detach");
}

// ---- 8. a saved entry that is not one of ours restores the initial view (e.g. arriving from another page)
{
  const { restored, detach } = make({ kind: "overview" });
  win.history.pushState({ unrelated: 1 }, "", win.location.href);
  win.history.pushState({ [KEY]: { kind: "formulas" } }, "", win.location.href);
  await back();
  assert.deepEqual(restored.at(-1), { kind: "overview" });
  detach();
}

console.log("view history: all checks passed");
