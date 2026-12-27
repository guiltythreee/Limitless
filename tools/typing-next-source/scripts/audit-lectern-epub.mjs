import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import JSZip from "jszip";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "../../..");
const tempRoot = mkdtempSync(path.join(os.tmpdir(), "limitless-lectern-epub-"));
const mime = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".ico": "image/x-icon", ".woff2": "font/woff2",
  ".woff": "font/woff", ".ttf": "font/ttf", ".epub": "application/epub+zip"
};

function resolveFile(pathname) {
  let relative = decodeURIComponent(pathname).replace(/^\/+/, "");
  if (!relative || relative.endsWith("/")) relative += "index.html";
  const target = path.resolve(repoRoot, relative);
  if (target !== repoRoot && !target.startsWith(repoRoot + path.sep)) return null;
  if (!existsSync(target) || !statSync(target).isFile()) return null;
  return target;
}

async function makeEpub() {
  const zip = new JSZip();
  zip.file("mimetype", "application/epub+zip", { compression: "STORE" });
  zip.file("META-INF/container.xml", `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles>
</container>`);
  zip.file("OEBPS/content.opf", `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="book-id" xml:lang="en">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/">
    <dc:identifier id="book-id">urn:uuid:lectern-epub-test</dc:identifier>
    <dc:title>Lectern Test EPUB</dc:title>
    <dc:creator>Lectern Acceptance</dc:creator>
    <dc:language>en</dc:language>
    <dcterms:modified>2026-12-23T00:00:00Z</dcterms:modified>
  </metadata>
  <manifest>
    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
    <item id="cover" href="cover.xhtml" media-type="application/xhtml+xml"/>
    <item id="chapter-one" href="chapter-one.xhtml" media-type="application/xhtml+xml"/>
    <item id="chapter-two" href="chapter-two.xhtml" media-type="application/xhtml+xml"/>
    <item id="notes" href="notes.xhtml" media-type="application/xhtml+xml"/>
    <item id="styles" href="styles/book.css" media-type="text/css"/>
    <item id="image-one" href="images/one.svg" media-type="image/svg+xml"/>
    <item id="image-two" href="images/two.svg" media-type="image/svg+xml"/>
    <item id="font" href="fonts/test.woff2" media-type="font/woff2"/>
    <item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>
  </manifest>
  <spine toc="ncx">
    <itemref idref="cover" linear="no"/>
    <itemref idref="chapter-one"/>
    <itemref idref="chapter-two"/>
  </spine>
</package>`);
  zip.file("OEBPS/nav.xhtml", `<?xml version="1.0" encoding="UTF-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops">
  <head><title>Contents</title></head>
  <body><nav epub:type="toc"><h1>Contents</h1><ol>
    <li><a href="chapter-one.xhtml">Chapter One</a>
      <ol>
        <li><a href="chapter-one.xhtml#section-two">Section Two</a></li>
        <li><a href="chapter-one.xhtml#section-three">Section Three</a></li>
      </ol>
    </li>
    <li><a href="chapter-two.xhtml">Chapter Two</a></li>
  </ol></nav></body>
</html>`);
  zip.file("OEBPS/cover.xhtml", `<?xml version="1.0" encoding="UTF-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en">
  <head><title>Cover</title></head>
  <body><h1>Cover</h1><p>Non-linear cover matter.</p></body>
</html>`);
  zip.file("OEBPS/toc.ncx", `<?xml version="1.0" encoding="UTF-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1" xml:lang="en">
  <head><meta name="dtb:uid" content="urn:uuid:lectern-epub-test"/></head>
  <docTitle><text>Lectern Test EPUB</text></docTitle>
  <navMap>
    <navPoint id="one" playOrder="1"><navLabel><text>Chapter One</text></navLabel><content src="chapter-one.xhtml"/></navPoint>
    <navPoint id="two" playOrder="2"><navLabel><text>Chapter Two</text></navLabel><content src="chapter-two.xhtml"/></navPoint>
  </navMap>
</ncx>`);
  zip.file("OEBPS/chapter-one.xhtml", `<?xml version="1.0" encoding="UTF-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en">
  <head><title>Chapter One</title><link rel="stylesheet" href="styles/book.css"/></head>
  <body><h1 id="section-one">Chapter One</h1><p id="epub-one">The first chapter contains a distinctive passage for highlighting and note anchoring.</p><h2 id="section-two">Section Two</h2><p style="min-height: 900px">Second section content for subsection navigation. This deliberately long section makes the next heading require a real reading-viewport scroll, allowing the acceptance test to verify active subsection tracking after relocation.</p><h2 id="section-three">Section Three</h2><p>Third section content for active subsection tracking.</p><p>More reading text.</p><p><a href="notes.xhtml#footnote">Read the linked footnote.</a></p><img src="images/one.svg" alt="Chapter one diagram"/></body>
</html>`);
  zip.file("OEBPS/chapter-two.xhtml", `<?xml version="1.0" encoding="UTF-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en">
  <head><title>Chapter Two</title><link rel="stylesheet" href="styles/book.css"/></head>
  <body><h1>Chapter Two</h1><p id="epub-two">The second chapter verifies chapter navigation and reading-position persistence.</p><img src="images/two.svg" alt="Chapter two diagram"/></body>
</html>`);
  zip.file("OEBPS/notes.xhtml", `<?xml version="1.0" encoding="UTF-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en">
  <head><title>Footnotes</title></head>
  <body><p id="footnote">This linked footnote belongs to Chapter One.</p></body>
</html>`);
  zip.file("OEBPS/styles/book.css", '@font-face { font-family: "LecternTest"; src: url("../fonts/test.woff2"); }');
  zip.file("OEBPS/fonts/test.woff2", Buffer.from("fixture font bytes"));
  zip.file("OEBPS/images/one.svg", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4"/></svg>');
  zip.file("OEBPS/images/two.svg", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect x="1" y="1" width="8" height="8"/></svg>');
  const bytes = await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" });
  const file = path.join(tempRoot, "lectern-test.epub");
  writeFileSync(file, bytes);
  return file;
}

async function makeEpub2() {
  const zip = await JSZip.loadAsync(readFileSync(epubPath));
  const originalOpf = await zip.file("OEBPS/content.opf").async("string");
  const epub2Opf = originalOpf
    .replace('version="3.0" unique-identifier="book-id" xml:lang="en"', 'version="2.0" unique-identifier="book-id"')
    .replace(/\s*<item id="nav" href="nav\.xhtml" media-type="application\/xhtml\+xml" properties="nav"\/>/, "")
    .replace(/\s*<dcterms:modified>[^<]*<\/dcterms:modified>/, "");
  assert.notEqual(epub2Opf, originalOpf, "the generated EPUB2 fixture must convert the package version and remove EPUB3 navigation");
  zip.file("OEBPS/content.opf", epub2Opf);
  zip.remove("OEBPS/nav.xhtml");
  const bytes = await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" });
  const file = path.join(tempRoot, "lectern-test-epub2-ncx.epub");
  writeFileSync(file, bytes);
  return file;
}

async function fetchPinnedEdrLabFixture() {
  const url = "https://raw.githubusercontent.com/edrlab/thorium-reader-epub-tests/c1be2e7bacb98befcbd1223fd7c9d37fbecf17c8/Rare_EPUB_test_suit/large-tables.epub";
  let response;
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
      if (response.status === 200) break;
      lastError = new Error("HTTP " + response.status);
    } catch (error) {
      lastError = error;
    }
    if (attempt < 2) await new Promise(resolve => setTimeout(resolve, 500 * (attempt + 1)));
  }
  assert.equal(response?.status, 200,
    "the pinned EDRLab EPUB fixture must be downloadable after retries: " + (lastError?.message || "unknown error"));
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.equal(bytes.length, 5801, "the pinned EDRLab fixture size must remain stable");
  const gitBlobSha = createHash("sha1")
    .update(Buffer.from("blob " + bytes.length + "\0"))
    .update(bytes)
    .digest("hex");
  assert.equal(gitBlobSha, "a2eccdbb92d02d38b18c5ce04016ea52663f0eb0",
    "the downloaded EDRLab fixture must match its pinned Git blob");
  const file = path.join(tempRoot, "edrlab-large-tables.epub");
  writeFileSync(file, bytes);
  return file;
}

