import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../internal/dev-dashboard/index.html", import.meta.url), "utf8");
const script = readFileSync(new URL("../internal/dev-dashboard/dashboard.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../internal/dev-dashboard/dashboard.css", import.meta.url), "utf8");
const worker = readFileSync(new URL("../worker.js", import.meta.url), "utf8");
const integrationHealth = readFileSync(new URL("../tooling/integrations/write_health_report.py", import.meta.url), "utf8");

assert.match(html, /name="robots" content="noindex,nofollow,noarchive"/);
assert.match(script, /\/api\/internal\/dev-dashboard\/summary/);
assert.match(script, /client\.auth\.getSession\(\)/);
assert.match(script, /Authorization:\s*"Bearer " \+ session\.access_token/);
assert.match(script, /response\.status === 403/);
assert.match(script, /headSha\.slice\(0, 12\)/);
assert.match(script, /dev-check-list/);
assert.doesNotMatch(html + "\n" + script + "\n" + worker, /gh[pousr]_[A-Za-z0-9_]{20,}|sb_secret_[A-Za-z0-9_]+|service_role/i);
assert.doesNotMatch(script, /\b(fetch|XMLHttpRequest)\([^)]*(POST|PUT|PATCH|DELETE)/i);
assert.match(worker, /request\.method !== "GET"/);
assert.match(worker, /user\.id !== env\.DASHBOARD_OWNER_USER_ID/);
assert.match(worker, /Cache-Control": "private, no-store"/);
assert.match(css, /@media\(max-width:680px\)/);
assert.match(html, /aria-live="polite"/);
assert.match(html, /All disciplines, branches and topics/);
assert.match(html, /expand-curriculum/);
assert.match(html, /collapse-curriculum/);
assert.match(html, /Integration health/);

assert.match(html, /Other learning tracks/);
assert.match(html, /Platform systems/);
assert.match(script, /renderPlatformSystems\(data\.platformSystems\)/);
assert.match(worker, /LIMITLESS_STUDY_PROGRESS_TRACKERS/);
assert.match(worker, /Verify Maths Trainer production experience/);
assert.match(script, /renderCourses\(data\.courses\)/);
assert.match(script, /function renderCurriculumContentNode/);
assert.match(script, /renderCurriculumContentNode\(child, depth \+ 1\)/);
assert.match(script, /function renderQualityProfile/);
assert.match(script, /function renderQualityEvidence/);
assert.match(script, /Structural source links only/);
assert.match(script, /details\.dev-tree-node, details\.dev-tree-unit/);
assert.match(worker, /qualityProfileCount/);
assert.match(worker, /qualityEvidenceAvailable: discipline \? discipline\.qualityEvidenceAvailable : null/);
assert.match(script, /node\.qualityEvidenceAvailable === false/);
assert.match(worker, /qualityEvidence/);
assert.match(worker, /curriculum-evidence-catalog\.js/);
assert.match(script, /Registered course content/);
assert.match(worker, /function buildRegisteredContentTree/);
assert.match(worker, /Array\.isArray\(item\.content\)/);
assert.match(worker, /parentId/);
assert.match(script, /renderIntegrations\(data\)/);
assert.match(worker, /studies-catalog\.js/);
assert.match(worker, /tooling\/integrations\/registry\.json/);
assert.match(worker, /trackedLessonDenominators/);
assert.doesNotMatch(worker, /user_progress|SUPABASE_SERVICE_ROLE_KEY/);
const pythonHealthMap = [...integrationHealth.matchAll(/\("([^"]+)",\s*"[^"]+",\s*\[([^\]]*)\]\)/g)]
  .map((match) => [match[1], [...match[2].matchAll(/"([^"]+)"/g)].map((item) => item[1])]);
const workerMapBlock = /const INTEGRATION_JOB_GROUPS = \{([\s\S]*?)\n\};/.exec(worker)?.[1] || "";
const workerHealthMap = [...workerMapBlock.matchAll(/"([^"]+)":\s*\[([^\]]*)\]/g)]
  .map((match) => [match[1], [...match[2].matchAll(/"([^"]+)"/g)].map((item) => item[1])]);
assert.deepEqual(Object.fromEntries(workerHealthMap), Object.fromEntries(pythonHealthMap),
  "Dashboard integration job mapping must stay aligned with the existing integration health report.");

console.log("Development dashboard UI/security contract passed.");