import assert from "node:assert/strict";
import test from "node:test";
import { detectChapterStarts } from "./chapter-detection.mjs";

const H = 800;
const page = (...texts) => ({ height: H, lines: texts.map((entry, index) => typeof entry === "string"
  ? { text: entry, y: H - 120 - index * 18, size: 12 }
  : entry) });

test("PDF outline bookmarks take precedence and duplicate page entries are removed", () => {
  assert.deepEqual(detectChapterStarts([page("Chapter 1", "Chapter 2"), page("Chapter 3")], [
    { p: 1, title: "Methods" }, { p: 1, title: "Duplicate" }, { p: 8, title: "Out of range" },
  ]), [{ p: 1, title: "Methods" }]);
});

test("recognises sequential chapter headings and ignores contents-page entries", () => {
  assert.deepEqual(detectChapterStarts([
    page("Contents", "Chapter 1 Introduction 1", "Chapter 2 Methods 12"),
    page({ text: "CHAPTER 1", y: H - 100, size: 24 }, { text: "Introduction", y: H - 140, size: 20 }),
    page({ text: "CHAPTER 2", y: H - 100, size: 24 }, { text: "Methods", y: H - 140, size: 20 }),
  ]), [
    { p: 1, title: "Chapter 1: Introduction" },
    { p: 2, title: "Chapter 2: Methods" },
  ]);
});

test("recognises numbered academic headings", () => {
  assert.deepEqual(detectChapterStarts([
    page({ text: "1 Introduction", y: H - 100, size: 24 }, "body", "body"),
    page({ text: "2 Literature Review", y: H - 100, size: 24 }, "body", "body"),
  ]), [
    { p: 0, title: "Chapter 1: Introduction" },
    { p: 1, title: "Chapter 2: Literature Review" },
  ]);
});


test("matches printed contents entries to their actual chapter starts before heading heuristics", () => {
  const pages = [
    page("Contents", "Part I Foundations .... 1", "Part II Methods .... 19", "Part III Applications .... 43"),
    page("Preface", "A short introduction"),
    page({ text: "PART I", y: H - 100, size: 25 }, { text: "Foundations", y: H - 140, size: 22 }, "body"),
    page("ordinary body", "more body"),
    page({ text: "PART II", y: H - 100, size: 25 }, { text: "Methods", y: H - 140, size: 22 }, "body"),
    page("ordinary body", "more body"),
    page({ text: "PART III", y: H - 100, size: 25 }, { text: "Applications", y: H - 140, size: 22 }, "body"),
  ];
  assert.deepEqual(detectChapterStarts(pages), [
    { p: 2, title: "Part I: Foundations" },
    { p: 4, title: "Part II: Methods" },
    { p: 6, title: "Part III: Applications" },
  ]);
});



test("recognises typographic Part headings below the page top and ignores overview prose", () => {
  const pages = [
    page(
      { text: "Part 0 is the toolkit: every idea both problems need", y: H - 100, size: 12 },
      { text: "Part 1 solves the inverted T-beam; Part 2 solves the cantilever", y: H - 120, size: 12 },
      { text: "Part 0 - The toolkit", y: H * 0.572, size: 20 },
      { text: "body text", y: H * 0.45, size: 12 },
    ),
    page("body", "more body"),
    page({ text: "Part 1 - The inverted T-beam (bending stress)", y: H * 0.837, size: 20 }, "body", "body"),
    page("body", "more body"),
    page("body", "more body"),
    page({ text: "Part 2 - The cantilever: shear stress along AB", y: H * 0.345, size: 20 }, "body", "body"),
    page("body", "more body"),
    page("body", "more body"),
    page("body", "more body"),
    page("body", "more body"),
    page({ text: "Part 3 - Self-test", y: H - 100, size: 20 }, "body", "body"),
    page({ text: "Part 4 - One-page formula sheet", y: H - 100, size: 20 }, "body", "body"),
  ];

  assert.deepEqual(detectChapterStarts(pages), [
    { p: 0, title: "Part 0: The toolkit" },
    { p: 2, title: "Part 1: The inverted T-beam (bending stress)" },
    { p: 5, title: "Part 2: The cantilever: shear stress along AB" },
    { p: 10, title: "Part 3: Self-test" },
    { p: 11, title: "Part 4: One-page formula sheet" },
  ]);
});



test("preserves Book labels in heuristic headings", () => {
  assert.deepEqual(detectChapterStarts([
    page({ text: "BOOK I", y: H - 100, size: 24 }, { text: "Foundations", y: H - 140, size: 20 }, "body"),
  ]), [
    { p: 0, title: "Book I: Foundations" },
  ]);
});

test("a stale or mostly unmatched contents page does not suppress heading fallback", () => {
  const pages = [
    page("Contents", "Chapter 1 Missing chapter .... 1", "Chapter 2 Also missing .... 9", "Chapter 3 Not present .... 17"),
    page({ text: "CHAPTER 1", y: H - 100, size: 24 }, { text: "Actual heading", y: H - 140, size: 20 }),
    page({ text: "CHAPTER 2", y: H - 100, size: 24 }, { text: "Another heading", y: H - 140, size: 20 }),
  ];
  assert.deepEqual(detectChapterStarts(pages), [
    { p: 1, title: "Chapter 1: Actual heading" },
    { p: 2, title: "Chapter 2: Another heading" },
  ]);
});

