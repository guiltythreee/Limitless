import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import JSZip from "jszip";
import { chromium } from "playwright";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "../../..");
const tempRoot = await mkdtemp(path.join(os.tmpdir(), "limitless-lectern-epub-split-"));
const mime = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml" };
let server;
let browser;

function resolveFile(pathname) {
  let relative = decodeURIComponent(pathname).replace(/^\/+/, "");
  if (!relative || relative.endsWith("/")) relative += "index.html";
  const target = path.resolve(repoRoot, relative);
  return target !== repoRoot && !target.startsWith(repoRoot + path.sep) ? null : target;
}

async function makeFixture() {
  const zip = new JSZip();
  zip.file("mimetype", "application/epub+zip", { compression: "STORE" });
  zip.file("META-INF/container.xml", '<?xml version="1.0" encoding="UTF-8"?><container xmlns="urn:oasis:names:tc:opendocument:xmlns:container" version="1.0"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>');
  zip.file("OEBPS/content.opf", '<?xml version="1.0" encoding="UTF-8"?><package xmlns="http://www.idpf.org/2007/opf" xmlns:dc="http://purl.org/dc/elements/1.1/" version="3.0" unique-identifier="book-id"><metadata><dc:identifier id="book-id">urn:fixture:lectern</dc:identifier><dc:title>Lectern EPUB Fixture</dc:title><dc:language>en</dc:language></metadata><manifest><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/><item id="c1" href="text/chapter1.xhtml" media-type="application/xhtml+xml"/><item id="c2" href="text/chapter2.xhtml" media-type="application/xhtml+xml"/><item id="css" href="styles/book.css" media-type="text/css"/><item id="cover" href="images/cover.svg" media-type="image/svg+xml"/></manifest><spine><itemref idref="c1"/><itemref idref="c2"/></spine></package>');
  zip.file("OEBPS/nav.xhtml", '<?xml version="1.0" encoding="UTF-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Contents</title></head><body><nav epub:type="toc"><h1>Contents</h1><ol><li><a href="text/chapter1.xhtml">Chapter One</a></li><li><a href="text/chapter2.xhtml">Chapter Two</a></li></ol></nav></body></html>');
  zip.file("OEBPS/text/chapter1.xhtml", '<?xml version="1.0" encoding="UTF-8"?><html xmlns="http://www.w3.org/1999/xhtml"><head><title>Chapter One</title><link rel="stylesheet" href="../styles/book.css"/></head><body><h1>Chapter One</h1><p>First chapter content.</p><img src="../images/cover.svg" alt="Cover"/></body></html>');
  zip.file("OEBPS/text/chapter2.xhtml", '<?xml version="1.0" encoding="UTF-8"?><html xmlns="http://www.w3.org/1999/xhtml"><head><title>Chapter Two</title><link rel="stylesheet" href="../styles/book.css"/></head><body><h1>Chapter Two</h1><p>Second chapter content.</p></body></html>');
  zip.file("OEBPS/styles/book.css", "body { font-family: serif; }");
  zip.file("OEBPS/images/cover.svg", '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"><rect width="20" height="20" fill="#333"/></svg>');
  return Buffer.from(await zip.generateAsync({ type: "nodebuffer" }));
}

