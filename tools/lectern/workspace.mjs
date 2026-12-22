// Pure view-model helpers for the separate Highlights and Notes workspaces.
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
