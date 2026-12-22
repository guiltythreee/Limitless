import { readFileSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import MarkdownReader from "../../../content/MarkdownReader";
import ChapterNavigation from "../../../components/ChapterNavigation";
import { chapterSections, statisticsChapters } from "../../../content/chapters";

export const dynamicParams = false;
export function generateStaticParams() {
  return statisticsChapters.flatMap(chapter => chapterSections(chapter).map(section => ({
    chapter: chapter.id, section: section.id,
  })));
}

export default async function SectionPage({ params }: { params: Promise<{ chapter: string; section: string }> }) {
  const { chapter: id, section: sectionId } = await params;
  const chapter = statisticsChapters.find(item => item.id === id);
  if (!chapter) notFound();
  const sections = chapterSections(chapter);
  const section = sections.find(item => item.id === sectionId);
  if (!section) notFound();
  const source = readFileSync(path.join(process.cwd(), "content", "chapters", `${chapter.id}-${section.id}.md`), "utf8");
  const nextSection = sections[sections.findIndex(item => item.id === section.id) + 1];
  return <main className="statistics-workspace learner-experience">
    <nav className="statistics-breadcrumb" aria-label="Breadcrumb">
      <Link href="/">Statistics</Link> / <Link href={`/chapters/${chapter.id}/`}>{chapter.title}</Link> / {section.title}
    </nav>
    <ChapterNavigation chapter={chapter} />
    <MarkdownReader source={source} />
    {nextSection && <nav className="learner-navigation" aria-label="Continue studying">
      <Link href={`/chapters/${chapter.id}/${nextSection.id}/`}>Continue to {nextSection.title} →</Link>
    </nav>}
    <ChapterNavigation chapter={chapter} sectionId={section.id} footer />
  </main>;
}