try {
  const originalBytes = await makeFixture();
  const fixturePath = path.join(tempRoot, "lectern-fixture.epub");
  await writeFile(fixturePath, originalBytes);
  server = createServer(async (request, response) => {
    const pathname = new URL(request.url || "/", "http://127.0.0.1").pathname;
    const file = resolveFile(pathname);
    try {
      const { stat } = await import("node:fs/promises");
      const info = await stat(file);
      if (!info.isFile()) throw new Error("Not a file");
      response.writeHead(200, { "content-type": mime[path.extname(file).toLowerCase()] || "application/octet-stream", "cache-control": "no-store", "x-content-type-options": "nosniff" });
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
    if (!request.url().startsWith(origin + "/") && !request.url().startsWith("blob:")) externalRequests.push(request.url());
  });

  await page.goto(origin + "/tools/lectern/", { waitUntil: "networkidle" });
  await page.getByRole("heading", { name: "Lectern", exact: true }).waitFor();
  await page.locator(".bt-form input[type=file]").setInputFiles(fixturePath);
  await page.getByText(/Found 2 EPUB chapters/).waitFor({ timeout: 20000 });
  const outline = await page.locator(".bt-form textarea.bt-outline").inputValue();
  assert.match(outline, /Chapter One/);
  assert.match(outline, /Chapter Two/);
  await page.getByRole("button", { name: "Add book", exact: true }).click();
  await page.getByRole("heading", { name: "Lectern EPUB Fixture", exact: true }).waitFor();

  await page.getByRole("button", { name: "Split chapters into EPUBs", exact: true }).click();
  const panel = page.locator(".bt-split-panel");
  await panel.waitFor();
  assert.equal(await panel.locator(".bt-split-row").count(), 2);
  const labels = await panel.locator(".bt-split-row input[type=text]").evaluateAll(inputs => inputs.map(input => input.value));
  assert.deepEqual(labels, ["Chapter One", "Chapter Two"]);
  const ranges = await panel.locator(".bt-split-ranges li").allTextContents();
  assert.match(ranges[0], /Spine items 1–1/);
  assert.match(ranges[1], /Spine items 2–2/);

  const [download] = await Promise.all([
    page.waitForEvent("download", { timeout: 30000 }),
    panel.getByRole("button", { name: "Download chapter EPUBs (ZIP)", exact: true }).click(),
  ]);
  const outputPath = path.join(tempRoot, download.suggestedFilename());
  await download.saveAs(outputPath);
  const archive = await JSZip.loadAsync(await readFile(outputPath));
  const names = Object.keys(archive.files).filter(name => !archive.files[name].dir).sort();
  assert.deepEqual(names, ["01-Chapter-One.epub", "02-Chapter-Two.epub"]);

  for (let index = 0; index < names.length; index++) {
    const epubBytes = await archive.file(names[index]).async("uint8array");
    const epub = await JSZip.loadAsync(epubBytes);
    const entries = Object.keys(epub.files).filter(name => !epub.files[name].dir);
    assert.equal(entries[0], "mimetype", "EPUB mimetype must be the first ZIP entry");
    assert.equal(await epub.file("mimetype").async("string"), "application/epub+zip");
    assert.ok(epub.file("OEBPS/styles/book.css"), "stylesheet resources must be preserved");
    assert.ok(epub.file("OEBPS/images/cover.svg"), "image resources must be preserved");
    const opf = await epub.file("OEBPS/content.opf").async("string");
    const nav = await epub.file("OEBPS/nav.xhtml").async("string");
    const itemrefs = [...opf.matchAll(/<itemref\b[^>]*idref="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(itemrefs, [index === 0 ? "c1" : "c2"], "each exported package must contain only its selected spine document");
    assert.match(opf, index === 0 ? /Lectern EPUB Fixture — Chapter One/ : /Lectern EPUB Fixture — Chapter Two/);
    assert.match(nav, index === 0 ? /chapter1\.xhtml/ : /chapter2\.xhtml/);
    assert.doesNotMatch(nav, index === 0 ? /chapter2\.xhtml/ : /chapter1\.xhtml/, "contents must not retain links to excluded spine documents");
    const parsed = await page.evaluate(async bytes => {
      const book = window.ePub(undefined, { replacements: "none" });
      await book.open(new Uint8Array(bytes).buffer);
      await Promise.race([Promise.resolve(book.opened), new Promise((_, reject) => setTimeout(() => reject(new Error("EPUB open timeout")), 8000))]);
      const count = book.spine.spineItems.length;
      book.destroy();
      return count;
    }, Array.from(epubBytes));
    assert.equal(parsed, 1, "each chapter export must reopen as a valid one-item EPUB");
  }

  const original = await page.evaluate(async () => {
    const db = await new Promise((resolve, reject) => {
      const request = indexedDB.open("lectern", 1);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const records = await new Promise((resolve, reject) => {
      const request = db.transaction("files", "readonly").objectStore("files").getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    db.close();
    return records[0]?.data ? Array.from(new Uint8Array(records[0].data)) : null;
  });
  assert.ok(original, "the original EPUB must remain in local storage");
  assert.deepEqual(Buffer.from(original), originalBytes, "splitting must not mutate original EPUB bytes");
  const state = await page.evaluate(() => JSON.parse(localStorage.getItem("limitless.bookTracker.v1") || "{}"));
  assert.equal(state.books?.[0]?.outline, outline, "splitting must not rewrite the reading outline");
  assert.deepEqual(pageErrors, [], "the EPUB import/review/export journey must not throw browser errors");
  assert.deepEqual(externalRequests, [], "EPUB splitting must stay local and make no external requests");

  await context.close();
  console.log("PASS Lectern EPUB chapters: import, TOC detection, editable spine review, valid EPUB ZIP export, assets/navigation and source preservation");
} finally {
  await browser?.close();
  if (server) await new Promise(resolve => server.close(resolve));
  await rm(tempRoot, { recursive: true, force: true });
}
