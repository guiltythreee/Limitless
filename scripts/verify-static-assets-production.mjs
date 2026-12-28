import { inspectStaticExportHomepage } from "./verify-static-export-pages.mjs";
import { homepageScriptPaths } from "./homepage-script-references.mjs";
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
  "tools/lectern/vendor-build/",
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
  "explore/",
  "guesstimation/",
  "tools/lectern/",
  "downloads/",
];
for (const directory of publishedDirectories) {
  assert.ok(!ignoreEntries.has(directory), `.assetsignore must keep published output ${directory}`);
}
console.log(`Static asset exclusion policy passed (${requiredExclusions.length} exclusions; ${publishedDirectories.length} published route roots retained).`);

// A bare "worker.js" also hides the offline compiler's worker.js, which breaks its download.
assert.ok(ignoreEntries.has("/worker.js") && !ignoreEntries.has("worker.js"),
  ".assetsignore must exclude only the root worker.js");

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
  "/metallurgy/semester-four/mt251/",
  "/metallurgy/semester-four/mt252/",
  "/metallurgy/semester-four/mt253/",
  "/metallurgy/semester-four/mt254/",
  "/metallurgy/semester-four/mt255/",
  "/metallurgy/semester-four/mt256/",
  "/metallurgy/mt200/",
  "/metallurgy/mt200/practice/",
  "/explore/",
  "/codeforces-red/",
  ...(process.env.LIMITLESS_READ_ONLY === "1" ? [] : ["/guesstimation/"]),
  "/calculus/",
  "/game-theory/",
  "/tools/lectern/",
  ...(process.env.LIMITLESS_READ_ONLY === "1" ? [] : ["/downloads/"]),
  "/internal/dev-dashboard/",
];
const mt200PaperAssets = [
  { id: "I", expectedQuestions: 22, questions: "/metallurgy/data/mt200/papers/paper-i.md", solutions: "/metallurgy/data/mt200/solutions/paper-i.md" },
  { id: "II", expectedQuestions: 22, questions: "/metallurgy/data/mt200/papers/paper-ii.md", solutions: "/metallurgy/data/mt200/solutions/paper-ii.md" },
  { id: "III", expectedQuestions: 22, questions: "/metallurgy/data/mt200/papers/paper-iii.md", solutions: "/metallurgy/data/mt200/solutions/paper-iii.md" },
  { id: "IV", expectedQuestions: 21, questions: "/metallurgy/data/mt200/papers/paper-iv.md", solutions: "/metallurgy/data/mt200/solutions/paper-iv.md" },
];
const lecternViewerAssets = [
  { path: "/tools/lectern/vendor/pdf-lib.min.js", contentType: /(?:application|text)\/(?:javascript|ecmascript)/i },
  { path: "/tools/lectern/vendor/pdf-lib.LICENSE.txt", contentType: /text\/plain/i },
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
  { path: "/tools/lectern/offline-manifest.json", contentType: /json/i },
  { path: "/tools/lectern/offline-sw.js", contentType: /javascript|ecmascript/i },
  { path: "/tools/lectern/offline.js", contentType: /javascript|ecmascript/i },
  { path: "/tools/lectern/vendor/epub.min.js", contentType: /javascript|ecmascript/i },
  { path: "/tools/lectern/vendor/epubjs.LICENSE.txt", contentType: /text|plain/i },
  { path: "/tools/lectern/vendor/epubjs.VERSION.txt", contentType: /text|plain/i },
  { path: "/tools/lectern/vendor/jszip.min.js", contentType: /javascript|ecmascript/i },
  { path: "/tools/lectern/vendor/jszip.LICENSE.txt", contentType: /text|plain/i },
  { path: "/tools/lectern/epub-reader.mjs", contentType: /javascript|ecmascript/i },
  { path: "/tools/lectern/epub-viewer.mjs", contentType: /javascript|ecmascript/i },
  { path: "/shared/epub/epub-reader.mjs", contentType: /javascript|ecmascript/i },
  { path: "/shared/epub/normalize.mjs", contentType: /javascript|ecmascript/i },
  { path: "/shared/epub/chapter-splitter.mjs", contentType: /javascript|ecmascript/i },
  { path: "/shared/pdf/chapter-splitter.mjs", contentType: /javascript|ecmascript/i },
  { path: "/shared/pdf/chapter-metadata.mjs", contentType: /javascript|ecmascript/i },
  { path: "/shared/pdf/chapter-detection.mjs", contentType: /javascript|ecmascript/i },
];
const requiredLecternViewerAssets = process.env.LIMITLESS_READ_ONLY === "1" &&
  process.env.LIMITLESS_EXPECT_LECTERN_PDF_LIB !== "1"
  ? lecternViewerAssets.filter(asset => !asset.path.includes("/pdf-lib."))
  : lecternViewerAssets;
