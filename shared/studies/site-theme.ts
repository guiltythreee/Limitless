/**
 * The one site-theme contract for study apps. Framework-neutral: no React or Next.
 * The key and event remain compatible with the account menu and hub pages.
 */
export type SiteTheme = "dark" | "light";
export const SITE_THEME_KEY = "limitless.site.theme";
export const SITE_THEME_EVENT = "limitless:themechange";
export function normalizeSiteTheme(value: unknown): SiteTheme { return value === "light" ? "light" : "dark"; }
export function oppositeSiteTheme(theme: SiteTheme): SiteTheme { return theme === "light" ? "dark" : "light"; }
export function readSiteTheme(doc: Document | undefined = globalThis.document): SiteTheme {
  return normalizeSiteTheme(doc?.documentElement?.dataset?.theme);
}
export function applySiteTheme(next: SiteTheme, doc: Document | undefined = globalThis.document): SiteTheme {
  if (!doc) return next;
  doc.documentElement.dataset.theme = next;
  try { doc.defaultView?.localStorage?.setItem(SITE_THEME_KEY, next); } catch { /* storage unavailable */ }
  const Ctor = (doc.defaultView as any)?.CustomEvent ?? (globalThis as any).CustomEvent;
  if (Ctor) doc.dispatchEvent(new Ctor(SITE_THEME_EVENT, { detail: { theme: next } }));
  return next;
}
export function toggleSiteTheme(doc: Document | undefined = globalThis.document): SiteTheme {
  return applySiteTheme(oppositeSiteTheme(readSiteTheme(doc)), doc);
}
export function subscribeSiteTheme(listener: (theme: SiteTheme) => void, doc: Document | undefined = globalThis.document): () => void {
  if (!doc) return () => undefined;
  const handler = () => listener(readSiteTheme(doc));
  doc.addEventListener(SITE_THEME_EVENT, handler);
  return () => doc.removeEventListener(SITE_THEME_EVENT, handler);
}
