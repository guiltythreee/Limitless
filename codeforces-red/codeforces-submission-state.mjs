export function summarizeCodeforcesSubmissions(submissions) {
  if (!Array.isArray(submissions)) throw new TypeError('Codeforces submissions must be an array.');
  const submitted = new Set();
  const solved = new Set();
  const wrong = new Map();
  const seenIds = new Set();
  const recent = [];

  for (const submission of submissions) {
    if (!submission || typeof submission !== 'object' || Array.isArray(submission)) continue;
    const problem = submission.problem;
    if (!problem || typeof problem !== 'object') continue;
    const index = String(problem.index || problem.name || '').trim();
    if (!index) continue;

    const id = Number(submission.id);
    if (Number.isSafeInteger(id) && id > 0) {
      if (seenIds.has(id)) continue;
      seenIds.add(id);
    }

    const contestId = problem.contestId || 'gym';
    const key = String(contestId) + '-' + index;
    submitted.add(key);
    if (Number.isSafeInteger(id) && id > 0) {
      const seconds = Number(submission.creationTimeSeconds);
      recent.push({ id, key, verdict: typeof submission.verdict === "string" ? submission.verdict.slice(0, 80) : null,
        created: Number.isSafeInteger(seconds) && seconds > 0 && seconds <= 8640000000000 ? seconds : null,
        language: typeof submission.programmingLanguage === "string" ? submission.programmingLanguage.slice(0, 80) : "" });
    }

    if (submission.verdict === 'OK') {
      solved.add(key);
    } else if (typeof submission.verdict === 'string' && submission.verdict && submission.verdict !== 'TESTING') {
      wrong.set(key, (wrong.get(key) || 0) + 1);
    }
  }

  recent.sort((a, b) => b.id - a.id);
  return { submitted, solved, wrong, recent: recent.slice(0, 1000) };
}

export function classifyProblemSubmissionState(key, state, historyComplete = false) {
  if (state?.solved?.has(key)) return 'solved';
  if (state?.submitted?.has(key)) return 'attempted';
  return historyComplete ? 'unsubmitted' : 'unknown';
}
