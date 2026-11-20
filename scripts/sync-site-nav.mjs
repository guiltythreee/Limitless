#!/usr/bin/env node
// Generates the site-wide nav links on every plain-HTML page from shared/site-nav.mjs.
//   node scripts/sync-site-nav.mjs          rewrite pages
//   node scripts/sync-site-nav.mjs --check  fail if any page differs from the registry
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_NAV, hrefFor } from "../shared/site-nav.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const START = "<!-- site-nav:start -->";
const END = "<!-- site-nav:end -->";

// mode "links": plain <a> list; mode "side": Home sidebar links with icons.
const PAGES = [
  { file: "index.html", root: "", current: "home", mode: "side", indent: "        " },
  { file: "competition/index.html", root: "../", current: "competition", mode: "links", indent: "      " },
  { file: "meta/index.html", root: "../", current: "progression", mode: "links", indent: "      " },
  { file: "codeforces-red/index.html", root: "../", current: "cp", mode: "links", indent: "      " },
  { file: "tools/typing/index.html", root: "../../", current: "bookkeys", mode: "links", indent: "      " },
  { file: "tools/math/index.html", root: "../../", current: null, mode: "links", indent: "      " },
];

function render(page) {
  const lines = SITE_NAV.map((item) => {
    const href = hrefFor(item, page.root);
    const isCurrent = item.key === page.current;
    if (page.mode === "side") {
      // Home links to its own sections by anchor, so "Home" stays the active marker.
      const cls = item.key === "home" ? "side-link active" : "side-link";
      const h = item.key === "home" ? "#home" : href;
      return `${page.indent}<a class="${cls}" href="${h}"><span>${item.icon}</span> ${item.label}</a>`;
    }
    const cur = isCurrent ? ' aria-current="page"' : "";
    return `${page.indent}<a href="${href}"${cur}>${item.label}</a>`;
  });
  return `${page.indent}${START}\n${lines.join("\n")}\n${page.indent}${END}`;
}

const check = process.argv.includes("--check");
let failed = 0;
for (const page of PAGES) {
  const path = join(ROOT, page.file);
  const src = readFileSync(path, "utf8");
  const re = new RegExp(`[ \\t]*${START}[\\s\\S]*?${END}`);
  if (!re.test(src)) {
    console.error(`MISSING markers: ${page.file}`);
    failed++;
    continue;
  }
  const next = src.replace(re, render(page));
  if (next !== src) {
    if (check) { console.error(`OUT OF SYNC: ${page.file}`); failed++; }
    else writeFileSync(path, next);
  }
}
// Next.js apps: every page must use the shared SiteHeader (which reads the registry)
// and must not hand-write its own header.
function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (name === "page.tsx") out.push(p);
  }
  return out;
}
const NEXT_APPS = ["metallurgy-source/app"];
for (const app of NEXT_APPS) {
  for (const p of walk(join(ROOT, app))) {
    const src = readFileSync(p, "utf8");
    const rel = p.slice(ROOT.length + 1);
    if (/<header\s+className="navbar"/.test(src)) { console.error(`HAND-WRITTEN HEADER: ${rel}`); failed++; }
    else if (!src.includes("<SiteHeader")) { console.error(`NO SiteHeader: ${rel}`); failed++; }
  }
}
if (failed) process.exit(1);
console.log(check ? `site-nav: ${PAGES.length} HTML pages and the Metallurgy app match the registry` : "site-nav: pages synced");