test("returns no guessed chapters for scanned or ordinary prose pages", () => {
  assert.deepEqual(detectChapterStarts([{ height: H, lines: [] }, page("Ordinary prose", "more prose")]), []);
});


test("recognises lettered appendices after numbered chapters", () => {
  assert.deepEqual(detectChapterStarts([
    page({ text: "CHAPTER 1 Introduction", y: H - 100, size: 24 }, "body", "body"),
    page({ text: "CHAPTER 2 Methods", y: H - 100, size: 24 }, "body", "body"),
    page({ text: "APPENDIX A", y: H - 100, size: 24 }, { text: "References", y: H - 140, size: 20 }, "body"),
    page({ text: "APPENDIX B", y: H - 100, size: 24 }, { text: "Supplementary Tables", y: H - 140, size: 20 }, "body"),
  ]), [
    { p: 0, title: "Chapter 1: Introduction" },
    { p: 1, title: "Chapter 2: Methods" },
    { p: 2, title: "Appendix A: References" },
    { p: 3, title: "Appendix B: Supplementary Tables" },
  ]);
});

test("matches appendix entries from the contents to their actual starts", () => {
  const pages = [
    page("Contents", "Appendix A References .... 40", "Appendix B Tables .... 47"),
    page("Preface", "Front matter"),
    page({ text: "APPENDIX A", y: H - 100, size: 24 }, { text: "References", y: H - 140, size: 20 }, "body"),
    page("body", "more body"),
    page({ text: "APPENDIX B", y: H - 100, size: 24 }, { text: "Tables", y: H - 140, size: 20 }, "body"),
  ];
  assert.deepEqual(detectChapterStarts(pages), [
    { p: 2, title: "Appendix A: References" },
    { p: 4, title: "Appendix B: Tables" },
  ]);
});

test("PDF bookmarks take precedence over conflicting printed contents and detected headings", () => {
  const pages = [
    page("Contents", "Chapter 1 Outdated contents title .... 1", "Chapter 2 Another outdated title .... 9"),
    page("Preface", "Front matter"),
    page({ text: "CHAPTER 1", y: H - 100, size: 24 }, { text: "Actual heading one", y: H - 140, size: 20 }, "body"),
    page("ordinary body", "more body"),
    page({ text: "CHAPTER 2", y: H - 100, size: 24 }, { text: "Actual heading two", y: H - 140, size: 20 }, "body"),
  ];
  const outline = [
    { p: 2, title: "Bookmark chapter alpha" },
    { p: 4, title: "Bookmark chapter beta" },
  ];
  assert.deepEqual(detectChapterStarts(pages, outline), outline);
});


test("continues reading a multi-page contents section across an intervening page without chapter entries", () => {
  const pages = [
    page("Contents", "Chapter 1 Foundations .... 1"),
    page("Section 1.1 Basic definitions", "Section 1.2 Notation"),
    page("Further reading", "Publisher notes"),
    page("Contents (continued)", "Chapter 2 Methods .... 18", "Chapter 3 Applications .... 36"),
    page("Preface", "Front matter"),
    page({ text: "CHAPTER 1", y: H - 100, size: 24 }, { text: "Foundations", y: H - 140, size: 20 }, "body"),
    page({ text: "CHAPTER 2", y: H - 100, size: 24 }, { text: "Methods", y: H - 140, size: 20 }, "body"),
    page({ text: "CHAPTER 3", y: H - 100, size: 24 }, { text: "Applications", y: H - 140, size: 20 }, "body"),
  ];
  assert.deepEqual(detectChapterStarts(pages), [
    { p: 5, title: "Chapter 1: Foundations" },
    { p: 6, title: "Chapter 2: Methods" },
    { p: 7, title: "Chapter 3: Applications" },
  ]);
});

test("extends the bounded contents scan when later pages are explicitly marked as continued", () => {
  const pages = [
    page("Contents", "Chapter 1 Foundations .... 1"),
    ...Array.from({ length: 5 }, (_, index) => page("Section " + (index + 1) + " Further topics")),
    page("Contents (continued)", "Chapter 2 Methods from contents .... 18"),
    ...Array.from({ length: 5 }, (_, index) => page("Section " + (index + 6) + " Further topics")),
    page("Table of Contents — continued", "Chapter 3 Applications from contents .... 36"),
    page("Preface", "Front matter"),
    page({ text: "CHAPTER 1", y: H - 100, size: 24 }, { text: "Foundations", y: H - 140, size: 20 }, "body"),
    page({ text: "CHAPTER 2", y: H - 100, size: 24 }, { text: "Methods from contents actual heading", y: H - 140, size: 20 }, "body"),
    page({ text: "CHAPTER 3", y: H - 100, size: 24 }, { text: "Applications from contents actual heading", y: H - 140, size: 20 }, "body"),
  ];

  assert.deepEqual(detectChapterStarts(pages), [
    { p: 14, title: "Chapter 1: Foundations" },
    { p: 15, title: "Chapter 2: Methods from contents" },
    { p: 16, title: "Chapter 3: Applications from contents" },
  ]);
});
