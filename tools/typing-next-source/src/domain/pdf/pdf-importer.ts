import { detectChapterStarts } from "../../../../../shared/pdf/chapter-detection.mjs";
import {
  PdfBlock, PdfChapter, PdfTextItem, blocksFromLines, evenChapters,
  extractLines, median, tidyChapters,
} from "./pdf-domain";

export interface PdfPageLike {
  getViewport(options: { scale: number }): { width: number; height: number };
  getTextContent(): Promise<{ items: readonly unknown[] }>;
}

export interface PdfOutlineItemLike {
  readonly title?: string;
  readonly dest?: string | readonly unknown[] | null;
  readonly items?: readonly PdfOutlineItemLike[];
}

export interface PdfDocumentLike {
  readonly numPages: number;
  readonly fingerprints?: readonly string[];
  getPage(pageNumber: number): Promise<PdfPageLike>;
  getMetadata?(): Promise<{ info?: { Title?: string } }>;
  getPageLabels?(): Promise<readonly string[] | null>;
  getOutline?(): Promise<readonly PdfOutlineItemLike[] | null>;
  getDestination?(name: string): Promise<readonly unknown[] | null>;
  getPageIndex?(reference: unknown): Promise<number>;
  destroy?(): Promise<void> | void;
}

export interface PdfJsAdapter {
  getDocument(options: Record<string, unknown>): { promise: Promise<PdfDocumentLike> };
  GlobalWorkerOptions?: { workerSrc: string };
}

export interface PdfImportResult {
  readonly title: string;
  readonly fingerprint: string;
  readonly pages: PdfBlock[][];
  readonly chapters: PdfChapter[];
}

function pdfError(message: string, flag: "pdfInvalid" | "pdfEmpty"): Error {
  return Object.assign(new Error(message), { [flag]: true });
}

async function readPdfOutline(document: PdfDocumentLike): Promise<PdfChapter[]> {
  if (!document.getOutline || !document.getPageIndex) return [];
  try {
    const tree = await document.getOutline();
    if (!tree?.length) return [];
    const level = tree.length === 1 && (tree[0].items?.length ?? 0) > 1
      ? tree[0].items ?? []
      : tree;
    const chapters: PdfChapter[] = [];
    const seen = new Set<number>();
    for (const item of level) {
      try {
        let destination = item.dest;
        if (typeof destination === "string") {
          if (!document.getDestination) continue;
          destination = await document.getDestination(destination);
        }
        if (!Array.isArray(destination) || !destination[0]) continue;
        const page = await document.getPageIndex(destination[0]);
        const title = String(item.title ?? "").replace(/\s+/g, " ").trim();
        if (!title || !Number.isInteger(page) || page < 0 || page >= document.numPages || seen.has(page)) continue;
        seen.add(page);
        chapters.push({ p: page, title });
      } catch {
        // A malformed bookmark must not prevent the other outline entries from being read.
      }
    }
    return chapters.sort((a, b) => a.p - b.p);
  } catch {
    return [];
  }
}

async function defaultPdfJs(): Promise<PdfJsAdapter> {
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "../../../node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs",
    import.meta.url,
  ).toString();
  return pdfjs as unknown as PdfJsAdapter;
}

/** Read embedded PDF page labels without extracting the book's text. */
export async function readPdfPageLabels(
  input: ArrayBuffer | Uint8Array,
  adapter?: PdfJsAdapter,
): Promise<string[] | null> {
  const bytes = input instanceof Uint8Array ? new Uint8Array(input) : new Uint8Array(input);
  let document: PdfDocumentLike | null = null;
  try {
    const pdfjs = adapter ?? await defaultPdfJs();
    document = await pdfjs.getDocument({
      data: bytes,
      isEvalSupported: false,
      useWorkerFetch: false,
      disableAutoFetch: true,
      stopAtErrors: false,
    }).promise;
    const labels = await document.getPageLabels?.();
    if (!Array.isArray(labels) || labels.length !== document.numPages ||
        labels.some((label) => typeof label !== "string" || !label.trim())) return null;
    return [...labels];
  } finally {
    try { await document?.destroy?.(); } catch { /* release best-effort */ }
  }
}

/** Extracts local PDF text into one typing section per original PDF page. */
export async function readPdf(
  input: ArrayBuffer | Uint8Array,
  adapter?: PdfJsAdapter,
): Promise<PdfImportResult> {
  const bytes = input instanceof Uint8Array ? new Uint8Array(input) : new Uint8Array(input);
  let document: PdfDocumentLike | null = null;
  try {
    const pdfjs = adapter ?? await defaultPdfJs();
    document = await pdfjs.getDocument({
      data: bytes,
      isEvalSupported: false,
      useWorkerFetch: false,
      disableAutoFetch: true,
      stopAtErrors: false,
    }).promise;

    const pages: PdfBlock[][] = [];
    const detectionPages: { height: number; lines: ReturnType<typeof extractLines> }[] = [];
    for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber++) {
      try {
        const page = await document.getPage(pageNumber);
        const viewport = page.getViewport({ scale: 1 });
        const content = await page.getTextContent();
        const items = content.items.filter((item): item is PdfTextItem =>
          typeof item === "object" && item !== null && typeof (item as PdfTextItem).str === "string",
        );
        const lines = extractLines(items, viewport.width);
        const medianSize = median(lines.map((line) => line.size));
        pages.push(blocksFromLines(lines, medianSize, viewport.height));
        detectionPages.push({ height: viewport.height, lines });
      } catch {
        // Preserve the original page slot. The reader records it as empty so
        // a damaged page cannot strand navigation or book completion.
        pages.push([]);
        detectionPages.push({ height: 800, lines: [] });
      }
    }

    if (!pages.some((page) => page.some((block) => block.text))) {
      throw pdfError("This PDF contains no readable text.", "pdfEmpty");
    }

    let title = "";
    try { title = (await document.getMetadata?.())?.info?.Title?.trim() ?? ""; } catch { /* metadata is optional */ }
    const outlineChapters = await readPdfOutline(document);
    const detectedChapters = detectChapterStarts(detectionPages, outlineChapters);
    return {
      title: title || "Untitled PDF",
      fingerprint: document.fingerprints?.[0] || fallbackFingerprint(bytes),
      pages,
      chapters: tidyChapters(detectedChapters.length ? detectedChapters : evenChapters(pages.length), pages.length),
    };
  } catch (error) {
    if (typeof error === "object" && error !== null &&
      ((error as Record<string, unknown>).pdfInvalid === true ||
       (error as Record<string, unknown>).pdfEmpty === true)) throw error;
    throw pdfError("This is not a valid PDF file, or it is damaged.", "pdfInvalid");
  } finally {
    try { await document?.destroy?.(); } catch { /* release best-effort */ }
  }
}

function fallbackFingerprint(bytes: Uint8Array): string {
  let a = 0x811c9dc5;
  let b = 0x9e3779b9;
  for (const byte of bytes) {
    a = Math.imul(a ^ byte, 0x01000193) >>> 0;
    b = Math.imul(b ^ byte, 0x01000193) >>> 0;
  }
  return a.toString(16).padStart(8, "0") + b.toString(16).padStart(8, "0");
}
