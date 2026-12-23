import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { readPdf, readPdfPageLabels, PdfDocumentLike, PdfJsAdapter } from "./pdf-importer";
import { extractLines } from "./pdf-domain";

function item(str: string, x: number, y: number, width: number, size = 10) {
  return { str, width, transform: [size, 0, 0, size, x, y], fontName: "F1" };
}

function adapterFor(pages: ReturnType<typeof pageFixture>[], overrides: Partial<PdfDocumentLike> = {}) {
  let destroyed = false;
  const document: PdfDocumentLike = {
    numPages: pages.length,
    fingerprints: ["pdf-fingerprint-123"],
    async getPage(pageNumber) {
      const fixture = pages[pageNumber - 1];
      return {
        getViewport: () => ({ width: 612, height: 792 }),
        getTextContent: async () => ({ items: fixture.items }),
      };
    },
    async getMetadata() { return { info: { Title: "Sample PDF" } }; },
    async destroy() { destroyed = true; },
    ...overrides,
  };
  const adapter: PdfJsAdapter = {
    getDocument: () => ({ promise: Promise.resolve(document) }),
  };
  return { adapter, wasDestroyed: () => destroyed };
}

function pageFixture(items: ReturnType<typeof item>[]) {
  return { items };
}

test("reads embedded page labels without requiring text extraction", async () => {
  let destroyed = false;
  const adapter: PdfJsAdapter = {
    getDocument: () => ({
      promise: Promise.resolve({
        numPages: 3,
        async getPageLabels() { return ["i", "ii", "1"]; },
        async destroy() { destroyed = true; },
      } as unknown as PdfDocumentLike),
    }),
  };
  assert.deepEqual(await readPdfPageLabels(new Uint8Array([1, 2, 3]), adapter), ["i", "ii", "1"]);
  assert.equal(destroyed, true);
});

test("returns null when PDF page labels are absent or incomplete", async () => {
  const adapter: PdfJsAdapter = {
    getDocument: () => ({
      promise: Promise.resolve({
        numPages: 2,
        async getPageLabels() { return ["1"]; },
        async destroy() {},
      } as unknown as PdfDocumentLike),
    }),
  };
  assert.equal(await readPdfPageLabels(new Uint8Array([1]), adapter), null);
});

test("reads PDF pages into sections and extracts metadata and chapter headings", async () => {
  const fake = adapterFor([
    pageFixture([item("CHAPTER 1", 40, 720, 90, 18), item("First chapter text.", 40, 690, 110)]),
    pageFixture([item("CHAPTER 2", 40, 720, 90, 18), item("Second chapter text.", 40, 690, 120)]),
  ]);
  const result = await readPdf(new Uint8Array([1, 2, 3]), fake.adapter);
  assert.equal(result.title, "Sample PDF");
  assert.equal(result.fingerprint, "pdf-fingerprint-123");
  assert.equal(result.pages.length, 2);
  assert.deepEqual(result.pages[0].map((block) => [block.t, block.text]), [
    ["h", "CHAPTER 1"], ["p", "First chapter text."],
  ]);
  assert.deepEqual(result.chapters.map((chapter) => [chapter.p, chapter.title]), [
    [0, "Chapter 1: First chapter text."], [1, "Chapter 2: Second chapter text."],
  ]);
  assert.equal(fake.wasDestroyed(), true);
});

test("uses PDF bookmark destinations for chapter starts before text heading heuristics", async () => {
  const fake = adapterFor([
    pageFixture([item("ordinary opening text", 40, 720, 120)]),
    pageFixture([item("ordinary middle text", 40, 720, 120)]),
  ], {
    async getOutline() {
      return [
        { title: "Chapter One: Introduction", dest: [{ num: 1, gen: 0 }], items: [] },
        { title: "Chapter Two: Methods", dest: [{ num: 0, gen: 0 }], items: [] },
        { title: "Repeated bookmark", dest: [{ num: 0, gen: 0 }], items: [] },
      ];
    },
    async getPageIndex(reference: unknown) {
      return (reference as { num: number }).num;
    },
  });
  const result = await readPdf(new Uint8Array([1, 2, 3]), fake.adapter);
  assert.deepEqual(result.chapters.map((chapter) => [chapter.p, chapter.title]), [
    [0, "Chapter Two: Methods"],
    [1, "Chapter One: Introduction"],
  ]);
  assert.equal(fake.wasDestroyed(), true);
});

