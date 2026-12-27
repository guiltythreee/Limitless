import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { homepageScriptPaths } from "./homepage-script-references.mjs";
import { createFetchWithTimeout } from "./production-smoke-fetch.mjs";

const deployWorkflow = readFileSync(new URL("../.github/workflows/deploy-cloudflare.yml", import.meta.url), "utf8");
const dispatchWorkflow = readFileSync(new URL("../.github/workflows/dispatch-cloudflare-deploy.yml", import.meta.url), "utf8");
const readOnlyProductionSmokeWorkflow = readFileSync(new URL("../.github/workflows/read-only-production-smoke.yml", import.meta.url), "utf8");
const projectTracker = readFileSync(new URL("../docs/PROJECT_TRACKER.md", import.meta.url), "utf8");

const verifier = readFileSync(new URL("./verify-static-assets-production.mjs", import.meta.url), "utf8");
const fetchHelper = readFileSync(new URL("./production-smoke-fetch.mjs", import.meta.url), "utf8");
const codeforcesAnalyticsUi = readFileSync(new URL("../codeforces-red/codeforces-analytics-ui.js", import.meta.url), "utf8");
const routesBlock = verifier.match(/const routes = \[([\s\S]*?)\];/);
const viewerAssetsBlock = verifier.match(/const lecternViewerAssets = \[([\s\S]*?)\];/);
const homepageAssetsBlock = verifier.match(/const homepageAssets = \[([\s\S]*?)\];/);
const explorationAssetsBlock = verifier.match(/const explorationAssets = \[([\s\S]*?)\];/);
const explorationPage = readFileSync(new URL("../explore/index.html", import.meta.url), "utf8");
const downloadsAssetsStart = verifier.indexOf("const downloadsAssets =");
const downloadsAssetsEnd = verifier.indexOf("];", downloadsAssetsStart);
const downloadsAssetsBlock = downloadsAssetsStart >= 0 && downloadsAssetsEnd >= 0
  ? verifier.slice(downloadsAssetsStart, downloadsAssetsEnd + 2)
  : "";
const downloadsPageScript = readFileSync(new URL("../downloads/downloads.mjs", import.meta.url), "utf8");
const downloadsWorker = readFileSync(new URL("../downloads/downloads-sw.js", import.meta.url), "utf8");

test("production smoke covers all five generated modules, Guesstimation and the recovered Lectern route", () => {
  assert.ok(routesBlock, "production verifier must declare its route list");
  for (const route of [
    "/probability/",
    "/logical-reasoning/",
    "/statistics/",
    "/linear-algebra/",
    "/metallurgy/",
    "/guesstimation/",
    "/tools/lectern/",
  ]) {
    assert.ok(routesBlock[1].includes(route), `production smoke is missing ${route}`);
  }
  assert.match(verifier, /Cloudflare-Workers-Version-Overrides/, "smoke requests must target the exact deployed Worker version");
  const publishedStart = verifier.indexOf("const publishedDirectories = [");
  const publishedEnd = verifier.indexOf("];", publishedStart);
  const published = publishedStart >= 0 && publishedEnd >= 0 ? verifier.slice(publishedStart, publishedEnd + 2) : "";
  assert.ok(published, "asset policy must declare published directories");
  assert.ok(published.includes('"tools/lectern/"'), "Lectern must remain a published static directory");
  assert.ok(published.includes('"guesstimation/"'), "Guesstimation must remain a published static directory");
  assert.match(verifier, /Practice: make your estimate/, "Guesstimation production smoke must verify the learner practice workflow");
  assert.ok(verifier.includes('process.env.LIMITLESS_READ_ONLY === "1" ? [] : ["/guesstimation/"]'),
    "read-only smoke against the old Worker must not require the not-yet-deployed Guesstimation route");
});



