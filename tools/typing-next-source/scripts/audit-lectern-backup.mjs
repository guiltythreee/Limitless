import assert from "node:assert/strict";
import { createServer } from "node:http";
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "../../..");
const tempRoot = mkdtempSync(path.join(os.tmpdir(), "limitless-lectern-backup-"));
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
};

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
  if (!file) {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }
  response.writeHead(200, {
    "content-type": mime[path.extname(file).toLowerCase()] || "application/octet-stream",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
  });
  if (request.method === "HEAD") response.end();
  else response.end(readFileSync(file));
});

await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
const address = server.address();
const origin = "http://127.0.0.1:" + address.port;
const browser = await chromium.launch({ headless: true });
const storageKey = "limitless.bookTracker.v1";
const hintsKey = "limitless.lectern.fingerprints";
const bookId = "ross-probability";
const pdfMarker = "LECTERN_PRIVATE_ORIGINAL_PDF_BYTES_MUST_NOT_EXPORT";
const state = {
  books: [{
    id: bookId,
    outline: "# Probability - Ross\n## Chapter 1: Axioms of Probability\n### Problems\n1-3",
  }],
  done: { [bookId]: { "Chapter 1: Axioms of Probability::Problems::1": 1 } },
};
const note = {
  id: "note-backup-1",
  bookId,
  kind: "note",
  page: 2,
  color: "blue",
  x: 0.2,
  y: 0.3,
  w: 0.22,
  h: 0.12,
  rects: [],
  text: "Check the conditional probability identity.",
  label: "",
  problemKey: "Chapter 1: Axioms of Probability::Problems::1",
  attachmentIds: ["attachment-backup-1"],
  collapsed: false,
  created: 100,
  updated: 200,
};

