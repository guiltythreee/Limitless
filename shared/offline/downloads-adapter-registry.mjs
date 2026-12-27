const ADAPTER_ID = /^[a-z0-9][a-z0-9._-]*$/;
const DEFAULT_LIST_TIMEOUT_MS = 8000;

function listWithTimeout(adapter) {
  let timeoutId;
  const timeout = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      reject(new Error("Offline inventory check timed out after " + adapter.timeoutMs + " ms."));
    }, adapter.timeoutMs);
  });
  return Promise.race([
    Promise.resolve().then(() => adapter.list()),
    timeout,
  ]).finally(() => clearTimeout(timeoutId));
}

function normalizeAdapter(adapter) {
  if (!adapter || typeof adapter !== "object" || Array.isArray(adapter)) {
    throw new TypeError("downloads adapter must be an object");
  }
  if (typeof adapter.id !== "string" || !ADAPTER_ID.test(adapter.id)) {
    throw new TypeError("downloads adapter id must be a stable lowercase identifier");
  }
  if (typeof adapter.section !== "string" || !adapter.section.trim()) {
    throw new TypeError("downloads adapter section is required");
  }
  if (typeof adapter.list !== "function") {
    throw new TypeError("downloads adapter must implement list()");
  }
  if (adapter.remove != null && typeof adapter.remove !== "function") {
    throw new TypeError("downloads adapter remove must be a function when provided");
  }
  if (adapter.ignoreError != null && typeof adapter.ignoreError !== "function") {
    throw new TypeError("downloads adapter ignoreError must be a function when provided");
  }
  const timeoutMs = adapter.timeoutMs ?? DEFAULT_LIST_TIMEOUT_MS;
  if (!Number.isInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 120000) {
    throw new TypeError("downloads adapter timeoutMs must be an integer from 1 to 120000");
  }
  return Object.freeze({
    id: adapter.id,
    section: adapter.section.trim(),
    list: adapter.list,
    remove: adapter.remove ?? null,
    ignoreError: adapter.ignoreError ?? null,\n    timeoutMs,
  });
}

/**
 * Registry for the central Downloads inventory. It coordinates metadata
 * discovery and owner-delegated removal only; it never stores package payloads,
 * controls service workers, or owns feature storage. Each metadata read is bounded
 * so one unavailable section cannot block the rest of the inventory.
 */
export function createDownloadsAdapterRegistry() {
  const adapters = new Map();

  return Object.freeze({
    register(adapter) {
      const normalized = normalizeAdapter(adapter);
      if (adapters.has(normalized.id)) {
        const error = new Error("Downloads adapter already registered: " + normalized.id);
        error.code = "downloads-adapter-already-registered";
        throw error;
      }
      adapters.set(normalized.id, normalized);
      return Object.freeze({ id: normalized.id, section: normalized.section, removable: !!normalized.remove });
    },

    get(id) {
      return adapters.get(id) ?? null;
    },

    list() {
      return [...adapters.values()].map(adapter => Object.freeze({
        id: adapter.id,
        section: adapter.section,
        removable: !!adapter.remove,
      }));
    },

    async listAll() {
      const entries = [...adapters.values()];
      // A single stalled section must not hold the whole inventory open. Each\n      // owner remains responsible for its own store and may set a narrower bound.\n      const results = await Promise.allSettled(entries.map(listWithTimeout));
      const packages = [];
      const errors = [];
      results.forEach((result, index) => {
        const adapter = entries[index];
        if (result.status === "rejected") {
          if (adapter.ignoreError) {
            try {
              if (adapter.ignoreError(result.reason) === true) return;
            } catch (error) {
              errors.push({
                section: adapter.section,
                message: error?.message || "Could not classify this section error.",
              });
              return;
            }
          }
          errors.push({
            section: adapter.section,
            message: result.reason?.message || "Could not inspect this section.",
          });
          return;
        }
        if (!Array.isArray(result.value)) {
          errors.push({ section: adapter.section, message: "Downloads adapter returned an invalid package list." });
          return;
        }
        for (const item of result.value) {
          if (!item || typeof item !== "object" || typeof item.id !== "string" || !item.id) {
            errors.push({ section: adapter.section, message: "Downloads adapter returned a package without a stable ID." });
            continue;
          }
          packages.push({
            ...item,
            section: item.section || adapter.section,
            source: adapter.id,
            canRemove: item.canRemove === true && !!adapter.remove,
          });
        }
      });
      packages.sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));
      return { packages, errors };
    },

    async remove(item) {
      if (!item || item.canRemove !== true) {
        throw new Error("This section does not currently support central removal.");
      }
      const adapter = adapters.get(item.source);
      if (!adapter?.remove) {
        throw new Error("This package must be removed from its owning section.");
      }
      return adapter.remove(item);
    },
  });
}
