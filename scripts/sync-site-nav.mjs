#!/usr/bin/env node
// Generates the site-wide nav links on every plain-HTML page from shared/site-nav.mjs.
// Mathematics is registered as a parent landing page; its nine branches organise current and planned subjects.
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
  { file: "downloads/index.html", root: "../", current: "downloads", mode: "links", indent: "      " },
  { file: "competition/index.html", root: "../", current: "competition", mode: "links", indent: "      " },
  { file: "meta/index.html", root: "../", current: "progression", mode: "links", indent: "      " },
  { file: "codeforces-red/index.html", root: "../", current: "cp", mode: "links", indent: "      " },
  { file: "tools/typing/index.html", root: "../../", current: "bookkeys", mode: "links", indent: "      " },
  { file: "tools/math/index.html", root: "../../", current: null, mode: "links", indent: "      " },
  { file: "tools/lectern/index.html", root: "../../", current: "lectern", mode: "links", indent: "      " },
  { file: "metallurgy-source/public/topics/index.html", root: "../../", current: "study", mode: "links", indent: "      " },
  { file: "quant-trading/index.html", root: "../", current: "study", mode: "links", indent: "      " },
  { file: "game-theory/index.html", root: "../", current: "study", mode: "links", indent: "      " },
  { file: "calculus/index.html", root: "../", current: "study", mode: "links", indent: "      " },
  { file: "combinatorics/index.html", root: "../", current: "study", mode: "links", indent: "      " },
  { file: "guesstimation/index.html", root: "../", current: "study", mode: "links", indent: "      " },
  { file: "mathematics/index.html", root: "../", current: "study", mode: "links", indent: "        " },
  { file: "tooling/labs/jsxgraph/index.html", root: "../../../", current: "study", mode: "links", indent: "  " },
  { file: "tooling/labs/pyodide/index.html", root: "../../../", current: "study", mode: "links", indent: "  " },
  { file: "computer-science/index.html", root: "../", current: "study", mode: "links", indent: "      " },
  { file: "humanities/index.html", root: "../", current: "study", mode: "links", indent: "      " },
  { file: "explore/index.html", root: "../", current: "study", mode: "links", indent: "      " },
  { file: "studies-design-system/index.html", root: "../", current: "study", mode: "links", indent: "      " },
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

// ---- Discovery: new pages and apps must be registered, or explicitly deferred ----
// Generated output and build folders are never checked.
const SKIP_DIRS = new Set(["node_modules", ".git", ".next", "out", "_next", "metallurgy", "probability", "logical-reasoning", "linear-algebra", "statistics", "bookkeys-app"]);
// Next.js apps whose pages must use <SiteHeader> (checked strictly below).
const NEXT_APPS = ["metallurgy-source/app", "probability-source/app"];
// Next.js apps not migrated yet. They are listed so a new app can't be forgotten.
const PENDING_APPS = ["tools/typing-next-source/src/app", "logical-reasoning-source/app", "linear-algebra-source/app", "statistics-source/app"];

// Standalone authoring/demo tools are deliberately outside the learner-facing site nav.
// Each exemption is exact-path scoped and must be removed when the page becomes a published route.
const DEFERRED_PAGES = new Map([
  ["internal/dev-dashboard/index.html", "owner-only internal dashboard; intentionally excluded from learner-facing navigation"],
  ["codeforces-red/wasm-prototype/index.html", "CI-only local compiler prototype; intentionally excluded from learner-facing navigation and production exports"],
  ["tooling/labs/pyodide/index.html", "isolated browser Python lab pilot; not yet a published course route"],
  ["tooling/labs/jsxgraph/index.html", "isolated interactive maths pilot; not yet a published course route"],
]);

function findFiles(dir, match, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) findFiles(p, match, out);
    else if (match(name)) out.push(p);
  }
  return out;
}
const rel = (p) => p.slice(ROOT.length + 1).split("\\").join("/");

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
// (a) Every source HTML page must be registered in PAGES (redirect stubs are exempt).
const registered = new Set(PAGES.map((p) => p.file));
for (const p of findFiles(ROOT, (n) => n === "index.html")) {
  const file = rel(p);
  if (registered.has(file)) continue;
  if (DEFERRED_PAGES.has(file)) {
    console.log(`site-nav: explicitly deferred -> ${file} (${DEFERRED_PAGES.get(file)})`);
    continue;
  }
  if (/http-equiv=["']refresh["']/i.test(readFileSync(p, "utf8"))) continue;
  console.error(`UNREGISTERED PAGE: ${file}  -> add it to PAGES in scripts/sync-site-nav.mjs (and add the site-nav markers)`);
  failed++;
}

// (b) Every Next.js app (any */app/layout.tsx) must be strict or explicitly pending.
const known = new Set([...NEXT_APPS, ...PENDING_APPS]);
for (const p of findFiles(ROOT, (n) => n === "layout.tsx")) {
  const appDir = rel(p).replace(/\/layout\.tsx$/, "");
  if (!appDir.endsWith("/app") || known.has(appDir)) continue;
  console.error(`UNREGISTERED APP: ${appDir}  -> add it to NEXT_APPS (strict) or PENDING_APPS`);
  failed++;
}

// (c) Strict apps: every page uses <SiteHeader> and never a hand-written <header>.
for (const app of NEXT_APPS) {
  for (const p of findFiles(join(ROOT, app), (n) => n === "page.tsx")) {
    const src = readFileSync(p, "utf8");
    if (/<header[\s>]/.test(src)) { console.error(`HAND-WRITTEN HEADER: ${rel(p)}`); failed++; }
    else if (!src.includes("<SiteHeader")) { console.error(`NO SiteHeader: ${rel(p)}`); failed++; }
  }
}
if (check) for (const app of PENDING_APPS) console.log(`site-nav: pending migration -> ${app}`);
if (failed) process.exit(1);
console.log(check ? `site-nav: ${PAGES.length} HTML pages and ${NEXT_APPS.length} Next apps match the registry` : "site-nav: pages synced");
