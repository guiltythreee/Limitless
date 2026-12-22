// Codeforces identifiers in the form 1900A, 1900/A, or 1900-A.
export function parseProblemId(value) {
  const match = String(value ?? "").trim().toUpperCase().match(/^([1-9]\d{0,7})\s*[\/-]?\s*([A-Z][A-Z0-9]{0,7})$/);
  if (!match) return null;
  return { contestId: Number(match[1]), index: match[2] };
}

export function problemId(problem) {
  return String(problem.contestId) + String(problem.index).toUpperCase();
}

export function parseProblemIds(value, limit = 20) {
  const parts = String(value ?? "").trim().split(/[\s,;]+/).filter(Boolean);
  if (!parts.length || parts.length > limit) return null;
  const ids = parts.map(parseProblemId);
  if (ids.some(id => !id)) return null;
  return [...new Map(ids.map(id => [problemId(id), id])).values()];
}
