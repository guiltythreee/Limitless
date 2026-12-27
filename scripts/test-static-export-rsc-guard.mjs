import test from "node:test";
import assert from "node:assert/strict";
import worker from "../worker.js";

const origin = "https://limitless.example";
const deploymentId = "probability-0123456789abcdef0123";
const html = (id = deploymentId) => "<!doctype html><html data-dpl-id=\"" + id + "\"><body></body></html>";
const request = (path = "/probability/studies/index.txt", headers = {}, method = "GET") =>
  new Request(origin + path, { method, headers: { "x-deployment-id": deploymentId, ...headers } });
const response = (body, status = 200, headers = {}) =>
  new Response(body, { status, headers: { "Content-Type": "text/plain", ...headers } });

function envFor(fetchAsset, enabled = "1") {
  return {
    LIMITLESS_RSC_GUARD_ENABLED: enabled,
    ASSETS: { fetch: fetchAsset },
  };
}

test("the guard is inert unless the prototype flag is enabled", async () => {
  const calls = [];
  const result = await worker.fetch(
    request(),
    envFor(async (input) => {
      calls.push(String(input.url || input));
      return response("legacy asset");
    }, "0"),
  );
  assert.equal(result.status, 200);
  assert.equal(await result.text(), "legacy asset");
  assert.equal(calls.length, 1);
  assert.equal(calls[0], origin + "/probability/studies/index.txt");
  assert.equal(result.headers.get("x-nextjs-deployment-id"), null);
});

test("matching document and request IDs serve the RSC payload with the verified response header", async () => {
  const calls = [];
  const result = await worker.fetch(request(), envFor(async (input) => {
    const url = new URL(input.url || String(input));
    calls.push(url.pathname);
    if (url.pathname === "/probability/index.html") {
      return response(html(), 200, { "Content-Type": "text/html" });
    }
    return response("flight-payload", 200, {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Length": "14",
      "ETag": "\"payload-a\"",
    });
  }));

  assert.equal(result.status, 200);
  assert.equal(await result.text(), "flight-payload");
  assert.deepEqual(calls, ["/probability/index.html", "/probability/studies/index.txt"]);
  assert.equal(result.headers.get("x-nextjs-deployment-id"), deploymentId);
  assert.equal(result.headers.get("cache-control"), "private, no-store");
  assert.equal(result.headers.get("content-type"), "text/plain; charset=utf-8");
  assert.equal(result.headers.get("etag"), "\"payload-a\"");
});

test("a stale document receives an empty 409 before the RSC asset is fetched", async () => {
  const calls = [];
  const result = await worker.fetch(request(), envFor(async (input) => {
    const pathname = new URL(input.url || String(input)).pathname;
    calls.push(pathname);
    return pathname.endsWith("/index.html")
      ? response(html("probability-previous-build"), 200, { "Content-Type": "text/html" })
      : response("must not be fetched");
  }));

  assert.equal(result.status, 409);
  assert.equal(await result.text(), "");
  assert.deepEqual(calls, ["/probability/index.html"]);
  assert.equal(result.headers.get("cache-control"), "private, no-store");
});

test("a missing deployment header forces a document navigation without reading assets", async () => {
  let calls = 0;
  const result = await worker.fetch(
    request("/probability/studies/index.txt", { "x-deployment-id": "" }),
    envFor(async () => { calls += 1; return response("must not be fetched"); }),
  );
  assert.equal(result.status, 409);
  assert.equal(await result.text(), "");
  assert.equal(calls, 0);
});

test("a legacy HTML document without data-dpl-id cannot supply RSC to the Flight decoder", async () => {
  let payloadRequests = 0;
  const result = await worker.fetch(request(), envFor(async (input) => {
    const pathname = new URL(input.url || String(input)).pathname;
    if (pathname.endsWith("/index.html")) {
      return response("<!doctype html><html lang=\"en\"><body>legacy</body></html>", 200, { "Content-Type": "text/html" });
    }
    payloadRequests += 1;
    return response("legacy Flight payload");
  }));

  assert.equal(result.status, 409);
  assert.equal(payloadRequests, 0);
});

test("oversized current HTML fails closed before the RSC payload is fetched", async () => {
  let payloadRequests = 0;
  const result = await worker.fetch(request(), envFor(async (input) => {
    const pathname = new URL(input.url || String(input)).pathname;
    if (pathname.endsWith("/index.html")) {
      return response("x".repeat(2_000_001), 200, { "Content-Type": "text/html" });
    }
    payloadRequests += 1;
    return response("must not be fetched");
  }));
  assert.equal(result.status, 503);
  assert.equal(await result.text(), "");
  assert.equal(payloadRequests, 0);
});
test("a missing current HTML asset fails closed with a non-OK navigation response", async () => {
  const result = await worker.fetch(request(), envFor(async () => response("", 404)));
  assert.equal(result.status, 503);
  assert.equal(await result.text(), "");
  assert.equal(result.headers.get("cache-control"), "private, no-store");
});

