// Resolve the active publisher bookmark from page and within-page position.
// Equal-page siblings with no distinguishable destination positions remain
// ambiguous; coordinate-bearing bookmarks can be resolved as the reader scrolls.
export function findActiveContentsEntry(entries, currentPage, currentFraction = 0) {
  const page = Math.max(1, Number(currentPage) || 1);
  const fraction = Math.max(0, Math.min(1, Number(currentFraction) || 0));
  let bestPage = -1;
  let bestDepth = -1;
  let matches = [];

  for (const entry of entries || []) {
    const startPage = Number(entry?.item?.p) + 1;
    const depth = Number(entry?.depth) || 0;
    const position = entry?.item?.position;
    if (!Number.isInteger(startPage) || startPage > page) continue;
    if (startPage === page && Number.isFinite(position) && position > fraction) continue;
    if (startPage > bestPage || (startPage === bestPage && depth > bestDepth)) {
      bestPage = startPage;
      bestDepth = depth;
      matches = [entry];
    } else if (startPage === bestPage && depth === bestDepth) {
      matches.push(entry);
    }
  }

  if (!matches.length) return { active: null, ambiguous: false };
  if (matches.length === 1) return { active: matches[0], ambiguous: false };

  // When every sibling has a measurable start position, the latest one at or
  // before the reader's current position is the active section. Missing or
  // coincident positions cannot be ordered safely.
  if (matches.every(entry => Number.isFinite(entry?.item?.position))) {
    matches.sort((a, b) => b.item.position - a.item.position);
    if (matches[0].item.position - matches[1].item.position > 1e-6) {
      return { active: matches[0], ambiguous: false };
    }
  }
  return { active: null, ambiguous: true };
}
