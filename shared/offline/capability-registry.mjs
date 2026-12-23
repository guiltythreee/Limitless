const ID_PATTERN = /^[a-z0-9][a-z0-9._-]*$/;
const CAPABILITY_PATTERN = /^[a-z][a-z0-9._-]*$/;
const ADAPTER_METHODS = ["getInstalled", "install", "verify", "activate", "rollback", "remove"];

function fail(code, message) {
  const error = new Error(message);
  error.code = code;
  return error;
}

function normalizeDescriptor(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new TypeError("offline capability descriptor must be an object");
  }
  const { id, version, title } = input;
  if (typeof id !== "string" || !ID_PATTERN.test(id)) {
    throw new TypeError("offline capability id must be a lowercase stable identifier");
  }
  if (typeof version !== "string" || !version.trim()) {
    throw new TypeError("offline capability version must be a non-empty string");
  }
  if (typeof title !== "string" || !title.trim()) {
    throw new TypeError("offline capability title must be a non-empty string");
  }
  const capabilities = input.capabilities ?? [];
  if (!Array.isArray(capabilities) || capabilities.some(value =>
    typeof value !== "string" || !CAPABILITY_PATTERN.test(value)
  )) {
    throw new TypeError("capabilities must be an array of lowercase capability identifiers");
  }
  if (new Set(capabilities).size !== capabilities.length) {
    throw new TypeError("capabilities must not contain duplicates");
  }
  const dependencies = input.dependencies ?? [];
  if (!Array.isArray(dependencies) || dependencies.some(value =>
    typeof value !== "string" || !ID_PATTERN.test(value) || value === id
  )) {
    throw new TypeError("dependencies must be other stable offline capability identifiers");
  }
  if (new Set(dependencies).size !== dependencies.length) {
    throw new TypeError("dependencies must not contain duplicates");
  }
  return Object.freeze({
    id,
    version: version.trim(),
    title: title.trim(),
    optional: input.optional !== false,
    capabilities: Object.freeze([...capabilities]),
    dependencies: Object.freeze([...dependencies]),
    metadata: Object.freeze({ ...(input.metadata ?? {}) }),
  });
}

function assertAdapter(adapter) {
  if (!adapter || typeof adapter !== "object") throw new TypeError("offline adapter is required");
  for (const method of ADAPTER_METHODS) {
    if (typeof adapter[method] !== "function") {
      throw new TypeError("offline adapter must implement " + method + "()");
    }
  }
}

/**
 * Registry of feature-owned offline adapters. The registry owns descriptors,
 * not content, caches, IndexedDB records, service workers, or learner data.
 */
export function createOfflineCapabilityRegistry() {
  const entries = new Map();
  return Object.freeze({
    register(descriptor, adapter) {
      const normalized = normalizeDescriptor(descriptor);
      assertAdapter(adapter);
      if (entries.has(normalized.id)) {
        throw fail("capability-already-registered", "Offline capability already registered: " + normalized.id);
      }
      const entry = Object.freeze({ descriptor: normalized, adapter });
      entries.set(normalized.id, entry);
      return normalized;
    },
    get(id) {
      return entries.get(id) ?? null;
    },
    list() {
      return [...entries.values()].map(entry => entry.descriptor);
    },
  });
}

/**
 * Coordinates an adapter's staged install -> verify -> activate lifecycle.
 * Adapters must stage candidates without mutating the active version, activate
 * atomically, and restore the previous version in rollback().
 */
