import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("../../..", import.meta.url)));
const page = readFileSync(resolve(root, "probability-source/app/studies/page.tsx"), "utf8");
const css = readFileSync(resolve(root, "probability-source/app/studies/probability-landing.css"), "utf8");

assert.ok(page.includes('import "./probability-landing.css"'), "Probability landing loads its scoped visual layer");
assert.ok(page.includes('className="probability-studies-page'), "visual overrides are scoped to the Probability landing");
assert.ok(page.includes('className="probability-studies-hero'), "hero has a dedicated visual boundary");
assert.ok(!page.includes("Active discipline") && !page.includes("learning route"), "the introduction omits non-learner route metadata");
assert.ok(page.includes('className="probability-studies-progress'), "progress dashboard has a dedicated visual boundary");
assert.ok(page.includes('className="probability-studies-grid'), "resource panels share a responsive grid");
assert.ok(!page.includes("pathways.map"), "Probability landing does not render a learner-facing study plan");
assert.equal((page.match(/className="probability-studies-card/g) ?? []).length, 3, "the three substantive dashboard cards use the refreshed card system; no roadmap card is rendered");
const practiceStart = page.indexOf('<article id="practice"');
const practiceEnd = page.indexOf("</article>", practiceStart);
const practiceCard = page.slice(practiceStart, practiceEnd);
assert.equal(practiceCard.split('href="/practice/').length - 1, 1, "the Studies landing exposes one question-bank entry point");
for (const duplicate of ["Topic-wise questions", "Bookmarked questions", "My mistakes", "Test history", "Difficulty bands"]) {
  assert.ok(!practiceCard.includes(duplicate), `the Studies landing does not duplicate Practice's ${duplicate} controls`);
}

for (const phrase of [
  "PROBABILITY_STUDIES_REGISTRATION.readProgress",
  "summarizeStudyProgress",
  "Read from your existing browser progress",
  "useStore",
  "questionProgress.attempted",
  "questionProgress.submissions",
  "Distinct questions attempted",
  "Submissions, including retries",
  'href="/?lesson=counting#study"',
  "Chapter 1 · Combinatorial Analysis",
  "allQuestions.length",

  'href="/practice/"',
  "Open question bank",
  'href="/book-01/"',
  'href="/book-02/"',
]) {
  assert.ok(page.includes(phrase), `existing Probability landing behavior remains present: ${phrase}`);
}
for (const token of [
  "--pa-accent: #69b5ff",
  "linear-gradient(112deg",
  ".probability-studies-card:hover",
  "@media (max-width: 600px)",
  "@media (prefers-reduced-motion: reduce)",
  ':root[data-theme="light"] .probability-studies-page',
]) {
  assert.ok(css.includes(token), `Probability visual layer includes ${token}`);
}
assert.ok(!css.includes("goldhi"), "the refreshed landing does not introduce gold hover styling");
const learningPage = readFileSync(resolve(root, "probability-source/app/page.tsx"), "utf8");
const topicTree = readFileSync(resolve(root, "probability-source/app/components/TopicTree.tsx"), "utf8");
const testSetup = readFileSync(resolve(root, "probability-source/app/components/Test.tsx"), "utf8");
assert.ok(!learningPage.includes("pathwayId") && !learningPage.includes("Study route"), "Probability lesson workspace has no learner-facing route selector");
assert.ok(!topicTree.includes("pathway") && !topicTree.includes("Study route"), "Probability topic navigation exposes the full lesson catalogue");
assert.ok(!testSetup.includes("pathwayId") && !testSetup.includes("pathways"), "Probability mixed-test setup draws from the complete subject catalogue");

const coverage = readFileSync(resolve(root, "probability-source/app/components/Coverage.tsx"), "utf8");
assert.ok(!coverage.includes("pathways"), "Probability coverage has no learner-facing route filters");
assert.ok(!coverage.includes("area.status"), "Probability coverage does not expose internal readiness labels");
assert.ok(coverage.includes("area.acceptance"), "Probability coverage retains substantive topic descriptions");
assert.ok(coverage.includes("area.lessonIds.length > 0"), "Probability coverage does not expose future-only topics without lessons");

console.log("Probability Archive landing visual contract: 17 assertions passed");
