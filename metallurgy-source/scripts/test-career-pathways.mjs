import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const page = readFileSync(new URL("../app/career-pathways/page.tsx", import.meta.url), "utf8");
const layout = readFileSync(new URL("../app/layout.tsx", import.meta.url), "utf8");
const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const workflow = readFileSync(new URL("../../.github/workflows/test-metallurgy.yml", import.meta.url), "utf8");

for (const required of [
  "BARC / DAE", "DRDO", "PSU / INDUSTRY", "M.TECH / PhD",
  "GATE MT", "GATE MT or XE", "First Class", "60% aggregate",
  "6.0/10", "31 July 2027", "12 January 2027",
  "₹74,000", "₹56,100", "₹1,37,000", "three-year DAE service bond",
  "pycalphad", "Materials Project API", "Matbench", "ImageJ / Fiji", "SciPy",
  "Semester 4 onward", "MT409", "MT454",
  "phase-transformation kinetics", "microstructure image analysis",
  "There is no Metallurgical Engineering paper"
]) {
  assert.ok(page.toLowerCase().includes(required.toLowerCase()), "career page must cover: " + required);
}

assert.match(page, /aria-pressed=\{selectedPath === path\.id\}/, "pathway selector must expose selected state");
assert.match(page, /aria-live="polite"/, "selected pathway details must be announced accessibly");
assert.match(page, /does not assign courses to semesters/i, "career map must not invent course-semester assignments");
assert.match(layout, /career-pathways\/career-pathways\.css/, "career page styles must be loaded by the app layout");
assert.ok(packageJson.scripts["test:career-pathways"], "career pathway validation must have an npm script");
assert.match(workflow, /npm run test:career-pathways/, "Metallurgy regression workflow must run the career pathway checks");
assert.match(workflow, /out\/career-pathways\/index\.html/, "static export verification must assert the new route exists");

console.log("Metallurgy career pathways: recruitment eligibility, route coverage, curriculum mapping, accessible selector and static-export wiring passed.");
