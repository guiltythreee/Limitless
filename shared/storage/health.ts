export type StorageOperation = "read" | "write" | "serialize" | "conflict";
export type StorageHealthIssue = {
  id: string; owner: string; key: string; operation: StorageOperation; message: string;
  retry?: () => boolean | Promise<boolean>;
};
type StorageFailureInput = {
  owner: string; key: string; operation: StorageOperation; error?: unknown;
  retry?: () => boolean | Promise<boolean>;
};
const EVENT_NAME = "limitless:storage-health-changed";
const issues = new Map<string, StorageHealthIssue>();
const issueId = (owner: string, key: string, operation: StorageOperation) => `${owner}:${key}:${operation}`;
function publish() {
  if (typeof window === "undefined" || typeof window.dispatchEvent !== "function") return;
  const EventConstructor = (window as Window & { CustomEvent?: typeof CustomEvent }).CustomEvent ??
    (typeof CustomEvent === "undefined" ? undefined : CustomEvent);
  if (!EventConstructor) return;
  window.dispatchEvent(new EventConstructor(EVENT_NAME, { detail: getStorageHealthIssues() }));
}
export function getStorageHealthIssues(): StorageHealthIssue[] { return [...issues.values()]; }
export function reportStorageFailure(input: StorageFailureInput): void {
  const id = issueId(input.owner, input.key, input.operation);
  const message = input.operation === "read"
    ? "Saved progress could not be read safely. The existing record is protected from automatic replacement."
    : input.operation === "conflict"
      ? "A newer progress record was found in another tab or session. This tab stopped its write to prevent overwriting that record; unsaved changes remain only in this tab. Keep it open and preserve those changes before reloading."
      : "The latest progress could not be saved to this browser. Keep this tab open and retry the save.";
  issues.set(id, { id, owner: input.owner, key: input.key, operation: input.operation, message, retry: input.retry });
  publish();
}
export function reportStorageRecovered(owner: string, key: string, operation: StorageOperation): void {
  issues.delete(issueId(owner, key, operation));
  publish();
}
