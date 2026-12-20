import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import worker from "../worker.js";

const owner = "owner-user-uuid";
const env = { SUPABASE_URL: "https://supabase.example", SUPABASE_PUBLISHABLE_KEY: "sb_publishable_test", DASHBOARD_OWNER_USER_ID: owner, GITHUB_READ_TOKEN: "github_read_only_test_token" };
const originalFetch = globalThis.fetch;
const response = (data, status = 200, headers = {}) => new Response(typeof data === "string" ? data : JSON.stringify(data), { status, headers: { "Content-Type": "application/json", ...headers } });
const request = (path = "/api/internal/dev-dashboard/summary", options = {}) => new Request("https://limitless.example" + path, options);
const sampleQualityProfile = {
  unitId: "probability-course", profileId: "probability.course.quality.v1", title: "Probability quality profile",
  revision: 1, profileStatus: "draft", scopeReviewStatus: "pending", prerequisiteReviewStatus: "pending",
  accessibilityReviewStatus: "pending", independentSampleStatus: "pending",
  referenceCount: 2, verifiedReferenceCount: 0, pendingReferenceCount: 2,
  outcomeCount: 1, outcomeEvidence: { teaching: 1, demonstration: 1, practice: 1, assessment: 0 },
  lessonCount: 1, lessonEvidence: { teaching: 1, demonstration: 1, practice: 1, assessment: 0 },
  topicCount: 1, topicsWithConceptsCount: 1, conceptCount: 2, canonicalElementCount: 3,
  illustrationAssetCount: 0, workedExampleCount: 1, practiceFamilyCount: 1,
  sourceRevision: null, lastVerifiedAt: null,
};
const unassignedQualityProfile = {
  ...sampleQualityProfile, unitId: "probability-unmapped-profile-unit",
  profileId: "probability.unassigned-profile", title: "Unassigned source profile",
};
const sampleCatalogSource = "globalThis.LIMITLESS_STUDIES_CATALOG = " + JSON.stringify([
  {
    id: "probability", title: "Probability", description: "Probability curriculum", href: "probability/studies/",
    courses: [{ id: "probability-course", title: "Probability Archive", route: "/" }],
    content: [
      { id: "probability-course", kind: "course", title: "Probability Archive", route: "/" },
      { id: "probability-topic", kind: "topic", title: "Events", parentId: "probability-course" },
      { id: "probability-lesson", kind: "lesson", title: "Sample spaces", parentId: "probability-topic", route: "/probability/?lesson=sample-space" },
    ],
    capabilities: ["theory", "practice"], completion: { contentKind: "lesson", totalContent: 63 },
  },
]) + ";\n" + "globalThis.LIMITLESS_STUDY_PROGRESS_TRACKERS = " + JSON.stringify({
  cpLearningCentre: { title: "Competitive Programming Learning Centre", href: "codeforces-red/#learning", moduleIds: Array.from({ length: 30 }, (_, index) => "module-" + index), checkpoints: ["concept", "cpp", "practice"] },
}) + ";\n";
const sampleEvidenceCatalogSource = "globalThis.LIMITLESS_CURRICULUM_EVIDENCE = " + JSON.stringify({
  source: "shared/studies/registrations.ts",
  semantics: "Mapped evidence means a source reference exists; it is not a quality, mastery or certification claim.",
  disciplines: [{
    disciplineId: "probability",
    profiles: [sampleQualityProfile, unassignedQualityProfile],
    topics: {
      "probability-topic": { profileId: sampleQualityProfile.profileId, mapped: true, conceptCount: 2, canonicalElementCount: 3, illustrationAssetCount: 0, workedExampleCount: 1, practiceFamilyCount: 1 },
    },
    lessons: {
      "probability-lesson": { profileId: sampleQualityProfile.profileId, mapped: true, teaching: true, demonstration: true, practice: true, assessment: false },
    },
  }],
}) + ";\n";
const sampleTaxonomy = { directories: [{ id: "studies", items: [{ id: "probability", title: "Probability", kind: "academic-discipline", route: "probability/studies/", status: "available", registrationId: "probability", curriculumReadiness: "published" }] }], tools: [] };
const sampleIntegrationRegistry = { integrations: [
  { id: "workflow-security", name: "Workflow security", lifecycle_status: "active", category: "ci_security", components: [{ name: "actionlint", version: "1.7.12" }], execution_modes: ["github_actions"], contract_tests: ["actionlint"], owner_paths: [".github/workflows/"], integration_points: ["Workflow checks"], security_boundary: "Read-only CI", human_acceptance: ["Review new findings"] },
  { id: "web-quality", name: "Browser quality", lifecycle_status: "active", category: "ci_quality", components: [{ name: "Playwright", version: "1.66.0" }], execution_modes: ["github_actions"], contract_tests: ["browser tests"], owner_paths: ["tooling/web-quality/"], integration_points: ["Browser checks"], security_boundary: "Local preview", human_acceptance: [] },
  { id: "isolated-coding-agent", name: "OpenHands Agent Canvas", lifecycle_status: "experimental", category: "agent_runtime", components: [], execution_modes: ["github_actions"], contract_tests: ["agent smoke"], owner_paths: ["tooling/openhands/"], integration_points: ["Isolated agent runtime"], security_boundary: "Ephemeral workspace", human_acceptance: ["Review agent patch"] },
] };
const githubFile = (content) => ({ encoding: "base64", content: Buffer.from(content, "utf8").toString("base64") });
const sampleHealthRun = { id: 999, event: "schedule", status: "completed", conclusion: "success", head_sha: "healthsha", html_url: "https://github.com/guiltythreee/Limitless/actions/runs/999", updated_at: "2026-12-18T12:00:00Z" };
const sampleHealthJobs = { jobs: [
  ...["workflow-security", "dependency-vulnerability-scan", "browser-quality"].map((name) => ({ name, status: "completed", conclusion: "success" })),
  { name: "upstream-release-drift", status: "completed", conclusion: "failure" },
  { name: "openhands-runtime", status: "completed", conclusion: "skipped" },
  { name: "Monthly OpenHands Agent Canvas image scan", status: "completed", conclusion: "skipped" },
] };
const sampleDeploymentJobs = { jobs: [{ name: "deploy", status: "completed", conclusion: "success", steps: [
  "Deploy Worker and static assets", "Capture deployed Worker version ID",
  "Verify deployed Bookkeys routes and static assets", "Verify Bookkeys renders inside the production iframe",
  "Verify Maths Trainer production experience and progress backup round-trip",
  "Validate content registry and published routes", "Validate Studies and navigation interoperability",
  "Verify production search index is published", "Verify deployed Open Source tooling lab assets",
].map((name) => ({ name, status: "completed", conclusion: "success" })) }] };

