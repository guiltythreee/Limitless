import assert from "node:assert/strict";
import { getStorageHealthSnapshot, requestStorageRetry } from "../../../shared/studies/storage-health.ts";
import { STORAGE_KEY, markComplete } from "./store.ts";

const progressKey = STORAGE_KEY;
const values = new Map();
const setCalls = [];
let failProgressWrites = true;
const storage = {
  getItem(key) {
    return values.has(key) ? values.get(key) : null;
  },
  setItem(key, value) {
    setCalls.push(key);
    if (key === progressKey && failProgressWrites) throw new Error("quota exceeded");
    values.set(key, String(value));
  },
  removeItem(key) {
    values.delete(key);
  },
};
const handlers = new Map();
globalThis.localStorage = storage;
globalThis.window = {
  localStorage: storage,
  addEventListener(name, handler) {
    handlers.set(name, handler);
  },
  dispatchEvent(event) {
    handlers.get(event.type)?.(event);
    return true;
  },
};

markComplete("retry-after-quota");
assert.equal(getStorageHealthSnapshot().find((issue) => issue.key === progressKey)?.kind, "write",
  "a failed progress write must become visible");
failProgressWrites = false;
requestStorageRetry(progressKey);
assert.deepEqual(JSON.parse(values.get(progressKey)).completed, ["retry-after-quota"],
  "the shared retry action must persist the current in-memory state");
assert.equal(getStorageHealthSnapshot().some((issue) => issue.key === progressKey), false,
  "a successful retry must clear the warning");

const writesBeforeInvalidRecord = setCalls.filter((key) => key === progressKey).length;
values.set(progressKey, "{broken");
handlers.get("storage")?.({ key: progressKey });
assert.equal(getStorageHealthSnapshot().find((issue) => issue.key === progressKey)?.kind, "read",
  "an invalid record must produce a visible protected-read warning");
markComplete("must-not-overwrite-invalid-record");
assert.equal(values.get(progressKey), "{broken",
  "malformed saved progress must remain untouched");
assert.equal(setCalls.filter((key) => key === progressKey).length, writesBeforeInvalidRecord,
  "no canonical write may follow an invalid read");
console.log("Study progress storage recovery checks passed for Logical Reasoning.");
