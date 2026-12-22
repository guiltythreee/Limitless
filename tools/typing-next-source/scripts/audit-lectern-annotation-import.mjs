import assert from "node:assert/strict";
import { createServer } from "node:http";
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "../../..");
const tempRoot = mkdtempSync(path.join(os.tmpdir(), "limitless-lectern-import-"));
const mime = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8" };
function resolveFile(pathname) {
  let relative = decodeURIComponent(pathname).replace(/^\\/+/, "");
  if (!relative || relative.endsWith("/")) relative += "index.html";
  const target = path.resolve(repoRoot, relative);
  if (target !== repoRoot && !target.startsWith(repoRoot + path.sep)) return null;
  return existsSync(target) && statSync(target).isFile() ? target : null;
}
const server = createServer((request, response) => {
  const file = resolveFile(new URL(request.url || "/", "http://127.0.0.1").pathname);
  if (!file) { response.writeHead(404); response.end("Not found"); return; }
  response.writeHead(200, { "content-type": mime[path.extname(file).toLowerCase()] || "application/octet-stream", "cache-control": "no-store", "x-content-type-options": "nosniff" });
  response.end(request.method === "HEAD" ? undefined : readFileSync(file));
});
await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
const origin = "http://127.0.0.1:" + server.address().port;
const browser = await chromium.launch({ headless: true });
const bookId = "annotation-import-book";
const note = { id: "import-note-1", bookId, kind: "note", page: 4, color: "blue", x: 0.2, y: 0.3, w: 0.22, h: 0.12, rects: [], text: "Restored note text", label: "", problemKey: "Chapter 1::Problems::2", attachmentIds: ["import-att-1"], collapsed: false, created: 1, updated: 50 };
const payload = {
  format: "limitless-lectern-annotations", version: 1, kind: "notes", exportedAt: "2026-12-22T00:00:00.000Z",
  books: [{ id: bookId, title: "Probability" }], items: [note],
  attachments: [{ id: "import-att-1", annotationId: note.id, name: "note.txt", type: "text/plain", dataBase64: "aGVsbG8=" }],
};
const importPath = path.join(tempRoot, "lectern-notes.json");
writeFileSync(importPath, JSON.stringify(payload));
try {
  const context = await browser.newContext();
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("dialog", dialog => dialog.accept());
  await page.goto(origin + "/tools/lectern/", { waitUntil: "networkidle" });
  await page.evaluate(async ({ bookId }) => {
    localStorage.setItem("limitless.bookTracker.v1", JSON.stringify({
      books: [{ id: bookId, outline: "# Probability\\n## Chapter 1\\n### Problems\\n1-3" }],
      done: { [bookId]: { "Chapter 1::Problems::1": 1 } },
      reading: { [bookId]: { page: 9, fraction: 0.4 } },
    }));
    const db = await new Promise((resolve, reject) => {
      const req = indexedDB.open("lectern", 1);
      req.onupgradeneeded = () => {
        const value = req.result;
        if (!value.objectStoreNames.contains("files")) value.createObjectStore("files", { keyPath: "bookId" }).createIndex("fingerprint", "fingerprint");
        if (!value.objectStoreNames.contains("annotations")) value.createObjectStore("annotations", { keyPath: "id" }).createIndex("bookId", "bookId");
        if (!value.objectStoreNames.contains("attachments")) value.createObjectStore("attachments", { keyPath: "id" }).createIndex("annotationId", "annotationId");
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    db.close();
  }, { bookId });
  await page.reload({ waitUntil: "networkidle" });
  const importInput = page.locator("label").filter({ hasText: "Import notes / highlights" }).locator('input[type="file"]');
  await importInput.setInputFiles(importPath);
  await page.getByRole("status").filter({ hasText: "added or updated" }).waitFor();
  const state = await page.evaluate(() => JSON.parse(localStorage.getItem("limitless.bookTracker.v1")));
  assert.deepEqual(state.done[bookId], { "Chapter 1::Problems::1": 1 }, "problem ticks are unchanged");
  assert.deepEqual(state.reading[bookId], { page: 9, fraction: 0.4 }, "reading position is unchanged");
  const saved = await page.evaluate(async ({ noteId }) => {
    const db = await new Promise((resolve, reject) => {
      const req = indexedDB.open("lectern", 1);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    const tx = db.transaction(["annotations", "attachments"], "readonly");
    const note = await new Promise((resolve, reject) => {
      const req = tx.objectStore("annotations").get(noteId);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    const attachment = await new Promise((resolve, reject) => {
      const req = tx.objectStore("attachments").get("import-att-1");
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return { note, attachmentText: attachment ? await attachment.blob.text() : null };
  }, { noteId: note.id });
  assert.equal(saved.note.text, note.text);
  assert.equal(saved.attachmentText, "hello");
  assert.deepEqual(errors, []);
  await context.close();
  console.log("Lectern separate annotation import browser acceptance passed");
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
  rmSync(tempRoot, { recursive: true, force: true });
}
