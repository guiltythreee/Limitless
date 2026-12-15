import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile, appendFile } from "node:fs/promises";
import { resolve } from "node:path";
import { STUDY_REGISTRATIONS } from "../shared/studies/registrations.ts";
import { validateStudyRegistry } from "../shared/studies/registry.ts";
import { SITE_NAV } from "../shared/site-nav.mjs";
import {
  auditCourseManifests,
  auditCrossDisciplinePlacement,
  auditQuantResources,
  auditQuestionBank,
  buildCurriculumIntegrityReport,
  normalizeCurriculumRoute,
} from "../shared/studies/curriculum-integrity.mjs";
import { lessons as probabilityLessons, pathways as probabilityPathways } from "../probability-source/app/content/index.ts";
import { allQuestions as probabilityQuestions } from "../probability-source/app/lib/questions.ts";
import { lessons as reasoningLessons, pathways as reasoningPathways } from "../logical-reasoning-source/app/content/index.ts";
import { allQuestions as reasoningQuestions } from "../logical-reasoning-source/app/lib/questions.ts";
import { lessons as algebraLessons, pathways as algebraPathways } from "../linear-algebra-source/app/content/index.ts";
import { allQuestions as algebraQuestions } from "../linear-algebra-source/app/lib/questions.ts";
import { statisticsModules } from "../statistics-source/app/content/modules/index.ts";
import { LESSONS as calculusLessons } from "../calculus/lessons.mjs";
import { GAME_THEORY_STAGES, GAME_THEORY_TOPICS } from "../game-theory/curriculum-data.mjs";
import { HUMANITIES_NODES, HUMANITIES_RELATIONSHIPS } from "../humanities/graph/graph-data.mjs";
import { MT200_MANIFEST } from "../metallurgy-source/app/courses/manifests/mt200.ts";
import { WO200_MANIFEST } from "../metallurgy-source/app/courses/manifests/wo200.ts";
import { MT201_MANIFEST } from "../metallurgy-source/app/courses/manifests/mt201.ts";
import { MT202_MANIFEST } from "../metallurgy-source/app/courses/manifests/mt202.ts";
import { MT203_MANIFEST } from "../metallurgy-source/app/courses/manifests/mt203.ts";
import { ALL_QUESTION_IDS as mt203QuestionIds, TOPIC_OF as mt203TopicOf } from "../metallurgy-source/app/data/qbank/meta.ts";
import { QUANT_TRADING_TOPICS } from "../quant-trading/topics.mjs";
import { QUANT_TOPIC_RESOURCES } from "../quant-trading/resources.mjs";
import { QUANT_TOPIC_LABS } from "../quant-trading/labs.mjs";
import { QUANT_LAB_SOLUTIONS } from "../quant-trading/solutions.mjs";
import { QUANT_TOPIC_NOTES } from "../quant-trading/notes.mjs";
import { QUANT_CURRICULUM } from "../quant-trading/curriculum.mjs";

const ROOT = resolve(".");
const REGISTRY_PATH = resolve(ROOT, "content-registry.json");
const SEARCH_PATH = resolve(ROOT, "search-index.json");
const BRIDGE_PATH = resolve(ROOT, "content-registration-map.json");
const REPORT_PATH = resolve(ROOT, "reports/curriculum-integrity.json");
const taxonomy = JSON.parse(await readFile(resolve(ROOT, "shared/studies/academic-taxonomy.json"), "utf8"));
const sourceCommit = process.env.GITHUB_SHA
  || execFileSync("git", ["rev-parse", "HEAD"], { cwd: ROOT, encoding: "utf8" }).trim();

const registry = JSON.parse(await readFile(REGISTRY_PATH, "utf8"));
const search = JSON.parse(await readFile(SEARCH_PATH, "utf8"));
if (!Array.isArray(registry.documents) || registry.count !== registry.documents.length) {
  throw new Error("Content registry is missing or inconsistent. Run the content engine first.");
}
if (!Array.isArray(search.documents)) {
  throw new Error("Search index is missing or malformed. Run the content engine first.");
}

const documentsByRoute = new Map();
for (const document of registry.documents) {
  const route = normalizeCurriculumRoute(document.url);
  if (!documentsByRoute.has(route)) documentsByRoute.set(route, []);
  documentsByRoute.get(route).push(document);
}

