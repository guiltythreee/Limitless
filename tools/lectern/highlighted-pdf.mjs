import { COLOR_HEX } from './annotations.mjs';
import { loadPdfLib } from '../../shared/pdf/chapter-splitter.mjs';

const asBytes = value => {
  if (value instanceof Uint8Array) return value;
  if (value instanceof ArrayBuffer) return new Uint8Array(value);
  if (ArrayBuffer.isView(value)) return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
  throw new TypeError('The source PDF must be an ArrayBuffer or Uint8Array.');
};
function clippedRect(rect) {
  if (!rect || ![rect.x, rect.y, rect.w, rect.h].every(Number.isFinite) || rect.w <= 0 || rect.h <= 0) return null;
  const left = Math.max(0, rect.x), top = Math.max(0, rect.y);
  const right = Math.min(1, rect.x + rect.w), bottom = Math.min(1, rect.y + rect.h);
  return right > left && bottom > top ? { x: left, y: top, w: right - left, h: bottom - top } : null;
}

/** Convert top-left normalized PDF.js viewport geometry into PDF user-space geometry. */
export function highlightRectToPdfRect(rect, pageWidth, pageHeight, rotation = 0, originX = 0, originY = 0) {
  const r = clippedRect(rect);
  if (!r || !Number.isFinite(pageWidth) || !Number.isFinite(pageHeight) || pageWidth <= 0 || pageHeight <= 0) return null;
  const angle = ((Number(rotation) % 360) + 360) % 360;
  if (angle === 0) return { x: originX + r.x * pageWidth, y: originY + (1 - r.y - r.h) * pageHeight, width: r.w * pageWidth, height: r.h * pageHeight };
  if (angle === 90) return { x: originX + r.y * pageWidth, y: originY + r.x * pageHeight, width: r.h * pageWidth, height: r.w * pageHeight };
  if (angle === 180) return { x: originX + (1 - r.x - r.w) * pageWidth, y: originY + r.y * pageHeight, width: r.w * pageWidth, height: r.h * pageHeight };
  if (angle === 270) return { x: originX + (1 - r.y - r.h) * pageWidth, y: originY + (1 - r.x - r.w) * pageHeight, width: r.h * pageWidth, height: r.w * pageHeight };
  throw new RangeError('This PDF page uses an unsupported rotation. Only 0, 90, 180 and 270 degrees can be exported.');
}
function pdfColor(pdfLib, name) {
  const hex = COLOR_HEX[name] || COLOR_HEX.yellow;
  return pdfLib.rgb(parseInt(hex.slice(1, 3), 16) / 255, parseInt(hex.slice(3, 5), 16) / 255, parseInt(hex.slice(5, 7), 16) / 255);
}

export async function createHighlightedPdf(sourceBytes, annotations, options = {}) {
  const pdfLib = options.pdfLib || await loadPdfLib();
  if (!pdfLib?.PDFDocument || typeof pdfLib.rgb !== 'function') {
    throw new Error('The PDF export library is unavailable. Connect to the internet and try again; your book remains on this device.');
  }
  const document = await pdfLib.PDFDocument.load(asBytes(sourceBytes).slice());
  const pages = document.getPages();
  let count = 0;
  const usedPages = new Set();
  for (const annotation of Array.isArray(annotations) ? annotations : []) {
    if (!annotation || annotation.kind !== 'highlight' || !Number.isInteger(annotation.page)) continue;
    const page = pages[annotation.page - 1];
    if (!page) continue;
    const rotation = page.getRotation?.().angle ?? 0;
    const crop = page.getCropBox?.() || { x: 0, y: 0, width: page.getWidth(), height: page.getHeight() };
    const color = pdfColor(pdfLib, annotation.color);
    for (const rect of Array.isArray(annotation.rects) ? annotation.rects : []) {
      const position = highlightRectToPdfRect(rect, crop.width, crop.height, rotation, crop.x, crop.y);
      if (!position) continue;
      page.drawRectangle({ ...position, color, opacity: 0.38, borderWidth: 0 });
      count++;
      usedPages.add(annotation.page);
    }
  }
  if (!count) throw new Error('No usable saved highlight positions were found in this book. Your original PDF was not changed.');
  const bytes = await document.save();
  return { blob: new Blob([bytes], { type: 'application/pdf' }), count, pages: [...usedPages].sort((a, b) => a - b) };
}
