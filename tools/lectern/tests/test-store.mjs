/* Storage tests (IndexedDB, run with an in-memory fake).
   Run from the repository root:
     (cd tools/lectern/tests && npm ci) && node tools/lectern/tests/test-store.mjs
*/
import assert from 'node:assert/strict';
import { IDBFactory } from 'fake-indexeddb';
import { openStore, requestStorageHealth, normalizeStorageError } from '../store.mjs';
import { createNote, createMarker, MAX_ATTACHMENT_BYTES } from '../annotations.mjs';
import { MAX_BACKUP_FILE_BYTES, MAX_BACKUP_TOTAL_BYTES } from '../backup.mjs';

const fresh = () => openStore(new IDBFactory());
const bytes = (...v) => new Uint8Array(v).buffer;

// ---- no storage available ----
await assert.rejects(() => openStore(undefined), err => err.code === 'no-storage');

// ---- book files ----
{
  const store = await fresh();
  await store.putFile('b1', { fingerprint: 'fp1', name: 'ross.pdf', data: bytes(1, 2, 3, 4) });
  const file = await store.getFile('b1');
  assert.equal(file.name, 'ross.pdf');
  assert.equal(file.fingerprint, 'fp1');
  await store.putFile('b-epub', { fingerprint: 'epub:fp2', name: 'novel.epub', data: bytes(5, 6), type: 'application/epub+zip', format: 'epub' });
  assert.equal((await store.getFile('b-epub')).format, 'epub', 'file format is stored additively without a schema migration');
  assert.equal((await store.getFile('b-epub')).type, 'application/epub+zip');
  assert.deepEqual([...new Uint8Array(file.data)], [1, 2, 3, 4], 'file bytes survive storage');
  assert.equal(await store.getFile('nope'), undefined);
  assert.equal(await store.findBookByFingerprint('fp1'), 'b1');
  assert.equal(await store.findBookByFingerprint('other'), undefined);
}

// ---- a leftover file of a book that no longer exists must not hide the real one ----
{
  const store = await fresh();
  await store.putFile('old-gone-book', { fingerprint: 'same', name: 'a.pdf', data: bytes(1) });
  await store.putFile('live-book', { fingerprint: 'same', name: 'a.pdf', data: bytes(1) });
  assert.equal(await store.findBookByFingerprint('same', id => id === 'live-book'), 'live-book');
  assert.equal(await store.findBookByFingerprint('same', id => id === 'nobody'), undefined, 'no known book has it');
}

// ---- annotations are listed per book ----
{
  const store = await fresh();
  await store.putAnnotation(createNote({ bookId: 'b1', page: 1, x: 0.1, y: 0.1, color: 'blue' }));
  await store.putAnnotation(createMarker({ bookId: 'b1', page: 2, x: 0.2, y: 0.2 }));
  await store.putAnnotation(createNote({ bookId: 'b2', page: 1, x: 0.1, y: 0.1, color: 'pink' }));
  assert.equal((await store.listAnnotations('b1')).length, 2);
  assert.equal((await store.listAnnotations('b2')).length, 1);
  assert.deepEqual(await store.listAnnotations('b3'), []);

  const [first] = await store.listAnnotations('b2');
  await store.putAnnotation({ ...first, text: 'edited' });
  assert.equal((await store.listAnnotations('b2'))[0].text, 'edited', 'saving the same id replaces it');
}

// ---- attachments ----
{
  const store = await fresh();
  const note = createNote({ bookId: 'b1', page: 1, x: 0.1, y: 0.1, color: 'green' });
  await store.putAnnotation(note);
  await store.putAttachment({ id: 'att1', annotationId: note.id, name: 'hint.txt', type: 'text/plain', blob: new Blob(['hello']) });
  const got = await store.getAttachment('att1');
  assert.equal(got.name, 'hint.txt');
  assert.equal(await got.blob.text(), 'hello', 'attachment content survives storage');
  assert.equal((await store.listAttachments(note.id)).length, 1);

  await assert.rejects(
    () => store.putAttachment({ id: 'big', annotationId: note.id, name: 'big.bin', type: 'application/octet-stream', blob: { size: MAX_ATTACHMENT_BYTES + 1 } }),
    err => err.code === 'too-large');
  assert.equal(await store.getAttachment('big'), undefined, 'a refused file is not stored');
  await store.putAttachment({ id: 'edge', annotationId: note.id, name: 'edge.bin', type: 'application/octet-stream', blob: { size: MAX_ATTACHMENT_BYTES } });
  assert.ok(await store.getAttachment('edge'), 'exactly 25 MB is allowed');

  await store.deleteAttachment('edge');
  assert.equal(await store.getAttachment('edge'), undefined);

  await store.deleteAnnotation(note.id);
  assert.equal(await store.getAttachment('att1'), undefined, 'deleting a note deletes its attachments');
  assert.deepEqual(await store.listAttachments(note.id), []);
  assert.deepEqual(await store.listAnnotations('b1'), []);
}

