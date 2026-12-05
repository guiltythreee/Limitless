import Link from "next/link";
import { SITE_NAV, hrefFor } from "../../../shared/site-nav.mjs";
import { HUB_COURSES } from "../courses/hub-courses";

// One header for every Metallurgy page. Global links come from the shared
// registry (shared/site-nav.mjs); each page only adds its own section links.
export type LocalNavItem = { label: string; href: string; current?: boolean };

type Props = {
  /** Relative path from this page back to the Limitless site root, e.g. "../../". */
  root: string;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  /** Section-local links (Next routes inside Metallurgy). */
  local?: LocalNavItem[];
};

// Course switcher: derived from HUB_COURSES, so a new course appears automatically.
export const METALLURGY_COURSE_LINKS = (currentId?: string): LocalNavItem[] => [
  { label: "Disciplines", href: "/" },
  ...HUB_COURSES.map((course) => ({
    label: course.code,
    href: `/${course.route}/`,
    current: course.id === currentId,
  })),
];

export default function SiteHeader({ root, theme, onToggleTheme, local = [] }: Props) {
  return (
    <header className="navbar site-header-shared">
      <a className="brand" href={hrefFor(SITE_NAV[0], root)} aria-label="Limitless home">∞ Limitless</a>
      <nav className="nav-links" aria-label="Site navigation">
        {SITE_NAV.map((item: { key: string; label: string }) => (
          <a
            key={item.key}
            href={hrefFor(item as never, root)}
            aria-current={item.key === "study" ? "true" : undefined}
          >
            {item.label}
          </a>
        ))}
        <button className="theme-toggle" onClick={onToggleTheme} aria-label="Switch theme">
          {theme === "dark" ? "◐" : "◑"}
        </button>
      </nav>
      {local.length > 0 && (
        <nav className="section-nav" aria-label="Metallurgy navigation">
          {local.map((item) => (
            <Link key={item.href} href={item.href} aria-current={item.current ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
