import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";
import { createStorageGuard } from "../../shared/studies/storage-guard.ts";
import {
  buildRewardRecords,
  sanitiseRewardRecords,
  CHECKPOINT_PASS_THRESHOLD,
} from "../../shared/rewards.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "../app/lib/store.ts");
const outputDir = mkdtempSync(join(tmpdir(), "limitless-store-test-"));
let compiled;
try {
  const compilerPath = join(here, "../node_modules/typescript/bin/tsc");
  const result = spawnSync(process.execPath, [
    compilerPath, sourcePath,
    "--ignoreConfig",
    "--module", "commonjs",
    "--target", "ES2022",
    "--esModuleInterop",
    "--skipLibCheck",
    "--noResolve",
    "--noCheck",
    "--rootDir", join(here, "../app/lib"),
    "--outDir", outputDir,
    "--pretty", "false",
  ], { encoding: "utf8" });
  assert.equal(result.error, undefined, "the TypeScript CLI must start successfully");
  assert.equal(result.status, 0, `the TypeScript CLI must emit without diagnostics; stdout: ${result.stdout}; stderr: ${result.stderr}`);
  const outputPath = join(outputDir, "store.js");
  assert.ok(existsSync(outputPath),
    `the TypeScript CLI must emit the store as CommonJS (exit=${result.status}; files=${readdirSync(outputDir).join(",")}; stdout=${result.stdout}; stderr=${result.stderr})`);
  compiled = readFileSync(outputPath, "utf8");
  assert.ok(compiled.length > 0, "the store must transpile to a CommonJS module");
} finally {
  rmSync(outputDir, { recursive: true, force: true });
}

const questions = [];
for (const lessonId of ["lesson-a", "lesson-b"]) {
  for (let i = 0; i < 5; i++) {
    const key = `${lessonId}:${i}`;
    questions.push({
      key, lessonId, index: i, rank: i, difficulty: "easy",
      item: { id: key, prompt: "Question " + key },
    });
  }
}
const pathways = [
  { id: "path-a", shortLabel: "A", lessonIds: ["lesson-a"] },
  { id: "path-b", shortLabel: "B", lessonIds: ["lesson-b"] },
];

