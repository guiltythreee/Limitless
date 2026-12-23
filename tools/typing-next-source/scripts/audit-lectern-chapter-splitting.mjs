import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { PDFDocument, StandardFonts } = require("../../../tools/lectern/vendor-build/node_modules/pdf-lib");
import JSZip from "jszip";
import { chromium } from "playwright";
import * as pdfjs from "../node_modules/pdfjs-dist/legacy/build/pdf.mjs";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "../../..");
const tempRoot = await mkdtemp(path.join(os.tmpdir(), "limitless-lectern-chapters-"));
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
};
let server;
let browser;

function resolveFile(pathname) {
  let relative = decodeURIComponent(pathname).replace(/^\/+/, "");
  if (!relative || relative.endsWith("/")) relative += "index.html";
  const target = path.resolve(repoRoot, relative);
  if (target !== repoRoot && !target.startsWith(repoRoot + path.sep)) return null;
  return target;
}

async function makeFixturePdf() {
  const pdf = await PDFDocument.create();
  pdf.setTitle("Lectern Chapter Split Fixture");
  pdf.setAuthor("Limitless automated acceptance");
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const pages = [
    { heading: "CHAPTER 1", title: "Introduction", body: "First chapter body text." },
    { body: "Continuation of the first chapter." },
    { heading: "CHAPTER 2", title: "Methods", body: "Second chapter body text." },
    { body: "Continuation of the second chapter." },
  ];
  for (const item of pages) {
    const page = pdf.addPage([612, 792]);
    if (item.heading) page.drawText(item.heading, { x: 72, y: 700, size: 24, font: bold });
    if (item.title) page.drawText(item.title, { x: 72, y: 660, size: 20, font: bold });
    page.drawText(item.body, { x: 72, y: 610, size: 12, font: regular });
  }
  return Buffer.from(await pdf.save());
}

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "../node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs",
  import.meta.url,
).href;

try {
  const originalBytes = await makeFixturePdf();
  const fixturePath = path.join(tempRoot, "chapter-fixture.pdf");
  await writeFile(fixturePath, originalBytes);

  server = createServer(async (request, response) => {
    const pathname = new URL(request.url || "/", "http://127.0.0.1").pathname;
    const file = resolveFile(pathname);
    try {
      const { stat } = await import("node:fs/promises");
      const info = await stat(file);
      if (!info.isFile()) throw new Error("Not a file");
      response.writeHead(200, {
        "content-type": mime[path.extname(file).toLowerCase()] || "application/octet-stream",
        "cache-control": "no-store",
        "x-content-type-options": "nosniff",
      });
      if (request.method === "HEAD") response.end();
      else response.end(await readFile(file));
    } catch {
      response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      response.end("Not found");
    }
  });
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const origin = "http://127.0.0.1:" + server.address().port;
  browser = await chromium.launch({ headless: true });

  const context = await browser.newContext({ acceptDownloads: true, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const pageErrors = [];
  const externalRequests = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("request", request => {
    if (!request.url().startsWith(origin + "/") && !request.url().startsWith("blob:")) {
      externalRequests.push(request.url());
    }
  });

  await page.goto(origin + "/tools/lectern/", { waitUntil: "networkidle" });
  await page.getByRole("heading", { name: "Lectern", exact: true }).waitFor();
  await page.locator(".bt-form input[type=file]").setInputFiles(fixturePath);
  await page.getByText(/Found 2 chapter starts/).waitFor({ timeout: 20_000 });

  const detectedOutline = await page.locator(".bt-form textarea.bt-outline").inputValue();
  assert.match(detectedOutline, /Chapter 1: Introduction/);
  assert.match(detectedOutline, /Chapter 2: Methods/);
  assert.match(detectedOutline, /### Reading/);
  await page.getByRole("button", { name: "Add book", exact: true }).click();
  await page.getByRole("heading", { name: "Lectern Chapter Split Fixture", exact: true }).waitFor();

  await page.getByRole("button", { name: "Split chapters into PDFs", exact: true }).click();
  const panel = page.locator(".bt-split-panel");
  await panel.waitFor();
  const rows = panel.locator(".bt-split-row");
  await rows.nth(1).locator('input[type="text"]').fill("Methods — corrected");
  await rows.nth(1).locator('input[type="text"]').press("Tab");
  await rows.nth(1).locator('input[type="number"]').fill("4");
  await rows.nth(1).locator('input[type="number"]').press("Tab");

  // Accept both labels so this page-index regression stays valid before and after the UI wording change.
  const ranges = await panel.locator(".bt-split-ranges li").allTextContents();
  assert.equal(ranges.length, 2, "two reviewed chapter ranges should remain");
  assert.match(ranges[0], /(?:PDF )?pages 1–3/i);
  assert.match(ranges[1], /Methods — corrected/);
  assert.match(ranges[1], /(?:PDF )?pages 4–4/i);

  const [download] = await Promise.all([
    page.waitForEvent("download", { timeout: 30_000 }),
    panel.getByRole("button", { name: "Download chapter PDFs (ZIP)", exact: true }).click(),
  ]);
  const zipPath = path.join(tempRoot, download.suggestedFilename());
  await download.saveAs(zipPath);
  const archive = await JSZip.loadAsync(await readFile(zipPath));
  const names = Object.keys(archive.files).filter(name => !archive.files[name].dir).sort();
  assert.equal(names.length, 2, "the ZIP must contain one PDF per reviewed chapter");
  assert.match(names[0], /01-.*Chapter 1.*\.pdf$/);
  assert.match(names[1], /02-.*Methods.*corrected.*\.pdf$/);

  const splitPageCounts = [];
  for (const name of names) {
    const bytes = new Uint8Array(await archive.file(name).async("uint8array"));
    assert.equal(Buffer.from(bytes.subarray(0, 5)).toString("ascii"), "%PDF-", name + " must be a PDF");
    const document = await pdfjs.getDocument({ data: bytes }).promise;
    splitPageCounts.push(document.numPages);
    await document.destroy();
  }
  assert.deepEqual(splitPageCounts, [3, 1], "edited chapter starts must produce the exact PDF page ranges");

  const storedOriginal = await page.evaluate(async () => {
    const db = await new Promise((resolve, reject) => {
      const request = indexedDB.open("lectern", 1);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const tx = db.transaction("files", "readonly");
    const record = await new Promise((resolve, reject) => {
      const request = tx.objectStore("files").getAll();
      request.onsuccess = () => resolve(request.result[0]);
      request.onerror = () => reject(request.error);
    });
    const bytes = record?.data instanceof Blob
      ? await record.data.arrayBuffer()
      : record?.data;
    db.close();
    return bytes ? Array.from(new Uint8Array(bytes)) : null;
  });
  assert.ok(storedOriginal, "the original PDF must remain in the local library");
  assert.deepEqual(Buffer.from(storedOriginal), originalBytes, "chapter splitting must not mutate the original PDF");
  const savedState = await page.evaluate(() => JSON.parse(localStorage.getItem("limitless.bookTracker.v1") || "{}"));
  assert.equal(savedState.books?.[0]?.outline, detectedOutline, "chapter export must not rewrite the reading outline");
  assert.deepEqual(pageErrors, [], "chapter import, review and export must not produce uncaught browser errors");
  assert.deepEqual(externalRequests, [], "local PDF detection and splitting must not contact external services");

  await context.close();
  console.log("PASS Lectern PDF chapters: real PDF import, heuristic detection, editable boundaries, ZIP export, PDF validity and source preservation");
} finally {
  await browser?.close();
  if (server) await new Promise(resolve => server.close(resolve));
  await rm(tempRoot, { recursive: true, force: true });
}
