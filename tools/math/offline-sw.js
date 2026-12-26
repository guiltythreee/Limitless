'use strict';

const PACK_PREFIX = 'limitless-math-offline-pack-';
const STAGE_PREFIX = 'limitless-math-offline-stage-';
const INTERNAL_HEADER = 'X-Limitless-Offline-Internal';
// The Math Trainer page may cache only these explicitly reviewed shared,
// pure-JavaScript dependencies outside its otherwise narrow worker scope.
const ALLOWED_SHARED_ASSETS = new Set([
  '/shared/rewards.mjs',
  '/shared/studies/intelligence.mjs',
]);
const SCOPE_URL = self.registration.scope;
const MANIFEST_URL = new URL('offline-manifest.json', SCOPE_URL).href;
const MARKER_URL = new URL('.offline-pack-complete', SCOPE_URL).href;
let manifestPromise = null;
let packOperation = Promise.resolve();

function enqueuePackOperation(operation) {
  packOperation = packOperation.then(operation, operation);
  return packOperation;
}

function send(port, message) {
  try { if (port) port.postMessage(message); } catch (_) { /* page may have closed */ }
}

function cacheId(name) {
  const value = Number.parseInt(name.slice(PACK_PREFIX.length), 36);
  return Number.isFinite(value) ? value : 0;
}

async function findActiveCache() {
  const names = (await caches.keys())
    .filter(name => name.startsWith(PACK_PREFIX))
    .sort((a, b) => cacheId(b) - cacheId(a));
  for (const name of names) {
    const cache = await caches.open(name);
    if (await cache.match(MARKER_URL)) return cache;
  }
  return null;
}

async function fetchLatestManifest() {
  const response = await fetch(MANIFEST_URL, {
    cache: 'no-store',
    headers: { [INTERNAL_HEADER]: '1' },
  });
  if (!response.ok) throw new Error('Offline app asset manifest could not be fetched.');
  const manifest = await response.json();
  manifestPromise = Promise.resolve(manifest);
  return manifest;
}

async function cleanupIncompleteCaches() {
  const names = await caches.keys();
  let removed = 0;
  for (const name of names) {
    if (name.startsWith(STAGE_PREFIX)) {
      if (await caches.delete(name)) removed += 1;
      continue;
    }
    if (!name.startsWith(PACK_PREFIX)) continue;
    const cache = await caches.open(name);
    if (!(await cache.match(MARKER_URL)) && await caches.delete(name)) removed += 1;
  }
  return removed;
}

async function loadManifest(preferNetwork = false) {
  // A user-requested refresh must not reuse the previous pack's cached manifest.
  if (preferNetwork) return fetchLatestManifest();
  if (manifestPromise) return manifestPromise;
  manifestPromise = (async () => {
    const active = await findActiveCache();
    const cached = active && await active.match(MANIFEST_URL);
    if (cached) return cached.json();
    return fetchLatestManifest();
  })();
  try {
    return await manifestPromise;
  } catch (error) {
    manifestPromise = null;
    throw error;
  }
}

function validateManifest(manifest) {
  if (!manifest || manifest.schemaVersion !== 1 || !Array.isArray(manifest.assets) || !manifest.assets.length) {
    throw new Error('Offline app manifest is invalid.');
  }
  return manifest.assets.map(asset => {
    const url = new URL(asset, SCOPE_URL);
    if (url.origin !== self.location.origin) throw new Error('Offline app cache cannot include cross-origin assets.');
    if (url.search || url.hash) throw new Error('Offline app assets cannot include query strings or fragments.');
    const scopePath = new URL(SCOPE_URL).pathname;
    if (!url.pathname.startsWith(scopePath) && !ALLOWED_SHARED_ASSETS.has(url.pathname)) {
      throw new Error('App asset is outside the service-worker scope and shared dependency allowlist.');
    }
    const segments = url.pathname.split('/').filter(Boolean);
    const forbidden = new Set([
      'supabase', 'api', 'rest', 'graphql', 'auth', 'uploads', 'user-uploads',
      'user-content', 'attachments', 'private', 'user-data'
    ]);
    if (segments.some(segment => forbidden.has(segment)) || /\.(?:pdf|epub)$/i.test(url.pathname)) {
      throw new Error('Offline app cache rejected a private, authenticated or uploaded asset.');
    }
    return url.href;
  });
}

