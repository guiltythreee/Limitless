import Link from "next/link";
import { chapterSections, statisticsChapters } from "../content/chapters";

type Chapter = (typeof statisticsChapters)[number];

export default function ChapterNavigation({ chapter, sectionId, footer = false }: { chapter: Chapter; sectionId?: string; footer?: boolean }) {
  const sections = chapterSections(chapter);
  const index = statisticsChapters.findIndex(item => item.id === chapter.id);
  const previous = statisticsChapters[index - 1];
  const next = statisticsChapters[index + 1];
  const sectionFor = (target: Chapter) =>
    chapterSections(target).find(item => item.id === sectionId)?.id ?? "theory";
  const chapterHref = (target: Chapter) => `/chapters/${target.id}/${sectionFor(target)}/`;

  return <>
    {!footer && <details className="learner-disclosure">
      <summary>Chapter sections</summary>
      <nav className="learner-disclosure__body learner-browse-group" aria-label="Chapter sections">
        {sections.map(item => <Link key={item.id} aria-current={item.id === sectionId ? "page" : undefined}
          href={`/chapters/${chapter.id}/${item.id}/`}>{item.title}</Link>)}
      </nav>
    </details>}
    {footer && sectionId && <nav className="learner-navigation" aria-label="Chapter navigation">
      {previous ? <Link href={chapterHref(previous)}>← Previous chapter</Link> : <span />}
      <span className="learner-navigation__position">Chapter {index + 1} of {statisticsChapters.length}</span>
      {next ? <Link href={chapterHref(next)}>Next chapter →</Link> : <span />}
    </nav>}
  </>;
}
