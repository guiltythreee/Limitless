import assert from 'node:assert/strict';
import { highlightRectToPdfRect, createHighlightedPdf } from '../highlighted-pdf.mjs';
const rect = { x: 0.1, y: 0.2, w: 0.4, h: 0.03 };
assert.deepEqual(highlightRectToPdfRect(rect, 600, 800, 0), { x: 60, y: 616, width: 240, height: 24 });
assert.deepEqual(highlightRectToPdfRect(rect, 800, 600, 90), { x: 160, y: 60, width: 24, height: 240 });
assert.deepEqual(highlightRectToPdfRect(rect, 600, 800, 180), { x: 300, y: 160, width: 240, height: 24 });
assert.deepEqual(highlightRectToPdfRect(rect, 800, 600, 270), { x: 616, y: 300, width: 24, height: 240 });
assert.equal(highlightRectToPdfRect({ x: 1.1, y: 0, w: 0.2, h: 0.1 }, 600, 800), null);
assert.equal(highlightRectToPdfRect({ x: 0, y: 0, w: 0, h: 0.1 }, 600, 800), null);
assert.deepEqual(highlightRectToPdfRect(rect, 600, 800, 0, 20, 30), { x: 80, y: 646, width: 240, height: 24 });
assert.throws(() => highlightRectToPdfRect(rect, 600, 800, 45), /unsupported rotation/);
const calls = [];
const pages = [
  { getWidth: () => 600, getHeight: () => 800, getRotation: () => ({ angle: 0 }), drawRectangle: value => calls.push({ page: 1, ...value }) },
  { getWidth: () => 800, getHeight: () => 600, getRotation: () => ({ angle: 90 }), drawRectangle: value => calls.push({ page: 2, ...value }) },
];
const pdfLib = {
  rgb: (r, g, b) => ({ r, g, b }),
  PDFDocument: { load: async bytes => {
    assert.deepEqual([...bytes], [37, 80, 68, 70]);
    return { getPages: () => pages, save: async () => new Uint8Array([37, 80, 68, 70, 45, 72, 76]) };
  } },
};
const annotations = [
  { kind: 'highlight', page: 1, color: 'green', rects: [rect] },
  { kind: 'highlight', page: 2, color: 'yellow', rects: [rect] },
  { kind: 'note', page: 1, rects: [rect] },
  { kind: 'marker', page: 1, rects: [rect] },
];
const result = await createHighlightedPdf(new Uint8Array([37, 80, 68, 70]), annotations, { pdfLib });
assert.equal(result.count, 2);
assert.deepEqual(result.pages, [1, 2]);
assert.equal(calls.length, 2);
assert.deepEqual({ x: calls[1].x, y: calls[1].y, width: calls[1].width, height: calls[1].height }, { x: 160, y: 60, width: 24, height: 240 });
assert.equal(calls[0].opacity, 0.38);
assert.equal(calls[0].borderWidth, 0);
assert.equal(result.blob.type, 'application/pdf');
assert.match(new TextDecoder().decode(await result.blob.arrayBuffer()), /^%PDF-HL/);
console.log('highlighted PDF export: all tests passed');
