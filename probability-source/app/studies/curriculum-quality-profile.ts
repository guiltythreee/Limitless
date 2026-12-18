import { lessons, coverageAreas } from "../content";
import type { CurriculumQualityProfile } from "../../../shared/studies/contracts";

const PROBABILITY_CURRICULUM_SOURCE_PATHS = [
  "probability-source/app/content/coverage.ts",
  "probability-source/app/content/index.ts",
  "probability-source/app/content/pathways.ts",
  "probability-source/app/studies/registration.ts",
  "probability-source/app/studies/curriculum-quality-profile.ts",
  "probability-source/app/content/rank09.ts",
  "probability-source/app/content/rank09-extra.ts",
  "probability-source/app/content/legacy.ts",
  "probability-source/app/content/chapter1-theory.ts",
  "probability-source/app/content/pathway-lessons.ts",
  "probability-source/app/content/pathway-lessons-advanced.ts",
  "probability-source/app/content/pathway-lessons-quant.ts",
  "probability-source/app/content/probability-pack.ts",
] as const;

const probabilityAssessmentLessonIds = new Set(
  coverageAreas.flatMap((area) => area.assessmentLessonIds),
);
const probabilityPrerequisiteLessonIds = [...new Set(
  coverageAreas.flatMap((area) => area.prerequisiteLessonIds),
)].sort();

const PROBABILITY_CURRICULUM_QUALITY_PROFILE: CurriculumQualityProfile = {
  contractVersion: 1,
  profileId: "probability.course.quality.v1",
  profileRevision: 1,
  unitId: "probability-course",
  unitKind: "course",
  title: "Probability",
  learner: {
    level: "Undergraduate introductory and intermediate",
    intendedLearner: "Learners studying probability for mathematics, statistics, quantitative finance and stochastic modelling.",
  },
  scope: {
    identified: coverageAreas.map((area) => area.area),
    core: coverageAreas.filter((area) => area.scope === "core").map((area) => area.area),
    elective: coverageAreas.filter((area) => area.scope === "elective").map((area) => area.area),
    enrichment: coverageAreas.filter((area) => area.scope === "enrichment").map((area) => area.area),
    planned: coverageAreas.filter((area) => area.scope === "planned").map((area) => area.area),
    exclusions: [],
    scopeReviewStatus: "pending",
  },
  prerequisites: probabilityPrerequisiteLessonIds.map((contentId) => ({
    ownerDisciplineId: "probability",
    contentId,
    reason: "Declared in the existing Probability topic coverage ledger.",
  })),
  prerequisiteReviewStatus: "pending",
  references: [
    {
      id: "blitzstein-hwang-2e",
      title: "Introduction to Probability",
      edition: "2nd edition",
      sections: [...new Set(coverageAreas.flatMap((area) =>
        area.referenceSections.filter((section) => section.startsWith("Blitzstein & Hwang")),
      ))].sort(),
      sourceUrl: "https://www.routledge.com/Introduction-to-Probability-Second-Edition/Blitzstein-Hwang/p/book/9781138369917",
      verificationStatus: "pending",
    },
    {
      id: "ross-10e",
      title: "A First Course in Probability",
      edition: "10th edition",
      sections: [...new Set(coverageAreas.flatMap((area) =>
        area.referenceSections.filter((section) => section.startsWith("Ross")),
      ))].sort(),
      sourceUrl: "https://www.pearson.com/en-us/subject-catalog/p/first-course-in-probability-a/P200000006334/9780138027889",
      verificationStatus: "pending",
    },
  ],
  outcomes: lessons.map((lesson) => ({
    id: lesson.id,
    statement: lesson.objective,
    evidence: {
      teaching: lesson.body.length > 0 ? [lesson.id] : [],
      demonstration: lesson.examples.length > 0 ? [lesson.id] : [],
      practice: lesson.quiz.length > 0 ? [lesson.id] : [],
      assessment: probabilityAssessmentLessonIds.has(lesson.id) ? [lesson.id] : [],
    },
  })),
  topicEvidence: coverageAreas.map((area) => ({
    topicId: area.id,
    title: area.area,
    scopeClass: area.scope,
    sourcePath: "probability-source/app/content/coverage.ts",
    sourceLocator: "coverageAreas[id=" + area.id + "]",
    ...(area.lessonIds[0] ? { evidenceContentId: area.lessonIds[0] } : {}),
    // Core concept, illustration, worked-example and practice-family detail is
    // intentionally left empty until source-level inspection and human review.
    concepts: [],
  })),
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
    sourcePaths: PROBABILITY_CURRICULUM_SOURCE_PATHS,
    sourceRevision: null,
    lastVerifiedAt: null,
  },
  review: {
    profileStatus: "draft",
    independentSampleStatus: "pending",
  },
  evidenceGranularity: "lesson-level outcomes and topic-level source links; concept-level evidence pending",
};

export { PROBABILITY_CURRICULUM_QUALITY_PROFILE };
