'use strict';
const CACHE = 'limitless-codeforces-shell-v11';
// Filled only when the learner downloads the offline compiler.
const COMPILER_CACHE = 'limitless-codeforces-compiler-v1';
const COMPILER_PREFIX = '/codeforces-red/wasm-prototype/';
const KATEX_BASE = 'https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/';
const KATEX_CSS = KATEX_BASE + 'katex.min.css';
const KATEX_SCRIPTS = [KATEX_BASE + 'katex.min.js', KATEX_BASE + 'contrib/auto-render.min.js'];
const SHELL = [
  '/codeforces-red/',
  '/codeforces-red/index.html',
  '/codeforces-red/workspace.html',
  '/codeforces-red/virtual-contests.html',
  '/codeforces-red/workspace.mjs',
  '/codeforces-red/workspace-ids.mjs',
  '/codeforces-red/workspace-navigation.css',
  '/codeforces-red/featured-contests.mjs',
  '/codeforces-red/contest-round.mjs',
  '/competition/codeforces-api.mjs',
  '/codeforces-red/codeforces-red.css',
  '/codeforces-red/codeforces-problems.css',
  '/codeforces-red/codeforces-contests.css',
  '/codeforces-red/cp-learning-centre.css',
  '/codeforces-red/storage-health.css',
  '/codeforces-red/codeforces-red.js',
  '/codeforces-red/codeforces-problems.js',
  '/codeforces-red/codeforces-analytics-ui.js',
  '/codeforces-red/codeforces-analytics.mjs',
  '/codeforces-red/codeforces-submission-state.mjs',
  '/codeforces-red/codeforces-practice.js',
  '/codeforces-red/codeforces-execution.js',
  '/codeforces-red/codeforces-local-compiler.js',
  '/codeforces-red/codeforces-stress-workbench.js',
  '/codeforces-red/codeforces-stress-generators.js',
  '/codeforces-red/codeforces-stress.js',
  '/competition/learning-intelligence.mjs',
  '/shared/studies/intelligence.mjs',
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
    try {
    const cache = await caches.open(CACHE);
    await Promise.all(SHELL.map(async path => {
      const response = await fetch(path, { cache: 'reload' });
      if (!response.ok || response.type === 'opaque') {
        throw new Error('Required offline shell asset unavailable: ' + path);
      }
      await cache.put(path, response);
    }));

    // Math is part of a saved statement's offline dependency closure. Cache the
    // KaTeX renderer, auto-render extension, stylesheet and every font referenced
    // by that stylesheet before claiming the app shell is ready.
    const katexCssResponse = await fetch(KATEX_CSS, { cache: 'reload', mode: 'cors' });
    if (!katexCssResponse.ok || katexCssResponse.type === 'opaque') {
      throw new Error('Required offline KaTeX stylesheet unavailable: ' + KATEX_CSS);
    }
    await cache.put(KATEX_CSS, katexCssResponse.clone());
    const katexCss = await katexCssResponse.text();
    const katexFonts = [...katexCss.matchAll(/url\(\s*(['"]?)([^)'"]+)\1\s*\)/g)]
      .map(match => new URL(match[2], KATEX_CSS).href)
      .filter(url => url.startsWith(KATEX_BASE) && /\.(?:woff2?|ttf|otf)(?:[?#].*)?$/i.test(url));
    const requiredKatexFonts = katexFonts.filter(url => /\.(?:woff2?)(?:[?#].*)?$/i.test(url));
    const optionalKatexFonts = katexFonts.filter(url => /\.(?:ttf|otf)(?:[?#].*)?$/i.test(url));
    const requiredKatexAssets = [...new Set([...KATEX_SCRIPTS, ...requiredKatexFonts])];
    await Promise.all(requiredKatexAssets.map(async url => {
      const response = await fetch(url, { cache: 'reload', mode: 'cors' });
      if (!response.ok || response.type === 'opaque') {
        throw new Error('Required offline KaTeX asset unavailable: ' + url);
      }
      await cache.put(url, response);
    }));
    // TTF/OTF are legacy CSS fallbacks. Cache them when available, but a missing
    // fallback must not prevent the WOFF/WOFF2-backed offline shell from installing.
    await Promise.all(optionalKatexFonts.map(async url => {
      try {
        const response = await fetch(url, { cache: 'reload', mode: 'cors' });
        if (response.ok && response.type !== 'opaque') await cache.put(url, response);
      } catch { /* optional fallback font */ }
    }));
    await self.skipWaiting();
    } catch (error) {
      const detail = String(error?.message || error);
      console.error('Codeforces offline shell installation failed:', detail);
      const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const client of clients) {
        client.postMessage({ type: 'limitless-codeforces-offline-install-error', message: detail });
      }
      throw error;
    }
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
  if (url.origin === 'https://cdnjs.cloudflare.com' && url.href.startsWith(KATEX_BASE)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok && response.type !== 'opaque') await cache.put(request, response.clone());
      return response;
    })());
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith(COMPILER_PREFIX)) {
    event.respondWith((async () => {
      const cache = await caches.open(COMPILER_CACHE);
      // The download itself asks for no-store and must reach the network.
      const cached = request.cache === 'no-store' ? null : await cache.match(url.pathname);
      return cached || fetch(request);
    })());
    return;
  }
  const pages = {
    '/codeforces-red/': '/codeforces-red/index.html',
    '/codeforces-red/index.html': '/codeforces-red/index.html',
    '/codeforces-red/workspace.html': '/codeforces-red/workspace.html',
    '/codeforces-red/virtual-contests.html': '/codeforces-red/virtual-contests.html'
  };
  if (request.mode === 'navigate' && pages[url.pathname]) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE);
          await cache.put(pages[url.pathname], response.clone());
        }
        return response;
      } catch {
        return (await caches.match(pages[url.pathname])) || Response.error();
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



