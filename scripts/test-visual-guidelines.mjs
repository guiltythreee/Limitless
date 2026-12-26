import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { inspectAddedCssLines } from "./check-visual-guidelines.mjs";

const clean = [
  "+++ b/component.css",
  "+ .card { color: var(--ll-ink); background: var(--ll-surface); }",
  "+ .copy { font-size: 16px; }",
  "+ .button:focus-visible { outline: 2px solid var(--ll-focus); }"
].join("\n");
assert.deepEqual(inspectAddedCssLines(clean), []);

const violations = [
  "+++ b/component.css",
  "+ .card { color: #fff; }",
  "+ .copy { font-size: 10px; }",
  "+ .button { outline: none; }",
  "+ .animated { transition: all .2s ease; }",
  "+ .gradient { background-image: linear-gradient(90deg, #fff, transparent); }",
  "+ .focus { outline: 2px solid rgb(255, 255, 255); }",
  "+ .input { caret-color: hsl(210 100% 50%); }",
  "+ .tiny { font-size: .625rem; }"
].join("\n");
const found = inspectAddedCssLines(violations);
assert.equal(found.length, 8);
assert.ok(found.some((item) => item.rule.includes("semantic colour token")));
assert.ok(found.some((item) => item.rule.includes("12 CSS px")));
assert.ok(found.some((item) => item.rule.includes("keyboard focus")));
assert.ok(found.some((item) => item.rule.includes("transition: all")));

const exceptions = [
  "+++ b/component.css",
  "+ /* visual-exception: preserve the approved Metallurgy specimen colour */",
  "+ .specimen {",
  "+   color: #c58a31;",
  "+ }"
].join("\n");
assert.deepEqual(inspectAddedCssLines(exceptions), []);

const generatedExport = [
  "+++ b/statistics/_next/static/chunks/compiled.css",
  "+ .compiled { color: #fff; background: linear-gradient(90deg, #000, #fff); font-size: 10px; }",
  "+++ b/probability/_next/static/chunks/compiled.css",
  "+ .compiled { outline: none; transition: all .2s ease; }",
  "+++ b/logical-reasoning/_next/static/chunks/compiled.css",
  "+ .compiled { color: red; }",
  "+++ b/linear-algebra/_next/static/chunks/compiled.css",
  "+ .compiled { font-size: 8px; }",
  "+++ b/metallurgy/_next/static/chunks/compiled.css",
  "+ .compiled { outline: 0; }"
].join("\n");
assert.deepEqual(inspectAddedCssLines(generatedExport), []);

const sourceStylesRemainChecked = [
  "+++ b/statistics-source/app/globals.css",
  "+ .authored { color: #fff; }"
].join("\n");
assert.equal(inspectAddedCssLines(sourceStylesRemainChecked).length, 1);

const subjectToken = [
  "+++ b/studies.css",
  "+ .accent { color: var(--study-neon-cyan); }"
].join("\n");
assert.deepEqual(inspectAddedCssLines(subjectToken), []);

const palette = [
  "+++ b/shared/visual/foundation.css",
  "+ --ll-light-accent: #086d83;"
].join("\n");
assert.deepEqual(inspectAddedCssLines(palette), []);

const mixedTokenAndLiteral = [
  "+++ b/component.css",
  "+ .mixed { background: var(--ll-surface) linear-gradient(90deg, #fff, transparent); }"
].join("\n");
assert.equal(inspectAddedCssLines(mixedTokenAndLiteral).length, 1);

const tokenFallbackLiteral = [
  "+++ b/component.css",
  "+ .fallback { color: var(--ll-ink, #fff); }"
].join("\n");
assert.equal(inspectAddedCssLines(tokenFallbackLiteral).length, 1);

