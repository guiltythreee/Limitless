export type StorageLike = Pick<Storage, "getItem" | "setItem">;
export type StorageGuardFailure = "read" | "write" | "conflict";
export type GuardReadResult =
  | { status: "missing"; raw: null; preserve: boolean }
  | { status: "available"; raw: string; preserve: boolean }
  | { status: "unavailable" }
  | { status: "conflict" };
export type GuardWriteResult =
  | { status: "saved" }
  | { status: "blocked"; failure: StorageGuardFailure }
  | { status: "read" | "write" | "conflict" };

/**
 * Protect one module-owned localStorage record.
 *
 * A successful read establishes the raw-value baseline. Every write compares
 * the current record to that baseline before changing it, then verifies the
 * serialized value after writing. Failed writes remain retryable while the
 * baseline is unchanged; a stale tab is blocked from overwriting a newer
 * record and retains its in-memory state until the user reloads deliberately.
 */
export function createStorageGuard(key: string) {
  let baseline: string | null = null;
  let initialized = false;
  let blocked = false;
  let dirty = false;
  let failure: StorageGuardFailure | null = null;

  function read(storage: StorageLike): GuardReadResult {
    let current: string | null;
    try {
      current = storage.getItem(key);
    } catch {
      blocked = true;
      failure = "read";
      return { status: "unavailable" };
    }

    if (dirty) {
      if (current !== baseline) {
        blocked = true;
        failure = "conflict";
        return { status: "conflict" };
      }
      initialized = true;
      if (failure === "read") {
        blocked = false;
        failure = null;
      }
      if (current === null) return { status: "missing", raw: null, preserve: true };
      return { status: "available", raw: current, preserve: true };
    }

    baseline = current;
    initialized = true;
    blocked = false;
    failure = null;
    if (current === null) return { status: "missing", raw: null, preserve: false };
    return { status: "available", raw: current, preserve: false };
  }

  function blockWrites(kind: StorageGuardFailure = "read") {
    blocked = true;
    failure = kind;
  }

  function write(storage: StorageLike, serialized: string): GuardWriteResult {
    if (!initialized || blocked) return { status: "blocked", failure: failure ?? "read" };

    let current: string | null;
    try {
      current = storage.getItem(key);
    } catch {
      blocked = true;
      dirty = true;
      failure = "read";
      return { status: "read" };
    }

    if (current !== baseline) {
      blocked = true;
      dirty = true;
      failure = "conflict";
      return { status: "conflict" };
    }

    try {
      storage.setItem(key, serialized);
    } catch {
      dirty = true;
      failure = "write";
      return { status: "write" };
    }

    let verified: string | null;
    try {
      verified = storage.getItem(key);
    } catch {
      blocked = true;
      dirty = true;
      failure = "read";
      return { status: "read" };
    }

    if (verified !== serialized) {
      dirty = true;
      if (verified !== baseline) {
        blocked = true;
        failure = "conflict";
        return { status: "conflict" };
      }
      failure = "write";
      return { status: "write" };
    }

    baseline = serialized;
    dirty = false;
    blocked = false;
    failure = null;
    return { status: "saved" };
  }

  function markDirty() {
    dirty = true;
  }

  function canWrite() {
    return initialized && !blocked && !dirty;
  }

  function isMissing() {
    return canWrite() && baseline === null;
  }

  function getFailure() {
    return failure;
  }

  return { read, write, blockWrites, markDirty, canWrite, isMissing, getFailure };
}
