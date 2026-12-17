import assert from "node:assert/strict";
import { STORAGE_KEY, markComplete, retrySave } from "./store.ts";
import { getStorageHealthSnapshot } from "../../../shared/studies/storage-health.ts";

const values = new Map([[STORAGE_KEY, "{broken"]]);
const setCalls = [];
let failProgressWrites = false;
const storage = {
  getItem(key) {
    return values.has(key) ? values.get(key) : null;
  },
  setItem(key, value) {
    setCalls.push(key);
    if (key === STORAGE_KEY && failProgressWrites) throw new Error("quota exceeded");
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

markComplete("must-not-overwrite-invalid-record");
assert.equal(values.get(STORAGE_KEY), "{broken", "malformed saved progress must remain untouched");
assert.equal(setCalls.filter((key) => key === STORAGE_KEY).length, 0, "no canonical write may follow an invalid read");
assert.equal(getStorageHealthSnapshot().find((issue) => issue.key === STORAGE_KEY)?.kind, "read",
  "the UI health store must expose the protected read failure");

storage.removeItem(STORAGE_KEY);
handlers.get("storage")?.({ key: STORAGE_KEY });
failProgressWrites = true;
markComplete("retry-after-quota");
assert.equal(getStorageHealthSnapshot().find((issue) => issue.key === STORAGE_KEY)?.kind, "write",
  "a failed progress write must become visible");

failProgressWrites = false;
assert.equal(retrySave(), true, "a failed write must be retryable after storage becomes available");
assert.deepEqual(JSON.parse(values.get(STORAGE_KEY)).completed, ["retry-after-quota"]);
assert.equal(getStorageHealthSnapshot().some((issue) => issue.key === STORAGE_KEY), false,
  "a successful retry must clear the warning");
console.log("Study progress storage recovery checks passed for Logical Reasoning.");
