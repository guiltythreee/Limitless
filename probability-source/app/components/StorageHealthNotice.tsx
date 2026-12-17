"use client";

import { useSyncExternalStore } from "react";
import {
  getStorageHealthServerSnapshot,
  getStorageHealthSnapshot,
  requestStorageRetry,
  subscribeStorageHealth,
} from "../../../shared/studies/storage-health";

export default function StorageHealthNotice() {
  const issues = useSyncExternalStore(
    subscribeStorageHealth,
    getStorageHealthSnapshot,
    getStorageHealthServerSnapshot,
  );

  if (!issues.length) return null;

  return (
    <aside className="study-storage-health" role="alert" aria-live="assertive">
      {issues.map((issue) => {
        const copy = issue.kind === "read"
          ? {
              title: "Saved progress could not be read",
              message: "The existing browser record was left untouched, and automatic writes are paused to protect it. Keep this tab open; do not reset site data or reload until the existing record has been recovered.",
            }
          : issue.kind === "conflict"
            ? {
                title: "A newer progress record was found",
                message: "This tab stopped its write to avoid overwriting progress changed elsewhere. Your unsaved changes remain in this tab; preserve them before reloading to load the newer record.",
              }
            : {
                title: "Your latest progress could not be saved",
                message: "Your current work remains available in this tab, but may be lost if it closes or reloads. Free browser storage or restore access, then retry saving.",
              };

        return (
          <div className="study-storage-health-item" key={issue.key}>
            <div>
              <strong>{copy.title}</strong>
              <p>{copy.message}</p>
            </div>
            {issue.kind === "write" ? (
              <button type="button" onClick={() => requestStorageRetry(issue.key)}>
                Retry saving
              </button>
            ) : null}
          </div>
        );
      })}
    </aside>
  );
}
