import assert from "node:assert/strict";
import test from "node:test";
import { outlineFromEpub, EPUB_MIME } from "../epub-reader.mjs";
import { normalizeEpubText } from "../../../shared/epub/normalize.mjs";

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
