import Link from "next/link";
import { statisticsChapters } from "../content/chapters";

export default function StatisticsStudiesPage() {
  return <main className="studies-landing">
    <nav className="studies-landing__subnav" aria-label="Page navigation"><Link href="/">← Statistics</Link></nav>
    <section className="studies-landing__hero">
      <div className="studies-landing__hero-copy">
        <div className="studies-landing__eyebrow">Studies &amp; Disciplines</div>
        <h1>Statistics</h1>
        <p>Learn how to describe data, reason about uncertainty and estimate quantities.</p>
        <Link className="studies-landing__open" href={`/chapters/${statisticsChapters[0].id}/theory/`}>Start learning →</Link>
      </div>
      <div className="studies-landing__hero-mark" aria-hidden="true"><span>σ</span></div>
    </section>
    <section className="studies-landing__section" aria-labelledby="statistics-chapters-title">
      <h2 id="statistics-chapters-title">Chapters</h2>
      <div className="studies-landing__grid">{statisticsChapters.map(chapter =>
        <article className="studies-landing__card" key={chapter.id}>
          <h3><Link href={`/chapters/${chapter.id}/`}>{chapter.title} →</Link></h3>
        </article>)}</div>
    </section>
  </main>;
}
