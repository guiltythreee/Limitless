import { inspectStaticExportHomepage } from "./verify-static-export-pages.mjs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const origin = process.env.LIMITLESS_PRODUCTION_ORIGIN || "https://limitless.beyondthelimits.workers.dev";
const workerVersionId = process.env.LIMITLESS_WORKER_VERSION_ID;
const ignoreText = readFileSync(new URL("../.assetsignore", import.meta.url), "utf8");
const ignoreEntries = new Set(ignoreText.split(/\r?\n/).map((line) => line.trim())
  .filter((line) => line && !line.startsWith("#")));

const requiredExclusions = [
  "probability-source/",
  "metallurgy-source/",
  "linear-algebra-source/",
  "logical-reasoning-source/",
  "statistics-source/",
  "tools/typing-next-source/",
  "**/.next/",
  "**/.source-commit",
];
for (const entry of requiredExclusions) {
  assert.ok(ignoreEntries.has(entry), `.assetsignore must exclude ${entry}`);
}

const publishedDirectories = [
  "probability/",
  "logical-reasoning/",
  "statistics/",
  "linear-algebra/",
  "metallurgy/",
  "tools/lectern/",
];
for (const directory of publishedDirectories) {
  assert.ok(!ignoreEntries.has(directory), `.assetsignore must keep published output ${directory}`);
}
console.log(`Static asset exclusion policy passed (${requiredExclusions.length} exclusions; ${publishedDirectories.length} published module roots retained).`);

if (process.argv.includes("--check-config")) process.exit(0);

assert.match(
  workerVersionId || "",
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
  "Production verification must pin requests to the exact newly deployed Worker version.",
);
const versionHeaders = {
  "Cloudflare-Workers-Version-Overrides": `limitless="${workerVersionId}"`,
};
console.log(`Pinning production smoke requests to Worker version ${workerVersionId}.`);

const routes = [
  "/probability/",
  "/probability/studies/",
  "/logical-reasoning/",
  "/logical-reasoning/studies/",
  "/statistics/",
  "/statistics/studies/",
  "/linear-algebra/",
  "/linear-algebra/studies/",
  "/metallurgy/",
  "/metallurgy/mt200/",
  "/tools/lectern/",
  "/internal/dev-dashboard/",
];

const lecternViewerAssets = [
  { path: "/tools/lectern/vendor/pdf_viewer.css", contentType: /text\/css/i },
  { path: "/tools/lectern/vendor/images/altText_add.svg", contentType: /image\/svg\+xml/i },
  { path: "/tools/lectern/vendor/images/altText_disclaimer.svg", contentType: /image\/svg\+xml/i },
  { path: "/tools/lectern/vendor/images/altText_done.svg", contentType: /image\/svg\+xml/i },
  { path: "/tools/lectern/vendor/images/altText_spinner.svg", contentType: /image\/svg\+xml/i },
  { path: "/tools/lectern/vendor/images/altText_warning.svg", contentType: /image\/svg\+xml/i },
  { path: "/tools/lectern/vendor/images/cursor-editorFreeHighlight.svg", contentType: /image\/svg\+xml/i },
  { path: "/tools/lectern/vendor/images/cursor-editorFreeText.svg", contentType: /image\/svg\+xml/i },
  { path: "/tools/lectern/vendor/images/cursor-editorInk.svg", contentType: /image\/svg\+xml/i },
  { path: "/tools/lectern/vendor/images/cursor-editorTextHighlight.svg", contentType: /image\/svg\+xml/i },
  { path: "/tools/lectern/vendor/images/editor-toolbar-delete.svg", contentType: /image\/svg\+xml/i },
  { path: "/tools/lectern/vendor/images/loading-icon.gif", contentType: /image\/gif/i },
  { path: "/tools/lectern/vendor/images/messageBar_closingButton.svg", contentType: /image\/svg\+xml/i },
  { path: "/tools/lectern/vendor/images/messageBar_warning.svg", contentType: /image\/svg\+xml/i },
  { path: "/tools/lectern/vendor/images/secondaryToolbarButton-documentProperties.svg", contentType: /image\/svg\+xml/i },
  { path: "/tools/lectern/vendor/images/toolbarButton-editorHighlight.svg", contentType: /image\/svg\+xml/i },
  { path: "/tools/lectern/vendor/images/toolbarButton-menuArrow.svg", contentType: /image\/svg\+xml/i },
];
const homepageModules = new Map([
  ["/probability/", "probability"],
  ["/logical-reasoning/", "logical-reasoning"],
  ["/statistics/", "statistics"],
  ["/linear-algebra/", "linear-algebra"],
  ["/metallurgy/", "metallurgy"],
]);

