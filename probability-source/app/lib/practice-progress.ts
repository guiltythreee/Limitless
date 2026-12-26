export type PracticeAttemptRef = { q: string };

export type PracticeProgress = {
  /** Number of distinct questions with at least one submitted attempt. */
  attempted: number;
  /** Total submissions, including retries. */
  submissions: number;
  /** Number of distinct questions in the selected practice scope. */
  total: number;
};

/**
 * Derive learner-facing question progress from the same saved attempts used by
 * Probability analytics. Retries increase submissions, never the distinct
 * question count; attempts do not imply that a whole lesson is complete.
 */
export function summarizePracticeProgress(
  questionKeys: readonly string[],
  attempts: readonly PracticeAttemptRef[],
): PracticeProgress {
  const scope = new Set(questionKeys);
  const scoped = attempts.filter((attempt) => scope.has(attempt.q));
  return {
    attempted: new Set(scoped.map((attempt) => attempt.q)).size,
    submissions: scoped.length,
    total: scope.size,
  };
}
