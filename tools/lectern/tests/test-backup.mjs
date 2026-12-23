/* Backup tests.
   Run from the repository root:
     node tools/lectern/tests/test-backup.mjs
*/
import assert from 'node:assert/strict';
import { buildBackup, readBackup, validateBackupPayloads, MAX_BACKUP_FILE_BYTES, MAX_BACKUP_TOTAL_BYTES } from '../backup.mjs';
import { createNote, createHighlight, createEpubNote } from '../annotations.mjs';

const state = { books: [{ id: 'b1', outline: '# Book\n## Chapter 1\n### Problems\n1-3' }], done: { b1: { 'Chapter 1::Problems::1': 1 } }, reading: { b1: { page: 126, fraction: 0.4 } } };
const note = { ...createNote({ bookId: 'b1', page: 2, x: 0.2, y: 0.3, color: 'blue' }), text: 'remember', problemKey: 'Chapter 1::Problems::1' };
const hl = createHighlight({ bookId: 'b1', page: 1, rects: [{ x: 0.1, y: 0.1, w: 0.3, h: 0.02 }], text: 'line', color: 'green' });

// ---- version 1 (the old format: just state) still imports ----
const v1 = readBackup({ version: 1, books: state.books, done: state.done });
assert.equal(v1.state.books.length, 1);
assert.deepEqual(v1.annotations, []);
assert.deepEqual(v1.fingerprints, {});
assert.deepEqual(v1.attachments, []);
assert.deepEqual(v1.files, [], 'older backups remain compatible without PDF files');
assert.equal(v1.filesIncluded, false, 'legacy backups are identified as lacking PDF payloads');
assert.equal(readBackup({ version: 2, books: state.books, files: [] }).filesIncluded, false,
  'v2 backups without the v3 file contract do not clear local PDFs');
assert.throws(() => readBackup({ version: 3, books: state.books, done: state.done }),
  error => error.code === 'invalid-backup', 'v3 backups must include an explicit PDF payload list');
assert.throws(() => readBackup({ version: 3, books: state.books, done: state.done, files: null }),
  error => error.code === 'invalid-backup', 'v3 backups cannot use null to bypass the PDF payload contract');
assert.equal(readBackup(state).state.books.length, 1, 'a bare state object (no version) imports too');

// ---- round trip ----
const pdf = { bookId: 'b1', name: 'Book.pdf', type: 'application/pdf', format: 'pdf', fingerprint: 'fp-123', dataBase64: 'JVBERi0xLjQ=' };
const built = buildBackup(state, [note, hl], { b1: 'fp-123' }, [], [pdf]);
assert.equal(built.version, 4);
const back = readBackup(JSON.parse(JSON.stringify(built)));
assert.deepEqual(back.state, state);
assert.equal(back.annotations.length, 2);
assert.deepEqual(back.annotations.find(a => a.id === note.id), note, 'the note comes back exactly');
assert.deepEqual(back.fingerprints, { b1: 'fp-123' });
assert.deepEqual(back.files, [pdf], 'the original PDF is preserved byte-for-byte in the backup');
assert.equal(back.filesIncluded, true, 'v4 backups explicitly carry their book-file payload list');

// ---- attachments are only there when passed in ----
assert.deepEqual(built.attachments, []);
const att = { id: 'a1', annotationId: note.id, name: 'x.txt', type: 'text/plain', dataBase64: 'aGVsbG8=' };
const withAtt = readBackup(JSON.parse(JSON.stringify(buildBackup(state, [note], {}, [att]))));
assert.deepEqual(withAtt.attachments, [att]);

// ---- bad data is dropped, good data kept ----
const messy = readBackup({
  version: 3, books: state.books, done: state.done,
  annotations: [{ ...note, kind: 'sticker' }, note, null, 'x', { id: 'n' }],
  fingerprints: { b1: 'fp', b2: 42, '': 'x' },
  attachments: [att, { id: 'a2' }, { ...att, id: 'a3', dataBase64: 5 }, { ...att, id: 'a4', annotationId: 'ghost-note' }],
  files: [pdf, { ...pdf, bookId: 'missing-book' }]
});
assert.equal(messy.annotations.length, 1, 'only the valid annotation stays');
assert.deepEqual(messy.fingerprints, { b1: 'fp' });
assert.deepEqual(messy.attachments.map(a => a.id), ['a1'], 'attachments need a valid shape and a surviving note');
assert.deepEqual(messy.files, [pdf], 'PDFs for unknown books are discarded');
assert.throws(() => readBackup({
  version: 3, books: state.books, done: state.done,
  files: [{ ...pdf, dataBase64: 'not base64!' }]
}), error => error.code === 'invalid-backup', 'a corrupted PDF must reject the backup rather than silently restore a book without its original file');
assert.throws(() => readBackup({
  version: 3, books: state.books, done: state.done,
  files: { ...pdf }
}), error => error.code === 'invalid-backup', 'a malformed PDF file list is rejected');