// Regression guard: the dedicated light artwork must remain visible behind readable surfaces.
const themeCss = readFileSync(new URL("../theme.css", import.meta.url), "utf8");
const homeCss = readFileSync(new URL("../home-dashboard.css", import.meta.url), "utf8");
const competitionCss = readFileSync(new URL("../competition/competition-dashboard.css", import.meta.url), "utf8");
const codeforcesCss = readFileSync(new URL("../codeforces-red/codeforces-red.css", import.meta.url), "utf8");
const humanitiesHtml = readFileSync(new URL("../humanities/index.html", import.meta.url), "utf8");
const humanitiesCss = readFileSync(new URL("../humanities/humanities.css", import.meta.url), "utf8");
const lecternHtml = readFileSync(new URL("../tools/lectern/index.html", import.meta.url), "utf8");
const lecternCss = readFileSync(new URL("../tools/lectern/lectern.css", import.meta.url), "utf8");
const lecternWorker = readFileSync(new URL("../tools/lectern/offline-sw.js", import.meta.url), "utf8");
const lecternClient = readFileSync(new URL("../tools/lectern/offline.js", import.meta.url), "utf8");
const codeforcesWorkspaceCss = readFileSync(new URL("../codeforces-red/workspace-navigation.css", import.meta.url), "utf8");
const codeforcesProblemsCss = readFileSync(new URL("../codeforces-red/codeforces-problems.css", import.meta.url), "utf8");
const gameTheoryHtml = readFileSync(new URL("../game-theory/index.html", import.meta.url), "utf8");
const downloadsHtml = readFileSync(new URL("../downloads/index.html", import.meta.url), "utf8");
const downloadsCss = readFileSync(new URL("../downloads/downloads.css", import.meta.url), "utf8");
const visualAudit = readFileSync(new URL("../tooling/web-quality/audit-site-visual-quality.mjs", import.meta.url), "utf8");
assert.match(themeCss, /html\[data-theme="light"\] \.background-art\s*\{[^}]*opacity:\s*\.78/s);
assert.match(themeCss, /html\[data-theme="light"\] body::after\s*\{[^}]*var\(--ll-bg\) 16%[^}]*var\(--ll-bg\) 10%[^}]*var\(--ll-bg\) 22%/s);
assert.match(homeCss, /html\[data-theme="light"\] body\.home-dashboard-page::after\s*\{[^}]*var\(--ll-bg\) 18%[^}]*var\(--ll-bg\) 12%[^}]*var\(--ll-bg\) 24%/s);
assert.match(competitionCss, /\.competition-page \.background-art\s*\{\s*opacity:\.78 !important;\s*filter:none;/);
assert.match(competitionCss, /html\[data-theme="light"\] \.competition-page::after\s*\{\s*background: color-mix\(in srgb, var\(--ll-bg\) 16%, transparent\) !important;/);
assert.match(codeforcesCss, /html\[data-theme="light"\] \.cf-red-page::after\s*\{\s*background: linear-gradient\(/);
assert.match(humanitiesHtml, /<div class="background-art" aria-hidden="true"><\/div>/);
assert.match(humanitiesCss, /--hm-line:var\(--ll-line\).*--hm-text:var\(--ll-ink\)/);
assert.match(humanitiesCss, /body\.humanities\{[^}]*background:transparent/);
assert.match(humanitiesCss, /html\[data-theme="light"\] body\.humanities\{background:transparent\}/);
assert.match(humanitiesCss, /html:not\(\[data-theme="light"\]\) body\.humanities\{background:radial-gradient/);
assert.doesNotMatch(humanitiesCss, /font-size:\s*(?:[0-9]|1[01])px/);
assert.match(lecternHtml, /<div class="background-art" aria-hidden="true"><\/div>/);
assert.match(lecternCss, /html\[data-theme="light"\] body\s*\{\s*background: transparent;/);
assert.match(lecternCss, /html\[data-theme="light"\] \.lc-masthead\s*\{/);
assert.match(lecternCss, /html\[data-theme="light"\] \.lc-reader\s*\{/);
assert.match(lecternCss, /html\[data-theme="light"\] \.bt-hint\s*\{\s*color: var\(--ll-ink\);\s*opacity: 1;/);
assert.match(downloadsCss, /html\[data-theme="light"\] \.downloads-eyebrow\s*\{\s*color: var\(--ll-accent\);/);
assert.match(downloadsCss, /html\[data-theme="light"\] \.downloads-catalog-card h3/);
assert.match(codeforcesWorkspaceCss, /html\[data-theme="light"\] \.cf-workspace-picker > \.cr-eyebrow\s*\{\s*color: var\(--ll-accent\);/);
assert.match(lecternCss, /html:not\(\[data-theme="light"\]\) body\s*\{[^}]*background:[\s\S]*linear-gradient/);
assert.match(lecternWorker, /limitless-lectern-app-v6/);
assert.match(lecternClient, /limitless-lectern-app-v6/);
assert.match(codeforcesWorkspaceCss, /html\[data-theme="light"\] \.cf-workspace-picker\s*\{/);
assert.match(codeforcesWorkspaceCss, /html\[data-theme="light"\] \.cf-workspace-form input\s*\{/);
assert.match(codeforcesProblemsCss, /#cf-offline-status\{[^}]*max-width:100%[^}]*white-space:normal[^}]*overflow-wrap:anywhere/s);
assert.match(codeforcesCss, /html\[data-theme="light"\] \.cf-red-page\s*\{\s*background:\s*radial-gradient[\s\S]*var\(--ll-accent\) 12%/);
assert.match(codeforcesCss, /html\[data-theme="light"\] #cf-home-view \.cr-launch-icpc\{/);
assert.match(codeforcesCss, /html\[data-theme="light"\] #cf-home-view \.cr-launch-icpc \.cr-launch-copy\{color:var\(--ll-muted\)/);
assert.match(gameTheoryHtml, /<div class="background-art" aria-hidden="true"><\/div>/);
assert.match(gameTheoryHtml, /html\[data-theme="light"\] body\.gt\{[^}]*--l:var\(--ll-line\)/);
assert.match(gameTheoryHtml, /html\[data-theme="light"\] body\.gt \.hero\{/);
assert.match(gameTheoryHtml, /html\[data-theme="light"\] body\.gt \.brand,[\s\S]*?\.top-title strong\{\s*color:var\(--ll-ink\)!important;/);
assert.match(codeforcesCss, /@media \(max-width: 720px\) \{\s*\.cr-topbar\s*\{\s*display: flex;[\s\S]*?\.cr-topbar nav\s*\{[\s\S]*?flex-wrap: wrap;/);
assert.match(codeforcesCss, /@media \(max-width: 720px\) \{[\s\S]*?\.cr-topbar nav a\s*\{[^}]*font-size: 12px;/);
assert.ok(downloadsHtml.includes("../theme.css") && downloadsHtml.includes("../site-theme.js"), "Downloads must use the global theme runtime");
assert.match(downloadsHtml, /<div class="background-art" aria-hidden="true"><\/div>/);
assert.match(downloadsHtml, /id="theme-toggle"/);
assert.match(downloadsCss, /html\[data-theme="light"\] body\.downloads-page\s*\{\s*background: transparent;/);
assert.match(downloadsCss, /html:not\(\[data-theme="light"\]\) body\.downloads-page\s*\{[^}]*background:[\s\S]*var\(--ll-bg\)/);
assert.match(downloadsCss, /html\[data-theme="light"\] \.downloads-card\s*,/);
assert.match(visualAudit, /id: "downloads", path: "\/downloads\/" /);
assert.match(visualAudit, /id: "codeforces-workspace", path: "\/codeforces-red\/workspace\.html" /);
assert.match(visualAudit, /ACCESSIBILITY_DETAILS/);
console.log("Visual guidelines and light-artwork regression tests passed.");
