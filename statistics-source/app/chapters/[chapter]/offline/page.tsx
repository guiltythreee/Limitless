import { readFileSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import MarkdownReader from "../../../content/MarkdownReader";
import { chapterSections, statisticsChapters } from "../../../content/chapters";

export const dynamicParams = false;

export function generateStaticParams() {
  return statisticsChapters.map(chapter => ({ chapter: chapter.id }));
}

export default async function OfflineChapterPage({ params }: { params: Promise<{ chapter: string }> }) {
  const { chapter: id } = await params;
  const chapter = statisticsChapters.find(item => item.id === id);
  if (!chapter) notFound();

  const sections = chapterSections(chapter).map(section => ({
    ...section,
    source: readFileSync(
      path.join(process.cwd(), "content", "chapters", `${chapter.id}-${section.id}.md`),
      "utf8",
    ),
  }));

  return (
    <main className="statistics-workspace statistics-offline-chapter">
      <nav className="statistics-breadcrumb">
        <Link href="/">Statistics</Link> / <Link href={`/chapters/${chapter.id}/`}>{chapter.id}</Link> / Offline chapter
      </nav>
      <h1>{chapter.title}</h1>
      <p>
        This view contains every available section for the chapter, including the question banks and worked solutions.
        Save it as one standalone HTML file to read without a network connection. Answers remain expandable; no learner progress is stored.
      </p>

      <div className="statistics-offline-controls" data-offline-export-controls>
        <button
          type="button"
          data-offline-export-button
          data-offline-export-skip-scripts="true"
          data-offline-export-filename={`Limitless-Statistics-${chapter.id}-Offline.html`}
          data-offline-export-title={`Statistics — ${chapter.title}`}
          data-offline-export-notice="All available chapter sections and expandable answer explanations are included. No learner progress or account data is stored. The file requires no network connection."
          data-offline-export-max-bytes="4194304"
          data-offline-export-status-id="statistics-offline-status"
        >
          Download complete chapter
        </button>
        <span id="statistics-offline-status" className="statistics-offline-status" data-offline-export-status aria-live="polite" />
      </div>

      <nav className="statistics-offline-toc" aria-label="Chapter contents">
        {sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}
      </nav>

      {sections.map(section => (
        <section className="statistics-offline-section" id={section.id} key={section.id}>
          <h2>{section.title}</h2>
          <MarkdownReader source={section.source} />
        </section>
      ))}
      <nav className="statistics-breadcrumb">
        <Link href={`/chapters/${chapter.id}/`}>Back to chapter sections</Link>
      </nav>
      <Script src="/shared/offline/standalone-export.js" strategy="afterInteractive" data-offline-export-helper />
    </main>
  );
}
