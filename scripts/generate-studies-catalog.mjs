import { writeFile, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { STUDY_REGISTRATIONS } from "../shared/studies/registrations.ts";
import { validateStudyRegistry, resolveStudyContentReference } from "../shared/studies/registry.ts";
import { buildStudyCurriculumStateIndex } from "../shared/studies/academic-taxonomy.mjs";

const registrations = STUDY_REGISTRATIONS;
const errors = validateStudyRegistry(registrations);
if (errors.length) {
  throw new Error("Invalid Studies registry:\n" + errors.map((error) => "- " + error).join("\n"));
}

const catalogue = registrations.map(({ descriptor, content, completionSource }) => ({
  id: descriptor.id,
  title: descriptor.title,
  description: descriptor.description,
  href: descriptor.route.split("/").filter(Boolean).join("/") + "/",
  status: descriptor.status === "active" ? "beta" : "soon",
  symbol: descriptor.id === "probability" ? "◇" : descriptor.id === "statistics" ? "σ" : descriptor.id === "logical-reasoning" ? "⊢" : descriptor.id === "linear-algebra" ? "⊞" : descriptor.id === "metallurgy" ? "⚗" : descriptor.id === "quant-trading" ? "⌁" : descriptor.id === "game-theory" ? "♟" : descriptor.id === "humanities" ? "◎" : descriptor.id === "calculus" ? "∫" : descriptor.id === "combinatorics" ? "C" : descriptor.id === "computer-science" ? "⌘" : "✧",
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
const taxonomy = JSON.parse(await readFile(resolve("shared/studies/academic-taxonomy.json"), "utf8"));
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

const evidenceKinds = ["teaching", "demonstration", "practice", "assessment"];

function qualityProfileSummary(profile, content) {
  const topics = Array.isArray(profile.topicEvidence) ? profile.topicEvidence : [];
  const concepts = topics.flatMap((topic) => Array.isArray(topic.concepts) ? topic.concepts : []);
  const outcomes = Array.isArray(profile.outcomes) ? profile.outcomes : [];
  const references = Array.isArray(profile.references) ? profile.references : [];
  const lessonIds = new Set(content.filter((item) => item.kind === "lesson").map((item) => item.id));
  const outcomeEvidence = Object.fromEntries(evidenceKinds.map((kind) => [
    kind,
    outcomes.filter((outcome) => Array.isArray(outcome.evidence?.[kind]) && outcome.evidence[kind].length > 0).length,
  ]));
  const lessonEvidence = Object.fromEntries(evidenceKinds.map((kind) => [
    kind,
    new Set(outcomes.flatMap((outcome) => Array.isArray(outcome.evidence?.[kind]) ? outcome.evidence[kind] : [])
      .filter((contentId) => lessonIds.has(contentId))).size,
  ]));
  const parentById = new Map(content.map((item) => [item.id, item.parentId]));
  const isInProfileUnit = (item) => {
    let parentId = item.parentId;
    const seen = new Set([item.id]);
    while (parentId && !seen.has(parentId)) {
      if (parentId === profile.unitId) return true;
      seen.add(parentId);
      parentId = parentById.get(parentId);
    }
    return false;
  };
  const topicEvidenceByNode = buildTopicEvidenceById(profile, new Map(content.map((item) => [item.id, item])));
  const topicCount = content.filter((item) => item.kind === "topic" && isInProfileUnit(item)).length;
  const topicsWithConceptsCount = Object.values(topicEvidenceByNode).filter((topic) => topic.conceptCount > 0).length;
  return {
    unitId: profile.unitId,
    profileId: profile.profileId,
    title: profile.title,
    revision: profile.profileRevision,
    profileStatus: profile.review?.profileStatus ?? "draft",
    scopeReviewStatus: profile.scope?.scopeReviewStatus ?? "pending",
    prerequisiteReviewStatus: profile.prerequisiteReviewStatus ?? "pending",
    accessibilityReviewStatus: profile.accessibilityReview?.status ?? "pending",
    independentSampleStatus: profile.review?.independentSampleStatus ?? "pending",
    referenceCount: references.length,
    verifiedReferenceCount: references.filter((reference) => reference.verificationStatus === "verified").length,
    pendingReferenceCount: references.filter((reference) => reference.verificationStatus !== "verified").length,
    outcomeCount: outcomes.length,
    outcomeEvidence,
    lessonCount: content.filter((item) => item.kind === "lesson" && isInProfileUnit(item)).length,
    lessonEvidence,
    topicCount,
    topicEvidenceRecordCount: topics.length,
    topicsWithConceptsCount,
    conceptCount: concepts.length,
    canonicalElementCount: concepts.reduce((sum, concept) => sum + (Array.isArray(concept.canonicalElements) ? concept.canonicalElements.length : 0), 0),
    illustrationAssetCount: concepts.reduce((sum, concept) => sum + (Array.isArray(concept.illustration?.assets) ? concept.illustration.assets.length : 0), 0),
    workedExampleCount: concepts.reduce((sum, concept) => sum + (Array.isArray(concept.workedExamples) ? concept.workedExamples.length : 0), 0),
    practiceFamilyCount: concepts.reduce((sum, concept) => sum + (Array.isArray(concept.practiceFamilies) ? concept.practiceFamilies.length : 0), 0),
    sourceRevision: profile.sourceEvidence?.sourceRevision ?? null,
    lastVerifiedAt: profile.sourceEvidence?.lastVerifiedAt ?? null,
  };
}

function buildLessonEvidenceById(profile, contentById) {
  const byId = new Map();
  for (const outcome of Array.isArray(profile.outcomes) ? profile.outcomes : []) {
    for (const kind of evidenceKinds) {
      for (const contentId of Array.isArray(outcome.evidence?.[kind]) ? outcome.evidence[kind] : []) {
        if (contentById.get(contentId)?.kind !== "lesson") continue;
        const entry = byId.get(contentId) || {
          profileId: profile.profileId, mapped: true,
          teaching: false, demonstration: false, practice: false, assessment: false,
        };
        entry[kind] = true;
        byId.set(contentId, entry);
      }
    }
  }
  return Object.fromEntries(byId);
}

function buildTopicEvidenceById(profile, contentById) {
  const byId = {};
  for (const topic of Array.isArray(profile.topicEvidence) ? profile.topicEvidence : []) {
    let topicNode = contentById.get(topic.topicId);
    if (topicNode?.kind !== "topic") topicNode = null;
    if (!topicNode && topic.evidenceContentId) {
      const anchor = contentById.get(topic.evidenceContentId);
      const parent = anchor?.parentId ? contentById.get(anchor.parentId) : null;
      if (parent?.kind === "topic") topicNode = parent;
    }
    if (!topicNode) continue;
    const concepts = Array.isArray(topic.concepts) ? topic.concepts : [];
    byId[topicNode.id] = {
      profileId: profile.profileId,
      mapped: true,
      conceptCount: concepts.length,
      canonicalElementCount: concepts.reduce((sum, concept) => sum + (Array.isArray(concept.canonicalElements) ? concept.canonicalElements.length : 0), 0),
      illustrationAssetCount: concepts.reduce((sum, concept) => sum + (Array.isArray(concept.illustration?.assets) ? concept.illustration.assets.length : 0), 0),
      workedExampleCount: concepts.reduce((sum, concept) => sum + (Array.isArray(concept.workedExamples) ? concept.workedExamples.length : 0), 0),
      practiceFamilyCount: concepts.reduce((sum, concept) => sum + (Array.isArray(concept.practiceFamilies) ? concept.practiceFamilies.length : 0), 0),
    };
  }
  return byId;
}

const curriculumEvidenceCatalogue = registrations.map((registration) => {
  const profiles = Array.isArray(registration.curriculumQualityProfiles) ? registration.curriculumQualityProfiles : [];
  if (!profiles.length) return null;
  const contentById = new Map(registration.content.map((item) => [item.id, item]));
  const summaries = profiles.map((profile) => qualityProfileSummary(profile, registration.content));
  const topics = {};
  const lessons = {};
  for (const profile of profiles) {
    Object.assign(topics, buildTopicEvidenceById(profile, contentById));
    Object.assign(lessons, buildLessonEvidenceById(profile, contentById));
  }
  return { disciplineId: registration.descriptor.id, profiles: summaries, topics, lessons };
}).filter(Boolean);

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
const evidenceOutput = "/* Generated from app-owned curriculum quality profiles. Do not edit by hand. */\n/* Structural evidence links only; no lesson bodies, questions, answers or learner progress. */\n"
  + "globalThis.LIMITLESS_CURRICULUM_EVIDENCE = "
  + JSON.stringify({
    source: "shared/studies/registrations.ts",
    semantics: "Mapped evidence means a source reference exists; it is not a quality, mastery or certification claim.",
    disciplines: curriculumEvidenceCatalogue,
  }, null, 2)
  + ";\n";
const outputPath = resolve("studies-catalog.js");
const evidenceOutputPath = resolve("internal/dev-dashboard/curriculum-evidence-catalog.js");

if (process.argv.includes("--write")) {
  await writeFile(outputPath, output, "utf8");
  await writeFile(evidenceOutputPath, evidenceOutput, "utf8");
  process.stdout.write("Wrote Studies catalogue and curriculum evidence catalogue\n");
} else {
  let existing = "";
  let existingEvidence = "";
  try { existing = await readFile(outputPath, "utf8"); } catch {}
  try { existingEvidence = await readFile(evidenceOutputPath, "utf8"); } catch {}
  let stale = false;
  if (existing !== output) {
    process.stderr.write("studies-catalog.js is stale. Run the generator with --write and commit the result.\n");
    stale = true;
  }
  if (existingEvidence !== evidenceOutput) {
    process.stderr.write("internal/dev-dashboard/curriculum-evidence-catalog.js is stale. Run the generator with --write and commit the result.\n");
    stale = true;
  }
  if (stale) process.exitCode = 1;
  else process.stdout.write("Studies and curriculum evidence catalogues are current and registrations are valid.\n");
}
