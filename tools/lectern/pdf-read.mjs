// Reads a PDF on this device and returns its text as lines, page by page.
// Line grouping follows Bookkeys (tools/typing-next-source/src/domain/pdf/pdf-domain.ts).
// The pdf.js library is passed in, so this runs in the browser (vendor/pdf.min.mjs) and in Node tests.

const clean = s => String(s).replace(/\s+/g, ' ').trim();

// pdf.js text items -> visual lines, top of the page first.
export function linesFromItems(items, pageWidth) {
  const runs = items
    .filter(item => typeof item.str === 'string' && clean(item.str))
    .map(item => {
      const t = item.transform || [];
      const size = Math.max(1, Math.hypot(t[2] || 0, t[3] || 10));
      const text = clean(item.str);
      const x = Number(t[4] || 0);
      return { text, x, y: Number(t[5] || 0), size, right: x + Math.max(0, Number(item.width ?? text.length * size * 0.5)) };
    })
    .filter(run => run.x >= -pageWidth && run.x <= pageWidth * 2);

  runs.sort((a, b) => b.y - a.y || a.x - b.x);
  const lines = [];
  for (const run of runs) {
    const line = lines.find(c => Math.abs(c.y - run.y) <= Math.max(2, Math.min(c.size, run.size) * 0.35));
    if (!line) { lines.push({ ...run }); continue; }
    const gap = run.x - line.right;
    line.text += (gap > Math.max(1, run.size * 0.12) ? ' ' : '') + run.text;
    line.right = Math.max(line.right, run.right);
    line.size = Math.max(line.size, run.size);
    line.y = (line.y + run.y) / 2;
  }
  return lines
    .map(l => ({ text: clean(l.text), x: l.x, y: l.y, size: l.size }))
    .sort((a, b) => b.y - a.y || a.x - b.x);
}

// A short value that identifies a file by its bytes (used when the PDF carries no id of its own).
function fallbackFingerprint(bytes) {
  let a = 0x811c9dc5;
  let b = 0x9e3779b9;
  for (const byte of bytes) {
    a = Math.imul(a ^ byte, 0x01000193) >>> 0;
    b = Math.imul(b ^ byte, 0x01000193) >>> 0;
  }
  return a.toString(16).padStart(8, '0') + b.toString(16).padStart(8, '0');
}

