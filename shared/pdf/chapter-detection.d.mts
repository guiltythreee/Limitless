export interface PdfDetectionLine {
  readonly text: string;
  readonly y: number;
  readonly size?: number;
}
export interface PdfDetectionPage {
  readonly height?: number;
  readonly lines?: readonly PdfDetectionLine[];
}
export interface PdfChapterMarker {
  readonly p: number;
  readonly title: string;
}
export function detectChapterStarts(
  pages: readonly PdfDetectionPage[],
  outline?: readonly PdfChapterMarker[],
): PdfChapterMarker[];
