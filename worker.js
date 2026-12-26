const REPOSITORY = "guiltythreee/Limitless";
const GITHUB_API = "https://api.github.com";
const DASHBOARD_PREFIX = "/api/internal/dev-dashboard/";
const CACHE_SECONDS = 180;
const MAX_PAGES = 3;
const MAX_CHECKED_PRS = 15;

function json(data, status = 200, headers = {}) {
  return Response.json(data, { status, headers: {
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "same-origin",
    ...headers,
  } });
}

async function authorize(request, env) {
  const authorization = request.headers.get("Authorization") || "";
  const token = authorization.match(/^Bearer\s+([^\s]+)$/i)?.[1];
  if (!token) return json({ error: "Sign in is required." }, 401);
  if (!env.SUPABASE_URL || !env.SUPABASE_PUBLISHABLE_KEY || !env.DASHBOARD_OWNER_USER_ID) {
    return json({ error: "The private dashboard is not configured." }, 503);
  }
  let response;
  try {
    response = await fetch(env.SUPABASE_URL.replace(/\/$/, "") + "/auth/v1/user", {
      headers: { apikey: env.SUPABASE_PUBLISHABLE_KEY, Authorization: "Bearer " + token, Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
  } catch {
    return json({ error: "Authentication could not be verified. Retry shortly." }, 502);
  }
  if (response.status === 401 || response.status === 403) return json({ error: "Your session is invalid or expired. Sign in again." }, 401);
  if (!response.ok) return json({ error: "Authentication verification is temporarily unavailable." }, 502);
  let user;
  try { user = await response.json(); } catch { return json({ error: "Authentication returned an invalid identity." }, 502); }
  if (!user || typeof user.id !== "string") return json({ error: "Authentication returned an invalid identity." }, 401);
  if (user.id !== env.DASHBOARD_OWNER_USER_ID) return json({ error: "This dashboard is restricted to its owner." }, 403);
  return null;
}

function nextPage(link) {
  const match = String(link || "").match(/<([^>]+)>;\s*rel="next"/i);
  if (!match) return null;
  try {
    const url = new URL(match[1]);
    return url.origin === GITHUB_API ? url.toString() : null;
  } catch { return null; }
}

async function readBoundedText(response, maxBytes = 3_000_000) {
  const declaredLength = Number(response.headers.get("Content-Length"));
  if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
    try { await response.body?.cancel(); } catch { /* Declared size is enough to reject this body. */ }
    throw new Error("Upstream response exceeded the configured size limit.");
  }
  if (!response.body?.getReader) {
    const text = await response.text();
    if (new TextEncoder().encode(text).byteLength > maxBytes) throw new Error("Upstream response exceeded the configured size limit.");
    return text;
  }
  const reader = response.body.getReader();
  const chunks = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        throw new Error("Upstream response exceeded the configured size limit.");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return new TextDecoder().decode(bytes);
}

async function readBoundedBytes(response, maxBytes = 1024 * 1024) {
  const declaredLength = Number(response.headers.get("Content-Length"));
  if (Number.isFinite(declaredLength) && declaredLength > maxBytes) throw new Error("Image response exceeded the asset size limit.");
  if (!response.body?.getReader) {
    const bytes = new Uint8Array(await response.arrayBuffer());
    if (bytes.byteLength > maxBytes) throw new Error("Image response exceeded the asset size limit.");
    return bytes;
  }
  const reader = response.body.getReader();
  const chunks = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) { await reader.cancel(); throw new Error("Image response exceeded the asset size limit."); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return bytes;
}

async function githubJson(url, token, origin) {
  const cache = globalThis.caches?.default;
  const key = new Request(new URL("/__internal-cache/github/" + encodeURIComponent(url), origin), { method: "GET" });
  if (cache) {
    const hit = await cache.match(key);
    if (hit) {
      const saved = await hit.json();
      return { data: saved.data, link: saved.link || null, cached: true };
    }
  }
  const headers = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "Limitless-Development-Dashboard/1.0",
  };
  // Public check-runs and repository file contents do not need privileged credentials.
  // Keep the fine-grained token scoped to Actions, issues, PRs and legacy commit statuses.
  if (!url.includes("/check-runs?") && !url.includes("/contents/")) headers.Authorization = "Bearer " + token;
  const response = await fetch(url, {
    headers,
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) {
    const error = new Error("GitHub returned HTTP " + response.status + ".");
    error.status = response.status;
    throw error;
  }
  const body = await readBoundedText(response);
  let data;
  try { data = JSON.parse(body); } catch { throw new Error("GitHub returned invalid JSON."); }
  const link = response.headers.get("Link");
  if (cache) {
    try {
      await cache.put(key, Response.json({ data, link }, { headers: { "Cache-Control": "public, max-age=" + CACHE_SECONDS } }));
    } catch { /* Cache is an optimization only. */ }
  }
  return { data, link, cached: false };
}

async function githubPages(path, token, origin) {
  let url = GITHUB_API + path;
  const items = [];
  let pages = 0;
  while (url && pages < MAX_PAGES) {
    const result = await githubJson(url, token, origin);
    if (!Array.isArray(result.data)) throw new Error("GitHub returned an unexpected list response.");
    items.push(...result.data);
    pages += 1;
    url = nextPage(result.link);
  }
  return { items, truncated: Boolean(url) };
}


function decodeGithubContent(file) {
  if (!file || file.encoding !== "base64" || typeof file.content !== "string") throw new Error("GitHub did not return a supported file representation.");
  const binary = atob(file.content.split("\n").join("").split("\r").join(""));
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}
async function githubFileText(path, token, origin) {
  const result = await githubJson(GITHUB_API + "/repos/" + REPOSITORY + "/contents/" + path + "?ref=main", token, origin);
  return decodeGithubContent(result.data);
}
function parseGeneratedAssignment(source, name) {
  const prefix = "globalThis." + name + " = ";
  const start = source.indexOf(prefix);
  if (start < 0) throw new Error("Generated Studies catalogue is missing " + name + ".");
  const valueStart = start + prefix.length;
  const end = source.indexOf(";\n", valueStart);
  if (end < 0) throw new Error("Generated Studies catalogue has an incomplete " + name + " assignment.");
  return JSON.parse(source.slice(valueStart, end));
}
function flattenTaxonomy(taxonomy) {
  const nodes = [];
  for (const directory of taxonomy?.directories || []) {
    nodes.push({ ...directory, kind: "directory" });
    for (const item of directory.items || []) {
      nodes.push({ ...item, kind: item.kind || "academic-discipline" });
      for (const branch of item.branches || []) {
        nodes.push({ ...branch, kind: "branch" });
        for (const subject of branch.subjects || []) nodes.push({ ...subject, kind: "subject" });
      }
    }
  }
  for (const tool of taxonomy?.tools || []) nodes.push({ ...tool, kind: "learning-tool" });
  return nodes;
}

const DASHBOARD_CONTENT_KINDS = new Set(["course", "topic", "lesson", "practice-set", "assessment", "resource"]);

function buildRegisteredContentTree(content = []) {
  const nodes = (Array.isArray(content) ? content : [])
    .filter((item) => item && typeof item.id === "string" && DASHBOARD_CONTENT_KINDS.has(item.kind))
    .map((item) => ({
      id: item.id,
      kind: item.kind,
      title: item.title || item.id,
      description: item.description || "",
      route: typeof item.route === "string" ? item.route : null,
      parentId: typeof item.parentId === "string" ? item.parentId : null,
      capabilities: Array.isArray(item.capabilities) ? item.capabilities : [],
      qualityProfile: item.qualityProfile && typeof item.qualityProfile === "object" ? item.qualityProfile : null,
      qualityEvidenceAvailable: item.qualityEvidenceAvailable !== false,
      qualityEvidence: item.qualityEvidence && typeof item.qualityEvidence === "object" ? item.qualityEvidence : null,
      children: [],
      structureWarning: null,
    }));
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const roots = [];

  for (const node of nodes) {
    const parent = node.parentId ? byId.get(node.parentId) : null;
    if (!parent) {
      if (node.parentId) node.structureWarning = `Parent ${node.parentId} is not present in the registered source content.`;
      roots.push(node);
      continue;
    }

    let cursor = parent;
    let circular = false;
    const seen = new Set([node.id]);
    while (cursor) {
      if (seen.has(cursor.id)) {
        circular = true;
        break;
      }
      seen.add(cursor.id);
      cursor = cursor.parentId ? byId.get(cursor.parentId) : null;
    }
    if (circular) {
      node.structureWarning = "Circular parent reference was detached from the curriculum tree.";
      roots.push(node);
    } else {
      parent.children.push(node);
    }
  }
  return roots;
}

function buildCurriculumTree(taxonomy, disciplines) {
  const registered = new Map(disciplines.map((discipline) => [discipline.id, discipline]));
  const view = (node, fallbackKind) => {
    const registrationId = node.registrationId || node.id;
    const discipline = registered.get(registrationId) || null;
    const children = [
      ...(node.items || []).map((child) => view(child, child.kind || "academic-discipline")),
      ...(node.branches || []).map((child) => view(child, "branch")),
      ...(node.subjects || []).map((child) => view(child, "subject")),
    ];
    return {
      id: node.id, title: node.title || node.name || node.id,
      kind: node.kind || fallbackKind || "subject",
      description: node.description || "",
      route: node.route ? (node.route.startsWith("/") ? node.route : "/" + node.route) : null,
      status: node.status || null,
      readiness: node.curriculumReadiness || null,
      registrationId: discipline ? discipline.id : null,
      registered: Boolean(discipline),
      courseUnits: discipline ? discipline.courseUnits : [],
      lessonDenominator: discipline ? discipline.lessonDenominator : null,
      qualityProfiles: discipline ? discipline.qualityProfiles : [],
      qualityProfileCount: discipline ? discipline.qualityProfileCount : null,
      qualityEvidenceAvailable: discipline ? discipline.qualityEvidenceAvailable : null,
      capabilities: discipline ? discipline.capabilities : (node.capabilities || []),
      children,
    };
  };
  return {
    directories: (taxonomy.directories || []).map((directory) => view(directory, "directory")),
    tools: (taxonomy.tools || []).map((tool) => view(tool, "learning-tool")),
  };
}
function buildCourseOverview(catalogue, taxonomy, progressTrackers = {}, evidenceCatalogue = null) {
  if (!Array.isArray(catalogue) || !Array.isArray(taxonomy?.directories)) throw new Error("Studies catalogue or academic taxonomy has an invalid shape.");
  const nodes = flattenTaxonomy(taxonomy);
  const byRegistration = new Map(nodes.filter((node) => node.registrationId).map((node) => [node.registrationId, node]));
  const evidenceCatalogueAvailable = Boolean(evidenceCatalogue && Array.isArray(evidenceCatalogue.disciplines));
  const evidenceByDiscipline = new Map((Array.isArray(evidenceCatalogue?.disciplines) ? evidenceCatalogue.disciplines : [])
    .filter((item) => item && typeof item.disciplineId === "string"
      && Array.isArray(item.profiles) && item.profiles.length > 0
      && item.profiles.every((profile) => profile && typeof profile.unitId === "string" && typeof profile.profileId === "string")
      && item.topics && typeof item.topics === "object" && !Array.isArray(item.topics)
      && item.lessons && typeof item.lessons === "object" && !Array.isArray(item.lessons))
    .map((item) => [item.disciplineId, item]));
  const disciplines = catalogue.map((item) => {
    const node = byRegistration.get(item.id) || nodes.find((candidate) => candidate.id === item.id) || null;
    const completion = item.completion && item.completion.contentKind === "lesson" ? {
      contentKind: "lesson", totalContent: Number.isInteger(item.completion.totalContent) ? item.completion.totalContent : null,
    } : null;
    const courses = Array.isArray(item.courses) ? item.courses : [];
    const registeredContent = Array.isArray(item.content) ? item.content : [];
    const evidence = evidenceByDiscipline.get(item.id) || {};
    // A globally valid catalogue can still be incomplete for an individual discipline.
    // Do not turn a missing/malformed entry into a false "unregistered" claim.
    const disciplineEvidenceAvailable = evidenceCatalogueAvailable && evidenceByDiscipline.has(item.id);
    const qualityProfiles = Array.isArray(evidence.profiles)
      ? evidence.profiles.filter((profile) => profile && typeof profile.profileId === "string")
      : [];
    const profileByUnitId = new Map(qualityProfiles.map((profile) => [profile.unitId, profile]));
    const topicEvidence = evidence.topics && typeof evidence.topics === "object" ? evidence.topics : {};
    const lessonEvidence = evidence.lessons && typeof evidence.lessons === "object" ? evidence.lessons : {};
    const contentById = new Map(registeredContent.map((contentItem) => [contentItem.id, contentItem]));
    const profileForItem = (contentItem) => {
      let cursor = contentItem;
      const seen = new Set();
      while (cursor && !seen.has(cursor.id)) {
        seen.add(cursor.id);
        const profile = profileByUnitId.get(cursor.id);
        if (profile) return profile;
        cursor = cursor.parentId ? contentById.get(cursor.parentId) : null;
      }
      return null;
    };
    const projectedContent = registeredContent.map((contentItem) => {
      const profile = profileByUnitId.get(contentItem.id) || null;
      const ownerProfile = profileForItem(contentItem);
      let qualityEvidence = null;
      if (contentItem.kind === "topic" && ownerProfile) {
        qualityEvidence = topicEvidence[contentItem.id] || {
          profileId: ownerProfile.profileId, mapped: false, conceptCount: 0,
          canonicalElementCount: 0, illustrationAssetCount: 0, workedExampleCount: 0, practiceFamilyCount: 0,
        };
      } else if (contentItem.kind === "lesson" && ownerProfile) {
        qualityEvidence = lessonEvidence[contentItem.id] || {
          profileId: ownerProfile.profileId, mapped: false,
          teaching: false, demonstration: false, practice: false, assessment: false,
        };
      }
      return {
        ...contentItem,
        qualityEvidenceAvailable: disciplineEvidenceAvailable,
        ...(profile ? { qualityProfile: profile } : {}),
        ...(qualityEvidence ? { qualityEvidence } : {}),
      };
    });
    const attachedProfileUnits = new Set(registeredContent.map((contentItem) => contentItem.id));
    const unassignedQualityProfiles = qualityProfiles.filter((profile) => !attachedProfileUnits.has(profile.unitId));
    const courseUnits = projectedContent.length
      ? buildRegisteredContentTree(projectedContent)
      : courses.map((course) => ({
        id: course.id, title: course.title, kind: "course", route: course.route || null,
        capabilities: Array.isArray(course.capabilities) ? course.capabilities : [],
        qualityProfile: profileByUnitId.get(course.id) || null,
        qualityEvidenceAvailable: disciplineEvidenceAvailable,
        qualityEvidence: null, children: [],
      }));
    return {
      id: item.id, title: item.title, description: item.description || "",
      href: item.href ? (item.href.startsWith("/") ? item.href : "/" + item.href) : null,
      readiness: node?.curriculumReadiness || null,
      routeAvailability: node?.status === "planned" ? "planned" : node?.route ? "available" : "not-declared",
      courseCount: courses.length,
      courseUnits,
      registeredContentCount: registeredContent.length,
      qualityProfiles: unassignedQualityProfiles,
      qualityProfileCount: qualityProfiles.length,
      qualityEvidenceAvailable: disciplineEvidenceAvailable,
      lessonDenominator: completion?.totalContent ?? null,
      completionSource: completion ? "canonical-registration" : null,
      capabilities: Array.isArray(item.capabilities) ? item.capabilities : [],
    };
  });
  const registered = new Set(disciplines.map((item) => item.id));
  const plannedSubjects = nodes
    .filter((node) => node.kind === "subject" && node.curriculumReadiness === "planned" && !registered.has(node.registrationId) && !registered.has(node.id))
    .map((node) => ({ id: node.id, title: node.title, description: node.description || "", parentId: node.parentId || null }));
  const additionalPrograms = Object.entries(progressTrackers || {}).map(([id, item]) => ({
    id, title: item.title || id, href: item.href ? (item.href.startsWith("/") ? item.href : "/" + item.href) : null,
    moduleCount: Array.isArray(item.moduleIds) ? item.moduleIds.length : null,
    checkpoints: Array.isArray(item.checkpoints) ? item.checkpoints : [],
    kind: "learning-track",
  }));
  return {
    disciplines, curriculumTree: buildCurriculumTree(taxonomy, disciplines), registeredCount: disciplines.length,
    trackedLessonDenominators: disciplines.filter((item) => item.lessonDenominator !== null).length,
    plannedSubjects, plannedSubjectCount: plannedSubjects.length,
    additionalPrograms, additionalProgramCount: additionalPrograms.length,
    source: "shared/studies/registrations.ts + studies-catalog.js + internal/dev-dashboard/curriculum-evidence-catalog.js + shared/studies/academic-taxonomy.json",
    semantics: "Lesson denominators are shown only where the canonical registration exposes a lesson completion source. Curriculum evidence profiles are structural source links, not proof of correctness, teaching depth, learner mastery or academic certification. Taxonomy readiness is not a percentage. Separate learning tracks are listed from the generated progress tracker. Learner progress is not read.",
  };
}
const INTEGRATION_JOB_GROUPS = {
  "workflow-security": ["workflow-security"],
  "web-quality": ["browser-quality"],
  "math-answer-verification": ["python-verifiers"],
  "document-ingestion": ["python-verifiers", "manual-heavy-tools"],
  "epub-validation": ["epub-quality"],
  "browser-python": ["jupyterlite-build", "browser-quality"],
  "interactive-mathematics": ["browser-quality"],
  "math-animation": ["manual-heavy-tools"],
  "dataset-cleaning": ["python-verifiers"],
  "isolated-coding-agent": ["openhands-runtime"],
  "lean-formal-verification": [],
};
const INTEGRATION_JOB_ALIASES = {
  "dependency-vulnerability-scan": ["dependency-vulnerability-scan", "OSV full dependency vulnerability scan / osv-scan"],
  "dependency-vulnerability-pr": ["dependency-vulnerability-pr", "OSV differential pull-request scan"],
  "upstream-release-drift": ["upstream-release-drift", "Read-only upstream release drift report"],
  "openhands-image-vulnerability-scan": ["openhands-image-vulnerability-scan", "Monthly OpenHands Agent Canvas image scan"],
};
function integrationJob(jobMap, name) {
  for (const candidate of [name, ...(INTEGRATION_JOB_ALIASES[name] || [])]) if (jobMap.has(candidate)) return jobMap.get(candidate);
  return null;
}
function integrationHealth(registry, run, jobs) {
  if (!Array.isArray(registry?.integrations)) throw new Error("Integration registry has an invalid shape.");
  const jobMap = new Map((jobs || []).map((job) => [job.name, job]));
  const rows = registry.integrations.map((item) => {
    let required = INTEGRATION_JOB_GROUPS[item.id] ? [...INTEGRATION_JOB_GROUPS[item.id]] : [];
    if (item.id === "workflow-security") {
      required = ["workflow-security", run?.event === "pull_request" ? "dependency-vulnerability-pr" : "dependency-vulnerability-scan"];
      const imageScan = integrationJob(jobMap, "openhands-image-vulnerability-scan");
      const monthly = Boolean(imageScan && imageScan.conclusion !== "skipped");
      if (run?.event !== "schedule" || !monthly) required.push("upstream-release-drift");
    }
    if (item.id === "isolated-coding-agent") {
      const imageScan = integrationJob(jobMap, "openhands-image-vulnerability-scan");
      if (imageScan && imageScan.conclusion !== "skipped") required.push("openhands-image-vulnerability-scan");
    }
    const states = required.map((name) => {
      const job = integrationJob(jobMap, name);
      return { name, status: job?.status || "unavailable", conclusion: job?.conclusion || null };
    });
    const failed = states.some((entry) => ["failure", "cancelled", "timed_out", "action_required"].includes(entry.conclusion));
    const passed = states.filter((entry) => entry.conclusion === "success").length;
    let status = "Not run", rationale = "No mapped automated check ran; a human review gate or manual-only workflow remains.";
    if (failed) { status = "Degraded"; rationale = "At least one mapped check failed or was cancelled."; }
    else if (states.length && states.every((entry) => entry.conclusion === "success")) {
      status = "Healthy"; rationale = "Every mapped check completed successfully in the latest main-branch integration run.";
    } else if (passed > 0) { status = "Needs attention"; rationale = "Some mapped checks passed, but one or more are skipped, pending or unavailable."; }
    return {
      id: item.id, name: item.name, lifecycleStatus: item.lifecycle_status || "unknown",
      category: item.category || "uncategorized",
      components: (item.components || []).map((component) => ({
        name: component.name, version: component.version || null, upstream: component.upstream || null,
        license: component.license_declaration || null,
      })),
      executionModes: item.execution_modes || [], ownerPaths: item.owner_paths || [],
      integrationPoints: item.integration_points || [], contractTests: item.contract_tests || [],
      securityBoundary: item.security_boundary || "", humanAcceptance: item.human_acceptance || [],
      health: { status, rationale, jobs: states },
    };
  });
  const runView = run ? {
    id: run.id, event: run.event || "unknown", status: run.status || "unknown",
    conclusion: run.conclusion || null, headSha: run.head_sha || null,
    url: run.html_url || null, updatedAt: run.updated_at || null,
  } : null;
  return { integrations: rows, run: runView, counts: {
    total: rows.length, healthy: rows.filter((item) => item.health.status === "Healthy").length,
    needsAttention: rows.filter((item) => item.health.status === "Needs attention").length,
    degraded: rows.filter((item) => item.health.status === "Degraded").length,
    notRun: rows.filter((item) => item.health.status === "Not run").length,
  } };
}

function issueView(item) {
  return {
    number: item.number, title: String(item.title || "Untitled issue"), url: item.html_url,
    updatedAt: item.updated_at, labels: (item.labels || []).map((label) => label.name).filter(Boolean).slice(0, 8),
  };
}

function pullView(item) {
  return {
    number: item.number, title: String(item.title || "Untitled pull request"), url: item.html_url,
    draft: Boolean(item.draft), updatedAt: item.updated_at, mergedAt: item.merged_at || null,
    headSha: item.head?.sha || null, headRef: item.head?.ref || null, baseRef: item.base?.ref || null,
    mergeableState: item.mergeable_state || "unknown",
    requestedReviewers: (item.requested_reviewers || []).map((reviewer) => reviewer.login).filter(Boolean),
  };
}

function checkView(runs, statuses) {
  const list = (Array.isArray(runs) ? runs : []).concat((Array.isArray(statuses) ? statuses : []).map((item) => ({ name: item.context, status: item.state === "pending" ? "in_progress" : "completed", conclusion: item.state === "success" ? "success" : item.state === "failure" || item.state === "error" ? "failure" : null, html_url: item.target_url })));
  let success = 0, failure = 0, pending = 0;
  for (const run of list) {
    if (run.status !== "completed") pending += 1;
    else if (["success", "neutral", "skipped"].includes(run.conclusion)) success += 1;
    else failure += 1;
  }
  const state = !list.length ? "unknown" : failure ? "failure" : pending ? "pending" : "success";
  return {
    state, total: list.length, success, failure, pending,
    items: list.slice(0, 12).map((run) => ({
      name: String(run.name || "Unnamed check"), status: run.status, conclusion: run.conclusion || null,
      url: run.html_url || run.details_url || null,
    })),
  };
}

function sourceError(error) {
  if ([403, 429].includes(Number(error?.status))) return "GitHub rate limit or read permission limit reached; retry after the limit resets.";
  if (Number(error?.status) >= 500) return "GitHub is temporarily unavailable.";
  return error?.message || "This source could not be loaded.";
}

async function summary(env, origin) {
  const token = env.GITHUB_READ_TOKEN;
  if (!token) throw new Error("The read-only GitHub credential is not configured.");
  const warnings = [];
  const results = await Promise.allSettled([
    githubPages("/repos/" + REPOSITORY + "/issues?state=open&per_page=100", token, origin),
    githubPages("/repos/" + REPOSITORY + "/pulls?state=open&per_page=100&sort=updated&direction=desc", token, origin),
    githubPages("/repos/" + REPOSITORY + "/pulls?state=closed&per_page=30&sort=updated&direction=desc", token, origin),
    githubJson(GITHUB_API + "/repos/" + REPOSITORY + "/actions/workflows/deploy-cloudflare.yml/runs?branch=main&per_page=5", token, origin),
    githubFileText("studies-catalog.js", token, origin),
    githubFileText("shared/studies/academic-taxonomy.json", token, origin),
    githubFileText("tooling/integrations/registry.json", token, origin),
    githubJson(GITHUB_API + "/repos/" + REPOSITORY + "/actions/workflows/open-source-tooling.yml/runs?branch=main&per_page=1", token, origin),
    githubFileText("internal/dev-dashboard/curriculum-evidence-catalog.js", token, origin),
  ]);
  const issues = results[0].status === "fulfilled" ? results[0].value.items.filter((item) => !item.pull_request).map(issueView) : (warnings.push("Issues: " + sourceError(results[0].reason)), []);
  const pulls = results[1].status === "fulfilled" ? results[1].value.items.map(pullView) : (warnings.push("Pull requests: " + sourceError(results[1].reason)), []);
  const merges = results[2].status === "fulfilled" ? results[2].value.items.filter((item) => item.merged_at).slice(0, 8).map(pullView) : (warnings.push("Recent merges: " + sourceError(results[2].reason)), []);
  const runs = results[3].status === "fulfilled" && Array.isArray(results[3].value.data.workflow_runs) ? results[3].value.data.workflow_runs : [];
  if (results[3].status === "rejected") warnings.push("Cloudflare deployment: " + sourceError(results[3].reason));

  const checked = pulls.slice(0, MAX_CHECKED_PRS);
  const checkResults = await Promise.allSettled(checked.map((pr) => pr.headSha
    ? Promise.all([
      githubJson(GITHUB_API + "/repos/" + REPOSITORY + "/commits/" + encodeURIComponent(pr.headSha) + "/check-runs?per_page=100", token, origin),
      githubJson(GITHUB_API + "/repos/" + REPOSITORY + "/commits/" + encodeURIComponent(pr.headSha) + "/status", token, origin),
    ])
    : Promise.reject(new Error("Pull request head SHA is missing."))));
  const checkMap = new Map();
  checkResults.forEach((result, index) => {
    if (result.status === "fulfilled") checkMap.set(checked[index].number, checkView(result.value[0].data.check_runs, result.value[1].data.statuses));
    else {
      checkMap.set(checked[index].number, { state: "unavailable", total: 0, success: 0, failure: 0, pending: 0, items: [] });
      warnings.push("PR #" + checked[index].number + " checks: " + sourceError(result.reason));
    }
  });
  const pullRequests = pulls.map((pr, index) => ({ ...pr, checks: checkMap.get(pr.number) || null, checksNotLoaded: index >= MAX_CHECKED_PRS }));
  if (pulls.length > MAX_CHECKED_PRS) warnings.push("Exact-head checks are loaded for the " + MAX_CHECKED_PRS + " most recently updated open PRs; older PRs are shown without check details.");
  if (results.slice(0, 3).some((result) => result.status === "fulfilled" && result.value.truncated)) warnings.push("A source exceeded the pagination safety limit; only the first three pages are shown.");
  const latest = runs[0] || null;
  const deployment = latest ? {
    name: latest.name || "Cloudflare production deployment", status: latest.status || "unknown",
    conclusion: latest.conclusion || null, branch: latest.head_branch || "main", headSha: latest.head_sha || null,
    url: latest.html_url || null, updatedAt: latest.updated_at || latest.run_started_at || null,
  } : null;

  let courses = null;
  if (results[4].status === "fulfilled" && results[5].status === "fulfilled") {
    try {
      let curriculumEvidence = null;
      if (results[8].status === "fulfilled") {
        try {
          curriculumEvidence = parseGeneratedAssignment(results[8].value, "LIMITLESS_CURRICULUM_EVIDENCE");
          if (!curriculumEvidence || !Array.isArray(curriculumEvidence.disciplines)) {
            throw new Error("Generated curriculum evidence catalogue has an invalid shape.");
          }
        } catch (error) {
          // Curriculum evidence is optional inventory data. A malformed generated
          // projection must not hide the otherwise usable taxonomy and course tree.
          warnings.push("Curriculum evidence inventory: " + sourceError(error));
          curriculumEvidence = null;
        }
      } else {
        warnings.push("Curriculum evidence inventory: " + sourceError(results[8].reason));
      }
      courses = buildCourseOverview(
        parseGeneratedAssignment(results[4].value, "LIMITLESS_STUDIES_CATALOG"),
        JSON.parse(results[5].value),
        parseGeneratedAssignment(results[4].value, "LIMITLESS_STUDY_PROGRESS_TRACKERS"),
        curriculumEvidence,
      );
    } catch (error) { warnings.push("Course content overview: " + sourceError(error)); }
  } else warnings.push("Course content overview: " + sourceError(results[4].reason || results[5].reason));

  let integrations = null;
  if (results[6].status === "fulfilled" && results[7].status === "fulfilled") {
    try {
      const integrationRun = Array.isArray(results[7].value.data.workflow_runs) ? results[7].value.data.workflow_runs[0] || null : null;
      let integrationJobs = [];
      if (integrationRun) {
        const jobsResult = await githubJson(GITHUB_API + "/repos/" + REPOSITORY + "/actions/runs/" + integrationRun.id + "/jobs?per_page=100", token, origin);
        integrationJobs = Array.isArray(jobsResult.data.jobs) ? jobsResult.data.jobs : [];
      }
      integrations = integrationHealth(JSON.parse(results[6].value), integrationRun, integrationJobs);
    } catch (error) { warnings.push("Integration health: " + sourceError(error)); }
  } else warnings.push("Integration registry/health: " + sourceError(results[6].reason || results[7].reason));

  let platformSystems = null;
  if (latest) {
    try {
      const deploymentJobsResult = await githubJson(GITHUB_API + "/repos/" + REPOSITORY + "/actions/runs/" + latest.id + "/jobs?per_page=100", token, origin);
      const deployJob = (deploymentJobsResult.data.jobs || []).find((job) => job.name === "deploy") || null;
      const steps = deployJob?.steps || [];
      const stepState = (name) => {
        const step = steps.find((candidate) => candidate.name === name);
        if (!step) return { status: "unavailable", conclusion: null };
        return { status: step.status || "unknown", conclusion: step.conclusion || null };
      };
      const system = (id, name, stepNames) => {
        const evidence = stepNames.map((stepName) => ({ name: stepName, ...stepState(stepName) }));
        const failed = evidence.some((entry) => ["failure", "cancelled", "timed_out", "action_required"].includes(entry.conclusion));
        const complete = evidence.length > 0 && evidence.every((entry) => entry.conclusion === "success");
        return {
          id, name, status: failed ? "Degraded" : complete ? "Verified" : "Not verified",
          evidence, runUrl: latest.html_url || null, updatedAt: latest.updated_at || null,
        };
      };
      platformSystems = [
        system("cloudflare", "Cloudflare Worker and static assets", ["Deploy Worker and static assets", "Capture deployed Worker version ID"]),
        system("bookkeys", "Bookkeys production experience", ["Verify deployed Bookkeys routes and static assets", "Verify Bookkeys renders inside the production iframe"]),
        system("maths-trainer", "Maths Trainer production experience", ["Verify Maths Trainer production experience and progress backup round-trip"]),
        system("studies-content", "Studies and content registry", ["Validate content registry and published routes", "Validate Studies and navigation interoperability"]),
        system("site-search", "Production site search", ["Verify production search index is published"]),
        system("open-source-tools", "Open-source tool routes", ["Verify deployed Open Source tooling lab assets"]),
      ];
    } catch (error) { warnings.push("Production subsystem checks: " + sourceError(error)); }
  }
  return {
    generatedAt: new Date().toISOString(), sourceCacheTtlSeconds: CACHE_SECONDS, repository: REPOSITORY,
    partial: warnings.length > 0 || results.some((result) => result.status === "rejected"),
    courses, integrations, platformSystems, issues, pullRequests, recentMerges: merges, deployment, warnings,
  };
}

async function dashboard(request, env) {
  const url = new URL(request.url);
  if (request.method !== "GET") return json({ error: "Method not allowed." }, 405, { Allow: "GET" });
  const origin = request.headers.get("Origin");
  if ((origin && origin !== url.origin) || request.headers.get("Sec-Fetch-Site") === "cross-site") {
    return json({ error: "Cross-origin requests are not allowed." }, 403);
  }
  const denied = await authorize(request, env);
  if (denied) return denied;
  if (!env.GITHUB_READ_TOKEN) return json({ error: "The read-only GitHub credential is not configured." }, 503);
  try { return json(await summary(env, url.origin)); }
  catch { return json({ error: "The dashboard data could not be loaded. Retry shortly." }, 502); }
}

async function codeforcesProblem(request, url, match) {
  if (request.method !== "GET") return json({ error: "Method not allowed." }, 405, { Allow: "GET" });
  const contestId = match[1];
  const index = match[2].toUpperCase();
  const isGym = Number(contestId) >= 100000;
  const upstreamUrl = isGym
    ? "https://codeforces.com/gym/" + contestId + "/problem/" + index
    : "https://codeforces.com/problemset/problem/" + contestId + "/" + index;
  const cache = globalThis.caches?.default;
  const key = new Request(new URL("/__public-cache/codeforces-problem/" + contestId + "/" + index, url.origin), { method: "GET" });
  if (cache) {
    try {
      const hit = await cache.match(key);
      if (hit) return hit;
    } catch { /* Cache is an optimization only. */ }
  }
  try {
    const upstream = await fetch(upstreamUrl, {
      headers: { Accept: "text/html,application/xhtml+xml", "User-Agent": "Limitless-CP-Practice/1.0" },
      redirect: "manual",
      signal: AbortSignal.timeout(12000),
    });
    if (upstream.status >= 300 && upstream.status < 400) return json({ error: "Codeforces redirected the problem request; it was not followed." }, 502);
    if (upstream.status === 404) return json({ error: "Codeforces problem not found." }, 404);
    if (!upstream.ok) return json({ error: "Codeforces problem could not be fetched.", upstreamStatus: upstream.status }, 502);
    const html = await readBoundedText(upstream, 1_500_000);
    if (!html || !html.includes("problem-statement")) return json({ error: "Codeforces returned an unexpected problem page." }, 502);
    const response = new Response(html, { headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=900",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
    } });
    if (cache) {
      try { await cache.put(key, response.clone()); } catch { /* Cache is an optimization only. */ }
    }
    return response;
  } catch (error) {
    return json({ error: error?.name === "TimeoutError" || error?.name === "AbortError"
      ? "Codeforces took too long to return this problem. Retry shortly."
      : "Unable to reach Codeforces right now." }, 502);
  }
}

async function codeforcesProblemAsset(request, url) {
  if (request.method !== "GET") return json({ error: "Method not allowed." }, 405, { Allow: "GET" });
  let assetUrl;
  try { assetUrl = new URL(url.searchParams.get("url") || ""); }
  catch { return json({ error: "A valid Codeforces image URL is required." }, 400); }
  if (assetUrl.protocol !== "https:" || !/(^|\.)codeforces\.com$/i.test(assetUrl.hostname) || assetUrl.port || assetUrl.username || assetUrl.password || assetUrl.href.length > 2048) {
    return json({ error: "Only HTTPS Codeforces-hosted images can be downloaded." }, 400);
  }
  try {
    const upstream = await fetch(assetUrl.href, {
      headers: { Accept: "image/png,image/jpeg,image/gif,image/webp,image/svg+xml" },
      redirect: "manual",
      signal: AbortSignal.timeout(10000),
    });
    if (upstream.status >= 300 && upstream.status < 400) return json({ error: "The image host redirected the asset; it was not downloaded." }, 502);
    if (!upstream.ok) return json({ error: "The Codeforces image could not be fetched." }, 502);
    const contentType = (upstream.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase();
    if (!/^image\/(png|jpeg|gif|webp|svg\+xml)$/.test(contentType)) return json({ error: "The Codeforces asset is not a supported image type." }, 415);
    const bytes = await readBoundedBytes(upstream, 1024 * 1024);
    return new Response(bytes, { headers: {
      "Content-Type": contentType,
      "Content-Length": String(bytes.byteLength),
      "Cache-Control": "public, max-age=86400",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
    } });
  } catch (error) {
    return json({ error: error?.name === "TimeoutError" || error?.name === "AbortError"
      ? "The Codeforces image request timed out." : "The Codeforces image exceeded its download limit or could not be read." }, 502);
  }
}


function configuredJudge0BaseUrl(env) {
  const configured = typeof env?.JUDGE0_BASE_URL === "string" ? env.JUDGE0_BASE_URL.trim() : "";
  if (!configured) return null;
  try {
    const base = new URL(configured);
    if (base.protocol !== "https:" || base.username || base.password || base.search || base.hash) return null;
    return base.href.replace(/\/+$/, "");
  } catch { return null; }
}

async function codeExecutionConfig(request, url, env) {
  if (request.method !== "GET") return json({ error: "Method not allowed." }, 405, { Allow: "GET" });
  if (!sameOriginExecutionRequest(request, url)) return json({ error: "Cross-origin requests are not allowed." }, 403);
  return json({ available: Boolean(configuredJudge0BaseUrl(env)) });
}
const MAX_CODE_BYTES = 100_000;
const MAX_STDIN_BYTES = 1_000_000;
const MAX_EXECUTION_REQUEST_BYTES = MAX_CODE_BYTES + MAX_STDIN_BYTES + 4096;

function sameOriginExecutionRequest(request, url) {
  const origin = request.headers.get("Origin");
  const fetchSite = request.headers.get("Sec-Fetch-Site");
  return (origin === url.origin || (!origin && fetchSite === "same-origin"))
    && fetchSite !== "cross-site";
}

async function authenticateCodeExecutionUser(request, env) {
  const authorization = request.headers.get("Authorization") || "";
  const bearer = /^Bearer\\s+(.+)$/i.exec(authorization);
  const accessToken = bearer?.[1]?.trim() || "";
  if (!accessToken) return { ok: false, response: json({ error: "Sign in to use online execution." }, 401) };

  const supabaseUrl = String(env.SUPABASE_URL || "").trim().replace(/\\/+$/, "");
  const publishableKey = String(env.SUPABASE_PUBLISHABLE_KEY || "").trim();
  if (!supabaseUrl || !publishableKey) {
    return { ok: false, response: json({ error: "Online execution authentication is not configured." }, 503) };
  }

  try {
    const authResponse = await fetch(supabaseUrl + "/auth/v1/user", {
      headers: {
        apikey: publishableKey,
        Authorization: "Bearer " + accessToken,
        Accept: "application/json",
      },
      redirect: "error",
      signal: AbortSignal.timeout(5000),
    });
    if (!authResponse.ok) {
      try { await authResponse.body?.cancel(); } catch { /* Release the auth response. */ }
      const status = authResponse.status === 401 || authResponse.status === 403 ? 401 : 503;
      return { ok: false, response: json({ error: status === 401 ? "Your session is invalid or expired. Sign in again." : "Online execution authentication is temporarily unavailable." }, status) };
    }
    const user = await authResponse.json();
    if (!user || typeof user.id !== "string" || !user.id.trim()) {
      return { ok: false, response: json({ error: "Your session is invalid. Sign in again." }, 401) };
    }
    return { ok: true, userId: user.id };
  } catch {
    return { ok: false, response: json({ error: "Online execution authentication is temporarily unavailable." }, 503) };
  }
}

async function codeExecution(request, url, env, match) {
  if (!sameOriginExecutionRequest(request, url)) return json({ error: "Cross-origin code execution is not allowed." }, 403);
  const judge0Base = configuredJudge0BaseUrl(env);
  if (!judge0Base) return json({ error: "Online execution is not configured." }, 503);
  const identity = await authenticateCodeExecutionUser(request, env);
  if (!identity.ok) return identity.response;
  const token = match[1] || null;
  if (!token && request.method !== "POST") return json({ error: "Method not allowed." }, 405, { Allow: "POST" });
  if (token && request.method !== "GET") return json({ error: "Method not allowed." }, 405, { Allow: "GET" });

  let upstreamUrl;
  let init;
  if (token) {
    if (!/^[A-Za-z0-9-]{1,128}$/.test(token)) return json({ error: "Invalid execution token." }, 400);
    upstreamUrl = judge0Base + "/submissions/" + encodeURIComponent(token)
      + "?base64_encoded=false&fields=stdout,stderr,compile_output,status,time,memory,token,exit_code";
    init = { headers: { Accept: "application/json" }, redirect: "error", signal: AbortSignal.timeout(15000) };
  } else {
    const contentType = (request.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase();
    if (contentType !== "application/json") return json({ error: "A JSON execution request is required." }, 415);
    const declaredLength = Number(request.headers.get("Content-Length"));
    if (Number.isFinite(declaredLength) && declaredLength > MAX_EXECUTION_REQUEST_BYTES) {
      return json({ error: "The execution request exceeds the size limit." }, 413);
    }
    let raw;
    try { raw = await readBoundedText(request, MAX_EXECUTION_REQUEST_BYTES); }
    catch (error) {
      const tooLarge = String(error?.message || "").includes("size limit");
      return json({
        error: tooLarge ? "The execution request exceeds the size limit." : "The execution request body could not be read.",
      }, tooLarge ? 413 : 400);
    }
    let payload;
    try { payload = JSON.parse(raw); }
    catch { return json({ error: "The execution request is not valid JSON." }, 400); }
    if (!payload || typeof payload !== "object" || Array.isArray(payload)
      || typeof payload.source_code !== "string" || !payload.source_code.trim()
      || new TextEncoder().encode(payload.source_code).byteLength > MAX_CODE_BYTES
      || typeof (payload.stdin ?? "") !== "string"
      || new TextEncoder().encode(payload.stdin ?? "").byteLength > MAX_STDIN_BYTES
      || Number(payload.language_id) !== 54
      || (payload.compiler_options != null && payload.compiler_options !== "-std=gnu++17")) {
      return json({ error: "Only bounded GNU++17 source code and standard input are accepted." }, 400);
    }
    upstreamUrl = judge0Base + "/submissions?base64_encoded=false&wait=false";
    init = {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        source_code: payload.source_code,
        language_id: 54,
        compiler_options: "-std=gnu++17",
        stdin: payload.stdin ?? "",
        cpu_time_limit: 2,
        cpu_extra_time: 1,
        memory_limit: 256000,
      }),
      redirect: "error",
      signal: AbortSignal.timeout(15000),
    };
  }

  if (typeof env.CODE_EXECUTION_RATE_LIMITER?.limit !== "function") {
    return json({ error: "Online execution rate limiting is not configured." }, 503);
  }
  try {
    const rate = await env.CODE_EXECUTION_RATE_LIMITER.limit({
      // Share one allowance across a learner's devices; authenticated identity avoids penalizing shared IPs.
      key: identity.userId,
      // Submission creation is more expensive than polling an existing token.
      delta: token ? 1 : 10,
    });
    if (!rate?.success) return json({ error: "Online execution is temporarily rate-limited. Wait briefly and retry." }, 429);
  } catch {
    // Fail closed: never forward code to a paid upstream when the abuse guard is unavailable.
    return json({ error: "Online execution protection is temporarily unavailable." }, 503);
  }

  try {
    const upstream = await fetch(upstreamUrl, init);
    if (!upstream.ok) {
      try { await upstream.body?.cancel(); } catch { /* Release the upstream response. */ }
      const status = upstream.status === 429 ? 429 : upstream.status >= 400 && upstream.status < 500 ? upstream.status : 502;
      return json({ error: status === 429 ? "The execution service is rate-limiting requests. Wait briefly and retry." : "The execution service rejected the request (HTTP " + upstream.status + ")." }, status);
    }
    const raw = await readBoundedText(upstream, 64 * 1024);
    let result;
    try { result = JSON.parse(raw); } catch { return json({ error: "The execution service returned an invalid response." }, 502); }
    if (!result || typeof result !== "object" || Array.isArray(result)) {
      return json({ error: "The execution service returned an invalid response." }, 502);
    }
    if (!token) {
      if (typeof result.token !== "string" || !/^[A-Za-z0-9-]{1,128}$/.test(result.token)) {
        return json({ error: "The execution service did not return a valid submission token." }, 502);
      }
      return json({ token: result.token }, 201);
    }
    return json({
      token: typeof result.token === "string" ? result.token : token,
      stdout: typeof result.stdout === "string" ? result.stdout : null,
      stderr: typeof result.stderr === "string" ? result.stderr : null,
      compile_output: typeof result.compile_output === "string" ? result.compile_output : null,
      status: result.status && Number.isFinite(Number(result.status.id))
        ? { id: Number(result.status.id), description: String(result.status.description || "") } : null,
      exit_code: result.exit_code == null ? null : Number(result.exit_code),
      time: result.time == null ? null : String(result.time),
      memory: result.memory == null ? null : Number(result.memory),
    });
  } catch (error) {
    const timedOut = error?.name === "TimeoutError" || error?.name === "AbortError";
    return json({ error: timedOut ? "The execution service timed out. Retry the test." : "The execution service could not be reached. Check your connection and retry." }, timedOut ? 504 : 502);
  }
}

async function csesProfile(request, url, match) {
  if (request.method !== "GET") return new Response("Not found", { status: 404 });
  const userId = match[1];
  const cache = globalThis.caches?.default;
  const key = new Request(new URL("/api/cses-profile/" + userId, url.origin), { method: "GET" });
  if (cache) {
    try {
      const cached = await cache.match(key);
      if (cached) return cached;
    } catch { /* Cache is an optimization; an outage must not block the upstream request. */ }
  }
  try {
    const upstream = await fetch("https://cses.fi/user/" + userId, {
      headers: { Accept: "text/html,application/xhtml+xml", "User-Agent": "Limitless-Competition-Tracker/1.0" },
      redirect: "follow",
      signal: AbortSignal.timeout(10000),
    });
    if (!upstream.ok) {
      try { await upstream.body?.cancel(); }
      catch { /* The upstream error body is not exposed; release its resources. */ }
      return Response.json({ error: "CSES profile could not be fetched", upstreamStatus: upstream.status }, { status: upstream.status === 404 ? 404 : 502 });
    }
    const html = await readBoundedText(upstream, 2000000);
    if (!html.trim()) return Response.json({ error: "Unexpected CSES profile response" }, { status: 502 });
    const response = new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=300", "X-Content-Type-Options": "nosniff" } });
    if (cache) {
      try { await cache.put(key, response.clone()); }
      catch { /* A successful profile read remains usable if cache storage is unavailable. */ }
    }
    return response;
  } catch (error) {
    if (error?.name === "TimeoutError" || error?.name === "AbortError") {
      return Response.json({ error: "CSES profile request timed out" }, { status: 504 });
    }
    if (String(error?.message || "").includes("size limit")) {
      return Response.json({ error: "Unexpected CSES profile response" }, { status: 502 });
    }
    return Response.json({ error: "Unable to reach CSES right now" }, { status: 502 });
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (/^\/tools\/typing\/bookkeys-legacy(?:\.html)?\/?$/.test(url.pathname) && request.method === "GET") {
      const asset = await env.ASSETS.fetch(request);
      if (!asset.ok || !/text\/html/i.test(asset.headers.get("Content-Type") || "")) return asset;
      const transformed = new HTMLRewriter()
        .on("meta[http-equiv]", {
          element(element) {
            const httpEquiv = (element.getAttribute("http-equiv") || "").toLowerCase();
            const policy = element.getAttribute("content") || "";
            if (httpEquiv === "content-security-policy" && policy.includes("img-src data: blob:")) {
              element.setAttribute("content", policy.replace("img-src data: blob:", "img-src 'self' data: blob:"));
            }
          },
        })
        .transform(asset);
      const headers = new Headers(transformed.headers);
      headers.delete("Content-Length");
      headers.delete("ETag");
      headers.set("Cache-Control", "public, max-age=300, must-revalidate");
      return new Response(transformed.body, {
        status: transformed.status,
        statusText: transformed.statusText,
        headers,
      });
    }
    if (url.pathname.startsWith(DASHBOARD_PREFIX)) {
      if (url.pathname !== DASHBOARD_PREFIX + "summary") return json({ error: "Not found." }, 404);
      return dashboard(request, env);
    }
    if (url.pathname === "/api/code-execution/config") return codeExecutionConfig(request, url, env);
    const executionMatch = url.pathname.match(/^\/api\/code-execution\/submissions(?:\/([A-Za-z0-9-]{1,128}))?\/?$/);
    if (executionMatch) return codeExecution(request, url, env, executionMatch);
    const problemMatch = url.pathname.match(/^\/api\/codeforces-problem\/(\d{1,10})\/([A-Za-z]\d{0,2})\/?$/);
    if (problemMatch) return codeforcesProblem(request, url, problemMatch);
    if (url.pathname === "/api/codeforces-problem-asset") return codeforcesProblemAsset(request, url);
    const match = url.pathname.match(/^\/api\/cses-profile\/(\d+)\/?$/);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    if (!match) return new Response("Not found", { status: 404 });
    return csesProfile(request, url, match);
  },
};
