import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { compareStaticAssetCompatibility, inspectStaticAssetClosure } from "./static-export-asset-closure.mjs";

async function fixture(files) {
  const root = await mkdtemp(join(tmpdir(), "limitless-static-assets-"));
  for (const [path, value] of Object.entries(files)) {
    const target = join(root, path);
    await mkdir(join(target, ".."), { recursive: true });
    await writeFile(target, value);
  }
  return root;
}

test("walks every HTML page and follows local HTML, CSS, JS and srcset references", async (t) => {
  const root = await fixture({
    "index.html": '<link rel="stylesheet" href="/assets/site.css"><script src="/assets/app.js"></script><img srcset="/images/a.webp 1x, /images/b.webp 2x"><a href="/not-a-static-route/">Navigation only</a><style>.inline{background:url("/images/inline-bg.webp")}</style>',
    "studies/index.html": '<a href="/index.html">Home</a><img src="/images/a.webp">',
    "assets/site.css": 'body{background:url("../images/bg.webp")}@import "./nested.css";',
    "assets/nested.css": '@font-face{src:url("/fonts/site.woff2")}',
    "assets/app.js": 'const load = () => import("./lazy.js");',
    "assets/lazy.js": 'export const ready = true;',
    "images/a.webp": "a",
    "images/b.webp": "b",
    "images/bg.webp": "background",
    "images/inline-bg.webp": "inline background",
    "fonts/site.woff2": "font",
  });
  t.after(() => rm(root, { recursive: true, force: true }));
  const result = await inspectStaticAssetClosure(root, { allowlist: [] });
  assert.equal(result.htmlCount, 2);
  assert.deepEqual(result.missingReferences, []);
  for (const path of ["assets/site.css", "assets/nested.css", "assets/app.js", "assets/lazy.js", "images/a.webp", "images/b.webp", "images/bg.webp", "images/inline-bg.webp", "fonts/site.woff2"]) {
    assert.ok(result.referencedAssets.has(path), "expected closure to include " + path);
  }
});

test("follows nested local references inside referenced SVG assets", async (t) => {
  const root = await fixture({
    "index.html": '<img src="/images/logo.svg">',
    "images/logo.svg": '<svg xmlns="http://www.w3.org/2000/svg"><image href="../raster/logo.png" /></svg>',
    "raster/logo.png": "logo",
  });
  t.after(() => rm(root, { recursive: true, force: true }));
  const result = await inspectStaticAssetClosure(root, { allowlist: [] });
  assert.deepEqual(result.missingReferences, []);
  assert.ok(result.referencedAssets.has("images/logo.svg"));
  assert.ok(result.referencedAssets.has("raster/logo.png"));
});

test("reports a missing asset referenced by any route", async (t) => {
  const root = await fixture({
    "index.html": '<script src="/assets/app.js"></script>',
    "course/lesson/index.html": '<img src="/images/missing.webp">',
    "assets/app.js": "export {};",
  });
  t.after(() => rm(root, { recursive: true, force: true }));
  const result = await inspectStaticAssetClosure(root, { allowlist: [] });
  assert.equal(result.htmlCount, 2);
  assert.equal(result.missingReferences.length, 1);
  assert.equal(result.unapprovedMissingReferences.length, 1);
  assert.equal(result.missingReferences[0].resolved, "images/missing.webp");
});

test("detects version-skew incompatibility in both directions", async (t) => {
  const previous = await fixture({
    "index.html": '<script src="/assets/old.js"></script>',
    "assets/old.js": "export const oldRelease = true;",
  });
  const next = await fixture({
    "index.html": '<script src="/assets/new.js"></script>',
    "assets/new.js": "export const newRelease = true;",
  });
  t.after(() => Promise.all([
    rm(previous, { recursive: true, force: true }),
    rm(next, { recursive: true, force: true }),
  ]));
  const result = await compareStaticAssetCompatibility(previous, next, { allowlist: [] });
  assert.equal(result.compatible, false);
  assert.deepEqual(result.missingPreviousAssetsInNext, ["assets/old.js"]);
  assert.deepEqual(result.missingNextAssetsInPrevious, ["assets/new.js"]);
});