// ---- annotations of books not in the backup are dropped ----
const orphan = { ...hl, id: 'orphan', bookId: 'unknown-book' };
assert.deepEqual(readBackup({ version: 2, books: state.books, done: {}, annotations: [orphan] }).annotations, []);

// ---- garbage ----
assert.equal(readBackup(null).state.books.length, 0);
assert.equal(readBackup('nope').state.books.length, 0);
assert.throws(() => readBackup({ version: 99, books: 'x' }), error => error.code === 'unsupported-version',
  'unknown future backup versions are rejected rather than treated as legacy');

// ---- bounded binary payload preflight ----
const base64ForBytes = bytes => {
  const remainder = bytes % 3;
  const length = Math.ceil(bytes / 3) * 4;
  const padding = remainder === 1 ? '==' : remainder === 2 ? '=' : '';
  return 'A'.repeat(length - padding.length) + padding;
};
const exactFile = { ...pdf, dataBase64: base64ForBytes(MAX_BACKUP_FILE_BYTES) };
assert.equal(validateBackupPayloads([exactFile], []), MAX_BACKUP_FILE_BYTES,
  'a PDF exactly at the per-file limit is accepted');
assert.throws(() => validateBackupPayloads([{ ...pdf, dataBase64: base64ForBytes(MAX_BACKUP_FILE_BYTES + 1) }], []),
  error => error.code === 'too-large', 'a PDF above the per-file limit is rejected');
assert.throws(() => validateBackupPayloads([
  { ...pdf, dataBase64: base64ForBytes(25 * 1024 * 1024) },
  { ...pdf, bookId: 'b2', dataBase64: base64ForBytes(25 * 1024 * 1024) },
  { ...pdf, bookId: 'b3', dataBase64: base64ForBytes(1) }
], []), error => error.code === 'too-large', 'aggregate PDF bytes are capped');
assert.throws(() => readBackup({
  version: 3, books: state.books, done: state.done,
  files: [{ ...pdf, dataBase64: base64ForBytes(MAX_BACKUP_FILE_BYTES + 1) }]
}), error => error.code === 'too-large', 'oversized valid backup payloads fail closed');
assert.ok(MAX_BACKUP_TOTAL_BYTES > MAX_BACKUP_FILE_BYTES);


{
  const epub = {
    bookId: 'b1', name: 'Book.epub', type: 'application/epub+zip', format: 'epub',
    fingerprint: 'epub-fp', dataBase64: 'UEsDBA=='
  };
  const epubNote = createEpubNote({
    bookId: 'b1', href: 'OEBPS/chapter-one.xhtml', spineIndex: 0,
    cfiRange: 'epubcfi(/6/2!/4/2/1:0,/1:12)', quote: 'a reflowable passage'
  });
  const epubState = { ...state, books: [{ ...state.books[0], format: 'epub' }] };
  const roundTrip = readBackup(JSON.parse(JSON.stringify(buildBackup(epubState, [epubNote], {}, [], [epub]))));
  assert.deepEqual(roundTrip.files, [epub], 'EPUB bytes and format survive backup/restore');
  assert.equal(roundTrip.filesIncluded, true);
  assert.deepEqual(roundTrip.annotations[0].anchor, epubNote.anchor, 'CFI anchors survive the library backup');
  assert.equal(roundTrip.state.books[0].format, 'epub');
  assert.throws(() => readBackup({
    version: 4, books: epubState.books, done: epubState.done,
    files: [{ ...epub, format: 'pdf' }]
  }), error => error.code === 'invalid-backup', 'inconsistent EPUB format metadata is rejected');
  const oldV3 = readBackup({ version: 3, books: state.books, files: [pdf] });
  assert.deepEqual(oldV3.files, [{ ...pdf, format: 'pdf' }], 'existing v3 PDF backups remain importable');
}
console.log('backup: all tests passed');
