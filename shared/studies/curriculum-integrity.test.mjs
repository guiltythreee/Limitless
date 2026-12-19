import assert from "node:assert/strict";
import "./curriculum-quality-lesson-archetypes.test.mjs";
import {
  buildCurriculumIntegrityReport,
  checkExternalResourceReachability,
} from "./curriculum-integrity.mjs";

const longLesson = ("A canonical mathematical explanation with definitions, assumptions, derivations, worked steps and interpretation. ")
  .repeat(8);

function fixture(overrides = {}) {
  const registrations = [
    {
      descriptor: {
        id: "mathematics",
        title: "Mathematics",
        description: "Foundational mathematics",
        route: "/mathematics",
        status: "active",
        capabilities: ["theory"],
      },
      content: [
        { id: "math-course", disciplineId: "mathematics", kind: "course" },
        { id: "probability-lesson", disciplineId: "mathematics", kind: "lesson" },
      ],
      completionSource: {
        type: "explicit-id-array",
        storageKey: "limitless-math-progress",
        field: "completed",
        contentKind: "lesson",
      },
      pathways: [{
        id: "mathematics-foundations",
        disciplineId: "mathematics",
        title: "Foundations",
        contentIds: ["probability-lesson"],
      }],
      // This function must never be called by the audit.
      readProgress() {
        throw new Error("Curriculum audit must not inspect learner progress");
      },
    },
    {
      descriptor: {
        id: "quant-trading",
        title: "Quant Trading",
        description: "Applied quantitative finance",
        route: "/quant-trading",
        status: "active",
        capabilities: ["theory"],
      },
      content: [
        { id: "qt-course", disciplineId: "quant-trading", kind: "course" },
        { id: "probability", disciplineId: "quant-trading", kind: "topic" },
      ],
      pathways: [{
        id: "quant-roadmap",
        disciplineId: "quant-trading",
        title: "Quant roadmap",
        contentIds: ["probability"],
      }],
    },
  ];

  const taxonomy = {
    directories: [
      {
        id: "studies-disciplines",
        title: "Studies",
        items: [{
          id: "mathematics",
          title: "Mathematics",
          registrationId: "mathematics",
          route: "mathematics/",
          status: "available",
          curriculumReadiness: "published",
          branches: [],
        }],
      },
      {
        id: "interdisciplinary-paths",
        title: "Interdisciplinary paths",
        items: [{
          id: "quant-trading",
          title: "Quant Trading",
          registrationId: "quant-trading",
          route: "quant-trading/",
          status: "available",
          branches: [],
        }],
      },
    ],
    tools: [],
  };

  const catalog = [
    {
      id: "mathematics",
      title: "Mathematics",
      href: "mathematics/",
      courses: [{ id: "math-course" }],
      completion: {
        type: "explicit-id-array",
        storageKey: "limitless-math-progress",
        field: "completed",
        contentKind: "lesson",
        totalContent: 1,
      },
    },
    { id: "quant-trading", title: "Quant Trading", href: "quant-trading/", courses: [{ id: "qt-course" }] },
  ];
  const registryDocuments = [
    { id: "math-page", title: "Mathematics", url: "/mathematics/", category: "Mathematics", source: "mathematics/index.html", sourceGroup: "published-html", kind: "page", topics: [] },
    { id: "math-lesson", title: "Probability lesson", url: "/mathematics/", category: "Mathematics", source: "mathematics/lessons.mjs#probability-lesson", sourceGroup: "mathematics-lessons", kind: "content", topics: [] },
    { id: "qt-page", title: "Quant Trading", url: "/quant-trading/", category: "Quant Trading", source: "quant-trading/index.html", sourceGroup: "published-html", kind: "page", topics: [] },
    { id: "qt-topic", title: "Probability in trading", url: "/quant-trading/#probability", category: "Quant Trading", source: "quant-trading/topics.mjs#probability", sourceGroup: "quant-trading-topics", kind: "content", topics: [] },
  ];
  const searchDocuments = registryDocuments.map((document) => ({
    ...document,
    content: document.source === "mathematics/lessons.mjs#probability-lesson"
      || document.source === "quant-trading/topics.mjs#probability"
      ? longLesson
      : document.title,
  }));

  return {
    sourceCommit: "abc123",
    registrations,
    registrationErrors: [],
    taxonomy,
    studyCatalog: catalog,
    contentRegistry: { count: registryDocuments.length, documents: registryDocuments },
    searchIndex: { count: searchDocuments.length, documents: searchDocuments },
    quantTradingTopics: [{ id: "probability", title: "Probability" }],
    quantTopicResources: {
      probability: {
        status: "sufficient",
        gap: "Advanced market-specific examples remain to be authored.",
        items: [
          { title: "Primary course", type: "Course", url: "https://example.org/course", use: "Learn the foundational probability results." },
          { title: "Problem set", type: "Practice", url: "https://example.org/problems", use: "Practise conditional probability and expectation." },
        ],
      },
    },
    mathAreas: {
      probability: { catalog: "mathematics", role: "Probability is the foundation for random variables and risk." },
      optimisation: { catalog: null, role: "Optimisation is an identified future mathematical destination." },
    },
    topicMathSupport: {
      probability: [["probability", "Conditioning and expectation underpin pricing and risk."]],
    },
    ...overrides,
  };
}