function navigationRoute(item) {
  const path = String(item.path ?? "").split(/[?#]/, 1)[0];
  return normalizeCurriculumRoute(path ? (path.startsWith("/") ? path : "/" + path) : "/");
}

const integrityErrors = [];
const integrityWarnings = [];
for (const error of validateStudyRegistry(STUDY_REGISTRATIONS)) {
  integrityErrors.push({
    disciplineId: "studies",
    code: "invalid-study-registration",
    severity: "error",
    message: error,
  });
}

const sectionMetrics = {
  probability: {
    lessonCount: probabilityLessons.length,
    questionCount: probabilityQuestions.length,
    pathwayCount: probabilityPathways.length,
    emptyLessonCount: probabilityLessons.filter((lesson) => !lesson.title || !lesson.quiz?.length).length,
  },
  "logical-reasoning": {
    lessonCount: reasoningLessons.length,
    questionCount: reasoningQuestions.length,
    pathwayCount: reasoningPathways.length,
    emptyLessonCount: reasoningLessons.filter((lesson) => !lesson.title || !lesson.quiz?.length).length,
  },
  "linear-algebra": {
    lessonCount: algebraLessons.length,
    questionCount: algebraQuestions.length,
    pathwayCount: algebraPathways.length,
    emptyLessonCount: algebraLessons.filter((lesson) => !lesson.title || !lesson.quiz?.length).length,
  },
  statistics: {
    moduleCount: statisticsModules.length,
    topicCount: statisticsModules.length,
    lessonCount: statisticsModules.reduce((sum, module) => sum + module.lessons.length, 0),
    emptyModuleCount: statisticsModules.filter((module) => !module.lessons.length).length,
    emptyModuleIds: statisticsModules.filter((module) => !module.lessons.length).map((module) => module.id).sort(),
  },
  calculus: {
    lessonCount: Object.keys(calculusLessons).length,
    lessonIds: Object.keys(calculusLessons).sort(),
    quizCount: Object.values(calculusLessons).reduce((sum, lesson) => sum + (lesson.quiz?.length ?? 0), 0),
  },
  "game-theory": {
    stageCount: GAME_THEORY_STAGES.length,
    topicCount: GAME_THEORY_TOPICS.length,
    emptyStageCount: GAME_THEORY_STAGES.filter((stage) => !stage.topicIds?.length).length,
    orphanStageTopicCount: GAME_THEORY_STAGES.flatMap((stage) => stage.topicIds ?? [])
      .filter((topicId) => !GAME_THEORY_TOPICS.some((topic) => topic.id === topicId)).length,
    unassignedTopicCount: GAME_THEORY_TOPICS.filter((topic) => !GAME_THEORY_STAGES.some((stage) => stage.id === topic.stage)).length,
  },
  humanities: {
    graphNodeCount: HUMANITIES_NODES.length,
    publishedNodeCount: HUMANITIES_NODES.filter((node) => node.status === "published").length,
    draftNodeCount: HUMANITIES_NODES.filter((node) => node.status === "draft").length,
    reviewedNodeCount: HUMANITIES_NODES.filter((node) => node.status === "reviewed").length,
    relationshipCount: HUMANITIES_RELATIONSHIPS.length,
  },
  metallurgy: {
    courseCount: 5,
    manifestTopicCount: [MT200_MANIFEST, WO200_MANIFEST, MT201_MANIFEST, MT202_MANIFEST, MT203_MANIFEST]
      .reduce((sum, manifest) => sum + manifest.topics.length, 0),
    manifestQuestionCount: [MT200_MANIFEST, WO200_MANIFEST, MT201_MANIFEST, MT202_MANIFEST, MT203_MANIFEST]
      .reduce((sum, manifest) => sum + manifest.topics.reduce((inner, topic) => inner + topic.count, 0), 0),
    mt203QuestionIdCount: mt203QuestionIds.length,
  },
  "computer-science": {
    curatedResourceCount: STUDY_REGISTRATIONS.find((registration) => registration.descriptor.id === "computer-science")?.content.length ?? 0,
    plannedSubjectCount: taxonomy.directories.flatMap((directory) => directory.items ?? [])
      .filter((item) => item.id === "computer-science")
      .flatMap((item) => item.branches ?? [])
      .flatMap((branch) => branch.subjects ?? [])
      .filter((subject) => subject.curriculumReadiness === "planned").length,
  },
};

const questionAudits = [
  auditQuestionBank({
    disciplineId: "probability",
    lessons: probabilityLessons,
    questions: probabilityQuestions,
    pathways: probabilityPathways,
  }),
  auditQuestionBank({
    disciplineId: "logical-reasoning",
    lessons: reasoningLessons,
    questions: reasoningQuestions,
    pathways: reasoningPathways,
  }),
  auditQuestionBank({
    disciplineId: "linear-algebra",
    lessons: algebraLessons,
    questions: algebraQuestions,
    pathways: algebraPathways,
  }),
];
for (const audit of questionAudits) {
  integrityErrors.push(...audit.errors.map((error) => ({ ...error, severity: "error" })));
  integrityWarnings.push(...audit.warnings.map((warning) => ({ ...warning, severity: "warning" })));
  sectionMetrics[audit.disciplineId].questionAudit = {
    lessonCount: audit.lessonCount,
    questionCount: audit.questionCount,
    pathwayCount: audit.pathwayCount,
    pathwayCoverageCount: audit.pathwayCoverageCount,
  };
}

const calculusQuizQuestions = Object.entries(calculusLessons).flatMap(([lessonId, lesson]) =>
  (lesson.quiz ?? []).map((item, index) => ({
    key: lessonId + ":" + index,
    lessonId,
    index,
    item,
  })),
);
const calculusAudit = auditQuestionBank({
  disciplineId: "calculus",
  lessons: Object.entries(calculusLessons).map(([id, lesson]) => ({
    id,
    title: id,
    quiz: lesson.quiz ?? [],
  })),
  questions: calculusQuizQuestions,
  pathways: [],
});
integrityErrors.push(...calculusAudit.errors.map((error) => ({ ...error, severity: "error" })));
integrityWarnings.push(...calculusAudit.warnings.map((warning) => ({ ...warning, severity: "warning" })));
sectionMetrics.calculus.questionAudit = {
  lessonCount: calculusAudit.lessonCount,
  questionCount: calculusAudit.questionCount,
};

const metallurgyManifests = [
  MT200_MANIFEST,
  WO200_MANIFEST,
  MT201_MANIFEST,
  MT202_MANIFEST,
  MT203_MANIFEST,
];
const metallurgyRegistration = STUDY_REGISTRATIONS.find((registration) => registration.descriptor.id === "metallurgy");
const metallurgyAudit = auditCourseManifests({
  manifests: metallurgyManifests,
  registration: metallurgyRegistration,
});
integrityErrors.push(...metallurgyAudit.errors.map((error) => ({ ...error, severity: "error" })));
integrityWarnings.push(...metallurgyAudit.warnings.map((warning) => ({ ...warning, severity: "warning" })));
sectionMetrics.metallurgy.courseManifestAudit = metallurgyAudit.summary;
if (mt203QuestionIds.length !== MT203_MANIFEST.topics.reduce((sum, topic) => sum + topic.count, 0)) {
  integrityErrors.push({
    disciplineId: "metallurgy",
    code: "mt203-question-id-count-mismatch",
    severity: "error",
    message: "MT203 generated question IDs do not match its canonical course-manifest counts.",
  });
}
if (new Set(mt203QuestionIds).size !== mt203QuestionIds.length
  || Object.keys(mt203TopicOf).length !== mt203QuestionIds.length) {
  integrityErrors.push({
    disciplineId: "metallurgy",
    code: "mt203-question-id-index-invalid",
    severity: "error",
    message: "MT203 question IDs or question-to-topic index contains duplicates or missing entries.",
  });
}

const quantMetrics = auditQuantResources({
  topics: QUANT_TRADING_TOPICS,
  resources: QUANT_TOPIC_RESOURCES,
  labs: QUANT_TOPIC_LABS,
  solutions: QUANT_LAB_SOLUTIONS,
  notes: QUANT_TOPIC_NOTES,
  curriculum: QUANT_CURRICULUM,
});
integrityErrors.push(...quantMetrics.errors.map((error) => ({ ...error, disciplineId: "quant-trading", severity: "error" })));

const placementAudit = auditCrossDisciplinePlacement({
  topics: QUANT_TRADING_TOPICS,
  taxonomy,
  routeExists: (route) => documentsByRoute.has(normalizeCurriculumRoute(route)),
  fullCourseIds: new Set(Object.keys(QUANT_CURRICULUM)),
});
const siteNavErrors = [];
const navigation = SITE_NAV.map((item) => {
  const route = navigationRoute(item);
  const candidates = documentsByRoute.get(route) || [];
  if (!candidates.length) {
    siteNavErrors.push({
      disciplineId: "site-navigation",
      code: "broken-navigation-route",
      severity: "error",
      sourceId: item.key,
      route,
      message: "Global navigation target is not represented in the content registry.",
    });
  }
  return {
    key: item.key,
    label: item.label,
    route,
    targetDocumentId: candidates[0]?.id ?? null,
    targetCategory: candidates[0]?.category ?? null,
  };
});

const disciplines = STUDY_REGISTRATIONS.map((registration) => {
  const { descriptor, content: registeredContent, pathways } = registration;
  const route = normalizeCurriculumRoute(descriptor.route);
  const routeDocument = (documentsByRoute.get(route) || [])
    .find((document) => document.category === descriptor.title);
  const categoryDocuments = registry.documents.filter((document) => document.category === descriptor.title);
  const contentKinds = {};
  for (const item of registeredContent) contentKinds[item.kind] = (contentKinds[item.kind] || 0) + 1;
  return {
    id: descriptor.id,
    title: descriptor.title,
    status: descriptor.status,
    route,
    routeDocumentId: routeDocument?.id ?? null,
    registeredContentCount: registeredContent.length,
    contentKinds,
    pathwayCount: pathways.length,
    registryDocumentCount: categoryDocuments.length,
    sourceGroups: [...new Set(categoryDocuments.map((document) => document.sourceGroup).filter(Boolean))].sort(),
  };
});

const sourceAudits = {
  questionBanks: questionAudits,
  calculusQuestionBank: calculusAudit,
  metallurgyManifests: metallurgyAudit,
};
const report = buildCurriculumIntegrityReport({
  sourceCommit,
  registrations: STUDY_REGISTRATIONS,
  taxonomy,
  registryDocuments: registry.documents,
  searchDocuments: search.documents,
  siteNavigation: SITE_NAV,
  sectionMetrics,
  quantMetrics,
  placementAudit,
  integrityErrors: siteNavErrors,
  integrityWarnings,
  sourceAudits,
  sourceMetricsGlobal: {
    gameTheoryStageCount: GAME_THEORY_STAGES.length,
    gameTheoryTopicCount: GAME_THEORY_TOPICS.length,
    humanitiesGraphNodeCount: HUMANITIES_NODES.length,
    humanitiesPublishedNodeCount: HUMANITIES_NODES.filter((node) => node.status === "published").length,
    metallurgyCourseCount: metallurgyManifests.length,
    questionBankAuditCount: questionAudits.length + 1,
  },
});

// The report is a CI artifact, not learner-facing content.
await mkdir(resolve(ROOT, "reports"), { recursive: true });
await writeFile(REPORT_PATH, JSON.stringify(report, null, 2) + "\n", "utf8");

const bridge = {
  version: 1,
  sourceCommit,
  registryDocumentCount: registry.count,
  searchDocumentCount: search.documents.length,
  studyDisciplineCount: disciplines.length,
  navigationItemCount: navigation.length,
  disciplines,
  navigation,
};
await writeFile(BRIDGE_PATH, JSON.stringify(bridge, null, 2) + "\n", "utf8");

const findings = [
  "# Curriculum integrity audit",
  "",
  "Source commit: " + sourceCommit,
  "Sections: " + report.sectionCount,
  "Registry documents: " + report.registryDocumentCount,
  "Search documents: " + report.searchDocumentCount,
  "Hard errors: " + report.summary.errorCount,
  "Advisory warnings: " + report.summary.warningCount,
  "",
  "| Section | Readiness | Registered content | Registry docs | Search docs | Findings |",
  "| --- | --- | ---: | ---: | ---: | ---: |",
  ...report.sections.map((section) => "| " + section.title + " | " + section.curriculumReadiness
    + " | " + section.registeredContentCount
    + " | " + section.registryDocumentCount
    + " | " + section.searchDocumentCount
    + " | " + section.findings.length + " |"),
  "",
  "Quant Trading placement references: " + report.crossDiscipline.referenceCount
    + "; possible overlap reviews: " + report.crossDiscipline.duplicateCandidates.length
    + "; unresolved ownership: " + report.crossDiscipline.unresolvedOwnerCount,
  "",
  "Report artifact: reports/curriculum-integrity.json",
  "",
];
console.log(findings.join("\n"));
if (process.env.GITHUB_STEP_SUMMARY) {
  await appendFile(process.env.GITHUB_STEP_SUMMARY, "\n" + findings.join("\n") + "\n", "utf8");
}
if (report.errors.length) {
  throw new Error("Curriculum integrity audit found " + report.errors.length
    + " hard error(s). See reports/curriculum-integrity.json and the CI summary.");
}
console.log("Studies/content registry bridge and curriculum integrity audit passed.");
