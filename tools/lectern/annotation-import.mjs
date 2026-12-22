// Validate separate Lectern note/highlight exports for additive restore.
// This never imports book lists, study ticks, reading positions or source PDFs.
import { MAX_ATTACHMENT_BYTES, sanitizeAnnotation } from './annotations.mjs';

export function readAnnotationExport(raw, books, expectedKind) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw) ||
      raw.format !== 'limitless-lectern-annotations' || raw.version !== 1 ||
      !['notes', 'highlights'].includes(expectedKind) || raw.kind !== expectedKind ||
      !Array.isArray(raw.books) || !Array.isArray(raw.items)) {
    throw new Error('This is not a supported Lectern notes or highlights export.');
  }

  const knownBooks = new Set((Array.isArray(books) ? books : []).map(book => book?.id).filter(id => typeof id === 'string'));
  const exportedBookIds = new Set(raw.books.map(book => book?.id).filter(id => typeof id === 'string'));
  const wantedKind = expectedKind === 'notes' ? 'note' : 'highlight';
  const seen = new Set();
  const annotations = [];

  for (const item of raw.items) {
    if (!item || (item.kind != null && item.kind !== wantedKind) || !exportedBookIds.has(item.bookId) || !knownBooks.has(item.bookId)) continue;
    const annotation = sanitizeAnnotation({ ...item, kind: wantedKind });
    if (!annotation || annotation.kind !== wantedKind || seen.has(annotation.id)) continue;
    seen.add(annotation.id);
    annotations.push(annotation);
  }

  const noteAttachmentIds = new Map(annotations.filter(item => item.kind === 'note')
    .map(item => [item.id, new Set(item.attachmentIds)]));
  const attachments = [];
  let skippedAttachments = 0;
  if (expectedKind === 'notes' && Array.isArray(raw.attachments)) {
    const seenAttachments = new Set();
    for (const file of raw.attachments) {
      if (!file || typeof file.id !== 'string' || !file.id ||
          typeof file.annotationId !== 'string' || !noteAttachmentIds.get(file.annotationId)?.has(file.id) ||
          typeof file.name !== 'string' || typeof file.type !== 'string' ||
          typeof file.dataBase64 !== 'string' || file.dataBase64.length % 4 !== 0 ||
          file.dataBase64.length > Math.ceil(MAX_ATTACHMENT_BYTES / 3) * 4 ||
          seenAttachments.has(file.id)) {
        skippedAttachments++;
        continue;
      }
      const estimatedBytes = Math.floor(file.dataBase64.length * 3 / 4) - (file.dataBase64.endsWith('==') ? 2 : file.dataBase64.endsWith('=') ? 1 : 0);
      if (estimatedBytes > MAX_ATTACHMENT_BYTES || !/^[A-Za-z0-9+/]*={0,2}$/.test(file.dataBase64)) {
        skippedAttachments++;
        continue;
      }
      seenAttachments.add(file.id);
      attachments.push({ id: file.id, annotationId: file.annotationId, name: file.name, type: file.type, dataBase64: file.dataBase64 });
    }
  }
  return { annotations, attachments, skippedAttachments };
}
