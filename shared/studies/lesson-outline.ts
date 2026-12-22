type ElementFactory = (...args: any[]) => any;
type Lesson = { id: string; title: string; rank: number };
type Rank = { num: number; name: string };

export function createLessonOutline(h: ElementFactory, { lessons, ranks, activeId, completed, onChoose }: {
  lessons: Lesson[];
  ranks: Rank[];
  activeId: string;
  completed: string[];
  onChoose: (id: string) => void;
}) {
  return h("nav", { "aria-label": "Published lessons", className: "space-y-3" },
    ...ranks.flatMap(rank => {
      const group = lessons.filter(lesson => lesson.rank === rank.num);
      if (!group.length) return [];
      return [h("details", { key: rank.num, open: group.some(lesson => lesson.id === activeId), className: "learner-disclosure" },
        h("summary", null, rank.name),
        h("div", { className: "learner-disclosure__body learner-browse-group" },
          ...group.map(lesson => h("button", {
            key: lesson.id, type: "button", "aria-current": lesson.id === activeId ? "location" : undefined,
            onClick: () => onChoose(lesson.id),
          }, (completed.includes(lesson.id) ? "✓ " : "") + lesson.title)),
        ),
      )];
    }),
  );
}
