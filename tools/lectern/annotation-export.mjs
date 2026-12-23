// Portable, separate exports for saved Lectern notes and highlights.
// No DOM or storage: callers supply the records already read from the local store.
import { parseOutline } from './books.mjs';

export const ANNOTATION_EXPORT_VERSION = 1;

function bookIndex(books) {
  return new Map(books.map(book => [book.id, {
    id: book.id,
    title: parseOutline(book.outline).book.title || book.id,
  }]));
}

function buildExport(kind, books, annotations, attachments = [], exportedAt = null) {
  const wanted = kind === 'notes' ? 'note' : 'highlight';
  const knownBooks = bookIndex(books);
  const items = annotations
    .filter(item => item && item.kind === wanted && knownBooks.has(item.bookId))
    .map(item => ({
      id: item.id,
      bookId: item.bookId,
      bookTitle: knownBooks.get(item.bookId).title,
      page: item.page,
      color: item.color,
      x: item.x,
      y: item.y,
      w: item.w,
      h: item.h,
      rects: Array.isArray(item.rects) ? item.rects.map(rect => ({ ...rect })) : [],
      ...(item.anchor ? { anchor: { ...item.anchor } } : {}),
      text: item.text || '',
      label: item.label || '',
      problemKey: item.problemKey || null,
      attachmentIds: Array.isArray(item.attachmentIds) ? [...item.attachmentIds] : [],
      created: item.created,
      updated: item.updated,
    }));
  const itemIds = new Set(items.map(item => item.id));
  const includedAttachments = kind === 'notes'
    ? attachments.filter(file => file && itemIds.has(file.annotationId)).map(file => ({
      id: file.id,
      annotationId: file.annotationId,
      name: file.name,
      type: file.type || '',
      dataBase64: file.dataBase64,
    }))
    : [];
  return {
    format: 'limitless-lectern-annotations',
    version: ANNOTATION_EXPORT_VERSION,
    kind,
    exportedAt: exportedAt || new Date().toISOString(),
    books: [...knownBooks.values()],
    items,
    attachments: includedAttachments,
  };
}

export const buildNotesExport = (books, annotations, attachments = [], exportedAt = null) =>
  buildExport('notes', books, annotations, attachments, exportedAt);

export const buildHighlightsExport = (books, annotations, exportedAt = null) =>
  buildExport('highlights', books, annotations, [], exportedAt);