const clean = buildCurriculumIntegrityReport(fixture());
assert.equal(clean.summary.errorCount, 0, "a consistent source fixture must pass hard integrity checks");
assert.equal(clean.summary.sectionCount, 2);
assert.equal(clean.sections.find((section) => section.id === "mathematics").readiness, "published");
assert.equal(clean.sections.find((section) => section.id === "mathematics").contentKinds.lesson, 1);
assert.equal(clean.sections.find((section) => section.id === "mathematics").severity, "clear");
assert.equal(clean.sections.find((section) => section.id === "mathematics").findingCounts.errors, 0);
assert.equal(clean.sections.find((section) => section.id === "quant-trading").severity, "warning");
assert.equal(clean.crossDisciplinary.stableContentReferenceCoverage.status, "contract-defined-not-adopted");
assert.equal(clean.crossDisciplinary.stableContentReferenceCoverage.contractOwner, "issue-416");
assert.equal(clean.crossDisciplinary.stableContentReferenceCoverage.currentReferenceGranularity, "studies-catalogue-section");
assert.equal(clean.crossDisciplinary.stableContentReferenceCoverage.canonicalContentReferenceCount, 0);
assert.ok(clean.crossDisciplinary.topicSectionReferences.every((reference) =>
  reference.referenceKind === "studies-catalogue-section" && reference.targetCatalogueId));
assert.ok(clean.findings.some((finding) =>
  finding.code === "stable-content-reference-migration-not-established"
  && finding.sectionId === "quant-trading"
  && finding.requiredNextOwner === "issue-422"
  && finding.migrationWorkstream === "issue-422"));
assert.equal(clean.crossDisciplinary.destinations.find((item) => item.areaKey === "probability")
  .stableContentReferenceStatus, "contract-defined-not-adopted");
assert.equal(clean.crossDisciplinary.destinations.find((item) => item.areaKey === "probability").readiness, "published");
assert.equal(clean.crossDisciplinary.destinations.find((item) => item.areaKey === "optimisation").availability, "no-limitless-destination");
assert.equal(clean.summary.duplicateContentCandidateCount, 1,
  "long-form exact copies across an academic owner and a pathway must be review candidates");
assert.ok(clean.findings.some((finding) => finding.code === "mathematics-destination-not-implemented"));
assert.ok(clean.findings.some((finding) => finding.code === "cross-discipline-duplicate-content"));
assert.ok(clean.resourceLinks.every((link) => link.reachability === "not-checked"));
assert.equal(JSON.stringify(clean), JSON.stringify(buildCurriculumIntegrityReport(fixture())),
  "the source-only portion of the report must be deterministic");
assert.doesNotThrow(() => JSON.stringify(clean));
assert.equal(clean.policy.progressInspection, "prohibited");

