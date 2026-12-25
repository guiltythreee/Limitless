"use client";

// One header for every Probability page. Global links come from the shared registry
// (shared/site-nav.mjs), so they can never drift from the rest of Limitless. A second row holds the
// section's own links (Studies / Question bank) and any page-specific controls (children).
// Theme: the shared site setting (limitless.site.theme), kept in sync with the account menu.

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { SITE_NAV, hrefFor } from "../../../shared/site-nav.mjs";
import { buildGlobalNav, buildLocalNav, homeHref, themeButtonLabel } from "../../../shared/studies/site-header-model";
import { readSiteTheme, subscribeSiteTheme, toggleSiteTheme, type SiteTheme } from "../../../shared/studies/site-theme";

export type ProbabilityPlace = "course" | "studies" | "practice";

const LOCAL_LINKS: readonly { id: ProbabilityPlace; label: string; href: string }[] = [
  { id: "studies", label: "Studies", href: "/studies/" },
  { id: "practice", label: "Question bank", href: "/practice/" },
];

function useSiteTheme() {
  const [theme, setTheme] = useState<SiteTheme>("dark");
  useEffect(() => {
    setTheme(readSiteTheme());
    // The account menu has its own theme switch; follow it.
    return subscribeSiteTheme(setTheme);
  }, []);
  const toggle = () => setTheme(toggleSiteTheme());
  return { theme, toggle };
}

export default function SiteHeader({
  root,
  current,
  children,
}: {
  /** Relative path from this page back to the Limitless site root, e.g. "../../". */
  root: string;
  /** Which Probability page this is, for the section row. */
  current?: ProbabilityPlace;
  /** Optional page-specific controls shown alongside the course's local navigation. */
  children?: ReactNode;
}) {
  const { theme, toggle } = useSiteTheme();
  const globalNav = buildGlobalNav(SITE_NAV, hrefFor, root);
  const localLinks = current === "practice" ? LOCAL_LINKS : [];
  const localNav = buildLocalNav(localLinks, current);
  return (
    <header className="probability-app-header sticky top-0 z-30 border-b border-gold/15 bg-ink/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 lg:px-10">
        <a href={homeHref(SITE_NAV, hrefFor, root)} className="serif text-lg tracking-wide text-parchment" aria-label="Limitless home">∞ Limitless</a>
        <nav aria-label="Site navigation" className="hidden items-center gap-x-5 text-[10px] uppercase tracking-[.15em] text-dim md:flex">
          {globalNav.map((item) => (
            <a key={item.key} href={item.href} aria-current={item.current ? "true" : undefined} className={item.current ? "text-gold" : "hover:text-parchment"}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="topbar-actions flex items-center gap-2">
          <details className="site-navigation-disclosure relative md:hidden">
            <summary className="min-h-9 cursor-pointer list-none border border-gold/30 px-3 py-2 text-[10px] uppercase tracking-[.14em] text-gold transition hover:bg-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">Site links</summary>
            <nav aria-label="Site navigation menu" className="absolute right-0 top-full z-50 mt-2 grid min-w-56 grid-cols-2 gap-x-2 border border-gold/25 bg-ink p-2 shadow-xl">
              {globalNav.map((item) => (
                <a key={item.key} href={item.href} aria-current={item.current ? "true" : undefined} className={item.current ? "bg-gold/10 px-2 py-2 text-[10px] uppercase tracking-[.12em] text-gold" : "px-2 py-2 text-[10px] uppercase tracking-[.12em] text-dim hover:bg-gold/10 hover:text-parchment"}>
                  {item.label}
                </a>
              ))}
            </nav>
          </details>
          <button onClick={toggle} aria-label="Switch between dark and light theme" className="border border-gold/30 px-3 py-2 text-[10px] uppercase tracking-[.14em] text-gold transition hover:bg-gold/10">
            {themeButtonLabel(theme, "text")}
          </button>
        </div>
      </div>
      {(localNav.length > 0 || children) && (
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-6 gap-y-1 border-t border-gold/10 px-5 py-2 text-[10px] uppercase tracking-[.14em] text-dim lg:px-10">
          <span className="eyebrow !text-[8px] !tracking-[.2em]">The Probability Archive</span>
          <nav aria-label="Probability navigation" className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {localNav.map((l) => (
              <Link key={l.href} href={l.href} aria-current={l.current ? "page" : undefined} className={l.current ? "text-gold" : "hover:text-parchment"}>
                {l.label}
              </Link>
            ))}
          </nav>
          {children}
        </div>
      )}
    </header>
  );
}
