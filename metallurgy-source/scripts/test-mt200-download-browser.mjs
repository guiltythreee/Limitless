import test, { after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(new URL("../../tooling/web-quality/package.json", import.meta.url));
const { chromium } = require("playwright");
const outRoot = resolve(fileURLToPath(new URL("../out/", import.meta.url)));
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2"
};

const server = createServer(async (request, response) => {
  try {
    let pathname = decodeURIComponent(new URL(request.url || "/", "http://127.0.0.1").pathname);
    pathname = pathname.replace(/^\/metallurgy(?=\/|$)/, "") || "/";
    let file = resolve(outRoot, "." + pathname);
    if (file !== outRoot && !file.startsWith(outRoot + sep)) {
      response.writeHead(403).end("Forbidden");
      return;
    }
    const info = await stat(file);
    if (info.isDirectory()) file = resolve(file, "index.html");
    const body = await readFile(file);
    response.writeHead(200, { "content-type": mime[extname(file)] || "application/octet-stream" });
    response.end(body);
  } catch {
    response.writeHead(404).end("Not found");
  }
});
await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
const origin = "http://127.0.0.1:" + server.address().port;
const browser = await chromium.launch({ headless: true });
after(async () => {
  await browser.close();
  await new Promise((resolveClose) => server.close(resolveClose));
});

async function verifyDownload(page, selector, filename, expectedText) {
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.locator(selector).click()
  ]);
  assert.equal(download.suggestedFilename(), filename);
  const stream = await download.createReadStream();
  assert.ok(stream, "The browser should expose the downloaded file stream.");
  const chunks = [];
  for await (const chunk of stream) chunks.push(chunk);
  const text = Buffer.concat(chunks).toString("utf8");
  assert.ok(text.includes(expectedText), filename + " did not contain its expected content.");
}

test("MT200 paper cards and practice workspace download the selected paper and complete model solutions", async () => {
  const page = await browser.newPage({ acceptDownloads: true });
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.goto(origin + "/metallurgy/mt200/", { waitUntil: "domcontentloaded" });
  await page.getByRole("heading", { name: "Practice papers" }).waitFor();
  for (const id of ["I", "II", "III", "IV"]) {
    const suffix = id.toLowerCase();
    await page.getByRole("heading", { name: "Practice Paper " + id, exact: true }).waitFor();
    await verifyDownload(page, `a[download="MT200-Paper-${id}.txt"]`, `MT200-Paper-${id}.txt`, "Practice Paper");
    await verifyDownload(page, `a[download="MT200-Paper-${id}-Model-Solutions.txt"]`, `MT200-Paper-${id}-Model-Solutions.txt`, "Model Solutions and Marking Scheme");
    const paperUrl = await page.locator(`a[download="MT200-Paper-${id}.txt"]`).getAttribute("href");
    assert.equal(paperUrl, "/metallurgy/data/mt200/papers/paper-" + suffix + ".txt");
  }
  await page.goto(origin + "/metallurgy/mt200/practice/", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Paper II", exact: true }).click();
  await page.locator('a[download="MT200-Paper-II.txt"]').waitFor();
  await verifyDownload(page, 'a[download="MT200-Paper-II.txt"]', "MT200-Paper-II.txt", "Practice Paper");
  await verifyDownload(page, 'a[download="MT200-Paper-II-Model-Solutions.txt"]', "MT200-Paper-II-Model-Solutions.txt", "Model Solutions and Marking Scheme");
  await page.getByRole("button", { name: "Reveal model solution" }).click();
  await page.getByRole("heading", { name: /Model solution ·/ }).waitFor();
  await page.getByRole("button", { name: "View complete marking scheme" }).click();
  await page.getByRole("heading", { name: "Complete marking scheme · Paper II" }).waitFor();
  assert.deepEqual(pageErrors, [], "The in-app practice and download flow should not introduce browser page errors.");
  await page.close();
});
