import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("../../..", import.meta.url)));
const page = readFileSync(resolve(root, "logical-reasoning-source/app/studies/page.tsx"), "utf8");
const css = readFileSync(resolve(root, "logical-reasoning-source/app/studies/reasoning-landing.css"), "utf8");

assert.ok(page.includes('import "./reasoning-landing.css"'), "Logical Reasoning landing loads its scoped visual layer");
assert.ok(page.includes('className="reasoning-studies-page'), "visual overrides are scoped to the Logical Reasoning landing");
assert.ok(page.includes('className="reasoning-studies-hero'), "hero has a dedicated visual boundary");
assert.ok(!page.includes("Active discipline") && !page.includes("learning route"), "the introduction omits non-learner route metadata");
assert.ok(page.includes('className="reasoning-studies-progress'), "progress dashboard has a dedicated visual boundary");
assert.ok(page.includes('className="reasoning-studies-grid'), "resource panels share a responsive grid");
assert.ok(!page.includes("pathways.map"), "Logical Reasoning landing does not render a learner-facing study plan");
assert.equal((page.match(/Open question bank/g) ?? []).length, 1, "the Studies landing exposes one question-bank entry point");
assert.ok(page.includes('href="/practice/"'), "the question-bank entry routes to Practice");
assert.equal((page.match(/className="reasoning-studies-card/g) ?? []).length, 3, "the three substantive dashboard cards use the refreshed card system; no roadmap card is rendered");

for (const phrase of [
  "LOGICAL_REASONING_STUDIES_REGISTRATION.readProgress",
  "summarizeStudyProgress",
  "Read from your existing browser progress",
  "allQuestions.length",

  'href="/practice/"',
]) {
  assert.ok(page.includes(phrase), `existing Logical Reasoning landing behavior remains present: ${phrase}`);
}
for (const token of [
  "--pa-accent: #69b5ff",
  "linear-gradient(112deg",
  ".reasoning-studies-card:hover",
  "@media (max-width: 600px)",
  "@media (prefers-reduced-motion: reduce)",
  ':root[data-theme="light"] .reasoning-studies-page',
]) {
  assert.ok(css.includes(token), `Logical Reasoning visual layer includes ${token}`);
}
assert.ok(!css.includes("goldhi"), "the refreshed landing does not introduce gold hover styling");
const learningPage = readFileSync(resolve(root, "logical-reasoning-source/app/page.tsx"), "utf8");
const topicTree = readFileSync(resolve(root, "logical-reasoning-source/app/components/TopicTree.tsx"), "utf8");
const testSetup = readFileSync(resolve(root, "logical-reasoning-source/app/components/Test.tsx"), "utf8");
assert.ok(!learningPage.includes("pathwayId") && !learningPage.includes("Study route"), "Logical Reasoning lesson workspace has no learner-facing route selector");
assert.ok(!topicTree.includes("pathway") && !topicTree.includes("Study route"), "Logical Reasoning topic navigation exposes the full lesson catalogue");
assert.ok(!testSetup.includes("pathwayId") && !testSetup.includes("pathways"), "Logical Reasoning mixed-test setup draws from the complete subject catalogue");

const coverage = readFileSync(resolve(root, "logical-reasoning-source/app/components/Coverage.tsx"), "utf8");
assert.ok(!coverage.includes("pathways"), "Logical Reasoning coverage has no learner-facing route filters");
assert.ok(!coverage.includes("area.status"), "Logical Reasoning coverage does not expose internal readiness labels");
assert.ok(coverage.includes("area.scope"), "Logical Reasoning coverage retains substantive topic descriptions");

console.log("Reasoning Archive landing visual contract: all assertions passed");
