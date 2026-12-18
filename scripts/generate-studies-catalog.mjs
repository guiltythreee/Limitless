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

function qualityProfileSummary(profile, content) {
  const topics = Array.isArray(profile.topicEvidence) ? profile.topicEvidence : [];
  const concepts = topics.flatMap((topic) => Array.isArray(topic.concepts) ? topic.concepts : []);
  const outcomes = Array.isArray(profile.outcomes) ? profile.outcomes : [];
  const references = Array.isArray(profile.references) ? profile.references : [];
  const evidenceKinds = ["teaching", "demonstration", "practice", "assessment"];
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
  const lessonCount = content.filter((item) => item.kind === "lesson" && isInProfileUnit(item)).length;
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
    lessonCount,
    lessonEvidence,
    topicCount: topics.length,
    topicsWithConceptsCount: topics.filter((topic) => Array.isArray(topic.concepts) && topic.concepts.length > 0).length,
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
  const evidenceKinds = ["teaching", "demonstration", "practice", "assessment"];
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
  return byId;
}

function qualityEvidenceForTopic(profile, topic) {
  const concepts = Array.isArray(topic.concepts) ? topic.concepts : [];
  return {
    profileId: profile.profileId,
    mapped: true,
    conceptCount: concepts.length,
    canonicalElementCount: concepts.reduce((sum, concept) => sum + (Array.isArray(concept.canonicalElements) ? concept.canonicalElements.length : 0), 0),
    illustrationAssetCount: concepts.reduce((sum, concept) => sum + (Array.isArray(concept.illustration?.assets) ? concept.illustration.assets.length : 0), 0),
    workedExampleCount: concepts.reduce((sum, concept) => sum + (Array.isArray(concept.workedExamples) ? concept.workedExamples.length : 0), 0),
    practiceFamilyCount: concepts.reduce((sum, concept) => sum + (Array.isArray(concept.practiceFamilies) ? concept.practiceFamilies.length : 0), 0),
  };
}

const catalogue = registrations.map((registration) => {
  const { descriptor, content, completionSource } = registration;
  const profiles = Array.isArray(registration.curriculumQualityProfiles) ? registration.curriculumQualityProfiles : [];
  const summaries = profiles.map((profile) => qualityProfileSummary(profile, content));
  const profileByUnitId = new Map(profiles.map((profile) => [profile.unitId, profile]));
  const profileSummaries = new Map(summaries.map((profile) => [profile.profileId, profile]));
  const contentById = new Map(content.map((item) => [item.id, item]));
  const lessonEvidenceByProfileId = new Map(profiles.map((profile) => [profile.profileId, buildLessonEvidenceById(profile, contentById)]));
  const topicEvidenceById = new Map();

  for (const profile of profiles) {
    for (const topic of Array.isArray(profile.topicEvidence) ? profile.topicEvidence : []) {
      let topicNode = contentById.get(topic.topicId);
      if (topicNode?.kind !== "topic") topicNode = null;
      if (!topicNode && topic.evidenceContentId) {
        const anchor = contentById.get(topic.evidenceContentId);
        const parent = anchor?.parentId ? contentById.get(anchor.parentId) : null;
        if (parent?.kind === "topic") topicNode = parent;
      }
      if (topicNode) topicEvidenceById.set(topicNode.id, qualityEvidenceForTopic(profile, topic));
    }
  }

  const owningProfileFor = (item) => {
    let cursor = item;
    const seen = new Set();
    while (cursor && !seen.has(cursor.id)) {
      seen.add(cursor.id);
      const profile = profileByUnitId.get(cursor.id);
      if (profile) return profile;
      cursor = cursor.parentId ? contentById.get(cursor.parentId) : null;
    }
    return profileByUnitId.get(descriptor.id) || null;
  };

  const projectedContent = content.map((item) => {
    const profile = profileByUnitId.get(item.id);
    const owningProfile = owningProfileFor(item);
    const qualityProfile = profile ? profileSummaries.get(profile.profileId) : null;
    const lessonEvidence = owningProfile ? lessonEvidenceByProfileId.get(owningProfile.profileId)?.get(item.id) : null;
    const qualityEvidence = item.kind === "topic" && owningProfile
      ? topicEvidenceById.get(item.id) || {
          profileId: owningProfile.profileId, mapped: false, conceptCount: 0,
          canonicalElementCount: 0, illustrationAssetCount: 0, workedExampleCount: 0, practiceFamilyCount: 0,
        }
      : item.kind === "lesson" && owningProfile
        ? lessonEvidence || { profileId: owningProfile.profileId, mapped: false, teaching: false, demonstration: false, practice: false, assessment: false }
        : null;
    return {
      id: item.id,
      kind: item.kind,
      title: item.title ?? item.id,
      ...(item.description ? { description: item.description } : {}),
      ...(item.route ? { route: item.route } : {}),
      ...(item.parentId ? { parentId: item.parentId } : {}),
      ...(item.capabilities ? { capabilities: [...item.capabilities] } : {}),
      ...(qualityProfile ? { qualityProfile } : {}),
      ...(qualityEvidence ? { qualityEvidence } : {}),
    };
  });

  return {
    id: descriptor.id,
    title: descriptor.title,
    description: descriptor.description,
    href: descriptor.route.split("/").filter(Boolean).join("/") + "/",
    status: descriptor.status === "active" ? "beta" : "soon",
    symbol: descriptor.id === "probability" ? "◇" : descriptor.id === "statistics" ? "σ" : descriptor.id === "logical-reasoning" ? "⊢" : descriptor.id === "linear-algebra" ? "⊞" : descriptor.id === "metallurgy" ? "⚗" : descriptor.id === "quant-trading" ? "⌁" : descriptor.id === "game-theory" ? "♟" : descriptor.id === "humanities" ? "◎" : descriptor.id === "calculus" ? "∫" : descriptor.id === "combinatorics" ? "C" : descriptor.id === "computer-science" ? "⌘" : "✧",
    courses: content.filter((item) => item.kind === "course").map(({ id, title, route, capabilities, symbol }) => ({
      id, title, route, capabilities: capabilities ?? [], symbol,
    })),
    // Structural source references only; no lesson bodies, questions, answers or learner progress.
    content: projectedContent,
    qualityProfiles: summaries,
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
  };
});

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
const outputPath = resolve("studies-catalog.js");

if (process.argv.includes("--write")) {
  await writeFile(outputPath, output, "utf8");
  process.stdout.write("Wrote studies-catalog.js\n");
} else {
  let existing = "";
  try { existing = await readFile(outputPath, "utf8"); } catch {}
  if (existing !== output) {
    process.stderr.write("studies-catalog.js is stale. Run the generator with --write and commit the result.\n");
    process.exitCode = 1;
  } else {
    process.stdout.write("Studies catalogue is current and registrations are valid.\n");
  }
}
