import assert from "node:assert/strict";
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
const repoRoot = resolve(fileURLToPath(new URL("../../../", import.meta.url)));
const mime = { ".html":"text/html", ".js":"text/javascript", ".mjs":"text/javascript", ".css":"text/css", ".json":"application/json", ".png":"image/png", ".webp":"image/webp", ".svg":"image/svg+xml" };
const server = http.createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    const relative = pathname === "/" ? "index.html" : pathname.endsWith("/") ? pathname.slice(1) + "index.html" : pathname.slice(1);
    const path = resolve(repoRoot, relative);
    if (path !== repoRoot && !path.startsWith(repoRoot + sep)) throw new Error("invalid path");
    const info = await stat(path);
    if (!info.isFile()) throw new Error("not a file");
    response.writeHead(200, { "content-type": mime[extname(path)] || "application/octet-stream", "cache-control":"no-store" });
    response.end(await readFile(path));
  } catch { response.writeHead(404); response.end("Not found"); }
});
await new Promise(resolveListen => server.listen(0, "127.0.0.1", resolveListen));
const origin = "http://127.0.0.1:" + server.address().port;
const browser = await chromium.launch({ headless:true });
const errors = [];
try {
  const context = await browser.newContext();
  const page = await context.newPage();
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(origin + "/competition/", { waitUntil:"domcontentloaded" });
  await page.getByRole("heading", { name:"Regional Qualification", exact:true }).waitFor();
  await page.getByText("Competition app ready offline", { exact:false }).waitFor({ timeout:30000 });
  const cached = await page.evaluate(async () => {
    const cache = await caches.open("limitless-competition-app-v1");
    const manifest = await (await cache.match("/competition/offline-manifest.json")).json();
    const missing = [];
    for (const path of manifest.assets) if (!await cache.match(path)) missing.push(path);
    return { missing, count:manifest.assets.length };
  });
  assert.deepEqual(cached.missing, [], "all reviewed Competition assets must be cached before readiness");
  await context.setOffline(true);
  const cold = await context.newPage();
  cold.on("pageerror", error => errors.push(error.message));
  const response = await cold.goto(origin + "/competition/", { waitUntil:"domcontentloaded", timeout:20000 });
  assert.equal(response?.status(), 200, "cold offline navigation must reopen Competition");
  await cold.getByRole("heading", { name:"Regional Qualification", exact:true }).waitFor();
  await cold.locator('[data-screen-link="settings"]').click();
  await cold.locator("#start-date").waitFor({ state:"visible" });
  await cold.locator("#start-date").fill("2026-12-24");
  await cold.locator("#start-date").dispatchEvent("change");
  await cold.waitForFunction(() => {
    const saved = JSON.parse(localStorage.getItem("limitless.competition.regional-qualification.v1") || "{}");
    return saved.startDate === "2026-12-24";
  });
  const saved = await cold.evaluate(() => JSON.parse(localStorage.getItem("limitless.competition.regional-qualification.v1") || "{}"));
  assert.equal(saved.startDate, "2026-12-24", "campaign changes must persist offline");
  await cold.reload({ waitUntil:"domcontentloaded" });
  await cold.locator('[data-screen-link="settings"]').click();
  await cold.locator("#start-date").waitFor({ state:"visible" });
  assert.equal(await cold.locator("#start-date").inputValue(), "2026-12-24", "offline reload must restore local campaign state");
  assert.deepEqual(errors, [], "offline Competition reopen must not produce uncaught page errors");
  await context.close();
  console.log("PASS Competition app cache: cold offline reopen and local campaign persistence (" + cached.count + " assets)");
} finally {
  await browser.close();
  await new Promise(resolveClose => server.close(resolveClose));
}