const homepageAssets = [
  { path: "/hub-theme.js", contentType: /(?:application|text)\/(?:javascript|ecmascript)/i },
  { path: "/limitless.js", contentType: /(?:application|text)\/(?:javascript|ecmascript)/i },
  { path: "/studies-catalog.js", contentType: /(?:application|text)\/(?:javascript|ecmascript)/i },
  { path: "/home-dashboard.js", contentType: /(?:application|text)\/(?:javascript|ecmascript)/i },
  { path: "/site-search.js", contentType: /(?:application|text)\/(?:javascript|ecmascript)/i },
];
const standaloneCourseAssets = [
  { path: "/shared/offline/standalone-export.js", contentType: /(?:javascript|ecmascript)/i },
];
const explorationAssets = [
  { path: "/theme.css", contentType: /text\/css/i },
  { path: "/site-theme.js", contentType: /(?:javascript|ecmascript)/i },
  { path: "/humanities/humanities.css", contentType: /text\/css/i },
  { path: "/shared/studies/learner-experience.css", contentType: /text\/css/i },
  { path: "/humanities/humanities.js", contentType: /(?:javascript|ecmascript)/i },
  { path: "/humanities/graph/graph-data.mjs", contentType: /(?:javascript|ecmascript)/i },
  { path: "/humanities/graph/knowledge-graph.mjs", contentType: /(?:javascript|ecmascript)/i },
];
const codeforcesAssets = [
  ...(process.env.LIMITLESS_INCLUDE_CODEFORCES_WORKSPACE_NAVIGATION === "1" ? [
    { path: "/codeforces-red/workspace.html", contentType: /text\/html/i },
    { path: "/codeforces-red/virtual-contests.html", contentType: /text\/html/i },
    { path: "/codeforces-red/workspace.mjs", contentType: /(?:javascript|ecmascript)/i },
    { path: "/codeforces-red/workspace-ids.mjs", contentType: /(?:javascript|ecmascript)/i },
    { path: "/codeforces-red/contest-round.mjs", contentType: /(?:javascript|ecmascript)/i },
    { path: "/codeforces-red/workspace-navigation.css", contentType: /text.*css/i },
  ] : []),
  { path: "/codeforces-red/codeforces-red.js", contentType: /(?:javascript|ecmascript)/i },
  { path: "/codeforces-red/codeforces-problems.js", contentType: /(?:javascript|ecmascript)/i },
  ...(process.env.LIMITLESS_READ_ONLY === "1" ? [] : [
    { path: "/codeforces-red/codeforces-analytics-ui.js", contentType: /(?:javascript|ecmascript)/i },
    { path: "/codeforces-red/codeforces-analytics.mjs", contentType: /(?:javascript|ecmascript)/i },
    { path: "/competition/learning-intelligence.mjs", contentType: /(?:javascript|ecmascript)/i },
    { path: "/shared/studies/intelligence.mjs", contentType: /(?:javascript|ecmascript)/i },
  ]),
  ...(process.env.LIMITLESS_INCLUDE_CODEFORCES_SUBMISSION_STATE === "1" ? [{ path: "/codeforces-red/codeforces-submission-state.mjs", contentType: /(?:javascript|ecmascript)/i }] : []),
  { path: "/codeforces-red/codeforces-practice.js", contentType: /(?:javascript|ecmascript)/i },
  ...(process.env.LIMITLESS_INCLUDE_CODEFORCES_EXECUTION_PROVIDER === "1" ? [{ path: "/codeforces-red/codeforces-execution.js", contentType: /(?:javascript|ecmascript)/i }] : []),
  ...(process.env.LIMITLESS_INCLUDE_CODEFORCES_STRESS_WORKBENCH === "1" ? [
    { path: "/codeforces-red/codeforces-stress.js", contentType: /(?:javascript|ecmascript)/i },
    { path: "/codeforces-red/codeforces-stress-generators.js", contentType: /(?:javascript|ecmascript)/i },
    { path: "/codeforces-red/codeforces-stress-workbench.js", contentType: /(?:javascript|ecmascript)/i },
  ] : []),
  { path: "/codeforces-red/storage-health-core.js", contentType: /(?:javascript|ecmascript)/i },
  { path: "/codeforces-red/storage-health-ui.js", contentType: /(?:javascript|ecmascript)/i },
  { path: "/codeforces-red/storage-health.css", contentType: /text.*css/i },
  { path: "/codeforces-red/codeforces-offline.js", contentType: /(?:javascript|ecmascript)/i },
  { path: "/codeforces-red/codeforces-offline-sw.js", contentType: /(?:javascript|ecmascript)/i },
  { path: "/codeforces-red/codeforces-problems.css", contentType: /text.*css/i },
];
const downloadsAssets = process.env.LIMITLESS_READ_ONLY === "1" ? [] : [
  ...(process.env.LIMITLESS_INCLUDE_CODEFORCES_WORKSPACE_NAVIGATION === "1" ? [{ path: "/downloads/math-offline.mjs", contentType: /(?:javascript|ecmascript)/i }] : []),
  { path: "/downloads/downloads.css", contentType: /text\/css/i },
  { path: "/downloads/downloads.mjs", contentType: /(?:javascript|ecmascript)/i },
  { path: "/downloads/downloads-sw.js", contentType: /(?:javascript|ecmascript)/i },
  { path: "/shared/offline/downloads-manager.mjs", contentType: /(?:javascript|ecmascript)/i },
  { path: "/shared/offline/downloads-adapter-registry.mjs", contentType: /(?:javascript|ecmascript)/i },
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
  "/tools/lectern/vendor-build/package.json",
  "/tools/lectern/vendor-build/package-lock.json",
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

async function fetchTextUntil(path, predicate, expected) {
  const url = new URL(path, origin);
  let last;
  for (let attempt = 1; attempt <= 20; attempt += 1) {
    try {
      const response = await fetch(url, { cache: "no-store", redirect: "follow", headers: versionHeaders });
      const body = await response.text();
      if (predicate(response, body)) return { response, body };
      const scriptSources = [...body.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)].map(match => match[1]);
      last = new Error(`${url.pathname}: expected ${expected}; received HTTP ${response.status}; observed script sources: ${scriptSources.join(", ") || "(none)"}`);
    } catch (error) {
      last = error;
    }
    if (attempt < 20) await wait(2000);
  }
  throw last ?? new Error(`Could not verify ${url}`);
}