async function test(name, fn) {
  try { await fn(); process.stdout.write("PASS " + name + "\n"); }
  catch (error) { process.stderr.write("FAIL " + name + "\n" + (error.stack || error) + "\n"); process.exitCode = 1; }
  finally { globalThis.fetch = originalFetch; }
}


await test("generated Studies catalogue exposes source-backed Quant Trading and Game Theory lessons", async () => {
  const sandbox = {};
  const source = readFileSync(new URL("../studies-catalog.js", import.meta.url), "utf8");
  runInNewContext(source, sandbox);
  const catalogue = sandbox.LIMITLESS_STUDIES_CATALOG;
  assert.ok(Array.isArray(catalogue), "generated Studies catalogue must be available");

  for (const disciplineId of ["quant-trading", "game-theory"]) {
    const discipline = catalogue.find((item) => item.id === disciplineId);
    assert.ok(discipline, disciplineId + " registration must be present");
    const courseIds = new Set(discipline.content.filter((item) => item.kind === "course").map((item) => item.id));
    const topics = discipline.content.filter((item) => item.kind === "topic");
    const lessons = discipline.content.filter((item) => item.kind === "lesson");
    assert.ok(courseIds.size > 0, disciplineId + " must expose its course");
    assert.ok(topics.length > 0, disciplineId + " must expose source topics");
    assert.ok(lessons.length > 0, disciplineId + " must expose registered lessons");
    const topicIds = new Set(topics.map((item) => item.id));
    for (const lesson of lessons) {
      assert.ok(topicIds.has(lesson.parentId), disciplineId + " lesson must point to its owning topic: " + lesson.id);
    }
  }

  const quant = catalogue.find((item) => item.id === "quant-trading");
  const quantLessons = quant.content.filter((item) => item.kind === "lesson");
  assert.equal(quantLessons.some((lesson) => lesson.parentId === "calculus"), false,
    "canonical mathematics lesson bodies remain owned by Mathematics, not Quant Trading");
  assert.ok(catalogue.every((discipline) =>
    discipline.content.every((item) => !Object.hasOwn(item, "body") && !Object.hasOwn(item, "questions"))),
  "the dashboard catalogue must never copy lesson bodies or question payloads");

  const evidenceSandbox = {};
  const evidenceSource = readFileSync(new URL("../internal/dev-dashboard/curriculum-evidence-catalog.js", import.meta.url), "utf8");
  runInNewContext(evidenceSource, evidenceSandbox);
  const evidenceCatalogue = evidenceSandbox.LIMITLESS_CURRICULUM_EVIDENCE;
  assert.equal(evidenceCatalogue.source, "shared/studies/registrations.ts");
  const profiledDisciplines = evidenceCatalogue.disciplines;
  assert.ok(profiledDisciplines.length > 0, "generated evidence catalogue must expose source-owned quality profiles");
  for (const discipline of profiledDisciplines) {
    assert.ok(Array.isArray(discipline.profiles));
    const study = catalogue.find((item) => item.id === discipline.disciplineId);
    const contentById = new Map((study?.content || []).map((item) => [item.id, item]));
    const countDescendants = (kind, unitId) => (study?.content || []).filter((item) => {
      if (item.kind !== kind) return false;
      let parentId = item.parentId;
      const seen = new Set([item.id]);
      while (parentId && !seen.has(parentId)) {
        if (parentId === unitId) return true;
        seen.add(parentId);
        parentId = contentById.get(parentId)?.parentId;
      }
      return false;
    }).length;
    for (const profile of discipline.profiles) {
      assert.equal(typeof profile.profileId, "string");
      assert.equal(profile.topicCount, countDescendants("topic", profile.unitId),
        "topic denominator must use the registered topic tree, not only profile evidence rows");
      assert.equal(profile.lessonCount, countDescendants("lesson", profile.unitId));
      assert.ok(Number.isInteger(profile.outcomeCount));
      assert.ok(profile.outcomeEvidence && profile.lessonEvidence,
        "profile summary must distinguish outcome evidence from lesson-level evidence");
      for (const kind of ["teaching", "demonstration", "practice", "assessment"]) {
        const mapped = Object.values(discipline.lessons || {}).filter((item) => item.profileId === profile.profileId && item[kind]).length;
        assert.equal(profile.lessonEvidence[kind], mapped,
          "lesson evidence totals must match the canonical lesson-ID map");
      }
    }
  }
  assert.ok(profiledDisciplines.some((discipline) => Object.keys(discipline.lessons || {}).length > 0),
    "outcome evidence must project onto canonical lesson IDs");
  assert.ok(profiledDisciplines.every((discipline) =>
    !Object.hasOwn(discipline, "bodies") && !Object.hasOwn(discipline, "questions")),
  "the evidence catalogue must not contain lesson bodies or question payloads");
});

