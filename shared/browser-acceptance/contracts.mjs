import assert from "node:assert/strict";

/**
 * Assert that every required application asset is present in an offline cache.
 * Accepts the Cache API interface so the same contract works in Node fakes and
 * real-browser Playwright acceptance runs.
 */
export async function assertCacheAssetClosure(cache, paths, label = "offline cache") {
  assert.ok(cache && typeof cache.match === "function", label + " must expose Cache.match()");
  assert.ok(Array.isArray(paths), "expected asset paths must be an array");
  const missing = [];
  for (const path of paths) {
    if (typeof path !== "string" || !path.startsWith("/")) {
      throw new TypeError("offline cache asset paths must be absolute same-origin paths");
    }
    if (!await cache.match(path)) missing.push(path);
  }
  assert.deepEqual(missing, [], label + " is missing required assets");
  return { checked: paths.length, missing };
}

/**
 * A failed versioned app-shell install must not remove the last-known-good
 * cache. The caller supplies the sentinel path that proves the old cache is
 * still usable and the failed cache name that should have been rolled back.
 */
export async function assertPreviousCachePreserved({
  cacheStorage,
  previousCacheName,
  failedCacheName,
  sentinelPath,
}) {
  assert.ok(cacheStorage && typeof cacheStorage.keys === "function" && typeof cacheStorage.open === "function",
    "CacheStorage adapter is required");
  for (const [name, value] of Object.entries({ previousCacheName, failedCacheName, sentinelPath })) {
    if (typeof value !== "string" || !value) throw new TypeError(name + " must be a non-empty string");
  }
  const names = await cacheStorage.keys();
  assert.ok(names.includes(previousCacheName), "failed update removed the last-known-good cache");
  assert.ok(!names.includes(failedCacheName), "failed update left its incomplete cache installed");
  const previous = await cacheStorage.open(previousCacheName);
  assert.ok(await previous.match(sentinelPath), "last-known-good cache lost its sentinel asset");
  return true;
}

/** Assert that a rejected write/restore did not mutate the durable snapshot. */
export function assertSnapshotUnchanged(before, after, label = "durable state") {
  assert.deepStrictEqual(after, before, label + " changed after a rejected operation");
  return true;
}

/**
 * Small latest-operation-wins gate for UI adapters that perform asynchronous
 * reads. A stale completion may finish, but must not commit its result.
 */
export function createLatestOperationGate() {
  let generation = 0;
  return {
    begin() {
      generation += 1;
      return generation;
    },
    isCurrent(ticket) {
      return Number.isSafeInteger(ticket) && ticket === generation;
    },
    invalidate() {
      generation += 1;
    },
  };
}