const expectedCodeforcesScripts = [
  "codeforces-practice.js",
  ...(process.env.LIMITLESS_INCLUDE_CODEFORCES_EXECUTION_PROVIDER === "1" ? ["codeforces-execution.js"] : []),
  ...(process.env.LIMITLESS_INCLUDE_CODEFORCES_STRESS_WORKBENCH === "1" ? ["codeforces-stress.js", "codeforces-stress-generators.js", "codeforces-stress-workbench.js"] : []),
  "storage-health-core.js",
  "storage-health-ui.js",
  "codeforces-offline.js",
  "codeforces-problems.js",
  ...(process.env.LIMITLESS_READ_ONLY === "1" ? [] : ["codeforces-analytics-ui.js"]), // analytics.mjs is dynamically imported and verified as a standalone asset below.
];

for (const path of routes) {
  let response;
  let html;
  if (path === "/codeforces-red/") {
    const result = await fetchTextUntil(
      path,
      (value, body) => value.status === 200 &&
        body.includes('id="cf-practice-workspace"') &&
        expectedCodeforcesScripts.every(script => body.includes(script)),
      `HTTP 200 with the Codeforces workspace and scripts: ${expectedCodeforcesScripts.join(", ")}`,
    );
    response = result.response;
    html = result.body;
  } else {
    response = await fetchUntil(path, (value) => value.status === 200, "HTTP 200");
    html = await response.text();
  }
  assert.match(response.headers.get("content-type") || "", /text\/html/i, "Expected HTML at " + path);
  const moduleKey = homepageModules.get(path);
  if (moduleKey) inspectStaticExportHomepage(moduleKey, html);
  assert.match(html, /<html\b/i, `Expected an HTML document at ${path}`);
  assert.ok(html.length > 500, `Expected a non-empty page at ${path}`);
  if (path === "/explore/") {
    assert.match(html, /<title>Interdisciplinary Exploration — Limitless<\/title>/,
      "Interdisciplinary Exploration production route must render its actual hub page");
    for (const marker of ['id="hm-exploration"', 'id="hm-empty-state"', 'id="hm-search"', 'id="hm-explorer-section"', "../humanities/humanities.js"]) {
      assert.ok(html.includes(marker), `Interdisciplinary Exploration route is missing its graph workspace marker: ${marker}`);
    }
  }
  if (path === "/codeforces-red/") {
    assert.match(html, /id="cf-practice-workspace"/, "Codeforces production route must include the integrated practice workspace");
    for (const script of expectedCodeforcesScripts) {
      assert.ok(html.includes(script), `Codeforces production route is missing ${script}`);
    }
  }
  if (path === "/metallurgy/mt200/practice/") {
    for (const marker of ["MT200 · Practice workspace", "Work through the papers", "MT200 study utilities"]) {
      assert.ok(html.includes(marker), `MT200 practice page is missing its learner-facing workspace marker: ${marker}`);
    }
  }
  const semesterFourCourseCode = path.match(/^\/metallurgy\/semester-four\/(mt25[1-6])\/$/)?.[1]?.toUpperCase();
  if (semesterFourCourseCode) {
    assert.ok(html.includes(`${semesterFourCourseCode}<!-- --> · PROGRAMME CORE`),
      `${semesterFourCourseCode} route must render its own course identity`);
    assert.match(html, /class="semester-four-scope-note" role="note">Provisional 2025 NITK curriculum track — awaiting independent academic review\./,
      `${semesterFourCourseCode} route must retain its provisional 2025 cohort notice`);
    assert.ok(html.includes("this is not the Semester 4 plan for students admitted from AY 2026–27."),
      `${semesterFourCourseCode} route must not be presented as the 2026–27 curriculum`);
  }
  if (path === "/downloads/") {
    for (const marker of ["Downloads — Limitless", 'id="downloads-list"', 'id="downloads-search"', "downloads.mjs"]) {
      assert.ok(html.includes(marker), `Downloads production route is missing its manager shell marker: ${marker}`);
    }
  }
  if (path === "/guesstimation/") {
    assert.match(html, /<title>Guesstimation — Limitless Studies<\/title>/,
      "Guesstimation production route must render its actual lesson page");
    assert.match(html, /id="guesstimation-title">Guesstimation<\/h1>/,
      "Guesstimation production route must expose its page heading");
    assert.ok(html.includes("Practice: make your estimate"),
      "Guesstimation production route must expose its learner practice workflow");
  }
  if (path === "/calculus/") {
    assert.match(html, /<title>Calculus — Limitless Studies<\/title>/,
      "Calculus production route must render its actual lesson page");
    if (process.env.LIMITLESS_READ_ONLY !== "1") {
      assert.ok(html.includes('data-offline-export-filename="Limitless-Calculus-Offline.html"'),
        "Calculus production route must expose its standalone offline download");
    }
  }
  if (path === "/game-theory/") {
    assert.match(html, /<title>Game Theory — Limitless Studies<\/title>/,
      "Game Theory production route must render its actual lesson page");
    if (process.env.LIMITLESS_READ_ONLY !== "1") {
      assert.ok(html.includes('data-offline-export-filename="Limitless-Game-Theory-Offline.html"'),
        "Game Theory production route must expose its standalone offline download");
    }
  }
  console.log(`Published route verified: ${path}`);
}

