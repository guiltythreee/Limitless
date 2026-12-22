import type { StatisticsModule } from "../index";
import { chapterSections, statisticsChapters } from "../chapters";

export const statisticsModules: StatisticsModule[] = statisticsChapters.map((chapter, index) => ({
  id: index === 0 ? "statistics-mean" : `statistics-${chapter.id}`,
  title: chapter.title,
  description: `Chapter ${index + 1} · Theory and practice`,
  order: index + 1,
  href: `/chapters/${chapter.id}/`,
  lessons: chapterSections(chapter).map(section => ({ id: section.id, title: section.title })),
}));
