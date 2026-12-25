import assert from "node:assert/strict";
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
console.log("Visual guidelines gate tests passed.");
