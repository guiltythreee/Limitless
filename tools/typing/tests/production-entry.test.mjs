import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const shell = readFileSync(join(root, "tools/typing/index.html"), "utf8");
const route = readFileSync(join(root, "tools/typing/bookkeys.html"), "utf8");
const legacy = readFileSync(join(root, "tools/typing/bookkeys-legacy.html"), "utf8");
const sharedJszip = readFileSync(join(root, "tools/lectern/vendor/jszip.min.js"), "utf8").trim();
const sharedEpubjs = readFileSync(join(root, "tools/lectern/vendor/epub.min.js"), "utf8").trim();
function inlineLibrary(id) {
  const open = '<script id="' + id + '">';
  const start = legacy.indexOf(open);
  if (start < 0) return "";
  const from = start + open.length;
  const end = legacy.indexOf("</script>", from);
  return end < 0 ? "" : legacy.slice(from, end).trim();
}
const deploy = readFileSync(join(root, ".github/workflows/deploy-cloudflare.yml"), "utf8");
const smoke = readFileSync(join(root, "scripts/verify-bookkeys-production.mjs"), "utf8");
const productionSpec = readFileSync(join(root, "tools/typing-next-source/e2e/bookkeys-legacy-production.spec.ts"), "utf8");
const productionConfig = readFileSync(join(root, "tools/typing-next-source/playwright.bookkeys-production.config.ts"), "utf8");
const workerVersionIdPatternSource = String.raw`/^[0-9a-fA-F]{8}-(?:[0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$/`;
const sharedEpubSource = readFileSync(join(root, "shared/epub/epub-reader.mjs"), "utf8");
const chapterHelpersStart = sharedEpubSource.indexOf("// Bookkeys' shared chapter defaults");
const chapterHelpersEnd = sharedEpubSource.indexOf("// Chapter list over the finished sections:", chapterHelpersStart);
const sharedEpubParser = (chapterHelpersStart >= 0 && chapterHelpersEnd > chapterHelpersStart
  ? sharedEpubSource.slice(0, chapterHelpersStart) + sharedEpubSource.slice(chapterHelpersEnd)
  : sharedEpubSource)
  .replace(/^export /gm, "")
  .replace(/^  if \(typeof ePub !== "function"\) return Promise\.reject\(\{ epubInvalid: true \}\);\n/gm, "")
  .replace(/\bepubTidyChapters\b/g, "tidyChapters")
  .split("\n").slice(4).join("\n").trim();
const inlineEpubParser = (() => {
  const start = legacy.indexOf("/*EPUB-START*/");
  const end = legacy.indexOf("/*EPUB-END*/", start);
  return start < 0 || end < 0 ? "" : legacy.slice(start + "/*EPUB-START*/".length, end).trim().split("\n").slice(4).join("\n").trim();
})();

test("Bookkeys' preserved inline libraries stay byte-identical to Lectern's shared EPUB engine", () => {
  assert.equal(inlineLibrary("jszip-lib"), sharedJszip, "Bookkeys and Lectern use the same JSZip bytes");
  assert.equal(inlineLibrary("epubjs-lib"), sharedEpubjs, "Bookkeys and Lectern use the same epub.js bytes");
});

test("Bookkeys' inline EPUB parser matches the shared parser used by Lectern", () => {
  assert.equal(inlineEpubParser, sharedEpubParser, "Bookkeys and Lectern share one tested EPUB parser implementation");
});

test("Bookkeys shell reserves a visible account row above the reader iframe", () => {
  assert.match(shell, /<div class="topbar-actions" aria-label="Account"><\/div>/);
  assert.match(shell, /\.navbar \{[\s\S]*?display: flex;[\s\S]*?height: 44px;/);
  assert.match(shell, /\.navbar \.nav-links \{ display: none; \}/);
});

test("production shell opens the preserved standalone Bookkeys implementation", () => {
  assert.match(shell, /<iframe[^>]+src=["']bookkeys-legacy\.html["']/i);
  assert.doesNotMatch(shell, /<iframe[^>]+src=["']bookkeys-app\//i);
  assert.match(legacy, /<title>Bookkeys<\/title>/i);
});

test("the legacy Bookkeys URL redirects to the preserved standalone implementation", () => {
  assert.match(route, /url=\/tools\/typing\/bookkeys-legacy\.html/i);
  assert.match(route, /location\.replace\(["']\/tools\/typing\/bookkeys-legacy\.html["']\)/);
});

test("production deployment verifies the preserved reader without cutting over the unfinished React migration", () => {
  for (const retiredStep of ["Install Bookkeys dependencies", "Build production Bookkeys app", "Stage production Bookkeys app"]) {
    assert.ok(!deploy.includes(retiredStep), `React migration step must remain disabled: ${retiredStep}`);
  }
  assert.match(deploy, /Verify deployed Bookkeys legacy reader/);
  assert.match(deploy, /tools\/typing\/bookkeys-legacy\.html/,
    "changes to the preserved reader must trigger production deployment validation");
  assert.match(deploy, /\[0-9a-fA-F\]\{8\}-\[0-9a-fA-F\]\{4\}-\[0-9a-fA-F\]\{4\}-\[0-9a-fA-F\]\{4\}-\[0-9a-fA-F\]\{12\}/);
  assert.match(deploy, /node \.\.\/\.\.\/scripts\/verify-bookkeys-production\.mjs/);
  assert.match(deploy, /playwright test --config playwright\.bookkeys-production\.config\.ts/);
  assert.match(deploy, /Install Maths Trainer browser-test dependencies/);
  assert.match(deploy, /Verify Maths Trainer production experience/);
});

test("the production smoke targets the actual legacy route and meaningful reader controls", () => {
  assert.match(smoke, /bookkeys-legacy\.html/);
  assert.match(smoke, /openLoader/);
  assert.match(smoke, /openSettings/);
  assert.doesNotMatch(smoke, /bookkeys-app\//);
  assert.match(productionSpec, /iframe\[title="Bookkeys — Typing Trainer"\]/);
  assert.match(productionSpec, /#openLoader/);
  assert.match(productionSpec, /#openSettings/);
  assert.match(productionConfig, /LIMITLESS_WORKER_VERSION_ID/);
  assert.match(productionConfig, /BOOKKEYS_PRODUCTION_ORIGIN is required/);
  assert.match(smoke, /Cloudflare-Workers-Version-Overrides/);
  assert.match(productionConfig, /Cloudflare-Workers-Version-Overrides/);
  assert.match(deploy, /LIMITLESS_WORKER_VERSION_ID: \$\{\{ steps\.deployed-worker-version\.outputs\.version_id \}\}/);
});

test("production smoke and Playwright config enforce a canonical Worker version UUID", () => {
  assert.ok(smoke.includes(workerVersionIdPatternSource));
  assert.ok(productionConfig.includes(workerVersionIdPatternSource));
  const uuid = /^[0-9a-fA-F]{8}-(?:[0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$/;
  assert.match("123e4567-e89b-12d3-a456-426614174000", uuid);
  for (const invalid of [
    "------------------------------------",
    "123e4567e89b12d3a4564266141740000000",
    "123e4567-e89b-12d3-a456-42661417400g",
    "123e4567-e89b-12d3-a456-42661417400",
  ]) {
    assert.doesNotMatch(invalid, uuid);
  }
});
