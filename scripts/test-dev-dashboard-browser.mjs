import assert from "node:assert/strict";
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, resolve, sep, join } from "node:path";
import { chromium } from "../tools/typing-next-source/node_modules/playwright/index.mjs";

const root = resolve(new URL("..", import.meta.url).pathname);
const mime = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml" };
const server = createServer((request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    let file = resolve(root, "." + pathname);
    if (file !== root && !file.startsWith(root + sep)) { response.writeHead(403).end(); return; }
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
    if (!existsSync(file) || !statSync(file).isFile()) { response.writeHead(404).end(); return; }
    response.writeHead(200, { "Content-Type": mime[extname(file)] || "application/octet-stream", "X-Content-Type-Options": "nosniff" });
    response.end(readFileSync(file));
  } catch { response.writeHead(400).end(); }
});
await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
const address = server.address();
const origin = `http://127.0.0.1:${address.port}`;
const browser = await chromium.launch({ headless: true });
const sample = {
  generatedAt: "2026-12-17T12:00:00.000Z", sourceCacheTtlSeconds: 180, repository: "guiltythreee/Limitless",
  partial: false, warnings: [],
  issues: [{ number: 721, title: "Owner-only dashboard", url: "https://github.com/guiltythreee/Limitless/issues/721", updatedAt: "2026-12-17T11:00:00Z", labels: ["internal"] }],
  pullRequests: [{ number: 734, title: "Read-only dashboard", url: "https://github.com/guiltythreee/Limitless/pull/734", draft: true, updatedAt: "2026-12-17T11:00:00Z", headRef: "feature/dashboard", baseRef: "main", headSha: "0123456789abcdef", mergeableState: "unknown", requestedReviewers: [], checks: { state: "success", total: 3, success: 3, failure: 0, pending: 0, items: [] }, checksNotLoaded: false }],
  courses: {
    registeredCount: 1, trackedLessonDenominators: 1, plannedSubjectCount: 1,
    semantics: "Taxonomy readiness is not certification.",
    curriculumTree: { directories: [{ id: "studies", title: "Studies & Disciplines", kind: "directory", children: [{ id: "mathematics", title: "Mathematics", kind: "academic-discipline", children: [{ id: "probability-stochastic", title: "Probability and Stochastic Mathematics", kind: "branch", children: [{ id: "probability", title: "Probability", kind: "subject", readiness: "published", registered: true, description: "Events, random variables and distributions.", courseUnits: [{ id: "probability-course", title: "Probability Archive", kind: "course", route: "/", capabilities: ["theory", "practice"], qualityProfile: { profileId: "probability.course.quality.v1", title: "Probability quality profile", profileStatus: "draft", scopeReviewStatus: "pending", prerequisiteReviewStatus: "pending", accessibilityReviewStatus: "pending", independentSampleStatus: "pending", topicCount: 1, topicsWithConceptsCount: 1, conceptCount: 2, canonicalElementCount: 3, illustrationAssetCount: 0, workedExampleCount: 1, practiceFamilyCount: 1, outcomeCount: 1, outcomeEvidence: { teaching: 1, demonstration: 1, practice: 1, assessment: 0 }, lessonCount: 1, lessonEvidence: { teaching: 1, demonstration: 1, practice: 1, assessment: 0 }, referenceCount: 2, verifiedReferenceCount: 0, pendingReferenceCount: 2, sourceRevision: null }, children: [{ id: "probability-topic", title: "Events", kind: "topic", qualityEvidence: { profileId: "probability.course.quality.v1", mapped: true, conceptCount: 2, canonicalElementCount: 3, illustrationAssetCount: 0, workedExampleCount: 1, practiceFamilyCount: 1 }, children: [{ id: "probability-lesson", title: "Sample spaces", kind: "lesson", route: "/probability/?lesson=sample-space", qualityEvidence: { profileId: "probability.course.quality.v1", mapped: true, teaching: true, demonstration: true, practice: true, assessment: false }, children: [] }] }] }], qualityProfiles: [], qualityProfileCount: 1, lessonDenominator: 63, capabilities: ["theory", "practice"], children: [] }] }] }] }], tools: [] },
    disciplines: [{ id: "probability", title: "Probability", description: "Probability curriculum", href: "/probability/studies/", readiness: "published", courseCount: 1, courseUnits: [{ id: "probability-course", title: "Probability Archive", route: "/", capabilities: ["theory", "practice"] }], qualityProfiles: [], qualityProfileCount: 1, lessonDenominator: 63, capabilities: ["theory", "practice"] }],
    plannedSubjects: [{ id: "stochastic-processes", title: "Stochastic Processes", description: "Planned mathematics subject." }],
    additionalPrograms: [{ id: "cpLearningCentre", title: "Competitive Programming Learning Centre", href: "/codeforces-red/#learning", moduleCount: 30, checkpoints: ["concept", "cpp", "practice"], kind: "learning-track" }],
  },
  integrations: {
    run: { id: 999, event: "push", status: "completed", conclusion: "success", headSha: "healthsha", url: "https://github.com/guiltythreee/Limitless/actions/runs/999", updatedAt: "2026-12-17T10:00:00Z" },
    counts: { total: 1, healthy: 1, needsAttention: 0, degraded: 0, notRun: 0 },
    integrations: [{ id: "web-quality", name: "Browser quality", lifecycleStatus: "active", category: "ci_quality", components: [{ name: "Playwright", version: "1.66.0" }], executionModes: ["github_actions"], ownerPaths: ["tooling/web-quality/"], integrationPoints: ["Browser checks"], contractTests: ["browser tests"], securityBoundary: "Local preview", humanAcceptance: [], health: { status: "Healthy", rationale: "All mapped checks passed.", jobs: [{ name: "browser-quality", status: "completed", conclusion: "success" }] } }],
  },
  platformSystems: [
    { id: "cloudflare", name: "Cloudflare Worker and static assets", status: "Verified", evidence: [{ name: "Deploy Worker and static assets", status: "completed", conclusion: "success" }], runUrl: "https://github.com/guiltythreee/Limitless/actions/runs/123" },
    { id: "maths-trainer", name: "Maths Trainer production experience", status: "Verified", evidence: [{ name: "Verify Maths Trainer production experience and progress backup round-trip", status: "completed", conclusion: "success" }], runUrl: "https://github.com/guiltythreee/Limitless/actions/runs/123" },
  ],
  recentMerges: [],
  deployment: { name: "Cloudflare production deployment", status: "completed", conclusion: "success", branch: "main", headSha: "abcdef0123456789", url: "https://github.com/guiltythreee/Limitless/actions/runs/123", updatedAt: "2026-12-17T10:00:00Z" },
};