const emptyDestination = fixture();
emptyDestination.taxonomy.directories[0].items[0].curriculumReadiness = "empty";
emptyDestination.registrations[0].content = [
  { id: "math-course", disciplineId: "mathematics", kind: "course" },
];
emptyDestination.registrations[0].pathways[0].contentIds = [];
delete emptyDestination.registrations[0].completionSource;
delete emptyDestination.studyCatalog[0].completion;
const emptyReport = buildCurriculumIntegrityReport(emptyDestination);
assert.ok(emptyReport.findings.some((finding) => finding.code === "curriculum-readiness-empty"));
assert.ok(emptyReport.findings.some((finding) => finding.code === "mathematics-destination-not-published"));
assert.equal(emptyReport.summary.errorCount, 0,
  "known empty curriculum destinations are advisories, not invented content or structural failures");
assert.equal(emptyReport.crossDisciplinary.destinations.find((item) => item.areaKey === "probability").availability, "not-confirmed-published");

const plannedChess = fixture();
plannedChess.registrations.push({
  descriptor: {
    id: "chess",
    kind: "learning-domain",
    title: "Chess",
    description: "One verified first-use puzzle",
    route: "/chess/",
    status: "planned",
    capabilities: ["practice"],
  },
  content: [
    { id: "chess-course", disciplineId: "chess", kind: "course", route: "/chess/" },
    { id: "chess-puzzle", disciplineId: "chess", kind: "practice-set", parentId: "chess-course" },
  ],
  pathways: [{ id: "chess-tactics", disciplineId: "chess", title: "Tactics", contentIds: ["chess-puzzle"] }],
});
plannedChess.taxonomy.directories.push({
  id: "games-strategy",
  title: "Games & Strategy",
  items: [{
    id: "chess",
    title: "Chess",
    kind: "learning-domain",
    registrationId: "chess",
    route: "chess/",
    status: "planned",
    curriculumReadiness: "partial",
  }],
});
plannedChess.studyCatalog.push({
  id: "chess",
  kind: "learning-domain",
  directoryId: "games-strategy",
  directoryTitle: "Games & Strategy",
  title: "Chess",
  href: "chess/",
  status: "soon",
  courses: [{ id: "chess-course", title: "Chess Trainer" }],
});
const plannedChessReport = buildCurriculumIntegrityReport(plannedChess);
assert.equal(plannedChessReport.summary.errorCount, 0,
  "A planned learning domain is a valid registry/catalogue entry before its public route is indexed");
const chessSection = plannedChessReport.sections.find((section) => section.id === "chess");
assert.equal(chessSection.registrationKind, "learning-domain");
assert.equal(chessSection.routeAvailability, "planned");
assert.equal(chessSection.publicRoutePublished, false);
assert.equal(chessSection.indexedDocumentCount, 0);
assert.equal(chessSection.indexedRouteDocument, false);
assert.ok(chessSection.missingItems.includes("public route not yet published"));
const publishedTooEarly = fixture();
publishedTooEarly.registrations.push(plannedChess.registrations.at(-1));
publishedTooEarly.taxonomy.directories.push(plannedChess.taxonomy.directories.at(-1));
publishedTooEarly.studyCatalog.push(plannedChess.studyCatalog.at(-1));
const prematureChessDoc = {
  id: "chess-page",
  title: "Chess",
  url: "/chess/",
  category: "Chess",
  source: "chess-source/out/index.html",
  sourceGroup: "published-html",
  kind: "page",
  topics: [],
};
publishedTooEarly.contentRegistry.documents.push(prematureChessDoc);
publishedTooEarly.contentRegistry.count++;
publishedTooEarly.searchIndex.documents.push({ ...prematureChessDoc, content: "Chess" });
publishedTooEarly.searchIndex.count++;
const prematureChessReport = buildCurriculumIntegrityReport(publishedTooEarly);
assert.ok(prematureChessReport.findings.some((finding) =>
  finding.code === "planned-learning-domain-indexed" && finding.sectionId === "chess"),
  "A planned learning domain must not appear in public search/content registries before release");

