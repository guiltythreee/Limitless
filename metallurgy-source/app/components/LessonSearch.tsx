"use client";

import { useRef, useState } from "react";

type Hit = { url: string; excerpt: string; meta: { title: string; course: string } };
type Pagefind = { search: (q: string, options: { filters: { course: string } }) => Promise<{ results: { data: () => Promise<Hit> }[] }> };

/** Searches the lesson text indexed at build time (scripts/build-search-index.mjs). */
export default function LessonSearch({ courseCode, label = "lessons" }: { courseCode: string; label?: string }) {
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<Hit[] | null>(null);
  const [failed, setFailed] = useState(false);
  const latest = useRef("");

  async function search(value: string) {
    setQuery(value);
    latest.current = value;
    if (value.trim().length < 2) return setHits(null);
    try {
      const src = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/pagefind/pagefind.js`;
      const engine = (await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ src)) as Pagefind;
      const { results } = await engine.search(value, { filters: { course: courseCode } });
      const found = await Promise.all(results.slice(0, 6).map((r) => r.data()));
      if (latest.current === value) { setHits(found); setFailed(false); }
    } catch {
      setFailed(true);
    }
  }

  return (
    <div className="lesson-search" role="search">
      <input type="search" value={query} onChange={(e) => void search(e.target.value)}
        placeholder={`Search ${courseCode} ${label}`} aria-label={`Search ${courseCode} ${label}`} />
      {failed && <p role="status">Search is not available right now.</p>}
      {!failed && hits && (
        <ul aria-label="Search results">
          {hits.length === 0 && <li className="lesson-search-empty">Nothing found.</li>}
          {hits.map((hit) => (
            <li key={hit.url}>
              <a href={hit.url}>
                <strong>{hit.meta.title}</strong>
                <span dangerouslySetInnerHTML={{ __html: hit.excerpt }} />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
