import { lessons, pathways, coverageAreas } from "../content";
import { allQuestions } from "../lib/questions";
import {
  activitySnapshot,
  completedSnapshot,
  readStoredProgress,
} from "../../../shared/studies/progress";
import type { CurriculumQualityProfile, StudyDisciplineRegistration } from "../../../shared/studies/contracts";

// Must stay aligned with the canonical key in app/lib/store.ts. Kept local to
// this adapter so the framework-neutral registry tests do not import React.
const PROBABILITY_STORAGE_KEY = "hc3-progress-v3";

const PROBABILITY_CURRICULUM_SOURCE_PATHS = [
  "probability-source/app/content/coverage.ts",
  "probability-source/app/content/index.ts",
  "probability-source/app/content/pathways.ts",
  "probability-source/app/studies/registration.ts",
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
    sourceRevision: "ef117be451599043d2e99210689363fb3e2bbb3e",
    lastVerifiedAt: "2026-12-17",
  },
  review: {
    profileStatus: "draft",
    independentSampleStatus: "pending",
  },
  evidenceGranularity: "lesson-level outcomes and topic-level source links; concept-level evidence pending",
};


/**
 * Probability registration for the shared Studies directory.
 *
 * This is a read-only catalogue projection. Probability continues to own its
 * lesson content, pathway definitions, question bank, grading and progress
 * store. Its optional progress projection reads the canonical payload directly
 * and never calls the store's mutating hydration path.
 */
export const PROBABILITY_STUDIES_REGISTRATION = {
  descriptor: {
    id: "probability",
    title: "Probability",
    description: "A structured probability curriculum from foundations and counting through distributions, inference, stochastic processes and simulation.",
    route: "/probability/studies",
    status: "active",
    capabilities: [
      "theory",
      "formulas",
      "examples",
      "practice",
      "assessment",
      "answer-review",
      "revision",
      "bookmarks",
      "drafts",
      "timers",
      "attempt-history",
      "analytics",
      "goals",
      "mastery",
    ],
  },
  content: [
    {
      id: "probability-course",
      disciplineId: "probability",
      kind: "course",
      title: "Probability Archive",
      description: "Probability theory, inference, stochastic processes and simulation.",
      route: "/",
      symbol: "◇",
      capabilities: [
        "theory", "formulas", "examples", "practice", "assessment", "answer-review",
        "revision", "bookmarks", "drafts", "timers", "attempt-history", "analytics", "goals", "mastery",
      ],
    },
    ...lessons.map((lesson) => ({
      id: lesson.id,
      disciplineId: "probability",
      kind: "lesson" as const,
      title: lesson.title,
      description: lesson.description,
      parentId: "probability-course",
      route: `/probability/?lesson=${lesson.id}`,
    })),
  ],
  pathways: pathways.map((pathway) => ({
    id: pathway.id,
    disciplineId: "probability",
    title: pathway.label,
    description: pathway.description,
    sequenceLabel: (() => {
      const sequenceNumbers = [...new Set(
        lessons.filter((lesson) => pathway.lessonIds.includes(lesson.id)).map((lesson) => lesson.rank),
      )].sort((a, b) => b - a);
      return sequenceNumbers.length
        ? `Sequences ${sequenceNumbers.map((number) => String(number).padStart(2, "0")).join(", ")}`
        : "No sequences assigned";
    })(),
    contentIds: [...pathway.lessonIds],
  })),
  curriculumQualityProfiles: [PROBABILITY_CURRICULUM_QUALITY_PROFILE],
  /**
   * Read only the canonical v3 payload. In particular, do not call useStore():
   * its normal hydration path may initialise reward metadata or persist a
   * migration. A missing key is an empty record; malformed data stays unknown.
   */
  completionSource: {
    type: "explicit-id-array",
    storageKey: "hc3-progress-v3",
    field: "completed",
    contentKind: "lesson",
  },
  readProgress: () => {
    if (typeof window === "undefined") return [];
    const stored = readStoredProgress(
      (key) => window.localStorage.getItem(key),
      PROBABILITY_STORAGE_KEY,
    );
    if (stored.status !== "available") return [];

    if (stored.value.completed !== undefined && !Array.isArray(stored.value.completed)) return [];
    if (stored.value.attempts !== undefined && !Array.isArray(stored.value.attempts)) return [];

    const completed = new Set(
      Array.isArray(stored.value.completed)
        ? stored.value.completed.filter((id): id is string => typeof id === "string")
        : [],
    );
    const questionLesson = new Map(allQuestions.map((question) => [question.key, question.lessonId]));
    const validQuestionIds = new Set(questionLesson.keys());
    const attempts = Array.isArray(stored.value.attempts)
      ? stored.value.attempts.filter((attempt): attempt is { q: string; ts: number } =>
          !!attempt && typeof attempt === "object" &&
          typeof (attempt as { q?: unknown }).q === "string" &&
          validQuestionIds.has((attempt as { q: string }).q) &&
          typeof (attempt as { ts?: unknown }).ts === "number" &&
          Number.isFinite((attempt as { ts: number }).ts),
        )
      : [];

    const byLesson = new Map<string, { count: number; lastAt?: number }>();
    for (const attempt of attempts) {
      const lessonId = questionLesson.get(attempt.q);
      if (!lessonId) continue;
      const current = byLesson.get(lessonId) ?? { count: 0 };
      current.count++;
      if (attempt.ts > 0) current.lastAt = Math.max(current.lastAt ?? 0, attempt.ts);
      byLesson.set(lessonId, current);
    }

    const snapshots = lessons.map((lesson) => {
      const activity = byLesson.get(lesson.id);
      return completed.has(lesson.id)
        ? completedSnapshot(lesson.id, activity?.lastAt)
        : activitySnapshot(lesson.id, activity?.count ?? 0, activity?.lastAt);
    });
    const completedCount = lessons.filter((lesson) => completed.has(lesson.id)).length;
    const activityCount = attempts.length;
    const lastActivityAt = attempts.reduce(
      (latest, attempt) => Math.max(latest, attempt.ts > 0 ? attempt.ts : 0),
      0,
    );
    snapshots.push(
      completedCount === lessons.length
        ? completedSnapshot("probability-course", lastActivityAt)
        : activitySnapshot("probability-course", activityCount + completedCount, lastActivityAt),
    );
    return snapshots;
  },
} satisfies StudyDisciplineRegistration;