export function createOfflineManager(registry, { onStatusChange } = {}) {
  if (!registry || typeof registry.get !== "function" || typeof registry.list !== "function") {
    throw new TypeError("offline capability registry is required");
  }
  const states = new Map();
  const activeOperations = new Set();

  function publish(id, state, details = {}) {
    const snapshot = Object.freeze({ id, state, updatedAt: Date.now(), ...details });
    states.set(id, snapshot);
    if (typeof onStatusChange === "function") {
      try { onStatusChange(snapshot); } catch { /* Observers cannot break storage lifecycle operations. */ }
    }
    return snapshot;
  }

  function entryFor(id) {
    const entry = registry.get(id);
    if (!entry) throw fail("unknown-capability", "Unknown offline capability: " + id);
    return entry;
  }

  async function assertDependencies(entry) {
    for (const dependencyId of entry.descriptor.dependencies) {
      const dependency = registry.get(dependencyId);
      if (!dependency) {
        throw fail("missing-dependency", "Offline dependency is not registered: " + dependencyId);
      }
      const installed = await dependency.adapter.getInstalled({ descriptor: dependency.descriptor });
      if (!installed || installed.version !== dependency.descriptor.version) {
        throw fail("dependency-not-installed", "Offline dependency is not installed at the required version: " + dependencyId);
      }
    }
  }

  async function runExclusive(id, operation) {
    if (activeOperations.has(id)) {
      throw fail("operation-in-progress", "An offline operation is already running for " + id);
    }
    activeOperations.add(id);
    try {
      return await operation();
    } finally {
      activeOperations.delete(id);
    }
  }

  return Object.freeze({
    getStatus(id) {
      entryFor(id);
      return states.get(id) ?? Object.freeze({ id, state: "not-installed" });
    },

    async refresh(id) {
      const entry = entryFor(id);
      return runExclusive(id, async () => {
        const installed = await entry.adapter.getInstalled({ descriptor: entry.descriptor });
        if (!installed) return publish(id, "not-installed");
        const current = installed.version === entry.descriptor.version;
        return publish(id, current ? "available" : "update-available", { installedVersion: installed.version });
      });
    },

    async install(id, { signal, onProgress } = {}) {
      const entry = entryFor(id);
      return runExclusive(id, async () => {
        let previous = null;
        let candidate = null;
        try {
          if (signal?.aborted) throw fail("install-aborted", "Offline installation was cancelled");
          await assertDependencies(entry);
          previous = await entry.adapter.getInstalled({ descriptor: entry.descriptor });
          publish(id, "downloading", { installedVersion: previous?.version ?? null });
          candidate = await entry.adapter.install({
            descriptor: entry.descriptor,
            previous,
            signal,
            onProgress(progress) {
              if (typeof onProgress === "function") onProgress(progress);
              publish(id, "downloading", { installedVersion: previous?.version ?? null, progress });
            },
          });
          if (!candidate) throw fail("empty-install", "Offline adapter returned no staged installation");
          if (signal?.aborted) throw fail("install-aborted", "Offline installation was cancelled");
          publish(id, "verifying", { installedVersion: previous?.version ?? null });
          const verified = await entry.adapter.verify({ descriptor: entry.descriptor, candidate });
          if (verified !== true) throw fail("verification-failed", "Offline installation verification failed");
          publish(id, "activating", { installedVersion: previous?.version ?? null });
          const installed = await entry.adapter.activate({
            descriptor: entry.descriptor,
            candidate,
            previous,
          });
          if (!installed || installed.version !== entry.descriptor.version) {
            throw fail("activation-invalid", "Offline adapter did not activate the requested version");
          }
          return publish(id, "available", { installedVersion: installed.version });
        } catch (error) {
          let rollbackError = null;
          if (candidate) {
            try {
              await entry.adapter.rollback({ descriptor: entry.descriptor, previous, candidate, error });
            } catch (failure) {
              rollbackError = failure;
            }
          }
          const failure = rollbackError
            ? fail("rollback-failed", "Offline install failed and rollback also failed: " + rollbackError.message)
            : error;
          publish(id, "error", {
            installedVersion: previous?.version ?? null,
            error: { code: failure.code ?? "install-failed", message: failure.message },
          });
          throw failure;
        }
      });
    },

    async remove(id) {
      const entry = entryFor(id);
      return runExclusive(id, async () => {
        publish(id, "removing");
        try {
          await entry.adapter.remove({ descriptor: entry.descriptor });
          return publish(id, "not-installed");
        } catch (error) {
          publish(id, "error", {
            error: { code: error.code ?? "remove-failed", message: error.message },
          });
          throw error;
        }
      });
    },
  });
}
