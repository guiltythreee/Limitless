// Keep the reader available when local annotations cannot be read, but report the loss of access.
export async function loadAnnotationsForViewer(store, bookId) {
  try {
    return { annotations: await store.listAnnotations(bookId), failed: false };
  } catch {
    return { annotations: [], failed: true };
  }
}

// Distinguish an empty attachment list from a storage failure; callers must not imply
// that a note has no attachments when IndexedDB could not be read.
export async function loadAttachmentsForViewer(store, noteId) {
  try {
    return { attachments: await store.listAttachments(noteId), failed: false };
  } catch {
    return { attachments: [], failed: true };
  }
}
