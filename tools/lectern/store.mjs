// Lectern storage on the device (IndexedDB). Book files, annotations and attachments live here;
// nothing is uploaded. The IndexedDB factory is passed in so tests can use an in-memory fake.
import { MAX_ATTACHMENT_BYTES } from './annotations.mjs';
import { MAX_BACKUP_FILE_BYTES, MAX_BACKUP_TOTAL_BYTES } from './backup.mjs';

const DB_NAME = 'lectern';
const DB_VERSION = 1;

function fail(code, message) {
  return Object.assign(new Error(message), { code });
}

export async function requestStorageHealth(storageManager = globalThis.navigator?.storage) {
  if (!storageManager) {
    return { supported: false, persisted: null, persistenceRequested: false, usage: null, quota: null, available: null };
  }

  let persisted = null;
  let persistenceRequested = false;
  try {
    if (typeof storageManager.persisted === "function") persisted = await storageManager.persisted();
  } catch { /* storage persistence is best-effort */ }

  if (persisted !== true && typeof storageManager.persist === "function") {
    persistenceRequested = true;
    try { persisted = await storageManager.persist(); }
    catch { /* denial or unsupported browser behavior is reported, not fatal */ }
  }

  let usage = null;
  let quota = null;
  try {
    const estimate = await storageManager.estimate?.();
    if (Number.isFinite(estimate?.usage)) usage = estimate.usage;
    if (Number.isFinite(estimate?.quota)) quota = estimate.quota;
  } catch { /* estimates are advisory and must not block reading */ }

  return {
    supported: [storageManager.persisted, storageManager.persist, storageManager.estimate].some(method => typeof method === "function"),
    persisted,
    persistenceRequested,
    usage,
    quota,
    available: quota === null || usage === null ? null : Math.max(0, quota - usage),
  };
}

export function normalizeStorageError(error) {
  if (error?.name === "QuotaExceededError" || error?.code === 22) {
    return Object.assign(new Error("Browser storage is full. Export a Lectern backup or free device storage, then retry."), {
      code: "quota-exceeded",
      cause: error,
    });
  }
  return error || new Error("The browser storage transaction failed.");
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
    if (size > MAX_BACKUP_FILE_BYTES) throw fail('too-large', 'A book file exceeds the 25 MB per-file limit.');
    total += size;
  }
  for (const attachment of attachments) {
    const size = binarySize(attachment?.blob);
    if (size > MAX_ATTACHMENT_BYTES) throw fail('too-large', 'An attachment exceeds the 25 MB per-file limit.');
    total += size;
  }
  if (total > MAX_BACKUP_TOTAL_BYTES) throw fail('too-large', 'The combined book files and attachments exceed the 50 MB library limit.');
}

const request = req => new Promise((resolve, reject) => {
  req.onsuccess = () => resolve(req.result);
  req.onerror = () => reject(req.error);
});

const finished = tx => new Promise((resolve, reject) => {
  tx.oncomplete = () => resolve();
  tx.onerror = () => reject(normalizeStorageError(tx.error));
  tx.onabort = () => reject(normalizeStorageError(tx.error || new Error('Storage transaction was cancelled.')));
});

export async function openStore(factory = globalThis.indexedDB, storageManager = globalThis.navigator?.storage) {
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

  const storageHealth = requestStorageHealth(storageManager);

  return {
    async getStorageHealth() { return storageHealth; },
    async putFile(bookId, { fingerprint, name, data, type, format }) {
      const record = { bookId, fingerprint, name, data };
      if (typeof type === 'string' && type) record.type = type;
      if (format === 'pdf' || format === 'epub') record.format = format;
      await one('files', s => s.put(record));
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

    // Merge a separate annotation export in one transaction. Existing records with an
    // ID collision across books or kinds are preserved; matching records update only
    // when the imported timestamp is newer. Annotation and attachment writes commit
    // together, so a quota/storage failure cannot leave a half-imported set.
    async importAnnotations({ annotations = [], attachments = [] } = {}) {
      for (const attachment of attachments) {
        if (!attachment || typeof attachment.id !== 'string' || !attachment.id ||
            typeof attachment.annotationId !== 'string' || !attachment.annotationId ||
            !Number.isFinite(attachment.blob?.size) || attachment.blob.size > MAX_ATTACHMENT_BYTES) {
          throw fail('invalid-attachment', 'An imported note attachment is invalid or exceeds the 25 MB limit.');
        }
      }
      const tx = db.transaction(['annotations', 'attachments'], 'readwrite');
      const done = finished(tx);
      let annotationsSaved = 0;
      let attachmentsSaved = 0;
      let attachmentsSkipped = 0;
      try {
        const annotationStore = tx.objectStore('annotations');
        const attachmentStore = tx.objectStore('attachments');
        const eligibleNoteIds = new Set();
        const processAttachments = () => {
          for (const attachment of attachments) {
            if (!eligibleNoteIds.has(attachment.annotationId)) { attachmentsSkipped++; continue; }
            const get = attachmentStore.get(attachment.id);
            get.onsuccess = () => {
              if (!get.result) {
                try { attachmentStore.put(attachment); attachmentsSaved++; }
                catch { try { tx.abort(); } catch {} }
              } else attachmentsSkipped++;
            };
          }
        };
        if (!annotations.length) {
          processAttachments();
        } else {
          let remaining = annotations.length;
          for (const incoming of annotations) {
            const get = annotationStore.get(incoming.id);
            get.onsuccess = () => {
              const existing = get.result;
              const sameIdentity = existing && existing.bookId === incoming.bookId && existing.kind === incoming.kind;
              const accepted = !existing || (sameIdentity && incoming.updated > existing.updated);
              if (accepted) {
                try {
                  annotationStore.put(incoming);
                  annotationsSaved++;
                  if (incoming.kind === 'note') eligibleNoteIds.add(incoming.id);
                } catch { try { tx.abort(); } catch {} }
              }
              remaining--;
              if (remaining === 0) processAttachments();
            };
          }
        }
      } catch (error) {
        try { tx.abort(); } catch {}
        await done.catch(() => {});
        throw error;
      }
      await done;
      return { annotationsSaved, attachmentsSaved, attachmentsSkipped };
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
          // v1/v2 backups did not contain PDF bytes. Keep local PDFs for books
          // retained by that backup, and discard only files for removed books.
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
