// Statistical guard for answer-position balance in four-option question banks.
// The null model is a uniform A/B/C/D distribution; this detects large positional
// bias without requiring an unrealistically exact count in every finite topic.

export const TOPIC_CHI_SQUARE_LIMIT = 16.26623619623813; // df=3, p=0.001 (Bonferroni for 11 topics)
export const GLOBAL_CHI_SQUARE_LIMIT = 11.344866730144373; // df=3, p=0.01
export const MIN_EXPECTED_PER_POSITION = 5;

export function chiSquareUniform(counts) {
  const values = [counts.a, counts.b, counts.c, counts.d];
  if (values.some((value) => !Number.isInteger(value) || value < 0)) {
    throw new TypeError("Answer-position counts must be non-negative integers");
  }
  const total = values.reduce((sum, value) => sum + value, 0);
  if (total === 0) return 0;
  const expected = total / 4;
  return values.reduce((sum, observed) => sum + ((observed - expected) ** 2) / expected, 0);
}

export function assessBalance(counts, limit, minExpected = MIN_EXPECTED_PER_POSITION) {
  const total = counts.a + counts.b + counts.c + counts.d;
  const expected = total / 4;
  const statistic = chiSquareUniform(counts);
  return {
    total,
    expected,
    statistic,
    applicable: total > 0 && expected >= minExpected,
    passed: total > 0 && expected >= minExpected && statistic <= limit,
  };
}
