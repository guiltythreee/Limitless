// Create a separate annotated PDF copy. The source bytes are never modified.
// pageViewports are PDF.js scale-1 viewport records: { width, height, transform }.

const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

function pdfPoint(viewport, x, y) {
  const [a, b, c, d, e, f] = viewport.transform;
  const determinant = a * d - b * c;
  if (!Number.isFinite(determinant) || Math.abs(determinant) < 1e-9) {
    throw new Error('The PDF page has an unsupported coordinate transform.');
  }
  const px = x - e;
  const py = y - f;
  return {
    x: (d * px - c * py) / determinant,
    y: (-b * px + a * py) / determinant,
  };
}

export function annotatedRectToPdfRect(viewport, rect) {
  const x1 = clamp(Number(rect.x), 0, 1) * viewport.width;
  const y1 = clamp(Number(rect.y), 0, 1) * viewport.height;
  const x2 = clamp(Number(rect.x) + Number(rect.w), 0, 1) * viewport.width;
  const y2 = clamp(Number(rect.y) + Number(rect.h), 0, 1) * viewport.height;
  const points = [pdfPoint(viewport, x1, y1), pdfPoint(viewport, x2, y1),
    pdfPoint(viewport, x1, y2), pdfPoint(viewport, x2, y2)];
  const xs = points.map(point => point.x);
  const ys = points.map(point => point.y);
  const left = Math.min(...xs);
  const bottom = Math.min(...ys);
  return { x: left, y: bottom, width: Math.max(...xs) - left, height: Math.max(...ys) - bottom };
}

function safePdfText(value) {
  // Standard Helvetica is intentionally used to keep this export self-contained.
  // Characters outside WinAnsi are replaced rather than making the entire export fail.
  return String(value ?? '').replace(/[\u0100-\uFFFF]/g, '?').replace(/[\r\n\t]+/g, ' ').trim();
}

function wrappedLines(text, font, size, maxWidth) {
  const words = safePdfText(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    const next = line ? line + ' ' + word : word;
    if (line && font.widthOfTextAtSize(next, size) > maxWidth) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

export async function buildAnnotatedPdf({ sourceBytes, annotations, pageViewports, pdfLib }) {
  if (!pdfLib?.PDFDocument || typeof pdfLib.rgb !== 'function' || !pdfLib.StandardFonts?.Helvetica) {
    throw new Error('The PDF export library is unavailable.');
  }
  if (!(sourceBytes instanceof Uint8Array) && !(sourceBytes instanceof ArrayBuffer)) {
    throw new TypeError('The original PDF data is unavailable.');
  }
  if (!Array.isArray(pageViewports) || !pageViewports.length) {
    throw new Error('The PDF page layout could not be read.');
  }
  const bytes = sourceBytes instanceof Uint8Array ? sourceBytes.slice() : new Uint8Array(sourceBytes).slice();
  const document = await pdfLib.PDFDocument.load(bytes);
  const pages = document.getPages();
  if (pages.length !== pageViewports.length) throw new Error('The PDF page layout changed. Reopen the reader and try again.');
  const font = await document.embedFont(pdfLib.StandardFonts.Helvetica);
  const palette = {
    yellow: [0.96, 0.78, 0.20], green: [0.30, 0.68, 0.32], blue: [0.27, 0.55, 0.82],
    pink: [0.86, 0.40, 0.62], orange: [0.91, 0.52, 0.20], purple: [0.55, 0.42, 0.76],
  };
  for (const item of Array.isArray(annotations) ? annotations : []) {
    if (!item || !Number.isInteger(item.page) || item.page < 1 || item.page > pages.length) continue;
    const page = pages[item.page - 1];
    const viewport = pageViewports[item.page - 1];
    const [red, green, blue] = palette[item.color] || palette.yellow;
    const color = pdfLib.rgb(red, green, blue);
    if (item.kind === 'highlight') {
      const rects = Array.isArray(item.rects) && item.rects.length ? item.rects : [item];
      for (const rect of rects) {
        if (![rect.x, rect.y, rect.w, rect.h].every(Number.isFinite) || rect.w <= 0 || rect.h <= 0) continue;
        page.drawRectangle({ ...annotatedRectToPdfRect(viewport, rect), color, opacity: 0.34, borderWidth: 0 });
      }
    } else if (item.kind === 'note') {
      const box = annotatedRectToPdfRect(viewport, item);
      if (box.width < 8 || box.height < 8) continue;
      page.drawRectangle({ ...box, color, opacity: 0.15, borderColor: color, borderWidth: 0.8, borderOpacity: 0.85 });
      const padding = 5;
      const fontSize = 8;
      const lines = wrappedLines(item.text, font, fontSize, Math.max(12, box.width - padding * 2));
      let y = box.y + box.height - padding - fontSize;
      for (const line of lines) {
        if (y < box.y + padding) break;
        page.drawText(line, { x: box.x + padding, y, size: fontSize, font, color: pdfLib.rgb(0.12, 0.12, 0.12), maxWidth: Math.max(12, box.width - padding * 2) });
        y -= fontSize + 2;
      }
    }
  }
  document.setSubject('Annotated copy exported from Limitless Lectern');
  return document.save({ useObjectStreams: true });
}
