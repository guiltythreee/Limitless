import type { SiteTheme } from "./site-theme";
export interface GlobalNavSource { key: string; label: string; }
export interface GlobalNavLink { key: string; label: string; href: string; current: boolean; }
export interface LocalNavInput { label: string; href: string; current?: boolean; }
export interface LocalNavLink extends LocalNavInput { current: boolean; }
export const STUDY_NAV_KEY = "study";
export function buildGlobalNav(siteNav: readonly GlobalNavSource[], hrefFor: (item: any, root: string) => string, root: string, activeKey = STUDY_NAV_KEY): GlobalNavLink[] {
  return siteNav.map((item) => ({ key: item.key, label: item.label, href: hrefFor(item, root), current: item.key === activeKey }));
}
export function homeHref(siteNav: readonly GlobalNavSource[], hrefFor: (item: any, root: string) => string, root: string): string {
  return hrefFor(siteNav[0], root);
}
export function buildLocalNav<T extends { id?: string } & LocalNavInput>(items: readonly T[], currentId?: string): LocalNavLink[] {
  return items.map((item) => ({ label: item.label, href: item.href, current: item.current ?? (currentId !== undefined && item.id === currentId) }));
}
export type ThemeButtonStyle = "text" | "glyph";
export function themeButtonLabel(theme: SiteTheme, style: ThemeButtonStyle): string {
  if (style === "glyph") return theme === "dark" ? "◐" : "◑";
  return theme === "dark" ? "☀ Light" : "☾ Dark";
}
