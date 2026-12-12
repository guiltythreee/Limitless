import Link from "next/link";
import { statisticsModules } from "../content";

const accent = { "--studies-accent": "#69c9f3", "--studies-line": "rgba(105,190,239,.25)" } as React.CSSProperties;

export default function StatisticsStudiesPage() {
  return (
    <main className="studies-landing" style={accent}>
      <nav className="studies-landing__subnav" aria-label="Page navigation">
        <Link href="/">← Statistics</Link><span aria-hidden="true">／</span><span>Studies &amp; Disciplines</span>
      </nav>
      <section className="studies-landing__hero">
        <div className="studies-landing__hero-copy">
          <div className="studies-landing__eyebrow">Studies &amp; Disciplines</div>
          <h1>Statistics</h1>
          <p>A dedicated workspace for statistical methods and data analysis.</p>
          <div className="studies-landing__hero-meta"><span>Section scaffold</span><span>{statisticsModules.length} modules registered</span></div>
          <Link className="studies-landing__open" href="/">Open workspace →</Link>
        </div>
        <div className="studies-landing__hero-mark" aria-hidden="true"><span>σ</span><small>LIMITLESS</small></div>
      </section>
      <section className="studies-landing__section" aria-labelledby="statistics-modules-title">
        <div className="studies-landing__section-head">
          <div><div className="studies-landing__eyebrow">Module registry</div><h2 id="statistics-modules-title">Modules</h2></div>
          <span className="studies-landing__meta">{statisticsModules.length} registered</span>
        </div>
        {statisticsModules.length === 0
          ? <div className="studies-landing__notice">No modules have been added.</div>
          : <div className="studies-landing__grid">{statisticsModules.slice().sort((a,b)=>a.order-b.order).map(module =>
              <article className="studies-landing__card" key={module.id}><h3>{module.title}</h3>{module.description && <p>{module.description}</p>}<span className="studies-landing__course-status">{module.lessons.length} lessons registered</span></article>
            )}</div>}
      </section>
    </main>
  );
}