async function seedLibrary(page) {
  await page.evaluate(async ({ storageKey, state, note, bookId, pdfMarker }) => {
    localStorage.setItem(storageKey, JSON.stringify(state));
    const db = await new Promise((resolve, reject) => {
      const request = indexedDB.open("lectern", 1);
      request.onupgradeneeded = () => {
        const value = request.result;
        if (!value.objectStoreNames.contains("files")) {
          value.createObjectStore("files", { keyPath: "bookId" }).createIndex("fingerprint", "fingerprint");
        }
        if (!value.objectStoreNames.contains("annotations")) {
          value.createObjectStore("annotations", { keyPath: "id" }).createIndex("bookId", "bookId");
        }
        if (!value.objectStoreNames.contains("attachments")) {
          value.createObjectStore("attachments", { keyPath: "id" }).createIndex("annotationId", "annotationId");
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const tx = db.transaction(["files", "annotations", "attachments"], "readwrite");
    tx.objectStore("files").put({
      bookId,
      fingerprint: "pdf-fingerprint-private",
      name: "Ross Probability.pdf",
      data: new Blob([pdfMarker], { type: "application/pdf" }),
    });
    tx.objectStore("annotations").put(note);
    tx.objectStore("attachments").put({
      id: "attachment-backup-1",
      annotationId: note.id,
      name: "formula-note.txt",
      type: "text/plain",
      blob: new Blob(["A note attachment that the learner chose to export."], { type: "text/plain" }),
    });
    await new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error("Seed transaction aborted"));
    });
    db.close();
  }, { storageKey, state, note, bookId, pdfMarker });
}

async function readRestoredLibrary(page) {
  return page.evaluate(async ({ storageKey, hintsKey, bookId }) => {
    const db = await new Promise((resolve, reject) => {
      const request = indexedDB.open("lectern", 1);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const tx = db.transaction(["files", "annotations", "attachments"], "readonly");
    const requestValue = request => new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const [file, annotations, attachment] = await Promise.all([
      requestValue(tx.objectStore("files").get(bookId)),
      requestValue(tx.objectStore("annotations").index("bookId").getAll(bookId)),
      requestValue(tx.objectStore("attachments").get("attachment-backup-1")),
    ]);
    const state = JSON.parse(localStorage.getItem(storageKey));
    const hints = JSON.parse(localStorage.getItem(hintsKey));
    const attachmentText = attachment ? await attachment.blob.text() : null;
    db.close();
    return { file: Boolean(file), state, annotations, attachmentText, hints };
  }, { storageKey, hintsKey, bookId });
}

try {
  const context = await browser.newContext({ acceptDownloads: true });
  const page = await context.newPage();
  const pageErrors = [];
  const externalRequests = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("request", request => {
    if (!request.url().startsWith(origin + "/")) externalRequests.push(request.url());
  });

  await page.goto(origin + "/tools/lectern/", { waitUntil: "networkidle" });
  await page.getByRole("heading", { name: "Lectern", exact: true }).waitFor();
  await seedLibrary(page);
  await page.reload({ waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Probability - Ross", exact: true }).waitFor();

  await page.locator(".lc-library-tools input[type=checkbox]").check();
  await context.setOffline(true);
  await page.waitForFunction(() => navigator.onLine === false);

  const [download] = await Promise.all([
    page.waitForEvent("download", { timeout: 30_000 }),
    page.getByRole("button", { name: "Export library", exact: true }).click(),
  ]);
  const backupPath = path.join(tempRoot, download.suggestedFilename());
  await download.saveAs(backupPath);
  const backupText = readFileSync(backupPath, "utf8");
  const backup = JSON.parse(backupText);
  assert.equal(backup.version, 2);
  assert.deepEqual(backup.books, state.books);
  assert.deepEqual(backup.done, state.done);
  assert.equal(backup.annotations.length, 1);
  assert.equal(backup.annotations[0].text, note.text);
  assert.deepEqual(backup.fingerprints, { [bookId]: "pdf-fingerprint-private" });
  assert.equal(backup.attachments.length, 1);
  assert.equal(Buffer.from(backup.attachments[0].dataBase64, "base64").toString("utf8"),
    "A note attachment that the learner chose to export.");
  assert.ok(!backupText.includes(pdfMarker), "the original uploaded PDF bytes must never enter the backup");
  assert.ok(!backupText.includes("Ross Probability.pdf"), "the original PDF filename is not exported");
  await page.getByRole("status").getByText(/Original PDFs are not included/).waitFor();
  assert.deepEqual(pageErrors, [], "Lectern backup export must not throw in the live UI");
  assert.deepEqual(externalRequests, [], "Lectern backup export must not require external services");
  await context.close();

  const restoreContext = await browser.newContext({ acceptDownloads: true });
  const restorePage = await restoreContext.newPage();
  const restoreErrors = [];
  const restoreExternalRequests = [];
  restorePage.on("pageerror", error => restoreErrors.push(error.message));
  restorePage.on("request", request => {
    if (!request.url().startsWith(origin + "/")) restoreExternalRequests.push(request.url());
  });
  await restorePage.goto(origin + "/tools/lectern/", { waitUntil: "networkidle" });
  await restorePage.getByRole("heading", { name: "Lectern", exact: true }).waitFor();
  await restoreContext.setOffline(true);
  await restorePage.locator('input[type="file"][accept="application/json"]').setInputFiles(backupPath);
  await restorePage.getByRole("button", { name: "Probability - Ross", exact: true }).waitFor();
  const restored = await readRestoredLibrary(restorePage);
  assert.deepEqual(restored.state, state);
  assert.equal(restored.file, false, "the original PDF must remain local and be re-added from the learner's source file");
  assert.equal(restored.annotations.length, 1);
  assert.equal(restored.annotations[0].text, note.text);
  assert.equal(restored.attachmentText, "A note attachment that the learner chose to export.");
  assert.deepEqual(restored.hints, { "pdf-fingerprint-private": bookId });
  assert.deepEqual(restoreErrors, [], "Lectern backup import must not throw in the live UI");
  assert.deepEqual(restoreExternalRequests, [], "Lectern backup import must work without network access");
  await restoreContext.close();

  const corruptContext = await browser.newContext();
  const corruptPage = await corruptContext.newPage();
  const corruptRaw = "{corrupt-existing-lectern-progress";
  await corruptPage.goto(origin + "/tools/lectern/", { waitUntil: "networkidle" });
  await corruptPage.evaluate(({ storageKey, corruptRaw }) => localStorage.setItem(storageKey, corruptRaw), {
    storageKey, corruptRaw,
  });
  await corruptPage.reload({ waitUntil: "networkidle" });
  await corruptPage.getByText(/Saved Lectern progress could not be read/).waitFor();
  await corruptPage.getByRole("button", { name: "Type an outline instead" }).click();
  await corruptPage.locator(".bt-outline").fill("# Test book\n## Chapter 1\n1-2");
  await corruptPage.getByRole("button", { name: "Add book", exact: true }).click();
  await corruptPage.getByText(/No changes were written; import a valid backup/).waitFor();
  assert.equal(await corruptPage.evaluate(storageKey => localStorage.getItem(storageKey), storageKey), corruptRaw,
    "ordinary UI writes must not replace an unreadable existing record");
  await corruptContext.close();

  console.log("PASS — Lectern exported and restored progress, notes, fingerprints and selected note attachments offline; original PDF bytes stayed local; corrupt saved state remained protected.");
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
  rmSync(tempRoot, { recursive: true, force: true });
}