function boot(seed, options = {}) {
  const values = options.values ?? new Map(Object.entries(seed));
  let writes = 0;
  let failRead = Boolean(options.failRead);
  let failWrite = Boolean(options.failWrite);
  let ignoreWrite = Boolean(options.ignoreWrite);
  const storage = {
    getItem(key) { if (failRead) throw new Error("storage read blocked"); return values.get(key) ?? null; },
    setItem(key, value) { writes++; if (failWrite) throw new Error("quota exceeded"); if (!ignoreWrite) values.set(key, String(value)); },
    peek(key) { return values.get(key) ?? null; },
    setFailures(next = {}) { if (Object.hasOwn(next, "read")) failRead = next.read; if (Object.hasOwn(next, "write")) failWrite = next.write; if (Object.hasOwn(next, "ignoreWrite")) ignoreWrite = next.ignoreWrite; },
    removeItem(key) { values.delete(key); },
    writeCount() { return writes; },
  };
  const events = [];
  const storageIssues = [];
  const listeners = [];
  let cloudReady = options.cloudSyncReady ?? true;
  const fakeWindow = {
    localStorage: storage,
    LimitlessCloudSync: options.cloudSync ? { isReady: () => cloudReady } : undefined,
    setCloudReady(value) { cloudReady = value; },
    addEventListener(name, callback) { listeners.push({ name, callback }); },
    dispatchEvent(event) { events.push(event.type); return true; },
  };
  const questionByKey = Object.fromEntries(questions.map((question) => [question.key, question]));
  const displayQuestionByKey = Object.fromEntries(questions.map((question) => [
    question.key,
    question.key === "lesson-a:0" ? { ...question, displayToSource: [2, 0, 3, 1] } : question,
  ]));
  const toSourceOptionIndices = (question, picked) => question?.displayToSource
    ? picked.map((index) => question.displayToSource[index] ?? index)
    : [...picked];
  const fakeQuestions = {
    allQuestions: questions,
    questionByKey,
    displayQuestionByKey,
    toSourceOptionIndices,
    grade: options.grade ?? ((_item, picked) => ({
      score: picked.length ? 1 : 0,
      status: picked.length ? "correct" : "unattempted",
    })),
  };
  const module = { exports: {} };
  const require = (name) => {
    if (name === "react") return { useSyncExternalStore: (_subscribe, getSnapshot) => getSnapshot() };
    if (name === "../../../shared/studies/storage-guard") return { createStorageGuard };
    if (name === "../../../shared/storage/health") return {
      reportStorageFailure(issue) {
        const index = storageIssues.findIndex((item) => item.owner === issue.owner && item.key === issue.key && item.operation === issue.operation);
        if (index >= 0) storageIssues[index] = issue; else storageIssues.push(issue);
      },
      reportStorageRecovered(owner, key, operation) {
        for (let i = storageIssues.length - 1; i >= 0; i--) {
          if (storageIssues[i].owner === owner && storageIssues[i].key === key && storageIssues[i].operation === operation) storageIssues.splice(i, 1);
        }
      },
    };
    if (name === "./questions") return fakeQuestions;
    if (name === "../content") return { pathways };
    if (name === "../../../shared/studies/mistakes") return {
      isMistakeCategory(value) {
        return ["conceptual", "observation", "mathematical", "implementation", "time-management"].includes(value);
      },
    };
    if (name === "../../../shared/rewards.mjs") return {
      buildRewardRecords,
      sanitiseRewardRecords,
      CHECKPOINT_PASS_THRESHOLD,
      dispatchRewardUpdate() { fakeWindow.dispatchEvent({ type: "limitless:rewards-updated" }); },
    };
    throw new Error("Unexpected import: " + name);
  };
  vm.runInNewContext(compiled, {
    module,
    exports: module.exports,
    require,
    window: fakeWindow,
    localStorage: storage,
    console,
    Date,
    Math,
  });
  const api = module.exports;
  if (!options.skipInitialLoad) api.useStore();
  return {
    api, storage, events, storageIssues,
    setFailures(next) { storage.setFailures(next); },
    emit(name, event = {}) { for (const listener of listeners) if (listener.name === name) listener.callback(event); },
    setCloudReady(value) { fakeWindow.setCloudReady(value); },
    get writes() { return storage.writeCount(); }
  };
}

{
  const initial = {
    completed: [], tests: [], attempts: [], rewardLedger: [],
    bookmarks: [], drafts: {}, goal: 10, goalByDay: {},
  };
  const { api, storage } = boot({
    "lr-progress-v1": JSON.stringify(initial),
  }, {
    grade: (_item, picked) => ({
      score: picked.length === 1 && picked[0] === 2 ? 1 : 0,
      status: picked.length === 1 && picked[0] === 2 ? "correct" : "incorrect",
    }),
  });
  api.saveDraft("lesson-a:0", { ms: 120, picked: [0, 3] });
  let persisted = JSON.parse(storage.getItem("lr-progress-v1"));
  assert.deepEqual(persisted.drafts["lesson-a:0"].picked, [2, 1],
    "drafts must persist canonical source-order indexes, not display-order indexes");
  api.recordAttempt("lesson-a:0", [0], 250, false);
  persisted = JSON.parse(storage.getItem("lr-progress-v1"));
  assert.deepEqual(persisted.attempts.at(-1).picked, [2],
    "submitted attempts must persist canonical source-order indexes");
  assert.equal(persisted.attempts.at(-1).status, "correct",
    "the store must grade the mapped source answer rather than the displayed index");
  assert.equal(persisted.attempts.at(-1).score, 1);
}

const extension = { owner: "another-module", nested: { schema: 4, flags: ["keep", "all"] } };