const corpusEpubFixtures = [
  {
    key: "idpf-childrens-literature",
    name: "idpf-childrens-literature",
    sha256: "191d14d07bcaefde647e494256f73d789f265c8edc46c404320641b23c86b76a",
    size: 161291,
    source: "IDPF EPUB 3 Samples, Children's Literature (package rights: public domain in the USA)",
  },
  {
    key: "gutenberg-sherlock-holmes",
    name: "gutenberg-sherlock-holmes",
    sha256: "4e380df6664160703b706b3b690f1a63b1242c2c5085c30ee79727f0177230b0",
    size: 311604,
    source: "Project Gutenberg 1661, The Adventures of Sherlock Holmes (public domain in the USA; pinned EPUB2 package includes its NCX manifest item)",
    expectNcx: true,
  },
  {
    key: "w3c-nav-spine-in-spine",
    name: "w3c-nav-spine-in-spine",
    sha256: "0afe8029a7f432d9602a1a83dad2cd793fcd0edc8e6586eefa32e339a9248923",
    size: 2267,
    source: "W3C EPUB test suite, nav-spine_in-spine (W3C Software and Document License)",
  },
  {
    key: "w3c-spine-order-svg",
    name: "w3c-spine-order-svg",
    sha256: "e5407a13baf6b22526faa135dca4befa8f6b7711297ed93ef7dbfbe40987ae48",
    size: 2589,
    source: "W3C EPUB test suite, pkg-spine-order-svg (W3C Software and Document License)",
  },
  {
    key: "w3c-relative-resource",
    name: "w3c-relative-resource",
    sha256: "3644ae2b58dfb8b4bbf9977c1f2841900fe73e12559e1660a9d7422612e8b34c",
    size: 321387,
    source: "W3C EPUB test suite, ocf-url_link-leaking-relative (W3C Software and Document License)",
    allowMissingManifestResources: ["../../../../media/imgs/monastery.jpg"],
  },
  {
    key: "standard-ebooks-frankenstein",
    name: "standard-ebooks-frankenstein",
    sha256: "52f92aa83c8430e9e0edb4409571331968be188ff00598e7884a3f41bede3299",
    size: 685738,
    source: "Standard Ebooks, Frankenstein (CC0 1.0)",
  },
];

async function fetchPinnedCorpusFixture(fixture) {
  const url = "https://storage.googleapis.com/xberg-test-documents/objects/" + fixture.sha256;
  let response;
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
      if (response.status === 200) break;
      lastError = new Error("HTTP " + response.status);
    } catch (error) {
      lastError = error;
    }
    if (attempt < 2) await new Promise(resolve => setTimeout(resolve, 500 * (attempt + 1)));
  }
  assert.equal(response?.status, 200,
    "Pinned corpus EPUB must be downloadable after retries (" + fixture.key + "): " + (lastError?.message || "unknown error"));
  const bytes = Buffer.from(await response.arrayBuffer());
  assert.equal(bytes.length, fixture.size, fixture.key + " fixture size must match its pinned corpus manifest");
  assert.equal(createHash("sha256").update(bytes).digest("hex"), fixture.sha256,
    fixture.key + " fixture bytes must match the pinned corpus SHA-256");
  const file = path.join(tempRoot, fixture.name + ".epub");
  writeFileSync(file, bytes);
  return { ...fixture, file };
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

const epubPath = await makeEpub();
const edrlabEpubPath = await fetchPinnedEdrLabFixture();
const pinnedCorpusFixtures = [];
for (const fixture of corpusEpubFixtures) pinnedCorpusFixtures.push(await fetchPinnedCorpusFixture(fixture));
pinnedCorpusFixtures.push({
  key: "synthetic-epub2-ncx",
  name: "synthetic-epub2-ncx",
  file: await makeEpub2(),
  source: "local generated EPUB 2.0 NCX navigation regression fixture",
  expectNcx: true,
  expectNcxChapterPruning: true,
});
await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
const origin = "http://127.0.0.1:" + server.address().port;
const browser = await chromium.launch({ headless: true });
const pageErrors = [];
const externalRequests = [];