test("production smoke covers the Interdisciplinary Exploration hub and graph assets", () => {
  assert.ok(routesBlock && routesBlock[1].includes('"/explore/"'), "production smoke must request the /explore/ hub");
  const publishedStart = verifier.indexOf("const publishedDirectories = [");
  const publishedEnd = verifier.indexOf("];", publishedStart);
  const published = publishedStart >= 0 && publishedEnd >= 0 ? verifier.slice(publishedStart, publishedEnd + 2) : "";
  assert.ok(published.includes('"explore/"'), "the exploration hub must remain in the published asset tree");
  assert.ok(explorationAssetsBlock, "production verifier must declare the exploration graph asset list");
  for (const path of [
    "/theme.css",
    "/site-theme.js",
    "/humanities/humanities.css",
    "/shared/studies/learner-experience.css",
    "/humanities/humanities.js",
    "/humanities/graph/graph-data.mjs",
    "/humanities/graph/knowledge-graph.mjs",
  ]) assert.ok(explorationAssetsBlock[1].includes(path), "production smoke is missing " + path);
  assert.ok(verifier.includes('path === "/explore/"'), "the /explore/ HTML shell must receive route-specific checks");
  assert.ok(verifier.includes("for (const asset of explorationAssets)") && verifier.includes("fetchUntil(asset.path"),
    "every exploration asset must be fetched from the pinned Worker version");
  for (const marker of [
    "<title>Interdisciplinary Exploration — Limitless</title>",
    'id="hm-exploration"',
    'id="hm-empty-state"',
    'id="hm-search"',
    'id="hm-explorer-section"',
    'src="../humanities/humanities.js"',
  ]) assert.ok(explorationPage.includes(marker), "the checked-in exploration route is missing " + marker);
});

test("production smoke resolves same-origin relative and root-absolute homepage script references", () => {
  assert.ok(homepageAssetsBlock, "production verifier must declare the homepage script list");
  const expected = ["/hub-theme.js", "/limitless.js", "/studies-catalog.js", "/home-dashboard.js", "/site-search.js"];
  for (const path of expected) assert.ok(homepageAssetsBlock[1].includes(path), "production smoke is missing " + path);
  assert.ok(verifier.includes("homepageScriptPaths(rootHtml, rootUrl)"), "root HTML script references must use browser URL resolution");
  assert.ok(verifier.includes("for (const asset of homepageAssets)") && verifier.includes("fetchUntil(asset.path"), "each homepage script must be fetched");
  assert.ok(verifier.includes("asset.contentType") && verifier.includes("arrayBuffer()"), "homepage script MIME type and non-empty body must be checked");
  assert.ok(verifier.includes('fetchUntil("/", (value) => value.status === 200'), "root homepage must be fetched");
});

test("the checked-in root homepage references every expected same-origin script", () => {
  const homepage = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const paths = homepageScriptPaths(homepage, new URL("https://limitless.example/"));
  for (const path of [
    "/hub-theme.js",
    "/limitless.js",
    "/studies-catalog.js",
    "/home-dashboard.js",
    "/site-search.js",
  ]) {
    assert.ok(paths.has(path), "root homepage must reference " + path);
  }
});

test("homepage script resolver accepts relative, dot-relative and root-absolute same-origin URLs", () => {
  const origin = "https://limitless.example";
  for (const source of [
    '<script src="hub-theme.js" defer></script>',
    '<script defer src="./hub-theme.js?v=2"></script>',
    '<script src="/hub-theme.js"></script>',
  ]) {
    assert.ok(homepageScriptPaths(source, new URL("/", origin)).has("/hub-theme.js"), source);
  }
});

test("homepage script resolver rejects foreign origins, wrong paths and data-src lookalikes", () => {
  const origin = "https://limitless.example";
  assert.equal(homepageScriptPaths('<script src="https://elsewhere.example/hub-theme.js"></script>', new URL("/", origin)).has("/hub-theme.js"), false);
  assert.equal(homepageScriptPaths('<script src="nested/hub-theme.js"></script>', new URL("/", origin)).has("/hub-theme.js"), false);
  assert.equal(homepageScriptPaths('<script data-src="hub-theme.js"></script>', new URL("/", origin)).has("/hub-theme.js"), false);
});

