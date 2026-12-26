const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const workbench = require("../codeforces-red/codeforces-stress-workbench.js");
const stressSource = fs.readFileSync(require.resolve("../codeforces-red/codeforces-stress.js"), "utf8");
const stressWindow = {};
vm.runInNewContext(stressSource, { window: stressWindow });
const stress = stressWindow.LimitlessCodeforcesStress;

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
  assert.equal(workbench.appendRunHistory(storage, first, {
    timestamp: new Date().toISOString(), status: "passed", seed: 1,
    iterationsCompleted: 1, maxIterations: 1, comparison: "tokens", settings: {}
  }).status, "error");
  assert.equal(workbench.writeSettings(storage, first, valid).status, "error");
  assert.equal(storage.getItem(workbench.settingsKey(first)), "{", "corrupt settings are not overwritten by history or settings writes");
  const futureRecord = JSON.stringify({ version: 2, values: valid, history: [] });
  storage.setItem(workbench.settingsKey(first), futureRecord);
  assert.equal(workbench.writeSettings(storage, first, valid).status, "error");
  assert.equal(storage.getItem(workbench.settingsKey(first)), futureRecord, "unknown schema versions are preserved");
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
    querySelectorAll() { return []; }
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
  return {
    root, get,
    open: problem => listeners["limitless:codeforces-problem-opened"]({ detail: problem }),
    close: () => listeners["limitless:codeforces-problem-closed"]()
  };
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

