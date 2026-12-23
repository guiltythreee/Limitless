import assert from "node:assert/strict";
import test from "node:test";
import { outlineFromEpub, inspectEpub, EPUB_MIME } from "../epub-reader.mjs";
import { normalizeEpubText } from "../../../shared/epub/normalize.mjs";
import { epubChapterList } from "../../../shared/epub/epub-reader.mjs";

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
