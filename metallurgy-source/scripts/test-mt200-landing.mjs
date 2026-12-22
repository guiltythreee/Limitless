import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const landingPath = fileURLToPath(new URL("../app/page.tsx", import.meta.url));
const source = readFileSync(landingPath, "utf8");

// The hub reads the shared course list; MT200 must be in that list.
const hubCourses = readFileSync(fileURLToPath(new URL("../app/courses/hub-courses.ts", import.meta.url)), "utf8");
assert.match(source, /import \{ HUB_COURSES \} from "\.\/courses\/hub-courses";/);
assert.match(source, /const COURSES = HUB_COURSES;/);
assert.match(hubCourses, /import \{ MT200_MANIFEST \} from "\.\/manifests\/mt200";/);
assert.match(hubCourses, /HUB_COURSES = \[MT200_MANIFEST, WO200_MANIFEST, MT201_MANIFEST, MT202_MANIFEST, MT203_MANIFEST\] as const;/);

assert.match(source, /course\.id === "mt200"\) \{ router\.push\("\/mt200\/"\); return; \}/);
assert.match(source, /course\.id === "wo200"\) \{ router\.push\("\/wo200\/"\); return; \}/);
assert.match(source, /5 modules · 4 practice papers/);
assert.match(source, /\{COURSES\.length\} courses available/);

// Practice papers and their solutions must open inside the MT200 workspace.
const coursePage = readFileSync(fileURLToPath(new URL("../app/mt200/page.tsx", import.meta.url)), "utf8");
const practicePage = readFileSync(fileURLToPath(new URL("../app/mt200/practice/page.tsx", import.meta.url)), "utf8");
const markdownReader = readFileSync(fileURLToPath(new URL("../app/mt200/practice/MarkdownMath.tsx", import.meta.url)), "utf8");
const documentStyles = readFileSync(fileURLToPath(new URL("../app/globals.css", import.meta.url)), "utf8");
const practiceStyles = readFileSync(fileURLToPath(new URL("../app/mt200/practice/practice.module.css", import.meta.url)), "utf8");
assert.match(coursePage, /href=\{`\/mt200\/practice\/\?paper=\$\{p\.id\}`\}/);
const paperRegistry = readFileSync(fileURLToPath(new URL("../app/lib/mt200-papers.ts", import.meta.url)), "utf8");
for (const id of ["I", "II", "III", "IV"]) {
  assert.ok(coursePage.includes('title: "Practice Paper ' + id + '"'), "The overview must label Practice Paper " + id);
  assert.ok(paperRegistry.includes('title: "Practice Paper ' + id + '"'), "The paper registry must label Practice Paper " + id);
}
assert.doesNotMatch(coursePage + paperRegistry, /Rigorous Practice Paper|Exam-Format Practice Paper/);
assert.match(coursePage, /Start paper/);
assert.match(coursePage, /mt200DownloadHref\(p\.id, "paper"\)/);
assert.match(coursePage, /mt200DownloadHref\(p\.id, "solutions"\)/);
assert.match(coursePage, /download=\{`MT200-Paper-\$\{p\.id\}\.txt`\}/);
assert.match(coursePage, /Download paper \(\.txt\)/);
assert.match(coursePage, /Download solutions \(\.txt\)/);
assert.doesNotMatch(coursePage, /Open questions|Open solutions|target="_blank"/);
assert.match(practicePage, /new URLSearchParams\(window\.location\.search\)\.get\("paper"\)/);
assert.match(practicePage, /mt200DownloadHref\(paperId, "paper"\)/);
assert.match(practicePage, /mt200DownloadHref\(paperId, "solutions"\)/);
assert.match(practicePage, /Download model solutions \(\.txt\)/);
assert.match(practicePage, /<MarkdownMath source=\{current\.text\}/);
assert.match(practicePage, /<MarkdownMath source=\{currentSolution\}/);
assert.match(practicePage, /<MarkdownMath source=\{solutionText\}/);
assert.match(practicePage, /View complete marking scheme/);
assert.match(practicePage, /className="mt200-document-heading"/);
assert.match(markdownReader, /mdToHtml\(source\)/);
assert.match(markdownReader, /"prose"/);
assert.match(documentStyles, /\.prose \.md-question-heading/);
assert.match(documentStyles, /\.prose \.md-figure/);
assert.match(practiceStyles, /mt200-question-text\.prose/);

console.log("MT200 landing, in-course paper routing, shared document renderer and question/solution view checks passed.");
