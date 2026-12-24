import { readFileSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import StatisticsPractice from "../../../practice/StatisticsPractice";
import { parseStatisticsMcqSource } from "../../../content/question-bank";
import { statisticsChapters } from "../../../content/chapters";

export const dynamicParams = false;

export function generateStaticParams() {
  return statisticsChapters.filter(chapter => chapter.practice).map(chapter => ({ chapter: chapter.id }));
}

export default async function StatisticsChapterPracticePage({
  params,
}: {
  params: Promise<{ chapter: string }>;
}) {
  const { chapter: id } = await params;
  const chapter = statisticsChapters.find(item => item.id === id);
  if (!chapter?.practice) notFound();

  const contentDirectory = path.join(process.cwd(), "content", "chapters");
  const easySource = readFileSync(path.join(contentDirectory, chapter.id + "-mcq-easy.md"), "utf8");
  const mediumHardSource = readFileSync(path.join(contentDirectory, chapter.id + "-mcq-medium-hard.md"), "utf8");
  const questions = [
    ...parseStatisticsMcqSource(easySource, { chapterId: chapter.id, sectionId: "mcq-easy" }),
    ...parseStatisticsMcqSource(mediumHardSource, { chapterId: chapter.id, sectionId: "mcq-medium-hard" }),
  ];

  return (
    <main className="statistics-workspace learner-experience statistics-practice-page">
      <nav className="statistics-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Statistics</Link> / <Link href={"/chapters/" + chapter.id + "/"}>{chapter.title}</Link> / Practice
      </nav>
      <h1>Practice · {chapter.title}</h1>
      <p className="statistics-practice-intro">
        Work through the chapter's authored MCQs. Check each answer to reveal the source explanation, including why the distractors are wrong.
      </p>
      <StatisticsPractice chapterId={chapter.id} chapterTitle={chapter.title} questions={questions} />
    </main>
  );
}
