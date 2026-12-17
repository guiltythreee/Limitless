export type StorageFailureKind = "read" | "write" | "conflict";

export type StorageHealthIssue = {
  key: string;
  kind: StorageFailureKind;
};

const issues = new Map<string, StorageHealthIssue>();
const listeners = new Set<() => void>();
const SERVER_SNAPSHOT: readonly StorageHealthIssue[] = Object.freeze([]);
let snapshot: readonly StorageHealthIssue[] = SERVER_SNAPSHOT;

function publish() {
  snapshot = Object.freeze([...issues.values()]);
  listeners.forEach((listener) => listener());
}

export function subscribeStorageHealth(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getStorageHealthSnapshot(): readonly StorageHealthIssue[] {
  return snapshot;
}

export function getStorageHealthServerSnapshot(): readonly StorageHealthIssue[] {
  return SERVER_SNAPSHOT;
}

export function reportStorageFailure(key: string, kind: StorageFailureKind) {
  issues.set(key, { key, kind });
  publish();
}

export function reportStorageSuccess(key: string) {
  if (issues.delete(key)) publish();
}

/** Ask the owning store to retry a failed write without coupling the shared UI to that store. */
export function requestStorageRetry(key: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("limitless:storage-retry", { detail: { key } }));
}
