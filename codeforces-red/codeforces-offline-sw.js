'use strict';
const CACHE = 'limitless-codeforces-shell-v3';
const COMPILER_CACHE = 'limitless-codeforces-compiler-v1';
const COMPILER_ORIGIN = 'https://cdn.jsdelivr.net';
const COMPILER_PREFIX = '/npm/@yowasp/clang@22.0.0-git20542-10/';
const PROTOTYPE_PREFIX = '/codeforces-red/wasm-prototype/';
const FIXTURE_PATH = '/codeforces-red/wasm-compat/fixtures.json';
const SHELL = [
  '/codeforces-red/',
  '/codeforces-red/index.html',
  '/codeforces-red/codeforces-red.css',
  '/codeforces-red/codeforces-problems.css',
  '/codeforces-red/codeforces-contests.css',
  '/codeforces-red/cp-learning-centre.css',
  '/codeforces-red/storage-health.css',
  '/codeforces-red/codeforces-red.js',
  '/codeforces-red/codeforces-problems.js',
  '/codeforces-red/codeforces-practice.js',
  '/codeforces-red/codeforces-offline.js',
  '/codeforces-red/codeforces-contests.js',
  '/codeforces-red/cp-learning-centre.js',
  '/codeforces-red/icpc-regional.js',
  '/codeforces-red/storage-health-core.js',
  '/codeforces-red/storage-health-ui.js',
  '/theme.css',
  '/hub-theme.css',
  '/site-theme.js',
  '/hub-theme.js',
  '/supabase/config.js',
  '/supabase/client.js',
  '/supabase/cloud-sync.js',
  '/supabase/auth.js',
  '/favicon.svg'
];

async function notifyCompilerCache(status, url, error) {
  const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  for (const client of clients) {
    client.postMessage({ type: 'compiler-cache', status, url, error: error || null });
  }
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(SHELL.map(async path => {
      const response = await fetch(path, { cache: 'reload' });
      if (!response.ok || response.type === 'opaque') {
        throw new Error('Required offline shell asset unavailable: ' + path);
      }
      await cache.put(path, response);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('limitless-codeforces-shell-') && key !== CACHE)
      .map(key => caches.delete(key)));
    await Promise.all(keys
      .filter(key => key.startsWith('limitless-codeforces-compiler-') && key !== COMPILER_CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'get-version' && event.ports?.[0]) {
    event.ports[0].postMessage({ shellCache: CACHE, compilerCache: COMPILER_CACHE });
  }
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  // The compiler is a static, version-pinned toolchain, not a remote execution API.
  // Cache successful CORS responses separately from the Codeforces app shell so the
  // ~100 MiB unpacked toolchain can be reused offline without polluting problem packages.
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

  if (url.origin !== self.location.origin) return;

  // Cache each Codeforces-area document under its own path. In particular, a prototype
  // subroute must never overwrite the canonical /codeforces-red/index.html shell entry.
  if (request.mode === 'navigate' && url.pathname.startsWith('/codeforces-red/')) {
    const key = url.pathname === '/codeforces-red/' || url.pathname === '/codeforces-red/index.html'
      ? '/codeforces-red/index.html'
      : url.pathname;
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(key, response.clone());
        return response;
      } catch {
        return (await cache.match(key)) || (await cache.match('/codeforces-red/index.html')) || Response.error();
      }
    })());
    return;
  }

  const isPrototypeAsset = url.pathname.startsWith(PROTOTYPE_PREFIX) || url.pathname === FIXTURE_PATH;
  if (SHELL.includes(url.pathname) || isPrototypeAsset) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    })());
  }
});
