import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const page = readFileSync(new URL("../app/career-pathways/page.tsx", import.meta.url), "utf8");
const layout = readFileSync(new URL("../app/layout.tsx", import.meta.url), "utf8");
const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const workflow = readFileSync(new URL("../../.github/workflows/test-metallurgy.yml", import.meta.url), "utf8");
const catalog = readFileSync(new URL("../app/degree-planner/catalog.ts", import.meta.url), "utf8");
const programme = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
const planner = readFileSync(new URL("../app/degree-planner/page.tsx", import.meta.url), "utf8");
const styles = readFileSync(new URL("../app/career-pathways/career-pathways.css", import.meta.url), "utf8");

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
const catalogueCodes = new Set([...catalog.matchAll(/code:\s*["']([A-Z]{2,3}\d{3})["']/g)].map((match) => match[1]));
const referencedCodes = new Set([...page.matchAll(/\b(?:MT|MA|CS)\d{3}\b/g)].map((match) => match[0]));
for (const code of referencedCodes) {
  assert.ok(catalogueCodes.has(code), "career page must only reference supplied catalogue course codes: " + code);
}
assert.ok(programme.includes('href="/career-pathways/"'), "programme sidebar must link to career pathways");
assert.ok(planner.includes('href="/career-pathways/"'), "degree planner must link to career pathways");
assert.ok(page.includes('href="../../mathematics/"'), "career page must link to canonical Mathematics");
assert.ok(page.includes('href="../../quant-trading/"'), "career page must link to the separate Quant Trading pathway");
assert.match(page, /curricula and progress in their respective sections/i, "cross-links must preserve curriculum and progress ownership");
assert.ok(page.includes('className="career-math-ownership"'), "ownership explanation must be visible in the Mathematics / Quant Trading panel");
assert.match(page, /loadTheme\(\)/, "career page must reuse the shared theme preference");
assert.match(styles, /@media\(max-width:720px\)/, "career page must define a mobile layout");
assert.match(styles, /@media\(max-width:520px\)/, "career page must define a narrow-phone layout");
assert.match(layout, /career-pathways\/career-pathways\.css/, "career page styles must be loaded by the app layout");
assert.ok(packageJson.scripts["test:career-pathways"], "career pathway validation must have an npm script");
assert.match(workflow, /npm run test:career-pathways/, "Metallurgy regression workflow must run the career pathway checks");
assert.match(workflow, /out\/career-pathways\/index\.html/, "static export verification must assert the new route exists");

console.log("Metallurgy career pathways: recruitment eligibility, route coverage, curriculum mapping, accessible selector and static-export wiring passed.");
