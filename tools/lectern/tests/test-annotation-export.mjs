/* Separate Lectern annotation export tests.
   Run from the repository root:
     node tools/lectern/tests/test-annotation-export.mjs
*/
import assert from 'node:assert/strict';
import { createHighlight, createNote, createMarker } from '../annotations.mjs';
import { buildHighlightsExport, buildNotesExport } from '../annotation-export.mjs';

const books = [
  { id: 'b1', outline: '# Probability - Ross\n## Chapter 1\n### Problems\n1-3' },
  { id: 'b2', outline: '# Linear Algebra\n## Chapter 1\n### Exercises\n1-2' },
];
const note = { ...createNote({ bookId: 'b1', page: 7, x: 0.2, y: 0.3, color: 'blue' }), text: 'Conditional probability', problemKey: 'Chapter 1::Problems::2', attachmentIds: ['att-1'] };
const highlight = createHighlight({ bookId: 'b2', page: 3, rects: [{ x: 0.1, y: 0.2, w: 0.4, h: 0.03 }], text: 'A highlighted theorem', color: 'green' });
const marker = createMarker({ bookId: 'b1', page: 4, x: 0.5, y: 0.6, label: 'Review later' });
const attachment = { id: 'att-1', annotationId: note.id, name: 'diagram.png', type: 'image/png', dataBase64: 'aW1hZ2U=' };

const notes = buildNotesExport(books, [note, highlight, marker], [attachment], '2026-12-22T00:00:00.000Z');
assert.equal(notes.format, 'limitless-lectern-annotations');
assert.equal(notes.version, 1);
assert.equal(notes.kind, 'notes');
assert.equal(notes.items.length, 1, 'notes export contains notes only');
assert.equal(notes.items[0].bookTitle, 'Probability - Ross');
assert.equal(notes.items[0].page, 7);
assert.equal(notes.items[0].text, 'Conditional probability');
assert.equal(notes.items[0].anchor, undefined, 'PDF annotation exports retain their existing shape');
assert.deepEqual(notes.items[0].attachmentIds, ['att-1']);
assert.deepEqual(notes.attachments, [attachment], 'note attachments are retained when supplied');
assert.equal(notes.exportedAt, '2026-12-22T00:00:00.000Z');

const highlights = buildHighlightsExport(books, [note, highlight, marker], '2026-12-22T00:00:00.000Z');
assert.equal(highlights.kind, 'highlights');
assert.equal(highlights.items.length, 1, 'highlights export contains highlights only');
assert.equal(highlights.items[0].bookTitle, 'Linear Algebra');
assert.equal(highlights.items[0].text, 'A highlighted theorem');
assert.deepEqual(highlights.items[0].rects, [{ x: 0.1, y: 0.2, w: 0.4, h: 0.03 }]);
assert.deepEqual(highlights.attachments, [], 'highlights export never includes note attachments');

const orphan = { ...note, id: 'orphan', bookId: 'missing' };
assert.equal(buildNotesExport(books, [orphan]).items.length, 0, 'records for unknown books are omitted');
assert.equal(buildNotesExport(books, []).items.length, 0, 'empty exports remain valid');
console.log('annotation export: all tests passed');
