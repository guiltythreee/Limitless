import assert from "node:assert/strict";
import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { chromium } from "playwright";

const exportRoot = path.resolve(process.env.JUPYTERLITE_EXPORT_ROOT || "probability-source/out");
const mountPath = "/probability/";
const appPath = "/probability/jupyterlite";
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".ipynb": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".wasm": "application/wasm",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
};

const configPath = path.join(exportRoot, "jupyterlite", "jupyter-lite.json");
const config = JSON.parse(await (await import("node:fs/promises")).readFile(configPath, "utf8"));
assert.equal(config.baseUrl, "/probability/jupyterlite/");
assert.equal(config["jupyter-config-data"]?.enableServiceWorkerCache, true);
assert.ok(
  (await (await import("node:fs/promises")).stat(path.join(exportRoot, "jupyterlite", "files", "01-probability-monte-carlo.ipynb"))).isFile(),
  "the existing Monte Carlo notebook must be published"
);

const server = createServer((request, response) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url || "/", "http://127.0.0.1").pathname);
  } catch {
    response.writeHead(400).end("Bad request");
    return;
  }
  if (!pathname.startsWith(mountPath)) {
    response.writeHead(404).end("Not found");
    return;
  }
  const relative = pathname.slice(mountPath.length) || "index.html";
  let target = path.resolve(exportRoot, relative);
  if (target !== exportRoot && !target.startsWith(exportRoot + path.sep)) {
    response.writeHead(403).end("Forbidden");
    return;
  }
  try {
    if (statSync(target).isDirectory()) target = path.join(target, "index.html");
    const stat = statSync(target);
    if (!stat.isFile()) {
      response.writeHead(404).end("Not found");
      return;
    }
    response.writeHead(200, {
      "content-type": mime[path.extname(target).toLowerCase()] || "application/octet-stream",
      "content-length": stat.size,
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    });
    createReadStream(target).pipe(response);
  } catch {
    response.writeHead(404).end("Not found");
  }
});

await new Promise((resolve, reject) => {
  server.once("error", reject);
  server.listen(0, "127.0.0.1", resolve);
});
const address = server.address();
assert.ok(address && typeof address !== "string");
const origin = "http://127.0.0.1:" + address.port;
const browser = await chromium.launch({ headless: true });

async function runNotebookCell(page) {
  const codeCells = page.locator(".jp-CodeCell");
  await codeCells.first().waitFor({ timeout: 180_000 });
  await codeCells.first().locator(".jp-InputArea-editor").click();
  await page.keyboard.press("Shift+Enter");
  await page.waitForFunction(
    () => /Exact probability:\s*0\.9375/.test(document.body.innerText),
    { timeout: 180_000 }
  );
}

try {
  const context = await browser.newContext({ serviceWorkers: "allow" });
  const page = await context.newPage();
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  const notebookUrl = origin + appPath + "/lab/index.html?path=files/01-probability-monte-carlo.ipynb";
  await page.goto(notebookUrl, { waitUntil: "domcontentloaded", timeout: 180_000 });
  await page.locator(".jp-NotebookPanel").waitFor({ timeout: 180_000 });
  await page.waitForFunction(
    () => document.querySelectorAll(".jp-CodeCell").length >= 1,
    { timeout: 180_000 }
  );
  await runNotebookCell(page);

  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
      await new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(new Error("service worker did not take control")), 30_000);
        navigator.serviceWorker.addEventListener("controllerchange", () => {
          clearTimeout(timeout);
          resolve();
        }, { once: true });
      });
    }
  });

  const cacheState = await page.evaluate(async () => {
    const registrations = await navigator.serviceWorker.getRegistrations();
    const names = await caches.keys();
    let entries = 0;
    const urls = [];
    for (const name of names) {
      const cache = await caches.open(name);
      const requests = await cache.keys();
      entries += requests.length;
      urls.push(...requests.map((request) => request.url));
    }
    return {
      registrations: registrations.map((registration) => ({
        scope: registration.scope,
        scriptURL: registration.active?.scriptURL || registration.waiting?.scriptURL || registration.installing?.scriptURL,
      })),
      cacheNames: names,
      entries,
      cachedPyodide: urls.some((url) => /pyodide/i.test(url)),
    };
  });
  assert.ok(cacheState.registrations.some((item) => item.scriptURL?.includes("enableCache=true")), "JupyterLite service-worker caching must be enabled");
  assert.ok(cacheState.entries > 0, "JupyterLite must populate its runtime cache after first use");

  await context.setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded", timeout: 180_000 });
  await page.locator(".jp-NotebookPanel").waitFor({ timeout: 180_000 });
  await runNotebookCell(page);
  assert.equal(await page.evaluate(() => navigator.onLine), false);
  assert.deepEqual(pageErrors, [], "the notebook must not raise page errors during online or offline use");

  console.log(JSON.stringify({
    result: "passed",
    notebook: "01-probability-monte-carlo.ipynb",
    offline_reload: "passed",
    service_worker_cache_entries: cacheState.entries,
    cached_pyodide_runtime: cacheState.cachedPyodide,
    service_worker: cacheState.registrations[0]?.scriptURL,
  }, null, 2));
  await context.setOffline(false);
  await context.close();
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
