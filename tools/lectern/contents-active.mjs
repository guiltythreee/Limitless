// Resolve the active publisher bookmark from page-only destinations.
// Equal-page siblings at the same depth are inherently ambiguous: PDF page
// tracking cannot identify which heading is currently visible within that page.
export function findActiveContentsEntry(entries, currentPage) {
  const page = Math.max(1, Number(currentPage) || 1);
  let bestPage = -1;
  let bestDepth = -1;
  let matches = [];

  for (const entry of entries || []) {
    const startPage = Number(entry?.item?.p) + 1;
    const depth = Number(entry?.depth) || 0;
    if (!Number.isInteger(startPage) || startPage > page) continue;
    if (startPage > bestPage || (startPage === bestPage && depth > bestDepth)) {
      bestPage = startPage;
      bestDepth = depth;
      matches = [entry];
    } else if (startPage === bestPage && depth === bestDepth) {
      matches.push(entry);
    }
  }

  if (!matches.length) return { active: null, ambiguous: false };
  if (matches.length > 1) return { active: null, ambiguous: true };
  return { active: matches[0], ambiguous: false };
}
