import { appendFile, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { STUDY_REGISTRATIONS } from "../shared/studies/registrations.ts";
import { validateStudyRegistry, resolveStudyContentReference } from "../shared/studies/registry.ts";
import { buildStudyCurriculumStateIndex } from "../shared/studies/academic-taxonomy.mjs";
import { SITE_NAV } from "../shared/site-nav.mjs";
import { auditCurriculumQualityProfiles, validateCurriculumQualityParameterCatalog } from "../shared/studies/curriculum-quality-contract.mjs";
import { buildCurriculumQualityDependencyGraph } from "../shared/studies/curriculum-quality-dependencies.mjs";
import { auditCurriculumQualityIllustrationAssets } from "../shared/studies/curriculum-quality-assets.mjs";
import {
  buildCurriculumIntegrityReport,
  checkExternalResourceReachability,
} from "../shared/studies/curriculum-integrity.mjs";
import { QUANT_TRADING_TOPICS } from "../quant-trading/topics.mjs";
import { QUANT_TOPIC_RESOURCES } from "../quant-trading/resources.mjs";
import { MATH_AREAS, TOPIC_MATH_SUPPORT } from "../quant-trading/math-links.mjs";

const ROOT = resolve(".");
const REGISTRY_PATH = resolve(ROOT, "content-registry.json");
const SEARCH_PATH = resolve(ROOT, "search-index.json");
const OUTPUT_PATH = resolve(ROOT, "content-registration-map.json");
const AUDIT_PATH = resolve(ROOT, "curriculum-integrity-report.json");

function normalizeRoute(route) {
  const path = String(route ?? "/").split(/[?#]/, 1)[0];
  const rooted = "/" + path.replace(/^\/+/, "");
  return rooted === "/" ? "/" : rooted.replace(/\/+$/, "") + "/";
}

function navigationRoute(item) {
  const path = String(item.path ?? "").split(/[?#]/, 1)[0];
  return normalizeRoute(path ? (path.startsWith("/") ? path : "/" + path) : "/");
}

const registrationErrors = validateStudyRegistry(STUDY_REGISTRATIONS);
const catalogErrors = validateCurriculumQualityParameterCatalog();
if (catalogErrors.length) throw new Error("Curriculum quality parameter catalog is invalid:\n" + catalogErrors.map(error => "- " + error).join("\n"));
const qualityProfileReport = auditCurriculumQualityProfiles(STUDY_REGISTRATIONS);
const illustrationAssetFileReport = await auditCurriculumQualityIllustrationAssets(STUDY_REGISTRATIONS, {root:ROOT});
qualityProfileReport.findings.push(...illustrationAssetFileReport.findings);
qualityProfileReport.summary.illustrationAssetFiles = illustrationAssetFileReport.summary;
for (const profile of qualityProfileReport.profiles) {
  const findings = illustrationAssetFileReport.findings.filter(item =>
    item.sectionId === profile.disciplineId && item.profileId === profile.profileId);
  const errors = findings.filter(item => item.severity === "error").length;
  const warnings = findings.filter(item => item.severity === "warning").length;
  profile.errorCount += errors;
  profile.warningCount += warnings;
  if (errors) {
    profile.qualityStatus = "failed";
    profile.readyForOwnerDecision = false;
  } else if (warnings && profile.qualityStatus === "ready-for-owner-decision") {
    profile.qualityStatus = "needs-review";
    profile.readyForOwnerDecision = false;
  }
}
qualityProfileReport.summary.failedProfileCount = qualityProfileReport.profiles.filter(item => item.qualityStatus === "failed").length;
qualityProfileReport.summary.needsReviewProfileCount = qualityProfileReport.profiles.filter(item => item.qualityStatus === "needs-review").length;
qualityProfileReport.summary.notReadyProfileCount = qualityProfileReport.profiles.filter(item => item.qualityStatus === "not-ready").length;
qualityProfileReport.summary.readyForOwnerDecisionCount = qualityProfileReport.profiles.filter(item => item.readyForOwnerDecision).length;
qualityProfileReport.summary.certifiedProfileCount = 0;
qualityProfileReport.summary.errorCount = qualityProfileReport.findings.filter(item => item.severity === "error").length;
qualityProfileReport.summary.warningCount = qualityProfileReport.findings.filter(item => item.severity === "warning").length;
const qualityDependencyGraph = buildCurriculumQualityDependencyGraph(STUDY_REGISTRATIONS);
qualityProfileReport.dependencyGraph = qualityDependencyGraph;
qualityProfileReport.summary.dependencyGraph = qualityDependencyGraph.summary;
if (process.env.CURRICULUM_QUALITY_PROFILES_ONLY === "true") {
  // Empty-workspace remains a supported contract, but no current registered
  // course is empty. Its behavior is covered by synthetic contract fixtures.
  const requiredPilotUnitKinds = ["course","programme","applied-module","resource-directory"];
  const actualPilotUnitKinds = new Set(qualityProfileReport.profiles.map(profile => profile.unitKind));
  const missingPilotUnitKinds = requiredPilotUnitKinds.filter(kind => !actualPilotUnitKinds.has(kind));
  if (registrationErrors.length || qualityProfileReport.summary.errorCount || missingPilotUnitKinds.length) {
    throw new Error("Curriculum quality profile audit failed: "
      + (registrationErrors.length + qualityProfileReport.summary.errorCount) + " hard error(s); missing pilot kinds: "
      + (missingPilotUnitKinds.join(", ") || "none") + ".");
  }
  console.log("Curriculum quality profiles: " + qualityProfileReport.summary.profileCount
    + " | hard errors: 0 | review findings: " + qualityProfileReport.summary.warningCount);
  console.log("Unit kinds: " + [...new Set(qualityProfileReport.profiles.map(profile => profile.unitKind))].sort().join(", "));
  console.log("Local illustration files: " + illustrationAssetFileReport.summary.checkedAssetCount
    + " checked | " + illustrationAssetFileReport.summary.missingAssetCount + " missing | "
    + illustrationAssetFileReport.summary.invalidAssetCount + " invalid");
  console.log("Evidence dependency graph: " + qualityDependencyGraph.summary.nodeCount
    + " nodes | " + qualityDependencyGraph.summary.dependencyCount + " edges | "
    + qualityDependencyGraph.summary.unresolvedDependencyCount + " unresolved references | "
    + qualityDependencyGraph.summary.cycleCount + " cycles | "
    + qualityDependencyGraph.summary.issueCount + " structural issues");
  process.exit(0);
}
const registry = JSON.parse(await readFile(REGISTRY_PATH, "utf8"));
if (!Array.isArray(registry.documents) || registry.count !== registry.documents.length) {
  throw new Error("Content registry is missing or inconsistent. Run the content engine first.");
}

const searchIndex = JSON.parse(await readFile(SEARCH_PATH, "utf8"));
if (!Array.isArray(searchIndex.documents) || searchIndex.count !== searchIndex.documents.length) {
  throw new Error("Search index is missing or inconsistent. Run the content engine first.");
}
const catalogueSource = await readFile(resolve(ROOT, "studies-catalog.js"), "utf8");
const cataloguePrefix = "globalThis.LIMITLESS_STUDIES_CATALOG = ";
const catalogueStart = catalogueSource.indexOf(cataloguePrefix);
const catalogueJsonStart = catalogueStart < 0 ? -1 : catalogueStart + cataloguePrefix.length;
const catalogueJsonEnd = catalogueJsonStart < 0 ? -1 : catalogueSource.indexOf(";\n", catalogueJsonStart);
if (catalogueJsonStart < 0 || catalogueJsonEnd < 0) {
  throw new Error("Generated Studies catalogue is missing its canonical JSON projection.");
}
const studyCatalog = JSON.parse(catalogueSource.slice(catalogueJsonStart, catalogueJsonEnd));
const taxonomy = JSON.parse(await readFile(resolve(ROOT, "shared/studies/academic-taxonomy.json"), "utf8"));
const referencesPrefix = "globalThis.LIMITLESS_STUDY_CONTENT_REFERENCES = ";
const referencesStart = catalogueSource.indexOf(referencesPrefix);
const referencesJsonStart = referencesStart < 0 ? -1 : referencesStart + referencesPrefix.length;
const referencesJsonEnd = referencesJsonStart < 0 ? -1 : catalogueSource.indexOf(";\n", referencesJsonStart);
if (referencesJsonStart < 0 || referencesJsonEnd < 0) {
  throw new Error("Generated Studies catalogue is missing resolved canonical content references.");
}
const generatedReferences = JSON.parse(catalogueSource.slice(referencesJsonStart, referencesJsonEnd));
const curriculumStates = buildStudyCurriculumStateIndex(taxonomy);
const quantRegistration = STUDY_REGISTRATIONS.find((registration) => registration.descriptor.id === "quant-trading");
const expectedQuantReferenceIds = QUANT_TRADING_TOPICS.map((topic) => topic.id).sort();
const actualQuantReferenceIds = Object.keys(generatedReferences.quantTrading ?? {}).sort();
if (JSON.stringify(actualQuantReferenceIds) !== JSON.stringify(expectedQuantReferenceIds)) {
  throw new Error("Generated Quant reference map must contain exactly one key for every registered Quant topic.");
}
const quantReferenceErrors = [];
if (!quantRegistration || !generatedReferences.quantTrading) {
  quantReferenceErrors.push("Quant Trading canonical reference projection is missing.");
} else {
  for (const topic of QUANT_TRADING_TOPICS) {
    const source = quantRegistration.content.find((item) => item.id === topic.id);
    const expected = source?.references ?? [];
    const projected = generatedReferences.quantTrading[topic.id] ?? [];
    if (projected.length !== expected.length) {
      quantReferenceErrors.push(topic.id + " has " + expected.length + " source references but "
        + projected.length + " generated references.");
      continue;
    }
    expected.forEach((reference, index) => {
      const resolved = resolveStudyContentReference(STUDY_REGISTRATIONS, reference, curriculumStates);
      const actual = projected[index];
      if (!resolved) {
        quantReferenceErrors.push(topic.id + " contains an unresolved source reference to "
          + reference.ownerDisciplineId + "::" + reference.canonicalContentId);
        return;
      }
      if (actual.ownerDisciplineId !== resolved.owner.id
        || actual.ownerTitle !== resolved.owner.title
        || actual.canonicalContentId !== resolved.content.id
        || actual.route !== resolved.route
        || actual.curriculumReadiness !== (resolved.curriculumState?.curriculumReadiness ?? null)
        || actual.purpose !== reference.purpose
        || actual.resolvedViaAlias !== resolved.resolvedViaAlias
        || actual.label !== reference.label
        || actual.usageNote !== reference.usageNote) {
        quantReferenceErrors.push(topic.id + " has a stale generated reference for "
          + reference.ownerDisciplineId + "::" + reference.canonicalContentId);
      }
      if ((resolved.curriculumState?.curriculumReadiness === "empty"
        || resolved.curriculumState?.curriculumReadiness === "planned"
        || resolved.curriculumState?.routeAvailability !== "available") && actual.route !== null) {
        quantReferenceErrors.push(topic.id + " links to an empty or unavailable curriculum as if it were usable.");
      }
    });
  }
}
if (quantReferenceErrors.length) {
  throw new Error("Quant canonical reference audit failed:\n" + quantReferenceErrors.map((error) => "- " + error).join("\n"));
}

const sourceCommit = process.env.CURRICULUM_AUDIT_SOURCE_SHA
  || process.env.GITHUB_SHA
  || "local-uncommitted";
let curriculumReport = buildCurriculumIntegrityReport({
  sourceCommit,
  registrations: STUDY_REGISTRATIONS,
  registrationErrors,
  taxonomy,
  studyCatalog,
  contentRegistry: registry,
  searchIndex,
  quantTradingTopics: QUANT_TRADING_TOPICS,
  quantTopicResources: QUANT_TOPIC_RESOURCES,
  mathAreas: MATH_AREAS,
  topicMathSupport: TOPIC_MATH_SUPPORT,
});
if (process.env.CURRICULUM_AUDIT_CHECK_EXTERNAL_LINKS === "true") {
  curriculumReport = await checkExternalResourceReachability(curriculumReport);
}
curriculumReport.qualityProfiles = qualityProfileReport;
curriculumReport.summary.qualityProfileCount = qualityProfileReport.summary.profileCount;
curriculumReport.summary.qualityProfileErrorCount = qualityProfileReport.summary.errorCount;
curriculumReport.summary.qualityProfileWarningCount = qualityProfileReport.summary.warningCount;
await writeFile(AUDIT_PATH, JSON.stringify(curriculumReport, null, 2) + "\n", "utf8");
const auditSummary = [
  "### Cross-section curriculum integrity audit",
  "",
  "Source commit: " + curriculumReport.sourceCommit,
  "Status: **" + curriculumReport.summary.status + "**",
  "Sections: " + curriculumReport.summary.sectionCount
    + " | Planned taxonomy nodes: " + curriculumReport.summary.plannedTaxonomyNodeCount,
  "Errors: " + curriculumReport.summary.errorCount
    + " | Warnings: " + curriculumReport.summary.warningCount
    + " | Exact duplicate candidates: " + curriculumReport.summary.duplicateContentCandidateCount,
  "",
  "| Section | Readiness | Content refs | Indexed docs | Missing items |",
  "|---|---:|---:|---:|---|",
  ...curriculumReport.sections.map((section) => "| " + section.title + " | " + section.readiness
    + " | " + section.registeredContentCount + " | " + section.indexedDocumentCount
    + " | " + (section.missingItems.join(", ") || "—") + " |"),
  "",
  "Quality profiles: " + qualityProfileReport.summary.profileCount
    + " | hard errors: " + qualityProfileReport.summary.errorCount
    + " | review findings: " + qualityProfileReport.summary.warningCount,
  "Profile unit kinds: " + [...new Set(qualityProfileReport.profiles.map(profile => profile.unitKind))].sort().join(", "),
  "Unprofiled registrations: " + qualityProfileReport.summary.unprofiledRegistrationIds.join(", "),
  "Local illustration files: " + illustrationAssetFileReport.summary.checkedAssetCount + " checked | "
    + illustrationAssetFileReport.summary.missingAssetCount + " missing | "
    + illustrationAssetFileReport.summary.invalidAssetCount + " invalid",
  "Evidence dependency graph: " + qualityDependencyGraph.summary.nodeCount + " nodes | "
    + qualityDependencyGraph.summary.dependencyCount + " edges | "
    + qualityDependencyGraph.summary.unresolvedDependencyCount + " unresolved | "
    + qualityDependencyGraph.summary.cycleCount + " cycles | "
    + qualityDependencyGraph.summary.issueCount + " structural issues",
  "Report artifact: curriculum-integrity-report.json",
  "Progress inspection: prohibited; only static source IDs and synthetic fixtures are used.",
  "",
].join("\n");
if (process.env.GITHUB_STEP_SUMMARY) {
  await appendFile(process.env.GITHUB_STEP_SUMMARY, auditSummary, "utf8");
}
console.log(auditSummary);
if (curriculumReport.summary.errorCount || qualityProfileReport.summary.errorCount) {
  for (const finding of curriculumReport.findings.filter((item) => item.severity === "error")) {
    console.error(finding.code + ": " + finding.message);
  }
  throw new Error("Curriculum integrity/profile audit found " + (curriculumReport.summary.errorCount + qualityProfileReport.summary.errorCount)
    + " hard error(s). See curriculum-integrity-report.json and the workflow summary.");
}
const documentsByRoute = new Map();
for (const document of registry.documents) {
  const route = normalizeRoute(document.url);
  if (!documentsByRoute.has(route)) documentsByRoute.set(route, []);
  documentsByRoute.get(route).push(document);
}

const disciplines = STUDY_REGISTRATIONS.map((registration) => {
  const { descriptor, content, pathways } = registration;
  const route = normalizeRoute(descriptor.route);
  const routeDocument = (documentsByRoute.get(route) || [])
    .find((document) => document.category === descriptor.title);
  const categoryDocuments = registry.documents.filter((document) => document.category === descriptor.title);
  const routeAvailability = curriculumStates.get(descriptor.id)?.routeAvailability ?? "not-placed";
  const registrationRoutePlanned = descriptor.status === "planned";
  const taxonomyRoutePlanned = routeAvailability === "planned";
  if (registrationRoutePlanned !== taxonomyRoutePlanned) {
    throw new Error("Studies registration and taxonomy disagree about planned route status: "
      + descriptor.title + " -> " + route);
  }
  const routeIsPlanned = registrationRoutePlanned && taxonomyRoutePlanned;
  if (!routeDocument && !routeIsPlanned) {
    throw new Error("Studies discipline route is not represented in the content registry: "
      + descriptor.title + " -> " + route);
  }
  if (routeDocument && routeIsPlanned) {
    throw new Error("A Studies route marked planned is already present in the content registry: "
      + descriptor.title + " -> " + route);
  }
  if (!categoryDocuments.length && !routeIsPlanned) {
    throw new Error("No content documents found for Studies discipline: " + descriptor.title);
  }
  const contentKinds = {};
  for (const item of content) contentKinds[item.kind] = (contentKinds[item.kind] || 0) + 1;
  return {
    id: descriptor.id,
    title: descriptor.title,
    status: descriptor.status,
    route,
    routeAvailability,
    routePublicationStatus: routeIsPlanned ? "planned-not-published" : "indexed",
    routeDocumentId: routeDocument?.id ?? null,
    registeredContentCount: content.length,
    contentKinds,
    pathwayCount: pathways.length,
    registryDocumentCount: categoryDocuments.length,
    sourceGroups: [...new Set(categoryDocuments.map((document) => document.sourceGroup))].sort(),
  };
});

const navigation = SITE_NAV.map((item) => {
  const route = navigationRoute(item);
  const candidates = documentsByRoute.get(route) || [];
  if (!candidates.length) {
    throw new Error("Global navigation target is not represented in the content registry: "
      + item.key + " -> " + route);
  }
  return {
    key: item.key,
    label: item.label,
    route,
    targetDocumentId: candidates[0].id,
    targetCategory: candidates[0].category,
  };
});

const result = {
  version: 1,
  generatedAt: new Date().toISOString(),
  registryDocumentCount: registry.count,
  studyDisciplineCount: disciplines.length,
  navigationItemCount: navigation.length,
  disciplines,
  navigation,
};
await writeFile(OUTPUT_PATH, JSON.stringify(result, null, 2) + "\n", "utf8");

console.log("Studies/content registry bridge validated.");
console.log("Disciplines: " + disciplines.length + " | Navigation destinations: " + navigation.length);
for (const discipline of disciplines) {
  console.log("  " + discipline.title + ": " + discipline.registryDocumentCount
    + " indexed docs, " + discipline.registeredContentCount + " registered items, route " + discipline.route);
}
console.log("Generated content-registration-map.json.");
