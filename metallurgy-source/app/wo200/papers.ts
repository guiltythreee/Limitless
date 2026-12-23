/** WO200 — Mechanics of Materials: the single source of truth for the paper list. */
export type Wo200Paper = {
  id: string;
  group: "past" | "practice";
  title: string;
  short: string;
  scope: string;
  duration: string;
  marks: string;
  questions: string;
  solutions: string;
};

export const WO200_PAPERS: readonly Wo200Paper[] = [
  { id: "t1-26", group: "past", title: "Test-I (02.09.2026)", short: "Test-I 2026", scope: "Inverted T-beam: limiting UDL from tension and compression limits; shear stress along AB of a flanged cantilever.", duration: "1 hour", marks: "20", questions: "papers/t1-26.md", solutions: "solutions/t1-26.md" },
  { id: "t1-23", group: "past", title: "Test-I (15.09.2023)", short: "Test-I 2023", scope: "Bending stress in an unsymmetric machine part; shear stress diagram and web share for an I-beam under a triangular load.", duration: "1 hour", marks: "20", questions: "papers/t1-23.md", solutions: "solutions/t1-23.md" },
  { id: "ms-23", group: "past", title: "Mid Semester (27.09.2023)", short: "Mid-sem 2023", scope: "Beam design, shear stress derivation, laminated beam, Macaulay deflection, slope under a triangular load.", duration: "1.5 hours", marks: "50", questions: "papers/ms-23.md", solutions: "solutions/ms-23.md" },
  { id: "st2-23", group: "past", title: "Supplementary Test-II (22.11.2023)", short: "Supp Test-II 2023", scope: "Principal stresses, maximum shear and an inclined plane; hollow tube versus solid shaft in torsion.", duration: "1 hour", marks: "20", questions: "papers/st2-23.md", solutions: "solutions/st2-23.md" },
  { id: "es-23", group: "past", title: "End Semester (02.12.2023)", short: "End-sem 2023", scope: "Full-course paper: bending and shear, deflection, torsion, oblique planes, thick and thin cylinders, columns.", duration: "3 hours", marks: "100", questions: "papers/es-23.md", solutions: "solutions/es-23.md" },
  { id: "p1", group: "practice", title: "Rigorous Practice Paper I (Parts 0–5)", short: "Practice I", scope: "Beam statics, bending, shear, curvature and deflection: 16 derivations, 17 conceptual questions, 9 numericals.", duration: "3 sittings", marks: "330", questions: "papers/p1.md", solutions: "solutions/p1.md" },
  { id: "p2", group: "practice", title: "Practice Paper II (Part 6)", short: "Practice II", scope: "Torsion of circular shafts, stress transformation, principal stresses and constant-strength beams.", duration: "2 hours", marks: "100", questions: "papers/p2.md", solutions: "solutions/p2.md" },
];

/** Question ids look like Q1, A12, B3 or C9. */
export const WO200_QUESTION_ID = "(?:Q|A|B|C)\\d{1,2}";

/**
 * Split a paper into questions: a heading is an id followed by a full stop at the start of a line.
 * Only spaces and tabs may precede it: `\s*` would also swallow the blank line before a heading.
 */
export function splitQuestions(source: string): { id: string; text: string }[] {
  const heading = new RegExp(`^[ \\t]*(${WO200_QUESTION_ID})\\.[ \\t]*`, "gm");
  const matches = [...source.matchAll(heading)];
  return matches.map((match, index) => {
    const start = match.index ?? 0;
    const end = index + 1 < matches.length ? (matches[index + 1].index ?? source.length) : source.length;
    return { id: match[1], text: source.slice(start, end).trim() };
  }).filter((q) => q.text.length > 12);
}

/** The model-solution section for one question: from its heading to the next question heading. */
export function solutionFor(source: string, id: string): string {
  const heading = new RegExp(`^[ \\t]*${id}(?:\\s|[.)])`, "m");
  const match = heading.exec(source);
  if (!match || match.index === undefined) return "";
  const tail = source.slice(match.index);
  const next = new RegExp(`^[ \\t]*${WO200_QUESTION_ID}(?:\\s|[.)])`, "gm");
  next.lastIndex = match[0].length;
  const following = next.exec(tail);
  return tail.slice(0, following?.index ?? tail.length).trim();
}

/** Valid keys of the saved-answers record: "<paperId>:<questionId>". */
export const WO200_ANSWER_KEY = new RegExp(
  `^(?:${WO200_PAPERS.map((p) => p.id).join("|")}):${WO200_QUESTION_ID}$`,
);
