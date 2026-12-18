import { lessons, pathways, coverageAreas } from "../content";
import { allQuestions } from "../lib/questions";
import { LOGICAL_REASONING_CURRICULUM_QUALITY_PROFILE, LOGICAL_REASONING_TOPIC_LESSONS } from "./curriculum-quality-profile";
import {
  activitySnapshot,
  completedSnapshot,
  readStoredProgress,
} from "../../../shared/studies/progress";
import type { StudyDisciplineRegistration } from "../../../shared/studies/contracts";

// Must stay aligned with the canonical key in app/lib/store.ts. Kept local to
// this adapter so the framework-neutral registry tests do not import React.
const LOGICAL_REASONING_STORAGE_KEY = "lr-progress-v1";

|-$/g, "");
const topicIdForArea = (area: string) => {
  const id = coverageAreas.find((entry) => entry.area === area)?.id;
  if (!id) throw new Error(`Missing stable coverage ID for topic: ${area}`);
  return `reasoning-topic-${id}`;
};
const lessonTopicById = new Map(
  Object.entries(LOGICAL_REASONING_TOPIC_LESSONS).flatMap(([area, ids]) => ids.map((id) => [id, area] as const)),
);
// The shared "tautologies-simplification" lesson is filed under equivalence,
// its most specific canonical topic, rather than duplicated under two parents.
lessonTopicById.set("tautologies-simplification", "Logical equivalence and De Morgan");
const unmappedLessons = lessons.filter((lesson) => !lessonTopicById.has(lesson.id));
if (unmappedLessons.length) {
  throw new Error(`Logical Reasoning Studies registration has lessons without a coverage topic: ${unmappedLessons.map((lesson) => lesson.id).join(", ")}`);
}


/**
 * Logical Reasoning registration for the shared Studies directory.
 *
 * This is a read-only catalogue projection. Logical Reasoning continues to own its
 * lesson content, pathway definitions, question bank, grading and progress
 * store. Its optional progress projection reads the canonical payload directly
 * and never calls the store's mutating hydration path.
 */
export const LOGICAL_REASONING_STUDIES_REGISTRATION = {
  descriptor: {
    id: "logical-reasoning",
    title: "Logical Reasoning",
    description: "A structured logical reasoning curriculum from truth tables and deduction through puzzles, constraint reasoning and quant-interview problem solving.",
    route: "/logical-reasoning/studies",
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
      id: "reasoning-course",
      disciplineId: "logical-reasoning",
      kind: "course",
      title: "Reasoning Archive",
      description: "Formal logic, deduction, puzzle strategy and interview-style reasoning.",
      route: "/logical-reasoning/studies",
      symbol: "⊢",
      capabilities: [
        "theory", "formulas", "examples", "practice", "assessment", "answer-review",
        "revision", "bookmarks", "drafts", "timers", "attempt-history", "analytics", "goals", "mastery",
      ],
    },
    ...coverageAreas.map((area) => ({
      id: `reasoning-topic-${area.id}`,
      disciplineId: "logical-reasoning",
      kind: "topic" as const,
      title: area.area,
      description: area.scope,
      parentId: "reasoning-course",
    })),
    ...lessons.map((lesson) => ({
      id: lesson.id,
      disciplineId: "logical-reasoning",
      kind: "lesson" as const,
      title: lesson.title,
      description: lesson.description,
      parentId: topicIdForArea(lessonTopicById.get(lesson.id)!),
    })),
  ],
  pathways: pathways.map((pathway) => ({
    id: pathway.id,
    disciplineId: "logical-reasoning",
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
  curriculumQualityProfiles: [LOGICAL_REASONING_CURRICULUM_QUALITY_PROFILE],
  /**
   * Read only the canonical v3 payload. In particular, do not call useStore():
   * its normal hydration path may initialise reward metadata or persist a
   * migration. A missing key is an empty record; malformed data stays unknown.
   */
  completionSource: {
    type: "explicit-id-array",
    storageKey: "lr-progress-v1",
    field: "completed",
    contentKind: "lesson",
  },
  readProgress: () => {
    if (typeof window === "undefined") return [];
    const stored = readStoredProgress(
      (key) => window.localStorage.getItem(key),
      LOGICAL_REASONING_STORAGE_KEY,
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
        ? completedSnapshot("reasoning-course", lastActivityAt)
        : activitySnapshot("reasoning-course", activityCount + completedCount, lastActivityAt),
    );
    return snapshots;
  },
} satisfies StudyDisciplineRegistration;
