import { filterDownloads, formatBytes, getStorageEstimate, listDownloads, requestStoragePersistence } from "../shared/offline/downloads-manager.mjs";

const $ = id => document.getElementById(id);
const state = { packages: [], errors: [] };

if ("serviceWorker" in navigator && window.isSecureContext) {
  const scope = new URL("./", window.location.href).href;
  navigator.serviceWorker.getRegistration(scope)
    .then(registration => registration || navigator.serviceWorker.register("./downloads-sw.js", { scope: "./" }))
    .catch(() => {
      $("downloads-feedback").textContent = "The Downloads page is available online, but this browser could not enable offline reopening of the manager. Downloaded sections retain their own offline entry points.";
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
  const knownBytes = state.packages.reduce((sum, item) => sum + (Number(item.sizeBytes) || 0), 0);
  $("downloads-size").textContent = state.packages.some(item => Number.isFinite(item.sizeBytes))
    ? formatBytes(knownBytes) : "Not reported";
  $("downloads-list").innerHTML = visible.length ? visible.map(item => {
    const capabilities = (item.capabilities || []).map(value => "<li>" + escapeHtml(value) + "</li>").join("");
    const limitations = (item.limitations || []).map(value => "<li>" + escapeHtml(value) + "</li>").join("");
    const size = item.sizeBytes == null ? (item.assetCount ? item.assetCount + " static assets" : "Size unavailable") : formatBytes(item.sizeBytes);
    const updated = item.updatedAt && !Number.isNaN(Date.parse(item.updatedAt))
      ? "Updated " + new Date(item.updatedAt).toLocaleString() : "Update time unavailable";
    return '<article class="downloads-card"><div class="downloads-card-head"><div><h3>' + escapeHtml(item.title) +
      '</h3><p class="downloads-meta">' + escapeHtml(item.section) + " · " + escapeHtml(item.kind) + " · " + escapeHtml(item.version) +
      '</p></div><span class="downloads-status' + (item.statusTone === "warning" ? " warning" : "") + '">' + escapeHtml(item.status) +
      '</span></div><h4>Works offline</h4><ul class="downloads-capabilities">' + capabilities +
      '</ul><h4>Online-only / limitations</h4><ul class="downloads-limitations">' + limitations +
      '</ul><div class="downloads-card-footer"><span class="downloads-size">' + escapeHtml(size) + " · " + escapeHtml(updated) +
      '</span><a class="downloads-button" href="' + escapeHtml(item.href) + '">' + escapeHtml(item.managerLabel) + " →</a></div></article>";
  }).join("") : '<p class="downloads-empty">' + (state.packages.length
    ? "No saved packages match this search."
    : "No supported packages are saved yet. Open Codeforces to download selected problems, or open Math Trainer and choose Download offline pack.") + '</p>';
  $("downloads-feedback").textContent = state.errors.length
    ? "Some sections could not be inspected: " + state.errors.map(error => error.section + " — " + error.message).join(" · ")
    : state.packages.length ? "Your saved packages are listed below. Use each section to update or remove its packages." : "No saved packages were found in the supported section stores.";
}

async function renderStorage() {
  const estimate = await getStorageEstimate();
  $("downloads-storage").textContent = estimate.supported && estimate.usage != null
    ? formatBytes(estimate.usage) + (estimate.quota != null ? " / " + formatBytes(estimate.quota) : "")
    : "Unavailable";
}

async function refresh() {
  $("downloads-feedback").textContent = "Checking saved packages…";
  const result = await listDownloads();
  state.packages = result.packages;
  state.errors = result.errors;
  renderPackages();
  await renderStorage();
}

$("downloads-search").addEventListener("input", renderPackages);
$("downloads-refresh").addEventListener("click", async event => {
  event.currentTarget.disabled = true;
  try { await refresh(); }
  catch (error) { $("downloads-feedback").textContent = "Refresh failed: " + (error.message || "Unknown error."); }
  finally { event.currentTarget.disabled = false; }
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