// Simulate a source-owned profile whose unit ID has no matching course/topic/lesson
// node. The Worker exposes it at discipline level rather than silently dropping it.
const unassignedBrowserProfile = {
  profileId: "probability.unassigned-profile", title: "Unassigned source profile",
  profileStatus: "draft", topicCount: 0, topicsWithConceptsCount: 0, conceptCount: 0,
  outcomeCount: 0, lessonCount: 0, referenceCount: 0, verifiedReferenceCount: 0,
  pendingReferenceCount: 0, outcomeEvidence: {}, lessonEvidence: {},
};
sample.courses.curriculumTree.directories[0].children[0].children[0].children[0].qualityProfiles = [unassignedBrowserProfile];
sample.courses.curriculumTree.directories[0].children[0].children[0].children[0].qualityProfileCount = 2;

async function openDashboard({ session = { access_token: "test-session" }, apiStatus = 200, payload = sample, viewport = { width: 1280, height: 900 } } = {}) {
  const context = await browser.newContext({ viewport });
  await context.addInitScript((value) => { window.__dashboardTestSession = value; }, session);
  const page = await context.newPage();
  let apiCalls = 0;
  await page.route("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2", (route) => route.fulfill({
    status: 200, contentType: "application/javascript",
    body: `window.supabase={createClient:function(){return {auth:{getSession:async function(){return {data:{session:window.__dashboardTestSession},error:null}},onAuthStateChange:function(){return {data:{subscription:{unsubscribe:function(){}}}}}}}}};`,
  }));
  await page.route("**/supabase/auth.js", (route) => route.fulfill({ status: 200, contentType: "application/javascript", body: "" }));
  await page.route("**/api/internal/dev-dashboard/summary", async (route) => {
    apiCalls += 1;
    await route.fulfill({ status: apiStatus, contentType: "application/json", body: JSON.stringify(payload) });
  });
  await page.goto(origin + "/internal/dev-dashboard/");
  return { context, page, apiCalls: () => apiCalls };
}