const forbidden = [
  "/probability-source/package.json",
  "/metallurgy-source/package.json",
  "/linear-algebra-source/package.json",
  "/logical-reasoning-source/package.json",
  "/statistics-source/package.json",
  "/tools/typing-next-source/package.json",
  "/tools/typing-next-source/.next/BUILD_ID",
  "/probability/.source-commit",
  "/logical-reasoning/.source-commit",
  "/statistics/.source-commit",
  "/linear-algebra/.source-commit",
  "/metallurgy/.source-commit",
];

const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));
async function fetchUntil(path, predicate, expected) {
  const url = new URL(path, origin);
  let last;
  for (let attempt = 1; attempt <= 20; attempt += 1) {
    try {
      const response = await fetch(url, { cache: "no-store", redirect: "follow", headers: versionHeaders });
      if (predicate(response)) return response;
      last = new Error(`${url.pathname}: expected ${expected}, received HTTP ${response.status}`);
    } catch (error) {
      last = error;
    }
    if (attempt < 20) await wait(2000);
  }
  throw last ?? new Error(`Could not verify ${url}`);
}

for (const path of routes) {
  const response = await fetchUntil(path, (value) => value.status === 200, "HTTP 200");
  assert.match(response.headers.get("content-type") || "", /text\/html/i, `Expected HTML at ${path}`);
  const html = await response.text();
  const moduleKey = homepageModules.get(path);
  if (moduleKey) inspectStaticExportHomepage(moduleKey, html);
  assert.match(html, /<html\b/i, `Expected an HTML document at ${path}`);
  assert.ok(html.length > 500, `Expected a non-empty page at ${path}`);
  console.log(`Published module route verified: ${path}`);
}

for (const asset of lecternViewerAssets) {
  const response = await fetchUntil(asset.path, (value) => value.status === 200, "HTTP 200");
  assert.match(response.headers.get("content-type") || "", asset.contentType, `Expected the correct content type at ${asset.path}`);
  const bytes = await response.arrayBuffer();
  assert.ok(bytes.byteLength > 0, `Expected a non-empty asset at ${asset.path}`);
  console.log(`Published Lectern viewer asset verified: ${asset.path}`);
}

const anonymousDashboard = await fetchUntil("/api/internal/dev-dashboard/summary", (value) => value.status === 401, "HTTP 401 (authentication required)");
assert.match(anonymousDashboard.headers.get("cache-control") || "", /private, no-store/i, "Dashboard API responses must not be publicly cached.");
assert.equal(anonymousDashboard.headers.get("access-control-allow-origin"), null, "Dashboard API must not enable cross-origin access.");
console.log("Dashboard API rejects anonymous access and returns private no-store headers.");

const dashboardPost = await fetch(new URL("/api/internal/dev-dashboard/summary", origin), {
  method: "POST",
  cache: "no-store",
  headers: versionHeaders,
});
assert.equal(dashboardPost.status, 405, "Dashboard API must remain read-only.");
console.log("Dashboard API rejects non-GET methods.");

for (const path of forbidden) {
  await fetchUntil(path, (value) => value.status === 404 || value.status === 403, "HTTP 404/403 (not published)");
  console.log(`Build-only asset is not publicly served: ${path}`);
}

console.log(`Production static-asset verification passed: ${routes.length} routes, ${lecternViewerAssets.length} Lectern viewer assets, anonymous dashboard denial, and ${forbidden.length} excluded paths.`);