{
  const local = {
    completed: ["lesson-a"], tests: [], attempts: [], rewardLedger: [],
    bookmarks: [], drafts: {}, goal: 10, goalByDay: {},
  };
  const { api, storage, emit, setCloudReady, writes } = boot({
    "lr-progress-v1": JSON.stringify(local),
  }, { cloudSync: true, cloudSyncReady: false });
  api.useStore();
  assert.equal(writes, 1, "only the activation baseline is written while cloud hydration is pending");
  const remote = {
    completed: ["lesson-b"], tests: [], attempts: [], rewardLedger: [],
    bookmarks: ["lesson-b:0"], drafts: {}, goal: 12, goalByDay: {},
  };
  storage.setItem("lr-progress-v1", JSON.stringify(remote));
  setCloudReady(true);
  emit("limitless:cloud-sync-hydrated", { detail: { userId: "account-b" } });
  assert.equal(api.useStore().completed.join(","), "lesson-b", "startup does not overwrite the hydrated cloud record");
}

{
  const { api, storage, emit } = boot({
    "lr-progress-v1": JSON.stringify({
      completed: ["lesson-a"], tests: [], attempts: [], rewardLedger: [],
      bookmarks: [], drafts: {}, goal: 10, goalByDay: {},
    }),
  });
  assert.equal(api.useStore().completed.join(","), "lesson-a", "initial browser snapshot is loaded");
  storage.setItem("lr-progress-v1", JSON.stringify({
    completed: ["lesson-b"], tests: [], attempts: [], rewardLedger: [],
    bookmarks: ["lesson-b:0"], drafts: {}, goal: 12, goalByDay: {},
  }));
  emit("limitless:cloud-sync-hydrated", { detail: { userId: "account-b" } });
  const hydrated = api.useStore();
  assert.equal(hydrated.completed.join(","), "lesson-b", "cloud hydration refreshes the in-memory Logical Reasoning store");
  assert.equal(hydrated.bookmarks.join(","), "lesson-b:0", "cloud bookmarks become visible without a page refresh");
  assert.equal(hydrated.goal, 12, "cloud daily-goal settings become visible without a page refresh");
}

{
  const oldAttempts = questions.filter((question) => question.lessonId === "lesson-a" && question.index < 4).map((question) => ({
    id: `cloud-${question.index}`, q: question.key, picked: [question.index],
    score: 1, status: "correct", ms: 100, ts: 1_000,
  }));
  const { api, storage, emit } = boot({
    "lr-progress-v1": JSON.stringify({
      completed: [], tests: [], attempts: [], rewardLedger: [],
      bookmarks: [], drafts: {}, goal: 10, goalByDay: {},
    }),
  });
  api.useStore();
  // This is the activation baseline created locally before the cloud response.
  const localBaseline = Number(storage.getItem("limitless.reward.logical-reasoning-activated-at.v1"));
  assert.ok(localBaseline > 1_000);
  storage.setItem("limitless.reward.logical-reasoning-activated-at.v1", "500");
  storage.setItem("lr-progress-v1", JSON.stringify({
    completed: [], tests: [], attempts: oldAttempts, rewardLedger: [],
    bookmarks: [], drafts: {}, goal: 10, goalByDay: {},
  }));
  emit("limitless:cloud-sync-hydrated", { detail: { userId: "account-b" } });
  api.recordAttempt("lesson-a:4", [4], 100);
  const hydrated = JSON.parse(storage.getItem("lr-progress-v1"));
  assert.ok(hydrated.rewardLedger.some((reward) =>
    reward.eventId === "logical-reasoning:lesson-mastery:logical-reasoning-lsr1-pathways-v1:lesson-a"
  ), "cloud activation baseline is restored before mastery rewards are assessed");
}

{
  const { api, storage, events } = boot({
    "lr-progress-v1": JSON.stringify({
      completed: ["lesson-a"], tests: [], attempts: [], rewardLedger: [],
      bookmarks: [], drafts: {}, goal: 10, goalByDay: {},
      moduleOwnedExtension: extension,
      futureSchemaValue: { untouched: true },
    }),
  });
  api.setGoal(17);
  let persisted = JSON.parse(storage.getItem("lr-progress-v1"));
  assert.deepEqual(persisted.moduleOwnedExtension, extension);
  assert.deepEqual(persisted.futureSchemaValue, { untouched: true });
  assert.deepEqual(persisted.completed, ["lesson-a"]);
  assert.equal(persisted.goal, 17);

  api.resetAll();
  persisted = JSON.parse(storage.getItem("lr-progress-v1"));
  assert.deepEqual(persisted.moduleOwnedExtension, extension);
  assert.deepEqual(persisted.completed, []);
  assert.deepEqual(persisted.attempts, []);
  assert.equal(persisted.goal, 10);
}