try {
  {
    const { context, page } = await openDashboard();
    await page.waitForSelector("#dashboard-content:not([hidden])");
    assert.equal(await page.locator("#metric-prs").textContent(), "1");
    assert.equal(await page.locator("#metric-issues").textContent(), "1");
    assert.match(await page.locator("#pull-request-list").textContent(), /#734 · Read-only dashboard/);
    assert.match(await page.locator("#deployment-card").textContent(), /success/i);
    assert.equal(await page.locator("#metric-courses").textContent(), "1");
    assert.equal(await page.locator("#metric-lessons").textContent(), "1/1");
    assert.equal(await page.locator("#metric-planned").textContent(), "1");
    assert.equal(await page.locator("#metric-integrations").textContent(), "1/1");
    assert.match(await page.locator("#course-list").textContent(), /Mathematics/);
    assert.match(await page.locator("#course-list").textContent(), /Probability/);
    assert.match(await page.locator("#course-list").textContent(), /63 lessons in the registered completion denominator/);
    assert.match(await page.locator("#course-list").textContent(), /Registered course content/);
    assert.match(await page.locator("#course-list").textContent(), /Sample spaces/);
    assert.match(await page.locator("#course-list").textContent(), /Curriculum evidence · Draft profile/);
    assert.match(await page.locator("#course-list").textContent(), /Mapped topic evidence: 2 concepts/);
    assert.match(await page.locator("#course-list").textContent(), /Mapped lesson evidence — theory · examples · practice · not mapped: assessment/);
    assert.equal(await page.locator('#course-list [data-content-kind="lesson"]').count(), 1);
    // Seven taxonomy/content disclosures plus two collapsed quality-profile disclosures.
    assert.equal(await page.locator("#course-list details").count(), 9);
    assert.match(await page.locator("#course-list").textContent(), /Curriculum evidence profiles/);
    assert.match(await page.locator("#course-list").textContent(), /Unassigned source profile/);
    const profileDisclosure = page.locator("#course-list .dev-quality-details");
    assert.equal(await profileDisclosure.count(), 2);
    assert.equal(await profileDisclosure.evaluateAll((elements) => elements.every((element) => !element.open)), true);
    await page.locator("#expand-curriculum").click();
    assert.equal(await page.locator("#course-list details[open]").count(), 7);
    assert.equal(await profileDisclosure.evaluateAll((elements) => elements.every((element) => !element.open)), true);
    await page.locator("#collapse-curriculum").click();
    assert.equal(await page.locator("#course-list details[open]").count(), 0);
    assert.match(await page.locator("#integration-list").textContent(), /Browser quality/);
    assert.match(await page.locator("#integration-list").textContent(), /Healthy/);
    assert.match(await page.locator("#learning-track-list").textContent(), /Competitive Programming Learning Centre/);
    assert.match(await page.locator("#learning-track-list").textContent(), /30 modules/);
    assert.match(await page.locator("#platform-system-list").textContent(), /Cloudflare Worker and static assets/);
    assert.match(await page.locator("#platform-system-list").textContent(), /Maths Trainer production experience/);
    assert.match(await page.locator("#platform-system-list").textContent(), /Verified/);
    assert.equal(await page.locator('meta[name="robots"]').getAttribute("content"), "noindex,nofollow,noarchive");
    assert.equal(await page.getByRole("status").count(), 1);
    await context.close();
    process.stdout.write("PASS owner session renders the live dashboard and authoritative source links\n");
  }
  {
    const unavailable = structuredClone(sample);
    const discipline = unavailable.courses.curriculumTree.directories[0].children[0].children[0].children[0];
    discipline.qualityProfiles = [];
    discipline.qualityProfileCount = 0;
    discipline.qualityEvidenceAvailable = false;
    const course = discipline.courseUnits[0];
    course.qualityProfile = null;
    course.qualityEvidenceAvailable = false;
    const { context, page } = await openDashboard({ payload: unavailable });
    await page.waitForSelector("#dashboard-content:not([hidden])");
    const disciplineNotice = page.locator('#course-list .dev-tree-node[data-depth="3"] > .dev-tree-body > .dev-quality-empty');
    assert.equal(await disciplineNotice.textContent(), "Curriculum evidence catalogue unavailable; profile status not loaded.",
      "the discipline-level curriculum tree must not report an unavailable catalogue as an unregistered profile");
    assert.match(await page.locator("#course-list").textContent(), /Curriculum evidence catalogue unavailable; profile status not loaded/);
    assert.doesNotMatch(await page.locator("#course-list").textContent(), /No curriculum quality profile is registered/);
    await context.close();
    process.stdout.write("PASS unavailable evidence source is not misreported as an unregistered profile\n");
  }
  {
    const { context, page, apiCalls } = await openDashboard({ session: null });
    await page.waitForSelector("#access-panel:not([hidden])");
    assert.match(await page.locator("#access-panel").textContent(), /Sign in required/);
    assert.equal(apiCalls(), 0);
    await context.close();
    process.stdout.write("PASS signed-out users never call the dashboard API\n");
  }
  {
    const { context, page } = await openDashboard({ apiStatus: 403, payload: { error: "This dashboard is restricted to its owner." } });
    await page.waitForSelector("#access-panel:not([hidden])");
    assert.match(await page.locator("#access-panel").textContent(), /Access restricted/);
    assert.equal(await page.locator("#dashboard-content").isVisible(), false);
    await context.close();
    process.stdout.write("PASS authenticated non-owners see denial and no project data\n");
  }
  {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    let moduleRequests = 0;
    await page.route("**/home-learning-intelligence.mjs", async (route) => {
      moduleRequests += 1;
      if (moduleRequests === 1) await route.abort("failed");
      else await route.continue();
    });
    await page.goto(origin + "/", { waitUntil: "domcontentloaded" });
    const recovery = page.locator("#learning-intelligence-content");
    await recovery.locator(".learning-pulse-error[role='alert']").waitFor();
    assert.match(await recovery.textContent(), /Your saved progress is unchanged/);
    const reload = page.waitForNavigation({ waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Reload the page to retry Learning Pulse" }).click();
    await reload;
    await recovery.locator(".learning-pulse-summary").waitFor();
    assert.equal(moduleRequests, 2, "a failed module import is fetched again after a full document reload");
    assert.match(await recovery.textContent(), /OVERALL SYLLABUS COMPLETION/);
    await context.close();
    process.stdout.write("PASS Learning Pulse recovers in a real browser after a failed module fetch and reload retry\n");
  }
  {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    let moduleRequests = 0;
    await page.route("**/home-learning-intelligence.mjs", async (route) => {
      moduleRequests += 1;
      if (moduleRequests === 1) await route.abort("failed");
      else await route.continue();
    });
    await page.goto(origin + "/", { waitUntil: "domcontentloaded" });
    const recovery = page.locator("#learning-intelligence-content");
    await recovery.locator(".learning-pulse-error[role='alert']").waitFor();
    assert.match(await recovery.textContent(), /Your saved progress is unchanged/);
    const reload = page.waitForNavigation({ waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Reload the page to retry Learning Pulse" }).click();
    await reload;
    await recovery.locator(".learning-pulse-summary").waitFor();
    assert.equal(moduleRequests, 2, "a failed module import is fetched again after a full document reload");
    assert.match(await recovery.textContent(), /OVERALL SYLLABUS COMPLETION/);
    await context.close();
    process.stdout.write("PASS Learning Pulse recovers in a real browser after a failed module fetch and reload retry\n");
  }
  {
    const partial = { ...sample, issues: [], pullRequests: [], recentMerges: [], deployment: null, partial: true, warnings: ["GitHub is temporarily unavailable."] };
    const { context, page } = await openDashboard({ payload: partial, viewport: { width: 390, height: 844 } });
    await page.waitForSelector("#dashboard-content:not([hidden])");
    assert.match(await page.locator("#issue-list").textContent(), /No open issues/);
    assert.match(await page.locator("#pull-request-list").textContent(), /No open pull requests/);
    assert.match(await page.locator("#source-warnings").textContent(), /Some sources are incomplete/);
    const dimensions = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      viewport: window.innerWidth,
      columns: getComputedStyle(document.querySelector(".dev-columns")).gridTemplateColumns.split(" ").length,
    }));
    assert.ok(dimensions.width <= dimensions.viewport, "Mobile layout must not overflow horizontally.");
    assert.equal(dimensions.columns, 1, "Dashboard columns must stack on a narrow viewport.");
    const requestPromise = page.waitForRequest((request) => request.url().includes("/api/internal/dev-dashboard/summary"));
    await page.locator("#refresh-dashboard").focus();
    await page.keyboard.press("Enter");
    await requestPromise;
    await context.close();
    process.stdout.write("PASS empty/partial states, mobile layout and keyboard refresh\n");
  }
} finally {
  await browser.close();
  await new Promise((resolveClose, rejectClose) => server.close((error) => error ? rejectClose(error) : resolveClose()));
}
