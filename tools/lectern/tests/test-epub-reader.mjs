import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { outlineFromEpub, inspectEpub, EPUB_MIME } from "../epub-reader.mjs";
import { normalizeEpubText } from "../../../shared/epub/normalize.mjs";
import { epubChapterList } from "../../../shared/epub/epub-reader.mjs";
import { buildEpubChapterRanges, safeEpubFileName } from "../../../shared/epub/chapter-splitter.mjs";

test("EPUB outline uses TOC chapters as reading checklists without inventing problem sets", () => {
  const outline = outlineFromEpub({
    title: "  A Reflowable Book  ",
    author: "A. Writer",
    chapters: [{ title: "Part I" }, { title: "Part II" }, { title: "Part II" }],
  });
  assert.equal(outline, "# A Reflowable Book\n// Author: A. Writer\n## Part I\n### Reading\n1\n## Part II\n### Reading\n1\n## Part II (2)\n### Reading\n1");
  assert.equal(EPUB_MIME, "application/epub+zip");
});

test("EPUB title/author lines cannot inject outline headings", () => {
  const outline = outlineFromEpub({ title: "# Evil\n## Injected", author: "Writer\n## Injected", chapters: [] }, "Fallback");
  assert.equal(outline.split("\n").some(line => line.startsWith("## Injected")), false);
  assert.match(outline, /^# Evil ## Injected/m);
});

test("EPUB text normalization preserves unicode while folding typography", () => {
  assert.equal(normalizeEpubText("Café ﬁne — naïve words"), "Café fine - naïve words");
});


test("invalid EPUB archives are rejected instead of becoming a full-book outline", async () => {
  const zipHeaderOnly = new Uint8Array([0x50, 0x4b, 0x03, 0x04]).buffer;
  await assert.rejects(() => inspectEpub(zipHeaderOnly), error => error.code === "epub-invalid");
});


test("EPUB chapter list sorts boundaries, drops invalid/duplicate positions and adds a beginning", () => {
  assert.deepEqual(
    epubChapterList(
      [{ start: 2, count: 3, title: "  Chapter Two  " }],
      5,
      [{ p: 3, title: "Nested section" }, { p: 2, title: "Duplicate boundary" }, { p: 5, title: "Out of range" }, { p: -1, title: "Invalid" }],
    ),
    [
      { p: 0, title: "Beginning", req: false },
      { p: 2, title: "Chapter Two", req: true },
      { p: 3, title: "Nested section", req: true },
    ],
  );
});

test("EPUB chapter list preserves a real first chapter instead of adding a synthetic beginning", () => {
  assert.deepEqual(epubChapterList([{ start: 0, count: 1, title: "Introduction" }], 1), [
    { p: 0, title: "Introduction", req: false },
  ]);
});


test("EPUB chapter ranges cover the spine in order and preserve front matter", () => {
  assert.deepEqual(buildEpubChapterRanges([
    { p: 2, title: "Chapter Two" },
    { p: 5, title: "Chapter Three" },
  ], 8, "Book"), [
    { title: "Front matter", startIndex: 0, endIndex: 2, spineCount: 2 },
    { title: "Chapter Two", startIndex: 2, endIndex: 5, spineCount: 3 },
    { title: "Chapter Three", startIndex: 5, endIndex: 8, spineCount: 3 },
  ]);
});

test("EPUB front matter begins at the first linear spine document", () => {
  assert.deepEqual(buildEpubChapterRanges([
    { p: 3, title: "Chapter Two" }
  ], 5, "Book", 1), [
    { title: "Front matter", startIndex: 1, endIndex: 3, spineCount: 2 },
    { title: "Chapter Two", startIndex: 3, endIndex: 5, spineCount: 2 },
  ]);
  assert.throws(() => buildEpubChapterRanges([{ p: 0, title: "Cover" }], 5, "Book", 1), /linear reading documents/);
});

test("EPUB chapter ranges reject invalid and duplicate spine boundaries", () => {
  assert.throws(() => buildEpubChapterRanges([{ p: -1, title: "Invalid" }], 3), /valid spine document/);
  assert.throws(() => buildEpubChapterRanges([{ p: 1, title: "One" }, { p: 1, title: "Duplicate" }], 3), /same spine document/);
  assert.throws(() => buildEpubChapterRanges([{ p: 3, title: "Outside" }], 3), /valid spine document/);
});

test("EPUB chapter starts must target linear spine items", () => {
  assert.deepEqual(buildEpubChapterRanges([{ p: 3, title: "Chapter Two" }], 5, "Book", 1, [1, 3, 4]), [
    { title: "Front matter", startIndex: 1, endIndex: 3, spineCount: 2 },
    { title: "Chapter Two", startIndex: 3, endIndex: 5, spineCount: 2 },
  ]);
  assert.throws(() => buildEpubChapterRanges([{ p: 2, title: "Non-linear" }], 5, "Book", 1, [1, 3, 4]), /linear reading documents/);
});

test("EPUB filenames are safe while chapter labels remain readable", () => {
  assert.equal(safeEpubFileName("Chapter 1: A/B?"), "Chapter 1- A-B-");
  assert.equal(buildEpubChapterRanges([{ p: 0, title: "Chapter 1: A/B?" }], 1)[0].title, "Chapter 1: A/B?");
});

test("mobile Appium browser scripts use real newline separators", async () => {
  const source = await readFile(new URL("../mobile/appium-smoke.mjs", import.meta.url), "utf8");
  const separators = [...source.matchAll(/\]\.join\(["']([^"']+)["']\)/g)].map(match => match[1]);
  assert.ok(separators.length >= 6, "expected all mobile browser script builders to be covered");
  assert.deepEqual([...new Set(separators)], ["\\n"], "Appium must send actual multiline JavaScript, not literal backslash-n sequences");
});
