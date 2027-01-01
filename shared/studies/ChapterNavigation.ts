type ElementFactory = (...args: any[]) => any;

export interface ChapterNavigationLesson {
  id: string;
  rank: number;
  title: string;
  minutes: number;
}

export interface ChapterNavigationPathway {
  id: string;
  label: string;
  lessonIds: readonly string[];
  description?: string;
  outcome?: string;
}

export interface ChapterNavigationChapter {
  num: number;
}

export interface ChapterNavigationProps {
  navLabel: string;
  pathwayInputId: string;
  idPrefix: string;
  pathwayId: string;
  pathways: readonly ChapterNavigationPathway[];
  lessons: readonly ChapterNavigationLesson[];
  chapters: readonly ChapterNavigationChapter[];
  activeId: string;
  completed: readonly string[];
  unitOf: Readonly<Record<string, string>>;
  open: readonly number[];
  onSave: (next: number[]) => void;
  onChoose: (id: string) => void;
  onPathwayChange: (id: string) => void;
}

/**
 * Shared chapter-navigation presentation. Each discipline keeps ownership of
 * its content, progress and session-storage policy; this helper only renders
 * the common controls and chapter list.
 */
export function createChapterNavigation(
  h: ElementFactory,
  props: ChapterNavigationProps,
) {
  const {
    navLabel, pathwayInputId, idPrefix, pathwayId, pathways, lessons, chapters,
    activeId, completed, unitOf, open, onSave, onChoose, onPathwayChange,
  } = props;
  const selectedPathway = pathways.find((pathway) => pathway.id === pathwayId);
  const lessonById = new Map(lessons.map((lesson) => [lesson.id, lesson]));
  const visibleLessons = selectedPathway
    ? selectedPathway.lessonIds.map((id) => lessonById.get(id)).filter(
        (lesson): lesson is ChapterNavigationLesson => lesson !== undefined,
      )
    : [...lessons];
  const withLessons = chapters.filter((chapter) =>
    visibleLessons.some((lesson) => lesson.rank === chapter.num),
  );
  const allOpen = withLessons.length > 0 &&
    withLessons.every((chapter) => open.includes(chapter.num));

  return h("nav", {
    "aria-label": navLabel,
    "data-study-topic-tree": "true",
  },
    h("details", { className: "learner-route-options mb-4" },
      h("summary", null, "Study route"),
      h("label", {
        htmlFor: pathwayInputId,
        className: "eyebrow mb-2 block px-2",
      }, "Choose a route"),
      h("select", {
        id: pathwayInputId,
        value: pathwayId,
        onChange: (event: { target: { value: string } }) => onPathwayChange(event.target.value),
        className: "w-full border border-gold/20 bg-ink px-3 py-3 text-xs text-parchment outline-none focus:border-gold/60",
      },
        h("option", { value: "all" }, "Full curriculum (recommended)"),
        ...pathways.map((pathway) =>
          h("option", { key: pathway.id, value: pathway.id }, pathway.label),
        ),
      ),
      h("p", {
        className: "mt-2 px-2 text-[10px] leading-4 text-faint",
      }, "This only filters the chapter list. Your full curriculum and saved progress stay intact."),
      selectedPathway && h("div", {
        className: "mt-3 border-l border-gold/30 pl-3",
      },
        h("p", { className: "text-xs leading-5 text-dim" }, selectedPathway.description),
        h("p", {
          className: "mt-2 text-[10px] leading-4 text-mutedgold",
        }, selectedPathway.outcome),
        h("p", {
          className: "mt-2 text-[10px] uppercase tracking-[.12em] text-faint",
        }, `${visibleLessons.filter((lesson) => completed.includes(lesson.id)).length} of ${visibleLessons.length} lessons completed`),
      ),
    ),
    h("div", {
      className: "mb-3 flex items-center justify-between px-2",
    },
      h("div", { className: "eyebrow" }, "Chapters"),
      h("button", {
        type: "button",
        onClick: () => onSave(allOpen ? [] : withLessons.map((chapter) => chapter.num)),
        className: "shrink-0 whitespace-nowrap text-[10px]! uppercase tracking-[.14em] text-mutedgold hover:text-gold",
      }, allOpen ? "Collapse all" : "Expand all"),
    ),
    h("div", { className: "space-y-2" },
      ...withLessons.map((chapter) => {
        const inChapter = visibleLessons.filter((lesson) => lesson.rank === chapter.num);
        const isOpen = open.includes(chapter.num);
        const done = inChapter.filter((lesson) => completed.includes(lesson.id)).length;
        const topicsId = `${idPrefix}-chapter-${chapter.num}-topics`;
        return h("div", { key: chapter.num },
          h("button", {
            type: "button",
            onClick: () => onSave(
              isOpen
                ? open.filter((number) => number !== chapter.num)
                : [...open, chapter.num],
            ),
            "aria-expanded": isOpen,
            "aria-controls": topicsId,
            className: "flex w-full items-center gap-2 border border-gold/10 px-3 py-2.5 text-left transition hover:bg-gold/5",
          },
            h("span", {
              className: `text-[10px] text-mutedgold transition-transform ${isOpen ? "rotate-90" : ""}`,
            }, "▶"),
            h("span", {
              className: "min-w-0 flex-1 text-[10px] font-bold uppercase tracking-[.16em] text-mutedgold",
            }, `Chapter ${10 - chapter.num}`),
            h("span", { className: "text-[10px] text-faint" }, `${done}/${inChapter.length}`),
          ),
          h("div", {
            id: topicsId,
            hidden: !isOpen,
            className: "mt-1 space-y-1",
          },
            ...inChapter.map((lesson) =>
              h("button", {
                key: lesson.id,
                type: "button",
                "aria-current": activeId === lesson.id ? "location" : undefined,
                onClick: () => onChoose(lesson.id),
                className: `flex w-full items-start gap-3 border px-3 py-3 text-left transition ${activeId === lesson.id ? "border-gold/45 bg-gold/[.07]" : "border-transparent hover:border-gold/15 hover:bg-gold/5"}`,
              },
                h("span", {
                  className: `serif mt-0.5 text-sm ${completed.includes(lesson.id) ? "text-gold" : "text-faint"}`,
                }, completed.includes(lesson.id) ? "✓" : unitOf[lesson.id]),
                h("span", { className: "min-w-0 flex-1" },
                  h("span", {
                    className: `block text-sm ${activeId === lesson.id ? "text-parchment" : "text-soft"}`,
                  }, lesson.title),
                  h("span", {
                    className: "mt-1 block text-[10px] uppercase tracking-widest text-faint",
                  }, `${lesson.minutes} min`),
                ),
              ),
            ),
          ),
        );
      }),
    ),
  );
}
