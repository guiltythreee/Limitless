import { analyzeCompetitionLearning } from "../competition/learning-intelligence.mjs";

export const MISTAKE_CATEGORIES = Object.freeze([
  ["conceptual", "Conceptual error"],
  ["observation", "Observation error"],
  ["mathematical", "Mathematical error"],
  ["algorithm-choice", "Algorithm choice"],
  ["boundary-condition", "Boundary condition"],
  ["overflow", "Integer overflow"],
  ["implementation", "Implementation error"],
  ["complexity", "Complexity analysis"],
  ["statement-misunderstanding", "Statement misunderstanding"],
  ["syntax-gap", "Syntax gap"],
]);

export const ASSISTANCE_OPTIONS = Object.freeze([
  ["assist:independent", "Solved independently"],
  ["assist:hint", "Used a hint"],
  ["assist:editorial", "Read an editorial"],
  ["assist:external", "Used an external solution"],
]);

const VERDICT_LABELS = Object.freeze({
  OK: "Accepted",
  WRONG_ANSWER: "Wrong answer",
  TIME_LIMIT_EXCEEDED: "Time limit exceeded",
  MEMORY_LIMIT_EXCEEDED: "Memory limit exceeded",
  RUNTIME_ERROR: "Runtime error",
  COMPILATION_ERROR: "Compilation error",
  IDLENESS_LIMIT_EXCEEDED: "Idleness limit exceeded",
  CRASHED: "Crashed",
  PRESENTATION_ERROR: "Presentation error",
  PARTIAL: "Partial",
  FAILED: "Failed",
  REJECTED: "Rejected",
  SECURITY_VIOLATED: "Security violation",
  INPUT_PREPARATION_CRASHED: "Input preparation crashed",
  TESTING: "Testing",
});

const TIER_ORDER = Object.freeze({ core: 0, popular: 1, recent: 2, niche: 3 });

function problemKey(problem) {
  return String(problem?.contestId || "gym") + "-" + String(problem?.index || problem?.name || "");
}

function toSet(value) {
  return value instanceof Set ? value : new Set(Array.isArray(value) ? value : []);
}

function toMap(value) {
  return value instanceof Map ? value : new Map(Array.isArray(value) ? value : []);
}

function ratingBracketStart(rating) {
  if (!Number.isFinite(rating)) return null;
  if (rating < 1200) return Math.floor(rating / 100) * 100;
  if (rating < 2000) return 1200 + Math.floor((rating - 1200) / 200) * 200;
  return Math.floor(rating / 100) * 100;
}

function ratingBracketLabel(start) {
  const width = start >= 1200 && start < 2000 ? 200 : 100;
  return start + "–" + (start + width - 1);
}

function recentLearningAttempts(recent, problemByKey) {
  if (!Array.isArray(recent)) return [];
  return recent.flatMap((row) => {
    if (!row || typeof row !== "object" || Array.isArray(row)) return [];
    const id = Number(row.id);
    const created = Number(row.created);
    const problem = problemByKey.get(String(row.key || ""));
    const contestId = Number(problem?.contestId);
    const index = typeof problem?.index === "string" ? problem.index.trim() : "";
    const verdict = typeof row.verdict === "string" ? row.verdict : "";
    if (!Number.isSafeInteger(id) || id <= 0 || !Number.isSafeInteger(created) || created <= 0 ||
        !Number.isSafeInteger(contestId) || contestId <= 0 || !index || !verdict) return [];
    const outcome = verdict === "OK" ? "correct"
      : verdict === "TESTING" ? "partial" : "incorrect";
    const tags = Array.isArray(problem.tags)
      ? [...new Set(problem.tags.filter((tag) => typeof tag === "string" && tag.trim()).map((tag) => tag.trim().toLowerCase()))]
      : [];
    return [{
      id: "codeforces:" + id,
      disciplineId: "competitive-programming",
      courseId: "codeforces",
      contentId: String(row.key),
      questionId: "codeforces:" + contestId + index,
      subjectId: "codeforces",
      conceptIds: tags,
      outcome,
      occurredAt: created * 1000,
      mode: "practice",
    }];
  });
}

