'use strict';
// Bump the version whenever the reviewed asset set or worker behavior changes.
// Only application/runtime files belong here; learner documents stay in Lectern IndexedDB.
const CACHE_NAME = "limitless-lectern-app-v4";
const CACHE_PREFIX = "limitless-lectern-app-";
const SCOPE_URL = self.registration.scope;
const MANIFEST_URL = new URL("offline-manifest.json", SCOPE_URL).href;
let allowedPathsPromise;

function validateManifest(manifest) {
  if (!manifest || manifest.schemaVersion !== 1 || !Array.isArray(manifest.assets) || !manifest.assets.length) throw new Error("Lectern offline app manifest is invalid.");
  const paths = new Set(["/tools/lectern/", "/tools/lectern/index.html", "/tools/lectern/offline-manifest.json"]);
  for (const value of manifest.assets) {
    if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//")) throw new Error("Lectern offline app manifest contains an invalid path.");
    const url = new URL(value, self.location.origin);
    if (url.origin !== self.location.origin || url.search || url.hash) throw new Error("Lectern offline app assets must be same-origin paths without query strings.");
    const allowedShared = ["/theme.css", "/theme-backgrounds.css", "/site-header.css", "/shared/visual/foundation.css", "/compass-favicon.png"].includes(url.pathname) ||
      url.pathname.startsWith("/shared/visual/") || url.pathname.startsWith("/themes/shared/") || url.pathname.startsWith("/shared/pdf/") || url.pathname.startsWith("/shared/epub/");
    if (!url.pathname.startsWith("/tools/lectern/") && !allowedShared) {
      throw new Error("Lectern offline app asset is outside its reviewed runtime allowlist: " + url.pathname);
    }
    if (/\.(?:pdf|epub|md|csv)$/i.test(url.pathname) || /(?:^|\/)(?:api|supabase|auth|uploads|private|user-data|lessons|question-bank|answers)(?:\/|$)/i.test(url.pathname)) {
      throw new Error("Lectern offline app cache rejected content, API or private data: " + url.pathname);
    }
    paths.add(url.pathname);
  }
  return paths;
}

async function getAllowedPaths() {
  if (!allowedPathsPromise) {
    allowedPathsPromise = (async () => {
      const cache = await caches.open(CACHE_NAME);
      const response = await cache.match(MANIFEST_URL) || await fetch(MANIFEST_URL);
      if (!response.ok || response.type === "opaque") throw new Error("Lectern offline manifest is unavailable.");
      return validateManifest(await response.json());
    })().catch(error => { allowedPathsPromise = null; throw error; });
  }
  return allowedPathsPromise;
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    try {
      const manifestResponse = await fetch(MANIFEST_URL, { cache: "reload" });
      if (!manifestResponse.ok || manifestResponse.type === "opaque") throw new Error("Lectern offline manifest could not be fetched.");
      const manifestForCache = manifestResponse.clone();
      const paths = validateManifest(await manifestResponse.json());
      const cache = await caches.open(CACHE_NAME);
      await cache.put(MANIFEST_URL, manifestForCache);
      for (const path of paths) {
        const url = new URL(path, self.location.origin).href;
        const response = await fetch(url, { cache: "reload" });
        if (!response.ok || response.type === "opaque") throw new Error("Required Lectern app asset unavailable: " + path);
        await cache.put(url, response);
      }
      await self.skipWaiting();
    } catch (error) {
      await caches.delete(CACHE_NAME);
      throw error;
    }
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const isLecternNavigation = request.mode === "navigate" && (url.pathname === "/tools/lectern/" || url.pathname === "/tools/lectern/index.html");
  const candidate = url.pathname.startsWith("/tools/lectern/") || url.pathname.startsWith("/shared/pdf/") || url.pathname.startsWith("/shared/epub/") || ["/theme.css", "/theme-backgrounds.css", "/site-header.css", "/shared/visual/foundation.css", "/compass-favicon.png"].includes(url.pathname) || url.pathname.startsWith("/themes/shared/");
  if (!isLecternNavigation && !candidate) return;
  event.respondWith((async () => {
    const paths = await getAllowedPaths();
    if (!isLecternNavigation && !paths.has(url.pathname)) return fetch(request);
    const cache = await caches.open(CACHE_NAME);
    if (isLecternNavigation) {
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put("/tools/lectern/index.html", response.clone());
        return response;
      } catch {
        return (await cache.match("/tools/lectern/index.html")) || Response.error();
      }
    }
    const cached = await cache.match(url.pathname);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && paths.has(url.pathname)) await cache.put(url.pathname, response.clone());
      return response;
    } catch { return Response.error(); }
  })());
});