async function downloadPack(port) {
  let stageName = null;
  let finalName = null;
  try {
    // A prior worker may have been terminated before its catch cleanup ran.
    // Prune only this section's abandoned staging and unmarked promotion caches.
    await cleanupIncompleteCaches();
    const manifest = await loadManifest(true);
    const assets = validateManifest(manifest);
    const id = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
    stageName = STAGE_PREFIX + id;
    finalName = PACK_PREFIX + id;
    await caches.delete(stageName);
    await caches.delete(finalName);
    const stage = await caches.open(stageName);

    for (let index = 0; index < assets.length; index += 1) {
      const url = assets[index];
      const response = await fetch(url, {
        cache: 'reload',
        headers: { [INTERNAL_HEADER]: '1' },
      });
      if (!response.ok) throw new Error('App asset fetch failed (' + response.status + '): ' + url);
      await stage.put(url, response.clone());
      send(port, { type: 'PROGRESS', completed: index + 1, total: assets.length });
    }

    const finalCache = await caches.open(finalName);
    for (const request of await stage.keys()) {
      const response = await stage.match(request);
      if (!response) throw new Error('A staged offline asset disappeared before activation.');
      await finalCache.put(request, response);
    }
    const marker = {
      id,
      completedAt: Date.now(),
      schemaVersion: manifest.schemaVersion,
      assetCount: assets.length,
    };
    await finalCache.put(MARKER_URL, new Response(JSON.stringify(marker), {
      headers: { 'Content-Type': 'application/json' },
    }));

    // A complete marker is written only after every asset has been copied.
    // The previous complete cache remains active if staging or copying fails.
    await caches.delete(stageName);
    try {
      for (const name of await caches.keys()) {
        if (!name.startsWith(PACK_PREFIX) || name === finalName) continue;
        const oldCache = await caches.open(name);
        if (await oldCache.match(MARKER_URL)) await caches.delete(name);
      }
    } catch (_) {
      // The new complete pack is already active; failed cleanup only leaves an older cache behind.
    }
    manifestPromise = Promise.resolve(manifest);
    send(port, { type: 'COMPLETE', ...marker });
    return true;
  } catch (error) {
    if (stageName) await caches.delete(stageName);
    if (finalName) {
      const partial = await caches.open(finalName);
      if (!await partial.match(MARKER_URL)) await caches.delete(finalName);
    }
    send(port, { type: 'ERROR', message: error && error.message ? error.message : 'Offline app setup failed.' });
    return false;
  }
}

async function removeOfflinePack(port) {
  try {
    const names = await caches.keys();
    const owned = names.filter(name => name.startsWith(PACK_PREFIX) || name.startsWith(STAGE_PREFIX));
    for (const name of owned) await caches.delete(name);
    manifestPromise = null;
    send(port, { type: 'REMOVED', removedCacheCount: owned.length });
  } catch (error) {
    send(port, { type: 'ERROR', message: error && error.message ? error.message : 'Could not remove Math Trainer app files.' });
  }
}

async function sendPackStatus(port) {
  try {
    // A cold reopen can be the first code to run after an interrupted download.
    await cleanupIncompleteCaches();
  } catch (error) {
    send(port, { type: 'ERROR', message: error && error.message ? error.message : 'Could not recover offline app state.' });
    return;
  }
  const active = await findActiveCache();
  if (!active) {
    send(port, { type: 'PACK_STATUS', ready: false, canRemove: true });
    return;
  }
  const marker = await active.match(MARKER_URL);
  send(port, { type: 'PACK_STATUS', ready: true, canRemove: true, ...(await marker.json()) });
}

// The server redirects /index.html to the folder, and browsers refuse to open a
// page from a reply marked as redirected. Copy it into a plain reply.
function unredirected(response) {
  return response.redirected
    ? new Response(response.body, { status: response.status, statusText: response.statusText, headers: response.headers })
    : response;
}

self.addEventListener('install', event => event.waitUntil((async () => {
  // Cache reviewed app/runtime assets automatically on first visit and worker updates.
  const complete = await downloadPack(null);
  if (!complete && !(await findActiveCache())) {
    throw new Error('Math Trainer app assets could not be cached during installation.');
  }
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('message', event => {
  const port = event.ports && event.ports[0];
  if (event.data && event.data.type === 'DOWNLOAD_OFFLINE_PACK') {
    event.waitUntil(enqueuePackOperation(() => downloadPack(port)));
  } else if (event.data && event.data.type === 'REMOVE_OFFLINE_PACK') {
    event.waitUntil(enqueuePackOperation(() => removeOfflinePack(port)));
  } else if (event.data && event.data.type === 'CHECK_OFFLINE_PACK') {
    event.waitUntil(enqueuePackOperation(() => sendPackStatus(port)));
  }
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.get(INTERNAL_HEADER) === '1') return;
  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;
  event.respondWith((async () => {
    let manifest;
    try { manifest = await loadManifest(); }
    catch (_) { return fetch(request); }
    const allowed = new Set(manifest.assets.map(asset => new URL(asset, SCOPE_URL).pathname));
    if (!allowed.has(requestUrl.pathname)) return fetch(request);
    const active = await findActiveCache();
    const cached = active && await active.match(request, { ignoreSearch: true });
    if (cached) return unredirected(cached);
    return fetch(request);
  })());
});
