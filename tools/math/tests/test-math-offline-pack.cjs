#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { Request, Response } = globalThis;
const { collectAssets } = require('../offline-manifest.cjs');

const root = path.resolve(__dirname, '../../..');
const app = path.join(root, 'tools/math');
const manifest = JSON.parse(fs.readFileSync(path.join(app, 'offline-manifest.json'), 'utf8'));
const expectedAssets = collectAssets();

assert.equal(manifest.schemaVersion, 1);
assert.deepEqual(manifest.assets, expectedAssets, 'the committed offline manifest must match the current static dependency closure');
assert.ok(manifest.assets.includes('/tools/math/'));
assert.ok(manifest.assets.includes('/tools/math/index.html'));
assert.ok(manifest.assets.includes('/tools/math/storage.js'));
assert.ok(manifest.assets.includes('/tools/math/game.js'));
assert.ok(manifest.assets.includes('/tools/math/engine.js'));
assert.ok(manifest.assets.includes('/tools/math/learning-intelligence.mjs'));
assert.ok(manifest.assets.includes('/tools/math/math-rewards.mjs'));
const allowedSharedAssets = ['/shared/rewards.mjs', '/shared/studies/intelligence.mjs'];
for (const asset of allowedSharedAssets) {
  assert.ok(manifest.assets.includes(asset), 'missing shared runtime dependency: ' + asset);
}
assert.ok(manifest.assets.every(asset => asset === '/tools/math/' || asset === '/tools/math/offline-manifest.json' || /\.(?:html|js|mjs|css|webp)$/i.test(asset)),
  'the Math Trainer offline cache must contain app shell/runtime assets only, not course or question-bank data files');
assert.ok(!manifest.assets.some(asset => /(?:^|\/)(?:data|lessons|examples|question-banks|answer-keys)(?:\/|$)|\.(?:md|csv|pdf|epub)$/i.test(asset)),
  'Limitless academic content bundles must not be added to the app-only offline cache');
