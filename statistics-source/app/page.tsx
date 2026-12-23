import Link from "next/link";
import { statisticsChapters } from "./content/chapters";

export default function StatisticsWorkspacePage() {
  return <main className="statistics-workspace learner-experience">
    <nav className="statistics-breadcrumb" aria-label="Breadcrumb"><a href="/#continue-learning">← Studies</a></nav>
    <section className="statistics-intro">
      <h1>Statistics</h1>
      <p>Study statistical reasoning, from describing data to estimation.</p>
      <nav className="learner-navigation" aria-label="Start studying">
        <Link href={`/chapters/${statisticsChapters[0].id}/theory/`}>Start with chapter 1 →</Link>
      </nav>
    </section>
    <section aria-labelledby="statistics-chapters-title">
      <h2 id="statistics-chapters-title">Chapters</h2>
      <div className="learner-browse-group">
        {statisticsChapters.map((chapter, index) =>
          <Link key={chapter.id} href={`/chapters/${chapter.id}/`}>{index + 1}. {chapter.title}</Link>)}
      </div>
    </section>
    <Link href="/studies/">Statistics overview</Link>
  </main>;
}