// ---- deleting a book removes everything of that book, and only that book ----
{
  const store = await fresh();
  await store.putFile('b1', { fingerprint: 'fp1', name: 'one.pdf', data: bytes(1) });
  await store.putFile('b2', { fingerprint: 'fp2', name: 'two.pdf', data: bytes(2) });
  const n1 = createNote({ bookId: 'b1', page: 1, x: 0.1, y: 0.1, color: 'blue' });
  const n2 = createNote({ bookId: 'b2', page: 1, x: 0.1, y: 0.1, color: 'blue' });
  await store.putAnnotation(n1);
  await store.putAnnotation(n2);
  await store.putAttachment({ id: 'a1', annotationId: n1.id, name: 'x.txt', type: 'text/plain', blob: new Blob(['x']) });
  await store.putAttachment({ id: 'a2', annotationId: n2.id, name: 'y.txt', type: 'text/plain', blob: new Blob(['y']) });

  await store.deleteBook('b1');
  assert.equal(await store.getFile('b1'), undefined);
  assert.equal(await store.findBookByFingerprint('fp1'), undefined);
  assert.deepEqual(await store.listAnnotations('b1'), []);
  assert.equal(await store.getAttachment('a1'), undefined);
  assert.ok(await store.getFile('b2'), 'the other book keeps its file');
  assert.equal((await store.listAnnotations('b2')).length, 1);
  assert.ok(await store.getAttachment('a2'), 'the other book keeps its attachment');
}

// ---- full-library replacement is atomic across all IndexedDB stores ----
{
  const store = await fresh();
  const oldNote = createNote({ bookId: 'old', page: 1, x: 0.1, y: 0.1, color: 'blue' });
  await store.putFile('old', { fingerprint: 'old-fp', name: 'old.pdf', data: bytes(1, 2) });
  await store.putAnnotation(oldNote);
  await store.putAttachment({ id: 'old-att', annotationId: oldNote.id, name: 'old.txt', type: 'text/plain', blob: new Blob(['old']) });

  const newNote = createNote({ bookId: 'new', page: 2, x: 0.2, y: 0.2, color: 'green' });
  await store.replaceLibrary({
    files: [{ bookId: 'new', fingerprint: 'new-fp', name: 'new.pdf', data: bytes(3, 4) }],
    annotations: [newNote],
    attachments: [{ id: 'new-att', annotationId: newNote.id, name: 'new.txt', type: 'text/plain', blob: new Blob(['new']) }]
  });
  assert.equal(await store.getFile('old'), undefined, 'replacement removes old PDF records');
  assert.deepEqual([...new Uint8Array((await store.getFile('new')).data)], [3, 4]);
  assert.deepEqual(await store.listAnnotations('old'), []);
  assert.equal((await store.listAnnotations('new'))[0].id, newNote.id);
  assert.equal(await store.getAttachment('old-att'), undefined);
  assert.equal(await (await store.getAttachment('new-att')).blob.text(), 'new');

  // Legacy v1/v2 backups did not contain PDF bytes: retain local files for
  // books that survive the restore, while removing files for deleted books.
  await store.putFile('stale', { fingerprint: 'stale-fp', name: 'stale.pdf', data: bytes(7, 7) });
  await store.replaceLibrary({
    files: [], annotations: [newNote], attachments: [],
    preserveExistingFiles: true, keepFileBookIds: ['new']
  });
  assert.ok(await store.getFile('new'), 'legacy restore preserves a matching local PDF');
  assert.equal(await store.getFile('stale'), undefined, 'legacy restore removes PDFs for books absent from the backup');
  await store.putAttachment({ id: 'new-att', annotationId: newNote.id, name: 'new.txt', type: 'text/plain', blob: new Blob(['new']) });

  // Backup-only size limits must not restrict normal local PDF imports.
  const largeLocalPdf = new ArrayBuffer(MAX_BACKUP_FILE_BYTES + 1);
  await store.putFile('large-local', { fingerprint: 'large-local-fp', name: 'large-local.pdf', data: largeLocalPdf });
  assert.equal((await store.getFile('large-local')).data.byteLength, largeLocalPdf.byteLength,
    'ordinary local PDF storage remains unrestricted by backup size limits');

  await assert.rejects(() => store.replaceLibrary({
    files: [
      { bookId: 'large-a', fingerprint: 'a', name: 'a.pdf', data: new ArrayBuffer(MAX_BACKUP_FILE_BYTES) },
      { bookId: 'large-b', fingerprint: 'b', name: 'b.pdf', data: new ArrayBuffer(MAX_BACKUP_TOTAL_BYTES - MAX_BACKUP_FILE_BYTES + 1) }
    ],
    annotations: [], attachments: []
  }), error => error.code === 'too-large');
  assert.ok(await store.getFile('new'), 'aggregate size rejection happens before the existing library is touched');

  // A malformed record throws after the stores have been cleared. The transaction
  // must abort, preserving the entire previous library rather than a partial import.
  await assert.rejects(() => store.replaceLibrary({
    files: [{ bookId: 'partial', fingerprint: 'partial-fp', name: 'partial.pdf', data: bytes(9) }, { fingerprint: 'missing-key', name: 'bad.pdf', data: bytes(8) }],
    annotations: [],
    attachments: []
  }));
  assert.ok(await store.getFile('new'), 'failed replacement preserves the prior PDF');
  assert.equal(await store.getFile('partial'), undefined, 'failed replacement leaves no partial PDF');
  assert.equal((await store.listAnnotations('new')).length, 1, 'failed replacement preserves annotations');
  assert.equal(await store.getAttachment('new-att') !== undefined, true, 'failed replacement preserves attachments');
}

