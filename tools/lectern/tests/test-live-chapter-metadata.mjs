/**
 * Live integration check for a real DOI-indexed publisher PDF.
 *
 * Run after installing the Bookkeys workspace dependencies:
 *   node tools/lectern/tests/test-live-chapter-metadata.mjs 10.11647/obp.0001 /path/to/book.pdf
 *
 * The PDF is read locally. Only the DOI is sent to Crossref/Thoth.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import * as pdfjs from "../../typing-next-source/node_modules/pdfjs-dist/legacy/build/pdf.mjs";
import { readPdfPages } from "../pdf-read.mjs";
import { buildChapterRanges } from "../../../shared/pdf/chapter-splitter.mjs";
import {
  fetchDoiChapterMetadata,
  mapChapterMetadataToMarkers,
} from "../../../shared/pdf/chapter-metadata.mjs";

const [doi, pdfPath] = process.argv.slice(2);
if (!doi || !pdfPath) {
  throw new Error(
    "Usage: node tools/lectern/tests/test-live-chapter-metadata.mjs <book-doi> <local-pdf-path>"
  );
}

const bytes = await readFile(resolve(pdfPath));
assert.ok(bytes.length > 5, "The source PDF is empty.");
assert.equal(bytes.subarray(0, 5).toString("ascii"), "%PDF-", "The supplied file is not a PDF.");

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "../../typing-next-source/node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs",
  import.meta.url,
).href;

const metadata = await fetchDoiChapterMetadata(doi);
assert.ok(metadata.chapters.length > 0, "The DOI has no publisher-deposited chapter records.");

const parsed = await readPdfPages(bytes, pdfjs);
assert.ok(parsed.pages.length > 0, "The PDF contains no readable pages.");

const markers = mapChapterMetadataToMarkers(
  metadata.chapters,
  parsed.pageLabels,
  parsed.pages.length,
);
const ranges = buildChapterRanges(markers, parsed.pages.length, metadata.bookTitle);

let nextPage = 0;
for (const range of ranges) {
  assert.equal(range.startPage, nextPage, "Chapter ranges must be contiguous and non-overlapping.");
  assert.ok(range.endPage >= range.startPage, "A mapped chapter range must contain at least one page.");
  nextPage = range.endPage + 1;
}
assert.equal(nextPage, parsed.pages.length, "Every physical PDF page must belong to exactly one output range.");

const expectedAuthors = new Set(metadata.chapters.map(chapter => chapter.author).filter(Boolean));
const mappedAuthors = new Set(markers.map(marker => marker.author).filter(Boolean));
for (const author of expectedAuthors) {
  assert.ok(mappedAuthors.has(author), "Chapter author was lost while mapping: " + author);
}

console.log(JSON.stringify({
  provider: metadata.provider,
  doi: metadata.doi,
  bookTitle: metadata.bookTitle,
  pdfPages: parsed.pages.length,
  embeddedPageLabels: Boolean(parsed.pageLabels),
  publisherChapters: metadata.chapters.length,
  mappedRanges: ranges.length,
  chapterAuthorRecords: expectedAuthors.size,
  authorsRetained: [...mappedAuthors],
}, null, 2));
