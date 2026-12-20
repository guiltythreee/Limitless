/**
 * Resolve script src attributes against the document URL using browser URL semantics.
 * Return same-origin pathnames so relative and root-absolute references compare equally.
 */
export function homepageScriptPaths(html, documentUrl) {
  const pageUrl = new URL(documentUrl);
  const scriptTags = html.matchAll(/<script\\b[^>]*\\bsrc\\s*=\\s*(?:"([^"]+)"|'([^']+)'|([^\\s>]+))[^>]*>/gi);
  const paths = new Set();

  for (const match of scriptTags) {
    const source = match[1] ?? match[2] ?? match[3];
    try {
      const resolved = new URL(source, pageUrl);
      if (resolved.origin === pageUrl.origin) paths.add(resolved.pathname);
    } catch {
      // Ignore malformed script URLs; the expected asset assertion will report omissions.
    }
  }

  return paths;
}
