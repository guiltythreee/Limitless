import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { buildAcademicNavigation } from "../shared/studies/academic-taxonomy.mjs";

const ROOT = resolve(".");
const TAXONOMY_PATH = resolve(ROOT, "shared/studies/academic-taxonomy.json");
const OUTPUT_PATH = resolve(ROOT, "shared/studies/academic-navigation.json");
const taxonomy = JSON.parse(await readFile(TAXONOMY_PATH, "utf8"));
const navigation = buildAcademicNavigation(taxonomy);
const output = JSON.stringify(navigation, null, 2) + "\n";

const pages = [
  {
    path: "mathematics/index.html",
    route: "mathematics/",
    className: "mathematics-breadcrumb",
    element: "div",
    homeLabel: "Home",
  },
  {
    path: "game-theory/index.html",
    route: "game-theory/",
    className: "game-theory-breadcrumb",
    element: "nav",
    homeLabel: null,
  },
  {
    path: "quant-trading/index.html",
    route: "quant-trading/",
    className: "quant-breadcrumb",
    element: "nav",
    homeLabel: "Limitless",
  },
];

const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");

function renderBreadcrumb(page) {
  const entry = navigation.routes.find((item) => item.route === page.route);
  if (!entry) throw new Error("Academic route is missing from navigation manifest: " + page.route);

  const parts = page.homeLabel
    ? ['<a href="../">' + escapeHtml(page.homeLabel) + '</a>']
    : [];
  for (let index = 0; index < entry.breadcrumbs.length; index++) {
    const crumb = entry.breadcrumbs[index];
    if (parts.length) parts.push("<span>/</span>");
    if (index === entry.breadcrumbs.length - 1) {
      parts.push("<strong>" + escapeHtml(crumb.title) + "</strong>");
      continue;
    }
    const node = navigation.nodes.find((item) => item.id === crumb.id);
    const href = node?.route
      ? "../" + node.route
      : node?.anchor
        ? "../#" + node.anchor
        : node?.href;
    if (href) {
      parts.push('<a href="' + escapeHtml(href) + '">' + escapeHtml(crumb.title) + "</a>");
    } else {
      parts.push("<span>" + escapeHtml(crumb.title) + "</span>");
    }
  }
  return '<' + page.element + ' class="' + page.className + '" aria-label="Breadcrumb">'
    + parts.join("") + "</" + page.element + ">";
}

function replaceMarkerBlock(source, start, end, replacement, path) {
  const startAt = source.indexOf(start);
  const endAt = source.indexOf(end);
  if (startAt < 0 || endAt < startAt) {
    throw new Error("Academic breadcrumb markers missing or out of order in " + path);
  }
  const lineStart = source.lastIndexOf("\n", startAt - 1) + 1;
  const indent = source.slice(lineStart, startAt);
  return source.slice(0, startAt + start.length) + "\n" + indent + replacement + "\n" + indent
    + source.slice(endAt);
}

const check = process.argv.includes("--check");
const currentManifest = await readFile(OUTPUT_PATH, "utf8").catch(() => "");
if (check && currentManifest !== output) {
  throw new Error("Academic navigation manifest is stale; run node scripts/render-academic-navigation.mjs");
}
if (!check && currentManifest !== output) await writeFile(OUTPUT_PATH, output, "utf8");

for (const page of pages) {
  const path = resolve(ROOT, page.path);
  const current = await readFile(path, "utf8");
  const next = replaceMarkerBlock(
    current,
    "<!-- academic-breadcrumb:start -->",
    "<!-- academic-breadcrumb:end -->",
    renderBreadcrumb(page),
    page.path,
  );
  if (check && next !== current) {
    throw new Error(page.path + " academic breadcrumb is stale; run node scripts/render-academic-navigation.mjs");
  }
  if (!check && next !== current) await writeFile(path, next, "utf8");
}

console.log(check
  ? "Academic navigation manifest and breadcrumb consumers are current."
  : "Academic navigation manifest and breadcrumb consumers rendered.");
