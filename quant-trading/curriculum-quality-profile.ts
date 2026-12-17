import { QUANT_TRADING_TOPICS } from "./topics.mjs";
import type { CurriculumQualityProfile } from "../shared/studies/contracts";

/**
 * Quant Trading is an applied programme assembled from discipline-owned
 * foundations, topic outlines and curated external resources. It does not
 * currently own native assessment or progress records.
 */
export const QUANT_TRADING_CURRICULUM_QUALITY_PROFILE: CurriculumQualityProfile = {
  contractVersion: 1,
  profileId: "quant-trading.programme",
  profileRevision: 1,
  unitId: "quant-trading-course",
  unitKind: "programme",
  title: "Quant Trading applied programme",
  learner: {
    level: "Advanced undergraduate / early-career quantitative finance; formal programme alignment pending",
    intendedLearner: "Learners building mathematical, statistical and computational foundations for quantitative research and trading."
  },
  scope: {
    identified: QUANT_TRADING_TOPICS.map(topic => topic.title),
    core: [],
    elective: [],
    enrichment: [],
    planned: [],
    exclusions: [],
    scopeReviewStatus: "pending"
  },
  prerequisites: [],
  prerequisiteReviewStatus: "pending",
  references: [],
  outcomes: QUANT_TRADING_TOPICS.map(topic => ({
    id: topic.id,
    statement: topic.objective,
    evidence: { teaching: [topic.id], demonstration: [topic.id] }
  })),
  parameters: {
    "identity-boundary": { applicability: "required" },
    "reference-provenance": { applicability: "required" },
    "outcome-coverage": { applicability: "required" },
    "prerequisite-integrity": { applicability: "required" },
    "teaching-completeness": { applicability: "required" },
    "practice-completeness": {
      applicability: "not-applicable",
      reason: "This programme currently provides topic outlines and curated external practice sources, not native Limitless practice sets."
    },
    "assessment-alignment": {
      applicability: "not-applicable",
      reason: "The programme does not yet own an assessment bank or grading workflow."
    },
    "accessibility-representation": { applicability: "required" },
    "evidence-provenance": { applicability: "required" }
  },
  domainRequirements: [{
    id: "topic-outline-and-external-resource-boundary",
    description: "Keep programme topic objectives, cross-discipline canonical references and curated external resources distinguishable; do not count a linked resource as a Limitless-authored lesson or assessment.",
    applicability: "required",
    validationMode: "deterministic",
    evidenceContentIds: QUANT_TRADING_TOPICS.map(topic => topic.id)
  }],
  accessibilityReview: { status: "pending" },
  sourceEvidence: {
    sourcePaths: ["quant-trading/registration.ts", "quant-trading/topics.mjs", "quant-trading/resources.mjs"]
  },
  review: {
    profileStatus: "draft",
    independentSampleStatus: "pending"
  },
  evidenceGranularity: "Existing topic IDs are the outcome evidence boundary. Topic outlines and external resource links are not separate authored lesson, practice or assessment records."
};
