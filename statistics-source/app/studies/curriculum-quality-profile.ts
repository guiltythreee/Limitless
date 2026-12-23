import type { CurriculumQualityProfile } from "../../../shared/studies/contracts";

export const STATISTICS_CURRICULUM_QUALITY_PROFILE: CurriculumQualityProfile = {
  contractVersion: 1,
  profileId: "statistics.course",
  profileRevision: 2,
  unitId: "statistics-course",
  unitKind: "course",
  title: "Statistics",
  learner: {
    level: "Undergraduate foundations",
    intendedLearner: "Learners studying descriptive statistics, random variables and estimation.",
  },
  scope: {
    identified: ["Descriptive statistics", "Random variables", "Sampling distributions", "Point estimation", "Maximum likelihood"],
    core: [],
    elective: [],
    enrichment: [],
    planned: [],
    exclusions: [],
    scopeReviewStatus: "pending",
  },
  prerequisites: [],
  prerequisiteReviewStatus: "pending",
  references: [],
  outcomes: [],
  parameters: {
    "identity-boundary": { applicability: "required" },
    "reference-provenance": { applicability: "required" },
    "outcome-coverage": { applicability: "required" },
    "prerequisite-integrity": { applicability: "required" },
    "teaching-completeness": { applicability: "required" },
    "practice-completeness": { applicability: "required" },
    "assessment-alignment": { applicability: "required" },
    "accessibility-representation": { applicability: "required" },
    "evidence-provenance": { applicability: "required" },
  },
  accessibilityReview: { status: "pending" },
  sourceEvidence: {
    sourcePaths: ["statistics-source/app/content/chapters.ts", "statistics-source/content/chapters"],
  },
  review: { profileStatus: "draft", independentSampleStatus: "pending" },
};