{
  const { api, storage, events } = boot({
    "lr-progress-v1": JSON.stringify({
      completed: [], tests: [], attempts: [], rewardLedger: [], bookmarks: [],
      drafts: {}, goal: 10, goalByDay: {}, moduleOwnedExtension: extension,
    }),
  });
  const testId = "assessment-one-write";
  const ts = Date.now();
  const submitted = questions.filter((question) => question.lessonId === "lesson-a").map((question, index) => ({
    q: question.key, picked: [index], ms: 400 + index,
  }));
  const record = {
    id: testId, ts, label: "All of A", total: 5, answered: 5, correct: 5,
    score: 5, ms: 4000,
    results: submitted.map((attempt) => ({ q: attempt.q, status: "correct", ms: attempt.ms })),
  };
  const before = storage.writeCount();
  const attempts = api.recordTestWithAttempts(record, submitted);
  assert.equal(attempts.length, 5);
  assert.equal(storage.writeCount() - before, 1, "five answers, test result, and all rewards must share one root write");
  let persisted = JSON.parse(storage.getItem("lr-progress-v1"));
  assert.equal(persisted.tests.length, 1);
  assert.equal(persisted.attempts.length, 5);
  assert.deepEqual(persisted.moduleOwnedExtension, extension);
  assert.ok(persisted.rewardLedger.some((reward) => reward.activityClass === "assessment" && reward.totalExp > 0));
  assert.ok(persisted.rewardLedger.some((reward) => reward.eventId === "lsr1:pass-bonus:logical-reasoning:logical-reasoning:pathway:path-a" && reward.totalExp === 15));
  assert.ok(persisted.rewardLedger.some((reward) => reward.completionEvidence === "topic-mastery" && reward.totalExp > 0));
  assert.ok(persisted.rewardLedger.some((reward) => reward.eventId === "logical-reasoning:pathway-mastery:logical-reasoning-lsr1-pathways-v1:path-a"));
  assert.ok(!persisted.rewardLedger.some((reward) => reward.eventId.includes("lesson-b")), "untouched topics cannot be claimed as mastered");
  assert.ok(events.includes("limitless:rewards-updated"), "notifications fire after the canonical save");

  const beforeDuplicate = storage.writeCount();
  assert.equal(api.recordTestWithAttempts(record, submitted).length, 0, "duplicate test returns no new attempts");
  assert.equal(storage.writeCount(), beforeDuplicate, "duplicate assessment completion does not write or pay again");
  persisted = JSON.parse(storage.getItem("lr-progress-v1"));
  assert.equal(persisted.tests.length, 1);
  assert.equal(persisted.attempts.length, 5);
}

{
  const { api, storage } = boot({
    "lr-progress-v1": JSON.stringify({
      completed: [], tests: [], attempts: [], rewardLedger: [], bookmarks: [],
      drafts: {}, goal: 10, goalByDay: {},
    }),
  });
  const short = {
    id: "too-short-for-assessment",
    ts: Date.now(),
    label: "Tiny quiz",
    total: 2,
    answered: 2,
    correct: 2,
    score: 2,
    ms: 200,
    results: [
      { q: "lesson-a:0", status: "correct", ms: 100 },
      { q: "lesson-a:1", status: "correct", ms: 100 },
    ],
  };
  api.recordTestWithAttempts(short, [
    { q: "lesson-a:0", picked: [0], ms: 100 },
    { q: "lesson-a:1", picked: [1], ms: 100 },
  ]);
  const persisted = JSON.parse(storage.getItem("lr-progress-v1"));
  assert.equal(persisted.rewardLedger.filter((reward) => reward.activityClass === "assessment" && reward.totalExp > 0).length, 0,
    "a two-question test is not a meaningful assessment reward");
}

