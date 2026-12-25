(function () {
  "use strict";
  const status = document.getElementById("lectern-offline-status");
  if (!status) return;
  const CACHE_NAME = "limitless-lectern-app-v5";
  function message(text) { status.textContent = text; }
  async function check() {
    const ready = await caches.has(CACHE_NAME);
    message(ready
      ? "Lectern app ready offline. Your PDF/EPUB book files, notes and reading progress remain in local device storage; the app cache contains application assets only."
      : "Lectern is online, but its offline app cache is not ready yet.");
  }
  async function setup() {
    if (!("serviceWorker" in navigator) || !window.isSecureContext) { message("This browser cannot enable offline app availability."); return; }
    const registration = await navigator.serviceWorker.register("./offline-sw.js", { scope: "./" });
    registration.update().catch(() => {});
    await navigator.serviceWorker.ready;
    await check();
    navigator.serviceWorker.addEventListener("controllerchange", () => check().catch(() => {}));
  }
  window.addEventListener("online", () => check().catch(() => {}));
  window.addEventListener("offline", () => {
    caches.has(CACHE_NAME).then(ready => message(ready
      ? "Offline: Lectern app is available. Your book files and annotations remain in local device storage; only app assets are cached."
      : "Offline: Lectern has not finished preparing its app cache on this device."));
  });
  setup().catch(error => message("Lectern offline setup could not finish: " + (error?.message || "service worker registration failed.")));
})();
