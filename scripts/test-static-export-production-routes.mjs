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



test("production smoke resolves all five homepage script URLs using browser semantics", () => {
  assert.ok(homepageAssetsBlock, "production verifier must declare the homepage script list");
  const expected = ["/hub-theme.js", "/limitless.js", "/studies-catalog.js", "/home-dashboard.js", "/site-search.js"];
  for (const path of expected) assert.ok(homepageAssetsBlock[1].includes(path), "production smoke is missing " + path);
  const homepage = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const paths = homepageScriptPaths(homepage, new URL("https://limitless.example/"));
  for (const path of expected) assert.ok(paths.has(path), "homepage does not resolve " + path);
  assert.ok(verifier.includes("homepageScriptPaths(rootHtml, new URL"), "production verifier must normalize browser URLs");
  assert.ok(verifier.includes("for (const asset of homepageAssets)") && verifier.includes("fetchUntil(asset.path"), "each homepage script must be fetched");
  assert.ok(verifier.includes("asset.contentType") && verifier.includes("arrayBuffer()"), "homepage script MIME type and non-empty body must be checked");
  assert.ok(verifier.includes('fetchUntil("/", (value) => value.status === 200'), "root homepage must be fetched");
});

test("homepage script resolver rejects data-src lookalikes and cross-origin URLs", () => {
  const origin = new URL("https://limitless.example/");
  assert.equal(homepageScriptPaths('<script src="/hub-theme.js?v=12" defer></script>', origin).has("/hub-theme.js"), true);
  assert.equal(homepageScriptPaths('<script defer src="hub-theme.js?v=12"></script>', origin).has("/hub-theme.js"), true);
  assert.equal(homepageScriptPaths('<script src=hub-theme.js?v=12></script>', origin).has("/hub-theme.js"), true);
  assert.equal(homepageScriptPaths('<script data-src="hub-theme.js"></script>', origin).has("/hub-theme.js"), false);
  assert.equal(homepageScriptPaths('<script src="https://elsewhere.example/hub-theme.js"></script>', origin).has("/hub-theme.js"), false);
  assert.equal(homepageScriptPaths('<script src="nested/hub-theme.js"></script>', origin).has("/hub-theme.js"), false);
  assert.equal(homepageScriptPaths('<script data-src="ignored.js" src="hub-theme.js"></script>', origin).has("/hub-theme.js"), true);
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
  assert.ok(deployWorkflow.includes('"scripts/homepage-script-references.mjs"'), "helper changes must trigger PR validation");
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


test("production deployment is manual-only and explicitly requires dispatch from main", () => {
  assert.doesNotMatch(deployWorkflow, /^\s*push:/m, "main pushes must never deploy production");
  assert.match(deployWorkflow, /^\s*workflow_dispatch:/m, "authorized maintainers must retain manual release dispatch");
  assert.match(
    deployWorkflow,
    /deploy:\n\s+if: github\.event_name == 'workflow_dispatch' && github\.ref == 'refs\/heads\/main'/,
    "production deploy job must run only for an explicit manual dispatch from main",
  );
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


test("deployment-workflow changes cannot deploy without manual dispatch", () => {
  assert.doesNotMatch(deployWorkflow, /^\s*push:/m);
  assert.match(deployWorkflow, /^\s*workflow_dispatch:/m);
});

test("Bookkeys legacy-route restoration remains behind the manual production release", () => {
  assert.doesNotMatch(deployWorkflow, /^\s*push:/m, "Bookkeys changes must not deploy on merge");
  assert.match(deployWorkflow, /^\s*workflow_dispatch:/m, "Bookkeys restoration requires the approved manual release");
});
