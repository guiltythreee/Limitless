import assert from "node:assert/strict";
import { createReadStream, readdirSync, statSync } from "node:fs";
import { readFile } from "node:fs/promises";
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
const config = JSON.parse(await readFile(configPath, "utf8"));
assert.equal(config.baseUrl, "/probability/jupyterlite/");
assert.equal(config["jupyter-config-data"]?.enableServiceWorkerCache, true);
assert.ok(
  statSync(path.join(exportRoot, "jupyterlite", "files", "01-probability-monte-carlo.ipynb")).isFile(),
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
    () => /Population mean:\s*0\.600/.test(document.body.innerText),
    null,
    { timeout: 180_000 }
  );
}

async function runAllNotebookCells(page) {
  const codeCells = page.locator(".jp-CodeCell");
  const count = await codeCells.count();
  assert.ok(count >= 3, "the notebook must expose setup, running-mean and seed experiments");

  for (let index = 0; index < count; index += 1) {
    const cell = codeCells.nth(index);
    await cell.locator(".jp-InputArea-editor").click();
    await page.keyboard.press("Shift+Enter");
    await page.waitForFunction(
      (cellIndex) => {
        const current = document.querySelectorAll(".jp-CodeCell")[cellIndex];
        return Boolean(current?.querySelector(".jp-OutputArea")?.textContent?.trim());
      },
      index,
      { timeout: 180_000 }
    );
  }

  const outputs = await codeCells.evaluateAll((cells) =>
    cells.map((cell) => cell.querySelector(".jp-OutputArea")?.innerText || "")
  );
  assert.ok(
    outputs.some((output) => /Population mean:\s*0\.600/.test(output)),
    "the notebook must state the Bernoulli population mean"
  );
  const runningMeanOutput = outputs.find((output) =>
    /After 1,000 trials: 0\.617/.test(output)
  );
  assert.ok(runningMeanOutput, "the seeded 1,000-trial path must match the lesson animation");
  assert.match(runningMeanOutput, /100,000/);
  assert.match(runningMeanOutput, /After 100,000 trials: 0\.59988/);
  assert.ok(
    outputs.some((output) => /seed=\s*7:/.test(output)),
    "the notebook must execute its multiple-seed experiment"
  );
}

async function runFreshOfflineKernelProbe(page) {
  const codeCells = page.locator(".jp-CodeCell");
  const initialCount = await codeCells.count();
  await codeCells.first().locator(".jp-InputArea-editor").click();
  await page.keyboard.press("Escape");
  await page.keyboard.press("b");
  await page.waitForFunction(
    (count) => document.querySelectorAll(".jp-CodeCell").length === count + 1,
    initialCount,
    { timeout: 10_000 }
  );

  const probe = codeCells.nth(1).locator(".jp-InputArea-editor");
  await probe.click();
  await page.keyboard.insertText('print("LIMITLESS_OFFLINE_KERNEL_EXECUTION_OK")');
  await page.keyboard.press("Shift+Enter");
  await page.getByText("LIMITLESS_OFFLINE_KERNEL_EXECUTION_OK", { exact: true }).waitFor({
    timeout: 60_000,
  });
}

try {
  const context = await browser.newContext({ serviceWorkers: "allow" });
  const page = await context.newPage();
  const pageErrors = [];
  const consoleErrors = [];
  const failedRequests = [];
  const badResponses = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("requestfailed", (request) => {
    failedRequests.push({ url: request.url(), error: request.failure()?.errorText || "unknown" });
  });
  page.on("response", (response) => {
    if (response.status() >= 400) badResponses.push({ status: response.status(), url: response.url() });
  });

  async function waitForNotebookPanel(stage) {
    try {
      await page.waitForSelector(".jp-NotebookPanel", { state: "visible", timeout: 180_000 });
    } catch (error) {
      const pageState = await page.evaluate(() => ({
        title: document.title,
        url: location.href,
        readyState: document.readyState,
        bodyText: document.body?.innerText?.slice(0, 4_000) || "",
        bodyHtml: document.body?.innerHTML?.slice(0, 6_000) || "",
        notebookPanelCount: document.querySelectorAll(".jp-NotebookPanel").length,
        codeCellCount: document.querySelectorAll(".jp-CodeCell").length,
      }));
      let buildDirectoryFiles = [];
      try {
        buildDirectoryFiles = readdirSync(path.join(exportRoot, "jupyterlite", "build")).slice(0, 100);
      } catch (directoryError) {
        buildDirectoryFiles = [String(directoryError)];
      }
      console.error("[JupyterLite browser diagnostics]", JSON.stringify({
        stage,
        pageState,
        pageErrors,
        consoleErrors: consoleErrors.slice(-80),
        failedRequests: failedRequests.slice(-80),
        badResponses: badResponses.slice(-80),
        buildDirectoryFiles,
      }, null, 2));
      throw error;
    }
  }

  const notebookUrl = origin + appPath + "/lab/index.html?path=files/01-probability-monte-carlo.ipynb";
  await page.goto(notebookUrl, { waitUntil: "domcontentloaded", timeout: 180_000 });
  await waitForNotebookPanel("notebook startup or reload");
  await page.waitForFunction(
    () => document.querySelectorAll(".jp-CodeCell").length >= 1,
    null,
    { timeout: 180_000 }
  );
  await page.waitForFunction(
    () => Boolean(navigator.serviceWorker?.controller),
    null,
    { timeout: 30_000 }
  );

  // Reload after the worker takes control so the notebook and runtime fetches are cached.
  await page.reload({ waitUntil: "domcontentloaded", timeout: 180_000 });
  await waitForNotebookPanel("notebook startup or reload");
  await runNotebookCell(page);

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
  assert.ok(cacheState.cachedPyodide, "the Pyodide runtime must be present in the service-worker cache before offline execution");

  await context.setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded", timeout: 180_000 });
  await waitForNotebookPanel("notebook startup or reload");
  assert.equal(await page.evaluate(() => navigator.onLine), false);
  // A fresh scratch cell prevents persisted notebook outputs from masquerading
  // as successful offline execution by a newly started Pyodide kernel.
  await runFreshOfflineKernelProbe(page);
  await runAllNotebookCells(page);
  assert.deepEqual(pageErrors, [], "the notebook must not raise page errors during online or offline use");

  console.log(JSON.stringify({
    result: "passed",
    notebook: "01-probability-monte-carlo.ipynb",
    offline_reload: "passed",
    fresh_offline_kernel_probe: "passed",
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