await test("missing bearer is rejected before contacting Supabase", async () => {
  let calls = 0; globalThis.fetch = async () => { calls += 1; return response({ id: owner }); };
  const result = await worker.fetch(request(), env);
  assert.equal(result.status, 401); assert.equal(calls, 0); assert.match(result.headers.get("cache-control"), /no-store/);
});
await test("invalid Supabase session is rejected", async () => {
  globalThis.fetch = async (url) => { assert.equal(String(url), "https://supabase.example/auth/v1/user"); return response({ message: "invalid" }, 401); };
  const result = await worker.fetch(request("/api/internal/dev-dashboard/summary", { headers: { Authorization: "Bearer expired" } }), env);
  assert.equal(result.status, 401);
});
await test("authenticated non-owner is forbidden before any GitHub request", async () => {
  const calls = []; globalThis.fetch = async (url) => { calls.push(String(url)); return response({ id: "another-user" }); };
  const result = await worker.fetch(request("/api/internal/dev-dashboard/summary", { headers: { Authorization: "Bearer valid" } }), env);
  assert.equal(result.status, 403); assert.equal(calls.length, 1);
});
await test("cross-origin and non-GET requests are rejected", async () => {
  let calls = 0; globalThis.fetch = async () => { calls += 1; return response({ id: owner }); };
  const cross = await worker.fetch(request("/api/internal/dev-dashboard/summary", { headers: { Origin: "https://attacker.example", Authorization: "Bearer valid" } }), env);
  const method = await worker.fetch(request("/api/internal/dev-dashboard/summary", { method: "POST", headers: { Authorization: "Bearer valid" } }), env);
  assert.equal(cross.status, 403); assert.equal(method.status, 405); assert.equal(calls, 0);
});
await test("unknown dashboard API paths are not exposed", async () => {
  const result = await worker.fetch(request("/api/internal/dev-dashboard/admin", { headers: { Authorization: "Bearer valid" } }), env);
  assert.equal(result.status, 404);
});
await test("owner receives read-only exact-head summary and private no-store response", async () => {
  const calls = [];
  globalThis.fetch = async (input, init = {}) => {
    const url = String(input); calls.push({ url, init });
    if (url.startsWith("https://supabase.example/")) return response({ id: owner });
    if (url.includes("/issues?")) return response([{ number: 721, title: "Dashboard", html_url: "https://github.com/guiltythreee/Limitless/issues/721", state: "open", updated_at: "2026-12-17T12:00:00Z", labels: [], assignees: [] }]);
    if (url.includes("/pulls?state=open")) return response([{ number: 711, title: "Retry", html_url: "https://github.com/guiltythreee/Limitless/pull/711", state: "open", draft: false, updated_at: "2026-12-17T12:00:00Z", head: { sha: "abcdef123456", ref: "fix/retry" }, base: { ref: "main" }, mergeable_state: "behind", requested_reviewers: [], labels: [] }]);
    if (url.includes("/pulls?state=closed")) return response([{ number: 700, title: "Merged", html_url: "https://github.com/guiltythreee/Limitless/pull/700", state: "closed", merged_at: "2026-12-16T12:00:00Z", updated_at: "2026-12-16T12:00:00Z", head: { sha: "mergedsha" }, base: { ref: "main" }, labels: [], requested_reviewers: [] }]);
    if (url.includes("deploy-cloudflare.yml/runs")) return response({ workflow_runs: [{ id: 123, name: "Cloudflare deploy", status: "completed", conclusion: "success", head_branch: "main", head_sha: "deploysha", html_url: "https://github.com/guiltythreee/Limitless/actions/runs/123", updated_at: "2026-12-17T12:00:00Z" }] });
    if (url.includes("/contents/studies-catalog.js")) return response(githubFile(sampleCatalogSource));
    if (url.includes("/contents/internal/dev-dashboard/curriculum-evidence-catalog.js")) return response(githubFile(sampleEvidenceCatalogSource));
    if (url.includes("/contents/shared/studies/academic-taxonomy.json")) return response(githubFile(JSON.stringify(sampleTaxonomy)));
    if (url.includes("/contents/tooling/integrations/registry.json")) return response(githubFile(JSON.stringify(sampleIntegrationRegistry)));
    if (url.includes("open-source-tooling.yml/runs")) return response({ workflow_runs: [sampleHealthRun] });
    if (url.includes("/actions/runs/999/jobs")) return response(sampleHealthJobs);
    if (url.includes("/actions/runs/123/jobs")) return response(sampleDeploymentJobs);
    if (url.includes("/check-runs?")) return response({ check_runs: [{ name: "Build", status: "completed", conclusion: "success", html_url: "https://github.com/guiltythreee/Limitless/actions/runs/124" }, { name: "Browser", status: "in_progress" }] });
    if (url.endsWith("/status")) return response({ state: "success", statuses: [{ context: "Legacy status", state: "success", target_url: "https://github.com/guiltythreee/Limitless/actions/runs/125" }] });
    throw new Error("Unexpected upstream URL: " + url);
  };
  const result = await worker.fetch(request("/api/internal/dev-dashboard/summary", { headers: { Authorization: "Bearer valid", Origin: "https://limitless.example" } }), env);
  assert.equal(result.status, 200); assert.match(result.headers.get("cache-control"), /private, no-store/); assert.equal(result.headers.get("access-control-allow-origin"), null);
  const data = await result.json();
  assert.equal(data.issues[0].number, 721); assert.equal(data.pullRequests[0].checks.state, "pending"); assert.equal(data.pullRequests[0].checks.total, 3); assert.equal(data.pullRequests[0].checks.success, 2);
  assert.equal(data.deployment.conclusion, "success"); assert.equal(data.recentMerges[0].number, 700);
  assert.ok(data.courses, "course overview must build from the generated catalogue: " + (data.warnings || []).join(" | "));
  assert.equal(data.courses.registeredCount, 1);
  assert.equal(data.courses.curriculumTree.directories[0].children[0].id, "probability");
  assert.equal(data.courses.curriculumTree.directories[0].children[0].courseUnits[0].title, "Probability Archive");
  const registeredCourse = data.courses.curriculumTree.directories[0].children[0].courseUnits[0];
  assert.equal(registeredCourse.children[0].id, "probability-topic");
  assert.equal(registeredCourse.children[0].children[0].id, "probability-lesson");
  assert.equal(registeredCourse.children[0].children[0].route, "/probability/?lesson=sample-space");
  assert.equal(registeredCourse.qualityEvidenceAvailable, true);
  assert.equal(registeredCourse.qualityProfile.profileStatus, "draft");
  assert.equal(registeredCourse.children[0].qualityEvidence.conceptCount, 2);
  assert.equal(registeredCourse.children[0].children[0].qualityEvidence.assessment, false);
  assert.equal(data.courses.disciplines[0].qualityProfileCount, 2);
  assert.equal(data.courses.disciplines[0].qualityProfiles.length, 1);
  assert.equal(data.courses.disciplines[0].qualityProfiles[0].profileId, "probability.unassigned-profile");
  assert.equal(data.courses.disciplines[0].lessonDenominator, 63);
  assert.equal(data.courses.disciplines[0].readiness, "published");
  assert.equal(data.courses.trackedLessonDenominators, 1);
  assert.equal(data.integrations.counts.healthy, 1);
  assert.equal(data.integrations.counts.degraded, 1);
  assert.equal(data.integrations.integrations[0].health.status, "Degraded");
  assert.equal(data.integrations.integrations.find((item) => item.id === "isolated-coding-agent").health.status, "Not run");
  assert.equal(data.courses.additionalPrograms[0].moduleCount, 30);
  assert.equal(data.platformSystems[0].status, "Verified");
  assert.equal(data.platformSystems.find((item) => item.id === "maths-trainer").status, "Verified");
  assert.ok(calls.some((call) => call.url.includes("/commits/abcdef123456/check-runs")));
  assert.ok(calls.every((call) => !call.init.method || call.init.method === "GET"));
  const githubCalls = calls.filter((call) => call.url.startsWith("https://api.github.com/"));
  assert.ok(githubCalls.filter((call) => call.url.includes("/check-runs?")).every((call) => call.init.headers.Authorization === undefined));
  assert.ok(githubCalls.filter((call) => call.url.includes("/check-runs?") || call.url.includes("/contents/")).every((call) => call.init.headers.Authorization === undefined));
  assert.ok(githubCalls.filter((call) => !call.url.includes("/check-runs?") && !call.url.includes("/contents/")).every((call) => call.init.headers.Authorization === "Bearer github_read_only_test_token"));
});
await test("malformed curriculum evidence catalogue preserves the course tree and marks evidence unavailable", async () => {
  globalThis.fetch = async (input) => {
    const url = String(input);
    if (url.startsWith("https://supabase.example/")) return response({ id: owner });
    if (url.includes("/issues?") || url.includes("/pulls?")) return response([]);
    if (url.includes("deploy-cloudflare.yml/runs") || url.includes("open-source-tooling.yml/runs")) return response({ workflow_runs: [] });
    if (url.includes("/contents/studies-catalog.js")) return response(githubFile(sampleCatalogSource));
    if (url.includes("/contents/shared/studies/academic-taxonomy.json")) return response(githubFile(JSON.stringify(sampleTaxonomy)));
    if (url.includes("/contents/tooling/integrations/registry.json")) return response(githubFile(JSON.stringify(sampleIntegrationRegistry)));
    if (url.includes("/contents/internal/dev-dashboard/curriculum-evidence-catalog.js")) return response(githubFile("globalThis.LIMITLESS_CURRICULUM_EVIDENCE = { malformed;"));
    throw new Error("Unexpected upstream URL: " + url);
  };
  const result = await worker.fetch(request("/api/internal/dev-dashboard/summary", { headers: { Authorization: "Bearer valid" } }), env);
  const data = await result.json();
  assert.equal(result.status, 200);
  assert.ok(data.courses, "malformed optional evidence must not hide the registered curriculum tree");
  const discipline = data.courses.curriculumTree.directories[0].children[0];
  assert.equal(discipline.qualityEvidenceAvailable, false,
    "the discipline tree must preserve evidence-catalogue availability status");
  const course = discipline.courseUnits[0];
  assert.equal(course.qualityEvidenceAvailable, false);
  assert.match(data.warnings.join(" "), /Curriculum evidence inventory/);
});

