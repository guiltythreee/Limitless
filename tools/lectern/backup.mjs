// Lectern backup file: build one from what is stored, read one back safely.
// No DOM and no storage here, so it runs in Node and in the browser.
import { sanitizeState } from './books.mjs';
import { sanitizeAnnotation } from './annotations.mjs';

export const BACKUP_VERSION = 3;

// state: outlines and ticks; annotations: highlights, markers, notes; fingerprints: bookId -> PDF fingerprint;
// attachments: [{ id, annotationId, name, type, dataBase64 }]; files: original PDFs as base64.
export function buildBackup(state, annotations, fingerprints, attachments = [], files = []) {
  return {
    version: BACKUP_VERSION,
    books: state.books,
    done: state.done,
    reading: state.reading || {},
    annotations,
    fingerprints,
    attachments,
    files
  };
}

const text = v => typeof v === 'string';

// Accepts anything (a version 1 backup, a version 2 backup, garbage) and returns safe data.
export function readBackup(raw) {
  const state = sanitizeState(raw);
  const bookIds = new Set(state.books.map(b => b.id));
  const body = raw && typeof raw === 'object' ? raw : {};

  const annotations = (Array.isArray(body.annotations) ? body.annotations : [])
    .map(sanitizeAnnotation)
    .filter(a => a && bookIds.has(a.bookId));
  const kept = new Set(annotations.map(a => a.id));

  const fingerprints = {};
  if (body.fingerprints && typeof body.fingerprints === 'object') {
    for (const [bookId, fp] of Object.entries(body.fingerprints)) {
      if (bookIds.has(bookId) && text(fp) && fp) fingerprints[bookId] = fp;
    }
  }

  const attachments = (Array.isArray(body.attachments) ? body.attachments : [])
    .filter(a => a && [a.id, a.annotationId, a.name, a.type, a.dataBase64].every(text) && a.id && kept.has(a.annotationId))
    .map(a => ({ id: a.id, annotationId: a.annotationId, name: a.name, type: a.type, dataBase64: a.dataBase64 }));

  const files = (Array.isArray(body.files) ? body.files : [])
    .filter(file => file && text(file.bookId) && bookIds.has(file.bookId) &&
      text(file.name) && text(file.type) && text(file.fingerprint) &&
      text(file.dataBase64) && file.dataBase64.length > 0 &&
      /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(file.dataBase64))
    .map(file => ({
      bookId: file.bookId, name: file.name, type: file.type,
      fingerprint: file.fingerprint, dataBase64: file.dataBase64
    }));

  return { state, annotations, fingerprints, attachments, files };
}
