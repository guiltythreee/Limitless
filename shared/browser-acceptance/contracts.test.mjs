import assert from "node:assert/strict";
import test from "node:test";
import {
  assertCacheAssetClosure,
  assertPreviousCachePreserved,
  assertSnapshotUnchanged,
  createLatestOperationGate,
} from "./contracts.mjs";

function memoryCacheStorage() {
  const stores = new Map();
  return {
    async keys() { return [...stores.keys()]; },
    async open(name) {
      if (!stores.has(name)) stores.set(name, new Map());
      const values = stores.get(name);
      return {
        async match(path) { return values.get(path) ?? null; },
        async put(path, value) { values.set(path, value); },
      };
    },
    async delete(name) { return stores.delete(name); },
  };
}

test("offline cache closure detects missing assets", async () => {
  const storage = await memoryCacheStorage();
  const cache = await storage.open("app-v2");
  await cache.put("/index.html", { body: "shell" });
  assert.deepEqual(await assertCacheAssetClosure(cache, ["/index.html"]), { checked: 1, missing: [] });
  await assert.rejects(
    () => assertCacheAssetClosure(cache, ["/index.html", "/runtime.mjs"]),
    /missing required assets/
  );
});

test("failed versioned update preserves the last-known-good cache", async () => {
  const storage = await memoryCacheStorage();
  const previous = await storage.open("app-v2");
  await previous.put("/index.html", { body: "known good" });
  await storage.open("app-v3");
  await storage.delete("app-v3");
  assert.equal(await assertPreviousCachePreserved({
    cacheStorage: storage,
    previousCacheName: "app-v2",
    failedCacheName: "app-v3",
    sentinelPath: "/index.html",
  }), true);
});

test("cache rollback contract rejects deletion of the previous cache", async () => {
  const storage = await memoryCacheStorage();
  await storage.open("app-v2");
  await storage.open("app-v3");
  await storage.delete("app-v2");
  await storage.delete("app-v3");
  await assert.rejects(
    () => assertPreviousCachePreserved({
      cacheStorage: storage,
      previousCacheName: "app-v2",
      failedCacheName: "app-v3",
      sentinelPath: "/index.html",
    }),
    /last-known-good cache/
  );
});

test("quota and failed restore contracts preserve the complete durable snapshot", () => {
  const before = {
    books: [{ id: "a" }, { id: "b" }],
    annotations: [{ id: "note-a", bookId: "a" }],
    attachments: [{ id: "attachment-a", annotationId: "note-a" }],
  };
  const afterRejectedWrite = structuredClone(before);
  assert.equal(assertSnapshotUnchanged(before, afterRejectedWrite, "library"), true);
  afterRejectedWrite.books.pop();
  assert.throws(() => assertSnapshotUnchanged(before, afterRejectedWrite, "library"), /changed after a rejected operation/);
});

test("latest-operation gate rejects stale asynchronous completions", async () => {
  const gate = createLatestOperationGate();
  let resolveOld;
  const oldRead = new Promise(resolve => { resolveOld = resolve; });
  const oldTicket = gate.begin();
  const newTicket = gate.begin();
  assert.equal(gate.isCurrent(oldTicket), false);
  assert.equal(gate.isCurrent(newTicket), true);
  resolveOld("old result");
  assert.equal(await oldRead, "old result");
  assert.equal(gate.isCurrent(oldTicket), false, "a late completion cannot become current again");
  gate.invalidate();
  assert.equal(gate.isCurrent(newTicket), false);
});
