import assert from "node:assert/strict";
import test from "node:test";
import {
  epubHash, epubFlattenToc, epubResolveRel, epubHrefKey, epubSpineIndexFor, epubErr
} from "../../../shared/epub/epub-reader.mjs";

test("shared EPUB parser preserves Bookkeys' stable byte fingerprint", () => {
  const bytes = new TextEncoder().encode("same EPUB bytes");
  assert.equal(epubHash(bytes), epubHash(new TextEncoder().encode("same EPUB bytes")));
  assert.notEqual(epubHash(bytes), epubHash(new TextEncoder().encode("different bytes")));
  assert.match(epubHash(bytes), /^[0-9a-f]{16}$/);
});

test("shared EPUB parser resolves nested navigation and fragments", () => {
  const toc = epubFlattenToc([{ href: "ch1.xhtml", label: "Chapter One", subitems: [
    { href: "ch1.xhtml#part", label: "Part One", subitems: [] }
  ] }]);
  assert.deepEqual(toc.map(item => item.label), ["Chapter One", "Part One"]);
  assert.equal(epubHrefKey("ch%201.xhtml#part?mode=1"), "ch 1.xhtml");
  assert.equal(epubResolveRel("OEBPS/nav", "../ch1.xhtml"), "OEBPS/ch1.xhtml");
  assert.equal(epubSpineIndexFor("../ch1.xhtml#part", "OEBPS/nav", ["OEBPS/ch1.xhtml"]), 0);
});

test("shared EPUB parser maps unreadable EPUB errors to actionable copy", () => {
  assert.match(epubErr({ epubInvalid: true }), /valid EPUB/i);
  assert.match(epubErr({ epubEmpty: true }), /readable text/i);
});