test("a compatibility-union release passes when both versions retain both releases' assets", async (t) => {
  const previous = await fixture({
    "index.html": '<script src="/assets/old.js"></script>',
    "assets/old.js": "export const oldRelease = true;",
    "assets/new.js": "export const newRelease = true;",
  });
  const next = await fixture({
    "index.html": '<script src="/assets/new.js"></script>',
    "assets/old.js": "export const oldRelease = true;",
    "assets/new.js": "export const newRelease = true;",
  });
  t.after(() => Promise.all([
    rm(previous, { recursive: true, force: true }),
    rm(next, { recursive: true, force: true }),
  ]));
  const result = await compareStaticAssetCompatibility(previous, next, { allowlist: [] });
  assert.equal(result.compatible, true);
});

test("detects changed bytes under a shared root JavaScript asset path", async (t) => {
  const previous = await fixture({
    "index.html": '<script src="/site-theme.js"></script>',
    "site-theme.js": "window.siteThemeVersion = 1;",
  });
  const next = await fixture({
    "index.html": '<script src="/site-theme.js"></script>',
    "site-theme.js": "window.siteThemeVersion = 2;",
  });
  t.after(() => Promise.all([
    rm(previous, { recursive: true, force: true }),
    rm(next, { recursive: true, force: true }),
  ]));
  const result = await compareStaticAssetCompatibility(previous, next, { allowlist: [] });
  assert.equal(result.compatible, false);
  assert.deepEqual(result.changedSharedAssets.map((asset) => asset.path), ["site-theme.js"]);
});

test("rejects changed bytes under a shared immutable asset path", async (t) => {
  const previous = await fixture({
    "index.html": '<script src="/probability/_next/static/chunks/app.js"></script>',
    "probability/_next/static/chunks/app.js": "export const version = 1;",
  });
  const next = await fixture({
    "index.html": '<script src="/probability/_next/static/chunks/app.js"></script>',
    "probability/_next/static/chunks/app.js": "export const version = 2;",
  });
  t.after(() => Promise.all([
    rm(previous, { recursive: true, force: true }),
    rm(next, { recursive: true, force: true }),
  ]));
  const result = await compareStaticAssetCompatibility(previous, next, { allowlist: [] });
  assert.equal(result.compatible, false);
  assert.deepEqual(result.changedSharedAssets.map((asset) => asset.path), ["probability/_next/static/chunks/app.js"]);
});



test("tracks concrete dynamic Probability chapter assets without treating URL prefixes as files", async (t) => {
  const chapterFiles = Object.fromEntries(Array.from({ length: 5 }, (_, index) => {
    const chapter = index + 1;
    return [
      ["probability/probability-books/chapter-" + chapter + "-questions.txt", "questions " + chapter],
      ["probability/probability-books/chapter-" + chapter + "-solutions.txt", "solutions " + chapter],
    ];
  }).flat());
  const root = await fixture({
    "probability/index.html": '<script src="/probability/_next/static/chunks/book.js"></script>',
    "probability/_next/static/chunks/book.js": [
      'export function load(chapter) {',
      '  return fetch("/probability/probability-books/chapter-" + chapter + "-questions.txt");',
      '}',
      'export function loadSolutions(chapter) {',
      '  return fetch("/probability/probability-books/chapter-" + chapter + "-solutions.txt");',
      '}',
      'export function loadIndex() { return fetch("/probability/data/book.json"); }',
    ].join("\n"),
    "probability/data/book.json": '{"chapters":5}',
    ...chapterFiles,
  });
  t.after(() => rm(root, { recursive: true, force: true }));
  const result = await inspectStaticAssetClosure(root, { allowlist: [] });
  assert.deepEqual(result.missingReferences, []);
  assert.ok(result.referencedAssets.has("probability/data/book.json"), "literal fetch URLs remain part of the asset closure");
  for (const path of Object.keys(chapterFiles)) {
    assert.ok(result.referencedAssets.has(path), "dynamic chapter loader must include " + path + " in the compatibility closure");
  }
  assert.ok(
    ![...result.referencedAssets].some((path) => path.endsWith("chapter-")),
    "a dynamic URL prefix must not be treated as a standalone file",
  );
});

