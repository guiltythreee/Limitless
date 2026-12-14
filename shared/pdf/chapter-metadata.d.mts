export interface DoiChapterRecord {
  title: string;
  pages: string;
  doi?: string;
  author?: string;
}
export interface DoiChapterMetadata {
  provider: "Crossref" | "Thoth";
  doi: string;
  bookTitle: string;
  chapters: DoiChapterRecord[];
}
export function normalizeDoi(value: unknown): string;
export function parseChapterPageInterval(value: unknown): { first: string; last: string } | null;
export function fetchDoiChapterMetadata(
  value: unknown,
  options?: { fetchImpl?: typeof fetch },
): Promise<DoiChapterMetadata>;
export function mapChapterMetadataToMarkers(
  chapters: readonly DoiChapterRecord[],
  pageLabels: readonly string[] | null | undefined,
  pageCount: number,
): { p: number; title: string; author?: string }[];