await test("missing curriculum evidence catalogue is labelled unavailable, not unregistered", async () => {
  globalThis.fetch = async (input) => {
    const url = String(input);
    if (url.startsWith("https://supabase.example/")) return response({ id: owner });
    if (url.includes("/issues?") || url.includes("/pulls?")) return response([]);
    if (url.includes("deploy-cloudflare.yml/runs") || url.includes("open-source-tooling.yml/runs")) return response({ workflow_runs: [] });
    if (url.includes("/contents/studies-catalog.js")) return response(githubFile(sampleCatalogSource));
    if (url.includes("/contents/shared/studies/academic-taxonomy.json")) return response(githubFile(JSON.stringify(sampleTaxonomy)));
    if (url.includes("/contents/tooling/integrations/registry.json")) return response(githubFile(JSON.stringify(sampleIntegrationRegistry)));
    if (url.includes("/contents/internal/dev-dashboard/curriculum-evidence-catalog.js")) return response({ message: "Not Found" }, 404);
    throw new Error("Unexpected upstream URL: " + url);
  };
  const result = await worker.fetch(request("/api/internal/dev-dashboard/summary", { headers: { Authorization: "Bearer valid" } }), env);
  const data = await result.json();
  assert.equal(result.status, 200);
  const discipline = data.courses.curriculumTree.directories[0].children[0];
  assert.equal(discipline.qualityEvidenceAvailable, false);
  assert.equal(discipline.courseUnits[0].qualityEvidenceAvailable, false);
  assert.match(data.warnings.join(" "), /Curriculum evidence inventory/);
});

