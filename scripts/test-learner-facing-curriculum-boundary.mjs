import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");

const probability = read("probability-source/app/components/Coverage.tsx");
assert.doesNotMatch(probability, /coverage ledger|Expanded|Starter|Planned|acceptance|Blitzstein|Sheldon Ross|remaining work/i);
assert.match(probability, /Topics and connections/);
assert.match(probability, /coverageAreas/);

const reasoning = read("logical-reasoning-source/app/components/Coverage.tsx");
assert.doesNotMatch(reasoning, /coverage ledger|Expanded|Starter|Planned|acceptance|Reading used to guide scope|remaining work/i);
assert.match(reasoning, /Ideas and problem-solving methods/);
assert.match(reasoning, /coverageAreas/);

const quantPage = read("quant-trading/index.html");
const quant = read("quant-trading/quant-trading.js");
assert.doesNotMatch(quantPage, /Five connected stages|anything still missing|identified gaps|48 topics|structured quantitative trading curriculum/i);
assert.doesNotMatch(quant, /Resource gap identified|What is still missing|No curated resources have been attached|LEARNING SEQUENCE|TOPIC .* OF /i);
assert.match(quant, /renderResources/);
assert.match(quant, /QUANT_TOPIC_LABS/);

const gameTheoryPage = read("game-theory/index.html");
const gameTheoryData = read("game-theory/curriculum-data.mjs");
assert.doesNotMatch(gameTheoryPage, /5 stages|25 topics|learning framework is ready|page structure is in place|will be added to this section|prepared to host/i);
assert.match(gameTheoryPage, /No lessons are available/);
assert.match(gameTheoryData, /GAME_THEORY_STAGES = \[\]/);
assert.match(gameTheoryData, /GAME_THEORY_TOPICS = \[\]/);

const calculusPage = read("calculus/index.html");
const calculusData = read("calculus/curriculum-data.mjs");
const calculusRegistration = read("calculus/registration.ts");
const calculusLessons = read("calculus/lessons.mjs");
const calculusFigures = read("calculus/figures.mjs");
assert.match(calculusPage, /import \{ LESSONS \} from "\.\/lessons\.mjs"/);
assert.match(calculusPage, /import \{ FIGURES \} from "\.\/figures\.mjs"/);
assert.match(calculusPage, /CALCULUS_TOPICS\.filter/);
assert.match(calculusPage, /hasOwnProperty\.call\(LESSONS, topic\.id\)/);
assert.match(calculusPage, /id="calculus-topic-nav"/);
assert.doesNotMatch(calculusPage, /5 stages|4 stages|13 topics|Single-variable differentiation|Sequences and series|PREREQUISITES|LEARNING SEQUENCE/i);
assert.match(calculusLessons, /limits:\s*\{/);
assert.match(calculusLessons, /continuity:\s*\{/);
assert.match(calculusLessons, /derivatives:\s*\{/);
assert.match(calculusLessons, /applications:\s*\{/);
assert.match(calculusFigures, /export const FIGURES = \{/);
assert.match(calculusData, /CALCULUS_STAGES = \[/);
assert.match(calculusData, /CALCULUS_TOPICS = \[/);
assert.match(calculusData, /id: "limits"/);
assert.doesNotMatch(calculusRegistration, /CALCULUS_TOPICS|CALCULUS_STAGES/, "Internal outline must not be registered as published lesson content");

const metallurgy = read("metallurgy-source/app/page.tsx");
assert.doesNotMatch(metallurgy, /Courses coming soon|No courses added yet|courses for later semesters can be added|ready for courses to be added later/i);
assert.match(metallurgy, /No courses are available in this semester/);
assert.match(metallurgy, /readProgress/);

console.log("Learner-facing curriculum boundary: all visibility and preservation contracts passed.");
