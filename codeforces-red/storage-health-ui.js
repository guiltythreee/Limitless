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
    if (busy) return { busy: true, supported: false, granted: false };
    busy = true;
    render();
    let result = { supported: false, granted: null, usage: null, quota: null };
    try {
      const manager = navigator.storage;
      if (!manager) {
        storageInfo = "This browser does not expose storage-management controls.";
      } else {
        const supported = typeof manager.persist === "function";
        const granted = supported ? await manager.persist() : null;
        const estimate = typeof manager.estimate === "function" ? await manager.estimate() : null;
        const usage = typeof estimate?.usage === "number" ? formatBytes(estimate.usage) : "unknown";
        const quota = typeof estimate?.quota === "number" ? formatBytes(estimate.quota) : "unknown";
        const message = granted === null ? "Persistent-storage requests are not supported."
          : granted ? "Persistent storage was granted." : "The browser declined persistent storage.";
        storageInfo = message + " Estimated origin storage: " + usage + " used of " + quota + ".";
        result = { supported, granted, usage: estimate?.usage ?? null, quota: estimate?.quota ?? null };
      }
    } catch (error) {
      storageInfo = "The browser could not complete the storage-protection request.";
      result = { supported: true, granted: false, error: error?.message || "Storage protection request failed." };
    } finally {
      busy = false;
      render();
    }
    return result;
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
    const hasIssues = issues.length > 0;
    if (!banner) {
      banner = node("aside", "cf-storage-health");
      document.body.appendChild(banner);
    }
    banner.setAttribute("role", hasIssues ? "alert" : "status");
    banner.setAttribute("aria-live", hasIssues ? "assertive" : "polite");
    banner.replaceChildren();
    banner.appendChild(node("strong", "cf-storage-health__title", hasIssues ? "Browser storage needs attention" : "Browser storage status"));
    if (hasIssues) {
      const list = node("ul", "cf-storage-health__list");
      issues.forEach((issue) => {
        const item = node("li", "cf-storage-health__item");
        item.appendChild(node("p", "", issue.owner + ": " + issue.message));
        if (issue.diagnostic) {
          const technical = node("details", "cf-storage-health__technical");
          technical.open = true;
          technical.appendChild(node("summary", "", "Technical details"));
          technical.appendChild(node("pre", "cf-storage-health__diagnostic", issue.diagnostic));
          item.appendChild(technical);
        }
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
    }
    const protect = node("button", "cf-storage-health__button", "Request storage protection and check quota");
    protect.type = "button";
    protect.disabled = busy;
    protect.addEventListener("click", () => void requestStorageProtection());
    banner.appendChild(protect);
    if (storageInfo) banner.appendChild(node("p", "cf-storage-health__hint", storageInfo));
    banner.appendChild(node("p", "cf-storage-health__footnote", "Persistent storage can reduce automatic eviction. It cannot protect against clearing site data, browser-profile loss or device failure."));
  }

  window.LimitlessStorageHealthUI = Object.freeze({ requestStorageProtection });
  window.addEventListener("limitless:storage-health-changed", (event) => {
    issues = Array.isArray(event.detail) ? event.detail : [];
    render();
  });
  if (window.LimitlessStorageHealth) issues = window.LimitlessStorageHealth.getIssues();
  render();
})();
