import { saveMathOffline } from "./math-offline.mjs";
import { filterDownloads, formatBytes, getStorageEstimate, listDownloads, removeDownload, requestStoragePersistence } from "../shared/offline/downloads-manager.mjs";

const $ = id => document.getElementById(id);
const state = { packages: [], errors: [] };

if ("serviceWorker" in navigator && window.isSecureContext) {
  const scope = new URL("./", window.location.href).href;
  navigator.serviceWorker.getRegistration(scope)
    .then(registration => registration || navigator.serviceWorker.register("./downloads-sw.js", { scope: "./" }))
    .catch(() => {
      $("downloads-feedback").textContent = "The Downloads page is available online, but this browser could not enable offline reopening of the manager. Feature-owned offline access remains separate.";
    });
}

function escapeHtml(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function renderPackages() {
  const visible = filterDownloads(state.packages, $("downloads-search").value);
  $("downloads-count").textContent = String(state.packages.length);
  const mathReady = state.packages.some(item => item.source === "math-trainer");
  $("downloads-math-save").textContent = mathReady ? "Refresh offline app" : "Enable offline app";
  const knownBytes = state.packages.reduce((sum, item) => sum + (Number(item.sizeBytes) || 0), 0);
  $("downloads-size").textContent = state.packages.some(item => Number.isFinite(item.sizeBytes))
    ? formatBytes(knownBytes) : "Not reported";
  $("downloads-list").innerHTML = visible.length ? visible.map(item => {
    const capabilities = (item.capabilities || []).map(value => "<li>" + escapeHtml(value) + "</li>").join("");
    const limitations = (item.limitations || []).map(value => "<li>" + escapeHtml(value) + "</li>").join("");
    const size = item.sizeBytes == null ? (item.assetCount ? item.assetCount + " static assets" : "Size unavailable") : "Est. " + formatBytes(item.sizeBytes);
    const updated = item.updatedAt && !Number.isNaN(Date.parse(item.updatedAt))
      ? "Updated " + new Date(item.updatedAt).toLocaleString() : "Update time unavailable";
    const removeAction = item.canRemove
      ? '<button class="downloads-button downloads-remove" type="button" data-download-remove="' + escapeHtml(item.id) + '">Remove</button>'
      : "";
    return '<article class="downloads-card"><div class="downloads-card-head"><div><h3>' + escapeHtml(item.title) +
      '</h3><p class="downloads-meta">' + escapeHtml(item.section) + " · " + escapeHtml(item.kind) + " · " + escapeHtml(item.version) +
      '</p></div><span class="downloads-status' + (item.statusTone === "warning" ? " warning" : "") + '">' + escapeHtml(item.status) +
      '</span></div><h4>Works offline</h4><ul class="downloads-capabilities">' + capabilities +
      '</ul><h4>Online-only / limitations</h4><ul class="downloads-limitations">' + limitations +
      '</ul><div class="downloads-card-footer"><span class="downloads-size">' + escapeHtml(size) + " · " + escapeHtml(updated) +
      '</span><a class="downloads-button" href="' + escapeHtml(item.href) + '">' + escapeHtml(item.managerLabel) + " →</a>" + removeAction + "</div></article>";
  }).join("") : '<p class="downloads-empty">' + (state.packages.length
    ? "No saved packages match this search."
    : 'No offline items are ready yet. <a href="/codeforces-red/">Open Codeforces</a> to enable its workspace shell or save selected public problems, or <a href="/tools/math/">open Math Trainer</a> to enable its offline app.') + '</p>';
  $("downloads-feedback").textContent = state.errors.length
    ? "Some sections could not be inspected: " + state.errors.map(error => error.section + " — " + error.message).join(" · ")
    : state.packages.length ? "Your offline-ready features and optional public problem copies are listed below." : "No offline-ready items were found in the supported feature stores.";
}

async function renderStorage() {
  const estimate = await getStorageEstimate();
  $("downloads-storage").textContent = estimate.supported && estimate.usage != null
    ? formatBytes(estimate.usage) + (estimate.quota != null ? " / " + formatBytes(estimate.quota) : "")
    : "Unavailable";
}

async function refresh() {
  $("downloads-feedback").textContent = "Checking offline features…";
  const result = await listDownloads();
  state.packages = result.packages;
  state.errors = result.errors;
  renderPackages();
  await renderStorage();
}

$("downloads-search").addEventListener("input", renderPackages);
$("downloads-refresh").addEventListener("click", async event => {
  const button = event.currentTarget;
  button.disabled = true;
  try { await refresh(); }
  catch (error) { $("downloads-feedback").textContent = "Refresh failed: " + (error.message || "Unknown error."); }
  finally { button.disabled = false; }
});
$("downloads-list").addEventListener("click", async event => {
  const button = event.target.closest("[data-download-remove]");
  if (!button) return;
  const item = state.packages.find(entry => entry.id === button.dataset.downloadRemove);
  if (!item || !item.canRemove) return;
  const prompt = item.source === "math-trainer"
    ? "Remove the Math Trainer app files from this browser? Your practice progress remains separate and will be kept."
    : "Remove this downloaded Codeforces problem package? Your local drafts and custom tests are stored separately and will be kept.";
  if (!window.confirm(prompt)) return;
  button.disabled = true;
  try {
    await removeDownload(item);
    await refresh();
    $("downloads-feedback").textContent = item.source === "math-trainer"
      ? "Removed the Math Trainer app files. Your local practice progress was kept."
      : "Removed the Codeforces problem package. Your local drafts and custom tests were kept.";
  } catch (error) {
    $("downloads-feedback").textContent = "Could not remove this package: " + (error.message || "Unknown error.");
    button.disabled = false;
  }
});

$("downloads-protect").addEventListener("click", async event => {
  const button = event.currentTarget;
  button.disabled = true;
  try {
    const result = await requestStoragePersistence();
    $("downloads-feedback").textContent = !result.supported
      ? "This browser does not support persistent-storage requests."
      : result.granted
        ? "The browser granted persistent storage for this origin. Manually cleared site data or device loss can still remove downloads."
        : "The browser did not grant persistent storage. Downloads remain best-effort and may be evicted.";
  } catch {
    $("downloads-feedback").textContent = "Could not request persistent storage. Existing downloads were not changed.";
  } finally {
    button.disabled = false;
  }
});

refresh().catch(error => {
  $("downloads-feedback").textContent = "Could not inspect offline packages: " + (error.message || "Unknown error.");
});

$("downloads-math-save").addEventListener("click", async event => {
  const button = event.currentTarget;
  const status = $("downloads-math-status");
  button.disabled = true;
  status.textContent = "Preparing the offline app…";
  try {
    await saveMathOffline((completed, total) => {
      status.textContent = "Caching app assets: " + completed + " of " + total + ". Keep this page open.";
    });
    status.textContent = "Math Trainer is ready for offline use.";
    await refresh();
  } catch (error) {
    status.textContent = error.message || "The offline app could not be prepared.";
  } finally { button.disabled = false; }
});
