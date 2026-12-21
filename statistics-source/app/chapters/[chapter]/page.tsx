import Link from "next/link";
import { notFound } from "next/navigation";
import { chapterSections, statisticsChapters } from "../../content/chapters";

export const dynamicParams = false;
export function generateStaticParams() {
  return statisticsChapters.map(chapter => ({ chapter: chapter.id }));
}

export default async function ChapterPage({ params }: { params: Promise<{ chapter: string }> }) {
  const { chapter: id } = await params;
  const chapter = statisticsChapters.find(item => item.id === id);
  if (!chapter) notFound();
  const sections = chapterSections(chapter);
  return <main className="statistics-workspace">
    <nav className="statistics-breadcrumb"><Link href="/studies/">Statistics</Link> / {chapter.id}</nav>
    <h1>{chapter.title}</h1>
    <p>Choose the theory, question bank or worked solutions.</p>
    <div className="statistics-sections">{sections.map(section =>
      <Link key={section.id} href={`/chapters/${chapter.id}/${section.id}/`}>{section.title} →</Link>
    )}</div>
    <div className="statistics-offline-cta">
      <Link href={`/chapters/${chapter.id}/offline/`}>Prepare a complete offline chapter →</Link>
      <p>Includes all available sections, expandable MCQ answers, long problems and worked solutions.</p>
    </div>
    <nav className="statistics-breadcrumb"><Link href="/">All chapters</Link></nav>
  </main>;
}
