import assert from "node:assert/strict";
import { getStorageHealthSnapshot } from "../../../shared/studies/storage-health.ts";

function installStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  const setCalls = [];
  let failProgressWrites = false;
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
  return {
    values,
    setCalls,
    handlers,
    storage,
    failWrites(value) { failProgressWrites = value; },
  };
}

let progressKey = "";
const retryEnv = installStorage();
const retryModule = await import("./store.ts?storage-retry");
progressKey = retryModule.STORAGE_KEY;
retryEnv.failWrites(true);
retryModule.markComplete("retry-after-quota");
assert.equal(getStorageHealthSnapshot().find((issue) => issue.key === progressKey)?.kind, "write",
  "a failed progress write must become visible");
retryEnv.failWrites(false);
assert.equal(retryModule.retrySave(), true, "a failed write must be retryable after storage becomes available");
assert.deepEqual(JSON.parse(retryEnv.values.get(progressKey)).completed, ["retry-after-quota"]);
assert.equal(getStorageHealthSnapshot().some((issue) => issue.key === progressKey), false,
  "a successful retry must clear the warning");

const malformedEnv = installStorage({ [progressKey]: "{broken" });
const malformedModule = await import("./store.ts?storage-invalid");
malformedModule.markComplete("must-not-overwrite-invalid-record");
assert.equal(malformedEnv.values.get(progressKey), "{broken",
  "malformed saved progress must remain untouched");
assert.equal(malformedEnv.setCalls.filter((key) => key === progressKey).length, 0,
  "no canonical write may follow an invalid read");
assert.equal(getStorageHealthSnapshot().find((issue) => issue.key === progressKey)?.kind, "read",
  "the UI health store must expose the protected read failure");
console.log("Study progress storage recovery checks passed for Logical Reasoning.");