export async function readPdfOutline(doc) {
  if (typeof doc.getOutline !== 'function') return [];
  try {
    const tree = await doc.getOutline();
    if (!Array.isArray(tree) || !tree.length) return [];

    const geometryCache = new Map();
    async function destinationPosition(pageIndex, mode, args) {
      // Only destinations with a defined vertical anchor can drive in-page
      // active-section tracking. Fit/FitB and FitV/FitBV describe viewport
      // fitting, not a vertical reading position.
      if (!['XYZ', 'FitH', 'FitBH', 'FitR'].includes(mode)) return null;
      try {
        if (!geometryCache.has(pageIndex)) {
          geometryCache.set(pageIndex, (async () => {
            const page = await doc.getPage(pageIndex + 1);
            return { page, viewport: page.getViewport({ scale: 1 }) };
          })());
        }
        const { page, viewport } = await geometryCache.get(pageIndex);
        if (!(viewport.height > 0) || typeof viewport.convertToViewportPoint !== 'function') return null;
        const pageView = Array.isArray(page.view) ? page.view : [0, 0, viewport.width, viewport.height];
        let pointY = 0;
        if (mode === 'XYZ') {
          pointY = viewport.convertToViewportPoint(
            Number.isFinite(args[0]) ? args[0] : pageView[0],
            Number.isFinite(args[1]) ? args[1] : pageView[3]
          )[1];
        } else if (mode === 'FitH' || mode === 'FitBH') {
          pointY = viewport.convertToViewportPoint(pageView[0], Number.isFinite(args[0]) ? args[0] : pageView[3])[1];
        } else if (mode === 'FitR') {
          if (![args[0], args[1], args[2], args[3]].every(Number.isFinite)) return null;
          const first = viewport.convertToViewportPoint(args[0], args[3]);
          const second = viewport.convertToViewportPoint(args[2], args[1]);
          pointY = Math.min(first[1], second[1]);
        }
        return Math.max(0, Math.min(1, pointY / viewport.height));
      } catch {
        return null;
      }
    }

    async function resolvePage(item) {
      try {
        let destination = item?.dest;
        if (typeof destination === 'string') {
          if (typeof doc.getDestination !== 'function') return null;
          destination = await doc.getDestination(destination);
        }
        if (!Array.isArray(destination) || !destination[0] || typeof doc.getPageIndex !== 'function') return null;
        const page = await doc.getPageIndex(destination[0]);
        if (!Number.isInteger(page) || page < 0 || page >= doc.numPages) return null;

        // Keep the explicit destination mode and its nullable numeric operands.
        // The page reference itself is deliberately omitted: it is a PDF.js
        // internal object, not stable or serializable reader state.
        const mode = typeof destination[1] === 'string' ? destination[1] : null;
        const args = mode ? destination.slice(2).map(value =>
          value === null ? null : Number.isFinite(value) ? value : null
        ) : [];
        const position = await destinationPosition(page, mode, args);
        return {
          page,
          ...(mode ? { destination: { mode, args } } : {}),
          ...(Number.isFinite(position) ? { position } : {})
        };
      } catch {
        return null;
      }
    }

    // Preserve the publisher's complete outline hierarchy. A single top-level
    // bookmark with several children may be a genuine chapter, not a wrapper;
    // flattening it here would irreversibly discard that chapter from Contents.
    const level = tree;

    async function readLevel(items) {
      const resolved = [];
      for (const item of items || []) {
        const resolvedPage = await resolvePage(item);
        const title = clean(item?.title || '');
        const children = await readLevel(item.items);
        if (!resolvedPage || !title) {
          // A malformed parent destination must not hide valid child bookmarks.
          resolved.push(...children);
          continue;
        }
        resolved.push({
          p: resolvedPage.page,
          title,
          ...(resolvedPage.destination ? { destination: resolvedPage.destination } : {}),
          ...(Number.isFinite(resolvedPage.position) ? { position: resolvedPage.position } : {}),
          ...(children.length ? { children } : {})
        });
      }
      const seen = new Set();
      return resolved
        .sort((a, b) => a.p - b.p)
        .filter(item => {
          // Distinct headings can legitimately begin on the same PDF page.
          // Collapse only exact repeated page/title entries, not every heading
          // sharing a page destination.
          const key = item.p + "\u0000" + item.title.toLocaleLowerCase();
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });
    }
    return await readLevel(level);
  } catch {
    return [];
  }
}

export async function readPdfPages(data, pdfjs, onProgress = () => {}) {
  const doc = await pdfjs.getDocument({
    // pdf.js may take over the buffer it is given, so it gets its own copy and the caller's stays usable.
    data: new Uint8Array(data).slice(),
    isEvalSupported: false,
    useWorkerFetch: false,
    disableAutoFetch: true,
    stopAtErrors: false
  }).promise;

  try {
    const pages = [];
    for (let n = 1; n <= doc.numPages; n++) {
      onProgress(n, doc.numPages);
      try {
        const page = await doc.getPage(n);
        const viewport = page.getViewport({ scale: 1 });
        const content = await page.getTextContent();
        pages.push({ height: viewport.height, lines: linesFromItems(content.items, viewport.width) });
      } catch {
        pages.push({ height: 800, lines: [] });   // a damaged page must not stop the rest
      }
    }
    let title = '';
    try { title = clean((await doc.getMetadata())?.info?.Title || ''); } catch { /* optional */ }
    const fingerprint = doc.fingerprints?.find(Boolean) || fallbackFingerprint(new Uint8Array(data));
    const outline = await readPdfOutline(doc);
    let pageLabels = null;
    try {
      const labels = await doc.getPageLabels?.();
      if (Array.isArray(labels) && labels.length === doc.numPages &&
          labels.every(label => typeof label === 'string' && label.trim())) pageLabels = [...labels];
    } catch { /* PDF page labels are optional */ }
    return { title, fingerprint, pages, outline, pageLabels };
  } finally {
    try { await doc.destroy(); } catch { /* best effort */ }
  }
}
