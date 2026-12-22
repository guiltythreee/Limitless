// Lectern storage on the device (IndexedDB). Book files, annotations and attachments live here;
// nothing is uploaded. The IndexedDB factory is passed in so tests can use an in-memory fake.
import { MAX_ATTACHMENT_BYTES } from './annotations.mjs';
import { MAX_BACKUP_FILE_BYTES, MAX_BACKUP_TOTAL_BYTES } from './backup.mjs';

const DB_NAME = 'lectern';
const DB_VERSION = 1;

function fail(code, message) {
  return Object.assign(new Error(message), { code });
}

function binarySize(value) {
  if (Number.isFinite(value?.size)) return value.size;
  if (Number.isFinite(value?.byteLength)) return value.byteLength;
  return 0;
}

function validateLibrarySize(files, attachments) {
  let total = 0;
  for (const file of files) {
    const size = binarySize(file?.data);
    if (size > MAX_BACKUP_FILE_BYTES) throw fail('too-large', 'A PDF exceeds the 25 MB per-file limit.');
    total += size;
  }
  for (const attachment of attachments) {
    const size = binarySize(attachment?.blob);
    if (size > MAX_ATTACHMENT_BYTES) throw fail('too-large', 'An attachment exceeds the 25 MB per-file limit.');
    total += size;
  }
  if (total > MAX_BACKUP_TOTAL_BYTES) throw fail('too-large', 'The combined PDFs and attachments exceed the 50 MB library limit.');
}

const request = req => new Promise((resolve, reject) => {
  req.onsuccess = () => resolve(req.result);
  req.onerror = () => reject(req.error);
});

const finished = tx => new Promise((resolve, reject) => {
  tx.oncomplete = () => resolve();
  tx.onerror = () => reject(tx.error);
  tx.onabort = () => reject(tx.error || new Error('Storage transaction was cancelled.'));
});

export async function openStore(factory = globalThis.indexedDB) {
  if (!factory) throw fail('no-storage', 'This browser has no storage available for Lectern.');

  const db = await new Promise((resolve, reject) => {
    let opening;
    try { opening = factory.open(DB_NAME, DB_VERSION); }
    catch { reject(fail('no-storage', 'Browser storage is blocked.')); return; }
    opening.onupgradeneeded = () => {
      const d = opening.result;
      d.createObjectStore('files', { keyPath: 'bookId' }).createIndex('fingerprint', 'fingerprint');
      d.createObjectStore('annotations', { keyPath: 'id' }).createIndex('bookId', 'bookId');
      d.createObjectStore('attachments', { keyPath: 'id' }).createIndex('annotationId', 'annotationId');
    };
    opening.onsuccess = () => resolve(opening.result);
    opening.onerror = () => reject(fail('no-storage', 'Browser storage is blocked.'));
    opening.onblocked = () => reject(fail('no-storage', 'Browser storage is busy.'));
  });

  // One write on one object store; resolves when the transaction has really been saved.
  const one = (name, work) => {
    const tx = db.transaction(name, 'readwrite');
    work(tx.objectStore(name));
    return finished(tx);
  };

  // Runs inside a transaction: remove every attachment of one annotation.
  const dropAttachmentsOf = (tx, annotationId) => {
    const attachments = tx.objectStore('attachments');
    const keys = attachments.index('annotationId').getAllKeys(annotationId);
    keys.onsuccess = () => { for (const key of keys.result) attachments.delete(key); };
  };

  return {
    async putFile(bookId, { fingerprint, name, data }) {
      if (binarySize(data) > MAX_BACKUP_FILE_BYTES) throw fail('too-large', 'A PDF exceeds the 25 MB per-file limit.');
      await one('files', s => s.put({ bookId, fingerprint, name, data }));
    },
    async getFile(bookId) {
      return request(db.transaction('files').objectStore('files').get(bookId));
    },
    // `isKnown(bookId)` lets the caller skip leftover files of books that no longer exist.
    async findBookByFingerprint(fingerprint, isKnown = () => true) {
      const records = await request(db.transaction('files').objectStore('files').index('fingerprint').getAll(fingerprint));
      return records.find(r => isKnown(r.bookId))?.bookId;
    },

    async putAnnotation(annotation) {
      await one('annotations', s => s.put(annotation));
    },
    async listAnnotations(bookId) {
      return request(db.transaction('annotations').objectStore('annotations').index('bookId').getAll(bookId));
    },
    async deleteAnnotation(id) {
      const tx = db.transaction(['annotations', 'attachments'], 'readwrite');
      tx.objectStore('annotations').delete(id);
      dropAttachmentsOf(tx, id);
      await finished(tx);
    },

    async putAttachment({ id, annotationId, name, type, blob }) {
      if (blob.size > MAX_ATTACHMENT_BYTES) throw fail('too-large', 'This file is larger than 25 MB.');
      await one('attachments', s => s.put({ id, annotationId, name, type, blob }));
    },
    async getAttachment(id) {
      return request(db.transaction('attachments').objectStore('attachments').get(id));
    },
    async listAttachments(annotationId) {
      return request(db.transaction('attachments').objectStore('attachments').index('annotationId').getAll(annotationId));
    },
    async deleteAttachment(id) {
      await one('attachments', s => s.delete(id));
    },

    async deleteBook(bookId) {
      const tx = db.transaction(['files', 'annotations', 'attachments'], 'readwrite');
      tx.objectStore('files').delete(bookId);
      const annotations = tx.objectStore('annotations');
      const keys = annotations.index('bookId').getAllKeys(bookId);
      keys.onsuccess = () => {
        for (const id of keys.result) {
          annotations.delete(id);
          dropAttachmentsOf(tx, id);
        }
      };
      await finished(tx);
    },

    // Replace the complete local library in one IndexedDB transaction. If any write
    // fails, the browser aborts the transaction and retains the previous records.
    async replaceLibrary({
      files = [], annotations = [], attachments = [],
      preserveExistingFiles = false, keepFileBookIds = []
    } = {}) {
      validateLibrarySize(files, attachments);
      const tx = db.transaction(['files', 'annotations', 'attachments'], 'readwrite');
      const done = finished(tx);
      try {
        const fileStore = tx.objectStore('files');
        const annotationStore = tx.objectStore('annotations');
        const attachmentStore = tx.objectStore('attachments');
        if (preserveExistingFiles) {
          // Legacy v1/v2 backups contain no PDF bytes. Keep local PDFs only for
          // books retained by the backup and remove files for books it deletes.
          const keep = new Set(keepFileBookIds);
          const keys = fileStore.getAllKeys();
          keys.onsuccess = () => {
            for (const key of keys.result) if (!keep.has(key)) fileStore.delete(key);
          };
        } else {
          fileStore.clear();
          for (const file of files) fileStore.put(file);
        }
        annotationStore.clear();
        attachmentStore.clear();
        for (const annotation of annotations) annotationStore.put(annotation);
        for (const attachment of attachments) attachmentStore.put(attachment);
      } catch (error) {
        try { tx.abort(); } catch {}
        await done.catch(() => {});
        throw error;
      }
      await done;
    },

    close() { db.close(); }
  };
}
