"use strict";

// This worker controls only /downloads/. It caches the manager shell and its
// one shared adapter module; it never caches course payloads or learner data.
// Bump this cache version whenever the shell asset set or worker behavior changes.
// A new worker stages into a separate cache; activation removes older shell versions
// only after the replacement has installed successfully.
const CACHE_NAME = "limitless-downloads-shell-v5";
const SCOPE_URL = self.registration.scope;
const SHELL_ASSETS = [
  new URL("./", SCOPE_URL).href,
  new URL("./index.html", SCOPE_URL).href,
  new URL("./downloads.css", SCOPE_URL).href,
  new URL("./downloads.mjs", SCOPE_URL).href,
  new URL("./math-offline.mjs", SCOPE_URL).href,
  new URL("../shared/offline/downloads-manager.mjs", SCOPE_URL).href,
  new URL("../shared/offline/downloads-adapter-registry.mjs", SCOPE_URL).href
];
const SHELL_PATHS = new Set(SHELL_ASSETS.map(url => new URL(url).pathname));

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      await cache.addAll(SHELL_ASSETS);
      await self.skipWaiting();
    } catch (error) {
      // Do not leave a partial shell cache behind after a failed worker update.
      await caches.delete(CACHE_NAME);
      throw error;
    }
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter(name => name.startsWith("limitless-downloads-shell-") && name !== CACHE_NAME)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !SHELL_PATHS.has(url.pathname)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    return fetch(request);
  })());
});