/**
 * Derive read-only analytics from official submission state and the existing
 * per-problem mistake-tag record. No local execution result is accepted here.
 */
export function buildCodeforcesAnalytics(input = {}) {
  const problems = Array.isArray(input.problems) ? input.problems.filter((item) =>
    item && typeof item === "object" && !Array.isArray(item)) : [];
  const submitted = toSet(input.submitted);
  const solved = toSet(input.solved);
  const wrong = toMap(input.wrong);
  const recent = Array.isArray(input.recent) ? input.recent : null;
  const historyComplete = input.historyComplete === true;
  const mistakeTags = input.mistakeTags && typeof input.mistakeTags === "object" ? input.mistakeTags : {};
  const problemByKey = new Map(problems.map((problem) => [problemKey(problem), problem]));
  const catalogueAttempted = problems.filter((problem) => submitted.has(problemKey(problem)));
  const catalogueSolved = catalogueAttempted.filter((problem) => solved.has(problemKey(problem)));

  const ratingBuckets = new Map();
  const topicBuckets = new Map();
  for (const problem of catalogueAttempted) {
    const key = problemKey(problem);
    const isSolved = solved.has(key);
    const start = ratingBracketStart(problem.rating);
    if (start !== null) {
      const bucket = ratingBuckets.get(start) || { start, label: ratingBracketLabel(start), attempted: 0, solved: 0 };
      bucket.attempted += 1;
      if (isSolved) bucket.solved += 1;
      ratingBuckets.set(start, bucket);
    }
    const tags = Array.isArray(problem.tags)
      ? [...new Set(problem.tags.filter((tag) => typeof tag === "string" && tag.trim()).map((tag) => tag.trim().toLowerCase()))]
      : [];
    for (const tag of tags) {
      const bucket = topicBuckets.get(tag) || { tag, attempted: 0, solved: 0 };
      bucket.attempted += 1;
      if (isSolved) bucket.solved += 1;
      topicBuckets.set(tag, bucket);
    }
  }

  const mistakeCounts = new Map();
  const assistanceCounts = new Map();
  const recordedAssistance = new Set();
  for (const [key, rawValues] of Object.entries(mistakeTags)) {
    if (!Array.isArray(rawValues)) continue;
    const values = [...new Set(rawValues.filter((value) => typeof value === "string"))];
    for (const [category] of MISTAKE_CATEGORIES) {
      if (values.includes(category)) mistakeCounts.set(category, (mistakeCounts.get(category) || 0) + 1);
    }
    const assistance = values.find((value) => ASSISTANCE_OPTIONS.some(([id]) => id === value));
    if (assistance) {
      recordedAssistance.add(key);
      assistanceCounts.set(assistance, (assistanceCounts.get(assistance) || 0) + 1);
    }
  }

  const retryProblems = [...wrong.entries()]
    .map(([key, count]) => ({
      key,
      count: Number(count),
      problem: problemByKey.get(key) || null,
    }))
    .filter((item) => Number.isFinite(item.count) && item.count > 0)
    .sort((a, b) => b.count - a.count ||
      (TIER_ORDER[a.problem?.catalogueTier] ?? 4) - (TIER_ORDER[b.problem?.catalogueTier] ?? 4) ||
      a.key.localeCompare(b.key))
    .slice(0, 5);

  const verdictCounts = new Map();
  for (const row of recent || []) {
    const verdict = typeof row?.verdict === "string" ? row.verdict : "";
    if (verdict) verdictCounts.set(verdict, (verdictCounts.get(verdict) || 0) + 1);
  }
  const verdictDistribution = [...verdictCounts.entries()]
    .map(([verdict, count]) => ({ verdict, label: VERDICT_LABELS[verdict] || verdict.replaceAll("_", " "), count }))
    .sort((a, b) => b.count - a.count || a.verdict.localeCompare(b.verdict));

  const attempts = recentLearningAttempts(recent, problemByKey);
  const learning = attempts.length
    ? analyzeCompetitionLearning([], [], Number.isFinite(input.now) ? input.now : Date.now(), attempts)
    : null;
  const failedQuestionsByConcept = new Map();
  for (const attempt of attempts) {
    if (attempt.outcome !== "incorrect") continue;
    for (const concept of attempt.conceptIds) {
      const questions = failedQuestionsByConcept.get(concept) || new Set();
      questions.add(attempt.questionId);
      failedQuestionsByConcept.set(concept, questions);
    }
  }
  const developingConcepts = (learning?.mastery || [])
    .filter((item) => item.status === "developing" && item.distinctQuestions >= 5 &&
      (failedQuestionsByConcept.get(item.label.toLowerCase())?.size || 0) >= 2)
    .map((item) => ({
      ...item,
      failedDistinctQuestions: failedQuestionsByConcept.get(item.label.toLowerCase()).size,
    }))
    .sort((a, b) => a.accuracy - b.accuracy || b.incorrect - a.incorrect || a.label.localeCompare(b.label))
    .slice(0, 3);
  const developingTags = new Set(developingConcepts.map((item) => item.label.toLowerCase()));
  const recommendations = historyComplete && recent !== null && developingTags.size
    ? problems.filter((problem) => !submitted.has(problemKey(problem)) &&
        (Array.isArray(problem.tags) && problem.tags.some((tag) => developingTags.has(String(tag).toLowerCase()))))
      .slice(0, 3)
      .map((problem) => {
        const concept = developingConcepts.find((item) =>
          Array.isArray(problem.tags) && problem.tags.some((tag) => String(tag).toLowerCase() === item.label.toLowerCase()));
        return {
          key: problemKey(problem),
          problem,
          concept: concept?.label || "",
          reason: concept ? "At least 2 failed problems across " + concept.distinctQuestions + " distinct problems" : "Topic practice",
        };
      })
    : [];

  let recommendationNote = "";
  if (!historyComplete) recommendationNote = "A complete official submission history is required before recommending unattempted problems.";
  else if (recent === null) recommendationNote = "Detailed recent submissions are unavailable, so topic-based recommendations are paused.";
  else if (!developingConcepts.length) recommendationNote = "No topic currently has enough distinct-problem evidence for a weakness-based recommendation.";
  else if (!recommendations.length) recommendationNote = "No unattempted problem in the current catalogue matches the developing topics.";

  const attemptedCount = submitted.size;
  const solvedCount = solved.size;
  const failedSubmissionCount = [...wrong.values()].reduce((total, count) =>
    total + (Number.isFinite(Number(count)) && Number(count) > 0 ? Number(count) : 0), 0);

  return {
    historyComplete,
    overall: {
      attemptedProblems: attemptedCount,
      solvedProblems: solvedCount,
      problemSolveRate: historyComplete && attemptedCount > 0 ? solvedCount / attemptedCount : null,
      failedSubmissions: failedSubmissionCount,
    },
    catalogueCoverage: {
      attemptedProblems: catalogueAttempted.length,
      solvedProblems: catalogueSolved.length,
      denominator: "Distinct problems in the current curated catalogue with at least one official submission.",
    },
    ratingBuckets: historyComplete ? [...ratingBuckets.values()].sort((a, b) => a.start - b.start) : [],
    topicBuckets: historyComplete ? [...topicBuckets.values()].sort((a, b) => b.attempted - a.attempted || a.tag.localeCompare(b.tag)).slice(0, 8) : [],
    retryProblems,
    verdictDistribution,
    recentSubmissionCount: recent?.length ?? null,
    mistakeCounts: [...mistakeCounts.entries()].map(([category, count]) => ({
      category,
      label: MISTAKE_CATEGORIES.find(([id]) => id === category)?.[1] || category,
      count,
    })).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label)),
    assistanceCounts: [...assistanceCounts.entries()].map(([assistance, count]) => ({
      assistance,
      label: ASSISTANCE_OPTIONS.find(([id]) => id === assistance)?.[1] || assistance,
      count,
    })).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label)),
    recordedAssistanceCount: recordedAssistance.size,
    developingConcepts,
    recommendations,
    recommendationNote,
    solveTime: {
      available: false,
      reason: "Official submission timestamps do not record when a learner started solving. Codeforces execution time is not solve duration.",
    },
  };
}
