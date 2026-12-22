import assert from "node:assert/strict";
import { createServer } from "node:http";
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "../../..");
const tempRoot = mkdtempSync(path.join(os.tmpdir(), "limitless-lectern-exports-"));
const mime = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png" };

function resolveFile(pathname) {
  let relative = decodeURIComponent(pathname).replace(/^\/+/, "");
  if (!relative || relative.endsWith("/")) relative += "index.html";
  const target = path.resolve(repoRoot, relative);
  if (target !== repoRoot && !target.startsWith(repoRoot + path.sep)) return null;
  if (!existsSync(target) || !statSync(target).isFile()) return null;
  return target;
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

const bookId = "annotation-export-book";
const note = {
  id: "export-note-1", bookId, kind: "note", page: 2, color: "blue",
  x: 0.2, y: 0.3, w: 0.22, h: 0.12, rects: [],
  text: "Remember conditional probability.", label: "",
  problemKey: "Chapter 1::Problems::2", attachmentIds: ["export-attachment-1"],
  collapsed: false, created: 10, updated: 20,
};
const highlight = {
  id: "export-highlight-1", bookId, kind: "highlight", page: 1, color: "green",
  x: 0.1, y: 0.2, w: 0.4, h: 0.03,
  rects: [{ x: 0.1, y: 0.2, w: 0.4, h: 0.03 }],
  text: "A highlighted theorem", label: "", problemKey: null,
  attachmentIds: [], collapsed: false, created: 11, updated: 21,
};
const marker = {
  id: "export-marker-1", bookId, kind: "marker", page: 1, color: "orange",
  x: 0.5, y: 0.6, w: 0, h: 0, rects: [], text: "",
  label: "Review later", problemKey: null, attachmentIds: [],
  collapsed: false, created: 12, updated: 22,
};

try {
  const context = await browser.newContext({ acceptDownloads: true });
  const page = await context.newPage();
  const pageErrors = [];
  const externalRequests = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("request", request => { if (!request.url().startsWith(origin + "/")) externalRequests.push(request.url()); });

  await page.goto(origin + "/tools/lectern/", { waitUntil: "networkidle" });
  await page.getByRole("heading", { name: "Lectern", exact: true }).waitFor();
  await page.evaluate(async ({ bookId, note, highlight, marker }) => {
    localStorage.setItem("limitless.bookTracker.v1", JSON.stringify({
      books: [{ id: bookId, outline: "# Probability - Ross\n## Chapter 1\n### Problems\n1-3" }],
      done: {}, reading: {},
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
    const tx = db.transaction(["annotations", "attachments"], "readwrite");
    tx.objectStore("annotations").put(note);
    tx.objectStore("annotations").put(highlight);
    tx.objectStore("annotations").put(marker);
    tx.objectStore("attachments").put({
      id: "export-attachment-1", annotationId: note.id, name: "note.txt",
      type: "text/plain", blob: new Blob(["attached note data"], { type: "text/plain" }),
    });
    await new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error("Seed transaction aborted"));
    });
    db.close();
  }, { bookId, note, highlight, marker });

  await page.reload({ waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Export notes", exact: true }).waitFor();
  await page.locator(".lc-library-tools input[type=checkbox]").check();
  // The Lectern page preloads its same-origin PDF library before the module app starts.
  // Disable networking after the page is ready, then prove first-use PDF creation/splitting
  // works without a prior call to loadPdfLib().
  const preloadedPdfLibrary = await page.evaluate(() => Boolean(window.PDFLib?.PDFDocument));
  assert.equal(preloadedPdfLibrary, true, "Lectern must preload the local PDF library on page load before offline use.");
  await context.setOffline(true);
  await page.waitForFunction(() => navigator.onLine === false);
  const splitAcceptance = await page.evaluate(async () => {
    const { splitPdfToZip } = await import("/shared/pdf/chapter-splitter.mjs");
    const pdfLib = window.PDFLib;
    const source = await pdfLib.PDFDocument.create();
    source.addPage([300, 400]);
    const sourceBytes = await source.save();
    const result = await splitPdfToZip(sourceBytes, [{ p: 0, title: "Offline chapter" }], { pdfLib, bookTitle: "Offline acceptance" });
    return { libraryReady: Boolean(pdfLib.PDFDocument), count: result.count, zipSize: result.blob.size };
  });
  assert.equal(splitAcceptance.libraryReady, true, "the real local pdf-lib bundle must load offline");
  assert.equal(splitAcceptance.count, 1, "chapter splitting must work with the local library");
  assert.ok(splitAcceptance.zipSize > 100, "chapter splitting must produce a non-empty ZIP");
  await page.waitForFunction(() => navigator.onLine === false);

  const [notesDownload] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Export notes", exact: true }).click(),
  ]);
  const notesPath = path.join(tempRoot, notesDownload.suggestedFilename());
  await notesDownload.saveAs(notesPath);
  const notes = JSON.parse(readFileSync(notesPath, "utf8"));
  assert.equal(notes.kind, "notes");
  assert.equal(notes.items.length, 1);
  assert.equal(notes.items[0].id, note.id);
  assert.equal(notes.items[0].bookTitle, "Probability - Ross");
  assert.equal(notes.items[0].page, 2);
  assert.equal(notes.items[0].text, note.text);
  assert.equal(notes.attachments.length, 1);
  assert.equal(Buffer.from(notes.attachments[0].dataBase64, "base64").toString("utf8"), "attached note data");

  const [highlightsDownload] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Export highlights", exact: true }).click(),
  ]);
  const highlightsPath = path.join(tempRoot, highlightsDownload.suggestedFilename());
  await highlightsDownload.saveAs(highlightsPath);
  const highlights = JSON.parse(readFileSync(highlightsPath, "utf8"));
  assert.equal(highlights.kind, "highlights");
  assert.equal(highlights.items.length, 1);
  assert.equal(highlights.items[0].id, highlight.id);
  assert.equal(highlights.items[0].text, highlight.text);
  assert.deepEqual(highlights.items[0].rects, highlight.rects);
  assert.deepEqual(highlights.attachments, []);
  assert.ok(!JSON.stringify(notes).includes(highlight.id), "notes file must not contain highlight records");
  assert.ok(!JSON.stringify(highlights).includes(note.id), "highlights file must not contain note records");
  assert.deepEqual(pageErrors, [], "annotation exports must not throw in the browser");
  assert.deepEqual(externalRequests, [], "annotation exports must work offline without external requests");
  await context.close();
  console.log("Lectern separate annotation export browser acceptance passed");
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
  rmSync(tempRoot, { recursive: true, force: true });
}
