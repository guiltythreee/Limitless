import { lessons, pathways, coverageAreas } from "../content";
import { allQuestions } from "../lib/questions";
import {
  activitySnapshot,
  completedSnapshot,
  readStoredProgress,
} from "../../../shared/studies/progress";
import type { StudyDisciplineRegistration } from "../../../shared/studies/contracts";

// Must stay aligned with the canonical key in app/lib/store.ts. Kept local to
// this adapter so the framework-neutral registry tests do not import React.
const LINEAR_ALGEBRA_STORAGE_KEY = "la-progress-v1";

|-$/g, "");
const topicIdForArea = (area: string) => {
  const id = coverageAreas.find((entry) => entry.area === area)?.id;
  if (!id) throw new Error(`Missing stable coverage ID for topic: ${area}`);
  return `algebra-topic-${id}`;
};

/**
 * Canonical parent for each published lesson. The coverage ledger owns topic
 * names and scope; this small adapter maps stable lesson IDs to those areas.
 * Planned coverage areas intentionally have no lesson IDs yet.
 */
export const LINEAR_ALGEBRA_TOPIC_LESSONS: Record<string, readonly string[]> = {
  "Vectors, linear combinations and span": ["vectors-linear-combinations"],
  "Linear systems and elimination": ["linear-systems"],
  "Row reduction, rank and solution sets": ["row-reduction-solution-sets"],
  "Matrix algebra and composition": ["matrix-algebra"],
  "Inverses and invertibility": ["inverses"],
  "Elementary matrices and LU factorization": ["lu-elementary"],
  "Vector spaces, independence, basis and dimension": ["subspaces", "linear-independence", "basis-dimension"],
  "Four fundamental subspaces and linear maps": ["four-subspaces", "rank-nullity", "linear-maps"],
  "Orthogonality, projections and least squares": ["orthogonality", "projections", "least-squares"],
  "Determinants and QR factorization": ["determinants", "cofactors-cramer", "gram-schmidt-qr"],
  "Eigenvalues and diagonalization": ["eigenvalues-eigenvectors", "diagonalization", "powers-markov"],
  "Symmetric matrices and positive definiteness": [],
  "SVD and low-rank approximation": [],
  "Applications to quant finance and data": [],
};
const lessonTopicById = new Map(
  Object.entries(LINEAR_ALGEBRA_TOPIC_LESSONS).flatMap(([area, ids]) => ids.map((id) => [id, area] as const)),
);
const unmappedLessons = lessons.filter((lesson) => !lessonTopicById.has(lesson.id));
if (unmappedLessons.length) {
  throw new Error(`Linear Algebra Studies registration has lessons without a coverage topic: ${unmappedLessons.map((lesson) => lesson.id).join(", ")}`);
}


/**
 * Linear Algebra registration for the shared Studies directory.
 *
 * This is a read-only catalogue projection. Linear Algebra continues to own its
 * lesson content, pathway definitions, question bank, grading and progress
 * store. Its optional progress projection reads the canonical payload directly
 * and never calls the store's mutating hydration path.
 */
export const LINEAR_ALGEBRA_STUDIES_REGISTRATION = {
  descriptor: {
    id: "linear-algebra",
    title: "Linear Algebra",
    description: "A structured linear algebra curriculum from vectors and linear systems through matrix factorisations, vector spaces, eigenvalues and the singular value decomposition, with an eye to quant finance and data science.",
    route: "/linear-algebra/studies",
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
      id: "algebra-course",
      disciplineId: "linear-algebra",
      kind: "course",
      title: "Algebra Archive",
      description: "Vectors, linear systems, matrix algebra and factorisations, building toward eigenvalues and the SVD.",
      route: "/",
      symbol: "⊞",
      capabilities: [
        "theory", "formulas", "examples", "practice", "assessment", "answer-review",
        "revision", "bookmarks", "drafts", "timers", "attempt-history", "analytics", "goals", "mastery",
      ],
    },
    ...coverageAreas.map((area) => ({
      id: `algebra-topic-${area.id}`,
      disciplineId: "linear-algebra",
      kind: "topic" as const,
      title: area.area,
      description: area.status === "planned" ? `Planned coverage: ${area.scope}` : area.scope,
      parentId: "algebra-course",
    })),
    ...lessons.map((lesson) => ({
      id: lesson.id,
      disciplineId: "linear-algebra",
      kind: "lesson" as const,
      title: lesson.title,
      description: lesson.description,
      parentId: topicIdForArea(lessonTopicById.get(lesson.id)!),
      route: `/linear-algebra/?lesson=${lesson.id}`,
    })),
  ],
  pathways: pathways.map((pathway) => ({
    id: pathway.id,
    disciplineId: "linear-algebra",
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
  /**
   * Read only the canonical v3 payload. In particular, do not call useStore():
   * its normal hydration path may initialise reward metadata or persist a
   * migration. A missing key is an empty record; malformed data stays unknown.
   */
  completionSource: {
    type: "explicit-id-array",
    storageKey: "la-progress-v1",
    field: "completed",
    contentKind: "lesson",
  },
  readProgress: () => {
    if (typeof window === "undefined") return [];
    const stored = readStoredProgress(
      (key) => window.localStorage.getItem(key),
      LINEAR_ALGEBRA_STORAGE_KEY,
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
        ? completedSnapshot("algebra-course", lastActivityAt)
        : activitySnapshot("algebra-course", activityCount + completedCount, lastActivityAt),
    );
    return snapshots;
  },
} satisfies StudyDisciplineRegistration;
