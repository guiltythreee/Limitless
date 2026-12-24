export type StatisticsMcqSection = "mcq-easy" | "mcq-medium-hard";
export type StatisticsMcqDifficulty = "easy" | "medium" | "hard";
export type StatisticsMcqOptionId = "A" | "B" | "C" | "D";

export interface StatisticsMcqOption {
  id: StatisticsMcqOptionId;
  text: string;
}

/**
 * A parsed view of the authored Markdown MCQ. The Markdown file remains the
 * source of truth: this shape is created at build time and is never edited by
 * learners or maintained as a second question bank.
 */
export interface StatisticsMcq {
  id: string;
  chapterId: string;
  sectionId: StatisticsMcqSection;
  code: string;
  level: number;
  difficulty: StatisticsMcqDifficulty;
  topic: string;
  theoryReference: string;
  promptMarkdown: string;
  options: readonly StatisticsMcqOption[];
  correctOptionId: StatisticsMcqOptionId;
  explanationMarkdown: string;
}

const HEADING = /^###\s+([EMH]\d{3})\s+·\s+L([1-5])\s+·\s+(.+?)\s+·\s+Theory\s+(.+)\s*$/u;
const OPTION = /^\s*-\s+([A-D])\.\s+(.+?)\s*$/;
const ANSWER = /^\*\*Answer:\s*([A-D])\*\*\s*$/;
const OPTION_IDS: readonly StatisticsMcqOptionId[] = ["A", "B", "C", "D"];

function difficultyForLevel(level: number): StatisticsMcqDifficulty {
  if (level <= 2) return "easy";
  if (level === 3) return "medium";
  return "hard";
}

function fail(chapterId: string, sectionId: string, code: string, detail: string): never {
  throw new Error(`Invalid Statistics MCQ ${chapterId}/${sectionId}/${code}: ${detail}`);
}

/**
 * Parse only the stable MCQ blocks (ID, level, topic, Theory reference,
 * four labelled options, and authored answer rationale). The answer-key table
 * at the end of each bank is deliberately excluded.
 */
export function parseStatisticsMcqSource(
  source: string,
  input: { chapterId: string; sectionId: StatisticsMcqSection },
): StatisticsMcq[] {
  const chapterId = input.chapterId;
  const sectionId = input.sectionId;
  if (!/^chapter-\d{2}$/.test(chapterId)) {
    throw new TypeError("Statistics MCQ chapter ID must use the canonical chapter-NN form.");
  }

  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const headings: Array<{ index: number; code: string; level: number; topic: string; theoryReference: string }> = [];
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index].trim();
    // Continue scanning after the answer-key table: some mixed-difficulty banks
    // place the H-level authored questions after the M-level answer key. Each
    // preceding question block truncates itself at that table boundary below.
    if (!line.startsWith("### ")) continue;
    const match = HEADING.exec(line);
    if (!match) fail(chapterId, sectionId, line.slice(4, 20), "unrecognised question heading; refusing to omit an authored item");
    headings.push({
      index,
      code: match[1],
      level: Number(match[2]),
      topic: match[3].trim(),
      theoryReference: match[4].trim(),
    });
  }

  if (headings.length === 0) {
    throw new Error(`Statistics MCQ source ${chapterId}/${sectionId} contains no question headings.`);
  }

  const questions: StatisticsMcq[] = [];
  const seen = new Set<string>();
  for (let position = 0; position < headings.length; position++) {
    const heading = headings[position];
    const nextHeadingIndex = headings[position + 1]?.index ?? lines.length;
    const segment = lines.slice(heading.index + 1, nextHeadingIndex);
    const answerKeyLine = segment.findIndex(line => /^##\s+Answer key\s*$/i.test(line.trim()));
    const contentLines = answerKeyLine >= 0 ? segment.slice(0, answerKeyLine) : segment;

    const answerIndex = contentLines.findIndex(line => ANSWER.test(line.trim()));
    if (answerIndex < 0) fail(chapterId, sectionId, heading.code, "missing the authored **Answer: X** line");

    const optionMatches: Array<{ lineIndex: number; id: StatisticsMcqOptionId; text: string }> = [];
    for (let index = 0; index < answerIndex; index++) {
      const option = OPTION.exec(contentLines[index]);
      if (option) optionMatches.push({
        lineIndex: index,
        id: option[1] as StatisticsMcqOptionId,
        text: option[2].trim(),
      });
    }
    if (optionMatches.length !== 4) {
      fail(chapterId, sectionId, heading.code, `expected exactly four options; found ${optionMatches.length}`);
    }
    if (optionMatches.some((option, index) => option.id !== OPTION_IDS[index])) {
      fail(chapterId, sectionId, heading.code, "options must appear once each in A, B, C, D order");
    }

    const firstOptionLine = optionMatches[0].lineIndex;
    const promptMarkdown = contentLines.slice(0, firstOptionLine).join("\n").trim();
    if (!promptMarkdown) fail(chapterId, sectionId, heading.code, "question stem is empty");

    // Each source bank uses one-line option bullets. Reject unparsed non-empty
    // lines between option bullets rather than silently losing option content.
    for (let index = 0; index < optionMatches.length - 1; index++) {
      const from = optionMatches[index].lineIndex + 1;
      const to = optionMatches[index + 1].lineIndex;
      const unexpected = contentLines.slice(from, to).find(line => line.trim() && !/^\s{2,}\S/.test(line));
      if (unexpected) fail(chapterId, sectionId, heading.code, "unexpected content between option bullets: " + unexpected.trim());
    }

    const answerMatch = ANSWER.exec(contentLines[answerIndex].trim());
    const correctOptionId = answerMatch?.[1] as StatisticsMcqOptionId | undefined;
    if (!correctOptionId || !OPTION_IDS.includes(correctOptionId)) {
      fail(chapterId, sectionId, heading.code, "answer key does not name an available option");
    }

    const explanationMarkdown = contentLines.slice(answerIndex).join("\n").trim();
    if (!/\*\*Why .+ is correct\.\*\*/i.test(explanationMarkdown) ||
        !/\*\*Why the others are wrong\.\*\*/i.test(explanationMarkdown)) {
      fail(chapterId, sectionId, heading.code, "authored correct-answer and distractor rationales must both be present");
    }

    const id = `${chapterId}:${heading.code}`;
    if (seen.has(id)) fail(chapterId, sectionId, heading.code, "duplicate question ID");
    seen.add(id);
    questions.push({
      id,
      chapterId,
      sectionId,
      code: heading.code,
      level: heading.level,
      difficulty: difficultyForLevel(heading.level),
      topic: heading.topic,
      theoryReference: heading.theoryReference,
      promptMarkdown,
      options: optionMatches.map(option => ({ id: option.id, text: option.text })),
      correctOptionId,
      explanationMarkdown,
    });
  }

  return questions;
}