test("returns a friendly empty-text error for scanned or blank PDFs", async () => {
  const fake = adapterFor([pageFixture([])]);
  await assert.rejects(readPdf(new Uint8Array([1]), fake.adapter),
    (error: { pdfEmpty?: boolean }) => error.pdfEmpty === true);
  assert.equal(fake.wasDestroyed(), true);
});


function minimalPdf(text: string): Uint8Array {
  const stream = "BT /F1 12 Tf 72 700 Td (" + text.replace(/([\\()])/g, "\\$1") + ") Tj ET";
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
    null,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];
  let source = "%PDF-1.4\n";
  const offsets: number[] = [];
  objects.forEach((object, index) => {
    offsets[index] = source.length;
    source += index === 3
      ? "4 0 obj\n<< /Length " + stream.length + " >>\nstream\n" + stream + "\nendstream\nendobj\n"
      : (index + 1) + " 0 obj\n" + object + "\nendobj\n";
  });
  const xref = source.length;
  source += "xref\n0 6\n0000000000 65535 f \n";
  offsets.forEach((offset) => { source += String(offset).padStart(10, "0") + " 00000 n \n"; });
  source += "trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF\n";
  return new TextEncoder().encode(source);
}

test("the default PDF.js runtime can read a real local PDF byte stream", async () => {
  const result = await readPdf(minimalPdf("Hello from the PDF world."));
  assert.equal(result.pages.length, 1);
  assert.ok(result.pages[0].some((block) => block.text.includes("Hello from the PDF world.")));
  assert.ok(result.fingerprint.length > 0);
});

function brokenPdf(text: string): Uint8Array {
  const stream = "BT /F1 12 Tf 72 700 Td (" + text.replace(/([\\()])/g, "\\$1") + ") Tj ET";
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R 6 0 R] /Count 2 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
    null,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 99 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
  ];
  let source = "%PDF-1.4\n";
  const offsets: number[] = [];
  objects.forEach((object, index) => {
    offsets[index] = source.length;
    source += index === 3
      ? "4 0 obj\n<< /Length " + stream.length + " >>\nstream\n" + stream + "\nendstream\nendobj\n"
      : (index + 1) + " 0 obj\n" + object + "\nendobj\n";
  });
  const xref = source.length;
  source += "xref\n0 7\n0000000000 65535 f \n";
  offsets.forEach((offset) => { source += String(offset).padStart(10, "0") + " 00000 n \n"; });
  source += "trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF\n";
  return new TextEncoder().encode(source);
}

test("keeps a damaged PDF page as an empty slot instead of rejecting the whole book", async () => {
  const result = await readPdf(brokenPdf("Readable first page."));
  assert.equal(result.pages.length, 2);
  assert.ok(result.pages[0].some((block) => block.text.includes("Readable first page.")));
  assert.deepEqual(result.pages[1], []);
});

test("normalizes parser failures into an invalid-PDF error", async () => {
  const adapter: PdfJsAdapter = {
    getDocument: () => ({ promise: Promise.reject(new Error("broken xref")) }),
  };
  await assert.rejects(readPdf(new Uint8Array([0]), adapter),
    (error: { pdfInvalid?: boolean; message?: string }) =>
      error.pdfInvalid === true && /not a valid PDF/.test(error.message ?? ""));
});

function assertValidCorpusChapterMap(result: Awaited<ReturnType<typeof readPdf>>, fixture: string) {
  assert.ok(result.pages.length > 1, fixture + " should contain multiple physical PDF pages");
  assert.ok(result.pages.some((page) => page.some((block) => block.text.trim())),
    fixture + " should expose readable text when import succeeds");
  let previous = -1;
  for (const chapter of result.chapters) {
    assert.ok(Number.isInteger(chapter.p) && chapter.p >= 0 && chapter.p < result.pages.length,
      fixture + " chapter page must be a valid zero-based physical page index");
    assert.ok(chapter.p > previous, fixture + " chapter starts must be unique and strictly increasing");
    assert.ok(chapter.title.trim(), fixture + " chapter titles must not be empty");
    previous = chapter.p;
  }
  console.log("PDF corpus audit " + JSON.stringify({
    fixture,
    physicalPages: result.pages.length,
    readableTextPages: result.pages.filter((page) => page.some((block) => block.text.trim())).length,
    chapterStarts: result.chapters.map(({ p, title }) => ({ pdfPage: p + 1, title })),
  }));
}

