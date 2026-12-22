const SHELL_CACHE = "limitless-codeforces-wasm-prototype-shell-simfeo-v1";
const COMPILER_CACHE = "limitless-codeforces-wasm-prototype-compiler-simfeo-0f052b37-v1";
const PROTOTYPE_PREFIX = "/codeforces-red/wasm-prototype/";
const RUNTIME_PREFIX = PROTOTYPE_PREFIX + "runtime/";
const RUNTIME_MANIFEST = RUNTIME_PREFIX + "asset-manifest.json";
const SHELL_URLS = [
  PROTOTYPE_PREFIX,
  PROTOTYPE_PREFIX + "index.html",
  PROTOTYPE_PREFIX + "clang-worker.mjs",
  PROTOTYPE_PREFIX + "worker.js",
  PROTOTYPE_PREFIX + "wasi.js",
  PROTOTYPE_PREFIX + "tar.js",
  PROTOTYPE_PREFIX + "stdin-channel.js",
  PROTOTYPE_PREFIX + "debuginfo.js",
  PROTOTYPE_PREFIX + "dbgrewrite.js",
  PROTOTYPE_PREFIX + "dbgsession.js",
  PROTOTYPE_PREFIX + "dwarfinfo.js",
  PROTOTYPE_PREFIX + "throw_shim.cpp",
  PROTOTYPE_PREFIX + "cwd_shim.cpp",
  PROTOTYPE_PREFIX + "wasm-prototype-sw.js",
  "/codeforces-red/wasm-compat/fixtures.json",
  RUNTIME_MANIFEST,
];

let runtimeManifestPromise = null;

async function runtimeManifest() {
  if (!runtimeManifestPromise) {
    runtimeManifestPromise = (async () => {
      const cached = await caches.match(RUNTIME_MANIFEST);
      const response = cached || await fetch(RUNTIME_MANIFEST);
      if (!response.ok) throw new Error("The pinned local compiler asset manifest could not be loaded.");
      return response.json();
    })().catch((error) => {
      runtimeManifestPromise = null;
      throw error;
    });
  }
  return runtimeManifestPromise;
}

async function notifyCompilerCache(type, request, error) {
  const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  for (const client of clients) {
    client.postMessage({ type: "compiler-cache", action: type, url: request.url, error: error || null });
  }
}

async function verifyRuntimeChunk(bytes, chunk) {
  if (bytes.byteLength !== chunk.size) {
    throw new Error("Compiler asset chunk size mismatch: " + chunk.path);
  }
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  const hash = Array.from(new Uint8Array(digest), (value) => value.toString(16).padStart(2, "0")).join("");
  if (hash !== chunk.sha256) throw new Error("Compiler asset chunk integrity mismatch: " + chunk.path);
}

async function loadRuntimeChunk(chunk, cache) {
  const chunkUrl = new URL(chunk.path, self.location.origin + RUNTIME_PREFIX);
  const chunkRequest = new Request(chunkUrl.toString());
  let recovered = false;
  const cached = await cache.match(chunkRequest);
  if (cached) {
    try {
      const bytes = await cached.arrayBuffer();
      await verifyRuntimeChunk(bytes, chunk);
      return { bytes, cacheHit: true, stored: false, recovered: false, storageFailed: false };
    } catch {
      await cache.delete(chunkRequest);
      recovered = true;
    }
  }

  const response = await fetch(chunkRequest);
  if (!response.ok) throw new Error("Compiler asset chunk failed: " + chunk.path);
  const bytes = await response.arrayBuffer();
  await verifyRuntimeChunk(bytes, chunk);
  let stored = false;
  let storageFailed = false;
  try {
    await cache.put(chunkRequest, new Response(bytes, {
      headers: {
        "Content-Type": "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    }));
    stored = true;
  } catch {
    storageFailed = true;
  }
  return { bytes, cacheHit: false, stored, recovered, storageFailed };
}

async function responseFromChunks(request, asset, cache) {
  const body = new ReadableStream({
    async start(controller) {
      const stats = { cacheHits: 0, stored: 0, recovered: 0, storageFailures: 0 };
      try {
        for (const chunk of asset.chunks) {
          const result = await loadRuntimeChunk(chunk, cache);
          if (result.cacheHit) stats.cacheHits += 1;
          if (result.stored) stats.stored += 1;
          if (result.recovered) stats.recovered += 1;
          if (result.storageFailed) stats.storageFailures += 1;
          controller.enqueue(new Uint8Array(result.bytes));
        }
        if (stats.recovered) {
          await notifyCompilerCache("recovered", request, stats.recovered + " corrupted compiler chunk(s) were replaced.");
        }
        if (stats.stored) {
          await notifyCompilerCache("stored", request, stats.stored + " compiler chunk(s) cached.");
        }
        if (stats.storageFailures) {
          await notifyCompilerCache("storage-failed", request, stats.storageFailures + " compiler chunk(s) could not be cached.");
        }
        if (!stats.recovered && !stats.stored && !stats.storageFailures) {
          await notifyCompilerCache("hit", request);
        }
        controller.close();
      } catch (error) {
        await notifyCompilerCache("miss", request, error?.message || String(error));
        controller.error(error);
      }
    },
  });
  return new Response(body, {
    headers: {
      "Content-Type": asset.contentType || "application/octet-stream",
      "Content-Length": String(asset.size),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Limitless-Compiler-Asset": "chunked-integrity-verified",
    },
  });
}

async function serveRuntimeAsset(request) {
  const cache = await caches.open(COMPILER_CACHE);
  try {
    const pathname = new URL(request.url).pathname;
    const relativePath = pathname.slice(RUNTIME_PREFIX.length);
    const manifest = await runtimeManifest();
    const asset = manifest.assets.find((item) => item.path === relativePath);
    if (!asset) return await fetch(request);
    return responseFromChunks(request, asset, cache);
  } catch (error) {
    await notifyCompilerCache("miss", request, error?.message || String(error));
    return Response.error();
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
  if (url.origin === self.location.origin && url.pathname.startsWith(RUNTIME_PREFIX)) {
    event.respondWith(serveRuntimeAsset(request));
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
