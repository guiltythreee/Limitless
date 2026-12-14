import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const script = readFileSync(new URL("./icpc-regional.js", import.meta.url), "utf8");
const cf = readFileSync(new URL("./codeforces-red.js", import.meta.url), "utf8");
const learning = readFileSync(new URL("./cp-learning-centre.js", import.meta.url), "utf8");
const competition = readFileSync(new URL("../competition/competition.js", import.meta.url), "utf8");

assert.ok(html.includes('id="cf-icpc-view"') && html.includes('data-cf-view="icpc"'),
  "ICPC pathway must be reachable from the CP home");
assert.ok(html.includes('id="icpc-stage-list"') && html.includes("icpc-regional.js"),
  "ICPC workspace and controller must be wired");
const moduleArray = /const modules=\\[([\\s\\S]*?)\\n  \\];/.exec(learning)?.[1] || "";
assert.equal((moduleArray.match(/\\bid:'[^']+'/g) || []).length, 30,
  "Expanded lessons must enrich existing modules without creating a parallel CP module registry");
for (const title of [
  "Problem modelling and algorithm selection",
  "Correctness proofs and invariants",
  "Debugging, stress testing and differential testing"
]) {
  assert.ok(learning.includes(title), "Missing substantive lesson: " + title);
}
assert.ok(html.includes('id="cr-contest-strategy-lesson"'),
  "Contest strategy and upsolving must be taught in the existing Road to Red routine");
assert.ok(html.includes('id="icpc-team-problem-solving"') && html.includes('id="icpc-team-simulation"'),
  "ICPC team workflow and full-contest simulation lessons must be available in the ICPC view");
assert.ok(!html.includes("ICPC progress is stored separately in this browser"),
  "ICPC progress description must not contradict the shared regional-qualification record");
assert.ok(script.includes("limitless.competition.regional-qualification.v1") && script.includes("root[SLOT]"),
  "ICPC progress must reuse the existing cloud-synced regional qualification record");
assert.ok(script.includes("function updateState(change)") && script.includes("state = latest"),
  "ICPC edits must merge into the latest shared record");
assert.ok(!script.includes("save()"), "ICPC controls must not call an undefined save function");
assert.ok(competition.includes("icpcTeam: { checks:{}, ready:[] }"),
  "The canonical regional qualification state must preserve the ICPC subrecord");
assert.ok(!script.includes("limitless.cp.icpc-regional.v1"),
  "Do not create a competing ICPC localStorage key");
assert.ok(script.includes("three full-length team simulations"),
  "Readiness must require repeated full-team simulations");
assert.ok(cf.includes("limitless.codeforces-red.training.v1"),
  "Road to Red progress key must remain unchanged");
assert.ok(cf.includes("limitless.competition.linked-accounts.v1"),
  "Linked account storage key must remain unchanged");

// Execute the real controller against a small DOM/localStorage harness. This catches
// undefined callbacks and verifies the merge contract rather than only checking strings.
class FakeControl {
  constructor(dataset, disabled = false) {
    this.dataset = dataset;
    this.disabled = disabled;
    this.checked = false;
    this.listeners = {};
  }
  addEventListener(type, callback) { this.listeners[type] = callback; }
  emit(type) { this.listeners[type]?.(); }
}

class FakeHost {
  constructor() { this.checks = []; this.buttons = []; this._html = ""; }
  set innerHTML(value) {
    this._html = value;
    this.checks = [...value.matchAll(/<input type="checkbox" data-icpc-check="([^"]+)"([^>]*)>/g)]
      .map((match) => new FakeControl({ icpcCheck: match[1] }));
    this.buttons = [...value.matchAll(/<button type="button" class="icpc-ready" data-icpc-ready="(\d+)"([^>]*)>/g)]
      .map((match) => new FakeControl({ icpcReady: match[1] }, /\bdisabled\b/.test(match[2])));
  }
  get innerHTML() { return this._html; }
  querySelectorAll(selector) {
    return selector === "[data-icpc-check]" ? this.checks : this.buttons;
  }
}

const host = new FakeHost();
const label = { textContent: "" };
const bar = { style: { width: "" } };
const nodes = {
  "icpc-stage-list": host,
  "icpc-progress-label": label,
  "icpc-progress-bar": bar
};
const store = new Map();
const key = "limitless.competition.regional-qualification.v1";
store.set(key, JSON.stringify({
  plan: { selectedDay: 3, note: "must survive" },
  icpcTeam: { checks: {}, ready: [] }
}));
const localStorage = {
  getItem(name) { return store.has(name) ? store.get(name) : null; },
  setItem(name, value) { store.set(name, value); }
};
const document = {
  readyState: "complete",
  getElementById(id) { return nodes[id] || null; },
  querySelectorAll() { return []; },
  addEventListener() {}
};
const window = { addEventListener() {} };
runInNewContext(script, { document, window, localStorage, setTimeout: (fn) => fn() });

assert.equal(host.checks.length, 25, "The five ICPC stages must render all 25 checks");
assert.equal(host.buttons.length, 5, "Each ICPC stage must have one review control");
assert.equal(host.buttons[0].disabled, true, "A stage cannot be reviewed before its checks are complete");

function mark(id) {
  const control = host.checks.find((item) => item.dataset.icpcCheck === id);
  assert.ok(control, "Expected ICPC check " + id + " to exist");
  control.checked = true;
  control.emit("change");
}

mark("0:0");
let root = JSON.parse(localStorage.getItem(key));
assert.equal(root.icpcTeam.checks["0:0"], true, "A check must persist to the canonical ICPC subrecord");
assert.deepEqual(root.plan, { selectedDay: 3, note: "must survive" },
  "Saving an ICPC check must preserve the existing Competition plan");

// Simulate another tab/device updating the shared record while this page is stale.
root.dayChecks = { "2026-12-14": ["probability"] };
localStorage.setItem(key, JSON.stringify(root));
mark("0:1");
root = JSON.parse(localStorage.getItem(key));
assert.deepEqual(root.dayChecks, { "2026-12-14": ["probability"] },
  "An ICPC write must preserve a concurrent update to another Competition field");
assert.equal(root.icpcTeam.checks["0:0"], true, "A stale ICPC page must preserve the latest ICPC checks");
assert.equal(root.icpcTeam.checks["0:1"], true, "The new ICPC check must also persist");

for (let taskIndex = 2; taskIndex < 5; taskIndex += 1) mark("0:" + taskIndex);
assert.equal(host.buttons[0].disabled, false, "A fully checked stage becomes reviewable");
host.buttons[0].emit("click");
root = JSON.parse(localStorage.getItem(key));
assert.deepEqual(root.icpcTeam.ready, [0], "Stage review must persist after all five checks are complete");
assert.equal(label.textContent, "5 / 25 complete", "Progress must count only valid checklist items");
assert.equal(bar.style.width, "20%", "Progress bar must reflect completed checks");

console.log("ICPC controller runtime, checklist gating and shared regional-qualification persistence passed.");
