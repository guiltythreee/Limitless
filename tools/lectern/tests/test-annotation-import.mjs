import assert from 'node:assert/strict';
import { createHighlight, createNote } from '../annotations.mjs';
import { buildHighlightsExport, buildNotesExport } from '../annotation-export.mjs';
import { readAnnotationExport } from '../annotation-import.mjs';

const books = [{ id: 'b1', outline: '# Probability\n## Chapter 1\n### Problems\n1-3' }];
const note = { ...createNote({ bookId: 'b1', page: 2, x: 0.2, y: 0.3 }), text: 'Restore this note', attachmentIds: ['att-1'] };
const highlight = createHighlight({ bookId: 'b1', page: 3, rects: [{ x: 0.1, y: 0.2, w: 0.4, h: 0.03 }], text: 'Restore this highlight', color: 'green' });
const attachment = { id: 'att-1', annotationId: note.id, name: 'diagram.png', type: 'image/png', dataBase64: 'aW1hZ2U=' };

const notes = buildNotesExport(books, [note, highlight], [attachment], '2026-12-22T00:00:00.000Z');
const restoredNotes = readAnnotationExport(notes, books, 'notes');
assert.equal(restoredNotes.annotations.length, 1);
assert.equal(restoredNotes.annotations[0].text, 'Restore this note');
assert.deepEqual(restoredNotes.attachments, [attachment]);

const highlights = buildHighlightsExport(books, [note, highlight], '2026-12-22T00:00:00.000Z');
const restoredHighlights = readAnnotationExport(highlights, books, 'highlights');
assert.equal(restoredHighlights.annotations.length, 1);
assert.equal(restoredHighlights.annotations[0].kind, 'highlight');
assert.deepEqual(restoredHighlights.attachments, []);

assert.throws(() => readAnnotationExport(notes, books, 'highlights'), /not a supported/);
assert.throws(() => readAnnotationExport({ ...notes, version: 99 }, books, 'notes'), /not a supported/);
assert.equal(readAnnotationExport(notes, [], 'notes').annotations.length, 0, 'unknown books are never imported');
const malformed = { ...notes, attachments: [{ ...attachment, dataBase64: 'not base64' }, { ...attachment, id: 'too-large', dataBase64: 'A'.repeat(35_000_000) }] };
const rejected = readAnnotationExport(malformed, books, 'notes');
assert.equal(rejected.attachments.length, 0);
assert.equal(rejected.skippedAttachments, 2);
const duplicate = { ...notes, items: [note, note] };
assert.equal(readAnnotationExport(duplicate, books, 'notes').annotations.length, 1);

{
  const epubNote = {
    ...note,
    id: 'epub-note',
    page: 2,
    anchor: { type: 'epub-cfi', cfiRange: 'epubcfi(/6/4!/4/2)', href: 'ch1.xhtml', spineIndex: 1, quote: 'passage' }
  };
  const exported = buildNotesExport(books, [epubNote]);
  const restored = readAnnotationExport(exported, books, 'notes');
  assert.deepEqual(restored.annotations[0].anchor, epubNote.anchor, 'EPUB CFI anchors survive notes export/import');
}
console.log('annotation import: all tests passed');