test("script URL normalization handles relative and root-absolute src values", () => {
  const paths = new Set(
    [...'<script defer src="hub-theme.js"></script><script defer src="/limitless.js"></script>'.matchAll(/<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/gi)]
      .map(([, source]) => new URL(source, "https://example.test/").pathname),
  );
  assert.ok(paths.has("/hub-theme.js"));
  assert.ok(paths.has("/limitless.js"));
});

test("production smoke verifies the vendored PDF.js stylesheet and all 16 viewer images", () => {
  assert.ok(viewerAssetsBlock, "production verifier must declare the Lectern viewer asset list");
  const expected = [
    "/tools/lectern/vendor/pdf_viewer.css",
    "/tools/lectern/vendor/images/altText_add.svg",
    "/tools/lectern/vendor/images/altText_disclaimer.svg",
    "/tools/lectern/vendor/images/altText_done.svg",
    "/tools/lectern/vendor/images/altText_spinner.svg",
    "/tools/lectern/vendor/images/altText_warning.svg",
    "/tools/lectern/vendor/images/cursor-editorFreeHighlight.svg",
    "/tools/lectern/vendor/images/cursor-editorFreeText.svg",
    "/tools/lectern/vendor/images/cursor-editorInk.svg",
    "/tools/lectern/vendor/images/cursor-editorTextHighlight.svg",
    "/tools/lectern/vendor/images/editor-toolbar-delete.svg",
    "/tools/lectern/vendor/images/loading-icon.gif",
    "/tools/lectern/vendor/images/messageBar_closingButton.svg",
    "/tools/lectern/vendor/images/messageBar_warning.svg",
    "/tools/lectern/vendor/images/secondaryToolbarButton-documentProperties.svg",
    "/tools/lectern/vendor/images/toolbarButton-editorHighlight.svg",
    "/tools/lectern/vendor/images/toolbarButton-menuArrow.svg",
  ];
  for (const path of expected) {
    assert.ok(viewerAssetsBlock[1].includes(path), "production smoke is missing " + path);
  }
  assert.match(verifier, /for \(const asset of (?:required)?[lL]ecternViewerAssets\)[\s\S]*fetchUntil\(asset\.path/,
    "each viewer asset must be fetched from the exact deployed Worker version");
  assert.match(verifier, /asset\.contentType[\s\S]*arrayBuffer\(\)/,
    "production smoke must validate MIME type and a non-empty response body");
});


test("production smoke verifies EPUB reader, vendor licenses and offline app-shell assets", () => {
  assert.ok(viewerAssetsBlock, "production verifier must declare the Lectern viewer asset list");
  const expected = [
    "/tools/lectern/offline-manifest.json",
    "/tools/lectern/offline-sw.js",
    "/tools/lectern/offline.js",
    "/tools/lectern/vendor/epub.min.js",
    "/tools/lectern/vendor/epubjs.LICENSE.txt",
    "/tools/lectern/vendor/epubjs.VERSION.txt",
    "/tools/lectern/vendor/jszip.min.js",
    "/tools/lectern/vendor/jszip.LICENSE.txt",
    "/tools/lectern/epub-reader.mjs",
    "/tools/lectern/epub-viewer.mjs",
    "/shared/epub/epub-reader.mjs",
    "/shared/epub/normalize.mjs",
  ];
  for (const path of expected) {
    assert.ok(viewerAssetsBlock[1].includes(path), "production smoke is missing " + path);
  }
  assert.match(verifier, /for \(const asset of (?:required)?[lL]ecternViewerAssets\)[\s\S]*fetchUntil\(asset\.path/,
    "each EPUB asset must be fetched from the exact deployed Worker version");
  assert.match(verifier, /asset\.contentType[\s\S]*arrayBuffer\(\)/,
    "production smoke must validate EPUB asset MIME types and non-empty response bodies");
});

test("read-only production smoke resolves the exact deployed Worker version from the project tracker", () => {
  assert.ok(readOnlyProductionSmokeWorkflow.includes("Resolve exact deployed Worker version from Project Tracker"));
  assert.ok(readOnlyProductionSmokeWorkflow.includes("grep -m1 'Deployed Worker version:' docs/PROJECT_TRACKER.md"));
  assert.ok(readOnlyProductionSmokeWorkflow.includes("grep -oE"));
  assert.ok(readOnlyProductionSmokeWorkflow.includes("steps.worker-version.outputs.worker_version_id"));
  assert.ok(!readOnlyProductionSmokeWorkflow.includes("e31fea6e-f3c8-4ad8-803e-7fdec205605f"),
    "the read-only smoke must not retain a stale hard-coded Worker version");
  const deployedVersionLine = projectTracker.split(/\r?\n/).find(line => line.startsWith("**Deployed Worker version:** `"));
  assert.ok(deployedVersionLine && /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i.test(deployedVersionLine),
    "the project tracker must record a valid deployed Worker version");
});

test("production smoke covers the MT200 practice workspace and all four published paper/solution pairs", () => {
  assert.ok(routesBlock, "production verifier must declare its route list");
  assert.ok(routesBlock[1].includes('"/metallurgy/mt200/practice/"'), "production smoke is missing the MT200 practice route");
  assert.match(verifier, /MT200 · Practice workspace/);
  assert.match(verifier, /Work through the papers/);
  const papers = verifier.match(/const mt200PaperAssets = \[([\s\S]*?)\];/);
  assert.ok(papers, "production verifier must declare the MT200 production data manifest");
  for (const id of ["i", "ii", "iii", "iv"]) {
    assert.ok(papers[1].includes(`paper-${id}.md`), `production smoke is missing Paper ${id.toUpperCase()} questions`);
    assert.ok(papers[1].includes(`/solutions/paper-${id}.md`), `production smoke is missing Paper ${id.toUpperCase()} model solutions`);
  }
  assert.match(verifier, /for \(const paper of mt200PaperAssets\)/, "all MT200 paper pairs must be fetched in production");
  assert.match(verifier, /paper\.expectedQuestions/, "production smoke must check each paper's expected question count");
  assert.match(verifier, /mt200SolutionFor\(solutionSource, id\)/, "production smoke must confirm every question has an extractable model solution");
});

test("production smoke covers the central Downloads manager route and scoped assets", () => {
  assert.ok(routesBlock, "production verifier must declare its route list");
  assert.ok(routesBlock[1].includes('"/downloads/"'), "production smoke must request the central Downloads page");
  assert.match(verifier, /process\.env\.LIMITLESS_READ_ONLY === "1" \? \[\] : \["\/downloads\/"\]/, "read-only smoke must not require a route that has not been deployed yet");
  const publishedStart = verifier.indexOf("const publishedDirectories = [");
  const publishedEnd = verifier.indexOf("];", publishedStart);
  const published = publishedStart >= 0 && publishedEnd >= 0 ? verifier.slice(publishedStart, publishedEnd + 2) : "";
  assert.ok(published && published.includes('"downloads/"'), "Downloads must remain in the published asset tree");
  assert.ok(downloadsAssetsBlock, "production verifier must declare Downloads manager assets");
  assert.match(verifier, /const downloadsAssets = process\.env\.LIMITLESS_READ_ONLY === "1" \? \[\] : \[/, "read-only smoke must skip new assets until the production release");
  for (const path of [
    "/downloads/downloads.css",
    "/downloads/downloads.mjs",
    "/downloads/downloads-sw.js",
    "/shared/offline/downloads-manager.mjs",
  ]) assert.ok(downloadsAssetsBlock.includes(path), "production smoke is missing " + path);
  assert.match(verifier, /path === "\/downloads\/"/, "the Downloads HTML shell must be checked for its expected controls");
  assert.match(verifier, /for \(const asset of downloadsAssets\)[\s\S]*fetchUntil\(asset\.path/, "every manager asset must be fetched from the pinned Worker version");
  assert.match(downloadsPageScript, /navigator\.serviceWorker\.register\("\.\/downloads-sw\.js", \{ scope: "\.\/" \}\)/, "Downloads must register only its /downloads-scoped worker");
  assert.match(verifier, /if \(process\.env\.LIMITLESS_READ_ONLY !== "1"\) \{[\s\S]*downloadsScriptResponse/, "worker assertions must run in the release smoke, not against the old production version");
  assert.match(downloadsWorker, /limitless-downloads-shell-/);
  assert.match(downloadsWorker, /SHELL_PATHS/);
  assert.match(downloadsWorker, /url\.origin !== self\.location\.origin/);
});
test("pull-request static-asset validation is isolated from production deploy concurrency", () => {
  assert.ok(
    deployWorkflow.includes("limitless-cloudflare-validation-pr-"),
    "pull-request validation must use a PR-specific concurrency group",
  );
  assert.ok(
    deployWorkflow.includes("limitless-cloudflare-production"),
    "manual production releases must retain one serialized production group",
  );
  assert.match(
    deployWorkflow,
    /github\.event_name\s*==\s*'pull_request'[\s\S]*github\.event\.pull_request\.number/,
    "the PR group must be selected only for pull_request events",
  );
});


test("production release owner remains manual-dispatch-only and main-restricted", () => {
  assert.doesNotMatch(deployWorkflow, /^\s*push:/m, "the privileged deployment owner must not run directly on push");
  assert.match(deployWorkflow, /^\s*workflow_dispatch:/m, "the existing release owner must remain dispatchable");
  assert.match(deployWorkflow, /if: github\.ref == 'refs\/heads\/main'/, "the release owner must remain restricted to main");
  assert.match(deployWorkflow, /AUTO_RELEASE/, "the owner must distinguish trusted automatic dispatches from manual releases");
  assert.ok(deployWorkflow.includes("Automatic deployment skipped: generated exports are stale"),
    "automatic dispatches must skip stale exports rather than deploy them");
  assert.match(deployWorkflow, /steps\.export-freshness\.outputs\.ready == 'true'/,
    "all deployment and post-deploy verification steps must depend on successful export freshness");
});

test("production deployment preserves the last published Bookkeys output during the migration hold", () => {
  // Do not rebuild/copy the unfinished Next.js migration over the existing published route.
  for (const retiredStep of [
    "Install Bookkeys dependencies",
    "Build production Bookkeys app",
    "Stage production Bookkeys app",
    "Verify deployed Bookkeys routes and static assets",
    "Verify Bookkeys renders inside the production iframe",
  ]) {
    assert.ok(!deployWorkflow.includes(retiredStep), `Bookkeys release step must remain disabled: ${retiredStep}`);
  }
  assert.match(deployWorkflow, /Verify Maths Trainer production experience/, "Maths Trainer production smoke must remain enabled");
  assert.match(deployWorkflow, /Install Maths Trainer browser-test dependencies/, "Maths Trainer test dependencies must remain installed after removing the Bookkeys build step");
});


test("trusted mainline dispatcher requests the existing release owner without running deployment code", () => {
  assert.match(dispatchWorkflow, /^\s*push:\s*\n\s*branches:\s*\n\s*- main/m, "automatic dispatch must trigger only on main pushes");
  assert.ok(dispatchWorkflow.includes("if: github.repository == 'guiltythreee/Limitless' && github.event_name == 'push' && github.ref == 'refs/heads/main'"),
    "dispatcher must fail closed outside trusted main pushes");
  assert.match(dispatchWorkflow, /permissions:\s*\n\s*actions:\s*write/, "dispatcher needs only Actions write permission to request workflow_dispatch");
  assert.doesNotMatch(dispatchWorkflow, /contents:\s*write/, "dispatcher must not receive repository content write access");
  assert.match(dispatchWorkflow, /GH_TOKEN:\s*\$\{\{ github\.token \}\}/, "dispatcher must use the built-in token rather than a new secret");
  assert.doesNotMatch(dispatchWorkflow, /actions\/checkout|pull_request:/, "dispatcher must not check out or execute untrusted PR code");
  assert.ok(dispatchWorkflow.includes('gh workflow run deploy-cloudflare.yml --repo "$GH_REPO" --ref main -f automatic=true'),
    "dispatcher must invoke the existing release owner on main with the automatic freshness behavior");
  assert.match(deployWorkflow, /workflow_dispatch:[\s\S]*automatic:/,
    "the existing release owner must accept the dispatcher's automatic flag");
});

test("docs-only and release-dispatch contract changes do not request a redundant Cloudflare deployment", () => {
  const ignoredBlock = dispatchWorkflow.match(/paths-ignore:\s*\n((?:\s{6}-\s+.+\n)+)/);
  assert.ok(ignoredBlock, "the mainline dispatcher must exclude documentation-only pushes");
  const ignoredPaths = ignoredBlock[1].split(/\r?\n/).filter(Boolean)
    .map(line => line.trim().replace(/^-\s+/, "").replace(/^["']|["']$/g, ""));
  assert.deepEqual(ignoredPaths, [
    "docs/**",
    ".agents/**",
    ".claude/**",
    ".cursor/**",
    ".roo/**",
    ".windsurfrules",
    "AGENTS.md",
    "CHATGPT.md",
    "CLAUDE.md",
    "GEMINI.md",
    "README.md",
    ".github/workflows/dispatch-cloudflare-deploy.yml",
    "scripts/test-static-export-production-routes.mjs",
    "scripts/verify-static-assets-production.mjs",
    "scripts/production-smoke-fetch.mjs",
  ], "only repository documentation, agent instructions and release validation scripts may be ignored");
  assert.ok(!ignoredPaths.includes("**/*.md"), "module-owned markdown content must still trigger a release");
  assert.ok(!ignoredPaths.includes("metallurgy-source/**"), "course source changes must still trigger the freshness-gated release");
  assert.ok(dispatchWorkflow.includes('gh workflow run deploy-cloudflare.yml --repo "$GH_REPO" --ref main -f automatic=true'),
    "runtime changes must still dispatch the existing main-only freshness-gated release owner");
});

test("Bookkeys legacy-route restoration does not activate the unfinished Next.js migration", () => {
  assert.match(deployWorkflow, /^\s*workflow_dispatch:/m, "manual release remains available for exceptional Bookkeys recovery");
  for (const retiredStep of ["Install Bookkeys dependencies", "Build production Bookkeys app", "Stage production Bookkeys app"]) {
    assert.ok(!deployWorkflow.includes(retiredStep), `Bookkeys migration must remain disabled: ${retiredStep}`);
  }
});

test("production deploy verifies the Codeforces execution-provider asset on the exact Worker version", () => {
  assert.match(deployWorkflow, /LIMITLESS_INCLUDE_CODEFORCES_EXECUTION_PROVIDER:\s*"1"/,
    "the post-deploy verifier must opt in to the newly published Codeforces provider asset");
  assert.match(deployWorkflow, /LIMITLESS_WORKER_VERSION_ID:\s*\$\{\{\s*steps\.deployed-worker-version\.outputs\.version_id\s*\}\}/,
    "the provider asset check must be pinned to the exact newly deployed Worker version");
  assert.match(verifier, /process\.env\.LIMITLESS_INCLUDE_CODEFORCES_EXECUTION_PROVIDER === "1"/,
    "the production verifier must include the provider script when the release opts in");
  assert.ok(verifier.includes("/codeforces-red/codeforces-execution.js"),
    "the production verifier must check the provider script path");
  assert.match(deployWorkflow, /LIMITLESS_INCLUDE_CODEFORCES_STRESS_WORKBENCH:\s*"1"/,
    "approved production releases verify the stress workbench assets after deployment");
  assert.match(verifier, /process\.env\.LIMITLESS_INCLUDE_CODEFORCES_STRESS_WORKBENCH === "1"/,
    "unpublished stress assets remain excluded from read-only production smoke until explicitly enabled");
});

test("Codeforces production route waits for enabled scripts to propagate on the pinned Worker version", () => {
  assert.ok(verifier.includes("async function fetchTextUntil(path, predicate, expected)"),
    "HTML readiness needs a bounded retry helper rather than accepting the first HTTP 200");
  assert.ok(verifier.includes('if (path === "/codeforces-red/")') &&
    verifier.includes("const result = await fetchTextUntil("),
    "the Codeforces route must use content-aware readiness polling");
  assert.ok(verifier.includes("observed script sources:"),
    "a persistent stale or incomplete HTML response must report the script references actually served");
  assert.ok(verifier.includes("expectedCodeforcesScripts.every(script => body.includes(script))"),
    "readiness must wait for every script enabled for this release");
});

test("Codeforces analytics module is verified as a dynamic asset, not an HTML script tag", () => {
  assert.match(codeforcesAnalyticsUi, /import\(["']\.\/codeforces-analytics\.mjs["']\)/,
    "the analytics UI dynamically imports its module after the page loads");
  const expectedScripts = verifier.match(/const expectedCodeforcesScripts = \[([\s\S]*?)\];/)?.[1] ?? "";
  assert.ok(!expectedScripts.includes("codeforces-analytics.mjs"),
    "a dynamically imported module must not be required as a literal script tag in the HTML");
  assert.ok(verifier.includes('{ path: "/codeforces-red/codeforces-analytics.mjs"') &&
    verifier.includes("for (const asset of codeforcesAssets)"),
    "the dynamically imported analytics module must still be fetched and content-type checked as a production asset");
});


test("production smoke fetch helper aborts a stalled request at its deadline", async () => {
  let observedSignal;
  const boundedFetch = createFetchWithTimeout((_url, options) => new Promise((_resolve, reject) => {
    observedSignal = options.signal;
    options.signal.addEventListener("abort", () => reject(options.signal.reason), { once: true });
  }), 5);

  // AbortSignal.timeout uses an unreferenced timer in Node. Keep the test
  // process alive while the simulated request waits for that abort event.
  const keepAlive = setTimeout(() => {}, 25);
  try {
    await assert.rejects(boundedFetch("https://limitless.example/slow"), error => error.name === "TimeoutError");
    assert.equal(observedSignal.aborted, true, "the request signal must be aborted after the deadline");
  } finally {
    clearTimeout(keepAlive);
  }
});

test("production smoke routes every request through the bounded helper and cancels rejected retry bodies", () => {
  assert.match(fetchHelper, /AbortSignal\.timeout\(timeoutMs\)/,
    "the shared helper must apply a finite AbortSignal timeout to each request");
  assert.match(verifier, /createFetchWithTimeout\(\)/,
    "the production verifier must instantiate the shared bounded fetch helper");
  assert.equal([...verifier.matchAll(/\bfetch\(/g)].length, 0,
    "the production verifier must not make raw unbounded fetch calls");
  assert.match(verifier, /fetchWithTimeout\(url, \{ cache: "no-store", redirect: "follow", headers: versionHeaders \}\)/,
    "retrying route and asset probes must use the bounded fetch wrapper");
  assert.match(verifier, /await response\.body\?\.cancel\(\)/,
    "a rejected retry response must release its unused response stream before retrying");
  assert.match(verifier, /fetchWithTimeout\(new URL\("\/api\/internal\/dev-dashboard\/summary", origin\)/,
    "the final dashboard method probe must also be bounded");
});


test("production smoke timeout helper rejects invalid dependencies and deadlines", () => {
  assert.throws(() => createFetchWithTimeout(null), TypeError,
    "the helper must reject a missing fetch implementation");
  assert.throws(() => createFetchWithTimeout(fetch, 0), RangeError,
    "the helper must reject a zero timeout rather than creating an unbounded request");
  assert.throws(() => createFetchWithTimeout(fetch, 1.5), RangeError,
    "the helper must require an integer millisecond deadline");
});