// Verify the actual public homepage and every deferred script it references.
const rootHomepage = await fetchUntil("/", (value) => value.status === 200, "HTTP 200");
assert.match(rootHomepage.headers.get("content-type") || "", /text\/html/i, "Expected HTML at the root homepage");
const rootHtml = await rootHomepage.text();
assert.match(rootHtml, /<html\b/i, "Expected a root HTML document");
const rootUrl = new URL("/", origin);
const rootScriptPaths = homepageScriptPaths(rootHtml, rootUrl);
for (const asset of homepageAssets) {
  assert.ok(rootScriptPaths.has(asset.path), `Root homepage does not reference expected script ${asset.path}`);
}
console.log("Root homepage verified with all five expected deferred script references.");

for (const asset of homepageAssets) {
  const response = await fetchUntil(asset.path, (value) => value.status === 200, "HTTP 200");
  assert.match(response.headers.get("content-type") || "", asset.contentType, `Expected JavaScript content type at ${asset.path}`);
  const bytes = await response.arrayBuffer();
  assert.ok(bytes.byteLength > 0, `Expected a non-empty JavaScript asset at ${asset.path}`);
  console.log(`Published homepage script verified: ${asset.path}`);
}

if (process.env.LIMITLESS_READ_ONLY !== "1") {
  for (const asset of standaloneCourseAssets) {
    const response = await fetchUntil(asset.path, (value) => value.status === 200, "HTTP 200");
    assert.match(response.headers.get("content-type") || "", asset.contentType, `Expected the correct content type at ${asset.path}`);
    const bytes = await response.arrayBuffer();
    assert.ok(bytes.byteLength > 0, `Expected a non-empty asset at ${asset.path}`);
    console.log(`Published standalone course exporter verified: ${asset.path}`);
  }
}

