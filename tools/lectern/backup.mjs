// Lectern backup file: build one from what is stored, read one back safely.
// No DOM and no storage here, so it runs in Node and in the browser.
import { sanitizeState } from './books.mjs';
import { sanitizeAnnotation } from './annotations.mjs';

export const BACKUP_VERSION = 2;

// state: outlines and ticks; annotations: highlights, markers, notes; fingerprints: bookId -> PDF fingerprint;
// attachments: [{ id, annotationId, name, type, dataBase64 }] (pass none to leave files out).
export function buildBackup(state, annotations, fingerprints, attachments = []) {
  return {
    version: BACKUP_VERSION,
    books: state.books,
    done: state.done,
    reading: state.reading || {},
    annotations,
    fingerprints,
    attachments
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

  return { state, annotations, fingerprints, attachments };
}
