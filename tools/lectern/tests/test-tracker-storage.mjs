import assert from "node:assert/strict";
import { assertSnapshotUnchanged } from "../../../shared/browser-acceptance/contracts.mjs";
import {
  readJsonState,
  writeJsonState,
  deleteBookWithState,
} from "../tracker-storage.mjs";

function makeStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {
    values,
    failReads: false,
    failWrites: false,
    getItem(key) {
      if (this.failReads) throw new Error("read blocked");
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      if (this.failWrites) throw new Error("quota exceeded");
      values.set(key, String(value));
    },
    removeItem(key) {
      if (this.failWrites) throw new Error("quota exceeded");
      values.delete(key);
    },
  };
}

const key = "limitless.bookTracker.v1";
const previous = { books: [{ id: "a" }, { id: "b" }], done: { a: { p1: 1 }, b: { p2: 1 } } };
const next = { books: [{ id: "b" }], done: { b: { p2: 1 } } };
const parse = raw => JSON.parse(raw);
const empty = () => ({ books: [], done: {} });

// A malformed or unreadable record blocks ordinary writes; it is never replaced
// with an empty state just because the UI booted with a fallback.
{
  const storage = makeStorage({ [key]: "{broken json" });
  const loaded = readJsonState(storage, key, parse, empty);
  assert.equal(loaded.blocked, true);
  assert.deepEqual(loaded.state, empty());
  assert.equal(writeJsonState(storage, key, empty(), { blocked: true }).ok, false);
  assert.equal(storage.getItem(key), "{broken json");
}

// Valid JSON with an invalid schema is also corruption; it must not be
// sanitized into an empty library and then written over the original record.
{
  const storage = makeStorage({ [key]: JSON.stringify({ unrelated: true }) });
  const parseStoredState = raw => {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.books)) {
      throw new Error("invalid stored shape");
    }
    return parsed;
  };
  const loaded = readJsonState(storage, key, parseStoredState, empty);
  assert.equal(loaded.blocked, true);
  assert.equal(storage.getItem(key), JSON.stringify({ unrelated: true }));
}

// A blocked storage read is also fail-closed; import cannot overwrite data
// while the browser refuses to expose the existing record.
{
  const storage = makeStorage({ [key]: JSON.stringify(previous) });
  storage.failReads = true;
  const loaded = readJsonState(storage, key, parse, empty);
  assert.equal(loaded.blocked, true);
  assert.equal(writeJsonState(storage, key, previous, {
    blocked: true,
    allowUnreadableReplacement: true,
  }).ok, false);
}

// A failed read-back restores the exact previous bytes instead of leaving an
// unverified partial write as the active state.
{
  const originalRaw = JSON.stringify(previous);
  const storage = makeStorage({ [key]: originalRaw });
  let reads = 0;
  const getItem = storage.getItem.bind(storage);
  storage.getItem = function (name) {
    reads += name === key ? 1 : 0;
    if (name === key && reads === 2) return "mismatched concurrent value";
    return getItem(name);
  };
  const saved = writeJsonState(storage, key, next);
  assert.equal(saved.ok, false);
  assert.equal(saved.rollbackSucceeded, true);
  assert.equal(storage.values.get(key), originalRaw);
}

// An explicit backup import can replace a corrupt record only after preserving
// the exact original bytes in a local recovery key.
{
  const storage = makeStorage({ [key]: "{broken json" });
  const loaded = readJsonState(storage, key, parse, empty);
  const saved = writeJsonState(storage, key, previous, {
    blocked: loaded.blocked,
    allowUnreadableReplacement: true,
  });
  assert.equal(saved.ok, true);
  assert.equal(storage.getItem(key + ".recovery"), "{broken json");
  assert.deepEqual(JSON.parse(storage.getItem(key)), previous);
}

// A successful IndexedDB deletion commits the matching reduced local state.
{
  const storage = makeStorage({ [key]: JSON.stringify(previous) });
  let deleted = null;
  const result = await deleteBookWithState({
    store: { async deleteBook(id) { deleted = id; } },
    storage, key, currentState: previous, nextState: next, bookId: "a",
  });
  assert.equal(result.ok, true);
  assert.equal(deleted, "a");
  assert.deepEqual(JSON.parse(storage.getItem(key)), next);
}

// If IndexedDB rejects, the exact prior progress record is restored and the
// caller keeps the original in-memory state.
{
  const originalRaw = JSON.stringify(previous);
  const storage = makeStorage({ [key]: originalRaw });
  const result = await deleteBookWithState({
    store: { async deleteBook() { throw new Error("transaction aborted"); } },
    storage, key, currentState: previous, nextState: next, bookId: "a",
  });
  assert.equal(result.ok, false);
  assert.equal(result.reason, "indexeddb-delete-failed");
  assert.equal(result.rollbackSucceeded, true);
  assert.equal(storage.getItem(key), originalRaw);
  assertSnapshotUnchanged(previous, JSON.parse(storage.getItem(key)), "progress after IndexedDB transaction failure");
  assert.equal(result.state, previous);
}

// If localStorage cannot commit, the IndexedDB delete is never attempted.
{
  const storage = makeStorage({ [key]: JSON.stringify(previous) });
  storage.failWrites = true;
  let called = false;
  const result = await deleteBookWithState({
    store: { async deleteBook() { called = true; } },
    storage, key, currentState: previous, nextState: next, bookId: "a",
  });
  assert.equal(result.ok, false);
  assert.equal(result.rollbackSucceeded, true, "a rejected quota write must leave the already-persisted prior value intact");
  assert.equal(called, false);
  assertSnapshotUnchanged(previous, JSON.parse(storage.getItem(key)), "progress after quota rejection");
  assert.equal(result.state, previous);
}

// Missing IndexedDB blocks deletion instead of silently removing the book entry.
{
  const storage = makeStorage({ [key]: JSON.stringify(previous) });
  const result = await deleteBookWithState({
    store: null, storage, key, currentState: previous, nextState: next, bookId: "a",
  });
  assert.equal(result.ok, false);
  assert.equal(result.reason, "indexeddb-unavailable");
  assert.equal(storage.getItem(key), JSON.stringify(previous));
}

console.log("tracker storage: all tests passed");
