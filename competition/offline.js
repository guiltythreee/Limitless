(function () {
  "use strict";
  var status;
  function setStatus(message, state) {
    if (!status) {
      status = document.createElement("p");
      status.id = "competition-offline-status";
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      status.style.cssText = "margin:8px auto;padding:7px 12px;max-width:1180px;border:1px solid var(--comp-border,rgba(232,203,139,.25));border-radius:8px;color:var(--comp-muted,#c9bd9b);font:12px/1.5 Arial,sans-serif";
      var main = document.querySelector("main");
      if (main) main.prepend(status);
    }
    if (status) { status.textContent = message; status.dataset.state = state || "info"; }
  }
  function onlineState() {
    setStatus(navigator.onLine
      ? "Competition workspace · app assets saved for offline use"
      : "Offline mode · local campaign progress remains available; account refreshes need internet",
      navigator.onLine ? "ready" : "offline");
  }
  window.addEventListener("online", onlineState);
  window.addEventListener("offline", onlineState);
  onlineState();
  if (!("serviceWorker" in navigator)) {
    setStatus("Offline app caching is unavailable in this browser; local progress still works while this page is open.", "unsupported");
    return;
  }
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("/competition/offline-sw.js", { scope: "/competition/" })
      .then(function () { return navigator.serviceWorker.ready; })
      .then(function () {
        if (navigator.onLine) setStatus("Competition app ready offline · campaign data stays in this browser", "ready");
      })
      .catch(function () {
        setStatus("Offline app cache could not be prepared. Your local campaign data is unchanged.", "error");
      });
  });
})();
