import { readFileSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import MarkdownReader from "../../../content/MarkdownReader";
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
  return <main className="statistics-workspace">
    <nav className="statistics-breadcrumb"><Link href="/">Statistics</Link> / <Link href={`/chapters/${chapter.id}/`}>{chapter.title}</Link> / {section.title}</nav>
    <nav className="statistics-sections" aria-label="Chapter sections">{sections.map(item =>
      <Link key={item.id} aria-current={item.id === section.id ? "page" : undefined} href={`/chapters/${chapter.id}/${item.id}/`}>{item.title}</Link>
    )}</nav>
    <MarkdownReader source={source} />
  </main>;
}
