// Lectern backup file: build one from what is stored, read one back safely.
// No DOM and no storage here, so it runs in Node and in the browser.
import { sanitizeState } from './books.mjs';
import { sanitizeAnnotation, MAX_ATTACHMENT_BYTES } from './annotations.mjs';

export const BACKUP_VERSION = 4;
export const MAX_BACKUP_FILE_BYTES = 25 * 1024 * 1024;
export const MAX_BACKUP_TOTAL_BYTES = 50 * 1024 * 1024;
export const MAX_BACKUP_JSON_BYTES = Math.ceil(MAX_BACKUP_TOTAL_BYTES / 3) * 4 + 2 * 1024 * 1024;

const fail = (code, message) => Object.assign(new Error(message), { code });
const isBase64 = value => {
  if (typeof value !== 'string' || !value.length || value.length % 4 !== 0) return false;
  const padding = value.endsWith('==') ? 2 : value.endsWith('=') ? 1 : 0;
  const contentEnd = value.length - padding;
  for (let i = 0; i < contentEnd; i++) {
    const code = value.charCodeAt(i);
    if (!((code >= 65 && code <= 90) || (code >= 97 && code <= 122) ||
      (code >= 48 && code <= 57) || code === 43 || code === 47)) return false;
  }
  for (let i = contentEnd; i < value.length; i++) if (value.charCodeAt(i) !== 61) return false;
  return true;
};
const base64Bytes = value => {
  if (!isBase64(value)) throw fail('invalid-backup', 'A backup contains an invalid binary payload.');
  const padding = value.endsWith('==') ? 2 : value.endsWith('=') ? 1 : 0;
  return value.length / 4 * 3 - padding;
};

export function validateBackupPayloads(files = [], attachments = []) {
  let total = 0;
  for (const file of files) {
    const size = base64Bytes(file?.dataBase64);
    if (size > MAX_BACKUP_FILE_BYTES) throw fail('too-large', 'A book file in this backup exceeds the 25 MB per-file limit.');
    total += size;
  }
  for (const attachment of attachments) {
    const size = base64Bytes(attachment?.dataBase64);
    if (size > MAX_ATTACHMENT_BYTES) throw fail('too-large', 'An attachment in this backup exceeds the 25 MB per-file limit.');
    total += size;
  }
  if (total > MAX_BACKUP_TOTAL_BYTES) throw fail('too-large', 'The combined book files and attachments exceed the 50 MB backup limit.');
  return total;
}

// state: outlines and ticks; annotations: highlights, markers, notes; fingerprints: bookId -> file fingerprint;
// attachments: [{ id, annotationId, name, type, dataBase64 }]; files: original PDF/EPUB files as base64.
export function buildBackup(state, annotations, fingerprints, attachments = [], files = []) {
  validateBackupPayloads(files, attachments);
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

// Accepts versions 1-4 (including older PDF-only file backups) and returns safe data.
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

  const version = body.version == null ? 1 : Number(body.version);
  if (!Number.isInteger(version) || version < 1 || version > BACKUP_VERSION) {
    throw fail('unsupported-version', 'This Lectern backup version is not supported.');
  }
  const hasFilePayloads = version >= 3;
  if ((hasFilePayloads && !Array.isArray(body.files)) ||
      (!hasFilePayloads && body.files !== undefined && !Array.isArray(body.files))) {
    throw fail('invalid-backup', 'The book file list in this backup is missing or malformed.');
  }
  const filesIncluded = hasFilePayloads;
  const files = [];
  const seenFileBooks = new Set();
  for (const file of (filesIncluded ? body.files : [])) {
    if (!file || !text(file.bookId) || !bookIds.has(file.bookId)) continue;
    if (!text(file.name) || !text(file.type) || !text(file.fingerprint) ||
        !text(file.dataBase64) || !file.dataBase64.length ||
        !isBase64(file.dataBase64) || seenFileBooks.has(file.bookId)) {
      throw fail('invalid-backup', 'A book file record in this backup is invalid or duplicated.');
    }
    seenFileBooks.add(file.bookId);
    if (!['application/pdf', 'application/epub+zip'].includes(file.type)) {
      throw fail('invalid-backup', 'A book file has an unsupported format.');
    }
    const expectedFormat = file.type === 'application/epub+zip' ? 'epub' : 'pdf';
    if (file.format !== undefined && file.format !== expectedFormat) {
      throw fail('invalid-backup', 'A book file has inconsistent format metadata.');
    }
    const record = {
      bookId: file.bookId, name: file.name, type: file.type, format: expectedFormat,
      fingerprint: file.fingerprint, dataBase64: file.dataBase64
    };
    files.push(record);
  }
  validateBackupPayloads(files, attachments);
  return { state, annotations, fingerprints, attachments, files, filesIncluded };
}
