"use client";

import { useEffect, useState } from "react";
import { MODULES } from "../../public/topics/data.mjs";
import { createStore } from "../../public/topics/store.mjs";

type Link = string[];
export type CourseTopic = { id: string; title: string; learn: Link[]; asked: Link[] };

export function topicsFor(courseCode: string): { topics: CourseTopic[]; papers: Link[] } {
  const prefix = `${courseCode.toLowerCase()}-`;
  const found = MODULES.find((item) => item.topics[0]?.id.startsWith(prefix));
  return { topics: (found?.topics ?? []) as CourseTopic[], papers: (found?.papers ?? []) as Link[] };
}

// Ticks are shared with the topic list page, so finishing a topic in either place counts in both.
const store = () => createStore({
  getItem: (key: string) => window.localStorage.getItem(key),
  setItem: (key: string, value: string) => window.localStorage.setItem(key, value),
});

export function useFinishedTopics() {
  const [done, setDone] = useState<Set<string>>(new Set());
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const reload = () => { const state = store().read(); setDone(state.done); setFailed(!state.ok); };
    reload();
    const events = ["pageshow", "storage", "limitless:cloud-sync-hydrated"];
    events.forEach((name) => window.addEventListener(name, reload));
    return () => events.forEach((name) => window.removeEventListener(name, reload));
  }, []);
  const tick = (id: string, on: boolean) => {
    if (!store().set(`t:${id}`, on)) { setFailed(true); return; }
    setDone(store().read().done);
  };
  return { done, failed, tick };
}

// Paper paths are written relative to the topic list folder (papers/…), so point them there.
const resolve = (href: string) => /^(https?:|\/)/.test(href) ? href : `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/topics/${href}`;

function Links({ entries }: { entries: Link[] }) {
  return (
    <ul className="semester-topic-links">
      {entries.map(([title, href, source]) => (
        <li key={href + title}>
          <a href={resolve(href)} target="_blank" rel="noopener">{title}</a>
          {source ? <small>{source}</small> : null}
        </li>
      ))}
    </ul>
  );
}

export function TopicView({ topic, papers, finished, onFinished }: { topic: CourseTopic; papers: Link[]; finished: boolean; onFinished: (on: boolean) => void }) {
  return (
    <section className="semester-course-panel semester-topic-view">
      <h3>Watch and read</h3>
      <Links entries={topic.learn} />
      <h3>Asked in past papers</h3>
      {topic.asked.length ? <Links entries={topic.asked} /> : <p className="semester-empty">Not found in the past papers collected here.</p>}
      <details>
        <summary>All question papers for this course</summary>
        <Links entries={papers} />
      </details>
      <label className="semester-topic-done">
        <input type="checkbox" checked={finished} onChange={(event) => onFinished(event.target.checked)} />
        I have finished this topic
      </label>
    </section>
  );
}
