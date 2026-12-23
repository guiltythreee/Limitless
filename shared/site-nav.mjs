// Single source of truth for Limitless site-wide navigation.
// Every page's global links are generated from SITE_NAV by scripts/sync-site-nav.mjs
// and verified by `node scripts/sync-site-nav.mjs --check`.
// Edit this list (and run the script) instead of editing page headers by hand.

export const SITE_NAV = [
  { key: "home", label: "Home", icon: "⌂", path: "" },
  { key: "study", label: "Study", icon: "▤", path: "#continue-learning" },
  { key: "downloads", label: "Downloads", icon: "⇩", path: "downloads/" },
  { key: "bookkeys", label: "Bookkeys", icon: "⌨", path: "tools/typing/" },
  { key: "lectern", label: "Lectern", icon: "☰", path: "tools/lectern/" },
  { key: "competition", label: "Competition", icon: "♜", path: "competition/" },
  { key: "cp", label: "Competitive Programming", icon: "♛", path: "codeforces-red/" },
  { key: "progression", label: "Progression", icon: "✧", path: "meta/" },
];

// root = relative prefix from the page back to the site root ("" for the home page).
export function hrefFor(item, root) {
  if (item.key === "home") return root === "" ? "./" : root;
  return root + item.path;
}