await test("missing discipline entry in an otherwise valid evidence catalogue is labelled unavailable, not unregistered", async () => {
  const partialEvidenceCatalogue = sampleEvidenceCatalogSource.replace(
    /"disciplines":\[\{[\s\S]*?\}\]\}/,
    '"disciplines":[]}',
  );
  globalThis.fetch = async (input) => {
    const url = String(input);
    if (url.startsWith("https://supabase.example/")) return response({ id: owner });
    if (url.includes("/issues?") || url.includes("/pulls?")) return response([]);
    if (url.includes("deploy-cloudflare.yml/runs") || url.includes("open-source-tooling.yml/runs")) return response({ workflow_runs: [] });
    if (url.includes("/contents/studies-catalog.js")) return response(githubFile(sampleCatalogSource));
    if (url.includes("/contents/shared/studies/academic-taxonomy.json")) return response(githubFile(JSON.stringify(sampleTaxonomy)));
    if (url.includes("/contents/tooling/integrations/registry.json")) return response(githubFile(JSON.stringify(sampleIntegrationRegistry)));
    if (url.includes("/contents/internal/dev-dashboard/curriculum-evidence-catalog.js")) return response(githubFile(partialEvidenceCatalogue));
    throw new Error("Unexpected upstream URL: " + url);
  };
  const result = await worker.fetch(request("/api/internal/dev-dashboard/summary", { headers: { Authorization: "Bearer valid" } }), env);
  const data = await result.json();
  assert.equal(result.status, 200);
  assert.ok(data.courses, "a partial optional inventory must not hide the registered curriculum tree");
  const discipline = data.courses.curriculumTree.directories[0].children[0];
  assert.equal(discipline.qualityEvidenceAvailable, false);
  assert.equal(discipline.courseUnits.length, 1);
  assert.equal(discipline.courseUnits[0].qualityEvidenceAvailable, false);
});

