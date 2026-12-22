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
assert.ok(DEPTH.limits.html.includes("0<x<\\\\frac{\\\\pi}{2}"), "geometric sine squeeze must state its domain");
assert.ok(DEPTH.limits.html.includes("all trigonometric arguments are in radians"), "standard trigonometric limits must specify radians");
assert.ok(DEPTH.limits.html.includes("g(x)=x") && DEPTH.limits.html.includes("f(0)=0"), "composition counterexample must distinguish continuity from mere existence of a limit");
const MIN_HTML = 6000;
const MIN_PRACTICE = 10;
assert.equal(DEPTH.limits.practice.length, 20, "Limits must retain 20 practice problems");
assert.equal(DEPTH.limits.practice.filter(([question]) => question.includes("[Enrichment]")).length, 2,
  "Limits must keep exactly two explicitly optional enrichment problems");
assert.ok(DEPTH.limits.practice.every(([question, answer, hint]) =>
  question.includes("— core]") || question.includes("[Enrichment]") ?
    typeof hint === "string" && hint.length > 10 : false),
  "every Limits problem must be scoped and have a usable hint");

for (const [id, d] of Object.entries(DEPTH)) {
  assert.ok(published.has(id), `${id} depth entry has no published lesson`);
  assert.ok(LESSONS[id], `${id} has no core lesson`);
  assert.ok(d.html.length >= MIN_HTML, `${id} depth html too short (${d.html.length})`);
  assert.ok((d.html.match(/<h3>/g) || []).length >= 5, `${id} needs at least 5 sections`);
  assert.ok(d.practice.length >= MIN_PRACTICE, `${id} needs >= ${MIN_PRACTICE} practice problems`);
  for (const [q, a, hint] of d.practice) {
    assert.ok(typeof q === "string" && q.length > 15, `${id} question too short`);
    assert.ok(typeof a === "string" && a.length > 10, `${id} answer too short`);
    if (hint !== undefined) assert.ok(typeof hint === "string" && hint.length > 10, `${id} hint too short`);
  }
  // TeX delimiters must balance, otherwise KaTeX leaves raw backslashes on the page.
  const all = d.html + d.practice.flat().join("");
  assert.equal((all.match(/\\\(/g) || []).length, (all.match(/\\\)/g) || []).length, `${id} unbalanced \\( \\)`);
  assert.ok(!/\$\{/.test(all), `${id} contains a template placeholder`);
}

const page = fs.readFileSync(new URL("./index.html", import.meta.url), "utf8");
assert.ok(page.includes('from "./depth/index.mjs"') && page.includes("renderDepth(topicId)"), "page must render depth content");
// Annotated figures: every figure must carry a text alternative and an explanation (docs/CURRICULUM_DESIGN_STANDARD.md 4.2).
const { FIGURES } = await import("./figures.mjs");
for (const topic of ["limits"]) {
  assert.equal(FIGURES[topic].length, 12, "Limits must have 12 annotated standard figures");
  for (const [i, fig] of FIGURES[topic].entries()) {
    const id = `${topic} figure ${i + 1}`;
    assert.match(fig, /<figcaption><b>[^<]{10,}<\/b>/, id + " needs a title");
    const caption = fig.match(/<figcaption>([\s\S]*?)<\/figcaption>/)[1];
    assert.ok(caption.length > 220, id + " needs a real explanation, not a one-line caption");
    if (fig.includes("<svg")) {
      assert.match(fig, /<title id="[^"]+">[^<]+<\/title><desc id="[^"]+">[^<]{40,}<\/desc>/, id + " needs a title and a text alternative");
      assert.match(fig, /font-size="10"/, id + " needs labelled axis ticks");
    } else {
      assert.match(fig, /<table\b(?=[^>]*\btabindex="0")(?=[^>]*\baria-label="[^"]{20,}")[^>]*>/, id + " needs a focusable table with an accessible label");
    }
  }
}

console.log(`calculus depth ok: ${Object.keys(DEPTH).length} topics`);
