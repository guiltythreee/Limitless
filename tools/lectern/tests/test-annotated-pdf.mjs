import assert from 'node:assert/strict';
import { annotatedRectToPdfRect, buildAnnotatedPdf } from '../annotated-pdf.mjs';

// PDF.js scale-1 viewport transforms for a crop box [20, 30, 620, 830].
// These exercise the same inverse-matrix mapping used by the export writer.
const normalizedRect = { x: 0.1, y: 0.2, w: 0.4, h: 0.03 };
const rotatedViewports = [
  { width: 600, height: 800, transform: [1, 0, 0, -1, -20, 830] },
  { width: 800, height: 600, transform: [0, 1, 1, 0, -30, -20] },
  { width: 600, height: 800, transform: [-1, 0, 0, 1, 620, -30] },
  { width: 800, height: 600, transform: [0, -1, -1, 0, 830, 620] },
];
const expectedRects = [
  { x: 80, y: 646, width: 240, height: 24 },
  { x: 140, y: 110, width: 18, height: 320 },
  { x: 320, y: 190, width: 240, height: 24 },
  { x: 482, y: 430, width: 18, height: 320 },
];
for (let index = 0; index < rotatedViewports.length; index++) {
  assert.deepEqual(annotatedRectToPdfRect(rotatedViewports[index], normalizedRect), expectedRects[index],
    `rotation ${index * 90} with non-zero crop-box origin`);
}
assert.deepEqual(annotatedRectToPdfRect(rotatedViewports[0], { x: -0.1, y: 0.2, w: 0.3, h: 0.03 }),
  { x: 20, y: 646, width: 120, height: 24 }, 'rectangles are clipped to the visible page bounds');
assert.throws(() => annotatedRectToPdfRect({ width: 600, height: 800, transform: [0, 0, 0, 0, 0, 0] }, normalizedRect),
  /unsupported coordinate transform/, 'singular viewport transforms are rejected');

const calls = [];
const pages = [{ drawRectangle: options => calls.push(['rect', options]), drawText: (text, options) => calls.push(['text', text, options]) }];
const font = { widthOfTextAtSize: (text, size) => text.length * size * 0.5 };
const pdfLib = {
  PDFDocument: { load: async bytes => {
    assert.deepEqual([...bytes], [37, 80, 68, 70]);
    return { getPages: () => pages, embedFont: async () => font, setSubject: value => calls.push(['subject', value]), save: async () => new Uint8Array([9, 8, 7]) };
  } },
  StandardFonts: { Helvetica: 'Helvetica' },
  rgb: (r, g, b) => ({ r, g, b }),
};
const viewport = { width: 600, height: 800, transform: [1, 0, 0, -1, 0, 800] };
const sourceBytes = new Uint8Array([37, 80, 68, 70]);
const originalBytes = [...sourceBytes];
const result = await buildAnnotatedPdf({
  sourceBytes,
  pageViewports: [viewport], pdfLib,
  annotations: [
    { kind: 'highlight', page: 1, color: 'yellow', rects: [{ x: 0.1, y: 0.2, w: 0.3, h: 0.05 }] },
    { kind: 'note', page: 1, color: 'blue', x: 0.2, y: 0.3, w: 0.3, h: 0.2, text: 'A saved note with enough words to wrap across multiple lines — including a Unicode dash.\nA second line\twith tabs.' },
    { kind: 'marker', page: 1, x: 0.5, y: 0.5 },
    { kind: 'note', page: 3, x: 0, y: 0, w: 0.2, h: 0.2, text: 'Wrong page' },
  ],
});
assert.deepEqual([...result], [9, 8, 7]);
await assert.rejects(() => buildAnnotatedPdf({
  sourceBytes, annotations: [], pageViewports: [viewport, viewport], pdfLib,
}), /PDF page layout changed/, 'a changed page count is rejected before exporting');
assert.equal(calls.filter(call => call[0] === 'rect').length, 2, 'highlight and note overlays are drawn');
assert.ok(calls.filter(call => call[0] === 'text').length >= 2, 'long note text is wrapped across lines');
assert.ok(calls.filter(call => call[0] === 'text').some(call => call[1].includes('?')), 'unsupported WinAnsi characters are replaced safely');
assert.ok(calls.filter(call => call[0] === 'text').every(call => !call[1].includes('\n') && !call[1].includes('\t')), 'line breaks and tabs are normalized before drawing');
assert.deepEqual([...sourceBytes], originalBytes, 'the original PDF bytes are not modified');
assert.equal(calls.find(call => call[0] === 'rect')[1].x, 60);
assert.equal(calls.find(call => call[0] === 'rect')[1].y, 600);
assert.equal(calls.some(call => call[0] === 'subject'), true);
console.log('annotated PDF export: all tests passed');
