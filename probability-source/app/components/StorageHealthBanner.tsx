"use client";
import { useEffect, useState } from "react";
import { getStorageHealthIssues, type StorageHealthIssue } from "../../../shared/storage/health";
function formatBytes(value: number): string {
  if (value < 1024) return value + " B";
  if (value < 1024 * 1024) return (value / 1024).toFixed(1) + " KB";
  return (value / (1024 * 1024)).toFixed(1) + " MB";
}
export default function StorageHealthBanner() {
  const [issues, setIssues] = useState<StorageHealthIssue[]>([]);
  const [storageInfo, setStorageInfo] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const refresh = () => setIssues(getStorageHealthIssues());
    window.addEventListener("limitless:storage-health-changed", refresh);
    refresh();
    return () => window.removeEventListener("limitless:storage-health-changed", refresh);
  }, []);
  async function retry(issue: StorageHealthIssue) {
    if (!issue.retry || busy) return;
    setBusy(true);
    try { await issue.retry(); }
    finally { setIssues(getStorageHealthIssues()); setBusy(false); }
  }
  async function requestStorageProtection() {
    if (busy) return;
    setBusy(true);
    try {
      const manager = (navigator as Navigator & { storage?: StorageManager }).storage as
        (StorageManager & { persist?: () => Promise<boolean>; estimate?: () => Promise<{ usage?: number; quota?: number }> }) | undefined;
      if (!manager) { setStorageInfo("This browser does not expose storage-management controls."); return; }
      const granted = typeof manager.persist === "function" ? await manager.persist() : null;
      const estimate = typeof manager.estimate === "function" ? await manager.estimate() : null;
      const usage = typeof estimate?.usage === "number" ? formatBytes(estimate.usage) : "unknown";
      const quota = typeof estimate?.quota === "number" ? formatBytes(estimate.quota) : "unknown";
      const persistence = granted === null ? "Persistent-storage requests are not supported." : granted ? "Persistent storage was granted." : "The browser declined persistent storage.";
      setStorageInfo(persistence + " Estimated origin storage: " + usage + " used of " + quota + ".");
    } catch { setStorageInfo("The browser could not complete the storage-protection request."); }
    finally { setBusy(false); }
  }
  if (issues.length === 0 && !storageInfo) return null;
  return (
    <aside role="alert" aria-live="assertive" className="fixed inset-x-3 top-3 z-[9999] mx-auto max-w-3xl rounded-xl border border-amber-400/50 bg-slate-950/95 p-4 text-sm text-white shadow-2xl">
      <div className="flex items-start gap-3">
        <span aria-hidden="true" className="text-lg text-amber-300">⚠</span>
        <div className="min-w-0 flex-1">
          <strong className="block text-amber-200">Browser storage needs attention</strong>
          <ul className="mt-2 space-y-2">
            {issues.map((issue) => <li key={issue.id}>
              <span className="font-semibold">{issue.owner}</span>: {issue.message}
              {issue.operation === "read" && <span className="block text-xs text-slate-300">Do not clear site data or assume new changes are saved. A failed read will not be replaced with empty defaults.</span>}
              {issue.operation === "write" && <span className="block text-xs text-slate-300">Unsaved changes are held only in this open tab; a reload or closed tab can lose them.</span>}
              {issue.operation === "conflict" && <span className="block text-xs text-slate-300">The saved record changed after this tab's last verified read. It may be newer data from another tab or a write that could not be verified. This tab stopped to protect it; unsaved changes remain here. Keep this tab open and preserve them before reloading.</span>}
              {issue.retry && <button type="button" disabled={busy} onClick={() => void retry(issue)} className="mt-2 rounded-md border border-amber-300/50 px-3 py-1.5 text-xs font-semibold disabled:opacity-50">Retry {issue.operation === "read" ? "reading saved progress" : "save"}</button>}
            </li>)}
          </ul>
          <button type="button" disabled={busy} onClick={() => void requestStorageProtection()} className="mt-3 rounded-md border border-slate-400/50 px-3 py-1.5 text-xs font-semibold disabled:opacity-50">Request storage protection and check quota</button>
          {storageInfo && <p className="mt-2 text-xs text-slate-200">{storageInfo}</p>}
          <p className="mt-2 text-xs text-slate-400">Persistent storage can reduce automatic eviction. It cannot protect against clearing site data, browser-profile loss or device failure.</p>
        </div>
      </div>
    </aside>
  );
}