test("imports the tracked WO200 lecture-notes PDF without invalid chapter page markers", async () => {
  const bytes = new Uint8Array(await readFile(new URL(
    "../../../../../metallurgy/data/wo200/resources/wo200-notes-parts-0-6.pdf",
    import.meta.url,
  )));
  const result = await readPdf(bytes);
  assertValidCorpusChapterMap(result, "wo200-notes-parts-0-6.pdf");
});

test("handles the tracked WO200 past-paper scan as readable text or an explicit image-only PDF", async () => {
  const bytes = new Uint8Array(await readFile(new URL(
    "../../../../../metallurgy/data/wo200/resources/wo200-past-papers-scan.pdf",
    import.meta.url,
  )));
  let result: Awaited<ReturnType<typeof readPdf>>;
  try {
    result = await readPdf(bytes);
  } catch (error) {
    assert.equal((error as { pdfEmpty?: boolean }).pdfEmpty, true,
      "the scan may be image-only, but parser corruption must not be misclassified as an empty scan");
    console.log("PDF corpus audit " + JSON.stringify({
      fixture: "wo200-past-papers-scan.pdf",
      outcome: "explicit-image-only",
    }));
    return;
  }
  console.log("PDF page structure " + JSON.stringify(result.pages.map((blocks, index) => ({
    pdfPage: index + 1,
    headingBlocks: blocks.filter((block) => block.t === "h").map((block) => block.text),
    textExcerpt: blocks.map((block) => block.text).join(" ").slice(0, 900),
  }))));
  assertValidCorpusChapterMap(result, "wo200-past-papers-scan.pdf");
});



for (const fixture of [
  "wo200-test1-bottom-up-guide.pdf",
  "wo200-test1-model-answers.pdf",
]) {
  test(`audits the tracked ${fixture} through the canonical PDF importer`, async () => {
    const bytes = new Uint8Array(await readFile(new URL(
      `../../../../../metallurgy/data/wo200/resources/${fixture}`,
      import.meta.url,
    )));
    const result = await readPdf(bytes);
    console.log("PDF page structure " + JSON.stringify(result.pages.map((blocks, index) => ({
      pdfPage: index + 1,
      headingBlocks: blocks.filter((block) => block.t === "h").map((block) => block.text),
      textExcerpt: blocks.map((block) => block.text).join(" ").slice(0, 600),
    }))));
    assertValidCorpusChapterMap(result, fixture);
  });
}


test("diagnoses real WO200 Part-heading text positions before detector tuning", async () => {
  const bytes = new Uint8Array(await readFile(new URL(
    "../../../../../metallurgy/data/wo200/resources/wo200-test1-bottom-up-guide.pdf",
    import.meta.url,
  )));
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "../../../node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs",
    import.meta.url,
  ).toString();
  const document = await pdfjs.getDocument({
    data: bytes,
    isEvalSupported: false,
    useWorkerFetch: false,
    disableAutoFetch: true,
    stopAtErrors: false,
  }).promise;
  try {
    const inspected = [];
    for (const pageNumber of [1, 3, 6]) {
      const page = await document.getPage(pageNumber);
      const viewport = page.getViewport({ scale: 1 });
      const content = await page.getTextContent();
      const lines = extractLines(content.items as never[], viewport.width);
      inspected.push({
        pdfPage: pageNumber,
        pageHeight: viewport.height,
        partLines: lines
          .filter((line) => /part\\s+[012]\\b/i.test(line.text))
          .map((line) => ({
            text: line.text,
            y: Number(line.y.toFixed(1)),
            topRatio: Number((line.y / viewport.height).toFixed(3)),
            size: Number(line.size.toFixed(1)),
          })),
      });
    }
    console.log("PDF heading geometry " + JSON.stringify(inspected));
  } finally {
    await document.destroy();
  }
});
