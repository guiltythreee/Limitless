"use strict";
const CACHE_PREFIX = "limitless-competition-app-";
const CACHE_NAME = CACHE_PREFIX + "v2";
const MANIFEST_URL = "/competition/offline-manifest.json";
const APP_URLS = new Set(["/competition/", "/competition", "/competition/index.html"]);
async function readManifest() {
  const response = await fetch(MANIFEST_URL, { cache: "no-store" });
  if (!response.ok) throw new Error("Competition offline manifest unavailable");
  const manifest = await response.json();
  if (manifest.version !== 1 || !Array.isArray(manifest.assets) ||
      manifest.assets.some(path => typeof path !== "string" || !path.startsWith("/") || path.includes(".."))) {
    throw new Error("Invalid Competition offline manifest");
  }
  return manifest.assets;
}
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    try {
      const assets = await readManifest();
      const cache = await caches.open(CACHE_NAME);
      await cache.addAll([...assets, MANIFEST_URL]);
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
  const isNavigation = request.mode === "navigate" && APP_URLS.has(url.pathname);
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    if (isNavigation) {
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put("/competition/index.html", response.clone());
        return response;
      } catch {
        return (await cache.match("/competition/index.html")) || Response.error();
      }
    }
    const manifestResponse = await cache.match(MANIFEST_URL);
    if (!manifestResponse) return fetch(request);
    const manifest = await manifestResponse.json();
    if (!manifest.assets.includes(url.pathname)) return fetch(request);
    const cached = await cache.match(url.pathname);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(url.pathname, response.clone());
      return response;
    } catch { return Response.error(); }
  })());
});
