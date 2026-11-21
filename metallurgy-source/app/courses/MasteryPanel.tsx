"use client";

import { topicAggregateFromCounts } from "../platform/learning/revision";
import type { Activity } from "../platform/learning";

type TopicCount = { id: string; title: string; count: number };

/** Mastery: a question is mastered after 2+ attempts with its last 2 correct. */
export default function MasteryPanel({
  activities,
  topics,
  resolveTopic,
  title = "Mastery",
}: {
  activities: readonly Activity[];
  topics: readonly TopicCount[];
  resolveTopic: (questionId: string) => string | undefined;
  title?: string;
}) {
  const totals = Object.fromEntries(topics.map((t) => [t.id, t.count]));
  const agg = topicAggregateFromCounts(activities, resolveTopic, totals);
  const rows = topics.map((t) => ({ t, a: agg[t.id] })).filter((r) => r.a);
  const sum = (k: "mastered" | "done" | "total") => rows.reduce((n, r) => n + r.a[k], 0);

  return (
    <section className="study-utility-panel" aria-label={title}>
      <div className="study-utility-panel__header">
        <div className="study-utility-panel__heading">
          <h2 className="study-utility-panel__title">{title}</h2>
          <div className="sub study-utility-panel__description">
            {sum("mastered")} mastered · {sum("done")} attempted · {sum("total")} questions in the course
          </div>
        </div>
      </div>
      <div className="study-utility-panel__content">
        {rows.length === 0 ? (
          <div className="study-utility-empty"><p>No topics to show yet.</p></div>
        ) : (
          <div className="study-utility-list">
            {rows.map(({ t, a }) => (
              <div className="study-utility-row study-utility-row--item" key={t.id}>
                <div className="study-utility-row__copy">
                  <div className="study-utility-row__title">{t.title}</div>
                  <div className="study-utility-row__meta">
                    <span className="ch-bar" aria-hidden="true"><i style={{ width: `${a.total ? Math.round((a.mastered / a.total) * 100) : 0}%` }} /></span>{" "}
                    {a.mastered}/{a.total} mastered · {a.done} tried{a.done ? ` · ${Math.round(a.acc * 100)}% correct` : ""}
                    {a.weak ? " · needs work" : ""}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
