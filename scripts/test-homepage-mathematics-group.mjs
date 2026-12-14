import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const home = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const mathematics = readFileSync(new URL("../mathematics/index.html", import.meta.url), "utf8");

assert.match(home, /<h2>Studies &amp; Disciplines<\/h2>/);
assert.equal((home.match(/href="mathematics\//g) || []).length, 1, "Mathematics must appear once as a top-level card");
assert.match(home, /class="shortcut-card shortcut-mathematics" href="mathematics\//);
assert.doesNotMatch(home, /class="mathematics-group"/, "Mathematics subjects must not be expanded on the homepage");

const subjects = [
  ["Probability", "probability/studies/"],
  ["Statistics", "statistics/studies/"],
  ["Logical Reasoning", "logical-reasoning/studies/"],
  ["Calculus", "calculus/"],
  ["Linear Algebra", "linear-algebra/studies/"],
];
for (const [name, href] of subjects) {
  assert.ok(mathematics.includes(`href="../${href}"`), `${name} must be inside the Mathematics page`);
  assert.equal((home.match(new RegExp(`href="${href}"`, "g")) || []).length, 0, `${name} must not be a top-level homepage destination`);
}
assert.equal((mathematics.match(/class="learning-card/g) || []).length, 5, "Mathematics must contain exactly five discipline cards");
assert.match(mathematics, /<h1[^>]*>Mathematics<\/h1>/);
assert.match(mathematics, /href="\.\.\/"[^>]*>Home<\/a>/);
assert.match(mathematics, /<!-- site-nav:start -->[\\s\\S]*?<!-- site-nav:end -->/, "Mathematics page must use the shared navigation registry");
console.log("Mathematics parent navigation: one homepage card; five disciplines nested on its landing page; original subject routes retained.");