{
  const malformed = "{broken-progress-json";
  const { api, storage, storageIssues } = boot({ "lr-progress-v1": malformed });
  assert.equal(storage.peek("lr-progress-v1"), malformed, "startup must preserve an unreadable saved record");
  api.setGoal(19);
  assert.equal(storage.peek("lr-progress-v1"), malformed, "mutations must not replace unreadable progress with defaults");
  const readIssue = storageIssues.find((issue) => issue.operation === "read");
  assert.ok(readIssue, "the unreadable record must create a visible storage-health issue");
  assert.equal(readIssue.retry(), false, "retry must remain blocked while the record is still malformed");
  assert.equal(storage.peek("lr-progress-v1"), malformed);
}

{
  const initial = JSON.stringify({
    completed: [], tests: [], attempts: [], rewardLedger: [], bookmarks: [],
    drafts: {}, goal: 10, goalByDay: {},
  });
  const { api, storage, storageIssues, setFailures } = boot({ "lr-progress-v1": initial }, { failWrite: true });
  api.setGoal(23);
  const writeIssue = storageIssues.find((issue) => issue.operation === "write");
  assert.ok(writeIssue, "a quota/write failure must be surfaced");
  assert.equal(JSON.parse(storage.peek("lr-progress-v1")).goal, 10, "failed writes must leave the last durable value intact");
  setFailures({ write: false });
  assert.equal(writeIssue.retry(), true, "the newest in-memory value must be retryable");
  assert.equal(JSON.parse(storage.peek("lr-progress-v1")).goal, 23);
  assert.equal(storageIssues.some((issue) => issue.operation === "write"), false, "successful retry clears the warning");
}

{
  const { api, storage } = boot({}, { skipInitialLoad: true });
  api.markComplete("mutation-before-hydration");
  const persisted = JSON.parse(storage.peek("lr-progress-v1"));
  assert.deepEqual(persisted.completed, ["mutation-before-hydration"],
    "Logical Reasoning public mutations must hydrate before committing their first write");
}


{
  const emptyRecord = "";
  const { api, storage, storageIssues } = boot({ "lr-progress-v1": emptyRecord });
  assert.equal(storage.peek("lr-progress-v1"), emptyRecord,
    "startup must preserve an existing empty progress record instead of treating it as absent");
  api.setGoal(19);
  assert.equal(storage.peek("lr-progress-v1"), emptyRecord,
    "mutations must not overwrite an existing empty record with defaults");
  const readIssue = storageIssues.find((issue) => issue.operation === "read");
  assert.ok(readIssue, "an empty existing record must be surfaced as unreadable");
  assert.equal(readIssue.retry(), false, "retry remains blocked until the record is repaired");
}


{
  const initial = JSON.stringify({
    completed: [], tests: [], attempts: [], rewardLedger: [], bookmarks: [],
    drafts: {}, goal: 10, goalByDay: {},
  });
  const { api, storage, storageIssues, setFailures } = boot(
    { "lr-progress-v1": initial },
    { ignoreWrite: true, skipInitialLoad: true },
  );
  api.setGoal(23);
  const writeIssue = storageIssues.find((issue) => issue.operation === "write");
  assert.ok(writeIssue, "a storage write that silently fails read-back verification must be surfaced");
  assert.equal(JSON.parse(storage.peek("lr-progress-v1")).goal, 10,
    "an unverified write must not be reported as durable");
  setFailures({ ignoreWrite: false });
  assert.equal(writeIssue.retry(), true, "the unverified latest state must remain retryable");
  assert.equal(JSON.parse(storage.peek("lr-progress-v1")).goal, 23,
    "retry must persist and verify the latest in-memory state");
}