const orphanedPrerequisite = fixture();
orphanedPrerequisite.registrations[0].content.push({
  id: "dependent-lesson",
  disciplineId: "mathematics",
  kind: "lesson",
  prerequisiteIds: ["missing-prerequisite"],
});
const prerequisiteReport = buildCurriculumIntegrityReport(orphanedPrerequisite);
assert.ok(prerequisiteReport.findings.some((finding) => finding.code === "orphan-content-prerequisite"
  && finding.reference === "dependent-lesson"
  && finding.prerequisiteId === "missing-prerequisite"));

const orphanedPathway = fixture();
orphanedPathway.registrations[0].pathways[0].contentIds.push("deleted-lesson");
const orphanReport = buildCurriculumIntegrityReport(orphanedPathway);
assert.ok(orphanReport.findings.some((finding) => finding.code === "orphan-pathway-content-reference"
  && finding.reference === "mathematics-foundations" && finding.contentId === "deleted-lesson"));

const orphanedParent = fixture();
orphanedParent.registrations[0].content.push({
  id: "orphan-topic", disciplineId: "mathematics", kind: "topic", parentId: "missing-parent",
});
const parentReport = buildCurriculumIntegrityReport(orphanedParent);
assert.ok(parentReport.findings.some((finding) => finding.code === "orphan-content-parent"
  && finding.reference === "orphan-topic"));

const staleCrosswalk = fixture();
staleCrosswalk.topicMathSupport["retired-topic"] = [["probability", "This topic was removed."]];
const staleCrosswalkReport = buildCurriculumIntegrityReport(staleCrosswalk);
assert.ok(staleCrosswalkReport.findings.some((finding) => finding.code === "orphan-quant-mathematics-map"
  && finding.reference === "retired-topic"));

const missingIndexedTopic = fixture();
missingIndexedTopic.contentRegistry.documents = missingIndexedTopic.contentRegistry.documents
  .filter((document) => document.source !== "quant-trading/topics.mjs#probability");
missingIndexedTopic.contentRegistry.count = missingIndexedTopic.contentRegistry.documents.length;
missingIndexedTopic.searchIndex.documents = missingIndexedTopic.searchIndex.documents
  .filter((document) => document.source !== "quant-trading/topics.mjs#probability");
missingIndexedTopic.searchIndex.count = missingIndexedTopic.searchIndex.documents.length;
const missingTopicReport = buildCurriculumIntegrityReport(missingIndexedTopic);
assert.ok(missingTopicReport.findings.some((finding) => finding.code === "quant-topic-search-document-missing"));

const duplicateQuantTopic = fixture();
duplicateQuantTopic.quantTradingTopics.push({ id: "probability", title: "Duplicate probability topic" });
const duplicateQuantReport = buildCurriculumIntegrityReport(duplicateQuantTopic);
assert.ok(duplicateQuantReport.findings.some((finding) => finding.code === "duplicate-quant-topic-id"));

const duplicateRegistration = fixture();
duplicateRegistration.registrations.push({
  ...duplicateRegistration.registrations[0],
  descriptor: { ...duplicateRegistration.registrations[0].descriptor },
});
const duplicateRegistrationReport = buildCurriculumIntegrityReport(duplicateRegistration);
assert.ok(duplicateRegistrationReport.findings.some((finding) => finding.code === "duplicate-registration-id"));

const duplicateRegistry = fixture();
duplicateRegistry.contentRegistry.documents.push({ ...duplicateRegistry.contentRegistry.documents[0] });
duplicateRegistry.contentRegistry.count++;
const duplicateRegistryReport = buildCurriculumIntegrityReport(duplicateRegistry);
assert.ok(duplicateRegistryReport.findings.some((finding) => finding.code === "duplicate-registry-document-id"));

const duplicateSearch = fixture();
duplicateSearch.searchIndex.documents.push({ ...duplicateSearch.searchIndex.documents[0] });
duplicateSearch.searchIndex.count++;
const duplicateSearchReport = buildCurriculumIntegrityReport(duplicateSearch);
assert.ok(duplicateSearchReport.findings.some((finding) => finding.code === "duplicate-search-document-id"));

const duplicateCatalogue = fixture();
duplicateCatalogue.studyCatalog.push({ ...duplicateCatalogue.studyCatalog[0] });
const duplicateCatalogueReport = buildCurriculumIntegrityReport(duplicateCatalogue);
assert.ok(duplicateCatalogueReport.findings.some((finding) => finding.code === "duplicate-catalogue-id"));

