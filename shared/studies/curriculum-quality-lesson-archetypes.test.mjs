import assert from "node:assert/strict";
import {
  CURRICULUM_QUALITY_LESSON_ARCHETYPES,
  validateCurriculumQualityLessonArchetypeCatalog,
  validateCurriculumQualityLessonEvidence
} from "./curriculum-quality-lesson-archetypes.mjs";

assert.deepEqual(validateCurriculumQualityLessonArchetypeCatalog(), [],
  "the canonical lesson-archetype catalog must satisfy its own structural contract");
const duplicateComponentCatalog = structuredClone(CURRICULUM_QUALITY_LESSON_ARCHETYPES);
duplicateComponentCatalog["theory-exposition"].conditionalComponents.push("core-definitions");
assert.ok(validateCurriculumQualityLessonArchetypeCatalog(duplicateComponentCatalog)
  .some(message => message.includes("repeats or overlaps component ID")));
const malformedCatalog = structuredClone(CURRICULUM_QUALITY_LESSON_ARCHETYPES);
malformedCatalog["proof-derivation"].id = "different-id";
assert.ok(validateCurriculumQualityLessonArchetypeCatalog(malformedCatalog)
  .some(message => message.includes("key and declared ID must match")));
const missingReviewCatalog = structuredClone(CURRICULUM_QUALITY_LESSON_ARCHETYPES);
missingReviewCatalog["experimental-laboratory"].humanReview = [];
assert.ok(validateCurriculumQualityLessonArchetypeCatalog(missingReviewCatalog)
  .some(message => message.includes("humanReview")));

const contentIndex = [];
const makeLesson = archetypeId => {
  const archetype = CURRICULUM_QUALITY_LESSON_ARCHETYPES[archetypeId];
  const lessonId = "lesson-" + archetypeId;
  contentIndex.push({ownerDisciplineId:"synthetic-discipline",id:lessonId,sourcePath:"synthetic/lessons.mjs",sourceLocator:"lesson:" + lessonId});
  const components = Object.fromEntries(archetype.requiredComponents.map(componentId => [
    componentId,
    [{contentId:lessonId,locator:"component:" + componentId}]
  ]));
  const applicability = Object.fromEntries(archetype.conditionalComponents.map(componentId => [
    componentId,
    {applicability:"not-applicable",reason:"Not required by this synthetic lesson fixture."}
  ]));
  return {
    lessonId,
    title:"Synthetic " + archetype.title,
    archetype:archetypeId,
    outcomeIds:["outcome-" + archetypeId],
    source:{
      ownerDisciplineId:"synthetic-discipline",
      contentId:lessonId,
      sourcePath:"synthetic/lessons.mjs",
      sourceLocator:"lesson:" + lessonId
    },
    components,
    applicability
  };
};

// The same structural contract is tested across all five materially different
// lesson shapes. This is not a claim that the archetypes share one lesson schema.
assert.deepEqual(Object.keys(CURRICULUM_QUALITY_LESSON_ARCHETYPES).sort(), [
  "experimental-laboratory",
  "historical-source-interpretation",
  "numerical-computational-method",
  "proof-derivation",
  "theory-exposition"
].sort());

for (const archetypeId of Object.keys(CURRICULUM_QUALITY_LESSON_ARCHETYPES)) {
  const lesson = makeLesson(archetypeId);
  const result = validateCurriculumQualityLessonEvidence(lesson,{contentIndex});
  assert.equal(result.status,"structurally-valid",archetypeId + " complete structural fixture");
  assert.equal(result.summary.errorCount,0,archetypeId + " has no structural errors");
  assert.equal(result.certified,false,"structure must never certify academic completeness");
  assert.equal(result.humanReviewStatus,"not-recorded",
    "structural validation must not fabricate a human-review record");
  assert.ok(result.humanReviewChecklist.length > 0,archetypeId + " exposes human review criteria");
}

// Missing a core proof component must fail against the exact component ID.
const missingProofStep = makeLesson("proof-derivation");
delete missingProofStep.components["proof-or-derivation-steps"];
const missingProofResult = validateCurriculumQualityLessonEvidence(missingProofStep,{contentIndex});
assert.equal(missingProofResult.status,"failed");
assert.ok(missingProofResult.findings.some(finding =>
  finding.code === "lesson-component-evidence-invalid"
  && finding.componentId === "proof-or-derivation-steps"));

