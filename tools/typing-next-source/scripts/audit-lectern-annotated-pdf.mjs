import assert from "node:assert/strict";
import { createServer } from "node:http";
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "../../..");
const tempRoot = mkdtempSync(path.join(os.tmpdir(), "limitless-lectern-annotated-pdf-"));
const mime = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml" };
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
  response.writeHead(200, { "content-type": mime[path.extname(file).toLowerCase()] || "application/octet-stream", "cache-control": "no-store" });
  response.end(request.method === "HEAD" ? undefined : readFileSync(file));
});
await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
const origin = "http://127.0.0.1:" + server.address().port;
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const externalRequests = [];
  await page.route("**/*", async route => {
    const requestUrl = new URL(route.request().url());
    if (requestUrl.origin !== origin) {
      externalRequests.push(requestUrl.href);
      await route.abort();
      return;
    }
    await route.continue();
  });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(origin + "/tools/lectern/", { waitUntil: "domcontentloaded" });
  const result = await page.evaluate(async () => {
    const [{ buildAnnotatedPdf }, { loadPdfLib }] = await Promise.all([
      import("/tools/lectern/annotated-pdf.mjs"),
      import("/shared/pdf/chapter-splitter.mjs"),
    ]);
    const pdfLib = await loadPdfLib();
    const sourceDoc = await pdfLib.PDFDocument.create();
    const sourcePage = sourceDoc.addPage([600, 800]);
    sourcePage.drawText("Original source text", { x: 40, y: 740, size: 14 });
    const sourceBytes = await sourceDoc.save();
    const originalCopy = [...sourceBytes];
    const output = await buildAnnotatedPdf({
      sourceBytes,
      pdfLib,
      pageViewports: [{ width: 600, height: 800, transform: [1, 0, 0, -1, 0, 800] }],
      annotations: [
        { kind: "highlight", page: 1, color: "yellow", rects: [{ x: 0.1, y: 0.2, w: 0.35, h: 0.04 }] },
        { kind: "note", page: 1, color: "blue", x: 0.2, y: 0.35, w: 0.35, h: 0.18, text: "A saved note from Lectern." },
      ],
    });
    const reopened = await pdfLib.PDFDocument.load(output);
    return {
      pages: reopened.getPageCount(),
      subject: reopened.getSubject(),
      sourceUnchanged: JSON.stringify([...sourceBytes]) === JSON.stringify(originalCopy),
      outputLarger: output.length > sourceBytes.length,
      outputHeader: String.fromCharCode(...output.slice(0, 5)),
    };
  });
  assert.equal(result.pages, 1, "annotated copy preserves the original page count");
  assert.equal(result.subject, "Annotated copy exported from Limitless Lectern");
  assert.equal(result.sourceUnchanged, true, "the original PDF bytes are unchanged");
  assert.equal(result.outputLarger, true, "the annotated output contains additional PDF content");
  assert.equal(result.outputHeader, "%PDF-");
  assert.deepEqual(errors, []);
  assert.deepEqual(externalRequests, [], "annotated PDF export must not request a CDN or other external resource");
  console.log("Lectern annotated PDF cold-offline browser acceptance: passed");
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
  rmSync(tempRoot, { recursive: true, force: true });
}
