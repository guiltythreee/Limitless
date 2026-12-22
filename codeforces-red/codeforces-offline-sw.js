'use strict';
const CACHE = 'limitless-codeforces-shell-v4';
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
  '/codeforces-red/codeforces-execution.js',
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
    await Promise.all(keys.filter(key => key.startsWith('limitless-codeforces-shell-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate' && url.pathname.startsWith('/codeforces-red/')) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE);
          cache.put('/codeforces-red/index.html', response.clone());
        }
        return response;
      } catch {
        return (await caches.match('/codeforces-red/index.html')) || Response.error();
      }
    })());
    return;
  }
  if (SHELL.includes(url.pathname)) {
    event.respondWith((async () => {
      const cached = await caches.match(url.pathname);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) (await caches.open(CACHE)).put(url.pathname, response.clone());
      return response;
    })());
  }
});
