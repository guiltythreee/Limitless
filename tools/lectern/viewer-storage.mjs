// Keep the reader available when local annotations cannot be read, but report the loss of access.
export async function loadAnnotationsForViewer(store, bookId) {
  try {
    return { annotations: await store.listAnnotations(bookId), failed: false };
  } catch {
    return { annotations: [], failed: true };
  }
}