try {
  const context = await browser.newContext({ acceptDownloads: true, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("request", request => {
    if (!request.url().startsWith(origin + "/") && !request.url().startsWith("blob:")) externalRequests.push(request.url());
  });

  await page.goto(origin + "/tools/lectern/", { waitUntil: "networkidle" });
  await page.getByRole("heading", { name: "Lectern", exact: true }).waitFor();
  const engines = await page.evaluate(() => ({ epub: typeof window.ePub, zip: typeof window.JSZip }));
  assert.equal(engines.epub, "function", "the pinned local epub.js bundle must expose window.ePub");
  assert.equal(engines.zip, "function", "the pinned local JSZip bundle must expose window.JSZip");
  await page.evaluate(() => { window.__LECTERN_EPUB_DIAGNOSTICS__ = true; });
  await page.locator(".bt-form input[type=file]").setInputFiles(epubPath);
  try {
    await page.getByText(/Found 2 EPUB chapters/).waitFor({ timeout: 20_000 });
  } catch (error) {
    const status = await page.locator(".bt-hint").textContent().catch(() => "no import status");
    throw new Error("EPUB chapter detection did not complete. Import status: " + status + "; browser errors: " + pageErrors.join(" | ") + "; parser cause: " + (error.cause?.stack || error.cause?.message || JSON.stringify(error.cause, Object.getOwnPropertyNames(error.cause || {})) || "not exposed") + "; " + error.message);
  }
  const outline = await page.locator("textarea.bt-outline").inputValue();
  assert.match(outline, /Chapter One/);
  assert.match(outline, /Chapter Two/);
  assert.match(outline, /### Reading/);
  await page.getByRole("button", { name: "Add book", exact: true }).click();
  await page.getByRole("heading", { name: "Lectern Test EPUB", exact: true }).waitFor();

  await page.getByRole("button", { name: "Read", exact: true }).click();

  async function frameContaining(selector) {
    const deadline = Date.now() + 20_000;
    while (Date.now() < deadline) {
      for (const candidate of page.frames()) {
        try {
          if (await candidate.locator(selector).count()) return candidate;
        } catch { /* a frame can detach while epub.js changes sections */ }
      }
      await page.waitForTimeout(200);
    }
    throw new Error("Timed out waiting for EPUB frame selector: " + selector);
  }
  const frame = await frameContaining("#epub-one");
  await frame.locator("#epub-one").waitFor({ timeout: 20_000 });
  await frame.getByText(/distinctive passage for highlighting/).waitFor();

  // Reader typography controls should affect the rendered EPUB frame and restore publisher defaults.
  await page.getByLabel("Reading font", { exact: true }).selectOption("Georgia, serif");
  await page.waitForFunction(() => {
    const frame = [...document.querySelectorAll(".lc-epub-page iframe")].find(item => item.contentDocument?.body?.textContent?.includes("distinctive passage"));
    return frame && getComputedStyle(frame.contentDocument.body).fontFamily.includes("Georgia");
  });
  await page.getByLabel("Line spacing", { exact: true }).selectOption("1.55");
  const comfortableLineHeight = await frame.locator("body").evaluate(element => getComputedStyle(element).lineHeight);
  assert.notEqual(comfortableLineHeight, "normal", "comfortable line spacing should override publisher defaults");
  await page.getByLabel("Reading font", { exact: true }).selectOption("publisher");
  await page.getByLabel("Line spacing", { exact: true }).selectOption("publisher");
  await page.waitForFunction(() => {
    const frame = [...document.querySelectorAll(".lc-epub-page iframe")].find(item => item.contentDocument?.body?.textContent?.includes("distinctive passage"));
    return frame && !frame.contentDocument.body.style.getPropertyValue("font-family") &&
      !frame.contentDocument.body.style.getPropertyValue("line-height");
  });

  await frame.locator("#epub-one").evaluate(element => {
    const range = document.createRange();
    range.selectNodeContents(element);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    element.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));
  });
  await page.getByRole("button", { name: "Highlight yellow", exact: true }).waitFor({ timeout: 10_000 });
  await page.getByRole("button", { name: "Highlight yellow", exact: true }).click();
  await page.getByText("Highlight saved.").waitFor();

  await frame.locator("#epub-one").evaluate(element => {
    const range = document.createRange();
    range.selectNodeContents(element);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    element.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));
  });
  await page.getByRole("button", { name: "Add note", exact: true }).waitFor();
  await page.getByRole("button", { name: "Add note", exact: true }).click();
  await page.locator(".lc-epub-note-body").fill("My EPUB note survives a reload.");
  const problem = page.locator(".lc-epub-problem-link");
  await problem.selectOption({ index: 1 });
  const attachment = path.join(tempRoot, "note-attachment.txt");
  writeFileSync(attachment, "EPUB note attachment.");
  await page.locator(".lc-epub-attachment-input").setInputFiles(attachment);
  await page.getByText("Attachment saved with this note.").waitFor();
  await page.getByRole("button", { name: "Save note", exact: true }).click();
  await page.getByText("My EPUB note survives a reload.").waitFor();

  await page.getByRole("button", { name: /Back to problems/ }).click();

  const annotationSnapshotBeforeExport = await page.evaluate(async () => {
    const db = await new Promise((resolve, reject) => {
      const request = indexedDB.open("lectern", 1);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const tx = db.transaction(["annotations", "attachments"], "readonly");
    const read = request => new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const [annotations, attachments] = await Promise.all([
      read(tx.objectStore("annotations").getAll()),
      read(tx.objectStore("attachments").getAll())
    ]);
    db.close();
    return {
      annotations,
      attachments: attachments.map(item => ({ id: item.id, annotationId: item.annotationId, name: item.name, type: item.type, size: item.blob?.size }))
    };
  });
  // Export real chapter EPUB packages through the Lectern UI and reopen each output
  // with the same local epub.js parser used for ordinary book imports.
  const sourceBytes = readFileSync(epubPath);
  await page.getByRole("button", { name: "Split chapters into EPUBs", exact: true }).click();
  await page.getByRole("heading", { name: "Split into chapter EPUBs", exact: true }).waitFor();
  assert.equal(await page.locator(".bt-split-row").count(), 2, "the native EPUB navigation exposes two chapter starts");
  const [chapterDownload] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Download chapter EPUBs (ZIP)", exact: true }).click()
  ]);
  const chapterZipPath = await chapterDownload.path();
  const chapterZip = await JSZip.loadAsync(readFileSync(chapterZipPath));
  const chapterFiles = Object.values(chapterZip.files).filter(entry => !entry.dir && /\.epub$/i.test(entry.name));
  assert.equal(chapterFiles.length, 2, "one standalone EPUB package is emitted for each reviewed chapter");
  const exportedChapterTitles = [];
  const exportedChapterIdentifiers = [];
  for (const entry of chapterFiles) {
    const chapterBytes = await entry.async("uint8array");
    const rawChapterZip = Buffer.from(chapterBytes);
    assert.equal(rawChapterZip.readUInt32LE(0), 0x04034b50, "chapter output starts with a ZIP local-file header");
    const firstNameLength = rawChapterZip.readUInt16LE(26);
    assert.equal(rawChapterZip.subarray(30, 30 + firstNameLength).toString(), "mimetype", "EPUB mimetype is the first archive entry");
    assert.equal(rawChapterZip.readUInt16LE(8), 0, "EPUB mimetype is stored without compression");
    const chapterPackage = await JSZip.loadAsync(chapterBytes);
    assert.equal(await chapterPackage.file("mimetype").async("string"), "application/epub+zip", "chapter output retains the EPUB package media type");
    assert.ok(chapterPackage.file("META-INF/container.xml"), "chapter output retains the OCF container document");
    const packageText = await chapterPackage.file("OEBPS/content.opf").async("string");
    const spineText = packageText.match(/<spine\b[^>]*>([\s\S]*?)<\/spine>/)?.[1] || "";
    assert.equal((spineText.match(/<itemref\b/g) || []).length, 1, "each package has one selected spine range");
    const isChapterOne = entry.name.includes("Chapter One");
    const expectedTitle = isChapterOne ? "Chapter One" : "Chapter Two";
    assert.match(packageText, new RegExp("<dc:title[^>]*>[^<]*" + expectedTitle + "</dc:title>"), "each output receives chapter-specific EPUB metadata");
    const identifierMatch = packageText.match(/<dc:identifier\b[^>]*>([^<]+)<\/dc:identifier>/);
    assert.ok(identifierMatch, "each chapter EPUB has a package identifier");
    exportedChapterIdentifiers.push(identifierMatch[1]);
    assert.match(spineText, new RegExp('idref="chapter-' + (isChapterOne ? "one" : "two") + '"'));
    assert.doesNotMatch(packageText, isChapterOne ? /chapter-two\.xhtml|images\/two\.svg/ : /chapter-one\.xhtml|images\/one\.svg/, "unselected chapter resources are removed from the OPF manifest");
    const navText = await chapterPackage.file("OEBPS/nav.xhtml").async("string");
    const navHrefs = Array.from(navText.matchAll(/href=["\']([^"\']+)["\']/g), match => match[1]);
    if (isChapterOne) {
      assert.deepEqual(navHrefs.sort(), ["chapter-one.xhtml", "chapter-one.xhtml#section-three", "chapter-one.xhtml#section-two"].sort(),
        "the selected chapter keeps its nested subsection navigation");
    } else {
      assert.deepEqual(navHrefs, ["chapter-two.xhtml"], "unselected chapter and subsection links are removed");
    }
    const ncxText = await chapterPackage.file("OEBPS/toc.ncx").async("string");
    assert.equal((ncxText.match(/<navPoint\b/g) || []).length, 1, "legacy NCX navigation exposes only its selected chapter");
    assert.ok(chapterPackage.file("OEBPS/styles/book.css"), "referenced chapter stylesheet is retained");
    assert.ok(chapterPackage.file("OEBPS/fonts/test.woff2"), "font referenced by chapter CSS is retained");
    assert.ok(chapterPackage.file(isChapterOne ? "OEBPS/images/one.svg" : "OEBPS/images/two.svg"), "chapter-specific image is retained");
    assert.equal(Boolean(chapterPackage.file(isChapterOne ? "OEBPS/images/two.svg" : "OEBPS/images/one.svg")), false, "unreferenced sibling chapter image is pruned");
    assert.equal(Boolean(chapterPackage.file(isChapterOne ? "OEBPS/chapter-two.xhtml" : "OEBPS/chapter-one.xhtml")), false, "unreferenced sibling chapter document is pruned");
    assert.equal(Boolean(chapterPackage.file("OEBPS/cover.xhtml")), false, "non-linear cover document is not copied into chapter output");
    assert.equal(Boolean(chapterPackage.file("OEBPS/notes.xhtml")), isChapterOne, "linked auxiliary footnotes are retained only with the chapter that references them");
    const parsed = await page.evaluate(async bytes => {
      const { inspectEpub } = await import("/tools/lectern/epub-reader.mjs");
      const result = await inspectEpub(Uint8Array.from(bytes).buffer, "Exported chapter");
      return { chapters: result.chapters.map(chapter => chapter.title), sectionCount: result.sections.length };
    }, Array.from(chapterBytes));
    assert.equal(parsed.chapters.length, 1, "each output EPUB exposes exactly one chapter in its spine");
    assert.ok(parsed.sectionCount > 0, "each output EPUB retains readable chapter content");
    exportedChapterTitles.push(parsed.chapters[0]);
  }
  assert.deepEqual(exportedChapterTitles.sort(), ["Chapter One", "Chapter Two"]);
  assert.equal(new Set(exportedChapterIdentifiers).size, 2, "chapter EPUBs receive distinct identifiers so reader progress does not collide");
  const storedOriginalBytes = await page.evaluate(async () => {
    const db = await new Promise((resolve, reject) => {
      const request = indexedDB.open("lectern", 1);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const record = await new Promise((resolve, reject) => {
      const request = db.transaction("files", "readonly").objectStore("files").getAll();
      request.onsuccess = () => resolve(request.result[0]);
      request.onerror = () => reject(request.error);
    });
    db.close();
    return Array.from(new Uint8Array(record.data));
  });
  assert.deepEqual(Buffer.from(storedOriginalBytes), sourceBytes, "chapter export never rewrites the original EPUB bytes");
  await page.getByRole("button", { name: "Close", exact: true }).click();

  const annotationSnapshotAfterExport = await page.evaluate(async () => {
    const db = await new Promise((resolve, reject) => {
      const request = indexedDB.open("lectern", 1);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const tx = db.transaction(["annotations", "attachments"], "readonly");
    const read = request => new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const [annotations, attachments] = await Promise.all([
      read(tx.objectStore("annotations").getAll()),
      read(tx.objectStore("attachments").getAll())
    ]);
    db.close();
    return {
      annotations,
      attachments: attachments.map(item => ({ id: item.id, annotationId: item.annotationId, name: item.name, type: item.type, size: item.blob?.size }))
    };
  });
  assert.deepEqual(annotationSnapshotAfterExport, annotationSnapshotBeforeExport, "chapter export must preserve existing CFI annotations and attachments");
  await page.getByRole("button", { name: "Continue reading", exact: true }).click();
  await page.locator('select[aria-label="Go to chapter"]').selectOption({ label: "Chapter Two" });
  const chapterTwoFrame = await frameContaining("#epub-two");
  await chapterTwoFrame.locator("#epub-two").waitFor({ timeout: 15_000 });
  await chapterTwoFrame.getByText(/reading-position persistence/).waitFor();
  try {
    await page.waitForFunction(() => document.querySelector(".lc-epub-chapter-title")?.textContent === "Chapter Two", { timeout: 8_000 });
  } catch (error) {
    const snapshot = await page.evaluate(() => ({
      title: document.querySelector(".lc-epub-chapter-title")?.textContent,
      selectedChapter: document.querySelector('select[aria-label="Go to chapter"]')?.value,
      frames: Array.from(document.querySelectorAll(".lc-epub-page iframe")).map(frame => ({
        src: frame.getAttribute("src"),
        text: frame.contentDocument?.body?.innerText?.slice(0, 260)
      }))
    }));
    throw new Error("EPUB chapter title did not follow Chapter Two navigation. Snapshot: " +
      JSON.stringify(snapshot) + "; browser errors: " + pageErrors.join(" | ") + "; " + error.message);
  }
  const contentsTab = page.getByRole("button", { name: "Contents", exact: true });
  await contentsTab.click();
  const contentsNav = page.getByRole("navigation", { name: "Book contents" });
  await contentsNav.waitFor({ state: "visible" });
  const activeChapter = contentsNav.locator('[aria-current="location"]');
  await activeChapter.waitFor();
  assert.equal(await activeChapter.textContent(), "Chapter Two", "EPUB contents must identify the current chapter");
  await contentsNav.getByRole("button", { name: "Chapter One", exact: true }).click();
  await page.waitForFunction(() => document.querySelector(".lc-epub-chapter-title")?.textContent === "Chapter One");
  await contentsTab.click();
  await contentsNav.locator('[aria-current="location"]').waitFor();
  assert.equal(await contentsNav.locator('[aria-current="location"]').textContent(), "Chapter One",
    "the active contents entry must follow CFI-based chapter relocation");
  await contentsNav.getByRole("button", { name: "Section Two", exact: true }).click();
  await page.waitForFunction(() => document.querySelector(".lc-epub-chapter-title")?.textContent === "Section Two");
  await contentsTab.click();
  await page.waitForFunction(() => document.querySelector('.lc-epub-contents-list [aria-current="location"]')?.textContent === "Section Two",
    { timeout: 8_000 });
  const sectionTwoFrame = await frameContaining("#section-two");
  await sectionTwoFrame.locator("#section-two").scrollIntoViewIfNeeded();
  await sectionTwoFrame.locator("#section-three").scrollIntoViewIfNeeded();
  try {
    await page.waitForFunction(() => document.querySelector('.lc-epub-contents-list [aria-current="location"]')?.textContent === "Section Three",
      { timeout: 8_000 });
  } catch (error) {
    const snapshot = await sectionTwoFrame.evaluate(() => {
      const two = document.querySelector("#section-two");
      const three = document.querySelector("#section-three");
      const page = document.querySelector(".epub-container");
      return {
        scrollTop: page?.scrollTop,
        viewport: page?.getBoundingClientRect().toJSON(),
        sectionTwo: two?.getBoundingClientRect().toJSON(),
        sectionThree: three?.getBoundingClientRect().toJSON(),
        activeContents: parent.document.querySelector('.lc-epub-contents-list [aria-current="location"]')?.textContent,
        chapterTitle: parent.document.querySelector(".lc-epub-chapter-title")?.textContent
      };
    });
    throw new Error("EPUB subsection relocation did not activate Section Three. Snapshot: " +
      JSON.stringify(snapshot) + "; browser errors: " + pageErrors.join(" | ") + "; " + error.message);
  }

  await page.locator('select[aria-label="Go to chapter"]').selectOption({ label: "Chapter Two" });
  await page.waitForFunction(() => document.querySelector(".lc-epub-chapter-title")?.textContent === "Chapter Two");
  await page.waitForFunction(() => document.querySelector(".lc-epub-page .epub-container")?.scrollTop > 0);
  const readerScrollTop = await page.locator(".lc-epub-page .epub-container").evaluate(node => node.scrollTop);
  assert.ok(readerScrollTop > 0, "EPUB chapter navigation must scroll the reading viewport to the selected chapter");
  const progress = page.locator(".lc-epub-reading-progress");
  await progress.waitFor({ state: "visible" });
  assert.equal(await progress.getAttribute("max"), "100", "EPUB reading progress must use a bounded percentage scale");
  const progressText = await progress.getAttribute("aria-valuetext");
  assert.ok(/^[0-9]+% read$/.test(progressText || ""), "EPUB progress must expose an accessible percentage");
  assert.ok(Number(await progress.getAttribute("value")) > 0, "navigating to Chapter Two must advance whole-book reading progress");
  assert.ok(/^[0-9]+%$/.test(await page.locator(".lc-epub-progress-label").textContent()), "EPUB progress label must show the current reading percentage");
  await page.locator('select[aria-label="Text size"]').selectOption("140%");
  await page.getByLabel("Reading font", { exact: true }).selectOption("Georgia, serif");
  await page.getByLabel("Line spacing", { exact: true }).selectOption("1.55");
  await page.waitForFunction(() => document.documentElement.scrollWidth <= window.innerWidth + 1);

  const beforeReload = await page.evaluate(async () => {
    const db = await new Promise((resolve, reject) => {
      const request = indexedDB.open("lectern", 1);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const tx = db.transaction(["files", "annotations", "attachments"], "readonly");
    const read = request => new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const [file, annotations, attachments] = await Promise.all([
      read(tx.objectStore("files").getAll()),
      read(tx.objectStore("annotations").getAll()),
      read(tx.objectStore("attachments").getAll()),
    ]);
    db.close();
    return { file: file[0], annotations, attachments };
  });
  assert.equal(beforeReload.file.format, "epub");
  assert.equal(beforeReload.file.type, "application/epub+zip");
  assert.ok(beforeReload.annotations.some(item => item.kind === "highlight" && item.anchor?.cfiRange));
  assert.ok(beforeReload.annotations.some(item => item.kind === "note" && item.anchor?.cfiRange));
  assert.equal(beforeReload.attachments.length, 1);

  await page.waitForFunction(() =>
    document.getElementById("lectern-offline-status")?.textContent.includes("Lectern app ready offline"),
    null, { timeout: 30_000 }
  );
  await context.setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.getByRole("heading", { name: "Lectern Test EPUB", exact: true }).waitFor({ timeout: 20_000 });
  await page.getByRole("button", { name: "Continue reading", exact: true }).click();
  const cachedRuntime = await page.evaluate(async () => {
    const urls = [];
    for (const name of await caches.keys()) {
      const cache = await caches.open(name);
      for (const request of await cache.keys()) urls.push(request.url);
    }
    return urls;
  });
  assert.ok(!cachedRuntime.some(url => /\.(?:pdf|epub)$/i.test(new URL(url).pathname)),
    "the service-worker cache must contain application assets, never learner book files");
  const restoredFrame = await frameContaining("#epub-two");
  await restoredFrame.locator("#epub-two").waitFor({ timeout: 20_000 });
  assert.equal(await page.locator('select[aria-label="Text size"]').inputValue(), "140%",
    "EPUB text size preference must survive an offline reload");
  assert.equal(await page.getByLabel("Reading font", { exact: true }).inputValue(), "Georgia, serif",
    "EPUB font preference must survive an offline reload");
  assert.equal(await page.getByLabel("Line spacing", { exact: true }).inputValue(), "1.55",
    "EPUB line-spacing preference must survive an offline reload");
  await page.waitForFunction(() => {
    const frame = [...document.querySelectorAll(".lc-epub-page iframe")].find(item => item.contentDocument?.body?.textContent?.includes("distinctive passage"));
    return frame && getComputedStyle(frame.contentDocument.body).fontFamily.includes("Georgia") &&
      getComputedStyle(frame.contentDocument.body).lineHeight !== "normal";
  }, null, { timeout: 20_000 });
  await page.getByRole("button", { name: "Notes", exact: true }).click();
  await page.getByText("My EPUB note survives a reload.").waitFor();
  await page.getByRole("button", { name: "Highlights", exact: true }).click();
  await page.getByText(/distinctive passage for highlighting/).waitFor();

  // Exercise a pinned third-party EPUB rather than relying only on the synthetic
  // acceptance book above. EDRLab's 5.8 KB fixture has front matter, three XHTML
  // reading documents, a non-linear navigation spine item and package-root-style
  // navigation hrefs that need unambiguous basename recovery during export.
  await page.getByRole("button", { name: /Back to problems/ }).click();
  await page.getByRole("button", { name: "+ Add a book", exact: true }).click();
  await page.locator(".bt-form input[type=file]").setInputFiles(edrlabEpubPath);
  try {
    await page.getByText(/Found 4 EPUB chapters/).waitFor({ timeout: 20_000 });
  } catch (error) {
    const status = await page.locator(".bt-hint").textContent().catch(() => "no import status");
    throw new Error("Pinned EDRLab EPUB chapter detection did not complete. Import status: " + status +
      "; browser errors: " + pageErrors.join(" | ") + "; " + error.message);
  }
  const edrlabOutline = await page.locator("textarea.bt-outline").inputValue();
  assert.match(edrlabOutline, /Forewords/);
  assert.match(edrlabOutline, /large-table-overflow/);
  assert.match(edrlabOutline, /large-table-no-overflow/);
  assert.match(edrlabOutline, /large-table-hiden-columns/);
  await page.getByRole("button", { name: "Add book", exact: true }).click();
  await page.getByRole("heading", { name: "Large tables - Rare epubs", exact: true }).waitFor();
  await page.getByRole("button", { name: "Split chapters into EPUBs", exact: true }).click();
  await page.getByRole("heading", { name: "Split into chapter EPUBs", exact: true }).waitFor();
  assert.equal(await page.locator(".bt-split-row").count(), 4,
    "the imported real EPUB fixture must expose front matter and all three TOC chapters");
  const [edrlabDownload] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Download chapter EPUBs (ZIP)", exact: true }).click()
  ]);
  const edrlabZip = await JSZip.loadAsync(readFileSync(await edrlabDownload.path()));
  const edrlabPackages = Object.values(edrlabZip.files).filter(entry => !entry.dir && /\.epub$/i.test(entry.name));
  assert.equal(edrlabPackages.length, 4, "one EPUB package must be exported per reviewed spine range");
  const edrlabIds = new Set();
  for (const entry of edrlabPackages) {
    const packageZip = await JSZip.loadAsync(await entry.async("uint8array"));
    assert.equal(await packageZip.file("mimetype").async("string"), "application/epub+zip");
    const containerText = await packageZip.file("META-INF/container.xml").async("string");
    const opfPath = containerText.match(/full-path=["']([^"']+)["']/)?.[1];
    assert.ok(opfPath, "exported fixture EPUB must retain its package document path");
    const opfText = await packageZip.file(opfPath).async("string");
    const spineText = opfText.match(/<spine\b[^>]*>([\s\S]*?)<\/spine>/)?.[1] || "";
    const linearItems = [...spineText.matchAll(/<itemref\b([^>]*)\/?\s*>/g)]
      .filter(match => !/\blinear=["']no["']/i.test(match[1]));
    assert.equal(linearItems.length, 1, "each exported fixture EPUB must contain exactly one linear chapter document");
    const identifier = opfText.match(/<dc:identifier\b[^>]*>([^<]+)<\/dc:identifier>/)?.[1];
    assert.ok(identifier, "each exported fixture EPUB must retain an identifier");
    edrlabIds.add(identifier);
    const navHref = opfText.match(/<item\b(?=[^>]*\bproperties=["'][^"']*\bnav\b)[^>]*\bhref=["']([^"']+)["'][^>]*>/)?.[1];
    assert.ok(navHref, "each exported fixture EPUB must retain its EPUB navigation manifest item");
    const navPath = path.posix.normalize(path.posix.join(path.posix.dirname(opfPath), navHref));
    const navText = await packageZip.file(navPath).async("string");
    const toc = navText.match(/<nav\b(?=[^>]*(?:epub:)?type=["']toc["'])[^>]*>([\s\S]*?)<\/nav>/i)?.[1] || "";
    const tocLinks = [...toc.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)];
    const isFrontMatter = /front matter/i.test(entry.name);
    assert.equal(tocLinks.length, isFrontMatter ? 0 : 1,
      "chapter EPUB navigation must retain only its selected TOC link; front matter has no source TOC entry");
    if (tocLinks.length) {
      const targetPath = path.posix.normalize(path.posix.join(path.posix.dirname(navPath), decodeURIComponent(tocLinks[0][1].split(/[?#]/, 1)[0])));
      assert.ok(packageZip.file(targetPath), "the repaired EPUB navigation href must resolve inside the exported package");
    }
  }
  assert.equal(edrlabIds.size, 4, "separate chapter EPUBs must receive unique package identifiers");

  // Exercise a rights-audited, checksum-pinned corpus spanning a real EPUB 2 book,
  // a long-form CC0 publication, nav-in-spine packages, SVG spine ordering and
  // unusual relative-resource links. The binaries are fetched into the CI temp
  // directory only; none are copied into the repository or production bundle.
  async function acceptPinnedCorpusFixture(fixture) {
    const sourceBytes = readFileSync(fixture.file);
    const sourceHash = createHash("sha256").update(sourceBytes).digest("hex");
    const sourceZip = await JSZip.loadAsync(sourceBytes);
    assert.equal(await sourceZip.file("mimetype").async("string"), "application/epub+zip",
      fixture.key + " must be a valid EPUB package");
    const containerText = await sourceZip.file("META-INF/container.xml").async("string");
    const opfPath = containerText.match(/\bfull-path=["']([^"']+)["']/i)?.[1];
    assert.ok(opfPath && sourceZip.file(opfPath), fixture.key + " must expose its package document");
    const opfText = await sourceZip.file(opfPath).async("string");
    const spineMatch = opfText.match(/<spine\b([^>]*)>([\s\S]*?)<\/spine>/i);
    assert.ok(spineMatch, fixture.key + " must contain an EPUB spine");
    const spineAttributes = spineMatch[1];
    const spineRefs = [...spineMatch[2].matchAll(/<itemref\b([^>]*)\/?\s*>/gi)].map(match => match[1]);
    const manifestItems = [...opfText.matchAll(/<item\b([^>]*)\/?\s*>/gi)].map(match => {
      const attrs = match[1];
      const get = name => attrs.match(new RegExp("\\b" + name + "\\s*=\\s*([\\x22'])(.*?)\\1", "i"))?.[2] || "";
      return { id: get("id"), href: get("href"), mediaType: get("media-type"), properties: get("properties") };
    });
    const manifestById = new Map(manifestItems.map(item => [item.id, item]));
    const linearIndices = spineRefs.map((attrs, index) =>
      /\blinear=["']no["']/i.test(attrs) ? -1 : index).filter(index => index >= 0);
    assert.ok(linearIndices.length, fixture.key + " must contain at least one linear spine item");
    const firstReadableIndex = linearIndices[0];
    const chapterStarts = [firstReadableIndex];
    if (linearIndices.length >= 3) chapterStarts.push(linearIndices[Math.floor(linearIndices.length / 2)]);
    const chapters = chapterStarts.map((p, index) => ({ p, title: "Corpus range " + (index + 1) }));
    const outputBytes = await page.evaluate(async input => {
      const { splitEpubToZip } = await import("/shared/epub/chapter-splitter.mjs");
      const result = await splitEpubToZip(Uint8Array.from(input.bytes), input.chapters, {
        JSZip: window.JSZip,
        DOMParser: window.DOMParser,
        XMLSerializer: window.XMLSerializer,
        firstReadableIndex: input.firstReadableIndex,
        linearIndices: input.linearIndices,
      });
      return Array.from(new Uint8Array(await result.blob.arrayBuffer()));
    }, {
      bytes: Array.from(sourceBytes),
      chapters,
      firstReadableIndex,
      linearIndices,
    });
    const outputZip = await JSZip.loadAsync(Buffer.from(outputBytes));
    const packages = Object.values(outputZip.files).filter(entry => !entry.dir && /\.epub$/i.test(entry.name));
    assert.equal(packages.length, chapterStarts.length, fixture.key + " must emit one EPUB per selected spine range");
    const outputIdentifiers = new Set();

    for (let index = 0; index < packages.length; index++) {
      const packageBytes = Buffer.from(await packages[index].async("uint8array"));
      assert.equal(packageBytes.readUInt32LE(0), 0x04034b50, fixture.key + " output must be a ZIP package");
      const firstNameLength = packageBytes.readUInt16LE(26);
      assert.equal(packageBytes.subarray(30, 30 + firstNameLength).toString(), "mimetype",
        fixture.key + " output must keep mimetype as the first ZIP entry");
      assert.equal(packageBytes.readUInt16LE(8), 0, fixture.key + " mimetype must be stored uncompressed");
      const packageZip = await JSZip.loadAsync(packageBytes);
      assert.equal(await packageZip.file("mimetype").async("string"), "application/epub+zip");
      assert.ok(packageZip.file("META-INF/container.xml"), fixture.key + " output must retain its OCF container");
      const packageContainer = await packageZip.file("META-INF/container.xml").async("string");
      const packageOpfPath = packageContainer.match(/\bfull-path=["']([^"']+)["']/i)?.[1];
      assert.ok(packageOpfPath && packageZip.file(packageOpfPath), fixture.key + " output must retain its OPF");
      const packageOpf = await packageZip.file(packageOpfPath).async("string");
      const packageSpine = packageOpf.match(/<spine\b[^>]*>([\s\S]*?)<\/spine>/i)?.[1] || "";
      const actualSpineIds = [...packageSpine.matchAll(/<itemref\b([^>]*)\/?\s*>/gi)]
        .map(match => match[1].match(/\bidref=["']([^"']+)["']/i)?.[1] || "");
      const start = chapterStarts[index];
      const end = chapterStarts[index + 1] ?? spineRefs.length;
      const expectedSpineIds = spineRefs.slice(start, end)
        .map(attrs => attrs.match(/\bidref=["']([^"']+)["']/i)?.[1] || "");
      assert.deepEqual(actualSpineIds, expectedSpineIds,
        fixture.key + " output must preserve the selected spine order exactly");
      assert.ok(actualSpineIds.length, fixture.key + " output must contain readable spine references");

      const packageItems = [...packageOpf.matchAll(/<item\b([^>]*)\/?\s*>/gi)].map(match => {
        const attrs = match[1];
        const get = name => attrs.match(new RegExp("\\b" + name + "\\s*=\\s*([\\x22'])(.*?)\\1", "i"))?.[2] || "";
        return { id: get("id"), href: get("href"), mediaType: get("media-type"), properties: get("properties") };
      });
      const packageManifest = new Map(packageItems.map(item => [item.id, item]));
      if (fixture.key === "w3c-relative-resource") {
        const packageXhtml = await Promise.all(packageZip.file(/\.xhtml$/i).map(file => file.async("string")));
        assert.ok(packageXhtml.some(content =>
          content.includes('alt="Photo of a large medieval building with a church bell tower on its left end."') &&
          content.includes("<figcaption>Photograph of a medieval monastery</figcaption>")
        ), "the W3C relative-resource output must preserve the image's descriptive alt text and caption in the package");
      }
      for (const id of actualSpineIds) {
        const item = packageManifest.get(id);
        assert.ok(item, fixture.key + " output spine references must resolve to manifest items");
        const decodedHref = decodeURIComponent(item.href.split(/[?#]/, 1)[0]);
        const target = decodedHref.startsWith("/")
          ? path.posix.normalize(decodedHref.replace(/^\/+/, ""))
          : path.posix.normalize(path.posix.join(path.posix.dirname(packageOpfPath), decodedHref));
        assert.ok(packageZip.file(target), fixture.key + " output spine resource must exist: " + target);
      }
      const missingManifestResources = [];
      for (const item of packageItems) {
        if (!item.href || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(item.href)) continue;
        const encodedHref = item.href.split(/[?#]/, 1)[0];
        const decodedHref = decodeURIComponent(encodedHref);
        const target = decodedHref.startsWith("/")
          ? path.posix.normalize(decodedHref.replace(/^\/+/, ""))
          : path.posix.normalize(path.posix.join(path.posix.dirname(packageOpfPath), decodedHref));
        if (!packageZip.file(target)) {
          const allowed = fixture.allowMissingManifestResources || [];
          assert.ok(allowed.includes(item.href),
            fixture.key + " output manifest resource must exist unless the source fixture documents the exact malformed reference: " + item.href);
          assert.ok(target.startsWith(".."),
            fixture.key + " documented missing manifest resource must remain outside the OCF root: " + target);
          missingManifestResources.push(item.href);
        }
      }
      const allowedMissingManifestResources = fixture.allowMissingManifestResources || [];
      assert.ok(missingManifestResources.length <= allowedMissingManifestResources.length,
        fixture.key + " must not introduce additional missing manifest resources");
      assert.ok(missingManifestResources.every(href => allowedMissingManifestResources.includes(href)),
        fixture.key + " may retain only its explicitly documented malformed manifest resources");
      const identifier = packageOpf.match(/<dc:identifier\b[^>]*>([^<]+)<\/dc:identifier>/i)?.[1];
      assert.ok(identifier, fixture.key + " output must retain a package identifier");
      outputIdentifiers.add(identifier);
      const navItem = packageItems.find(item => String(item.properties).split(/\s+/).includes("nav"));
      if (navItem) {
        const navPath = path.posix.normalize(path.posix.join(path.posix.dirname(packageOpfPath), navItem.href));
        assert.ok(packageZip.file(navPath), fixture.key + " output must retain its EPUB3 navigation document");
      }
      const ncxItem = packageItems.find(item => item.mediaType === "application/x-dtbncx+xml");
      if (ncxItem) {
        const ncxPath = path.posix.normalize(path.posix.join(path.posix.dirname(packageOpfPath), ncxItem.href));
        assert.ok(packageZip.file(ncxPath), fixture.key + " output must retain its EPUB2 NCX when declared");
        if (fixture.expectNcxChapterPruning) {
          const ncxText = await packageZip.file(ncxPath).async("string");
          const selectedArchivePaths = new Set(actualSpineIds.map(id => {
            const item = packageManifest.get(id);
            assert.ok(item?.href, fixture.key + " selected spine item must have a manifest href");
            const href = decodeURIComponent(item.href.split(/[?#]/, 1)[0]);
            return path.posix.normalize(href.startsWith("/")
              ? href.replace(/^\/+/, "")
              : path.posix.join(path.posix.dirname(packageOpfPath), href));
          }));
          const ncxTargets = [...ncxText.matchAll(/<content\b[^>]*\bsrc=["']([^"']+)["']/gi)].map(match => {
            const href = decodeURIComponent(match[1].split(/[?#]/, 1)[0]);
            return path.posix.normalize(href.startsWith("/")
              ? href.replace(/^\/+/, "")
              : path.posix.join(path.posix.dirname(ncxPath), href));
          });
          assert.ok(ncxTargets.some(target => selectedArchivePaths.has(target)),
            fixture.key + " NCX must retain a target in the selected spine; selected=" + [...selectedArchivePaths].join(",") + "; targets=" + ncxTargets.join(","));
          assert.ok(ncxTargets.every(target => selectedArchivePaths.has(target)),
            fixture.key + " NCX must prune targets outside the selected spine; selected=" + [...selectedArchivePaths].join(",") + "; targets=" + ncxTargets.join(","));
        }
      }
    }
    if (packages.length > 1) {
      assert.equal(outputIdentifiers.size, packages.length,
        fixture.key + " chapter packages must have distinct identifiers");
    }

    if (fixture.key === "idpf-childrens-literature" || fixture.key === "w3c-nav-spine-in-spine") {
      const nav = manifestItems.find(item => String(item.properties).split(/\s+/).includes("nav"));
      assert.ok(nav, fixture.key + " must declare an EPUB3 navigation item");
      assert.ok(spineRefs.some(attrs => attrs.match(/\bidref=["']([^"']+)["']/i)?.[1] === nav.id),
        fixture.key + " must exercise a navigation document included in the spine");
    }
    const packageVersion = opfText.match(/<package\b[^>]*\bversion=["']([^"']+)["']/i)?.[1] || "";
    if (fixture.key === "gutenberg-sherlock-holmes") {
      assert.match(packageVersion, /^(?:2|3)\./,
        "the Project Gutenberg corpus fixture must declare a supported EPUB package version");
      if (packageVersion.startsWith("2.")) {
        const ncxItem = manifestItems.find(item => item.mediaType === "application/x-dtbncx+xml");
        const ncxId = spineAttributes.match(/\btoc=["']([^"']+)["']/i)?.[1];
        if (fixture.expectMissingNcx) {
          assert.equal(ncxItem, undefined,
            "the pinned Gutenberg EPUB2 fixture's missing NCX is a known source-package defect");
          if (ncxId) {
            assert.notEqual(manifestById.get(ncxId)?.mediaType, "application/x-dtbncx+xml",
              "the pinned Gutenberg EPUB2 fixture must not resolve its spine toc to an NCX manifest item");
          }
        } else {
          assert.ok(ncxItem, "an EPUB2 corpus fixture must declare its NCX in the manifest");
          if (ncxId) {
            assert.equal(manifestById.get(ncxId)?.id, ncxItem.id,
              "an explicit EPUB2 spine toc reference must resolve to the declared NCX");
          }
        }
      } else {
        assert.ok(manifestItems.some(item => String(item.properties).split(/\s+/).includes("nav")),
          "an EPUB3 Project Gutenberg fixture must declare its navigation document");
      }
    }
    if (fixture.expectNcx) {
      assert.equal(packageVersion, "2.0", "the NCX regression fixture must be a genuine EPUB2 package");
      const ncxItem = manifestItems.find(item => item.mediaType === "application/x-dtbncx+xml");
      assert.ok(ncxItem, "the EPUB2 regression fixture must declare its NCX in the manifest");
      const ncxId = spineAttributes.match(/\btoc=["']([^"']+)["']/i)?.[1];
      assert.equal(manifestById.get(ncxId)?.id, ncxItem.id,
        "the EPUB2 spine toc reference must resolve to its declared NCX");
    }
    if (fixture.key === "w3c-spine-order-svg") {
      const svgItems = manifestItems.filter(item =>
        item.mediaType.toLowerCase() === "image/svg+xml" || /\.svg(?:[?#]|$)/i.test(item.href)
      );
      const svgIds = new Set(svgItems.map(item => item.id));
      const svgSpineIds = spineRefs
        .map(attrs => attrs.match(/\bidref=["']([^"']+)["']/i)?.[1] || "")
        .filter(id => svgIds.has(id));
      assert.equal(svgSpineIds.length, 4,
        "the W3C SVG fixture must place all four SVG documents in the spine order");
    }
    if (fixture.key === "standard-ebooks-frankenstein") {
      assert.ok(linearIndices.length >= 20, "the long-form publisher EPUB must exercise a substantial spine");
    }
    assert.equal(createHash("sha256").update(readFileSync(fixture.file)).digest("hex"), sourceHash,
      fixture.key + " source EPUB bytes must remain unchanged by chapter splitting");
    process.stdout.write("EPUB corpus fixture passed: " + fixture.key + " (" + fixture.source + ").\n");
  }

  for (const fixture of pinnedCorpusFixtures) await acceptPinnedCorpusFixture(fixture);

  // Unsupported dependency metadata must retain the complete source package.
  // This synthetic regression also exercises nested navigation pruning: the
  // chapter with xml:base falls back conservatively, while the supported sibling
  // still prunes unreferenced bytes and keeps only its own nested TOC entry.
  const fallbackSourceZip = await JSZip.loadAsync(readFileSync(epubPath));
  const flatNav = await fallbackSourceZip.file("OEBPS/nav.xhtml").async("string");
  const nestedNav = flatNav.replace(
    '<li><a href="chapter-one.xhtml">Chapter One</a></li>\n    <li><a href="chapter-two.xhtml">Chapter Two</a></li>',
    '<li><a href="chapter-one.xhtml">Chapter One</a><ol><li><a href="chapter-two.xhtml">Chapter Two</a></li></ol></li>',
  );
  assert.notEqual(nestedNav, flatNav, "the nested-navigation fallback fixture must be constructed");
  fallbackSourceZip.file("OEBPS/nav.xhtml", nestedNav);
  const firstChapter = await fallbackSourceZip.file("OEBPS/chapter-one.xhtml").async("string");
  fallbackSourceZip.file("OEBPS/chapter-one.xhtml",
    firstChapter.replace('xml:lang="en">', 'xml:lang="en" xml:base="../">'));
  fallbackSourceZip.file("OEBPS/unreferenced.bin", Buffer.from("fallback-retention-sentinel"));
  const fallbackSourceBytes = await fallbackSourceZip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" });
  const fallbackSourceHash = createHash("sha256").update(fallbackSourceBytes).digest("hex");
  const fallbackOutputBytes = await page.evaluate(async input => {
    const { splitEpubToZip } = await import("/shared/epub/chapter-splitter.mjs");
    const result = await splitEpubToZip(Uint8Array.from(input.bytes), input.chapters, {
      JSZip: window.JSZip,
      DOMParser: window.DOMParser,
      XMLSerializer: window.XMLSerializer,
      firstReadableIndex: 1,
      linearIndices: [1, 2],
    });
    return Array.from(new Uint8Array(await result.blob.arrayBuffer()));
  }, {
    bytes: Array.from(fallbackSourceBytes),
    chapters: [{ p: 1, title: "Chapter One" }, { p: 2, title: "Chapter Two" }],
  });
  const fallbackOutputZip = await JSZip.loadAsync(Buffer.from(fallbackOutputBytes));
  const fallbackPackages = Object.values(fallbackOutputZip.files).filter(entry => !entry.dir && /\.epub$/i.test(entry.name));
  assert.equal(fallbackPackages.length, 2, "nested-navigation fallback fixture must emit two chapter packages");
  const firstFallbackPackage = await JSZip.loadAsync(await fallbackPackages[0].async("uint8array"));
  assert.ok(firstFallbackPackage.file("OEBPS/unreferenced.bin"),
    "xml:base uncertainty must conservatively retain unreferenced source resources");
  const firstFallbackNav = await firstFallbackPackage.file("OEBPS/nav.xhtml").async("string");
  assert.match(firstFallbackNav, /href="chapter-one\.xhtml"/);
  assert.doesNotMatch(firstFallbackNav, /href="chapter-two\.xhtml"/,
    "nested navigation must remove links outside the selected chapter range");
  const secondFallbackPackage = await JSZip.loadAsync(await fallbackPackages[1].async("uint8array"));
  assert.equal(secondFallbackPackage.file("OEBPS/unreferenced.bin"), null,
    "a supported chapter must still prune unreferenced resources");
  const secondFallbackNav = await secondFallbackPackage.file("OEBPS/nav.xhtml").async("string");
  assert.doesNotMatch(secondFallbackNav, /href="chapter-one\.xhtml"/);
  assert.match(secondFallbackNav, /href="chapter-two\.xhtml"/,
    "nested navigation must preserve the selected child entry");
  assert.equal(createHash("sha256").update(fallbackSourceBytes).digest("hex"), fallbackSourceHash,
    "unsupported-dependency fallback must not mutate source EPUB bytes");

  assert.deepEqual(pageErrors, [], "EPUB reading and annotation flows must not throw");
  assert.deepEqual(externalRequests, [], "EPUB import, reading and annotations must use local assets only");
  await context.close();
  process.stdout.write("Lectern EPUB acceptance passed: import, chapter export/reopen, EPUB3/NCX navigation isolation, source and annotation preservation, CFI highlights/notes, attachment, reflow, resume and mobile viewport.\n");
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
  rmSync(tempRoot, { recursive: true, force: true });
}
