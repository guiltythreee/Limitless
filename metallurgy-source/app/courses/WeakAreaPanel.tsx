"use client";

import { focusTopics, questionStats, topicAggregateFromCounts } from "../platform/learning/revision";
import type { Activity } from "../platform/learning";

type TopicCount = { id: string; title: string; count: number };

/** Weak-area training: the topics to work on, and the questions currently missed in them. */
export default function WeakAreaPanel({
  activities,
  topics,
  resolveTopic,
  onOpen,
  onOpenTopic,
  title = "Weak-area training",
}: {
  activities: readonly Activity[];
  topics: readonly TopicCount[];
  resolveTopic: (questionId: string) => string | undefined;
  onOpen: (questionId: string, topicId: string) => void;
  /** Optional: jump to the topic's own practice. */
  onOpenTopic?: (topicId: string) => void;
  title?: string;
}) {
  const totals = Object.fromEntries(topics.map((t) => [t.id, t.count]));
  const agg = topicAggregateFromCounts(activities, resolveTopic, totals);
  const focus = focusTopics(agg);
  const anyWeak = focus.some((id) => agg[id]?.weak);
  const stats = questionStats(activities);
  const missedIn = (topicId: string) =>
    Object.values(stats).filter((s) => s.seen && s.run === 0 && resolveTopic(s.id) === topicId).map((s) => s.id);

  return (
    <section className="study-utility-panel" aria-label={title}>
      <div className="study-utility-panel__header">
        <div className="study-utility-panel__heading">
          <h2 className="study-utility-panel__title">{title}</h2>
          <div className="sub study-utility-panel__description">
            {anyWeak
              ? "Topics where accuracy is below 60% after at least 4 questions, worst first."
              : "No topic is flagged weak yet. These are your lowest-accuracy topics so far."}
          </div>
        </div>
      </div>
      <div className="study-utility-panel__content">
        {focus.length === 0 ? (
          <div className="study-utility-empty"><p>Nothing to target yet. Answer a few questions and your weak areas will appear here.</p></div>
        ) : (
          <div className="study-utility-list">
            {focus.map((id) => {
              const t = topics.find((x) => x.id === id);
              const a = agg[id];
              if (!t || !a) return null;
              const missed = missedIn(id);
              return (
                <div className="study-utility-row study-utility-row--item" key={id}>
                  <div className="study-utility-row__copy">
                    <div className="study-utility-row__title">{t.title}{a.weak ? " · Weak" : ""}</div>
                    <div className="study-utility-row__meta">
                      {Math.round(a.acc * 100)}% correct · {a.done}/{a.total} tried · {a.mastered} mastered
                    </div>
                    {missed.length > 0 && (
                      <div className="study-utility-row__meta">
                        Missed last time:{" "}
                        {missed.slice(0, 8).map((q) => (
                          <button key={q} className="btn study-utility-action" onClick={() => onOpen(q, id)}>{q}</button>
                        ))}
                        {missed.length > 8 ? ` +${missed.length - 8} more` : ""}
                      </div>
                    )}
                  </div>
                  {onOpenTopic && (
                    <div className="study-utility-row__actions">
                      <button className="btn btn-gold study-utility-action" onClick={() => onOpenTopic(id)}>Practise topic →</button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
