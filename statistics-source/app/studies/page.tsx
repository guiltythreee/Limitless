import Link from "next/link";

export default function StatisticsStudiesPage() {
  return <main className="studies-landing">
    <nav className="studies-landing__subnav" aria-label="Breadcrumb"><a href="/#continue-learning">← Studies</a></nav>
    <section className="studies-landing__hero">
      <div className="studies-landing__hero-copy">
        <div className="studies-landing__eyebrow">Studies &amp; Disciplines</div>
        <h1>Statistics</h1>
        <p>Learn how to describe data, reason about uncertainty and estimate quantities. The Statistics workspace contains the chapter material, examples and practice in one place.</p>
        <Link href="/" className="statistics-studies-open">Open Statistics workspace <span aria-hidden="true">→</span></Link>
      </div>
      <div className="studies-landing__hero-mark" aria-hidden="true"><span>σ</span></div>
    </section>
  </main>;
}
