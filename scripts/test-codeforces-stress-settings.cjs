const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const workbench = require("../codeforces-red/codeforces-stress-workbench.js");

function memoryStorage() {
  const data = new Map();
  return {
    getItem: key => data.has(key) ? data.get(key) : null,
    setItem: (key, value) => data.set(key, String(value))
  };
}
const first = { contestId: 123, index: "A" };
const second = { contestId: 123, index: "B" };

test("reference and settings are isolated by problem and restored verbatim", () => {
  const storage = memoryStorage();
  const values = { "cf-stress-reference": "int main() {\\n}\\n", "cf-stress-seed": "42",
    "cf-stress-generator-type": "matrix", "cf-stress-weighted": true };
  assert.equal(workbench.writeSettings(storage, first, values).status, "saved");
  assert.equal(workbench.readSettings(storage, second).status, "empty");
  assert.deepEqual(workbench.readSettings(storage, { contestId: 123, index: "a" }).values, values);
  assert.equal(workbench.settingsKey({ contestId: 0, index: "A" }), null);
  assert.equal(workbench.settingsKey({ contestId: 1, index: "../A" }), null);
});

test("invalid records and storage failures are reported without overwriting a copy", () => {
  const storage = memoryStorage();
  const valid = { "cf-stress-reference": "original" };
  workbench.writeSettings(storage, first, valid);
  assert.equal(workbench.writeSettings(storage, first, { "cf-stress-reference": "x".repeat(200001) }).status, "too-large");
  assert.deepEqual(workbench.readSettings(storage, first).values, valid);
  storage.setItem(workbench.settingsKey(first), "{");
  assert.equal(workbench.readSettings(storage, first).status, "error");
  assert.equal(workbench.readSettings({ getItem() { throw Error("unavailable"); } }, first).status, "error");
  assert.equal(workbench.writeSettings({ setItem() { throw Error("quota"); } }, first, valid).status, "error");
});

test("only known settings and supported values are restored", () => {
  assert.deepEqual(workbench.cleanSettings({
    "cf-stress-generator-type": "unexpected", "cf-stress-comparison": "unknown",
    "cf-stress-seed": "NaN", "cf-stress-weighted": "true", extra: "ignored",
    "cf-stress-alphabet": "abc", "cf-stress-iterations": "", "cf-stress-directed": false
  }), { "cf-stress-alphabet": "abc", "cf-stress-directed": false, "cf-stress-iterations": "" });
});

function browser() {
  const elements = new Map();
  class Element {
    constructor() { this.value = ""; this.checked = false; this.hidden = false; this.listeners = {}; }
    addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
    emit(type) { for (const fn of this.listeners[type] || []) fn({ target: this }); }
    setAttribute() {}
    insertAdjacentElement(position, el) { this.adjacent = el; }
  }
  const get = id => {
    if (!elements.has(id)) elements.set(id, new Element());
    return elements.get(id);
  };
  get("cf-stress-generator-type").value = "array";
  get("cf-stress-comparison").value = "tokens";
  get("cf-stress-min-size").value = "1";
  get("cf-stress-max-size").value = "20";
  const listeners = {};
  const root = {
    document: { readyState: "complete", getElementById: get, querySelectorAll: () => [], createElement: () => new Element() },
    localStorage: memoryStorage(), addEventListener(type, fn) { listeners[type] = fn; },
    LimitlessCodeforcesPractice: { currentPackage() { throw Error("not loaded"); } }
  };
  const source = fs.readFileSync(require.resolve("../codeforces-red/codeforces-stress-workbench.js"), "utf8");
  vm.runInNewContext(source, { window: root, AbortController, Uint32Array, Math });
  return { root, get, open: problem => listeners["limitless:codeforces-problem-opened"]({ detail: problem }) };
}

test("switching problems restores each reference, seed and generator settings", () => {
  const { get, open } = browser();
  open(first);
  get("cf-stress-reference").value = "reference A";
  get("cf-stress-seed").value = "1234";
  get("cf-stress-generator-type").value = "matrix";
  get("cf-stress-reference").emit("input");
  open(second);
  assert.equal(get("cf-stress-reference").value, "");
  assert.equal(get("cf-stress-generator-type").value, "array");
  get("cf-stress-reference").value = "reference B";
  get("cf-stress-reference").emit("input");
  open(first);
  assert.equal(get("cf-stress-reference").value, "reference A");
  assert.equal(get("cf-stress-seed").value, "1234");
  assert.equal(get("cf-stress-generator-type").value, "matrix");
  assert.match(get("cf-stress-reference").adjacent.textContent, /Restored/);
});

test("switching problems cancels a run and ignores its late result", async () => {
  const { root, get, open } = browser();
  let problem = first;
  let finish, signal;
  root.LimitlessCodeforcesPractice.currentPackage = () => ({ problem });
  root.LimitlessCodeforcesExecution = { selectProvider: () => ({
    id: "test", requiresNetwork: false,
    stressCapabilities: { dedicatedWorker: true, terminatesOnAbort: true, enforcesOutputLimit: true, enforcesMemoryLimit: true }
  }) };
  root.LimitlessCodeforcesStressGenerators = { createInputGenerator: () => () => "1" };
  root.LimitlessCodeforcesStress = { runDifferentialStress(options) {
    signal = options.signal;
    return new Promise(resolve => { finish = resolve; });
  } };
  open(first);
  get("cf-practice-code").value = "candidate";
  get("cf-stress-reference").value = "reference";
  const run = root.LimitlessCodeforcesStressWorkbench.run();
  assert.equal(signal.aborted, false);
  problem = second;
  open(second);
  assert.equal(signal.aborted, true);
  finish({ status: "mismatch", input: "1", expected: "2", actual: "3" });
  await run;
  assert.equal(get("cf-stress-save-counterexample").hidden, true);
  assert.equal(get("cf-stress-result").innerHTML, "");
});

test("the standalone coding workspace loads the workbench and offline problems notify it", () => {
  const html = fs.readFileSync(require.resolve("../codeforces-red/workspace.html"), "utf8");
  const practice = fs.readFileSync(require.resolve("../codeforces-red/codeforces-practice.js"), "utf8");
  assert.match(html, /id="cf-stress-workbench"/);
  for (const id of Object.keys(workbench.SETTING_FIELDS)) assert.ok(html.includes('id="' + id + '"'), id);
  const engine = html.indexOf("./codeforces-stress.js");
  const generators = html.indexOf("./codeforces-stress-generators.js");
  const ui = html.indexOf("./codeforces-stress-workbench.js");
  assert.ok(engine >= 0 && generators > engine && ui > generators);
  assert.match(practice, /detail: pack\.problem/);
});
