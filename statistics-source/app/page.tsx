import Link from "next/link";
import { statisticsModules } from "./content";

const accent = { "--studies-accent": "#69c9f3", "--studies-line": "rgba(105,190,239,.25)" } as React.CSSProperties;

export default function StatisticsWorkspacePage() {
  return (
    <main className="studies-landing" style={accent}>
      <nav className="studies-landing__subnav" aria-label="Page navigation">
        <Link href="/studies/">← Studies &amp; Disciplines</Link><span aria-hidden="true">／</span><span>Statistics</span>
      </nav>
      <section className="studies-landing__hero">
        <div className="studies-landing__hero-copy">
          <div className="studies-landing__eyebrow">Limitless · Studies</div>
          <h1>Statistics Workspace</h1>
          <p>The Statistics workspace is scaffolded and ready for modules to be registered.</p>
          <div className="studies-landing__hero-meta"><span>{statisticsModules.length} modules</span><span>Content registry connected</span></div>
          <Link className="studies-landing__open" href="/studies/">Return to Statistics directory →</Link>
        </div>
        <div className="studies-landing__hero-mark" aria-hidden="true"><span>σ</span><small>LIMITLESS</small></div>
      </section>
      <section className="studies-landing__section" aria-labelledby="statistics-workspace-title">
        <div className="studies-landing__section-head">
          <div><div className="studies-landing__eyebrow">Workspace</div><h2 id="statistics-workspace-title">Registered modules</h2></div>
          <span className="studies-landing__meta">{statisticsModules.length}</span>
        </div>
        {statisticsModules.length === 0
          ? <div className="studies-landing__notice">The module registry is empty.</div>
          : <div className="studies-landing__grid">{statisticsModules.slice().sort((a,b)=>a.order-b.order).map(module =>
              <article className="studies-landing__card" key={module.id}><h3>{module.title}</h3>{module.description && <p>{module.description}</p>}</article>
            )}</div>}
      </section>
    </main>
  );
}