const missingQuantResources = fixture();
delete missingQuantResources.quantTopicResources.probability;
const missingQuantResourcesReport = buildCurriculumIntegrityReport(missingQuantResources);
assert.ok(missingQuantResourcesReport.findings.some((finding) => finding.code === "quant-topic-resources-missing"
  && finding.reference === "probability"));

const missingCatalogue = fixture({ studyCatalog: [] });
const missingCatalogueReport = buildCurriculumIntegrityReport(missingCatalogue);
assert.ok(missingCatalogueReport.findings.some((finding) => finding.code === "catalog-entry-missing"));

const orphanCatalogue = fixture({
  studyCatalog: [{ id: "retired-registration", title: "Retired", href: "retired/", courses: [] }],
});
const orphanCatalogueReport = buildCurriculumIntegrityReport(orphanCatalogue);
assert.ok(orphanCatalogueReport.findings.some((finding) => finding.code === "orphan-catalogue-entry"
  && finding.reference === "retired-registration"));

const malformedResource = fixture();
malformedResource.quantTopicResources.probability.items[0].url = "http://example.org/insecure";
const malformedResourceReport = buildCurriculumIntegrityReport(malformedResource);
assert.ok(malformedResourceReport.findings.some((finding) => finding.code === "resource-link-metadata-invalid"
  && finding.url === "http://example.org/insecure"));

const invalidStudyCatalogue = fixture();
invalidStudyCatalogue.studyCatalog[0].href = "statistics/";
const catalogueReport = buildCurriculumIntegrityReport(invalidStudyCatalogue);
assert.ok(catalogueReport.findings.some((finding) => finding.code === "catalog-route-mismatch"
  && finding.sectionId === "mathematics"));

let progressReads = 0;
const noProgressReads = fixture();
noProgressReads.registrations[0].readProgress = () => {
  progressReads++;
  throw new Error("private learner state must remain outside the audit");
};
buildCurriculumIntegrityReport(noProgressReads);
assert.equal(progressReads, 0, "the audit must never invoke readProgress");


const invalidRegistration = buildCurriculumIntegrityReport(fixture({
  registrationErrors: ["mathematics has duplicate content ID probability-lesson"],
}));
assert.ok(invalidRegistration.findings.some((finding) => finding.code === "study-registration-invalid"
  && finding.severity === "error"));

const brokenCompletion = fixture();
brokenCompletion.studyCatalog[0].completion.totalContent = 99;
const completionReport = buildCurriculumIntegrityReport(brokenCompletion);
assert.ok(completionReport.findings.some((finding) => finding.code === "completion-catalogue-mismatch"
  && finding.sectionId === "mathematics"));

const missingResourceSource = fixture();
delete missingResourceSource.quantTopicResources.probability.items[0].type;
const missingResourceSourceReport = buildCurriculumIntegrityReport(missingResourceSource);
assert.ok(missingResourceSourceReport.findings.some((finding) => finding.code === "resource-link-metadata-invalid"));

const orphanTaxonomyRegistration = fixture();
orphanTaxonomyRegistration.taxonomy.directories[0].items[0].registrationId = "retired-registration";
const orphanTaxonomyReport = buildCurriculumIntegrityReport(orphanTaxonomyRegistration);
assert.ok(orphanTaxonomyReport.findings.some((finding) => finding.code === "orphan-taxonomy-registration"
  && finding.reference === "mathematics"));

const orphanCatalogueCourse = fixture();
orphanCatalogueCourse.studyCatalog[0].courses.push({ id: "removed-course" });
const orphanCatalogueCourseReport = buildCurriculumIntegrityReport(orphanCatalogueCourse);
assert.ok(orphanCatalogueCourseReport.findings.some((finding) => finding.code === "orphan-catalogue-course"
  && finding.reference === "removed-course"));

const reachability = buildCurriculumIntegrityReport(fixture());
const probed = await checkExternalResourceReachability(reachability, {
  retries: 0,
  fetchImpl: async () => ({ ok: false, status: 404 }),
});
assert.equal(probed.resourceLinks[0].reachability, "unreachable");
assert.ok(probed.findings.some((finding) => finding.code === "external-resource-unreachable"
  && finding.severity === "error" && finding.required === true));
