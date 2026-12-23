import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import { createResourcePackageAdapter } from "./resource-package-adapter.mjs";
import { createOfflineCapabilityRegistry, createOfflineManager } from "./capability-registry.mjs";

const encoder = new TextEncoder();
const digest = bytes => createHash("sha256").update(bytes).digest("hex");
const payloads = new Map([
  ["https://cdn.example.test/statement.json", encoder.encode('{"title":"Offline"}')],
  ["https://cdn.example.test/sample.txt", encoder.encode("sample input")],
]);

function makeStorage(initial = null) {
  let active = initial;
  const stages = new Map();
  let sequence = 0;
  return {
    stages,
    get active() { return active; },
    async getInstalled() { return active; },
    async createStage({ capabilityId, version }) {
      const stage = { id: "stage-" + (++sequence), capabilityId, version, resources: new Map() };
      stages.set(stage.id, stage);
      return stage;
    },
    async writeStage({ stage, path, bytes }) { stage.resources.set(path, new Uint8Array(bytes)); },
    async readStage({ stageId, path }) { return stages.get(stageId)?.resources.get(path) ?? null; },
    async activateStage({ capabilityId, stageId, version, previous }) {
      const stage = stages.get(stageId);
      if (!stage) throw new Error("missing stage");
      active = { capabilityId, version, stageId, previous };
      return active;
    },
    async rollbackStage({ previous }) { active = previous ?? null; },
    async discardStage({ stage }) { stages.delete(stage.id); },
    async removeInstalled() { active = null; },
  };
}

function manifest(version = "4") {
  return {
    version,
    resources: [...payloads].map(([url, bytes], index) => ({
      path: index === 0 ? "content/statement.json" : "samples/input.txt",
      url,
      sha256: digest(bytes),
      bytes: bytes.byteLength,
    })),
  };
}

function makeAdapter({ storage = makeStorage(), fetchResource, getManifest = async () => manifest(), limits } = {}) {
  const adapter = createResourcePackageAdapter({
    storage,
    getManifest,
    fetchResource: fetchResource ?? (async url => ({ ok: true, body: new ReadableStream({ start(controller) { controller.enqueue(payloads.get(url)); controller.close(); } }) })),
    limits,
  });
  return { adapter, storage };
}

test("downloads, verifies and stages every manifest resource with aggregate progress", async () => {
  const { adapter, storage } = makeAdapter();
  const progress = [];
  const candidate = await adapter.install({ descriptor: { id: "course", version: "4" }, onProgress: value => progress.push(value) });
  assert.equal(candidate.resourceCount, 2);
  assert.equal(candidate.totalBytes, [...payloads.values()].reduce((sum, bytes) => sum + bytes.byteLength, 0));
  assert.equal(await adapter.verify({ candidate }), true);
  assert.equal(progress.at(-1).completedResources, 2);
  assert.equal(storage.active, null);
});

test("rejects digest mismatch and discards incomplete staging data", async () => {
  const storage = makeStorage();
  const { adapter } = makeAdapter({ storage, getManifest: async () => {
    const value = manifest();
    value.resources[0].sha256 = "0".repeat(64);
    return value;
  } });
  await assert.rejects(() => adapter.install({ descriptor: { id: "course", version: "4" } }), error => error.code === "resource-integrity-failed");
  assert.equal(storage.stages.size, 0);
});

test("rejects unsafe paths, duplicate paths, wrong versions and oversized packages", async () => {
  const cases = [
    { ...manifest(), resources: [{ ...manifest().resources[0], path: "../escape" }] },
    { ...manifest(), resources: [manifest().resources[0], { ...manifest().resources[1], path: manifest().resources[0].path }] },
    { ...manifest("3") },
  ];
  for (const value of cases) {
    const { adapter } = makeAdapter({ getManifest: async () => value });
    await assert.rejects(() => adapter.install({ descriptor: { id: "course", version: "4" } }));
  }
  const { adapter } = makeAdapter({ limits: { maxPackageBytes: 2 } });
  await assert.rejects(() => adapter.install({ descriptor: { id: "course", version: "4" } }), error => error.code === "package-size-limit");
});

test("rejects downloaded size mismatch and failed HTTP responses", async () => {
  const { adapter: short } = makeAdapter({ fetchResource: async () => ({ ok: true, body: new ReadableStream({ start(controller) { controller.enqueue(new Uint8Array(1)); controller.close(); } }) }) });
  await assert.rejects(() => short.install({ descriptor: { id: "course", version: "4" } }), error => error.code === "resource-size-mismatch");
  const { adapter: failed } = makeAdapter({ fetchResource: async () => ({ ok: false }) });
  await assert.rejects(() => failed.install({ descriptor: { id: "course", version: "4" } }), error => error.code === "resource-download-failed");
});

test("integrates with the shared manager and preserves feature storage ownership", async () => {
  const { adapter, storage } = makeAdapter();
  const registry = createOfflineCapabilityRegistry();
  registry.register({ id: "course", version: "4", title: "Course pack", capabilities: ["read"] }, adapter);
  const manager = createOfflineManager(registry);
  const result = await manager.install("course");
  assert.equal(result.state, "available");
  assert.equal(storage.active.version, "4");
  assert.equal((await manager.remove("course")).state, "not-installed");
  assert.equal(storage.active, null);
});

test("cancellation before download leaves no staging record", async () => {
  const { adapter, storage } = makeAdapter();
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(() => adapter.install({ descriptor: { id: "course", version: "4" }, signal: controller.signal }), error => error.code === "install-aborted");
  assert.equal(storage.stages.size, 0);
});

test("streaming downloads stop when the server exceeds the declared resource size", async () => {
  let cancelled = false;
  const { adapter } = makeAdapter({
    fetchResource: async () => ({
      ok: true,
      body: new ReadableStream({
        start(controller) {
          controller.enqueue(new Uint8Array(32));
          controller.enqueue(new Uint8Array(32));
        },
        cancel() { cancelled = true; },
      }),
    }),
  });
  await assert.rejects(
    () => adapter.install({ descriptor: { id: "course", version: "4" } }),
    error => error.code === "resource-size-limit"
  );
  assert.equal(cancelled, true);
});

test("rejects non-HTTPS resource URLs and URLs containing credentials", async () => {
  for (const url of ["http://cdn.example.test/a", "https://user:pass@cdn.example.test/a", "/relative/path"]) {
    const value = { version: "4", resources: [{ ...manifest().resources[0], url }] };
    const { adapter } = makeAdapter({ getManifest: async () => value });
    await assert.rejects(
      () => adapter.install({ descriptor: { id: "course", version: "4" } }),
      error => error.code === "invalid-resource-url"
    );
  }
});
