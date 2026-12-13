import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = (path) => fileURLToPath(new URL("../" + path, import.meta.url));
const read = (path) => readFileSync(root(path), "utf8");
const bank = read("public/data/wo200/lessons-and-question-bank.md");
const moduleHeads = [...bank.matchAll(/^# Module (\d+)\. ([^\n]+)$/gm)];
const expected = [18, 20, 20, 20, 18, 18, 12];

assert.equal(moduleHeads.length, 7, "WO200 must contain seven modules");
const ids = [];
let total = 0;
for (let i = 0; i < moduleHeads.length; i += 1) {
  const head = moduleHeads[i];
  const start = (head.index ?? 0) + head[0].length;
  const end = moduleHeads[i + 1]?.index ?? bank.length;
  const section = bank.slice(start, end);
  const declared = Number(section.match(/^## Questions \((\d+)\)/m)?.[1] ?? 0);
  const questions = [...section.matchAll(/^### Q\d+ \((t[1-7]-\d{2})\) · ([^\n]+)$/gm)];
  assert.equal(declared, expected[i], "module question count is part of the course contract");
  assert.equal(questions.length, declared, "every declared question must exist");
  for (let j = 0; j < questions.length; j += 1) {
    const question = questions[j];
    ids.push(question[1]);
    const qStart = (question.index ?? 0) + question[0].length;
    const qEnd = questions[j + 1]?.index ?? section.length;
    const block = section.slice(qStart, qEnd);
    assert.equal([...block.matchAll(/^- \([a-d]\)\s+/gm)].length, 4, question[1] + " must have four options");
    assert.equal([...block.matchAll(/←\s*\*\*correct\*\*/g)].length, 1, question[1] + " must have one keyed answer");
    assert.ok(block.includes("**Why:**"), question[1] + " must include an explanation");
  }
  total += questions.length;
}
assert.equal(total, 126);
assert.equal(new Set(ids).size, 126, "question IDs must be unique");

const manifest = read("app/courses/manifests/wo200.ts");
const hub = read("app/courses/hub-courses.ts");
const landing = read("app/page.tsx");
const registration = read("app/studies/registration.ts");
assert.match(manifest, /id: "wo200"/);
assert.match(manifest, /storageKey: "mm-wo200-learn-v1"/);
assert.match(manifest, /count: 18, hasLesson: true/);
assert.match(manifest, /count: 20, hasLesson: true/);
assert.match(hub, /import \{ WO200_MANIFEST \}/);
assert.match(hub, /HUB_COURSES = \[MT200_MANIFEST, WO200_MANIFEST/);
assert.match(landing, /router\.push\("\/wo200\/"\)/);
assert.match(landing, /7 modules · 126 questions/);
assert.match(registration, /WO200_MANIFEST/);
assert.match(registration, /manifest\.id === "wo200"/);
assert.ok(registration.includes('!/^t[1-7]-\\d{2}$/.test(key)'));
const formulaPage = read("app/wo200/formulas/page.tsx");
assert.ok(formulaPage.includes('section.indexOf("\\n", marker)'));
assert.match(manifest, /storageKey: "mm-wo200-learn-v1"/);

assert.ok(existsSync(root("app/wo200/page.tsx")));
assert.ok(existsSync(root("app/wo200/learn/page.tsx")));
assert.ok(existsSync(root("app/wo200/formulas/page.tsx")));
assert.ok(existsSync(root("app/wo200/MarkdownMath.tsx")));
assert.ok(existsSync(root("app/wo200/wo200.module.css")));
console.log("WO200 course registration, seven lessons, 126 MCQs, answer persistence and routes verified.");
