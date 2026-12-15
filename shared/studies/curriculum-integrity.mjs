import { flattenAcademicTaxonomy } from "./academic-taxonomy.mjs";

const READINESS = new Set(["published", "partial", "empty", "planned", "not-assessed"]);
const PLACEMENT_OWNERS = new Set([
  "mathematics", "computer-science", "quant-trading", "competitive-programming", "undecided",
]);
const PLACEMENT_ROLES = new Set(["canonical-home", "supporting-foundation", "proposed-home", "existing-pathway"]);
const PLACEMENT_CLASSIFICATIONS = new Set([
  "shared-foundation", "financial-application", "computing-foundation",
  "existing-pathway", "interview-integration", "career-readiness",
]);
const PLACEMENT_RETENTION = new Set([
  "compare-overlap", "retain-until-ready", "owner-undecided",
  "link-existing-pathway", "keep-finance-specific",
]);
const RESOURCE_STATUSES = new Set(["sufficient", "partial"]);

export function normalizeCurriculumRoute(route) {
  const raw = String(route ?? "/").split(/[?#]/, 1)[0];
  const rooted = "/" + raw.replace(/^\/+/, "");
  return rooted === "/" ? "/" : rooted.replace(/\/+$/, "") + "/";
}

function readinessForNode(node, nodesById) {
  if (!node) return "not-assessed";
  if (READINESS.has(node.curriculumReadiness)) return node.curriculumReadiness;
  if (node.status === "planned") return "planned";
  const children = (node.childIds ?? []).map((id) => nodesById.get(id)).filter(Boolean);
  if (children.length && children.every((child) => readinessForNode(child, nodesById) === "planned")) {
    return "planned";
  }
  return "not-assessed";
}

function academicRootId(node, nodesById) {
  let current = node;
  while (current) {
    if (current.parentId === "studies-disciplines") return current.id;
    current = current.parentId ? nodesById.get(current.parentId) : null;
  }
  return null;
}

function countByKind(content) {
  const counts = {};
  for (const item of content ?? []) counts[item.kind] = (counts[item.kind] ?? 0) + 1;
  return Object.fromEntries(Object.entries(counts).sort(([a], [b]) => a.localeCompare(b)));
}

/**
 * Validate the existing Quant Trading topic-to-owner references.
 * This reports possible teaching overlap; it never moves or deletes content.
 */
export function auditCrossDisciplinePlacement({
  topics,
  taxonomy,
  routeExists = () => false,
  fullCourseIds = new Set(),
}) {
  const nodes = flattenAcademicTaxonomy(taxonomy);
  const nodesById = new Map(nodes.map((node) => [node.id, node]));
  const topicIds = new Set();
  const errors = [];
  const warnings = [];
  const references = [];
  const duplicateCandidates = [];
  const unresolvedOwners = [];

  for (const topic of topics ?? []) {
    const id = topic?.id;
    if (!id || topicIds.has(id)) {
      errors.push({ code: "duplicate-source-topic-id", sourceId: id ?? null, message: "Quant Trading topic IDs must be present and unique." });
      continue;
    }
    topicIds.add(id);
    const placement = topic.placement;
    if (!placement || !PLACEMENT_OWNERS.has(placement.canonicalOwner)) {
      errors.push({ code: "missing-or-invalid-canonical-owner", sourceId: id, message: "Topic must declare an allowed canonical owner." });
      continue;
    }
    if (!PLACEMENT_CLASSIFICATIONS.has(placement.classification)) {
      errors.push({ code: "invalid-placement-classification", sourceId: id, message: "Topic must declare a recognised placement classification." });
    }
    if (!PLACEMENT_RETENTION.has(placement.retention)) {
      errors.push({ code: "invalid-placement-retention", sourceId: id, message: "Topic must declare a recognised content-retention boundary." });
    }
    if (!Array.isArray(placement.targetRefs)) {
      errors.push({ code: "missing-target-reference-list", sourceId: id, message: "Topic placement must declare targetRefs as an array." });
      continue;
    }

    const refKeys = new Set();
    const canonicalHomeRefs = [];
    for (const target of placement.targetRefs) {
      if (!target || !target.type || !target.id || !PLACEMENT_ROLES.has(target.role)) {
        errors.push({ code: "malformed-target-reference", sourceId: id, targetId: target?.id ?? null, message: "Each target reference needs a type, stable ID and recognised role." });
        continue;
      }
      const refKey = target.type + "::" + target.id;
      if (refKeys.has(refKey)) {
        errors.push({ code: "duplicate-target-reference", sourceId: id, targetId: target.id, message: "A topic repeats the same target reference." });
        continue;
      }
      refKeys.add(refKey);

      let targetReadiness = "not-assessed";
      let targetRoute = null;
      let targetOwner = null;
      if (target.type === "academic-node") {
        const node = nodesById.get(target.id);
        if (!node) {
          errors.push({ code: "orphan-academic-target", sourceId: id, targetId: target.id, message: "Academic target ID is not present in the canonical taxonomy." });
          continue;
        }
        targetReadiness = readinessForNode(node, nodesById);
        targetOwner = academicRootId(node, nodesById);
        targetRoute = node.route ?? null;
        if (target.role === "canonical-home") {
          canonicalHomeRefs.push({ id: target.id, owner: targetOwner, readiness: targetReadiness });
          if (placement.canonicalOwner !== "undecided" && targetOwner !== placement.canonicalOwner) {
            errors.push({ code: "canonical-owner-target-mismatch", sourceId: id, targetId: target.id, message: "Canonical home points to a different academic owner than the topic declares." });
          }
        }
      } else if (target.type === "site-route") {
        if (typeof target.route !== "string" || !routeExists(target.route)) {
          errors.push({ code: "broken-site-route-reference", sourceId: id, targetId: target.id, route: target.route ?? null, message: "Referenced Limitless route does not resolve in the generated content registry." });
          continue;
        }
        targetRoute = normalizeCurriculumRoute(target.route);
      } else {
        errors.push({ code: "unknown-target-reference-type", sourceId: id, targetId: target.id, message: "Only academic-node and site-route targets are supported." });
        continue;
      }

      references.push({
        sourceDisciplineId: "quant-trading",
        sourceContentId: id,
        canonicalOwner: placement.canonicalOwner,
        classification: placement.classification ?? "unclassified",
        targetType: target.type,
        targetId: target.id,
        targetRole: target.role,
        targetRoute,
        targetOwner,
        targetReadiness,
      });
    }

    if (placement.canonicalOwner === "mathematics" && canonicalHomeRefs.length === 0) {
      errors.push({ code: "missing-canonical-academic-home", sourceId: id, message: "Mathematics-owned topic must reference at least one canonical Mathematics node." });
    }
    if (placement.canonicalOwner === "competitive-programming"
      && !references.some((reference) => reference.sourceContentId === id && reference.targetType === "site-route" && reference.targetRole === "existing-pathway")) {
      errors.push({ code: "missing-existing-pathway-reference", sourceId: id, message: "Competitive-programming-owned topic must resolve to the existing CP pathway." });
    }
    if (placement.canonicalOwner === "undecided") {
      unresolvedOwners.push(id);
      warnings.push({ code: "canonical-owner-unresolved", sourceId: id, message: "Computing ownership is explicitly unresolved; retain the current Quant material." });
    }
    if (placement.aliases !== undefined) {
      if (!Array.isArray(placement.aliases)) {
        errors.push({ code: "invalid-placement-aliases", sourceId: id, message: "Placement aliases must be an array of stable Quant topic IDs." });
      } else {
        for (const alias of placement.aliases) {
          if (!topicIds.has(alias) && !(topics ?? []).some((candidate) => candidate?.id === alias)) {
            errors.push({ code: "orphan-placement-alias", sourceId: id, targetId: alias, message: "Placement alias does not resolve to a Quant Trading topic." });
          }
        }
      }
    }

    if (placement.retention === "compare-overlap" && fullCourseIds.has(id)) {
      const readyHome = canonicalHomeRefs.find((target) => target.readiness === "published" || target.readiness === "partial");
      if (readyHome) {
        duplicateCandidates.push({
          sourceDisciplineId: "quant-trading",
          sourceContentId: id,
          targetDisciplineId: readyHome.owner,
          targetContentId: readyHome.id,
          targetReadiness: readyHome.readiness,
          quantHasFullCourse: true,
          status: "review-overlap",
          severity: "warning",
        });
      }
    }
  }

  return {
    topicCount: topicIds.size,
    referenceCount: references.length,
    references: references.sort((a, b) => a.sourceContentId.localeCompare(b.sourceContentId) || a.targetId.localeCompare(b.targetId)),
    duplicateCandidates: duplicateCandidates.sort((a, b) => a.sourceContentId.localeCompare(b.sourceContentId)),
    unresolvedOwners: unresolvedOwners.sort(),
    errors,
    warnings,
  };
}

/** Validate the required Quant Trading resource/lab/solution references without fetching URLs. */
export function auditQuantResources({ topics, resources, labs = {}, solutions = {}, notes = {}, curriculum = {} }) {
  const errors = [];
  const topicIds = new Set((topics ?? []).map((topic) => topic.id));
  const resourceKeys = Object.keys(resources ?? {});
  const linkCount = { total: 0, secure: 0, internal: 0 };
  const resourceStatusCounts = {};
  for (const topic of topics ?? []) {
    const entry = resources?.[topic.id];
    if (!entry) {
      errors.push({ code: "missing-topic-resources", sourceId: topic.id, message: "Every Quant topic needs its own resource entry." });
      continue;
    }
    if (!RESOURCE_STATUSES.has(entry.status)) errors.push({ code: "invalid-resource-status", sourceId: topic.id, message: "Resource status must be sufficient or partial." });
    if (typeof entry.gap !== "string" || !entry.gap.trim()) errors.push({ code: "missing-resource-gap", sourceId: topic.id, message: "Every resource entry must state its remaining gap or explain that none remains." });
    resourceStatusCounts[entry.status] = (resourceStatusCounts[entry.status] ?? 0) + 1;
    if (!Array.isArray(entry.items) || entry.items.length < 2) {
      errors.push({ code: "insufficient-resource-links", sourceId: topic.id, message: "Every topic needs at least two concrete resource links." });
      continue;
    }
    for (const [index, item] of entry.items.entries()) {
      linkCount.total++;
      let parsed;
      try { parsed = new URL(item.url); } catch { parsed = null; }
      if (!item.title?.trim() || !item.use?.trim() || !parsed || parsed.protocol !== "https:") {
        errors.push({ code: "malformed-resource-link", sourceId: topic.id, targetId: String(index), message: "Resource links need a title, HTTPS URL and explicit learner-use instructions." });
        continue;
      }
      linkCount.secure++;
      if (parsed.hostname === "limitless.beyondthelimits.workers.dev") linkCount.internal++;
      if (/search\/\?q=|learn\.mit\.edu\/?$/.test(item.url)) {
        errors.push({ code: "generic-resource-search-link", sourceId: topic.id, targetId: String(index), message: "Generic search pages are not valid curated resource destinations." });
      }
    }
  }
  for (const key of resourceKeys) {
    if (!topicIds.has(key)) errors.push({ code: "orphan-resource-entry", sourceId: key, message: "Resource entry has no matching Quant topic ID." });
  }
  for (const topic of topics ?? []) {
    const entry = resources?.[topic.id];
    if (entry && entry.status !== "sufficient" && !(labs?.[topic.id]?.length)) {
      errors.push({ code: "resource-gap-without-lab", sourceId: topic.id, message: "A topic marked partial must have at least one original Limitless lab." });
    }
  }
  for (const [topicId, topicLabs] of Object.entries(labs ?? {})) {
    if (!topicIds.has(topicId)) errors.push({ code: "orphan-lab-entry", sourceId: topicId, message: "Lab entry has no matching Quant topic ID." });
    if (!Array.isArray(topicLabs) || topicLabs.some((lab) => !lab?.title || !lab?.time || !lab?.goal || !Array.isArray(lab.tasks) || lab.tasks.length < 3 || !lab.check)) {
      errors.push({ code: "incomplete-lab-entry", sourceId: topicId, message: "Labs need a title, time, goal, at least three tasks and a verifiable check." });
    }
  }
  for (const [topicId, solution] of Object.entries(solutions ?? {})) {
    if (!topicIds.has(topicId) || !(labs[topicId]?.length)) errors.push({ code: "orphan-lab-solution", sourceId: topicId, message: "A lab solution must reference an existing topic and lab." });
    if (!solution?.code || !solution?.output || !solution?.notice) errors.push({ code: "incomplete-lab-solution", sourceId: topicId, message: "Lab solutions need reproducible code, expected output and a caveat/explanation." });
  }
  for (const topicId of Object.keys(notes ?? {})) {
    if (!topicIds.has(topicId)) errors.push({ code: "orphan-topic-notes", sourceId: topicId, message: "Topic notes have no matching Quant topic ID." });
  }
  for (const topicId of Object.keys(curriculum ?? {})) {
    if (!topicIds.has(topicId)) errors.push({ code: "orphan-full-course-module", sourceId: topicId, message: "A full course module has no matching Quant topic ID." });
  }
  return {
    topicCount: topicIds.size,
    resourceTopicCount: Object.keys(resources ?? {}).length,
    resourceLinkCount: linkCount,
    resourceStatusCounts: Object.fromEntries(Object.entries(resourceStatusCounts).sort(([a], [b]) => a.localeCompare(b))),
    labTopicCount: Object.keys(labs ?? {}).length,
    solutionTopicCount: Object.keys(solutions ?? {}).length,
    noteTopicCount: Object.keys(notes ?? {}).length,
    fullCourseTopicCount: Object.keys(curriculum ?? {}).length,
    errors,
  };
}

/**
 * Static/synthetic integrity check for lesson and question-bank adapters.
 * No browser storage or learner records are read.
 */
export function auditQuestionBank({ disciplineId, lessons = [], questions = [], pathways = [] }) {
  const errors = [];
  const warnings = [];
  const lessonIds = new Set();
  const questionKeys = new Set();
  const questionsByLesson = new Map();
  for (const lesson of lessons) {
    if (!lesson?.id || lessonIds.has(lesson.id)) {
      errors.push({ code: "duplicate-or-missing-lesson-id", disciplineId, sourceId: lesson?.id ?? null, message: "Lesson IDs must be present and unique." });
      continue;
    }
    lessonIds.add(lesson.id);
    if (!lesson.title?.trim()) errors.push({ code: "lesson-title-missing", disciplineId, sourceId: lesson.id, message: "Registered lessons need a title." });
    if (!Array.isArray(lesson.quiz)) warnings.push({ code: "lesson-quiz-not-array", disciplineId, sourceId: lesson.id, message: "Lesson quiz collection is absent or not an array." });
  }
  for (const question of questions) {
    if (!question?.key || questionKeys.has(question.key)) {
      errors.push({ code: "duplicate-or-missing-question-id", disciplineId, sourceId: question?.key ?? null, message: "Question keys must be present and unique." });
      continue;
    }
    questionKeys.add(question.key);
    if (!lessonIds.has(question.lessonId)) {
      errors.push({ code: "orphan-question-lesson-reference", disciplineId, sourceId: question.key, targetId: question.lessonId ?? null, message: "Question references a lesson that is not in the canonical lesson registry." });
      continue;
    }
    const rows = questionsByLesson.get(question.lessonId) ?? [];
    rows.push(question);
    questionsByLesson.set(question.lessonId, rows);
    if (!Number.isInteger(question.index) || question.index < 0) {
      errors.push({ code: "invalid-question-index", disciplineId, sourceId: question.key, message: "Question index must be a non-negative integer." });
    }
    if (!question.item || typeof question.item !== "object") {
      errors.push({ code: "question-payload-missing", disciplineId, sourceId: question.key, message: "Question must contain a structured question payload." });
    }
  }
  for (const lesson of lessons) {
    const listed = Array.isArray(lesson.quiz) ? lesson.quiz.length : 0;
    const indexed = questionsByLesson.get(lesson.id)?.length ?? 0;
    if (listed !== indexed) {
      errors.push({ code: "lesson-question-count-mismatch", disciplineId, sourceId: lesson.id, message: "Lesson quiz count does not match the canonical question index (" + listed + " vs " + indexed + ")." });
    }
  }
  const pathwayRefs = new Set();
  for (const pathway of pathways) {
    for (const id of pathway.lessonIds ?? pathway.contentIds ?? []) {
      if (!lessonIds.has(id)) {
        errors.push({ code: "orphan-pathway-lesson-reference", disciplineId, sourceId: pathway.id ?? null, targetId: id, message: "Pathway references a lesson that does not exist." });
      } else {
        pathwayRefs.add(id);
      }
    }
  }
  if (pathways.length) {
    for (const lesson of lessons) {
      if (!pathwayRefs.has(lesson.id)) {
        warnings.push({ code: "lesson-not-in-any-pathway", disciplineId, sourceId: lesson.id, message: "Lesson exists but is not referenced by any declared pathway." });
      }
    }
  }
  return {
    disciplineId,
    lessonCount: lessons.length,
    questionCount: questions.length,
    questionKeys: questionKeys.size,
    pathwayCount: pathways.length,
    pathwayCoverageCount: pathwayRefs.size,
    errors,
    warnings,
  };
}

/**
 * Validate source-owned course-manifest hierarchy before generated pages are
 * consumed. Course manifests remain authoritative; this function only reads.
 */
export function auditCourseManifests({ manifests = [], registration }) {
  const errors = [];
  const warnings = [];
  const courseIds = new Set();
  const summary = [];
  const registrationIds = new Set((registration?.content ?? []).map((item) => item.id));
  for (const manifest of manifests) {
    if (!manifest?.id || courseIds.has(manifest.id)) {
      errors.push({ code: "duplicate-or-missing-course-id", sourceId: manifest?.id ?? null, message: "Course manifest IDs must be present and unique." });
      continue;
    }
    courseIds.add(manifest.id);
    const unitIds = new Set();
    const topicIds = new Set();
    const memberships = new Map();
    const expectsUnitMembership = (manifest.units ?? []).length > 0;
    for (const unit of manifest.units ?? []) {
      if (!unit?.id || unitIds.has(unit.id)) errors.push({ code: "duplicate-or-missing-unit-id", sourceId: manifest.id, targetId: unit?.id ?? null, message: "Course unit IDs must be unique." });
      unitIds.add(unit.id);
      if (!Array.isArray(unit.topicIds)) {
        errors.push({ code: "unit-topic-list-missing", sourceId: manifest.id, targetId: unit.id, message: "Each unit must declare its topic IDs." });
        continue;
      }
      for (const topicId of unit.topicIds) {
        memberships.set(topicId, (memberships.get(topicId) ?? 0) + 1);
      }
    }
    for (const topic of manifest.topics ?? []) {
      if (!topic?.id || topicIds.has(topic.id)) {
        errors.push({ code: "duplicate-or-missing-course-topic-id", sourceId: manifest.id, targetId: topic?.id ?? null, message: "Course topic IDs must be present and unique." });
        continue;
      }
      topicIds.add(topic.id);
      if (!Number.isInteger(topic.count) || topic.count < 0) errors.push({ code: "invalid-course-topic-count", sourceId: manifest.id, targetId: topic.id, message: "Course topic count must be a non-negative integer." });
      if (topic.unitId && !unitIds.has(topic.unitId)) errors.push({ code: "orphan-topic-unit-reference", sourceId: manifest.id, targetId: topic.id, message: "Topic references a unit that does not exist." });
      if (expectsUnitMembership && memberships.get(topic.id) !== 1) errors.push({ code: "course-topic-membership-invalid", sourceId: manifest.id, targetId: topic.id, message: "Every topic must appear in exactly one unit topicIds list." });
      if (!expectsUnitMembership && topic.unitId) errors.push({ code: "topic-unit-declared-without-units", sourceId: manifest.id, targetId: topic.id, message: "Topic declares a unit ID but the manifest has no units." });
      const contentId = manifest.id + ":" + topic.id;
      const lessonId = contentId + ":lesson";
      if (!registrationIds.has(contentId)) errors.push({ code: "unregistered-course-topic", sourceId: manifest.id, targetId: topic.id, message: "Course manifest topic is missing from the Studies registration." });
      if (topic.hasLesson && !registrationIds.has(lessonId)) errors.push({ code: "unregistered-course-lesson", sourceId: manifest.id, targetId: topic.id, message: "Manifest claims a lesson but Studies registration lacks it." });
      if (!topic.hasLesson && registrationIds.has(lessonId)) errors.push({ code: "unexpected-registered-course-lesson", sourceId: manifest.id, targetId: topic.id, message: "Studies registration exposes a lesson that the source manifest does not claim." });
      if (!topic.hasLesson) warnings.push({ code: "course-topic-without-lesson", severity: "info", sourceId: manifest.id, targetId: topic.id, message: "Manifest topic has no published lesson; question-only or scaffold topics remain separate." });
    }
    for (const [topicId, count] of memberships) {
      if (!topicIds.has(topicId)) errors.push({ code: "orphan-unit-topic-reference", sourceId: manifest.id, targetId: topicId, message: "Unit references a topic missing from the course manifest." });
      if (count > 1) errors.push({ code: "duplicate-unit-topic-reference", sourceId: manifest.id, targetId: topicId, message: "A topic is assigned to more than one unit." });
    }
    if (!expectsUnitMembership && (manifest.topics ?? []).length) warnings.push({ code: "course-has-no-unit-grouping", severity: "info", sourceId: manifest.id, message: "This course intentionally exposes a flat chapter/topic list rather than module groups." });
    const topicQuestionCount = (manifest.topics ?? []).reduce((sum, topic) => sum + (Number.isInteger(topic.count) ? topic.count : 0), 0);
    summary.push({
      courseId: manifest.id,
      topicCount: topicIds.size,
      unitCount: unitIds.size,
      lessonTopicCount: (manifest.topics ?? []).filter((topic) => topic.hasLesson).length,
      questionCount: topicQuestionCount,
      registeredTopicCount: (manifest.topics ?? []).filter((topic) => registrationIds.has(manifest.id + ":" + topic.id)).length,
      groupedByUnits: expectsUnitMembership,
    });
  }
  return { courseCount: courseIds.size, summary: summary.sort((a, b) => a.courseId.localeCompare(b.courseId)), errors, warnings };
}

export function buildCurriculumIntegrityReport({
  sourceCommit,
  registrations,
  taxonomy,
  registryDocuments,
  searchDocuments,
  siteNavigation,
  sectionMetrics = {},
  quantMetrics,
  placementAudit,
  integrityErrors = [],
  integrityWarnings = [],
  sourceAudits = {},
  sourceMetricsGlobal = {},
}) {
  const nodes = flattenAcademicTaxonomy(taxonomy);
  const registrationNode = new Map(nodes.filter((node) => node.registrationId).map((node) => [node.registrationId, node]));
  const nodesById = new Map(nodes.map((node) => [node.id, node]));
  const registryByRoute = new Map();
  const searchByRoute = new Map();
  for (const document of registryDocuments ?? []) {
    const route = normalizeCurriculumRoute(document.url);
    if (!registryByRoute.has(route)) registryByRoute.set(route, []);
    registryByRoute.get(route).push(document);
  }
  for (const document of searchDocuments ?? []) {
    const route = normalizeCurriculumRoute(document.url);
    if (!searchByRoute.has(route)) searchByRoute.set(route, []);
    searchByRoute.get(route).push(document);
  }

  const sections = [];
  const globalErrors = [];
  const globalWarnings = [];
  globalErrors.push(...integrityErrors);
  globalWarnings.push(...integrityWarnings);
  for (const registration of registrations ?? []) {
    const { descriptor, content = [], pathways = [] } = registration;
    const route = normalizeCurriculumRoute(descriptor.route);
    const taxonomyNode = registrationNode.get(descriptor.id);
    const readiness = readinessForNode(taxonomyNode, nodesById);
    const kindCounts = countByKind(content);
    const registryDocs = (registryByRoute.get(route) ?? []).filter((document) => document.category === descriptor.title);
    const categoryDocs = (registryDocuments ?? []).filter((document) => document.category === descriptor.title);
    const searchDocs = (searchDocuments ?? []).filter((document) => document.category === descriptor.title);
    const searchRouteDocs = (searchByRoute.get(route) ?? []).filter((document) => document.category === descriptor.title);
    const pathRefs = pathways.flatMap((pathway) => pathway.contentIds ?? []);
    const uniqueRefs = new Set(pathRefs);
    const emptyPathways = pathways.filter((pathway) => !(pathway.contentIds ?? []).length);
    const sourceGroups = [...new Set(categoryDocs.map((document) => document.sourceGroup).filter(Boolean))].sort();
    const sectionErrors = [];
    const sectionWarnings = [];

    if (!registryDocs.length) sectionErrors.push({ code: "registered-route-not-indexed", severity: "error", message: "The registered Studies route has no matching content-registry document." });
    if (!searchRouteDocs.length) sectionErrors.push({ code: "registered-route-not-searchable", severity: "error", message: "The registered Studies route has no matching search-index document." });
    if (!categoryDocs.length) sectionErrors.push({ code: "registered-section-has-no-documents", severity: "error", message: "No content-registry documents are assigned to this section." });
    if (readiness === "empty") sectionWarnings.push({ code: "curriculum-empty", severity: "warning", message: "The route exists, but the canonical taxonomy classifies its curriculum as empty." });
    if (readiness === "partial") sectionWarnings.push({ code: "curriculum-partial", severity: "warning", message: "The canonical taxonomy classifies this curriculum as partial." });
    if (readiness === "planned") sectionWarnings.push({ code: "curriculum-planned", severity: "info", message: "This curriculum is planned and must not be counted as published content." });
    if (readiness === "not-assessed") sectionWarnings.push({ code: "curriculum-readiness-not-assessed", severity: "warning", message: "No explicit readiness state is recorded in the canonical taxonomy." });
    const metrics = sectionMetrics[descriptor.id] ?? {};
    if (metrics.stageCount === 0 && metrics.topicCount === 0 && descriptor.id === "game-theory") sectionWarnings.push({ code: "curriculum-source-empty", severity: "warning", message: "The source curriculum currently has no stages or topics." });
    if (metrics.emptyModuleCount > 0) sectionWarnings.push({ code: "empty-curriculum-modules", severity: "warning", message: metrics.emptyModuleCount + " registered module(s) currently have no lessons." });
    if (metrics.publishedNodeCount === 0 && metrics.graphNodeCount > 0) sectionWarnings.push({ code: "no-published-graph-nodes", severity: "warning", message: "The knowledge graph has no published nodes; draft nodes are intentionally excluded from learner discovery." });
    if (!content.length) sectionWarnings.push({ code: "no-registered-content", severity: "warning", message: "The section registration declares no content items." });
    if (emptyPathways.length) sectionWarnings.push({ code: "empty-pathways", severity: "warning", message: "One or more declared pathways contain no registered content references." });

    const completionSource = registration.completionSource ? {
      type: registration.completionSource.type,
      storageKey: registration.completionSource.storageKey,
      field: registration.completionSource.field,
      contentKind: registration.completionSource.contentKind,
      referencesDeclaredContentKind: content.some((item) => item.kind === registration.completionSource.contentKind),
    } : null;
    const section = {
      sourceCommit,
      disciplineId: descriptor.id,
      title: descriptor.title,
      route,
      declaredStatus: descriptor.status,
      curriculumReadiness: readiness,
      routeDocumentCount: registryDocs.length,
      registryDocumentCount: categoryDocs.length,
      searchDocumentCount: searchDocs.length,
      searchRouteDocumentCount: searchRouteDocs.length,
      sourceGroups,
      registeredContentCount: content.length,
      contentKindCounts: kindCounts,
      pathwayCount: pathways.length,
      pathwayReferenceCount: pathRefs.length,
      uniquePathwayReferenceCount: uniqueRefs.size,
      emptyPathwayCount: emptyPathways.length,
      completionSource,
      globalNavigationCount: (siteNavigation ?? []).filter((item) => normalizeCurriculumRoute(item.path) === route).length,
      sourceMetrics: metrics,
      findings: [...sectionErrors, ...sectionWarnings],
    };
    sections.push(section);
    globalErrors.push(...sectionErrors.map((item) => ({ disciplineId: descriptor.id, ...item })));
    globalWarnings.push(...sectionWarnings.map((item) => ({ disciplineId: descriptor.id, ...item })));
  }

  const crossErrors = placementAudit?.errors ?? [];
  const crossWarnings = placementAudit?.warnings ?? [];
  globalErrors.push(...crossErrors.map((item) => ({ disciplineId: "quant-trading", ...item, severity: "error" })));
  globalWarnings.push(...crossWarnings.map((item) => ({ disciplineId: "quant-trading", ...item, severity: "warning" })));
  globalWarnings.push(...(placementAudit?.duplicateCandidates ?? []).map((item) => ({
    disciplineId: "quant-trading",
    code: "parallel-canonical-course-review",
    severity: "warning",
    message: "Review potential parallel course: Quant Trading " + item.sourceContentId + " and " + item.targetDisciplineId + "/" + item.targetContentId + " (" + item.targetReadiness + ").",
    ...item,
  })));

  return {
    schemaVersion: 1,
    sourceCommit,
    registryDocumentCount: (registryDocuments ?? []).length,
    searchDocumentCount: (searchDocuments ?? []).length,
    sectionCount: sections.length,
    sections,
    quantTradingResources: quantMetrics,
    sourceAudits,
    sourceMetrics: sourceMetricsGlobal,
    crossDiscipline: {
      topicCount: placementAudit?.topicCount ?? 0,
      referenceCount: placementAudit?.referenceCount ?? 0,
      unresolvedOwnerCount: placementAudit?.unresolvedOwners?.length ?? 0,
      duplicateCandidates: placementAudit?.duplicateCandidates ?? [],
    },
    summary: {
      readinessCounts: sections.reduce((counts, section) => {
        counts[section.curriculumReadiness] = (counts[section.curriculumReadiness] ?? 0) + 1;
        return counts;
      }, {}),
      errorCount: globalErrors.length,
      warningCount: globalWarnings.length,
      totalRegisteredContent: sections.reduce((sum, section) => sum + section.registeredContentCount, 0),
    },
    errors: globalErrors,
    warnings: globalWarnings,
  };
}
