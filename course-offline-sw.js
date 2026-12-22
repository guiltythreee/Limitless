// One worker instance per saved study-section scope. Course content stays in browser storage.
const META = "limitless-course-offline-meta-v1";
const PREFIX = "limitless-course-offline-v1-";
const scope = new URL(self.registration.scope);
const id = scope.pathname.split("/").filter(Boolean)[0];
const stateUrl = new URL(".offline-course-state", scope).href;
const manifestUrl = new URL("/offline-course-packs/" + id + ".json", scope.origin).href;
let operation = null;
let lastCheck = 0;

async function readState() {
  const response = await (await caches.open(META)).match(stateUrl);
  return response ? response.json() : null;
}
function notify(port, message) {
  try { if (port) port.postMessage(message); } catch (_) { /* The page may have closed. */ }
}
async function installPack(port, existingOnly) {
  const previous = await readState();
  if (existingOnly && !previous) return { ready: false, changed: false };
  const response = await fetch(manifestUrl, { cache: "no-store" });
  if (!response.ok) throw new Error("The course manifest is unavailable.");
  const manifest = await response.json();
  if (manifest.schemaVersion !== 1 || manifest.id !== id || !Array.isArray(manifest.assets) ||
      !manifest.version || !manifest.assets.includes("/" + id + "/index.html"))
    throw new Error("The course manifest is incomplete.");
  if (previous?.version === manifest.version) return { ready: true, changed: false };
  const cacheName = PREFIX + id + "-" + manifest.version;
  await caches.delete(cacheName);
  const cache = await caches.open(cacheName);
  let completed = 0;
  try {
    // Keep requests bounded and retain the previous complete pack until this one is ready.
    for (let i = 0; i < manifest.assets.length; i += 6) {
      await Promise.all(manifest.assets.slice(i, i + 6).map(async path => {
        const url = new URL(path, scope.origin);
        if (url.origin !== scope.origin) throw new Error("A course asset is outside this site.");
        const asset = await fetch(url.href, { cache: "no-store" });
        if (!asset.ok) throw new Error("Could not save " + path + " (HTTP " + asset.status + ").");
        await cache.put(url.href, asset);
        notify(port, { type: "PROGRESS", completed: ++completed, total: manifest.assets.length });
      }));
    }
    const latest = await fetch(manifestUrl, { cache: "no-store" });
    if (!latest.ok || (await latest.json()).version !== manifest.version)
      throw new Error("The course changed while saving. Please retry.");
    const state = { version: manifest.version, cacheName, previousCache: previous?.cacheName || null };
    await (await caches.open(META)).put(stateUrl, new Response(JSON.stringify(state), {
      headers: { "Content-Type": "application/json" }
    }));
    if (previous?.previousCache && previous.previousCache !== state.previousCache)
      await caches.delete(previous.previousCache);
    return { ready: true, changed: true };
  } catch (error) {
    await caches.delete(cacheName);
    throw error;
  }
}
function queueInstall(port, existingOnly) {
  if (!operation) operation = installPack(port, existingOnly).finally(() => { operation = null; });
  return operation;
}
async function removePack() {
  if (operation) await operation.catch(() => {});
  const state = await readState();
  const meta = await caches.open(META);
  await meta.delete(stateUrl);
  if (state?.cacheName) await caches.delete(state.cacheName);
  if (state?.previousCache) await caches.delete(state.previousCache);
}
self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
self.addEventListener("message", event => {
  const port = event.ports && event.ports[0];
  const type = event.data?.type;
  if (type === "COURSE_STATUS") {
    event.waitUntil(readState().then(state => notify(port, { type: "STATUS", ready: !!state, version: state?.version })));
  } else if (type === "COURSE_SAVE" || type === "COURSE_REFRESH") {
    event.waitUntil(queueInstall(port, type === "COURSE_REFRESH")
      .then(result => notify(port, { type: "COMPLETE", ...result }))
      .catch(error => notify(port, { type: "ERROR", message: error.message })));
  } else if (type === "COURSE_REMOVE") {
    event.waitUntil(removePack().then(() => notify(port, { type: "REMOVED" }))
      .catch(error => notify(port, { type: "ERROR", message: error.message })));
  }
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== scope.origin) return;
  if (request.mode === "navigate" && url.pathname.startsWith(scope.pathname) &&
      Date.now() - lastCheck > 300000) {
    lastCheck = Date.now();
    event.waitUntil(queueInstall(null, true).catch(() => {}));
  }
  event.respondWith((async () => {
    const state = await readState();
    if (!state) return fetch(request);
    const paths = [url.pathname];
    if (request.mode === "navigate") {
      if (url.pathname.endsWith("/")) paths.push(url.pathname + "index.html");
      else paths.push(url.pathname + "/index.html", url.pathname + ".html");
    }
    for (const name of [state.cacheName, state.previousCache].filter(Boolean)) {
      const cache = await caches.open(name);
      for (const path of paths) {
        const hit = await cache.match(new URL(path, scope.origin).href, { ignoreSearch: true });
        if (hit) return hit;
      }
    }
    return fetch(request);
  })());
});
