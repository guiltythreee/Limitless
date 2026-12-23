import assert from "node:assert/strict";
import test from "node:test";
import {
  createOfflineCapabilityRegistry,
  createOfflineManager,
} from "./capability-registry.mjs";

function memoryAdapter(initial = null) {
  let active = initial;
  let staged = null;
  let failVerification = false;
  let failActivation = false;
  return {
    get active() { return active; },
    set active(value) { active = value; },
    set failVerification(value) { failVerification = value; },
    set failActivation(value) { failActivation = value; },
    async getInstalled() { return active; },
    async install({ descriptor, onProgress }) {
      onProgress({ loaded: 1, total: 1 });
      staged = { version: descriptor.version, token: "candidate" };
      return staged;
    },
    async verify() { return !failVerification; },
    async activate({ candidate }) {
      if (failActivation) throw new Error("activation rejected");
      active = candidate;
      return active;
    },
    async rollback({ previous }) { active = previous; staged = null; },
    async remove() { active = null; },
  };
}

function setup({ descriptor, adapter } = {}) {
  const registry = createOfflineCapabilityRegistry();
  const actualDescriptor = descriptor ?? {
    id: "maths-trainer",
    version: "2",
    title: "Maths Trainer",
    capabilities: ["read", "practice"],
  };
  const actualAdapter = adapter ?? memoryAdapter();
  registry.register(actualDescriptor, actualAdapter);
  return { registry, adapter: actualAdapter, manager: createOfflineManager(registry) };
}

test("registry validates descriptors and rejects duplicate registrations", () => {
  const registry = createOfflineCapabilityRegistry();
  const adapter = memoryAdapter();
  assert.throws(() => registry.register({ id: "Bad ID", version: "1", title: "Bad" }, adapter), /stable identifier/);
  registry.register({ id: "course-a", version: "1", title: "Course A" }, adapter);
  assert.throws(() => registry.register({ id: "course-a", version: "2", title: "Course A" }, adapter), /already registered/);
  assert.equal(registry.list()[0].optional, true);
});

test("install stages, verifies and activates the requested version", async () => {
  const { manager, adapter } = setup();
  assert.equal(await manager.install("maths-trainer").then(value => value.state), "available");
  assert.equal(adapter.active.version, "2");
  assert.deepEqual(manager.getStatus("maths-trainer").installedVersion, "2");
});

test("failed verification rolls back and preserves the previous installed version", async () => {
  const previous = { version: "1", token: "previous" };
  const adapter = memoryAdapter(previous);
  adapter.failVerification = true;
  const { manager } = setup({ adapter });
  await assert.rejects(() => manager.install("maths-trainer"), error => error.code === "verification-failed");
  assert.equal(adapter.active, previous);
  assert.equal(manager.getStatus("maths-trainer").installedVersion, "1");
  assert.equal(manager.getStatus("maths-trainer").state, "error");
});

test("failed activation rolls back the previous version", async () => {
  const previous = { version: "1", token: "previous" };
  const adapter = memoryAdapter(previous);
  adapter.failActivation = true;
  const { manager } = setup({ adapter });
  await assert.rejects(() => manager.install("maths-trainer"), /activation rejected/);
  assert.equal(adapter.active, previous);
});

test("dependencies must be installed at their registered versions", async () => {
  const registry = createOfflineCapabilityRegistry();
  registry.register({ id: "shared-runtime", version: "3", title: "Shared runtime" }, memoryAdapter({ version: "2" }));
  registry.register({
    id: "course-b",
    version: "1",
    title: "Course B",
    dependencies: ["shared-runtime"],
  }, memoryAdapter());
  const manager = createOfflineManager(registry);
  await assert.rejects(() => manager.install("course-b"), error => error.code === "dependency-not-installed");
});

test("concurrent install/remove operations are rejected rather than racing", async () => {
  const { manager, adapter } = setup();
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  const originalInstall = adapter.install;
  adapter.install = async args => { await gate; return originalInstall(args); };
  const first = manager.install("maths-trainer");
  await Promise.resolve();
  await assert.rejects(() => manager.remove("maths-trainer"), error => error.code === "operation-in-progress");
  release();
  await first;
});

test("remove delegates storage ownership to the feature adapter", async () => {
  const { manager, adapter } = setup({ adapter: memoryAdapter({ version: "2" }) });
  assert.equal((await manager.remove("maths-trainer")).state, "not-installed");
  assert.equal(adapter.active, null);
});

test("refresh distinguishes installed current and stale versions", async () => {
  const { manager, adapter } = setup({ adapter: memoryAdapter({ version: "1" }) });
  assert.equal((await manager.refresh("maths-trainer")).state, "update-available");
  adapter.active = { version: "2" };
  assert.equal((await manager.refresh("maths-trainer")).state, "available");
});

test("cancelled staged installs roll back without replacing the previous version", async () => {
  const previous = { version: "1", token: "previous" };
  const adapter = memoryAdapter(previous);
  const originalInstall = adapter.install;
  const controller = new AbortController();
  adapter.install = async args => {
    const candidate = await originalInstall(args);
    controller.abort();
    return candidate;
  };
  const { manager } = setup({ adapter });
  await assert.rejects(
    () => manager.install("maths-trainer", { signal: controller.signal }),
    error => error.code === "install-aborted"
  );
  assert.equal(adapter.active, previous);
});