await test("empty profile entry in an otherwise valid evidence catalogue is labelled unavailable", async () => {
  const emptyProfileEvidenceCatalogue = "globalThis.LIMITLESS_CURRICULUM_EVIDENCE = " + JSON.stringify({
    source: "shared/studies/registrations.ts",
    semantics: "Mapped evidence means a source reference exists; it is not a quality, mastery or certification claim.",
    disciplines: [{ disciplineId: "probability", profiles: [], topics: {}, lessons: {} }],
  }) + ";\n";
  globalThis.fetch = async (input) => {
    const url = String(input);
    if (url.startsWith("https://supabase.example/")) return response({ id: owner });
    if (url.includes("/issues?") || url.includes("/pulls?")) return response([]);
    if (url.includes("deploy-cloudflare.yml/runs") || url.includes("open-source-tooling.yml/runs")) return response({ workflow_runs: [] });
    if (url.includes("/contents/studies-catalog.js")) return response(githubFile(sampleCatalogSource));
    if (url.includes("/contents/shared/studies/academic-taxonomy.json")) return response(githubFile(JSON.stringify(sampleTaxonomy)));
    if (url.includes("/contents/tooling/integrations/registry.json")) return response(githubFile(JSON.stringify(sampleIntegrationRegistry)));
    if (url.includes("/contents/internal/dev-dashboard/curriculum-evidence-catalog.js")) return response(githubFile(emptyProfileEvidenceCatalogue));
    throw new Error("Unexpected upstream URL: " + url);
  };
  const result = await worker.fetch(request("/api/internal/dev-dashboard/summary", { headers: { Authorization: "Bearer valid" } }), env);
  const data = await result.json();
  assert.equal(result.status, 200);
  assert.ok(data.courses, "an incomplete optional inventory must not hide the registered curriculum tree");
  const discipline = data.courses.curriculumTree.directories[0].children[0];
  assert.equal(discipline.qualityEvidenceAvailable, false);
  assert.equal(discipline.courseUnits.length, 1);
  assert.equal(discipline.courseUnits[0].qualityEvidenceAvailable, false);
});

await test("GitHub rate limit becomes a partial-data warning", async () => {
  globalThis.fetch = async (input) => {
    const url = String(input); if (url.startsWith("https://supabase.example/")) return response({ id: owner });
    if (url.includes("/issues?")) return response({ message: "rate limit" }, 403);
    if (url.includes("/pulls?state=open") || url.includes("/pulls?state=closed")) return response([]);
    if (url.includes("deploy-cloudflare.yml/runs")) return response({ workflow_runs: [] });
    throw new Error("Unexpected URL: " + url);
  };
  const result = await worker.fetch(request("/api/internal/dev-dashboard/summary", { headers: { Authorization: "Bearer valid" } }), env);
  const data = await result.json(); assert.equal(result.status, 200); assert.equal(data.partial, true); assert.match(data.warnings.join(" "), /rate limit/i);
});
await test("GitHub pagination follows next links", async () => {
  let pages = 0;
  globalThis.fetch = async (input) => {
    const url = String(input); if (url.startsWith("https://supabase.example/")) return response({ id: owner });
    if (url.includes("/issues?")) {
      pages += 1; const headers = pages === 1 ? { Link: '<https://api.github.com/repos/guiltythreee/Limitless/issues?state=open&per_page=100&page=2>; rel="next"' } : {};
      return response([{ number: pages, title: "Issue " + pages, html_url: "https://github.com/guiltythreee/Limitless/issues/" + pages, state: "open", updated_at: "2026-12-17T12:00:00Z", labels: [], assignees: [] }], 200, headers);
    }
    if (url.includes("/pulls?state=open") || url.includes("/pulls?state=closed")) return response([]);
    if (url.includes("deploy-cloudflare.yml/runs")) return response({ workflow_runs: [] });
    throw new Error("Unexpected URL: " + url);
  };
  const result = await worker.fetch(request("/api/internal/dev-dashboard/summary", { headers: { Authorization: "Bearer valid" } }), env);
  const data = await result.json(); assert.equal(pages, 2); assert.equal(data.issues.length, 2); assert.equal(data.issues[1].number, 2);
});
await test("public GitHub responses cache on same-origin keys, not owner responses", async () => {
  const oldCaches = globalThis.caches, store = new Map();
  globalThis.caches = { default: { async match(key) { return store.get(key.url)?.clone() || null; }, async put(key, value) { store.set(key.url, value.clone()); } } };
  let githubCalls = 0;
  globalThis.fetch = async (input) => {
    const url = String(input); if (url.startsWith("https://supabase.example/")) return response({ id: owner });
    if (url.startsWith("https://api.github.com/")) {
      githubCalls += 1;
      if (url.includes("/issues?")) return response([], 200, { Link: '<https://api.github.com/repos/guiltythreee/Limitless/issues?state=open&per_page=100&page=2>; rel="next"' });
      if (url.includes("/contents/studies-catalog.js")) return response(githubFile(sampleCatalogSource));
    if (url.includes("/contents/internal/dev-dashboard/curriculum-evidence-catalog.js")) return response(githubFile(sampleEvidenceCatalogSource));
      if (url.includes("/contents/shared/studies/academic-taxonomy.json")) return response(githubFile(JSON.stringify(sampleTaxonomy)));
      if (url.includes("/contents/tooling/integrations/registry.json")) return response(githubFile(JSON.stringify(sampleIntegrationRegistry)));
      if (url.includes("open-source-tooling.yml/runs")) return response({ workflow_runs: [sampleHealthRun] });
      if (url.includes("/actions/runs/999/jobs")) return response(sampleHealthJobs);
      if (url.includes("/pulls?") || url.includes("deploy-cloudflare.yml/runs")) return response(url.includes("deploy-cloudflare") ? { workflow_runs: [] } : []);
      if (url.endsWith("/status")) return response({ state: "success", statuses: [] });
    }
    throw new Error("Unexpected URL: " + url);
  };
  try {
    const options = { headers: { Authorization: "Bearer valid" } };
    const first = await worker.fetch(request("/api/internal/dev-dashboard/summary", options), env); const count = githubCalls;
    const second = await worker.fetch(request("/api/internal/dev-dashboard/summary", options), env);
    assert.equal(first.status, 200); assert.equal(second.status, 200); assert.ok(count > 0); assert.equal(githubCalls, count);
    assert.ok([...store.keys()].every((key) => key.startsWith("https://limitless.example/__internal-cache/github/")));
    assert.equal(second.headers.get("cache-control"), "private, no-store");
  } finally { if (oldCaches === undefined) delete globalThis.caches; else globalThis.caches = oldCaches; }
});
await test("GitHub 5xx failures become explicit partial-data warnings", async () => {
  globalThis.fetch = async (input) => {
    const url = String(input);
    if (url.startsWith("https://supabase.example/")) return response({ id: owner });
    if (url.includes("/issues?") || url.includes("/pulls?state=closed")) return response([]);
    if (url.includes("/pulls?state=open")) return response({ message: "upstream unavailable" }, 502);
    if (url.includes("deploy-cloudflare.yml/runs")) return response({ workflow_runs: [] });
    throw new Error("Unexpected URL: " + url);
  };
  const result = await worker.fetch(request("/api/internal/dev-dashboard/summary", { headers: { Authorization: "Bearer valid" } }), env);
  const data = await result.json();
  assert.equal(result.status, 200);
  assert.equal(data.partial, true);
  assert.match(data.warnings.join(" "), /temporarily unavailable/i);
});

