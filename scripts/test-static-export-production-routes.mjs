import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { homepageScriptPaths } from "./homepage-script-references.mjs";

const deployWorkflow = readFileSync(new URL("../.github/workflows/deploy-cloudflare.yml", import.meta.url), "utf8");

const verifier = readFileSync(new URL("./verify-static-assets-production.mjs", import.meta.url), "utf8");
const routesBlock = verifier.match(/const routes = \[([\s\S]*?)\];/);
const viewerAssetsBlock = verifier.match(/const lecternViewerAssets = \[([\s\S]*?)\];/);
const homepageAssetsBlock = verifier.match(/const homepageAssets = \[([\s\S]*?)\];/);

test("production smoke covers all five modules and the recovered Lectern route", () => {
  assert.ok(routesBlock, "production verifier must declare its route list");
  for (const route of [
    "/probability/",
    "/logical-reasoning/",
    "/statistics/",
    "/linear-algebra/",
    "/metallurgy/",
    "/tools/lectern/",
  ]) {
    assert.ok(routesBlock[1].includes(route), `production smoke is missing ${route}`);
  }
  assert.match(verifier, /Cloudflare-Workers-Version-Overrides/, "smoke requests must target the exact deployed Worker version");
  const published = verifier.match(/const publishedDirectories = \[([\s\S]*?)\];/);
  assert.ok(published, "asset policy must declare published directories");
  assert.ok(published[1].includes('"tools/lectern/"'), "Lectern must remain a published static directory");
});



test("production smoke verifies the root homepage and all five deferred homepage scripts", () => {
  assert.ok(routesBlock, "production verifier must declare its route list");
  assert.ok(homepageAssetsBlock, "production verifier must declare the homepage script list");
  const expected = [
    "/hub-theme.js",
    "/limitless.js",
    "/studies-catalog.js",
    "/home-dashboard.js",
    "/site-search.js",
  ];
  for (const path of expected) {
    assert.ok(homepageAssetsBlock[1].includes(path), "production smoke is missing " + path);
    assert.ok(verifier.includes("homepageScriptPaths(rootHtml, rootUrl)"), "root HTML script references must be resolved as browser URLs");
  }
  assert.ok(verifier.includes("for (const asset of homepageAssets)") && verifier.includes("fetchUntil(asset.path"), "each homepage script must be fetched");
  assert.ok(verifier.includes("asset.contentType") && verifier.includes("arrayBuffer()"), "homepage script MIME type and non-empty body must be checked");
  assert.ok(verifier.includes('fetchUntil("/", (value) => value.status === 200'), "root homepage must be fetched");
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
  assert.match(verifier, /for \(const asset of lecternViewerAssets\)[\s\S]*fetchUntil\(asset\.path/,
    "each viewer asset must be fetched from the exact deployed Worker version");
  assert.match(verifier, /asset\.contentType[\s\S]*arrayBuffer\(\)/,
    "production smoke must validate MIME type and a non-empty response body");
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

test("pull-request static-asset validation is isolated from production deploy concurrency", () => {
  assert.ok(
    deployWorkflow.includes("limitless-cloudflare-validation-pr-"),
    "pull-request validation must use a PR-specific concurrency group",
  );
  assert.ok(
    deployWorkflow.includes("limitless-cloudflare-production"),
    "push and workflow_dispatch deployments must retain one serialized production group",
  );
  assert.match(
    deployWorkflow,
    /github\.event_name\s*==\s*'pull_request'[\s\S]*github\.event\.pull_request\.number/,
    "the PR group must be selected only for pull_request events",
  );
});


test("parity-report generator edits do not queue production deployment", () => {
  // This generator only updates docs/PARITY.md; it does not change published assets.
  const ignored = deployWorkflow.match(/paths-ignore:\s*([\s\S]*?)\n\s+workflow_dispatch:/);
  assert.ok(ignored, "production deployment must declare push path exclusions");
  assert.ok(ignored[1].includes('"scripts/generate-parity-matrix.mjs"'), "parity-report generator edits must not trigger production deployment");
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


test("deployment-workflow-only changes do not start a production release", () => {
  const ignored = deployWorkflow.match(/paths-ignore:\s*([\s\S]*?)\n\s+workflow_dispatch:/);
  assert.ok(ignored, "production deployment must declare push path exclusions");
  assert.ok(
    ignored[1].includes('".github/workflows/deploy-cloudflare.yml"'),
    "merging a deployment policy change must not itself trigger production deployment",
  );
});

test("Bookkeys legacy-route restoration is held until the next approved static-export release", () => {
  const ignored = deployWorkflow.match(/paths-ignore:\s*([\s\S]*?)\n\s+workflow_dispatch:/);
  assert.ok(ignored, "production deployment must declare push path exclusions");
  for (const path of [
    '"tools/typing/index.html"',
    '"tools/typing/bookkeys.html"',
    '"tools/typing/tests/production-entry.test.mjs"',
  ]) {
    assert.ok(ignored[1].includes(path), `Bookkeys route-only change must not start a production release: ${path}`);
  }
});

test("homepage script reference matching resolves relative and root-absolute URLs", () => {
  const html = [
    '<script src="hub-theme.js" defer></script>',
    '<script defer src="./limitless.js?v=3"></script>',
    '<script src="/studies-catalog.js" defer></script>',
    '<script src="https://cdn.example.test/external.js" defer></script>',
    '<script src="nested/home-dashboard.js" defer></script>',
    '<a href="site-search.js">not a script</a>',
  ].join("\n");
  const paths = homepageScriptPaths(html, new URL("https://limitless.example.test/"));
  assert.deepEqual([...paths].sort(), [
    "/hub-theme.js",
    "/limitless.js",
    "/nested/home-dashboard.js",
    "/studies-catalog.js",
  ]);
});

test("homepage verifier helper changes are validation-only and cannot trigger production deployment", () => {
  const ignored = deployWorkflow.match(/paths-ignore:\s*([\s\S]*?)\n\s+workflow_dispatch:/);
  assert.ok(ignored, "production deployment must declare push path exclusions");
  for (const path of [
    '"scripts/homepage-script-references.mjs"',
    '"scripts/verify-static-assets-production.mjs"',
    '"scripts/test-static-export-production-routes.mjs"',
    '".github/workflows/deploy-cloudflare.yml"',
  ]) {
    assert.ok(ignored[1].includes(path), `validation-only homepage verifier changes must not deploy: ${path}`);
  }
});

test("Maths Trainer browser-test-only changes cannot trigger production deployment", () => {
  const ignored = deployWorkflow.match(/paths-ignore:\s*([\s\S]*?)\n\s+workflow_dispatch:/);
  assert.ok(ignored, "production deployment must declare push path exclusions");
  assert.ok(
    ignored[1].includes('"tools/typing-next-source/e2e/math-trainer.spec.ts"'),
    "Maths Trainer Playwright test changes must remain validation-only",
  );
});
