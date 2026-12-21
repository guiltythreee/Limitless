const SHELL_CACHE = "limitless-codeforces-wasm-prototype-shell-v1";
const COMPILER_CACHE = "limitless-codeforces-wasm-prototype-compiler-v1";
const PROTOTYPE_PREFIX = "/codeforces-red/wasm-prototype/";
const COMPILER_PREFIX = "/npm/@yowasp/clang@22.0.0-git20542-10/";
const SHELL_URLS = [
  PROTOTYPE_PREFIX,
  PROTOTYPE_PREFIX + "index.html",
  PROTOTYPE_PREFIX + "clang-worker.mjs",
  PROTOTYPE_PREFIX + "wasi-host.mjs",
  PROTOTYPE_PREFIX + "eh.cpp",
  PROTOTYPE_PREFIX + "wasm-prototype-sw.js",
  "/codeforces-red/wasm-compat/fixtures.json",
];

async function notifyCompilerCache(type, request, error) {
  const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  for (const client of clients) {
    client.postMessage({ type: "compiler-cache", action: type, url: request.url, error: error || null });
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    await cache.addAll(SHELL_URLS);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((key) => key.startsWith("limitless-codeforces-wasm-prototype-") &&
        key !== SHELL_CACHE && key !== COMPILER_CACHE)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data?.type !== "get-version") return;
  event.ports?.[0]?.postMessage({
    shellCache: SHELL_CACHE,
    compilerCache: COMPILER_CACHE,
    scope: PROTOTYPE_PREFIX,
  });
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  if (url.origin === "https://cdn.jsdelivr.net" && url.pathname.startsWith(COMPILER_PREFIX)) {
    event.respondWith((async () => {
      const cache = await caches.open(COMPILER_CACHE);
      const cached = await cache.match(request);
      if (cached) {
        await notifyCompilerCache("hit", request);
        return cached;
      }
      try {
        const response = await fetch(request);
        if (response.ok && response.type !== "opaque" && !request.headers.has("range")) {
          try {
            await cache.put(request, response.clone());
            await notifyCompilerCache("stored", request);
          } catch (error) {
            await notifyCompilerCache("storage-failed", request, error?.message || String(error));
          }
        }
        return response;
      } catch {
        const fallback = await cache.match(request);
        if (fallback) {
          await notifyCompilerCache("offline-hit", request);
          return fallback;
        }
        await notifyCompilerCache("miss", request);
        return Response.error();
      }
    })());
    return;
  }

  if (url.origin === self.location.origin && url.pathname.startsWith(PROTOTYPE_PREFIX)) {
    event.respondWith((async () => {
      const cache = await caches.open(SHELL_CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(request, response.clone());
        return response;
      } catch {
        return (await cache.match(request)) ||
          (await cache.match(PROTOTYPE_PREFIX + "index.html")) ||
          Response.error();
      }
    })());
  }
});