// A reference that looks structurally complete but points to no registered
// content must not pass.
const unresolvedExample = makeLesson("theory-exposition");
unresolvedExample.components["worked-examples"] = [{
  contentId:"missing-example",
  locator:"example:missing"
}];
const unresolvedResult = validateCurriculumQualityLessonEvidence(unresolvedExample,{contentIndex});
assert.ok(unresolvedResult.findings.some(finding =>
  finding.code === "lesson-component-content-unresolved"
  && finding.componentId === "worked-examples"));

// Conditional evidence needs an explicit applicability decision. Not-applicable
// needs a reason; recommended-but-absent is a review finding, not an automatic pass.
const missingDecision = makeLesson("theory-exposition");
delete missingDecision.applicability.illustration;
const missingDecisionResult = validateCurriculumQualityLessonEvidence(missingDecision,{contentIndex});
assert.ok(missingDecisionResult.findings.some(finding =>
  finding.code === "lesson-component-applicability-missing"
  && finding.componentId === "illustration"));

const noExceptionReason = makeLesson("experimental-laboratory");
noExceptionReason.applicability["safety-and-ethical-controls"] = {applicability:"not-applicable"};
const noReasonResult = validateCurriculumQualityLessonEvidence(noExceptionReason,{contentIndex});
assert.ok(noReasonResult.findings.some(finding =>
  finding.code === "lesson-component-exception-reason-missing"
  && finding.componentId === "safety-and-ethical-controls"));

const staleException = makeLesson("theory-exposition");
staleException.components.illustration = [{contentId:"missing-visual",locator:"figure:1"}];
const staleExceptionResult = validateCurriculumQualityLessonEvidence(staleException,{contentIndex});
assert.ok(staleExceptionResult.findings.some(finding =>
  finding.code === "lesson-component-content-unresolved"
  && finding.componentId === "illustration"),
  "evidence attached to a not-applicable exception must still resolve");

const requiredConditionalMissing = makeLesson("theory-exposition");
requiredConditionalMissing.applicability.illustration = {applicability:"required"};
const requiredConditionalMissingResult = validateCurriculumQualityLessonEvidence(requiredConditionalMissing,{contentIndex});
assert.ok(requiredConditionalMissingResult.findings.some(finding =>
  finding.code === "lesson-component-evidence-missing"
  && finding.componentId === "illustration"));

const requiredConditionalPresent = makeLesson("theory-exposition");
requiredConditionalPresent.applicability.illustration = {applicability:"required"};
requiredConditionalPresent.components.illustration = [{
  contentId:requiredConditionalPresent.lessonId,locator:"figure:core-idea"
}];
assert.equal(validateCurriculumQualityLessonEvidence(requiredConditionalPresent,{contentIndex}).status,"structurally-valid");

const unknownComponent = makeLesson("theory-exposition");
unknownComponent.components["invented-section"] = [{contentId:unknownComponent.lessonId,locator:"section:unknown"}];
assert.ok(validateCurriculumQualityLessonEvidence(unknownComponent,{contentIndex}).findings.some(finding =>
  finding.code === "lesson-component-unknown"));

const recommendedGap = makeLesson("proof-derivation");
recommendedGap.applicability.diagram = {applicability:"recommended",reason:"A diagram may aid intuition."};
const recommendedResult = validateCurriculumQualityLessonEvidence(recommendedGap,{contentIndex});
assert.equal(recommendedResult.status,"needs-review");
assert.ok(recommendedResult.findings.some(finding =>
  finding.code === "lesson-recommended-component-absent"
  && finding.severity === "warning"
  && finding.componentId === "diagram"));

const downgradedCore = makeLesson("numerical-computational-method");
downgradedCore.applicability["result-check"] = {applicability:"not-applicable",reason:"Attempted waiver."};
const downgradedResult = validateCurriculumQualityLessonEvidence(downgradedCore,{contentIndex});
assert.ok(downgradedResult.findings.some(finding =>
  finding.code === "lesson-required-component-downgraded"
  && finding.componentId === "result-check"));

// A lesson can be structurally valid while its semantic review remains pending.
// This state must be explicit and cannot be treated as certification.
const pendingReview = makeLesson("historical-source-interpretation");
pendingReview.review = {status:"pending"};
const pendingResult = validateCurriculumQualityLessonEvidence(pendingReview,{contentIndex});
assert.equal(pendingResult.status,"needs-review");
assert.equal(pendingResult.humanReviewStatus,"pending");
assert.equal(pendingResult.certified,false);