await test("oversized GitHub response is stopped at the configured byte limit", async () => {
  let cancelled = false;
  globalThis.fetch = async (input) => {
    const url = String(input);
    if (url.startsWith("https://supabase.example/")) return response({ id: owner });
    if (url.includes("/issues?")) {
      const stream = new ReadableStream({
        start(controller) { controller.enqueue(new TextEncoder().encode("x".repeat(3_000_001))); },
        cancel() { cancelled = true; },
      });
      return new Response(stream, { headers: { "Content-Type": "application/json" } });
    }
    if (url.includes("/pulls?")) return response([]);
    if (url.includes("deploy-cloudflare.yml/runs")) return response({ workflow_runs: [] });
    throw new Error("Unexpected URL: " + url);
  };
  const result = await worker.fetch(request("/api/internal/dev-dashboard/summary", { headers: { Authorization: "Bearer valid" } }), env);
  const data = await result.json();
  assert.equal(result.status, 200);
  assert.equal(data.partial, true);
  assert.match(data.warnings.join(" "), /size limit/i);
  assert.equal(cancelled, true);
});

await test("missing owner or GitHub configuration fails closed", async () => {
  globalThis.fetch = async () => response({ id: owner });
  const noOwner = await worker.fetch(request("/api/internal/dev-dashboard/summary", { headers: { Authorization: "Bearer valid" } }), { ...env, DASHBOARD_OWNER_USER_ID: undefined });
  const noToken = await worker.fetch(request("/api/internal/dev-dashboard/summary", { headers: { Authorization: "Bearer valid" } }), { ...env, GITHUB_READ_TOKEN: undefined });
  assert.equal(noOwner.status, 503); assert.equal(noToken.status, 503);
});

