"use client";

import { dueInDays, questionStats, selectRevision } from "../platform/learning/revision";
import type { Activity } from "../platform/learning";

type TopicLink = { id: string; title: string };

const when = (ts: number) => (ts > 0 ? new Date(ts).toLocaleDateString() : "date unknown");

/** Spaced revision: what to look at again, in order. Rules live in platform/learning/revision.ts. */
export default function RevisionPanel({
  activities,
  topics,
  resolveTopic,
  onOpen,
  now = Date.now(),
  title = "Spaced revision",
}: {
  activities: readonly Activity[];
  topics: readonly TopicLink[];
  resolveTopic: (questionId: string) => string | undefined;
  onOpen: (questionId: string, topicId: string) => void;
  now?: number;
  title?: string;
}) {
  const topicById = new Map(topics.map((t) => [t.id, t]));
  const stats = questionStats(activities);
  const ids = Object.keys(stats).filter((id) => {
    const t = resolveTopic(id);
    return !!t && topicById.has(t);
  });
  const ordered = selectRevision(activities, ids, 60, now);
  const rows = ordered.map((id) => ({ id, stat: stats[id], due: dueInDays(stats[id], now) }));
  const dueNow = rows.filter((r) => r.due <= 0);
  const later = rows.filter((r) => r.due > 0);

  const renderRow = (r: (typeof rows)[number]) => {
    const topicId = resolveTopic(r.id)!;
    return (
      <div className="study-utility-row study-utility-row--item" key={r.id}>
        <div className="study-utility-row__copy">
          <div className="study-utility-row__title">{topicById.get(topicId)?.title} · {r.id}</div>
          <div className="study-utility-row__meta">
            {r.stat.attempts} {r.stat.attempts === 1 ? "attempt" : "attempts"} · last {when(r.stat.lastTs)} ·{" "}
            {r.stat.run === 0 ? "missed last time" : `${r.stat.run} correct in a row`}
            {r.due > 0 ? ` · due in ${r.due} ${r.due === 1 ? "day" : "days"}` : ""}
          </div>
        </div>
        <div className="study-utility-row__actions">
          <button className="btn btn-gold study-utility-action" onClick={() => onOpen(r.id, topicId)}>Revise →</button>
        </div>
      </div>
    );
  };

  return (
    <section className="study-utility-panel" aria-label={title}>
      <div className="study-utility-panel__header">
        <div className="study-utility-panel__heading">
          <h2 className="study-utility-panel__title">{title}</h2>
          <div className="sub study-utility-panel__description">
            {dueNow.length} due now · {later.length} coming up · questions return after 1, 3, 7, 14, 30 and 60 clean days
          </div>
        </div>
      </div>
      <div className="study-utility-panel__content">
        {rows.length === 0 ? (
          <div className="study-utility-empty">
            <p>Nothing to revise yet. Answer some questions and they will appear here on a spaced schedule.</p>
          </div>
        ) : (
          <>
            {dueNow.length > 0 && <><h3 className="study-utility-subhead">Due now</h3><div className="study-utility-list">{dueNow.map(renderRow)}</div></>}
            {later.length > 0 && <><h3 className="study-utility-subhead">Coming up</h3><div className="study-utility-list">{later.map(renderRow)}</div></>}
          </>
        )}
      </div>
    </section>
  );
}
