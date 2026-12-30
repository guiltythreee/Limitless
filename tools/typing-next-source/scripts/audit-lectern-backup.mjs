import assert from "node:assert/strict";
import { createServer } from "node:http";
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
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

function makeTinyPdf() {
  const streams = [
    "BT /F1 18 Tf 72 720 Td (Page One) Tj ET",
    "BT /F1 18 Tf 72 720 Td (Page Two) Tj ET",
  ];
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R 4 0 R] /Count 2 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R >> >> /Contents 7 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${Buffer.byteLength(streams[0])} >>\nstream\n${streams[0]}\nendstream`,
    `<< /Length ${Buffer.byteLength(streams[1])} >>\nstream\n${streams[1]}\nendstream`,
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((body, index) => {
    offsets.push(Buffer.byteLength(pdf));
    pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xref = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets.slice(1)) pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(pdf, "binary");
}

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
  reading: {},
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
    const fileText = file
      ? (file.data instanceof Blob ? await file.data.text() : new TextDecoder().decode(file.data))
      : null;
    db.close();
    return { file: Boolean(file), fileName: file?.name || null, fileText, state, annotations, attachmentText, hints };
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
  assert.equal(backup.version, 4);
  assert.deepEqual(backup.books, state.books);
  assert.deepEqual(backup.done, state.done);
  assert.equal(backup.annotations.length, 1);
  assert.equal(backup.annotations[0].text, note.text);
  assert.deepEqual(backup.fingerprints, { [bookId]: "pdf-fingerprint-private" });
  assert.equal(backup.files.length, 1);
  assert.equal(backup.files[0].name, "Ross Probability.pdf");
  assert.equal(Buffer.from(backup.files[0].dataBase64, "base64").toString("utf8"), pdfMarker,
    "the original PDF bytes and filename must be included in the full backup");
  assert.equal(backup.attachments.length, 1);
  assert.equal(Buffer.from(backup.attachments[0].dataBase64, "base64").toString("utf8"),
    "A note attachment that the learner chose to export.");
  await page.getByText(/stored PDF\/EPUB files/).waitFor();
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
  await restorePage.locator("label").filter({ hasText: "Import backup" }).locator('input[type="file"]').setInputFiles(backupPath);
  await restorePage.getByRole("button", { name: "Probability - Ross", exact: true }).waitFor();
  const restored = await readRestoredLibrary(restorePage);
  assert.deepEqual(restored.state, state);
  assert.equal(restored.file, true, "the original PDF must be restored from the backup");
  assert.equal(restored.fileName, "Ross Probability.pdf");
  assert.equal(restored.fileText, pdfMarker, "the restored PDF bytes must match the original exactly");
  assert.equal(restored.annotations.length, 1);
  assert.equal(restored.annotations[0].text, note.text);
  assert.equal(restored.attachmentText, "A note attachment that the learner chose to export.");
  assert.deepEqual(restored.hints, { "pdf-fingerprint-private": bookId });
  assert.deepEqual(restoreErrors, [], "Lectern backup import must not throw in the live UI");
  assert.deepEqual(restoreExternalRequests, [], "Lectern backup import must work without network access");

  // An oversized but syntactically valid backup must be rejected before decoding
  // or touching either storage system; the previously restored library stays intact.
  const oversizedBackupPath = path.join(tempRoot, "lectern-oversized-backup.json");
  const oversizedBackup = {
    ...backup,
    files: [{
      ...backup.files[0],
      dataBase64: Buffer.alloc(25 * 1024 * 1024 + 1).toString("base64"),
    }],
  };
  writeFileSync(oversizedBackupPath, JSON.stringify(oversizedBackup));
  await restorePage.locator("label").filter({ hasText: "Import backup" }).locator('input[type="file"]').setInputFiles(oversizedBackupPath);
  await restorePage.getByText(/25 MB per-file limit/).waitFor();
  const afterRejectedImport = await readRestoredLibrary(restorePage);
  assert.deepEqual(afterRejectedImport.state, state, "oversized import must preserve existing progress");
  assert.equal(afterRejectedImport.fileText, pdfMarker, "oversized import must preserve the existing original PDF");
  assert.equal(afterRejectedImport.annotations[0].text, note.text, "oversized import must preserve notes");
  assert.equal(afterRejectedImport.attachmentText, "A note attachment that the learner chose to export.",
    "oversized import must preserve attachments");

  // A corrupt PDF payload must reject the complete backup, not silently restore
  // the book record while dropping its original PDF.
  const corruptBackupPath = path.join(tempRoot, "lectern-corrupt-pdf-backup.json");
  const corruptBackup = {
    ...backup,
    files: [{ ...backup.files[0], dataBase64: "not base64!" }],
  };
  writeFileSync(corruptBackupPath, JSON.stringify(corruptBackup));
  await restorePage.locator("label").filter({ hasText: "Import backup" }).locator('input[type="file"]').setInputFiles(corruptBackupPath);
  await restorePage.getByText("That file is not a valid Lectern backup.").waitFor();
  const afterCorruptImport = await readRestoredLibrary(restorePage);
  assert.deepEqual(afterCorruptImport.state, state, "corrupt PDF import must preserve existing progress");
  assert.equal(afterCorruptImport.fileText, pdfMarker, "corrupt PDF import must preserve the original PDF");
  assert.equal(afterCorruptImport.annotations[0].text, note.text, "corrupt PDF import must preserve notes");
  assert.equal(afterCorruptImport.attachmentText, "A note attachment that the learner chose to export.",
    "corrupt PDF import must preserve attachments");

  // Legacy v1/v2 backups have no original-PDF payload list. They replace the
  // saved study state but must preserve local PDFs for books that remain.
  const legacyBackupPath = path.join(tempRoot, "lectern-legacy-backup.json");
  const legacyBackup = { ...backup, version: 2 };
  delete legacyBackup.files;
  writeFileSync(legacyBackupPath, JSON.stringify(legacyBackup));
  restorePage.once("dialog", dialog => dialog.accept());
  await restorePage.locator("label").filter({ hasText: "Import backup" }).locator('input[type="file"]').setInputFiles(legacyBackupPath);
  await restorePage.getByText(/Older backup restored/).waitFor();
  const afterLegacyImport = await readRestoredLibrary(restorePage);
  assert.deepEqual(afterLegacyImport.state, state, "legacy restore must replace the problem tracker state");
  assert.equal(afterLegacyImport.fileText, pdfMarker, "legacy restore must preserve the local original PDF for a retained book");
  assert.equal(afterLegacyImport.annotations[0].text, note.text, "legacy restore must preserve annotations present in the backup");
  assert.equal(afterLegacyImport.attachmentText, "A note attachment that the learner chose to export.",
    "legacy restore must restore attachment payloads that were present in the backup");
  await restoreContext.close();

  // A separate two-page PDF proves the reader resumes from the last saved page
  // after the browser page is reloaded. The generated file stays inside this test.
  const resumeContext = await browser.newContext();
  const resumePage = await resumeContext.newPage();
  const resumeErrors = [];
  resumePage.on("pageerror", error => resumeErrors.push(error.message));
  await resumePage.goto(origin + "/tools/lectern/", { waitUntil: "networkidle" });
  const resumeBookId = "resume-position-book";
  const resumeNoteId = "resume-position-note";
  const resumePdfBase64 = makeTinyPdf().toString("base64");
  await resumePage.evaluate(async ({ storageKey, resumeBookId, resumeNoteId, resumePdfBase64 }) => {
    localStorage.setItem(storageKey, JSON.stringify({
      books: [{ id: resumeBookId, outline: "# Resume Test\n## Chapter 1\n1-2" }],
      done: {},
      reading: {},
    }));
    const data = Uint8Array.from(atob(resumePdfBase64), char => char.charCodeAt(0)).buffer;
    const db = await new Promise((resolve, reject) => {
      const request = indexedDB.open("lectern", 1);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const tx = db.transaction(["files", "annotations"], "readwrite");
    tx.objectStore("files").put({ bookId: resumeBookId, fingerprint: "resume-test", name: "Resume Test.pdf", data });
    tx.objectStore("annotations").put({
      id: resumeNoteId,
      bookId: resumeBookId,
      kind: "note",
      page: 2,
      color: "blue",
      x: 0.2,
      y: 0.2,
      w: 0.22,
      h: 0.12,
      rects: [],
      text: "Resume alongside this note",
      label: "",
      problemKey: null,
      attachmentIds: [],
      collapsed: false,
      created: 1,
      updated: 1,
    });
    await new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error("Resume seed transaction aborted"));
    });
    db.close();
  }, { storageKey, resumeBookId, resumeNoteId, resumePdfBase64 });
  await resumePage.reload({ waitUntil: "networkidle" });
  await resumePage.getByRole("button", { name: "Resume Test", exact: true }).click();
  await resumePage.getByRole("button", { name: "Read", exact: true }).click();
  await resumePage.getByLabel("Page number").fill("2");
  await resumePage.getByLabel("Page number").press("Enter");
  await resumePage.evaluate(() => {
    const scroller = document.querySelector(".lc-scroll");
    const secondPage = document.querySelector('.lc-page[data-page="2"]');
    scroller.scrollTop = secondPage.offsetTop + secondPage.offsetHeight * 0.4;
  });
  await resumePage.waitForFunction(({ storageKey, resumeBookId }) => {
    const state = JSON.parse(localStorage.getItem(storageKey));
    const position = state.reading?.[resumeBookId];
    return position?.page === 2 && position.fraction > 0.3 && position.fraction < 0.5;
  }, { storageKey, resumeBookId }, { timeout: 10_000 });
  await resumePage.getByRole("button", { name: /Back to problems/ }).click();
  await resumePage.reload({ waitUntil: "networkidle" });
  await resumePage.getByRole("button", { name: "Resume Test", exact: true }).click();
  await resumePage.getByRole("button", { name: "Continue reading", exact: true }).click();
  await resumePage.waitForFunction(() => document.querySelector(".lc-page-input")?.value === "2", null, { timeout: 10_000 });
  const resumedFraction = await resumePage.evaluate(() => {
    const scroller = document.querySelector(".lc-scroll");
    const secondPage = document.querySelector('.lc-page[data-page="2"]');
    return (scroller.scrollTop - secondPage.offsetTop) / secondPage.offsetHeight;
  });
  assert.ok(resumedFraction > 0.3 && resumedFraction < 0.5,
    `the reader should restore the position within page 2 (got ${resumedFraction})`);
  assert.equal(await resumePage.getByRole("button", { name: "Next page" }).isDisabled(), true,
    "next-page navigation should disable at the final page");
  await resumePage.getByRole("button", { name: "Previous page" }).click();
  await resumePage.waitForFunction(() => document.querySelector(".lc-page-input")?.value === "1");
  assert.equal(await resumePage.getByRole("button", { name: "Previous page" }).isDisabled(), true,
    "previous-page navigation should disable at the first page");
  await resumePage.getByRole("button", { name: "Next page" }).click();
  await resumePage.waitForFunction(() => document.querySelector(".lc-page-input")?.value === "2");
  const resumedNote = resumePage.locator('.lc-note[data-id="' + resumeNoteId + '"] .lc-note-text');
  await resumedNote.waitFor({ state: "visible", timeout: 10_000 });
  assert.equal(await resumedNote.inputValue(), "Resume alongside this note",
    "resuming a book must retain and render its existing page note");

  const pdfScroller = resumePage.locator(".lc-scroll");
  await pdfScroller.focus();
  await pdfScroller.press("Home");
  await resumePage.waitForFunction(() => document.querySelector(".lc-page-input")?.value === "1");
  await pdfScroller.press("End");
  await resumePage.waitForFunction(() => document.querySelector(".lc-page-input")?.value === "2");
  // PDF Contents should expose publisher bookmarks when available and explain the fallback when absent.
  await resumePage.getByRole("button", { name: "Contents", exact: true }).click();
  await resumePage.getByText(/This PDF does not contain navigable bookmarks/).waitFor();
  await resumePage.getByRole("button", { name: "Read", exact: true }).click();

  // Read mode should use the full canvas; annotation modes should open a real side workspace.
  await resumePage.getByRole("button", { name: "Notes", exact: true }).click();
  await resumePage.waitForFunction(() => document.querySelector(".lc-reader")?.classList.contains("has-workspace"));
  const notePreview = resumePage.getByRole("button", { name: "Page 2. Resume alongside this note", exact: true });
  await notePreview.waitFor({ state: "visible" });
  assert.equal(await notePreview.locator(".lc-workspace-preview").textContent(), "Resume alongside this note",
    "the notes workspace should show the full note preview");
  const desktopAnnotationLayout = await resumePage.evaluate(() => {
    const reader = document.querySelector(".lc-reader").getBoundingClientRect();
    const scroller = document.querySelector(".lc-scroll").getBoundingClientRect();
    const workspace = document.querySelector(".lc-workspace").getBoundingClientRect();
    return {
      readerWidth: reader.width,
      readerRight: reader.right,
      scrollRight: scroller.right,
      workspaceLeft: workspace.left,
      workspaceRight: workspace.right,
      workspaceWidth: workspace.width,
      workspaceVisible: workspace.width > 0 && workspace.height > 0,
    };
  });
  assert.ok(desktopAnnotationLayout.workspaceVisible &&
    desktopAnnotationLayout.workspaceWidth >= 280 &&
    desktopAnnotationLayout.scrollRight <= desktopAnnotationLayout.workspaceLeft + 1 &&
    desktopAnnotationLayout.workspaceRight <= desktopAnnotationLayout.readerRight + 1,
    `desktop annotation mode should place a usable notes panel beside the reading canvas: ${JSON.stringify(desktopAnnotationLayout)}`);
  await resumePage.getByRole("button", { name: "Read", exact: true }).click();
  await resumePage.waitForFunction(() => !document.querySelector(".lc-reader")?.classList.contains("has-workspace"));
  const fullReadWidth = await resumePage.evaluate(() => {
    const reader = document.querySelector(".lc-reader").getBoundingClientRect();
    const scroller = document.querySelector(".lc-scroll").getBoundingClientRect();
    return { readerWidth: reader.width, scrollerWidth: scroller.width };
  });
  assert.ok(fullReadWidth.scrollerWidth >= fullReadWidth.readerWidth - 2,
    `Read mode should reclaim the full reader width: ${JSON.stringify(fullReadWidth)}`);
  await resumePage.getByRole("button", { name: "Notes", exact: true }).click();
  await resumePage.waitForFunction(() => document.querySelector(".lc-reader")?.classList.contains("has-workspace"));

  // Exercise the same real reader at a narrow mobile viewport, not just the default desktop size.
  await resumePage.setViewportSize({ width: 390, height: 844 });
  await resumePage.waitForTimeout(150);
  const mobileLayout = await resumePage.evaluate(() => {
    const toolbar = document.querySelector(".lc-toolbar");
    const reader = document.querySelector(".lc-reader");
    // Hidden placement controls are intentionally outside the active workspace; only
    // rendered toolbar buttons participate in the mobile fit check.
    const buttons = [...toolbar.querySelectorAll("button")].filter(button => button.getClientRects().length > 0);
    const modebar = document.querySelector(".lc-modebar");
    const modeButtons = [...(modebar?.querySelectorAll("button") || [])].filter(button => button.getClientRects().length > 0);
    const inside = (element, parent) => {
      const rect = element.getBoundingClientRect();
      const bounds = parent.getBoundingClientRect();
      return rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1;
    };
    return {
      viewportWidth: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      toolbarWidth: toolbar.clientWidth,
      toolbarScrollWidth: toolbar.scrollWidth,
      readerWidth: reader.getBoundingClientRect().width,
      buttonsInsideToolbar: buttons.length > 0 && buttons.every(button => inside(button, toolbar)),
      modeButtonsInsideReader: modeButtons.length === 4 && modeButtons.every(button => inside(button, reader)),
      pageInputVisible: !!document.querySelector(".lc-page-input") &&
        document.querySelector(".lc-page-input").getBoundingClientRect().width > 0,
      annotationWorkspaceVisible: (() => {
        const panel = document.querySelector(".lc-workspace");
        return !!panel && panel.getBoundingClientRect().width > 0 && panel.getBoundingClientRect().height > 0;
      })(),
      annotationWorkspaceBelowCanvas: (() => {
        const canvas = document.querySelector(".lc-scroll").getBoundingClientRect();
        const panel = document.querySelector(".lc-workspace").getBoundingClientRect();
        return panel.top >= canvas.bottom - 1 && panel.left >= reader.getBoundingClientRect().left - 1;
      })(),
    };
  });
  assert.ok(mobileLayout.documentWidth <= mobileLayout.viewportWidth + 1,
    `mobile reader must not create horizontal page overflow: ${JSON.stringify(mobileLayout)}`);
  assert.ok(mobileLayout.toolbarScrollWidth <= mobileLayout.toolbarWidth + 1,
    `mobile reader toolbar must wrap within the viewport: ${JSON.stringify(mobileLayout)}`);
  assert.ok(mobileLayout.readerWidth <= mobileLayout.viewportWidth + 1 && mobileLayout.buttonsInsideToolbar &&
    mobileLayout.modeButtonsInsideReader && mobileLayout.pageInputVisible,
    `mobile reader controls must remain visible inside the reader: ${JSON.stringify(mobileLayout)}`);
  assert.ok(mobileLayout.annotationWorkspaceVisible && mobileLayout.annotationWorkspaceBelowCanvas,
    `mobile annotation workspace should stack below the reading canvas without clipping: ${JSON.stringify(mobileLayout)}`);
  assert.deepEqual(resumeErrors, [], "resuming a saved reading position must not throw in the live reader");
  await resumeContext.close();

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