assert.ok(manifest.assets.includes('/tools/math/offline-sw.js'));
assert.ok(manifest.assets.includes('/tools/math/offline.js'));
assert.ok(!manifest.assets.some(asset => /(^|\/)supabase\//i.test(asset)), 'Supabase integration code must not be cached');
assert.ok(!manifest.assets.some(asset => /(?:^|\/)(?:auth|uploads|private|user-data)(?:\/|$)|\.(?:pdf|epub)$/i.test(asset)),
  'auth state, private records and user-uploaded source files must not enter the pack');

assert.ok(!manifest.assets.some(asset => /\/tests?\/|\.cjs$/i.test(asset)), 'test and build tooling must not enter the pack');

const totalBytes = manifest.assets.reduce((sum, asset) => {
  const file = path.join(root, asset.replace(/^\//, ''));
  return sum + (fs.existsSync(file) && fs.statSync(file).isFile() ? fs.statSync(file).size : 0);
}, 0);
assert.ok(totalBytes < 6 * 1024 * 1024, 'the app asset cache should remain below the browser size budget');

const html = fs.readFileSync(path.join(app, 'index.html'), 'utf8');
assert.doesNotMatch(html, /id=["']btn-offline-pack["']/);
assert.match(html, /id=["']offline-pack-status["']/);
assert.match(html, /offline\.js/);
assert.match(html, /Offline access/i);
assert.doesNotMatch(html, /btn-offline-pack|Enable offline app|Download offline pack/i,
  'Math Trainer must not require a user-initiated download control');
assert.match(html, /automatically caches its interface and exercise engine/i);
assert.match(html, /progress stays in this browser/i);
const offlineClient = fs.readFileSync(path.join(app, 'offline.js'), 'utf8');
assert.match(offlineClient, /CHECK_OFFLINE_PACK/);
assert.match(offlineClient, /DOWNLOAD_OFFLINE_PACK/);
assert.match(offlineClient, /Preparing offline app files automatically/i);

const workerSource = fs.readFileSync(path.join(app, 'offline-sw.js'), 'utf8');
assert.match(workerSource, /downloadPack\(null\)/, 'the service worker must cache app assets automatically during installation');
assert.match(workerSource, /STAGE_PREFIX/);
assert.match(workerSource, /PACK_PREFIX/);
assert.match(workerSource, /\.offline-pack-complete/);
assert.match(workerSource, /if \(await oldCache\.match\(MARKER_URL\)\) await caches\.delete\(name\)/);
assert.match(workerSource, /request\.method !== 'GET'/);
assert.match(workerSource, /manifest\.assets\.map/);
assert.match(workerSource, /outside the service-worker scope/);
assert.match(workerSource, /INTERNAL_HEADER/);
assert.match(workerSource, /REMOVE_OFFLINE_PACK/);
assert.match(workerSource, /REMOVED/);
assert.match(workerSource, /name\.startsWith\(PACK_PREFIX\) \|\| name\.startsWith\(STAGE_PREFIX\)/);

class MemoryCache {
  constructor(name, owner) { this.name = name; this.owner = owner; this.entries = new Map(); }
  key(input) { return typeof input === 'string' ? input : input.url; }
  async put(input, response) {
    const key = this.key(input);
    if (this.owner.failQuota && this.name.startsWith('limitless-math-offline-stage-')) {
      const error = new Error('simulated browser storage quota exhaustion');
      error.name = 'QuotaExceededError';
      throw error;
    }
    if (this.owner.failFinalCopy && this.name.startsWith('limitless-math-offline-pack-') && !key.endsWith('.offline-pack-complete')) {
      throw new Error('simulated cache promotion failure');
    }
    this.entries.set(key, response.clone());
  }
  async match(input, options = {}) {
    const key = this.key(input);
    if (this.entries.has(key)) return this.entries.get(key).clone();
    if (options.ignoreSearch) {
      const target = new URL(key);
      for (const [candidate, response] of this.entries) {
        const parsed = new URL(candidate);
        if (parsed.origin === target.origin && parsed.pathname === target.pathname) return response.clone();
      }
    }
    return undefined;
  }
  async keys() { return [...this.entries.keys()].map(key => new Request(key)); }
}
class MemoryCacheStorage {
  constructor() { this.items = new Map(); this.failFinalCopy = false; this.failQuota = false; }
  async open(name) {
    if (!this.items.has(name)) this.items.set(name, new MemoryCache(name, this));
    return this.items.get(name);
  }
  async delete(name) { return this.items.delete(name); }
  async keys() { return [...this.items.keys()]; }
}

async function testServiceWorker() {
let handlers = {};
const cacheStorage = new MemoryCacheStorage();
const scope = 'https://limitless.test/tools/math/';
const manifestUrl = new URL('offline-manifest.json', scope).href;
const markerUrl = new URL('.offline-pack-complete', scope).href;
let currentManifest = {
  schemaVersion: 1,
  assets: [
    '/tools/math/', '/tools/math/index.html', '/tools/math/game.js', '/tools/math/offline-manifest.json',
    '/shared/rewards.mjs', '/shared/studies/intelligence.mjs',
  ],
};
let failAsset = '/tools/math/game.js';
let offline = false;
const fetchMock = async (input) => {
  const url = typeof input === 'string' ? input : input.url;
  if (offline) throw new Error('network unavailable');
  if (url === manifestUrl) return new Response(JSON.stringify(currentManifest), { status: 200 });
  if (failAsset && new URL(url).pathname.endsWith(failAsset)) throw new Error('simulated interrupted download');
  return new Response('asset:' + url, { status: 200 });
};
function startWorker() {
  const nextHandlers = {};
  const self = {
    registration: { scope },
    location: { origin: 'https://limitless.test' },
    clients: { claim: async () => {} },
    skipWaiting: async () => {},
    addEventListener(name, handler) { nextHandlers[name] = handler; },
  };
  vm.runInNewContext(workerSource, {
    self,
    caches: cacheStorage,
    fetch: fetchMock,
    URL,
    Request,
    Response,
    Date,
    Promise,
    Number,
    Array,
    JSON,
    Error,
  });
  handlers = nextHandlers;
}
startWorker();

async function message(type) {
  const messages = [];
  let waitUntilPromise = null;
  handlers.message({
    data: { type },
    ports: [{ postMessage(value) { messages.push(value); } }],
    waitUntil(promise) { waitUntilPromise = promise; },
  });
  if (waitUntilPromise) await waitUntilPromise;
  return messages;
}

const oldCache = await cacheStorage.open('limitless-math-offline-pack-1');
await oldCache.put(markerUrl, new Response(JSON.stringify({ id: '1', completedAt: 1, assetCount: 2 })));
await oldCache.put(new URL('index.html', scope).href, new Response('previous complete pack'));

const failedMessages = await message('DOWNLOAD_OFFLINE_PACK');
assert.ok(failedMessages.some(item => item.type === 'ERROR'));
assert.ok((await cacheStorage.keys()).includes('limitless-math-offline-pack-1'),
  'an interrupted replacement must preserve the previous complete pack');
assert.ok(!(await cacheStorage.keys()).some(name => name.startsWith('limitless-math-offline-stage-')),
  'an interrupted staging cache must be discarded');

failAsset = null;
cacheStorage.failFinalCopy = true;
const promotionFailure = await message('DOWNLOAD_OFFLINE_PACK');
assert.ok(promotionFailure.some(item => item.type === 'ERROR'));
assert.ok((await cacheStorage.keys()).includes('limitless-math-offline-pack-1'),
  'a failed promotion must also preserve the previous complete pack');
cacheStorage.failFinalCopy = false;
cacheStorage.failQuota = true;
const quotaFailure = await message('DOWNLOAD_OFFLINE_PACK');
assert.ok(quotaFailure.some(item => item.type === 'ERROR' && /quota exhaustion/i.test(item.message)),
  'a browser quota error must be reported as a recoverable offline-pack failure');
assert.ok((await cacheStorage.keys()).includes('limitless-math-offline-pack-1'),
  'quota exhaustion while staging must preserve the previous complete pack');
assert.deepEqual((await cacheStorage.keys()).filter(name => name.startsWith('limitless-math-offline-stage-')), [],
  'quota exhaustion must discard the incomplete staging cache');
assert.equal((await cacheStorage.keys()).filter(name => name.startsWith('limitless-math-offline-pack-')).length, 1,
  'quota exhaustion must not leave a partial replacement pack');
cacheStorage.failQuota = false;

currentManifest = {
  ...currentManifest,
  assets: [...currentManifest.assets, '/shared/unapproved.mjs'],
};
const rejectedOutsideAsset = await message('DOWNLOAD_OFFLINE_PACK');
assert.ok(rejectedOutsideAsset.some(item =>
  item.type === 'ERROR' && /outside the service-worker scope and shared dependency allowlist/i.test(item.message)),
  'the worker must reject any shared asset that is not explicitly allowlisted');
assert.ok((await cacheStorage.keys()).includes('limitless-math-offline-pack-1'),
  'rejecting an unapproved shared asset must preserve the previous complete pack');
currentManifest = {
  ...currentManifest,
  assets: currentManifest.assets.filter(asset => asset !== '/shared/unapproved.mjs'),
};

const completedMessages = await message('DOWNLOAD_OFFLINE_PACK');
assert.ok(completedMessages.some(item => item.type === 'COMPLETE'));
const cacheNames = await cacheStorage.keys();
assert.equal(cacheNames.filter(name => name.startsWith('limitless-math-offline-pack-')).length, 1,
  'the new complete pack becomes active and the old complete pack is removed only afterwards');
const activeName = cacheNames.find(name => name.startsWith('limitless-math-offline-pack-'));
const activeCache = await cacheStorage.open(activeName);
assert.ok(await activeCache.match(markerUrl), 'the completion marker is written after every asset has been copied');
assert.ok(await activeCache.match(new URL('index.html', scope).href));
assert.ok(await activeCache.match(new URL('/shared/rewards.mjs', scope).href),
  'the shared rewards module must be part of the completed offline package');
assert.ok(await activeCache.match(new URL('/shared/studies/intelligence.mjs', scope).href),
  'the shared learning-intelligence module must be part of the completed offline package');


offline = true;
let fetchResponse = null;
handlers.fetch({
  request: new Request(new URL('index.html', scope).href),
  respondWith(promise) { fetchResponse = promise; },
});
assert.ok(fetchResponse, 'the service worker must handle cached static asset requests');
assert.equal(await (await fetchResponse).text(), 'asset:' + new URL('index.html', scope).href);

let sharedResponse = null;
handlers.fetch({
  request: new Request(new URL('/shared/rewards.mjs', scope).href),
  respondWith(promise) { sharedResponse = promise; },
});
assert.ok(sharedResponse, 'the worker must serve allowlisted shared dependencies from the offline pack');
assert.equal(await (await sharedResponse).text(), 'asset:' + new URL('/shared/rewards.mjs', scope).href);

const statusMessages = await message('CHECK_OFFLINE_PACK');
assert.ok(statusMessages.some(item => item.type === 'PACK_STATUS' && item.ready));

// A user-requested refresh must fetch the latest manifest rather than reusing
// the manifest stored inside the previous completed pack.
offline = false;
currentManifest = {
  ...currentManifest,
  assets: [...currentManifest.assets, '/tools/math/new-runtime-asset.js'],
};
const refreshedMessages = await message('DOWNLOAD_OFFLINE_PACK');
assert.ok(refreshedMessages.some(item => item.type === 'COMPLETE'));
const refreshedName = (await cacheStorage.keys()).find(name => name.startsWith('limitless-math-offline-pack-'));
const refreshedCache = await cacheStorage.open(refreshedName);
assert.ok(await refreshedCache.match(new URL('new-runtime-asset.js', scope).href),
  'refresh must download newly listed runtime assets');

// Simulate abrupt browser/worker termination: the old code never gets to run
// its catch cleanup, leaving an incomplete stage and an unmarked promotion cache.
const abandonedStage = await cacheStorage.open('limitless-math-offline-stage-abandoned');
await abandonedStage.put(new URL('index.html', scope).href, new Response('partial stage'));
const abandonedFinal = await cacheStorage.open('limitless-math-offline-pack-abandoned');
await abandonedFinal.put(new URL('index.html', scope).href, new Response('partial promotion'));
const unrelatedCache = await cacheStorage.open('limitless-codeforces-offline');
await unrelatedCache.put(new URL('/codeforces-red/example', scope).href, new Response('unrelated data'));

// A new service-worker global has no in-memory manifest state. Its first status
// request must prune abandoned caches and still discover the last good pack.
startWorker();
const coldStatus = await message('CHECK_OFFLINE_PACK');
assert.ok(coldStatus.some(item => item.type === 'PACK_STATUS' && item.ready),
  'a cold worker must rediscover the completed package');
const coldCacheNames = await cacheStorage.keys();
assert.ok(!coldCacheNames.some(name => name.startsWith('limitless-math-offline-stage-')),
  'cold recovery must remove abandoned staging caches');
assert.ok(!coldCacheNames.includes('limitless-math-offline-pack-abandoned'),
  'cold recovery must remove unmarked partial promotion caches');
assert.ok(coldCacheNames.includes(refreshedName),
  'cold recovery must preserve the last complete package');
assert.ok(coldCacheNames.includes('limitless-codeforces-offline'),
  'cold recovery must not touch another section cache');

offline = true;
let apiResponse = null;
handlers.fetch({
  request: new Request(new URL('/supabase/rest/v1/progress', scope).href),
  respondWith(promise) { apiResponse = promise; },
});
assert.ok(apiResponse, 'same-origin API requests may pass through the worker');
await assert.rejects(() => apiResponse, /network unavailable/,
  'private API responses must not be served from the static offline cache');
let postIntercepted = false;
handlers.fetch({
  request: new Request(new URL('offline-manifest.json', scope).href, { method: 'POST' }),
  respondWith() { postIntercepted = true; },
});
assert.equal(postIntercepted, false, 'non-GET requests must bypass offline asset caching');

const removedMessages = await message('REMOVE_OFFLINE_PACK');
assert.ok(removedMessages.some(item => item.type === 'REMOVED'));
assert.ok(!(await cacheStorage.keys()).some(name => name.startsWith('limitless-math-offline-pack-')));
assert.ok(!(await cacheStorage.keys()).some(name => name.startsWith('limitless-math-offline-stage-')));
assert.ok((await cacheStorage.keys()).includes('limitless-codeforces-offline'),
  'removing the Math Trainer pack must preserve unrelated section caches');
const emptyStatus = await message('CHECK_OFFLINE_PACK');
assert.ok(emptyStatus.some(item => item.type === 'PACK_STATUS' && !item.ready));


console.log('PASS: Math Trainer offline manifest excludes user/auth data and cache replacement is interruption-safe.');
}

testServiceWorker().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
