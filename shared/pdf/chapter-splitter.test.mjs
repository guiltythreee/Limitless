import assert from "node:assert/strict";
import test from "node:test";
import { buildChapterRanges, createStoredZip, splitPdfToZip } from "./chapter-splitter.mjs";

test("chapter ranges cover every page once and retain front matter", () => {
  const ranges = buildChapterRanges([
    { p: 8, title: "Chapter 1: Origins" },
    { p: 17, title: "Chapter 2: Systems" },
    { p: 31, title: "Chapter 3: Review" },
  ], 40, "Example");
  assert.deepEqual(ranges, [
    { title: "Front matter", startPage: 0, endPage: 7, pageCount: 8 },
    { title: "Chapter 1: Origins", startPage: 8, endPage: 16, pageCount: 9 },
    { title: "Chapter 2: Systems", startPage: 17, endPage: 30, pageCount: 14 },
    { title: "Chapter 3: Review", startPage: 31, endPage: 39, pageCount: 9 },
  ]);
  assert.equal(ranges.reduce((sum, range) => sum + range.pageCount, 0), 40);
});

test("a start at page zero does not create an extra front-matter file", () => {
  const ranges = buildChapterRanges([
    { p: 0, title: "Beginning" },
    { p: 5, title: "Chapter 1" },
  ], 10);
  assert.deepEqual(ranges.map(range => [range.startPage, range.endPage]), [[0, 4], [5, 9]]);
});

test("empty chapter list still gives a single whole-book range", () => {
  assert.deepEqual(buildChapterRanges([], 3, "My book").map(range => range.title), ["My book"]);
});

test("rejects duplicate or out-of-range chapter starts", () => {
  assert.throws(() => buildChapterRanges([{ p: 2, title: "A" }, { p: 2, title: "B" }], 10), /more than one/i);
  assert.throws(() => buildChapterRanges([{ p: 10, title: "A" }], 10), /invalid start page/i);
  assert.throws(() => buildChapterRanges([{ p: -1, title: "A" }], 10), /invalid start page/i);
});

test("ZIP writer creates valid local and central directory records", async () => {
  const blob = createStoredZip([
    { name: "01-Chapter One.pdf", bytes: new Uint8Array([37, 80, 68, 70, 1, 2, 3]) },
    { name: "02-第二章.pdf", bytes: new Uint8Array([4, 5, 6]) },
  ]);
  const bytes = new Uint8Array(await blob.arrayBuffer());
  const view = new DataView(bytes.buffer);
  assert.equal(view.getUint32(0, true), 0x04034b50);
  assert.equal(view.getUint32(bytes.length - 22, true), 0x06054b50);
  const centralOffset = view.getUint32(bytes.length - 22 + 16, true);
  assert.equal(view.getUint32(centralOffset, true), 0x02014b50);
  assert.equal(view.getUint16(bytes.length - 22 + 10, true), 2);
});

test("PDF splitting copies the exact page ranges and writes chapter metadata", async () => {
  const copied = [];
  const saved = [];
  const source = {
    getPageCount: () => 6,
    getTitle: () => "Original title",
    getAuthor: () => "Original author",
  };
  const pdfLib = {
    PDFDocument: {
      load: async () => source,
      create: async () => ({
        copyPages: async (_source, indices) => { copied.push(indices); return indices; },
        addPage: () => {},
        setTitle: value => saved.push(["title", value]),
        setAuthor: value => saved.push(["author", value]),
        setSubject: value => saved.push(["subject", value]),
        setCreator: value => saved.push(["creator", value]),
        setProducer: value => saved.push(["producer", value]),
        setKeywords: value => saved.push(["keywords", value]),
        save: async () => new Uint8Array([1, 2, 3]),
      }),
    },
  };
  const result = await splitPdfToZip(new Uint8Array([1, 2, 3]), [
    { p: 0, title: "Chapter 1", author: "Chapter One Author" },
    { p: 3, title: "Chapter 2", author: "Chapter Two Author" },
  ], { pdfLib, bookTitle: "Study book" });

  assert.deepEqual(copied, [[0, 1, 2], [3, 4, 5]]);
  assert.equal(result.count, 2);
  assert.deepEqual(result.fileNames, ["01-Chapter 1.pdf", "02-Chapter 2.pdf"]);
  assert.ok(saved.some(([key, value]) => key === "author" && value === "Chapter One Author"));
  assert.ok(saved.some(([key, value]) => key === "author" && value === "Chapter Two Author"));
  assert.ok(!saved.some(([key, value]) => key === "author" && value === "Original author"));
  assert.ok(saved.some(([key, value]) => key === "title" && value === "Study book — Chapter 2"));
  assert.equal(result.blob.type, "application/zip");
});
