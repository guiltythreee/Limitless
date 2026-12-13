export interface ChapterMarker {
  /** Zero-based page index in the original PDF. */
  p: number;
  title: string;
}

export interface ChapterPageRange {
  title: string;
  /** Zero-based inclusive start page. */
  startPage: number;
  /** Zero-based inclusive end page. */
  endPage: number;
  pageCount: number;
}

export interface PdfLibLike {
  PDFDocument: {
    load(bytes: Uint8Array): Promise<{
      getPageCount(): number;
      getTitle?(): string;
      getAuthor?(): string;
    }>;
    create(): Promise<{
      copyPages(source: unknown, indices: number[]): Promise<unknown[]>;
      addPage(page: unknown): unknown;
      setTitle(value: string): void;
      setAuthor(value: string): void;
      setSubject(value: string): void;
      setCreator(value: string): void;
      setProducer(value: string): void;
      setKeywords(value: string[]): void;
      save(): Promise<Uint8Array>;
    }>;
  };
}

export function safePdfFileName(value: unknown, fallback?: string): string;
export function buildChapterRanges(chapters: readonly ChapterMarker[], pageCount: number, bookTitle?: string): ChapterPageRange[];
export function loadPdfLib(): Promise<PdfLibLike>;
export function createStoredZip(files: readonly { name: string; bytes: ArrayBuffer | Uint8Array }[]): Blob;
export function splitPdfToZip(
  sourceBytes: ArrayBuffer | Uint8Array,
  chapters: readonly ChapterMarker[],
  options?: {
    pdfLib?: PdfLibLike;
    bookTitle?: string;
    author?: string;
    onProgress?: (complete: number, total: number, range: ChapterPageRange) => void;
  },
): Promise<{ blob: Blob; count: number; ranges: ChapterPageRange[]; fileNames: string[] }>;
export function downloadBlob(blob: Blob, fileName: string): void;