// Approval requires an independent reviewer, traceable dates and coverage of
// every required component. An author cannot approve their own lesson.
const proofApproved = makeLesson("proof-derivation");
proofApproved.review = {
  status:"approved",
  author:"author-1",
  reviewer:"reviewer-1",
  reviewedAt:"2026-12-17T10:00:00Z",
  independentReviewer:"reviewer-2",
  independentReviewedAt:"2026-12-17T11:00:00Z",
  checkedComponents:[...CURRICULUM_QUALITY_LESSON_ARCHETYPES["proof-derivation"].requiredComponents]
};
const approvedResult = validateCurriculumQualityLessonEvidence(proofApproved,{contentIndex});
assert.equal(approvedResult.status,"structurally-valid");
assert.equal(approvedResult.humanReviewStatus,"approved");
assert.equal(approvedResult.certified,false);

const selfApproved = makeLesson("proof-derivation");
selfApproved.review = {
  ...proofApproved.review,
  reviewer:"author-1"
};
const selfApprovedResult = validateCurriculumQualityLessonEvidence(selfApproved,{contentIndex});
assert.ok(selfApprovedResult.findings.some(finding => finding.code === "lesson-self-review-not-independent"));

const incompleteReview = makeLesson("proof-derivation");
incompleteReview.review = {...proofApproved.review,checkedComponents:["claim-or-theorem"]};
const incompleteReviewResult = validateCurriculumQualityLessonEvidence(incompleteReview,{contentIndex});
assert.ok(incompleteReviewResult.findings.some(finding => finding.code === "lesson-review-coverage-incomplete"));

// Negative fixtures cover missing source indexes, mismatched stable IDs,
// duplicate outcome IDs and unknown archetypes.
const unsafeSourcePath = makeLesson("theory-exposition");
unsafeSourcePath.source.sourcePath = "../outside/course.ts";
const unsafeSourceResult = validateCurriculumQualityLessonEvidence(unsafeSourcePath,{contentIndex});
assert.ok(unsafeSourceResult.findings.some(finding => finding.code === "lesson-source-path-invalid"));

const noIndex = validateCurriculumQualityLessonEvidence(makeLesson("theory-exposition"));
assert.ok(noIndex.findings.some(finding => finding.code === "lesson-content-index-missing"));

const mismatchedSource = makeLesson("theory-exposition");
mismatchedSource.source.contentId = "different-id";
const mismatchResult = validateCurriculumQualityLessonEvidence(mismatchedSource,{contentIndex});
assert.ok(mismatchResult.findings.some(finding => finding.code === "lesson-source-id-mismatch"));

const sourcePathMismatch = makeLesson("theory-exposition");
sourcePathMismatch.source.sourcePath = "synthetic/other.mjs";
const sourcePathMismatchResult = validateCurriculumQualityLessonEvidence(sourcePathMismatch,{contentIndex});
assert.ok(sourcePathMismatchResult.findings.some(finding => finding.code === "lesson-source-path-mismatch"));

const sourceLocatorMismatch = makeLesson("theory-exposition");
sourceLocatorMismatch.source.sourceLocator = "lesson:wrong";
const sourceLocatorMismatchResult = validateCurriculumQualityLessonEvidence(sourceLocatorMismatch,{contentIndex});
assert.ok(sourceLocatorMismatchResult.findings.some(finding => finding.code === "lesson-source-locator-mismatch"));

const duplicateOutcomes = makeLesson("theory-exposition");
duplicateOutcomes.outcomeIds = ["same","same"];
const duplicateOutcomesResult = validateCurriculumQualityLessonEvidence(duplicateOutcomes,{contentIndex});
assert.ok(duplicateOutcomesResult.findings.some(finding => finding.code === "lesson-outcome-ids-invalid"));

const unknownArchetype = makeLesson("theory-exposition");
unknownArchetype.archetype = "generic-lesson";
const unknownArchetypeResult = validateCurriculumQualityLessonEvidence(unknownArchetype,{contentIndex});
assert.ok(unknownArchetypeResult.findings.some(finding => finding.code === "lesson-archetype-unknown"));

console.log("Curriculum lesson archetype evidence fixtures passed (5 archetypes, positive/negative structural and review-boundary cases).");