{
  const initial = JSON.stringify({
    completed: ["lesson-a"], tests: [], attempts: [], rewardLedger: [],
    bookmarks: [], drafts: {}, goal: 10, goalByDay: {},
  });
  const sharedValues = new Map([["lr-progress-v1", initial]]);
  const currentTab = boot({}, { values: sharedValues });
  const staleTab = boot({}, { values: sharedValues });
  currentTab.api.setGoal(21);
  assert.equal(JSON.parse(currentTab.storage.peek("lr-progress-v1")).goal, 21);
  staleTab.api.setGoal(29);
  assert.equal(JSON.parse(staleTab.storage.peek("lr-progress-v1")).goal, 21,
    "a stale tab must not overwrite a newer saved progress record");
  assert.equal(staleTab.storageIssues.find((issue) => issue.operation === "conflict")?.owner, "Logical Reasoning",
    "the stale tab must surface a conflict warning");
  assert.equal(staleTab.api.useStore().goal, 29,
    "the stale tab must retain its unsaved in-memory state while the newer durable record stays intact");
}

{
  const initial = JSON.stringify({
    completed: ["lesson-a"], tests: [], attempts: [], rewardLedger: [],
    bookmarks: [], drafts: {}, goal: 10, goalByDay: {},
  });
  const sharedValues = new Map([["lr-progress-v1", initial]]);
  const currentTab = boot({}, { values: sharedValues });
  const otherTab = boot({}, { values: sharedValues });
  currentTab.api.setGoal(31);
  otherTab.emit("storage", { key: "lr-progress-v1" });
  assert.equal(otherTab.api.useStore().goal, 31,
    "a clean tab must refresh its baseline and state from another tab's storage event");
  otherTab.api.setGoal(32);
  assert.equal(JSON.parse(otherTab.storage.peek("lr-progress-v1")).goal, 32,
    "a tab refreshed by the storage event can safely write its next change");
  assert.equal(otherTab.storageIssues.some((issue) => issue.operation === "conflict"), false);
}

{
  const sharedValues = new Map();
  const tab = boot({}, { values: sharedValues, failRead: true });
  tab.api.setGoal(23);
  assert.equal(sharedValues.has("lr-progress-v1"), false,
    "mutations during a temporary storage-read outage must not write blindly");
  const readIssue = tab.storageIssues.find((issue) => issue.operation === "read");
  assert.ok(readIssue, "a temporary storage-read outage must be visible");
  tab.setFailures({ read: false });
  assert.equal(readIssue.retry(), true,
    "a safe re-read of an unchanged missing record should retry the newest pending state");
  assert.equal(JSON.parse(tab.storage.peek("lr-progress-v1")).goal, 23,
    "the newest in-memory state should survive a temporary read outage");
}

{
  const remote = JSON.stringify({
    completed: ["lesson-b"], tests: [], attempts: [], rewardLedger: [],
    bookmarks: [], drafts: {}, goal: 12, goalByDay: {},
  });
  const sharedValues = new Map([["lr-progress-v1", remote]]);
  const staleTab = boot({}, { values: sharedValues, failRead: true });
  staleTab.api.setGoal(23);
  const readIssue = staleTab.storageIssues.find((issue) => issue.operation === "read");
  assert.ok(readIssue);
  staleTab.setFailures({ read: false });
  assert.equal(readIssue.retry(), false,
    "a record that appeared while storage was unreadable must not be overwritten by pending state");
  assert.equal(staleTab.storage.peek("lr-progress-v1"), remote,
    "the remote record must remain byte-for-byte unchanged after the stale retry is blocked");
  assert.equal(staleTab.storageIssues.some((issue) => issue.operation === "read"), false);
  assert.equal(staleTab.storageIssues.some((issue) => issue.operation === "conflict"), true,
    "the blocked retry must be surfaced as a stale-record conflict");
  assert.equal(staleTab.api.useStore().goal, 23,
    "the user's in-memory changes must remain available in the blocked tab");
}

console.log("Logical Reasoning LSR-1 store integration: all checks passed.");
console.log("- Atomic test submission, idempotency, one-time pass record, topic/pathway mastery, and meaningful assessment gate verified.");
console.log("- Legacy and unknown progress-root fields survive writes and reset.");