// ---- separate annotation imports are additive, identity-safe and transactional ----
{
  const store = await fresh();
  const otherBook = { ...createNote({ bookId: 'other-book', page: 1, x: 0.1, y: 0.1, color: 'blue' }), id: 'collision-book' };
  const otherKind = { ...createMarker({ bookId: 'b1', page: 1, x: 0.1, y: 0.1 }), id: 'collision-kind' };
  const oldHighlight = { ...createNote({ bookId: 'b1', page: 2, x: 0.2, y: 0.2, color: 'green' }), id: 'same-highlight', kind: 'highlight', updated: 10 };
  await store.putAnnotation(otherBook);
  await store.putAnnotation(otherKind);
  await store.putAnnotation(oldHighlight);

  const collisionBook = { ...createNote({ bookId: 'b1', page: 3, x: 0.3, y: 0.3, color: 'pink' }), id: 'collision-book' };
  const collisionKind = { ...createNote({ bookId: 'b1', page: 4, x: 0.4, y: 0.4, color: 'pink' }), id: 'collision-kind' };
  const newerHighlight = { ...oldHighlight, text: 'new imported text', updated: 20 };
  const newNote = { ...createNote({ bookId: 'b1', page: 5, x: 0.5, y: 0.5, color: 'yellow' }), id: 'new-import-note' };
  const result = await store.importAnnotations({
    annotations: [collisionBook, collisionKind, newerHighlight, newNote],
    attachments: [{ id: 'new-import-attachment', annotationId: newNote.id, name: 'note.txt', type: 'text/plain', blob: new Blob(['imported']) }],
  });
  assert.deepEqual(result, { annotationsSaved: 2, attachmentsSaved: 1, attachmentsSkipped: 0 }, 'the import reports committed writes after the transaction completes');
  assert.equal((await store.listAnnotations('other-book'))[0].text, otherBook.text, 'cross-book ID collision preserves the original');
  assert.equal((await store.listAnnotations('b1')).find(item => item.id === 'collision-kind').kind, 'marker', 'cross-kind ID collision preserves the original');
  assert.equal((await store.listAnnotations('b1')).find(item => item.id === 'same-highlight').text, 'new imported text', 'newer matching annotation replaces the old record');
  assert.equal((await store.listAnnotations('b1')).some(item => item.id === newNote.id), true, 'new annotations are added');
  assert.equal(await (await store.getAttachment('new-import-attachment')).blob.text(), 'imported', 'note attachments commit with annotations');

  const newerLocalNote = { ...createNote({ bookId: 'b1', page: 8, x: 0.2, y: 0.2, color: 'blue' }), id: 'stale-note-with-attachment', text: 'newer local version', updated: 200 };
  const staleImportedNote = { ...newerLocalNote, text: 'older exported version', updated: 100 };
  await store.putAnnotation(newerLocalNote);
  const staleResult = await store.importAnnotations({
    annotations: [staleImportedNote],
    attachments: [{ id: 'stale-note-attachment', annotationId: staleImportedNote.id, name: 'old.txt', type: 'text/plain', blob: new Blob(['stale']) }],
  });
  assert.deepEqual(staleResult, { annotationsSaved: 0, attachmentsSaved: 0, attachmentsSkipped: 1 }, 'attachments for a stale note are skipped');
  assert.equal((await store.listAnnotations('b1')).find(item => item.id === newerLocalNote.id).text, 'newer local version', 'stale import preserves the newer note');
  assert.equal(await store.getAttachment('stale-note-attachment'), undefined, 'stale note attachments are not orphaned');

  await assert.rejects(() => store.importAnnotations({
    annotations: [{ ...createNote({ bookId: 'b1', page: 6, x: 0.1, y: 0.1, color: 'blue' }), id: 'must-not-write' }],
    attachments: [{ id: 'too-large-import', annotationId: 'must-not-write', name: 'large.bin', type: 'application/octet-stream', blob: { size: MAX_ATTACHMENT_BYTES + 1 } }],
  }), error => error.code === 'invalid-attachment');
  assert.equal((await store.listAnnotations('b1')).some(item => item.id === 'must-not-write'), false, 'invalid attachment preflight leaves annotations untouched');

  const abortNote = { ...createNote({ bookId: 'b1', page: 7, x: 0.2, y: 0.2, color: 'green' }), id: 'abort-import-note' };
  const uncloneableAttachment = {
    id: 'abort-import-attachment', annotationId: abortNote.id, name: 'bad.txt', type: 'text/plain',
    blob: new Blob(['bad']), unsupportedFunction: () => 'not cloneable',
  };
  await assert.rejects(() => store.importAnnotations({ annotations: [abortNote], attachments: [uncloneableAttachment] }));
  assert.equal((await store.listAnnotations('b1')).some(item => item.id === abortNote.id), false, 'attachment write failure aborts the annotation write too');
  assert.equal(await store.getAttachment(uncloneableAttachment.id), undefined, 'aborted import leaves no attachment');
}


