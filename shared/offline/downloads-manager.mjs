import { createDownloadsAdapterRegistry } from "./downloads-adapter-registry.mjs";

const CODEFORCES_DB = "limitless-codeforces-offline";
const CODEFORCES_STORE = "problems";
const MATH_SCOPE_PATH = "/tools/math/";
const MATH_PACK_STATUS_TIMEOUT_MS = 3500;

const downloadsAdapterRegistry = createDownloadsAdapterRegistry();

export function formatBytes(bytes) {
  if (bytes == null || bytes === "") return "Size unavailable";
  const value = Number(bytes);
  if (!Number.isFinite(value) || value < 0) return "Size unavailable";
  if (value < 1024) return value + " B";
  if (value < 1024 * 1024) return (value / 1024).toFixed(1) + " KB";
  return (value / (1024 * 1024)).toFixed(2) + " MB";
}

export function filterDownloads(packages, query) {
  const needle = String(query || "").trim().toLocaleLowerCase();
  if (!needle) return packages;
  return packages.filter(item =>
    [item.title, item.section, item.kind, ...(item.capabilities || [])]
      .some(value => String(value || "").toLocaleLowerCase().includes(needle))
  );
}

function estimateRecordBytes(record) {
  try { return new Blob([JSON.stringify(record)]).size; }
  catch { return null; }
}

function openExistingDatabase(name) {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) return reject(new Error("IndexedDB is unavailable."));
    let created = false;
    const request = indexedDB.open(name);
    request.onupgradeneeded = () => {
      created = true;
      try { request.transaction.abort(); } catch (_) { /* abort during initial creation */ }
    };
    request.onsuccess = () => {
      const db = request.result;
      if (created || !db.objectStoreNames.contains(CODEFORCES_STORE)) {
        db.close();
        reject(new Error("No saved Codeforces problem library was found."));
        return;
      }
      db.onversionchange = () => db.close();
      resolve(db);
    };
    request.onerror = () => reject(created
      ? new Error("No saved Codeforces problem library was found.")
      : request.error || new Error("Could not inspect Codeforces offline storage."));
    request.onblocked = () => reject(new Error("Close older Limitless tabs before inspecting offline storage."));
  });
}

function readCodeforcesPackages() {
  return openExistingDatabase(CODEFORCES_DB).then(db => new Promise((resolve, reject) => {
    let request;
    try {
      request = db.transaction(CODEFORCES_STORE, "readonly").objectStore(CODEFORCES_STORE).getAll();
    } catch (error) {
      db.close();
      reject(error);
      return;
    }
    request.onsuccess = () => {
      const records = Array.isArray(request.result) ? request.result : [];
      const packages = records.map(record => {
        let valid = !!(record && record.version === 1 && record.problem &&
          typeof record.problem.name === "string" &&
          typeof record.statementHtml === "string" &&
          Array.isArray(record.samples));
        if (valid) {
          try {
            valid = !!new DOMParser().parseFromString(record.statementHtml, "text/html")
              .querySelector(".problem-statement");
          } catch { valid = false; }
        }
        const savedAt = record && (record.savedAt || record.downloadedAt);
        const limitations = [
          "Compilation and code execution require an online runtime.",
          "Official hidden tests and verdicts are not included."
        ];
        if (Number(record && record.assetSummary && record.assetSummary.unavailable) > 0) {
          limitations.push("Some statement images could not be stored and may be missing offline.");
        } else if (!record || !record.assetSummary) {
          limitations.push("Statement image coverage was not recorded; some images may need internet.");
        }
        return {
          id: "codeforces:" + String(record && record.id || ""),
          section: "Codeforces",
          kind: "Problem package",
          title: record && record.problem && record.problem.name || "Saved Codeforces problem",
          version: "Package v" + String(record && record.version || "unknown"),
          updatedAt: savedAt || null,
          sizeBytes: estimateRecordBytes(record),
          status: valid ? "Available offline" : "Needs attention",
          statusTone: valid ? "ready" : "warning",
          canRemove: true,
          capabilities: ["Statement", "Public samples", "Local draft editing"],
          limitations,
          href: valid ? "/codeforces-red/workspace.html?problem=" + encodeURIComponent(String(record.problem.contestId) + String(record.problem.index)) + "&offline=1" : "/codeforces-red/#cf-offline-library",
          managerLabel: valid ? "Open saved problem" : "Open Codeforces library",
          source: "codeforces"
        };
      });
      db.close();
      resolve(packages);
    };
    request.onerror = () => {
      db.close();
      reject(request.error || new Error("Could not read saved Codeforces problems."));
    };
  }));
}

function requestMathPackStatus(registration) {
  const worker = registration.active || registration.waiting || registration.installing;
  if (!worker) return Promise.reject(new Error("The Math Trainer offline worker is not active."));
  return new Promise((resolve, reject) => {
    const channel = new MessageChannel();
    const timeout = window.setTimeout(() => {
      channel.port1.close();
      reject(new Error("Math Trainer did not respond to its offline status check."));
    }, MATH_PACK_STATUS_TIMEOUT_MS);
    channel.port1.onmessage = event => {
      const data = event.data || {};
      if (data.type !== "PACK_STATUS") return;
      window.clearTimeout(timeout);
      channel.port1.close();
      resolve(data);
    };
    try { worker.postMessage({ type: "CHECK_OFFLINE_PACK" }, [channel.port2]); }
    catch (error) {
      window.clearTimeout(timeout);
      channel.port1.close();
      reject(error);
    }
  });
}

