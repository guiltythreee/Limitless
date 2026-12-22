import assert from "node:assert/strict";
import { createServer } from "node:http";
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "../../..");
const tempRoot = mkdtempSync(path.join(os.tmpdir(), "limitless-lectern-pdf-"));
const mime = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8" };
function resolveFile(pathname) {
  let relative = decodeURIComponent(pathname).replace(/^\\/+/, "");
  if (!relative || relative.endsWith("/")) relative += "index.html";
  const target = path.resolve(repoRoot, relative);
  if (target !== repoRoot && !target.startsWith(repoRoot + path.sep)) return null;
  return existsSync(target) && statSync(target).isFile() ? target : null;
}
const server = createServer((request, response) => {
  const url = new URL(request.url || "/", "http://127.0.0.1");
  const file = resolveFile(url.pathname);
  if (!file) { response.writeHead(404); response.end("Not found"); return; }
  response.writeHead(200, { "content-type": mime[path.extname(file).toLowerCase()] || "application/octet-stream", "cache-control": "no-store", "x-content-type-options": "nosniff" });
  response.end(request.method === "HEAD" ? undefined : readFileSync(file));
});
await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
const origin = "http://127.0.0.1:" + server.address().port;
const browser = await chromium.launch({ headless: true });
const bookId = "highlighted-pdf-book";
const highlights = [
  { id: "highlight-one", bookId, kind: "highlight", page: 1, color: "green", x: 0.1, y: 0.2, w: 0.4, h: 0.03, rects: [{ x: 0.1, y: 0.2, w: 0.4, h: 0.03 }], text: "First page", label: "", problemKey: null, attachmentIds: [], collapsed: false, created: 1, updated: 2 },
  { id: "highlight-two", bookId, kind: "highlight", page: 2, color: "yellow", x: 0.1, y: 0.2, w: 0.4, h: 0.03, rects: [{ x: 0.1, y: 0.2, w: 0.4, h: 0.03 }], text: "Rotated page", label: "", problemKey: null, attachmentIds: [], collapsed: false, created: 3, updated: 4 },
  { id: "not-a-highlight", bookId, kind: "note", page: 1, color: "blue", x: 0.1, y: 0.2, w: 0.2, h: 0.1, rects: [], text: "Keep separate", label: "", problemKey: null, attachmentIds: [], collapsed: false, created: 5, updated: 6 },
];
try {
  const context = await browser.newContext({ acceptDownloads: true });
  const page = await context.newPage();
  const pageErrors = [], externalRequests = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("request", request => { if (!request.url().startsWith(origin + "/")) externalRequests.push(request.url()); });
  await page.addInitScript(() => {
    window.__lecternPdfDraws = [];
    const makePage = (width, height, angle, number) => ({
      getWidth: () => width, getHeight: () => height, getRotation: () => ({ angle }),
      drawRectangle: rect => window.__lecternPdfDraws.push({ page: number, ...rect }),
    });
    const pages = [makePage(600, 800, 0, 1), makePage(800, 600, 90, 2)];
    window.PDFLib = {
      rgb: (r, g, b) => ({ r, g, b }),
      PDFDocument: { load: async bytes => {
        if (!bytes.length) throw new Error("Missing local source PDF bytes");
        return { getPages: () => pages, save: async () => new TextEncoder().encode("%PDF-FAKE-HIGHLIGHTED") };
      } },
    };
  });
  await page.goto(origin + "/tools/lectern/", { waitUntil: "networkidle" });
  await page.evaluate(async ({ bookId, highlights }) => {
    localStorage.setItem("limitless.bookTracker.v1", JSON.stringify({
      books: [{ id: bookId, outline: "# Probability - Ross\\n## Chapter 1\\n### Problems\\n1-3" }], done: {}, reading: {},
    }));
    const db = await new Promise((resolve, reject) => {
      const request = indexedDB.open("lectern", 1);
      request.onupgradeneeded = () => {
        const value = request.result;
        if (!value.objectStoreNames.contains("files")) value.createObjectStore("files", { keyPath: "bookId" }).createIndex("fingerprint", "fingerprint");
        if (!value.objectStoreNames.contains("annotations")) value.createObjectStore("annotations", { keyPath: "id" }).createIndex("bookId", "bookId");
        if (!value.objectStoreNames.contains("attachments")) value.createObjectStore("attachments", { keyPath: "id" }).createIndex("annotationId", "annotationId");
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const tx = db.transaction(["files", "annotations"], "readwrite");
    tx.objectStore("files").put({ bookId, fingerprint: "local-pdf-fingerprint", name: "probability.pdf", data: new Uint8Array([37, 80, 68, 70]) });
    for (const item of highlights) tx.objectStore("annotations").put(item);
    await new Promise((resolve, reject) => { tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); tx.onabort = () => reject(tx.error || new Error("Seed transaction aborted")); });
    db.close();
  }, { bookId, highlights });
  await page.reload({ waitUntil: "networkidle" });
  const button = page.getByRole("button", { name: "Export highlighted PDF", exact: true });
  await button.waitFor();
  await context.setOffline(true);
  const [download] = await Promise.all([page.waitForEvent("download"), button.click()]);
  assert.equal(download.suggestedFilename(), "Probability - Ross-highlighted.pdf");
  const outputPath = path.join(tempRoot, download.suggestedFilename());
  await download.saveAs(outputPath);
  assert.match(readFileSync(outputPath, "utf8"), /^%PDF-FAKE-HIGHLIGHTED$/);
  const draws = await page.evaluate(() => window.__lecternPdfDraws);
  assert.equal(draws.length, 2);
  assert.deepEqual(draws.map(item => item.page), [1, 2]);
  assert.deepEqual({ x: draws[0].x, y: draws[0].y, width: draws[0].width, height: draws[0].height }, { x: 60, y: 616, width: 240, height: 24 });
  assert.deepEqual({ x: draws[1].x, y: draws[1].y, width: draws[1].width, height: draws[1].height }, { x: 160, y: 60, width: 24, height: 240 });
  assert.equal(draws[0].opacity, 0.38);
  assert.deepEqual(pageErrors, []);
  assert.deepEqual(externalRequests, []);
  await context.close();
  console.log("Lectern highlighted PDF browser acceptance passed");
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
  rmSync(tempRoot, { recursive: true, force: true });
}
