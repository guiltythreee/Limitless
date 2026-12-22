// Pure helpers for the separate Highlights and Notes workspaces.
export function workspaceItems(annotations, mode) {
  const kind = mode === 'notes' ? 'note' : mode === 'highlights' ? 'highlight' : null;
  if (!kind || !Array.isArray(annotations)) return [];
  return annotations
    .filter(annotation => annotation && annotation.kind === kind)
    .slice()
    .sort((a, b) => (a.page - b.page) || ((a.created || 0) - (b.created || 0)));
}

export function workspaceItemLabel(annotation) {
  const text = typeof annotation?.text === 'string' ? annotation.text.trim() : '';
  if (text) return text;
  return annotation?.kind === 'note' ? 'Untitled note' : 'Highlighted passage';
}
export function workspaceEmptyMessage(mode, items, loadFailed = false) {
  if (loadFailed) return 'Saved annotations could not be loaded. This read did not delete or overwrite them; reopen the book after browser storage is available.';
  if (Array.isArray(items) && items.length > 0) return null;
  return mode === 'notes'
    ? 'No notes yet. Choose a page and use Add note.'
    : 'No highlights yet. Select text and choose a colour.';
}