await test("CSES profile requests have a bounded timeout and cache successful responses only", async () => {
  const oldCaches = globalThis.caches;
  const store = new Map();
  globalThis.caches = { default: {
    async match(key) { return store.get(key.url)?.clone() ?? null; },
    async put(key, value) { store.set(key.url, value.clone()); },
  } };
  let calls = 0;
  let optionsSeen;
  try {
    globalThis.fetch = async (input, options) => {
      calls += 1;
      optionsSeen = options;
      assert.equal(String(input), "https://cses.fi/user/12345");
      return new Response("<html><title>CSES profile</title></html>", { headers: { "Content-Type": "text/html" } });
    };
    const first = await worker.fetch(request("/api/cses-profile/12345"));
    assert.equal(first.status, 200);
    assert.match(await first.text(), /CSES profile/);
    assert.ok(optionsSeen.signal instanceof AbortSignal, "upstream request carries a timeout signal");
    assert.equal(optionsSeen.redirect, "follow");

    const second = await worker.fetch(request("/api/cses-profile/12345"));
    assert.equal(second.status, 200);
    assert.match(await second.text(), /CSES profile/);
    assert.equal(calls, 1, "a successful profile response is cached");
  } finally {
    if (oldCaches === undefined) delete globalThis.caches;
    else globalThis.caches = oldCaches;
  }
});

await test("CSES timeout returns 504 and does not cache a failed response", async () => {
  const oldCaches = globalThis.caches;
  const store = new Map();
  globalThis.caches = { default: {
    async match(key) { return store.get(key.url)?.clone() ?? null; },
    async put(key, value) { store.set(key.url, value.clone()); },
  } };
  try {
    globalThis.fetch = async (_input, options) => {
      assert.ok(options.signal instanceof AbortSignal);
      throw new DOMException("upstream timed out", "TimeoutError");
    };
    const result = await worker.fetch(request("/api/cses-profile/12346"));
    assert.equal(result.status, 504);
    assert.match((await result.json()).error, /timed out/i);
    assert.equal(store.size, 0);
  } finally {
    if (oldCaches === undefined) delete globalThis.caches;
    else globalThis.caches = oldCaches;
  }
});

await test("CSES response bodies are capped while streaming and oversized streams are cancelled", async () => {
  const oldCaches = globalThis.caches;
  globalThis.caches = { default: { async match() { return null; }, async put() {} } };
  let cancelled = false;
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(new Uint8Array(1500000));
      controller.enqueue(new Uint8Array(600000));
    },
    cancel() { cancelled = true; },
  });
  try {
    globalThis.fetch = async () => new Response(stream, { headers: { "Content-Type": "text/html" } });
    const result = await worker.fetch(request("/api/cses-profile/12347"));
    assert.equal(result.status, 502);
    assert.match((await result.json()).error, /unexpected/i);
    assert.equal(cancelled, true, "oversized upstream body is cancelled as soon as the byte cap is crossed");
  } finally {
    if (oldCaches === undefined) delete globalThis.caches;
    else globalThis.caches = oldCaches;
  }
});

await test("CSES declared oversized Content-Length is cancelled before body consumption", async () => {
  const oldCaches = globalThis.caches;
  globalThis.caches = { default: { async match() { return null; }, async put() {} } };
  let cancelled = false;
  const stream = new ReadableStream({
    start(controller) { controller.enqueue(new Uint8Array([1, 2, 3])); },
    cancel() { cancelled = true; },
  });
  try {
    globalThis.fetch = async () => new Response(stream, {
      headers: { "Content-Type": "text/html", "Content-Length": "2000001" },
    });
    const result = await worker.fetch(request("/api/cses-profile/12349"));
    assert.equal(result.status, 502);
    assert.match((await result.json()).error, /unexpected/i);
    assert.equal(cancelled, true, "declared oversized upstream content must be cancelled before reading any chunk");
  } finally {
    if (oldCaches === undefined) delete globalThis.caches;
    else globalThis.caches = oldCaches;
  }
});
await test("CSES 404 responses are preserved, cancelled and never cached", async () => {
  const oldCaches = globalThis.caches;
  const store = new Map();
  globalThis.caches = { default: {
    async match(key) { return store.get(key.url)?.clone() ?? null; },
    async put(key, value) { store.set(key.url, value.clone()); },
  } };
  let upstreamBodyCancelled = false;
  const upstreamBody = new ReadableStream({
    start(controller) { controller.enqueue(new TextEncoder().encode("not found")); },
    cancel() { upstreamBodyCancelled = true; },
  });
  try {
    globalThis.fetch = async () => new Response(upstreamBody, { status: 404 });
    const result = await worker.fetch(request("/api/cses-profile/12350"));
    assert.equal(result.status, 404);
    assert.equal(store.size, 0, "not-found responses are not cached");
    assert.equal(upstreamBodyCancelled, true, "discarded non-success upstream bodies are cancelled");
  } finally {
    if (oldCaches === undefined) delete globalThis.caches;
    else globalThis.caches = oldCaches;
  }
});

await test("CSES cache failures do not turn a successful upstream response into an error", async () => {
  const oldCaches = globalThis.caches;
  globalThis.caches = { default: {
    async match() { throw new Error("cache unavailable"); },
    async put() { throw new Error("cache unavailable"); },
  } };
  try {
    globalThis.fetch = async () => new Response("<html>profile</html>", { headers: { "Content-Type": "text/html" } });
    const result = await worker.fetch(request("/api/cses-profile/12348"));
    assert.equal(result.status, 200);
    assert.match(await result.text(), /profile/);
  } finally {
    if (oldCaches === undefined) delete globalThis.caches;
    else globalThis.caches = oldCaches;
  }
});
