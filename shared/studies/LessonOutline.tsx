"use client";

type Lesson = { id: string; title: string; rank: number };
type Rank = { num: number; name: string };

export default function LessonOutline({ lessons, ranks, activeId, completed, onChoose }: {
  lessons: Lesson[];
  ranks: Rank[];
  activeId: string;
  completed: string[];
  onChoose: (id: string) => void;
}) {
  return <nav aria-label="Published lessons" className="space-y-3">
    {ranks.map(rank => {
      const group = lessons.filter(lesson => lesson.rank === rank.num);
      if (!group.length) return null;
      return <details key={rank.num} open={group.some(lesson => lesson.id === activeId)} className="learner-disclosure">
        <summary>{rank.name}</summary>
        <div className="learner-disclosure__body learner-browse-group">
          {group.map(lesson => <button key={lesson.id} type="button" aria-current={lesson.id === activeId ? "location" : undefined}
            onClick={() => onChoose(lesson.id)}>{completed.includes(lesson.id) ? "✓ " : ""}{lesson.title}</button>)}
        </div>
      </details>;
    })}
  </nav>;
}