{
  const health = await requestStorageHealth({
    async persisted() { return false; },
    async persist() { return true; },
    async estimate() { return { usage: 60, quota: 100 }; },
  });
  assert.deepEqual(health, {
    supported: true, persisted: true, persistenceRequested: true,
    usage: 60, quota: 100, available: 40,
  }, 'storage persistence is requested and quota headroom is reported');

  const denied = await requestStorageHealth({
    async persisted() { return false; },
    async persist() { return false; },
    async estimate() { throw new Error('estimate unavailable'); },
  });
  assert.equal(denied.persisted, false, 'a denied persistence request remains visible');
  assert.equal(denied.available, null, 'an unavailable estimate does not block storage use');

  assert.deepEqual(await requestStorageHealth(undefined), {
    supported: false, persisted: null, persistenceRequested: false,
    usage: null, quota: null, available: null,
  }, 'unsupported storage APIs degrade without failing');

  const quota = normalizeStorageError(Object.assign(new Error('quota'), { name: 'QuotaExceededError' }));
  assert.equal(quota.code, 'quota-exceeded');
  assert.match(quota.message, /backup/i);
  const ordinary = new Error('ordinary transaction failure');
  assert.equal(normalizeStorageError(ordinary), ordinary, 'non-quota failures retain their original identity');

  const store = await openStore(new IDBFactory(), {
    async persisted() { return true; },
    async estimate() { return { usage: 12, quota: 100 }; },
  });
  assert.equal((await store.getStorageHealth()).available, 88, 'the store exposes its storage health snapshot');
  store.close();
}

console.log('store: all tests passed');
