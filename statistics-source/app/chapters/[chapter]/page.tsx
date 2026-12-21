import Link from "next/link";
import { notFound } from "next/navigation";
import { chapterSections, statisticsChapters } from "../../content/chapters";
import OfflineChapterDownload from "../../components/OfflineChapterDownload";
import OfflineChapterDownload from "../../components/OfflineChapterDownload";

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
    <OfflineChapterDownload
      chapterId={chapter.id}
      chapterTitle={chapter.title}
      sections={sections.map(({ id: sectionId, title }) => ({ id: sectionId, title }))}
    />
    <div className="statistics-sections">{sections.map(section =>
      <Link key={section.id} href={`/chapters/${chapter.id}/${section.id}/`}>{section.title} →</Link>
    )}</div>
    <nav className="statistics-breadcrumb"><Link href="/">All chapters</Link></nav>
  </main>;
}
