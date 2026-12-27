import assert from "node:assert/strict";
import test from "node:test";
import { createDownloadsAdapterRegistry } from "./downloads-adapter-registry.mjs";

test("registers stable adapters and exposes only non-payload metadata", () => {
  const registry = createDownloadsAdapterRegistry();
  assert.deepEqual(registry.register({ id: "codeforces", section: "Codeforces", list: async () => [] }), {
    id: "codeforces", section: "Codeforces", removable: false,
  });
  assert.deepEqual(registry.list(), [{ id: "codeforces", section: "Codeforces", removable: false }]);
});

test("rejects malformed and duplicate adapters", () => {
  const registry = createDownloadsAdapterRegistry();
  assert.throws(() => registry.register({ id: "Bad ID", section: "Bad", list() {} }), /stable lowercase/);
  assert.throws(() => registry.register({ id: "missing-list", section: "Missing" }), /implement list/);
  const adapter = { id: "codeforces", section: "Codeforces", list: async () => [] };
  registry.register(adapter);
  assert.throws(() => registry.register(adapter), error => error.code === "downloads-adapter-already-registered");
});

test("isolates section failures and keeps successful adapter results", async () => {
  const registry = createDownloadsAdapterRegistry();
  registry.register({ id: "codeforces", section: "Codeforces", list: async () => [{ id: "codeforces:1", title: "A" }] });
  registry.register({ id: "lectern", section: "Lectern", list: async () => { throw new Error("IndexedDB blocked"); } });
  const result = await registry.listAll();
  assert.deepEqual(result.packages.map(item => ({ id: item.id, source: item.source, section: item.section })), [
    { id: "codeforces:1", source: "codeforces", section: "Codeforces" },
  ]);
  assert.deepEqual(result.errors, [{ section: "Lectern", message: "IndexedDB blocked" }]);
});

test("allows an owning adapter to classify an expected empty-store condition", async () => {
  const registry = createDownloadsAdapterRegistry();
  registry.register({
    id: "codeforces",
    section: "Codeforces",
    list: async () => { throw new Error("No saved Codeforces problem library was found."); },
    ignoreError: error => /No saved Codeforces problem library/.test(error.message),
  });
  assert.deepEqual(await registry.listAll(), { packages: [], errors: [] });
});

test("rejects malformed package records without hiding other valid records", async () => {
  const registry = createDownloadsAdapterRegistry();
  registry.register({
    id: "lectern",
    section: "Lectern",
    list: async () => [null, { title: "missing ID" }, { id: "lectern:book-1", title: "Local book" }],
  });
  const result = await registry.listAll();
  assert.equal(result.packages.length, 1);
  assert.equal(result.packages[0].source, "lectern");
  assert.equal(result.errors.length, 2);
});

test("delegates removal only to the owning adapter and only when the item allows it", async () => {
  const removed = [];
  const registry = createDownloadsAdapterRegistry();
  registry.register({
    id: "lectern",
    section: "Lectern",
    list: async () => [],
    remove: async item => removed.push(item.id),
  });
  await registry.remove({ id: "lectern:book-1", source: "lectern", canRemove: true });
  assert.deepEqual(removed, ["lectern:book-1"]);
  await assert.rejects(() => registry.remove({ id: "lectern:book-1", source: "lectern", canRemove: false }), /does not currently support/);
  await assert.rejects(() => registry.remove({ id: "unknown:1", source: "unknown", canRemove: true }), /owning section/);
});

test("keeps section isolation when an expected-error classifier itself throws", async () => {
  const registry = createDownloadsAdapterRegistry();
  registry.register({
    id: "broken",
    section: "Broken section",
    list: async () => { throw new Error("IndexedDB blocked"); },
    ignoreError: () => { throw new Error("classifier failed"); },
  });
  registry.register({
    id: "codeforces",
    section: "Codeforces",
    list: async () => [{ id: "codeforces:1", title: "A", canRemove: true }],
  });
  const result = await registry.listAll();
  assert.deepEqual(result.errors, [{ section: "Broken section", message: "classifier failed" }]);
  assert.equal(result.packages.length, 1);
  assert.equal(result.packages[0].canRemove, false, "removal is unavailable without an owning remove handler");
});

test("does not advertise removal when the owner has no remove handler", async () => {
  const registry = createDownloadsAdapterRegistry();
  registry.register({
    id: "lectern",
    section: "Lectern",
    list: async () => [{ id: "lectern:book-1", canRemove: true }],
  });
  const result = await registry.listAll();
  assert.equal(result.packages[0].canRemove, false);
  await assert.rejects(() => registry.remove(result.packages[0]), /does not currently support/);
});

test("isolates a stalled adapter behind its own bounded inventory deadline", async () => {
  const registry = createDownloadsAdapterRegistry();
  registry.register({
    id: "stalled",
    section: "Stalled section",
    timeoutMs: 10,
    list: () => new Promise(() => {}),
  });
  registry.register({
    id: "codeforces",
    section: "Codeforces",
    list: async () => [{ id: "codeforces:1", title: "Saved problem" }],
  });

  const result = await registry.listAll();
  assert.deepEqual(result.packages.map(item => item.id), ["codeforces:1"]);
  assert.deepEqual(result.errors, [{
    section: "Stalled section",
    message: "Offline inventory check timed out after 10 ms.",
  }]);
});

test("isolates synchronous adapter failures instead of rejecting the whole inventory", async () => {
  const registry = createDownloadsAdapterRegistry();
  registry.register({
    id: "broken",
    section: "Broken section",
    list: () => { throw new Error("storage access denied"); },
  });
  registry.register({
    id: "math-trainer",
    section: "Math Trainer",
    list: async () => [{ id: "math-trainer:app", title: "Offline app" }],
  });

  const result = await registry.listAll();
  assert.deepEqual(result.packages.map(item => item.id), ["math-trainer:app"]);
  assert.deepEqual(result.errors, [{ section: "Broken section", message: "storage access denied" }]);
});

test("validates optional adapter inventory deadlines", () => {
  const registry = createDownloadsAdapterRegistry();
  assert.throws(() => registry.register({
    id: "invalid-timeout",
    section: "Invalid timeout",
    timeoutMs: 0,
    list: async () => [],
  }), /timeoutMs must be an integer/);
  assert.throws(() => registry.register({
    id: "fractional-timeout",
    section: "Fractional timeout",
    timeoutMs: 1.5,
    list: async () => [],
  }), /timeoutMs must be an integer/);
});