for (const asset of explorationAssets) {
  const response = await fetchUntil(asset.path, (value) => value.status === 200, "HTTP 200");
  assert.match(response.headers.get("content-type") || "", asset.contentType, `Expected the correct content type at ${asset.path}`);
  const bytes = await response.arrayBuffer();
  assert.ok(bytes.byteLength > 0, `Expected a non-empty asset at ${asset.path}`);
  console.log(`Published Interdisciplinary Exploration asset verified: ${asset.path}`);
}

for (const asset of codeforcesAssets) {
  const response = await fetchUntil(asset.path, (value) => value.status === 200, "HTTP 200");
  assert.match(response.headers.get("content-type") || "", asset.contentType, `Expected the correct content type at ${asset.path}`);
  const bytes = await response.arrayBuffer();
  assert.ok(bytes.byteLength > 0, `Expected a non-empty asset at ${asset.path}`);
  console.log(`Published Codeforces asset verified: ${asset.path}`);
}

for (const asset of downloadsAssets) {
  const response = await fetchUntil(asset.path, (value) => value.status === 200, "HTTP 200");
  assert.match(response.headers.get("content-type") || "", asset.contentType, `Expected the correct content type at ${asset.path}`);
  const bytes = await response.arrayBuffer();
  assert.ok(bytes.byteLength > 0, `Expected a non-empty asset at ${asset.path}`);
  console.log(`Published Downloads manager asset verified: ${asset.path}`);
}

if (process.env.LIMITLESS_READ_ONLY !== "1") {
  const downloadsScriptResponse = await fetchUntil("/downloads/downloads.mjs", (value) => value.status === 200, "HTTP 200");
const downloadsScript = await downloadsScriptResponse.text();
assert.match(downloadsScript, /register\("\.\/downloads-sw\.js", \{ scope: "\.\/" \}\)/, "Downloads manager must register only its section-scoped service worker");
const downloadsManagerResponse = await fetchUntil("/shared/offline/downloads-manager.mjs", value => value.status === 200, "HTTP 200");
const downloadsManagerScript = await downloadsManagerResponse.text();
assert.ok(downloadsManagerScript.includes("./downloads-adapter-registry.mjs"), "Downloads manager must load its shared adapter registry");
const downloadsWorkerResponse = await fetchUntil("/downloads/downloads-sw.js", (value) => value.status === 200, "HTTP 200");
const downloadsWorker = await downloadsWorkerResponse.text();
assert.match(downloadsWorker, /limitless-downloads-shell-/);
assert.match(downloadsWorker, /SHELL_PATHS/);
  assert.match(downloadsWorker, /url\.origin !== self\.location\.origin/);
  console.log("Downloads manager production route and /downloads-only worker contract verified.");
}

for (const asset of requiredLecternViewerAssets) {
  const response = await fetchUntil(asset.path, (value) => value.status === 200, "HTTP 200");
  assert.match(response.headers.get("content-type") || "", asset.contentType, `Expected the correct content type at ${asset.path}`);
  const bytes = await response.arrayBuffer();
  assert.ok(bytes.byteLength > 0, `Expected a non-empty asset at ${asset.path}`);
  console.log(`Published Lectern viewer asset verified: ${asset.path}`);
}

