import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const categoryStart = html.indexOf('<section class="mathematics-group" id="mathematics"');
assert.ok(categoryStart >= 0, "Mathematics category must exist in Studies & Disciplines");

const categoryEnd = html.indexOf('\n          </section>\n          <a class="learning-card learning-violet" href="metallurgy/">', categoryStart);
assert.ok(categoryEnd > categoryStart, "Mathematics category must end before the other top-level disciplines");
const category = html.slice(categoryStart, categoryEnd);

const subjects = [
  ["Probability", "probability/studies/"],
  ["Statistics", "statistics/studies/"],
  ["Logical Reasoning", "logical-reasoning/studies/"],
  ["Calculus", "calculus/"],
  ["Linear Algebra", "linear-algebra/studies/"],
];
for (const [name, href] of subjects) {
  assert.ok(category.includes(`href="${href}"`), `${name} must be nested inside Mathematics`);
  assert.equal(html.split(`href="${href}"`).length - 1, 1, `${name} must have one homepage destination`);
}
assert.equal((category.match(/class="learning-card/g) || []).length, 5, "Mathematics must contain exactly five discipline cards");
assert.match(category, /<h3[^>]*id="mathematics-title">Mathematics<\/h3>/);
assert.match(html, /href="#mathematics"/, "Featured shortcut must point to the Mathematics category");
assert.doesNotMatch(html, /shortcut-probability/, "Probability must no longer appear as a separate featured shortcut");

for (const href of ["metallurgy/", "quant-trading/", "game-theory/", "humanities/"]) {
  const position = html.indexOf(`href="${href}"`);
  assert.ok(position > categoryEnd, `${href} must remain a separate top-level discipline`);
}
console.log("Homepage Mathematics grouping: all five disciplines are nested once, linked, and other disciplines remain independent.");
