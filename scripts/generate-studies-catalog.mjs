import { writeFile, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { STUDY_REGISTRATIONS } from "../shared/studies/registrations.ts";
import { validateStudyRegistry, resolveStudyContentReference } from "../shared/studies/registry.ts";
import { buildStudyCurriculumStateIndex, flattenAcademicTaxonomy } from "../shared/studies/academic-taxonomy.mjs";

const registrations = STUDY_REGISTRATIONS;
const errors = validateStudyRegistry(registrations);
if (errors.length) {
  throw new Error("Invalid Studies registry:\n" + errors.map((error) => "- " + error).join("\n"));
}

// Directory classification comes from the canonical taxonomy; registrations own content.
const taxonomy = JSON.parse(await readFile(resolve("shared/studies/academic-taxonomy.json"), "utf8"));
const taxonomyNodes = flattenAcademicTaxonomy(taxonomy);
const taxonomyNodeById = new Map(taxonomyNodes.map((node) => [node.id, node]));
function findDirectoryForRegistration(registrationId) {
  let node = taxonomyNodes.find((candidate) => candidate.registrationId === registrationId);
  while (node && node.kind !== "directory") node = node.parentId ? taxonomyNodeById.get(node.parentId) : null;
  return node ?? null;
}
const directoryByRegistrationId = new Map(registrations.map((registration) => {
  const directory = findDirectoryForRegistration(registration.descriptor.id);
  if (!directory) throw new Error("No canonical taxonomy directory for registration: " + registration.descriptor.id);
  return [registration.descriptor.id, { id: directory.id, title: directory.title }];
}));

const catalogue = registrations.map(({ descriptor, content, completionSource }) => ({
  kind: descriptor.kind ?? "discipline",
  directoryId: directoryByRegistrationId.get(descriptor.id).id,
  directoryTitle: directoryByRegistrationId.get(descriptor.id).title,
  id: descriptor.id,
  title: descriptor.title,
  description: descriptor.description,
  href: descriptor.route.split("/").filter(Boolean).join("/") + "/",
  status: descriptor.status === "active" ? "beta" : "soon",
  symbol: descriptor.id === "probability" ? "◇" : descriptor.id === "statistics" ? "σ" : descriptor.id === "logical-reasoning" ? "⊢" : descriptor.id === "linear-algebra" ? "⊞" : descriptor.id === "metallurgy" ? "⚗" : descriptor.id === "quant-trading" ? "⌁" : descriptor.id === "game-theory" ? "♟" : descriptor.id === "humanities" ? "◎" : descriptor.id === "calculus" ? "∫" : descriptor.id === "combinatorics" ? "C" : descriptor.id === "computer-science" ? "⌘" : descriptor.id === "chess" ? "♞" : "✧",
  courses: content.filter((item) => item.kind === "course").map(({ id, title, route, capabilities, symbol }) => ({
    id, title, route, capabilities: capabilities ?? [], symbol,
  })),
  // Publish only source-owned structural metadata for the read-only dashboard.
  // Lesson bodies, questions, answers and learner progress are never copied here.
  content: content.map(({ id, kind, title, description, route, parentId, capabilities }) => ({
    id,
    kind,
    title: title ?? id,
    ...(description ? { description } : {}),
    ...(route ? { route } : {}),
    ...(parentId ? { parentId } : {}),
    ...(capabilities ? { capabilities: [...capabilities] } : {}),
  })),
  capabilities: [...descriptor.capabilities],
  ...(completionSource ? {
    completion: {
      type: completionSource.type,
      storageKey: completionSource.storageKey,
      field: completionSource.field,
      contentKind: completionSource.contentKind,
      totalContent: content.filter((item) => item.kind === completionSource.contentKind).length,
    },
  } : {}),
}));

// Publish resolved, taxonomy-aware cross-discipline references for browser consumers.
const curriculumStates = buildStudyCurriculumStateIndex(taxonomy);
const quantRegistration = registrations.find((registration) => registration.descriptor.id === "quant-trading");
if (!quantRegistration) throw new Error("Quant Trading registration is missing.");
const quantTradingReferences = Object.fromEntries(quantRegistration.content
  .filter((item) => item.kind === "topic")
  .map((item) => [item.id, (item.references ?? []).map((reference) => {
    const resolved = resolveStudyContentReference(registrations, reference, curriculumStates);
    if (!resolved) {
      throw new Error("Unresolved Quant Trading reference: " + item.id + " -> "
        + reference.ownerDisciplineId + "::" + reference.canonicalContentId);
    }
    return {
      ownerDisciplineId: resolved.owner.id,
      ownerTitle: resolved.owner.title,
      canonicalContentId: resolved.content.id,
      label: reference.label,
      purpose: reference.purpose,
      usageNote: reference.usageNote,
      route: resolved.route,
      curriculumReadiness: resolved.curriculumState?.curriculumReadiness ?? null,
      resolvedViaAlias: resolved.resolvedViaAlias,
    };
  })]));

// The CP Learning Centre is a separate checklist, not a Studies registration.
// Derive its valid module IDs from the source catalogue so the homepage uses
// the same denominator and keys as the interactive checklist.
const cpSource = await readFile(resolve("codeforces-red/cp-learning-centre.js"), "utf8");
const cpModulesMatch = /const modules=\[([\s\S]*?)\n  \];/.exec(cpSource);
const cpKeyMatch = /const KEY='([^']+)'/.exec(cpSource);
if (!cpModulesMatch || !cpKeyMatch) {
  throw new Error("Could not read the CP Learning Centre progress contract.");
}
const cpModuleIds = [...cpModulesMatch[1].matchAll(/\{stage:'[^']+',id:'([^']+)'/g)].map((match) => match[1]);
if (cpModuleIds.length !== 30 || new Set(cpModuleIds).size !== cpModuleIds.length) {
  throw new Error("CP Learning Centre module catalogue must contain exactly 30 unique IDs.");
}
const progressTrackers = {
  cpLearningCentre: {
    title: "Competitive Programming Learning Centre",
    href: "codeforces-red/#learning",
    storageKey: cpKeyMatch[1],
    moduleIds: cpModuleIds,
    checkpoints: ["concept", "cpp", "practice"],
  },
};

const output = "/* Generated from app-owned Studies registrations. Do not edit by hand. */\n/* Structural metadata only; no lesson bodies, question payloads or learner progress. */\n"
  + "globalThis.LIMITLESS_STUDIES_CATALOG = "
  + JSON.stringify(catalogue, null, 2)
  + ";\n"
  + "globalThis.LIMITLESS_STUDY_PROGRESS_TRACKERS = "
  + JSON.stringify(progressTrackers, null, 2)
  + ";\n"
  + "globalThis.LIMITLESS_STUDY_CONTENT_REFERENCES = "
  + JSON.stringify({ quantTrading: quantTradingReferences }, null, 2)
  + ";\n";
// Project source-owned curriculum quality profiles into a structural dashboard inventory.
// Evidence IDs are resolved only against registered content; topic/outcome IDs are not
// misrepresented as lesson links, and no learner-facing payload or progress is copied.
const evidenceKinds = ["teaching", "demonstration", "practice", "assessment"];

function isWithinProfileUnit(item, unitId, registration, contentById) {
  if (unitId === registration.descriptor.id) return true;
  let parentId = item.parentId;
  const seen = new Set([item.id]);
  while (parentId && !seen.has(parentId)) {
    if (parentId === unitId) return true;
    seen.add(parentId);
    parentId = contentById.get(parentId)?.parentId;
  }
  return false;
}

function summarizeTopicEvidence(topicEvidence) {
  const concepts = topicEvidence.flatMap((topic) => Array.isArray(topic.concepts) ? topic.concepts : []);
  return {
    topicEvidenceRecordCount: topicEvidence.length,
    topicsWithConceptsCount: topicEvidence.filter((topic) => Array.isArray(topic.concepts) && topic.concepts.length > 0).length,
    conceptCount: concepts.length,
    canonicalElementCount: concepts.reduce((total, concept) => total + (Array.isArray(concept.canonicalElements) ? concept.canonicalElements.length : 0), 0),
    illustrationAssetCount: concepts.reduce((total, concept) => total + (Array.isArray(concept.illustration?.assets) ? concept.illustration.assets.length : 0), 0),
    workedExampleCount: concepts.reduce((total, concept) => total + (Array.isArray(concept.workedExamples) ? concept.workedExamples.length : 0), 0),
    practiceFamilyCount: concepts.reduce((total, concept) => total + (Array.isArray(concept.practiceFamilies) ? concept.practiceFamilies.length : 0), 0),
  };
}

const curriculumEvidence = {
  source: "shared/studies/registrations.ts",
  semantics: "Mapped evidence means a source reference exists; it is not a quality, mastery or certification claim.",
  disciplines: registrations
    .filter((registration) => Array.isArray(registration.curriculumQualityProfiles) && registration.curriculumQualityProfiles.length > 0)
    .map((registration) => {
      const contentById = new Map(registration.content.map((item) => [item.id, item]));
      const topics = {};
      const lessons = {};
      const profiles = registration.curriculumQualityProfiles.map((profile) => {
        const scopedTopics = registration.content.filter((item) =>
          item.kind === "topic" && isWithinProfileUnit(item, profile.unitId, registration, contentById));
        const scopedLessons = registration.content.filter((item) =>
          item.kind === "lesson" && isWithinProfileUnit(item, profile.unitId, registration, contentById));
        const scopedTopicIds = new Set(scopedTopics.map((item) => item.id));
        const scopedLessonIds = new Set(scopedLessons.map((item) => item.id));
        const topicEvidence = Array.isArray(profile.topicEvidence) ? profile.topicEvidence : [];
        const topicEvidenceSummary = summarizeTopicEvidence(topicEvidence);
        const outcomeEvidence = Object.fromEntries(evidenceKinds.map((kind) => [
          kind,
          (profile.outcomes || []).filter((outcome) =>
            Array.isArray(outcome.evidence?.[kind]) && outcome.evidence[kind].length > 0).length,
        ]));
        const lessonIdsByKind = Object.fromEntries(evidenceKinds.map((kind) => {
          const ids = new Set();
          for (const outcome of profile.outcomes || []) {
            for (const contentId of outcome.evidence?.[kind] || []) {
              if (scopedLessonIds.has(contentId)) ids.add(contentId);
            }
          }
          return [kind, ids];
        }));
        const lessonEvidence = Object.fromEntries(evidenceKinds.map((kind) => [kind, lessonIdsByKind[kind].size]));

        for (const topic of topicEvidence) {
          if (!scopedTopicIds.has(topic.topicId)) continue;
          if (topics[topic.topicId] && topics[topic.topicId].profileId !== profile.profileId) {
            throw new Error("Multiple curriculum quality profiles map the same topic: "
              + registration.descriptor.id + "::" + topic.topicId);
          }
          const conceptSummary = summarizeTopicEvidence([topic]);
          topics[topic.topicId] = {
            profileId: profile.profileId,
            mapped: true,
            conceptCount: conceptSummary.conceptCount,
            canonicalElementCount: conceptSummary.canonicalElementCount,
            illustrationAssetCount: conceptSummary.illustrationAssetCount,
            workedExampleCount: conceptSummary.workedExampleCount,
            practiceFamilyCount: conceptSummary.practiceFamilyCount,
          };
        }

        for (const lessonId of scopedLessonIds) {
          const mappedKinds = evidenceKinds.filter((kind) => lessonIdsByKind[kind].has(lessonId));
          if (!mappedKinds.length) continue;
          if (lessons[lessonId] && lessons[lessonId].profileId !== profile.profileId) {
            throw new Error("Multiple curriculum quality profiles map the same lesson: "
              + registration.descriptor.id + "::" + lessonId);
          }
          const existing = lessons[lessonId] || {
            profileId: profile.profileId, mapped: true,
            teaching: false, demonstration: false, practice: false, assessment: false,
          };
          for (const kind of mappedKinds) existing[kind] = true;
          lessons[lessonId] = existing;
        }

        const references = Array.isArray(profile.references) ? profile.references : [];
        return {
          unitId: profile.unitId,
          profileId: profile.profileId,
          title: profile.title,
          revision: profile.profileRevision,
          profileStatus: profile.review?.profileStatus || "draft",
          scopeReviewStatus: profile.scope?.scopeReviewStatus || "pending",
          prerequisiteReviewStatus: profile.prerequisiteReviewStatus || "pending",
          accessibilityReviewStatus: profile.accessibilityReview?.status || "pending",
          independentSampleStatus: profile.review?.independentSampleStatus || "pending",
          referenceCount: references.length,
          verifiedReferenceCount: references.filter((reference) => reference.verificationStatus === "verified").length,
          pendingReferenceCount: references.filter((reference) => reference.verificationStatus === "pending").length,
          outcomeCount: (profile.outcomes || []).length,
          outcomeEvidence,
          lessonCount: scopedLessons.length,
          lessonEvidence,
          topicCount: scopedTopics.length,
          ...topicEvidenceSummary,
          sourceRevision: profile.sourceEvidence?.sourceRevision ?? null,
          lastVerifiedAt: profile.sourceEvidence?.lastVerifiedAt ?? null,
        };
      });
      return { disciplineId: registration.descriptor.id, profiles, topics, lessons };
    }),
};

const evidenceOutput = "/* Generated from app-owned curriculum quality profiles. Do not edit by hand. */\n"
  + "/* Structural evidence links only; no lesson bodies, questions, answers or learner progress. */\n"
  + "globalThis.LIMITLESS_CURRICULUM_EVIDENCE = "
  + JSON.stringify(curriculumEvidence, null, 2)
  + ";\n";
const outputPath = resolve("studies-catalog.js");
const evidenceOutputPath = resolve("internal/dev-dashboard/curriculum-evidence-catalog.js");

if (process.argv.includes("--write")) {
  await Promise.all([
    writeFile(outputPath, output, "utf8"),
    writeFile(evidenceOutputPath, evidenceOutput, "utf8"),
  ]);
  process.stdout.write("Wrote studies-catalog.js and internal/dev-dashboard/curriculum-evidence-catalog.js\n");
} else {
  const [existing, existingEvidence] = await Promise.all([
    readFile(outputPath, "utf8").catch(() => ""),
    readFile(evidenceOutputPath, "utf8").catch(() => ""),
  ]);
  const stale = [];
  if (existing !== output) stale.push("studies-catalog.js");
  let existingEvidenceMatches = false;
  try {
    const assignment = "globalThis.LIMITLESS_CURRICULUM_EVIDENCE =";
    const assignmentIndex = existingEvidence.indexOf(assignment);
    if (assignmentIndex >= 0) {
      const serialized = existingEvidence.slice(assignmentIndex + assignment.length).trim().replace(/;$/, "");
      const canonicalize = (value) => {
        if (Array.isArray(value)) return value.map(canonicalize);
        if (value && typeof value === "object") {
          return Object.fromEntries(Object.keys(value).sort().map((key) => [key, canonicalize(value[key])]));
        }
        return value;
      };
      existingEvidenceMatches = JSON.stringify(canonicalize(JSON.parse(serialized)))
        === JSON.stringify(canonicalize(curriculumEvidence));
    }
  } catch {
    existingEvidenceMatches = false;
  }
  if (!existingEvidenceMatches) stale.push("internal/dev-dashboard/curriculum-evidence-catalog.js");
  if (stale.length) {
    process.stderr.write(stale.join(" and ") + " are stale. Run the generator with --write and commit the result.\n");
    process.exitCode = 1;
  } else {
    process.stdout.write("Studies and curriculum evidence catalogues are current and registrations are valid.\n");
  }
}
