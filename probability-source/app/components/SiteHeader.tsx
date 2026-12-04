"use client";

// One header for every Probability page. Global links come from the shared registry
// (shared/site-nav.mjs), so they can never drift from the rest of Limitless. A second row holds the
// section's own links (Course / Studies / Question bank) and any page-specific controls (children).
// Theme: the shared site setting (limitless.site.theme), kept in sync with the account menu.

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { SITE_NAV, hrefFor } from "../../../shared/site-nav.mjs";

const THEME_KEY = "limitless.site.theme";

export type ProbabilityPlace = "course" | "studies" | "practice";

const LOCAL_LINKS: readonly { id: ProbabilityPlace; label: string; href: string }[] = [
  { id: "course", label: "Course", href: "/" },
  { id: "studies", label: "Studies", href: "/studies/" },
  { id: "practice", label: "Question bank", href: "/practice/" },
];

function useSiteTheme() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    const read = () => setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    read();
    // The account menu has its own theme switch; follow it.
    document.addEventListener("limitless:themechange", read);
    return () => document.removeEventListener("limitless:themechange", read);
  }, []);
  const toggle = () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch { /* storage unavailable */ }
    setTheme(next);
    document.dispatchEvent(new CustomEvent("limitless:themechange", { detail: { theme: next } }));
  };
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
  /** Page-specific controls shown in the section row (the course page's Learn / Practice / Progress tabs). */
  children?: ReactNode;
}) {
  const { theme, toggle } = useSiteTheme();
  return (
    <header className="probability-app-header sticky top-0 z-30 border-b border-gold/15 bg-ink/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 lg:px-10">
        <a href={hrefFor(SITE_NAV[0], root)} className="serif text-lg tracking-wide text-parchment" aria-label="Limitless home">∞ Limitless</a>
        <nav aria-label="Site navigation" className="order-3 flex w-full flex-wrap items-center gap-x-5 gap-y-1 text-[10px] uppercase tracking-[.15em] text-dim md:order-none md:w-auto">
          {SITE_NAV.map((item: { key: string; label: string }) => (
            <a key={item.key} href={hrefFor(item as never, root)} aria-current={item.key === "study" ? "true" : undefined} className={item.key === "study" ? "text-gold" : "hover:text-parchment"}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="topbar-actions flex items-center gap-2">
          <button onClick={toggle} aria-label="Switch between dark and light theme" className="border border-gold/30 px-3 py-2 text-[10px] uppercase tracking-[.14em] text-gold transition hover:bg-gold/10">
            {theme === "dark" ? "☀ Light" : "☾ Dark"}
          </button>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-6 gap-y-1 border-t border-gold/10 px-5 py-2 text-[10px] uppercase tracking-[.14em] text-dim lg:px-10">
        <span className="eyebrow !text-[8px] !tracking-[.2em]">The Probability Archive</span>
        <nav aria-label="Probability navigation" className="flex flex-wrap items-center gap-x-5 gap-y-1">
          {LOCAL_LINKS.map((l) => (
            <Link key={l.id} href={l.href} aria-current={l.id === current ? "page" : undefined} className={l.id === current ? "text-gold" : "hover:text-parchment"}>
              {l.label}
            </Link>
          ))}
        </nav>
        {children}
      </div>
    </header>
  );
}
