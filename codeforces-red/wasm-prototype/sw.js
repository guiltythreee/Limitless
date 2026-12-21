'use strict';
const SHELL_CACHE = 'limitless-codeforces-wasm-prototype-shell-v1';
const COMPILER_CACHE = 'limitless-codeforces-compiler-v1';
const COMPILER_ORIGIN = 'https://cdn.jsdelivr.net';
const COMPILER_PREFIX = '/npm/@yowasp/clang@22.0.0-git20542-10/';
const PROTOTYPE_PREFIX = '/codeforces-red/wasm-prototype/';

async function notifyCompilerCache(status, url, error) {
  const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  for (const client of clients) {
    client.postMessage({ type: 'compiler-cache', status, url, error: error || null });
  }
}

self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('limitless-codeforces-wasm-prototype-shell-') && key !== SHELL_CACHE)
      .map(key => caches.delete(key)));
    await Promise.all(keys
      .filter(key => key.startsWith('limitless-codeforces-compiler-') && key !== COMPILER_CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'get-version' && event.ports?.[0]) {
    event.ports[0].postMessage({ shellCache: SHELL_CACHE, compilerCache: COMPILER_CACHE });
  }
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  // Cache only the exact, immutable compiler package. This service worker is scoped
  // to the prototype route and does not change the production Codeforces app worker.
  if (url.origin === COMPILER_ORIGIN && url.pathname.startsWith(COMPILER_PREFIX)) {
    event.respondWith((async () => {
      const cache = await caches.open(COMPILER_CACHE);
      const cached = await cache.match(request);
      if (cached) {
        await notifyCompilerCache('hit', url.href);
        return cached;
      }
      try {
        const response = await fetch(request);
        if (response.ok && response.type !== 'opaque' && !request.headers.has('range')) {
          try {
            await cache.put(request, response.clone());
            await notifyCompilerCache('stored', url.href);
          } catch (error) {
            await notifyCompilerCache('storage-failed', url.href, error?.message || String(error));
          }
        }
        return response;
      } catch (error) {
        const fallback = await cache.match(request);
        if (fallback) {
          await notifyCompilerCache('offline-hit', url.href);
          return fallback;
        }
        await notifyCompilerCache('miss', url.href, error?.message || String(error));
        return Response.error();
      }
    })());
    return;
  }

  if (url.origin !== self.location.origin || !url.pathname.startsWith(PROTOTYPE_PREFIX)) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(SHELL_CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(request, response.clone());
        return response;
      } catch {
        return (await cache.match(request)) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(SHELL_CACHE);
    const cached = await cache.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  })());
});
