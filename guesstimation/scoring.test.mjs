import assert from "node:assert/strict";
import { parseEstimate, errorFactor, verdictFor } from "./scoring.mjs";
import { LESSONS } from "./lessons.mjs";
import { PRACTICE } from "./practice.mjs";
import { FIGURES } from "./figures.mjs";
import { GUESSTIMATION_TOPICS } from "./curriculum-data.mjs";
import { VARIANTS } from "./variants.mjs";
import { GUESSTIMATION_COVERAGE } from "./curriculum-data.mjs";

// Parsing
assert.equal(parseEstimate("1.7e9"), 1.7e9);
assert.equal(parseEstimate("1,700,000,000"), 1.7e9);
assert.equal(parseEstimate("1.7 x 10^9"), 1.7e9);
assert.equal(parseEstimate("1.7×10^9"), 1.7e9);
assert.equal(parseEstimate("  54 "), 54);
for (const bad of ["", "abc", "-5", "0", "1e", "1..2", null]) assert.equal(parseEstimate(bad), null, String(bad));

// Error factor is symmetric in ratio
assert.equal(errorFactor(2e6, 1e6), 2);
assert.equal(errorFactor(5e5, 1e6), 2);
assert.equal(errorFactor(1e6, 1e6), 1);
assert.equal(errorFactor(0, 1), Infinity);
assert.match(verdictFor(1.4), /Excellent/);
assert.match(verdictFor(3), /Good/);
assert.match(verdictFor(10), /Right order/);
assert.match(verdictFor(11), /More than 10/);

// Published lessons: practice + sanity of data
const published = Object.keys(LESSONS);
assert.deepEqual(published, ["powers-of-ten", "decomposition", "rates-areas-volumes", "bounds-and-error", "market-sizing", "estimation-under-uncertainty"]);
const ids = new Set();
for (const topic of published) {
  assert.ok(Array.isArray(PRACTICE[topic]) && PRACTICE[topic].length >= 3, topic + " needs practice");
  assert.ok(PRACTICE[topic].some((p) => p.role === "core"), topic + " needs a core problem");
  for (const p of PRACTICE[topic]) {
    assert.ok(!ids.has(p.id), "duplicate id " + p.id); ids.add(p.id);
    assert.ok(["core", "canonical", "mastery", "challenge"].includes(p.role), p.id + " role");
    assert.ok(p.q && p.unit && p.solution, p.id + " fields");
    assert.ok(p.answer > 0 && Number.isFinite(p.answer), p.id + " answer");
    assert.equal(p.hints.length, 3, p.id + " must have three progressive hints");
  }
}
assert.equal(ids.size, 23);
// Unpublished internal topics must not have lessons or practice
for (const t of GUESSTIMATION_TOPICS) if (!published.includes(t.id)) {
  assert.ok(!(t.id in LESSONS) && !(t.id in PRACTICE), t.id + " is unpublished");
}
// Every published lesson with figures renders SVG with an accessible label
for (const [topic, figs] of Object.entries(FIGURES)) for (const f of figs) assert.match(f, /role="img" aria-label="[^"]+"/, topic);
// Variants: every non-challenge problem has one, with its own hints, a different answer, and the same unit family
for (const p of Object.values(PRACTICE).flat()) {
  const v = VARIANTS[p.id];
  if (p.role === "challenge") { assert.equal(v, undefined, p.id + " challenge needs no variant"); continue; }
  assert.ok(v && v.q && v.solution, p.id + " needs a variant");
  assert.ok(v.answer > 0 && Number.isFinite(v.answer) && v.answer !== p.answer, p.id + " variant answer");
  assert.equal(v.hints.length, 3, p.id + " variant hints");
  assert.notEqual(v.q, p.q, p.id + " variant must differ");
}
assert.deepEqual(Object.keys(VARIANTS).filter((id) => !ids.has(id)), [], "variants must belong to real problems");
console.log("Guesstimation: scoring, lesson/practice integrity and figure accessibility checks passed.");

// Every published learning outcome must point to a real lesson and practice evidence.
assert.deepEqual(GUESSTIMATION_COVERAGE.map((row) => row.lessonId), published);
for (const row of GUESSTIMATION_COVERAGE) {
  assert.ok(row.outcome && row.workedExamples.length > 0, row.lessonId + " needs an observable outcome and worked examples");
  for (const id of row.practiceIds) assert.ok(ids.has(id), row.lessonId + " references missing practice " + id);
  for (const id of row.masteryIds) assert.ok(row.practiceIds.includes(id), row.lessonId + " mastery evidence must be a listed problem");
}

for (const row of GUESSTIMATION_COVERAGE) {
  const lessonHtml = LESSONS[row.lessonId].html.toLowerCase();
  for (const example of row.workedExamples) {
    assert.ok(lessonHtml.includes(example.toLowerCase()), row.lessonId + " is missing worked example " + example);
  }
}