assert.equal(probed.summary.status, "failed");
assert.equal(probed.resourceLinks[0].required, true,
  "curated resources are required by default unless a source record explicitly marks them optional");

const optional = buildCurriculumIntegrityReport(fixture());
for (const link of optional.resourceLinks) link.required = false;
const optionalReport = await checkExternalResourceReachability(optional, {
  retries: 0,
  fetchImpl: async () => ({ ok: false, status: 404 }),
});
assert.ok(optionalReport.findings.some((finding) => finding.code === "external-resource-unreachable"
  && finding.severity === "warning" && finding.required === false));
assert.equal(optionalReport.summary.errorCount, 0);

const blocked = buildCurriculumIntegrityReport(fixture());
const blockedReport = await checkExternalResourceReachability(blocked, {
  retries: 0,
  fetchImpl: async () => ({ ok: false, status: 403 }),
});
assert.equal(blockedReport.resourceLinks[0].reachability, "blocked");
assert.ok(blockedReport.findings.some((finding) => finding.code === "external-resource-check-blocked"
  && finding.severity === "warning"));
assert.equal(blockedReport.summary.errorCount, 0);
assert.equal(blockedReport.sections.find((section) => section.id === "quant-trading").severity, "warning");
assert.ok(blockedReport.sections.find((section) => section.id === "quant-trading").findingCounts.warnings > 0,
  "section severity must include external-resource findings");
const botChallenge = buildCurriculumIntegrityReport(fixture());
const botChallengeReport = await checkExternalResourceReachability(botChallenge, {
  retries: 0,
  fetchImpl: async () => ({ ok: false, status: 418 }),
});
assert.equal(botChallengeReport.resourceLinks[0].reachability, "blocked",
  "HTTP 418 must remain unconfirmed instead of being classified as a dead resource");
assert.ok(botChallengeReport.findings.some((finding) => finding.code === "external-resource-check-blocked"
  && finding.severity === "warning" && finding.result === "HTTP 418 does not establish whether the resource is unavailable"));
assert.equal(botChallengeReport.summary.errorCount, 0);

const headOnly404 = buildCurriculumIntegrityReport(fixture());
const methods = [];
const recovered = await checkExternalResourceReachability(headOnly404, {
  retries: 0,
  fetchImpl: async (_url, options) => {
    methods.push(options.method);
    return options.method === "HEAD" ? { ok: false, status: 404 } : { ok: true, status: 200 };
  },
});
assert.equal(methods.filter((method) => method === "HEAD").length, 2);
assert.equal(methods.filter((method) => method === "GET").length, 2);
assert.ok(recovered.resourceLinks.every((link) => link.reachability === "reachable"),
  "resources that reject HEAD but support ranged GET must be considered reachable");

const clientFailure = buildCurriculumIntegrityReport(fixture());
const unconfirmed = await checkExternalResourceReachability(clientFailure, {
  retries: 0,
  fetchImpl: async () => { throw new TypeError("network client failure"); },
});
assert.equal(unconfirmed.resourceLinks[0].reachability, "blocked");
assert.ok(unconfirmed.findings.some((finding) => finding.code === "external-resource-check-blocked"
  && finding.severity === "warning"));

const timeoutResult = buildCurriculumIntegrityReport(fixture());
const timedOut = await checkExternalResourceReachability(timeoutResult, {
  retries: 0,
  fetchImpl: async () => { const error = new Error("bounded probe timeout"); error.name = "TimeoutError"; throw error; },
});
assert.ok(timedOut.resourceLinks.every((link) => link.reachability === "blocked"));
assert.equal(timedOut.summary.resourceReachability.unreachable, 0,
  "timeouts are inconclusive and must not be reported as dead links");
assert.ok(timedOut.findings.some((finding) => finding.code === "external-resource-check-blocked"));

console.log("Curriculum integrity audit fixtures passed: structural, readiness, crosswalk, duplicate, resource and progress-safety checks.");
