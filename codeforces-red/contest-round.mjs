// Normalize public contest.standings metadata for timed practice.
export function parseContestRound(payload, contestId) {
  const contest = payload?.contest;
  const duration = Number(contest?.durationSeconds);
  if (!contest || Number(contest.id) !== Number(contestId) || !Number.isFinite(duration) || duration <= 0)
    throw new Error("The official contest duration is unavailable.");
  const problems = (Array.isArray(payload.problems) ? payload.problems : [])
    .filter(problem => Number(problem?.contestId) === Number(contestId) &&
      typeof problem.index === "string" && typeof problem.name === "string")
    .map(problem => ({
      contestId: Number(contestId), index: problem.index, name: problem.name,
      rating: Number.isFinite(problem.rating) ? problem.rating : null,
      topic: Array.isArray(problem.tags) ? problem.tags.join(", ") : ""
    }));
  if (!problems.length) throw new Error("The official problem list is unavailable.");
  return { durationSeconds: duration, durationMinutes: Math.ceil(duration / 60), problems };
}
