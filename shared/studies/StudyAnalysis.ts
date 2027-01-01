export type StudyAnalysisScope =
  | { kind: "all" }
  | { kind: "rank"; rank: number }
  | { kind: "lesson"; id: string };

interface LessonOption {
  id: string;
  title: string;
  quiz: readonly unknown[];
}

interface ChapterOption {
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
  chapters: readonly ChapterOption[];
  questions: readonly QuestionScope[];
  GoalCard: (props: any) => any;
  StreakCard: (props: any) => any;
  StatsPanel: (props: {
    scope: StudyAnalysisScope;
    poolSize: number;
    scopeControl?: any;
  }) => any;
}

interface ReactRuntime {
  createElement: (...args: any[]) => any;
  useState: <T>(initial: T) => [T, (value: T) => void];
}

/**
 * Shared scope controls and analysis layout for study workspaces.
 * React is supplied by each consuming app so module resolution stays local
 * to that app's own dependency tree.
 */
export function createStudyAnalysis(React: ReactRuntime) {
  const h = React.createElement;

  return function StudyAnalysis({
    disciplineLabel,
    containerClassName,
    lessons,
    chapters,
    questions,
    GoalCard,
    StreakCard,
    StatsPanel,
  }: StudyAnalysisProps) {
    const [kind, setKind] = React.useState<"all" | "rank" | "lesson">("all");
    const [rank, setRank] = React.useState(9);
    const [lessonId, setLessonId] = React.useState(lessons[0]?.id ?? "");
    const scope: StudyAnalysisScope = kind === "all"
      ? { kind: "all" }
      : kind === "rank"
        ? { kind: "rank", rank }
        : { kind: "lesson", id: lessonId };
    const pool = questions.filter((question) =>
      kind === "all" ||
      (kind === "rank" ? question.rank === rank : question.lessonId === lessonId),
    ).length;
    const chapterChoices = chapters.filter((chapter) =>
      questions.some((question) => question.rank === chapter.num),
    );

    const control = h("div", { className: "flex flex-wrap items-center gap-2" },
      h("select", {
        value: kind,
        onChange: (event: { target: { value: string } }) => setKind(event.target.value as typeof kind),
        className: "pill",
        "aria-label": "Scope",
      },
        h("option", { value: "all" }, `Complete ${disciplineLabel}`),
        h("option", { value: "rank" }, "One chapter"),
        h("option", { value: "lesson" }, "One topic"),
      ),
      kind === "rank" ? h("select", {
        value: rank,
        onChange: (event: { target: { value: string } }) => setRank(Number(event.target.value)),
        className: "pill",
        "aria-label": "Chapter",
      }, ...chapterChoices.map((chapter) =>
        h("option", { key: chapter.num, value: chapter.num }, `Chapter ${10 - chapter.num}`),
      )) : null,
      kind === "lesson" ? h("select", {
        value: lessonId,
        onChange: (event: { target: { value: string } }) => setLessonId(event.target.value),
        className: "pill max-w-[240px]",
        "aria-label": "Topic",
      }, ...lessons.filter((lesson) => lesson.quiz.length > 0).map((lesson) =>
        h("option", { key: lesson.id, value: lesson.id }, lesson.title),
      )) : null,
    );

    return h("div", { className: `${containerClassName} mx-auto max-w-4xl space-y-5` },
      h("div", { className: "grid gap-5 md:grid-cols-2" },
        h(GoalCard, null),
        h(StreakCard, null),
      ),
      h(StatsPanel, { scope, poolSize: pool, scopeControl: control }),
    );
  };
}
