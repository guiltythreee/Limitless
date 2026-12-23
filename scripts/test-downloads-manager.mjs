import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { filterDownloads, formatBytes, listDownloadsAdapters } from "../shared/offline/downloads-manager.mjs";
test("formats storage sizes without inventing unavailable values", () => {
  assert.equal(formatBytes(0), "0 B");
  assert.equal(formatBytes(1024), "1.0 KB");
  assert.equal(formatBytes(1048576), "1.00 MB");
  assert.equal(formatBytes(null), "Size unavailable");
  assert.equal(formatBytes(-1), "Size unavailable");
});

test("filters package metadata case-insensitively and preserves all matches", () => {
  const items = [
    { title: "A Problem", section: "Codeforces", kind: "Problem package", capabilities: ["Public samples"] },
    { title: "Math Trainer offline app", section: "Math Trainer", kind: "Application assets", capabilities: ["Offline practice"] }
  ];
  assert.deepEqual(filterDownloads(items, "codeforces"), [items[0]]);
  assert.deepEqual(filterDownloads(items, "OFFLINE"), [items[1]]);
  assert.equal(filterDownloads(items, "  "), items);
  assert.deepEqual(filterDownloads(items, "missing"), []);
});


test("registers the existing Codeforces and Math Trainer owners through the central registry", () => {
  assert.deepEqual(listDownloadsAdapters(), [
    { id: "codeforces", section: "Codeforces", removable: true },
    { id: "math-trainer", section: "Math Trainer", removable: true },
  ]);
});