const lecternOfflineManifestResponse = await fetchUntil("/tools/lectern/offline-manifest.json", value => value.status === 200, "HTTP 200");
const lecternOfflineManifest = await lecternOfflineManifestResponse.json();
for (const path of [
  "/shared/epub/chapter-splitter.mjs",
  "/shared/epub/epub-reader.mjs",
  "/shared/pdf/chapter-splitter.mjs",
  "/shared/pdf/chapter-metadata.mjs",
  "/shared/pdf/chapter-detection.mjs",
]) {
  assert.ok(lecternOfflineManifest.assets?.includes(path), `Lectern offline manifest is missing ${path}`);
}
console.log("Lectern offline manifest includes EPUB and PDF chapter-splitting modules.");

function mt200QuestionIds(source) {
  const matches = [...source.matchAll(/^[ \t]*([A-D]\d{1,2})\.[ \t]*/gm)];
  return matches.map((match, index) => {
    const start = match.index ?? 0;
    const end = index + 1 < matches.length ? (matches[index + 1].index ?? source.length) : source.length;
    return source.slice(start, end).trim();
  }).filter((question) => question.length > 12).map((question) => {
    const heading = question.match(/^[ \t]*([A-D]\d{1,2})\./);
    return heading?.[1] ?? "";
  }).filter(Boolean);
}

function mt200SolutionFor(source, id) {
  const headings = [...source.matchAll(/^[ \t]*([A-D]\d{1,2})(?=[ \t.)])/gm)];
  const index = headings.findIndex((heading) => heading[1] === id);
  if (index < 0) return "";
  const start = headings[index].index ?? 0;
  const end = index + 1 < headings.length ? (headings[index + 1].index ?? source.length) : source.length;
  return source.slice(start, end).trim();
}

for (const paper of mt200PaperAssets) {
  const questionResponse = await fetchUntil(paper.questions, (value) => value.status === 200, "HTTP 200");
  assert.match(questionResponse.headers.get("content-type") || "", /text\/(?:markdown|plain)/i, `Expected Markdown/text question data for MT200 Paper ${paper.id}`);
  const questionSource = await questionResponse.text();
  const ids = mt200QuestionIds(questionSource);
  assert.equal(ids.length, paper.expectedQuestions, `MT200 Paper ${paper.id} question count changed in production`);
  assert.equal(new Set(ids).size, ids.length, `MT200 Paper ${paper.id} contains duplicate question IDs in production`);

  const solutionResponse = await fetchUntil(paper.solutions, (value) => value.status === 200, "HTTP 200");
  assert.match(solutionResponse.headers.get("content-type") || "", /text\/(?:markdown|plain)/i, `Expected Markdown/text model solutions for MT200 Paper ${paper.id}`);
  const solutionSource = await solutionResponse.text();
  const missing = ids.filter((id) => !mt200SolutionFor(solutionSource, id));
  assert.deepEqual(missing, [], `MT200 Paper ${paper.id} is missing extractable production model solutions`);
  console.log(`MT200 Paper ${paper.id} production data verified: ${ids.length} questions and matching model solutions.`);
}

const anonymousDashboard = await fetchUntil("/api/internal/dev-dashboard/summary", (value) => value.status === 401, "HTTP 401 (authentication required)");
assert.match(anonymousDashboard.headers.get("cache-control") || "", /private, no-store/i, "Dashboard API responses must not be publicly cached.");
assert.equal(anonymousDashboard.headers.get("access-control-allow-origin"), null, "Dashboard API must not enable cross-origin access.");
console.log("Dashboard API rejects anonymous access and returns private no-store headers.");

if (process.env.LIMITLESS_READ_ONLY !== "1") {
  const dashboardPost = await fetch(new URL("/api/internal/dev-dashboard/summary", origin), {
    method: "POST",
    cache: "no-store",
    headers: versionHeaders,
  });
  assert.equal(dashboardPost.status, 405, "Dashboard API must remain read-only.");
  console.log("Dashboard API rejects non-GET methods.");
} else {
  console.log("Read-only mode enabled: no non-GET requests will be sent.");
}

for (const path of forbidden) {
  await fetchUntil(path, (value) => value.status === 404 || value.status === 403, "HTTP 404/403 (not published)");
  console.log(`Build-only asset is not publicly served: ${path}`);
}

console.log(`Production static-asset verification passed: root homepage, ${homepageAssets.length} homepage scripts, ${routes.length} routes, anonymous dashboard denial, and ${forbidden.length} excluded paths.`);


