import Link from "next/link";

export default function NotFound() {
  return (
    <main className="statistics-workspace learner-experience">
      <nav className="statistics-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">← Statistics</Link>
      </nav>
      <section className="study-hero statistics-hero" aria-labelledby="statistics-not-found-title">
        <div className="statistics-hero-copy">
          <div className="study-eyebrow">STATISTICS · NAVIGATION</div>
          <h1 id="statistics-not-found-title">Page not found</h1>
          <p>The requested Statistics page does not exist or is no longer published.</p>
          <div className="statistics-primary-action">
            <Link className="study-button study-button-primary" href="/">
              Return to Statistics
            </Link>
          </div>
        </div>
        <div className="statistics-hero-mark" aria-hidden="true">∑</div>
      </section>
    </main>
  );
}
