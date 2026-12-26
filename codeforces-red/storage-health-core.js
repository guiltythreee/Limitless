(function () {
  "use strict";
  const issues = new Map();
  const eventName = "limitless:storage-health-changed";
  const idFor = (owner, key, operation) => owner + ":" + key + ":" + operation;

  function publish() {
    window.dispatchEvent(new CustomEvent(eventName, { detail: Array.from(issues.values()) }));
  }

  function errorDetails(error) {
    if (error == null) return "";
    if (typeof error === "string") return error.trim();
    const name = typeof error.name === "string" ? error.name.trim() : "";
    const message = typeof error.message === "string" ? error.message.trim() : "";
    const code = typeof error.code === "number" || typeof error.code === "string" ? String(error.code) : "";
    const summary = [name, message].filter(Boolean).join(": ") || String(error);
    return code ? summary + " (code " + code + ")" : summary;
  }

  function reportFailure(input) {
    const id = idFor(input.owner, input.key, input.operation);
    issues.set(id, {
      id,
      owner: input.owner,
      key: input.key,
      operation: input.operation,
      message: typeof input.message === "string" && input.message.trim()
        ? input.message.trim()
        : input.operation === "read"
          ? "Saved progress could not be read safely. The existing record will not be replaced with defaults."
          : "The latest progress could not be saved to this browser. Keep this tab open and retry the save.",
      diagnostic: typeof input.diagnostic === "string" && input.diagnostic.trim()
        ? input.diagnostic.trim()
        : errorDetails(input.error),
      retry: input.retry,
    });
    publish();
  }

  function reportRecovered(owner, key, operation) {
    issues.delete(idFor(owner, key, operation));
    publish();
  }

  function createJsonStore(options) {
    const owner = options.owner;
    const key = options.key;
    const fallback = options.fallback;
    const normalize = typeof options.normalize === "function" ? options.normalize : (value) => value;
    let readBlocked = false;
    let pendingWrite;

    function defaultValue() {
      return typeof fallback === "function" ? fallback() : fallback;
    }

    function retryRead() {
      load();
      if (readBlocked) return false;
      if (window.location && typeof window.location.reload === "function") window.location.reload();
      return true;
    }

    function load() {
      try {
        const raw = window.localStorage.getItem(key);
        if (raw === null) {
          readBlocked = false;
          reportRecovered(owner, key, "read");
          return defaultValue();
        }
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          throw new Error("Saved progress has an invalid root value.");
        }
        const value = normalize(parsed);
        readBlocked = false;
        reportRecovered(owner, key, "read");
        return value;
      } catch (error) {
        readBlocked = true;
        reportFailure({ owner, key, operation: "read", error, retry: retryRead });
        return defaultValue();
      }
    }

    function retryWrite() {
      if (readBlocked || pendingWrite === undefined) return false;
      return save(pendingWrite);
    }

    function save(value) {
      if (readBlocked) return false;
      let serialized;
      try {
        serialized = JSON.stringify(value);
        if (typeof serialized !== "string") throw new Error("Progress could not be serialized.");
      } catch (error) {
        reportFailure({ owner, key, operation: "serialize", error });
        return false;
      }
      try {
        window.localStorage.setItem(key, serialized);
        pendingWrite = undefined;
        reportRecovered(owner, key, "write");
        return true;
      } catch (error) {
        pendingWrite = value;
        reportFailure({ owner, key, operation: "write", error, retry: retryWrite });
        return false;
      }
    }

    return {
      load,
      save,
      isReadBlocked: () => readBlocked,
    };
  }

  window.LimitlessStorageHealth = Object.freeze({
    createJsonStore,
    reportFailure,
    reportRecovered,
    getIssues: () => Array.from(issues.values()),
  });
})();