test("detects dynamic Probability chapter asset changes across releases", async (t) => {
  const assets = Object.fromEntries(Array.from({ length: 5 }, (_, index) => {
    const chapter = index + 1;
    return [
      ["probability/probability-books/chapter-" + chapter + "-questions.txt", "questions " + chapter],
      ["probability/probability-books/chapter-" + chapter + "-solutions.txt", "solutions " + chapter],
    ];
  }).flat());
  const previous = await fixture({
    "probability/index.html": '<script src="/probability/_next/static/chunks/book.js"></script>',
    "probability/_next/static/chunks/book.js": 'fetch("/probability/probability-books/chapter-" + chapter + "-questions.txt");',
    ...assets,
  });
  const next = await fixture({
    "probability/index.html": '<script src="/probability/_next/static/chunks/book.js"></script>',
    "probability/_next/static/chunks/book.js": 'fetch("/probability/probability-books/chapter-" + chapter + "-questions.txt");',
    ...assets,
    "probability/probability-books/chapter-3-questions.txt": "changed questions 3",
  });
  t.after(() => Promise.all([
    rm(previous, { recursive: true, force: true }),
    rm(next, { recursive: true, force: true }),
  ]));
  const result = await compareStaticAssetCompatibility(previous, next, { allowlist: [] });
  assert.equal(result.compatible, false);
  assert.ok(
    result.changedSharedAssets.some((asset) => asset.path === "probability/probability-books/chapter-3-questions.txt"),
    "dynamic chapter assets must be part of version-skew compatibility checks",
  );
});

test("follows literal side-effect imports from JavaScript assets", async (t) => {
  const root = await fixture({
    "index.html": '<script src="/assets/app.js"></script>',
    "assets/app.js": 'import "./polyfills.js"; export const ready = true;',
    "assets/polyfills.js": 'globalThis.limitlessReady = true;',
  });
  t.after(() => rm(root, { recursive: true, force: true }));
  const result = await inspectStaticAssetClosure(root, { allowlist: [] });
  assert.deepEqual(result.missingReferences, []);
  assert.ok(result.referencedAssets.has("assets/polyfills.js"));
});

test("ignores bare package imports and allows HTML page content to differ", async (t) => {
  const previous = await fixture({
    "index.html": '<a href="/course/index.html">Course</a><script src="/assets/app.js"></script>',
    "course/index.html": "<h1>Previous release</h1>",
    "assets/app.js": 'import React from "react"; export const ready = true;',
  });
  const next = await fixture({
    "index.html": '<a href="/course/index.html">Course</a><script src="/assets/app.js"></script>',
    "course/index.html": "<h1>Next release</h1>",
    "assets/app.js": 'import React from "react"; export const ready = true;',
  });
  t.after(() => Promise.all([
    rm(previous, { recursive: true, force: true }),
    rm(next, { recursive: true, force: true }),
  ]));
  const result = await compareStaticAssetCompatibility(previous, next, { allowlist: [] });
  assert.equal(result.compatible, true);
  assert.deepEqual(result.previousMissingReferences, []);
  assert.deepEqual(result.nextMissingReferences, []);
});


test("includes and follows lazy-loaded Next.js module chunks", async (t) => {
  const root = await fixture({
    "probability/index.html": '<script src="/probability/_next/static/chunks/main.js"></script>',
    "probability/_next/static/chunks/main.js": 'const load = () => import("./route-chunk.js");',
    "probability/_next/static/chunks/route-chunk.js": "export const route = true;",
  });
  t.after(() => rm(root, { recursive: true, force: true }));
  const result = await inspectStaticAssetClosure(root, { allowlist: [] });
  assert.deepEqual(result.missingReferences, []);
  assert.ok(result.referencedAssets.has("probability/_next/static/chunks/route-chunk.js"));
});


