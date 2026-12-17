import {
  reportStorageFailure,
  reportStorageSuccess,
  type StorageFailureKind,
} from "./storage-health";

export type StorageLike = Pick<Storage, "getItem" | "setItem">;

export type GuardReadResult =
  | { status: "missing"; raw: null; preserve: boolean }
  | { status: "available"; raw: string; preserve: boolean }
  | { status: "unavailable" }
  | { status: "conflict" };

/**
 * Protect one module-owned localStorage record.
 *
 * Reads establish a raw-value baseline. Writes are allowed only while the
 * stored value still matches that baseline, so a stale tab cannot overwrite
 * a newer record. A failed write remains retryable; a failed/invalid read or
 * detected conflict blocks writes until a fresh, safe read is possible.
 */
export function createStorageGuard(key: string) {
  let baseline: string | null = null;
  let initialized = false;
  let blocked = false;
  let dirty = false;

  function read(storage: StorageLike): GuardReadResult {
    let current: string | null;
    try {
      current = storage.getItem(key);
    } catch {
      blocked = true;
      reportStorageFailure(key, "read");
      return { status: "unavailable" };
    }

    if (dirty) {
      if (current !== baseline) {
        blocked = true;
        reportStorageFailure(key, "conflict");
        return { status: "conflict" };
      }
      if (current === null) return { status: "missing", raw: null, preserve: true };
      return { status: "available", raw: current, preserve: true };
    }

    baseline = current;
    initialized = true;
    blocked = false;
    reportStorageSuccess(key);
    if (current === null) return { status: "missing", raw: null, preserve: false };
    return { status: "available", raw: current, preserve: false };
  }

  function blockWrites(kind: StorageFailureKind = "read") {
    blocked = true;
    reportStorageFailure(key, kind);
  }

  function write(storage: StorageLike, serialized: string): boolean {
    if (!initialized || blocked) {
      dirty = true;
      return false;
    }

    let current: string | null;
    try {
      current = storage.getItem(key);
    } catch {
      blocked = true;
      dirty = true;
      reportStorageFailure(key, "read");
      return false;
    }

    if (current !== baseline) {
      blocked = true;
      dirty = true;
      reportStorageFailure(key, "conflict");
      return false;
    }

    try {
      storage.setItem(key, serialized);
    } catch {
      dirty = true;
      reportStorageFailure(key, "write");
      return false;
    }

    let verified: string | null;
    try {
      verified = storage.getItem(key);
    } catch {
      blocked = true;
      dirty = true;
      reportStorageFailure(key, "read");
      return false;
    }

    if (verified !== serialized) {
      dirty = true;
      if (verified !== baseline) {
        blocked = true;
        reportStorageFailure(key, "conflict");
      } else {
        reportStorageFailure(key, "write");
      }
      return false;
    }

    baseline = serialized;
    dirty = false;
    reportStorageSuccess(key);
    return true;
  }

  function canWrite() {
    return initialized && !blocked && !dirty;
  }

  function isMissing() {
    return canWrite() && baseline === null;
  }

  return { read, write, blockWrites, isMissing, canWrite };
}
