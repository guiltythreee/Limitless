import assert from "node:assert/strict";
import { inspectStaticAssetClosure } from "./static-export-asset-closure.mjs";
import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative, resolve, sep } from "node:path";

const root = resolve(process.argv[2] || process.env.LIMITLESS_STAGE_DIR || ".");
const requiredFiles = [
  ".github/prototypes/wrangler.rsc-predecode.jsonc",
  "index.html", "studies-catalog.js", "home-dashboard.js", "site-theme.js",
  "meta/index.html", "meta/meta.js", "shared/rewards.mjs",
  "supabase/config.js", "supabase/client.js", "supabase/cloud-sync.js", "supabase/auth.js",
  "content-registry.json", "search-index.json",
  "tools/math/index.html", "tools/math/retention-review.js",
  "tooling/labs/pyodide/index.html", "tooling/labs/pyodide/app.js",
  "tooling/labs/pyodide/python-worker.js", "tooling/labs/jsxgraph/index.html",
  "tooling/labs/jsxgraph/app.js", "tooling/labs/lab.css",
];
const moduleRoutes = [
  "probability/index.html", "probability/studies/index.html",
  "logical-reasoning/index.html", "logical-reasoning/studies/index.html",
  "statistics/index.html", "statistics/studies/index.html",
  "linear-algebra/index.html", "linear-algebra/studies/index.html",
  "metallurgy/index.html", "metallurgy/mt200/index.html",
];
const moduleRoots = ["probability", "logical-reasoning", "statistics", "linear-algebra", "metallurgy"];
const forbiddenRoots = [
  "probability-source", "logical-reasoning-source", "statistics-source",
  "linear-algebra-source", "metallurgy-source", "tools/typing-next-source",
  "tools/typing-next-preview", "node_modules",
];
async function exists(path) {
  try { await stat(path); return true; }
  catch (error) { if (error.code === "ENOENT") return false; throw error; }
}
async function walk(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(path));
    else if (entry.isFile()) files.push(path);
  }
  return files;
}
for (const path of [...requiredFiles, ...moduleRoutes, "worker.js", "wrangler.jsonc", ".assetsignore"]) {
  assert.ok(await exists(join(root, path)), "Missing staged deployment input: " + path);
}
const rscPrototypeConfig = JSON.parse(await readFile(join(root, ".github/prototypes/wrangler.rsc-predecode.jsonc"), "utf8"));
assert.equal(rscPrototypeConfig.vars?.LIMITLESS_RSC_GUARD_ENABLED, "1", "the isolated RSC prototype must explicitly enable the guard");
assert.equal(rscPrototypeConfig.main, "../../worker.js", "the RSC prototype must reuse the production Worker source");
assert.equal(rscPrototypeConfig.assets?.directory, "../..", "the RSC prototype must reuse the staged root asset tree");
for (const moduleName of moduleRoots) {
  assert.ok(rscPrototypeConfig.assets.run_worker_first.includes("/" + moduleName + "/*.txt"),
    "the RSC prototype must route " + moduleName + " App Router payloads through the Worker first");
}
for (const name of forbiddenRoots) {
  assert.ok(!(await exists(join(root, name))), "Build source leaked into staging tree: " + name);
}
const allFiles = await walk(root);
for (const path of allFiles) {
  const rel = relative(root, path).split(sep).join("/");
  assert.ok(!rel.split("/").includes(".next"), "Next.js cache leaked into staging tree: " + rel);
  assert.ok(!rel.endsWith(".source-commit"), "Git source marker leaked into staging tree: " + rel);
}
for (const moduleName of moduleRoots) {
  const html = await readFile(join(root, moduleName, "index.html"), "utf8");
  assert.match(html, /<html\b/i, "Expected an HTML document for " + moduleName);
  assert.match(html, /<main\b/i, "Expected a rendered application main element for " + moduleName);
  assert.match(html, /<h1\b/i, "Expected a rendered page heading for " + moduleName);
  assert.doesNotMatch(html, /class=["'][^"']*next-error-h1/i,
    "A static 404 page must not be accepted as the module home route: " + moduleName);
  assert.match(html, /\/_next\//, "Expected Next.js static assets for " + moduleName);
  if (process.env.LIMITLESS_RSC_GUARD_ENABLED === "1") {
    const deploymentId = html.match(/<html\b[^>]*\bdata-dpl-id=["']([^"']+)["']/i)?.[1];
    assert.ok(deploymentId?.startsWith(moduleName + "-"),
      "The prototype export must embed its deterministic module deployment ID: " + moduleName);
  }
  const attrs = [...html.matchAll(/(?:src|href)=["']([^"']+)["']/gi)].map((match) => match[1]);
  const moduleAssets = attrs.filter((value) => value.startsWith("/" + moduleName + "/_next/"));
  assert.ok(moduleAssets.length > 0, "Expected explicit module chunk references for " + moduleName);
  for (const value of attrs) {
    if (!value.startsWith("/")) continue;
    const clean = decodeURIComponent(value.split(/[?#]/, 1)[0]);
    if (!(clean.startsWith("/" + moduleName + "/_next/") || clean.startsWith("/supabase/")
      || clean.startsWith("/shared/") || clean.startsWith("/_next/") || clean === "/site-theme.js")) continue;
    const target = resolve(root, "." + clean);
    assert.ok(target === root || target.startsWith(root + sep), "Asset reference escaped staging root: " + value);
    assert.ok(await exists(target), "Module references missing staged asset: " + value);
  }
}
const bookkeysPlaceholder = await readFile(join(root, "tools/typing/bookkeys.html"), "utf8");
assert.match(bookkeysPlaceholder, /Bookkeys is temporarily unavailable/i,
  "the non-production stage must expose an explicit Bookkeys placeholder");
assert.match(bookkeysPlaceholder, /migration remains deferred/i,
  "the Bookkeys placeholder must not imply that its feature app was validated");
const mathHtml = await readFile(join(root, "tools/math/index.html"), "utf8");
assert.match(mathHtml, /<title>Math Trainer — Limitless<\/title>/,
  "Maths Trainer static shell is missing");
assert.match(mathHtml, /retention-review\.js/, "Maths Trainer must load its retention scheduler");
const retentionSource = await readFile(join(root, "tools/math/retention-review.js"), "utf8");
assert.match(retentionSource, /MathRetentionReview/, "Maths Trainer retention API is missing");
const localMarkers = [
  ["tooling/labs/pyodide/index.html", ["Probability Lab", "../lab.css", "./app.js", "Run simulation"]],
  ["tooling/labs/pyodide/app.js", ['new Worker("./python-worker.js", { type: "module" })', "trialLabel.textContent", "#trials-value", "Preparing the local Python runtime"]],
  ["tooling/labs/pyodide/python-worker.js", ["loadPyodide", "v314.0.8", "250000"]],
  ["tooling/labs/jsxgraph/index.html", ["Calculus Lab", "../lab.css", "./app.js", "jsxgraphcore.js"]],
  ["tooling/labs/jsxgraph/app.js", ["JXG.JSXGraph.initBoard", "functiongraph", "#readout"]],
  ["tooling/labs/lab.css", [".site-global-nav", ".workspace", "@media (max-width: 760px)", ':root[data-theme="dark"]']],
  ["site-theme.js", ["limitless.site.theme", "localStorage.getItem", "data-theme"]],
];
for (const [path, markers] of localMarkers) {
  const source = await readFile(join(root, path), "utf8");
  for (const marker of markers) assert.ok(source.includes(marker),
    "Root-site asset is missing expected production marker " + marker + " in " + path);
}
const catalogText = await readFile(join(root, "studies-catalog.js"), "utf8");
for (const moduleName of moduleRoots) {
  assert.ok(catalogText.includes(moduleName + "/") || catalogText.includes("/" + moduleName + "/"),
    "Generated Studies catalogue is missing module route: " + moduleName);
}
const ignoreText = await readFile(join(root, ".assetsignore"), "utf8");
const ignoreEntries = ignoreText.split(/\r?\n/).map((line) => line.trim());
for (const required of [
  "probability-source/", "logical-reasoning-source/", "statistics-source/",
  "linear-algebra-source/", "metallurgy-source/", "tools/typing-next-source/",
  "**/.next/", "**/.source-commit",
]) assert.ok(ignoreEntries.includes(required), ".assetsignore is missing required exclusion: " + required);
for (const moduleName of moduleRoots) {
  assert.ok(!ignoreEntries.includes(moduleName + "/"), ".assetsignore must retain generated output: " + moduleName);
}
const assetClosure = await inspectStaticAssetClosure(root);
assert.ok(assetClosure.htmlCount > 0, "Staging tree must contain HTML routes");
assert.deepEqual(assetClosure.unapprovedMissingReferences, [], "Every unapproved local asset reference must resolve");
assert.deepEqual(assetClosure.staleAllowlistEntries, [], "Remove asset allowlist entries as soon as the referenced file is restored");
const bytes = (await Promise.all(allFiles.map(async (path) => (await stat(path)).size))).reduce((sum, value) => sum + value, 0);
const moduleStats = {};
for (const moduleName of moduleRoots) {
  const files = allFiles.filter((path) => relative(root, path).split(sep).join("/").startsWith(moduleName + "/"));
  moduleStats[moduleName] = {
    files: files.length,
    bytes: (await Promise.all(files.map(async (path) => (await stat(path)).size))).reduce((sum, value) => sum + value, 0),
  };
}
console.log(JSON.stringify({
  stage: root, files: allFiles.length, bytes, moduleStats,
  routesVerified: moduleRoutes.length, htmlPagesChecked: assetClosure.htmlCount, assetReferencesChecked: assetClosure.referencedAssets.size, allowlistedAssetExceptions: assetClosure.allowlistedMissingReferences.length, rootAssetsVerified: requiredFiles.length,
  excludedRoots: forbiddenRoots.length, cacheAndMarkerFilesExcluded: true,
}, null, 2));
