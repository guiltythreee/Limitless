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
assert.match(hubCourses, /import \{ WO200_MANIFEST \} from "\.\/manifests\/wo200";/);
assert.match(hubCourses, /HUB_COURSES = \[MT200_MANIFEST, MT201_MANIFEST, MT202_MANIFEST, MT203_MANIFEST, WO200_MANIFEST\] as const;/);

assert.match(source, /course\.id === "mt200"\) \{ router\.push\("\/mt200\/"\); return; \}/);
assert.match(source, /5 modules · 4 practice papers/);
assert.match(source, /course\.id === "wo200"\) \{ router\.push\("\/wo200\/"\); return; \}/);
assert.match(source, /7 modules · 126 questions · 7 papers/);
assert.match(source, /\{COURSES\.length\} courses available/);

console.log("MT200 semester-homepage registration and routing checks passed.");