test("applies only exact allowlisted missing paths and reports resolved stale entries", async (t) => {
  const missing = await fixture({
    "index.html": '<img src="/legacy/missing.webp">',
  });
  const present = await fixture({
    "index.html": '<img src="/legacy/missing.webp">',
    "legacy/missing.webp": "now present",
  });
  t.after(() => Promise.all([
    rm(missing, { recursive: true, force: true }),
    rm(present, { recursive: true, force: true }),
  ]));
  const allowlist = [{
    path: "legacy/missing.webp",
    owner: "Test",
    status: "deferred",
    reason: "A fixture-only known exception.",
  }];
  const missingResult = await inspectStaticAssetClosure(missing, { allowlist });
  assert.equal(missingResult.allowlistedMissingReferences.length, 1);
  assert.equal(missingResult.unapprovedMissingReferences.length, 0);
  assert.deepEqual(missingResult.staleAllowlistEntries, []);
  const presentResult = await inspectStaticAssetClosure(present, { allowlist });
  assert.equal(presentResult.staleAllowlistEntries.length, 1);
});

test("detects build-ID manifest path changes between Next.js releases", async (t) => {
  const previous = await fixture({
    "index.html": "<main>Previous</main>",
    "probability/_next/static/old-build/_buildManifest.js": "self.__BUILD_MANIFEST = {};",
    "probability/_next/static/old-build/_ssgManifest.js": "self.__SSG_MANIFEST = {};",
  });
  const next = await fixture({
    "index.html": "<main>Next</main>",
    "probability/_next/static/new-build/_buildManifest.js": "self.__BUILD_MANIFEST = {};",
    "probability/_next/static/new-build/_ssgManifest.js": "self.__SSG_MANIFEST = {};",
  });
  t.after(() => Promise.all([
    rm(previous, { recursive: true, force: true }),
    rm(next, { recursive: true, force: true }),
  ]));
  const result = await compareStaticAssetCompatibility(previous, next, { allowlist: [] });
  assert.equal(result.compatible, false);
  assert.deepEqual(result.missingPreviousAssetsInNext, [
    "probability/_next/static/old-build/_buildManifest.js",
    "probability/_next/static/old-build/_ssgManifest.js",
  ]);
  assert.deepEqual(result.missingNextAssetsInPrevious, [
    "probability/_next/static/new-build/_buildManifest.js",
    "probability/_next/static/new-build/_ssgManifest.js",
  ]);
});


test("rejects symbolic links instead of silently omitting them from the asset tree", async (t) => {
  const root = await fixture({ "index.html": "<main>Safe root</main>" });
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, "assets"), { recursive: true });
  await symlink("../index.html", join(root, "assets", "alias.html"));
  await assert.rejects(inspectStaticAssetClosure(root, { allowlist: [] }), /Symbolic links are not allowed in the static export tree/);
});

test("two-phase bridge rollout remains compatible through propagation and rollback", async (t) => {
  const previous = await fixture({
    "index.html": '<script src="/assets/old.js"></script>',
    "assets/old.js": "export const release = 'old';",
  });
  const bridge = await fixture({
    "index.html": '<script src="/assets/old.js"></script>',
    "assets/old.js": "export const release = 'old';",
    "assets/new.js": "export const release = 'new';",
  });
  const next = await fixture({
    "index.html": '<script src="/assets/new.js"></script>',
    "assets/old.js": "export const release = 'old';",
    "assets/new.js": "export const release = 'new';",
  });
  const incompleteBridge = await fixture({
    "index.html": '<script src="/assets/old.js"></script>',
    "assets/old.js": "export const release = 'old';",
  });
  t.after(() => Promise.all([
    rm(previous, { recursive: true, force: true }),
    rm(bridge, { recursive: true, force: true }),
    rm(next, { recursive: true, force: true }),
    rm(incompleteBridge, { recursive: true, force: true }),
  ]));

  const rejectedBridge = await compareStaticAssetCompatibility(incompleteBridge, next, { allowlist: [] });
  assert.equal(rejectedBridge.compatible, false, "phase two must be rejected if the bridge omitted a next-release asset");
  assert.deepEqual(rejectedBridge.missingNextAssetsInPrevious, ["assets/new.js"]);

  // Phase one publishes the previous HTML with the union of old and new assets.
  const previousToBridge = await compareStaticAssetCompatibility(previous, bridge, { allowlist: [] });
  assert.equal(previousToBridge.compatible, true, "the bridge must continue serving the previous page and its chunks");

  // Phase two changes HTML only after the bridge contains the new release's complete asset closure.
  const bridgeToNext = await compareStaticAssetCompatibility(bridge, next, { allowlist: [] });
  assert.equal(bridgeToNext.compatible, true, "the bridge must already contain every asset required by the new HTML");

  // If phase two fails, roll back to the bridge, not the original asset-only release.
  const nextToBridge = await compareStaticAssetCompatibility(next, bridge, { allowlist: [] });
  assert.equal(nextToBridge.compatible, true, "the bridge must continue serving chunks requested by already-open new pages");

  const nextToOriginal = await compareStaticAssetCompatibility(next, previous, { allowlist: [] });
  assert.equal(nextToOriginal.compatible, false, "rolling back past the bridge can remove assets required by already-open new pages");
  assert.deepEqual(nextToOriginal.missingPreviousAssetsInNext, ["assets/new.js"]);
});

