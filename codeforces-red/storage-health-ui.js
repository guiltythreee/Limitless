(function () {
  "use strict";
  let issues = [];
  let storageInfo = "";
  let busy = false;
  let banner = null;

  function node(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function formatBytes(value) {
    if (value < 1024) return value + " B";
    if (value < 1024 * 1024) return (value / 1024).toFixed(1) + " KB";
    return (value / (1024 * 1024)).toFixed(1) + " MB";
  }

  async function requestStorageProtection() {
    if (busy) return;
    busy = true;
    render();
    try {
      const manager = navigator.storage;
      if (!manager) {
        storageInfo = "This browser does not expose storage-management controls.";
      } else {
        const granted = typeof manager.persist === "function" ? await manager.persist() : null;
        const estimate = typeof manager.estimate === "function" ? await manager.estimate() : null;
        const usage = typeof estimate?.usage === "number" ? formatBytes(estimate.usage) : "unknown";
        const quota = typeof estimate?.quota === "number" ? formatBytes(estimate.quota) : "unknown";
        const result = granted === null ? "Persistent-storage requests are not supported."
          : granted ? "Persistent storage was granted." : "The browser declined persistent storage.";
        storageInfo = result + " Estimated origin storage: " + usage + " used of " + quota + ".";
      }
    } catch {
      storageInfo = "The browser could not complete the storage-protection request.";
    } finally {
      busy = false;
      render();
    }
  }

  async function retryIssue(issue) {
    if (!issue.retry || busy) return;
    busy = true;
    render();
    try { await issue.retry(); }
    catch { /* the storage owner publishes the recoverable error */ }
    finally { busy = false; render(); }
  }

  function render() {
    if (!issues.length && !storageInfo) {
      if (banner) banner.remove();
      banner = null;
      return;
    }
    if (!banner) {
      banner = node("aside", "cf-storage-health");
      banner.setAttribute("role", "alert");
      banner.setAttribute("aria-live", "assertive");
      document.body.appendChild(banner);
    }
    banner.replaceChildren();
    banner.appendChild(node("strong", "cf-storage-health__title", "Browser storage needs attention"));
    const list = node("ul", "cf-storage-health__list");
    issues.forEach((issue) => {
      const item = node("li", "cf-storage-health__item");
      item.appendChild(node("p", "", issue.owner + ": " + issue.message));
      if (issue.operation === "read") {
        item.appendChild(node("p", "cf-storage-health__hint", "Do not clear site data or assume new changes are saved. A failed read will not be replaced with empty defaults."));
      } else if (issue.operation === "write") {
        item.appendChild(node("p", "cf-storage-health__hint", "Unsaved changes are held only in this open tab; a reload or closed tab can lose them."));
      }
      if (issue.retry) {
        const retry = node("button", "cf-storage-health__button", issue.operation === "read" ? "Retry reading saved progress" : "Retry save");
        retry.type = "button";
        retry.disabled = busy;
        retry.addEventListener("click", () => void retryIssue(issue));
        item.appendChild(retry);
      }
      list.appendChild(item);
    });
    banner.appendChild(list);
    const protect = node("button", "cf-storage-health__button", "Request storage protection and check quota");
    protect.type = "button";
    protect.disabled = busy;
    protect.addEventListener("click", () => void requestStorageProtection());
    banner.appendChild(protect);
    if (storageInfo) banner.appendChild(node("p", "cf-storage-health__hint", storageInfo));
    banner.appendChild(node("p", "cf-storage-health__footnote", "Persistent storage can reduce automatic eviction. It cannot protect against clearing site data, browser-profile loss or device failure."));
  }

  window.addEventListener("limitless:storage-health-changed", (event) => {
    issues = Array.isArray(event.detail) ? event.detail : [];
    render();
  });
  if (window.LimitlessStorageHealth) issues = window.LimitlessStorageHealth.getIssues();
  render();
})();