async function listMathTrainerPack() {
  if (!("serviceWorker" in navigator)) throw new Error("This browser does not support the Math Trainer offline worker.");
  const scope = new URL(MATH_SCOPE_PATH, window.location.origin).href;
  const registration = await navigator.serviceWorker.getRegistration(scope);
  if (!registration) return [];
  const status = await requestMathPackStatus(registration);
  if (!status.ready) return [];
  return [{
    id: "math-trainer:" + String(status.id || "offline-pack"),
    section: "Math Trainer",
    kind: "Application assets",
    title: "Math Trainer offline app",
    version: "Manifest v" + String(status.schemaVersion || 1),
    updatedAt: status.completedAt ? new Date(status.completedAt).toISOString() : null,
    sizeBytes: null,
    assetCount: Number(status.assetCount) || null,
    status: "App available offline",
    statusTone: "ready",
    canRemove: status.canRemove === true,
    capabilities: ["Load the app interface", "Offline mental-arithmetic practice"],
    limitations: ["Progress stays in this browser and is not part of the static pack.", "Account sync and cloud features need an internet connection."],
    href: "/tools/math/",
    managerLabel: "Open Math Trainer",
    source: "math-trainer"
  }];
}

export async function listDownloads() {
  return downloadsAdapterRegistry.listAll();
}

export function registerDownloadsAdapter(adapter) {
  return downloadsAdapterRegistry.register(adapter);
}

export function listDownloadsAdapters() {
  return downloadsAdapterRegistry.list();
}


async function removeCodeforcesPackage(packageId) {
  const id = String(packageId || "").replace(/^codeforces:/, "");
  if (!id || id.length > 120) throw new Error("The selected Codeforces package ID is invalid.");
  const db = await openExistingDatabase(CODEFORCES_DB);
  return new Promise((resolve, reject) => {
    let transaction;
    try {
      transaction = db.transaction(CODEFORCES_STORE, "readwrite");
      transaction.objectStore(CODEFORCES_STORE).delete(id);
    } catch (error) {
      db.close();
      reject(error);
      return;
    }
    transaction.oncomplete = () => { db.close(); resolve(); };
    transaction.onerror = () => { db.close(); reject(transaction.error || new Error("Could not remove the saved Codeforces problem.")); };
    transaction.onabort = () => { db.close(); reject(transaction.error || new Error("Removing the saved Codeforces problem was interrupted.")); };
  });
}

async function removeMathTrainerPack() {
  if (!("serviceWorker" in navigator)) throw new Error("Math Trainer offline removal is not supported by this browser.");
  const scope = new URL(MATH_SCOPE_PATH, window.location.origin).href;
  const registration = await navigator.serviceWorker.getRegistration(scope);
  if (!registration) throw new Error("The Math Trainer offline worker is not registered on this device.");
  const worker = registration.active || registration.waiting || registration.installing;
  if (!worker) throw new Error("The Math Trainer offline worker is not active.");
  return new Promise((resolve, reject) => {
    const channel = new MessageChannel();
    const timeout = window.setTimeout(() => {
      channel.port1.close();
      reject(new Error("Math Trainer did not respond to the package removal request. Open Math Trainer online to update its offline worker, then retry."));
    }, MATH_PACK_STATUS_TIMEOUT_MS);
    channel.port1.onmessage = event => {
      const data = event.data || {};
      if (data.type !== "REMOVED" && data.type !== "ERROR") return;
      window.clearTimeout(timeout);
      channel.port1.close();
      if (data.type === "REMOVED") resolve(data);
      else reject(new Error(data.message || "Could not remove Math Trainer app files."));
    };
    try { worker.postMessage({ type: "REMOVE_OFFLINE_PACK" }, [channel.port2]); }
    catch (error) {
      window.clearTimeout(timeout);
      channel.port1.close();
      reject(error);
    }
  });
}

export async function removeDownload(item) {
  return downloadsAdapterRegistry.remove(item);
}


// Built-in adapters reuse each feature's existing storage and service-worker APIs.
downloadsAdapterRegistry.register({
  id: "codeforces",
  section: "Codeforces",
  list: async () => {
    try { return await readCodeforcesPackages(); }
    catch (error) {
      if (/No saved Codeforces problem library was found/.test(error?.message || "")) return [];
      throw error;
    }
  },
  remove: item => removeCodeforcesPackage(item.id),
});

downloadsAdapterRegistry.register({
  id: "math-trainer",
  section: "Math Trainer",
  list: listMathTrainerPack,
  remove: removeMathTrainerPack,
});

export async function getStorageEstimate() {
  if (!navigator.storage || typeof navigator.storage.estimate !== "function") {
    return { supported: false, usage: null, quota: null };
  }
  try {
    const estimate = await navigator.storage.estimate();
    return {
      supported: true,
      usage: Number.isFinite(estimate.usage) ? estimate.usage : null,
      quota: Number.isFinite(estimate.quota) ? estimate.quota : null
    };
  } catch {
    return { supported: true, usage: null, quota: null };
  }
}

export async function requestStoragePersistence() {
  if (!navigator.storage || typeof navigator.storage.persist !== "function") {
    return { supported: false, granted: false };
  }
  return { supported: true, granted: await navigator.storage.persist() };
}
