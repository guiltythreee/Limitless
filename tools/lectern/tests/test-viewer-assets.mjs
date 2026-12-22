import assert from "node:assert/strict";

import test from "node:test";
import { access, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { isAbsolute, relative, resolve, sep } from "node:path";

const pdfLibBundle = await readFile(new URL("../vendor/pdf-lib.min.js", import.meta.url), "utf8");
const pdfLibLicense = await readFile(new URL("../vendor/pdf-lib.LICENSE.txt", import.meta.url), "utf8");
const epubBundle = await readFile(new URL("../vendor/epub.min.js", import.meta.url), "utf8");
const jszipBundle = await readFile(new URL("../vendor/jszip.min.js", import.meta.url), "utf8");
const epubLicense = await readFile(new URL("../vendor/epubjs.LICENSE.txt", import.meta.url), "utf8");
const jszipLicense = await readFile(new URL("../vendor/jszip.LICENSE.txt", import.meta.url), "utf8");
const epubVersion = await readFile(new URL("../vendor/epubjs.VERSION.txt", import.meta.url), "utf8");
assert.ok(epubBundle.length > 200_000, "the pinned epub.js browser bundle must be local");
assert.ok(jszipBundle.length > 90_000, "the pinned JSZip browser bundle must be local");
assert.match(jszipBundle, /JSZip v3\.10\.1/, "the Bookkeys-tested JSZip version is reused");
assert.match(epubVersion, /0\.3\.93/, "the Bookkeys-tested epub.js version is reused");
assert.match(epubLicense, /Copyright \(c\) 2013, FuturePress/, "epub.js BSD-2-Clause license is present");
assert.match(jszipLicense, /Copyright \(c\) 2009-2016 Stuart Knightley/, "JSZip MIT license is present");
assert.match(jszipLicense, /Copyright \(c\) 2009-2016 Stuart Knightley/, "JSZip MIT license is present");
assert.ok(pdfLibBundle.length > 100_000, "the pinned pdf-lib browser bundle must be generated locally");
assert.match(pdfLibBundle, /PDFLib/, "the local pdf-lib bundle must expose its browser global");
assert.match(pdfLibLicense, /MIT License/, "the vendored pdf-lib MIT license must be present");

const stylesheetUrl = new URL("../vendor/pdf_viewer.css", import.meta.url);
const vendorRoot = resolve(fileURLToPath(new URL("../vendor/", import.meta.url)));
const stylesheet = await readFile(stylesheetUrl, "utf8");
const pdfjsMain = await readFile(new URL("../vendor/pdf.min.mjs", import.meta.url), "utf8");
const pdfjsWorker = await readFile(new URL("../vendor/pdf.worker.min.mjs", import.meta.url), "utf8");
const expectedViewerImages = [
  "images/altText_add.svg",
  "images/altText_disclaimer.svg",
  "images/altText_done.svg",
  "images/altText_spinner.svg",
  "images/altText_warning.svg",
  "images/cursor-editorFreeHighlight.svg",
  "images/cursor-editorFreeText.svg",
  "images/cursor-editorInk.svg",
  "images/cursor-editorTextHighlight.svg",
  "images/editor-toolbar-delete.svg",
  "images/loading-icon.gif",
  "images/messageBar_closingButton.svg",
  "images/messageBar_warning.svg",
  "images/secondaryToolbarButton-documentProperties.svg",
  "images/toolbarButton-editorHighlight.svg",
  "images/toolbarButton-menuArrow.svg",
];

function localReferences(css) {
  const urls = [...css.matchAll(/url\(\s*(?:(["'])(.*?)\1|([^)]*?))\s*\)/gi)]
    .map((match) => (match[2] ?? match[3] ?? "").trim());
  const imports = [...css.matchAll(/@import\s+(?:url\()?(?:["'])([^"']+)["']\)?/gi)]
    .map((match) => match[1].trim());
  return [...new Set([...urls, ...imports])].filter((value) =>
    value && !/^(?:data:|https?:|\/\/|#)/i.test(value)
  );
}

test("every local resource referenced by the vendored PDF.js viewer stylesheet exists", async () => {
  const references = localReferences(stylesheet);
  assert.ok(pdfjsMain.includes('apiVersion:"4.10.38"'), "the main PDF.js bundle must remain v4.10.38");
  assert.ok(pdfjsWorker.includes('c="4.10.38"'), "the PDF.js worker must match v4.10.38");
  assert.deepEqual([...references].sort(), [...expectedViewerImages].sort(),
    "the v4.10.38 viewer stylesheet must retain its complete 16-image reference set");
  for (const reference of references) {
    const target = new URL(reference, stylesheetUrl);
    assert.equal(target.protocol, "file:", reference + " must resolve locally");
    const targetPath = resolve(fileURLToPath(target));
    const relativePath = relative(vendorRoot, targetPath);
    assert.ok(relativePath && relativePath !== ".." && !relativePath.startsWith(".." + sep) && !isAbsolute(relativePath),
      reference + " must stay inside the vendored PDF.js directory");
    await access(targetPath);
  }
});
