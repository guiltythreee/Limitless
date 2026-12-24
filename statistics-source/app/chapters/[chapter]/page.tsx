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
  return <main className="statistics-workspace learner-experience">
    <nav className="statistics-breadcrumb" aria-label="Breadcrumb"><Link href="/">← Statistics</Link></nav>
    <h1>{chapter.title}</h1>
    <nav className="learner-navigation statistics-primary-action" aria-label="Start chapter">
      <Link href={`/chapters/${chapter.id}/theory/`}>Read theory →</Link>
    </nav>
    <details className="learner-disclosure">
      <summary>Practice and solutions</summary>
      <nav className="learner-disclosure__body learner-browse-group" aria-label="Chapter materials">
        {chapter.practice && <Link href={`/chapters/${chapter.id}/practice/`}>Practice all MCQs →</Link>}
        {sections.filter(section => section.id !== "theory").map(section =>
          <Link key={section.id} href={`/chapters/${chapter.id}/${section.id}/`}>{section.title === "Easy MCQs" || section.title === "Medium and hard MCQs" ? "Read " + section.title.toLowerCase() + " and explanations" : section.title}</Link>)}
      </nav>
    </details>
    <details className="learner-disclosure">
      <summary>Study offline</summary>
      <div className="statistics-offline-cta learner-disclosure__body">
        <Link href={`/chapters/${chapter.id}/offline/`}>Prepare a complete offline chapter →</Link>
        <p>Includes available sections, expandable MCQ answers, long problems and worked solutions.</p>
      </div>
    </details>
  </main>;
}
