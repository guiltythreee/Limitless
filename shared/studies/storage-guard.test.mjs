import assert from "node:assert/strict";
import { createStorageGuard } from "./storage-guard.ts";
import {
  getStorageHealthSnapshot,
  reportStorageSuccess,
} from "./storage-health.ts";

function fakeStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  let failReads = false;
  let failWrites = false;
  let ignoreWrites = false;
  return {
    getItem(key) {
      if (failReads) throw new Error("storage blocked");
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      if (failWrites) throw new Error("quota exceeded");
      if (!ignoreWrites) values.set(key, String(value));
    },
    values,
    setFailReads(value) { failReads = value; },
    setFailWrites(value) { failWrites = value; },
    setIgnoreWrites(value) { ignoreWrites = value; },
  };
}

const key = "limitless.test.progress.v1";
const storage = fakeStorage();
const guard = createStorageGuard(key);
assert.deepEqual(guard.read(storage), { status: "missing", raw: null, preserve: false });
assert.equal(guard.canWrite(), true);
assert.equal(guard.isMissing(), true);
assert.equal(guard.write(storage, '{"completed":["a"]}'), true);
assert.equal(guard.canWrite(), true);
assert.equal(storage.getItem(key), '{"completed":["a"]}');
assert.deepEqual(getStorageHealthSnapshot(), []);

const verifyStorage = fakeStorage();
const verifyGuard = createStorageGuard(key);
assert.equal(verifyGuard.read(verifyStorage).status, "missing");
verifyStorage.setIgnoreWrites(true);
assert.equal(verifyGuard.write(verifyStorage, '{"completed":["not-really-written"]}'), false,
  "a successful setItem call must still be verified by reading the record back");
assert.equal(verifyGuard.canWrite(), false);
assert.equal(getStorageHealthSnapshot().find((issue) => issue.key === key)?.kind, "write");
verifyStorage.setIgnoreWrites(false);
assert.equal(verifyGuard.write(verifyStorage, '{"completed":["not-really-written"]}'), true,
  "a write that verifies on retry must clear the dirty state");
assert.equal(verifyStorage.getItem(key), '{"completed":["not-really-written"]}');

const conflictStorage = fakeStorage({ [key]: '{"completed":["old"]}' });
const conflictGuard = createStorageGuard(key);
assert.deepEqual(conflictGuard.read(conflictStorage), {
  status: "available",
  raw: '{"completed":["old"]}',
  preserve: false,
});
conflictStorage.setItem(key, '{"completed":["new"]}');
assert.equal(conflictGuard.write(conflictStorage, '{"completed":["stale"]}'), false);
assert.equal(conflictStorage.getItem(key), '{"completed":["new"]}');
assert.deepEqual(conflictGuard.read(conflictStorage), { status: "conflict" },
  "a detected conflict must keep the stale tab's unsaved state protected");
assert.equal(getStorageHealthSnapshot().find((issue) => issue.key === key)?.kind, "conflict");

const dirtyConflictStorage = fakeStorage();
const dirtyConflictGuard = createStorageGuard(key);
assert.equal(dirtyConflictGuard.read(dirtyConflictStorage).status, "missing");
dirtyConflictStorage.setFailWrites(true);
assert.equal(dirtyConflictGuard.write(dirtyConflictStorage, '{"completed":["unsaved"]}'), false);
dirtyConflictStorage.setFailWrites(false);
dirtyConflictStorage.setItem(key, '{"completed":["from-another-tab"]}');
assert.deepEqual(dirtyConflictGuard.read(dirtyConflictStorage), { status: "conflict" });
assert.equal(dirtyConflictStorage.getItem(key), '{"completed":["from-another-tab"]}');
assert.equal(getStorageHealthSnapshot().find((issue) => issue.key === key)?.kind, "conflict");

const retryStorage = fakeStorage();
const retryGuard = createStorageGuard(key);
assert.equal(retryGuard.read(retryStorage).status, "missing");
retryStorage.setFailWrites(true);
assert.equal(retryGuard.write(retryStorage, '{"completed":["retry"]}'), false);
assert.equal(retryGuard.canWrite(), false, "a failed write must mark the in-memory state dirty");
assert.equal(getStorageHealthSnapshot().find((issue) => issue.key === key)?.kind, "write");
retryStorage.setFailWrites(false);
assert.equal(retryGuard.write(retryStorage, '{"completed":["retry"]}'), true);
assert.equal(retryGuard.canWrite(), true, "a successful retry must clear the dirty state");
assert.equal(retryStorage.getItem(key), '{"completed":["retry"]}');
assert.equal(getStorageHealthSnapshot().some((issue) => issue.key === key), false);

const blockedStorage = fakeStorage({ [key]: "{broken" });
const blockedGuard = createStorageGuard(key);
assert.equal(blockedGuard.read(blockedStorage).status, "available");
blockedGuard.blockWrites("read");
assert.equal(blockedGuard.canWrite(), false);
assert.equal(blockedGuard.write(blockedStorage, '{"completed":[]}'), false);
assert.equal(blockedStorage.getItem(key), "{broken");
assert.equal(getStorageHealthSnapshot().find((issue) => issue.key === key)?.kind, "read");

const unavailableGuard = createStorageGuard(key);
blockedStorage.setFailReads(true);
assert.deepEqual(unavailableGuard.read(blockedStorage), { status: "unavailable" });
assert.equal(getStorageHealthSnapshot().find((issue) => issue.key === key)?.kind, "read");

reportStorageSuccess(key);
assert.equal(getStorageHealthSnapshot().some((issue) => issue.key === key), false);
console.log("Study storage guard checks passed.");