test("central manager federates existing stores without registering a global service worker", () => {
  const adapter = readFileSync(new URL("../shared/offline/downloads-manager.mjs", import.meta.url), "utf8");
  const page = readFileSync(new URL("../downloads/index.html", import.meta.url), "utf8");
  const nav = readFileSync(new URL("../shared/site-nav.mjs", import.meta.url), "utf8");
  const manager = readFileSync(new URL("../downloads/downloads.mjs", import.meta.url), "utf8");
  assert.match(manager, /item\.source === "codeforces"/);
  assert.match(manager, /item\.title \|\| "the offline item"/);
  assert.match(adapter, /limitless-codeforces-offline/);
  assert.match(adapter, /CHECK_OFFLINE_PACK/);
  assert.match(adapter, /getStorageEstimate/);
  assert.match(adapter, /REMOVE_OFFLINE_PACK/);
  assert.match(adapter, /removeCodeforcesPackage/);
  assert.doesNotMatch(adapter, /caches\.delete|navigator\.serviceWorker\.register/);
  assert.match(page, /downloads\.mjs/);
  assert.match(page, /does not offer bulk downloads of Limitless academic course content/i);
  assert.match(page, /automatically caches its interface and exercise engine/i);
  assert.doesNotMatch(page, /downloads-math-save|Enable offline app/i);
  assert.match(page, /public Codeforces statements and samples/i);
  assert.match(page, /does not bundle Limitless lessons, examples, question banks or solutions/i);
  const worker = readFileSync(new URL("../downloads/downloads-sw.js", import.meta.url), "utf8");
  assert.match(worker, /limitless-downloads-shell-v5/);
  assert.match(worker, /Bump this cache version/);
  assert.match(worker, /await caches\.delete\(CACHE_NAME\)/);
  assert.match(worker, /shared\/offline\/downloads-manager\.mjs/);
  assert.match(worker, /shared\/offline\/downloads-adapter-registry\.mjs/);
  const shellAssets = worker.match(/const SHELL_ASSETS = \[([\s\S]*?)\];/)?.[1] || "";
  assert.match(shellAssets, /downloads-adapter-registry\.mjs/, "the registry module must be precached for cold-offline reopen");
  assert.match(worker, /limitless-downloads-shell-/);
  assert.doesNotMatch(worker, /caches\.keys\(\)[\s\S]*?filter\(name => !name\.startsWith/);
  assert.match(nav, /key: "downloads", label: "Downloads"/);
});


test("Downloads worker update rollback preserves the previous shell and unrelated section caches", async () => {
  const workerSource = readFileSync(new URL("../downloads/downloads-sw.js", import.meta.url), "utf8");
  const scope = "https://limitless.test/downloads/";
  const handlers = new Map();
  const cacheStore = new Map();
  let failOn = "downloads.mjs";

  class MemoryCache {
    constructor() { this.entries = new Map(); }
    async addAll(urls) {
      // Deliberately model a partial write before a later asset fails. The worker
      // must discard this new version without touching the currently active cache.
      for (const url of urls) {
        if (failOn && url.includes(failOn)) throw new Error("simulated shell asset fetch failure");
        this.entries.set(url, new Response("cached:" + url));
      }
    }
    async match(request, options = {}) {
      const key = typeof request === "string" ? request : request.url;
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
  }

  const caches = {
    async open(name) {
      if (!cacheStore.has(name)) cacheStore.set(name, new MemoryCache());
      return cacheStore.get(name);
    },
    async keys() { return [...cacheStore.keys()]; },
    async delete(name) { return cacheStore.delete(name); }
  };
  const oldName = "limitless-downloads-shell-v1";
  const unrelatedName = "limitless-codeforces-offline";
  const oldCache = await caches.open(oldName);
  await oldCache.entries.set(new URL("./index.html", scope).href, new Response("previous shell"));
  const unrelated = await caches.open(unrelatedName);
  unrelated.entries.set("https://limitless.test/codeforces-red/", new Response("Codeforces data"));

  const self = {
    registration: { scope },
    location: { origin: "https://limitless.test" },
    clients: { claim: async () => {} },
    skipWaiting: async () => {},
    addEventListener(type, handler) { handlers.set(type, handler); }
  };
  vm.runInNewContext(workerSource, {
    self, caches, URL, Request, Response, Promise,
    fetch: async request => new Response("network:" + request.url)
  });

  async function dispatch(type, event = {}) {
    let pending;
    handlers.get(type)({
      ...event,
      waitUntil(value) { pending = value; }
    });
    if (pending) await pending;
  }

  await assert.rejects(dispatch("install"), /simulated shell asset fetch failure/);
  assert.deepEqual(await caches.keys(), [oldName, unrelatedName]);
  assert.equal(await (await (await caches.open(oldName)).match(new URL("./index.html", scope).href)).text(), "previous shell");
  assert.equal(await (await (await caches.open(unrelatedName)).match("https://limitless.test/codeforces-red/")).text(), "Codeforces data");

  failOn = null;
  await dispatch("install");
  const replacement = await caches.open("limitless-downloads-shell-v5");
  assert.ok(await replacement.match(new URL("./downloads.mjs", scope).href));
  assert.ok(await replacement.match(new URL("../shared/offline/downloads-manager.mjs", scope).href));
  assert.ok(await replacement.match(new URL("../shared/offline/downloads-adapter-registry.mjs", scope).href));
  assert.ok((await caches.keys()).includes(oldName), "the previous shell remains until activation");

  await dispatch("activate");
  assert.deepEqual((await caches.keys()).sort(), ["limitless-codeforces-offline", "limitless-downloads-shell-v5"]);
  assert.equal(await (await (await caches.open(unrelatedName)).match("https://limitless.test/codeforces-red/")).text(), "Codeforces data");

  let handled;
  handlers.get("fetch")({
    request: new Request(new URL("./downloads.mjs", scope)),
    respondWith(value) { handled = value; }
  });
  assert.equal(await (await handled).text(), "cached:" + new URL("./downloads.mjs", scope).href);

  for (const request of [
    new Request("https://limitless.test/tools/math/index.html"),
    new Request("https://external.test/downloads/downloads.mjs"),
    new Request(new URL("./downloads.mjs", scope), { method: "POST" })
  ]) {
    let intercepted = false;
    handlers.get("fetch")({ request, respondWith() { intercepted = true; } });
    assert.equal(intercepted, false, "the Downloads worker must not intercept unrelated paths, origins or methods");
  }
});
