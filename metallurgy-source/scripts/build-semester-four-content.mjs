#!/usr/bin/env node
// Regenerates Semester 4 lesson bundles from the six authored lesson tranches.
// Run from metallurgy-source: node scripts/build-semester-four-content.mjs [--check]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = path.resolve(appRoot, "..");
const sourceFiles = [
  "METALLURGY_SEMESTER_4_LESSON_DRAFTS.md",
  "METALLURGY_SEMESTER_4_LESSON_DRAFTS_02.md",
  "METALLURGY_SEMESTER_4_LESSON_DRAFTS_03.md",
  "METALLURGY_SEMESTER_4_LESSON_DRAFTS_04.md",
  "METALLURGY_SEMESTER_4_LESSON_DRAFTS_05.md",
  "METALLURGY_SEMESTER_4_LESSON_DRAFTS_06.md",
];
const courseCodes = ["MT251", "MT252", "MT253", "MT254", "MT255", "MT256"];
const readSource = (name) => fs.readFileSync(path.join(repoRoot, "docs", name), "utf8");

function parseTranche(markdown) {
  const courses = [...markdown.matchAll(/^# (MT25[1-6]) — (.+)$/gm)];
  const lessons = [];
  for (let ci = 0; ci < courses.length; ci++) {
    const courseBlock = markdown.slice(courses[ci].index, courses[ci + 1]?.index ?? markdown.length);
    const lessonHeads = [...courseBlock.matchAll(/^## Lesson (\d+): (.+)$/gm)];
    for (let li = 0; li < lessonHeads.length; li++) {
      const body = courseBlock.slice(lessonHeads[li].index, lessonHeads[li + 1]?.index ?? courseBlock.length);
      const number = Number(lessonHeads[li][1]);
      const sectionHeads = [...body.matchAll(/^### (\d+\.\d+ .+)$/gm)];
      const nonSectionBoundaries = [...body.matchAll(/^### (?:Formula sheet|Worked example \d+|Solved practice|Checkpoint)\s*$/gm)].map((match) => match.index);
      const sections = sectionHeads.map((head, index) => {
        const nextSection = sectionHeads[index + 1]?.index ?? body.length;
        const nextContentBlock = nonSectionBoundaries.find((position) => position > head.index) ?? body.length;
        return {
          heading: head[1],
          body: body.slice(head.index + head[0].length, Math.min(nextSection, nextContentBlock)).trim(),
        };
      });

      const formulaBlock = body.match(/### Formula sheet\s*\n([\s\S]*?)(?=\n### Worked example|\n### Solved practice|\n### Checkpoint|$)/)?.[1] ?? "";
      const formulas = [];
      for (const line of formulaBlock.split("\n")) {
        const value = line.trim();
        if (value.startsWith("|")) {
          const cells = value.split("|").slice(1, -1).map((cell) => cell.trim());
          if (cells.length >= 2 && !/^[-:\s]+$/.test(cells[0]) && !["quantity", "name"].includes(cells[0].toLowerCase())) {
            formulas.push({ name: cells[0], expr: cells[1], ...(cells[2] ? { note: "SI unit: " + cells[2] } : {}) });
          }
        } else if (value.startsWith("- ")) {
          const raw = value.slice(2).replace(/\.$/, "");
          const colon = raw.indexOf(":");
          const name = colon > 0 ? raw.slice(0, colon).trim() : "Relation " + (formulas.length + 1);
          const exprRaw = (colon > 0 ? raw.slice(colon + 1) : raw).trim();
          // unwrap only a single code span; "`a`; then `b`" must keep its backticks
          const expr = /^(`[^`]*`|\$[^$]*\$)$/.test(exprRaw) ? exprRaw.slice(1, -1) : exprRaw;
          if (expr) formulas.push({ name, expr });
        }
      }

      const exampleHeads = [...body.matchAll(/^### Worked example \d+ — (.+)$/gm)];
      const practiceStart = body.search(/^### Solved practice/m);
      const examples = exampleHeads.map((head, index) => {
        const end = exampleHeads[index + 1]?.index ?? (practiceStart >= 0 ? practiceStart : body.length);
        const exampleBlock = body.slice(head.index, end);
        const problem = exampleBlock.match(/\*\*Problem\.\*\*\s*([\s\S]*?)(?=\n\n\*\*Solution\.\*|\n\*\*Solution\.\*)/)?.[1]?.trim() ?? "";
        const solution = exampleBlock.match(/\*\*Solution\.\*\*\s*([\s\S]*?)(?=\n\n\*\*Check\.\*\*|$)/)?.[1]?.trim() ?? "";
        const steps = solution.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean);
        const check = exampleBlock.match(/\*\*Check\.\*\*\s*([\s\S]*)$/)?.[1]?.trim();
        if (check) steps.push("Check: " + check);
        return { title: head[1].trim(), problem, steps: steps.length ? steps : [solution] };
      });

      const practice = body.match(/### Solved practice\s*\n([\s\S]*?)(?=\n### Checkpoint|$)/)?.[1] ?? "";
      const exercises = practice.split(/(?=^\s*\d+\.\s+)/m).map((part) => part.trim()).filter(Boolean).map((part) => {
        const match = part.match(/^\d+\.\s+\*\*([\s\S]*?)\*\*\s*([\s\S]*)$/);
        return match ? { prompt: match[1].trim(), solution: match[2].trim() } : { prompt: part, solution: "" };
      });
      const checkpoint = body.match(/### Checkpoint\s*\n([\s\S]*?)(?=\n---|\n# MT25|$)/)?.[1]?.trim() ?? "";
      const aim = body.match(/\*\*Purpose\.\*\*\s*([\s\S]*?)(?=\n\n### |\n\n## |$)/)?.[1]?.trim() ?? "";

      if (sections.length !== 4 || examples.length !== 2 || exercises.length !== 6 || !checkpoint) {
        throw new Error(courses[ci][1] + " lesson " + number + ": expected 4 sections, 2 examples, 6 exercises and a checkpoint; got " +
          [sections.length, examples.length, exercises.length, Boolean(checkpoint)].join(", "));
      }
      lessons.push({
        code: courses[ci][1],
        number,
        lesson: {
          title: lessonHeads[li][2].trim(),
          subtitle: "Lesson " + number + " of 6",
          aim,
          sections,
          formulas,
          memorise: [],
          examples,
          exercises,
          checkpoint,
        },
      });
    }
  }
  return lessons;
}

const lessons = sourceFiles.flatMap((file) => parseTranche(readSource(file)));
if (lessons.length !== 36) throw new Error("Expected 36 lessons, found " + lessons.length);
const outputDir = path.join(appRoot, "public/data/semester-four");
fs.mkdirSync(outputDir, { recursive: true });
let stale = false;

for (const code of courseCodes) {
  const bundle = Object.fromEntries(lessons.filter((item) => item.code === code).map((item) => ["l" + item.number, item.lesson]));
  if (Object.keys(bundle).length !== 6) throw new Error(code + ": expected six lessons");
  const target = path.join(outputDir, code.toLowerCase() + ".json");
  const expected = JSON.stringify(bundle, null, 2) + "\n";
  if (process.argv.includes("--check")) {
    if (!fs.existsSync(target) || fs.readFileSync(target, "utf8") !== expected) {
      console.error(path.relative(appRoot, target) + " is stale; run the generator without --check");
      stale = true;
    }
  } else {
    fs.writeFileSync(target, expected);
    console.log("wrote " + path.relative(appRoot, target));
  }
}
if (stale) process.exit(1);
console.log("Semester 4 content: 36 lessons across six courses validated");
