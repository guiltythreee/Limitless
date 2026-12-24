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
      reason: "The programme includes self-marked problems inside the Autonomous Dealer course, but does not yet provide a programme-wide normalized practice-set bank, automatic grading or mastery workflow. These course exercises are not graded assessments or verified learner mastery."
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
    sourcePaths: ["quant-trading/registration.ts", "quant-trading/topics.mjs", "quant-trading/resources.mjs", "quant-trading/curriculum.mjs", "quant-trading/curriculum-autonomous-dealer.mjs", "quant-trading/autonomous-dealer-simulator.mjs", "quant-trading/autonomous-dealer-starter.py", "quant-trading/quant-trading.js", "quant-trading/quant-trading.test.mjs", "quant-trading/assets/autonomous-dealer-rfq-cycle.svg", "quant-trading/assets/autonomous-dealer-settlement-graph.svg", "quant-trading/assets/autonomous-dealer-quote-probability.svg", "quant-trading/assets/autonomous-dealer-inventory-skew.svg", "quant-trading/assets/autonomous-dealer-round-ladder.svg", "quant-trading/assets/autonomous-dealer-research-loop.svg", "quant-trading/assets/autonomous-dealer-api-loop.svg"]
  },
  review: {
    profileStatus: "draft",
    independentSampleStatus: "pending"
  },
  evidenceGranularity: "Topic IDs remain the programme outcome boundary. The Autonomous Dealer module additionally registers seven lesson records and stable self-marked exercise IDs; these are not a graded assessment bank and do not produce automatic mastery results or learner-progress writes."
};
