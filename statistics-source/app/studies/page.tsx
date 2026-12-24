import Link from "next/link";

export default function StatisticsStudiesPage() {
  return <main className="studies-landing statistics-studies-page">
    <nav className="studies-landing__subnav" aria-label="Breadcrumb"><a href="/#continue-learning">← Studies</a></nav>
    <section className="studies-landing__hero">
      <div className="studies-landing__hero-copy">
        <h1>Statistics</h1>
        <p>Describe data, quantify uncertainty, and build statistical estimates.</p>
        <Link href="/" className="statistics-studies-open">Open Statistics workspace <span aria-hidden="true">→</span></Link>
      </div>
      <div className="studies-landing__hero-mark" aria-hidden="true"><span>σ</span></div>
    </section>
  </main>;
}
