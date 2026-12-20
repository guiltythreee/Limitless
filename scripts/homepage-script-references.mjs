/**
 * Resolve actual script src attributes against the document URL using browser URL semantics.
 * Return same-origin pathnames so relative and root-absolute references compare equally.
 */
export function homepageScriptPaths(html, documentUrl) {
  const pageUrl = new URL(documentUrl);
  const paths = new Set();

  for (const scriptTag of html.matchAll(/<script\b([^>]*)>/gi)) {
    // Require whitespace or the start of the attribute list before "src".
    // A word-boundary-only expression also matches the suffix in "data-src".
    const srcAttribute = scriptTag[1].match(/(?:^|\s)src\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>]+))/i);
    if (!srcAttribute) continue;

    const source = srcAttribute[1] ?? srcAttribute[2] ?? srcAttribute[3];
    try {
      const resolved = new URL(source, pageUrl);
      if (resolved.origin === pageUrl.origin) paths.add(resolved.pathname);
    } catch {
      // Ignore malformed script URLs; the expected asset assertion reports omissions.
    }
  }

  return paths;
}