test("an asset lookup exception fails closed instead of returning unchecked RSC bytes", async () => {
  let calls = 0;
  const result = await worker.fetch(request(), envFor(async () => {
    calls += 1;
    if (calls === 1) return response(html(), 200, { "Content-Type": "text/html" });
    throw new Error("test asset binding failure");
  }));
  assert.equal(result.status, 503);
  assert.equal(await result.text(), "");
  assert.equal(calls, 2);
});

test("only App Router route payloads in the five registered module roots use the guard", async () => {
  const bypassPaths = [
    "/probability/manifest.json",
    "/probability/_next/static/chunks/route.txt",
    "/probability/_next/static/chunks/index.txt",
    "/probability/__next..txt",
    "/quant-trading/index.txt",
    "/metallurgy/mt200/index.html",
  ];
  for (const path of bypassPaths) {
    let calls = 0;
    const result = await worker.fetch(request(path), envFor(async () => {
      calls += 1;
      return response("direct asset");
    }));
    assert.equal(result.status, 200, path);
    assert.equal(await result.text(), "direct asset", path);
    assert.equal(calls, 1, path);
  }
});

test("guards the actual Next static-export payload filenames", async () => {
  for (const path of [
    "/probability/__next.__PAGE__.txt",
    "/probability/__next._tree.txt",
  ]) {
    const calls = [];
    const result = await worker.fetch(request(path), envFor(async (input) => {
      const pathname = new URL(input.url || String(input)).pathname;
      calls.push(pathname);
      if (pathname === "/probability/index.html") {
        return response(html(), 200, { "Content-Type": "text/html" });
      }
      return response("flight-payload", 200, { "Content-Type": "text/plain" });
    }));

    assert.equal(result.status, 200, path);
    assert.equal(await result.text(), "flight-payload", path);
    assert.deepEqual(calls, ["/probability/index.html", path]);
    assert.equal(result.headers.get("x-nextjs-deployment-id"), deploymentId);
  }
});

test("non-GET requests to an RSC-looking path do not invoke the guard", async () => {
  let calls = 0;
  const result = await worker.fetch(request("/probability/index.txt", {}, "HEAD"), envFor(async () => {
    calls += 1;
    return new Response(null, { status: 200 });
  }));
  assert.equal(result.status, 200);
  assert.equal(calls, 1);
});


test("two independent Worker asset manifests reject cross-version Flight payloads", async () => {
  const oldId = "probability-old0123456789abcdef";
  const newId = "probability-new0123456789abcdef";
  const oldPayload = "flight-payload-from-old-manifest";
  const newPayload = "flight-payload-from-new-manifest";

  function versionEnv(id, payload) {
    const fetched = [];
    const env = envFor(async (input) => {
      const pathname = new URL(input.url || String(input)).pathname;
      fetched.push(pathname);
      if (pathname === "/probability/index.html") {
        return response(html(id), 200, { "Content-Type": "text/html" });
      }
      if (pathname === "/probability/studies/index.txt") {
        return response(payload);
      }
      return response("", 404);
    });
    return { env, fetched };
  }

  const oldVersion = versionEnv(oldId, oldPayload);
  const newVersion = versionEnv(newId, newPayload);

  // A new document routed to the old Worker must not receive the old Flight
  // bytes, even though that Worker has a complete and internally consistent
  // old HTML + payload manifest.
  const newPageOnOldWorker = await worker.fetch(
    request("/probability/studies/index.txt", { "x-deployment-id": newId }),
    oldVersion.env,
  );
  assert.equal(newPageOnOldWorker.status, 409);
  assert.equal(await newPageOnOldWorker.text(), "");
  assert.deepEqual(oldVersion.fetched, ["/probability/index.html"]);

  // An old tab routed to the new Worker must likewise be rejected before the
  // new manifest's payload is read.
  const oldPageOnNewWorker = await worker.fetch(
    request("/probability/studies/index.txt", { "x-deployment-id": oldId }),
    newVersion.env,
  );
  assert.equal(oldPageOnNewWorker.status, 409);
  assert.equal(await oldPageOnNewWorker.text(), "");
  assert.deepEqual(newVersion.fetched, ["/probability/index.html"]);

  // Each Worker version continues to serve its own coherent page/payload pair.
  const oldPageOnOldWorker = await worker.fetch(
    request("/probability/studies/index.txt", { "x-deployment-id": oldId }),
    oldVersion.env,
  );
  assert.equal(oldPageOnOldWorker.status, 200);
  assert.equal(await oldPageOnOldWorker.text(), oldPayload);
  assert.equal(oldPageOnOldWorker.headers.get("x-nextjs-deployment-id"), oldId);

  const newPageOnNewWorker = await worker.fetch(
    request("/probability/studies/index.txt", { "x-deployment-id": newId }),
    newVersion.env,
  );
  assert.equal(newPageOnNewWorker.status, 200);
  assert.equal(await newPageOnNewWorker.text(), newPayload);
  assert.equal(newPageOnNewWorker.headers.get("x-nextjs-deployment-id"), newId);
});