test("closing and reopening the same problem invalidates stress runs and counterexample reads", async () => {
  {
    const { root, get, open, close } = browser();
    let problem = first;
    root.LimitlessCodeforcesPractice.currentPackage = () => ({ problem });
    const panel = get("cf-stress-workbench");
    panel.open = true;
    let releaseRead;
    let readCount = 0;
    root.LimitlessCodeforcesOffline = {
      listCustomTests() {
        readCount++;
        if (readCount === 1) return new Promise(resolve => { releaseRead = resolve; });
        return Promise.resolve([]);
      }
    };
    open(first);
    assert.equal(readCount, 1, "opening the workbench starts the saved-counterexample read");
    close();
    open(first);
    await Promise.resolve();
    await Promise.resolve();
    assert.equal(readCount, 2, "reopening the same problem refreshes its saved counterexamples");
    releaseRead([{ id: "stale", label: "Stress stale prior session", input: "1", expectedOutput: "2" }]);
    await Promise.resolve();
    await Promise.resolve();
    assert.doesNotMatch(get("cf-stress-saved-list").innerHTML, /stale prior session/,
      "an earlier same-problem read cannot overwrite the reopened session");
  }

  {
    const { root, get, open, close } = browser();
    let finish;
    let signal;
    let progress;
    root.LimitlessCodeforcesPractice.currentPackage = () => ({ problem: first });
    root.LimitlessCodeforcesExecution = { selectProvider: () => ({
      id: "local-test", label: "Local test provider", requiresNetwork: false,
      stressCapabilities: { dedicatedWorker: true, terminatesOnAbort: true, enforcesOutputLimit: true, enforcesMemoryLimit: true }
    }) };
    root.LimitlessCodeforcesStressGenerators = { createInputGenerator: () => () => "1" };
    root.LimitlessCodeforcesStress = {
      runDifferentialStress(options) {
        signal = options.signal;
        progress = options.onProgress;
        return new Promise(resolve => { finish = resolve; });
      }
    };
    open(first);
    get("cf-practice-code").value = "candidate";
    get("cf-stress-reference").value = "reference";
    get("cf-stress-seed").value = "7";
    const run = root.LimitlessCodeforcesStressWorkbench.run();
    assert.equal(signal?.aborted, false, "the local stress fixture must reach its execution provider before close");
    close();
    assert.equal(signal.aborted, true, "closing the problem aborts the active stress provider");
    const closedStatus = get("cf-stress-status").textContent;
    progress({ status: "running", iterationsCompleted: 1, maxIterations: 10, seed: 7 });
    assert.equal(get("cf-stress-status").textContent, closedStatus, "late progress from the closed session is ignored");
    open(first);
    finish({ status: "cancelled", iterationsCompleted: 0, maxIterations: 1, elapsedMs: 0, seed: 7, comparison: "tokens" });
    await run;
    assert.equal(get("cf-stress-run").disabled, false, "the old run's completion releases its own busy state");
  }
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

test("both Codeforces practice entry points load the workbench and offline problem handoff", () => {
  const pages = [
    fs.readFileSync(require.resolve("../codeforces-red/workspace.html"), "utf8"),
    fs.readFileSync(require.resolve("../codeforces-red/index.html"), "utf8")
  ];
  const practice = fs.readFileSync(require.resolve("../codeforces-red/codeforces-practice.js"), "utf8");
  for (const html of pages) {
    assert.match(html, /id="cf-stress-workbench"/);
    assert.match(html, /id="cf-stress-history-list"/);
    for (const id of Object.keys(workbench.SETTING_FIELDS)) assert.ok(html.includes('id="' + id + '"'), id);
    const engine = html.indexOf("./codeforces-stress.js");
    const generators = html.indexOf("./codeforces-stress-generators.js");
    const ui = html.indexOf("./codeforces-stress-workbench.js");
    assert.ok(engine >= 0 && generators > engine && ui > generators);
  }
  assert.match(practice, /detail: pack\.problem/);
  assert.match(practice, /compareOutputs\?\.\(expected, actual, 'exact'\)/);
  assert.match(practice, /renderComparedOutput\(expected, firstDifferenceIndex\)/);
  const workbenchSource = fs.readFileSync(require.resolve("../codeforces-red/codeforces-stress-workbench.js"), "utf8");
  assert.match(workbenchSource, /renderDifference\(comparison\.expected, comparison\.firstDifferenceIndex\)/);
  assert.match(workbenchSource, /result\?\.exitCode != null/);
  assert.match(workbenchSource, /result\?\.time != null/);
  assert.match(workbenchSource, /result\?\.memory != null/);
});

test("offline disconnect aborts online execution and counterexample replay", () => {
  const practice = fs.readFileSync(require.resolve("../codeforces-red/codeforces-practice.js"), "utf8");
  const workbenchSource = fs.readFileSync(require.resolve("../codeforces-red/codeforces-stress-workbench.js"), "utf8");
  assert.match(practice, /window\.addEventListener\('offline', \(\) => \{/);
  assert.match(practice, /activeExecutionController && activeExecutionRequiresNetwork/);
  assert.match(practice, /activeExecutionRequiresNetwork = provider\.requiresNetwork === true/);
  assert.match(practice, /cancelActiveExecution\(\);[\s\S]*Connection lost\. The active online execution was cancelled/);
  assert.match(practice, /catch \(error\) \{\s*if \(activeProblem !== problem \|\| generation !== draftGeneration\) return;[\s\S]*Custom tests could not be read/);
  assert.match(practice, /if \(activeProblem !== problemAtStart \|\| generationAtStart !== draftGeneration\) return;\s*resetCustomTestForm\(\)/);
  assert.match(practice, /if \(activeProblem !== problemAtStart \|\| generationAtStart !== draftGeneration\) return;\s*if \(!test\)/);
  assert.match(practice, /await store\.removeCustomTest\(id\);\s*if \(activeProblem !== problemAtStart \|\| generationAtStart !== draftGeneration\) return;/);
  assert.match(practice, /if \(activeProblem !== problem \|\| generation !== draftGeneration\) return;[\s\S]*Draft history could not be read:/);
  assert.match(practice, /activeExecutionCard\.textContent = 'Execution cancelled before this test completed\.'/);
  assert.match(practice, /window\.addEventListener\('online', \(\) => \{\s*updateExecutionAvailability\(\);\s*if \(activeProblem\) void renderCustomTests\(activeProblem\);[\s\S]*statementNeedsRetry/);
  assert.match(workbenchSource, /root\.addEventListener\("offline", \(\) => \{/);
  assert.match(workbenchSource, /activeReplay\.abort\(\);[\s\S]*counterexample replay was cancelled/);
  assert.match(workbenchSource, /root\.addEventListener\("online", refreshAvailability\)/);
});

test("statement loading aborts on disconnect and retries after reconnect without stale rendering", () => {
  const practice = fs.readFileSync(require.resolve("../codeforces-red/codeforces-practice.js"), "utf8");
  assert.match(practice, /signal: statementController\.signal/);
  assert.match(practice, /activeStatementController\.abort\(\)/);
  assert.match(practice, /switchGeneration !== draftSwitchGeneration\) return false/);
  assert.match(practice, /statementNeedsRetry = true/);
  assert.match(practice, /if \(activeProblem && statementNeedsRetry\)[\s\S]*void loadProblem\(problem\)/);
  assert.match(practice, /statementNeedsRetry = false;[\s\S]*cancelActiveExecution\(\);[\s\S]*activeProblem = pack\.problem/);
});

test("practice diagnostics expose provider exit code, time and memory when available", () => {
  const practice = fs.readFileSync(require.resolve("../codeforces-red/codeforces-practice.js"), "utf8");
  const compiler = fs.readFileSync(require.resolve("../codeforces-red/codeforces-local-compiler.js"), "utf8");
  assert.match(compiler, /exitCode: data\.exitCode/);
  assert.match(practice, /result\.exitCode != null/);
  assert.match(practice, /result\.time != null/);
  assert.match(practice, /result\.memory != null/);
});

test("first-difference segments highlight complete Unicode characters and output endings", () => {
  assert.deepEqual({ ...stress.differenceSegments("abXcd", 2) }, {
    before: "ab", character: "X", after: "cd", atEnd: false
  });
  assert.deepEqual({ ...stress.differenceSegments("ab😀z", 3) }, {
    before: "ab", character: "😀", after: "z", atEnd: false
  });
  assert.deepEqual({ ...stress.differenceSegments("short", 5) }, {
    before: "short", character: "", after: "", atEnd: true
  });
  assert.deepEqual({ ...stress.differenceSegments("unchanged", -1) }, {
    before: "unchanged", character: "", after: "", atEnd: false
  });
});

test("run history is bounded, validated and survives later settings saves", () => {
  const storage = memoryStorage();
  const settings = { "cf-stress-seed": "77", "cf-stress-generator-type": "array" };
  workbench.writeSettings(storage, first, settings);
  for (let seed = 0; seed < 23; seed++) {
    assert.equal(workbench.appendRunHistory(storage, first, {
      timestamp: new Date(1700000000000 + seed * 1000).toISOString(),
      status: "passed", seed, iterationsCompleted: 10, maxIterations: 10,
      elapsedMs: 25, comparison: "tokens", provider: "Local test provider",
      settings: { "cf-stress-seed": String(seed), "cf-stress-generator-type": "array" }
    }).status, "saved");
  }
  assert.equal(workbench.readRunHistory(storage, first).history.length, 20);
  assert.equal(workbench.readRunHistory(storage, first).history[0].seed, 3);
  workbench.writeSettings(storage, first, { ...settings, "cf-stress-seed": "99" });
  assert.equal(workbench.readRunHistory(storage, first).history.length, 20);
  assert.equal(workbench.readSettings(storage, first).values["cf-stress-seed"], "99");
  assert.equal(workbench.appendRunHistory(storage, first, {
    timestamp: "invalid", status: "passed", seed: 1, iterationsCompleted: 1,
    maxIterations: 1, comparison: "tokens", settings: {}
  }).status, "invalid-entry");
});

test("run history preserves distinct execution failure outcomes", () => {
  const storage = memoryStorage();
  const statuses = ["reference-timeout", "reference-error", "candidate-timeout", "candidate-error"];
  statuses.forEach((status, index) => {
    assert.equal(workbench.appendRunHistory(storage, first, {
      timestamp: new Date(1700000000000 + index * 1000).toISOString(),
      status, seed: index, iterationsCompleted: index, maxIterations: 20,
      elapsedMs: status === "candidate-timeout" ? 60001 : 100,
      comparison: "tokens", settings: { "cf-stress-seed": String(index) }
    }).status, "saved");
  });
  assert.deepEqual(workbench.readRunHistory(storage, first).history.map(entry => entry.status), statuses);
});

test("run history excludes reference source and rejects malformed entries", () => {
  const storage = memoryStorage();
  workbench.appendRunHistory(storage, first, {
    timestamp: new Date().toISOString(), status: "mismatch", seed: 4,
    iterationsCompleted: 2, maxIterations: 10, elapsedMs: 12,
    comparison: "exact", provider: "Local",
    settings: { "cf-stress-seed": "4", "cf-stress-reference": "private source" }
  });
  const history = workbench.readRunHistory(storage, first).history;
  assert.equal(history.length, 1);
  assert.equal(history[0].settings["cf-stress-reference"], undefined);
});

test("draft quota failures explain recovery without risking the saved site data", () => {
  const practice = fs.readFileSync(require.resolve("../codeforces-red/codeforces-practice.js"), "utf8");
  assert.match(practice, /function draftStorageFailureMessage\(error, recoveryAvailable\)/);
  assert.match(practice, /QuotaExceededError/);
  assert.match(practice, /latest code is preserved in the browser recovery copy/);
  assert.match(practice, /Do not clear Limitless site data/);
  assert.match(practice, /copy it before navigating away/);
  assert.match(practice, /draftStorageFailureMessage\(error, draftMirrorAvailable\)/);
  assert.match(practice, /function customTestStorageFailureMessage\(error, operation\)/);
  assert.match(practice, /custom test .*was not saved/);
  assert.match(practice, /customTestStorageFailureMessage\(error, 'save'\)/);
  assert.match(practice, /customTestStorageFailureMessage\(error, 'remove'\)/);
});

test("late draft operation failures cannot overwrite a newly selected problem status", () => {
  const practice = fs.readFileSync(require.resolve("../codeforces-red/codeforces-practice.js"), "utf8");
  assert.match(practice, /if \(activeProblem !== problem \|\| generation !== draftGeneration\) return;\s*draftLastSaveStatus = draftMirrorAvailable/);
  assert.match(practice, /if \(activeProblem !== problem \|\| generation !== draftGeneration\) return;\s*setDraftStatus\('Saved version was not restored\. '/);
  assert.match(practice, /if \(activeProblem !== problem \|\| generation !== draftGeneration\) return;\s*setDraftStatus\('Named version could not be saved\. '/);
  assert.match(practice, /if \(activeProblem === problem && generation === draftGeneration && conflict\) showDraftConflict/);
  assert.match(practice, /setDraftStatus\('Saved conflict copy could not be opened:/);
  assert.match(practice, /if \(activeProblem === problemAtStart && generationAtStart === draftGeneration\) setCustomStatus\(customTestStorageFailureMessage\(error, 'edit'\)\)/);
  assert.match(practice, /if \(activeProblem === problemAtStart && generationAtStart === draftGeneration\) setCustomStatus\(customTestStorageFailureMessage\(error, 'remove'\)\)/);
});

test("same-problem close and reopen invalidates every older asynchronous workspace operation", () => {
  const practice = fs.readFileSync(require.resolve("../codeforces-red/codeforces-practice.js"), "utf8");
  assert.match(practice, /async function renderDraftHistory\(problem = activeProblem\) \{\s*const generation = draftGeneration/);
  assert.match(practice, /async function renderCustomTests\(problem = activeProblem\) \{\s*const generation = draftGeneration/);
  assert.match(practice, /async function restoreDraftVersion\(versionId\)[\s\S]*?if \(!saved \|\| activeProblem !== problem \|\| generation !== draftGeneration \|\| draftConflict\) return;[\s\S]*?const version = await store\.getDraftVersion\(problem, versionId, 'cpp17'\);\s*if \(activeProblem !== problem \|\| generation !== draftGeneration\) return;/);
  assert.match(practice, /async function saveNamedDraftVersion\(\)[\s\S]*?const generation = draftGeneration;[\s\S]*?if \(activeProblem !== problem \|\| generation !== draftGeneration\) return;/);
  assert.match(practice, /async function handleRemoteDraftUpdate\(message\)[\s\S]*?const result = await window\.LimitlessCodeforcesOffline\.saveDraft\(problem,[\s\S]*?if \(activeProblem !== problem \|\| generation !== draftGeneration\) return;/);
  assert.match(practice, /async function handleRemoteDraftUpdate\(message\)[\s\S]*?const current = await window\.LimitlessCodeforcesOffline\?\.getDraft\?\.\(problem, 'cpp17'\);\s*if \(activeProblem !== problem \|\| generation !== draftGeneration/);
  assert.match(practice, /async function submitToCodeforces\(\)[\s\S]*?const generationAtStart = draftGeneration;[\s\S]*?let copy;\s*try \{ copy = navigator\.clipboard\.writeText\(code\); \} catch \(error\) \{ copy = Promise\.reject\(error\); \}[\s\S]*?window\.open\(destination, '_blank', 'noopener'\);[\s\S]*?await copy;\s*if \(activeProblem !== problemAtStart \|\| generationAtStart !== draftGeneration\) return;[\s\S]*?catch \{\s*if \(activeProblem !== problemAtStart \|\| generationAtStart !== draftGeneration\) return;/);
  assert.match(practice, /async function runCustomTests\(\)[\s\S]*?const generationAtStart = executionGeneration;[\s\S]*?if \(activeProblem !== problemAtStart \|\| executionGeneration !== generationAtStart\) return;/);
  assert.match(practice, /async function saveCustomTestFromForm\(\)[\s\S]*?const generationAtStart = draftGeneration;[\s\S]*?if \(activeProblem !== problemAtStart \|\| generationAtStart !== draftGeneration\) return;/);
});
