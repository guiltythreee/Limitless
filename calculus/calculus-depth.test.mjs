import assert from "node:assert/strict";
import fs from "node:fs";
import { LESSONS, PUBLISHED_CALCULUS_TOPICS } from "./lessons.mjs";
import { DEPTH } from "./depth/index.mjs";

const published = new Set(PUBLISHED_CALCULUS_TOPICS.map((t) => t.id));
assert.deepEqual(
  [...Object.keys(DEPTH)].sort(),
  [...published].sort(),
  "every published Calculus topic must have a depth section",
);
const MIN_HTML = 6000;
const MIN_PRACTICE = 10;

for (const [id, d] of Object.entries(DEPTH)) {
  assert.ok(published.has(id), `${id} depth entry has no published lesson`);
  assert.ok(LESSONS[id], `${id} has no core lesson`);
  assert.ok(d.html.length >= MIN_HTML, `${id} depth html too short (${d.html.length})`);
  assert.ok((d.html.match(/<h3>/g) || []).length >= 5, `${id} needs at least 5 sections`);
  assert.ok(d.practice.length >= MIN_PRACTICE, `${id} needs >= ${MIN_PRACTICE} practice problems`);
  for (const [q, a] of d.practice) {
    assert.ok(typeof q === "string" && q.length > 15, `${id} question too short`);
    assert.ok(typeof a === "string" && a.length > 10, `${id} answer too short`);
  }
  // TeX delimiters must balance, otherwise KaTeX leaves raw backslashes on the page.
  const all = d.html + d.practice.flat().join("");
  assert.equal((all.match(/\\\(/g) || []).length, (all.match(/\\\)/g) || []).length, `${id} unbalanced \\( \\)`);
  assert.ok(!/\$\{/.test(all), `${id} contains a template placeholder`);
}


const limitsHtml = DEPTH.limits.html;
assert.ok(limitsHtml.includes("g(x)=x") && limitsHtml.includes("f(g(x))=1"),
  "the composition counterexample must use a nonconstant inner function and a mismatched composition limit");
assert.ok(!limitsHtml.includes("g(x)=0 for all"),
  "a constant inner function does not demonstrate failure of the composition-limit conclusion");

const page = fs.readFileSync(new URL("./index.html", import.meta.url), "utf8");
assert.ok(page.includes('from "./depth/index.mjs"') && page.includes("renderDepth(topicId)"), "page must render depth content");
console.log(`calculus depth ok: ${Object.keys(DEPTH).length} topics`);
