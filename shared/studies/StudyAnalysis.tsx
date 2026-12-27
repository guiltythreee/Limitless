"use client";

import { useState, type ComponentType, type ReactNode } from "react";

export type StudyAnalysisScope =
  | { kind: "all" }
  | { kind: "rank"; rank: number }
  | { kind: "lesson"; id: string };

interface LessonOption {
  id: string;
  title: string;
  quiz: readonly unknown[];
}

interface RankOption {
  num: number;
}

interface QuestionScope {
  rank: number;
  lessonId: string;
}

interface StudyAnalysisProps {
  disciplineLabel: string;
  containerClassName: string;
  lessons: readonly LessonOption[];
  ranks: readonly RankOption[];
  questions: readonly QuestionScope[];
  GoalCard: ComponentType;
  StreakCard: ComponentType;
  StatsPanel: ComponentType<{
    scope: StudyAnalysisScope;
    poolSize: number;
    scopeControl?: ReactNode;
  }>;
}

/**
 * Shared scope controls and analysis layout for study workspaces.
 * Discipline-specific data, persistence and dashboard calculations remain local.
 */
export default function StudyAnalysis({
  disciplineLabel,
  containerClassName,
  lessons,
  ranks,
  questions,
  GoalCard,
  StreakCard,
  StatsPanel,
}: StudyAnalysisProps) {
  const [kind, setKind] = useState<"all" | "rank" | "lesson">("all");
  const [rank, setRank] = useState(ranks[0]?.num ?? 9);
  const [lessonId, setLessonId] = useState(lessons[0]?.id ?? "");
  const scope: StudyAnalysisScope = kind === "all"
    ? { kind: "all" }
    : kind === "rank"
      ? { kind: "rank", rank }
      : { kind: "lesson", id: lessonId };
  const pool = questions.filter((question) =>
    kind === "all" ||
    (kind === "rank" ? question.rank === rank : question.lessonId === lessonId),
  ).length;
  const rankChoices = ranks.filter((chapter) =>
    questions.some((question) => question.rank === chapter.num),
  );

  const control = (
    <div className="flex flex-wrap items-center gap-2">
      <select
        value={kind}
        onChange={(event) => setKind(event.target.value as typeof kind)}
        className="pill"
        aria-label="Scope"
      >
        <option value="all">Complete {disciplineLabel}</option>
        <option value="rank">One chapter</option>
        <option value="lesson">One topic</option>
      </select>
      {kind === "rank" && (
        <select
          value={rank}
          onChange={(event) => setRank(Number(event.target.value))}
          className="pill"
          aria-label="Chapter"
        >
          {rankChoices.map((chapter) => (
            <option key={chapter.num} value={chapter.num}>
              Chapter {10 - chapter.num}
            </option>
          ))}
        </select>
      )}
      {kind === "lesson" && (
        <select
          value={lessonId}
          onChange={(event) => setLessonId(event.target.value)}
          className="pill max-w-[240px]"
          aria-label="Topic"
        >
          {lessons.filter((lesson) => lesson.quiz.length > 0).map((lesson) => (
            <option key={lesson.id} value={lesson.id}>{lesson.title}</option>
          ))}
        </select>
      )}
    </div>
  );

  return (
    <div className={`${containerClassName} mx-auto max-w-4xl space-y-5`}>
      <div className="grid gap-5 md:grid-cols-2">
        <GoalCard />
        <StreakCard />
      </div>
      <StatsPanel scope={scope} poolSize={pool} scopeControl={control} />
    </div>
  );
}
