import assert from "node:assert/strict";
import test from "node:test";
import {
  getStorageHealthIssues,
  reportStorageFailure,
  reportStorageRecovered,
} from "./health.ts";

const unique = (label) => `storage-health-contract-test:${label}:${process.pid}:${Date.now()}:${Math.random()}`;

test("deduplicates the same owner/key/operation and refreshes its retry callback", () => {
  const owner = unique("dedupe");
  const key = "progress-v1";
  const firstRetry = () => true;
  const latestRetry = async () => true;

  reportStorageFailure({ owner, key, operation: "write", error: new Error("quota"), retry: firstRetry });
  reportStorageFailure({ owner, key, operation: "write", error: new Error("quota again"), retry: latestRetry });

  const matches = getStorageHealthIssues().filter((issue) =>
    issue.owner === owner && issue.key === key && issue.operation === "write"
  );
  assert.equal(matches.length, 1, "repeated failures for one storage operation occupy one issue");
  assert.equal(matches[0].retry, latestRetry, "the most recently supplied retry callback is retained");
  assert.match(matches[0].message, /could not be saved/i);
  reportStorageRecovered(owner, key, "write");
  assert.equal(getStorageHealthIssues().some((issue) => issue.owner === owner && issue.key === key), false);
});

test("keeps different owners, keys, and operations isolated during recovery", () => {
  const owner = unique("isolation");
  const otherOwner = unique("other-owner");
  const key = "library-v2";
  reportStorageFailure({ owner, key, operation: "read" });
  reportStorageFailure({ owner: otherOwner, key, operation: "read" });
  reportStorageFailure({ owner, key: "settings-v1", operation: "read" });
  reportStorageFailure({ owner, key, operation: "write" });

  reportStorageRecovered(owner, key, "read");

  const remaining = getStorageHealthIssues().filter((issue) =>
    issue.owner === owner || issue.owner === otherOwner
  );
  assert.equal(remaining.some((issue) => issue.owner === owner && issue.key === key && issue.operation === "read"), false);
  assert.equal(remaining.some((issue) => issue.owner === otherOwner && issue.key === key && issue.operation === "read"), true);
  assert.equal(remaining.some((issue) => issue.owner === owner && issue.key === "settings-v1" && issue.operation === "read"), true);
  assert.equal(remaining.some((issue) => issue.owner === owner && issue.key === key && issue.operation === "write"), true);

  reportStorageRecovered(otherOwner, key, "read");
  reportStorageRecovered(owner, "settings-v1", "read");
  reportStorageRecovered(owner, key, "write");
});

test("publishes a snapshot after failure and recovery when a browser event target exists", () => {
  const owner = unique("events");
  const key = "attempts-v1";
  const previousWindow = globalThis.window;
  const events = [];
  globalThis.window = {
    CustomEvent: class CustomEvent {
      constructor(type, init) { this.type = type; this.detail = init?.detail; }
    },
    dispatchEvent(event) { events.push(event); return true; },
  };

  try {
    reportStorageFailure({ owner, key, operation: "conflict" });
    assert.equal(events.length, 1);
    assert.equal(events[0].type, "limitless:storage-health-changed");
    assert.ok(events[0].detail.some((issue) => issue.owner === owner && issue.key === key && issue.operation === "conflict"));

    reportStorageRecovered(owner, key, "conflict");
    assert.equal(events.length, 2);
    assert.equal(events[1].detail.some((issue) => issue.owner === owner && issue.key === key && issue.operation === "conflict"), false);
  } finally {
    if (previousWindow === undefined) delete globalThis.window;
    else globalThis.window = previousWindow;
    reportStorageRecovered(owner, key, "conflict");
  }
});

test("remains safe in a non-browser environment", () => {
  const owner = unique("server");
  const key = "server-render-v1";
  const previousWindow = globalThis.window;
  try {
    delete globalThis.window;
    assert.doesNotThrow(() => reportStorageFailure({ owner, key, operation: "serialize" }));
    assert.ok(getStorageHealthIssues().some((issue) => issue.owner === owner && issue.key === key));
  } finally {
    if (previousWindow !== undefined) globalThis.window = previousWindow;
    reportStorageRecovered(owner, key, "serialize");
  }
});
