import Link from "next/link";
import { statisticsChapters } from "./content/chapters";

export default function StatisticsWorkspacePage() {
  const firstChapter = statisticsChapters[0];

  return <main className="statistics-workspace learner-experience">
    <nav className="statistics-breadcrumb" aria-label="Breadcrumb">
      <a href="/#continue-learning">← Studies</a>
    </nav>
    <section className="study-hero statistics-hero" aria-labelledby="statistics-title">
      <div className="statistics-hero-copy">
        <div className="study-eyebrow">STATISTICS · DISCIPLINE</div>
        <h1 id="statistics-title">Statistics</h1>
        <p>Study statistical reasoning, from describing data to estimation.</p>
        <div className="study-meta">
          <span>{statisticsChapters.length} chapters</span>
          <span>Data analysis · probability · estimation</span>
        </div>
        {firstChapter ? <div className="statistics-primary-action">
          <Link className="study-button study-button-primary" href={`/chapters/${firstChapter.id}/`}>
            Open first chapter
          </Link>
        </div> : null}
      </div>
      <div className="statistics-hero-mark" aria-hidden="true">∑</div>
    </section>
    <section className="study-section" aria-labelledby="statistics-chapters-title">
      <div className="study-section-heading">
        <div>
          <div className="study-kicker">CURRICULUM</div>
          <h2 id="statistics-chapters-title">Chapters</h2>
        </div>
        <span className="study-chip">{statisticsChapters.length} chapters</span>
      </div>
      <div className="study-grid statistics-chapter-grid">
        {statisticsChapters.map((chapter, index) =>
          <Link
            key={chapter.id}
            className="study-card statistics-chapter-card"
            href={`/chapters/${chapter.id}/`}
            aria-label={`Open chapter ${index + 1}: ${chapter.title}`}
          >
            <span className="statistics-chapter-index">{String(index + 1).padStart(2, "0")}</span>
            <h3>{chapter.title}</h3>
            <span className="statistics-chapter-open">Open chapter <span aria-hidden="true">→</span></span>
          </Link>)}
      </div>
    </section>
  </main>;
}
