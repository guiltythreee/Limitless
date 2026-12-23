import assert from "node:assert/strict";
import { inspectAddedCssLines } from "./check-visual-guidelines.mjs";

const clean = `diff --git a/component.css b/component.css
+++ b/component.css
+ .card { color: var(--ll-ink); background: var(--ll-surface); }
+ .copy { font-size: 16px; }
+ .button:focus-visible { outline: 2px solid var(--ll-focus); }
`;
assert.deepEqual(inspectAddedCssLines(clean), []);

const violations = `diff --git a/component.css b/component.css
+++ b/component.css
+ .card { color: #fff; }
+ .copy { font-size: 10px; }
+ .button { outline: none; }
+ .animated { transition: all .2s ease; }\n+ .tiny { font-size: .625rem; }
`;
const found = inspectAddedCssLines(violations);
assert.equal(found.length, 5);
assert.ok(found.some((item) => item.rule.includes("semantic colour tokens")));
assert.ok(found.some((item) => item.rule.includes("12 CSS px")));
assert.ok(found.some((item) => item.rule.includes("keyboard focus")));
assert.ok(found.some((item) => item.rule.includes("transition: all")));

const exceptions = `diff --git a/component.css b/component.css
+++ b/component.css
+ /* visual-exception: preserve the approved Metallurgy specimen colour */
+ .specimen { color: #c58a31; }
`;
assert.deepEqual(inspectAddedCssLines(exceptions), []);

const subjectToken = `diff --git a/studies.css b/studies.css\n+++ b/studies.css\n+ .accent { color: var(--study-neon-cyan); }\n`;\nassert.deepEqual(inspectAddedCssLines(subjectToken), []);\n\nconst palette = `diff --git a/shared/visual/foundation.css b/shared/visual/foundation.css
+++ b/shared/visual/foundation.css
+ --ll-light-accent: #086d83;
`;
assert.deepEqual(inspectAddedCssLines(palette), []);
console.log("Visual guidelines gate tests passed.");