test("includes and follows static Next.js App Router RSC payloads", async (t) => {
  const root = await fixture({
    "probability/index.html": "<main>Probability</main>",
    "probability/index.txt": [
      '1:"/probability/_next/static/chunks/page.js"',
      '2:"/themes/shared/limitless-dark-desktop.webp?v=3"',
      '3:"/probability/data/book.json"',
      '4:"/probability/studies/index.txt"',
    ].join("\n"),
    "probability/studies/index.txt": '1:"/probability/_next/static/chunks/studies.js"',
    "probability/__next._tree.txt": '1:"/probability/_next/static/chunks/tree.js"',
    "probability/_next/static/chunks/page.js": "export const page = true;",
    "probability/_next/static/chunks/studies.js": "export const studies = true;",
    "probability/_next/static/chunks/tree.js": "export const tree = true;",
    "themes/shared/limitless-dark-desktop.webp": "theme",
    "probability/data/book.json": '{"chapters":13}',
  });
  t.after(() => rm(root, { recursive: true, force: true }));
  const result = await inspectStaticAssetClosure(root, { allowlist: [] });
  assert.deepEqual(result.missingReferences, []);
  for (const path of [
    "probability/index.txt",
    "probability/studies/index.txt",
    "probability/__next._tree.txt",
    "probability/_next/static/chunks/page.js",
    "probability/_next/static/chunks/studies.js",
    "probability/_next/static/chunks/tree.js",
    "themes/shared/limitless-dark-desktop.webp",
    "probability/data/book.json",
  ]) {
    assert.ok(result.referencedAssets.has(path), "expected RSC closure to include " + path);
  }
});

test("detects changed bytes in a shared App Router RSC payload path", async (t) => {
  const previous = await fixture({
    "probability/index.html": "<main>Probability</main>",
    "probability/index.txt": '1:"previous route payload"',
    "probability/_next/static/chunks/app.js": "same chunk bytes",
  });
  const next = await fixture({
    "probability/index.html": "<main>Probability</main>",
    "probability/index.txt": '1:"next route payload"',
    "probability/_next/static/chunks/app.js": "same chunk bytes",
  });
  t.after(() => Promise.all([
    rm(previous, { recursive: true, force: true }),
    rm(next, { recursive: true, force: true }),
  ]));
  const result = await compareStaticAssetCompatibility(previous, next, { allowlist: [] });
  assert.equal(result.compatible, false);
  assert.ok(
    result.changedSharedAssets.some((asset) => asset.path === "probability/index.txt"),
    "same-path RSC payload byte changes must be treated as a version-skew incompatibility",
  );
});

test("detects an App Router route payload removed by the next export", async (t) => {
  const previous = await fixture({
    "probability/index.html": "<main>Probability</main>",
    "probability/index.txt": '1:"previous route payload"',
    "probability/studies/index.txt": '1:"/probability/_next/static/chunks/studies.js"',
    "probability/_next/static/chunks/studies.js": "export const studies = true;",
  });
  const next = await fixture({
    "probability/index.html": "<main>Probability</main>",
    "probability/index.txt": '1:"next route payload"',
  });
  t.after(() => Promise.all([
    rm(previous, { recursive: true, force: true }),
    rm(next, { recursive: true, force: true }),
  ]));
  const result = await compareStaticAssetCompatibility(previous, next, { allowlist: [] });
  assert.equal(result.compatible, false);
  assert.ok(result.missingPreviousAssetsInNext.includes("probability/studies/index.txt"));
});

