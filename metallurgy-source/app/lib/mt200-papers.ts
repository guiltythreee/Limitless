// MT200 paper files: which papers exist, how a paper's text is split into questions, and how a
// question's model solution is found. Used by practice and the exam simulator.

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const MT200_PAPERS = [
  { id: "I", title: "Rigorous Practice Paper", questions: "papers/paper-i.md", solutions: "solutions/paper-i.md", duration: "3 hours", marks: "100 + 8 bonus" },
  { id: "II", title: "Rigorous Practice Paper II", questions: "papers/paper-ii.md", solutions: "solutions/paper-ii.md", duration: "3 hours", marks: "100 + 8 bonus" },
  { id: "III", title: "Rigorous Practice Paper III", questions: "papers/paper-iii.md", solutions: "solutions/paper-iii.md", duration: "3 hours", marks: "100 + 8 bonus" },
  { id: "IV", title: "Exam-Format Practice Paper IV", questions: "papers/paper-iv.md", solutions: "solutions/paper-iv.md", duration: "2.5 hours", marks: "100" },
] as const;

export type Mt200Question = { id: string; text: string };

export function splitQuestions(source: string): Mt200Question[] {
  const matches = [...source.matchAll(/^\s*([A-D]\d{1,2})\.\s*/gm)];
  return matches.map((match, index) => {
    const start = match.index ?? 0;
    const end = index + 1 < matches.length ? (matches[index + 1].index ?? source.length) : source.length;
    return { id: match[1], text: source.slice(start, end).trim() };
  }).filter((q) => q.text.length > 12);
}

export function solutionFor(source: string, id: string): string {
  const escaped = id.replace(/[.*+?^{}()|[\]\\]/g, "\\$&");
  const heading = new RegExp("^\\s*" + escaped + "(?:\\s|[.)])", "m");
  const match = heading.exec(source);
  if (!match || match.index === undefined) return "";
  const start = match.index;
  const tail = source.slice(start);
  const next = /^\s*[A-D]\d{1,2}(?:\s|[.)])/gm;
  next.lastIndex = 1;
  const following = next.exec(tail);
  return tail.slice(0, following?.index ?? tail.length).trim();
}

/** "3 hours" -> 180, "2.5 hours" -> 150. Falls back to 180. */
export function durationMinutes(duration: string): number {
  const hours = parseFloat(duration);
  return Number.isFinite(hours) && hours > 0 ? Math.round(hours * 60) : 180;
}

export async function loadPaper(paperId: string): Promise<{ questions: Mt200Question[]; solutionSource: string }> {
  const paper = MT200_PAPERS.find((p) => p.id === paperId);
  if (!paper) throw new Error("Unknown paper.");
  const [questionSource, solutionSource] = await Promise.all([
    fetch(`${basePath}/data/mt200/${paper.questions}`).then((r) => {
      if (!r.ok) throw new Error("Could not load the question paper.");
      return r.text();
    }),
    fetch(`${basePath}/data/mt200/${paper.solutions}`).then((r) => {
      if (!r.ok) throw new Error("Could not load the model solutions.");
      return r.text();
    }),
  ]);
  const questions = splitQuestions(questionSource);
  if (!questions.length) throw new Error("No question headings were found in this paper.");
  return { questions, solutionSource };
}
