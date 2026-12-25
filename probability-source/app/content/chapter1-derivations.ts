// Steps that Chapter 1 lessons used without showing, and the figure for lessons with branches, states or geometry.
import type { Lesson } from "./types";

export const chapter1Derivations: Record<string, string[]> = {
  multinomials: ["Why the multinomial theorem holds. Expanding (x₁ + ··· + xᵣ)ⁿ means picking one term from each of the n brackets. The product x₁^(n₁) ··· xᵣ^(nᵣ) appears once for every way of choosing which n₁ brackets give x₁, which n₂ give x₂, and so on. That is the number of arrangements counted above, n! / (n₁! ··· nᵣ!)."],
  properties: ["Why inclusion–exclusion holds. Take one outcome that lies in exactly m of the events, with m ≥ 1. The sum of single probabilities counts it C(m,1) times, the pairs C(m,2) times, and so on. With alternating signs the total is C(m,1) − C(m,2) + ··· = 1 − (1 − 1)ᵐ = 1, by the binomial theorem. So every outcome of the union is counted exactly once. Stopping after k terms gives 1 − C(m,0) + ··· which, by Pascal’s rule, equals 1 + (−1)^(k+1) C(m−1,k): too big when k is odd, too small when k is even. Those are the Bonferroni inequalities."],
  "equally-likely": ["Why ℕ has no uniform distribution. If every integer had the same probability p, countable additivity would give P(ℕ) = p + p + ···. This is 0 when p = 0 and infinite when p > 0, never 1."],
  "geometric-probability": [
    "Two uniform points, derived. The event |X − Y| > a is two right triangles in the unit square, each with legs 1 − a. Together their area is (1 − a)², so P(|X − Y| ≤ a) = 1 − (1 − a)² = 2a − a².",
    "Buffon’s needle, derived. Let x be the distance from the needle’s centre to the nearest line, uniform on [0, d/2], and θ the angle, uniform on [0, π/2]. The needle crosses when x ≤ (ℓ/2) sin θ. For a fixed θ that has probability (ℓ/2) sin θ ÷ (d/2) = ℓ sin θ / d. Averaging over θ: (2/π) × (ℓ/d) × (integral of sin θ from 0 to π/2) = 2ℓ/(πd), since the integral equals 1.",
    "Bertrand’s three answers, derived. Endpoints: fix one end; the chord is long enough only if the other falls in the opposite third of the circle, so 1/3. Distance from the centre: the chord is long enough when the distance is under R/2, half of [0, R], so 1/2. Midpoint by area: the midpoint must lie in the disc of radius R/2, which has 1/4 of the area.",
  ],
};

export const chapter1Figures: Record<string, Lesson["figure"]> = {
  "events-operations": "three-sets",
  counting: "choice-tree",
  axioms: "turn-cycle",
  "geometric-probability": "parabola-region",
};

/** Buffon and Bertrand were each explained twice; keep the first, fuller paragraph. */
export const isRepeatedParagraph = (t: string) => t.startsWith("Buffon's needle is a geometric") || t.startsWith("Bertrand's chord paradox warns");
