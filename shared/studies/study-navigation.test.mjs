import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const css = readFileSync(resolve(root, "shared/studies/study-navigation.css"), "utf8");
assert.ok(css.includes(".ch-item:focus-visible"), "Metallurgy chapter controls receive visible keyboard focus");
assert.ok(css.includes("[data-study-topic-tree] button:focus-visible"), "Probability topic tree controls receive visible keyboard focus");
assert.ok(css.includes("[data-study-topic-picker]:focus-visible"), "mobile Probability topic picker receives visible keyboard focus");
assert.ok(css.includes('[data-study-mode-tabs] [role="tab"]:focus-visible'), "shared study tabs receive visible keyboard focus");
assert.ok(css.includes("outline: 2px solid var(--gold, currentColor);"), "focus uses the discipline accent token");
assert.ok(css.includes("@media (forced-colors: active)"), "focus remains visible in forced-colour modes");
assert.ok(css.includes("outline-color: Highlight;"), "forced-colour mode uses the system highlight colour");

for (const app of ["metallurgy-source", "probability-source"]) {
  const layout = readFileSync(resolve(root, app, "app/layout.tsx"), "utf8");
  assert.ok(layout.includes("shared/studies/study-navigation.css"), `${app} loads shared navigation focus styles`);
}

for (const app of ["probability-source", "linear-algebra-source", "logical-reasoning-source"]) {
  const types = readFileSync(resolve(root, app, "app/content/types.ts"), "utf8");
  assert.ok(types.includes("export const chapters: ChapterNumber[]"), `${app} exposes plain chapter metadata`);
  const chapterOrder = [...types.matchAll(/\{ num: (\d+) \}/g)].map((match) => Number(match[1]));
  assert.deepEqual(chapterOrder, [9, 8, 7, 6, 5, 4, 3, 2, 1, 0], `${app} retains the ten chapters in their existing curriculum order`);
  assert.ok(!/name: "(Initiate|Observer|Apprentice|Diviner|Adept|Arithmetician|Scholar|Theoretician|Sage|Archon)"/.test(types), `${app} removes obsolete themed rank names`);
  assert.ok(!types.includes("export const ranks:"), `${app} no longer exports rank-based chapter metadata`);
  for (const component of ["Practice.tsx", "Test.tsx", "Analysis.tsx", "TopicTree.tsx"]) {
    const source = readFileSync(resolve(root, app, "app/components", component), "utf8");
    assert.ok(!/Sequence\s+\d+/i.test(source), `${app}/${component} has no learner-facing sequence labels`);
  }
  const reader = readFileSync(resolve(root, app, "app/page.tsx"), "utf8");
  assert.ok(reader.includes("Chapter {10 - activeLesson.rank}"), `${app} reader identifies the active chapter with ordinary numbering`);
  assert.ok(!/Sequence\s+\d+/i.test(reader), `${app} reader has no learner-facing sequence labels`);
  const landing = readFileSync(resolve(root, app, "app/studies/page.tsx"), "utf8");
  assert.ok(landing.includes("Chapter {10 - nextLesson.rank}"), `${app} studies landing identifies the next chapter with ordinary numbering`);
  assert.ok(!/Sequence\s*\{/i.test(landing), `${app} studies landing has no learner-facing sequence labels`);
}
const sharedTree = readFileSync(resolve(root, "shared/studies/ChapterNavigation.ts"), "utf8");
assert.ok(sharedTree.includes('"data-study-topic-tree": "true"'), "shared chapter renderer exposes the stable topic-tree styling boundary");
for (const app of ["probability-source", "linear-algebra-source", "logical-reasoning-source"]) {
  const tree = readFileSync(resolve(root, app, "app/components/TopicTree.tsx"), "utf8");
  assert.ok(tree.includes("createChapterNavigation"), `${app} uses the shared chapter renderer`);
}
const page = readFileSync(resolve(root, "probability-source/app/page.tsx"), "utf8");
assert.ok(page.includes('data-study-topic-picker="true"'), "mobile Probability topic disclosure exposes the shared focus styling boundary");


const sharedAnalysis = readFileSync(resolve(root, "shared/studies/StudyAnalysis.ts"), "utf8");
assert.ok(sharedAnalysis.includes('h("option", { value: "rank" }, "One chapter")'), "shared analysis offers chapter-level filtering");
assert.ok(sharedAnalysis.includes('h("option", { value: "lesson" }, "One topic")'), "shared analysis offers topic-level filtering");
assert.ok(sharedAnalysis.includes('`Chapter ${10 - chapter.num}`'), "shared analysis presents retained internal ordering as ordinary chapter numbers");
assert.ok(sharedAnalysis.includes("question.rank === rank"), "chapter filtering uses the existing question rank identity");
for (const app of ["probability-source", "linear-algebra-source", "logical-reasoning-source"]) {
  const analysis = readFileSync(resolve(root, app, "app/components/Analysis.tsx"), "utf8");
  assert.ok(analysis.includes('shared/studies/StudyAnalysis'), `${app} delegates analysis presentation to the shared component`);
  assert.ok(analysis.includes("StatsPanel={StatsPanel}"), `${app} retains its discipline-owned statistics panel`);
}


for (const registrationPath of ["calculus/registration.ts","combinatorics/registration.ts","computer-science/registration.ts","game-theory/registration.ts","guesstimation/registration.ts","humanities/registration.ts","linear-algebra-source/app/studies/registration.ts","logical-reasoning-source/app/studies/registration.ts","metallurgy-source/app/studies/registration.ts","probability-source/app/studies/registration.ts","quant-trading/registration.ts","statistics-source/app/studies/registration.ts"]) {
  const registration = readFileSync(resolve(root, registrationPath), "utf8");
  assert.ok(!registration.includes("sequenceLabel"), `${registrationPath} no longer exposes sequence-specific pathway metadata`);
}

console.log("Shared study navigation and analysis contracts passed");
