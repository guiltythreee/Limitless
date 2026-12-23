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
console.log("Visual guidelines gate tests passed.");
