import type { QuizItem } from "./types";

/**
 * Curated quant-prep question bank. Replaces earlier quiz sources for the lessons it covers.
 * 666 catalogue entries across 63 lessons: 625 multiple-choice items (including 9 multi-select items) and 41 numeric-response items. Forty-nine entries are retained in the historical catalogue but excluded from active practice (39 MCQs and ten numeric-response items); the active bank contains 617 items (586 multiple-choice and 31 numeric-response).
 * Multiple-choice items carry keyed answers and worked distractor rationales; numeric items carry target/tolerance metadata.
 * Difficulty defaults to "easy" when omitted. Independent verification evidence is recorded in questions.test.mjs;
 * those targeted checks do not imply that every item has received a separate full cold-solve review.
 */
export const finalQuizBank: Record<string, QuizItem[]> =
{
  "axioms": [
    {
      "question": "Which of the following probability assignments is impossible?",
      "options": [
        "P(A) = 0.5, P(B) = 0.5, P(A ∩ B) = 0.6",
        "P(A) = 0.5, P(B) = 0.4, P(A ∪ B) = 0.9",
        "P(A) = 0.7, P(B) = 0.6, P(A ∩ B) = 0.4",
        "P(A) = 0.2, P(B) = 0.9, P(A ∪ B) = 0.9"
      ],
      "answer": 0,
      "explanation": "Answer (A). A ∩ B ⊆ A, so P(A ∩ B) ≤ P(A) = 0.5 < 0.6: monotonicity is violated. Why the others are wrong: (B) Possible: this is the disjoint case, 0.5 + 0.4 = 0.9. (C) Possible: P(A ∪ B) = 0.7 + 0.6 − 0.4 = 0.9 ≤ 1 and 0.4 ≤ min(0.7,0.6). (D) Possible with A ⊆ B: then P(A ∪ B) = P(B) = 0.9.",
      "difficulty": "easy",
      "source": "E15"
    },
    {
      "question": "A sample space has three outcomes a, b, c. Which assignment is a valid probability distribution?",
      "options": [
        "P(a) = 0.6, P(b) = 0.3, P(c) = 0.1",
        "P(a) = 0.5, P(b) = 0.4, P(c) = 0.3",
        "P(a) = 0.7, P(b) = 0.5, P(c) = −0.2",
        "P(a) = 0.4, P(b) = 0.3, P(c) = 0.2"
      ],
      "answer": 0,
      "explanation": "Answer (A). A probability distribution needs nonnegative values that sum to 1. Only 0.6 + 0.3 + 0.1 = 1 with all values nonnegative. Why the others are wrong: (B) The probabilities add to 1.2, which is more than 1. (C) A probability cannot be negative, even if the total is 1. (D) The probabilities add to 0.9. The three outcomes must account for the whole sample space.",
      "difficulty": "easy",
      "source": "new-Z02"
    },
    {
      "question": "If P(A) = 0, then",
      "options": [
        "A must be the empty set",
        "A must be a finite set",
        "A must be the whole space Ω",
        "A can be non-empty, even infinite"
      ],
      "answer": 3,
      "explanation": "Answer (D). For U uniform on [0,1], P(U = 1/2) = 0 and even P(U ∈ Q) = 0 although these sets are non-empty (the latter infinite). Probability 0 means null, not impossible. Why the others are wrong: (A) Only the empty set is empty; many non-empty events have probability 0 in continuous models. (B) The rationals in [0,1] form an infinite null event. (C) That would give probability 1, not 0.",
      "difficulty": "medium",
      "source": "E27"
    },
    {
      "question": "A die is rolled until the first six appears. P(the six appears on an even-numbered roll) =",
      "options": [
        "1/2",
        "6/11",
        "5/11",
        "5/12"
      ],
      "answer": 2,
      "explanation": "Answer (C). Σₖ≥1 (1/6)(5/6)^(2k−1) = (5/36)/(1 − 25/36) = 5/11. Why the others are wrong: (A) Parity is not symmetric: the first roll has a head start, so odd is more likely than even. (B) This is the probability of an odd roll number. (D) Has no derivation; it ignores the geometric series.",
      "difficulty": "medium",
      "source": "M27"
    },
    {
      "question": "Two players alternate tossing a fair coin; A starts and the first head wins. P(A wins) =",
      "options": [
        "2/3",
        "1/2",
        "1/3",
        "3/4"
      ],
      "answer": 0,
      "explanation": "Answer (A). Σₖ≥0 (1/2)^(2k) · 1/2 = (1/2)/(1 − 1/4) = 2/3. Why the others are wrong: (B) Ignores the advantage of tossing first. (C) This is P(B wins). (D) No derivation; the series gives 2/3.",
      "difficulty": "medium",
      "source": "M29"
    },
    {
      "question": "Let Ω = ℕ and suppose P({n}) = 0 for every n ∈ ℕ while P(Ω) = 1. Can this be a probability measure?",
      "options": [
        "Yes, because every singleton has probability zero.",
        "Yes, if the sample space is infinite.",
        "No; countable additivity forces P(Ω) = 0.",
        "No; a singleton must have positive probability."
      ],
      "answer": 2,
      "explanation": "Answer (C). Since Ω is the countable disjoint union of its singletons, countable additivity gives P(Ω) = Σₙ₌₁∞ P({n}) = Σₙ₌₁∞ 0 = 0, contradicting P(Ω)=1. This is why countable additivity is stronger than finite additivity on an infinite sample space. Why the others are wrong: (A) Countably many zero-probability singletons cannot sum to one under countable additivity. (B) Infinite sample spaces do not remove the additivity axiom. (D) Individual points may have probability zero; the contradiction comes from assigning zero to every point while assigning one to their countable union.",
      "difficulty": "hard",
      "source": "M44"
    },
    {
      "question": "A random variable X takes the values 1, 2, 3, … with P(X = n) = 1/2ⁿ. What is the probability that X is even?",
      "options": [
        "1/2",
        "1/3",
        "2/3",
        "1/4"
      ],
      "answer": 1,
      "explanation": "Answer (B). By countable additivity, P(X even) = 1/2² + 1/2⁴ + 1/2⁶ + … = (1/4)/(1 − 1/4) = 1/3. Why the others are wrong: (A) Assumes even and odd are equally likely. Smaller values are more likely, which favours odd (1 is odd). (C) This is P(X odd) = 1/2 + 1/8 + … = 2/3. (D) This is P(X = 2) only. The values 4, 6, … also count.",
      "difficulty": "medium",
      "source": "new-Z01"
    },
    {
      "question": "P(A) = 0.6 and P(B) = 0.7. Which of these values of P(A ∩ B) is impossible?",
      "options": [
        "0.3",
        "0.2",
        "0.5",
        "0.6"
      ],
      "answer": 1,
      "explanation": "Answer (B). P(A ∩ B) = P(A) + P(B) − P(A ∪ B) ≥ 0.6 + 0.7 − 1 = 0.3, since P(A ∪ B) ≤ 1. And P(A ∩ B) ≤ min(0.6, 0.7) = 0.6. So any value from 0.3 to 0.6 is possible, and 0.2 is not. Why the others are wrong: (A) This is the smallest possible value, P(A) + P(B) − 1 = 0.3. It is achievable. (C) This is between the bounds 0.3 and 0.6, so it is possible. (D) This is the largest possible value, min(P(A), P(B)) = 0.6. It occurs when A ⊆ B.",
      "difficulty": "medium",
      "source": "new-Z03"
    },
    {
      "question": "P(A)=0.7, P(B)=0.6 and P(A∩B)=0.2 are proposed for two events. Which axiom consequence rules out this assignment?",
      "options": [
        "P(A∩B)≤P(A)+P(B)",
        "P(A∩B)≥P(A)+P(B)−1",
        "P(A∩B)≥P(A)P(B)",
        "P(A∪B)=P(A)+P(B)"
      ],
      "answer": 1,
      "explanation": "Since P(A∪B)≤1, inclusion–exclusion implies P(A∩B)≥0.7+0.6−1=0.3. The proposed intersection 0.2 is too small, so no probability space can realise these values. Why the other options are wrong: (A) This is a true but too-weak upper bound and does not rule out the proposed values. (C) The product lower bound is not valid for arbitrary dependent events. (D) The equality holds for disjoint events, not for all pairs.",
      "difficulty": "medium",
      "source": "priority-axioms-01"
    },
    {
      "question": "Events A₁,A₂,… are pairwise disjoint and P(Aₙ)=2⁻ⁿ for n≥1. What is P(⋃ₙAₙ)?",
      "options": [
        "1/2",
        "1",
        "Cannot be determined",
        "It diverges"
      ],
      "answer": 1,
      "explanation": "Countable additivity applies because the events are pairwise disjoint. The geometric series Σₙ₌₁∞2⁻ⁿ equals 1, so their union has probability 1. Why the other options are wrong: (A) This keeps only the first term and omits all later disjoint events. (C) The probabilities are specified and countable additivity determines the union. (D) The geometric series converges to 1; it does not diverge.",
      "difficulty": "medium",
      "source": "priority-axioms-02"
    },
    {
      "question": "A model assigns P(A)=0.4, P(B)=0.5 and P(A∪B)=1.1. What is the strongest conclusion?",
      "options": [
        "The events must be independent.",
        "The events must be disjoint.",
        "The assignment is impossible because a probability cannot exceed 1.",
        "The assignment is possible if A and B overlap."
      ],
      "answer": 2,
      "explanation": "Every event has probability at most 1. Since A∪B is itself an event, P(A∪B)=1.1 violates the range of a probability measure, regardless of dependence or overlap. Why the other options are wrong: (A) No independence conclusion follows from an impossible union probability. (B) Disjointness would make the union probability 0.9, not 1.1. (D) Overlap can reduce the union below the sum, but can never make a probability exceed 1.",
      "difficulty": "easy",
      "source": "priority-axioms-03"
    },
    {
      "question": "A nonempty event N has probability zero in a continuous model. Which conclusion is justified?",
      "options": [
        "N is impossible in every outcome.",
        "The model violates non-negativity.",
        "N can occur as an outcome, but it has probability zero.",
        "Every subset of N must have positive probability."
      ],
      "answer": 2,
      "explanation": "Probability zero does not mean set-theoretic emptiness. For example, a single point under a continuous uniform distribution is nonempty but has probability zero. The distinction matters when moving from finite to continuous sample spaces. Why the other options are wrong: (A) Nonempty null events exist in continuous models. (B) Probability zero is allowed by non-negativity. (D) A subset of a null event is also null by monotonicity, not necessarily positive.",
      "difficulty": "medium",
      "source": "priority-axioms-04"
    },
    {
      "question": "Let A₁ ⊆ A₂ ⊆ ⋯ and A = ⋃ₙ₌₁∞ Aₙ. Which argument correctly derives P(Aₙ) → P(A) from countable additivity?",
      "options": [
        "The events Aₙ are disjoint, so P(A) = Σₙ P(Aₙ).",
        "Set D₁ = A₁ and Dₙ = Aₙ \\ Aₙ₋₁ for n ≥ 2. The Dₙ are disjoint, their union is A, and ⋃ₖ₌₁ⁿ Dₖ = Aₙ; countable additivity then gives P(A) = Σₖ₌₁∞ P(Dₖ) = limₙ P(Aₙ).",
        "Finite additivity alone allows the limit to pass through every increasing union, even without countable additivity.",
        "Because the events are nested, their intersection equals their union, so continuity from above applies directly."
      ],
      "answer": 1,
      "explanation": "The correct proof disjointifies the increasing sequence. Define D₁=A₁ and Dₙ=Aₙ\\Aₙ₋₁. The sets Dₙ are pairwise disjoint and ⋃ₙDₙ=A. Also Aₙ=⋃ₖ₌₁ⁿDₖ, so finite additivity gives P(Aₙ)=Σₖ₌₁ⁿP(Dₖ). Countable additivity gives P(A)=Σₖ₌₁∞P(Dₖ), which is the limit of those partial sums. Nested events are not disjoint, and finite additivity alone does not guarantee this continuity property.",
      "difficulty": "hard",
      "source": "new-AXIOMS-CONTINUITY-PROOF-01"
    }
  ],
  "combinations": [
    {
      "question": "An urn has 3 red and 2 blue balls. Two are drawn without replacement. P(exactly one red) =",
      "options": [
        "3/10",
        "6/25",
        "3/5",
        "12/25"
      ],
      "answer": 2,
      "explanation": "Answer (C). C(3,1)·C(2,1)/C(5,2) = 6/10 = 3/5. Why the others are wrong: (A) This is P(both red). (B) A with-replacement probability for the single ordering “red then blue”. (D) 2 · 3/5 · 2/5: the with-replacement value for exactly one red; here draws are without replacement.",
      "difficulty": "easy",
      "source": "E66"
    },
    {
      "question": "A 5-card hand is dealt from a standard deck. P(exactly two aces) ≈",
      "options": [
        "0.0399",
        "0.0452",
        "0.0465",
        "0.0040"
      ],
      "answer": 0,
      "explanation": "Answer (A). C(4,2)·C(48,3)/C(52,5) = (6·17296)/2598960 ≈ 0.0399. Why the others are wrong: (B) C(4,2)·C(50,3)/C(52,5): “choose two aces then any three cards” lets the other three be aces too, so hands with 3 or 4 aces are overcounted. (C) C(5,2)(1/13)²(12/13)³ treats the cards as drawn with replacement. (D) This is the probability of one specific arrangement (AAxxx in order) and omits the factor C(5,2) = 10 for which positions hold the aces.",
      "difficulty": "medium",
      "source": "M8"
    },
    {
      "question": "A 5-card hand is dealt. The probability that all five ranks are different (straights and flushes allowed) is",
      "options": [
        "0.4226",
        "0.5012",
        "0.3",
        "0.5071"
      ],
      "answer": 3,
      "explanation": "Answer (D). C(13,5) · 4⁵ / C(52,5) = (1287 · 1024)/2598960 ≈ 0.5071. Why the others are wrong: (A) This is P(exactly one pair). (B) This is the “high card” probability that excludes straights and flushes; here they are allowed. (C) Has no derivation.",
      "difficulty": "medium",
      "source": "M32"
    },
    {
      "question": "In a lottery 6 numbers are drawn from {1, . . . , 49} and you hold 6 distinct numbers. P(at least one match) ≈",
      "options": [
        "0.564",
        "0.122",
        "0.436",
        "1"
      ],
      "answer": 0,
      "explanation": "Answer (A). Complement: no match, C(43,6)/C(49,6) ≈ 0.436; so 1 − 0.436 = 0.564. Why the others are wrong: (B) 6/49 ≈ 0.122 is the chance that one particular number of yours is drawn, not the chance of at least one match among six. (C) This is the probability of no match. (D) A match is not certain.",
      "difficulty": "medium",
      "source": "M33"
    },
    {
      "question": "Three fair dice X₁, X₂, X₃ are rolled. P(X₁ < X₂ < X₃) =",
      "options": [
        "1/6",
        "1/36",
        "5/54",
        "5/9"
      ],
      "answer": 2,
      "explanation": "Answer (C). Choose three distinct values (C(6,3) = 20); exactly one ordering is increasing: 20/216 = 5/54. Why the others are wrong: (A) Given all three distinct, each of the 6 orderings is equally likely (1/6); but the event “all distinct” has probability only 5/9. (B) Has no derivation. (D) This is P(all three different).",
      "difficulty": "medium",
      "source": "M37"
    },
    {
      "question": "A 5-card hand is dealt from a standard deck. What is the probability that it contains exactly 2 hearts?",
      "options": [
        "0.274",
        "0.082",
        "0.264",
        "0.411"
      ],
      "answer": 0,
      "explanation": "Answer (A). Choose 2 of the 13 hearts and 3 of the 39 non-hearts: C(13, 2) × C(39, 3) = 78 × 9,139 = 712,842. Total hands: C(52, 5) = 2,598,960. So P ≈ 0.274. Why the others are wrong: (B) This is the probability of exactly 3 hearts. (C) Uses the binomial formula, as if each card were drawn with replacement. The deck is not replaced, so the probabilities change slightly. (D) This is the probability of exactly 1 heart.",
      "difficulty": "medium",
      "source": "new-CB2"
    },
    {
      "question": "Four cards are dealt from a standard deck. What is the probability that they are all of different suits?",
      "options": [
        "0.094",
        "0.211",
        "0.105",
        "0.250"
      ],
      "answer": 2,
      "explanation": "Answer (C). Choose one card from each suit: 13⁴ = 28,561 ways. Total 4-card hands: C(52, 4) = 270,725. So P = 28,561/270,725 ≈ 0.1055. Why the others are wrong: (A) Treats the four suits as independent and equally likely each time (4!/4⁴ ≈ 0.094). Without replacement, the remaining deck changes. (B) Doubles the correct count, for example by counting both an order and its reverse. (D) A round guess with no calculation behind it.",
      "difficulty": "medium",
      "source": "new-CB3"
    }
,
    {
      "question": "For N≥2 and 0<m<N, a uniformly chosen subset of size m is selected from a population of N objects. For distinct objects i and j, let Iᵢ and Iⱼ indicate whether each is selected, and let p=m/N. Which derivation gives their covariance?",
      "options": [
        "Cov(Iᵢ,Iⱼ)=p(1−p)/(N−1), because selection events are positively associated.",
        "Cov(Iᵢ,Iⱼ)=−p(1−p), because the indicators cannot both equal one.",
        "Cov(Iᵢ,Iⱼ)=−p(1−p)/(N−1), since P(Iⱼ=1|Iᵢ=1)=(m−1)/(N−1)<m/N.",
        "Cov(Iᵢ,Iⱼ)=0, because all objects have the same marginal inclusion probability."
      ],
      "answer": 2,
      "explanation": "The indicators have E[Iᵢ]=E[Iⱼ]=p=m/N. Conditional on i being selected, the remaining m−1 selected objects are a uniform (m−1)-subset of the other N−1 objects, so E[Iⱼ|Iᵢ=1]=(m−1)/(N−1). Hence E[IᵢIⱼ]=P(Iᵢ=1)P(Iⱼ=1|Iᵢ=1)=m(m−1)/(N(N−1)). Subtract p²: Cov(Iᵢ,Iⱼ)=m(m−1)/(N(N−1))−m²/N²=−m(N−m)/(N²(N−1))=−p(1−p)/(N−1). The covariance is strictly negative when 0<m<N. Equal marginal probabilities do not imply independence. Why the others are wrong: (A) Has the wrong sign. (B) The indicators can both be one when m≥2. (D) Ignores the dependence induced by fixing the sample size.",
      "difficulty": "hard",
      "source": "new-CB-PROOF-01"
    },
    {
      "question": "A risk team selects 6 securities uniformly from a universe of 30. Eight securities carry risk flag A, seven carry risk flag B, and three carry both flags. What is the probability that the sample contains at least one security with each flag?",
      "options": ["0.7043", "0.7257", "0.7356", "0.8300"],
      "answer": 2,
      "explanation": "Use inclusion–exclusion on the two miss-events. There are 30−8=22 securities without A, 30−7=23 without B, and 30−(8+7−3)=18 with neither flag. Out of C(30,6) equally likely samples, the probability of missing at least one flag is [C(22,6)+C(23,6)−C(18,6)]/C(30,6). Therefore P(hit A and hit B)=1−C(22,6)/C(30,6)−C(23,6)/C(30,6)+C(18,6)/C(30,6)=436779/593775=6933/9425≈0.7356. The overlap of three securities is essential: A and B are not disjoint, and the two hit-events are not independent. Why the others are wrong: (A) Omits the add-back for samples missing both flags. (B) Multiplies the two marginal hit probabilities as if the events were independent. (D) Computes only P(hit B), ignoring whether the sample hits A.",
      "difficulty": "hard",
      "source": "new-CB-APP-01"
    }
  ],
  "continuity": [
    {
      "question": "U is uniform on [0, 1]. Which statement is correct?",
      "options": [
        "P(U ∈ Q) = 0 even though Q ∩ [0, 1] is infinite",
        "P(U ∈ Q) = 0, so Q ∩ [0, 1] is empty",
        "P(U = x) = 0 for every x, so by additivity P(U ∈ [0, 1]) = 0",
        "P(U ∈ Q) = 1 because Q is dense"
      ],
      "answer": 0,
      "explanation": "Answer (A). Q ∩ [0,1] is a countable union of null points, hence null by countable additivity. Why the others are wrong: (B) Probability 0 does not make a set empty. (C) Additivity is only countable; [0,1] is an uncountable union of points, so this deduction is invalid. (D) Density is a topological property; it does not give probability 1. The irrationals have probability 1.",
      "difficulty": "easy",
      "source": "M18"
    },
    {
      "question": "Events A₁ ⊆ A₂ ⊆ ⋯ satisfy P(Aₙ) = 1 − 1/(n+1)². Then P(⋃ₙ Aₙ)",
      "options": [
        "equals 1/2",
        "equals 0",
        "depends on the particular Aₙ",
        "equals 1"
      ],
      "answer": 3,
      "explanation": "Answer (D). Continuity from below: P(⋃Aₙ) = limP(Aₙ) = 1. Why the others are wrong: (A) Has no basis: the probabilities already start at 3/4 and increase. (B) Probabilities increase to 1, not decrease to 0. (C) For increasing events continuity fixes the answer regardless of the details.",
      "difficulty": "easy",
      "source": "M20"
    },
    {
      "question": "B₁ ⊇ B₂ ⊇ ⋯ with P(Bₙ) = 1/2 + 1/(2n). Then P(⋂ₙ Bₙ)",
      "options": [
        "equals zero",
        "equals one",
        "cannot be determined",
        "equals one half"
      ],
      "answer": 3,
      "explanation": "Answer (D). Continuity from above: P(⋂Bₙ) = limP(Bₙ) = 1/2. Why the others are wrong: (A) The probabilities do not decrease to 0. (B) The probabilities are decreasing, not approaching 1. (C) Continuity of probability determines the answer for every decreasing sequence.",
      "difficulty": "easy",
      "source": "M45"
    },
    {
      "question": "Which statement is not justified by continuity from below/above alone?",
      "options": [
        "Every arbitrary sequence of events satisfies P(Aₙ)→P(lim Aₙ)",
        "Increasing events have probabilities converging to their union",
        "Decreasing events of finite first measure have probabilities converging to their intersection",
        "Both results follow from countable additivity"
      ],
      "answer": 0,
      "explanation": "Answer (A). The continuity theorems require monotone event sequences. An arbitrary oscillating sequence need not have a limit event or convergent probabilities. Why the others are wrong: (B) This is continuity from below, which holds for increasing sequences of events. (C) This is continuity from above, which holds for decreasing events (finite measure is automatic for probabilities). (D) Both continuity results are consequences of countable additivity, so this statement is justified.",
      "difficulty": "easy",
      "source": "legacy-184"
    },
    {
      "question": "X is uniform on [0, 1], and Aₙ is the event {X ≤ 1 − 1/n}. What is the limit of P(Aₙ) as n → ∞?",
      "options": [
        "The limit is 1",
        "The limit is 0",
        "The limit is 1/2",
        "The limit does not exist"
      ],
      "answer": 0,
      "explanation": "Answer (A). P(Aₙ) = 1 − 1/n, which increases to 1. This also follows from continuity of probability: the union of the increasing events Aₙ is [0, 1), which has probability 1. Why the others are wrong: (B) The events Aₙ grow with n (they are increasing), so their probabilities cannot go down to 0. (C) The limit is not 1/2. P(Aₙ) = 1 − 1/n increases toward 1. (D) The sequence 1 − 1/n is increasing and bounded by 1, so it converges.",
      "difficulty": "medium",
      "source": "new-Y01"
    },
    {
      "question": "X is uniform on [0, 1], and Bₙ is the event {1/2 − 1/n ≤ X ≤ 1/2 + 1/n}. What is the limit of P(Bₙ) as n → ∞?",
      "options": [
        "The limit is 1/2",
        "The limit is 1",
        "The limit is 0",
        "The limit is 2/n"
      ],
      "answer": 2,
      "explanation": "Answer (C). For n ≥ 2, P(Bₙ) = 2/n, which tends to 0. The events decrease and P(B₁) is finite, so continuity from above, the limit equals the probability of the intersection ⋂ Bₙ = {1/2}, a single point, which has probability 0. Why the others are wrong: (A) The events Bₙ shrink toward the single point 1/2, which has probability 0, not 1/2. (B) Bₙ shrinks as n grows. It does not approach the whole interval. (D) 2/n is P(Bₙ) itself (for large n), which depends on n. The question asks for its limit.",
      "difficulty": "medium",
      "source": "new-Y02"
    },
    {
      "question": "A fair coin is tossed forever. What is the probability that no head ever appears?",
      "options": [
        "Exactly 1/2",
        "Exactly (1/2)¹⁰⁰",
        "Exactly 0",
        "Positive, but extremely small"
      ],
      "answer": 2,
      "explanation": "Answer (C). The events “first n tosses are all tails” decrease, with probabilities (1/2)ⁿ → 0. By continuity of probability, P(no head ever) = lim (1/2)ⁿ = 0. The outcome “all tails” is possible but has probability 0. Why the others are wrong: (A) The event “no head ever” requires all tosses to be tails, which has probability (1/2)ⁿ after n tosses. (B) This is the chance of 100 tails in a row. The event here needs tails forever, which is even less likely. (D) Although “all tails” is a possible sequence, its probability is the limit of (1/2)ⁿ, which is exactly 0.",
      "difficulty": "medium",
      "source": "new-Y03"
    },
    {
      "question": "On ℝ with Lebesgue measure, let Bₙ = [n, ∞) for n = 1, 2, …. Then Bₙ decreases to ∅. Why does λ(Bₙ) not converge to λ(∅)?",
      "options": [
        "Because Bₙ is not a decreasing sequence.",
        "Because the intersection is a nonempty singleton.",
        "Because countable additivity fails for infinite-measure sets.",
        "Because λ(B₁)=∞, so the finite-first-measure hypothesis for continuity from above fails; λ(Bₙ)=∞ for every n."
      ],
      "answer": 3,
      "explanation": "Answer (D). The sets are nested decreasing and their intersection is empty, but every tail [n,∞) has infinite Lebesgue measure. Continuity from above requires λ(B₁)<∞. Without that hypothesis, the conclusion can fail: λ(Bₙ)=∞ for all n while λ(⋂Bₙ)=λ(∅)=0. Probability measures automatically satisfy the finite-first-measure condition because P(B₁)≤1.",
      "difficulty": "hard",
      "source": "new-CONTINUITY-COUNTEREXAMPLE-01"
    }
  ],
  "counting": [
    {
      "question": "A 3-letter “word” is formed by choosing each letter independently from {A, B, C, D} (repetition allowed). P(all letters different) =",
      "options": [
        "5/8",
        "1/16",
        "1/2",
        "3/8"
      ],
      "answer": 3,
      "explanation": "Answer (D). |Ω| = 4³ = 64; all-different words: 4 · 3 · 2 = 24; 24/64 = 3/8. Why the others are wrong: (A) This is P(at least two letters equal) = 1 − 3/8. (B) Mixes an unordered count (4 sets) with an ordered sample space (64). (C) Treats “all different” and “not all different” as equally likely; they are not.",
      "difficulty": "easy",
      "source": "E24"
    },
    {
      "question": "A licence plate has 3 different letters followed by 2 different digits. How many such plates are possible?",
      "options": [
        "1757600",
        "1404000",
        "117000",
        "15690"
      ],
      "answer": 1,
      "explanation": "Answer (B). 26 × 25 × 24 choices for the letters and 10 × 9 for the digits: 15,600 × 90 = 1,404,000. Why the others are wrong: (A) Allows repeated letters and digits. Both are required to be different. (C) Chooses sets of letters and digits, ignoring their order. The plates 'ABC12' and 'CBA21' are different. (D) Adds the two counts instead of multiplying. Each letter choice can go with every digit choice.",
      "difficulty": "easy",
      "source": "new-C01"
    },
    {
      "question": "In how many ways can 5 people stand in a row if two particular people, Ann and Bob, must stand next to each other?",
      "options": [
        "48",
        "120",
        "24",
        "96"
      ],
      "answer": 0,
      "explanation": "Answer (A). Glue Ann and Bob into one block. Then 4 items can be arranged in 4! = 24 ways, and the block can be ordered 2 ways: 48. Why the others are wrong: (B) This is 5!, the number of arrangements without the restriction. (C) Treats Ann and Bob as one block (4! = 24) but forgets that they can stand in either order. (D) Counts the swap twice, giving 4! × 4. The pair can be ordered in 2 ways, not 4.",
      "difficulty": "easy",
      "source": "new-C02"
    },
    {
      "question": "How many 4-digit PINs have no repeated digit and do not start with 0?",
      "options": [
        "5040",
        "10000",
        "4536",
        "3024"
      ],
      "answer": 2,
      "explanation": "Answer (C). First digit: 9 choices (1–9). Second: 9 (any digit except the first, including 0). Third: 8. Fourth: 7. Total 9 × 9 × 8 × 7 = 4,536. Why the others are wrong: (A) This is 10 × 9 × 8 × 7. It allows a leading 0. (B) This counts every 4-digit string, allowing repeats and a leading 0. (D) Uses 9 × 8 × 7 × 6. The second digit can be any of the 9 digits other than the first, including 0.",
      "difficulty": "easy",
      "source": "new-C03"
    },
    {
      "question": "Four distinct books are arranged on a shelf in random order. P(two specified books are next to each other) =",
      "options": [
        "1/4",
        "1/3",
        "1/2",
        "2/3"
      ],
      "answer": 2,
      "explanation": "Answer (C). Adjacent ordered position pairs: 2 · 3 = 6 of 4 · 3 = 12; probability 2/n = 1/2. Why the others are wrong: (A) Uses 1/n; it ignores that either book can be on the left. (B) No counting argument gives 1/3. (D) 2/3 is the adjacency probability around a round table of 4 (2/(n−1)); a shelf is a row, not a circle.",
      "difficulty": "medium",
      "source": "E69"
    },
    {
      "question": "Three people A, B, C stand in a random order. P(A is ahead of B) =",
      "options": [
        "1/3",
        "1/6",
        "2/3",
        "1/2"
      ],
      "answer": 3,
      "explanation": "Answer (D). By symmetry A ahead of B and B ahead of A are equally likely and exhaustive: 1/2. Why the others are wrong: (A) Confuses with the probability that A is first among three. (B) This is the probability of one specific full ordering. (C) No symmetry argument gives 2/3.",
      "difficulty": "medium",
      "source": "E45"
    },
    {
      "question": "8 people are seated at random around a round table. P(A and B sit next to each other) =",
      "options": [
        "1/4",
        "2/7",
        "1/7",
        "3/8"
      ],
      "answer": 1,
      "explanation": "Answer (B). Fix A; B is equally likely to be in any of the other 7 seats, 2 of which are adjacent: 2/7. Why the others are wrong: (A) 2/n = 2/8 is the answer for a row of 8 seats (the two end seats have only one neighbour). (C) Counts only one neighbouring seat. (D) No counting argument yields 3 favourable seats.",
      "difficulty": "medium",
      "source": "M23"
    },
    {
      "question": "Four hats are returned to four owners uniformly at random. P(nobody gets their own hat) =",
      "options": [
        "1/e ≈ 0.368",
        "3/8",
        "5/8",
        "1/4"
      ],
      "answer": 1,
      "explanation": "Answer (B). There are 9 derangements of 4 objects out of 24 permutations: 9/24 = 3/8. Why the others are wrong: (A) This is the limit as n → ∞, not the exact value for n = 4. (C) This is P(at least one match) = 1 − 3/8. (D) No count gives 6 derangements.",
      "difficulty": "medium",
      "source": "M24"
    },
    {
      "question": "Six people sit uniformly at random around a circular table. Two specified people refuse to sit next to each other. How many circular seatings are allowed?",
      "options": [
        "48",
        "72",
        "96",
        "120"
      ],
      "answer": 1,
      "explanation": "Fix one person to remove rotational duplicates. There are 5!=120 circular arrangements. If the specified pair are adjacent, treat them as a block: 2·4!=48. Therefore 120−48=72 arrangements keep them apart. Why the other options are wrong: (A) This is the number of adjacent arrangements, which must be excluded. (C) It has no valid count from the block argument. (D) This is the total number before imposing the non-adjacency restriction.",
      "difficulty": "hard",
      "source": "priority-count-01"
    },
    {
      "question": "A four-digit code uses distinct digits from 0–9, must be even, and cannot begin with 0. How many codes are possible?",
      "options": [
        "2,016",
        "2,296",
        "2,520",
        "3,024"
      ],
      "answer": 1,
      "explanation": "Split by the final digit. If it is 0, the first digit has 9 choices and the middle positions have 8·7 choices: 504. If the final digit is one of 2,4,6,8, there are 4 choices, then 8 choices for the first digit and 8·7 for the middle: 1,792. Total=2,296. Why the other options are wrong: (A) It omits valid cases or miscounts the final-zero case. (C) It overcounts by treating the leading digit choices as if the last digit restriction did not reduce them. (D) It uses too few choices for the remaining positions.",
      "difficulty": "hard",
      "source": "priority-count-02"
    },
    {
      "question": "A committee of 3 is selected from 8 people, including two specified people A and B. What is the probability that the committee contains at least one of A or B?",
      "options": [
        "1/2",
        "9/14",
        "5/7",
        "3/4"
      ],
      "answer": 1,
      "explanation": "There are C(8,3)=56 committees. Those containing neither A nor B are chosen from the other 6: C(6,3)=20. Thus the probability of at least one is 1−20/56=36/56=9/14. Why the other options are wrong: (A) This is too small; the complement event is 20/56, not 1/2. (C) This overstates the result by using an incorrect favourable count. (D) This does not match the complement count; the exact fraction is 9/14.",
      "difficulty": "medium",
      "source": "priority-count-03"
    },
    {
      "question": "The letters of the word LEVEL are uniformly permuted among distinct arrangements. Given that the first letter is L, what is the probability that the last letter is also L?",
      "options": [
        "1/5",
        "1/4",
        "1/3",
        "1/2"
      ],
      "answer": 1,
      "explanation": "Once the first L is fixed, the remaining letters are L,E,E,V. Each of the four remaining positions is equally likely to contain the other L, so the probability it is last is 1/4. Why the other options are wrong: (A) The remaining L has four equally likely positions, not five. (C) It treats the three distinct remaining letter types as equally likely, ignoring that E occurs twice. (D) It incorrectly gives the remaining L the same chance as a uniformly selected one of two positions.",
      "difficulty": "medium",
      "source": "priority-count-04"
    },

    {
      "question": "For n≥2 distinct objects in a uniformly random linear order, what is the probability that two specified objects are adjacent?",
      "options": ["1/n", "2/n", "2/(n−1)", "2/n!"],
      "answer": 1,
      "explanation": "Let the specified objects form one block. The block and the other n−2 objects can be arranged in (n−1)! ways, and the two objects inside the block can be ordered in 2 ways. Thus there are 2(n−1)! favourable permutations among n! total permutations, giving 2(n−1)!/n! = 2/n. The formula is for a linear order, not a circle. Why the other options are wrong: (A) Counts only one of the two internal orders. (C) Is the corresponding circular-table expression for n≥3. (D) Confuses a probability with an unnormalised count.",
      "difficulty": "hard",
      "source": "new-COUNT-PROOF-01"
    },
    {
      "question": "The six letters of TRADER are uniformly arranged as distinct visible strings. How many arrangements have A and E non-adjacent and T before D?",
      "options": ["60", "120", "180", "240"],
      "answer": 1,
      "explanation": "First count visible arrangements of TRADER, where R occurs twice: 6!/2! = 360. Treat A and E as one block to count arrangements in which they are adjacent: the block has two internal orders, and the five objects (the block, T, D, R, R) have 5!/2! arrangements, giving 2·5!/2! = 120. Therefore 360−120=240 arrangements have A and E non-adjacent. Swapping T and D is a bijection between the two equally sized classes T-before-D and D-before-T, so exactly half qualify: 240/2 = 120. Why the other options are wrong: (A) Halves the non-adjacent count twice. (C) Uses an incorrect count for the repeated R or adjacent block. (D) Counts all arrangements with A and E non-adjacent but does not impose T before D.",
      "difficulty": "hard",
      "source": "new-COUNT-APP-01"
    }
  ],
  "de-morgan": [
    {
      "question": "P(A) = 0.4, P(B) = 0.5 and P(A ∩ B) = 0.2. What is the probability that neither A nor B occurs?",
      "options": [
        "0.10",
        "0.70",
        "0.20",
        "0.30"
      ],
      "answer": 3,
      "explanation": "Answer (D). “Neither” is (A ∪ B)ᶜ, so its probability is 1 − P(A ∪ B) = 1 − (0.4 + 0.5 − 0.2) = 0.3. Why the others are wrong: (A) Computes 1 − 0.4 − 0.5 and forgets to add back P(A ∩ B) = 0.2. (B) This is P(A ∪ B), the probability that at least one occurs. (C) This is P(A ∩ B), the probability that both occur.",
      "difficulty": "easy",
      "source": "new-D01"
    },
    {
      "question": "How many of the integers 1, 2, …, 100 are divisible by neither 2 nor 5?",
      "options": [
        "30",
        "50",
        "40",
        "80"
      ],
      "answer": 2,
      "explanation": "Answer (C). Multiples of 2: 50. Multiples of 5: 20. Multiples of 10 (both): 10. So 50 + 20 − 10 = 60 are divisible by 2 or 5, and 100 − 60 = 40 are divisible by neither. Why the others are wrong: (A) Computes 100 − 50 − 20 and forgets to add back the 10 multiples of 10, which were removed twice. (B) This is the number of integers not divisible by 2. Some of them are divisible by 5. (D) This is the number of integers not divisible by 5. Half of them are even.",
      "difficulty": "easy",
      "source": "new-D02"
    },
    {
      "question": "A and B are independent events with P(A) = 0.5 and P(B) = 0.3. What is the probability that A and B do not both occur?",
      "options": [
        "0.15",
        "0.35",
        "0.85",
        "0.65"
      ],
      "answer": 2,
      "explanation": "Answer (C). “Not both” is the complement of “both”. P(A ∩ B) = 0.5 × 0.3 = 0.15 by independence, so the answer is 1 − 0.15 = 0.85. Why the others are wrong: (A) This is P(A ∩ B) = 0.5 × 0.3, the probability that both occur. (B) This is P(neither) = 0.5 × 0.7. “Not both” also includes the cases where exactly one occurs. (D) This is P(A ∪ B) = 0.65, the probability that at least one occurs. “Not both” includes the case where neither occurs.",
      "difficulty": "easy",
      "source": "new-D03"
    },
    {
      "question": "A fair die is rolled. A is the event {1, 2, 3} and B is the event {3, 4}. What is the probability that neither A nor B occurs?",
      "options": [
        "1/6",
        "1/2",
        "2/3",
        "1/3"
      ],
      "answer": 3,
      "explanation": "Answer (D). A ∪ B = {1, 2, 3, 4}, so (A ∪ B)ᶜ = {5, 6} and the probability is 2/6 = 1/3. Why the others are wrong: (A) This is the probability of one outcome. Both 5 and 6 satisfy “neither”. (B) This is P(Aᶜ) = 3/6. It does not remove B. (C) This is P(A ∪ B) = 4/6, the probability that at least one occurs.",
      "difficulty": "easy",
      "source": "new-W14"
    },
    {
      "question": "A machine has three independent components, each of which works with probability 0.9. What is the probability that at least one component fails?",
      "options": [
        "0.271",
        "0.300",
        "0.729",
        "0.100"
      ],
      "answer": 0,
      "explanation": "Answer (A). “At least one fails” is the complement of “all work”: 1 − 0.9³ = 1 − 0.729 = 0.271. Why the others are wrong: (B) Adds 0.1 + 0.1 + 0.1. That overcounts the cases where more than one component fails. (C) This is the probability that ALL components work. (D) This is the failure probability of a single component.",
      "difficulty": "easy",
      "source": "new-W16"
    },
    {
      "question": "An integer is chosen uniformly from 1 to 1,000, conditional on it not being divisible by 2 or 3. What is the probability that it is also not divisible by 5?",
      "options": [
        "266/333 ≈ 0.799",
        "266/1000 = 0.266",
        "299/333 ≈ 0.898",
        "2/3 ≈ 0.667"
      ],
      "answer": 0,
      "explanation": "Let D be the event that the chosen integer is divisible by neither 2 nor 3, and N the event that it is divisible by none of 2, 3 or 5. Inclusion-exclusion gives |D| = 1000 − 500 − 333 + 166 = 333. For the numerator, |N| = 1000 − 500 − 333 − 200 + 166 + 100 + 66 − 33 = 266. Thus P(not divisible by 5 | D) = |N|/|D| = 266/333 ≈ 0.799. Why the other options are wrong: (B) Divides by the full population rather than conditioning on D. (C) Omits the triple-overlap correction in the numerator. (D) Treats divisibility by 5 as independent of the restriction to integers not divisible by 2 or 3; the exact count must account for the overlaps.",
      "difficulty": "medium",
      "source": "new-W17"
    },
    {
      "question": "Independent events A₁,…,Aₙ each have probability p. What is the probability at least one occurs?",
      "options": [
        "P = 1 − (1 − p)ⁿ",
        "P = pⁿ + (1 − p)ⁿ",
        "P = 1 − pⁿ",
        "P = (1 − p)ⁿ"
      ],
      "answer": 0,
      "explanation": "Answer (A). The complement is that none occurs. Independence gives probability (1−p)ⁿ for none, so the desired probability is 1−(1−p)ⁿ. Why the others are wrong: (B) This is the probability that all events occur or none occur. “At least one” also includes every case in between. (C) 1 − pⁿ is the probability that NOT ALL events occur, a different event. (D) (1 − p)ⁿ is the probability that none occur, the complement of what is asked.",
      "difficulty": "hard",
      "source": "legacy-179"
    },
    {
      "question": "Three independent components work with probabilities 0.9, 0.8 and 0.7. A system works if at least two components work. What is the system reliability?",
      "options": [
        "0.504",
        "0.846",
        "0.902",
        "0.944"
      ],
      "answer": 2,
      "explanation": "Add the probability all three work, 0.9·0.8·0.7=0.504, and the three exactly-two cases: 0.9·0.8·0.3=0.216, 0.9·0.2·0.7=0.126 and 0.1·0.8·0.7=0.056. Total=0.902. Why the other options are wrong: (A) This is the probability that all three components work, omitting the cases where exactly two work. (B) It omits the all-three-working case and one or more exactly-two cases. (D) It is too large and does not follow from the mutually exclusive success patterns.",
      "difficulty": "hard",
      "source": "priority-demorgan-01"
    },
    {
      "question": "Three independent sensors fail with probabilities 0.1, 0.2 and 0.3. An alarm sounds if at least one sensor fails. What is the probability that the alarm does not sound?",
      "options": [
        "0.006",
        "0.496",
        "0.504",
        "0.994"
      ],
      "answer": 2,
      "explanation": "No alarm means all three sensors work. Independence gives (1−0.1)(1−0.2)(1−0.3)=0.9·0.8·0.7=0.504. The complement, 0.496, is the alarm probability. Why the other options are wrong: (A) This multiplies failure probabilities, giving the probability all three fail. (B) This is the probability that at least one sensor fails, the complement of no alarm. (D) This treats the event as though all three individual components had the same failure probability.",
      "difficulty": "medium",
      "source": "priority-demorgan-02"
    },
    {
      "question": "P(A)=0.6, P(B)=0.5 and P(A∩B)=0.2. What is the probability that it is NOT the case that exactly one of A and B occurs?",
      "options": [
        "0.2",
        "0.3",
        "0.5",
        "0.7"
      ],
      "answer": 1,
      "explanation": "Exactly one occurs with probability P(A)+P(B)−2P(A∩B)=0.6+0.5−0.4=0.7. Its complement is 0.3, consisting of both events occurring (0.2) or neither occurring (0.1). Why the other options are wrong: (A) This is only the both-occurring part of the complement and omits the neither-occurring case. (C) It is neither the symmetric-difference probability nor its complement. (D) This is the probability exactly one occurs, not the probability that this does not happen.",
      "difficulty": "medium",
      "source": "priority-demorgan-03"
    },
    {
      "question": "A device fails if either its power unit fails (event A) or its controller fails (event B). Which event describes the device working?",
      "options": [
        "A∪B",
        "A∩B",
        "Aᶜ∩Bᶜ",
        "Aᶜ∪Bᶜ"
      ],
      "answer": 2,
      "explanation": "The device works only when neither failure occurs: Aᶜ∩Bᶜ. By De Morgan's law this is (A∪B)ᶜ. Aᶜ∪Bᶜ would mean at least one component does not fail, which is not sufficient. Why the other options are wrong: (A) This is the failure event, not its complement. (B) This requires both components to fail, rather than both to work. (D) This says at least one component works; the device requires both to work.",
      "difficulty": "medium",
      "source": "priority-demorgan-04"
    },
    {
      "question": "Among integers 1 through 100, how many are divisible by neither 2 nor 3?",
      "options": [
        "16",
        "33",
        "34",
        "50"
      ],
      "answer": 1,
      "explanation": "There are 50 multiples of 2 and 33 multiples of 3; 16 are counted twice because they are multiples of 6. Inclusion–exclusion gives 50+33−16=67 divisible by at least one. The complement contains 100−67=33 integers. Why the other options are wrong: (A) 16 is the number divisible by both 2 and 3, not by neither. (C) 34 is not the complement count; inclusion–exclusion gives 67 divisible by at least one, leaving 33. (D) 50 counts the multiples of 2 alone and ignores the additional odd multiples of 3.",
      "difficulty": "medium",
      "source": "priority-demorgan-05"
    }
  ],
  "equally-likely": [
    {
      "question": "A fair coin is tossed three times. P(at most two heads) =",
      "options": [
        "3/4",
        "7/8",
        "1/2",
        "5/8"
      ],
      "answer": 1,
      "explanation": "Answer (B). Complement of “three heads”: 1 − 1/8 = 7/8. Why the others are wrong: (A) Treats the four values 0,1,2,3 of the head count as equally likely (so 3/4). (C) Looks at “at most one head” (4/8), which is a different event. (D) Has no derivation; it would correspond to 5 of the 8 outcomes, but 7 outcomes qualify.",
      "difficulty": "easy",
      "source": "E97"
    },
    {
      "question": "Two people are born on days chosen uniformly from 365 days. P(same birthday) =",
      "options": [
        "2/365",
        "1/730",
        "1/365",
        "1/365²"
      ],
      "answer": 2,
      "explanation": "Answer (C). Fix the first birthday; the second must match it: 1/365. Why the others are wrong: (A) Adds a second “chance”; there is only one way for the second person to match. (B) Halves incorrectly; no symmetry argument supports it. (D) This is the probability that both are born on one specific date.",
      "difficulty": "easy",
      "source": "E44"
    },
    {
      "question": "Two fair dice are rolled. P(the smaller number is at least 3) =",
      "options": [
        "1/3",
        "4/9",
        "2/3",
        "5/9"
      ],
      "answer": 1,
      "explanation": "Answer (B). Both dice must show ≥ 3: 4 · 4 = 16 of 36, so 4/9. Why the others are wrong: (A) Has no derivation; “at least 3” for one die has probability 2/3. (C) This is the probability for one die to be at least 3. (D) This is the complement of 4/9.",
      "difficulty": "easy",
      "source": "M36"
    },
    {
      "question": "Two fair dice are rolled. P(the second die shows a larger number than the first) =",
      "options": [
        "5/12",
        "1/2",
        "1/3",
        "1/6"
      ],
      "answer": 0,
      "explanation": "Answer (A). Ties have probability 1/6; by symmetry the remaining 5/6 splits evenly: 5/12 (or count 15 of 36 pairs). Why the others are wrong: (B) Ignores the possibility of ties. (C) No count gives 12 pairs. (D) This is the probability of a tie.",
      "difficulty": "medium",
      "source": "E64"
    },
    {
      "question": "A two-digit number 10 ≤ N ≤ 99 is chosen uniformly at random. P(N divisible by 5 or 7) =",
      "options": [
        "31/90",
        "1/3",
        "7/18",
        "29/90"
      ],
      "answer": 3,
      "explanation": "Answer (D). Multiples of 5: 18; multiples of 7 (14,...,98): 13; both (35,70): 2. Inclusion–exclusion: 18 + 13 − 2 = 29. Why the others are wrong: (A) 18 + 13 = 31 double-counts 35 and 70. (B) 30/90 would need 30 numbers; the count is 29. (C) 35/90 has no derivation here.",
      "difficulty": "medium",
      "source": "E94"
    },
    {
      "question": "Two fair dice are rolled. What is the probability that the sum is 7 or 11?",
      "options": [
        "1/6",
        "2/9",
        "2/11",
        "7/36"
      ],
      "answer": 1,
      "explanation": "Answer (B). Sum 7 has 6 ordered pairs and sum 11 has 2 ((5,6) and (6,5)). They cannot happen together, so P = (6 + 2)/36 = 2/9. Why the others are wrong: (A) Counts only the sum 7 (6 of 36) and forgets 11. (C) Treats the 11 possible sums 2 to 12 as equally likely, so 2 of 11. The 36 ordered pairs are the equally likely outcomes. (D) Counts the sum 11 as 1 outcome. It has two: (5,6) and (6,5).",
      "difficulty": "medium",
      "source": "repair-143"
    },
    {
      "question": "Three fair dice are rolled. P(sum = 10) =",
      "options": [
        "1/8",
        "1/36",
        "25/216",
        "1/6"
      ],
      "answer": 0,
      "explanation": "Answer (A). There are 27 ordered triples with sum 10 (six unordered patterns weighted by their number of orderings): 27/216 = 1/8. Why the others are wrong: (B) This is 6/216: counts only the six unordered decompositions. (C) This is P(sum = 9). (D) Has no derivation; 36 favourable triples is too many.",
      "difficulty": "medium",
      "source": "M34"
    },
    {
      "question": "Three fair dice are rolled. P(the maximum is exactly 4) =",
      "options": [
        "1/6",
        "8/27",
        "37/216",
        "1/72"
      ],
      "answer": 2,
      "explanation": "Answer (C). P(max ≤ 4) − P(max ≤ 3) = (64−27)/(216) = 37/216. Why the others are wrong: (A) Assumes the maximum is uniform on {1,...,6}; it is not. (B) This is P(max ≤ 4) = 64/216, which includes smaller maxima. (D) 3/216 counts only the outcomes with exactly one 4 and two lower values in a fixed pattern; it omits most cases.",
      "difficulty": "medium",
      "source": "M35"
    },
    {
      "question": "Three dice give a, b, c for ax² + bx + c = 0. P(real roots) =",
      "options": [
        "1/6",
        "1/4",
        "5/216",
        "43/216"
      ],
      "answer": 3,
      "explanation": "Answer (D). Count pairs (a,c) with ac ≤ b²/4 for b = 1,...,6: 0 + 1 + 3 + 8 + 14 + 17 = 43 of 216. Why the others are wrong: (A) Has no derivation. (B) Would be 54 favourable triples, too many. (C) This is the probability of equal roots (b² = 4ac).",
      "difficulty": "medium",
      "source": "M38"
    },
    {
      "question": "Two fair dice are rolled. P(the sum is prime) =",
      "options": [
        "5/11",
        "5/12",
        "1/2",
        "7/18"
      ],
      "answer": 1,
      "explanation": "Answer (B). Prime sums 2,3,5,7,11 occur 1 + 2 + 4 + 6 + 2 = 15 times: 15/36 = 5/12. Why the others are wrong: (A) Treats the 11 sums as equally likely (5 prime out of 11). (C) Overcounts; it would need 18 favourable pairs. (D) 14/36 misses one of the 15 favourable pairs (e.g. forgets (1,1)).",
      "difficulty": "medium",
      "source": "M39"
    },
    {
      "question": "Two fair dice are rolled. Given that the numbers are different, what is the probability that their absolute difference is exactly 2?",
      "options": [
        "1/5",
        "4/15",
        "1/3",
        "2/9"
      ],
      "answer": 1,
      "explanation": "Answer (B). There are 36−6=30 ordered outcomes with different dice. Exactly eight have absolute difference 2: (1,3),(2,4),(3,5),(4,6) and their reverses. Thus the conditional probability is 8/30=4/15. Why the others are wrong: (A) 1/5 incorrectly uses 40 as the denominator. (C) 1/3 overcounts the favourable ordered pairs. (D) 2/9 is the unconditional probability 8/36; conditioning removes the six ties from the sample space.",
      "difficulty": "medium",
      "source": "M40"
    },
    {
      "question": "Two fair dice are rolled. P(sum ≥ product) =",
      "options": [
        "1/3",
        "1/4",
        "11/36",
        "5/12"
      ],
      "answer": 0,
      "explanation": "Answer (A). a + b ≥ ab ⇔ (a − 1)(b − 1) ≤ 1: pairs with a = 1 (6), b = 1 (6, but (1,1) counted twice), and (2,2): 6 + 6 − 1 + 1 = 12; 12/36 = 1/3. Why the others are wrong: (B) Counts 9 pairs. (C) Misses (2,2), which satisfies 4 ≥ 4. (D) Counts 15 pairs; too many.",
      "difficulty": "medium",
      "source": "M49"
    },
    {
      "question": "Two fair dice are rolled. Why is it invalid to treat each possible sum 2,…,12 as equally likely?",
      "options": [
        "There are too many sums to count them as outcomes",
        "Dice sums are continuous quantities, not discrete",
        "Different sums arise from different numbers of ordered pairs",
        "The two dice are dependent on each other"
      ],
      "answer": 2,
      "explanation": "Answer (C). For example, sum 2 has one ordered pair, while sum 7 has six. Equal likelihood applies to elementary ordered pairs, not to the coarser sum categories. Why the others are wrong: (A) Eleven sums is a small number. The problem is not how many there are but that they are not equally likely. (B) A sum of two dice takes only the whole-number values 2 to 12, so it is discrete. (D) Each die is rolled on its own, so knowing one die tells you nothing about the other. The sums are unequal because of how many pairs produce each.",
      "difficulty": "hard",
      "source": "legacy-114"
    }
  ,
    {
      "question": "Let Ω be a finite sample space whose elementary outcomes are equally likely, and let T: Ω → S be a function. Which condition is necessary and sufficient for T to be uniform on its image?",
      "options": [
        "Every value in the image of T has the same number of preimages in Ω.",
        "The image of T must have the same number of elements as Ω.",
        "T must be one-to-one.",
        "Every event defined by T must have probability 1/2."
      ],
      "answer": 0,
      "explanation": "Answer (A). For any s in the image, P(T=s)=|T⁻¹({s})|/|Ω| because Ω is uniform. The denominator is common to every s, so these probabilities are equal exactly when all nonempty fibres T⁻¹({s}) have equal cardinality. Injectivity is sufficient only when every fibre has size one, but it is not necessary: all fibres may have the same size greater than one. The image need not have the same size as Ω.",
      "difficulty": "hard",
      "source": "new-EL-PROOF-01"
    },
    {
      "question": "A five-card hand is selected uniformly from a standard 52-card deck. What is the probability that it contains exactly two hearts and exactly one ace?",
      "options": [
        "501/6188",
        "297/6188",
        "3/91",
        "9/119"
      ],
      "answer": 0,
      "explanation": "Answer (A). There are C(52,5) equally likely hands. Split into disjoint cases according to whether the ace of hearts is present. If it is present, choose one of the other 12 hearts and three of the 36 non-heart, non-ace cards: 12C(36,3). If it is absent, choose two of the 12 non-ace hearts, one of the other three aces, and two of the 36 non-heart, non-ace cards: C(12,2)·3·C(36,2). The required probability is [12C(36,3)+3C(12,2)C(36,2)]/C(52,5)=210420/2598960=501/6188. The cases are disjoint and exhaustive. The other options omit one case or incorrectly treat the ace of hearts as if it belonged to disjoint suit and rank categories.",
      "difficulty": "hard",
      "source": "new-EL-APPLICATION-01"
    }],
  "events-operations": [
    {
      "question": "If A ⊆ B, which statement is always true?",
      "options": [
        "P(A) ≥ P(B)",
        "A ∪ B = A",
        "A ∩ B = ∅",
        "A ∩ B = A"
      ],
      "answer": 3,
      "explanation": "Answer (D). Every outcome of A lies in B, so the intersection is all of A. Why the others are wrong: (A) The inequality is reversed; monotonicity gives P(A) ≤ P(B). (B) Correct would be A ∪ B = B; A ∪ B = A holds only if B = A. (C) A ∩ B = ∅ would say the events are disjoint, which contradicts A ⊆ B unless A = ∅.",
      "difficulty": "easy",
      "source": "E6"
    },
    {
      "question": "Of 100 students, 60 take mathematics, 50 take physics and 20 take both. How many take neither?",
      "options": [
        "20",
        "40",
        "50",
        "10"
      ],
      "answer": 3,
      "explanation": "Answer (D). The number taking at least one subject is 60 + 50 − 20 = 90 (the 20 who take both would otherwise be counted twice). So 100 − 90 = 10 take neither. Why the others are wrong: (A) This is the number who take both subjects. (B) This is 100 − 60, the number who do NOT take mathematics. Some of them take physics. (C) This is 100 − 50, the number who do NOT take physics. Some of them take mathematics.",
      "difficulty": "easy",
      "source": "new-E01"
    },
    {
      "question": "P(A) = 0.3, P(B) = 0.4 and P(A ∪ B) = 0.6. Given that at least one of A and B occurs, what is the probability that exactly one occurs?",
      "options": [
        "5/6 ≈ 0.833",
        "1/6 ≈ 0.167",
        "0.50",
        "0.60"
      ],
      "answer": 0,
      "explanation": "First recover the intersection: P(A∩B)=0.3+0.4−0.6=0.1. The event that exactly one occurs has probability P(A∪B)−P(A∩B)=0.6−0.1=0.5. The conditioning event is A∪B, so P(exactly one | A∪B)=0.5/0.6=5/6≈0.833. Why the others are wrong: (B) This is the conditional probability that both events occur, 0.1/0.6=1/6. (C) This is the unconditional probability that exactly one occurs; it omits the conditioning. (D) This is the probability of the conditioning event itself, not the requested conditional probability.",
      "difficulty": "easy",
      "source": "new-E02"
    },
    {
      "question": "A and B are events with A ⊆ B, P(A) = 0.3 and P(B) = 0.5. What is P(B ∖ A), the probability that B occurs but A does not?",
      "options": [
        "0.70",
        "0.20",
        "0.15",
        "0.50"
      ],
      "answer": 1,
      "explanation": "Answer (B). Since A ⊆ B, B splits into the parts A and B ∖ A. So P(B ∖ A) = P(B) − P(A) = 0.5 − 0.3 = 0.2. Why the others are wrong: (A) This is P(Aᶜ) = 1 − 0.3, which includes outcomes outside B. The event B ∖ A lies inside B, so its probability cannot exceed 0.5. (C) This is 0.3 × 0.5. Subsets are not combined by multiplying. (D) This is P(B), which includes the part A.",
      "difficulty": "easy",
      "source": "new-E03"
    },
    {
      "question": "In a group, 50 people play chess, 40 play tennis and 30 play golf. 20 play chess and tennis, 10 play chess and golf, 8 play tennis and golf, and 5 play all three. How many play at least one of the three games?",
      "options": [
        "120",
        "82",
        "92",
        "87"
      ],
      "answer": 3,
      "explanation": "Answer (D). |C ∪ T ∪ G| = 120 − (20 + 10 + 8) + 5 = 87. Why the others are wrong: (A) Adds 50 + 40 + 30. People who play more than one game are counted several times. (B) Computes 50 + 40 + 30 − 20 − 10 − 8 = 82 and leaves out the +5 for the people who play all three. (C) Adds 5 twice (or also adds pairwise overlaps instead of subtracting).",
      "difficulty": "easy",
      "source": "new-R11"
    },
    {
      "question": "Events A, B, C each have probability 0.3, and no two of them can occur together. What is the probability that none of them occurs?",
      "options": [
        "0.100",
        "0.343",
        "0.700",
        "0.400"
      ],
      "answer": 0,
      "explanation": "Answer (A). The events are mutually exclusive, so P(A ∪ B ∪ C) = 0.3 + 0.3 + 0.3 = 0.9. So P(none) = 1 − 0.9 = 0.1. Why the others are wrong: (B) Uses 0.7³ = 0.343, which assumes the events are independent. Exclusive events are the opposite of independent. (C) This is the probability that A does not occur. (D) Subtracts one probability, 0.7 − 0.3. The union of exclusive events has probability equal to the SUM of all three.",
      "difficulty": "easy",
      "source": "new-R12"
    },
    {
      "question": "P(A)=0.6, P(B)=0.4 and P(A∩B)=0.1. What is P(A△B), the probability that exactly one of A and B occurs?",
      "options": [
        "0.3",
        "0.5",
        "0.7",
        "0.8"
      ],
      "answer": 3,
      "explanation": "The symmetric difference is (A\\B)∪(B\\A), so P(A△B)=P(A)+P(B)−2P(A∩B)=0.6+0.4−0.2=0.8. Why the other options are wrong: (A) This subtracts the intersection once too many. (B) It subtracts the intersection only once, giving the union rather than the symmetric difference. (C) This omits the correction for outcomes in both events.",
      "difficulty": "medium",
      "source": "priority-event-01"
    },
    {
      "question": "For three events, P(A)=0.5, P(B)=0.4, P(C)=0.3; pairwise intersections are 0.2, 0.1 and 0.1; and P(A∩B∩C)=0.05. What is P(A∪B∪C)?",
      "options": [
        "0.65",
        "0.75",
        "0.85",
        "0.90"
      ],
      "answer": 2,
      "explanation": "Inclusion–exclusion gives 0.5+0.4+0.3−0.2−0.1−0.1+0.05=0.85. Why the other options are wrong: (A) It over-subtracts overlaps and omits the triple-intersection correction. (B) It subtracts only part of the pairwise overlap. (D) It does not apply inclusion–exclusion to the supplied values.",
      "difficulty": "hard",
      "source": "priority-event-02"
    },
    {
      "question": "A⊆B, P(A)=0.3 and P(B)=0.5. A learner claims P(B\\A)=P(B)−P(A) only when A and B are independent. Which response is correct?",
      "options": [
        "The claim is correct; independence is required.",
        "The claim is false: the set difference is disjoint from A, and B=A∪(B\\A).",
        "The claim is false because P(B\\A)=P(A).",
        "The claim is correct only if P(B)=1."
      ],
      "answer": 1,
      "explanation": "Since A⊆B, B is the disjoint union of A and B\\A. Additivity gives P(B)=P(A)+P(B\\A), hence P(B\\A)=0.2. No independence assumption is involved. Why the other options are wrong: (A) Independence is not needed for the disjoint decomposition of B. (C) The set difference has probability P(B)−P(A)=0.2, not P(A)=0.3. (D) The identity follows from A⊆B for any probability measure, not only when P(B)=1.",
      "difficulty": "medium",
      "source": "priority-event-03"
    },
    {
      "question": "P(A)=0.55, P(B)=0.40 and P(A∪B)=0.75. Let I_A and I_B be the indicator variables. What is Cov(I_A,I_B)?",
      "options": [
        "−0.02",
        "0.20",
        "0.22",
        "0.55"
      ],
      "answer": 0,
      "explanation": "First recover the intersection: P(A∩B)=P(A)+P(B)−P(A∪B)=0.55+0.40−0.75=0.20. Since E[I_A]=P(A) and E[I_B]=P(B), Cov(I_A,I_B)=E[I_AI_B]−E[I_A]E[I_B]=P(A∩B)−P(A)P(B)=0.20−(0.55)(0.40)=−0.02. The negative covariance shows that these indicator variables are negatively correlated; in particular, A and B are not independent. Why the other options are wrong: (B) This is the intersection probability, not the covariance. (C) This is the product of the marginal probabilities. (D) This is P(A), not a joint-dependence measure.",
      "difficulty": "medium",
      "source": "priority-event-04"
    },
    {
      "question": "Let I_A and I_B be indicator variables. For each outcome, what does I_A+I_B count?",
      "options": [
        "Whether at least one of A or B occurs.",
        "The number of events among A and B that occur: 0, 1 or 2.",
        "Whether exactly one of A and B occurs.",
        "The probability of A∩B."
      ],
      "answer": 1,
      "explanation": "Each indicator is 1 when its event occurs and 0 otherwise. Their sum counts how many of the two events occur. It equals 2 on A∩B, 1 on the symmetric difference and 0 outside A∪B. Why the other options are wrong: (A) It is false when both events occur, because the sum is then 2. (C) It is 1 when exactly one occurs, but also 0 or 2 in the other cases. (D) The sum is a random count, not a probability.",
      "difficulty": "medium",
      "source": "priority-event-05"
    },
    {
      "question": "Twenty components each fail with probability 0.02. Their failures may be dependent. What is the strongest general upper bound on the probability that at least one fails?",
      "options": [
        "0.02",
        "0.20",
        "0.40",
        "1−0.98²⁰"
      ],
      "answer": 2,
      "explanation": "The union bound gives P(any failure)≤ΣP(failure_i)=20(0.02)=0.40. Without dependence information, the exact independence expression 1−0.98²⁰ is not justified. The bound is capped by 1, and 0.40 is the useful guaranteed bound. Why the other options are wrong: (A) The bound must account for failures of any of the 20 components. (B) It is too small: the union bound is 20×0.02=0.40. (D) This exact formula requires independence, which the question explicitly withholds.",
      "difficulty": "hard",
      "source": "priority-event-06"
    }
  ],
  "exhaustive-partitions": [
    {
      "question": "A₁, A₂, A₃ partition Ω with probabilities 0.2, 0.5, 0.3. For an event B, P(B ∩ Aᵢ) = 0.1, 0.25, 0.15 respectively. Then P(B) =",
      "options": [
        "0.3",
        "0.5",
        "1.0",
        "0.25"
      ],
      "answer": 1,
      "explanation": "Answer (B). P(B) = Σᵢ P(B ∩ Aᵢ) = 0.1 + 0.25 + 0.15 = 0.5 (decomposition along a partition). Why the others are wrong: (A) No such combination; it is neither a sum nor a weighted average of the given numbers. (C) This is Σᵢ P(Aᵢ), the probability of Ω. (D) Uses only the middle piece; B meets all three parts of the partition.",
      "difficulty": "easy",
      "source": "E53"
    },
    {
      "question": "A₁, A₂, A₃ partition Ω with P(A₁) = 0.2 and P(A₂) = 0.5. Then P(A₃) =",
      "options": [
        "0.7",
        "0.1",
        "0.3",
        "0.2"
      ],
      "answer": 2,
      "explanation": "Answer (C). Probabilities of a partition add to 1: 1 − 0.2 − 0.5 = 0.3. Why the others are wrong: (A) This is P(A₁) + P(A₂), not P(A₃). (B) Comes from 0.2 × 0.5; products play no role here. (D) Assumes A₃ has the same probability as A₁ with no justification.",
      "difficulty": "easy",
      "source": "E52"
    },
    {
      "question": "A fair die is rolled. Which collection of events is a partition of the sample space?",
      "options": [
        "{1, 2, 3}, {3, 4, 5}, {6}",
        "{1, 2}, {3, 4}, {5}",
        "{1, 2}, {3, 4}, {5, 6}",
        "{even}, {odd}, {prime}"
      ],
      "answer": 2,
      "explanation": "Answer (C). A partition is a collection of disjoint events whose union is the whole sample space. {1, 2}, {3, 4}, {5, 6} are disjoint and together contain all six outcomes. Why the others are wrong: (A) The first two events both contain 3, so they are not disjoint. (B) The outcome 6 is in none of the events, so the events are not exhaustive. (D) “Prime” overlaps both “even” (the outcome 2) and “odd” (the outcomes 3 and 5), so the events are not disjoint.",
      "difficulty": "easy",
      "source": "new-X02"
    },
    {
      "question": "B₁, B₂, B₃ partition the sample space with probabilities 0.5, 0.3, 0.2. Also P(A | B₁) = 0.2, P(A | B₂) = 0.5 and P(A | B₃) = 0.9. What is P(A)?",
      "options": [
        "0.53",
        "0.43",
        "0.90",
        "0.20"
      ],
      "answer": 1,
      "explanation": "Answer (B). P(A) = 0.5(0.2) + 0.3(0.5) + 0.2(0.9) = 0.10 + 0.15 + 0.18 = 0.43. Why the others are wrong: (A) Averages the three conditional probabilities equally. They must be weighted by the probabilities of B₁, B₂, B₃. (C) This is the largest conditional probability, which would apply only if B₃ were certain. (D) This is P(A | B₁) alone.",
      "difficulty": "medium",
      "source": "new-X01"
    },
    {
      "question": "A fair die is rolled. If it shows 1 or 2, a ball is drawn from urn A (3 red and 1 blue). Otherwise a ball is drawn from urn B (1 red and 3 blue). What is the probability that the ball is red?",
      "options": [
        "1/2",
        "5/12",
        "3/4",
        "1/4"
      ],
      "answer": 1,
      "explanation": "Answer (B). P(red) = P(A)P(red | A) + P(B)P(red | B) = (1/3)(3/4) + (2/3)(1/4) = 1/4 + 1/6 = 5/12. Why the others are wrong: (A) Assumes equal chances of red and blue. Urn B is chosen twice as often and has few red balls. (C) This is P(red | urn A). Urn B is used two times in three. (D) This is P(red | urn B). Urn A is used one time in three.",
      "difficulty": "medium",
      "source": "new-X03"
    },
    {
      "question": "A population is divided into three disjoint groups with probabilities 0.2, 0.3 and 0.5. The probability of outcome E within the groups is 0.1, 0.4 and 0.8 respectively. What is P(E)?",
      "options": [
        "0.43",
        "0.54",
        "0.60",
        "0.80"
      ],
      "answer": 1,
      "explanation": "Use the partition and total probability: 0.2(0.1)+0.3(0.4)+0.5(0.8)=0.02+0.12+0.40=0.54. Each conditional rate must be weighted by the size/probability of its group. Why the other options are wrong: (A) This is an arithmetic error in the weighted sum. (C) This omits the group weights and conditional rates. (D) This uses only the largest conditional probability, as if its group had probability one.",
      "difficulty": "medium",
      "source": "priority-part-01"
    },
    {
      "question": "A factory has three production lines that account for 100% of output. Defect rates are 1%, 2% and 5%; the output shares are 60%, 30% and 10%. An item is defective. Which line is most likely to have produced it?",
      "options": [
        "Line 1 only",
        "Line 2 only",
        "Line 3 only",
        "Lines 1 and 2 tie"
      ],
      "answer": 3,
      "explanation": "The joint probabilities of being defective and coming from each line are 0.60(0.01)=0.006, 0.30(0.02)=0.006 and 0.10(0.05)=0.005. Normalising by their sum 0.017 gives posterior probabilities 6/17, 6/17 and 5/17. Lines 1 and 2 tie for the highest probability. Why the other options are wrong: (A) The posterior probability for line 1 is 6/17, tied with line 2 rather than uniquely largest. (B) Line 2 also has posterior 6/17, so it is not the unique most likely line. (C) Line 3 has posterior 5/17, which is smaller than 6/17.",
      "difficulty": "hard",
      "source": "priority-part-02"
    },
    {
      "question": "A fair die is rolled. Let A₁={1,2}, A₂={3,4}, A₃={5,6}. Which additional fact is needed before these events can be used as a partition for total probability?",
      "options": [
        "Nothing: they are already pairwise disjoint and their union is Ω.",
        "Each event must have probability 1/3.",
        "The events must be independent.",
        "Each event must contain an odd number."
      ],
      "answer": 0,
      "explanation": "The three sets are pairwise disjoint and their union is {1,2,3,4,5,6}, so they already form a partition. Equal probabilities and independence are not requirements for a partition. Why the other options are wrong: (B) Equal cell probabilities are not part of the definition of a partition. (C) Disjointness and exhaustiveness do not require independence. (D) The sizes of the sets are irrelevant to whether they partition the sample space.",
      "difficulty": "easy",
      "source": "priority-part-03"
    },
    {
      "question": "A test result E has P(E|A₁)=0.2 and P(E|A₂)=0.8. The events A₁,A₂ partition the population, and P(A₁)=0.7. A colleague uses 0.2+0.8 as P(E). What is the correct diagnosis?",
      "options": [
        "The colleague forgot to weight each conditional probability by its group probability.",
        "The colleague should multiply 0.2 by 0.8.",
        "The result is correct because the groups are exhaustive.",
        "The result is correct only if A₁ and A₂ are independent."
      ],
      "answer": 0,
      "explanation": "Since P(A₂)=0.3, total probability gives P(E)=0.7(0.2)+0.3(0.8)=0.38. Conditional probabilities from different groups cannot simply be added; they must be weighted by the partition probabilities. Why the other options are wrong: (B) Multiplying the two conditional probabilities has no basis in the partition formula. (C) Exhaustiveness means the probabilities must be weighted and summed, not simply added. (D) Independence is not required for the law of total probability.",
      "difficulty": "medium",
      "source": "priority-part-04"
    },
    {
      "question": "A random variable X takes values 0, 1 or 2. Define A₀={X=0}, A₁={X=1}, A₂={X=2}. What property makes these events a useful partition?",
      "options": [
        "They are pairwise disjoint and their union is the whole sample space.",
        "They all have equal probability.",
        "They are independent by definition.",
        "Each event must contain exactly one outcome."
      ],
      "answer": 0,
      "explanation": "Every outcome produces exactly one of the three values, so it belongs to exactly one of A₀,A₁,A₂. That makes the events disjoint and exhaustive, regardless of their probabilities or how many underlying outcomes each contains. Why the other options are wrong: (B) The values need not have equal probabilities. (C) The events are generally not independent; they are disjoint. (D) Each event can contain many underlying outcomes, or none if a value is impossible.",
      "difficulty": "medium",
      "source": "priority-part-05"
    },
    {
      "question": "A company divides orders into domestic and international orders. 70% are domestic. Late delivery occurs for 4% of domestic orders and 10% of international orders. If an order is late, what is the probability it was international?",
      "options": [
        "0.10",
        "0.30",
        "15/29",
        "5/7"
      ],
      "answer": 2,
      "explanation": "P(late)=0.7(0.04)+0.3(0.10)=0.058. The joint probability of international and late is 0.3(0.10)=0.03. Bayes' rule gives 0.03/0.058=15/29. Why the other options are wrong: (A) This is the prior probability of being late conditional on international origin, not the posterior probability of international origin given lateness. (B) This is the prior international share, ignoring the evidence of lateness. (D) This does not use the supplied domestic and international rates or the correct normalisation.",
      "difficulty": "hard",
      "source": "priority-part-06"
    },
    {
      "question": "Events A₁,A₂,A₃ are pairwise disjoint, but P(A₁∪A₂∪A₃)=0.92. What does this tell you about using them as a partition of Ω?",
      "options": [
        "They are a partition because they are disjoint.",
        "They are not exhaustive; the omitted region has probability 0.08.",
        "They cannot be disjoint because their union is below 1.",
        "One event must have negative probability."
      ],
      "answer": 1,
      "explanation": "A partition must be both pairwise disjoint and exhaustive. The union has probability 0.92, leaving a complement of probability 0.08 outside all three events. Add that complement as another partition cell if needed. Why the other options are wrong: (A) Disjointness alone is not enough; a partition must also cover the whole sample space. (C) Disjoint sets can have a union of probability below one. (D) No negative probability is needed; the missing 0.08 belongs to the complement.",
      "difficulty": "medium",
      "source": "priority-part-07"
    }
  ],
  "geometric-probability": [
    {
      "question": "(X, Y ) is uniform on the unit square. P(X + Y < 1) =",
      "options": [
        "1/4",
        "1/2",
        "1",
        "3/4"
      ],
      "answer": 1,
      "explanation": "Answer (B). The region below the diagonal is a triangle with area 1/2. Why the others are wrong: (A) 1/4 is the area of the small square [0, 1/2]²; it is unrelated to this region. (C) Would require every point to lie below the diagonal. (D) The diagonal x + y = 1 splits the square into two equal triangles, so the region is exactly half, not three quarters.",
      "difficulty": "easy",
      "source": "E81"
    },
    {
      "question": "A dart lands uniformly on a disc of radius 2. P(it lands within distance 1 of the centre) =",
      "options": [
        "1/2",
        "1/8",
        "1/3",
        "1/4"
      ],
      "answer": 3,
      "explanation": "Answer (D). Probability is the ratio of areas: π·1²/(π·2²) = 1/4. Why the others are wrong: (A) Compares radii (1/2) instead of areas. (B) Cubing the ratio of radii is not meaningful in two dimensions. (C) No ratio of areas or lengths gives 1/3.",
      "difficulty": "easy",
      "source": "E82"
    },
    {
      "question": "U is uniform on [0, 1]. P(0.2 < U < 0.7) =",
      "options": [
        "0.7",
        "0.2",
        "0.9",
        "0.5"
      ],
      "answer": 3,
      "explanation": "Answer (D). The probability is the length of the interval: 0.7 − 0.2 = 0.5. Why the others are wrong: (A) This is P(U < 0.7). (B) This is P(U < 0.2). (C) Adds the endpoints instead of subtracting.",
      "difficulty": "easy",
      "source": "E78"
    },
    {
      "question": "A point is chosen uniformly in the unit square. P(it is within distance 1/4 of at least one side) =",
      "options": [
        "1/4",
        "3/4",
        "1/2",
        "7/16"
      ],
      "answer": 1,
      "explanation": "Answer (B). Complement: the point is farther than 1/4 from all sides, i.e. in the inner square [1/4, 3/4]² of area 1/4. So 1 − 1/4 = 3/4. Why the others are wrong: (A) This is the area of the inner square (the complement), not of the boundary strip. (C) Would correspond to a strip of width 1/2; the inner square has side 1/2, not area 1/2. (D) This is P(|X − Y| < 1/4) = 1 − (3/4)², a different event.",
      "difficulty": "medium",
      "source": "M9"
    },
    {
      "question": "X, Y are uniform on [0, 1]². P(X + Y > 1.5) =",
      "options": [
        "1/4",
        "1/2",
        "3/8",
        "1/8"
      ],
      "answer": 3,
      "explanation": "Answer (D). The region is a right triangle in the corner (1,1) with legs 1/2: area 1/2 · 1/2 · 1/2 = 1/8. Why the others are wrong: (A) This is the area of a square with side 1/2, not of the triangle cut off. (B) This is P(X + Y > 1). (C) No region of the square of this shape has area 3/8.",
      "difficulty": "medium",
      "source": "M10"
    },
    {
      "question": "A stick of length 1 is broken at a uniformly random point. P(the shorter piece is shorter than 1/4 ) =",
      "options": [
        "1/2",
        "1/4",
        "1/3",
        "3/4"
      ],
      "answer": 0,
      "explanation": "Answer (A). The break point U satisfies min(U,1 − U) < 1/4 iff U < 1/4 or U > 3/4: probability 1/4 + 1/4 = 1/2. Why the others are wrong: (B) Counts only one end of the stick. (C) No region has length 1/3 here. (D) Has no derivation; the complement (shorter piece ≥ 1/4) has probability 1/2, not 1/4.",
      "difficulty": "medium",
      "source": "M11"
    },
    {
      "question": "A stick is broken at two independent uniformly random points. The probability that the three pieces can form a triangle is",
      "options": [
        "1/2",
        "1/4",
        "1/3",
        "1/8"
      ],
      "answer": 1,
      "explanation": "Answer (B). A triangle forms iff every piece is shorter than 1/2. The complement is the union of three disjoint events each of probability 1/4 (some piece ≥ 1/2), so P = 1 − 3/4 = 1/4. Why the others are wrong: (A) Too large: three disjoint bad events of probability 1/4 each make the triangle fail with probability 3/4. (C) No derivation gives 1/3; the three bad events have total probability 3/4, leaving 1/4. (D) Too small; it would need the three bad events to cover 7/8.",
      "difficulty": "medium",
      "source": "M12"
    },
    {
      "question": "A chord of the unit circle is chosen so that its midpoint is uniform in the disc. P(chord longer than √3) =",
      "options": [
        "1/4",
        "1/3",
        "1/2",
        "1/6"
      ],
      "answer": 0,
      "explanation": "Answer (A). The chord is longer than √3 iff its midpoint is within distance 1/2 of the centre: area ratio (π/4)/π = 1/4. Why the others are wrong: (B) This is the answer for the “two random endpoints” model. (C) This is the answer for the “random distance along a radius” model. (D) No standard model gives 1/6.",
      "difficulty": "medium",
      "source": "M21"
    },
    {
      "question": "Two numbers X and Y are chosen independently and uniformly from [0, 1]. What is P(|X − Y| < 1/4)?",
      "options": [
        "1/4",
        "7/16",
        "1/2",
        "9/16"
      ],
      "answer": 1,
      "explanation": "Answer (B). The event |X − Y| ≥ 1/4 is two right triangles in the corners, each with legs 3/4, so each has area (3/4)²/2 = 9/32. Together 9/16. So P(|X − Y| < 1/4) = 1 − 9/16 = 7/16. Why the others are wrong: (A) Reads 1/4 as the answer directly. The region |X − Y| < 1/4 is a diagonal band whose area is not its width. (C) Takes the band as a strip of total width 1/2 across the whole square, forgetting that it is cut off at the corners. (D) This is P(|X − Y| ≥ 1/4), the probability of the opposite event.",
      "difficulty": "medium",
      "source": "new-N30"
    },
    {
      "question": "Why can Bertrand’s chord problem produce different probabilities for the same geometric property?",
      "options": [
        "Different procedures induce different probability measures on chords",
        "Circle area is not well-defined",
        "The chord length is random only in discrete models",
        "All uniform distributions on a circle are identical"
      ],
      "answer": 0,
      "explanation": "Answer (A). Uniform endpoints, uniform radial distance and uniform midpoint-by-area are different random experiments and therefore induce different distributions on chords. Why the others are wrong: (B) The area of a circle is perfectly well defined. The ambiguity is in what “a random chord” means. (C) A chord’s length is random in every model. The issue is not discreteness but how the randomness is specified. (D) Uniform endpoints, uniform radial distance and uniform midpoints in the disc give different chord distributions, so this statement is false.",
      "difficulty": "hard",
      "source": "legacy-163"
    },
    {
      "question": "A needle of length 1 is dropped at random onto a floor ruled with parallel lines 2 units apart. What is the probability that the needle crosses a line?",
      "options": [
        "0.318",
        "0.500",
        "0.637",
        "0.159"
      ],
      "answer": 0,
      "explanation": "Answer (A). Let x be the distance from the needle’s centre to the nearest line (uniform on [0, d/2]) and θ its angle with the lines (uniform on [0, π/2]). It crosses when x < (ℓ/2) sin θ. The probability is the average of (ℓ/2) sin θ over a width d/2, which is 2ℓ/(πd). With ℓ = 1 and d = 2 this is 1/π ≈ 0.318. Why the others are wrong: (B) This is ℓ/d. It ignores that the needle usually lies at a slant, which makes its shadow across the lines shorter than ℓ. (C) This is 2ℓ/π and leaves out the division by the spacing d = 2. (D) Halves the correct value. The probability is 2ℓ/(πd), and 1/(2π) drops the factor 2.",
      "difficulty": "hard",
      "source": "new-F01"
    },
    {
      "question": "Three points are chosen independently and uniformly at random on a circle. What is the probability that the triangle they form contains the centre of the circle?",
      "options": [
        "1/8",
        "1/2",
        "3/4",
        "1/4"
      ],
      "answer": 3,
      "explanation": "Answer (D). The triangle misses the centre exactly when all three points lie in some semicircle. For 3 points that has probability 3/2² = 3/4 (each point can be the first of the semicircle, with the other two within the next half circle: (1/2)² each). So the triangle contains the centre with probability 1 − 3/4 = 1/4. Why the others are wrong: (A) Takes (1/2)³, as if each point had to fall on one fixed side. (B) Assumes the centre is as likely to be inside as outside. (C) This is the probability that all three points lie in a semicircle, which is exactly when the triangle does NOT contain the centre.",
      "difficulty": "hard",
      "source": "new-F09"
    },
    {
      "question": "Five points are chosen independently and uniformly at random on a circle. What is the probability that all five lie on some semicircle?",
      "options": [
        "1/16",
        "1/2",
        "5/16",
        "3/4"
      ],
      "answer": 2,
      "explanation": "Answer (C). For each point, the event “the other 4 points all lie within the half circle going clockwise from this point” has probability (1/2)⁴ = 1/16. These five events cannot happen together (with probability 1), so they add: P = 5/16. In general n points give n/2^(n−1). Why the others are wrong: (A) This is the probability that the other four points all lie in the semicircle clockwise from one particular point. Any of the five points could play that role. (B) This is the answer for four points (4/2³). (D) This is the answer for three points (3/2²).",
      "difficulty": "hard",
      "source": "new-K32"
    }
  ],
  "multinomials": [
    {
      "question": "In how many ways can 8 people be split into three labelled teams (Red, Blue, Green) of sizes 3, 3 and 2?",
      "options": [
        "280",
        "40320",
        "3360",
        "560"
      ],
      "answer": 3,
      "explanation": "Answer (D). The multinomial coefficient is 8!/(3! 3! 2!) = 40,320/(6 × 6 × 2) = 560. Why the others are wrong: (A) Divides by 2 for the two teams of size 3, as if their labels did not matter. The teams are labelled. (B) This is 8!, the number of orderings of the people. Order within a team does not matter. (C) Uses 8!/(3! 2!) = 3,360, dividing for only one of the teams of size 3.",
      "difficulty": "easy",
      "source": "new-U01"
    },
    {
      "question": "How many distinct 10-letter strings can be made from 2 letters A, 3 letters B and 5 letters C?",
      "options": [
        "3628800",
        "302400",
        "30240",
        "2520"
      ],
      "answer": 3,
      "explanation": "Answer (D). The count is 10!/(2! 3! 5!) = 3,628,800/(2 × 6 × 120) = 2,520. Equivalently C(10, 2) × C(8, 3) = 45 × 56 = 2,520. Why the others are wrong: (A) This is 10!, as if all the letters were different. (B) Divides by 2! and 3! for the As and Bs but forgets that the five Cs are identical too (another 5!). (C) Divides only by 5! for the repeated Cs. The As and Bs repeat too.",
      "difficulty": "easy",
      "source": "new-U03"
    },
    {
      "question": "How many distinct arrangements are there of the letters of MISSISSIPPI (M once, I four times, S four times, P twice)?",
      "options": [
        "39916800",
        "34650",
        "69300",
        "11550"
      ],
      "answer": 1,
      "explanation": "Answer (B). 11!/(4! 4! 2!) = 39,916,800/(24 × 24 × 2) = 34,650. Why the others are wrong: (A) This is 11!, treating all letters as different. (C) Divides by 4! for the I’s and 4! for the S’s, but not by 2! for the P’s. (D) Chooses places for I and S but leaves out the final choice of places for the P’s among the 3 remaining places (C(3, 2) = 3).",
      "difficulty": "easy",
      "source": "new-W07"
    },
    {
      "question": "The letters of BOOK are arranged in a uniformly random way among the distinct arrangements. P(the first letter is O) =",
      "options": [
        "1/4",
        "1/3",
        "3/4",
        "1/2"
      ],
      "answer": 3,
      "explanation": "Answer (D). There are (4!)/(2!) = 12 distinct arrangements; those starting with O: arrangements of {B,O,K}, 3! = 6. So 6/12 = 1/2. (Labelled letters: 2 of 4 letters are O.) Why the others are wrong: (A) Counts only one of the two O’s. (B) Treats the three distinct letters B,O,K as equally likely first letters; O is twice as likely because it appears twice. (C) No count supports 9 favourable arrangements.",
      "difficulty": "medium",
      "source": "M25"
    },
    {
      "question": "A fair die is rolled 6 times. What is the probability that each face appears exactly once?",
      "options": [
        "0.0000",
        "0.0154",
        "0.1667",
        "0.0001"
      ],
      "answer": 1,
      "explanation": "Answer (B). Any order of the six faces works: 6! = 720 sequences out of 6⁶ = 46,656. So P = 720/46,656 ≈ 0.0154. Why the others are wrong: (A) This is the probability of one particular sequence, such as 1, 2, 3, 4, 5, 6 in that order. (C) This is the probability of a specific face on one roll. (D) Counts 6 arrangements instead of 6! = 720.",
      "difficulty": "medium",
      "source": "new-U02"
    },
    {
      "question": "A fair die is rolled 12 times. Let N₁ and N₂ be the numbers of 1s and 2s. What is Cov(N₁,N₂)?",
      "options": [
        "−1/3",
        "−2/3",
        "0",
        "1/3"
      ],
      "answer": 0,
      "explanation": "Write N₁=Σᵢ Iᵢ and N₂=Σᵢ Jᵢ, where Iᵢ and Jᵢ indicate whether roll i is 1 or 2. Different rolls are independent, so only same-roll covariances contribute. For one roll, E[IᵢJᵢ]=0 and E[Iᵢ]E[Jᵢ]=(1/6)², hence Cov(Iᵢ,Jᵢ)=−1/36. Summing over 12 rolls gives Cov(N₁,N₂)=−12/36=−1/3. The negative covariance reflects competition between categories in a fixed number of trials. Why the other options are wrong: (B) Doubles the magnitude by using 24 rather than 12 trials. (C) Would incorrectly treat the two category counts as independent. (D) Gets the sign wrong; increasing one category's count leaves fewer trials available for the other.",
      "difficulty": "hard",
      "source": "new-W06"
    },
    {
      "question": "A fair die is rolled 6 times. What is the probability of exactly two 1s, exactly two 2s, and exactly two rolls showing 3, 4, 5 or 6?",
      "options": [
        "0.0019",
        "0.0003",
        "0.0309",
        "0.1852"
      ],
      "answer": 2,
      "explanation": "Answer (C). The multinomial coefficient is 6!/(2! 2! 2!) = 90. The three categories have probabilities 1/6, 1/6 and 4/6. So P = 90 × (1/6)² × (1/6)² × (4/6)² = 1,440/46,656 ≈ 0.0309. Why the others are wrong: (A) Gives the group {3, 4, 5, 6} probability 1/6 instead of 4/6. (B) Leaves out the multinomial coefficient 6!/(2! 2! 2!) = 90 for the order of the results. (D) Treats it as a one-face binomial. All three categories have to be counted.",
      "difficulty": "medium",
      "source": "new-W08"
    },
    {
      "question": "For n IID categorical trials, let N_a and N_b count two distinct categories with probabilities p_a and p_b. Which identity holds for their covariance?",
      "options": ["−n p_a p_b", "−p_a p_b", "n p_a p_b", "0"],
      "answer": 0,
      "explanation": "Write N_a=Σᵣ Iᵣ and N_b=Σᵣ Jᵣ, where Iᵣ and Jᵣ mark categories a and b on trial r. For the same trial, IᵣJᵣ=0, so Cov(Iᵣ,Jᵣ)=0−p_ap_b=−p_ap_b. Indicators from different trials are independent, so their cross-covariances vanish. Summing the n same-trial terms gives Cov(N_a,N_b)=−n p_a p_b. The negative sign expresses competition between distinct categories in a fixed number of trials. The identity assumes independent trials with the same category probabilities.",
      "difficulty": "hard",
      "source": "new-MULT-PROOF-01"
    },
    {
      "question": "An execution system records each of 12 independent orders as a maker fill, a taker fill, or no fill, with probabilities 0.20, 0.30, and 0.50. Given that exactly 5 orders were filled, what is the probability that exactly 3 were maker fills and 2 were taker fills?",
      "options": ["0.2304", "0.3456", "0.1200", "0.4608"],
      "answer": 0,
      "explanation": "Condition on an order being filled. Its conditional probability of being a maker fill is 0.20/(0.20+0.30)=0.4, and of being a taker fill is 0.6. Given that five orders were filled, their maker/taker labels therefore have a Binomial(5,0.4) count. The required probability is C(5,3)(0.4)^3(0.6)^2=10×0.064×0.36=0.2304. Conditioning on the total filled count removes the no-fill category; using 0.2 and 0.3 directly would fail to renormalise the two remaining categories.",
      "difficulty": "hard",
      "source": "new-MULT-APP-01"
    }
  ],
  "mutually-exclusive": [
    {
      "question": "A, B are mutually exclusive, P(A) = 0.5, P(B) = 0.4. P(neither occurs) =",
      "options": [
        "0.2",
        "0.1",
        "0.9",
        "0.6"
      ],
      "answer": 1,
      "explanation": "Answer (B). P(A ∪ B) = 0.9 (disjoint), so P(neither) = 1 − 0.9 = 0.1. Why the others are wrong: (A) 0.5 × 0.4; products are for independent events and not relevant here. (C) This is P(at least one), not “neither”. (D) This is 1 − P(B) = P(Bᶜ), forgetting about A.",
      "difficulty": "easy",
      "source": "E31"
    },
    {
      "question": "A and B are mutually exclusive events with P(A) = 0.3 and P(B) = 0.4. What is P(A | B)?",
      "options": [
        "0.30",
        "0.00",
        "0.75",
        "0.40"
      ],
      "answer": 1,
      "explanation": "Answer (B). If B occurs, A cannot occur, since they are mutually exclusive. So P(A | B) = P(A ∩ B)/P(B) = 0/0.4 = 0. Why the others are wrong: (A) This is P(A), the answer if A and B were independent. Exclusive events with positive probabilities are never independent. (C) This is P(A)/P(B). It does not use the fact that A and B cannot both occur. (D) This is P(B), not a conditional probability of A.",
      "difficulty": "easy",
      "source": "new-ME1"
    },
    {
      "question": "P(A) = 0.5, P(B) = 0.3 and P(A ∪ B) = 0.8. Which statement is correct?",
      "options": [
        "A and B are independent but not mutually exclusive",
        "A and B are both mutually exclusive and independent",
        "A and B are neither mutually exclusive nor independent",
        "A and B are mutually exclusive but not independent"
      ],
      "answer": 3,
      "explanation": "Answer (D). P(A ∩ B) = P(A) + P(B) − P(A ∪ B) = 0.5 + 0.3 − 0.8 = 0, so A and B cannot both occur. Independence would need P(A ∩ B) = 0.5 × 0.3 = 0.15. Why the others are wrong: (A) P(A ∩ B) = 0.5 + 0.3 − 0.8 = 0, not 0.5 × 0.3 = 0.15, so they are not independent. (B) Exclusive events with positive probabilities cannot be independent, because P(A ∩ B) = 0 ≠ P(A)P(B). (C) P(A ∩ B) = 0, so they are mutually exclusive.",
      "difficulty": "easy",
      "source": "new-ME3"
    },
    {
      "question": "Consider three events A, B, C. (I) If they are pairwise disjoint then A∩B∩C = ∅. (II) If A∩B∩C = ∅ then they are pairwise disjoint. (III) If they are pairwise disjoint then P(A ∪ B ∪ C) = P(A) + P(B) + P(C). Which statements are true?",
      "options": [
        "II only",
        "I and II only",
        "II and III only",
        "I and III only"
      ],
      "answer": 3,
      "explanation": "Answer (D). (I) pairwise disjoint implies even A ∩ B = ∅, so the triple intersection is empty. (III) is finite additivity. (II) is false: {1,2},{2,3},{1,3} have empty triple intersection but pairwise overlap. Why the others are wrong: (A) Statement (II) is false, and (I), (III) are true. (B) (II) is false; (III) is true. (C) (II) is false; (I) is true.",
      "difficulty": "medium",
      "source": "M4"
    },
    {
      "question": "Events A and B are disjoint, with P(A)=0.4 and P(B)=0.3. A colleague says they are independent. What is the decisive objection?",
      "options": [
        "Disjoint events are always independent.",
        "P(A∩B)=0, but P(A)P(B)=0.12, so independence fails.",
        "Independence requires P(A)=P(B).",
        "The union has probability greater than 1."
      ],
      "answer": 1,
      "explanation": "Disjointness gives P(A∩B)=0. Independence would require P(A∩B)=P(A)P(B)=0.12. Since both events have positive probability, they cannot be independent. Why the other options are wrong: (A) Disjoint positive-probability events are dependent, not independent. (C) Independence does not require equal marginal probabilities. (D) Their union probability is 0.7, so it does not exceed one.",
      "difficulty": "medium",
      "source": "priority-me-01"
    },
    {
      "question": "P(A)=0.4, P(B)=0.5 and P(A∪B)=0.7. Which relationship is forced?",
      "options": [
        "A and B are disjoint but dependent.",
        "A and B are independent but not disjoint.",
        "A and B are both disjoint and independent.",
        "The supplied probabilities are impossible."
      ],
      "answer": 1,
      "explanation": "Inclusion–exclusion gives P(A∩B)=0.4+0.5−0.7=0.2. This equals P(A)P(B)=0.2, so the events are independent. The intersection is positive, so they are not disjoint. Why the other options are wrong: (A) The intersection is 0.2, so the events are not disjoint. (C) Since the intersection is positive, they are not disjoint; positive-probability disjoint events cannot be independent. (D) The intersection value 0.2 is feasible and exactly equals the product of the marginals.",
      "difficulty": "medium",
      "source": "priority-me-02"
    },
    {
      "question": "A, B and C are pairwise disjoint, with probabilities 0.2, 0.3 and 0.4. A report says the probability that none occurs is 0.2. What is the smallest correction?",
      "options": [
        "Change P(A) to 0.3.",
        "Change P(C) to 0.5.",
        "Change the probability that none occurs to 0.1.",
        "No correction is needed."
      ],
      "answer": 2,
      "explanation": "Pairwise disjointness makes the union probability 0.2+0.3+0.4=0.9. Its complement therefore has probability 0.1. The reported 0.2 is inconsistent with the partition of outcomes into A, B, C and none. Why the other options are wrong: (A) Changing P(A) to 0.3 makes the union probability 1, forcing the probability that none occurs to be 0, not 0.2. (B) Changing P(C) to 0.5 also makes the union probability 1 and the complement 0. (D) The current values already force the complement to be 0.1, so no correction is needed to the three event probabilities.",
      "difficulty": "medium",
      "source": "priority-me-03"
    },
    {
      "question": "P(A)=0.25 and P(B)=0.50, and A and B are mutually exclusive. Given that at least one occurs, what is P(A)?",
      "options": [
        "1/4",
        "1/3",
        "1/2",
        "2/3"
      ],
      "answer": 1,
      "explanation": "The conditioning event is A∪B, whose probability is 0.25+0.50=0.75. Thus P(A|A∪B)=0.25/0.75=1/3. The denominator is the probability of either event occurring. Why the other options are wrong: (A) This is the unconditional probability P(A), not the probability after conditioning on A∪B. (C) This ignores the relative probabilities of A and B. (D) This is P(B|A∪B), the conditional probability of the other disjoint event.",
      "difficulty": "medium",
      "source": "priority-me-04"
    },
    {
      "question": "Three events satisfy A∩B=∅ and A∩C=∅, but P(B∩C)=0.15. Which statement is valid?",
      "options": [
        "All three events are pairwise disjoint.",
        "The triple intersection is empty, but B and C can occur together.",
        "B and C must be independent.",
        "A∪B∪C has probability P(A)+P(B)+P(C)."
      ],
      "answer": 1,
      "explanation": "The first two conditions rule out A occurring with either B or C. They say nothing that makes B and C disjoint. Since P(B∩C)=0.15, the three events are not pairwise disjoint and their union cannot be computed by simply adding all three probabilities. Why the other options are wrong: (A) B and C overlap with positive probability, so the three events are not pairwise disjoint. (C) A positive intersection does not imply independence; independence would require P(B∩C)=P(B)P(C). (D) The union formula needs a subtraction for the B∩C overlap.",
      "difficulty": "hard",
      "source": "priority-me-05"
    },
    {
      "question": "On the uniform sample space Ω={1,2,3,4}, let A={1,2}, B={2,3} and C={1,3}. What is P(A∪B∪C)?",
      "options": [
        "1/2",
        "3/4",
        "1",
        "5/8"
      ],
      "answer": 1,
      "explanation": "Each event has probability 1/2, each pairwise intersection is a singleton with probability 1/4, and the triple intersection is empty. Three-event inclusion–exclusion gives P(A∪B∪C)=3(1/2)−3(1/4)+0=3/4. Equivalently, the union is {1,2,3}. Why the other options are wrong: (A) This is the probability of any one event, not their union. (C) Outcome 4 lies outside the union, so the union is not Ω. (D) No inclusion–exclusion count gives 5/8.",
      "difficulty": "hard",
      "source": "priority-me-06"
    },
    {
      "question": "A and B are mutually exclusive and P(A)>0. Which conclusion follows without knowing P(B)?",
      "options": [
        "P(B|A)=0.",
        "P(A|B)=0 even if P(B)=0.",
        "A and B are independent.",
        "P(A∪B)=1."
      ],
      "answer": 0,
      "explanation": "Because A∩B=∅, P(B|A)=P(A∩B)/P(A)=0. The reverse conditional is only defined when P(B)>0, and mutual exclusivity with positive probabilities rules out independence. Why the other options are wrong: (B) P(A|B) is undefined when P(B)=0; if P(B)>0 it is zero. (C) Since P(A)>0 and A,B are disjoint, their intersection probability is zero while P(A)P(B) is positive whenever P(B)>0. (D) Their union need not cover the sample space.",
      "difficulty": "medium",
      "source": "priority-me-07"
    },
    {
      "question": "Three mutually exclusive defect types A, B and C have probabilities 0.08, 0.05 and 0.02. An item may have none of these defects. What is the probability that an item has none of the listed defects?",
      "options": [
        "0.15",
        "0.85",
        "0.90",
        "0.99"
      ],
      "answer": 1,
      "explanation": "The three listed defect events are mutually exclusive, so P(A∪B∪C)=0.08+0.05+0.02=0.15. They are not exhaustive: an item may have none of them. The complement therefore has probability 1−0.15=0.85. Why the other options are wrong: (A) This is the probability of at least one listed defect, not no listed defect. (C) It adds an unsupported extra 0.05. (D) It subtracts only one listed category and ignores the other two.",
      "difficulty": "easy",
      "source": "priority-me-08"
    }
  ],
  "probability-counting": [
    {
      "question": "A fair die is rolled four times. The probability of at least one six is",
      "options": [
        "4/6",
        "(1/6)⁴",
        "1 − (1/6)⁴",
        "1 − (5/6)⁴"
      ],
      "answer": 3,
      "explanation": "Answer (D). Complement: no six has probability (5/6)⁴. Why the others are wrong: (A) Adds four probabilities of 1/6; overlaps are double-counted, and the formula would exceed 1 for 7 rolls. (B) This is P(four sixes). (C) This is P(not four sixes), not “at least one six”.",
      "difficulty": "easy",
      "source": "E40"
    },
    {
      "question": "Three fair dice are rolled. P(at least two show the same number) =",
      "options": [
        "1/2",
        "5/9",
        "4/9",
        "1/6"
      ],
      "answer": 2,
      "explanation": "Answer (C). Complement: all different, 120/216 = 5/9; so the answer is 1 − 5/9 = 4/9. Why the others are wrong: (A) No count gives 108 favourable outcomes. (B) This is P(all different). (D) This is the probability that two specific dice agree, which is smaller than the event “some two of the three agree”.",
      "difficulty": "medium",
      "source": "M22"
    },
    {
      "question": "Players A and B play fair independent games; A needs 1 more win and B needs 2. P(A wins the match) =",
      "options": [
        "1/2",
        "2/3",
        "3/4",
        "1/3"
      ],
      "answer": 2,
      "explanation": "Answer (C). Imagine two more games are played. B wins the match only if B wins both: probability 1/4. So A wins with probability 3/4. Why the others are wrong: (A) Ignores that A needs fewer wins; the players are not symmetric. (B) Splits in proportion 2 : 1 (needs); the correct method counts equally likely game sequences. (D) This would be the answer if A and B were reversed.",
      "difficulty": "medium",
      "source": "M26"
    },
    {
      "question": "A fair die is rolled n times. What is the smallest n for which P(at least one six) > 1/2 ?",
      "options": [
        "3",
        "5",
        "6",
        "4"
      ],
      "answer": 3,
      "explanation": "Answer (D). 1 − (5/6)³ ≈ 0.421 but 1 − (5/6)⁴ ≈ 0.518 > 1/2. Why the others are wrong: (A) n = 3 gives only 0.421. (B) n = 5 works but is not the smallest. (C) The expected number of sixes in 6 rolls is 1, but the probability of at least one is 0.665; the threshold is reached earlier.",
      "difficulty": "medium",
      "source": "M50"
    },
    {
      "question": "In game 1 you roll one die 4 times and win if at least one six appears. In game 2 you roll two dice 24 times and win if at least one double six appears. Which statement is correct?",
      "options": [
        "Game 2 is more likely to win: about 0.518 against 0.491",
        "Game 1 is more likely to win: about 0.518 against 0.491",
        "The two games are equally likely, because 4 × (1/6) = 24 × (1/36)",
        "Both games win exactly half the time, because each is a fair bet"
      ],
      "answer": 1,
      "explanation": "Answer (B). P(game 1) = 1 − (5/6)⁴ ≈ 0.5177. P(game 2) = 1 − (35/36)²⁴ ≈ 0.4914. Both games have expected count 2/3 of the winning event, but the chance of at least one depends on the whole distribution, not only the mean. Why the others are wrong: (A) The numbers are the right way round for game 1. Game 1 wins about 51.8% of the time and game 2 about 49.1%. (C) The expected numbers of sixes and double sixes are equal (2/3 each), but the probability of at least one is not the same as the expected count. (D) Neither game is exactly fair. The probabilities are 0.5177 and 0.4914.",
      "difficulty": "medium",
      "source": "new-F11"
    },
    {
      "question": "Two dice are rolled repeatedly until the total is either 6 or 7. What is the probability that the total 7 comes up first?",
      "options": [
        "1/6",
        "5/11",
        "1/2",
        "6/11"
      ],
      "answer": 3,
      "explanation": "Answer (D). Rolls with other totals do not matter. Of the rolls that stop the game, 6 of the 36 outcomes give a 7 and 5 give a 6, so P(7 first) = 6/(6 + 5) = 6/11. Why the others are wrong: (A) This is P(total = 7) on a single roll. Rolls with other totals are ignored. (B) This is the probability that 6 comes first. (C) Treats 6 and 7 as equally likely. A 7 can happen in 6 ways and a 6 in only 5.",
      "difficulty": "medium",
      "source": "new-F32"
    },
    {
      "question": "Three fair six-sided dice have faces A = {2, 2, 4, 4, 9, 9}, B = {1, 1, 6, 6, 8, 8} and C = {3, 3, 5, 5, 7, 7}. Each pair is rolled against each other and the higher number wins. Which statement is correct?",
      "options": [
        "A beats B, B beats C and C beats A, each with probability 5/9",
        "A beats B and B beats C, so A must also beat C",
        "All three dice are equally strong, since each has average face 5",
        "C beats B and B beats A, each with probability 5/9"
      ],
      "answer": 0,
      "explanation": "Answer (A). Count the 36 face pairs for each match-up. A beats B in 20 of 36 pairs (5/9). B beats C in 20 of 36. C beats A in 20 of 36. So the relation goes round in a circle, and each die has mean 5. Why the others are wrong: (B) “Beats” is not transitive for dice. Here the chain closes into a loop. (C) Equal means do not make a 50-50 contest. The chance of winning depends on how the faces interleave. (D) The arrows are the other way round: B beats C, and A beats B.",
      "difficulty": "hard",
      "source": "new-N34"
    },
    {
      "question": "Two integers are chosen independently and uniformly at random from {1, 2, …, N} for a very large N. Approximately what is the probability that they have no common prime factor?",
      "options": [
        "0.750",
        "0.667",
        "0.500",
        "0.608"
      ],
      "answer": 3,
      "explanation": "Answer (D). A prime p divides both numbers with probability 1/p², and these events are (asymptotically) independent across primes. So P(coprime) = ∏ₚ (1 − 1/p²) = 1/ζ(2) = 6/π² ≈ 0.608. Why the others are wrong: (A) This is the chance that they are not both even. Other primes can also divide both. (B) This is (1 − 1/4)(1 − 1/9) = 2/3. It accounts for 2 and 3 but not for the primes 5, 7, 11, … (C) Assumes a fifty-fifty outcome.",
      "difficulty": "hard",
      "source": "new-F20"
    },
    {
      "question": "A fair coin is tossed four times. What is the probability that no two heads are consecutive?",
      "options": [
        "5/16",
        "8/16",
        "10/16",
        "13/16"
      ],
      "answer": 1,
      "explanation": "There are 8 length-four strings with no adjacent heads: TTTT, HTTT, THTT, TTHT, TTTH, HTHT, HTTH and THTH. Hence the probability is 8/16=1/2. Why the other options are wrong: (A) This counts only five strings, missing three valid arrangements. (C) It counts too many strings by allowing at least one adjacent pair. (D) This is the complement count for at least one adjacent pair, not the requested event.",
      "difficulty": "medium",
      "source": "priority-pcount-01"
    },
    {
      "question": "Three numbers are chosen uniformly without replacement from {1,…,10}. What is the probability that exactly two are even?",
      "options": [
        "1/3",
        "5/12",
        "1/2",
        "2/3"
      ],
      "answer": 1,
      "explanation": "There are 5 even and 5 odd numbers. Choose two evens and one odd in C(5,2)C(5,1)=50 ways, out of C(10,3)=120 equally likely triples. The probability is 50/120=5/12. Why the other options are wrong: (A) This is the probability of drawing three even numbers. (C) It treats the even/odd composition as if the favourable and total counts had a different ratio. (D) This is too large and does not use the without-replacement hypergeometric count.",
      "difficulty": "medium",
      "source": "priority-pcount-02"
    },
    {
      "question": "Two fair dice are rolled repeatedly until the sum is either 7 or 11. What is the probability that 7 appears first?",
      "options": [
        "5/7",
        "3/4",
        "5/11",
        "1/2"
      ],
      "answer": 1,
      "explanation": "On each roll, 7 occurs in 6 outcomes and 11 in 2 outcomes. Other sums restart the same situation. Conditioning on the first decisive roll gives 6/(6+2)=3/4. Why the other options are wrong: (A) It reverses the relative counts of 7 and 11. (C) It is not the ratio of the six outcomes giving 7 to the eight decisive outcomes. (D) It incorrectly treats the two sums as equally likely, despite 7 having six representations and 11 only two.",
      "difficulty": "hard",
      "source": "priority-pcount-03"
    },
    {
      "question": "Four fair coins are tossed. Conditional on at least one head, what is the probability that the first toss is a head?",
      "options": [
        "1/4",
        "4/15",
        "1/2",
        "8/15"
      ],
      "answer": 3,
      "explanation": "There are 15 non-all-tail outcomes. Eight have a head on the first toss, and all eight automatically satisfy the conditioning event. The conditional probability is 8/15. Why the other options are wrong: (A) This is the unconditional probability of a head on the first toss, not the conditional probability. (B) It undercounts the eight qualifying outcomes with a first-toss head. (C) It treats the first toss as equally likely to be a head among the 15 outcomes satisfying the condition, which is not the case.",
      "difficulty": "medium",
      "source": "priority-pcount-04"
    }
  ],
  "properties": [
    {
      "question": "Four events A₁, . . . , A₄ have probabilities 0.1, 0.2, 0.15, 0.05. A valid upper bound for P(A₁ ∪ A₂ ∪ A₃ ∪ A₄) with no other information is",
      "options": [
        "0.00015",
        "0.2",
        "0.5",
        "0.65"
      ],
      "answer": 2,
      "explanation": "Answer (C). Union bound: 0.1 + 0.2 + 0.15 + 0.05 = 0.5. Why the others are wrong: (A) The product of the four probabilities (as if all occurred together); unrelated to a union. (B) The largest single probability is a lower bound for the union, not an upper bound. (D) Not the sum of the given numbers.",
      "difficulty": "easy",
      "source": "E73"
    },
    {
      "question": "P(A) = 0.5, P(B) = 0.6, P(A ∪ B) = 0.8. The probability that exactly one of A, B occurs is",
      "options": [
        "0.3",
        "0.8",
        "0.5",
        "0.2"
      ],
      "answer": 2,
      "explanation": "Answer (C). P(A ∩ B) = 0.5 + 0.6 − 0.8 = 0.3, and P(A △ B) = P(A ∪ B) − P(A ∩ B) = 0.5. Why the others are wrong: (A) This is P(A ∩ B). (B) This is P(A ∪ B), which includes “both”. (D) This is P(A \\ B), only one of the two “exactly one” cases.",
      "difficulty": "easy",
      "source": "M16"
    },
    {
      "question": "P(A) = 0.7, P(B) = 0.6. The smallest possible value of P(A ∩ B) is",
      "options": [
        "0.3",
        "0",
        "0.42",
        "0.6"
      ],
      "answer": 0,
      "explanation": "Answer (A). P(A ∩ B) = P(A) + P(B) − P(A ∪ B) ≥ 0.7 + 0.6 − 1 = 0.3. Why the others are wrong: (B) Disjoint events would have total probability 1.3 > 1, impossible. (C) The value under independence; it is allowed but not the minimum. (D) This is the maximum possible value (case B ⊆ A).",
      "difficulty": "medium",
      "source": "E32"
    },
    {
      "question": "P(A) = P(B) = P(C) = 0.5, every pairwise intersection has probability 0.2, and P(A ∩ B ∩ C) = 0.1. Then P(A ∪ B ∪ C) =",
      "options": [
        "0.9",
        "1.0",
        "1.1",
        "0.7"
      ],
      "answer": 1,
      "explanation": "Answer (B). 1.5 − 3(0.2) + 0.1 = 1.0. Why the others are wrong: (A) Omits the triple-intersection term (1.5 − 0.6 = 0.9). (C) Exceeds 1; arises from subtracting too little (1.5 − 0.5 + 0.1); not a probability. (D) Over-subtracts; plugging into inclusion–exclusion gives 1.0.",
      "difficulty": "medium",
      "source": "M5"
    },
    {
      "question": "P(A) = P(B) = P(C) = 0.5, pairwise intersections 0.2, triple 0.1. The probability that exactly one of the three events occurs is",
      "options": [
        "0.3",
        "0.9",
        "1.0",
        "0.6"
      ],
      "answer": 3,
      "explanation": "Answer (D). ΣP(Aᵢ) − 2ΣP(AᵢAⱼ) + 3P(A₁A₂A₃) = 1.5 − 1.2 + 0.3 = 0.6. Why the others are wrong: (A) This is P(exactly two) = 0.6 − 0.3 = 0.3. (B) This is P(one or two occur) = P(union) − P(all three). (C) This is P(at least one), which also includes two or three occurring.",
      "difficulty": "medium",
      "source": "M6"
    },
    {
      "question": "Four events each have probability 0.95. What is the largest lower bound for P(all four occur) that is guaranteed with no assumption on dependence?",
      "options": [
        "0.8145",
        "0.8",
        "0.95",
        "0.2"
      ],
      "answer": 1,
      "explanation": "Answer (B). Bonferroni: P(⋂Aᵢ) ≥ 1 − ΣP(Aᶜᵢ) = 1 − 4(0.05) = 0.8. Why the others are wrong: (A) 0.95⁴ ≈ 0.8145 holds only if the events are independent; with dependence the probability can be as low as 0.8. (C) This is an upper bound (P(⋂) ≤ minP(Aᵢ)), not a lower bound. (D) This is the union-bound upper limit on the probability that some event fails (4 × 0.05), not a bound on all four occurring.",
      "difficulty": "medium",
      "source": "M7"
    },
    {
      "question": "Which of the following is a sufficient and necessary condition for equality in the union bound P(⋃ᵢ Aᵢ) = Σᵢ P(Aᵢ) (for finitely many events)?",
      "options": [
        "The events are mutually independent",
        "The events are all identical to each other",
        "The events are exhaustive, i.e. their union is Ω",
        "All pairwise intersections have probability 0"
      ],
      "answer": 3,
      "explanation": "Answer (D). The union bound is tight iff the overlaps are null, i.e. events are pairwise disjoint almost surely. Why the others are wrong: (A) Independent events of positive probability overlap, so there is a strict inequality. (B) Equal events with positive probability give P(⋃Aᵢ) = P(A₁) < ΣP(Aᵢ). (C) Exhaustiveness says nothing about overlaps.",
      "difficulty": "medium",
      "source": "M28"
    },
    {
      "question": "Five events each have probability 0.2 and each of the ten pairs has intersection probability 0.02. Bonferroni’s second inequality gives the guaranteed lower bound P(⋃ Aᵢ) ≥",
      "options": [
        "1.0",
        "0.8",
        "0.2",
        "0.9"
      ],
      "answer": 1,
      "explanation": "Answer (B). Σ P(Aᵢ) − Σᵢ<ⱼ P(Aᵢ ∩ Aⱼ) = 1.0 − 10(0.02) = 0.8. Why the others are wrong: (A) This is the union-bound upper limit 5 × 0.2. (C) Only the largest single probability; much weaker than the Bonferroni bound. (D) Has no derivation from the given data.",
      "difficulty": "medium",
      "source": "M30"
    },
    {
      "question": "P(A) = 0.8 and P(B) = 0.7. What is the sharp range of P(A △ B)?",
      "options": [
        "[0, 0.5]",
        "[0.1, 0.5]",
        "[0.1, 0.7]",
        "[0.5, 0.8]"
      ],
      "answer": 1,
      "explanation": "Let x=P(A∩B). The Fréchet bounds give 0.5≤x≤0.7. Since P(A△B)=P(A)+P(B)−2P(A∩B)=1.5−2x, its sharp range is [0.1,0.5]. Both endpoints are attainable: x=0.7 when B⊆A, and x=0.5 when P(A∪B)=1. Why the other options are wrong: (A) Allows values below the unavoidable lower bound 0.1. (C) Extends above the maximum 0.5. (D) Does not follow from the symmetric-difference identity and the Fréchet bounds.",
      "difficulty": "hard",
      "source": "M31"
    },
    {
      "question": "Three events satisfy P(A₁) + P(A₂) + P(A₃) = 2.3. The strongest statement guaranteed for P(A₁ ∩ A₂ ∩ A₃) is",
      "options": [
        "P(A₁ ∩ A₂ ∩ A₃) ≥ 0.7",
        "P(A₁ ∩ A₂ ∩ A₃) ≥ 0.3",
        "P(A₁ ∩ A₂ ∩ A₃) ≥ 0.1",
        "P(A₁ ∩ A₂ ∩ A₃) = 0.3"
      ],
      "answer": 1,
      "explanation": "Answer (B). Bonferroni: P(⋂) ≥ 1 − ΣP(Aᶜᵢ) = 1 − (3 − 2.3) = 0.3, and this is attainable (when the complements are disjoint). Why the others are wrong: (A) Not guaranteed: if the complements are disjoint the intersection can be exactly 0.3. (C) True but weaker than 0.3; the question asks for the strongest guaranteed bound. (D) The intersection is not determined by the sum alone; it ranges up to minP(Aᵢ).",
      "difficulty": "medium",
      "source": "M41"
    },
    {
      "question": "P(A) = 0.4 and P(B) = 0.3. Which value is impossible for P(A ∪ B)?",
      "options": [
        "0.75",
        "0.4",
        "0.55",
        "0.7"
      ],
      "answer": 0,
      "explanation": "Answer (A). P(A ∪ B) ∈ [max(0.4,0.3), 0.4 + 0.3] = [0.4,0.7], so 0.75 is impossible. Why the others are wrong: (B) Attained when B ⊆ A. (C) Attained for suitable partial overlap. (D) Attained when A,B are disjoint.",
      "difficulty": "medium",
      "source": "M47"
    },
    {
      "question": "Which of these statements hold for all events A, B? (I) P(A∩B) ≥ P(A)+P(B)−1. (II) P(A∪B) ≥ max(P(A), P(B)). (III) P(A △ B) ≥ |P(A) − P(B)|. (IV) P(A ∩ B) ≤ P(A)P(B).",
      "options": [
        "Statements I, II and III only",
        "Statement I only",
        "Statements I and II only",
        "All four statements"
      ],
      "answer": 0,
      "explanation": "Answer (A). (I) is Bonferroni; (II) is monotonicity; (III) holds because P(A)−P(B) = P(A\\B)−P(B \\A). (IV) fails for A = B with P(A) = 1/2: 1/2 > 1/4. Why the others are wrong: (B) (II) and (III) are also true. (C) (III) is also true (Problem on the metric P(A △ B)). (D) (IV) is false in general; it is true only for negatively dependent events.",
      "difficulty": "medium",
      "source": "M48"
    }
  ],
  "sample-space": [
    {
      "question": "Two fair coins are tossed, and the outcome is recorded as an unordered multiset {HH}, {HT}, {TT}. P({HT}) =",
      "options": [
        "1/2",
        "1/3",
        "1/4",
        "2/3"
      ],
      "answer": 0,
      "explanation": "Answer (A). The multiset {HT} corresponds to two of the four equally likely ordered outcomes HT and TH: 2/4 = 1/2. Why the others are wrong: (B) Treats the three unordered outcomes as equally likely; they are not. (C) This is the probability of an ordered outcome like HT alone. (D) No outcome count supports 2/3.",
      "difficulty": "easy",
      "source": "E89"
    },
    {
      "question": "Two fair dice are rolled. How many of the 36 ordered outcomes have sum 7?",
      "options": [
        "7",
        "5",
        "6",
        "12"
      ],
      "answer": 2,
      "explanation": "Answer (C). (1,6),(2,5),(3,4),(4,3),(5,2),(6,1): six outcomes. Why the others are wrong: (A) Confuses the value 7 with the count of outcomes. (B) Misses one pair; there are 6 ordered pairs, one for each value of the first die. (D) Double-counts: {1,6} is already counted as both (1,6) and (6,1) among the 6.",
      "difficulty": "easy",
      "source": "E7"
    },
    {
      "question": "Three fair coins are tossed. What is the probability of exactly two heads?",
      "options": [
        "1/4",
        "1/3",
        "3/8",
        "1/2"
      ],
      "answer": 2,
      "explanation": "Answer (C). The 8 sequences HHH, HHT, HTH, HTT, THH, THT, TTH, TTT are equally likely. Exactly two heads occurs in HHT, HTH and THH, so P = 3/8. Why the others are wrong: (A) Treats “0, 1, 2 or 3 heads” as four equally likely outcomes. The eight sequences are the equally likely outcomes. (B) Divides by 3, the number of places the tail can go, instead of the 8 equally likely sequences. (D) Assumes exactly two heads is as likely as not. Only 3 of the 8 sequences qualify.",
      "difficulty": "easy",
      "source": "new-S01"
    },
    {
      "question": "Two fair dice, one red and one blue, are rolled. What is the probability that they show the same number?",
      "options": [
        "1/6",
        "1/36",
        "2/7",
        "1/21"
      ],
      "answer": 0,
      "explanation": "Answer (A). There are 36 equally likely ordered outcomes, and 6 of them are doubles: P = 6/36 = 1/6. Why the others are wrong: (B) This is the probability of one particular double, such as (3, 3). Any of the six doubles counts. (C) Treats the 21 unordered pairs {a, b} as equally likely (6 doubles out of 21). Ordered outcomes, such as (2, 5) and (5, 2), are the equally likely ones. (D) Divides 1 by the 21 unordered pairs, which are not equally likely.",
      "difficulty": "easy",
      "source": "new-S02"
    },
    {
      "question": "A family has three children, each independently a boy or a girl with probability 1/2. What is the probability that at least one is a girl?",
      "options": [
        "1/2",
        "3/4",
        "3/8",
        "7/8"
      ],
      "answer": 3,
      "explanation": "Answer (D). The only way to get no girl is BBB, with probability (1/2)³ = 1/8. So P(at least one girl) = 1 − 1/8 = 7/8. Why the others are wrong: (A) Assumes the chance is the same as for one child. With three children, the chance of at least one girl is much larger. (B) This is the answer for two children. (C) This is the probability of EXACTLY one girl. At least one also includes two and three girls.",
      "difficulty": "easy",
      "source": "new-S03"
    },
    {
      "question": "A card is drawn from a standard deck, replaced, and the deck is shuffled. A second card is drawn. What is the probability that the two cards have the same rank?",
      "options": [
        "1/17",
        "1/13",
        "1/52",
        "1/4"
      ],
      "answer": 1,
      "explanation": "Answer (B). Whatever the first card is, the second card has the same rank with probability 4/52 = 1/13, since the deck is complete again. Why the others are wrong: (A) This is the probability if the first card is NOT replaced (3 matching cards among the 51 left). (C) This is the probability of drawing exactly the same card twice. Another card of the same rank also counts. (D) This is the probability of the same suit, not the same rank.",
      "difficulty": "easy",
      "source": "new-S04"
    },
    {
      "question": "A fair coin is tossed repeatedly until the first head appears. Which is a correct sample space for the number of tosses needed (allowing for the possibility that no head ever appears, written ∞)?",
      "options": [
        "{H, T}",
        "{1, 2, . . . , 10}",
        "{1, 2, 3, …} ∪ {∞}",
        "[0, ∞)"
      ],
      "answer": 2,
      "explanation": "Answer (C). The number of tosses can be any positive integer, and in principle a head might never come, which the extra outcome ∞ records. Why the others are wrong: (A) This describes a single toss, not the number of tosses until the first head. (B) Imposes an arbitrary cap of 10 tosses; longer waits are possible, so outcomes would be missing (not exhaustive). (D) A continuous range of real numbers; the number of tosses is a whole number.",
      "difficulty": "medium",
      "source": "E2"
    },
    {
      "question": "A student claims P(sum = 2) = P(sum = 7) = 1/11 for two fair dice. The error is that",
      "options": [
        "each sum should have probability 1/12, because the sums run from 2 to 12",
        "the 11 sums are not equally likely, but the 36 ordered pairs are",
        "a sum of 2 is impossible, so the probabilities must be redistributed",
        "each sum should have probability 1/6, because a die has six faces"
      ],
      "answer": 1,
      "explanation": "Answer (B). The equally likely outcomes are the 36 ordered pairs; P(2) = 1/36, P(7) = 6/36. Why the others are wrong: (A) There are 11 sums, not 12; moreover the sums are not equally likely at all. (C) Sum 2 is possible: (1,1). (D) 1/6 is correct only for the sum 7.",
      "difficulty": "medium",
      "source": "E34"
    },
    {
      "question": "For two dice, someone uses the sample space Ω = {same, different}. Can this Ω be used to compute P(sum = 7)?",
      "options": [
        "Yes, because 7 is the most likely sum with two dice",
        "Yes, provided both dice are fair and independent",
        "No, “sum = 7” cannot be written in terms of Ω",
        "Yes, by taking P(different) = 5/6 as P(sum = 7)"
      ],
      "answer": 2,
      "explanation": "Answer (C). Outcomes of Ω do not determine whether the sum is 7; the sample space must be fine enough (e.g. the 36 ordered pairs). Why the others are wrong: (A) Which sum is most likely does not make the event expressible in a coarse space. (B) Fairness does not change the fact that Ω cannot express “sum = 7”. (D) P(different) = 5/6 is true but does not tell us how many of the “different” pairs sum to 7.",
      "difficulty": "medium",
      "source": "M42"
    },
    {
      "question": "Three venues fill orders independently with probabilities 1/2, 1/3 and 1/4. A dashboard records only the total number T of filled venues, not their identities. Which statement is correct?",
      "options": [
        "The event that venue 1 fills is determined by T and has probability 1/2.",
        "The event that at least two venues fill is determined by T and has probability 7/24.",
        "The event that exactly venues 1 and 2 fill is determined by T and has probability 1/8.",
        "The event that venue 3 fills is determined by T and has probability 1/4."
      ],
      "answer": 1,
      "difficulty": "hard",
      "source": "new-SAMPLESPACE-OBSERVATION-01",
      "explanation": "The underlying outcomes are the eight labelled fill patterns in Ω={0,1}³, while T is their total number of fills. The event {T≥2} is a union of complete fibres T⁻¹({2}) and T⁻¹({3}), so the dashboard determines it. Its probability is the sum of the four disjoint patterns with at least two fills: (1/2)(1/3)(3/4) + (1/2)(2/3)(1/4) + (1/2)(1/3)(1/4) + (1/2)(1/3)(1/4) = 1/8 + 1/12 + 1/24 + 1/24 = 7/24. The other events depend on venue identities and split a fibre: for example, when T=1 the patterns 100, 010 and 001 cannot be distinguished. Their stated probabilities may be correct, but they are not recoverable from T alone."
    },
    {
      "question": "Let T: Ω → S be the information recorded by an observer. Which condition is necessary and sufficient for an event E ⊆ Ω to be determined exactly by T?",
      "options": [
        "T is one-to-one.",
        "Every fibre T⁻¹({s}) is either contained in E or disjoint from E.",
        "E and S have the same number of elements.",
        "T maps onto every element of S."
      ],
      "answer": 1,
      "difficulty": "hard",
      "source": "new-SAMPLESPACE-FIBRE-PROOF-01",
      "explanation": "If E can be decided from T, then two outcomes with the same recorded value cannot receive different E-membership decisions; hence each fibre is wholly inside E or wholly outside it. Conversely, if membership is constant on every fibre, collect the recorded values whose fibres lie in E into C ⊆ S. Then E = T⁻¹(C), so E is exactly recoverable from the observation. Injectivity is sufficient but not necessary; surjectivity and cardinality comparisons are irrelevant."
    }
  ],
  "set-theory": [
    {
      "question": "How many subsets of {1, 2, 3, 4, 5} contain exactly one of the numbers 1 and 2 (that is, one but not both)?",
      "options": [
        "8",
        "24",
        "16",
        "32"
      ],
      "answer": 2,
      "explanation": "Answer (C). Choose which of 1 and 2 is in the subset (2 ways), and take any subset of {3, 4, 5} (2³ = 8): 2 × 8 = 16. Why the others are wrong: (A) Counts only subsets containing 1 but not 2. The subsets containing 2 but not 1 count too. (B) Adds the subsets containing both, 2³ = 8, which the question excludes. (D) This is the total number of subsets of a 5-element set.",
      "difficulty": "easy",
      "source": "new-R47"
    },
    {
      "question": "If 𝓕 and 𝓖 are σ-algebras on the same sample space Ω, which statement must hold?",
      "options": [
        "𝓕∩𝓖 is a σ-algebra.",
        "𝓕∩𝓖 must equal the power set of Ω.",
        "𝓕∩𝓖 contains every singleton subset of Ω.",
        "𝓕∩𝓖 is not closed under countable unions."
      ],
      "answer": 0,
      "explanation": "Answer (A). Ω belongs to both σ-algebras. If E is in 𝓕∩𝓖, then Eᶜ belongs to both, so Eᶜ is in the intersection. A countable union of sets in the intersection belongs to each σ-algebra and hence to the intersection. Thus their intersection is a σ-algebra. The same argument works for any nonempty family of σ-algebras on Ω. Why the other options are wrong: (B) The intersection can be strictly smaller than the power set. (C) A σ-algebra need not contain every singleton. (D) Closure under countable unions is inherited from both σ-algebras.",
      "difficulty": "easy",
      "source": "M2"
    },
    {
      "question": "On Ω = {1, 2, 3, 4}, which collection of subsets is a σ-algebra?",
      "options": [
        "{∅, {1}, {2}, Ω}",
        "{∅, {1, 2}, {2, 3}, Ω}",
        "{∅, {1, 2}, {3, 4}, Ω}",
        "{{1}, {2}, {3}, {4}}"
      ],
      "answer": 2,
      "explanation": "Answer (C). It contains Ω, is closed under complements ({1,2}ᶜ = {3,4}) and under unions. Why the others are wrong: (A) Not closed under complements: {1}ᶜ = {2,3,4} is missing; also {1} ∪ {2} = {1,2} is missing. (B) {1,2} = {3,4} is missing, so it is not closed under complements. (D) Contains neither Ω nor ∅, and is not closed under unions.",
      "difficulty": "easy",
      "source": "M1"
    },
    {
      "question": "Let A₁ = {1, 2}, A₂ = {2, 3}, A₃ = {3, 4} and B₃ = A₃ ∩ A₁ᶜ ∩ A₂ᶜ be the third disjointified set. Then B₃ =",
      "options": [
        "{3, 4}",
        "{3}",
        "∅",
        "{4}"
      ],
      "answer": 3,
      "explanation": "Answer (D). B₃ = outcomes in A₃ that are in neither A₁ nor A₂: 3 ∈ A₂ is removed, leaving {4}. Why the others are wrong: (A) This is A₃ itself; the overlap with A₂ is not removed. (B) 3 is in A₂, so it belongs to B₂, not B₃. (C) 4 is in none of A₁,A₂, so B₃ is non-empty.",
      "difficulty": "easy",
      "source": "M3"
    },
    {
      "question": "In how many ways can the set {1, 2, 3, 4} be split into two non-empty groups, where the order of the groups does not matter?",
      "options": [
        "8",
        "14",
        "7",
        "6"
      ],
      "answer": 2,
      "explanation": "Answer (C). Splits of sizes 1 + 3: choose the single element, 4 ways. Splits of sizes 2 + 2: 3 ways (the pair containing 1 decides it). Total 7. (Equivalently (2⁴ − 2)/2 = 7.) Why the others are wrong: (A) Takes 2⁴/2 = 8, which allows an empty group. (B) Counts ordered pairs of groups, 2⁴ − 2 = 14. Swapping the two groups gives the same split. (D) Counts C(4, 2) = 6 choices of a 2-element group. That misses the 1 + 3 splits and counts each 2 + 2 split twice.",
      "difficulty": "medium",
      "source": "new-R46"
    },
    {
      "question": "On Ω={1,2,3,4,5}, let A={1,2,3} and B={3,4}. What is the number of sets in the smallest σ-algebra containing both A and B?",
      "options": [
        "4",
        "8",
        "16",
        "32"
      ],
      "answer": 2,
      "explanation": "The membership patterns create four nonempty atoms: {1,2}=A∩Bᶜ, {3}=A∩B, {4}=Aᶜ∩B and {5}=Aᶜ∩Bᶜ. The generated σ-algebra contains every union of these four atoms, hence 2⁴=16 sets. Why the other options are wrong: (A) Four nonempty atoms generate 16 unions, not 4. (B) This omits some unions of the four atoms. (D) There are only four nonempty membership-pattern atoms, so the generated σ-algebra cannot have 32 members.",
      "difficulty": "hard",
      "source": "priority-set-01"
    },
    {
      "question": "A researcher writes Ω={1,2,3,4} and F={∅,{1},{2},{3,4},Ω}. Is F a σ-algebra?",
      "options": [
        "Yes; it contains ∅ and Ω.",
        "Yes; it is closed under unions.",
        "No; the complement of {1} is missing.",
        "No; every σ-algebra must contain every singleton."
      ],
      "answer": 2,
      "explanation": "The complement of {1} in Ω is {2,3,4}, which is not in F. Closure under complements is necessary, so F cannot be a σ-algebra. A σ-algebra need not contain every singleton. Why the other options are wrong: (A) Containing ∅ and Ω is necessary but not sufficient. (B) Closure under unions alone does not establish closure under complements; here that closure already fails. (D) A σ-algebra need not contain every singleton, as finite partitions can generate coarser σ-algebras.",
      "difficulty": "medium",
      "source": "priority-set-02"
    },
    {
      "question": "For each n, let Aₙ be a countable subset of the real line. Which conclusion is guaranteed?",
      "options": [
        "The union ⋃ₙAₙ is countable.",
        "The union is always finite.",
        "The union is uncountable whenever the sets differ.",
        "The intersection must be empty."
      ],
      "answer": 0,
      "explanation": "A countable union of countable sets is countable. One can enumerate the elements of each Aₙ and arrange the pairs of indices in a countable list. The conclusion does not require the sets to be disjoint. Why the other options are wrong: (B) A countable union need not be finite. (C) The union may be countable even when the sets differ; for example, the union of all singleton sets {n} is countable. (D) Countability places no such restriction on the intersection.",
      "difficulty": "medium",
      "source": "priority-set-03"
    },
    {
      "question": "A measurable random variable X is observed only through whether X≤0. Which collection of events is generated by this observation?",
      "options": [
        "All subsets of Ω, regardless of X.",
        "The σ-algebra generated by the single event {X≤0}.",
        "Only the event {X>0}.",
        "No nontrivial σ-algebra."
      ],
      "answer": 1,
      "explanation": "The observation distinguishes outcomes in {X≤0} from those in its complement {X>0}. The σ-algebra generated by one event consists of ∅, Ω, the event and its complement (with possible coincidences in degenerate cases). Why the other options are wrong: (A) An observation of one binary event cannot distinguish every outcome unless the event algebra happens to do so. (C) A σ-algebra must include the observed event as well as its complement. (D) The generated σ-algebra always contains at least ∅ and Ω and the event/complement pair, except in degenerate cases where some coincide.",
      "difficulty": "medium",
      "source": "priority-set-04"
    },
    {
      "question": "A family F contains Ω and is closed under complements and countable unions. Which statement follows?",
      "options": [
        "F is a σ-algebra.",
        "F must be the power set of Ω.",
        "F contains every possible partition of Ω.",
        "Every pair of events in F is independent."
      ],
      "answer": 0,
      "explanation": "Those are precisely the defining closure requirements for a σ-algebra (with Ω included). They imply closure under countable intersections as well, by De Morgan's law. No claim of containing every subset or independence follows. Why the other options are wrong: (B) Closure does not force all subsets to belong to F. (C) An arbitrary partition may contain sets outside F. (D) Closure axioms say nothing about independence.",
      "difficulty": "medium",
      "source": "priority-set-05"
    },
    {
      "question": "Let Ω be partitioned into three nonempty atoms C₁,C₂,C₃. A σ-algebra is generated by observing only which atom contains the outcome. How many events does it contain?",
      "options": [
        "3",
        "6",
        "8",
        "9"
      ],
      "answer": 2,
      "explanation": "Every measurable event is a union of whole atoms. Each of the three atoms can either be included or excluded independently, giving 2³=8 unions, including ∅ and Ω. Why the other options are wrong: (A) The three atoms are generators, not the complete list of events. (B) It misses unions of two or more atoms. (D) It is not the count of subsets of a nine-element set; each of the three atoms is either included or excluded.",
      "difficulty": "medium",
      "source": "priority-set-06"
    },
    {
      "question": "For each real number x, let Aₓ={x}. What can be said about the union ⋃ₓ∈ℝ Aₓ?",
      "options": [
        "It is empty.",
        "It is countable.",
        "It is uncountable; it equals ℝ.",
        "It is finite because each Aₓ is a singleton."
      ],
      "answer": 2,
      "explanation": "The index set is uncountable: ⋃ₓ∈ℝ{x}=ℝ, which is uncountable. The theorem that a countable union of countable sets is countable requires a countable index set; it cannot be extended to arbitrary uncountable unions. Why the other options are wrong: (A) Every real x belongs to its singleton Aₓ, so the union is all of ℝ. (B) The union is ℝ, not a countable set. (D) Uncountably many distinct singleton sets can have an uncountable union.",
      "difficulty": "easy",
      "source": "priority-set-07"
    }
  ],
  "advanced-counting": [
    {
      "question": "How many integers from 1 to 100 are divisible by none of 2, 3, 5?",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 26,
        "tolerance": 0
      },
      "explanation": "100-74=26. Step 1: Count those divisible by at least one: singles 50+33+20=103. Step 2: Pairs (multiples of 6,10,15): 16+10+6=32. Triple (multiples of 30): 3. Step 3: Union =103-32+3=74. Step 4: None: 100-74=26.",
      "difficulty": "medium",
      "source": "inclusion-exclusion-b04"
    },
    {
      "question": "How many integers from 1 to 1000 are divisible by 3, 5 or 7?",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 543,
        "tolerance": 0
      },
      "explanation": "675-141+9=543. Step 1: Singles: 333+200+142=675. Step 2: Pairs (multiples of 15,21,35): 66+47+28=141. Step 3: Triple (multiples of 105): 9. Step 4: 675-141+9=543.",
      "difficulty": "medium",
      "source": "inclusion-exclusion-b06"
    },
    {
      "question": "In how many ways can 10 identical candies be given to 3 children, if a child may receive none?",
      "options": [
        "59049",
        "55",
        "66",
        "120"
      ],
      "answer": 2,
      "explanation": "Answer (C). Write the candies as 10 stars and use 2 bars to split them into 3 groups. The number of arrangements of 12 symbols with 2 bars is C(12, 2) = 66. Why the others are wrong: (A) This is 3¹⁰, which would be right if the candies were all different. (B) This is C(11, 2) = 55, using one fewer star. The formula is C(10 + 3 − 1, 3 − 1). (D) This is C(10, 3) = 120, choosing 3 candies out of 10 instead of splitting them.",
      "difficulty": "medium",
      "source": "new-W10"
    },
    {
      "question": "Five people each have a birth month uniform over 12 months, independently. What is the probability that at least two of them share a birth month?",
      "options": [
        "0.382",
        "0.618",
        "0.417",
        "0.500"
      ],
      "answer": 1,
      "explanation": "Answer (B). P(all different) = (12 × 11 × 10 × 9 × 8)/12⁵ = 95,040/248,832 ≈ 0.382. So P(at least two share) ≈ 0.618. Why the others are wrong: (A) This is the probability that all five months are DIFFERENT. (C) Takes 5/12, as if only one pair could match. There are 10 pairs of people. (D) A guess with no calculation behind it.",
      "difficulty": "medium",
      "source": "new-R04"
    },
    {
      "question": "Five distinguishable balls are placed in three bins. In how many outcomes is no bin empty?",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 150,
        "tolerance": 0
      },
      "explanation": "3^5-3·2^5+3=150. Step 1: Let A_j = bin j is empty. |A_j|=2^5=32 for each of 3 bins. Step 2: Two specified bins empty: 1^5=1, for 3 pairs. All three empty: impossible. Step 3: Outcomes with an empty bin: 3·32-3·1=93. Step 4: No empty bin: 243-93=150.",
      "difficulty": "hard",
      "source": "inclusion-exclusion-b07"
    },
    {
      "question": "Using inclusion–exclusion, how many integers from 1 to 60 are coprime to 60 (no common factor with 60)?",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 16,
        "tolerance": 0
      },
      "explanation": "60-44=16. Step 1: 60=2^2·3·5, so an integer shares a factor with 60 iff it is divisible by 2, 3 or 5. Step 2: Singles: 30+20+12=62. Pairs: 10+6+4=20. Triple: 2. Step 3: Union =62-20+2=44. Step 4: Coprime: 60-44=16 (this equals 60·(1)/(2)·(2)/(3)·(4)/(5)).",
      "difficulty": "hard",
      "source": "inclusion-exclusion-b09"
    },
    {
      "question": "A database has 100 records. 60 contain field A, 45 contain field B, 35 contain field C, 25 contain both A and B, 15 contain both A and C, 20 contain both B and C, and 10 contain all three. How many records contain none of the fields?",
      "options": [
        "20",
        "10",
        "5",
        "0"
      ],
      "answer": 1,
      "explanation": "By inclusion–exclusion, the union has 60+45+35−25−15−20+10=90 records, so 100−90=10 contain none. (A) omits the triple-overlap correction; (C) overcorrects the triple overlap; (D) incorrectly treats the union as all 100 records. Why the other options are wrong: (A) leaves out part of the overlap correction and therefore miscounts the complement. (C) subtracts the triple intersection incorrectly. (D) assumes the union covers all records, contradicting the inclusion–exclusion total of 90.",
      "difficulty": "hard",
      "source": "new-N41"
    },
    {
      "question": "A fair die is rolled 10 times. What is the probability that every one of the six faces appears at least once?",
      "options": [
        "0.015",
        "0.031",
        "0.272",
        "0.348"
      ],
      "answer": 2,
      "explanation": "Answer (C). By inclusion-exclusion over the missing faces: P = Σ_{k=0}^{6} (−1)^k C(6,k) ((6−k)/6)^10 ≈ 0.272. Equivalently 6! × S(10, 6) / 6^10 with S the Stirling number of the second kind. Why the others are wrong: (A) This is 6!/6⁶, the probability that the first six rolls are all different. The extra four rolls are ignored. (B) Takes 1 − 6·P(a given face is missing) and stops. That subtracts the overlaps too many times. (D) Multiplies the six “this face appears” probabilities as if they were independent. They are negatively related: a roll that is one face is not another.",
      "difficulty": "hard",
      "source": "new-N42"
    },
    {
      "question": "Three fair dice are rolled one after another, giving X₁, X₂, X₃. What is the probability that X₁ ≤ X₂ ≤ X₃?",
      "options": [
        "0.093",
        "0.167",
        "0.583",
        "0.259"
      ],
      "answer": 3,
      "explanation": "Answer (D). A non-decreasing triple from {1..6} is a multiset of size 3, and there are C(6 + 3 − 1, 3) = C(8, 3) = 56 of them (stars and bars), each corresponding to exactly one non-decreasing ordering. Probability = 56/216 ≈ 0.259. Why the others are wrong: (A) Counts only strictly increasing outcomes (X₁ < X₂ < X₃). Equal values are allowed here. (B) Takes 1/3! as if the three values were always different and all orderings equally likely. (C) This is P(X₁ ≤ X₂) for just two dice.",
      "difficulty": "hard",
      "source": "new-K30"
    }
  ],
  "occupancy-coupon": [
    {
      "question": "With 23 people, the probability that at least two share a birthday is closest to:",
      "options": [
        "6%",
        "25%",
        "94%",
        "51%"
      ],
      "answer": 3,
      "explanation": "Answer (D). About 0.507, as computed above. The number of pairs, C(23,2)=253, is what makes it large. Step 1: Compute the complement: P(all distinct)=∏_(k=0)^(22)(1-k/365). Step 2: Evaluating gives about 0.493. Step 3: So P(match)=1-0.493≈0.507, i.e. about 51%. Step 4: Check: 1-e^(-23·22/730)=1-e^(-0.693)≈0.5. Why the others are wrong: (A) Far too low: 253 pairs, each with chance 1/365, already give about 0.7 matches on average. (B) Still too low: about 25% is the value for roughly 15 people. (C) That level needs about 46 people. For 23 people the chance is just over one half.",
      "difficulty": "medium",
      "source": "occupancy-q3"
    },
    {
      "question": "Four people have birthdays uniformly among 365 days, independently. What is the probability at least two share a birthday? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.016356,
        "tolerance": 0.00005
      },
      "explanation": "1-(364·363·362)/(365^3)≈0.0164. Step 1: Find the complement: all four differ. Step 2: P(all distinct)=(365)/(365)·(364)/(365)·(363)/(365)·(362)/(365)≈0.9836. Step 3: P(match)=1-0.9836≈0.0164.",
      "difficulty": "medium",
      "source": "occupancy-b05"
    },
    {
      "question": "Five distinguishable balls are thrown uniformly into 3 bins. What is the probability bin 1 stays empty? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.131687,
        "tolerance": 0.00005
      },
      "explanation": "(2/3)^5=(32)/(243)≈0.1317. Step 1: Each ball avoids bin 1 with probability (2)/(3). Step 2: Balls act independently, so multiply: ((2)/(3))^5. Step 3: =(32)/(243)≈0.1317.",
      "difficulty": "medium",
      "source": "occupancy-b06"
    },
    {
      "question": "There are 5 coupon types. Find the expected number of boxes to collect all of them. Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 11.416667,
        "tolerance": 0.00005
      },
      "explanation": "5H_5=5·(137)/(60)=(137)/(12)≈11.4167. Step 1: E[T]=5(1+(1)/(2)+(1)/(3)+(1)/(4)+(1)/(5)). Step 2: The bracket is (137)/(60). Step 3: 5·(137)/(60)=(137)/(12)≈11.4167.",
      "difficulty": "medium",
      "source": "coupon-collector-b04"
    },
    {
      "question": "With n=10 coupon types and m=50 boxes, use the bound P(T>m)≤ n e^(-m/n). What value does the bound give? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.067379,
        "tolerance": 0.00005
      },
      "explanation": "10e^(-5)≈0.0674. Step 1: Substitute: 10 e^(-50/10)=10e^(-5). Step 2: e^(-5)≈0.006738. Step 3: 10e^(-5)≈0.0674 (a bound, not the exact probability).",
      "difficulty": "medium",
      "source": "coupon-collector-b05"
    },
    {
      "question": "There are 6 coupon types and you already hold 4 different ones. What is the expected number of further boxes to complete the set?",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 9,
        "tolerance": 0
      },
      "explanation": "(6)/(2)+(6)/(1)=9. Step 1: Two types are missing: stage 5 and stage 6. Step 2: Stage 5: new with probability (2)/(6), expected wait (6)/(2)=3. Step 3: Stage 6: expected wait 6. Total 3+6=9.",
      "difficulty": "medium",
      "source": "coupon-collector-b06"
    },
    {
      "question": "23 people have independent birthdays, each uniformly spread over 365 days. What is the expected number of pairs of people who share a birthday?",
      "options": [
        "0.063",
        "0.507",
        "0.693",
        "1.386"
      ],
      "answer": 2,
      "explanation": "Answer (C). Each of the C(23,2) = 253 pairs shares a birthday with probability 1/365. By linearity of expectation E = 253/365 ≈ 0.693. This is larger than P(at least one match) ≈ 0.507 because expectation also counts triples and multiple matches. Why the others are wrong: (A) This is 23/365, counting people instead of pairs. (B) This is P(at least one shared birthday). The question asks for an expected count, which can exceed that. (D) Counts ordered pairs (23 × 22 = 506), so every pair is counted twice.",
      "difficulty": "medium",
      "source": "new-P19"
    },
    {
      "question": "5 balls are thrown independently and uniformly at random into 5 bins. What is the expected number of empty bins?",
      "options": [
        "1.638",
        "0.328",
        "1.000",
        "2.048"
      ],
      "answer": 0,
      "explanation": "Answer (A). A given bin is empty only if all 5 balls miss it, with probability (4/5)⁵ = 0.328. By linearity E = 5 × 0.328 = 1.638. Why the others are wrong: (B) This is the probability that one particular bin is empty. The question asks for the expected number over all 5 bins. (C) Reasons that 5 balls fill 5 bins “on average”, leaving 1 empty. The chance of collisions makes more bins empty. (D) Uses an exponent of 4, as if only 4 balls were thrown.",
      "difficulty": "medium",
      "source": "new-N11"
    },
    {
      "question": "A fair die is rolled until every one of the six faces has appeared at least once. What is the expected number of rolls?",
      "options": [
        "2.5",
        "14.7",
        "6.0",
        "36.0"
      ],
      "answer": 1,
      "explanation": "Answer (B). With k faces already seen, the wait for a new one is geometric with success probability (6 − k)/6, mean 6/(6 − k). Total: 6/6 + 6/5 + 6/4 + 6/3 + 6/2 + 6/1 = 6 H₆ = 14.7. Why the others are wrong: (A) This is H₆ = 1 + 1/2 + … + 1/6 ≈ 2.45. The expected time is 6 × H₆. (C) Assumes each roll gives a new face. Repeats waste rolls. (D) Takes 6 rolls to find each of the 6 faces, one after another. Once some faces are collected, a new face is more likely on each roll.",
      "difficulty": "medium",
      "source": "new-F12"
    },
    {
      "question": "Two well-shuffled standard 52-card decks are turned over together, one card from each deck at a time. A match occurs when the two cards are identical (same rank and suit). What is the probability of at least one match?",
      "options": [
        "0.368",
        "0.500",
        "0.632",
        "1.000"
      ],
      "answer": 2,
      "explanation": "Answer (C). By inclusion-exclusion, P(no match) = Σ_{k=0}^{52} (−1)^k/k! ≈ e⁻¹ = 0.3679 (the derangement probability). So P(at least one match) ≈ 1 − 0.3679 = 0.632. Why the others are wrong: (A) This is the probability of NO match, about 1/e. (B) Assumes a fifty-fifty outcome. (D) The expected number of matches is exactly 1, but the probability of at least one is smaller, because several matches can happen together.",
      "difficulty": "medium",
      "source": "new-F13"
    },
    {
      "question": "Three categories are equally likely and four independent draws are made. What is P(all three appear)?",
      "options": [
        "4/9",
        "1/3",
        "8/27",
        "2/3"
      ],
      "answer": 0,
      "explanation": "Answer (A). There are 3⁴ = 81 ordered sequences. Inclusion–exclusion leaves 81 − 3·16 + 3 = 36 sequences containing all three categories, so 36/81 = 4/9. Why the others are wrong: (B) 1/3 is the chance that one particular draw is of a given category. It ignores the 36 favourable sequences out of 81. (C) 8/27 = (2/3)³ is the chance that a given category is missing in THREE draws, not the requested event. (D) 2/3 is the chance that a single draw misses a given category. It says nothing about covering all three categories in four draws.",
      "difficulty": "hard",
      "source": "legacy-211"
    },
    {
      "question": "Five distinguishable balls are thrown uniformly into 3 bins. What is the probability that no bin is empty? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.617284,
        "tolerance": 0.00005
      },
      "explanation": "(150)/(243)=(50)/(81)≈0.6173. Step 1: Count outcomes with no empty bin by inclusion–exclusion: 3^5-3·2^5+3·1^5=150. Step 2: Total outcomes: 3^5=243. Step 3: (150)/(243)=(50)/(81)≈0.6173.",
      "difficulty": "hard",
      "source": "occupancy-b07"
    },
    {
      "question": "Four distinguishable balls are thrown uniformly into 3 bins. What is the probability that exactly one bin is empty? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.518519,
        "tolerance": 0.00005
      },
      "explanation": "(42)/(81)=(14)/(27)≈0.5185. Step 1: Choose the empty bin: 3 ways. Step 2: Put the 4 balls into the other two bins with neither empty: 2^4-2=14 ways. Step 3: Favourable: 3·14=42 of 3^4=81 outcomes. Step 4: Check: no empty (36) + one empty (42) + two empty (3) =81. Answer (42)/(81)≈0.5185.",
      "difficulty": "hard",
      "source": "occupancy-b08"
    },
    {
      "question": "Which statements about the birthday problem (365 equally likely days) are true? Select all that apply.",
      "options": [
        "With 23 people a shared birthday is more likely than not.",
        "More than 183 people are needed for a shared birthday to be more likely than not.",
        "P(all distinct)≈ e^(-n(n-1)/730) for small n.",
        "With 366 people a shared birthday is certain."
      ],
      "answer": 0,
      "answers": [
        0,
        2,
        3
      ],
      "explanation": "Answer (A, C, D). A, C and D are true; B is false. Step 1: A: P(match)≈0.507 at n=23. Step 2: B is false: it confuses a match with a specific person's birthday. There are C(n,2) pairs, so far fewer people are needed. Step 3: C is the standard approximation ∏(1-k/365)≈ e^(-Σ k/365). Step 4: D is the pigeonhole principle: 366 people, 365 days. The remaining option is wrong because (B) confuses a birthday shared by any pair with a match to one fixed person's birthday; the pairwise collision probability reaches about 0.507 at 23 people. (A), (C) and (D) are correct for the stated equal-day model.",
      "difficulty": "hard",
      "source": "occupancy-b09"
    },
    {
      "question": "With 3 coupon types, find P(T>3), the probability that three boxes are not enough. Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.777778,
        "tolerance": 0.00005
      },
      "explanation": "1-(2)/(9)=(7)/(9)≈0.7778. Step 1: By inclusion–exclusion, P(T>3)=3((2)/(3))^3-3((1)/(3))^3+0. Step 2: =(24)/(27)-(3)/(27)=(21)/(27). Step 3: Check with the complement: 1-(3!)/(27)=1-(2)/(9)=(7)/(9)≈0.7778.",
      "difficulty": "hard",
      "source": "coupon-collector-b07"
    },
    {
      "question": "With 4 coupon types, find P(T>4). Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.90625,
        "tolerance": 0.00005
      },
      "explanation": "1-(4!)/(4^4)=(29)/(32)≈0.9063. Step 1: Four boxes complete the set only if they are all different: (4!)/(4^4)=(24)/(256). Step 2: So P(T>4)=1-(24)/(256)=(232)/(256)=(29)/(32). Step 3: Inclusion–exclusion agrees: 4((3)/(4))^4-6((1)/(2))^4+4((1)/(4))^4=(324-96+4)/(256).",
      "difficulty": "hard",
      "source": "coupon-collector-b08"
    },
    {
      "question": "For the coupon collector with n types, which statements are true? Select all that apply.",
      "options": [
        "E[T]=nH_n",
        "E[T] grows linearly in n.",
        "The final new type alone takes n boxes on average.",
        "The expected wait for the i-th new type, (n)/(n-i+1), increases with i."
      ],
      "answer": 0,
      "answers": [
        0,
        2,
        3
      ],
      "explanation": "Answer (A, C, D). A, C and D are true; the growth is nln n, not linear. Step 1: A is the main result: sum the stage waits (n)/(n-i+1). Step 2: B is false: nH_n≈ nln n, which grows faster than linearly. Step 3: C: the last stage has i=n, so its expected wait is (n)/(n-n+1)=n. Step 4: D: as i grows the denominator n-i+1 shrinks, so the wait grows. The remaining option is wrong because (B) ignores the harmonic factor H_n≈log n+γ; nH_n grows on the order of n log n, not linearly. (A), (C) and (D) follow by summing the geometric waiting times for each new type.",
      "difficulty": "hard",
      "source": "coupon-collector-b09"
    },
    {
      "question": "People enter a room one at a time, each with a birthday uniform on 365 days (ignore leap years). What is the expected number of people who have entered at the moment two people in the room first share a birthday (counting the person who creates the match)?",
      "options": [
        "23.0",
        "24.6",
        "182.5",
        "365.0"
      ],
      "answer": 1,
      "explanation": "Answer (B). E[N] = Σ_{k≥0} P(N > k), and P(N > k) is the probability that the first k birthdays are all different: ∏_{j<k}(365 − j)/365. Summing gives about 24.6, which is a bit above the median value of 23. Why the others are wrong: (A) This is about the number of people at which a match becomes more likely than not. The expected number is larger because the waiting time has a long right tail. (C) Takes half of 365, as if you had to cover half the calendar before a repeat. (D) Takes 365, the point at which a repeat is certain. A repeat usually happens much earlier.",
      "difficulty": "hard",
      "source": "new-F27"
    },
    {
      "question": "Each box contains one of three coupons, with probabilities 1/2, 1/3 and 1/6. What is the expected number of boxes needed to collect all three coupons?",
      "options": [
        "5.5",
        "6.0",
        "7.3",
        "11.0"
      ],
      "answer": 2,
      "explanation": "Answer (C). Inclusion-exclusion over the coupons: E = Σ 1/pᵢ − Σ 1/(pᵢ + pⱼ) + 1/(p₁ + p₂ + p₃) = (2 + 3 + 6) − (6/5 + 3/2 + 2) + 1 = 11 − 4.7 + 1 = 7.3. Why the others are wrong: (A) This is the answer for three equally likely coupons (3 × (1 + 1/2 + 1/3)). The rare coupons here take longer. (B) Waits only for the rarest coupon (1/(1/6) = 6). The other coupons might be the last to arrive, so the true wait is longer. (D) Adds the individual waiting times 2 + 3 + 6. The coupons are collected at the same time, not one after another.",
      "difficulty": "hard",
      "source": "new-K17"
    }
  ],
  "random-permutations": [
    {
      "question": "Find D_6, the number of derangements of 6 objects.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 265,
        "tolerance": 0
      },
      "explanation": "D_6=265. Step 1: Use D_n=(n-1)(D_(n-1)+D_(n-2)) with D_4=9, D_5=44. Step 2: D_6=5 (44+9). Step 3: =5·53=265.",
      "difficulty": "medium",
      "source": "random-permutations-b04"
    },
    {
      "question": "A random permutation of 5 objects is chosen. What is the probability it has exactly 2 fixed points? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.166667,
        "tolerance": 0.00005
      },
      "explanation": "(C(5,2) D_3)/(120)=(1)/(6)≈0.1667. Step 1: Choose the 2 fixed positions: C(5,2)=10. Step 2: Derange the other 3: D_3=2. Step 3: Favourable 10·2=20 of 120: (20)/(120)=(1)/(6).",
      "difficulty": "medium",
      "source": "random-permutations-b05"
    },
    {
      "question": "Which statements about derangement numbers D_n are true? Select all that apply.",
      "options": [
        "D_n=(n-1)(D_(n-1)+D_(n-2))",
        "D_n=nD_(n-1)+(-1)^n",
        "D_n=n!/e exactly",
        "D_n/n!→ e^(-1) as n→∞"
      ],
      "answer": 0,
      "answers": [
        0,
        1,
        3
      ],
      "explanation": "Answer (A, B, D). A, B, D are true; D_n is only the integer nearest to n!/e. Step 1: A: check D_5=4(9+2)=44. Step 2: B: check D_4=4·2+1=9 and D_5=5·9-1=44. Step 3: C is false: n!/e is not an integer, e.g. 4!/e≈8.83. Step 4: D follows from D_n/n!=Σ_(k≤ n)(-1)^k/k!→ e^(-1). The remaining option is wrong because (C) is not exact: D_n is the nearest integer to n!/e for n≥1, while D_n/n! approaches e^(−1). The recurrence and limit in (A), (B) and (D) are valid.",
      "difficulty": "medium",
      "source": "random-permutations-b06"
    },
    {
      "question": "A uniformly random permutation π of {1, 2, 3, 4, 5} is chosen. What is the probability that π(1) = 1 or π(2) = 2 (or both)?",
      "options": [
        "7/20",
        "9/25",
        "2/5",
        "1/20"
      ],
      "answer": 0,
      "explanation": "Answer (A). P(π(1)=1) = 1/5 and P(π(2)=2) = 1/5. P(both) = 3!/5! = 1/20. By inclusion-exclusion P(union) = 1/5 + 1/5 − 1/20 = 7/20. Why the others are wrong: (B) Computes 1 − (4/5)² as if the two fixed points were independent. They are not: π(1) = 1 changes the chance that π(2) = 2. (C) Adds 1/5 + 1/5 and forgets to subtract the overlap. (D) This is P(both π(1) = 1 and π(2) = 2) = 3!/5!, just the overlap.",
      "difficulty": "medium",
      "source": "new-P16"
    },
    {
      "question": "What is the probability a uniform permutation of five objects has at least one fixed point?",
      "options": [
        "11/30",
        "1/5",
        "19/30",
        "4/5"
      ],
      "answer": 2,
      "explanation": "Answer (C). D₅=44, so the probability is 1−44/120=19/30. Why the others are wrong: (A) 11/30 is the probability of NO fixed point (D₅/5! = 44/120). (B) 1/5 is the chance that one particular object is fixed, not that at least one is. (D) 4/5 is the chance that one particular object is NOT fixed.",
      "difficulty": "hard",
      "source": "legacy-238"
    },
    {
      "question": "A uniformly random permutation of 6 objects is chosen. What is the probability that its cycle decomposition contains exactly one 2-cycle and one 4-cycle? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.125,
        "tolerance": 0.00005
      },
      "explanation": "A permutation with cycle type (2,4) is formed by choosing the two elements in the 2-cycle, then arranging the remaining four elements into one 4-cycle. There are C(6,2)=15 choices for the 2-cycle. The remaining four elements have (4−1)!=6 distinct 4-cycles. Thus there are 15·6=90 such permutations out of 6!=720, giving probability 90/720=1/8=0.125. The factor (4−1)! rather than 4! accounts for cyclic rotations representing the same cycle.",
      "difficulty": "hard",
      "source": "random-permutations-b07"
    },
    {
      "question": "In a random permutation sigma of n≥2 objects, a swap is a pair i<j with sigma(i)=j and sigma(j)=i. What is the expected number of swaps? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.5,
        "tolerance": 0.00005
      },
      "explanation": "C(n,2)·(1)/(n(n-1))=(1)/(2). Step 1: For a fixed pair (i,j), the number of permutations with sigma(i)=j,sigma(j)=i is (n-2)!. Step 2: So the probability is ((n-2)!)/(n!)=(1)/(n(n-1)). Step 3: There are C(n,2) pairs; by linearity E=C(n,2)·(1)/(n(n-1))=(1)/(2), whatever n is.",
      "difficulty": "hard",
      "source": "random-permutations-b08"
    },
    {
      "question": "How many permutations of 7 objects have exactly 3 fixed points?",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 315,
        "tolerance": 0
      },
      "explanation": "C(7,3)D_4=35·9=315. Step 1: Choose which 3 positions are fixed: C(7,3)=35. Step 2: The remaining 4 must have no fixed point: D_4=9. Step 3: 35·9=315.",
      "difficulty": "hard",
      "source": "random-permutations-b09"
    },
    {
      "question": "In a uniformly random permutation π of {1, 2, …, 6}, let X be the number of positions i with π(i) = i. What is Var(X)?",
      "options": [
        "0.167",
        "1.000",
        "0.667",
        "0.833"
      ],
      "answer": 1,
      "explanation": "Answer (B). Each indicator has variance (1/6)(5/6), and the 6 of them give 5/6. Any two indicators have covariance 1/30 − 1/36 = 1/180, and there are 30 ordered pairs, which adds 30/180 = 1/6. Total: 5/6 + 1/6 = 1. (In fact Var = 1 for every n ≥ 2.) Why the others are wrong: (A) Uses Var of each indicator = p² instead of p(1−p), then adds. (C) Adds the variances (5/6) and then subtracts the covariance contribution instead of adding it. (D) Treats the 6 indicators as independent (binomial variance 6 · 1/6 · 5/6). They are slightly positively correlated.",
      "difficulty": "hard",
      "source": "new-N14"
    },
    {
      "question": "A permutation of {1, 2, …, 10} is chosen uniformly at random. What is the expected number of cycles in its cycle decomposition?",
      "options": [
        "2.929",
        "1.000",
        "5.000",
        "3.679"
      ],
      "answer": 0,
      "explanation": "Answer (A). Say that element k “starts a cycle” if it is the smallest element of its cycle. Building the cycle of k one step at a time, this has probability 1/k. By linearity, E[number of cycles] = 1 + 1/2 + … + 1/10 = H₁₀ ≈ 2.929. Why the others are wrong: (B) Assumes the permutation is typically one big cycle. A random permutation usually has several. (C) Takes n/2, as if each cycle had length 2 on average. (D) Uses n/e, which is the expected number of fixed points scaled up. It is not the expected number of cycles.",
      "difficulty": "hard",
      "source": "new-K27"
    },
    {
      "question": "100 passengers board a plane with 100 seats, one at a time in order of their seat numbers. The first passenger ignores his ticket and sits in a uniformly random seat. Each later passenger sits in his own seat if it is free, and otherwise picks uniformly at random among the free seats. What is the probability that the last passenger gets his own seat?",
      "options": [
        "1/100",
        "49/100",
        "1/2",
        "99/100"
      ],
      "answer": 2,
      "explanation": "Answer (C). Only two seats matter: seat 1 (the first passenger’s own) and seat 100 (the last passenger’s). Whenever a displaced passenger chooses, he is equally likely to pick seat 1 or seat 100, among those two, if both are free. If seat 1 is taken first, everyone after sits in their own seat, including passenger 100. If seat 100 is taken first, passenger 100 loses it. By symmetry these happen with equal probability, so the answer is 1/2. Why the others are wrong: (A) Treats the last passenger’s seat as one of 100 equally likely seats. Passengers who find their seat taken do not choose uniformly among all seats. (B) Splits 99 other seats evenly and halves, which does not follow from the boarding rule. (D) Assumes only the first passenger is displaced and everyone else is fine. Displaced passengers can displace others in turn.",
      "difficulty": "hard",
      "source": "new-F05"
    },
    {
      "question": "A well-shuffled 52-card deck is turned over one card at a time. What is the probability that the card immediately after the first ace is the ace of spades?",
      "options": [
        "1/52",
        "1/13",
        "1/51",
        "1/68"
      ],
      "answer": 0,
      "explanation": "Answer (A). Count decks where the ace of spades immediately follows the first ace. Delete the ace of spades. This leaves a 51-card ordering. Put the ace of spades back right after that ordering's first ace. This is a one-to-one match between 51-card orderings and such decks, so there are 51! of them out of 52!. The probability is 1/52, the same as for the two of clubs. Why the others are wrong: (B) This is the chance that the next card is some ace, mixed up with the chance of one specific ace. (C) Treats the next card as uniform over the 51 cards left after the first ace, but the first ace could itself have been the ace of spades. (D) (3/4)(1/51): only counts the case where the first ace is not the ace of spades, then divides by 51. It misses that the remaining cards are not uniform.",
      "difficulty": "hard",
      "source": "new-P15"
    },
    {
      "question": "Four candidates arrive one at a time in a uniformly random order, and you can only compare each with those already seen. You must choose one, and you cannot go back. Your rule: reject the first candidate, then accept the first later candidate who is better than everyone seen so far. If there is none, you end up with the last candidate. What is the probability that you end up with the best candidate?",
      "options": [
        "0.368",
        "0.417",
        "0.458",
        "0.250"
      ],
      "answer": 2,
      "explanation": "Answer (C). Say the best candidate is at position k (probability 1/4 each). You pick them only if the best of the first k−1 candidates is the one you skipped at position 1. That has probability 1/(k−1) for k ≥ 2 and 0 for k = 1. So P = (1/4)(1/1 + 1/2 + 1/3) = 11/24 ≈ 0.458. Brute force over all 24 orders gives the same. Why the others are wrong: (A) Applies the large-n limit 1/e. For n = 4 the exact value is different. (B) This is what you get by rejecting the first two candidates (5/12), not the first one. (D) This is the chance of picking the best at random. The rule beats it.",
      "difficulty": "hard",
      "source": "new-P17"
    },
    {
      "question": "A permutation of {1, 2, …, 8} is chosen uniformly at random and split into cycles. What is the probability that the numbers 1 and 2 lie in the same cycle?",
      "options": [
        "1/8",
        "1/2",
        "1/7",
        "2/7"
      ],
      "answer": 1,
      "explanation": "Answer (B). Follow the cycle containing 1. Its length L is equally likely to be any of 1, …, 8. Given L, the other L − 1 members are a uniformly chosen set of L − 1 out of the other 7 numbers, so P(2 is among them) = (L − 1)/7. Averaging over L = 1..8: (1/8) Σ (L − 1)/7 = (1/8)(28/7) = 1/2. This is 1/2 for any n ≥ 2. Why the others are wrong: (A) Takes 1/8, the chance of any one specific position for a number. (C) This is P(π(1) = 2). It only counts the case where 2 immediately follows 1. They may be several steps apart in the cycle. (D) Adds P(π(1) = 2) and P(π(2) = 1). It still ignores longer cycles through both numbers.",
      "difficulty": "hard",
      "source": "new-K26"
    },
    {
      "question": "100 prisoners numbered 1 to 100 must each find their own number inside one of 100 closed boxes, where the numbers are placed in the boxes in a uniformly random order. Each prisoner may open 50 boxes, and everyone must succeed. Beforehand they agree on this plan: prisoner k opens box k first, then the box whose number he just found, and so on. What is the probability that all 100 succeed?",
      "options": [
        "0.312",
        "0.000",
        "0.500",
        "0.688"
      ],
      "answer": 0,
      "explanation": "Answer (A). Following the numbers walks along a cycle of the permutation, so prisoner k succeeds exactly when his cycle has length at most 50. All succeed exactly when no cycle is longer than 50. The chance of a cycle of length k > 50 is 1/k, and these events are disjoint, so P(success) = 1 − (1/51 + … + 1/100) ≈ 1 − 0.688 = 0.312. Why the others are wrong: (B) This is (1/2)¹⁰⁰, the chance if every prisoner opened 50 boxes at random. Following the numbers makes the prisoners’ outcomes strongly linked. (C) Assumes a fifty-fifty outcome. The cycle plan gives a probability far from 1/2. (D) This is the chance that the plan fails (that some cycle is longer than 50). The question asks for success.",
      "difficulty": "hard",
      "source": "new-F04"
    }
  ],
  "conditional": [
    {
      "question": "In the standard Monty Hall protocol, the host knows where the prize is, always opens a goat door and always offers a switch. What is the probability switching wins?",
      "options": [
        "1/2",
        "1/3",
        "2/3",
        "1"
      ],
      "answer": 2,
      "explanation": "Answer (C). Your initial choice is wrong with probability 2/3. In that case the host's forced reveal leaves the prize behind the other unopened door. Why the others are wrong: (A) 1/2 would follow if the two closed doors were equally likely. The host’s forced choice of a goat door breaks that symmetry. (B) 1/3 is the chance that the first pick is the prize, which is what staying wins. (D) Switching loses whenever the first pick was already the prize, which has probability 1/3.",
      "difficulty": "medium",
      "source": "ch3-monty-hall"
    },
    {
      "question": "An urn starts with one red and one blue ball. Draw, replace, and add another ball of the colour drawn. What is the probability the second draw matches the first?",
      "options": [
        "1/2",
        "1/3",
        "3/4",
        "2/3"
      ],
      "answer": 3,
      "explanation": "Answer (D). After either first colour, the urn contains two of that colour and one of the other, so the conditional probability of a match is 2/3. Why the others are wrong: (A) 1/2 is the chance of the first colour on its own. The added ball makes a match more likely. (B) 1/3 is the chance of drawing the OTHER colour second. (C) 3/4 is the match chance after two same-colour additions, i.e. for the third draw.",
      "difficulty": "medium",
      "source": "ch3-polya-urn"
    },
    {
      "question": "A family has 3 children (each sex equally likely, independently). Given at least one is a girl, what is the probability at least two are girls? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.571429,
        "tolerance": 0.00005
      },
      "explanation": "(4)/(7)≈0.5714. Step 1: There are 8 equally likely outcomes; 7 have at least one girl (all but BBB). Step 2: At least two girls: GGG, GGB, GBG, BGG, i.e. 4 outcomes. Step 3: (4)/(7)≈0.5714.",
      "difficulty": "medium",
      "source": "conditional-b06"
    },
    {
      "question": "Bag 1 has 2 white and 8 black balls, bag 2 has 5 white and 5 black, bag 3 has 9 white and 1 black. A bag is chosen uniformly at random and a ball is drawn. Find P(white). Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.533333,
        "tolerance": 0.00005
      },
      "explanation": "(1)/(3)(0.2+0.5+0.9)≈0.5333. Step 1: Each bag has probability (1)/(3). Step 2: White probabilities: 0.2, 0.5, 0.9. Step 3: (1)/(3)(0.2+0.5+0.9)=(1.6)/(3)≈0.5333.",
      "difficulty": "medium",
      "source": "partitions-total-probability-b04"
    },
    {
      "question": "Three doors hide one car and two goats. You pick door 1. The host does not know where the car is: he opens door 2 or door 3 at random, opens door 3, and it happens to show a goat. What is the probability that switching to door 2 wins the car?",
      "options": [
        "1/2",
        "1/6",
        "1/3",
        "2/3"
      ],
      "answer": 0,
      "explanation": "Answer (A). Car at 1 and host opens door 3: 1/3 × 1/2 = 1/6. Car at 2 and host opens door 3 (goat): 1/3 × 1/2 = 1/6. Car at 3 would have shown the car, so that case is excluded. P(switch wins) = (1/6) / (1/6 + 1/6) = 1/2. A knowing host would open door 3 with probability 1 when the car is at 2, which is what pushes the answer to 2/3. Why the others are wrong: (B) This is the joint probability P(car at 2 and host opens 3). It was never divided by P(a goat is shown at door 3). (C) This is the probability that staying wins in the standard game. Here staying also wins with probability 1/2. (D) This is the answer when the host knows where the car is and always shows a goat. Here the host is ignorant, so his action carries less information.",
      "difficulty": "medium",
      "source": "new-P02"
    },
    {
      "question": "Two fair dice are rolled. Given that at least one of them shows a 6, what is the probability that the sum is at least 9?",
      "options": [
        "7/36",
        "7/11",
        "5/18",
        "2/3"
      ],
      "answer": 1,
      "explanation": "Answer (B). Outcomes with at least one 6: 11 (6 with the other die 1–5, in either order, plus (6,6)). Of these, the sum is at least 9 for (6,3),(3,6),(6,4),(4,6),(6,5),(5,6),(6,6): 7 outcomes. So P = 7/11. Why the others are wrong: (A) This is P(at least one 6 AND sum ≥ 9). It was never divided by P(at least one 6) = 11/36. (C) This is P(sum ≥ 9) = 10/36 with the information about the 6 ignored. (D) This is the answer if you are told that the first die in particular shows a 6. “At least one” includes more outcomes.",
      "difficulty": "medium",
      "source": "new-N03"
    },
    {
      "question": "Three prisoners A, B, C: exactly one (equally likely) has been pardoned, the other two will be executed. A asks the guard, who knows the outcome, to name one of the OTHER two who will be executed. If both are to be executed the guard picks one of them at random. The guard says “B will be executed”. What is the probability that A is the one pardoned?",
      "options": [
        "1/2",
        "2/3",
        "1/3",
        "1/6"
      ],
      "answer": 2,
      "explanation": "Answer (C). P(guard says B) = 1/3·(1/2) [A pardoned] + 1/3·1 [C pardoned, guard must say B] + 0 [B pardoned] = 1/2. P(A pardoned and says B) = 1/6. So P(A | says B) = (1/6)/(1/2) = 1/3. A's chance stays at 1/3, and C's rises to 2/3. Why the others are wrong: (A) Reasons that only A and C are left, so 50-50. But the guard could not have said “B” in every case, so the cases are not equally likely. (B) This is the probability that C is pardoned, not A. (D) This is P(A pardoned and guard says B) = 1/3 × 1/2, not divided by P(guard says B) = 1/2.",
      "difficulty": "medium",
      "source": "new-N05"
    },
    {
      "question": "A family has two children, each independently a boy or a girl with probability 1/2. You ring the doorbell and one of the two children, chosen at random, opens the door. It is a boy. What is the probability that both children are boys?",
      "options": [
        "1/3",
        "1/2",
        "1/4",
        "2/3"
      ],
      "answer": 1,
      "explanation": "Answer (B). The child at the door is a boy with probability 1/2 in every family type that contains a boy, weighted by how many boys the family has. Two-boy family: door-opener is a boy with probability 1. One-boy family: 1/2. Girl-girl: 0. P(two boys and boy at door) = 1/4·1 = 1/4. P(boy at door) = 1/4·1 + 1/2·1/2 = 1/2. Answer = (1/4)/(1/2) = 1/2. Why the others are wrong: (A) This is the answer if someone TELLS you “at least one is a boy”. Here a random child showed up, which is information about that child only. (C) This is P(two boys) before any observation. (D) This is P(exactly one boy | at least one boy), the complement of the told-at-least-one answer.",
      "difficulty": "medium",
      "source": "new-N06"
    },
    {
      "question": "Three boxes each hold two coins: one box has two gold coins, one has two silver coins, and one has one gold and one silver. A box is chosen at random and a coin is drawn at random from it. The coin is gold. What is the probability that the other coin in the same box is also gold?",
      "options": [
        "2/3",
        "1/6",
        "1/3",
        "1/2"
      ],
      "answer": 0,
      "explanation": "Answer (A). There are 3 gold coins and each is equally likely to be the one drawn. Two of them belong to the gold-gold box (the other coin is gold), one belongs to the mixed box (the other is silver). So P = 2/3. Why the others are wrong: (B) This is P(mixed box and the gold coin was drawn), one of the cases, not divided by P(gold drawn). (C) This is P(the gold-gold box was chosen), the prior. A gold draw makes that box more likely. (D) Reasons that the box is either gold-gold or mixed, so 50-50. The gold-gold box has two gold coins that could have been drawn, so it is twice as likely.",
      "difficulty": "medium",
      "source": "new-F10"
    },
    {
      "question": "Two cards are dealt from a deck. Given that the second card is an ace, what is the probability the first card is an ace? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.058824,
        "tolerance": 0.00005
      },
      "explanation": "(3)/(51)=(1)/(17)≈0.0588. Step 1: P(A_1∩ A_2)=(4)/(52)·(3)/(51). Step 2: By symmetry P(A_2)=(4)/(52). Step 3: P(A_1| A_2)=((4/52)(3/51))/(4/52)=(3)/(51)=(1)/(17)≈0.0588. The order of dealing does not matter.",
      "difficulty": "hard",
      "source": "conditional-b07"
    },
    {
      "question": "For events with P(B)>0, which statements are always true? Select all that apply.",
      "options": [
        "P(A| B)+P(A^c| B)=1",
        "P(A∩ B| B)=P(A| B)",
        "P(A| B)=P(B| A)",
        "If A⊆ B then P(A| B)=(P(A))/(P(B))"
      ],
      "answer": 0,
      "answers": [
        0,
        1,
        3
      ],
      "explanation": "Answer (A, B, D). A, B, D are true; C reverses the conditional. Step 1: A: P(·| B) is a probability, so complements add to 1. Step 2: B: A∩ B∩ B=A∩ B, so both sides equal (P(A∩ B))/(P(B)). Step 3: C is false in general (the numerators agree but denominators P(B) and P(A) differ). Step 4: D: if A⊆ B then A∩ B=A. The remaining option is wrong because (C) reverses the conditioning event; P(A|B) and P(B|A) generally have different denominators. (A), (B) and (D) follow directly from conditional probability and A⊆B.",
      "difficulty": "hard",
      "source": "conditional-b09"
    },
    {
      "question": "A fair die is rolled; if it shows k, then k fair coins are flipped. Find the probability that all the coins show heads. Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.164062,
        "tolerance": 0.00005
      },
      "explanation": "(1)/(6)Σ_(k=1)^6 2^(-k)=(21)/(128)≈0.1641. Step 1: Partition by the die result k, each with probability (1)/(6). Step 2: Given k, all heads has probability 2^(-k). Step 3: (1)/(6)((1)/(2)+(1)/(4)+(1)/(8)+(1)/(16)+(1)/(32)+(1)/(64))=(1)/(6)·(63)/(64)=(21)/(128)≈0.1641.",
      "difficulty": "hard",
      "source": "partitions-total-probability-b07"
    },
    {
      "question": "A coin is chosen with P(H)=0.2, 0.5 or 0.8, each with probability (1)/(3), and flipped twice. Find P(two heads). Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.31,
        "tolerance": 0.00005
      },
      "explanation": "(1)/(3)(0.04+0.25+0.64)=0.31. Step 1: Given the coin, flips are independent: p^2 for two heads. Step 2: Squares: 0.04, 0.25, 0.64. Step 3: Average: (0.93)/(3)=0.31. Note 0.31>0.25=P(H)^2, since the flips share the coin.",
      "difficulty": "hard",
      "source": "partitions-total-probability-b08"
    },
    {
      "question": "Assume daily weather follows a time-homogeneous first-order Markov chain with states rainy and sunny. The transition probabilities are P(rain tomorrow|rain today)=0.7 and P(rain tomorrow|sunny today)=0.2. Monday is rainy. Find the probability Wednesday is rainy. Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.55,
        "tolerance": 0.00005
      },
      "explanation": "0.7·0.7+0.3·0.2=0.55. Step 1: Partition on Tuesday: rain (0.7) or sunny (0.3), given rain on Monday. Step 2: If Tuesday is rainy, Wednesday is rainy with 0.7; if sunny, with 0.2. Step 3: 0.7·0.7+0.3·0.2=0.49+0.06=0.55.",
      "difficulty": "hard",
      "source": "partitions-total-probability-b09"
    },
    {
      "question": "A family has two children. You learn that at least one of them is a boy born on a Tuesday. For each child, assume sex and day of birth are independent, with boy/girl and each of the 7 weekdays equally likely; assume the two children’s sex-and-weekday pairs are independent. What is the probability that both children are boys?",
      "options": [
        "1/3",
        "13/27",
        "1/2",
        "14/27"
      ],
      "answer": 1,
      "explanation": "Answer (B). Each child is one of 14 equally likely types (boy/girl × 7 days), so there are 14×14 = 196 ordered pairs. Pairs with at least one boy-born-Tuesday: 196 − 13×13 = 27. Of those, both children are boys: 7×7 − 6×6 = 13. So P = 13/27. Why the others are wrong: (A) Uses only “at least one boy” and throws the Tuesday detail away. The Tuesday condition changes the set of outcomes being conditioned on; it cannot be discarded as irrelevant. (C) Treats the other child as untouched by the information. That is only true if you were told about one specific child (e.g. the elder). (D) Right denominator, but counts the outcome (boy-Tuesday, boy-Tuesday) twice in the numerator.",
      "difficulty": "hard",
      "source": "new-P01"
    },
    {
      "question": "Two suppliers provide 70% and 30% of a factory's components. Their defect rates are 2% and 6%, respectively. Given that a component is defective, what is the probability it came from the second supplier?",
      "options": [
        "0.3000",
        "0.4375",
        "0.5625",
        "0.7000"
      ],
      "answer": 2,
      "explanation": "The joint probability of supplier 2 and a defect is 0.30·0.06=0.018. The total defect probability is 0.70·0.02+0.30·0.06=0.032. The posterior is 0.018/0.032=0.5625. (A) is the prior supplier share; (B) is the complementary posterior; (D) is neither the prior nor the posterior. Why the other options are wrong: (A) This is the prior probability of supplier 2, before observing a defect. (B) This is the posterior probability of supplier 1, the complementary event. (D) It is not obtained from either the prior or the correctly normalised joint defect probabilities.",
      "difficulty": "hard",
      "source": "new-P11"
    },
    {
      "question": "There are 6 doors: one hides a car, five hide goats. You pick door 1. The host does not know where the car is. He opens 4 of the other 5 doors at random, and all four show goats. What is the probability that the one other closed door hides the car?",
      "options": [
        "1/6",
        "1/2",
        "5/6",
        "1/5"
      ],
      "answer": 1,
      "explanation": "Answer (B). Take door 2 as the one left closed. Car at 1 and the host leaves door 2 closed: 1/6 × 1/5. Car at 2 and the host leaves door 2 closed: 1/6 × 1/5. If the car were behind any of the four opened doors it would have shown, so those cases are excluded. The two surviving cases are equally likely, so the answer is 1/2 for any number of doors. A knowing host would leave the car's door closed every time, which is what gives 5/6. Why the others are wrong: (A) This is the chance for any door before anything is opened. Four goats appearing is strong evidence and must be used. (C) This is the answer if the host knows and deliberately avoids the car. Here he opened doors at random, so four goats is much less informative. (D) Spreads the probability evenly over the 5 doors you did not pick, as if no door had been opened.",
      "difficulty": "hard",
      "source": "new-N01"
    },
    {
      "question": "An urn holds 1 red and 1 blue ball. A ball is drawn at random and returned together with one more ball of the same colour. This is repeated. What is the probability that the THIRD ball drawn is red?",
      "options": [
        "1/2",
        "1/4",
        "2/3",
        "3/4"
      ],
      "answer": 0,
      "explanation": "Answer (A). The sequence of draws in a Pólya urn is exchangeable, so every draw has the same unconditional distribution as the first one: P(red) = 1/2. Direct check: summing over the 8 colour sequences of three draws, the probabilities of those with a red third ball add up to 1/2. Why the others are wrong: (B) This is the probability that all three draws are red (1/2 × 2/3 × 3/4). (C) This is the probability that the second ball is red GIVEN that the first was red. It uses the wrong draw and a conditional. (D) This is the probability that the third ball is red GIVEN that the first two were red. Without that information the answer is lower.",
      "difficulty": "hard",
      "source": "new-K28"
    },
    {
      "question": "In craps you roll two dice. On the first roll, a total of 7 or 11 wins and a total of 2, 3 or 12 loses. Any other total becomes your “point”, and you keep rolling until either the point comes up again (you win) or a 7 comes up (you lose). What is the probability that you win?",
      "options": [
        "0.222",
        "0.493",
        "0.455",
        "0.500"
      ],
      "answer": 1,
      "explanation": "Answer (B). First roll: P(7 or 11) = 8/36. For a point p, the point beats a 7 with probability ways(p)/(ways(p) + 6): 3/9 for 4 and 10, 4/10 for 5 and 9, 5/11 for 6 and 8. Weighting by the chance of each point: 8/36 + 2(3/36)(1/3) + 2(4/36)(2/5) + 2(5/36)(5/11) = 244/495 ≈ 0.4929. Why the others are wrong: (A) This is the chance of winning on the very first roll (7 or 11). It ignores wins through a point. (C) Treats every point as if it were 6 or 8, using 5/11 for all of them. (D) Assumes a fair game. The house has a small edge.",
      "difficulty": "hard",
      "source": "new-F07"
    }
    ,
    {
          "question": "Given P(A)=0.6, P(B|A)=0.5, P(C|A∩B)=0.2 and P(C|A∩Bᶜ)=0.4, which ordered pair equals (P(A∩B∩C), P(C|A))?",
          "options": [
                "(0.06, 0.30)",
                "(0.06, 0.20)",
                "(0.12, 0.30)",
                "(0.06, 0.40)"
          ],
          "answer": 0,
          "explanation": "Answer (A). The chain rule gives P(A∩B∩C)=0.6·0.5·0.2=0.06. Within A, B and Bᶜ form a partition, so P(C|A)=0.2·0.5+0.4·0.5=0.30. The chain rule and conditional total probability do not require independence. Why the other options are wrong: (B) reports P(C|A∩B) as though it were the mixture P(C|A). (C) uses an incorrect chain-rule factor, producing 0.12 rather than 0.06. (D) uses the conditional rate on A∩Bᶜ alone and ignores the B-branch weight.",
          "difficulty": "hard",
          "source": "ch2-conditional-01"
    },
    {
          "question": "Fix B with P(B)>0 and define Q(A)=P(A∩B)/P(B). For pairwise disjoint events A₁,A₂,…, which identity establishes countable additivity of Q?",
          "options": [
                "Q(⋃Aᵢ)=ΣP(Aᵢ)/P(B)",
                "Q(⋃Aᵢ)=P(B)/ΣP(Aᵢ∩B)",
                "Q(⋃Aᵢ)=ΣP(Aᵢ∩B)/P(B)",
                "Q(⋃Aᵢ)=P(⋃Aᵢ)"
          ],
          "answer": 2,
          "explanation": "Answer (C). The intersections Aᵢ∩B remain pairwise disjoint and their union is B∩(⋃Aᵢ). Countable additivity of P gives P(B∩(⋃Aᵢ))=ΣP(Aᵢ∩B); dividing by P(B) proves the identity. Why the other options are wrong: (A) replaces each intersection Aᵢ∩B with Aᵢ, so it omits the conditioning event. (B) reverses the numerator and denominator. (D) gives the ordinary probability P(⋃Aᵢ), not the conditional probability Q(⋃Aᵢ), because it omits division by P(B). Only (C) follows from countable additivity applied to the disjoint sets Aᵢ∩B.",
          "difficulty": "hard",
          "source": "ch2-conditional-02"
    },
    {
      "question": "There are six doors, one hiding a car and five hiding goats. You choose door 1. The host knows where the car is, always opens four goat doors among the other five, and leaves one other door closed. You switch to that remaining door. What is the probability that you win?",
      "options": [
        "5/6",
        "1/6",
        "2/3",
        "4/5"
      ],
      "answer": 0,
      "explanation": "Answer (A). Your initial choice is wrong with probability 5/6. If it is wrong, the host has exactly four goat doors available among the other five and must open all four, so the remaining closed door contains the car. Switching therefore wins whenever the initial choice was wrong, with probability 5/6. Why the other options are wrong: (B) is the probability that your initial choice was already correct, which is when switching loses. (C) is the standard three-door result and does not account for five initial alternatives. (D) confuses the four opened goat doors with a probability of 4/5; the winning event is determined by whether the initial choice was correct.",
      "difficulty": "hard",
      "source": "ch2-conditional-03"
    },
    {
      "question": "Let X and Y be independent Uniform(0,1) random variables. Given that X<Y, what is P(X<1/4)?",
      "options": [
        "7/32",
        "1/4",
        "7/16",
        "9/16"
      ],
      "answer": 2,
      "explanation": "Answer (C). By symmetry, P(X<Y)=1/2. The joint event has probability P(X<1/4, X<Y)=∫₀^(1/4)P(Y>x)dx=∫₀^(1/4)(1−x)dx=7/32. Therefore P(X<1/4|X<Y)=(7/32)/(1/2)=7/16. Why the other options are wrong: (A) is the joint probability before dividing by P(X<Y). (B) is the unconditional probability P(X<1/4), ignoring the information X<Y. (D) is the complementary conditional probability P(X≥1/4|X<Y).",
      "difficulty": "hard",
      "source": "ch2-conditional-04"
    }
  ],
  "conditional-independence": [
    {
      "question": "Which statement is true in general?",
      "options": [
        "A⊥ B | C implies A⊥ B",
        "Neither implication holds in general",
        "A⊥ B implies A⊥ B | C",
        "Both are always true"
      ],
      "answer": 1,
      "explanation": "Answer (B). A hidden randomly selected coin gives conditional independence but dependence overall. Conversely, two independent fair flips become dependent after conditioning on exactly one head. Neither implication holds in general. Why the others are wrong: (A) False: pick a fair or a biased coin at random and flip it twice. The flips are independent given the coin but dependent overall. (C) False: two independent fair flips become dependent once you condition on “exactly one head”. (D) Both implications fail, as the two examples show.",
      "difficulty": "medium",
      "source": "conditional-independence-q2"
    },
    {
      "question": "Two fair coins are tossed. Let A be first coin heads, B second coin heads, and C exactly one head. Find P(A∩ B | C).",
      "options": [
        "0.25",
        "0.50",
        "0.33",
        "0.00"
      ],
      "answer": 3,
      "explanation": "Answer (D). A∩ B means both flips are heads, which is impossible when C (exactly one head) is known. Thus the conditional probability is 0. Why the others are wrong: (A) 0.25 is P(A ∩ B) with no conditioning on C. (B) 0.50 is P(A | C), the chance that the first coin is heads given exactly one head. It is not the chance that both are heads. (C) 1/3 is P(both heads | at least one head), a different condition from “exactly one head”.",
      "difficulty": "medium",
      "source": "conditional-independence-q3"
    },
    {
      "question": "A and B are independent events. Which pairs are also independent? Select all that apply.",
      "options": [
        "A and B^c",
        "A^c and B^c",
        "A and A (when 0<P(A)<1)",
        "A∩ B and A∪ B (when 0<P(A),P(B)<1)"
      ],
      "answer": 0,
      "answers": [
        0,
        1
      ],
      "explanation": "Answer (A, B). Complements of independent events stay independent. Step 1: A: P(A∩ B^c)=P(A)-P(A∩ B)=P(A)(1-P(B))=P(A)P(B^c). Step 2: B: apply the same argument again to the pair (A,B^c). Step 3: C is false: P(A∩ A)=P(A), which is not P(A)^2 when 0<P(A)<1. Step 4: D is false when 0<P(A),P(B)<1. Put X=A∩B and Y=A∪B. Then X⊆Y, P(X)=P(A)P(B)>0, and P(Y)=P(A)+P(B)−P(A)P(B)<1. Hence P(X∩Y)=P(X)≠P(X)P(Y), so X and Y are dependent. The remaining option is wrong because (C) compares A with itself: P(A∩A)=P(A), which equals P(A)^2 only when P(A)=0 or 1.",
      "difficulty": "medium",
      "source": "independence-b03"
    },
    {
      "question": "Three independent events each have probability (1)/(3). What is the probability exactly one of them occurs? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.444444,
        "tolerance": 0.00005
      },
      "explanation": "3·(1)/(3)·((2)/(3))^2=(4)/(9)≈0.4444. Step 1: Choose which event occurs: 3 ways. Step 2: That event occurs ((1)/(3)) and the other two do not ((2)/(3) each). Step 3: 3·(1)/(3)·(4)/(9)=(4)/(9)≈0.4444.",
      "difficulty": "medium",
      "source": "independence-b05"
    },
    {
      "question": "Roll two fair dice. A = first die odd, B = second die odd, C = sum odd. Which is correct?",
      "options": [
        "A, B and C are mutually independent",
        "A, B and C are not even pairwise independent",
        "A and C are dependent on each other",
        "A, B and C are pairwise independent but not mutually independent"
      ],
      "answer": 3,
      "explanation": "Answer (D). Each pair has probability (1)/(4), but P(A∩ B∩ C)=0. Step 1: Each event has probability (1)/(2). P(A∩ B)=(1)/(4). Step 2: P(A∩ C): first odd and sum odd means second even, probability (1)/(4). Likewise P(B∩ C)=(1)/(4). So all pairs are independent. Step 3: But if A and B both happen, the sum is even, so P(A∩ B∩ C)=0≠(1)/(8). Step 4: Hence pairwise but not mutual independence. Why the others are wrong: (A) Mutual independence would need P(A ∩ B ∩ C) = 1/8, but it is 0. (B) Every pair is independent: each pair of events has probability 1/4 = (1/2)(1/2). (C) P(A ∩ C) = 1/4 = P(A)P(C), so A and C are independent.",
      "difficulty": "medium",
      "source": "independence-b06"
    },
    {
      "question": "A bag holds a fair coin and a coin with P(H) = 0.9. One coin is chosen at random. It is tossed twice. Given that the biased coin was chosen, what is P(H₁ ∩ H₂ | biased)?",
      "options": [
        "0.45",
        "0.9",
        "0.81",
        "0.53"
      ],
      "answer": 2,
      "explanation": "Answer (C). 0.9×0.9=0.81. Step 1: Given the coin, the flips are independent. Step 2: Multiply: 0.9×0.9=0.81. Step 3: 0.53 is the unconditional P(H_1∩ H_2). Why the others are wrong: (A) 0.45 = 0.9 × 0.5 mixes in the 1/2 chance of choosing the biased coin. The question already assumes that choice. (B) 0.9 is the chance of heads on ONE toss. Two heads need the product. (D) 0.53 is the unconditional chance of two heads, averaged over which coin was chosen.",
      "difficulty": "medium",
      "source": "repair-302"
    },
    {
      "question": "A bag holds a fair coin and a coin with P(H) = 0.9. One coin is chosen at random. It is tossed once and shows heads. What is the probability that the biased coin was chosen? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.642857,
        "tolerance": 0.00005
      },
      "explanation": "(0.45)/(0.7)=(9)/(14)≈0.6429. Step 1: Bayes: P(biased| H_1)=(P(H_1|biased)P(biased))/(P(H_1)). Step 2: Numerator: 0.9×(1)/(2)=0.45. Denominator: P(H_1)=0.7. Step 3: (0.45)/(0.7)=(9)/(14)≈0.6429.",
      "difficulty": "medium",
      "source": "repair-303"
    },
    {
      "question": "A bag holds a fair coin and a coin with P(H) = 0.9. One coin is chosen at random. The chosen coin is tossed three times. What is the probability of three heads? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.427,
        "tolerance": 0.00005
      },
      "explanation": "(1)/(2)(0.125)+(1)/(2)(0.729)=0.427. Step 1: Fair coin: 0.5^3=0.125. Step 2: Biased coin: 0.9^3=0.729. Step 3: Total probability: (1)/(2)(0.125+0.729)=0.427.",
      "difficulty": "medium",
      "source": "repair-304"
    },
    {
      "question": "A bag holds a fair coin and a coin with P(H) = 0.9. One coin is chosen at random. The chosen coin is tossed twice (H₁ and H₂ are heads on toss 1 and toss 2). Which statements are true? Select all that apply.",
      "options": [
        "H_1 and H_2 are independent given which coin was chosen.",
        "H_1 and H_2 are independent without knowing the coin.",
        "P(H_2| H_1)>P(H_2).",
        "Seeing H_1 changes the probability the biased coin was chosen."
      ],
      "answer": 0,
      "answers": [
        0,
        2,
        3
      ],
      "explanation": "Answer (A, C, D). A, C, D are true; B is false. Step 1: A holds by the definition of the experiment. Step 2: B is false: P(H_1∩ H_2)=0.53≠0.49=0.7·0.7. Step 3: C: P(H_2| H_1)=0.53/0.7≈0.757>0.7. Step 4: D: it rises from (1)/(2) to (9)/(14). The remaining option is wrong because (B) marginalising over the unknown coin creates dependence: observing a head makes the biased coin more likely, which raises the chance of another head. Conditional independence given the coin choice does not imply unconditional independence.",
      "difficulty": "medium",
      "source": "repair-305"
    },
    {
      "question": "A disease has prevalence 2%. The test is always positive for the sick and positive for 5% of the healthy. A person tests positive. Find the probability they are sick. Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.289855,
        "tolerance": 0.00005
      },
      "explanation": "(0.02)/(0.02+0.98·0.05)≈0.2899. Step 1: Numerator: P(+| D)P(D)=1×0.02=0.02. Step 2: Denominator: 0.02+0.98×0.05=0.069. Step 3: (0.02)/(0.069)≈0.2899. Low prevalence keeps the posterior small.",
      "difficulty": "medium",
      "source": "bayes-foundations-b04"
    },
    {
      "question": "Machines M_1,M_2,M_3 make 60%,30%,10% of items with defect rates 1%,2%,5%. An item is defective. Find the probability it came from M_3. Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.294118,
        "tolerance": 0.00005
      },
      "explanation": "(0.005)/(0.017)=(5)/(17)≈0.2941. Step 1: Paths to defective: 0.006, 0.006, 0.005. Step 2: P(D)=0.017. Step 3: P(M_3| D)=(0.005)/(0.017)=(5)/(17)≈0.2941.",
      "difficulty": "medium",
      "source": "bayes-foundations-b05"
    },
    {
      "question": "A bag holds a fair coin and a two-headed coin. One is chosen at random and flipped once, giving heads. What is the probability it is the two-headed coin?",
      "options": [
        "(1)/(2)",
        "(3)/(4)",
        "(2)/(3)",
        "1"
      ],
      "answer": 2,
      "explanation": "Answer (C). (1/2)/(3/4)=(2)/(3). Step 1: P(H|two-headed)P(two-headed)=1·(1)/(2)=(1)/(2). Step 2: P(H)=(1)/(2)·(1)/(2)+(1)/(2)·1=(3)/(4). Step 3: (1/2)/(3/4)=(2)/(3). Why the others are wrong: (A) 1/2 is the prior. A head is evidence for the two-headed coin. (B) 3/4 is the overall chance of heads, not the posterior. (D) A fair coin also lands heads half the time, so one head cannot prove the coin is two-headed.",
      "difficulty": "medium",
      "source": "bayes-foundations-b06"
    },
    {
      "question": "A bag holds a fair coin and a two-headed coin. One coin is chosen at random and tossed twice, and both tosses are heads. What is the probability that it is the two-headed coin? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.8,
        "tolerance": 0.00005
      },
      "explanation": "(0.5)/(0.625)=0.8. Step 1: Two-headed: (1)/(2)·1=0.5. Step 2: Fair: (1)/(2)·(1)/(4)=0.125, so P(HH)=0.625. Step 3: (0.5)/(0.625)=0.8. Each extra head is more evidence.",
      "difficulty": "medium",
      "source": "repair-315"
    },
    {
      "question": "A bag holds a fair coin and a coin with P(H) = 0.9. One coin is chosen at random and tossed twice. Given that the first toss is heads, what is the probability that the second toss is also heads?",
      "options": [
        "0.757",
        "0.500",
        "0.700",
        "0.900"
      ],
      "answer": 0,
      "explanation": "Answer (A). P(H₁) = ½(0.5) + ½(0.9) = 0.70. P(H₁ ∩ H₂) = ½(0.25) + ½(0.81) = 0.53. So P(H₂ | H₁) = 0.53/0.70 ≈ 0.757. Why the others are wrong: (B) Treats the two tosses as independent. They are independent only given the coin, and a first head makes the biased coin more likely. (C) This is P(H₂) = P(H₁) = 0.7, the chance of heads before seeing the first toss. (D) Assumes the first head proves the coin is the biased one. It only makes it more likely (0.45/0.70 ≈ 0.64).",
      "difficulty": "hard",
      "source": "repair-284"
    },
    {
      "question": "A 2-out-of-3 system has independent components, each with reliability 0.9. What is its reliability?",
      "options": [
        "0.972",
        "0.729",
        "0.900",
        "0.990"
      ],
      "answer": 0,
      "explanation": "Answer (A). It works with exactly two or exactly three components: 3(0.9²)(0.1)+0.9³=0.243+0.729=0.972. Why the others are wrong: (B) 0.9³ is the chance that all three components work. It counts only one of the successful outcomes. (C) 0.9 is one component’s reliability. Redundancy improves on it. (D) 0.99 is the reliability when only ONE of two components is needed (1 − 0.1²). Here two of three must work.",
      "difficulty": "hard",
      "source": "ch4-k-out-of-n"
    },
    {
      "question": "A system works if component 1 works and at least one of components 2 and 3 works. The components fail independently, with reliabilities 0.9, 0.8, 0.7. Find the probability the system works. Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.846,
        "tolerance": 0.00005
      },
      "explanation": "0.9 (1-0.2·0.3)=0.846. Step 1: The parallel pair (2,3) works with probability 1-(0.2)(0.3)=0.94. Step 2: Component 1 is in series with that pair, so multiply by independence. Step 3: 0.9×0.94=0.846.",
      "difficulty": "hard",
      "source": "independence-b07"
    },
    {
      "question": "Which statements about independence are true? Select all that apply.",
      "options": [
        "For a mutually independent family, the product rule holds for every finite subcollection of size at least two.",
        "Pairwise independence guarantees independence of the full family.",
        "A null event is independent of every event.",
        "A probability-one event is independent of every event."
      ],
      "answer": 0,
      "answers": [
        0,
        2,
        3
      ],
      "explanation": "Answer (A, C, D). A, C, D true; B is false (two-dice example). Step 1: A: there are 2^n subsets, minus the empty set and the n singletons. Step 2: B is false: first die odd, second die odd, sum odd is pairwise but not mutually independent. Step 3: C: P(A∩ B)=0=0·P(B). Step 4: D: P(A^c)=0 forces P(B∩ A^c)=0, so P(A∩ B)=P(B)=1·P(B). The remaining option is wrong because (B) pairwise independence does not imply mutual independence; the standard three-event parity construction is pairwise independent but not jointly independent. (A), (C) and (D) are true under the stated definitions.",
      "difficulty": "hard",
      "source": "independence-b09"
    },
    {
      "question": "Roll two fair dice. A = first die even, B = second die even, C = sum even. Find P(A∩ B| C). Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.5,
        "tolerance": 0.00005
      },
      "explanation": "(9/36)/(18/36)=(1)/(2). Step 1: P(C)=(18)/(36) (both odd or both even). Step 2: A∩ B∩ C=A∩ B (both even forces an even sum): (9)/(36). Step 3: P(A∩ B| C)=(9/36)/(18/36)=(1)/(2). Step 4: But P(A| C)P(B| C)=(1)/(2)·(1)/(2)=(1)/(4), so A,B are dependent given C although independent unconditionally.",
      "difficulty": "hard",
      "source": "conditional-independence-b07"
    },
    {
      "question": "A disease has prevalence 1%. A test is positive for 90% of the sick and for 10% of the healthy, and two tests on the same person are independent given their disease status. Both tests come back positive. What is the probability of disease? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.45,
        "tolerance": 0.00005
      },
      "explanation": "(0.0081)/(0.0081+0.0099)=0.45. Step 1: Numerator: P(D)·0.9^2=0.01×0.81=0.0081. Step 2: Healthy branch: P(D^c)·0.1^2=0.99×0.01=0.0099. Step 3: Posterior: (0.0081)/(0.0081+0.0099)=(0.0081)/(0.018)=0.45. Step 4: Odds check: prior 1:99, each positive multiplies by 9, so 81:99, i.e. 0.45.",
      "difficulty": "hard",
      "source": "conditional-independence-b08"
    },
    {
      "question": "A burglary B and an earthquake E are independent with P(B)=P(E)=0.1. The alarm A sounds exactly when B or E occurs. Find P(B| A). Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.526316,
        "tolerance": 0.00005
      },
      "explanation": "(0.1)/(0.19)=(10)/(19)≈0.5263. Step 1: P(A)=1-P(B^c)P(E^c)=1-0.81=0.19. Step 2: B⊆ A, so P(B∩ A)=P(B)=0.1. Step 3: P(B| A)=(0.1)/(0.19)=(10)/(19)≈0.5263. Step 4: If you also learn E occurred, P(B| A∩ E)=P(B)=0.1: B,E are independent but dependent given A.",
      "difficulty": "hard",
      "source": "conditional-independence-b09"
    },
    {
      "question": "40% of emails are spam. The word free appears in 50% of spam and 5% of non-spam. An email contains free. Find the probability it is spam. Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.869565,
        "tolerance": 0.00005
      },
      "explanation": "(0.2)/(0.2+0.03)≈0.8696. Step 1: Spam path: 0.4×0.5=0.20. Step 2: Non-spam path: 0.6×0.05=0.03. Step 3: (0.20)/(0.23)≈0.8696.",
      "difficulty": "hard",
      "source": "bayes-foundations-b08"
    },
    {
      "question": "An object is in region 1 with probability 0.6 and in region 2 otherwise. A search of region 1 finds the object, if it is there, with probability 0.8. The search finds nothing. Find the probability the object is in region 1. Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.230769,
        "tolerance": 0.00005
      },
      "explanation": "(0.6·0.2)/(0.6·0.2+0.4)≈0.2308. Step 1: Event N = search finds nothing. P(N| R_1)=0.2, P(N| R_2)=1. Step 2: P(N)=0.6×0.2+0.4×1=0.52. Step 3: P(R_1| N)=(0.12)/(0.52)≈0.2308 (down from the prior 0.6).",
      "difficulty": "hard",
      "source": "bayes-foundations-b09"
    },
    {
      "question": "A condition has prevalence 10%. A test is positive with probability 0.9 for people who have the condition and 0.1 for people who do not. A person takes the test twice; given their true status, the two results are independent. The first result is positive. What is the probability that the second result is also positive?",
      "options": [
        "0.18",
        "0.50",
        "0.81",
        "0.90"
      ],
      "answer": 1,
      "explanation": "Answer (B). P(first positive) = 0.1(0.9) + 0.9(0.1) = 0.18. P(both positive) = 0.1(0.9²) + 0.9(0.1²) = 0.081 + 0.009 = 0.09. So P(second positive | first positive) = 0.09/0.18 = 0.5. This is much higher than 0.18 because a first positive raises the chance that the person has the condition. Why the others are wrong: (A) This is P(second test positive) with no knowledge of the first result. The two results are independent only GIVEN the true status, not marginally. (C) This is 0.9², the chance that a person WITH the condition tests positive twice. It assumes the person has the condition. (D) This is P(positive | condition). It assumes the first positive proves the person has the condition.",
      "difficulty": "hard",
      "source": "new-M01"
    }
    ,
    {
          "question": "A latent state S is equally likely to be 0 or 1. Given S, X and Y are independent Bernoulli variables with success probability 0.1 when S=0 and 0.9 when S=1. What is Cov(X,Y)?",
          "options": [
                "0",
                "0.16",
                "0.25",
                "0.41"
          ],
          "answer": 1,
          "explanation": "Answer (B). Each marginal success probability is 0.5(0.1)+0.5(0.9)=0.5. The joint success probability is 0.5(0.1²)+0.5(0.9²)=0.41. Hence Cov(X,Y)=E[XY]−E[X]E[Y]=0.41−0.25=0.16. Conditional independence given S does not imply marginal independence. Why the other options are wrong: (A) assumes that conditional independence survives mixing over S. (C) is the product of the marginal means, not the covariance. (D) is the joint success probability E[XY], not Cov(X,Y); the product of means must be subtracted.",
          "difficulty": "hard",
          "source": "ch2-independence-01"
    },
    {
          "question": "Let X and Y be independent fair Bernoulli variables and condition on C={X≠Y}. Which statement is correct?",
          "options": [
                "P(X=1,Y=1|C)=1/4 and the conditional variables are independent",
                "P(X=1,Y=1|C)=0 while P(X=1|C)P(Y=1|C)=1/4",
                "P(X=1|C)=P(Y=1|C)=0",
                "The conditional variables remain independent because they were independent before conditioning"
          ],
          "answer": 1,
          "explanation": "Answer (B). Given C, the only possible outcomes are (0,1) and (1,0), each with probability 1/2. Both conditional marginals are 1/2, but the joint probability of (1,1) is zero. Thus conditioning has created dependence. Why the other options are wrong: (A) incorrectly retains the unconditional product probability after conditioning on an event that excludes (1,1). (C) confuses the conditional marginals with zero; each is 1/2. (D) assumes independence is preserved under arbitrary conditioning, which this collider event disproves.",
          "difficulty": "hard",
          "source": "ch2-independence-02"
    },
    {
      "question": "A binary Markov chain has joint law P(X,Y,Z)=P(X)P(Y|X)P(Z|Y). Let P(X=1)=1/2, P(Y=1|X=1)=3/4, P(Y=1|X=0)=1/4, P(Z=1|Y=1)=4/5, and P(Z=1|Y=0)=1/5. Which ordered pair equals (P(X=1,Z=1|Y=1), P(X=1,Z=1))?",
      "options": [
        "(0.60, 0.25)",
        "(0.60, 0.325)",
        "(0.80, 0.60)",
        "(0.325, 0.60)"
      ],
      "answer": 1,
      "explanation": "Answer (B). The factorisation gives X independent of Z conditional on Y. First, P(Y=1)=1/2(3/4)+1/2(1/4)=1/2, so P(X=1|Y=1)=[(1/2)(3/4)]/(1/2)=3/4. Therefore P(X=1,Z=1|Y=1)=(3/4)(4/5)=0.60. Marginally, P(X=1,Z=1)=P(X=1)[P(Y=1|X=1)P(Z=1|Y=1)+P(Y=0|X=1)P(Z=1|Y=0)]=(1/2)[(3/4)(4/5)+(1/4)(1/5)]=0.325. Why the other options are wrong: (A) incorrectly assumes X and Z are marginally independent, giving 0.5·0.5=0.25. (C) reports P(Z=1|Y=1) rather than the joint conditional probability and also substitutes the wrong marginal. (D) reverses the two requested quantities.",
      "difficulty": "hard",
      "source": "ch2-independence-03"
    },
    {
      "question": "Let C be a fair Bernoulli variable. Conditional on C, U, V and N are mutually independent, with P(U=1|C=0)=0.2, P(U=1|C=1)=0.8, P(V=1|C)=1/2 and P(N=1|C)=0.2. Define A=U, B=V and D=U XOR N. Which statement is correct?",
      "options": [
        "A and B, and B and D, are conditionally independent given C, but A and D are not; when C=1, their joint probability is 0.64 while the product of their marginals is 0.544.",
        "A and D are conditionally independent given C because N is independent of U.",
        "A and B are conditionally dependent given C because both are defined using variables whose distributions depend on C.",
        "B and D are conditionally dependent given C because D is constructed using U."
      ],
      "answer": 0,
      "explanation": "Answer (A). Given C, V is independent of (U,N), so B is independent of both A and D; hence A⊥B|C and B⊥D|C. But independent noise does not make a noisy copy independent of its source. When C=1, P(A=1)=0.8 and P(D=1)=0.8(0.8)+0.2(0.2)=0.68. Also P(A=1,D=1)=P(U=1,N=0)=0.8(0.8)=0.64, whereas the product of marginals is 0.8(0.68)=0.544. Thus A and D are dependent given C. Conditional independence is not transitive. Why the other options are wrong: (B) independent noise does not erase the dependence between U and U XOR N. (C) conditioning on C fixes the stratum, and U and V are explicitly independent within it. (D) B=V is independent of (U,N) given C, so it is independent of any function of U and N, including D.",
      "difficulty": "hard",
      "source": "ch2-independence-04"
    },
    {
      "question": "Let 0<P(C)<1. Suppose A and B are conditionally independent given C and also given Cᶜ. Write p=P(C), a₁=P(A|C), a₀=P(A|Cᶜ), b₁=P(B|C), and b₀=P(B|Cᶜ). Which expression equals Cov(1_A,1_B)?",
      "options": [
        "p(1-p)(a₁-a₀)(b₁-b₀)",
        "p a₁b₁+(1-p)a₀b₀",
        "p(1-p)(a₁-a₀+b₁-b₀)",
        "0, because A and B are conditionally independent in both strata"
      ],
      "answer": 0,
      "explanation": "Use the law of total covariance. The expected conditional covariance is zero because A and B are independent in each stratum. The remaining term is the covariance of the conditional means: p a₁b₁+(1-p)a₀b₀ − [p a₁+(1-p)a₀][p b₁+(1-p)b₀] = p(1-p)(a₁-a₀)(b₁-b₀). Thus conditional independence in both strata does not force marginal independence: the two conditional success rates can move together or in opposite directions. Why the other options are wrong: (B) is E[1_A1_B], not its covariance. (C) omits the product of the two between-stratum changes. (D) confuses independence within each stratum with independence after the strata are mixed.",
      "difficulty": "hard",
      "source": "ch2-independence-05"
    }
  ],
  "gamblers-ruin": [
    {
      "question": "For a finite Markov chain, let hᵢ be the probability of reaching absorbing set U before absorbing set L. What equation follows by conditioning on the next state?",
      "options": [
        "hᵢ = 1 + Σⱼ Pᵢⱼhⱼ",
        "hᵢ = Σⱼ Pᵢⱼhⱼ",
        "hᵢ = P(i∈U)",
        "hᵢ = Σⱼ Pⱼᵢhⱼ"
      ],
      "answer": 1,
      "explanation": "The Markov property and the law of total probability give hᵢ=ΣⱼPᵢⱼhⱼ, with the absorbing boundary values included. The added 1 belongs to expected time; P(i∈U) is not a hitting probability from a transient state; the final expression uses incoming rather than outgoing transition probabilities. The other options are wrong because (A) adds the one-step cost used for expected hitting time, not a hitting probability. (C) is only the immediate-state indicator and ignores future paths. (D) uses incoming transition probabilities Pⱼᵢ rather than the outgoing row Pᵢⱼ. Why the other options are wrong: (A) adds a one-step cost and is the equation for expected time, not a hitting probability. (C) records only immediate membership in U and ignores future transitions. (D) uses incoming rather than outgoing transition probabilities.",
      "difficulty": "medium",
      "source": "legacy-325"
    },
    {
      "question": "A chain has absorbing states L,U and transient states A,B. From A it moves to L or B with probability 1/2 each; from B it moves to A or U with probability 1/2 each. What is P_A(T_U<T_L)? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.3333333333333333,
        "tolerance": 0.00005
      },
      "explanation": "Let h_A,h_B be the hitting probabilities. The first-step equations are h_A=h_B/2 and h_B=h_A/2+1/2. Substitution gives h_B=2/3 and h_A=1/3≈0.3333.",
      "difficulty": "medium",
      "source": "gamblers-ruin-b05"
    },
    {
      "question": "For hᵢ=Pᵢ(T_U<T_L), what boundary values must be imposed?",
      "options": [
        "h=1 on L and h=0 on U",
        "h=0 on both L and U",
        "h=0 on L and h=1 on U",
        "h=1 on both L and U"
      ],
      "answer": 2,
      "explanation": "Starting in L means the target U has not been reached first, so h=0; starting in U means the target has already been reached, so h=1. The other options reverse or erase the boundary conditions. Why the other options are wrong: (A) reverses success and failure at both absorbing boundaries. (B) incorrectly assigns zero probability to starting in the target set U. (D) incorrectly assigns success probability one to starting in L.",
      "difficulty": "medium",
      "source": "new-P10"
    },
    {
      "question": "Let Q be the transient-to-transient transition matrix and rᵢ the one-step probability of entering U. Which system determines the hitting probabilities?",
      "options": [
        "(I+Q)h=r",
        "Qh=r",
        "(I−Qᵀ)h=r",
        "(I−Q)h=r"
      ],
      "answer": 3,
      "explanation": "The first-step equations are h=Qh+r. Rearranging gives (I−Q)h=r. The other options do not represent the stated outgoing-transition convention. Why the other options are wrong: (A) has the wrong sign when rearranging h=Qh+r. (B) omits the continuation term Qh. (C) transposes Q and therefore uses incoming rather than outgoing transition probabilities under the stated row convention.",
      "difficulty": "medium",
      "source": "new-N23"
    },
    {
      "question": "Why does hᵢ=ΣⱼPᵢⱼhⱼ hold at a transient state?",
      "options": [
        "It partitions outcomes by the next state and uses the Markov property",
        "It assumes the transition matrix is symmetric",
        "It assumes every state has the same stationary probability",
        "It follows from independence of all states"
      ],
      "answer": 0,
      "explanation": "The next state partitions the possible paths, and the Markov property makes the future hitting probability depend on that next state. Symmetry and a uniform stationary law are unnecessary; states in a Markov chain are generally dependent. Why the other options are wrong: (B) symmetry is not required for first-step analysis. (C) hitting probabilities do not depend on a stationary distribution being uniform. (D) Markov states are generally dependent; the Markov property is conditional dependence only on the current state.",
      "difficulty": "medium",
      "source": "new-F16"
    },
    {
      "question": "A finite chain has absorbing states L,U and transient states A,B. From A it moves to L with probability 1/4 and to B with 3/4. From B it moves to A or U with probability 1/2 each. Find P_A(T_U<T_L). Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.6,
        "tolerance": 0.00005
      },
      "explanation": "The first-step equations are h_A=(3/4)h_B and h_B=(1/2)h_A+1/2. Substitution gives h_A=(3/8)h_A+3/8, hence h_A=3/5=0.6000.",
      "difficulty": "hard",
      "source": "gamblers-ruin-b07"
    },
    {
      "question": "For the chain with A→L or B equally likely and B→A or U equally likely, what is the expected number of transitions to absorption from A? Give your answer to 2 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 2,
        "tolerance": 0.005
      },
      "explanation": "Let t_A,t_B be expected remaining transitions. Then t_A=1+t_B/2 and t_B=1+t_A/2. Solving gives t_A=2 and t_B=2.",
      "difficulty": "hard",
      "source": "gamblers-ruin-b09"
    },
    {
      "question": "Which condition ensures eventual absorption with probability one from every transient state in a finite chain?",
      "options": [
        "There is no closed communicating class outside the absorbing sets",
        "Every row of the transition matrix sums to one",
        "At least one absorbing state exists",
        "The transition matrix is symmetric"
      ],
      "answer": 0,
      "explanation": "If no closed class can trap the process outside the absorbing sets, every transient state eventually reaches an absorbing set with probability one. Row sums are required for any transition matrix but do not ensure absorption; an absorbing state may be unreachable; symmetry is irrelevant. Why the other options are wrong: (B) stochastic row sums are required but do not rule out a closed non-absorbing class. (C) an absorbing state may exist but be unreachable from some transient states. (D) symmetry does not rule out closed classes outside the target absorbing sets.",
      "difficulty": "hard",
      "source": "new-F40"
    }
  ],
  "simpson-prosecutor": [
    {
      "question": "In one section, 10 students average 70 on a test. In another section, 40 students average 90. What is the average for all 50 students together?",
      "options": [
        "80",
        "88",
        "70",
        "86"
      ],
      "answer": 3,
      "explanation": "Answer (D). The total score is 10 × 70 + 40 × 90 = 700 + 3,600 = 4,300 over 50 students: 86. Combining groups needs weights equal to the group sizes, which is also why Simpson’s paradox can occur when group sizes differ. Why the others are wrong: (A) Averages the two section means (70 and 90). The larger section should count more. (B) Rounds toward the larger section’s mean without computing the weights. (C) This is the mean of the smaller section only.",
      "difficulty": "easy",
      "source": "new-V05"
    },
    {
      "question": "A suspect is one of 100 equally likely candidates. A forensic test always matches the guilty person and matches an innocent person with probability 0.001. The suspect’s test matches. What is the probability that the suspect is guilty?",
      "options": [
        "0.010",
        "0.910",
        "0.500",
        "0.999"
      ],
      "answer": 1,
      "explanation": "Answer (B). P(match and guilty) = 0.01 × 1 = 0.01. P(match and innocent) = 0.99 × 0.001 = 0.00099. P(guilty | match) = 0.01/0.01099 ≈ 0.910. Why the others are wrong: (A) This is the prior probability of guilt. The match is strong evidence. (C) Treats “guilty” and “innocent” as equally likely after a match. (D) This is 1 − 0.001, the chance that an innocent person is NOT matched. It is not the probability of guilt.",
      "difficulty": "medium",
      "source": "new-V04"
    },
    {
      "question": "Two kidney-stone treatments gave these results (successes / patients). Treatment A: small stones 81/87, large stones 192/263. Treatment B: small stones 234/270, large stones 55/80. Which statement is correct?",
      "options": [
        "A is better within each stone size, but B is better overall",
        "A is better within each stone size and also better overall",
        "B is better within each stone size and also better overall",
        "B is better within each stone size, but A is better overall"
      ],
      "answer": 0,
      "explanation": "Answer (A). Small stones: A 81/87 ≈ 93% vs B 234/270 ≈ 87%. Large stones: A 192/263 ≈ 73% vs B 55/80 ≈ 69%. So A wins both groups. Overall: A 273/350 = 78% vs B 289/350 ≈ 83%. A did most of its work on the harder large stones (263 of 350 patients), B on the easier small stones (270 of 350), so B's overall rate looks better. This is Simpson's paradox. Why the others are wrong: (B) Assumes that winning every subgroup guarantees winning overall. Here the subgroups have very different sizes. (C) Reads the overall rates (78% vs 83%) and assumes the subgroup rates agree. (D) Has the paradox the wrong way round: A wins each subgroup, B wins overall.",
      "difficulty": "hard",
      "source": "repair-345"
    },
    {
      "question": "Admissions data (admitted / applied). Department E: men 64/80, women 17/20. Department H: men 2/20, women 10/80. Overall, men were admitted at 66% and women at 27%. Now suppose women’s applications were split between the departments in the same proportions as men’s (80% to E, 20% to H), with each department admitting women at the rate it actually did. What would women’s overall admission rate be?",
      "options": [
        "0.705",
        "0.270",
        "0.660",
        "0.850"
      ],
      "answer": 0,
      "explanation": "Answer (A). Weight each department’s women’s rate by men’s application shares: 0.8 × (17/20) + 0.2 × (10/80) = 0.8 × 0.85 + 0.2 × 0.125 = 0.68 + 0.025 = 0.705. So women’s standardised rate (70.5%) is higher than men’s (66%), even though the raw overall rates point the other way. Women did better in each department. Why the others are wrong: (B) This is women’s actual overall rate, which is dragged down because most women applied to the department with the low admission rate. (C) This is men’s overall rate, not women’s rate under the standardised mix. (D) This is women’s rate in department E alone. A fifth of the applications go to department H.",
      "difficulty": "hard",
      "source": "new-M15"
    },
    {
      "question": "A crime was committed by someone who is certainly in a database of 5,000,000 people. A DNA test always matches the guilty person and matches each innocent person with probability 1 in 1,000,000. One person is picked from the database at random and tested, and the test matches. What is the probability that this person is guilty?",
      "options": [
        "1.000",
        "0.200",
        "0.500",
        "0.167"
      ],
      "answer": 3,
      "explanation": "Answer (D). Prior probability of guilt = 1/5,000,000 = 2 × 10⁻⁷. P(match) ≈ 2 × 10⁻⁷ × 1 + 1 × 10⁻⁶ ≈ 1.2 × 10⁻⁶. So P(guilty | match) ≈ (2 × 10⁻⁷)/(1.2 × 10⁻⁶) = 1/6. Among 5,000,000 people about 5 innocents match, besides the guilty one. Why the others are wrong: (A) This is 1 − (false-positive rate). It confuses P(match | innocent) with P(innocent | match). (B) Takes the odds 1 : 5 as if they were the probability. (C) Treats “guilty” and “innocent but matching” as equally likely.",
      "difficulty": "hard",
      "source": "new-SP1"
    },
    {
      "question": "Batter A: against left-handed pitchers 4 hits in 10 at-bats, against right-handed pitchers 30 in 100. Batter B: against left-handers 35 in 100, against right-handers 5 in 20. Which statement is correct?",
      "options": [
        "A has the higher average against each type of pitcher and also the higher overall average",
        "B has the higher average against each type of pitcher and the higher overall average",
        "A has the higher average against each type of pitcher, but B has the higher overall average",
        "B has the higher average against each type of pitcher, but A has the higher overall average"
      ],
      "answer": 2,
      "explanation": "Answer (C). Against left-handers A hits 0.400 and B 0.350. Against right-handers A hits 0.300 and B 0.250. Overall, A has 34/110 ≈ 0.309 and B has 40/120 ≈ 0.333. B faces mostly the easier left-handers (100 of 120 at-bats), A faces mostly right-handers (100 of 110), so the group sizes reverse the overall ranking. Why the others are wrong: (A) Overall A has 34/110 ≈ 0.309 and B has 40/120 ≈ 0.333. B’s overall average is higher. (B) Against each pitcher type A is higher (0.40 vs 0.35 and 0.30 vs 0.25). (D) The paradox goes the other way round: A wins each group and B wins overall.",
      "difficulty": "hard",
      "source": "new-W22"
    },
    {
      "question": "A DNA profile matches the suspect. The profile occurs in 1 in 1,000 innocent people. A defence lawyer says: “In a city of 10,000 people, about 10 innocent people would match too, so this match is worthless.” By what factor does the match multiply the odds that the suspect is guilty (the likelihood ratio)?",
      "options": [
        "1",
        "1000",
        "11",
        "10000"
      ],
      "answer": 1,
      "explanation": "Answer (B). The likelihood ratio is P(match | guilty)/P(match | innocent) = 1/0.001 = 1,000. Prior odds of about 1 : 9,999 become about 1,000 : 9,999, a posterior probability of about 9% (1 chance in 11). The match is far from worthless: it multiplies the odds by 1,000. It is not conclusive on its own. Why the others are wrong: (A) This is the lawyer’s claim: no change in the odds. A match is evidence that changes the odds by a large factor. (C) Treats the suspect as one of 11 equally likely matches (1 guilty and 10 innocent). That is the posterior probability for a suspect picked with no other evidence, not the factor by which the odds change. (D) Takes the city size as the factor. The likelihood ratio is 1,000; the population size is not the factor.",
      "difficulty": "hard",
      "source": "new-W23"
    },
    {
      "question": "A lab tests 1,000 hypotheses. 100 are truly effective. A test detects a real effect with probability 0.8 and falsely flags an ineffective hypothesis with probability 0.05. A hypothesis is flagged. What is the probability that it is truly effective?",
      "options": [
        "0.800",
        "0.950",
        "0.100",
        "0.640"
      ],
      "answer": 3,
      "explanation": "Answer (D). True flags: 100 × 0.8 = 80. False flags: 900 × 0.05 = 45. P(effective | flagged) = 80/(80 + 45) = 0.64. Even with decent power and a 5% false-positive rate, over a third of the discoveries are false when real effects are rare. Why the others are wrong: (A) This is P(flagged | effective), the power of the test. The question asks for P(effective | flagged). (B) This is 1 − 0.05, the chance that an ineffective hypothesis is not flagged. (C) This is the share of effective hypotheses before testing.",
      "difficulty": "hard",
      "source": "new-W24"
    },
    {
      "question": "A test has sensitivity 0.9 and false-positive rate 0.1. The condition prevalence is 0.01. Two conditionally independent positive tests are observed. Which expression gives the posterior odds of disease?",
      "options": [
        "Prior odds × (0.9/0.1)",
        "Prior odds × (0.9/0.1)²",
        "Prior odds × (0.1/0.9)²",
        "(0.9/0.1)² regardless of prevalence"
      ],
      "answer": 1,
      "explanation": "Conditional independence makes the two likelihood ratios multiply. Each positive test contributes LR=0.9/0.1=9, so posterior odds equal prior odds multiplied by 9². The prior odds do not disappear; omitting them is the base-rate error. Why the other options are wrong: (A) uses only one likelihood ratio even though there are two conditionally independent positive tests. (C) reverses the likelihood ratio and would reduce rather than increase the prior odds. (D) discards the prior odds, which are essential when the condition is rare.",
      "difficulty": "hard",
      "source": "priority-simpson-01"
    },
    {
      "question": "In each of two strata, treatment A has a higher success rate than treatment B. The overall success rate of A is nevertheless lower. Which feature can explain this without any arithmetic error?",
      "options": [
        "The treatments were assigned different proportions of patients across the strata.",
        "A must have a lower success rate in at least one stratum.",
        "The two strata must be statistically independent.",
        "A weighted average cannot reverse the ordering of its component rates."
      ],
      "answer": 0,
      "explanation": "A can be used disproportionately in the harder stratum while B is used more in the easier stratum. Different group weights can reverse the aggregate comparison even when A wins within every stratum; this is Simpson's paradox. Why the other options are wrong: (B) contradicts the premise that A has a higher rate in both strata. (C) Independence of the strata is not required for a Simpson reversal. (D) A weighted average can reverse the ordering when the two treatments use different subgroup weights.",
      "difficulty": "medium",
      "source": "priority-simpson-02"
    },
    {
      "question": "A rare event has prior probability 1/1000. Evidence E is 100 times as likely under the event as under its absence. What are the posterior odds after observing E?",
      "options": [
        "1:10",
        "1:100",
        "1:900",
        "100:1"
      ],
      "answer": 0,
      "explanation": "Prior odds are 1:999. Multiplying by a likelihood ratio of 100 gives posterior odds 100:999, approximately 1:10. A likelihood ratio changes prior odds; it is not itself the posterior probability. Why the other options are wrong: (B) is the likelihood ratio itself, not the posterior odds after accounting for prior odds. (C) ignores the evidence update. (D) confuses posterior odds with the likelihood ratio and omits the prior base rate.",
      "difficulty": "medium",
      "source": "priority-simpson-03"
    },
    {
      "question": "A study reports an overall success-rate advantage for treatment A. Before recommending A, which additional information is most important to rule out a Simpson reversal?",
      "options": [
        "The number of decimal places in the reported rates.",
        "The treatment-specific sample sizes and outcome rates within relevant risk strata.",
        "The alphabetical order of treatment labels.",
        "The overall number of patients alone."
      ],
      "answer": 1,
      "explanation": "The aggregate rate is a weighted average. To assess confounding by group composition, inspect the stratum-specific rates and the treatment-specific weights in each stratum. The overall total alone cannot reveal a reversal. Why the other options are wrong: (A) rounding precision does not reveal confounding by subgroup composition. (C) treatment labels have no probabilistic relevance. (D) an overall sample size alone does not reveal subgroup weights or within-stratum outcomes.",
      "difficulty": "medium",
      "source": "priority-simpson-04"
    },
    {
      "question": "A city has 100,000 people, one of whom is guilty. A test always matches the guilty person and falsely matches an innocent one with probability (1)/(1000). A randomly chosen person matches. What is the probability they are guilty? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.009901,
        "tolerance": 0.00005
      },
      "explanation": "≈(1)/(101)≈0.0099. Step 1: Prior: P(G)=10^(-5). Step 2: P(match)=10^(-5)·1+(1-10^(-5))·10^(-3)≈1.01×10^(-3). Step 3: P(G|match)≈(10^(-5))/(1.01×10^(-3))≈0.0099: about 100 innocent people also match.",
      "difficulty": "medium",
      "source": "simpson-prosecutor-b05"
    },
    {
      "question": "Which statements about Simpson's paradox are true? Select all that apply.",
      "options": [
        "The overall success rate is a weighted average of the subgroup rates.",
        "It can occur even when every calculation is correct.",
        "It proves that the data must have been recorded wrongly.",
        "When the confounder is a genuine cause, comparing within its levels is usually the fair comparison."
      ],
      "answer": 0,
      "answers": [
        0,
        1,
        3
      ],
      "explanation": "Answer (A, B, D). A, B, D true; C false. Step 1: A is total probability. Step 2: B: the kidney-stone numbers are a real example. Step 3: C is false: the paradox is a feature of weighted averages, not a data error. Step 4: D: it compares like with like. Why the other options are wrong: (C) a reversal does not imply recording error; it can arise from legitimate weighting. The other three statements describe the weighted-average mechanism and the need to compare like with like when the stratifying variable is a relevant cause.",
      "difficulty": "medium",
      "source": "simpson-prosecutor-b06"
    },
    {
      "question": "A town has 1,000,000 people, one guilty. A test always matches the guilty and falsely matches an innocent person with probability 10^(-5). A random suspect matches. Find the probability of guilt. Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.090909,
        "tolerance": 0.00005
      },
      "explanation": "(10^(-6))/(10^(-6)+10^(-5))≈(1)/(11)≈0.0909. Step 1: Prior odds of guilt ≈10^(-6):1. Step 2: Likelihood ratio: (1)/(10^(-5))=10^5. Step 3: Posterior odds ≈10^(-6)×10^5=0.1:1, so P≈(0.1)/(1.1)=(1)/(11)≈0.0909. About 10 innocent people also match.",
      "difficulty": "hard",
      "source": "simpson-prosecutor-b07"
    },
    {
      "question": "Treatments A and B are given to groups with identical proportions of easy and hard cases. If A has the higher success rate in both groups, what can be said about the overall rates?",
      "options": [
        "A reversal of the ranking is still possible",
        "A’s overall rate must also be higher",
        "B’s overall rate must end up higher",
        "Nothing can be said about the overall rates"
      ],
      "answer": 1,
      "explanation": "Answer (B). Equal weights remove the paradox. Step 1: With equal weights w_c: overall =Σ_cw_cP(S| T,c) for each treatment. Step 2: If every term for A exceeds the matching term for B, then the weighted sum for A also exceeds B's. Step 3: So a reversal needs different weights (unbalanced allocation). Why the others are wrong: (A) With identical proportions in both groups, each overall rate is the same weighted average, so the ranking cannot flip. (C) B wins neither group, so it cannot win a weighted average of the group rates. (D) The weights are fully known (identical for both treatments), so the comparison is determined.",
      "difficulty": "hard",
      "source": "simpson-prosecutor-b08"
    },
    {
      "question": "Which of these are probabilistic fallacies? Select all that apply.",
      "options": [
        "The match probability for an innocent person is 1/10^6, so the suspect is innocent with probability 1/10^6.",
        "In a city of 10 million, 10 innocent people would match, so the match is worthless.",
        "The evidence multiplies the prior odds by a likelihood ratio.",
        "The test is 99% accurate, so a positive result means 99% chance of disease, whatever the prevalence."
      ],
      "answer": 0,
      "answers": [
        0,
        1,
        3
      ],
      "explanation": "Answer (A, B, D). C is correct Bayesian reasoning; the others are fallacies. Step 1: A is the prosecutor's fallacy. Step 2: B is the defence attorney's fallacy: the match still sharply raises the odds of guilt (from 1:10^7 to about 1:10). Step 3: C is the odds form of Bayes' rule, which is valid. Step 4: D ignores the base rate. The correct option is (C): multiplying prior odds by a likelihood ratio is exactly Bayes' rule in odds form. (A) confuses the probability of a match under innocence with the posterior probability of innocence. (B) ignores the probability of a match under guilt and the prior odds. (D) treats accuracy as a posterior probability while ignoring prevalence and the false-positive rate.",
      "difficulty": "hard",
      "source": "simpson-prosecutor-b09"
    }
  ],
  "total-probability": [
    {
      "question": "Three suppliers provide 60%, 30% and 10% of a factory’s parts, with defect rates of 1%, 3% and 10%. What is the probability that a randomly chosen part is defective?",
      "options": [
        "0.047",
        "0.025",
        "0.010",
        "0.100"
      ],
      "answer": 1,
      "explanation": "Answer (B). P(defective) = 0.6(0.01) + 0.3(0.03) + 0.1(0.10) = 0.006 + 0.009 + 0.010 = 0.025. Why the others are wrong: (A) Averages the three defect rates equally. The suppliers must be weighted by their shares of the parts. (C) This is the defect rate of the largest supplier only. (D) This is the defect rate of the worst supplier only.",
      "difficulty": "easy",
      "source": "new-R01"
    },
    {
      "question": "A bus arrives immediately (waiting time 0) with probability 0.3. Otherwise the waiting time is uniform on 0 to 10 minutes. What is the expected waiting time?",
      "options": [
        "5.00",
        "1.50",
        "3.00",
        "3.50"
      ],
      "answer": 3,
      "explanation": "Answer (D). E[wait] = 0.3 × 0 + 0.7 × 5 = 3.5 minutes. Why the others are wrong: (A) Ignores the 30% chance of no wait and uses the uniform mean 5. (B) Uses 0.3 × 5, weighting the uniform branch by the wrong probability. (C) Uses 0.3 × 10, taking the maximum wait instead of the mean of the uniform branch.",
      "difficulty": "easy",
      "source": "new-R03"
    },
    {
      "question": "A factory produces 75% of items on A (2% defective) and 25% on B (6% defective). What is P(defective)?",
      "options": [
        "2%",
        "3%",
        "4%",
        "6%"
      ],
      "answer": 1,
      "explanation": "Answer (B). Total probability gives 0.75·0.02+0.25·0.06=0.015+0.015=0.03. Averaging 2% and 6% equally would ignore production shares. Why the others are wrong: (A) 2% is machine A’s rate alone. Machine B contributes too. (C) 4% is the unweighted average of 2% and 6%. It ignores the 75/25 split. (D) 6% is machine B’s rate alone.",
      "difficulty": "medium",
      "source": "legacy-319"
    },
    {
      "question": "A fair coin is tossed. If it shows heads, one fair die is rolled; if tails, two fair dice are rolled and added. What is the expected result?",
      "options": [
        "3.50",
        "5.25",
        "7.00",
        "4.67"
      ],
      "answer": 1,
      "explanation": "Answer (B). E = (1/2)(3.5) + (1/2)(7) = 5.25. Why the others are wrong: (A) This is the mean of one die, the heads case only. (C) This is the mean of two dice, the tails case only. (D) Weights the cases 2/3 and 1/3 (4.67). The coin is fair, so the weights are 1/2 and 1/2.",
      "difficulty": "medium",
      "source": "new-V01"
    },
    {
      "question": "Two cards are dealt one after the other from a shuffled 52-card deck, and you do not look at the first. What is the probability that the SECOND card is an ace?",
      "options": [
        "1/13",
        "1/17",
        "4/51",
        "1/12"
      ],
      "answer": 0,
      "explanation": "Answer (A). By total probability: (4/52)(3/51) + (48/52)(4/51) = (12 + 192)/2652 = 1/13. By symmetry the second card is just as likely to be an ace as the first. Why the others are wrong: (B) This is 3/51, the probability that the second card is an ace if the first was an ace. (C) This is the probability that the second card is an ace if the first was NOT an ace. (D) This is 4/48, which assumes one non-ace was removed. The first card is unknown.",
      "difficulty": "medium",
      "source": "new-V02"
    },
    {
      "question": "Three suppliers provide 60%, 30% and 10% of a factory’s parts, with defect rates of 1%, 3% and 10%. A part is found to be defective. What is the probability that it came from the third supplier?",
      "options": [
        "0.100",
        "0.714",
        "0.900",
        "0.400"
      ],
      "answer": 3,
      "explanation": "Answer (D). P(defective and third) = 0.1 × 0.10 = 0.010. P(defective) = 0.025. So P(third | defective) = 0.010/0.025 = 0.4. Why the others are wrong: (A) This is the third supplier’s share of the parts, before the defect is observed. (B) Normalises the defect rates 1 : 3 : 10 on their own (10/14). The suppliers provide very different numbers of parts. (C) This is 1 − 0.1, the share of the OTHER suppliers.",
      "difficulty": "medium",
      "source": "new-R02"
    },
    {
      "question": "Disease prevalence is 1%, sensitivity is 90%, and false-positive rate is 5%. Approximately what fraction of positive tests are true positives?",
      "options": [
        "15.4%",
        "90%",
        "50%",
        "7.7%"
      ],
      "answer": 0,
      "explanation": "Answer (A). Posterior = 0.90·0.01/[0.90·0.01+0.05·0.99]=0.009/0.0585≈0.1538, or 15.4%. Sensitivity is P(positive | disease), not P(disease | positive). Why the others are wrong: (B) 90% is the sensitivity P(positive | disease), not P(disease | positive). (C) Even odds would need as many false positives as true positives. Here false positives (4.95% of people) outnumber true positives (0.9%) by about 5.5 to 1. (D) 7.7% is too low: true positives (0.9% of everyone) are about 15% of all positives (5.85% of everyone).",
      "difficulty": "hard",
      "source": "legacy-320"
    },
    {
      "question": "Three machines produce 50%, 30% and 20% of a factory’s items. Their defect rates are 1%, 2% and 5% respectively. An item is picked at random and found defective. What is the probability that it came from the third machine?",
      "options": [
        "0.050",
        "0.200",
        "0.625",
        "0.476"
      ],
      "answer": 3,
      "explanation": "Answer (D). P(defective) = 0.5(0.01) + 0.3(0.02) + 0.2(0.05) = 0.005 + 0.006 + 0.010 = 0.021. P(machine 3 | defective) = 0.010/0.021 = 10/21 ≈ 0.476. Why the others are wrong: (A) This is the third machine’s defect rate P(defective | machine 3), not the probability of the machine given a defect. (B) This is the third machine’s share of production. A defect is evidence for the machine with the highest defect rate. (C) Normalises the defect rates 1 : 2 : 5 on their own (5/8). The machines do not produce equal numbers of items.",
      "difficulty": "hard",
      "source": "new-M02"
    },
    {
      "question": "One die is chosen at random (each equally likely) from a 4-sided, a 6-sided and a 12-sided die, with faces numbered from 1. It is rolled and shows a 5. What is the probability that it is the 6-sided die?",
      "options": [
        "1/6",
        "1/3",
        "2/3",
        "1/2"
      ],
      "answer": 2,
      "explanation": "Answer (C). The 4-sided die cannot show 5. P(5 and 6-sided) = (1/3)(1/6) = 1/18 and P(5 and 12-sided) = (1/3)(1/12) = 1/36. So P(6-sided | 5) = (1/18)/(1/18 + 1/36) = 2/3. Why the others are wrong: (A) This is P(5 | 6-sided die), not the probability of the die given the result. (B) This is the probability that it is the 12-sided die. (D) Treats the 6-sided and 12-sided dice as equally likely. A 5 is twice as likely on the 6-sided die.",
      "difficulty": "hard",
      "source": "new-V03"
    }
    ,
    {
          "question": "Sources B₁,B₂,B₃ have probabilities 0.5, 0.3, 0.2 and conditional defect rates 0.1, 0.4, 0.8. Which pair equals (P(D), P(B₃|D))?",
          "options": [
                "(0.43, 16/43)",
                "(0.33, 8/33)",
                "(0.33, 16/33)",
                "(0.43, 8/43)"
          ],
          "answer": 2,
          "explanation": "Answer (C). Total probability gives P(D)=0.5(0.1)+0.3(0.4)+0.2(0.8)=0.33. The joint probability P(B₃∩D)=0.2(0.8)=0.16, so Bayes gives P(B₃|D)=0.16/0.33=16/33. Multiplying the posterior by P(D) recovers 0.16. Why the other options are wrong: (A) miscomputes the weighted defect rate and posterior numerator. (B) uses 0.08 rather than the correct joint mass 0.16 for source B₃. (D) combines the incorrect total 0.43 with the incorrect numerator 0.08.",
          "difficulty": "hard",
          "source": "ch2-total-probability-01"
    },
    {
          "question": "Let B₁,…,Bₙ be a finite partition and let P(E)>0. Which condition is essential for Bayes' posterior probabilities ΣᵢP(Bᵢ|E) to equal 1 by the law of total probability?",
          "options": [
                "The Bᵢ are pairwise disjoint and their union is Ω",
                "The Bᵢ are mutually independent",
                "All prior probabilities P(Bᵢ) are equal",
                "Each conditional probability P(E|Bᵢ) is greater than 1/2"
          ],
          "answer": 0,
          "explanation": "Answer (A). Because the Bᵢ form a partition, the events E∩Bᵢ are pairwise disjoint and their union is E. Hence ΣᵢP(Bᵢ|E)=ΣᵢP(E∩Bᵢ)/P(E)=P(E)/P(E)=1. This proof remains valid even when some P(Bᵢ)=0; it avoids writing P(E|Bᵢ), which is not defined by the elementary ratio when P(Bᵢ)=0. Independence and equal priors are unnecessary. Why the other options are wrong: (B) independence among partition cells is not required; pairwise disjointness is part of the partition. (C) prior probabilities need not be equal. (D) no lower bound on individual conditional likelihoods is needed; normalisation follows from the disjoint exhaustive decomposition.",
          "difficulty": "hard",
          "source": "ch2-total-probability-02"
    },
    {
      "question": "A system has three components. A hidden operating mode M is chosen with probabilities P(M=A)=1/2, P(M=B)=1/3 and P(M=C)=1/6. Conditional on the mode, component failures F₁,F₂,F₃ are independent. Their failure probabilities are (0.1,0.2,0.3) in mode A, (0.2,0.4,0.1) in mode B, and (0.5,0.1,0.2) in mode C. The system fails if at least two components fail. Which ordered pair equals (the true system-failure probability, the value obtained by incorrectly treating the three unconditional component failures as independent)?",
      "options": [
        "(0.1153, 0.1258)",
        "(0.1258, 0.1153)",
        "(0.1153, 0.1153)",
        "(0.1500, 0.1258)"
      ],
      "answer": 0,
      "explanation": "Answer (A). In a mode with independent failure probabilities p₁,p₂,p₃, the probability of at least two failures is p₁p₂+p₁p₃+p₂p₃−2p₁p₂p₃. This gives 0.098 in mode A, 0.124 in mode B and 0.150 in mode C. Total probability therefore gives (1/2)(0.098)+(1/3)(0.124)+(1/6)(0.150)=173/1500≈0.1153. The unconditional failure marginals are P(F₁)=0.2, P(F₂)=0.25 and P(F₃)=13/60. If these were incorrectly treated as independent, the at-least-two formula would give 151/1200≈0.1258. The hidden common mode induces marginal dependence, so conditional independence cannot be carried across the mixture. Why the other options are wrong: (B) reverses the true and naive values. (C) incorrectly assumes mixing preserves independence. (D) uses the mode-C failure probability as the overall answer rather than weighting all modes.",
      "difficulty": "hard",
      "source": "ch2-total-probability-03"
    },
    {
      "question": "A latent quality parameter X is uniformly distributed on [0,1]. Conditional on X=x, an inspection succeeds with probability x². Let E denote the event that the inspection succeeds. Which ordered pair equals (P(E), P(X>1/2|E))?",
      "options": [
        "(1/3, 7/8)",
        "(1/3, 7/24)",
        "(1/4, 7/8)",
        "(1/3, 1/2)"
      ],
      "answer": 0,
      "explanation": "Answer (A). The continuous law of total probability gives P(E)=∫₀¹P(E|X=x)f_X(x)dx=∫₀¹x²dx=1/3. The joint probability P(X>1/2,E)=∫₁/₂¹x²dx=7/24. Therefore P(X>1/2|E)=(7/24)/(1/3)=7/8. The success event strongly favours larger latent quality values. Why the other options are wrong: (B) gives the joint probability P(X>1/2,E), not the posterior conditional probability. (C) replaces E[X²] by (E[X])², which is not the average conditional success probability. (D) reports the prior probability P(X>1/2), ignoring the information supplied by success.",
      "difficulty": "hard",
      "source": "ch2-total-probability-04"
    },
    {
      "question": "A one-hour arrival process is in a calm regime with probability 2/3 and a turbulent regime with probability 1/3. The regime is selected once for the whole hour. Conditional on the regime, the arrival count N is Poisson with rate 1 per hour in the calm regime and 3 per hour in the turbulent regime. Which ordered pair equals (P(N=0), P(turbulent|N=0))?",
      "options": [
        "((2e⁻¹+e⁻³)/3, 1/(2e²+1))",
        "(e⁻⁵ᐟ³, 1/3)",
        "((2e⁻¹+e⁻³)/3, 1/3)",
        "(e⁻¹, 1/(2e²+1))"
      ],
      "answer": 0,
      "explanation": "Answer (A). Conditional on a regime with Poisson rate λ, P(N=0|λ)=e⁻λ. Total probability gives P(N=0)=(2/3)e⁻¹+(1/3)e⁻³=(2e⁻¹+e⁻³)/3. Bayes' rule then gives P(turbulent|N=0)=[(1/3)e⁻³]/[(2/3)e⁻¹+(1/3)e⁻³]=1/(2e²+1). A quiet interval is evidence for the lower-rate regime. Why the other options are wrong: (B) replaces the random regime by its mean rate 5/3; a mixed-Poisson count is not generally Poisson with the mean rate, and the observation should update the regime probability. (C) gets the marginal quiet probability but leaves the posterior at its prior 1/3. (D) uses only the calm-regime quiet probability and omits the turbulent branch from total probability.",
      "difficulty": "hard",
      "source": "ch2-total-probability-05"
    }
  ],
  "bayes": [
    {
      "question": "A box holds one fair coin and one double-headed coin. A coin is chosen at random and tossed once. It lands heads. What is the probability that it is the double-headed coin?",
      "options": [
        "2/3",
        "1/4",
        "1/2",
        "1"
      ],
      "answer": 0,
      "explanation": "Answer (A). P(head and double-headed) = ½·1 = ½. P(head and fair) = ½·½ = ¼. P(double-headed | head) = (1/2)/(3/4) = 2/3. Why the others are wrong: (B) 1/4 is the joint probability of choosing the fair coin and then observing heads, one of the two paths contributing to P(head). It is not the posterior probability of the double-headed coin. (C) This is the prior: two coins, equally likely. A head is evidence for the double-headed coin. (D) A head is possible with the fair coin too, so the answer cannot be 1.",
      "difficulty": "easy",
      "source": "repair-348"
    },
    {
      "question": "A condition has prior probability 0.1. A test has sensitivity 0.8 (P(positive | condition)) and false-positive rate 0.1 (P(positive | no condition)). What is P(condition | positive)?",
      "options": [
        "0.100",
        "0.800",
        "0.471",
        "0.900"
      ],
      "answer": 2,
      "explanation": "Answer (C). P(positive) = 0.8(0.1) + 0.1(0.9) = 0.08 + 0.09 = 0.17. P(condition | positive) = 0.08/0.17 ≈ 0.471. Why the others are wrong: (A) This is the prior. A positive test should move it. (B) This is the sensitivity P(positive | condition), read as if it were P(condition | positive). (D) This is 1 − false-positive rate, the specificity. It is not a posterior.",
      "difficulty": "medium",
      "source": "repair-349"
    },
    {
      "question": "A factory's three machines make 50%, 30% and 20% of items, with defect rates 2%, 3% and 5%. Given a defective item, find the probability it came from machine 2.",
      "options": [
        "9/29",
        "10/29",
        "0.03",
        "3/10"
      ],
      "answer": 0,
      "explanation": "Answer (A). The numerator is 0.3×0.03=0.009 and the total defect probability is 0.029. Thus P(M₂ | D)=0.009/0.029=9/29≈0.31. Why the others are wrong: (B) 10/29 is the posterior for machine 1 or for machine 3 (each contributes 0.010 of the 0.029). (C) 0.03 is machine 2’s defect rate P(D | M₂), not the probability of the machine given a defect. (D) 3/10 is machine 2’s share of production, the prior. It is not updated by the defect.",
      "difficulty": "medium",
      "source": "bayes-foundations-q1"
    },
    {
      "question": "P(A)=0.3, P(B | A)=0.8 and P(B | Aᶜ)=0.2. Find P(A | B).",
      "options": [
        "0.24",
        "0.8",
        "7/19",
        "12/19"
      ],
      "answer": 3,
      "explanation": "Answer (D). P(B)=0.8×0.3+0.2×0.7=0.38. Bayes gives P(A | B)=0.24/0.38=12/19≈0.632. Why the others are wrong: (A) 0.24 = P(A ∩ B) is the numerator. It must be divided by P(B) = 0.38. (B) 0.8 is P(B | A), the reverse conditional. (C) 7/19 = P(Aᶜ | B), the complementary probability.",
      "difficulty": "medium",
      "source": "bayes-foundations-q2"
    },
    {
      "question": "A bag holds 99 fair coins and 1 two-headed coin. One coin is drawn at random and tossed 7 times, and every toss lands heads. What is the probability that it is the two-headed coin?",
      "options": [
        "0.564",
        "0.010",
        "0.500",
        "0.992"
      ],
      "answer": 0,
      "explanation": "Answer (A). P(two-headed | 7 heads) = (1/100 × 1) / (1/100 × 1 + 99/100 × 1/2⁷) = 128 / (128 + 99) = 128/227 ≈ 0.564. The likelihood ratio is 128, but it fights a prior odds of 1 to 99. Why the others are wrong: (B) This is the prior. It ignores seven heads in a row. (C) Treats “fair” and “two-headed” as equally likely just because there are two kinds of coin. The prior is 1 in 100. (D) This is 1 − 2⁻⁷, the probability that a fair coin does NOT give seven heads. It is not the probability that this coin is two-headed.",
      "difficulty": "medium",
      "source": "new-P07"
    },
    {
      "question": "A bag holds three coins with P(heads) = 0.2, 0.5 and 0.9. One coin is picked at random (all equally likely) and tossed three times, landing heads every time. What is the probability it is the 0.9 coin?",
      "options": [
        "0.333",
        "0.729",
        "0.562",
        "0.846"
      ],
      "answer": 3,
      "explanation": "Answer (D). Likelihood of HHH for each coin: 0.2³ = 0.008, 0.5³ = 0.125, 0.9³ = 0.729. The priors are equal, so they cancel. P(0.9 coin | HHH) = 0.729 / (0.008 + 0.125 + 0.729) = 0.729 / 0.862 ≈ 0.846. Why the others are wrong: (A) This is the prior. Three heads in a row clearly favour the heads-heavy coin. (B) 0.9³ = 0.729 is the chance that the 0.9 coin gives three heads. It is not the chance that this coin is the 0.9 coin. (C) Uses the likelihood of one head (0.9 / (0.2+0.5+0.9)) and ignores that three heads are observed.",
      "difficulty": "medium",
      "source": "new-N02"
    },
    {
      "question": "In a city, 85% of taxis are green and 15% are blue. A witness says that a taxi in a hit-and-run was blue. In tests, the witness identifies a taxi’s colour correctly 80% of the time, whichever colour it is. What is the probability that the taxi was actually blue?",
      "options": [
        "0.414",
        "0.150",
        "0.586",
        "0.800"
      ],
      "answer": 0,
      "explanation": "Answer (A). P(says blue and is blue) = 0.15 × 0.8 = 0.12. P(says blue and is green) = 0.85 × 0.2 = 0.17. P(blue | says blue) = 0.12/0.29 = 12/29 ≈ 0.414. The many green taxis produce more false “blue” reports than the few blue taxis produce correct ones. Why the others are wrong: (B) This is the proportion of blue taxis before hearing the witness. (C) This is the probability that the taxi was green given that the witness said blue. (D) This is the witness’s reliability P(says blue | blue). It is not P(blue | says blue).",
      "difficulty": "medium",
      "source": "new-F08"
    },
    {
      "question": "30% of emails are spam. The word “offer” appears in 60% of spam emails and in 10% of non-spam emails. An email contains the word “offer”. What is the probability that it is spam?",
      "options": [
        "0.720",
        "0.300",
        "0.600",
        "0.857"
      ],
      "answer": 0,
      "explanation": "Answer (A). P(word and spam) = 0.3 × 0.6 = 0.18. P(word and not spam) = 0.7 × 0.1 = 0.07. P(spam | word) = 0.18/0.25 = 0.72. Why the others are wrong: (B) This is the share of spam before looking at the word. The word is evidence. (C) This is P(word | spam), not P(spam | word). (D) Takes 0.6/(0.6 + 0.1), comparing the two likelihoods as if spam and non-spam emails were equally common.",
      "difficulty": "medium",
      "source": "new-G01"
    },
    {
      "question": "A coin is either fair or biased with P(heads) = 0.7, each equally likely. It is tossed 6 times and shows the sequence H H T H H H. What is the probability that it is the biased coin?",
      "options": [
        "0.500",
        "0.700",
        "0.763",
        "0.833"
      ],
      "answer": 2,
      "explanation": "Answer (C). Likelihood for the biased coin: 0.7⁵ × 0.3 = 0.0504. For the fair coin: 0.5⁶ = 0.015625. With equal priors, P(biased | data) = 0.0504/(0.0504 + 0.015625) ≈ 0.763. Why the others are wrong: (A) This is the prior. Five heads in six tosses favour the biased coin. (B) This is the biased coin’s heads probability, not the probability that the coin is the biased one. (D) This is the observed share of heads. It is not a probability of either hypothesis.",
      "difficulty": "medium",
      "source": "new-G03"
    },
    {
      "question": "Before any testimony, a suspect is guilty with probability 0.2. Two witnesses independently say “guilty”. Each witness says “guilty” with probability 0.8 if the suspect is guilty and 0.2 if the suspect is innocent, independently given the truth. What is the probability that the suspect is guilty?",
      "options": [
        "0.200",
        "0.800",
        "0.500",
        "0.640"
      ],
      "answer": 1,
      "explanation": "Answer (B). Each “guilty” multiplies the odds by 0.8/0.2 = 4. Prior odds 1 : 4 become 1 × 16 : 4 = 4 : 1 after two witnesses, so P = 4/5 = 0.8. Why the others are wrong: (A) This is the prior. Two witnesses should move it. (C) This is the posterior after only ONE “guilty” (0.2·0.8)/(0.2·0.8 + 0.8·0.2). The second witness adds more evidence. (D) 0.8² is the chance that two witnesses both say “guilty” if the suspect IS guilty. It is not the probability of guilt.",
      "difficulty": "hard",
      "source": "new-G02"
    }
    ,
    {
          "question": "A hypothesis H has prior probability 0.02. Two signals each have likelihood ratio 4, and they are conditionally independent both given H and given Hᶜ. What is P(H|E₁∩E₂)?",
          "options": [
                "16/65",
                "16/49",
                "4/53",
                "0.32"
          ],
          "answer": 0,
          "explanation": "Answer (A). Prior odds are 0.02/0.98=1/49. Conditional independence under both H and Hᶜ makes the joint likelihood ratio 4·4=16. Posterior odds are 16/49, which converts to probability 16/(16+49)=16/65. Why the other options are wrong: (B) is the posterior odds, not the posterior probability. (C) uses only one signal: prior odds 1:49 become 4:49, giving 4/53; the second independent signal supplies another factor of 4. (D) multiplies the prior probability 0.02 directly by 16. Likelihood ratios multiply prior odds, not prior probabilities.",
          "difficulty": "hard",
          "source": "ch2-bayes-01"
    },
    {
          "question": "Let P(H)=1/2. Under H, P(E₁=1,E₂=1|H)=0.25. Under Hᶜ, the joint probability is 0.4, while each marginal probability is 0.5. What is P(H|E₁=E₂=1)?",
          "options": [
                "5/13",
                "1/2",
                "1/4",
                "5/8"
          ],
          "answer": 0,
          "explanation": "Answer (A). With equal priors, Bayes gives 0.25·0.5/[0.25·0.5+0.4·0.5]=0.25/0.65=5/13. The signals are independent under H but not under Hᶜ, since 0.4≠0.5·0.5. Multiplying their marginal likelihood ratios is therefore invalid. Why the other options are wrong: (B) leaves the prior unchanged despite the unequal joint likelihoods. (C) uses only the likelihood under H and ignores the competing Hᶜ likelihood. (D) is the joint likelihood ratio 0.25/0.4=5/8, not the posterior probability. With equal prior odds, that likelihood ratio gives posterior probability 5/(5+8)=5/13.",
          "difficulty": "hard",
          "source": "ch2-bayes-02"
    },
    {
      "question": "An unknown Bernoulli success probability θ has prior density f(θ)=12θ(1−θ)² on 0<θ<1. Conditional on θ, observations are independent Bernoulli(θ). You observe three successes and one failure. What is the posterior predictive probability that the next observation is a success?",
      "options": [
        "5/9",
        "3/4",
        "2/5",
        "4/7"
      ],
      "answer": 0,
      "explanation": "Answer (A). The prior density is proportional to θ(1−θ)². The likelihood of three successes and one failure is proportional to θ³(1−θ), so the posterior density is proportional to θ⁴(1−θ)³, a Beta(5,4) density. The predictive probability is the posterior mean of θ, equivalently the ratio of the two beta integrals: ∫₀¹12θ⁵(1−θ)³dθ / ∫₀¹12θ⁴(1−θ)³dθ = B(6,4)/B(5,4)=5/9. Why the other options are wrong: (B) 3/4 is the observed fraction of successes; it ignores the prior and posterior uncertainty. (C) 2/5 is the prior mean, before seeing the four observations. (D) 4/7 is the posterior mode, not the posterior mean needed for a one-step predictive probability.",
      "difficulty": "hard",
      "source": "ch2-bayes-03"
    }
  ],
  "bayesian-inference": [
    {
      "question": "Under a Beta(9,5) posterior, the probability of success on the next trial is",
      "options": [
        "9/5",
        "5/14",
        "1/2",
        "9/14"
      ],
      "answer": 3,
      "explanation": "Answer (D). Integrating the Bernoulli likelihood over the posterior gives E[p|data]=9/(9+5)=9/14. Why the others are wrong: (A) 9/5 exceeds 1, so it cannot be a probability. It is just a ratio of the Beta parameters. (B) 5/14 is the posterior mean of the failure probability 1 − p. (C) 1/2 ignores the data. The posterior leans toward success (9 successes to 5 failures).",
      "difficulty": "medium",
      "source": "legacy-355"
    },
    {
      "question": "A success probability p has a Beta(2, 3) prior. In 5 trials there are 4 successes and 1 failure. What is the posterior mean of p?",
      "options": [
        "0.800",
        "0.400",
        "0.600",
        "0.857"
      ],
      "answer": 2,
      "explanation": "Answer (C). The posterior is Beta(2 + 4, 3 + 1) = Beta(6, 4), whose mean is 6/(6 + 4) = 0.6. Why the others are wrong: (A) This is the sample proportion 4/5. The prior pulls the estimate towards its own mean. (B) This is the prior mean 2/5, the value before seeing the data. (D) Uses (2 + 4)/(2 + 5), leaving the 3 prior failures out of the denominator.",
      "difficulty": "medium",
      "source": "new-G05"
    },
    {
      "question": "A success probability p has a uniform prior on (0, 1). In 5 trials there are 0 successes. What is the posterior mean of p?",
      "options": [
        "0.143",
        "0.000",
        "0.167",
        "0.200"
      ],
      "answer": 0,
      "explanation": "Answer (A). The posterior is Beta(1 + 0, 1 + 5) = Beta(1, 6), with mean 1/7 ≈ 0.143. (Laplace’s rule: (successes + 1)/(trials + 2).) Why the others are wrong: (B) This is the sample proportion 0/5. A uniform prior keeps the posterior mean above 0. (C) Uses (0 + 1)/(5 + 1). The posterior is Beta(1, 6), with mean 1/(1 + 6) = 1/7. (D) Takes 1/5 as if one success had been observed.",
      "difficulty": "medium",
      "source": "new-R05"
    },
    {
      "question": "A mean θ has a normal prior with variance 4. One observation is made with noise variance 1. What is the posterior variance of θ?",
      "options": [
        "0.20",
        "0.80",
        "2.50",
        "5.00"
      ],
      "answer": 1,
      "explanation": "Answer (B). Precisions add: 1/4 + 1/1 = 5/4. So the posterior variance is 4/5 = 0.8, smaller than both the prior variance (4) and the noise variance (1). Why the others are wrong: (A) This is 1/5, the share of the prior precision in the total. The posterior variance is 1/(sum of the precisions). (C) Averages the two variances. Combining information always REDUCES the variance below both. (D) Adds the variances, as for the sum of two independent errors. Here the two sources of information are combined, and the precisions add.",
      "difficulty": "medium",
      "source": "new-R06"
    },
    {
      "question": "Why is the Beta-binomial predictive variance generally larger than the Binomial(m, posterior mean) variance?",
      "options": [
        "The Beta prior changes the number of future trials",
        "The future trials are conditionally dependent given p",
        "The posterior mean is not a probability",
        "It includes uncertainty about the shared unknown success probability"
      ],
      "answer": 3,
      "explanation": "Answer (D). Conditional on p the trials are independent, but integrating over uncertain shared p induces positive marginal dependence and extra predictive variance. Why the others are wrong: (A) The number of future trials is fixed in both models. (B) Given p the trials are independent. The dependence appears only after p is integrated out. (C) The posterior mean 9/14 is a perfectly good probability. The extra variance comes from not knowing p.",
      "difficulty": "hard",
      "source": "legacy-356"
    },
    {
      "question": "1% of people have a condition. A test is positive with probability 0.9 for people who have it and with probability 0.1 for people who do not. The test is repeated three times; given the person's true status the results are independent, and all three come out positive. What is the probability the person has the condition?",
      "options": [
        "0.880",
        "0.083",
        "0.729",
        "0.999"
      ],
      "answer": 0,
      "explanation": "Answer (A). Prior odds are 1 : 99. Each positive multiplies the odds by 0.9/0.1 = 9, so three positives give odds 9³ : 99 = 729 : 99. Probability = 729 / (729 + 99) = 729/828 = 81/92 ≈ 0.880. Why the others are wrong: (B) This is the posterior after a single positive. Two more positives should push it much higher. (C) 0.9³ is the chance a person WITH the condition tests positive three times. It is not the chance of having the condition given three positives. (D) Takes 1 − 0.1³ as the answer. That is the chance that a healthy person does NOT test positive three times, a different quantity.",
      "difficulty": "hard",
      "source": "new-N04"
    },
    {
      "question": "A success probability p has a uniform prior on (0, 1). In 3 trials, all 3 are successes. Given this, what is the probability that the next TWO trials are both successes?",
      "options": [
        "16/25",
        "2/3",
        "4/5",
        "1"
      ],
      "answer": 1,
      "explanation": "Answer (B). The posterior for p is Beta(4, 1) with density 4p³. P(next two succeed) = E[p²] = ∫₀¹ p² · 4p³ dp = 4/6 = 2/3. The square of the mean, (4/5)² = 16/25, is smaller because E[p²] ≥ (E[p])². Why the others are wrong: (A) Squares the one-trial predictive probability 4/5. The two future trials share the same unknown p, so they are not independent given the data. (C) This is the probability that the next single trial succeeds. (D) Plugs in the estimate p̂ = 3/3 = 1, as if p were known to be 1.",
      "difficulty": "hard",
      "source": "new-K15"
    },
    {
      "question": "An unknown mean θ has a normal prior with mean 0 and variance 4. One observation y = 3 is made, with normal noise of variance 1 around θ. What is the posterior mean of θ?",
      "options": [
        "2.4",
        "3.0",
        "1.5",
        "0.6"
      ],
      "answer": 0,
      "explanation": "Answer (A). Weights are proportional to precisions: prior 1/4, data 1/1. The posterior mean is (1/4 · 0 + 1 · 3)/(1/4 + 1) = 3/(5/4) = 2.4. (The posterior variance is 1/(5/4) = 0.8.) Why the others are wrong: (B) This is the observation itself. The prior pulls the estimate toward 0. (C) Averages the prior mean and the data equally. The data are more precise (variance 1) than the prior (variance 4), so they get more weight. (D) Gives the prior the larger weight (4/5) and the data the smaller (1/5). It is the other way round.",
      "difficulty": "hard",
      "source": "new-G06"
    },
    {
      "question": "A Poisson rate λ has a Gamma prior with shape 2 and rate 1 (mean 2). Counts of 3 and 5 events are observed in two separate unit-length intervals. What is the posterior mean of λ?",
      "options": [
        "4.00",
        "2.00",
        "3.33",
        "5.00"
      ],
      "answer": 2,
      "explanation": "Answer (C). The posterior is Gamma(shape 2 + 8, rate 1 + 2) = Gamma(10, 3), with mean 10/3 ≈ 3.33. Why the others are wrong: (A) This is the sample mean (3 + 5)/2. The prior pulls the estimate towards 2. (B) This is the prior mean, the value before seeing the data. (D) Uses (2 + 8)/2, leaving the prior’s rate of 1 out of the denominator.",
      "difficulty": "hard",
      "source": "new-G07"
    },
    {
      "question": "A Poisson rate λ has a Gamma(shape 2, rate 1) prior. Counts of 3 and 5 are observed over two separate unit-length intervals. What is the posterior predictive variance of the count in a future interval of length 2?",
      "options": [
        "20/3",
        "100/9",
        "10/3",
        "40/9"
      ],
      "answer": 1,
      "explanation": "Answer (B). The posterior is Gamma(shape 2+3+5, rate 1+2)=Gamma(10,3). For a future exposure t=2, the conditional count has mean and variance 2λ. The law of total variance gives Var(K|data)=E[2λ|data]+Var(2λ|data)=2(10/3)+4(10/9)=100/9. Why the other options are wrong: (A) This is the plug-in Poisson variance using λ=E[λ|data]=10/3; it omits uncertainty about λ. (C) This is the posterior mean rate, not the expected count over two time units. (D) This is only Var(2λ|data), omitting the conditional Poisson variance E[2λ|data].",
      "difficulty": "hard",
      "source": "new-BAYES-10"
    }
  ],
  "discrete-distributions": [
    {
      "question": "X takes values 1,2,3 with probabilities 0.2,0.5,0.3. If Y=(X−2)², what is P(Y=1)?",
      "options": [
        "0.5",
        "0.2",
        "0.3",
        "0.8"
      ],
      "answer": 0,
      "explanation": "Answer (A). Y=1 occurs for X=1 or X=3, so add their masses: 0.2+0.3=0.5. Why the others are wrong: (B) 0.2 is P(X = 1) alone. X = 3 also gives Y = 1. (C) 0.3 is P(X = 3) alone. X = 1 also gives Y = 1. (D) 0.8 adds P(X = 2), but X = 2 gives Y = 0, not 1.",
      "difficulty": "medium",
      "source": "ch5-transform-many-to-one"
    },
    {
      "question": "A fair coin is tossed 100 times. What is the probability of getting strictly more heads than tails?",
      "options": [
        "0.080",
        "0.500",
        "0.540",
        "0.460"
      ],
      "answer": 3,
      "explanation": "Answer (D). By symmetry P(more heads) = P(more tails). Together with the tie they add to 1, so P(more heads) = (1 − P(50 heads))/2. P(50 heads) = C(100, 50)/2¹⁰⁰ ≈ 0.0796, giving (1 − 0.0796)/2 ≈ 0.460. Why the others are wrong: (A) This is the probability of exactly 50 heads, the tie. (B) Splits the probability evenly between “more heads” and “more tails”. The tie takes up part of the total, so each side gets slightly less than 1/2. (C) This is P(heads ≥ tails). It counts the tie as a win.",
      "difficulty": "medium",
      "source": "new-K29"
    },
    {
      "question": "A component has S(1)=P(T>1)=0.9 and S(2)=P(T>2)=0.72. Its discrete hazard at time 2, P(T=2|T≥2), is",
      "options": [
        "0.18",
        "0.1",
        "0.2",
        "0.28"
      ],
      "answer": 2,
      "explanation": "Answer (C). The probability of failing at time 2 after surviving time 1 is (0.9−0.72)/0.9=0.2. Why the others are wrong: (A) 0.18 = 0.9 − 0.72 is the unconditional chance of failing at time 2. The hazard divides by P(T ≥ 2) = 0.9. (B) 0.1 = 1 − S(1) is the chance of failing at time 1. (D) 0.28 = 1 − 0.72 is the chance of failing by time 2, not the conditional hazard.",
      "difficulty": "hard",
      "source": "ch5-discrete-hazard"
    },
    {
      "question": "A loss L has P(L=0)=0.90, P(L=1)=0.06 and P(L=3)=0.04. What is VaR at confidence level 0.95 using Q(α)=inf{x:F(x)≥α}?",
      "options": [
        "0",
        "1",
        "3",
        "0.95"
      ],
      "answer": 1,
      "explanation": "Answer (B). F(0)=0.90<0.95 while F(1)=0.96≥0.95, so the 95% quantile is 1. Why the others are wrong: (A) At level 0.95, F(0) = 0.90 is still below 0.95, so 0 is too small. (C) 3 is the maximum possible loss. F(1) = 0.96 already reaches 0.95. (D) 0.95 is the confidence level, not a loss value.",
      "difficulty": "hard",
      "source": "ch5-var-quantile"
    },
    {
      "question": "X is uniform on {2,3,4} and Y is uniform on {1,2,3}. Which statement holds?",
      "options": [
        "F_X(x) ≥ F_Y(x) for every x",
        "The two CDFs are identical",
        "The two CDFs must cross each other",
        "F_X(x) ≤ F_Y(x) for every x"
      ],
      "answer": 3,
      "explanation": "Answer (D). The CDF of X lies no higher than the CDF of Y at each threshold, so X is first-order stochastically larger. Why the others are wrong: (A) That ordering would make X stochastically smaller, but X takes the larger values. (B) X and Y take different values, so their CDFs differ. (C) The CDF of X stays at or below the CDF of Y everywhere, so they never cross (they only touch where both equal 0 or 1).",
      "difficulty": "hard",
      "source": "ch5-stochastic-order"
    },
    {
      "question": "X is uniform on {0,1,2,3,4} and independent of integer-valued Y. What is P((X+Y) mod 5=0)?",
      "options": [
        "depends on Y",
        "2/5",
        "1/5",
        "1/4"
      ],
      "answer": 2,
      "explanation": "Answer (C). Condition on Y. Adding a fixed residue modulo 5 to a uniform residue remains uniform, so the conditional and unconditional probability is 1/5. Why the others are wrong: (A) Y can be any integer-valued variable. Adding it shifts the uniform residue but keeps it uniform, so the answer does not depend on Y. (B) 2/5 would need two of the five residues to qualify. For any given Y only one residue of X works. (D) 1/4 divides by 4, but X has five equally likely residues.",
      "difficulty": "hard",
      "source": "ch5-uniform-residue"
    },
    {
      "question": "In a uniform random permutation of four distinct values, what is the probability there are exactly two left-to-right records?",
      "options": [
        "1/2",
        "1/4",
        "3/8",
        "11/24"
      ],
      "answer": 3,
      "explanation": "Answer (D). The record-count distribution for n=4 has unsigned Stirling counts (6,11,6,1), so the probability of two records is 11/24. Why the others are wrong: (A) 1/2 = 12/24 is close, but exactly 11 of the 24 orderings have two records. (B) 1/4 = 6/24 is the probability of exactly 1 record (or exactly 3). (C) 3/8 = 9/24 does not match any record count (6, 11, 6, 1 out of 24).",
      "difficulty": "hard",
      "source": "ch5-records"
    },
    {
      "question": "Three fair dice are rolled. What is the probability that exactly two distinct face values appear?",
      "options": [
        "1/36",
        "5/12",
        "5/9",
        "1/2"
      ],
      "answer": 1,
      "explanation": "Answer (B). Choose the repeated face (6 ways), the singleton face (5 ways), and the singleton's position (3 ways): 90 outcomes out of 216, giving 5/12. Why the others are wrong: (A) 1/36 is the chance of one specific ordered outcome. It does not count the 90 outcomes with exactly two values. (C) 5/9 = 120/216 is the probability that all three values are different. (D) 1/2 = 108/216 is not supported by the count: only 90 of the 216 outcomes show exactly two values.",
      "difficulty": "hard",
      "source": "ch5-distinct-dice"
    },
    {
      "question": "Ali tosses 11 fair coins and Bob tosses 10 fair coins. What is the probability that Ali gets strictly more heads than Bob?",
      "options": [
        "10/21",
        "11/21",
        "11/20",
        "1/2"
      ],
      "answer": 3,
      "explanation": "Answer (D). Compare Ali’s first 10 coins with Bob’s 10. By symmetry P(Ali ahead) = P(Bob ahead) = (1 − t)/2, where t is the chance of a tie. If Ali is ahead after 10 coins he wins whatever his 11th coin shows. If tied, he wins only when the 11th coin is heads, probability 1/2. If behind by 1 or more, he cannot win strictly. So P = (1 − t)/2 + t/2 = 1/2. Why the others are wrong: (A) Takes Bob’s share of the tosses, 10/21. Ali’s extra toss helps him, not Bob. (B) Takes Ali’s share of the tosses, 11/21. The extra toss gives Ali less than that edge. (C) Gives Ali an edge of 1/20 for the extra coin. The edge is exactly cancelled by the ties that still count against him.",
      "difficulty": "hard",
      "source": "new-F50"
    }
  ],
  "distributions": [
    {
      "question": "Each trial succeeds with probability 0.2, independently. Let X be the number of trials up to and including the first success. Given that the first 4 trials were all failures, what is the probability that the first success comes after trial 7?",
      "options": [
        "0.200",
        "0.512",
        "0.210",
        "0.410"
      ],
      "answer": 1,
      "explanation": "Answer (B). The geometric distribution is memoryless: after 4 failures, the future looks like a fresh start. The first success is after trial 7 if trials 5, 6 and 7 all fail: 0.8³ = 0.512. Why the others are wrong: (A) This is the chance of success on one trial, not of surviving three more failures. (C) This is P(X > 7) with no knowledge of the first four failures. (D) Uses four more failures. Three more trials (5, 6, 7) must fail.",
      "difficulty": "medium",
      "source": "new-G09"
    },
    {
      "question": "X is Binomial with n = 10 trials and success probability 0.3. What is P(X ≥ 2)?",
      "options": [
        "0.149",
        "0.851",
        "0.233",
        "0.617"
      ],
      "answer": 1,
      "explanation": "Answer (B). P(X ≥ 2) = 1 − P(0) − P(1) = 1 − 0.7¹⁰ − 10(0.3)(0.7⁹) = 1 − 0.0282 − 0.1211 ≈ 0.851. Why the others are wrong: (A) This is P(X ≤ 1), the probability of the opposite event. (C) This is P(X = 2). P(X ≥ 2) also includes 3, 4, … (D) This is P(X ≥ 3), with the cutoff one too high.",
      "difficulty": "medium",
      "source": "new-V06"
    },
    {
      "question": "Each of 1,000 independent items is defective with probability 0.002. Use the Poisson approximation to estimate the probability that exactly 3 items are defective.",
      "options": [
        "0.180",
        "0.135",
        "0.271",
        "0.090"
      ],
      "answer": 0,
      "explanation": "Answer (A). The count is approximately Poisson with mean 1000 × 0.002 = 2. P(N = 3) = e⁻² 2³/3! = e⁻² × 4/3 ≈ 0.180. (The exact binomial value is 0.1805.) Why the others are wrong: (B) This is P(N = 0), the chance of no defects. (C) This is P(N = 1) = P(N = 2) = 2e⁻² ≈ 0.271, not P(N = 3). (D) This is P(N = 4), the next value.",
      "difficulty": "medium",
      "source": "new-V07"
    },
    {
      "question": "Each trial succeeds with probability 0.1, independently. What is the probability that the first success occurs after trial 10, that is, that the first 10 trials all fail?",
      "options": [
        "0.100",
        "0.651",
        "0.349",
        "0.900"
      ],
      "answer": 2,
      "explanation": "Answer (C). P(first 10 trials all fail) = 0.9¹⁰ ≈ 0.349. Why the others are wrong: (A) This is the chance of success on one trial. (B) This is the probability of at least one success in 10 trials. (D) This is the chance that one trial fails. All ten must fail.",
      "difficulty": "medium",
      "source": "new-V08"
    },
    {
      "question": "10 cards are dealt from a well-shuffled 52-card deck. Let X be the number of hearts among them. What is Var(X)?",
      "options": [
        "1.544",
        "1.875",
        "1.702",
        "2.500"
      ],
      "answer": 0,
      "explanation": "Answer (A). For sampling without replacement, Var(X) = n·p·(1 − p)·(N − n)/(N − 1) = 10 × 1/4 × 3/4 × 42/51 = 1.875 × 0.8235 ≈ 1.544. Why the others are wrong: (B) Treats the draws as independent (binomial variance 10 · 1/4 · 3/4). Without replacement, the draws are negatively correlated and the variance is smaller. (C) Applies the finite-population correction as a square root. It multiplies the variance directly (the standard deviation gets the square root). (D) This is E[X] = 10 × 1/4, not the variance.",
      "difficulty": "hard",
      "source": "new-M03"
    },
    {
      "question": "A Poisson count N has mean 2 or mean 6, each with probability 1/2 (which one applies is not known to you). What is P(N = 0)?",
      "options": [
        "0.002",
        "0.018",
        "0.135",
        "0.069"
      ],
      "answer": 3,
      "explanation": "Answer (D). By the law of total probability, P(N = 0) = ½e⁻² + ½e⁻⁶ ≈ ½(0.1353) + ½(0.0025) ≈ 0.069. Because e^(−λ) is convex in λ, this exceeds e⁻⁴ = 0.018. Why the others are wrong: (A) This is P(N = 0) if the mean were 6 for sure. (B) Replaces the mixture by a Poisson with the average mean 4. A mixture is not a Poisson, and e⁻⁴ is smaller than the correct value. (C) This is P(N = 0) if the mean were 2 for sure.",
      "difficulty": "hard",
      "source": "new-G10"
    },
    {
      "question": "X and Y are independent and each is geometric with p = 1/2, counting trials up to and including the first success (so X takes values 1, 2, 3, …). What is P(X = Y)?",
      "options": [
        "1/3",
        "1/4",
        "1/2",
        "2/3"
      ],
      "answer": 0,
      "explanation": "Answer (A). P(X = Y) = Σ_{k≥1} P(X = k)P(Y = k) = Σ (1/2)^k (1/2)^k = Σ (1/4)^k = (1/4)/(1 − 1/4) = 1/3. Why the others are wrong: (B) This is P(X = 1, Y = 1). They can also both equal 2, 3, … (C) Treats “equal” and “different” as equally likely. Equal values are less likely than that. (D) This is P(X ≠ Y).",
      "difficulty": "hard",
      "source": "new-G11"
    },
    {
      "question": "X and Y are independent and each is geometric with p = 1/2, counting trials up to and including the first success. What is E[min(X, Y)]?",
      "options": [
        "1",
        "3/2",
        "2",
        "4/3"
      ],
      "answer": 3,
      "explanation": "Answer (D). min(X, Y) > k exactly when both exceed k, which has probability (1/2)^k × (1/2)^k = (1/4)^k. So the minimum is geometric with success probability 3/4, and its mean is 1/(3/4) = 4/3. Why the others are wrong: (A) Assumes the minimum is always 1. It is 1 only when at least one of them succeeds on trial 1 (probability 3/4). (B) Averages 1 and 2 without a reason. The correct mean follows from the distribution of the minimum. (C) This is E[X] for one geometric variable. The minimum of two is smaller.",
      "difficulty": "hard",
      "source": "new-G12"
    },
    {
      "question": "A random variable is a mixture: with probability 1/2 it is Poisson(2), and with probability 1/2 it is Poisson(6). What is its variance?",
      "options": [
        "4",
        "6",
        "8",
        "10"
      ],
      "answer": 2,
      "explanation": "Use total variance: E[Var(X|J)]+Var(E[X|J]) = (2+6)/2 + Var(2,6) = 4+4=8. Why the other options are wrong: (A) is only the within-component term E[Var(X|J)]=4 and omits variation between the component means. (B) adds an incorrect between-component variance of 2; the equally weighted means 2 and 6 have variance 4. (D) overstates the between-component contribution; total variance is 4+4=8.",
      "difficulty": "hard",
      "source": "priority-dist-01"
    },
    {
      "question": "Let G have a geometric distribution with success probability p on {1,2,…}. For integers m,n≥0, what is P(G>m+n | G>m)?",
      "options": [
        "(1−p)ⁿ",
        "(1−p)ᵐ⁺ⁿ",
        "(1−p)ᵐ",
        "1−(1−p)ⁿ"
      ],
      "answer": 0,
      "explanation": "The geometric tail is P(G>k)=(1−p)ᵏ. Therefore P(G>m+n|G>m)=P(G>m+n)/P(G>m)=(1−p)ᵐ⁺ⁿ/(1−p)ᵐ=(1−p)ⁿ. This identity for every m,n is the memoryless property. Why the other options are wrong: (B) is the unconditional tail at m+n and omits conditioning. (C) is the probability of surviving the first m trials, not the next n after that survival. (D) is the complementary probability of at least one success in the next n trials.",
      "difficulty": "hard",
      "source": "priority-dist-02"
    },
    {
      "question": "A sample of 8 cards is drawn from a 52-card deck without replacement. Let X be the number of aces. Which model is exact?",
      "options": [
        "Binomial(8,1/13)",
        "Poisson(8/13)",
        "Hypergeometric(52,4,8)",
        "Geometric(1/13)"
      ],
      "answer": 2,
      "explanation": "The draws are without replacement, so the indicators are dependent. The exact count is hypergeometric with population size 52, four aces and sample size 8. The binomial model is only an approximation. Why the other options are wrong: (A) assumes independent draws with replacement. (B) is a Poisson approximation, not the exact finite-population model. (D) models the waiting time to a first success, not the number of aces in a fixed-size sample.",
      "difficulty": "medium",
      "source": "priority-dist-03"
    },
    {
      "question": "A random variable X has mean 4 and variance 9. Which statement about its distribution is justified?",
      "options": [
        "X must be normal.",
        "P(|X−4|≥6)≤1/4.",
        "P(X≥10)=1/4 exactly.",
        "X must be nonnegative."
      ],
      "answer": 1,
      "explanation": "Chebyshev gives P(|X−E[X]|≥6)≤Var(X)/6²=9/36=1/4. The first two moments do not determine a normal distribution, an exact tail probability or nonnegativity. Why the other options are wrong: (A) the first two moments do not determine a normal law. (C) Chebyshev gives an upper bound, not an exact tail probability. (D) a variable with mean 4 and variance 9 can take negative values.",
      "difficulty": "medium",
      "source": "priority-dist-04"
    },
    {
      "question": "An event has an unknown persistent regime. At the start, regimes A and B are equally likely. Conditional on A, each day's event occurs independently with probability 1/4; conditional on B, it occurs independently with probability 3/4. Given that the event did not occur on either of the first two days, what is the probability it also does not occur on day three?",
      "options": [
        "0.625",
        "0.700",
        "0.750",
        "0.500"
      ],
      "answer": 1,
      "explanation": "After two non-occurrences, Bayes' rule gives P(A|no event twice) = (1/2)(3/4)^2 / [(1/2)(3/4)^2 + (1/2)(1/4)^2] = 9/10. The predictive probability of another non-occurrence is therefore (9/10)(3/4) + (1/10)(1/4) = 7/10. Why the other options are wrong: (A) updates the regime after only one non-occurrence, giving posterior weight 3/4 on A and predictive probability 5/8. (C) assumes regime A is known. (D) incorrectly leaves the regime weights at 1/2 after observing the two non-occurrences.",
      "difficulty": "hard",
      "source": "priority-dist-05"
    }
  ],
  "negative-binomial": [
    {
      "question": "Each trial succeeds with probability 0.4, independently. What is the probability that the third success occurs exactly on trial 7?",
      "options": [
        "0.124",
        "0.008",
        "0.290",
        "0.166"
      ],
      "answer": 0,
      "explanation": "Answer (A). Trial 7 must be a success, and exactly 2 successes must occur in trials 1 to 6: C(6, 2) × 0.4² × 0.6⁴ × 0.4 = 15 × 0.4³ × 0.6⁴ ≈ 0.124. Why the others are wrong: (B) Multiplies the probabilities for one particular order of results. The two earlier successes can be placed among the first 6 trials in C(6, 2) ways. (C) This is P(exactly 3 successes in 7 trials). It allows the last trial to be a failure. (D) Chooses 3 of the first 6 trials. Only 2 successes are among the first 6, since trial 7 is the third.",
      "difficulty": "medium",
      "source": "new-G13"
    },
    {
      "question": "Each trial succeeds with probability 0.25, independently. What is the expected number of FAILURES before the 4th success?",
      "options": [
        "3",
        "12",
        "4",
        "16"
      ],
      "answer": 1,
      "explanation": "Answer (B). The failures before each success are independent copies with mean (1 − p)/p = 3. For 4 successes: 4 × 3 = 12. (The expected number of trials is 12 + 4 = 16.) Why the others are wrong: (A) This is the expected number of failures before just ONE success, (1 − p)/p = 3. (C) This is the number of successes, not the number of failures. (D) This is the expected number of TRIALS to get 4 successes, r/p. The failures are 16 − 4 = 12.",
      "difficulty": "medium",
      "source": "new-G14"
    },
    {
      "question": "X and Y are independent and each is geometric with p = 1/2, counting trials up to and including the first success. What is P(X + Y = 5)?",
      "options": [
        "0.125",
        "0.031",
        "0.250",
        "0.312"
      ],
      "answer": 0,
      "explanation": "Answer (A). X + Y is the number of trials to the second success. P(5th trial is the 2nd success) = C(4, 1)(1/2)⁵ = 4/32 = 0.125. Why the others are wrong: (B) This is (1/2)⁵, the probability of one specific sequence of 5 trials. Several sequences give X + Y = 5. (C) Uses (1/2)⁴ for each of 4 splits. A sequence with 5 trials has probability (1/2)⁵. (D) This is P(exactly 2 successes in 5 trials). The 5th trial must be the second success.",
      "difficulty": "medium",
      "source": "new-G16"
    },
    {
      "question": "Each trial succeeds with probability 0.3, independently. What is the probability that the 2nd success occurs exactly on trial 6?",
      "options": [
        "0.108",
        "0.022",
        "0.216",
        "0.324"
      ],
      "answer": 0,
      "explanation": "Answer (A). Trial 6 is a success and there is exactly one success among trials 1 to 5: C(5, 1) × 0.3 × 0.7⁴ × 0.3 = 5 × 0.09 × 0.2401 ≈ 0.108. Why the others are wrong: (B) Multiplies the probabilities for one particular order. The first success can be on any of trials 1 to 5. (C) Uses C(5, 2), as if two successes had to be placed among the first 5 trials. Only one success is among them. (D) This is P(exactly 2 successes in 6 trials), which allows the last trial to be a failure.",
      "difficulty": "medium",
      "source": "new-V09"
    },
    {
      "question": "Each trial succeeds with probability 1/2. What is the variance of the number of FAILURES before the 3rd success?",
      "options": [
        "6",
        "3",
        "12",
        "3/2"
      ],
      "answer": 0,
      "explanation": "Answer (A). For the number of failures before the r-th success, Var = r(1 − p)/p² = 3 × 0.5/0.25 = 6, while the mean is r(1 − p)/p = 3. Why the others are wrong: (B) This is the expected number of failures r(1 − p)/p = 3, not its variance. (C) Doubles the correct value. (D) Halves the mean instead of computing the variance.",
      "difficulty": "medium",
      "source": "new-R32"
    },
    {
      "question": "With p=0.4, what is the probability the second success occurs on trial 4?",
      "options": [
        "0.0384",
        "0.1728",
        "0.13824",
        "0.2304"
      ],
      "answer": 1,
      "explanation": "Answer (B). P(T=4)=C(3,1)(0.4)²(0.6)²=0.1728. Why the others are wrong: (A) 0.0384 = 0.4³ × 0.6 uses three successes. The question asks for the second success. (C) 0.13824 = 4 × 0.4² × 0.6³ is the probability that the second success comes on trial 5. (D) 0.2304 allows 4 places for the first success. The second success must be on trial 4, so the first has only 3 places.",
      "difficulty": "hard",
      "source": "legacy-395"
    },
    {
      "question": "A fair die is rolled until the third six appears. Let N be the number of rolls. What is Var(N)?",
      "options": [
        "18",
        "90",
        "30",
        "108"
      ],
      "answer": 1,
      "explanation": "Answer (B). N is the sum of 3 independent geometric waiting times, each with p = 1/6, so Var(N) = 3 × (1 − p)/p² = 3 × (5/6)/(1/36) = 3 × 30 = 90. Why the others are wrong: (A) This is E[N] = 3 × 6, not the variance. (C) This is the variance of the wait for a SINGLE six, (1 − p)/p². Three independent waits add their variances. (D) Uses r/p² = 3 × 36, forgetting the factor (1 − p) in the geometric variance (1 − p)/p².",
      "difficulty": "hard",
      "source": "new-M04"
    },
    {
      "question": "Fair coin tosses: what is the probability that the 3rd head occurs on or before toss 5?",
      "options": [
        "0.1875",
        "0.6875",
        "0.5000",
        "0.8125"
      ],
      "answer": 2,
      "explanation": "Answer (C). The 3rd head is on or before toss 5 exactly when there are at least 3 heads in the first 5 tosses. P(Binomial(5, 1/2) ≥ 3) = (10 + 5 + 1)/32 = 1/2 (by symmetry). Why the others are wrong: (A) This is P(the 3rd head occurs exactly on toss 5) = C(4, 2)/32. The question says on or before toss 5. (B) Uses P(at least 3 heads in 6 tosses)-style counting. The event is determined by the first 5 tosses. (D) Uses P(at least 2 heads in 5 tosses). The 3rd head needs at least 3 heads.",
      "difficulty": "hard",
      "source": "new-R33"
    },
    {
      "question": "Independent Bernoulli trials have success probability 0.3. Let T₄ be the trial on which the fourth success occurs. Which expression equals P(T₄≤8)?",
      "options": [
        "Σₖ₌₄⁸ C(8,k)(0.3)ᵏ(0.7)⁸⁻ᵏ",
        "C(7,3)(0.3)⁴(0.7)⁴",
        "Σₖ₌₀³ C(8,k)(0.3)ᵏ(0.7)⁸⁻ᵏ",
        "C(8,4)(0.3)⁴(0.7)⁴"
      ],
      "answer": 0,
      "explanation": "T₄≤8 exactly when at least four successes occur among the first eight trials. Thus P(T₄≤8)=P(Binomial(8,0.3)≥4)=Σₖ₌₄⁸ C(8,k)(0.3)ᵏ(0.7)⁸⁻ᵏ. This is the negative-binomial/binomial CDF identity. Why the other options are wrong: (B) is the probability that the fourth success occurs exactly on trial 8. (C) is the complementary event T₄>8. (D) counts exactly four successes in eight trials, but T₄≤8 also allows five or more.",
      "difficulty": "hard",
      "source": "priority-negbin-01"
    },
    {
      "question": "A process has independent stages. The waiting time for the first success at stage 1 is geometric with p=1/2; after it occurs, the next stage has p=1/4. What is the expected total number of trials to complete both stages?",
      "options": [
        "4",
        "5",
        "6",
        "8"
      ],
      "answer": 2,
      "explanation": "The expected wait for a geometric(p) success is 1/p. The stages are sequential, so linearity of expectation gives 1/(1/2)+1/(1/4)=2+4=6. Why the other options are wrong: (A) counts only the first stage's expected wait. (B) undercounts the second stage's mean waiting time. (D) adds the two success probabilities' reciprocals incorrectly; the correct sum is 2+4=6.",
      "difficulty": "medium",
      "source": "priority-negbin-02"
    },
    {
      "question": "A fair coin is tossed until the third head appears. Given that the first head has not appeared in the first four tosses, what is the expected additional number of tosses to obtain three heads in total?",
      "options": [
        "6",
        "7",
        "8",
        "10"
      ],
      "answer": 0,
      "explanation": "After four tails, the process still needs three heads. The expected additional waiting time for three successes with p=1/2 is 3/(1/2)=6. Why the other options are wrong: (B) adds one unnecessary expected toss. (C) and (D) are larger than the negative-binomial mean 3/(1/2)=6 and do not follow from the memoryless property after four tails.",
      "difficulty": "hard",
      "source": "priority-negbin-03"
    },
    {
      "question": "Let G₁ and G₂ be independent geometric(p) variables counting trials to the first success. What does G₁+G₂ count?",
      "options": [
        "The trial of the first success only.",
        "The trial on which the second success occurs in a sequence of Bernoulli(p) trials.",
        "The number of failures before the first success.",
        "The number of successes in a fixed number of trials."
      ],
      "answer": 1,
      "explanation": "Concatenating two independent waiting periods to a success gives the waiting time until the second success. This is a negative-binomial waiting time, with support starting at 2. Why the other options are wrong: (A) stops at the first success rather than the second. (C) counts failures before one success, not the total trials to two successes. (D) is a binomial count for a fixed number of trials, whereas this is a waiting time.",
      "difficulty": "medium",
      "source": "priority-negbin-04"
    }
  ],
  "random-variables": [
    {
      "question": "X takes the values 1, 2, 3, 4, 5 with probabilities k/15 for k = 1, …, 5. What is E[X]?",
      "options": [
        "3.000",
        "2.500",
        "5.500",
        "3.667"
      ],
      "answer": 3,
      "explanation": "Answer (D). E[X] = Σ k · (k/15) = (1 + 4 + 9 + 16 + 25)/15 = 55/15 = 11/3 ≈ 3.667. Why the others are wrong: (A) This is the mean if all five values were equally likely. Larger values have larger probabilities here. (B) This is 5/2, the midpoint of 0 and 5. (C) This is Σk² = 55 divided by 10, a slip in the denominator (the probabilities have denominator 15).",
      "difficulty": "easy",
      "source": "new-R39"
    },
    {
      "question": "A portfolio has 20 independent positions, each defaulting with probability 0.02. What is the expected number of defaults?",
      "options": [
        "0.02",
        "0.08",
        "0.4",
        "2"
      ],
      "answer": 2,
      "explanation": "Answer (C). Write the count as a sum of 20 indicators. Its expectation is 20×0.02=0.4. Why the others are wrong: (A) 0.02 is one position’s default probability, not the expected count over 20 positions. (B) 0.08 = 4 × 0.02 uses 4 positions instead of 20. (D) 2 would need a default probability of 0.1 per position, five times the stated 0.02.",
      "difficulty": "medium",
      "source": "ch5-indicator-portfolio"
    },
    {
      "question": "A fair coin is tossed until the first tail. If there were k heads before it, you win 2^k dollars, except that the prize is capped at 2^10 = 1024 dollars (you win 1024 dollars whenever k ≥ 10). What is the expected prize?",
      "options": [
        "5 dollars",
        "10 dollars",
        "Infinite",
        "6 dollars"
      ],
      "answer": 3,
      "explanation": "Answer (D). For k = 0, 1, …, 9 the term is P(k heads then a tail) × 2^k = (1/2)^(k+1) × 2^k = 1/2, so these ten terms add up to 5. The remaining case, k ≥ 10, has probability (1/2)^10 and pays 1024, adding 1. Total: 6 dollars. Why the others are wrong: (A) This is the sum of the first 10 terms (each worth 1/2). It leaves out the prize for k ≥ 10, which has probability 1/1024 and pays 1024: another dollar. (B) Counts each of the 10 uncapped terms as 1 dollar. Each is (1/2)^(k+1) × 2^k = 1/2 dollar. (C) The uncapped game has no finite mean, but this game has a cap, which makes the sum finite.",
      "difficulty": "medium",
      "source": "new-N36"
    },
    {
      "question": "A discrete random variable X takes values 0, 1 and 2 with probabilities 0.2, 0.5 and 0.3. What is E[X]?",
      "options": [
        "1.1",
        "1.0",
        "1.3",
        "0.8"
      ],
      "answer": 0,
      "explanation": "E[X]=0·0.2+1·0.5+2·0.3=1.1. (B) omits the contribution from X=2; (C) overweights the largest value; (D) treats the probability at X=0 as if it contributed a positive value. Why the other options are wrong: (B) omits the contribution 2(0.3)=0.6. (C) overweights the contribution from X=2. (D) does not apply E[X]=ΣxP(X=x) to the stated support and probabilities.",
      "difficulty": "medium",
      "source": "new-N37"
    },
    {
      "question": "Five fair dice are rolled. A pair of dice “matches” if they show the same number. What is the expected number of matching pairs among the C(5, 2) = 10 pairs?",
      "options": [
        "1.667",
        "0.833",
        "3.333",
        "10.000"
      ],
      "answer": 0,
      "explanation": "Answer (A). Each of the 10 pairs matches with probability 1/6. By linearity of expectation, E = 10 × 1/6 = 5/3 ≈ 1.667 (even though the matches are not independent). Why the others are wrong: (B) Takes 5/6, as if only the five dice themselves each had a 1/6 chance. The count is over PAIRS. (C) Counts ordered pairs (20 of them) instead of unordered pairs. (D) This is the number of pairs. Each pair matches only with probability 1/6.",
      "difficulty": "medium",
      "source": "new-G18"
    },
    {
      "question": "You roll a fair die up to three times. After the first and the second roll you may stop and take that roll as your payoff, or roll again. After the third roll you must take it. With optimal play, what is the expected payoff?",
      "options": [
        "4.250",
        "4.625",
        "4.958",
        "4.667"
      ],
      "answer": 3,
      "explanation": "Answer (D). Work backwards. With one roll left the value is 3.5. With two rolls left: stop on 4, 5, 6, else reroll: (4+5+6)/6 + (3/6)(3.5) = 4.25. With three rolls left: stop only on 5 or 6 (they beat 4.25): (5+6)/6 + (4/6)(4.25) = 11/6 + 17/6 = 14/3 ≈ 4.667. Why the others are wrong: (A) This is the value of the game with only two rolls. The third roll adds value. (B) Stops on 4 or more at the first roll, comparing with 3.5. With two rolls left, a reroll is worth 4.25, so you should only stop on 5 or 6. (C) This is E[max of three dice] = 4.958. It would need you to see all three rolls before choosing.",
      "difficulty": "hard",
      "source": "new-N38"
    },
    {
      "question": "A random variable X takes values −1, 0 and 2 with probabilities 0.2, 0.5 and 0.3. What is Var(X)?",
      "options": [
        "0.84",
        "1.40",
        "1.24",
        "0.96"
      ],
      "answer": 2,
      "explanation": "E[X]=−0.2+0+0.6=0.4 and E[X²]=0.2+0+1.2=1.4. Therefore Var(X)=E[X²]−E[X]²=1.4−0.16=1.24. (B) is the second moment before subtracting the squared mean; the other values use an incorrect mean or second-moment calculation. Why the other options are wrong: (A) subtracts an incorrect squared mean. (B) is E[X²], the second moment, before subtracting E[X]². (D) uses an incorrect second-moment calculation.",
      "difficulty": "hard",
      "source": "new-F14"
    },
    {
      "question": "X₁, …, X₁₀₀ are independent with the same continuous distribution. A record occurs at position k if Xₖ is larger than all earlier values (X₁ is always a record). What is the expected number of records?",
      "options": [
        "1.000",
        "5.187",
        "10.000",
        "50.000"
      ],
      "answer": 1,
      "explanation": "Answer (B). P(record at k) = 1/k, since each of the first k values is equally likely to be the largest. By linearity, E[records] = 1 + 1/2 + … + 1/100 = H₁₀₀ ≈ 5.187. Why the others are wrong: (A) Assumes only the first value is a record. Each later value has a 1/k chance of being the largest so far. (C) Takes √100. The number of records grows like ln n, much more slowly. (D) Assumes half the positions are records.",
      "difficulty": "hard",
      "source": "new-R40"
    },
    {
      "question": "A fair die is rolled repeatedly and the rolls are added up. What is the expected number of rolls until the running total first exceeds 6 (is at least 7)?",
      "options": [
        "1.714",
        "2.000",
        "2.522",
        "3.500"
      ],
      "answer": 2,
      "explanation": "Answer (C). Let f(s) be the expected number of further rolls when the total is s. f(s) = 1 + (1/6) Σ f(s+x) with f(s) = 0 for s ≥ 7. Working up from f(6) = 1, f(5) = 7/6, f(4) = (7/6)², …, f(0) = (7/6)⁶ ≈ 2.522. (This beats the tempting 7/3.5 = 2, because the walk can stall on small rolls.) Why the others are wrong: (A) Divides the target 6 by the mean roll 3.5. The total has to reach 7, and overshoot also matters. (B) Divides 7 by the mean roll 3.5. By Wald’s identity E[total] = 3.5 × E[rolls], but the final total overshoots 7 on average, so E[rolls] is bigger than 2. (D) Reports the mean of one roll. The question is about the number of rolls.",
      "difficulty": "hard",
      "source": "new-N39"
    }
  ],
  "continuous-rv": [
    {
      "question": "X has density f(x) = 2(1 − x) on (0, 1). What is E[X]?",
      "options": [
        "1/2",
        "1/3",
        "2/3",
        "1/6"
      ],
      "answer": 1,
      "explanation": "Answer (B). E[X] = ∫₀¹ x · 2(1 − x) dx = 2(1/2 − 1/3) = 1/3. Why the others are wrong: (A) This is the mean of a uniform variable. The density 2(1 − x) puts more weight near 0. (C) This is the mean if the density were 2x (weight near 1). (D) This is E[X²] = ∫x² · 2(1 − x) dx = 1/6, not E[X].",
      "difficulty": "easy",
      "source": "new-R09"
    },
    {
      "question": "X is a standard normal random variable. What is E[X⁶]?",
      "options": [
        "3",
        "6",
        "15",
        "105"
      ],
      "answer": 2,
      "explanation": "Answer (C). For a standard normal, E[X^(2k)] = (2k − 1)!! = 1 × 3 × 5 × … × (2k − 1). For 2k = 6: 1 × 3 × 5 = 15. (It follows from E[X^(2k)] = (2k − 1) E[X^(2k−2)], obtained by integrating by parts.) Why the others are wrong: (A) This is E[X⁴] = 3. (B) Uses 3! = 6. The moments of a standard normal are the double factorials 1, 3, 15, 105, …, which are bigger. (D) This is E[X⁸] = 7!! = 105.",
      "difficulty": "medium",
      "source": "new-M05"
    },
    {
      "question": "X is uniform on (0, 1) and Y = X². What is the value of the density of Y at y = 1/9?",
      "options": [
        "1.50",
        "1.00",
        "3.00",
        "0.11"
      ],
      "answer": 0,
      "explanation": "Answer (A). The CDF of Y is P(X² ≤ y) = P(X ≤ √y) = √y. The density is its derivative: f_Y(y) = 1/(2√y). At y = 1/9, √y = 1/3 and f_Y = 1/(2/3) = 1.5. Why the others are wrong: (B) Takes f_Y(y) = f_X(√y) = 1, forgetting the factor |dx/dy|. (C) Uses |dx/dy| = 1/√y = 3. The derivative of √y is 1/(2√y), which has the factor 1/2. (D) This is the value of y itself, not the density at y.",
      "difficulty": "medium",
      "source": "new-M16"
    },
    {
      "question": "X is exponential with rate 2 (mean 1/2). What is P(X > 1 | X > 0.5)?",
      "options": [
        "0.135",
        "0.368",
        "0.607",
        "0.632"
      ],
      "answer": 1,
      "explanation": "Answer (B). By memorylessness, P(X > 1 | X > 0.5) = P(X > 0.5) = e^(−2 × 0.5) = e⁻¹ ≈ 0.368. Why the others are wrong: (A) This is P(X > 1) with no conditioning. (C) Uses a rate of 1 instead of 2 (a mean of 1 instead of 1/2). (D) This is P(X ≤ 0.5), the lower tail. The question asks for an upper-tail probability.",
      "difficulty": "medium",
      "source": "new-G22"
    },
    {
      "question": "X is exponential with rate 2. What is its median?",
      "options": [
        "0.500",
        "0.693",
        "1.386",
        "0.347"
      ],
      "answer": 3,
      "explanation": "Answer (D). The median m satisfies P(X > m) = e^(−2m) = 1/2, so m = (ln 2)/2 ≈ 0.347. Why the others are wrong: (A) This is the mean 1/λ. The median of an exponential is smaller than its mean. (B) This is ln 2, the median for rate 1. Rate 2 halves it. (C) Multiplies by the rate instead of dividing.",
      "difficulty": "medium",
      "source": "new-G23"
    },
    {
      "question": "X is exponential with rate 1 and Y is exponential with rate 3, independent. What is P(X > Y)?",
      "options": [
        "1/4",
        "1/3",
        "3/4",
        "1/2"
      ],
      "answer": 2,
      "explanation": "Answer (C). For independent exponentials, P(Y < X) = rate of Y/(rate of X + rate of Y) = 3/(1 + 3) = 3/4. Why the others are wrong: (A) This is P(Y > X), the opposite event. (B) Takes 1/3, the ratio of the rates. The probability involves the share of the total rate. (D) Assumes equal chances. Y has the larger rate, so it tends to be smaller.",
      "difficulty": "medium",
      "source": "new-R10"
    },
    {
      "question": "A density is f(x)=cx on [0,2]. What is P(X>1)?",
      "options": [
        "1/4",
        "3/4",
        "1/2",
        "1"
      ],
      "answer": 1,
      "explanation": "Answer (B). Normalization gives c=1/2. Integrating from 1 to 2 gives ∫x/2 dx=3/4, not the density height at the endpoint. Why the others are wrong: (A) 1/4 is P(X ≤ 1) for this density, the opposite tail. (C) 1/2 is the height of the density at x = 1, not an area. (D) 1 is the total probability. The part above 1 is only 3/4 of it.",
      "difficulty": "hard",
      "source": "legacy-401"
    },
    {
      "question": "X is uniform on (0, 1). What is E[1/(1 + X)]?",
      "options": [
        "0.667",
        "0.500",
        "0.750",
        "0.693"
      ],
      "answer": 3,
      "explanation": "Answer (D). E[1/(1 + X)] = ∫₀¹ 1/(1 + x) dx = ln 2 ≈ 0.693. The function 1/(1 + x) is convex, so E[f(X)] ≥ f(E[X]) = 2/3. Why the others are wrong: (A) Computes 1/(1 + E[X]) = 1/1.5. The expectation of a function is not the function of the expectation. (B) Uses the value at x = 1, as if X always took its largest value. (C) Averages the values 1 (at x = 0) and 1/2 (at x = 1). The function is not linear, so this overshoots.",
      "difficulty": "hard",
      "source": "new-G21"
    },
    {
      "question": "X has density f(x) = 3x² on (0, 1). What is Var(X)?",
      "options": [
        "0.0375",
        "0.0833",
        "0.5625",
        "0.6000"
      ],
      "answer": 0,
      "explanation": "Answer (A). E[X] = ∫ x · 3x² dx = 3/4 and E[X²] = ∫ x² · 3x² dx = 3/5. So Var(X) = 3/5 − 9/16 = 48/80 − 45/80 = 3/80 = 0.0375. Why the others are wrong: (B) This is the variance of a uniform variable on (0, 1). The density 3x² is skewed toward 1. (C) This is E[X]² = (3/4)², not the variance. (D) This is E[X²] = 3/5. The variance subtracts E[X]².",
      "difficulty": "hard",
      "source": "new-G24"
    }
  ],
  "expectation-variance": [
    {
      "question": "The numbers 1, 2, …, 10 are written in a uniformly random order. What is the expected number of positions i (1 ≤ i ≤ 9) at which the i-th number is larger than the (i+1)-th number?",
      "options": [
        "22.5",
        "5",
        "2.25",
        "4.5"
      ],
      "answer": 3,
      "explanation": "Answer (D). Let I(i) = 1 if the i-th number exceeds the (i+1)-th. By symmetry P(I(i)=1) = 1/2, even though the I(i) are not independent. Linearity of expectation does not need independence, so E = 9 × 1/2 = 4.5. Why the others are wrong: (A) Counts all 45 pairs i < j (inversions), not just neighbouring positions. (B) Uses 10 positions (n/2). There are only 9 neighbouring pairs. (C) Takes the chance of a descent as 1/4, as if two separate things both had to happen.",
      "difficulty": "medium",
      "source": "new-P06"
    },
    {
      "question": "Two fair six-sided dice give independent results X and Y. What is E|X − Y|?",
      "options": [
        "35/6",
        "√(35/6)",
        "0",
        "35/18"
      ],
      "answer": 3,
      "explanation": "Answer (D). Count pairs by gap d = |X − Y|: d=0 has 6 pairs, d=1 has 10, d=2 has 8, d=3 has 6, d=4 has 4, d=5 has 2. E = (0·6 + 1·10 + 2·8 + 3·6 + 4·4 + 5·2)/36 = 70/36 = 35/18 ≈ 1.94. Why the others are wrong: (A) This is Var(X − Y), not the mean absolute difference. (B) This is the standard deviation of X − Y, not E|X − Y|. (C) Moves the absolute value outside: |E[X] − E[Y]| = 0. Absolute value does not commute with expectation.",
      "difficulty": "medium",
      "source": "new-P12"
    },
    {
      "question": "A fair coin is tossed 11 times. A run is a maximal block of equal outcomes (for example HHTHT has 4 runs). What is the expected number of runs?",
      "options": [
        "5.00",
        "5.50",
        "6.00",
        "2.75"
      ],
      "answer": 2,
      "explanation": "Answer (C). The number of runs = 1 + (number of positions i with toss i ≠ toss i+1). Each of the 10 neighbouring pairs differs with probability 1/2, so E = 1 + 10/2 = 6. Why the others are wrong: (A) Counts only the switches between H and T (10 × 1/2 = 5) and forgets that the first run starts without a switch. (B) Treats each of the 11 tosses as starting a new run with probability 1/2. The first toss always starts a run. (D) Takes P(switch) = 1/4, as if two separate events both had to happen.",
      "difficulty": "medium",
      "source": "new-N08"
    },
    {
      "question": "A fair six-sided die is rolled 6 times. What is the expected number of different faces that appear at least once?",
      "options": [
        "2.009",
        "3.991",
        "3.589",
        "6.000"
      ],
      "answer": 1,
      "explanation": "Answer (B). For each face, P(it appears at least once in 6 rolls) = 1 − (5/6)⁶ ≈ 0.665. There are 6 faces, so by linearity E = 6(1 − (5/6)⁶) ≈ 3.991. Why the others are wrong: (A) This is the expected number of faces that do NOT appear, the complement of what is asked. (C) Uses an exponent of 5. A given face has to be missed on all 6 rolls. (D) Assumes every roll shows a new face. Repeats are likely.",
      "difficulty": "medium",
      "source": "new-N10"
    },
    {
      "question": "If Var(X)=4, Var(Y)=9 and Corr(X,Y)=−1/2, find Var(X+Y).",
      "options": [
        "13",
        "9",
        "7",
        "1"
      ],
      "answer": 2,
      "explanation": "Answer (C). Standard deviations are 2 and 3, so Cov=Corr·σXσY=−3. Therefore Var(X+Y)=4+9+2(−3)=7. Why the others are wrong: (A) 13 = 4 + 9 ignores the negative correlation. (B) 9 is Var(Y) alone. (D) 1 = 4 + 9 − 12 is the value for correlation −1, not −1/2.",
      "difficulty": "hard",
      "source": "legacy-398"
    },
    {
      "question": "A well-shuffled 52-card deck is dealt one card at a time. What is the expected number of cards dealt, up to and including the first ace?",
      "options": [
        "10.4",
        "13",
        "10.6",
        "26.5"
      ],
      "answer": 2,
      "explanation": "Answer (C). The 4 aces cut the 48 other cards into 5 gaps. By symmetry each gap holds 48/5 = 9.6 cards on average. The first ace comes right after the first gap, so its position is 9.6 + 1 = 10.6. Why the others are wrong: (A) 52/5 splits the whole deck into 5 equal parts, aces included. The 5 gaps are made by the aces, so only the 48 non-aces are being split. (B) This is 1/p with p = 4/52, valid only if cards were drawn with replacement. Here the deck gets used up, so the first ace comes sooner. (D) (52+1)/2 is the expected position of one specific card. There are 4 aces, so the first one arrives earlier.",
      "difficulty": "hard",
      "source": "new-P03"
    },
    {
      "question": "A fair die is rolled repeatedly until the first six appears. What is the expected total of all the rolls, including the final six?",
      "options": [
        "15",
        "23.5",
        "18",
        "21"
      ],
      "answer": 3,
      "explanation": "Answer (D). Let E be the expected total. The first roll is a six with probability 1/6 (stop with 6), otherwise it is a non-six (average 3) and the game restarts: E = (1/6)(6) + (5/6)(3 + E). So E = 1 + 2.5 + (5/6)E, which gives E = 21. Equivalently: 5 non-six rolls × 3 + the final 6 = 21. Why the others are wrong: (A) Counts the 5 earlier rolls at 3 each and forgets to add the final six. (B) Treats the 5 earlier rolls as ordinary dice (3.5 each). But they are known not to be sixes, so they average 3. (C) Averages 3 over all 6 rolls, but the last roll is a six, not a typical non-six.",
      "difficulty": "hard",
      "source": "new-P09"
    },
    {
      "question": "You roll a fair die. You may keep the result as your payoff, or roll once more and take that second result (no further rolls). With the best strategy, what is your expected payoff?",
      "options": [
        "4.17",
        "4.25",
        "4.47",
        "3.50"
      ],
      "answer": 1,
      "explanation": "Answer (B). A reroll is worth 3.5, so keep the first roll only if it is 4, 5 or 6. Expected payoff = (4 + 5 + 6)/6 + (3/6)(3.5) = 2.5 + 1.75 = 4.25. Why the others are wrong: (A) Keeps a first roll of 3 or more. But a 3 is worse than the 3.5 you expect from rerolling, so you should reroll a 3. (C) This is E[max of two rolls]. It would need you to see both rolls before choosing. (D) This is the value of a single roll, ignoring the option to keep or reroll.",
      "difficulty": "hard",
      "source": "new-P18"
    },
    {
      "question": "The numbers 1, 2, …, 10 are placed in a uniformly random order. A position i (2 ≤ i ≤ 9) is a local maximum if its number is larger than both of its neighbours. What is the expected number of local maxima?",
      "options": [
        "8/3",
        "4/3",
        "10/3",
        "4"
      ],
      "answer": 0,
      "explanation": "Answer (A). Look at three consecutive positions. Each of the 3 numbers is equally likely to be the largest, so P(middle is largest) = 1/3. There are 8 interior positions, and linearity of expectation does not need independence: E = 8 × 1/3 = 8/3. Why the others are wrong: (B) Takes P(local max) = 1/6, as if “larger than the left neighbour” and “larger than the right neighbour” had probability 1/3 each and were multiplied. (C) Uses all 10 positions. The two end positions have only one neighbour, so they are not counted by the definition. (D) Takes P(local max) = 1/2, which is the probability of being larger than just one given neighbour.",
      "difficulty": "hard",
      "source": "new-N07"
    },
    {
      "question": "A standard 52-card deck (26 red, 26 black) is turned over one card at a time. What is the expected number of red cards that appear before the first black card?",
      "options": [
        "1.000",
        "0.963",
        "0.481",
        "0.926"
      ],
      "answer": 1,
      "explanation": "Answer (B). For each red card, define an indicator for “this red card comes before all 26 black cards”. Among that red card and the 26 black cards, each is equally likely to be first, so the probability is 1/27. Summing over 26 red cards gives 26/27 ≈ 0.963. Why the others are wrong: (A) Treats it as repeated 50-50 draws, where the expected number of reds before the first black is 1. Here the deck runs out of cards, which makes the first black come sooner. (C) Halves the correct value, for example by also dividing by 2 for “red or black”. (D) Counts 25 reds that could precede the black cards instead of 26.",
      "difficulty": "hard",
      "source": "new-N09"
    },
    {
      "question": "A coin lands heads with probability 0.3. To get a fair result you toss it in pairs: HT counts as “heads”, TH counts as “tails”, and HH or TT is thrown away and the pair is tossed again. What is the expected number of tosses needed to produce one fair result?",
      "options": [
        "2.00",
        "4.76",
        "2.38",
        "3.33"
      ],
      "answer": 1,
      "explanation": "Answer (B). A pair gives HT or TH with probability 2pq = 2(0.3)(0.7) = 0.42, so the number of pairs is geometric with mean 1/0.42 ≈ 2.38. Each pair is 2 tosses, so the expected number of tosses is 2/0.42 = 1/(pq) ≈ 4.76. Why the others are wrong: (A) Assumes the first pair always works. HH or TT (probability 0.58) forces another try. (C) This is the expected number of PAIRS, 1/(2pq) ≈ 2.38. Each pair uses 2 tosses. (D) This is the expected wait for the first head, which is not what ends the procedure.",
      "difficulty": "hard",
      "source": "new-F51"
    }
  ],
  "gamma-beta-distributions": [
    {
      "question": "X has a Gamma distribution with shape 4 and rate 2. What is Var(X)?",
      "options": [
        "2",
        "1/2",
        "1",
        "8"
      ],
      "answer": 2,
      "explanation": "Answer (C). For a Gamma distribution with shape α and rate λ, Var = α/λ² = 4/4 = 1. Why the others are wrong: (A) This is E[X] = 4/2, not the variance. (B) Divides by λ³ instead of λ². The variance of a Gamma(α, λ) variable is α/λ². (D) This is αλ = 8, which multiplies instead of dividing.",
      "difficulty": "medium",
      "source": "new-V10"
    },
    {
      "question": "X has a Beta(3, 3) distribution. What is Var(X)?",
      "options": [
        "0.0833",
        "0.0357",
        "0.0417",
        "0.2500"
      ],
      "answer": 1,
      "explanation": "Answer (B). Var = ab/((a + b)²(a + b + 1)) = 9/(36 × 7) = 1/28 ≈ 0.0357. Why the others are wrong: (A) This is the variance of a uniform variable, Beta(1, 1). Beta(3, 3) is more concentrated around 1/2. (C) Uses (a + b) instead of (a + b + 1) in the last factor of the denominator, giving 9/(36 × 6) = 1/24. (D) This is the maximum possible variance of a variable on [0, 1] (Bernoulli(1/2)). Beta(3, 3) is far less spread out.",
      "difficulty": "medium",
      "source": "new-V11"
    },
    {
      "question": "X has a Beta(2, 8) distribution. What is Var(X)?",
      "options": [
        "0.1600",
        "0.1455",
        "0.0145",
        "0.0016"
      ],
      "answer": 2,
      "explanation": "Answer (C). Var = ab/((a + b)²(a + b + 1)) = 16/(100 × 11) = 16/1,100 ≈ 0.0145. Why the others are wrong: (A) This is mean × (1 − mean) = 0.2 × 0.8 = 0.16, the variance of a Bernoulli variable, not of the Beta. (B) Uses 16/(10 × 11) instead of 16/(10² × 11). (D) Divides 0.16 by 100, a slip in the denominator.",
      "difficulty": "medium",
      "source": "new-R13"
    },
    {
      "question": "X and Y are independent exponential random variables with rates 1 and 2 (means 1 and 1/2). What is E[max(X, Y)]?",
      "options": [
        "1",
        "3/2",
        "11/6",
        "7/6"
      ],
      "answer": 3,
      "explanation": "Answer (D). Since max + min = X + Y, E[max] = E[X] + E[Y] − E[min]. The minimum of independent exponentials is exponential with the rates added: rate 3, so E[min] = 1/3. E[max] = 1 + 1/2 − 1/3 = 7/6. Why the others are wrong: (A) Takes the larger of the two means. The maximum of two random times is usually bigger than either mean. (B) This is E[X + Y]. The maximum is smaller than the sum. (C) Uses E[X] + E[Y] + E[min] instead of E[X] + E[Y] − E[min].",
      "difficulty": "hard",
      "source": "new-N31"
    },
    {
      "question": "Three independent random numbers are drawn uniformly from (0, 1). What is the variance of the middle one (the median)?",
      "options": [
        "0.0500",
        "0.0833",
        "0.0375",
        "0.0250"
      ],
      "answer": 0,
      "explanation": "Answer (A). The k-th smallest of n uniforms is Beta(k, n − k + 1). For the median of 3, Beta(2, 2) has variance ab/((a + b)²(a + b + 1)) = 4/(16 × 5) = 1/20 = 0.05. Why the others are wrong: (B) This is the variance of one uniform variable. The median of three is more tightly concentrated. (C) This is the variance of the smallest (or the largest) of three, a Beta(1, 3) variable. (D) Half of the correct value.",
      "difficulty": "hard",
      "source": "new-G26"
    },
    {
      "question": "X has a Gamma distribution with shape 2 and rate 1, and Y has a Gamma distribution with shape 3 and rate 1, independent of X. What is P(X + Y > 5)?",
      "options": [
        "0.265",
        "0.560",
        "0.440",
        "0.616"
      ],
      "answer": 2,
      "explanation": "Answer (C). X + Y is Gamma(5, 1), the time of the 5th arrival of a rate-1 Poisson process. It exceeds 5 exactly when there are at most 4 arrivals in [0, 5]: P(Poisson(5) ≤ 4) = e⁻⁵(1 + 5 + 12.5 + 20.83 + 26.04) ≈ 0.440. Why the others are wrong: (A) Uses P(N ≤ 3) for a Poisson(5) count. The event needs N ≤ 4. (B) This is P(X + Y ≤ 5), the opposite event. (D) Uses P(N ≤ 5). The event needs N ≤ 4.",
      "difficulty": "hard",
      "source": "new-V12"
    },
    {
      "question": "X has a Gamma distribution with shape 5 and rate 1 (the time of the 5th arrival of a rate-1 Poisson process). What is P(X ≤ 3)?",
      "options": [
        "0.185",
        "0.101",
        "0.353",
        "0.815"
      ],
      "answer": 0,
      "explanation": "Answer (A). The 5th arrival is by time 3 exactly when there are at least 5 arrivals in [0, 3], a Poisson(3) count. P(N ≥ 5) = 1 − e⁻³(1 + 3 + 4.5 + 4.5 + 3.375) ≈ 1 − 0.8153 = 0.185. Why the others are wrong: (B) This is P(Poisson(3) = 5), the chance of exactly 5 arrivals, not at least 5. (C) This is P(N ≥ 4). The 5th arrival is by time 3 only if there are at least 5. (D) This is P(X > 3), the probability that the 5th arrival comes AFTER time 3.",
      "difficulty": "hard",
      "source": "new-R14"
    },
    {
      "question": "X has a Beta(2, 3) distribution, with density 12x(1 − x)². What is P(X > 1/2)?",
      "options": [
        "1/2",
        "11/16",
        "3/16",
        "5/16"
      ],
      "answer": 3,
      "explanation": "Answer (D). ∫_{1/2}^1 12x(1 − x)² dx = 5/16. (Via the Beta–Binomial link: P(Beta(2, 3) > 1/2) = P(Binomial(4, 1/2) ≤ 1) = (1 + 4)/16 = 5/16.) Why the others are wrong: (A) Assumes the distribution is symmetric about 1/2. Beta(2, 3) is skewed toward 0. (B) This is P(X ≤ 1/2). (C) This is P(Binomial(4, 1/2) = 1) or similar, one term of the sum instead of the correct two (1 + 4)/16.",
      "difficulty": "hard",
      "source": "new-R15"
    },
    {
      "question": "X has a Gamma distribution with shape 3 and rate 1, and Y has a Gamma distribution with shape 2 and rate 1, independent of X. What is P(X/(X + Y) < 1/2)?",
      "options": [
        "1/2",
        "3/5",
        "11/16",
        "5/16"
      ],
      "answer": 3,
      "explanation": "Answer (D). X/(X + Y) has a Beta(3, 2) distribution. For integer parameters, P(Beta(3, 2) < 1/2) = P(Binomial(4, 1/2) ≥ 3) = (4 + 1)/16 = 5/16. Why the others are wrong: (A) Assumes the ratio is equally likely to be above or below 1/2. X has the larger shape, so X/(X + Y) tends to be above 1/2. (B) This is E[X/(X + Y)] = 3/5, an average value, not a probability. (C) This is P(X/(X + Y) > 1/2), the opposite event.",
      "difficulty": "hard",
      "source": "new-K22"
    }
  ],
  "normal-distribution": [
    {
      "question": "X is normal with mean 0 and variance 1, and Y is independent and normal with mean 1 and variance 4. What is P(X > Y)?",
      "options": [
        "0.327",
        "0.282",
        "0.369",
        "0.500"
      ],
      "answer": 0,
      "explanation": "Answer (A). X − Y is normal with mean 0 − 1 = −1 and variance 1 + 4 = 5. So P(X > Y) = P(X − Y > 0) = P(Z > 1/√5) = P(Z > 0.447) ≈ 0.327. Why the others are wrong: (B) Takes Var(X − Y) = 4 − 1 = 3. Variances of independent variables add, even for a difference. (C) Takes the standard deviation of X − Y as 1 + 2 = 3. Standard deviations do not add, variances do. (D) Assumes P(X > Y) = 1/2, which is only right when the two means are equal.",
      "difficulty": "medium",
      "source": "new-N45"
    },
    {
      "question": "X is a standard normal random variable. What is E[max(X, 0)]?",
      "options": [
        "0.159",
        "0.500",
        "0.798",
        "0.399"
      ],
      "answer": 3,
      "explanation": "Answer (D). E[max(X, 0)] = ∫₀^∞ x φ(x) dx = φ(0) = 1/√(2π) ≈ 0.399. (This is the value of an at-the-money call with unit volatility.) Why the others are wrong: (A) Forgets the square root: the density at 0 is 1/√(2π), not 1/(2π). (B) This is P(X > 0). The question asks for the expected size of the positive part. (C) This is E[X | X > 0]. The unconditional expectation multiplies it by P(X > 0) = 1/2.",
      "difficulty": "medium",
      "source": "new-K35"
    },
    {
      "question": "X is normal with mean 50 and standard deviation 10. What is its 90th percentile? (The standard normal 90th percentile is 1.28.)",
      "options": [
        "60.0",
        "62.8",
        "65.0",
        "70.0"
      ],
      "answer": 1,
      "explanation": "Answer (B). The 90th percentile is μ + zσ with z = 1.28: 50 + 1.28 × 10 = 62.8. Why the others are wrong: (A) Takes the value one standard deviation above the mean (z = 1, the 84th percentile). (C) Takes z = 1.5, which is the 93rd percentile. (D) Takes z = 2, the 97.7th percentile.",
      "difficulty": "medium",
      "source": "new-R35"
    },
    {
      "question": "Z₁, Z₂ and Z₃ are independent standard normal random variables. What is the variance of Z₁² + Z₂² + Z₃²?",
      "options": [
        "3",
        "6",
        "9",
        "12"
      ],
      "answer": 1,
      "explanation": "Answer (B). Var(Z²) = E[Z⁴] − (E[Z²])² = 3 − 1 = 2. For three independent terms: 3 × 2 = 6. (This is the variance of a chi-square variable with 3 degrees of freedom, 2 × 3.) Why the others are wrong: (A) This is E[Z₁² + Z₂² + Z₃²] = 3, the mean, not the variance. (C) This is the mean squared, 3². (D) Uses Var(Z²) = 4 instead of 2. Var(Z²) = E[Z⁴] − E[Z²]² = 3 − 1 = 2.",
      "difficulty": "medium",
      "source": "new-R36"
    },
    {
      "question": "X and Y are independent standard normal random variables. What is E[max(X, Y)]?",
      "options": [
        "0.399",
        "0.707",
        "0.564",
        "0.798"
      ],
      "answer": 2,
      "explanation": "Answer (C). max(X, Y) = (X + Y)/2 + |X − Y|/2. The first part has mean 0. X − Y is normal with variance 2, so E|X − Y| = √2 · √(2/π) = 2/√π. Hence E[max] = (1/2)(2/√π) = 1/√π ≈ 0.564. Why the others are wrong: (A) This is φ(0), the normal density at 0, not the mean of the maximum. (B) This is the standard deviation of X − Y divided by 2, without the factor √(2/π) for the mean absolute value. (D) This is E|Z| for a single standard normal variable.",
      "difficulty": "hard",
      "source": "new-K23"
    },
    {
      "question": "Z is a standard normal random variable. What is E[Z | Z > 1]?",
      "options": [
        "0.798",
        "1.525",
        "1.000",
        "2.000"
      ],
      "answer": 1,
      "explanation": "Answer (B). For a standard normal, E[Z | Z > a] = φ(a)/(1 − Φ(a)). With a = 1: φ(1) = 0.2420 and 1 − Φ(1) = 0.1587, so the answer is 0.2420/0.1587 ≈ 1.525. Why the others are wrong: (A) This is E[Z | Z > 0]. The condition Z > 1 pushes the mean higher. (C) Takes the threshold itself. The conditional mean is above the threshold, since the values range from 1 upward. (D) A round guess with no calculation behind it. The mean of the tail is φ(1)/(1 − Φ(1)).",
      "difficulty": "hard",
      "source": "new-G28"
    },
    {
      "question": "Z is a standard normal random variable. What is E[e^Z]?",
      "options": [
        "1.000",
        "2.718",
        "1.284",
        "1.649"
      ],
      "answer": 3,
      "explanation": "Answer (D). E[e^(aZ)] = e^(a²/2), the moment generating function of the standard normal at a = 1. So E[e^Z] = e^(1/2) ≈ 1.649. Why the others are wrong: (A) Computes e^E[Z] = e⁰. Because e^z is convex, E[e^Z] is larger than e^E[Z]. (B) Uses e¹, as if the exponent’s variance of 1 were its mean. (C) Uses e^(σ²/4) instead of e^(σ²/2).",
      "difficulty": "hard",
      "source": "new-G29"
    },
    {
      "question": "X and Y are independent standard normal random variables. What is P(X > Y > 0)?",
      "options": [
        "1/8",
        "1/4",
        "1/2",
        "1/6"
      ],
      "answer": 0,
      "explanation": "Answer (A). The pair (X, Y) is rotationally symmetric, so its direction is uniform on the circle. The condition X > Y > 0 is an angular sector from 0 to 45°, which is 45/360 = 1/8 of the circle. Why the others are wrong: (B) This is P(X > 0, Y > 0). The extra condition X > Y splits that quadrant in half. (C) This is P(X > Y). Both X > Y and Y > 0 are required. (D) Treats this as one of 3! = 6 orderings of three variables. There are only two variables, and the zero is a fixed value.",
      "difficulty": "hard",
      "source": "new-G32"
    },
    {
      "question": "Z is a standard normal random variable and S = e^Z. What is the expected payoff E[max(S − 1, 0)] of a call option with strike 1?",
      "options": [
        "0.399",
        "0.887",
        "0.649",
        "1.649"
      ],
      "answer": 1,
      "explanation": "Answer (B). The payoff is positive only when Z > 0. E[(e^Z − 1)·1{Z > 0}] = e^(1/2)·Φ(1) − Φ(0) = 1.6487 × 0.8413 − 0.5 ≈ 0.887. (This is the Black–Scholes call price at-the-money with σ = 1, r = 0, maturity 1.) Why the others are wrong: (A) This is E[max(Z, 0)]. The payoff here is on S = e^Z, which is skewed upward. (C) This is E[S − 1]. It counts negative payoffs when S < 1, which the option never pays. (D) This is E[S], the value with a strike of 0.",
      "difficulty": "hard",
      "source": "new-G30"
    }
  ],
  "conditional-expectation": [
    {
      "question": "You roll a fair die to get a number N, then roll N fair dice and add up the N results. What is the expected total?",
      "options": [
        "7.00",
        "15.17",
        "12.25",
        "21.00"
      ],
      "answer": 2,
      "explanation": "Answer (C). Given N = n the expected total is 3.5n. Averaging over N: E = E[3.5 N] = 3.5 × E[N] = 3.5 × 3.5 = 12.25. Why the others are wrong: (A) Adds the two means, 3.5 + 3.5. The first roll decides how MANY dice are rolled, so the means multiply. (B) Uses E[N²] = 91/6 instead of E[N]·E[X]. (D) Assumes the largest N (6 dice) every time: 6 × 3.5.",
      "difficulty": "medium",
      "source": "new-N13"
    },
    {
      "question": "Two fair dice are rolled. Given that the smaller of the two numbers is 3, what is the expected value of the larger?",
      "options": [
        "3.500",
        "4.500",
        "5.000",
        "4.714"
      ],
      "answer": 3,
      "explanation": "Answer (D). Outcomes with minimum 3: (3,3), and (3,k) or (k,3) for k = 4, 5, 6. That is 1 + 6 = 7 equally likely outcomes. The maximum is 3 once, then 4, 5, 6 twice each: (3 + 2·4 + 2·5 + 2·6)/7 = 33/7 ≈ 4.714. Why the others are wrong: (A) This is the mean of a single die. It ignores the information about the minimum. (B) Averages the possible values 3, 4, 5, 6 as if they were equally likely. The value 3 (both dice show 3) is a single outcome, while each of 4, 5, 6 can happen in two orders. (C) Averages only the larger values 4, 5, 6 and forgets the outcome (3, 3).",
      "difficulty": "medium",
      "source": "new-N40"
    },
    {
      "question": "Two envelopes contain X and 2X dollars, where X is fixed but unknown to you. You pick one envelope at random without opening it. What is the expected effect of switching to the other envelope?",
      "options": [
        "+25% of what you hold, because the other envelope is double or half",
        "+X/2, because you gain X whenever you hold the smaller envelope",
        "Zero: on average, switching gives you no advantage at all",
        "−25% of what you hold, because bigger amounts are more likely to be held"
      ],
      "answer": 2,
      "explanation": "Answer (C). Hold X (probability 1/2): switching gains +X. Hold 2X (probability 1/2): switching loses X. The expected change is (1/2)(+X) + (1/2)(−X) = 0. The paradoxical “1.25×” argument conditions on your amount being the same number in both cases, which is impossible when X is fixed. Why the others are wrong: (A) The amount you hold is not a fixed number. If it is X, the other is 2X. If it is 2X, the other is X. “Double or half” treats your amount as fixed while the other varies. (B) Counts the gain of +X when you hold X but forgets the loss of −X when you hold 2X. They cancel. (D) Each envelope is equally likely to be the one you hold, so there is no tendency to hold the bigger one.",
      "difficulty": "medium",
      "source": "new-F03"
    },
    {
      "question": "Two fair dice are rolled, and the larger of the two numbers is 6. What is the expected value of the FIRST die?",
      "options": [
        "3.500",
        "4.636",
        "4.500",
        "6.000"
      ],
      "answer": 1,
      "explanation": "Answer (B). The outcomes with maximum 6 are (6, 1), …, (6, 6) and (1, 6), …, (5, 6): 11 outcomes. The first die equals 6 in 6 of them and 1, 2, 3, 4, 5 once each: (36 + 15)/11 = 51/11 ≈ 4.636. Why the others are wrong: (A) This is the mean of a single die. The condition changes the distribution of the first die. (C) Treats the first die as 6 with probability 6/12 (counting the outcome (6, 6) twice) and otherwise uniform on 1 to 5. (D) Assumes the first die is the one that shows 6. The 6 can be on the second die.",
      "difficulty": "medium",
      "source": "new-H02"
    },
    {
      "question": "X is normal with mean 0 and variance 4. Given X, Y is normal with mean X and variance 1. What is Var(Y)?",
      "options": [
        "1",
        "3",
        "4",
        "5"
      ],
      "answer": 3,
      "explanation": "Answer (D). Law of total variance: Var(Y) = E[Var(Y | X)] + Var(E[Y | X]) = 1 + Var(X) = 1 + 4 = 5. Why the others are wrong: (A) Counts only the spread of Y around X. Y also moves with X. (B) Subtracts the variances (4 − 1). Variances add. (C) Counts only the spread from X. Y has extra noise of variance 1 on top.",
      "difficulty": "medium",
      "source": "new-H04"
    },
    {
      "question": "Group means are 10 and 14 with equal probabilities, and each within-group variance is 4. What is Var(X)?",
      "options": [
        "4",
        "6",
        "8",
        "12"
      ],
      "answer": 2,
      "explanation": "Answer (C). Between-group variance is 4 and expected within-group variance is 4. Total variance is 8, not just either component. Why the others are wrong: (A) 4 is only the within-group part. The group means differ, which adds a between-group variance. (B) 6 has no basis in either component. The total is the within-group variance (4) plus the between-group variance (4). (D) 12 is the average of the two group means, not a variance.",
      "difficulty": "hard",
      "source": "legacy-413"
    },
    {
      "question": "X and Y are independent and uniform on (0, 1). What is E[X | X > Y²]?",
      "options": [
        "2/5",
        "3/5",
        "1/2",
        "2/3"
      ],
      "answer": 1,
      "explanation": "Answer (B). P(X > Y²) = E[1 − Y²] = 2/3. E[X · 1{X > Y²}] = ∫₀¹ ∫_{y²}¹ x dx dy = ∫₀¹ (1 − y⁴)/2 dy = 2/5. So E[X | X > Y²] = (2/5)/(2/3) = 3/5. Why the others are wrong: (A) This is E[X · 1{X > Y²}] = 2/5. It must be divided by P(X > Y²) = 2/3. (C) This is E[X]. The condition X > Y² pushes X upward. (D) This is E[X | X > Y], the larger of two uniforms. The event here is different.",
      "difficulty": "hard",
      "source": "new-K20"
    },
    {
      "question": "N is Poisson with mean 2. What is E[N | N ≥ 1]?",
      "options": [
        "2.000",
        "3.000",
        "2.313",
        "1.000"
      ],
      "answer": 2,
      "explanation": "Answer (C). E[N · 1{N ≥ 1}] = E[N] = 2, since N = 0 contributes nothing. P(N ≥ 1) = 1 − e⁻² ≈ 0.8647. So E[N | N ≥ 1] = 2/0.8647 ≈ 2.313. Why the others are wrong: (A) This is E[N]. Removing the outcome N = 0 raises the average. (B) Adds 1 to the mean. Removing N = 0 does not simply shift everything up by one. (D) This is the smallest value N can take under the condition, not its average.",
      "difficulty": "hard",
      "source": "new-H01"
    },
    {
      "question": "The number of customers N is Poisson with mean 3. Independently of N and of one another, each customer spends an amount uniform on (0, 20). Let S be the total spent. What is Var(S)?",
      "options": [
        "100",
        "400",
        "300",
        "900"
      ],
      "answer": 1,
      "explanation": "Answer (B). Var(S) = E[N]Var(X) + Var(N)E[X]² = 3 × (400/12) + 3 × 10² = 100 + 300 = 400. (For a compound Poisson sum, Var(S) = λE[X²] = 3 × (100 + 100/3) = 400.) Why the others are wrong: (A) Counts E[N]·Var(spend) = 3 × 100/3 = 100. The number of customers also varies. (C) Counts Var(N)·E[spend]² = 3 × 100 = 300. Each customer’s spend also varies. (D) This is E[S]² = 30². It is not the variance.",
      "difficulty": "hard",
      "source": "new-H05"
    },
    {
      "question": "You roll a fair die to get a number N, then roll N fair dice and let S be the sum of those N results. What is Var(S)?",
      "options": [
        "5.83",
        "10.21",
        "35.73",
        "45.94"
      ],
      "answer": 3,
      "explanation": "Answer (D). Law of total variance: Var(S) = E[Var(S | N)] + Var(E[S | N]). Given N, Var(S | N) = N·35/12, so the first term is 3.5 × 35/12 ≈ 10.21. And E[S | N] = 3.5N, so the second term is 3.5² × Var(N) = 12.25 × 35/12 ≈ 35.73. Total ≈ 45.94. Why the others are wrong: (A) Adds Var(N) and Var(X), as if S were N + X. The roll N decides how many dice are summed. (B) Counts only the variability of the dice given N: E[N]·Var(X) = 3.5 × 35/12. It forgets that N itself varies. (C) Counts only the variability caused by N: Var(N)·E[X]² = (35/12) × 3.5². It forgets the variance of the dice themselves.",
      "difficulty": "hard",
      "source": "new-N43"
    },
    {
      "question": "A fair die is rolled until the first six appears. Given that every roll (including the final six) was even, what is the expected number of rolls?",
      "options": [
        "3.0",
        "5.0",
        "1.5",
        "6.0"
      ],
      "answer": 2,
      "explanation": "Answer (C). P(N = n and all rolls even) = (1/3)^(n−1) × (1/6), because each roll before the six must be a 2 or a 4 (probability 2/6 = 1/3). The total over n is 1/4, so P(N = n | all even) = (2/3)(1/3)^(n−1): geometric with success probability 2/3. Its mean is 3/2. Why the others are wrong: (A) Treats the die as if it only had the faces 2, 4, 6 (re-rolling any odd result), so each roll is a six with probability 1/3. Conditioning on “all rolls even” instead throws away every game that contains an odd roll, which favours short games. (B) Conditions only the first roll on being even and lets later rolls be unrestricted. (D) This is the expected number of rolls with no conditioning.",
      "difficulty": "hard",
      "source": "new-K33"
    },
    {
      "question": "Let X∈L², Z=E[X|G], and U∈L²(G). Which identity gives the extra mean-square error from using U instead of the conditional expectation Z?",
      "options": [
        "E[(X−U)²]=E[(X−Z)²]−E[(Z−U)²]",
        "E[(X−U)²]=E[(X−Z)²]+E[(Z−U)²]",
        "E[(X−U)²]=E[(X−Z)²]+2E[(X−Z)(Z−U)]",
        "E[(X−U)²]=E[(Z−U)²]"
      ],
      "answer": 1,
      "difficulty": "hard",
      "source": "new-L2-01",
      "explanation": "Because Z is the L² projection of X onto the G-measurable subspace, X−Z is orthogonal to every G-measurable square-integrable variable, including Z−U. Expand X−U=(X−Z)+(Z−U), square and take expectations; the cross term vanishes. Thus using U incurs exactly E[(Z−U)²] additional mean-square error. (A) has the wrong sign; (C) retains a cross term that is zero; (D) omits the irreducible residual error E[(X−Z)²]. Why the other options are wrong: (A) subtracts the projection error instead of adding it. (C) leaves a cross term that vanishes by orthogonality. (D) omits the irreducible residual error E[(X−Z)²]."
    }
  ],
  "generating-functions": [
    {
      "question": "A random variable X has moment generating function M(t) = (1 − t)^(−2) for t < 1. What is E[X²]?",
      "options": [
        "2",
        "6",
        "4",
        "12"
      ],
      "answer": 1,
      "explanation": "Answer (B). M′(t) = 2(1 − t)^(−3) and M″(t) = 6(1 − t)^(−4). At t = 0, E[X] = 2 and E[X²] = 6. (X is Gamma(2, 1): mean 2, variance 2, so E[X²] = 2 + 4 = 6.) Why the others are wrong: (A) This is Var(X) = E[X²] − E[X]² = 6 − 4. The second derivative of M gives E[X²], not the variance. (C) This is E[X]² = 2². The second derivative at 0 gives the second moment, which is larger. (D) Differentiates the exponent incorrectly: M″(t) = 6(1 − t)^(−4), not 12(1 − t)^(−4).",
      "difficulty": "medium",
      "source": "new-K02"
    },
    {
      "question": "A random variable X has probability generating function G(s) = ((1 + 2s)/3)³. What is P(X = 2)?",
      "options": [
        "0.037",
        "0.222",
        "0.296",
        "0.444"
      ],
      "answer": 3,
      "explanation": "Answer (D). G(s) = (1/3 + (2/3)s)³ is the PGF of Binomial(3, 2/3). The coefficient of s² is C(3, 2)(2/3)²(1/3) = 3 × 4/27 = 4/9. Why the others are wrong: (A) This is P(X = 0), the constant term G(0). (B) This is P(X = 1), the coefficient of s¹. (C) This is P(X = 3), the coefficient of s³.",
      "difficulty": "medium",
      "source": "new-H07"
    },
    {
      "question": "A random variable X has moment generating function M(t) = exp(2(eᵗ − 1)). What is Var(X)?",
      "options": [
        "2",
        "4",
        "6",
        "1"
      ],
      "answer": 0,
      "explanation": "Answer (A). M(t) = exp(2(eᵗ − 1)) is the MGF of a Poisson variable with mean 2. M′(0) = 2 and M″(0) = 6, so Var(X) = 6 − 4 = 2 (a Poisson variable’s variance equals its mean). Why the others are wrong: (B) This is E[X]² = 2². The variance is E[X²] − E[X]². (C) This is E[X²] = M″(0) = 6, without subtracting E[X]². (D) Reads the 1 inside (eᵗ − 1) as the variance. The constant in front, 2, is the Poisson parameter.",
      "difficulty": "medium",
      "source": "new-H08"
    },
    {
      "question": "A random variable X has probability generating function G(s) = s/(2 − s). What is P(X = 3)?",
      "options": [
        "1/8",
        "1/2",
        "1/4",
        "1/16"
      ],
      "answer": 0,
      "explanation": "Answer (A). s/(2 − s) = (s/2)·1/(1 − s/2) = Σ_{k≥1} (1/2)^k s^k, the PGF of a geometric variable with p = 1/2. The coefficient of s³ is (1/2)³ = 1/8. Why the others are wrong: (B) This is P(X = 1), the coefficient of s. (C) This is P(X = 2), the coefficient of s². (D) This is P(X = 4), the coefficient of s⁴.",
      "difficulty": "medium",
      "source": "new-V16"
    },
    {
      "question": "A random variable X has probability generating function G(s) = (s² + s³)/2. What is E[X]?",
      "options": [
        "2.0",
        "3.0",
        "5.0",
        "2.5"
      ],
      "answer": 3,
      "explanation": "Answer (D). X equals 2 or 3 with probability 1/2 each. G′(s) = (2s + 3s²)/2, so E[X] = G′(1) = 5/2. Why the others are wrong: (A) This is the smallest value X can take, not its mean. (B) This is the largest value X can take, not its mean. (C) Adds the exponents 2 + 3 without weighting them by their probabilities of 1/2.",
      "difficulty": "medium",
      "source": "new-V17"
    },
    {
      "question": "If X and Y are independent Poisson variables with rates 2 and 3, then X+Y is",
      "options": [
        "Poisson(1)",
        "Poisson(5)",
        "Binomial(5,1/2)",
        "Poisson(6)"
      ],
      "answer": 1,
      "explanation": "Answer (B). Their MGFs multiply to the Poisson MGF with rate 2+3=5. Adding the rates is the correct operation. Why the others are wrong: (A) Poisson(1) subtracts the rates (3 − 2). For independent sums the rates add. (C) A Poisson count is unbounded. A binomial is capped at 5. (D) Poisson(6) multiplies the rates (2 × 3) instead of adding them.",
      "difficulty": "hard",
      "source": "legacy-422"
    },
    {
      "question": "X is exponential with mean 1, so its MGF is M_X(t) = 1/(1 − t) for t < 1. Y = 2X. What is the value of the MGF of Y at t = 1/4?",
      "options": [
        "2.000",
        "1.333",
        "1.143",
        "4.000"
      ],
      "answer": 0,
      "explanation": "Answer (A). M_Y(t) = E[e^(t·2X)] = M_X(2t) = 1/(1 − 2t). At t = 1/4: 1/(1 − 1/2) = 2. Why the others are wrong: (B) Evaluates M_X(1/4) = 4/3. The MGF of Y at t is M_X(2t), not M_X(t). (C) Evaluates M_X(1/8), halving the argument instead of doubling it. (D) Uses 1/(1 − 2t)², which is the MGF of a sum of two exponentials, not of 2X.",
      "difficulty": "hard",
      "source": "new-H09"
    },
    {
      "question": "The number N of customers is Poisson with mean 4, and each customer independently buys something with probability 0.25. What is the probability that nobody buys anything?",
      "options": [
        "0.018",
        "0.779",
        "0.368",
        "0.750"
      ],
      "answer": 2,
      "explanation": "Answer (C). PGF argument: E[(0.75)^N] = exp(4(0.75 − 1)) = e⁻¹. Equivalently, the number of buyers is Poisson with mean 4 × 0.25 = 1, so P(none) = e⁻¹ ≈ 0.368. Why the others are wrong: (A) This is P(N = 0). Nobody buys if there are no customers, but also if customers come and none buys. (B) Uses a mean of 0.25, the purchase probability, instead of 4 × 0.25 = 1. (D) This is the chance that one given customer does not buy. There are several customers.",
      "difficulty": "hard",
      "source": "new-V18"
    },
    {
      "question": "A nonnegative integer-valued X has probability generating function G(s). Which expression gives P(X is even) in terms of G(−1)?",
      "options": [
        "G(−1)",
        "(1−G(−1))/2",
        "(1+G(−1))/2",
        "G′(1)/2"
      ],
      "answer": 2,
      "explanation": "G(−1)=Σₙ(−1)ⁿP(X=n)=P(X even)−P(X odd). Since the two probabilities sum to 1, solving gives P(X even)=(1+G(−1))/2. Why the other options are wrong: (A) is the difference between even and odd probabilities, not the even probability itself. (B) gives the odd probability. (D) is related to the mean E[X], not the parity probability.",
      "difficulty": "hard",
      "source": "priority-gf-01"
    },
    {
      "question": "N is Poisson with mean 3. Each of the N arrivals independently generates a customer request with probability 0.2. What is the distribution of the number of requests?",
      "options": [
        "Poisson(3)",
        "Poisson(0.6)",
        "Binomial(3,0.2)",
        "Geometric(0.6)"
      ],
      "answer": 1,
      "explanation": "Independent thinning of a Poisson count produces a Poisson count with mean λp=3(0.2)=0.6. This follows from the probability generating function G(s)=exp(3(s−1)); after thinning it becomes exp(0.6(s−1)). Why the other options are wrong: (A) thinning reduces the Poisson rate; it does not leave it unchanged. (C) treats the Poisson number of arrivals as a fixed number of Bernoulli trials. (D) is not the distribution produced by independent thinning.",
      "difficulty": "hard",
      "source": "priority-gf-02"
    },
    {
      "question": "X and Y are independent nonnegative integer-valued variables with PGFs G_X and G_Y. What is the PGF of X+Y, and why?",
      "options": [
        "G_X(s)+G_Y(s), by additivity.",
        "G_X(s)G_Y(s), by independence and E[s^(X+Y)]=E[s^X]E[s^Y].",
        "G_X(s)/G_Y(s), by conditioning.",
        "G_X(G_Y(s)), by composition."
      ],
      "answer": 1,
      "explanation": "G_{X+Y}(s)=E[s^{X+Y}]=E[s^Xs^Y]. Independence factors this expectation into E[s^X]E[s^Y], giving the product of the two PGFs. Why the other options are wrong: (A) independence factors the expectation of the product; it does not turn it into a sum. (C) a quotient is not the transform of a sum. (D) composition is not the operation for independent sums; multiplication is.",
      "difficulty": "medium",
      "source": "priority-gf-03"
    },
    {
      "question": "A PGF is G(s)=(1+s)⁴/16. What is the probability that X is even?",
      "options": [
        "1/4",
        "1/2",
        "5/8",
        "3/4"
      ],
      "answer": 1,
      "explanation": "G(−1)=0, so P(X even)=(1+G(−1))/2=1/2. Why the other options are wrong: (A), (C) and (D) do not equal (1+G(−1))/2 when G(−1)=0. The parity identity follows by separating even and odd terms in the PGF.",
      "difficulty": "medium",
      "source": "priority-gf-04"
    },
    {
      "question": "Why does the characteristic function φX(t)=E[e^(itX)] exist for every real t, even when the moment-generating function may not exist near zero?",
      "options": [
        "Because |e^(itX)|=1, so the integrand is bounded",
        "Because every random variable has finite moments of all orders",
        "Because e^(itX) is real and nonnegative",
        "Because an MGF always exists"
      ],
      "answer": 0,
      "difficulty": "medium",
      "source": "new-CF-01",
      "explanation": "The complex exponential has modulus one for real t and X, so it is bounded and its expectation always exists. An MGF involves e^(tX), which can have infinite expectation for heavy-tailed laws. Why the other options are wrong: (B) A random variable need not have finite moments of every order; heavy-tailed variables are counterexamples. (C) The complex exponential is not generally real or nonnegative. (D) An MGF can be infinite for every positive t, or fail to exist on any neighbourhood of zero."
    },
    {
      "question": "If X and Y are independent, what is the characteristic function of X+Y?",
      "options": [
        "φX(t)+φY(t)",
        "φX(t)φY(t)",
        "φX(t)/φY(t)",
        "φX(t)φY(−t)"
      ],
      "answer": 1,
      "difficulty": "medium",
      "source": "new-CF-02",
      "explanation": "φ_{X+Y}(t)=E[e^(itX)e^(itY)]. Independence factors this expectation into E[e^(itX)]E[e^(itY)], the product of the two characteristic functions. Why the other options are wrong: (A) Characteristic functions multiply for independent sums; they do not add. (C) A quotient is not the transform of a sum. (D) The factor φY(−t) corresponds to the difference X−Y, not the sum X+Y."
    },
    {
      "question": "Suppose φXₙ(t) converges pointwise to φ(t) for every real t, and φ is continuous at zero. What does Lévy's continuity theorem imply?",
      "options": [
        "Xₙ converges almost surely",
        "Xₙ converges in probability",
        "Xₙ converges in distribution to the law with characteristic function φ",
        "The expectations E[Xₙ] necessarily converge"
      ],
      "answer": 2,
      "difficulty": "hard",
      "source": "new-CF-03",
      "explanation": "Lévy's continuity theorem turns pointwise convergence of characteristic functions to a function continuous at zero into convergence in distribution to the uniquely determined limiting law. It does not imply almost-sure or probability convergence, nor convergence of expectations. Why the other options are wrong: (A) Pointwise characteristic-function convergence does not imply almost-sure convergence. (B) It does not imply convergence in probability either. (D) Expectations may fail to exist or converge even when distributions converge."
    },
    {
      "question": "A batch-arrival model has N ~ Poisson(2) batches, independent of the IID batch sizes Y₁,Y₂,…, each equal to 1 or 2 with probability 1/2 each. For S=Y₁+⋯+Y_N (and S=0 when N=0), which triple is (E[S], Var(S), P(S=0))?",
      "options": [
        "(3, 5, e⁻²)",
        "(3, 1/2, e⁻²)",
        "(2, 5, e⁻²)",
        "(3, 5, e⁻¹)"
      ],
      "answer": 0,
      "difficulty": "hard",
      "source": "new-GF-APPLICATION-01",
      "explanation": "For a compound-Poisson sum, E[S]=λE[Y] and Var(S)=λE[Y²], provided N is Poisson and the IID marks are independent of N. Here E[Y]=3/2 and E[Y²]=5/2, so the mean is 3 and the variance is 5. Since every mark is positive, S=0 exactly when N=0, giving e⁻². Why the other options are wrong: (B) uses λVar(Y) and omits the variance contribution from the random batch count; (C) uses λ instead of λE[Y] for the mean; (D) uses e⁻¹ rather than P(N=0)=e⁻²."
    },
    {
      "question": "Let N have P(N=n)=2⁻⁽ⁿ⁺¹⁾ for n=0,1,… . Given N, let X₁,…,X_N be IID Bernoulli(1/3), independent of N, and put S=ΣᵢXᵢ. Which pair is (E[S], P(S=2))?",
      "options": [
        "(1/3, 3/64)",
        "(1/2, 1/8)",
        "(1/3, 1/16)",
        "(2/3, 3/64)"
      ],
      "answer": 0,
      "difficulty": "hard",
      "source": "new-GF-RANDOM-SUM-01",
      "explanation": "The count PGF is G_N(u)=1/(2−u), while one mark has PGF H(s)=2/3+s/3. Random-sum composition gives G_S(s)=G_N(H(s))=3/(4−s)=(3/4)Σₖ₌₀∞(s/4)^k. Thus P(S=2)=3/64. Also E[S]=G′_S(1)=1/3, agreeing with E[N]E[X₁]=1·(1/3). Why the other options are wrong: (B) substitutes E[N]=2 rather than 1; (C) misreads the coefficient of s²; (D) doubles the mean by using the wrong mean for N."
    },
    {
      "question": "Which construction proves that the marginal distributions of X and Y do not determine the distribution of X+Y, even when both marginals are Bernoulli(1/2)?",
      "options": [
        "In one model set Y=X; in another set Y=1−X, with X~Bernoulli(1/2).",
        "Use independent Bernoulli(1/2) variables in both models.",
        "Change the marginal law of Y while keeping X fixed.",
        "Keep the joint law fixed but change the names of X and Y."
      ],
      "answer": 0,
      "difficulty": "hard",
      "source": "new-GF-DEPENDENCE-COUNTEREXAMPLE-01",
      "explanation": "Both constructions have Bernoulli(1/2) marginals. Under Y=X, X+Y is 0 or 2 with equal probabilities; under Y=1−X, X+Y=1 almost surely. The marginal PGFs are identical across the two models, but the sum laws differ because the joint dependence structure differs. This is a counterexample to any claim that marginal transforms alone determine a sum. Why the other options are wrong: (B) gives only one coupling; (C) changes a marginal, so it does not establish non-identifiability from fixed marginals; (D) relabelling does not change a distribution."
    },
    {
      "question": "Let Xₙ~Poisson(n) and Zₙ=(Xₙ−n)/√n. Its characteristic function is φₙ(t)=exp(n(exp(it/√n)−1−it/√n)). What is the correct limiting argument as n→∞?",
      "options": [
        "Taylor expansion gives n(exp(it/√n)−1−it/√n)→−t²/2; Lévy's continuity theorem then gives Zₙ⇒N(0,1).",
        "The Poisson variables converge almost surely to a standard normal variable.",
        "The characteristic functions converge to exp(−|t|), so Zₙ converges to a Cauchy law.",
        "The means and variances alone imply almost-sure convergence to N(0,1)."
      ],
      "answer": 0,
      "difficulty": "hard",
      "source": "new-GF-POISSON-CLT-01",
      "explanation": "For fixed t, expand e^{it/√n}=1+it/√n−t²/(2n)+O(n⁻³ᐟ²). After subtracting the linear term and multiplying by n, the exponent tends to −t²/2. Hence φₙ(t)→e^{−t²/2}, the characteristic function of N(0,1), which is continuous at zero. Lévy's continuity theorem yields convergence in distribution. It does not assert almost-sure convergence. Matching means and variances alone would not establish a distributional limit."
    }
  ],
  "joint-distributions": [
    {
      "question": "X and Y are independent with Var(X) = 2 and Var(Y) = 3. What is Cov(X, X + Y)?",
      "options": [
        "5",
        "3",
        "2",
        "0"
      ],
      "answer": 2,
      "explanation": "Answer (C). Cov(X, X + Y) = Cov(X, X) + Cov(X, Y) = Var(X) + 0 = 2. Why the others are wrong: (A) This is Var(X + Y). The covariance of X with X + Y only picks up Var(X). (B) This is Var(Y), which has nothing to do with Cov(X, X + Y). (D) Takes zero because X and Y are independent. But X + Y contains X itself.",
      "difficulty": "easy",
      "source": "new-R16"
    },
    {
      "question": "X is equally likely to be −1, 0 or 1, and Y = X². Which statement is correct?",
      "options": [
        "Cov(X, Y) = 0, so X and Y are independent",
        "Cov(X, Y) > 0, since Y increases with |X|",
        "Corr(X, Y) = 1, since Y is a function of X",
        "Cov(X, Y) = 0, but X and Y are not independent"
      ],
      "answer": 3,
      "explanation": "Answer (D). E[X] = 0 and E[XY] = E[X³] = (−1 + 0 + 1)/3 = 0, so Cov(X, Y) = E[XY] − E[X]E[Y] = 0. But Y = 0 exactly when X = 0, so P(Y = 0, X = 0) = 1/3, which is not P(Y = 0)P(X = 0) = 1/9. They are dependent. Why the others are wrong: (A) Zero covariance only rules out a linear relationship. Here Y is completely determined by X. (B) Covariance measures linear association with X itself. For X = −1 and X = 1 the values of Y are equal, so the effects cancel. (C) A function of X has correlation ±1 only if it is a linear function of X. Y = X² is not linear.",
      "difficulty": "medium",
      "source": "new-N46"
    },
    {
      "question": "X and Y take values 0, 1, 2 with joint probabilities P(X, Y): for X = 0: 0.10, 0.10, 0.05 (for Y = 0, 1, 2); for X = 1: 0.05, 0.20, 0.10; for X = 2: 0.10, 0.10, 0.20. What is P(Y = 2 | X = 1)?",
      "options": [
        "0.100",
        "0.333",
        "0.286",
        "0.350"
      ],
      "answer": 2,
      "explanation": "Answer (C). P(X = 1) = 0.05 + 0.20 + 0.10 = 0.35. P(X = 1, Y = 2) = 0.10. So P(Y = 2 | X = 1) = 0.10/0.35 = 2/7 ≈ 0.286. Why the others are wrong: (A) This is P(X = 1, Y = 2), not divided by P(X = 1) = 0.35. (B) Treats the three values of Y as equally likely given X = 1. They have probabilities 0.05, 0.20, 0.10 (over 0.35). (D) This is P(X = 1) (and also P(Y = 2)), not a conditional probability.",
      "difficulty": "medium",
      "source": "new-H14"
    },
    {
      "question": "(X, Y) has joint density f(x, y) = x + y on the unit square. What is E[X]?",
      "options": [
        "0.583",
        "0.500",
        "0.333",
        "0.667"
      ],
      "answer": 0,
      "explanation": "Answer (A). The marginal density of X is f_X(x) = ∫₀¹ (x + y) dy = x + 1/2. So E[X] = ∫₀¹ x(x + 1/2) dx = 1/3 + 1/4 = 7/12 ≈ 0.583. Why the others are wrong: (B) Assumes X is uniform on (0, 1). The marginal density of X is x + 1/2, which favours larger values. (C) This is ∫x² dx, ignoring the factor (x + 1/2) of the marginal density. (D) Uses the density 2x, as if the y-part were absent.",
      "difficulty": "medium",
      "source": "new-R17"
    },
    {
      "question": "For f(x,y)=2 on 0<x<y<1, what is Cov(X,Y)?",
      "options": [
        "0",
        "1/12",
        "−1/36",
        "1/36"
      ],
      "answer": 3,
      "explanation": "Answer (D). The means are 1/3 and 2/3, and E[XY]=1/4. Therefore covariance is 1/4−2/9=1/36. Why the others are wrong: (A) X < Y always, so X and Y move together and the covariance is positive. (B) 1/12 is the variance of a uniform variable, not this covariance. (C) The sign is wrong: large X goes with large Y (since X < Y), so the covariance is positive.",
      "difficulty": "hard",
      "source": "legacy-410"
    },
    {
      "question": "(X, Y) is uniformly distributed on the triangle x > 0, y > 0, x + y < 1. What is Cov(X, Y)?",
      "options": [
        "0.0000",
        "0.0278",
        "-0.0278",
        "-0.0833"
      ],
      "answer": 2,
      "explanation": "Answer (C). The density is 2 on the triangle. E[X] = E[Y] = 1/3 and E[XY] = ∫∫ 2xy dx dy = 1/12. So Cov(X, Y) = 1/12 − 1/9 = −1/36 ≈ −0.0278. The two coordinates compete for the same total length. Why the others are wrong: (A) Assumes zero covariance. The constraint x + y < 1 forces large X to go with small Y. (B) Has the right size but the wrong sign. (D) This is −E[XY] mixed up with the mean terms. The covariance is E[XY] − E[X]E[Y] = 1/12 − 1/9.",
      "difficulty": "hard",
      "source": "new-H12"
    },
    {
      "question": "X and Y are independent Poisson random variables, each with mean 1. What is P(X = Y)?",
      "options": [
        "0.368",
        "0.135",
        "0.500",
        "0.309"
      ],
      "answer": 3,
      "explanation": "Answer (D). P(X = Y) = Σ_k P(X = k)P(Y = k) = Σ e⁻²/(k!)² = e⁻²(1 + 1 + 1/4 + 1/36 + …) ≈ 0.135 × 2.2796 ≈ 0.308. Why the others are wrong: (A) This is P(X = 0). The two counts can also both equal 1, 2, … (B) This is P(X = 0 and Y = 0) only. (C) Assumes equal and unequal are equally likely.",
      "difficulty": "hard",
      "source": "new-R18"
    },
    {
      "question": "X and Y are independent and uniform on (0, 1). What is the correlation between max(X, Y) and min(X, Y)?",
      "options": [
        "0.500",
        "0.000",
        "0.028",
        "0.333"
      ],
      "answer": 0,
      "explanation": "Answer (A). Since max + min = X + Y, Var(max) + Var(min) + 2Cov = Var(X) + Var(Y) = 1/6. Var(max) = Var(min) = 1/18, so 2Cov = 1/6 − 1/9 = 1/18 and Cov = 1/36. Correlation = (1/36)/(1/18) = 1/2. Why the others are wrong: (B) Treats the maximum and the minimum as unrelated. They are positively related: if the minimum is large, the maximum must be large too. (C) This is Cov(max, min) = 1/36. A correlation divides by both standard deviations. (D) Divides the covariance by Var(X) = 1/12 instead of by the product of the standard deviations of the max and the min.",
      "difficulty": "hard",
      "source": "new-K16"
    },
    {
      "question": "X and Y are standard normal random variables with correlation 1/2. What is P(X > 0 | Y > 0)?",
      "options": [
        "1/2",
        "2/3",
        "3/4",
        "5/6"
      ],
      "answer": 1,
      "explanation": "Answer (B). For standard bivariate normals, P(X > 0, Y > 0) = 1/4 + arcsin(ρ)/(2π). With ρ = 1/2, arcsin(ρ) = π/6, so the joint probability is 1/4 + 1/12 = 1/3. Dividing by P(Y > 0) = 1/2 gives 2/3. Why the others are wrong: (A) This is the answer for correlation 0. A positive correlation makes X > 0 more likely when Y > 0. (C) Takes 1/2 + ρ/2. The dependence is through arcsin(ρ), not ρ itself. (D) Takes 1/2 + arcsin(ρ)/(π/2). The correct term is arcsin(ρ)/π.",
      "difficulty": "hard",
      "source": "new-H11"
    }
  ],
  "joint-transformations": [
    {
      "question": "X is uniform on (0, 1) and Y = −ln X. What is P(Y > 2)?",
      "options": [
        "0.368",
        "0.865",
        "0.500",
        "0.135"
      ],
      "answer": 3,
      "explanation": "Answer (D). Y > 2 is −ln X > 2, i.e. X < e⁻². Since X is uniform, the probability is e⁻² ≈ 0.135. (Y is exponential with rate 1.) Why the others are wrong: (A) This is e⁻¹. Y > 2 means X < e⁻², not e⁻¹. (B) This is P(Y ≤ 2). (C) Assumes the event is as likely as not.",
      "difficulty": "easy",
      "source": "new-R19"
    },
    {
      "question": "For U=X+Y and V=X/(X+Y), the inverse mapping is",
      "options": [
        "x = uv, y = u(1 − v)",
        "x = u(1 + v), y = u(1 − v)",
        "x = u(1 − v), y = uv",
        "x = u/(1 + v), y = uv/(1 + v)"
      ],
      "answer": 0,
      "explanation": "Answer (A). Since V=X/U, X=UV and Y=U−X. Why the others are wrong: (B) Here x + y = 2u, not u. (C) This swaps the roles of x and y. Since V = X/U, it is x that equals uv. (D) Here x + y = u, but x/(x + y) = 1/(1 + v), not v.",
      "difficulty": "medium",
      "source": "legacy-415"
    },
    {
      "question": "X and Y are independent and uniform on (0, 1). What is P(X/Y > 2)?",
      "options": [
        "1/2",
        "1/4",
        "1/8",
        "3/4"
      ],
      "answer": 1,
      "explanation": "Answer (B). X/Y > 2 is the same as X > 2Y. In the unit square this is the triangle below the line x = 2y, with vertices (0, 0), (1, 0) and (1, 1/2). Its area is (1/2)(1)(1/2) = 1/4. Why the others are wrong: (A) This is P(X > Y). The event X/Y > 2 is much more demanding. (C) Squares the 2 in the denominator. For a threshold t ≥ 1, P(X/Y > t) = 1/(2t). (D) This is P(X/Y ≤ 2), the opposite event.",
      "difficulty": "medium",
      "source": "new-K04"
    },
    {
      "question": "X and Y are independent exponential random variables with the same rate. What is P(X/Y > 3)?",
      "options": [
        "1/3",
        "1/4",
        "3/4",
        "1/9"
      ],
      "answer": 1,
      "explanation": "Answer (B). X > 3Y. For independent exponentials with the same rate, P(X > cY) = 1/(1 + c). With c = 3 this is 1/4. Why the others are wrong: (A) Takes the odds 1 : 3 as a probability. (C) This is P(X/Y ≤ 3). (D) Squares the threshold. The event X > 3Y has probability 1/(1 + 3).",
      "difficulty": "medium",
      "source": "new-H15"
    },
    {
      "question": "X and Y are independent and uniform on (0, 1), so their joint density is 1 on the unit square. Define U = X + Y and V = X − Y. What is the joint density of (U, V) at the point (1, 0)?",
      "options": [
        "0.50",
        "1.00",
        "2.00",
        "0.25"
      ],
      "answer": 0,
      "explanation": "Answer (A). The map (x, y) → (x + y, x − y) has |determinant| = 2. So f_{U,V}(u, v) = f_{X,Y}(x, y)/2. The point (u, v) = (1, 0) corresponds to (x, y) = (1/2, 1/2), inside the square, so the density is 1/2. Why the others are wrong: (B) Keeps the density 1 without the Jacobian factor. (C) Multiplies by 2 instead of dividing. The map (x, y) → (u, v) has determinant −2, so the density is divided by |−2|. (D) Divides by 4, squaring the Jacobian factor.",
      "difficulty": "medium",
      "source": "new-R20"
    },
    {
      "question": "If the original joint density is e^(−u) and the inverse Jacobian magnitude is u, the transformed density is",
      "options": [
        "e^(−u)",
        "u²e^(−u)",
        "u e^(−u)",
        "e^(−2u)"
      ],
      "answer": 2,
      "explanation": "Answer (C). Multiply the original density by the absolute inverse Jacobian: u e^(−u). Why the others are wrong: (A) e^(−u) forgets the Jacobian factor u. (B) u²e^(−u) squares the Jacobian factor. (D) e^(−2u) changes the exponent. Nothing in the transformation does that.",
      "difficulty": "hard",
      "source": "legacy-416"
    },
    {
      "question": "X and Y are independent standard normal random variables. What is P(X² + Y² ≤ 2)?",
      "options": [
        "0.683",
        "0.393",
        "0.632",
        "0.865"
      ],
      "answer": 2,
      "explanation": "Answer (C). In polar form, R² = X² + Y² has an exponential distribution with mean 2, so P(R² ≤ c) = 1 − e^(−c/2). With c = 2, the probability is 1 − e⁻¹ ≈ 0.632. Why the others are wrong: (A) This is P(|Z| ≤ 1) for a single normal variable. Here we need a disc in the plane. (B) This is P(X² + Y² ≤ 1), a disc of radius 1 instead of radius √2. (D) This is P(X² + Y² ≤ 4). The radius squared is 2, not 4.",
      "difficulty": "hard",
      "source": "new-K05"
    },
    {
      "question": "X and Y are independent standard normal random variables. What is the expected distance E[√(X² + Y²)] of the point (X, Y) from the origin?",
      "options": [
        "0.798",
        "1.000",
        "1.414",
        "1.253"
      ],
      "answer": 3,
      "explanation": "Answer (D). R = √(X² + Y²) has a Rayleigh distribution with density r e^(−r²/2). E[R] = ∫₀^∞ r · r e^(−r²/2) dr = √(π/2) ≈ 1.253. Why the others are wrong: (A) This is E|Z| for one standard normal variable. The distance in two dimensions is larger. (B) Assumes the typical distance is 1 because each coordinate has variance 1. The mean distance is above 1. (C) This is √E[X² + Y²] = √2. The mean of a square root is smaller than the square root of the mean.",
      "difficulty": "hard",
      "source": "new-H16"
    },
    {
      "question": "X and Y are independent and uniform on (0, 1). What is P(XY > 1/2)?",
      "options": [
        "0.250",
        "0.347",
        "0.153",
        "0.500"
      ],
      "answer": 2,
      "explanation": "Answer (C). P(XY > c) = ∫_c^1 (1 − c/x) dx = (1 − c) + c ln c. With c = 1/2: 0.5 + 0.5 ln(0.5) ≈ 0.5 − 0.347 = 0.153. Why the others are wrong: (A) This is P(X > 1/2 and Y > 1/2). That guarantees XY > 1/4, not XY > 1/2, and it misses the region where one is large and the other moderate. (B) This is the term −c ln c = 0.347 on its own. The correct answer is 1 − c + c ln c. (D) Assumes the product exceeds 1/2 half of the time. The product of two uniforms is usually small.",
      "difficulty": "hard",
      "source": "new-H17"
    }
  ],
  "order-statistics": [
    {
      "question": "Three fair six-sided dice are rolled. What is the expected value of the largest of the three?",
      "options": [
        "3.500",
        "4.958",
        "4.472",
        "5.250"
      ],
      "answer": 1,
      "explanation": "Answer (B). E[max] = Σ P(max ≥ k) for k = 1..6 = 6 − Σ_{k=1}^{5} P(max ≤ k) = 6 − Σ (k/6)³ = 6 − (1+8+27+64+125)/216 = 6 − 225/216 ≈ 4.958. Why the others are wrong: (A) This is the mean of one die. The maximum of three is larger. (C) This is E[max of two dice]. A third die pushes the maximum higher. (D) Applies the continuous result n/(n+1) = 3/4, scaled to 7. A discrete die does not follow that formula.",
      "difficulty": "medium",
      "source": "new-N12"
    },
    {
      "question": "X₁, X₂, X₃ are independent exponential random variables, each with mean 1. What is E[max(X₁, X₂, X₃)]?",
      "options": [
        "1.833",
        "1.000",
        "1.500",
        "3.000"
      ],
      "answer": 0,
      "explanation": "Answer (A). The gaps between ordered values are independent exponentials. The minimum has rate 3 (mean 1/3), then the next gap has rate 2 (mean 1/2), then rate 1 (mean 1). So E[max] = 1/3 + 1/2 + 1 = 11/6 ≈ 1.833. Why the others are wrong: (B) This is the mean of one exponential. The maximum of three is larger. (C) Adds only 1 + 1/2. The waiting time includes the last stage too. (D) This is E[X₁ + X₂ + X₃]. The maximum is smaller than the sum.",
      "difficulty": "medium",
      "source": "new-H19"
    },
    {
      "question": "Three independent exponential random variables have rates 1, 2 and 3. What is the probability that the one with rate 1 is the smallest of the three?",
      "options": [
        "1/3",
        "1/4",
        "1/6",
        "1/2"
      ],
      "answer": 2,
      "explanation": "Answer (C). The minimum of independent exponentials is equally likely to come from any one of them in proportion to its rate. P(rate-1 variable is smallest) = 1/(1 + 2 + 3) = 1/6. Why the others are wrong: (A) Gives each variable an equal chance. A bigger rate means a shorter waiting time. (B) Compares rate 1 only with rate 3 (1/(1 + 3)) and ignores the variable with rate 2. (D) This is the chance that the rate-3 variable is the smallest (3/(1 + 2 + 3)).",
      "difficulty": "medium",
      "source": "new-H21"
    },
    {
      "question": "For n IID Uniform(0,1) variables, the expected second-smallest observation is",
      "options": [
        "1/(n+1)",
        "n/(n+1)",
        "1/2",
        "2/(n+1)"
      ],
      "answer": 3,
      "explanation": "Answer (D). The k-th uniform order statistic has mean k/(n+1); set k=2. Why the others are wrong: (A) 1/(n+1) is the mean of the SMALLEST observation. (B) n/(n+1) is the mean of the LARGEST observation. (C) 1/2 is the mean of a single uniform variable (and the median for one observation), not of the second smallest.",
      "difficulty": "hard",
      "source": "legacy-425"
    },
    {
      "question": "Five independent random numbers are drawn uniformly from [0, 1]. What is the expected value of (largest − smallest)?",
      "options": [
        "1/6",
        "4/5",
        "5/6",
        "2/3"
      ],
      "answer": 3,
      "explanation": "Answer (D). Five points cut [0, 1] into 6 gaps, each with expected length 1/6. The smallest is at the end of the first gap, the largest at the start of the last gap, so E[min] = 1/6 and E[max] = 5/6. Range = 5/6 − 1/6 = 4/6 = 2/3. Why the others are wrong: (A) This is E[smallest] = 1/(n+1), not the range. (B) Uses (n − 1)/n instead of (n − 1)/(n + 1). The n uniform points split [0, 1] into n + 1 gaps. (C) This is E[largest] = n/(n+1), not the range.",
      "difficulty": "hard",
      "source": "new-N29"
    },
    {
      "question": "Five independent random numbers are drawn uniformly from (0, 1). What is the probability that the second smallest of them is at most 0.3?",
      "options": [
        "0.300",
        "0.309",
        "0.832",
        "0.472"
      ],
      "answer": 3,
      "explanation": "Answer (D). The second smallest is at most 0.3 exactly when at least 2 of the 5 numbers are at most 0.3. The count is Binomial(5, 0.3), so P = 1 − 0.7⁵ − 5(0.3)(0.7)⁴ = 1 − 0.1681 − 0.3602 = 0.472. Why the others are wrong: (A) This is the probability that one given number is at most 0.3. (B) This is the probability that exactly two numbers are at most 0.3. The second smallest is at most 0.3 whenever AT LEAST two are. (C) This is the probability that the smallest is at most 0.3, which needs only one number below 0.3.",
      "difficulty": "hard",
      "source": "new-K21"
    },
    {
      "question": "Five independent random numbers are drawn uniformly from (0, 1). What is the probability that their median (the third smallest) is greater than 0.7?",
      "options": [
        "0.300",
        "0.132",
        "0.837",
        "0.163"
      ],
      "answer": 3,
      "explanation": "Answer (D). The median exceeds 0.7 exactly when at least 3 of the 5 numbers exceed 0.7. The count is Binomial(5, 0.3): P(X ≥ 3) = 10(0.3)³(0.7)² + 5(0.3)⁴(0.7) + (0.3)⁵ = 0.1323 + 0.0284 + 0.0024 ≈ 0.163. Why the others are wrong: (A) This is the chance that one given number exceeds 0.7. (B) This is the probability that EXACTLY three numbers exceed 0.7. The median exceeds 0.7 when three or more do. (C) This is the probability that the median is at most 0.7.",
      "difficulty": "hard",
      "source": "new-H18"
    },
    {
      "question": "A stick of length 1 is broken at two independent uniformly random points into three pieces. What is the expected length of the longest piece?",
      "options": [
        "1/3",
        "11/18",
        "2/3",
        "1/2"
      ],
      "answer": 1,
      "explanation": "Answer (B). For a stick cut into n pieces the k-th longest has expected length (1/n)(1/k + 1/(k+1) + … + 1/n). For n = 3 and k = 1: (1/3)(1 + 1/2 + 1/3) = 11/18 ≈ 0.611. Check: the three ordered pieces average 11/18, 5/18 and 2/18, which add up to 1. Why the others are wrong: (A) This is the average length of a piece, not of the longest one. (C) This is the expected position of the farther cut point, not the length of a piece. (D) Uses (1/3)(1 + 1/2) and drops the last term of the harmonic sum.",
      "difficulty": "hard",
      "source": "new-P14"
    },
    {
      "question": "Three independent exponential lifetimes have rates 2, 3 and 4 per hour. What is the probability that the rate-2 component fails first?",
      "options": [
        "1/9",
        "2/9",
        "1/3",
        "1/2"
      ],
      "answer": 1,
      "explanation": "For independent exponentials, the probability that a given component is the minimum is its rate divided by the sum of rates. Thus the probability is 2/(2+3+4)=2/9. Why the other options are wrong: (A) is the probability that the rate-1 component fails first. (C) ignores the total rate of all three components. (D) is not proportional to the rate-2 component's share of the total hazard.",
      "difficulty": "medium",
      "source": "priority-order-01"
    },
    {
      "question": "Five independent Uniform(0,1) values are sampled. What is the probability that the minimum exceeds 0.2?",
      "options": [
        "0.2",
        "0.32768",
        "0.4096",
        "0.8"
      ],
      "answer": 1,
      "explanation": "The minimum exceeds 0.2 exactly when all five observations exceed 0.2. Independence gives (0.8)⁵=0.32768. Why the other options are wrong: (A) is the threshold itself, not the probability all five observations exceed it. (C) uses the wrong power. (D) is the probability one observation exceeds 0.2, not all five independently.",
      "difficulty": "medium",
      "source": "priority-order-02"
    },
    {
      "question": "Four independent Uniform(0,1) values are sampled. What is the probability that the maximum is below 0.5 while the minimum is above 0.2?",
      "options": [
        "0.0016",
        "0.0081",
        "0.0625",
        "0.1296"
      ],
      "answer": 1,
      "explanation": "All four values must lie in (0.2,0.5), an interval of length 0.3. Independence gives 0.3⁴=0.0081. Why the other options are wrong: (A) uses the wrong interval length and its fourth power. (C) uses interval length 0.5 rather than 0.3. (D) uses the complement interval length 0.6 rather than the required interval length 0.3.",
      "difficulty": "hard",
      "source": "priority-order-03"
    },
    {
      "question": "Two independent exponential lifetimes have rates 1 and 3. What is the expected time until the first failure?",
      "options": [
        "1/4",
        "1/3",
        "1",
        "4"
      ],
      "answer": 0,
      "explanation": "The minimum of independent exponential variables is exponential with rate equal to the sum, 1+3=4. Its expected value is 1/4. Why the other options are wrong: (B) is not the mean of the minimum; the combined hazard rate is 4. (C) is the mean lifetime of the slower component alone. (D) is the combined rate, not its reciprocal waiting-time mean.",
      "difficulty": "medium",
      "source": "priority-order-04"
    }
  ],
  "sums-convolution": [
    {
      "question": "X₁, X₂, X₃ are independent and uniform on (0, 1). What is P(X₁ + X₂ + X₃ < 1)?",
      "options": [
        "1/8",
        "1/3",
        "1/2",
        "1/6"
      ],
      "answer": 3,
      "explanation": "Answer (D). The set where x₁ + x₂ + x₃ < 1 is a simplex of volume 1/3! = 1/6 inside the unit cube (volume 1). In general P(sum of n uniforms < 1) = 1/n!. Why the others are wrong: (A) Takes (1/2)³, as if each variable had to be below 1/2. (B) Takes 1/n with n = 3. The correct value is 1/n!. (C) This is the answer for two variables, P(X₁ + X₂ < 1) = 1/2.",
      "difficulty": "medium",
      "source": "new-H22"
    },
    {
      "question": "Three fair dice are rolled. What is the probability that the sum is 12?",
      "options": [
        "0.1071",
        "0.1250",
        "0.1157",
        "0.0625"
      ],
      "answer": 2,
      "explanation": "Answer (C). Ordered outcomes with sum 12: 25 out of 216. (For example 6-5-1 can be arranged in 6 ways and 4-4-4 in 1 way.) P = 25/216 ≈ 0.1157. Why the others are wrong: (A) Counts 6 unordered combinations out of the 56 possible multisets. Ordered outcomes are the equally likely ones. (B) This is the probability of a sum of 10 (or of 11), the most likely values. (D) Treats the 16 possible sums (3 to 18) as equally likely. They are not.",
      "difficulty": "medium",
      "source": "new-V13"
    },
    {
      "question": "X and Y are independent and uniform on (0, 1). What is the value of the density of X + Y at the point 1.5?",
      "options": [
        "1.00",
        "0.50",
        "0.75",
        "0.25"
      ],
      "answer": 1,
      "explanation": "Answer (B). The density of X + Y is triangular: f(s) = s for 0 ≤ s ≤ 1 and f(s) = 2 − s for 1 ≤ s ≤ 2. At s = 1.5, f = 0.5. Why the others are wrong: (A) This is the maximum value of the density (at 1). The density at 1.5 is half of it. (C) Averages 1 and 1/2. The density falls linearly from 1 at s = 1 to 0 at s = 2. (D) This is the area-style value 0.5 × 0.5, not the height of the density.",
      "difficulty": "medium",
      "source": "new-V14"
    },
    {
      "question": "X is normal with mean 1 and variance 4, and Y is independent and normal with mean 2 and variance 9. What is P(X + Y > 5)?",
      "options": [
        "0.186",
        "0.290",
        "0.345",
        "0.500"
      ],
      "answer": 1,
      "explanation": "Answer (B). X + Y is normal with mean 3 and variance 4 + 9 = 13. P(X + Y > 5) = P(Z > 2/√13) = P(Z > 0.555) ≈ 0.290. Why the others are wrong: (A) Uses Var(X + Y) = 9 − 4 = 5. Variances of independent variables add. (C) Uses 2 + 3 = 5 as the standard deviation of the sum. It is √(4 + 9) = √13. (D) Assumes the sum is as likely to exceed 5 as not. Its mean is 3, which is below 5.",
      "difficulty": "medium",
      "source": "new-V15"
    },
    {
      "question": "For IID exponential(rate 1) variables X,Y, the density of X+Y is",
      "options": [
        "e^(−s)",
        "s e^(−s)",
        "2e^(−2s)",
        "s²e^(−s)"
      ],
      "answer": 1,
      "explanation": "Answer (B). Convolution gives ∫₀ˢe^(−s)dx=s e^(−s). Why the others are wrong: (A) e^(−s) is the density of ONE exponential, not of the sum. (C) 2e^(−2s) is the density of an exponential with rate 2 (the minimum of two), not the sum. (D) s²e^(−s) is not normalised. A Gamma density with shape 3 would be s²e^(−s)/2.",
      "difficulty": "hard",
      "source": "legacy-419"
    },
    {
      "question": "X and Y are independent Poisson random variables with means 2 and 3. Given that X + Y = 5, what is the probability that X = 2?",
      "options": [
        "0.346",
        "0.271",
        "0.312",
        "0.400"
      ],
      "answer": 0,
      "explanation": "Answer (A). Given X + Y = 5, each of the 5 events belongs to X independently with probability 2/(2+3) = 2/5. So X is Binomial(5, 2/5), and P(X = 2) = C(5,2)(2/5)²(3/5)³ = 10 × 0.16 × 0.216 = 0.3456. Why the others are wrong: (B) This is P(X = 2) with the information X + Y = 5 ignored. (C) Treats each of the 5 events as equally likely to come from X or Y. X has the smaller mean, so each event is less likely to be X’s. (D) Reads 2/5 as the probability. It is the success chance of each event, not the chance that exactly 2 of the 5 are X’s.",
      "difficulty": "hard",
      "source": "new-K01"
    },
    {
      "question": "X and Y are independent exponential random variables, each with mean 1. What is P(X + Y > 2)?",
      "options": [
        "0.406",
        "0.135",
        "0.271",
        "0.368"
      ],
      "answer": 0,
      "explanation": "Answer (A). Think of arrivals of a rate-1 Poisson process. X + Y is the time of the second arrival, so X + Y > 2 means there were at most 1 arrival in [0, 2]. That is P(N = 0) + P(N = 1) = e⁻² + 2e⁻² = 3e⁻² ≈ 0.406. Why the others are wrong: (B) Treats X + Y as exponential with mean 1. A sum of two exponentials is a Gamma(2) variable, with a heavier middle. (C) Keeps only the “exactly one arrival” term of the Poisson sum and drops the “no arrivals” term. (D) This is P(X > 1). It is not the probability that the sum exceeds 2.",
      "difficulty": "hard",
      "source": "new-K03"
    },
    {
      "question": "Independent random numbers uniform on (0, 1) are added one at a time until the running total first exceeds 1. What is the expected number of numbers added?",
      "options": [
        "2.000",
        "2.718",
        "2.500",
        "3.000"
      ],
      "answer": 1,
      "explanation": "Answer (B). The total after n numbers is below 1 with probability 1/n! (the volume of a simplex), so P(N > n) = 1/n!. Then E[N] = Σ_{n≥0} P(N > n) = Σ 1/n! = e ≈ 2.718. Why the others are wrong: (A) Divides the target 1 by the mean 1/2 of each number. That ignores the overshoot on the last step. (C) Adds only the first three terms of the exact series 1 + 1 + 1/2 + 1/6 + … (D) Rounds the answer up to a whole number. The expected value does not need to be an integer.",
      "difficulty": "hard",
      "source": "new-K34"
    }
  ],
  "borel-cantelli": [
    {
      "question": "Which additional condition is sufficient for the divergent-sum conclusion P(Aₙ i.o.)=1?",
      "options": [
        "Pairwise disjointness",
        "Mutual independence",
        "Equal event probabilities",
        "Identical events"
      ],
      "answer": 1,
      "explanation": "Answer (B). The standard second Borel–Cantelli lemma assumes mutual independence and a divergent sum of probabilities. Why the others are wrong: (A) Disjoint events have probabilities that add up to at most 1, so their sum cannot diverge. (C) Equal probabilities do not give independence. (D) Identical events have a divergent sum, but P(Aₙ i.o.) = P(A₁), which need not be 1.",
      "difficulty": "easy",
      "source": "legacy-439"
    },
    {
      "question": "Events Aₙ for n = 2, 3, 4, … occur independently with P(Aₙ) = 1/n². What is the expected total number of events that occur (to 3 decimals)?",
      "options": [
        "1.645",
        "1.000",
        "0.500",
        "0.645"
      ],
      "answer": 3,
      "explanation": "Answer (D). By linearity, E[count] = Σ_{n≥2} 1/n² = π²/6 − 1 ≈ 0.645. Since the sum is finite, only finitely many events occur with probability 1 (first Borel–Cantelli lemma). Why the others are wrong: (A) This is Σ_{n≥1} 1/n² = π²/6 ≈ 1.645. The sum starts at n = 2, so it must exclude the n = 1 term. (B) Assumes exactly one event occurs. The count can be 0, 1, 2, … (C) This is P(A₂)·2 or the first term 1/4 doubled. All terms contribute.",
      "difficulty": "medium",
      "source": "new-W29"
    },
    {
      "question": "Events A₁, A₂, … are independent with P(Aₙ) = 1/n, and events B₁, B₂, … are independent with P(Bₙ) = 1/n². Which statement is correct?",
      "options": [
        "Both Aₙ and Bₙ happen infinitely often with probability 1, since every probability is positive",
        "Both Aₙ and Bₙ happen only finitely often with probability 1, since the probabilities tend to 0",
        "Aₙ happens infinitely often with probability 1, and Bₙ happens only finitely often with probability 1",
        "Aₙ happens only finitely often and Bₙ infinitely often, since 1/n² is the smaller probability"
      ],
      "answer": 2,
      "explanation": "Answer (C). Σ 1/n diverges and the Aₙ are independent, so the second Borel–Cantelli lemma gives P(Aₙ infinitely often) = 1. Σ 1/n² = π²/6 is finite, so the first Borel–Cantelli lemma (no independence needed) gives P(Bₙ infinitely often) = 0. Why the others are wrong: (A) A positive probability at each step is not enough. The probabilities have to be summable or not: Σ 1/n² converges. (B) Probabilities tending to 0 does not stop events happening forever. Σ 1/n diverges, and with independence that forces infinitely many Aₙ. (D) The smaller probabilities (1/n²) are the ones that die out, not the ones that persist.",
      "difficulty": "hard",
      "source": "new-M06"
    },
    {
      "question": "A fair coin is tossed forever. What is the probability that a run of 10 consecutive heads occurs infinitely often?",
      "options": [
        "1, because independent blocks of 10 tosses each have probability 2⁻¹⁰ and the sum diverges",
        "0, because a run of 10 heads has probability only 2⁻¹⁰ and cannot keep occurring",
        "1/2, because infinitely-often runs are as likely to happen as not to happen",
        "It depends on how the first 1,000 tosses come out, so no value can be given"
      ],
      "answer": 0,
      "explanation": "Answer (A). Split the tosses into consecutive blocks of 10. The blocks are independent, and each is all heads with probability 2⁻¹⁰. The sum of these probabilities over infinitely many blocks diverges, so by the second Borel–Cantelli lemma all-heads blocks occur infinitely often with probability 1. Why the others are wrong: (B) A small probability repeated over infinitely many independent blocks adds up without limit. (C) The probability is 0 or 1 here (a zero–one law), and in this case it is 1. (D) A finite number of tosses cannot change an event about infinitely many independent blocks.",
      "difficulty": "hard",
      "source": "new-V27"
    },
    {
      "question": "Events A₁, A₂, … satisfy Σ P(Aₙ) < ∞. Which statement about P(Aₙ infinitely often) is correct?",
      "options": [
        "It equals 0 only if the events are independent",
        "It equals 0 only if the events are disjoint",
        "It equals 1, because the events keep occurring",
        "It equals 0, whether or not the events are independent"
      ],
      "answer": 3,
      "explanation": "Answer (D). For each N, P(infinitely often) ≤ P(⋃_{n≥N} Aₙ) ≤ Σ_{n≥N} P(Aₙ), which tends to 0 as N → ∞ because the whole sum converges. Only the union bound is used, so no independence is needed. Why the others are wrong: (A) The first lemma needs no independence at all. Independence is needed for the second lemma. (B) Disjointness is not required. A union bound is all that is used. (C) A convergent sum of probabilities means the events occur only finitely often with probability 1.",
      "difficulty": "hard",
      "source": "new-V28"
    },
    {
      "question": "Events Aₙ (n ≥ 2) are independent with P(Aₙ) = 1/(n ln n). The series Σ 1/(n ln n) diverges (slowly). What is P(Aₙ infinitely often)?",
      "options": [
        "0, because the terms are smaller than 1/n and shrink faster",
        "1/2, because the series diverges only barely",
        "It cannot be determined without more information about the events",
        "1, because the sum diverges and the events are independent"
      ],
      "answer": 3,
      "explanation": "Answer (D). Σ_{n≥2} 1/(n ln n) = ∞ (compare with the integral ∫ dx/(x ln x) = ln ln x → ∞). The events are independent, so the second Borel–Cantelli lemma gives P(Aₙ infinitely often) = 1. Why the others are wrong: (A) The sum still diverges, so the second Borel–Cantelli lemma gives probability 1 despite the smaller terms. (B) There is no intermediate value here. By independence and divergence the probability is exactly 1. (C) Independence and a divergent sum are enough to determine it.",
      "difficulty": "hard",
      "source": "new-W28"
    }
  ],
  "chernoff-hoeffding": [
    {
      "question": "For IID variables in [0,1], n=100 and ε=0.1, Hoeffding's two-sided bound is",
      "options": [
        "e^(−100)",
        "2e^(−2)",
        "0.1",
        "1/100"
      ],
      "answer": 1,
      "explanation": "Answer (B). Substitution gives 2 exp(−2·100·0.01)=2e^(−2). Why the others are wrong: (A) e^(−100) forgets that the exponent is 2nε² = 2 · 100 · 0.01 = 2. (C) 0.1 is ε itself, not a bound. (D) 1/100 = 1/n has no connection with the exponent 2nε² = 2.",
      "difficulty": "medium",
      "source": "legacy-436"
    },
    {
      "question": "X̄ is the average of n independent fair coin tosses (1 for heads, 0 for tails). Hoeffding’s inequality states P(|X̄ − 1/2| ≥ t) ≤ 2·exp(−2nt²). What is the smallest n for which this bound guarantees P(|X̄ − 1/2| ≥ 0.05) ≤ 0.01?",
      "options": [
        "1060",
        "921",
        "2120",
        "10000"
      ],
      "answer": 0,
      "explanation": "Answer (A). Need 2·exp(−2n(0.05)²) ≤ 0.01, i.e. exp(−0.005n) ≤ 0.005, so n ≥ ln(200)/0.005 ≈ 1059.7. The smallest integer is n = 1060. Why the others are wrong: (B) Uses the one-sided bound exp(−2nt²) ≤ 0.01. The question asks about |X̄ − 1/2|, so the factor 2 is needed. (C) Solves 2·exp(−nt²) ≤ 0.01, dropping the 2 in the exponent. (D) Uses Chebyshev instead: 0.25/(n·0.0025) ≤ 0.01. That is valid but far weaker than Hoeffding.",
      "difficulty": "hard",
      "source": "new-K06"
    },
    {
      "question": "X is Poisson with mean 5. The Chernoff method bounds P(X ≥ 10) by min over t > 0 of e^(−10t) E[e^(tX)]. What value does this bound give?",
      "options": [
        "0.032",
        "0.145",
        "0.200",
        "0.500"
      ],
      "answer": 1,
      "explanation": "Answer (B). E[e^(tX)] = exp(5(eᵗ − 1)). The bound exp(−10t + 5(eᵗ − 1)) is smallest at eᵗ = 2, giving e⁻⁵(5e/10)¹⁰ = e⁻⁵(e/2)¹⁰ ≈ 0.145. It lies between the exact value (0.032) and the Chebyshev (0.2) and Markov (0.5) bounds. Why the others are wrong: (A) This is the actual probability P(X ≥ 10) ≈ 0.032. A bound is larger than the true value. (C) This is the Chebyshev bound 5/5². It is valid but not the Chernoff bound. (D) This is the Markov bound 5/10, which is valid but weaker.",
      "difficulty": "hard",
      "source": "new-H26"
    },
    {
      "question": "X is the number of heads in 100 tosses of a fair coin. Hoeffding’s inequality gives P(X/100 − 1/2 ≥ t) ≤ exp(−2·100·t²). What bound does it give for P(X ≥ 70)?",
      "options": [
        "1.8e-02",
        "1.1e-07",
        "3.4e-04",
        "7.1e-01"
      ],
      "answer": 2,
      "explanation": "Answer (C). X ≥ 70 means X/100 − 1/2 ≥ 0.2. The bound is exp(−2 · 100 · 0.04) = e⁻⁸ ≈ 3.4 × 10⁻⁴. (The exact probability is about 4 × 10⁻⁵, well below the bound.) Why the others are wrong: (A) Uses exp(−nt²), leaving out the factor 2 in the exponent. (B) Uses exp(−4nt²), twice the correct exponent. (D) This is the Markov bound 50/70, which is valid but extremely weak.",
      "difficulty": "hard",
      "source": "new-V25"
    },
    {
      "question": "Z is a standard normal random variable. The Chernoff method bounds P(Z ≥ 2) by the minimum over t > 0 of e^(−2t)E[e^(tZ)] = e^(−2t + t²/2). What value does this bound give?",
      "options": [
        "0.023",
        "0.135",
        "0.250",
        "0.500"
      ],
      "answer": 1,
      "explanation": "Answer (B). The exponent −2t + t²/2 is smallest at t = 2, where it equals −2. So the bound is e⁻² ≈ 0.135. It is about six times the exact probability 0.023, but it decays at the right exponential rate. Why the others are wrong: (A) This is the actual tail probability P(Z ≥ 2) = 0.023. A bound is larger than the true value. (C) This is the Chebyshev bound 1/2², valid but weaker. (D) This is 1/2, which would be the bound from knowing only that P(Z ≥ 0) = 1/2.",
      "difficulty": "hard",
      "source": "new-V26"
    },
    {
      "question": "X is Binomial(10, 0.3). What is E[2^X]?",
      "options": [
        "8.00",
        "13.79",
        "13.00",
        "1024.00"
      ],
      "answer": 1,
      "explanation": "Answer (B). For one trial, E[2^X₁] = 0.7 × 1 + 0.3 × 2 = 1.3. The ten trials are independent, so E[2^X] = 1.3¹⁰ ≈ 13.79. Why the others are wrong: (A) Computes 2^E[X] = 2³ = 8. Because 2^x is convex, E[2^X] is larger than 2^E[X]. (C) Uses 10 × 1.3, adding the contributions instead of multiplying them. The ten trials are independent, so the factors multiply. (D) This is 2¹⁰, the value of 2^X if all ten trials succeed.",
      "difficulty": "hard",
      "source": "new-W12"
    },
    {
      "question": "X is a sum of independent Bernoulli variables with E[X] = μ = 20. The multiplicative Chernoff bound says P(X ≥ (1 + δ)μ) ≤ (e^δ/(1 + δ)^(1+δ))^μ. What does it give for P(X ≥ 30)?",
      "options": [
        "0.115",
        "0.189",
        "0.082",
        "0.667"
      ],
      "answer": 0,
      "explanation": "Answer (A). With δ = 0.5: e^0.5/1.5^1.5 = 1.6487/1.8371 = 0.8975. Raising to the power 20 gives 0.8975²⁰ ≈ 0.115. Why the others are wrong: (B) Uses the simplified form exp(−δ²μ/3) ≈ 0.189. It is valid but looser than the exact multiplicative form. (C) Uses exp(−δ²μ/2), which is the bound for the LOWER tail, not the upper tail. (D) This is the Markov bound 20/30, which is valid but much weaker.",
      "difficulty": "hard",
      "source": "new-W13"
    },
    {
      "question": "X is Binomial(50, 1/2). The Chernoff bound for P(X ≥ 35) is exp(−n·D) where D = 0.7 ln(0.7/0.5) + 0.3 ln(0.3/0.5) is the relative entropy between the proportions 0.7 and 0.5. What does this bound equal?",
      "options": [
        "0.0163",
        "0.0183",
        "0.0033",
        "0.7143"
      ],
      "answer": 0,
      "explanation": "Answer (A). D = 0.7 ln 1.4 + 0.3 ln 0.6 = 0.2355 − 0.1532 ≈ 0.0823. The bound is exp(−50 × 0.0823) = e^(−4.11) ≈ 0.0164. It beats Hoeffding’s e⁻⁴ ≈ 0.0183 because it uses the variance of the binomial exactly. Why the others are wrong: (B) This is Hoeffding’s bound e^(−2·50·0.2²) = e⁻⁴, which is valid but weaker than the relative-entropy bound. (C) This is the actual probability P(X ≥ 35) ≈ 0.0033. A bound is larger than the true value. (D) This is the Markov bound E[X]/35 = 0.714, which is valid but extremely weak.",
      "difficulty": "hard",
      "source": "new-W11"
    }
  ],
  "concentration-inequalities": [
    {
      "question": "A variable has variance 9. Chebyshev bounds P(|X−E[X]|≥6) by",
      "options": [
        "3/2",
        "1/2",
        "1/6",
        "1/4"
      ],
      "answer": 3,
      "explanation": "Answer (D). Chebyshev gives 9/6²=9/36=1/4. Divide the variance by the square of the deviation. Why the others are wrong: (A) 3/2 = 9/6 divides by the deviation instead of its square. The bound would exceed 1. (B) 1/2 = 9/18 divides by σ·k = 3 × 6 instead of k² = 36. (C) 1/6 is 1/k and ignores both the variance 9 and the square.",
      "difficulty": "medium",
      "source": "legacy-433"
    },
    {
      "question": "X is the number of heads in 100 tosses of a fair coin. Use Chebyshev’s inequality to bound P(X ≥ 75).",
      "options": [
        "0.002",
        "0.200",
        "0.667",
        "0.040"
      ],
      "answer": 3,
      "explanation": "Answer (D). E[X] = 50 and Var(X) = 25. X ≥ 75 means |X − 50| ≥ 25, so Chebyshev gives P ≤ 25/25² = 0.04. Why the others are wrong: (A) Uses 1/25² and forgets to multiply by the variance σ² = 25. (B) Uses σ = 5 in the numerator instead of σ² = 25. (C) This is the Markov bound 50/75, which is valid but much weaker.",
      "difficulty": "medium",
      "source": "new-H29"
    },
    {
      "question": "X is a nonnegative random variable with mean μ > 0 and nothing else is known. What is Markov’s bound on P(X ≥ 3μ)?",
      "options": [
        "1/3",
        "1/9",
        "1/6",
        "1/2"
      ],
      "answer": 0,
      "explanation": "Answer (A). Markov: P(X ≥ a) ≤ E[X]/a. With a = 3μ: P ≤ μ/(3μ) = 1/3. Why the others are wrong: (B) Squares the bound. Markov’s inequality gives E[X]/a, which is linear in 1/a. (C) Divides by 6 instead of 3. (D) A guess with no calculation behind it.",
      "difficulty": "medium",
      "source": "new-V24"
    },
    {
      "question": "Observations have variance 4. How many independent observations does Chebyshev’s inequality require to guarantee P(|X̄ − μ| ≥ 1) ≤ 0.04?",
      "options": [
        "10",
        "25",
        "100",
        "400"
      ],
      "answer": 2,
      "explanation": "Answer (C). Chebyshev: P(|X̄ − μ| ≥ 1) ≤ σ²/(n · 1²) = 4/n. Setting 4/n ≤ 0.04 gives n ≥ 100. Why the others are wrong: (A) Takes √100. The variance of the mean is σ²/n, so n = σ²/(ε²δ) = 100. (B) Uses δ = 0.16 instead of 0.04. (D) Uses σ⁴/(ε²δ) = 16/0.04 = 400. The numerator is σ² = 4.",
      "difficulty": "medium",
      "source": "new-W31"
    },
    {
      "question": "Twenty events each have probability at most 0.01, and nothing is known about how they depend on each other. Which statement about P(at least one occurs) is guaranteed?",
      "options": [
        "It equals 1 − 0.99²⁰ ≈ 0.182",
        "It is at most 0.01",
        "It is at least 0.2",
        "It is at most 0.2"
      ],
      "answer": 3,
      "explanation": "Answer (D). The union bound gives P(A₁ ∪ … ∪ A₂₀) ≤ Σ P(Aᵢ) ≤ 20 × 0.01 = 0.2, whatever the dependence. The value 1 − 0.99²⁰ would be correct only for independent events with probability exactly 0.01. Why the others are wrong: (A) That value is exact only if the events are independent. Without that information only the union bound holds. (B) The union of the events can be bigger than any single event. (C) The union bound is an upper bound, not a lower bound.",
      "difficulty": "medium",
      "source": "new-W32"
    },
    {
      "question": "An IID sample has variance 16. What Chebyshev bound applies to P(|X̄ₙ−μ|≥2) for n=8?",
      "options": [
        "1/2",
        "1",
        "1/4",
        "1/8"
      ],
      "answer": 0,
      "explanation": "Answer (A). Var(X̄ₙ)=16/8=2, so the bound is 2/2²=1/2. Use the variance of the mean, not one observation. Why the others are wrong: (B) 1 comes from using Var = 16 for one observation: 16/2² = 4, a useless bound above 1. The mean of 8 observations has variance 2. (C) 1/4 would need Var(X̄) = 1, but Var(X̄) = 16/8 = 2. (D) 1/8 = 1/n ignores the variance and the deviation.",
      "difficulty": "hard",
      "source": "legacy-434"
    },
    {
      "question": "X₁, …, X₅₀ are independent with each Xᵢ in [0, 2] and mean 1. Hoeffding’s inequality says P(|X̄ − 1| ≥ t) ≤ 2 exp(−2nt²/(b − a)²), where [a, b] is the range. What bound does it give for t = 0.5?",
      "options": [
        "1.9e-03",
        "7.5e-06",
        "3.9e-03",
        "2.8e-11"
      ],
      "answer": 2,
      "explanation": "Answer (C). With n = 50, t = 0.5 and b − a = 2: exponent = −2(50)(0.25)/4 = −6.25. The bound is 2e^(−6.25) ≈ 3.9 × 10⁻³. Why the others are wrong: (A) Leaves out the factor 2 for the two-sided event. (B) Divides by the range 2 instead of its square 4. (D) Ignores the range, as if the variables were in [0, 1]. They can spread over twice that width.",
      "difficulty": "hard",
      "source": "new-V23"
    },
    {
      "question": "A nonnegative random variable X has mean 10 and variance 4, and nothing else is known about it. What is the smallest upper bound on P(X ≥ 16) that is guaranteed to hold for every such distribution?",
      "options": [
        "0.100",
        "0.001",
        "0.111",
        "0.625"
      ],
      "answer": 0,
      "explanation": "Answer (A). Cantelli’s one-sided bound gives P(X − 10 ≥ 6) ≤ σ²/(σ² + 6²) = 4/40 = 0.1. It cannot be improved: put probability 0.1 on the value 16 and 0.9 on the value 28/3, which has mean 10, variance 4 and is nonnegative, so 0.1 is attained. Why the others are wrong: (B) Assumes X is normal. That is not given, and some distributions with this mean and variance have far larger tails. (C) Chebyshev’s two-sided bound 4/6². It is valid, but wasteful here because it also covers the lower tail. (D) Markov’s bound E[X]/16. It is valid but ignores the variance.",
      "difficulty": "hard",
      "source": "new-K07"
    }
  ],
  "confidence-hypothesis-tests": [
    {
      "question": "A 95% confidence interval procedure is used in 10 independent studies of 10 different quantities. What is the probability that exactly 9 of the 10 intervals contain their true value?",
      "options": [
        "0.599",
        "0.630",
        "0.900",
        "0.315"
      ],
      "answer": 3,
      "explanation": "Answer (D). Each interval independently contains its true value with probability 0.95, so the number that do is Binomial(10, 0.95). P(exactly 9) = C(10, 9)(0.95)⁹(0.05) = 10 × 0.6302 × 0.05 ≈ 0.315. Why the others are wrong: (A) This is the probability that ALL 10 intervals contain their true values. (B) Multiplies nine 0.95’s and forgets both the factor 0.05 for the miss and the 10 choices of which study missed. (C) Reads “9 out of 10” as a probability. It is a count, and its chance has to come from the binomial distribution.",
      "difficulty": "medium",
      "source": "new-M07"
    },
    {
      "question": "Observations have standard deviation σ = 2. How many independent observations are needed so that a 95% confidence interval for the mean (using ±1.96 standard errors) has margin of error 0.1?",
      "options": [
        "40",
        "385",
        "6147",
        "1537"
      ],
      "answer": 3,
      "explanation": "Answer (D). Margin = 1.96σ/√n = 0.1, so n = (1.96 × 2/0.1)² = 39.2² = 1536.6, which rounds up to 1537. Why the others are wrong: (A) Computes 1.96σ/0.1 = 39.2 and rounds up without squaring. The margin of error shrinks like 1/√n, so n = (1.96σ/0.1)². (B) Uses (1.96/0.1)² = 384.2, leaving out σ = 2 (which multiplies n by 4). (C) Uses 3.92 (the full interval width) in place of 1.96.",
      "difficulty": "medium",
      "source": "new-H30"
    },
    {
      "question": "A coin is tossed 10 times and shows 9 heads. Under H₀ (the coin is fair), what is the two-sided p-value, the probability of a result at least as extreme (9 or 10 heads, or 1 or 0 heads)?",
      "options": [
        "0.001",
        "0.021",
        "0.011",
        "0.055"
      ],
      "answer": 1,
      "explanation": "Answer (B). P(X ≥ 9) = (10 + 1)/1024 = 11/1024. By symmetry P(X ≤ 1) is the same, so the two-sided p-value is 22/1024 ≈ 0.021. Why the others are wrong: (A) This is the probability of 10 heads alone. At least as extreme includes 9 heads and the opposite tail. (C) This is the one-sided p-value P(X ≥ 9). The question asks for the two-sided value. (D) This is P(X ≥ 8) = 56/1024, using 8 as the cutoff instead of 9.",
      "difficulty": "medium",
      "source": "new-H32"
    },
    {
      "question": "In a survey of 400 people, 30% say yes. Using the usual 95% interval p̂ ± 1.96√(p̂(1 − p̂)/n), what is the margin of error?",
      "options": [
        "0.045",
        "0.001",
        "0.049",
        "0.090"
      ],
      "answer": 0,
      "explanation": "Answer (A). The standard error is √(0.3 × 0.7/400) = √0.000525 ≈ 0.0229. The margin of error is 1.96 × 0.0229 ≈ 0.045. Why the others are wrong: (B) Uses p̂(1 − p̂)/n = 0.000525 without taking the square root. (C) Uses p = 1/2, the conservative worst case (0.049). The question gives p̂ = 0.3. (D) Uses 3.92 (the full interval width) instead of 1.96.",
      "difficulty": "medium",
      "source": "new-V31"
    },
    {
      "question": "Five independent tests are each run at the 5% significance level, and all five null hypotheses are true. What is the probability that at least one test is (falsely) significant?",
      "options": [
        "0.250",
        "0.050",
        "0.226",
        "0.774"
      ],
      "answer": 2,
      "explanation": "Answer (C). P(no false positive) = 0.95⁵ ≈ 0.774, so P(at least one) = 1 − 0.774 ≈ 0.226. Why the others are wrong: (A) Adds the five 0.05’s. That is an upper bound, but the exact probability for independent tests is smaller. (B) This is the false-positive rate for a single test. (D) This is the probability that NONE of the tests is significant.",
      "difficulty": "medium",
      "source": "new-V32"
    },
    {
      "question": "A two-sided z-test gives a test statistic z = 2.5. What is the p-value?",
      "options": [
        "0.0062",
        "0.0500",
        "0.9938",
        "0.0124"
      ],
      "answer": 3,
      "explanation": "Answer (D). P(|Z| ≥ 2.5) = 2 × (1 − Φ(2.5)) = 2 × 0.00621 = 0.0124. Why the others are wrong: (A) This is the one-sided p-value. The test is two-sided. (B) This is the usual significance level, not the p-value of this result. (C) This is P(Z ≤ 2.5), the probability that the statistic is smaller, not as extreme.",
      "difficulty": "medium",
      "source": "new-W33"
    },
    {
      "question": "A 95% confidence interval for a mean is (2.1, 3.9). A two-sided test of H₀: μ = 4 is run at the 5% level using the same data. What is the conclusion?",
      "options": [
        "Fail to reject H₀, because 4 is close to the interval",
        "Reject H₀, because 4 lies outside the interval",
        "Reject H₀ at the 1% level, because 4 lies outside the interval",
        "No conclusion is possible without the sample size"
      ],
      "answer": 1,
      "explanation": "Answer (B). The 95% interval contains exactly the values of μ that are not rejected by a two-sided 5% test. Since 4 is outside (2.1, 3.9), H₀: μ = 4 is rejected at the 5% level. The 1% conclusion would need a 99% interval. Why the others are wrong: (A) A value outside the 95% interval is rejected at the 5% level, however close it is. (C) Being outside the 95% interval says nothing about the 1% level. A 99% interval is wider and may contain 4. (D) The interval already contains the information needed: the test and the interval use the same data and the same level.",
      "difficulty": "medium",
      "source": "new-W35"
    },
    {
      "question": "Nine IID normal observations with known standard deviation σ = 1 are used for a one-sided z-test of H₀: μ = 0 against H₁: μ = 1. The test rejects when the sample mean exceeds 1.645/3 (a 5% level test). If μ is really 1, what is the probability that the test rejects?",
      "options": [
        "0.050",
        "0.088",
        "0.912",
        "0.500"
      ],
      "answer": 2,
      "explanation": "Answer (C). The sample mean has standard deviation 1/3. If μ = 1, P(mean > 0.548) = P(Z > (0.548 − 1)/(1/3)) = P(Z > −1.355) = Φ(1.355) ≈ 0.912. Why the others are wrong: (A) This is the probability of rejecting when H₀ is true, the size of the test. (B) This is the probability of NOT rejecting when μ = 1, the type II error. (D) Would be the power if the true mean were exactly equal to the cutoff 0.548.",
      "difficulty": "hard",
      "source": "new-H31"
    },
    {
      "question": "Twenty independent tests are each run at the level 0.05/20 = 0.0025 (the Bonferroni correction), and all twenty null hypotheses are true. What is the probability of at least one false positive?",
      "options": [
        "0.0488",
        "0.0025",
        "0.0500",
        "0.6415"
      ],
      "answer": 0,
      "explanation": "Answer (A). P(no false positive) = (1 − 0.0025)²⁰ ≈ 0.9511, so P(at least one) ≈ 0.0489. It is just under 0.05, because the Bonferroni bound 20 × 0.0025 = 0.05 slightly overstates the probability for independent tests. Why the others are wrong: (B) This is the false-positive probability of one test. (C) This is the target overall level. The exact value for independent tests is slightly below it (0.0488), since Bonferroni uses a union bound. (D) This is the probability (0.642) WITHOUT the correction, with each test at 0.05.",
      "difficulty": "hard",
      "source": "new-W34"
    }
  ],
  "likelihood-estimation": [
    {
      "question": "X₁, X₂, X₃, X₄ are IID with variance 8. The quantity S² = (1/4) Σ (Xᵢ − X̄)² divides by 4 instead of 3. What is E[S²]?",
      "options": [
        "2.00",
        "6.00",
        "8.00",
        "10.67"
      ],
      "answer": 1,
      "explanation": "Answer (B). E[Σ(Xᵢ − X̄)²] = (n − 1)σ², so E[S²] = (n − 1)/n × σ² = (3/4) × 8 = 6. Dividing by n − 1 instead would give an unbiased estimate. Why the others are wrong: (A) This is Var(X̄) = 8/4, the variance of the sample mean, not of the sample variance. (C) Assumes S² is unbiased for the variance. Dividing by n instead of n − 1 makes it too small. (D) Uses the factor n/(n − 1) = 4/3 in the wrong direction, inflating instead of shrinking.",
      "difficulty": "medium",
      "source": "new-K37"
    },
    {
      "question": "Three independent observations 2, 4 and 6 are modelled as exponential with unknown rate λ. What is the maximum-likelihood estimate of λ?",
      "options": [
        "0.083",
        "0.250",
        "0.500",
        "4.000"
      ],
      "answer": 1,
      "explanation": "Answer (B). The log-likelihood is n ln λ − λΣxᵢ. Setting the derivative n/λ − Σxᵢ to 0 gives λ̂ = n/Σxᵢ = 3/12 = 0.25. Why the others are wrong: (A) Uses 1/Σxᵢ. The estimate is n/Σxᵢ. (C) Uses 1/min = 1/2, which depends on only one observation. (D) This is the sample mean 4, which estimates 1/λ, not λ.",
      "difficulty": "medium",
      "source": "new-H33"
    },
    {
      "question": "A coin is tossed 100 times and the proportion of heads p̂ is used to estimate p. If p is really 1/2, what is the standard deviation of p̂?",
      "options": [
        "0.5000",
        "0.0025",
        "0.0500",
        "0.2500"
      ],
      "answer": 2,
      "explanation": "Answer (C). Var(p̂) = p(1 − p)/n = 0.25/100 = 0.0025, so its standard deviation is √0.0025 = 0.05. Why the others are wrong: (A) This is the standard deviation of a single toss, √(p(1 − p)) = 0.5. Averaging 100 tosses reduces it. (B) This is the variance p(1 − p)/n = 0.0025, not the standard deviation. (D) This is p(1 − p) = 0.25, not the standard deviation of p̂.",
      "difficulty": "medium",
      "source": "new-H34"
    },
    {
      "question": "The maximum-likelihood estimate of a success probability p is p̂ = 0.2. What is the maximum-likelihood estimate of the variance p(1 − p) of one trial?",
      "options": [
        "0.20",
        "0.80",
        "0.16",
        "0.04"
      ],
      "answer": 2,
      "explanation": "Answer (C). The MLE is invariant: the MLE of g(p) is g(p̂). So the estimate of p(1 − p) is 0.2 × 0.8 = 0.16. Why the others are wrong: (A) This is p̂ itself, not the variance. (B) This is 1 − p̂. (D) This is p̂² = 0.04, not p̂(1 − p̂).",
      "difficulty": "medium",
      "source": "new-H35"
    },
    {
      "question": "Three observations 1, 3 and 5 come from a normal distribution with unknown mean and variance. What is the maximum-likelihood estimate of the variance?",
      "options": [
        "2.667",
        "4.000",
        "8.000",
        "3.000"
      ],
      "answer": 0,
      "explanation": "Answer (A). The MLE of the mean is x̄ = 3. The MLE of the variance is (1/n)Σ(xᵢ − x̄)² = (4 + 0 + 4)/3 = 8/3 ≈ 2.667. Why the others are wrong: (B) This is the unbiased estimate Σ(xᵢ − x̄)²/(n − 1). The maximum-likelihood estimate divides by n. (C) This is Σ(xᵢ − x̄)² = 8 with no division. (D) This is the sample mean, not a variance.",
      "difficulty": "medium",
      "source": "new-V29"
    },
    {
      "question": "The numbers of trials needed to get the first success in three independent experiments were 3, 5 and 4. Modelled as geometric with unknown success probability p, what is the maximum-likelihood estimate of p?",
      "options": [
        "0.083",
        "0.333",
        "4.000",
        "0.250"
      ],
      "answer": 3,
      "explanation": "Answer (D). The likelihood is pⁿ(1 − p)^(Σxᵢ − n). Setting its log-derivative to 0 gives p̂ = n/Σxᵢ = 3/12 = 1/4 = 1/x̄. Why the others are wrong: (A) Uses 1/Σxᵢ. The estimate is n/Σxᵢ = 1/x̄. (B) Uses 1/min(xᵢ). It depends on only one observation. (C) This is the sample mean 4, which estimates 1/p, not p.",
      "difficulty": "medium",
      "source": "new-V30"
    },
    {
      "question": "The sample mean λ̂ = 1.5 of n = 4 Poisson observations is used to estimate λ. Using Var(λ̂) = λ/n, what is the approximate standard error?",
      "options": [
        "1.500",
        "0.612",
        "0.375",
        "1.225"
      ],
      "answer": 1,
      "explanation": "Answer (B). Var(λ̂) = λ/n = 1.5/4 = 0.375, so the standard error is √0.375 ≈ 0.612. Why the others are wrong: (A) This is λ̂ itself, not its standard error. (C) This is the variance λ/n = 0.375, not the standard error. (D) This is the standard deviation of a single observation. Averaging 4 observations halves it.",
      "difficulty": "medium",
      "source": "new-R22"
    },
    {
      "question": "A sample of 4 independent observations from a uniform distribution on (0, θ) has largest value 6. What is the unbiased estimate of θ based on the sample maximum?",
      "options": [
        "4.5",
        "6.0",
        "12.0",
        "7.5"
      ],
      "answer": 3,
      "explanation": "Answer (D). For a sample of size n, E[max] = nθ/(n + 1), so the maximum is biased low. The unbiased estimate is (n + 1)/n × max = (5/4) × 6 = 7.5. Why the others are wrong: (A) Shrinks the maximum by (n − 1)/n instead of inflating it. The maximum is always below θ, so the correction must go upward. (B) This is the maximum-likelihood estimate. It is biased low: E[max] = nθ/(n + 1). (C) Doubles the maximum, as for a single observation (n = 1). With 4 observations the maximum is already close to θ.",
      "difficulty": "hard",
      "source": "new-K19"
    }
  ],
  "limit-theorems": [
    {
      "question": "A coin has an unknown probability p of heads and p̂ is the proportion of heads in n tosses. Using Chebyshev’s inequality and Var(p̂) ≤ 1/(4n), how large must n be to guarantee P(|p̂ − p| ≥ 0.05) ≤ 0.05?",
      "options": [
        "2000",
        "100",
        "1000",
        "8000"
      ],
      "answer": 0,
      "explanation": "Answer (A). Chebyshev: P(|p̂ − p| ≥ ε) ≤ Var(p̂)/ε² ≤ 1/(4nε²). Need 1/(4n × 0.0025) ≤ 0.05, so n ≥ 1/(4 × 0.0025 × 0.05) = 2000. Why the others are wrong: (B) Uses 0.05 instead of 0.05² in the bound 1/(4nε²). (C) Uses a variance bound of 1/(8n). The worst-case variance of p̂ is 1/(4n). (D) Uses the variance of a single toss as 1 instead of 1/4.",
      "difficulty": "medium",
      "source": "new-H37"
    },
    {
      "question": "IID observations have mean μ and standard deviation 3. Using the central limit theorem, approximately what is P(|X̄ − μ| < 0.5) for the average X̄ of 36 observations?",
      "options": [
        "0.317",
        "0.383",
        "0.683",
        "0.954"
      ],
      "answer": 2,
      "explanation": "Answer (C). The standard error of X̄ is 3/√36 = 0.5. So |X̄ − μ| < 0.5 is |Z| < 1, which has probability about 0.683. Why the others are wrong: (A) This is P(|X̄ − μ| ≥ 0.5), the opposite event. (B) Uses z = 0.5, treating 0.5 as a number of standard deviations. The standard error is 3/√36 = 0.5, so z = 1. (D) Uses z = 2. The standard error is 0.5, which makes 0.5 equal to one standard error.",
      "difficulty": "medium",
      "source": "new-H38"
    },
    {
      "question": "X₁, …, X₄₉ are IID with mean 2 and variance 9. Using the central limit theorem, approximately what is P(X₁ + … + X₄₉ > 110)?",
      "options": [
        "0.000",
        "0.500",
        "0.716",
        "0.284"
      ],
      "answer": 3,
      "explanation": "Answer (D). The sum has mean 49 × 2 = 98 and standard deviation √(49 × 9) = 21. z = (110 − 98)/21 ≈ 0.571, and P(Z > 0.571) ≈ 0.284. Why the others are wrong: (A) Uses the standard deviation 3 of one observation. The sum has standard deviation 3√49 = 21. (B) Assumes the sum is equally likely to be above or below 110. Its mean is 98. (C) This is P(sum < 110), the lower tail.",
      "difficulty": "medium",
      "source": "new-V19"
    },
    {
      "question": "A fair coin is tossed 900 times. Approximately what is the probability that the proportion of heads is within 0.02 of 1/2, that is, P(|p̂ − 0.5| < 0.02)?",
      "options": [
        "0.770",
        "0.451",
        "0.954",
        "0.230"
      ],
      "answer": 0,
      "explanation": "Answer (A). p̂ has mean 0.5 and standard deviation √(0.25/900) = 1/60 ≈ 0.0167. The event |p̂ − 0.5| < 0.02 is |Z| < 1.2, which has probability about 0.770. Why the others are wrong: (B) Uses z = 0.6. The standard deviation of p̂ is 0.5/30 ≈ 0.0167, so 0.02 is 1.2 standard deviations. (C) Uses z = 2. The correct z is 0.02/0.0167 = 1.2. (D) This is P(|p̂ − 0.5| ≥ 0.02), the opposite event.",
      "difficulty": "medium",
      "source": "new-V20"
    },
    {
      "question": "X is Poisson with mean 100 (variance 100). Use the normal approximation with a continuity correction to estimate P(X ≥ 120).",
      "options": [
        "0.0228",
        "0.0202",
        "0.0512",
        "0.0256"
      ],
      "answer": 3,
      "explanation": "Answer (D). P(X ≥ 120) is treated as P(normal ≥ 119.5). z = (119.5 − 100)/10 = 1.95 and P(Z > 1.95) ≈ 0.0256. (The exact Poisson value is about 0.0282.) Why the others are wrong: (A) Uses z = (120 − 100)/10 = 2.0 with no continuity correction. (B) Applies the continuity correction the wrong way (uses 120.5). P(X ≥ 120) starts at 119.5. (C) Doubles the tail. The question asks only about X ≥ 120.",
      "difficulty": "medium",
      "source": "new-R23"
    },
    {
      "question": "A fair die is rolled 100 times. Approximately, what is the probability that the average of the 100 rolls is at least 3.8? (One roll has mean 3.5 and standard deviation sqrt(35/12).)",
      "options": [
        "0.4303",
        "0.0790",
        "0.0395",
        "0.9605"
      ],
      "answer": 2,
      "explanation": "Answer (C). The average has mean 3.5 and standard deviation 1.708/√100 = 0.1708. z = 0.3/0.1708 ≈ 1.76, and P(Z > 1.76) ≈ 0.0395. Why the others are wrong: (A) Uses the standard deviation of one roll (sqrt(35/12)) instead of that of the average (0.1708). (B) Doubles the tail. Only averages ABOVE 3.8 are asked about. (D) This is the probability that the average is below 3.8.",
      "difficulty": "medium",
      "source": "new-R24"
    },
    {
      "question": "1,000 independent random numbers, each uniform on (0, 1), are added. Approximately, what is the probability that the sum exceeds 520?",
      "options": [
        "0.0285",
        "0.4052",
        "0.9858",
        "0.0142"
      ],
      "answer": 3,
      "explanation": "Answer (D). The sum has mean 500 and variance 1000/12 ≈ 83.3, so standard deviation 9.13. z = 20/9.13 ≈ 2.19, and P(Z > 2.19) ≈ 0.0143. Why the others are wrong: (A) Doubles the tail. Only sums ABOVE 520 are asked about. (B) Uses the variance 83.3 as the standard deviation. The standard deviation is √83.3 ≈ 9.13. (C) This is the probability that the sum is below 520.",
      "difficulty": "medium",
      "source": "new-R25"
    },
    {
      "question": "X₁, X₂, …, X₁₀₀₀ are independent standard Cauchy random variables, and X̄ is their average. Which statement is correct?",
      "options": [
        "X̄ is approximately normal with variance about 1/1000, by the central limit theorem",
        "X̄ is again standard Cauchy: averaging does not help",
        "X̄ is very close to 0 with high probability, by the law of large numbers",
        "X̄ is Cauchy but 1000 times more concentrated than a single X"
      ],
      "answer": 1,
      "explanation": "Answer (B). The characteristic function of a standard Cauchy is e^(−|t|). The average of n independent copies has characteristic function (e^(−|t|/n))ⁿ = e^(−|t|), so X̄ is exactly standard Cauchy for every n. A simulation of the average of 1000 Cauchy draws gives P(|X̄| < 1) = 0.5, the same as a single draw. Why the others are wrong: (A) The CLT needs a finite variance. The Cauchy distribution has none, and not even a mean. (C) The law of large numbers needs a finite mean. For the Cauchy, the average of 1000 values is as spread out as a single one. (D) The sum of n standard Cauchy draws is itself n times as spread out as one draw. Dividing by n cancels that exactly, so there is no gain in concentration.",
      "difficulty": "hard",
      "source": "new-M08"
    },
    {
      "question": "X is the number of heads in 100 tosses of a fair coin. Use the normal approximation WITH a continuity correction to estimate P(X ≥ 60).",
      "options": [
        "0.0179",
        "0.0287",
        "0.0228",
        "0.0574"
      ],
      "answer": 1,
      "explanation": "Answer (B). X has mean 50 and standard deviation 5. The event X ≥ 60 covers the values 60, 61, … which, as a continuous region, starts at 59.5. z = (59.5 − 50)/5 = 1.9, and P(Z > 1.9) ≈ 0.0287. (The exact value is 0.0284.) Why the others are wrong: (A) Applies the correction the wrong way round (uses 60.5). P(X ≥ 60) starts at 59.5. (C) Uses z = (60 − 50)/5 = 2 with no continuity correction. (D) Doubles the tail. The question asks only about X ≥ 60.",
      "difficulty": "hard",
      "source": "new-H36"
    }
  ],
  "limit-theorems-deep": [
    {
      "question": "X₁, …, X₁₀₀ are independent exponential random variables, each with mean 1 (and variance 1). Use the central limit theorem to approximate P(X₁ + … + X₁₀₀ > 110).",
      "options": [
        "0.841",
        "0.317",
        "0.460",
        "0.159"
      ],
      "answer": 3,
      "explanation": "Answer (D). The sum has mean 100 and variance 100, so standard deviation 10. z = (110 − 100)/10 = 1, so P ≈ 1 − Φ(1) ≈ 0.159. (The exact Gamma value is about 0.171; the normal approximation is a little low because the sum is right-skewed.) Why the others are wrong: (A) This is P(sum < 110), the lower tail instead of the upper tail. (B) Doubles the probability, which is the two-sided P(|sum − 100| > 10). The question asks only about the upper tail. (C) Uses the variance 100 as the standard deviation, giving z = 10/100 = 0.1. The standard deviation of the sum is √100 = 10.",
      "difficulty": "medium",
      "source": "new-M09"
    },
    {
      "question": "An IID sample of n = 1,000 observations has finite, positive but unknown variance and unknown mean μ. Let T = (X̄ − μ)/(S/√n), with S the sample standard deviation. Approximately, what is P(|T| > 1.96)?",
      "options": [
        "0.050",
        "0.025",
        "0.100",
        "0.320"
      ],
      "answer": 0,
      "explanation": "For IID observations with finite positive variance, the CLT gives √n(X̄−μ)/σ⇒N(0,1), and S→σ in probability. Slutsky's theorem therefore gives T⇒N(0,1), so P(|T|>1.96)≈0.05. The approximation is asymptotic, not an exact finite-sample Student-t result unless additional distributional assumptions hold. Why the other options are wrong: (B) is the one-sided tail probability, not the two-sided probability. (C) doubles the approximate two-sided tail. (D) is far too large for a standard-normal two-sided tail beyond 1.96.",
      "difficulty": "medium",
      "source": "new-W01"
    },
    {
      "question": "Zₙ converges in distribution to a standard normal. What is the limit of P(Zₙ² ≤ 1) as n → ∞?",
      "options": [
        "0.841",
        "0.683",
        "0.500",
        "0.317"
      ],
      "answer": 1,
      "explanation": "Answer (B). By the continuous mapping theorem, Zₙ² converges in distribution to Z². P(Z² ≤ 1) = P(−1 ≤ Z ≤ 1) ≈ 0.683. Why the others are wrong: (A) This is P(Z ≤ 1). The event Z² ≤ 1 means −1 ≤ Z ≤ 1. (C) Assumes the square is below 1 half of the time. (D) This is P(Z² > 1), the opposite event.",
      "difficulty": "medium",
      "source": "new-W04"
    },
    {
      "question": "X is a standard normal random variable, and Xₙ = (−1)ⁿ X for n = 1, 2, 3, …. Which statement is correct?",
      "options": [
        "Xₙ converges to X in probability, since every Xₙ has the same N(0, 1) distribution as X",
        "Xₙ converges in distribution to N(0, 1), but does not converge in probability",
        "Xₙ converges almost surely to 0, since the signs average out",
        "Xₙ does not converge in distribution to N(0, 1), since the sign keeps changing"
      ],
      "answer": 1,
      "explanation": "Answer (B). By symmetry, −X is also N(0, 1), so every Xₙ has exactly the N(0, 1) distribution and Xₙ → N(0, 1) in distribution. But |Xₙ₊₁ − Xₙ| = 2|X|, and P(2|X| > 1) ≈ 0.617 for every n, so the sequence is not Cauchy in probability and cannot converge in probability. Why the others are wrong: (A) Having the same distribution does not make the variables close. For odd n, Xₙ = −X, which is far from X unless X is near 0. (C) Xₙ itself does not average anything. It flips between X and −X forever, so it does not settle at 0. (D) Each Xₙ is N(0, 1) by symmetry, so the distributions are all identical and trivially converge.",
      "difficulty": "hard",
      "source": "new-M10"
    },
    {
      "question": "X₁, X₂, … are independent, with P(Xₙ = 1) = 1/n and P(Xₙ = 0) = 1 − 1/n. Which statement is correct?",
      "options": [
        "Xₙ → 0 almost surely, because P(Xₙ = 1) → 0",
        "Xₙ → 0 in probability, but not almost surely",
        "Xₙ does not converge to 0 even in probability",
        "Xₙ → 0 almost surely only if the Xₙ are dependent"
      ],
      "answer": 1,
      "explanation": "Answer (B). P(|Xₙ| > ε) = 1/n → 0, so Xₙ → 0 in probability. But Σ P(Xₙ = 1) = Σ 1/n diverges and the Xₙ are independent, so by the second Borel–Cantelli lemma Xₙ = 1 infinitely often with probability 1. So Xₙ does not converge to 0 almost surely. Why the others are wrong: (A) Σ 1/n diverges, so by the second Borel–Cantelli lemma Xₙ = 1 infinitely often with probability 1. (C) P(|Xₙ| > ε) = 1/n → 0, which is exactly convergence in probability. (D) Independence is what makes the second Borel–Cantelli lemma apply, giving failure of almost sure convergence.",
      "difficulty": "hard",
      "source": "new-V21"
    },
    {
      "question": "Xₙ = n with probability 1/n and Xₙ = 0 otherwise. Which statement is correct?",
      "options": [
        "Xₙ → 0 in probability, but E[Xₙ] = 1 for every n",
        "Xₙ → 0 in probability, so E[Xₙ] = 0 for large n",
        "Xₙ does not converge in probability, since E[Xₙ] = 1",
        "E[Xₙ] = n, so Xₙ grows without bound"
      ],
      "answer": 0,
      "explanation": "Answer (A). P(|Xₙ| > ε) ≤ 1/n → 0, so Xₙ → 0 in probability. But E[Xₙ] = n · (1/n) = 1 for every n, so the expectations do not tend to 0. The tiny probability of a huge value keeps the mean at 1. Why the others are wrong: (B) Convergence in probability does not give convergence of expectations. Here E[Xₙ] = n × (1/n) = 1 for all n. (C) P(Xₙ ≠ 0) = 1/n → 0, so Xₙ → 0 in probability, whatever the expectation does. (D) The value n occurs with probability 1/n. The mean is n × (1/n) = 1, and the variable is 0 with probability 1 − 1/n.",
      "difficulty": "hard",
      "source": "new-V22"
    },
    {
      "question": "For 100 IID observations with population mean 4 and standard deviation 2, the sample mean X̄ is approximately normal with mean 4 and variance 0.04. Using the delta method, what is the approximate variance of √X̄?",
      "options": [
        "0.0400",
        "0.0100",
        "0.0025",
        "0.0006"
      ],
      "answer": 2,
      "explanation": "For IID observations with finite variance, Var(X̄)=4/100=0.04 and the CLT gives the approximate normal law stated. The delta method gives Var(g(X̄))≈g′(μ)²Var(X̄). For g(x)=√x, g′(4)=1/(2√4)=1/4, so the variance is (1/4)²×0.04=0.0025. Why the other options are wrong: (A) leaves the variance unchanged instead of applying the derivative factor. (B) multiplies by the derivative rather than its square. (D) uses an incorrect derivative or scaling factor.",
      "difficulty": "hard",
      "source": "new-W02"
    },
    {
      "question": "X₁, X₂, … are independent and uniform on (0, 1). As n grows, the geometric mean (X₁X₂⋯Xₙ)^(1/n) converges to a constant. What is it?",
      "options": [
        "0.368",
        "0.500",
        "0.135",
        "0.250"
      ],
      "answer": 0,
      "explanation": "Answer (A). ln of the geometric mean is the average of ln Xᵢ, which tends to E[ln X] = ∫₀¹ ln x dx = −1. So the geometric mean tends to e⁻¹ ≈ 0.368. Why the others are wrong: (B) This is E[X], the limit of the ARITHMETIC mean. For the geometric mean the law of large numbers applies to ln X. (C) This is e⁻². E[ln X] = −1, not −2. (D) This is (1/2)², which has no basis in the logarithm.",
      "difficulty": "hard",
      "source": "new-W03"
    },
    {
      "question": "The sample median of n = 100 independent standard normal observations has approximate standard deviation √(π/2)/√n. What is its approximate value, and how does it compare with the sample mean’s 0.1?",
      "options": [
        "0.1253",
        "0.1000",
        "0.0798",
        "0.2000"
      ],
      "answer": 0,
      "explanation": "Answer (A). For normal data the sample median has asymptotic variance (π/2)/n, so its standard deviation is √(π/2)/√100 ≈ 1.2533/10 ≈ 0.125. It is about 25% larger than the sample mean’s 0.1. Why the others are wrong: (B) This is the standard deviation of the sample mean. For normal data the median is less efficient (larger spread). (C) Divides by √(π/2) instead of multiplying. The median is LESS precise than the mean for normal data, so its spread is larger. (D) Doubles the mean’s spread. The factor is √(π/2) ≈ 1.25, not 2.",
      "difficulty": "hard",
      "source": "new-W05"
    },
    {
      "question": "Let X₁,X₂,… be IID with mean 0 and variance 1, and let φ be their common characteristic function. What is the limit of the characteristic function of (X₁+···+Xₙ)/√n?",
      "options": [
        "e^(−t²)",
        "e^(−t²/2)",
        "(1−t²/2)ⁿ",
        "φ(t)"
      ],
      "answer": 1,
      "difficulty": "hard",
      "source": "new-CLT-CF-01",
      "explanation": "Finite variance gives φ(u)=1−u²/2+o(u²) near zero. Independence gives [φ(t/√n)]ⁿ=[1−t²/(2n)+o(1/n)]ⁿ→e^(−t²/2), the standard-normal characteristic function. Lévy's continuity theorem then yields the CLT. Why the other options are wrong: (A) This is the characteristic function of a normal law with variance 2, not 1. (C) This expression does not take the correct small-argument limit; the limit is the exponential shown in (B). (D) It omits the n-fold product and the rescaling t/√n."
    }
  ],
  "branching-processes": [
    {
      "question": "For G(s)=1/4+3s²/4, the extinction probability is",
      "options": [
        "1",
        "1/3",
        "1/2",
        "3/4"
      ],
      "answer": 1,
      "explanation": "Answer (B). The fixed-point roots are 1 and 1/3; choose the smallest root. Why the others are wrong: (A) 1 is also a root, but not the smallest. The mean number of children is 3/2 > 1, so extinction is not certain. (C) 1/2 does not satisfy s = 1/4 + 3s²/4 (it gives 7/16). (D) 3/4 does not satisfy the equation (it gives 1/4 + 27/64).",
      "difficulty": "medium",
      "source": "legacy-457"
    },
    {
      "question": "In a branching process each individual has on average 0.8 children. Starting from a single individual, what is the expected total number of individuals that ever live (counting the first one)?",
      "options": [
        "5",
        "9/5",
        "4",
        "10"
      ],
      "answer": 0,
      "explanation": "Answer (A). Generation k has expected size 0.8^k, with generation 0 being the single starting individual. The total is 1 + 0.8 + 0.8² + … = 1/(1 − 0.8) = 5. Why the others are wrong: (B) Counts only the first individual and the first generation of children (1 + 0.8) and stops. (C) Adds up generations 1, 2, 3, … (0.8 + 0.64 + …) and forgets the first individual. (D) Doubles the correct sum, for example by counting each individual once as a parent and once as a child.",
      "difficulty": "medium",
      "source": "new-K09"
    },
    {
      "question": "In a branching process every individual has on average 0.5 children. Starting from 3 individuals, what is the expected total number of individuals that ever live (including the original 3)?",
      "options": [
        "1.5",
        "3.0",
        "6.0",
        "4.5"
      ],
      "answer": 2,
      "explanation": "Answer (C). Each ancestor contributes 1 + 0.5 + 0.5² + … = 1/(1 − 0.5) = 2 individuals in expectation. For 3 ancestors: 3 × 2 = 6. Why the others are wrong: (A) This is the expected number of children of the original 3 (3 × 0.5). Later generations also contribute. (B) This is the expected number of descendants, 6 − 3. The original 3 individuals count too. (D) Adds the original 3 and their children (3 + 1.5) and stops. Grandchildren and later generations also count.",
      "difficulty": "medium",
      "source": "new-J03"
    },
    {
      "question": "Each individual has 0 or 2 children with probability 1/2 each. Starting from one individual, what is the probability that the family line eventually dies out?",
      "options": [
        "1.000",
        "0.500",
        "0.625",
        "0.000"
      ],
      "answer": 0,
      "explanation": "Answer (A). The mean number of children is 1, the critical case. The extinction probability solves q = 1/2 + q²/2, i.e. (q − 1)² = 0, so q = 1. Extinction is certain, though the expected time to extinction is infinite. Why the others are wrong: (B) This is the chance that the first individual has no children. The line can die out later too. (C) This is the probability of extinction BY generation 2 (1/2 + 1/8). The line can still die out later, and eventually does. (D) Takes the line to survive forever. The mean number of children is exactly 1 (critical), which still gives certain extinction.",
      "difficulty": "medium",
      "source": "new-R07"
    },
    {
      "question": "In a branching process each individual independently has 0, 1 or 2 children with probabilities 1/4, 1/4 and 1/2, and the process starts with one individual. What is the probability that the family line eventually dies out?",
      "options": [
        "1/4",
        "3/4",
        "1/2",
        "1"
      ],
      "answer": 2,
      "explanation": "Answer (C). The extinction probability q is the smallest root in [0, 1] of q = 1/4 + q/4 + q²/2, i.e. 2q² − 3q + 1 = 0, so q = 1/2 or q = 1. The mean 1.25 is above 1, so q = 1/2. Why the others are wrong: (A) This is the chance the first individual has no children. The line can also die out later. (B) This is the chance the first individual has at least one child, which is the opposite of what is asked. (D) Assumes every line dies out. That is true only if the mean number of children is at most 1. Here the mean is 1.25.",
      "difficulty": "hard",
      "source": "new-K08"
    },
    {
      "question": "Use the same branching process as before (0, 1 or 2 children with probabilities 1/4, 1/4, 1/2, starting from one individual). What is the probability that the line has died out by generation 2, meaning generation 2 is empty?",
      "options": [
        "1/4",
        "5/16",
        "11/32",
        "1/2"
      ],
      "answer": 2,
      "explanation": "Answer (C). Generation 2 is empty if: no children (1/4), or one child who has none (1/4 × 1/4 = 1/16), or two children who both have none (1/2 × 1/16 = 1/32). Total: 1/4 + 1/16 + 1/32 = 11/32. Why the others are wrong: (A) This is the chance that generation 1 is empty. Generation 2 can be empty in other ways. (B) Counts the no-child case (1/4) and the one-child-who-dies case (1/16) but forgets that two children can both die out too (1/2 × 1/16). (D) This is the probability of eventual extinction, which is larger than the probability of extinction by generation 2.",
      "difficulty": "hard",
      "source": "new-K10"
    },
    {
      "question": "In a branching process each individual has a Poisson number of children with mean 1.5, independently, and the process starts with one individual. What is the probability that the family line eventually dies out?",
      "options": [
        "0.667",
        "0.223",
        "0.500",
        "0.417"
      ],
      "answer": 3,
      "explanation": "Answer (D). The extinction probability q is the smallest root in [0, 1] of q = G(q) = e^(1.5(q − 1)). Iterating from q = 0 converges to q ≈ 0.417. Because the mean 1.5 is above 1, extinction is not certain. Why the others are wrong: (A) Takes 1/m. That is not the extinction probability, which solves q = e^(1.5(q − 1)). (B) This is e^(−1.5), the chance the first individual has no children. The line can also die out later. (C) A round guess with no calculation behind it.",
      "difficulty": "hard",
      "source": "new-J01"
    },
    {
      "question": "Each individual in a branching process has either 0 children (probability 0.2) or 3 children (probability 0.8), independently. Starting from one individual, what is the probability that the line eventually dies out?",
      "options": [
        "0.207",
        "0.200",
        "0.800",
        "1.000"
      ],
      "answer": 0,
      "explanation": "Answer (A). q solves q = 0.2 + 0.8q³, i.e. 0.8q³ − q + 0.2 = 0. Since q = 1 is always a root, factor out (q − 1): 0.8q² + 0.8q − 0.2 = 0, so q = (−0.8 + √1.28)/1.6 ≈ 0.207. Why the others are wrong: (B) This is the chance that the first individual has no children. (C) This is the chance of having 3 children, not of extinction. (D) Assumes extinction is certain. The mean number of children is 2.4, which is above 1, so survival has positive probability.",
      "difficulty": "hard",
      "source": "new-J02"
    }
  ],
  "markov": [
    {
      "question": "A Markov chain has two states with transition probabilities P(1→1) = 0.9, P(1→2) = 0.1, P(2→1) = 0.5, P(2→2) = 0.5. Starting in state 1, what is the expected number of steps until the chain first returns to state 1?",
      "options": [
        "0.83",
        "2.00",
        "10.00",
        "1.20"
      ],
      "answer": 3,
      "explanation": "Answer (D). Stationary distribution: π(1)·0.1 = π(2)·0.5, so π(1) = 5/6. The expected return time is 1/π(1) = 6/5 = 1.2. Direct check: with probability 0.9 the chain returns in 1 step; with probability 0.1 it goes to state 2, which takes 1/0.5 = 2 more steps on average, so E = 1 + 0.1 × 2 = 1.2. Why the others are wrong: (A) This is the long-run fraction of time in state 1, π(1) = 5/6. The expected return time is its reciprocal. (B) This is the expected time to reach state 1 starting from state 2. (C) This is the expected time until the chain first LEAVES state 1. Most steps simply return at once.",
      "difficulty": "medium",
      "source": "new-M11"
    },
    {
      "question": "A Markov chain on states 1, 2, 3 has transition probabilities: from 1: to 1 with 0.5, to 2 with 0.5; from 2: to 1 with 0.25, to 2 with 0.5, to 3 with 0.25; from 3: to 2 with 0.5, to 3 with 0.5. In the long run, what fraction of time is spent in state 2?",
      "options": [
        "0.50",
        "0.33",
        "0.25",
        "0.75"
      ],
      "answer": 0,
      "explanation": "Answer (A). Balance flows between states 1 and 2: π₁ · 0.5 = π₂ · 0.25, so π₂ = 2π₁. By symmetry π₃ = π₁. With π₁ + π₂ + π₃ = 1: π₁ = 1/4, π₂ = 1/2, π₃ = 1/4. Why the others are wrong: (B) Assumes the three states are equally likely. The chain visits state 2 more often than the others. (C) This is the long-run fraction for state 1 (or state 3), not for state 2. (D) Adds P(2→1) + P(2→2) = 0.75. Transition probabilities from state 2 are not long-run time fractions.",
      "difficulty": "medium",
      "source": "new-J04"
    },
    {
      "question": "A two-state chain has P(1→1) = 0.7, P(1→2) = 0.3, P(2→1) = 0.6 and P(2→2) = 0.4. Starting in state 1, what is the probability of being in state 1 after exactly two steps?",
      "options": [
        "0.49",
        "0.67",
        "0.60",
        "0.70"
      ],
      "answer": 1,
      "explanation": "Answer (B). Two paths lead back to state 1: 1→1→1 with probability 0.7 × 0.7 = 0.49, and 1→2→1 with probability 0.3 × 0.6 = 0.18. Total: 0.67. Why the others are wrong: (A) This is 0.7², the chance of staying in state 1 both times. The chain can also leave and come back. (C) This is P(2→1), the return probability, without the first step. (D) This is the one-step probability P(1→1).",
      "difficulty": "medium",
      "source": "new-J06"
    },
    {
      "question": "A walker is on a circle of 4 points. At each step it moves to one of its two neighbours with probability 1/2 each. Starting at point 0, what is the probability that it is back at point 0 after exactly 2 steps?",
      "options": [
        "1/2",
        "1/4",
        "0",
        "1/3"
      ],
      "answer": 0,
      "explanation": "Answer (A). Two paths return to 0 in two steps: 0 → 1 → 0 and 0 → 3 → 0, each with probability (1/2)(1/2) = 1/4. So P = 1/2. (The only other possible endpoint is point 2, with the remaining probability 1/2.) Why the others are wrong: (B) This is the probability of one particular path (for example 0 → 1 → 0). There are two such paths: via 1 and via 3. (C) Assumes the walker cannot return in two steps. It can step to a neighbour and straight back. (D) Treats the three other points as equally likely endpoints. Point 2 is reached in two steps with probability 1/2 as well.",
      "difficulty": "medium",
      "source": "new-V33"
    },
    {
      "question": "A fair ±1 random walk starts at 2 and stops when it hits 0 or 4. What is the expected number of steps until it stops?",
      "options": [
        "2",
        "8",
        "6",
        "4"
      ],
      "answer": 3,
      "explanation": "Answer (D). For a fair walk started at i between absorbing barriers 0 and N, the expected duration is i(N − i) = 2 × 2 = 4. Why the others are wrong: (A) This is the distance to either barrier. A random walk takes longer than a straight run. (B) Takes 2 × 4. The formula is (distance to one barrier) × (distance to the other) = 2 × 2. (C) Adds the conditional expected durations from the two possible first-step states instead of averaging them. By symmetry each neighbouring state has expected remaining duration 3, so their conditional expectations must be averaged, not summed.",
      "difficulty": "medium",
      "source": "new-R26"
    },
    {
      "question": "A chain on states 1, 2, 3 has stationary distribution π = (0.2, 0.3, 0.5) and is reversible. If P(1→2) = 0.3, what is P(2→1)?",
      "options": [
        "0.30",
        "0.20",
        "0.45",
        "0.50"
      ],
      "answer": 1,
      "explanation": "Answer (B). Detailed balance: π(1)P(1→2) = π(2)P(2→1). So P(2→1) = (0.2 × 0.3)/0.3 = 0.2. Why the others are wrong: (A) Uses the same probability in both directions. That holds only if π(1) = π(2). (C) Uses π(2)/π(1) × 0.3 = 0.45, with the ratio inverted. (D) This is π(3), unrelated to this transition.",
      "difficulty": "medium",
      "source": "new-R27"
    },
    {
      "question": "A walker moves on a star graph: one centre vertex joined to 4 leaves. At each step it moves to a uniformly chosen neighbour. In the long run, what fraction of the time is it at the centre?",
      "options": [
        "1/5",
        "1/2",
        "1/4",
        "4/5"
      ],
      "answer": 1,
      "explanation": "Answer (B). For a random walk on a graph, the stationary probability of a vertex is its degree divided by the sum of all degrees. The centre has degree 4, each leaf has degree 1 (sum 8), so π(centre) = 4/8 = 1/2. (The walker alternates centre, leaf, centre, leaf, …) Why the others are wrong: (A) Takes 1/5, as if all five vertices were equally likely. The centre has degree 4 and each leaf degree 1. (C) This is the probability of one particular leaf given a visit to the centre, not the centre’s long-run share. (D) Takes 4/5, the fraction of vertices that are leaves.",
      "difficulty": "medium",
      "source": "new-R28"
    },
    {
      "question": "A Markov chain has states 1, 2 and 3, and state 3 is absorbing. From state 1 it moves to 1 or 2 with probability 0.5 each. From state 2 it moves to 1 with probability 0.25 and to state 3 with probability 0.75. Starting in state 1, what is the expected number of steps until absorption?",
      "options": [
        "1.5",
        "2.0",
        "4.0",
        "8.0"
      ],
      "answer": 2,
      "explanation": "Answer (C). Let Eᵢ be the expected steps from state i. E₁ = 1 + 0.5E₁ + 0.5E₂ and E₂ = 1 + 0.25E₁. Substituting: E₁ = 1 + 0.5E₁ + 0.5 + 0.125E₁, so 0.375E₁ = 1.5 and E₁ = 4. (Then E₂ = 2.) Why the others are wrong: (A) Solves E₁ = 1 + 0.5E₂ with E₂ = 1, ignoring the chance of returning to state 1. (B) This is the expected time from state 2, not from state 1. (D) Doubles the correct value.",
      "difficulty": "hard",
      "source": "new-J05"
    },
    {
      "question": "A chain on states 0, 1, 2 moves from 0 to 1 with probability 1, from 2 to 1 with probability 1, and from 1 to 0 or 2 with probability 1/2 each. Starting at state 0, what is the expected number of steps until the chain first returns to state 0?",
      "options": [
        "3",
        "4",
        "2",
        "1"
      ],
      "answer": 1,
      "explanation": "Answer (B). The stationary distribution is π = (1/4, 1/2, 1/4), so the expected return time to state 0 is 1/π₀ = 4. Direct check: from 0 you go to 1 (1 step). From 1 you reach 0 with probability 1/2, or go to 2, then back to 1 (2 more steps): the expected time to hit 0 from 1 is 1/(1/2) × 2 − 1 = 3. So E = 1 + 3 = 4. Why the others are wrong: (A) Takes the number of states as the return time. The chain visits state 0 only a quarter of the time. (C) Assumes the chain returns to 0 every second step. It returns to 0 only half of the times it is in state 1. (D) Assumes an immediate return. The chain must first go to state 1.",
      "difficulty": "hard",
      "source": "new-V34"
    }
  ],
  "markov-chain-analysis": [
    {
      "question": "For P=[[0.8,0.2],[0.3,0.7]], a stationary distribution is",
      "options": [
        "(0.5,0.5)",
        "(0.8,0.2)",
        "(0.6,0.4)",
        "(0.3,0.7)"
      ],
      "answer": 2,
      "explanation": "Answer (C). Balance flow gives 0.2π₁=0.3π₂, so π₁:π₂=3:2 and π=(0.6,0.4). A row of P is not generally the stationary distribution. Why the others are wrong: (A) (0.5, 0.5) gives flows 0.5·0.2 = 0.10 and 0.5·0.3 = 0.15, which do not balance. (B) A row of P is not generally stationary. For (0.8, 0.2) the flows 0.16 and 0.06 do not balance. (D) For (0.3, 0.7) the flows 0.06 and 0.21 do not balance.",
      "difficulty": "medium",
      "source": "legacy-451"
    },
    {
      "question": "Each day is rainy (R) or sunny (S). After a rainy day, the next day is rainy with probability 0.7. After a sunny day, the next day is rainy with probability 0.2. In the long run, what fraction of days are rainy?",
      "options": [
        "0.40",
        "0.20",
        "0.50",
        "0.70"
      ],
      "answer": 0,
      "explanation": "Answer (A). In the long run the flow R→S equals the flow S→R: π(R)·0.3 = π(S)·0.2. With π(R) + π(S) = 1 this gives π(R) = 0.2/(0.3 + 0.2) = 0.4. Why the others are wrong: (B) This is P(rain tomorrow | sun today), one transition probability, not the long-run fraction. (C) Assumes two states means 50-50. (D) This is P(rain tomorrow | rain today). Rain is sticky, but sunny days also happen.",
      "difficulty": "medium",
      "source": "new-N21"
    },
    {
      "question": "A fair coin is tossed repeatedly. Let T(HH) be the number of tosses until the pattern HH first appears, and T(HT) the number until HT first appears. Which statement is correct?",
      "options": [
        "E[T(HH)] = E[T(HT)] = 4, since each pattern has probability 1/4 on any pair of tosses",
        "E[T(HH)] = 6 and E[T(HT)] = 4",
        "E[T(HH)] = 4 and E[T(HT)] = 6",
        "E[T(HH)] = 8 and E[T(HT)] = 4"
      ],
      "answer": 1,
      "explanation": "Answer (B). Let a be the expected remaining tosses from scratch and b the expected remaining tosses just after an H. For HH: a = 1 + b/2 + a/2 and b = 1 + 0 + a/2, giving a = 6. For HT: a = 1 + b/2 + a/2 and b = 1 + 0 + b/2 (an extra H keeps you one step from success), so b = 2 and a = 4. After H, a miss at HH sends you all the way back to the start. A miss at HT leaves you still holding an H. Why the others are wrong: (A) Equal chance per window does not mean equal waiting time. HH can overlap with itself in a way that delays it. (C) The overlap effect is reversed: it is HH, not HT, that is slower. (D) 8 = 2³ comes from a half-remembered formula. The first-step equations give 6 for HH.",
      "difficulty": "hard",
      "source": "new-P04"
    },
    {
      "question": "A fair coin is tossed repeatedly. What is the expected number of tosses until three heads in a row first appear?",
      "options": [
        "6",
        "14",
        "8",
        "16"
      ],
      "answer": 1,
      "explanation": "Answer (B). Let E(k) be the expected remaining tosses when the current run of heads has length k. E(0) = 1 + E(1)/2 + E(0)/2; E(1) = 1 + E(2)/2 + E(0)/2; E(2) = 1 + 0 + E(0)/2. Solving gives E(0) = 14. Shortcut: 2 + 4 + 8 = 14. Why the others are wrong: (A) Assumes each head takes 2 tosses and the three heads are independent jobs (3 × 2). A tail wipes out the run so far. (C) Uses 1/p³ = 8, which is the expected wait for a specific block of 3 only if blocks were tossed separately. Overlapping windows change the count. (D) Half-remembered 2ⁿ⁺¹. The correct pattern is 2ⁿ⁺¹ − 2.",
      "difficulty": "hard",
      "source": "new-P13"
    },
    {
      "question": "A fair coin is tossed repeatedly. Which of these patterns has the longest expected waiting time until it first appears?",
      "options": [
        "HHT",
        "HTH",
        "HHH",
        "THT"
      ],
      "answer": 2,
      "explanation": "Answer (C). Exact expected waits: HHH = 14, HTH = THT = 10, HHT = 8. Every pattern has probability 1/8 in any window, but patterns that overlap themselves (HHH overlaps itself by two tosses) arrive in clumps, so the FIRST arrival takes longer. HHH clumps the most. Why the others are wrong: (A) HHT actually has the shortest wait (8). After HH, a miss (another H) keeps you in HH, so only a T is needed. (B) HTH waits 10 on average. It overlaps itself by one toss, which is less clumping than HHH. (D) THT waits 10 on average, the same as HTH. It overlaps itself by one toss, which is less clumping than HHH.",
      "difficulty": "hard",
      "source": "new-N17"
    },
    {
      "question": "A fair die is rolled repeatedly until two consecutive rolls show the same face. What is the expected number of rolls?",
      "options": [
        "6",
        "12",
        "42",
        "7"
      ],
      "answer": 3,
      "explanation": "Answer (D). After the first roll, each new roll matches the previous roll with probability 1/6, whatever the previous face was. So the number of further rolls is geometric with mean 6. Adding the first roll gives 7. Why the others are wrong: (A) Forgets the first roll, which cannot match anything before it. (B) Takes 1/p = 6 and doubles it, as if the same face had to be rolled twice from scratch. (C) This is the expected wait for two consecutive sixes (6 + 36). Here any repeated face counts, so it is much faster.",
      "difficulty": "hard",
      "source": "new-N19"
    },
    {
      "question": "A walker sits on one of 8 equally spaced points on a circle and each step moves to a neighbouring point, clockwise or counter-clockwise with probability 1/2. Starting at point 0, what is the expected number of steps to reach the opposite point 4?",
      "options": [
        "16",
        "4",
        "8",
        "32"
      ],
      "answer": 0,
      "explanation": "Answer (A). Cut the circle at the target point and unroll it into a line of length 8 with the target at both ends. The start is in the middle, 4 steps from each end. A fair walk started at distance a from one absorbing end and b from the other lasts a × b steps on average, so E = 4 × 4 = 16. Why the others are wrong: (B) This is the distance to the target. A random walk wanders and takes far longer than a straight run. (C) Takes the number of points as the step count. (D) Doubles the correct value, counting the clockwise and counter-clockwise routes separately.",
      "difficulty": "hard",
      "source": "new-N20"
    },
    {
      "question": "A frog starts on stone 0 and repeatedly jumps forward 1 or 2 stones, each with probability 1/2. What is the probability that it lands on stone 4 at some point?",
      "options": [
        "1/2",
        "11/16",
        "5/8",
        "2/3"
      ],
      "answer": 1,
      "explanation": "Answer (B). Let p(n) be the probability of landing on stone n. To land on n you must arrive from n−1 (then jump 1) or from n−2 (then jump 2), so p(n) = (p(n−1) + p(n−2))/2, with p(0) = 1 and p(−1) = 0. This gives p(1) = 1/2, p(2) = 3/4, p(3) = 5/8, p(4) = 11/16. Why the others are wrong: (A) Assumes each stone is visited with probability 1/2, independently. (C) This is the probability of landing on stone 3. The recursion has been stopped one step early. (D) This is the long-run limit of the landing probability (1 over the mean jump 3/2). For stone 4 the exact value is slightly higher.",
      "difficulty": "hard",
      "source": "new-N22"
    },
    {
      "question": "A walker moves on the graph with vertices 1 to 5 and edges 1–2, 1–3, 1–4, 2–3, 3–4, 4–5. At each step it moves to a uniformly chosen neighbour of its current vertex. Starting at vertex 1, what is the expected number of steps until it first returns to vertex 1?",
      "options": [
        "3",
        "2",
        "4",
        "6"
      ],
      "answer": 2,
      "explanation": "Answer (C). For a random walk on a connected graph the long-run fraction of time at a vertex is its degree divided by the sum of all degrees. Degrees are 3, 2, 3, 3, 1 (sum 12), so π(1) = 3/12 = 1/4. The expected return time is 1/π(1) = 4. Why the others are wrong: (A) This is the degree of vertex 1, the number of neighbours. It is not the return time. (B) Uses (number of edges)/(degree) = 6/3. The formula needs twice the number of edges. (D) This is the number of edges in the graph.",
      "difficulty": "hard",
      "source": "new-K25"
    },
    {
      "question": "A fair coin is tossed until either HHT or HTH appears. What is the probability that HHT appears first?",
      "options": [
        "1/3",
        "1/2",
        "2/3",
        "5/9"
      ],
      "answer": 2,
      "explanation": "Answer (C). Track the last tosses. From HH the next T completes HHT, so once HH shows up HHT wins for sure. From HT a head gives HTH (HTH wins) and a tail sends you back to start. With w = P(HHT wins) from the start: w(H) = 1/2·1 + 1/2·w(HT), w(HT) = 1/2·0 + 1/2·w, and w(H) = w. So w = 1/2 + w/4, giving w = 2/3. Why the others are wrong: (A) This is the probability that HTH comes first. (B) Each pattern has chance 1/8 in any window of 3 tosses, but they differ in how they overlap with the tosses before them. (D) Odds taken as inverse to the expected waiting times (8 for HHT, 10 for HTH). Waiting time and winning a race are different questions.",
      "difficulty": "hard",
      "source": "new-P08"
    },
    {
      "question": "Alice picks the pattern HHH and Bob picks THH. A fair coin is tossed until one of the two patterns appears. What is the probability that Bob’s pattern appears first?",
      "options": [
        "7/8",
        "1/8",
        "1/2",
        "7/11"
      ],
      "answer": 0,
      "explanation": "Answer (A). HHH can only win if the very first three tosses are HHH, probability 1/8. Otherwise a T appears before three heads in a row, and from that T onward the next HH completes THH before a third H can finish HHH. So Bob wins with probability 7/8. Why the others are wrong: (B) This is the probability that Alice’s pattern HHH comes first. (C) Both patterns have probability 1/8 in a window of three tosses, but their overlap with earlier tosses is very different. (D) Takes the odds as inverse to the expected waiting times (14 for HHH, 8 for THH). Waiting time and winning a race are different questions.",
      "difficulty": "hard",
      "source": "new-N18"
    }
  ],
  "poisson-processes": [
    {
      "question": "Customers arrive as a Poisson process at rate 4 per hour. What is the probability that no customer arrives in a given 15-minute period?",
      "options": [
        "0.018",
        "0.368",
        "0.779",
        "0.632"
      ],
      "answer": 1,
      "explanation": "Answer (B). The number of arrivals in 15 minutes is Poisson with mean 4 × 0.25 = 1. P(no arrivals) = e⁻¹ ≈ 0.368. Why the others are wrong: (A) This is e^(−4), the chance of no arrivals in a whole hour. 15 minutes is a quarter of an hour. (C) Uses e^(−0.25), the length of the period in hours, without multiplying by the rate 4. (D) This is the probability that at least one customer arrives.",
      "difficulty": "medium",
      "source": "new-J07"
    },
    {
      "question": "Two independent Poisson processes A and B have rates 2 and 3 per hour. What is the probability that A has no arrivals and B has at least one arrival in a given hour?",
      "options": [
        "0.129",
        "0.007",
        "0.135",
        "0.950"
      ],
      "answer": 0,
      "explanation": "Answer (A). The two counts are independent. P(A = 0) = e⁻² and P(B ≥ 1) = 1 − e⁻³. The product is 0.1353 × 0.9502 ≈ 0.129. Why the others are wrong: (B) This is the probability that neither process has any arrival. (C) This is P(A has no arrivals) alone. B must also have at least one. (D) This is P(B has at least one arrival) alone. A must also have none.",
      "difficulty": "medium",
      "source": "new-J08"
    },
    {
      "question": "Customers arrive as a Poisson process. Exactly one customer arrives during the 3-hour period [0, 3]. What is the probability that this customer arrived in the first 2 hours?",
      "options": [
        "1/3",
        "1/2",
        "2/3",
        "4/9"
      ],
      "answer": 2,
      "explanation": "Answer (C). Given exactly one arrival in [0, 3], its time is uniform on [0, 3]. So P(arrival ≤ 2) = 2/3, whatever the arrival rate was. Why the others are wrong: (A) This is the chance that the arrival was in the LAST hour. (B) Splits the 3 hours as if there were only two equally likely halves. (D) Squares the correct value. Only one arrival time has to be located.",
      "difficulty": "medium",
      "source": "new-J09"
    },
    {
      "question": "Customers arrive as a Poisson process with rate 2 per minute. What is the probability of at least 3 arrivals in one minute?",
      "options": [
        "0.180",
        "0.677",
        "0.594",
        "0.323"
      ],
      "answer": 3,
      "explanation": "Answer (D). The count is Poisson(2). P(N ≤ 2) = e⁻²(1 + 2 + 2) = 5e⁻² ≈ 0.6767. So P(N ≥ 3) ≈ 0.323. Why the others are wrong: (A) This is P(exactly 3 arrivals). At least 3 also includes 4, 5, … (B) This is P(at most 2 arrivals), the opposite event. (C) This is P(at least 2). The cutoff is one too low.",
      "difficulty": "medium",
      "source": "new-R38"
    },
    {
      "question": "Independent Poisson processes have rates 2 and 3 per minute. Half the first process's events are retained independently; all second-process events are retained. What is the combined rate?",
      "options": [
        "3",
        "5",
        "4",
        "6"
      ],
      "answer": 2,
      "explanation": "Answer (C). Thinning the first process gives rate 2·1/2=1. Superimposing the untouched second process gives 1+3=4 per minute. Why the others are wrong: (A) 3 forgets the retained half of the first process (rate 1). (B) 5 would keep every event of the first process (2 + 3). (D) 6 = 2 × 3 multiplies the rates instead of superposing them.",
      "difficulty": "hard",
      "source": "legacy-461"
    },
    {
      "question": "Customers arrive as a Poisson process. You are told that exactly 5 customers arrived during the hour [0, 1]. What is the probability that exactly 2 of them arrived in the first half hour?",
      "options": [
        "5/32",
        "2/5",
        "1/2",
        "5/16"
      ],
      "answer": 3,
      "explanation": "Answer (D). Conditional on five arrivals in [0, 1], their unordered arrival times are IID Uniform(0, 1) (the ordered arrival times are their order statistics). So the number in the first half hour is Binomial(5, 1/2). P(exactly 2) = C(5,2)/2⁵ = 10/32 = 5/16. Why the others are wrong: (A) This is C(5,1)/32, the probability of exactly 1 arrival in the first half hour. (B) Reads 2 out of 5 as the probability. It is the observed fraction, not the probability of that split. (C) Assumes the split is equally likely to be 2 or not 2.",
      "difficulty": "hard",
      "source": "new-N33"
    },
    {
      "question": "Two independent Poisson processes A and B have rates 2 and 3 events per hour. Looking at the merged stream of events, what is the probability that the first three events are all from process A?",
      "options": [
        "0.125",
        "0.064",
        "0.400",
        "0.216"
      ],
      "answer": 1,
      "explanation": "Answer (B). By memorylessness, each new event in the merged process is from A with probability 2/(2 + 3) = 2/5, independently of the past. Three in a row: (2/5)³ = 8/125 = 0.064. Why the others are wrong: (A) Gives each event a 1/2 chance of being from A, as if the rates were equal. (C) This is the probability that only the FIRST event is from A. (D) This is the probability that the first three events are all from B.",
      "difficulty": "hard",
      "source": "new-K18"
    },
    {
      "question": "Buses arrive as a Poisson process at rate 2 per hour, so the average gap between buses is 1/2 hour. You arrive at a random moment long after the service started. What is the expected length (in hours) of the gap between buses that contains your arrival?",
      "options": [
        "0.50",
        "2.00",
        "1.00",
        "0.25"
      ],
      "answer": 2,
      "explanation": "Answer (C). Look forward and backward from your arrival. By memorylessness the wait until the next bus is exponential with mean 1/2 hour. Looking backward, the time since the last bus is also exponential with mean 1/2 hour. The gap containing you is the sum: 1/2 + 1/2 = 1 hour, twice the average gap. Long gaps are over-represented because you are more likely to arrive during one. Why the others are wrong: (A) This is the average gap between buses. Your arrival is more likely to land inside a long gap, so the gap you land in is longer than average. (B) Reads the rate 2 per hour as a length of 2 hours. (D) Halves the average gap (1/2 ÷ 2), reasoning that you arrive somewhere in the middle of a gap. Long gaps are more likely to be the one you land in, so the answer goes up, not down.",
      "difficulty": "hard",
      "source": "new-N32"
    }
  ],
  "random-walks": [
    {
      "question": "A fair walk starts at i=2 with boundaries 0 and 8. Its expected absorption time is",
      "options": [
        "6",
        "12",
        "8",
        "16"
      ],
      "answer": 1,
      "explanation": "Answer (B). mᵢ=i(N−i)=2(8−2)=12 steps. Why the others are wrong: (A) 6 = N − i is only the distance to the far barrier. (C) 8 = N is the distance between the barriers, not the expected time. (D) 16 = N²/4 is the value for a walk started in the middle. Here i = 2.",
      "difficulty": "medium",
      "source": "legacy-454"
    },
    {
      "question": "A fair ±1 random walk starts at 0. What is the probability that it reaches +2 before it reaches −1?",
      "options": [
        "2/3",
        "1/2",
        "1/6",
        "1/3"
      ],
      "answer": 3,
      "explanation": "Answer (D). For a fair walk, the probability of reaching the upper barrier first equals the distance to the lower barrier divided by the total width: 1/(1 + 2) = 1/3. Why the others are wrong: (A) This is the probability that it reaches −1 first. (B) Treats +2 and −1 as equally likely, although +2 is twice as far. (C) Takes 1/(2 + 1) and then halves it. The correct probability is 1/(2 + 1).",
      "difficulty": "medium",
      "source": "new-J10"
    },
    {
      "question": "A fair coin is tossed 10 times. After each toss let S be (heads so far) − (tails so far). What is the probability that S is never negative at any point during the 10 tosses (heads never fall behind tails)?",
      "options": [
        "63/256",
        "319/512",
        "1/2",
        "63/512"
      ],
      "answer": 0,
      "explanation": "Answer (A). Paths of length 2n that never go below zero number C(2n, n) (reflection principle). For n = 5 that is C(10,5) = 252 out of 2^10 = 1024, so the probability is 252/1024 = 63/256. Check with n = 1: HH and HT never dip below 0, TT and TH do, so 2 paths = C(2,1). Why the others are wrong: (B) This is P(S ≥ 0 after toss 10) only. It ignores whether the walk dipped below zero earlier. (C) Symmetry between heads and tails halves the endpoint, not the whole path. (D) Half of the right count: it treats reflection as removing half the paths, but the reflection principle removes exactly the paths that touch −1.",
      "difficulty": "hard",
      "source": "new-P05"
    },
    {
      "question": "In an election, candidate A receives 7 votes and candidate B receives 3 votes. The 10 ballots are counted in a uniformly random order. What is the probability that A is strictly ahead at every moment of the count?",
      "options": [
        "7/10",
        "2/5",
        "3/10",
        "4/7"
      ],
      "answer": 1,
      "explanation": "Answer (B). The ballot theorem says the probability that A is strictly ahead throughout is (a − b)/(a + b) = (7 − 3)/(7 + 3) = 2/5. Check by counting: of the C(10,3) = 120 orderings, 48 keep A strictly ahead at every stage, and 48/120 = 2/5. Why the others are wrong: (A) This is A’s share of the vote, the chance that a single random ballot is for A. (C) This is B’s share of the vote. (D) Uses (a − b)/a instead of (a − b)/(a + b).",
      "difficulty": "hard",
      "source": "new-N24"
    },
    {
      "question": "A fair ±1 random walk starts at 0. What is the probability that it returns to 0 at least once within the first 6 steps?",
      "options": [
        "5/16",
        "1/2",
        "11/16",
        "5/8"
      ],
      "answer": 2,
      "explanation": "Answer (C). A neat fact: the probability of NO return to 0 in the first 2n steps equals P(S_{2n} = 0) = C(2n, n)/4ⁿ. For n = 3 that is 20/64 = 5/16. So P(return within 6 steps) = 1 − 5/16 = 11/16. Why the others are wrong: (A) This is P(S₆ = 0), the chance of being at 0 at step 6. It is also the chance of NOT returning in 6 steps. (B) Assumes a coin-flip chance of ever coming back. (D) This is the probability of returning within 4 steps. Steps 5 and 6 add more chances.",
      "difficulty": "hard",
      "source": "new-N26"
    },
    {
      "question": "A random walk takes steps +1 with probability 0.4 and −1 with probability 0.6, starting at 0. What is the probability that it ever reaches +2?",
      "options": [
        "4/9",
        "4/25",
        "2/3",
        "1"
      ],
      "answer": 0,
      "explanation": "Answer (A). For a walk with up-probability p < 1/2, the probability of ever reaching +1 is p/q = 0.4/0.6 = 2/3. To reach +2 it must reach +1 and then climb one more level, each independently with probability 2/3, so (2/3)² = 4/9. Why the others are wrong: (B) Computes 0.4² as if two up-steps in a row were needed. The walk may dip and recover. (C) This is the probability of ever reaching +1. Reaching +2 requires it twice. (D) Assumes the walk eventually reaches every level, which is true only for a fair walk. A downward drift makes it escape downward with positive probability.",
      "difficulty": "hard",
      "source": "new-N27"
    },
    {
      "question": "A string is made by arranging 4 opening brackets “(” and 4 closing brackets “)” in a uniformly random order. What is the probability that the string is balanced, meaning that every prefix has at least as many “(” as “)”?",
      "options": [
        "1/70",
        "2/7",
        "1/2",
        "1/5"
      ],
      "answer": 3,
      "explanation": "Answer (D). The number of balanced strings with 4 pairs is the Catalan number C₄ = (1/5)·C(8, 4) = 14. There are C(8, 4) = 70 equally likely arrangements. So the probability is 14/70 = 1/5. Why the others are wrong: (A) This is the probability of one particular arrangement. Several arrangements are balanced. (B) This is the probability that the string starts with “(” and ends with “)”. Balanced strings must also stay non-negative in between. (C) Splits the strings evenly into “good” and “bad”. Most arrangements dip below zero at some point.",
      "difficulty": "hard",
      "source": "new-F02"
    },
    {
      "question": "A fair ±1 random walk starts at 0 and takes 10 steps. What is the probability that it reaches the level +4 at some time during the 10 steps?",
      "options": [
        "11/64",
        "29/128",
        "11/32",
        "7/64"
      ],
      "answer": 1,
      "explanation": "Answer (B). By the reflection principle P(max ≥ a) = P(S_n ≥ a) + P(S_n > a). Here P(S₁₀ ≥ 4) = (120+45+10+1)/1024 = 176/1024, and P(S₁₀ > 4) = P(S₁₀ ≥ 6) = 56/1024. Total = 232/1024 = 29/128. Why the others are wrong: (A) This is P(S₁₀ ≥ 4), which only looks at where the walk ends. A walk can touch 4 and fall back. (C) Doubles P(S₁₀ ≥ 4). The reflection principle doubles only the part with S₁₀ > 4, because paths ending exactly at 4 are not reflected. (D) Doubles only the strictly-above part, 2·P(S₁₀ > 4), and forgets to add the paths that end at exactly 4.",
      "difficulty": "hard",
      "source": "new-N25"
    }
  ],
  "reliability-hazards": [
    {
      "question": "A component has an exponential lifetime with mean 10 years, and it has already survived 5 years. What is its expected additional lifetime?",
      "options": [
        "5.0",
        "15.0",
        "10.0",
        "7.5"
      ],
      "answer": 2,
      "explanation": "Answer (C). The exponential distribution is memoryless: the remaining life of a surviving component has the same exponential distribution, with mean 10 years. Why the others are wrong: (A) Subtracts the age from the mean. An exponential lifetime has no memory, so ageing does not reduce the expected remaining life. (B) Adds the age to the mean. The remaining life does not depend on the age. (D) Averages 5 and 10 with no basis.",
      "difficulty": "easy",
      "source": "new-R41"
    },
    {
      "question": "A system needs all three of its independent components to work, and each works with probability 0.9. What is the probability that the system works?",
      "options": [
        "0.900",
        "0.999",
        "0.729",
        "0.271"
      ],
      "answer": 2,
      "explanation": "Answer (C). All three must work: 0.9 × 0.9 × 0.9 = 0.729. Why the others are wrong: (A) This is the reliability of one component. A series system is less reliable than its parts. (B) This is the reliability if only ONE component needed to work (1 − 0.1³). (D) This is the probability that the system FAILS.",
      "difficulty": "easy",
      "source": "new-R42"
    },
    {
      "question": "A component has hazard rate h(t) = 2t (per year) at age t years. What is the probability that it survives beyond 1 year?",
      "options": [
        "0.368",
        "0.135",
        "0.607",
        "0.632"
      ],
      "answer": 0,
      "explanation": "Answer (A). S(t) = exp(−∫₀ᵗ h(s) ds) = exp(−t²). At t = 1, S(1) = e⁻¹ ≈ 0.368. Why the others are wrong: (B) Uses the hazard at t = 1 (which is 2) as if it were a constant rate over the whole year. (C) Integrates 2t as t instead of t². The integral of 2t from 0 to 1 is 1. (D) This is P(T ≤ 1), the probability of failing within a year, not surviving.",
      "difficulty": "medium",
      "source": "new-K11"
    },
    {
      "question": "A machine needs two independent components to work. Their lifetimes are exponential with rates 1 and 2 per year. What is the expected lifetime of the machine (the time until the first component fails)?",
      "options": [
        "0.500",
        "1.000",
        "0.333",
        "1.500"
      ],
      "answer": 2,
      "explanation": "Answer (C). The first failure of independent exponentials is exponential with the rates added: 1 + 2 = 3 per year. Its mean is 1/3 year. Why the others are wrong: (A) This is the mean lifetime of the rate-2 component alone. The machine fails when EITHER component fails. (B) This is the mean lifetime of the rate-1 component alone. (D) This is the sum of the two means. The machine lasts only until the first failure.",
      "difficulty": "medium",
      "source": "new-J12"
    },
    {
      "question": "A system has two independent components in parallel (it works if at least one works). Each component’s lifetime is exponential with mean 1 year. What is the probability that the system is still working after 1 year?",
      "options": [
        "0.368",
        "0.400",
        "0.865",
        "0.600"
      ],
      "answer": 3,
      "explanation": "Answer (D). Each component has failed by time 1 with probability 1 − e⁻¹ ≈ 0.632. Both have failed with probability 0.632² ≈ 0.400. So the system works with probability 1 − 0.400 ≈ 0.600. Why the others are wrong: (A) This is the probability that ONE component survives a year. (B) This is the probability that BOTH components have failed, the opposite event. (C) Treats the pair as a single exponential with rate 2. A parallel system’s lifetime is not exponential.",
      "difficulty": "medium",
      "source": "new-V36"
    },
    {
      "question": "A system has two independent components in parallel, each with an exponential lifetime of rate 0.5 per year (mean 2 years). The system works while at least one component works. What is its expected lifetime?",
      "options": [
        "2.0",
        "3.0",
        "1.0",
        "4.0"
      ],
      "answer": 1,
      "explanation": "Answer (B). The first failure takes an exponential time with rate 0.5 + 0.5 = 1 (mean 1 year). After that, the survivor lasts a further 2 years on average (memoryless). Total: 1 + 2 = 3 years. Why the others are wrong: (A) This is the mean of one component. A parallel system lasts longer. (C) This is the expected time until the FIRST failure (rate 1). (D) This is the sum of the two means. The components run at the same time, not one after another.",
      "difficulty": "medium",
      "source": "new-R43"
    },
    {
      "question": "Half of a batch of bulbs have exponential lifetimes with mean 1 year and half have exponential lifetimes with mean 10 years. A randomly chosen bulb is still working after 5 years. What is the probability that it is a long-lived (mean 10 years) bulb?",
      "options": [
        "0.500",
        "0.607",
        "0.909",
        "0.989"
      ],
      "answer": 3,
      "explanation": "Answer (D). P(survive 5 years | long) = e^(−5/10) ≈ 0.6065 and P(survive 5 years | short) = e^(−5) ≈ 0.0067. With equal priors, P(long | survived) = 0.6065 / (0.6065 + 0.0067) ≈ 0.989. Why the others are wrong: (A) This is the prior. Surviving 5 years is strong evidence for the long-lived type. (B) This is P(survive 5 years | long-lived), not the probability that a survivor is long-lived. (C) Takes the ratio of the mean lifetimes, 10 : 1. Survival probabilities, not means, are what update the odds.",
      "difficulty": "hard",
      "source": "new-K12"
    },
    {
      "question": "A system of 3 independent components works as long as at least 2 of them are working. Each component’s lifetime is exponential with mean 1 year. What is the expected lifetime of the system?",
      "options": [
        "0.833",
        "0.333",
        "1.000",
        "1.833"
      ],
      "answer": 0,
      "explanation": "Answer (A). The system fails at the second failure. The first failure takes 1/3 year on average (rate 3), then the second takes 1/2 year (rate 2 among the remaining two). E = 1/3 + 1/2 = 5/6 ≈ 0.833. Why the others are wrong: (B) This is the expected time to the FIRST failure. The system survives one failure. (C) This is the mean of one component. A 2-of-3 system lasts less than a parallel system but is not the same as one component. (D) This is the mean time until ALL three have failed. The system stops working at the second failure.",
      "difficulty": "hard",
      "source": "new-J13"
    },
    {
      "question": "A component has survival function S(t) = exp(−t²) (a hazard rate of 2t). What is its median lifetime?",
      "options": [
        "0.693",
        "1.000",
        "0.500",
        "0.833"
      ],
      "answer": 3,
      "explanation": "Answer (D). Solve exp(−t²) = 1/2: t² = ln 2, so t = √(ln 2) ≈ 0.833. Why the others are wrong: (A) Solves e^(−t) = 1/2 and gets ln 2. Here the exponent is t², so t = √(ln 2). (B) This is the time at which S = e⁻¹ ≈ 0.37, not 0.5. (C) Takes half of 1. The median solves S(t) = 1/2.",
      "difficulty": "hard",
      "source": "new-V35"
    }
  ],
  "bayesian-computation": [
    {
      "question": "An MCMC chain has 2,000 retained draws and integrated autocorrelation time 8. Its approximate effective sample size is",
      "options": [
        "16,000",
        "250",
        "2,000",
        "8"
      ],
      "answer": 1,
      "explanation": "Answer (B). n_eff≈n/τ=2000/8=250. Dependence means the information content is much smaller than the iteration count. Why the others are wrong: (A) 16,000 = n·τ multiplies instead of dividing. (C) 2,000 = n counts every draw as independent. (D) 8 is the autocorrelation time τ itself.",
      "difficulty": "medium",
      "source": "legacy-478"
    },
    {
      "question": "A Gibbs sampler targets a bivariate normal with means 0, variances 1 and correlation 0.8. What is the variance of the conditional distribution of X given Y = y, which the sampler uses for its X update?",
      "options": [
        "0.64",
        "0.80",
        "1.00",
        "0.36"
      ],
      "answer": 3,
      "explanation": "Answer (D). For standard bivariate normals, X | Y = y is normal with mean ρy and variance 1 − ρ² = 1 − 0.64 = 0.36. Why the others are wrong: (A) This is ρ² = 0.64, the share of variance explained. The remaining variance is 1 − ρ². (B) This is the correlation ρ itself. (C) This is the marginal variance of X. Knowing y reduces it.",
      "difficulty": "medium",
      "source": "new-J14"
    },
    {
      "question": "You want to sample from the density f(x) = 6x(1 − x) on (0, 1) using rejection sampling with uniform proposals on (0, 1). What is the smallest constant M with f(x) ≤ M for all x (the best envelope)?",
      "options": [
        "1.0",
        "2.0",
        "6.0",
        "1.5"
      ],
      "answer": 3,
      "explanation": "Answer (D). f(x) = 6x(1 − x) is largest at x = 1/2, where it equals 6 × 1/4 = 1.5. So M = 1.5, and the acceptance probability is 1/M = 2/3. Why the others are wrong: (A) M = 1 fails: f(1/2) = 1.5 exceeds 1, so the envelope would be below the target there. (B) M = 2 works but wastes samples. The smallest valid constant is the maximum of f. (C) This is the coefficient 6 in the formula. The maximum of 6x(1 − x) is 6 × 1/4.",
      "difficulty": "medium",
      "source": "new-V41"
    },
    {
      "question": "A coin’s heads probability p is either 0.2, 0.5 or 0.8, each with prior probability 1/3. It is tossed 4 times and shows 3 heads and 1 tail. What is the posterior probability that p = 0.8?",
      "options": [
        "0.333",
        "0.800",
        "0.512",
        "0.598"
      ],
      "answer": 3,
      "explanation": "Answer (D). Likelihood ∝ p³(1 − p): for p = 0.2: 0.0064; for 0.5: 0.0625; for 0.8: 0.1024. The sum is 0.1713, so the posterior probability of p = 0.8 is 0.1024/0.1713 ≈ 0.598. Why the others are wrong: (A) This is the prior probability of p = 0.8. (B) This is the value of p itself, not its posterior probability. (C) This is 0.8³, the part of the likelihood from the heads alone. The tail also contributes a factor (1 − 0.8).",
      "difficulty": "medium",
      "source": "new-W25"
    },
    {
      "question": "A coin has an unknown heads probability p with a uniform prior on (0, 1). What is the marginal probability (averaged over the prior) that two tosses both show heads?",
      "options": [
        "1/3",
        "1/4",
        "1/2",
        "1/6"
      ],
      "answer": 0,
      "explanation": "Answer (A). P(two heads) = ∫₀¹ p² dp = 1/3. The unknown bias makes the tosses positively correlated, so this is larger than the 1/4 of a known fair coin. Why the others are wrong: (B) Uses p = 1/2, the prior mean. The average of p² is larger than (average of p)², because the squares weigh large values more. (C) This is the marginal probability of heads on a single toss. (D) Integrates p²/2 or confuses ∫p² dp with something else. ∫₀¹ p² dp = 1/3.",
      "difficulty": "medium",
      "source": "new-W26"
    },
    {
      "question": "Which conclusion is justified by R-hat close to 1 when trace plots still show chains stuck in distinct regions?",
      "options": [
        "Convergence is guaranteed by R-hat close to 1",
        "The posterior variance must be close to zero",
        "The diagnostics conflict, so convergence is not established",
        "The chains are mixing well and are independent"
      ],
      "answer": 2,
      "explanation": "Answer (C). R-hat is a diagnostic, not proof. Sticking and separated traces are warning signs that require investigation even when a scalar summary looks reassuring. Why the others are wrong: (A) R-hat close to 1 is necessary but not sufficient. Stuck chains can still produce it. (B) R-hat says nothing about the size of the posterior variance. (D) Chains stuck in different regions are not mixing, and R-hat near 1 does not show otherwise.",
      "difficulty": "hard",
      "source": "legacy-479"
    },
    {
      "question": "An MCMC sampler produces n = 1000 draws of a quantity with variance 1. Its autocorrelation at lag k is 0.5^k. Approximately how many independent draws is this worth when estimating the mean (the effective sample size)?",
      "options": [
        "333",
        "500",
        "667",
        "1000"
      ],
      "answer": 0,
      "explanation": "Answer (A). The variance of the average is (σ²/n)(1 + 2Σ_{k≥1} ρ^k) = (1/n)(1 + 2 × 1) = 3/n, since Σ 0.5^k = 1. So the effective sample size is n/3 ≈ 333. (A simulation of 3000 chains of length 1000 gives about the same.) Why the others are wrong: (B) Uses n(1 − ρ) = 500 and leaves out the division by (1 + ρ). (C) Uses n/(1 + ρ) = 667, leaving out the factor (1 − ρ). (D) Counts all 1000 draws, as if they were independent. Positive autocorrelation makes each new draw carry less new information.",
      "difficulty": "hard",
      "source": "new-M12"
    },
    {
      "question": "Importance sampling gives 3 samples with normalised weights 0.5, 0.25 and 0.25 (they sum to 1). What is the effective sample size 1/Σwᵢ²?",
      "options": [
        "2.67",
        "3.00",
        "2.00",
        "1.00"
      ],
      "answer": 0,
      "explanation": "Answer (A). Σwᵢ² = 0.25 + 0.0625 + 0.0625 = 0.375, so the effective sample size is 1/0.375 = 8/3 ≈ 2.67. Unequal weights make three samples worth fewer than three equal ones. Why the others are wrong: (B) This is the sample size n = 3, which would apply if all weights were equal (1/3 each). (C) Counts the number of large weights. The formula gives a continuous measure. (D) Uses 1/Σwᵢ = 1. The formula needs the sum of the squared weights.",
      "difficulty": "hard",
      "source": "new-V42"
    },
    {
      "question": "With 7 successes in 10 trials and a flat prior, the posterior for p has its mode at 0.7. The Laplace approximation is normal with variance 1/(−ℓ″), where ℓ(p) = 7 ln p + 3 ln(1 − p). What is the approximate posterior standard deviation?",
      "options": [
        "0.458",
        "0.145",
        "0.021",
        "0.050"
      ],
      "answer": 1,
      "explanation": "Answer (B). ℓ″(p) = −7/p² − 3/(1 − p)² = −14.29 − 33.33 = −47.62 at p = 0.7. So the variance is 1/47.62 = 0.021 and the standard deviation is 0.145. (This equals √(p(1 − p)/n), the usual standard error.) Why the others are wrong: (A) This is √(p(1 − p)) = 0.458, the standard deviation of a single trial. (C) This is the variance 0.021, not the standard deviation. (D) A guess with no calculation behind it.",
      "difficulty": "hard",
      "source": "new-W27"
    }
  ],
  "martingales": [
    {
      "question": "Let X be integrable and let (Fₙ) be an increasing sequence of information σ-algebras. Define Mₙ=E[X|Fₙ]. Which identity establishes that (Mₙ) is a martingale?",
      "options": [
        "E[Mₙ₊₁|Fₙ]=E[X|Fₙ₊₁]",
        "Mₙ₊₁=Mₙ almost surely",
        "E[Mₙ|Fₙ₊₁]=Mₙ₊₁",
        "E[Mₙ₊₁|Fₙ]=Mₙ"
      ],
      "answer": 3,
      "explanation": "By the tower property, E[Mₙ₊₁|Fₙ]=E[E[X|Fₙ₊₁]|Fₙ]=E[X|Fₙ]=Mₙ. The first option omits the outer conditioning; the second claims pathwise constancy; the third is not the martingale condition. Why the other options are wrong: (A) It omits the outer conditional expectation required by the tower property. (B) A conditional-expectation martingale need not be constant across time. (C) It conditions on the larger σ-algebra and does not express the martingale property.",
      "difficulty": "medium",
      "source": "new-J16"
    },
    {
      "question": "A fair ±1 random walk starts at 0 and stops the first time it reaches −2 or +4. What is the probability that it stops at +4?",
      "options": [
        "2/3",
        "1/2",
        "1/3",
        "1/6"
      ],
      "answer": 2,
      "explanation": "Answer (C). The walk stopped on leaving the finite interval [−2,4] exits almost surely. The stopped walk S_{T∧n} is bounded in [−2,4], so dominated convergence justifies passing from bounded stopping times and gives E[S_T] = 0. With p = P(stop at +4): 4p − 2(1 − p) = 0, giving p = 2/6 = 1/3. Why the others are wrong: (A) Uses 4/(2 + 4), the probability of stopping at −2. (B) Treats the two barriers as equally likely, although +4 is twice as far. (D) Takes 1/(2 + 4), forgetting to multiply by the distance 2 to the lower barrier.",
      "difficulty": "medium",
      "source": "new-J18"
    },
    {
      "question": "A fair simple random walk is stopped when it first reaches +1. Why does E[Sτ]=1 not violate optional stopping?",
      "options": [
        "The walk is not a martingale at all",
        "The conditions for optional stopping are not met",
        "The stopping time is bounded by a constant",
        "The terminal value S_τ is not integrable"
      ],
      "answer": 1,
      "explanation": "Answer (B). The hitting time is almost surely finite but unbounded with infinite expected duration. The conditions that justify optional stopping at this limit are not met. Why the others are wrong: (A) A fair ±1 walk is a martingale. (C) The hitting time is not bounded by any constant. It can be arbitrarily long. (D) S_τ = 1 is a constant, so it is integrable.",
      "difficulty": "hard",
      "source": "legacy-467"
    },
    {
      "question": "A fair ±1 random walk starts at 0 and stops the first time it hits −3 or +5. What is the expected number of steps until it stops?",
      "options": [
        "15",
        "8",
        "16",
        "34"
      ],
      "answer": 0,
      "explanation": "Answer (A). Sₙ²−n is a martingale. The exit time T from the finite interval [−3,5] has finite expectation, so optional stopping (or stopping at T∧n and passing to the limit by dominated convergence) gives E[S_T²]=E[T]. The walk ends at +5 with probability 3/8 and at −3 with probability 5/8, so E[S_T²]=25×3/8+9×5/8=15. Hence E[T]=15=3×5. Why the others are wrong: (B) Takes the distance between the two barriers (3 + 5) as the step count. (C) Uses (3 + 5)²/4, the value for a walk started exactly in the middle. (D) Uses 3² + 5², dropping the probabilities of ending at each barrier.",
      "difficulty": "hard",
      "source": "new-N44"
    },
    {
      "question": "A random walk starts at 0 and each step is +1 with probability 0.6 and −1 with probability 0.4. What is the expected number of steps until it first reaches +5?",
      "options": [
        "5",
        "25/2",
        "25",
        "50"
      ],
      "answer": 2,
      "explanation": "Answer (C). Each step has mean p − q = 0.2. Because the drift is positive, the first-passage time T is almost surely finite and has finite expectation: T>n implies Sₙ<5, whose probability decays exponentially for large n by a Chernoff bound. Wald’s identity therefore applies: E[S_T]=E[T]×0.2. Since S_T=5, E[T]=5/0.2=25. Why the others are wrong: (A) Assumes every step moves up. Down-steps have to be made up for, which takes more steps. (B) Divides 5 by 0.4 (the down-probability) instead of by the drift 0.6 − 0.4 = 0.2. (D) Divides 5 by a drift of 0.1. The drift is p − q = 0.2.",
      "difficulty": "hard",
      "source": "new-K36"
    },
    {
      "question": "An urn holds 1 red and 2 blue balls. A ball is drawn at random and returned together with one extra ball of the same colour. This is repeated 100 times. What is the expected fraction of red balls in the urn after the 100 draws?",
      "options": [
        "1/4",
        "1/3",
        "1/2",
        "2/3"
      ],
      "answer": 1,
      "explanation": "Answer (B). If the urn has r red and b blue balls, the next red fraction has expectation [r/(r + b)] · (r + 1)/(r + b + 1) + [b/(r + b)] · r/(r + b + 1) = r/(r + b). So the red fraction is a martingale and its expected value stays at 1/3. Why the others are wrong: (A) Assumes the added balls dilute the red fraction. The fraction of red is a martingale, so its mean does not move. (C) Assumes the fraction drifts to 1/2. It stays centred on 1/3 on average (though it can end anywhere). (D) This is the initial fraction of BLUE balls.",
      "difficulty": "hard",
      "source": "new-J17"
    },
    {
      "question": "A random walk moves +1 with probability 2/3 and −1 with probability 1/3, starting at 0. What is the probability that it reaches +3 before −1?",
      "options": [
        "8/15",
        "1/4",
        "2/3",
        "7/15"
      ],
      "answer": 0,
      "explanation": "Answer (A). (q/p)^S = (1/2)^S is a martingale. Stop it when the walk first reaches −1 or +3; the stopped process is bounded between 1/8 and 2, and the exit time is almost surely finite, so dominated convergence justifies optional stopping. With p = P(reach +3 first): p(1/2)³ + (1 − p)(1/2)⁻¹ = (1/2)⁰ = 1, so p/8 + 2(1 − p) = 1, which gives p = 8/15 ≈ 0.533. Why the others are wrong: (B) Uses the fair-walk formula 1/(1 + 3). The upward drift raises the chance. (C) This is the probability of one up-step, not of reaching +3 before −1. (D) This is the probability of reaching −1 first.",
      "difficulty": "hard",
      "source": "new-J19"
    },
    {
      "question": "A fair coin is tossed repeatedly. What is the expected number of tosses until the pattern HTHT first appears?",
      "options": [
        "16",
        "18",
        "30",
        "20"
      ],
      "answer": 3,
      "explanation": "Answer (D). The expected waiting time is Σ 2^k over every length k for which the first k tosses of the pattern equal its last k tosses. For HTHT: k = 4 (the whole pattern) and k = 2 (HT matches HT). So E = 2⁴ + 2² = 20. Why the others are wrong: (A) Uses 2⁴, the expected wait for a pattern with no self-overlap. HTHT overlaps itself, which delays the first arrival. (B) Adds 2¹ for an overlap of length 1. HTHT overlaps itself by 2 tosses (HT), not by 1. (C) Adds 2^k for every length k from 1 to 4. Only lengths where the start of the pattern equals its end count.",
      "difficulty": "hard",
      "source": "new-K24"
    },
    {
      "question": "Let ε take values −1 and +1 with equal probability, let F₀ be trivial and F₁=F₂=σ(ε), and define M₀=0, M₁=ε, M₂=0. Which statement correctly diagnoses the claim that E[Mₙ]=E[M₀] for every n is sufficient for (Mₙ) to be a martingale?",
      "options": [
        "The claim is correct because all three expectations are zero.",
        "The claim is false: E[M₂|F₁]=0 while M₁=ε, so the martingale identity fails.",
        "The claim is correct because the process is integrable and adapted.",
        "The claim fails only because M₁ and M₂ are not independent."
      ],
      "answer": 1,
      "explanation": "This is an adapted, integrable process and E[M₀]=E[M₁]=E[M₂]=0. But a martingale must satisfy E[M₂|F₁]=M₁ almost surely. Since F₁ reveals ε and M₂ is identically zero, E[M₂|F₁]=0, whereas M₁=ε∈{−1,+1}; the identity fails on every outcome. Thus constant expectations are necessary for an integrable martingale, but they are not sufficient. Why the other options are wrong: (A) Equality of unconditional means does not imply the required conditional-mean identity. (C) Adaptedness and integrability are also necessary, but do not replace the martingale condition. (D) Independence is not required; the counterexample fails because the conditional expectation is not the current value.",
      "difficulty": "hard",
      "source": "new-MART-09"
    },
    {
      "question": "A two-period trading desk holds position q₁=2 before observing the first innovation ξ₁, where ξ₁ is equally likely to be −1 or +1. After observing ξ₁, it chooses q₂=3 if ξ₁=+1 and q₂=1 if ξ₁=−1. The second innovation satisfies E[ξ₂|F₁]=0 and E[ξ₂²|F₁]=4. With cumulative P&L Π=2ξ₁+q₂ξ₂, what are E[Π] and Var(Π)?",
      "options": [
        "E[Π]=0 and Var(Π)=24",
        "E[Π]=0 and Var(Π)=20",
        "E[Π]=2 and Var(Π)=24",
        "E[Π]=0 and Var(Π)=44"
      ],
      "answer": 0,
      "explanation": "The positions are predictable: q₁ is fixed and q₂ is F₁-measurable. Therefore E[2ξ₁]=0 and E[q₂ξ₂]=E[q₂E[ξ₂|F₁]]=0, so E[Π]=0. For the variance, the first-period term has variance 4E[ξ₁²]=4. The cross term has expectation zero because E[ξ₂|F₁]=0. The second-period contribution is E[q₂²ξ₂²]=E[q₂²E[ξ₂²|F₁]]=4E[q₂²]=4(9/2+1/2)=20. Hence Var(Π)=4+20=24. No independence between ξ₁ and ξ₂ is assumed; the conditional moment statements are sufficient. Why the other options are wrong: (B) omits the first-period P&L variance. (C) treats a position chosen from past information as if it could create a positive conditional mean in the next zero-mean innovation. (D) sums the two possible squared positions without weighting by their probabilities.",
      "difficulty": "hard",
      "source": "new-MART-10"
    }
  ],
  "mcmc": [
    {
      "question": "A random-walk Metropolis sampler targets a standard normal density. The chain is at x = 0 and proposes x′ = 1 (a symmetric proposal). What is the probability that the move is accepted?",
      "options": [
        "0.368",
        "0.500",
        "0.607",
        "1.000"
      ],
      "answer": 2,
      "explanation": "Answer (C). The acceptance probability is min(1, π(x′)/π(x)) = e^(−1/2)/e^0 = e^(−1/2) ≈ 0.607. Why the others are wrong: (A) Uses e^(−x′²) instead of e^(−x′²/2). (B) A guess with no calculation behind it. (D) Accepts every proposal. A move to a lower-density point is accepted only with probability equal to the density ratio.",
      "difficulty": "medium",
      "source": "new-J20"
    },
    {
      "question": "A Metropolis chain on two states targets π = (1/4, 3/4). From either state it proposes to move to the other state, and accepts with probability min(1, π(new)/π(current)). What is the probability of moving from state 2 to state 1?",
      "options": [
        "1/4",
        "1/3",
        "3/4",
        "1"
      ],
      "answer": 1,
      "explanation": "Answer (B). From state 2 the proposal is state 1, with acceptance probability min(1, (1/4)/(3/4)) = 1/3. From state 1, the move to state 2 is always accepted. Check: π(1)·1 = 1/4 and π(2)·(1/3) = 1/4, so detailed balance holds. Why the others are wrong: (A) This is π(1), the long-run probability of state 1, not a transition probability. (C) This is π(2), the long-run probability of state 2. (D) Accepts every proposal. A move to the less likely state is accepted only with probability π(1)/π(2).",
      "difficulty": "medium",
      "source": "new-J21"
    },
    {
      "question": "A two-state chain has P(1→2) = 0.2 and P(2→1) = 0.4. What is the long-run (stationary) probability of state 1?",
      "options": [
        "1/3",
        "1/2",
        "2/3",
        "1/5"
      ],
      "answer": 2,
      "explanation": "Answer (C). In equilibrium, flow 1→2 equals flow 2→1: π₁ · 0.2 = π₂ · 0.4, so π₁ = 2π₂. With π₁ + π₂ = 1, π₁ = 2/3. Why the others are wrong: (A) This is the stationary probability of state 2. (B) Assumes two states are equally likely in the long run. (D) This is P(1→2) = 0.2, a transition probability, not a stationary probability.",
      "difficulty": "medium",
      "source": "new-V39"
    },
    {
      "question": "A Gibbs sampler targets the uniform distribution on the triangle x > 0, y > 0, x + y < 1. When y = 0.4, what is the mean of the conditional distribution of x that the sampler draws from?",
      "options": [
        "0.50",
        "0.60",
        "0.20",
        "0.30"
      ],
      "answer": 3,
      "explanation": "Answer (D). Given y = 0.4, x is uniform on (0, 1 − 0.4) = (0, 0.6), whose mean is 0.3. Why the others are wrong: (A) Uses the mean of a uniform on (0, 1). Given y = 0.4, x is limited to (0, 0.6). (B) This is the largest value x can take, not its mean. (C) This is y/2. The upper limit for x is 1 − y, not y.",
      "difficulty": "medium",
      "source": "new-V40"
    },
    {
      "question": "An AR(1)-type chain with correlation 0.9 is started at the value 10, and its target mean is 0. The expected value at step t is 10 × 0.9ᵗ. After how many steps does this expected value first drop below 0.1?",
      "options": [
        "22",
        "100",
        "44",
        "10"
      ],
      "answer": 2,
      "explanation": "Answer (C). Need 10 × 0.9ᵗ < 0.1, i.e. 0.9ᵗ < 0.01. Taking logs: t > ln(0.01)/ln(0.9) = 43.7, so t = 44. Why the others are wrong: (A) Solves 0.9ᵗ = 0.1 (a drop to 1 in absolute terms). A drop below 0.1 from 10 needs 0.9ᵗ < 0.01. (B) A round guess with no calculation behind it. (D) This is the starting value, not a number of steps.",
      "difficulty": "medium",
      "source": "new-W19"
    },
    {
      "question": "A two-state chain with states 1 and 2 has P(1→2) = 0.4. What value of P(2→1) makes π = (1/3, 2/3) the stationary distribution (detailed balance)?",
      "options": [
        "0.40",
        "0.80",
        "0.20",
        "0.10"
      ],
      "answer": 2,
      "explanation": "Answer (C). Detailed balance: π₁ P(1→2) = π₂ P(2→1). With π = (1/3, 2/3): (1/3)(0.4) = (2/3) P(2→1), so P(2→1) = 0.2. Why the others are wrong: (A) Uses the same probability in both directions. That would give a uniform stationary distribution. (B) Takes 2 × 0.4. The ratio of the stationary probabilities is 1 : 2, so P(2→1) is smaller, not larger. (D) Divides by 4 instead of 2.",
      "difficulty": "medium",
      "source": "new-W21"
    },
    {
      "question": "A Metropolis chain on the states {1, 2, 3} targets a distribution proportional to (1, 2, 4). From the current state it proposes one of the other two states uniformly at random, and accepts the proposal with probability min(1, π(proposed)/π(current)); otherwise it stays. Starting from state 2, what is the probability that the next state is state 1?",
      "options": [
        "1/2",
        "1/8",
        "1/3",
        "1/4"
      ],
      "answer": 3,
      "explanation": "Answer (D). P(propose 1) = 1/2 and P(accept) = min(1, π(1)/π(2)) = min(1, 1/2) = 1/2. So P(move to 1) = 1/2 × 1/2 = 1/4. (Proposing state 3 is always accepted, so the chain moves to 3 with probability 1/2 and stays at 2 with probability 1/4.) Why the others are wrong: (A) This is the probability of PROPOSING state 1. The move is accepted only with probability π(1)/π(2) = 1/2. (B) Uses an acceptance probability of 1/4 (the ratio squared) instead of 1/2. (C) Treats “move to 1”, “move to 3” and “stay” as equally likely.",
      "difficulty": "hard",
      "source": "new-K13"
    },
    {
      "question": "A Gibbs sampler targets a bivariate normal with correlation ρ = 0.9 and unit variances. It alternates X | Y = y ~ N(ρy, 1 − ρ²) and Y | X = x ~ N(ρx, 1 − ρ²). What is the lag-1 autocorrelation of the X-values in the chain?",
      "options": [
        "0.90",
        "0.50",
        "0.19",
        "0.81"
      ],
      "answer": 3,
      "explanation": "Answer (D). Each update passes on a factor of ρ: Y = ρX + noise, then X′ = ρY + noise = ρ²X + noise. So the lag-1 autocorrelation of X is ρ² = 0.81. Strong dependence makes Gibbs samplers slow when ρ is near 1. Why the others are wrong: (A) Uses ρ itself. One full Gibbs cycle updates Y and then X, so the correlation is passed on twice. (B) A guess with no calculation behind it. (C) This is 1 − ρ² = 0.19, the conditional variance, not the autocorrelation.",
      "difficulty": "hard",
      "source": "new-W20"
    },
    {
      "question": "A Metropolis–Hastings chain targets π = (0.2, 0.8) on states 1 and 2. From state 1 it always proposes state 2. From state 2 it proposes state 1 with probability 0.5 and state 2 (staying) with probability 0.5. A proposal x → y is accepted with probability min(1, π(y)q(y → x)/(π(x)q(x → y))). What is the probability of moving from state 2 to state 1 in one step?",
      "options": [
        "0.500",
        "0.250",
        "0.125",
        "1.000"
      ],
      "answer": 1,
      "explanation": "Answer (B). For the proposal 2 → 1: acceptance = min(1, π(1)q(1→2)/(π(2)q(2→1))) = min(1, (0.2 × 1)/(0.8 × 0.5)) = 0.5. So P(2→1) = 0.5 × 0.5 = 0.25. For 1 → 2 the ratio is (0.8 × 0.5)/(0.2 × 1) = 2, so it is always accepted. Check: π(1) · 1 = 0.2 = π(2) · 0.25. Why the others are wrong: (A) This is the probability of PROPOSING state 1 from state 2. The proposal is accepted only with probability 0.5. (C) Multiplies by an acceptance probability of 0.25 instead of 0.5. (D) Accepts every proposal. The acceptance ratio here is (0.2 × 1)/(0.8 × 0.5) = 0.5.",
      "difficulty": "hard",
      "source": "new-W18"
    }
  ],
  "monte-carlo": [
    {
      "question": "A simulation estimates a probability as 0.25 from 10,000 independent trials. Its approximate standard error is",
      "options": [
        "0.25",
        "0.025",
        "0.0043",
        "0.075"
      ],
      "answer": 2,
      "explanation": "Answer (C). √(0.25·0.75/10,000)=√0.00001875≈0.00433. Standard error is not the probability itself. Why the others are wrong: (A) 0.25 is the probability estimate itself, not its standard error. (B) 0.025 = 0.25/10 divides by 10 instead of √10,000 = 100, and skips the p(1 − p) factor. (D) 0.075 = 0.75/10 makes the same slip as 0.025.",
      "difficulty": "medium",
      "source": "legacy-472"
    },
    {
      "question": "To estimate π, 10,000 points are thrown uniformly into the unit square, and π is estimated as 4 times the fraction that land inside the quarter circle of radius 1. What is the standard error of this estimate?",
      "options": [
        "0.0041",
        "0.0164",
        "0.1642",
        "1.6422"
      ],
      "answer": 1,
      "explanation": "Answer (B). Each point contributes 4 × 1{inside}, with variance 16p(1 − p) for p = π/4 ≈ 0.785, i.e. standard deviation 1.642. The average of 10,000 has standard error 1.642/√10,000 ≈ 0.0164. Why the others are wrong: (A) This is the standard error of the FRACTION. The estimate of π is 4 times it. (C) Divides by 10 instead of by √10,000 = 100. (D) This is the standard deviation of ONE point’s contribution, not divided by √n.",
      "difficulty": "medium",
      "source": "new-J22"
    },
    {
      "question": "To estimate E[U] for U uniform on (0, 1), use the antithetic pair estimator (U + (1 − U))/2. What is the variance of this estimator?",
      "options": [
        "0.0417",
        "0.0833",
        "0.0208",
        "0.0000"
      ],
      "answer": 3,
      "explanation": "Answer (D). U + (1 − U) = 1 for every U, so the estimator is always exactly 1/2, with variance 0. Antithetic variates pair each draw with a negatively correlated partner, and here the correlation is −1. Why the others are wrong: (A) This is the variance of the average of TWO INDEPENDENT uniforms, (1/12)/2. The pair here is perfectly negatively correlated. (B) This is the variance of a single uniform draw. (C) Divides the independent-pair variance by 2 again. The two values in the pair add to exactly 1.",
      "difficulty": "medium",
      "source": "new-V38"
    },
    {
      "question": "To estimate ∫₀¹ eˣ dx, you average e^U over 10,000 independent uniform U. The standard deviation of e^U is about 0.492. What is the standard error of the estimate?",
      "options": [
        "0.0049",
        "0.4920",
        "0.0492",
        "0.0024"
      ],
      "answer": 0,
      "explanation": "Answer (A). The standard error is σ/√n = 0.492/√10,000 = 0.00492. Why the others are wrong: (B) This is the standard deviation of a single sample, not of the average. (C) Divides by 10 instead of √10,000 = 100. (D) Mixes the variance with the root-n scaling.",
      "difficulty": "medium",
      "source": "new-R29"
    },
    {
      "question": "A simulation of 2,500 runs gives an estimate p̂ = 0.30 of a probability. What is the half-width of the usual 95% confidence interval, 1.96 √(p̂(1 − p̂)/n)?",
      "options": [
        "0.0359",
        "0.0002",
        "0.0180",
        "0.0196"
      ],
      "answer": 2,
      "explanation": "Answer (C). Standard error = √(0.3 × 0.7/2500) = √0.000084 ≈ 0.00917. Half-width = 1.96 × 0.00917 ≈ 0.018. Why the others are wrong: (A) Uses 3.92 (the full width of the interval) instead of 1.96. (B) Leaves out the square root. (D) Uses p = 1/2 (the conservative worst case, 0.0196). The estimate itself is p̂ = 0.30.",
      "difficulty": "medium",
      "source": "new-R31"
    },
    {
      "question": "You estimate P(Z > 3) ≈ 0.00135 for a standard normal Z by drawing 1,000,000 independent samples and taking the fraction above 3. What is the approximate relative standard error (standard error divided by the true probability)?",
      "options": [
        "0.0037%",
        "0.1%",
        "5.4%",
        "2.7%"
      ],
      "answer": 3,
      "explanation": "Answer (D). The number of hits is Binomial(10⁶, 0.00135) with mean about 1,350 and standard deviation about √1,348 ≈ 36.7. The relative standard error is 36.7/1,350 ≈ 2.7%, or √((1 − p)/(np)). Why the others are wrong: (A) This is the absolute standard error (about 0.0037% of 1, i.e. 3.7 × 10⁻⁵). Relative to the tiny target 0.00135 it is much larger. (B) Uses 1/√n = 0.1%, which would be right if p were 1/2. For a rare event, the number of hits (about 1,350) matters, not n. (C) Doubles the correct value.",
      "difficulty": "hard",
      "source": "new-J23"
    },
    {
      "question": "You estimate p = P(Z > 3) ≈ 0.00135 by simple Monte Carlo. About how many samples are needed so that the relative standard error is 10%, using relative SE = √((1 − p)/(np))?",
      "options": [
        "7,408",
        "73,980",
        "10,000",
        "7,397,967"
      ],
      "answer": 1,
      "explanation": "Answer (B). Relative SE² = (1 − p)/(np) = 0.01, so n = (1 − p)/(0.01p) = 0.99865/(0.01 × 0.00135) ≈ 74,000. Rare events need many samples because few of them land in the event. Why the others are wrong: (A) Uses n = 1/(pε) instead of (1 − p)/(pε²). The relative error is squared in the formula. (C) Uses n = 1/ε² = 10,000, which would be enough if p were about 1/2. A rare event needs far more samples. (D) Uses ε = 1% instead of 10%.",
      "difficulty": "hard",
      "source": "new-V37"
    },
    {
      "question": "To estimate P(Z > 4) for Z ~ N(0, 1), you draw Y₁, …, Yₙ independently from N(4, 1) (importance sampling). Which estimator is unbiased for P(Z > 4)?",
      "options": [
        "mean of 1{Yᵢ > 4}",
        "mean of 1{Yᵢ > 4} · e^(8 − 4Yᵢ)",
        "mean of e^(8 − 4Yᵢ)",
        "mean of 1{Yᵢ > 4} · e^(4Yᵢ − 8)"
      ],
      "answer": 1,
      "explanation": "Answer (B). The weight is w(y) = p(y)/q(y) = φ(y)/φ(y − 4) = e^(8 − 4y). Then E_q[1{Y > 4}·w(Y)] = ∫_{y>4} p(y) dy = P(Z > 4). Dropping the weight, dropping the indicator, or inverting the weight each changes the expectation to a different number. Why the others are wrong: (A) Counts how often Y exceeds 4, which happens half the time under N(4, 1). It estimates 1/2, not P(Z > 4) ≈ 3×10⁻⁵. (C) The weights alone average to exactly 1 under the proposal. The indicator is what picks out the event Z > 4. (D) Uses q/p instead of p/q. Its expectation is astronomically larger than P(Z > 4).",
      "difficulty": "hard",
      "source": "new-K14"
    },
    {
      "question": "To estimate E[e^U] for U uniform on (0, 1), you use the control variate U, whose mean 1/2 is known. The estimator is e^U − c(U − 1/2). Its variance is smallest when c = Cov(e^U, U)/Var(U). What is this best c?",
      "options": [
        "1.690",
        "0.500",
        "1.000",
        "0.141"
      ],
      "answer": 0,
      "explanation": "Answer (A). Cov(e^U, U) = E[Ue^U] − E[e^U]E[U] = 1 − (e − 1)/2 ≈ 0.1409. Var(U) = 1/12. So c = 0.1409 × 12 ≈ 1.69. Why the others are wrong: (B) This is E[U], not a regression coefficient. (C) Takes c = 1, as if e^U ≈ U. The best slope of e^U on U over (0, 1) is steeper. (D) This is Cov(e^U, U) ≈ 0.141 without dividing by Var(U) = 1/12.",
      "difficulty": "hard",
      "source": "new-R30"
    }
  ],
  "renewal-queueing": [
    {
      "question": "Customers arrive at a single-server queue at rate 3 per minute, and service times are exponential with rate 4 per minute. In the long run, what is the probability that there are at least 2 customers in the system (waiting or in service)?",
      "options": [
        "0.5625",
        "0.7500",
        "0.4219",
        "0.2500"
      ],
      "answer": 0,
      "explanation": "Answer (A). In an M/M/1 queue, P(at least k customers) = ρ^k with ρ = λ/μ = 3/4. For k = 2: (3/4)² = 0.5625. Why the others are wrong: (B) This is ρ = 0.75, the probability that there is at least 1 customer. (C) This is ρ³, the probability of at least 3 customers. (D) This is 1 − ρ = 0.25, the probability that the system is empty.",
      "difficulty": "medium",
      "source": "new-J24"
    },
    {
      "question": "A machine works for an exponential time with mean 10 days, then is repaired for an exponential time with mean 2 days, and this repeats forever. In the long run, what fraction of the time is the machine working?",
      "options": [
        "0.167",
        "0.200",
        "0.500",
        "0.833"
      ],
      "answer": 3,
      "explanation": "Answer (D). Each cycle lasts 10 + 2 = 12 days on average, of which 10 days are working time. By the renewal-reward theorem the long-run fraction working is 10/12 = 5/6 ≈ 0.833. Why the others are wrong: (A) This is the fraction of time the machine is under repair. (B) This is 2/10, the ratio of repair time to working time, not a fraction of total time. (C) Assumes working and repairing take equal time. The mean times are 10 and 2 days.",
      "difficulty": "medium",
      "source": "new-J25"
    },
    {
      "question": "Customers arrive at a shop at an average rate of 20 per hour, and on average 5 customers are in the shop at any time. What is the average time a customer spends in the shop?",
      "options": [
        "4 hours",
        "5 hours",
        "15 minutes",
        "100 hours"
      ],
      "answer": 2,
      "explanation": "Answer (C). Little’s law says L = λW, so W = L/λ = 5/20 hour = 0.25 hour = 15 minutes. Why the others are wrong: (A) Divides the arrival rate by the average number (20/5) instead of dividing the average number by the arrival rate (5/20 hour). (B) Reads the average number of customers (5) as a number of hours. (D) Multiplies the rate by the average number. Little’s law is L = λW, so W = L/λ.",
      "difficulty": "medium",
      "source": "new-J26"
    },
    {
      "question": "Customers arrive at rate 3 per minute at a single server with exponential service at rate 4 per minute. What is the mean total time a customer spends in the system (waiting and being served)?",
      "options": [
        "0.25",
        "0.75",
        "3.00",
        "1.00"
      ],
      "answer": 3,
      "explanation": "Answer (D). For an M/M/1 queue, the mean time in the system is W = 1/(μ − λ) = 1/(4 − 3) = 1 minute. (Check with Little’s law: L = λW = 3, which matches ρ/(1 − ρ) = 3.) Why the others are wrong: (A) This is the mean service time 1/μ, leaving out the waiting. (B) This is ρ = λ/μ, a probability, not a time. (C) This is the mean number of customers in the system, L = ρ/(1 − ρ), not a time.",
      "difficulty": "medium",
      "source": "new-R44"
    },
    {
      "question": "For λ = 2/hour and μ = 3/hour, the mean count is L = 2 and the mean time is W = 1 hour. Which general relation, valid for any stable queue, do they satisfy?",
      "options": [
        "L=λ/W",
        "L=λW",
        "W=μ−λ",
        "L=ρ²"
      ],
      "answer": 1,
      "explanation": "Answer (B). Little's law is L=λW, giving 2=(2 per hour)(1 hour). Why the others are wrong: (A) L = λ/W has the wrong units. It matches here only because W = 1. (C) W = μ − λ = 1 holds here by coincidence. It is not a general law. (D) L = ρ² = 4/9, which is not 2.",
      "difficulty": "hard",
      "source": "legacy-470"
    },
    {
      "question": "Customers arrive at a single-server queue as a Poisson process with rate 3 per minute, and service times are exponential with mean 1/4 minute (rate 4 per minute). In the long run, what is the average number of customers WAITING in line (not counting the one being served)?",
      "options": [
        "0.75",
        "3.00",
        "2.25",
        "9.00"
      ],
      "answer": 2,
      "explanation": "Answer (C). With ρ = λ/μ = 3/4, the average number in the system is L = ρ/(1 − ρ) = 3, of which ρ = 3/4 are in service. So the average number waiting is Lq = L − ρ = ρ²/(1 − ρ) = (9/16)/(1/4) = 9/4 = 2.25. Why the others are wrong: (A) This is ρ = λ/μ = 0.75, the fraction of time the server is busy. It is the expected number in SERVICE. (B) This is the average number in the whole system, ρ/(1 − ρ) = 3, which includes the customer being served. (D) Uses λ²/(μ − λ) = 9. The formula for the queue is λ²/(μ(μ − λ)).",
      "difficulty": "hard",
      "source": "new-M13"
    },
    {
      "question": "A machine part is replaced as soon as it fails, and part lifetimes are independent and uniform on (0, 2) years. At a time long after the process started, what is the expected remaining life of the part currently in use?",
      "options": [
        "0.500",
        "1.000",
        "0.667",
        "1.333"
      ],
      "answer": 2,
      "explanation": "Answer (C). For a renewal process at a large time, the expected residual life is E[X²]/(2E[X]). Here E[X] = 1 and E[X²] = ∫₀² x²/2 dx = 4/3, so the expected remaining life is (4/3)/2 = 2/3 year. It is larger than half the mean (0.5) because the part in service is length-biased. Why the others are wrong: (A) This is half the mean lifetime. That would be right only if the part in use were a typical lifetime part. (B) This is the mean lifetime. The part in use is not typical: long lifetimes are more likely to be the one in service at an arbitrary time. (D) This is E[X²] = 4/3 without dividing by 2E[X].",
      "difficulty": "hard",
      "source": "new-M14"
    }
  ],
  "brownian-motion": [
    {
      "question": "What is Cov(Wₛ,Wₜ) for standard Brownian motion when s<t?",
      "options": [
        "s",
        "t",
        "t−s",
        "0"
      ],
      "answer": 0,
      "difficulty": "easy",
      "source": "brownian-core-01",
      "explanation": "Wₜ=Wₛ+(Wₜ−Wₛ), and the increment is independent of Wₛ. Thus Cov(Wₛ,Wₜ)=Var(Wₛ)=s=min(s,t). Why the other options are wrong: (B) Var(Wₜ)=t, but the covariance with Wₛ is only the variance of the shared history up to s. (C) This is the variance of the independent increment Wₜ−Wₛ. (D) Brownian levels at different times are not independent; Wₜ contains Wₛ."
    },
    {
      "question": "A standard Brownian motion runs for time 4. What is P(max₀≤u≤4 Wᵤ ≥ 2)?",
      "options": [
        "0.1587",
        "0.3173",
        "0.0455",
        "0.5"
      ],
      "answer": 1,
      "difficulty": "medium",
      "source": "brownian-core-02",
      "explanation": "The reflection principle gives P(max≥a)=2(1−Φ(a/√t)). Here a/√t=2/2=1, so the probability is 2(1−Φ(1))≈0.3173. Why the other options are wrong: (A) This is P(W₄≥2), the terminal-value tail, not the probability the path ever crosses 2. (C) This uses the wrong normalised threshold and does not apply the reflection factor. (D) It is not the reflection-principle value for this threshold and horizon."
    },
    {
      "question": "For geometric Brownian motion, why is E[Sₜ]=S₀e^(μt) even though the median is S₀e^((μ−σ²/2)t)?",
      "options": [
        "The lognormal mean exceeds its median by a factor e^(σ²t/2)",
        "The mean and median are always equal",
        "The drift is μ−σ²/2",
        "σ does not affect the distribution"
      ],
      "answer": 0,
      "difficulty": "hard",
      "source": "brownian-core-03",
      "explanation": "For a lognormal variable, mean = median × e^(σ²t/2). This factor cancels the −σ²t/2 in the median exponent, leaving mean growth at rate μ. Why the other options are wrong: (B) A non-degenerate lognormal distribution has mean strictly greater than its median. (C) μ−σ²/2 is the drift of log Sₜ, not the expected proportional growth rate of Sₜ. (D) Volatility changes the distribution and the mean–median gap."
    },
    {
      "question": "For an OU process dXₜ=κ(θ−Xₜ)dt+σdWₜ with κ>0, what is E[Xₜ|Fₛ] for t≥s?",
      "options": [
        "θ+(Xₛ−θ)e^(−κ(t−s))",
        "Xₛ+κ(θ−Xₛ)(t−s)",
        "θ+(Xₛ−θ)e^(κ(t−s))",
        "θ"
      ],
      "answer": 0,
      "difficulty": "medium",
      "source": "new-OU-01",
      "explanation": "The OU solution decays exponentially toward θ. Conditional on the information at s, the stochastic integral over (s,t] has mean zero, leaving θ+(Xₛ−θ)e^(−κ(t−s)). Why the other options are wrong: (B) This is an Euler-style linear approximation, not the exact conditional mean. (C) It makes deviations grow exponentially, contradicting κ>0 mean reversion. (D) The process approaches θ only asymptotically; at finite t its mean also depends on Xₛ."
    },
    {
      "question": "For the same OU process, what is Var(Xₜ|Fₛ)?",
      "options": [
        "σ²(t−s)",
        "σ²(1−e^(−2κ(t−s)))/(2κ)",
        "σ²e^(−κ(t−s))",
        "σ²/(2κ) for every t=s"
      ],
      "answer": 1,
      "difficulty": "hard",
      "source": "new-OU-02",
      "explanation": "The future noise term is σ∫ₛᵗe^(−κ(t−u))dWᵤ. Its variance is σ²∫ₛᵗe^(−2κ(t−u))du=σ²(1−e^(−2κ(t−s)))/(2κ). It is zero at t=s and approaches the stationary variance as the gap grows. Why the other options are wrong: (A) This is the variance of a Brownian increment without mean reversion. (C) It has the wrong units and does not vanish at t=s. (D) σ²/(2κ) is the stationary variance, not the conditional variance at every time gap; at t=s the conditional variance is zero."
    },
    {
      "question": "An OU process has mean-reversion speed κ=0.4 per year. What is the half-life of a deviation from its long-run mean?",
      "options": [
        "0.693 years",
        "1.733 years",
        "2.500 years",
        "4.000 years"
      ],
      "answer": 1,
      "difficulty": "medium",
      "source": "new-OU-03",
      "explanation": "The expected deviation decays as e^(−κt). Solving e^(−κh)=1/2 gives h=ln(2)/κ=0.693147/0.4≈1.733 years. Why the other options are wrong: (A) This is ln 2 without dividing by κ. (C) This is 1/κ, the mean-reversion time scale, not the half-life. (D) It does not solve e^(−κh)=1/2 for κ=0.4."
    },
    {
      "question": "A stationary OU process has κ=1.5 and σ=2. What is its covariance at a time lag of 0.4?",
      "options": [
        "1.333",
        "0.732",
        "0.549",
        "0.400"
      ],
      "answer": 1,
      "difficulty": "hard",
      "source": "new-OU-04",
      "explanation": "The stationary covariance kernel is σ²/(2κ)e^(−κ|t−s|). Here it is (4/3)e^(−0.6)≈0.7317, which rounds to 0.732. Why the other options are wrong: (A) This is the stationary variance at zero lag, before applying the exponential covariance decay. (C) This is approximately e^(−0.6) alone and omits the stationary variance factor 4/3. (D) The covariance is not equal to the time lag."
    },
    {
      "question": "Which property defines a Gaussian process {Xₜ}?",
      "options": [
        "Each Xₜ is normally distributed, with no condition on joint laws",
        "Every finite linear combination of its coordinates is normally distributed",
        "Its increments are independent and stationary",
        "Its sample paths are continuous"
      ],
      "answer": 1,
      "difficulty": "medium",
      "source": "new-GP-01",
      "explanation": "A process is Gaussian when every finite vector of its values has a multivariate normal distribution, equivalently every finite linear combination is normal. Normal one-time marginals alone do not guarantee a Gaussian process; independent stationary increments and continuous paths are additional properties of Brownian motion, not the general definition. Why the other options are wrong: (A) Normal one-dimensional marginals do not guarantee jointly Gaussian finite-dimensional distributions. (C) Independent stationary increments are a special process property, not the definition of every Gaussian process. (D) Sample-path continuity is not required for a process to be Gaussian."
    }
  ],
  "measure-theoretic-foundations": [
    {
      "question": "Let Xₙ≥0 increase pointwise to X. Which conclusion does the monotone convergence theorem guarantee?",
      "options": [
        "E[Xₙ] decreases to E[X]",
        "E[Xₙ] increases to E[X], allowing +∞",
        "E[Xₙ] converges to E[X] only if X is bounded",
        "E[Xₙ] is constant"
      ],
      "answer": 1,
      "difficulty": "medium",
      "source": "new-MEASURE-01",
      "explanation": "For nonnegative measurable Xₙ↑X, monotone convergence gives E[Xₙ]↑E[X], including the possibility that the limit is infinite. No integrable dominating variable is required. Why the other options are wrong: (A) Monotone convergence gives an increasing sequence of expectations, not a decreasing one. (C) Boundedness of X is not required; the limiting expectation may be infinite. (D) The expectations need not be constant as n changes."
    },
    {
      "question": "On (0,1) with Lebesgue measure, let Xₙ(x)=n·1_(0,1/n)(x). What happens to Xₙ almost everywhere and to E[Xₙ]?",
      "options": [
        "Xₙ→0 a.e. and E[Xₙ]→0",
        "Xₙ→0 a.e. but E[Xₙ]=1 for every n",
        "Xₙ→1 a.e. and E[Xₙ]=1",
        "Xₙ does not converge in probability"
      ],
      "answer": 1,
      "difficulty": "hard",
      "source": "new-MEASURE-02",
      "explanation": "For each fixed x>0, eventually x≥1/n, so Xₙ(x)=0 and Xₙ→0 a.e. Yet E[Xₙ]=n·(1/n)=1. The sequence has no common integrable dominating function; this is a standard warning against exchanging limits and expectations without a theorem. Why the other options are wrong: (A) Pointwise convergence to zero does not force expectations to converge without further hypotheses; here every expectation is 1. (C) For each fixed x>0, Xₙ(x) eventually equals zero, not one. (D) Almost-sure convergence implies convergence in probability on a probability space."
    },
    {
      "question": "Suppose Xₙ→X almost surely and |Xₙ|≤Y for every n, where E[Y]<∞. Which statement is justified?",
      "options": [
        "E[Xₙ]→E[X] by dominated convergence",
        "Only E[Xₙ]≤E[Y] is known",
        "E[Xₙ]→E[X] only when Xₙ are independent",
        "E[Xₙ] must increase to E[X]"
      ],
      "answer": 0,
      "difficulty": "medium",
      "source": "new-MEASURE-03",
      "explanation": "The dominated convergence theorem applies because there is pointwise a.s. convergence and one integrable dominating variable Y. It yields E[|Xₙ−X|]→0 and hence E[Xₙ]→E[X]. Why the other options are wrong: (B) The theorem gives convergence of expectations, not merely a uniform bound. (C) Independence is not part of the dominated convergence theorem. (D) The sequence need not be monotone; domination and almost-sure convergence suffice."
    },
    {
      "question": "If Xₙ≥0, which inequality is guaranteed by Fatou's lemma?",
      "options": [
        "lim inf E[Xₙ] ≤ E[lim inf Xₙ]",
        "E[lim inf Xₙ] ≤ lim inf E[Xₙ]",
        "E[Xₙ] must converge to E[X]",
        "E[sup Xₙ] = sup E[Xₙ]"
      ],
      "answer": 1,
      "difficulty": "hard",
      "source": "new-MEASURE-04",
      "explanation": "Fatou's lemma gives E[lim inf Xₙ]≤lim inf E[Xₙ] for nonnegative measurable random variables. It is a one-sided inequality; equality or interchange of limit and expectation needs stronger hypotheses. Why the other options are wrong: (A) This reverses Fatou's inequality. (C) Fatou gives a one-sided bound, not convergence of expectations. (D) Expectation does not generally commute with a supremum; additional conditions are needed."
    },
    {
      "question": "Let U be Uniform(0,1) and Xₙ=n·1{U<1/n}. Although Xₙ→0 almost surely and E[Xₙ]=1 for every n, which condition explains why expectation convergence fails?",
      "options": [
        "The family is not uniformly integrable: for every K, supₙ E[|Xₙ|1{|Xₙ|>K}]=1",
        "The sequence is not integrable",
        "Bounded expectations imply uniform integrability",
        "The sequence does not converge almost surely"
      ],
      "answer": 0,
      "difficulty": "hard",
      "source": "new-MEASURE-05",
      "explanation": "For any K choose n>K. Then Xₙ=n on an event of probability 1/n, so E[|Xₙ|1{|Xₙ|>K}]=1. The tail expectation does not vanish uniformly, hence the family is not uniformly integrable; bounded first moments alone are insufficient. Why the other options are wrong: (B) Each Xₙ is integrable because E[Xₙ]=1. (C) Bounded first moments do not imply uniform integrability, as this sequence demonstrates. (D) The sequence does converge almost surely to zero for every U>0."
    }
  ],
  "multivariate-normal": [
    {
      "question": "If X has covariance matrix Σ and Y=AX+b, what is Cov(Y)?",
      "options": [
        "AΣAᵀ",
        "AᵀΣA",
        "AΣ+b",
        "ΣAᵀA"
      ],
      "answer": 0,
      "difficulty": "medium",
      "source": "new-MVN-01",
      "explanation": "Cov(AX+b)=A Cov(X) Aᵀ. The deterministic shift b has no effect on covariance. The matrix dimensions also determine the correct order. Why the other options are wrong: (B) This reverses the matrix order and is generally dimensionally or algebraically incorrect. (C) A deterministic shift does not add to covariance; covariance is unaffected by b. (D) This places the matrices in the wrong order and does not represent Cov(AX)."
    },
    {
      "question": "For jointly Gaussian X and Y, what does Cov(X,Y)=0 imply?",
      "options": [
        "Only that their linear regression slope is zero",
        "That X and Y are independent",
        "That X and Y have identical distributions",
        "That both variables are constants"
      ],
      "answer": 1,
      "difficulty": "medium",
      "source": "new-MVN-02",
      "explanation": "For jointly Gaussian variables, zero covariance implies independence. This implication is special to joint normality and is false for general random variables. Why the other options are wrong: (A) Zero covariance does imply a zero linear regression slope under the usual non-degenerate regression setup, but it is not the strongest conclusion under joint Gaussianity. (C) Independence does not require identical marginal distributions. (D) Independent jointly Gaussian variables can be non-degenerate; zero covariance does not force constants."
    },
    {
      "question": "A bivariate normal has σX=2, σY=3 and correlation ρ=0.5. What is Var(Y|X=x)?",
      "options": [
        "9",
        "6.75",
        "2.25",
        "It depends on x"
      ],
      "answer": 1,
      "difficulty": "hard",
      "source": "new-MVN-03",
      "explanation": "For a bivariate normal, Var(Y|X=x)=σY²(1−ρ²)=9(1−0.25)=6.75, independent of x. Why the other options are wrong: (A) This is the unconditional variance of Y, not its conditional variance given X. (C) This uses σX²(1−ρ²), rather than σY²(1−ρ²). (D) For a bivariate normal, the conditional variance is constant in x."
    },
    {
      "question": "Let X and Y be standard jointly normal with correlation 0.6. Set U=X+Y and V=X−Y. Which statement is correct?",
      "options": [
        "Cov(U,V)=0 and U,V are independent",
        "Cov(U,V)=0 but U,V are dependent",
        "Cov(U,V)=0.6 and U,V are independent",
        "Cov(U,V)=1.2 and U,V are dependent"
      ],
      "answer": 0,
      "difficulty": "hard",
      "source": "new-MVN-04",
      "explanation": "Cov(U,V)=Cov(X+Y,X−Y)=Var(X)−Var(Y)+Cov(Y,X)−Cov(X,Y)=1−1+0=0. Since (U,V) is jointly normal, zero covariance implies independence; that implication is not true for arbitrary variables. Why the other options are wrong: (B) Joint normality plus zero covariance implies independence, not dependence. (C) The covariance calculation cancels to zero because Var(X)=Var(Y). (D) It is neither 1.2 nor nonzero; the two transformed variables are independent."
    }
  ],
  "copulas-dependence": [
    {
      "question": "What does Sklar's theorem separate in a joint distribution?",
      "options": [
        "Mean from variance",
        "Marginal distributions from their dependence structure",
        "Correlation from covariance",
        "Discrete variables from continuous variables"
      ],
      "answer": 1,
      "difficulty": "medium",
      "source": "new-COPULA-01",
      "explanation": "Sklar's theorem represents a joint distribution through its marginal CDFs and a copula that captures dependence. For continuous margins the copula is unique. Why the other options are wrong: (A) Sklar's theorem does not decompose a distribution into its mean and variance. (C) Correlation is only one dependence summary; it is not separated from covariance by the theorem. (D) The theorem applies to joint distributions generally and is not a discrete-versus-continuous split."
    },
    {
      "question": "For a Gaussian copula with |ρ|<1, what is its asymptotic upper-tail dependence coefficient?",
      "options": [
        "1",
        "ρ",
        "0",
        "It is always 1−ρ"
      ],
      "answer": 2,
      "difficulty": "hard",
      "source": "new-COPULA-02",
      "explanation": "The Gaussian copula is asymptotically tail independent for every ρ<1, so its upper- and lower-tail dependence coefficients are zero. High finite-threshold co-movement can still occur. Why the other options are wrong: (A) A coefficient of 1 describes perfect upper-tail dependence, not a Gaussian copula with |ρ|<1. (B) The correlation parameter is not the asymptotic tail-dependence coefficient. (D) The expression 1−ρ is not the Gaussian copula tail coefficient."
    },
    {
      "question": "For a Gaussian copula with parameter ρ=0.5, what is Kendall's τ?",
      "options": [
        "0.5",
        "1/3",
        "0.483",
        "0.25"
      ],
      "answer": 1,
      "difficulty": "hard",
      "source": "new-COPULA-03",
      "explanation": "For a Gaussian copula, τ=(2/π)arcsin(ρ). With ρ=0.5, arcsin(0.5)=π/6, so τ=1/3. Why the other options are wrong: (A) This is the Gaussian copula parameter ρ, not Kendall's τ. (C) This is not the value of (2/π)arcsin(0.5). (D) Squaring the correlation is not the Kendall rank-correlation formula."
    },
    {
      "question": "U and V have Uniform(0,1) margins and copula C. At u=0.8 and v=0.7, what are the sharp Fréchet–Hoeffding bounds for C(u,v)?",
      "options": [
        "0.56 ≤ C(0.8,0.7) ≤ 0.7",
        "0.5 ≤ C(0.8,0.7) ≤ 0.7",
        "0.5 ≤ C(0.8,0.7) ≤ 0.8",
        "0 ≤ C(0.8,0.7) ≤ 0.56"
      ],
      "answer": 1,
      "difficulty": "hard",
      "source": "new-COPULA-04",
      "explanation": "The lower bound is max(u+v−1,0)=0.5 and the upper bound is min(u,v)=0.7. The product 0.56 is the independence-copula value, not a universal lower bound. Why the other options are wrong: (A) The lower bound is not the independence value uv=0.56; it is max(u+v−1,0)=0.5. (C) The upper bound is min(u,v)=0.7, not u=0.8. (D) It gives a lower bound of zero and an upper bound below the attainable maximum, so it is not sharp."
    }
  ],
  "heavy-tails-extremes": [
    {
      "question": "For a Pareto distribution with tail P(X>x)=(xₘ/x)^α for x≥xₘ and positive k, when is E[Xᵏ] finite?",
      "options": [
        "Exactly when k>α",
        "Exactly when k<α",
        "For every k",
        "Exactly when k=α"
      ],
      "answer": 1,
      "difficulty": "medium",
      "source": "new-TAIL-01",
      "explanation": "For positive k, the Pareto k-th moment exists precisely when k<α. In particular the mean is finite for α>1 and the variance is finite for α>2. Why the other options are wrong: (A) Moments of order k>α diverge. (C) The tail is too heavy for every positive moment to exist. (D) At k=α the defining tail integral diverges logarithmically, so equality is not enough."
    },
    {
      "question": "If IID Pareto observations have tail index α, what is the typical order of the sample maximum Mₙ?",
      "options": [
        "log n",
        "√n",
        "n^(1/α)",
        "n"
      ],
      "answer": 2,
      "difficulty": "hard",
      "source": "new-TAIL-02",
      "explanation": "Since P(X>x) is proportional to x^(−α), setting nP(X>x)≈1 gives x≈n^(1/α). This is the characteristic polynomial growth scale of the maximum. Why the other options are wrong: (A) Logarithmic growth is too slow for a polynomial tail. (B) The square-root scale applies only for the special tail index α=2, not in general. (D) Linear growth would correspond to α=1 and is not the general scale."
    },
    {
      "question": "A Pareto-tailed variable has 1<α<2. Which statement is correct?",
      "options": [
        "Its mean and variance are both finite and the classical finite-variance CLT applies",
        "Its mean is finite but its variance is infinite, so the usual finite-variance CLT does not apply",
        "Its mean is infinite but its variance is finite",
        "The law of large numbers never applies"
      ],
      "answer": 1,
      "difficulty": "hard",
      "source": "new-TAIL-03",
      "explanation": "For 1<α<2 the first moment exists but the second does not. The sample mean can still converge to the finite expectation under the usual IID integrability conditions, but its fluctuations are not governed by the classical finite-variance Gaussian CLT. Why the other options are wrong: (A) The variance is infinite when α<2, so the finite-variance CLT does not apply. (C) The moment conditions are reversed: the mean is finite for α>1, while the variance needs α>2. (D) The IID strong law still applies when E|X|<∞; infinite variance alone does not invalidate the law of large numbers."
    },
    {
      "question": "IID Pareto observations have tail P(X>x)=(2/x)^3 for x≥2. For 100 observations, which expression gives the exact probability that their maximum exceeds 10?",
      "options": [
        "100·(2/10)^3",
        "1−(1−(2/10)^3)^100",
        "(1−(2/10)^3)^100",
        "1−(2/10)^3"
      ],
      "answer": 1,
      "difficulty": "hard",
      "source": "new-TAIL-04",
      "explanation": "A single observation exceeds 10 with probability (2/10)^3=0.008. Independence gives P(max≤10)=(1−0.008)^100, so the exceedance probability is its complement. The first option is only a union-bound approximation. Why the other options are wrong: (A) This is the union-bound sum nP(X>10), not the exact probability of at least one exceedance. (C) This is the probability that every observation is at most 10. (D) This is the exceedance probability for one observation only, not for the maximum of 100 independent observations."
    }
  ],
  "change-of-measure": [
    {
      "question": "If Q is absolutely continuous with respect to P and L=dQ/dP, how is E_Q[X] expressed under P?",
      "options": [
        "E_P[X/L]",
        "E_P[XL]",
        "E_P[X]E_P[L]",
        "E_P[L/X]"
      ],
      "answer": 1,
      "difficulty": "medium",
      "source": "new-MEASURECHANGE-01",
      "explanation": "The Radon–Nikodym change-of-measure identity is E_Q[X]=E_P[X(dQ/dP)]=E_P[XL], whenever the expectation is well-defined. Why the other options are wrong: (A) This uses the reciprocal likelihood ratio and therefore changes in the wrong direction. (C) The expectation of a product is not generally the product of expectations, and this is not the change-of-measure identity. (D) Dividing by X is unrelated to the Radon–Nikodym derivative and may not even be defined."
    },
    {
      "question": "Assume P is absolutely continuous with respect to Q on the support of h. To estimate E_P[h(X)] by sampling X from Q, which likelihood weight gives an unbiased importance-sampling estimator?",
      "options": [
        "dQ/dP",
        "dP/dQ",
        "P(X)/Q(X) squared",
        "No weight is needed"
      ],
      "answer": 1,
      "difficulty": "hard",
      "source": "new-MEASURECHANGE-02",
      "explanation": "When P is absolutely continuous with respect to Q on the relevant support, E_P[h(X)]=E_Q[h(X)(dP/dQ)]. The weight changes sampled outcomes back to the target measure. Why the other options are wrong: (A) dQ/dP is the inverse weight for changing from P to Q, not the target expectation under P estimated with Q samples. (C) Squaring a likelihood ratio changes the target expectation and introduces bias. (D) Without a weight, samples from Q estimate an expectation under Q, not generally under P."
    },
    {
      "question": "In a one-period arbitrage-free model, what is the role of a risk-neutral probability?",
      "options": [
        "It forecasts the most likely real-world outcome",
        "It makes discounted traded asset prices martingales for pricing",
        "It must equal the historical probability",
        "It removes all market risk"
      ],
      "answer": 1,
      "difficulty": "medium",
      "source": "new-MEASURECHANGE-03",
      "explanation": "A risk-neutral measure is a pricing measure under which discounted traded prices are martingales. It is not generally the physical forecasting distribution, and it does not eliminate risk. Why the other options are wrong: (A) Risk-neutral probabilities are pricing devices, not necessarily real-world forecasts. (C) The pricing measure generally differs from the physical measure. (D) A change of measure changes pricing expectations; it does not remove uncertainty or market risk."
    },
    {
      "question": "Under P, two states have probabilities 1/4 and 3/4. The likelihood ratio Z=dQ/dP is 2 and 2/3 in those states, and payoff X is 10 and 4. What is E_Q[X]?",
      "options": [
        "5",
        "6",
        "7",
        "8"
      ],
      "answer": 2,
      "difficulty": "hard",
      "source": "new-MEASURECHANGE-04",
      "explanation": "First verify E_P[Z]=(1/4)·2+(3/4)·(2/3)=1. Then E_Q[X]=E_P[ZX]=(1/4)·2·10+(3/4)·(2/3)·4=5+2=7. Why the other options are wrong: (A) This omits the likelihood weighting of the second state's payoff. (B) This is not the expectation under Q; it does not weight both states by their Q probabilities. (D) It overstates the correctly weighted payoff expectation, which is 7."
    }
  ]
};
