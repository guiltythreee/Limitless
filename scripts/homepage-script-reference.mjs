export function hasSameOriginScriptReference(html, expectedPath, baseOrigin) {
  const base = new URL("/", baseOrigin);
  const sources = [...html.matchAll(/<script\\b[^>]*\\bsrc\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))/gi)];

  return sources.some((match) => {
    const source = match[1] ?? match[2] ?? match[3];
    try {
      const resolved = new URL(source, base);
      return resolved.origin === base.origin && resolved.pathname === expectedPath;
    } catch {
      return false;
    }
  });
}
