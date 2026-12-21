export type StatisticsOfflineSection = { id: string; title: string; html: string };
export function createStatisticsOfflineChapterHtml(input: { chapterId: string; chapterTitle: string; createdAt?: string; sections: StatisticsOfflineSection[] }): string;
export const STATISTICS_OFFLINE_CHAPTER_MAX_BYTES: number;
