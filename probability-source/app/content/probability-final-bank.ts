import type { QuizItem } from "./types";

/**
 * Reviewed quant-prep question bank (MCQ-QS). Replaces every earlier quiz source for the lessons it covers.
 * 365 questions across 57 lessons: every answer re-derived by code or by hand, one correct option, three tagged wrong options,
 * an explanation for every wrong option, and answer positions balanced across A to D.
 */
export const finalQuizBank: Record<string, QuizItem[]> = {
  "axioms": [
    {
      "question": "Which of the following probability assignments is impossible?",
      "options": [
        "P(A) = 0.5, P(B) = 0.4, P(A ∪ B) = 0.9",
        "P(A) = 0.5, P(B) = 0.5, P(A ∩ B) = 0.6",
        "P(A) = 0.7, P(B) = 0.6, P(A ∩ B) = 0.4",
        "P(A) = 0.2, P(B) = 0.9, P(A ∪ B) = 0.9"
      ],
      "answer": 1,
      "explanation": "Answer (B). A ∩ B ⊆ A, so P(A ∩ B) ≤ P(A) = 0.5 < 0.6: monotonicity is violated. Why the others are wrong: (A) Possible: this is the disjoint case, 0.5 + 0.4 = 0.9. (C) Possible: P(A ∪ B) = 0.7 + 0.6 − 0.4 = 0.9 ≤ 1 and 0.4 ≤ min(0.7,0.6). (D) Possible with A ⊆ B: then P(A ∪ B) = P(B) = 0.9.",
      "difficulty": "easy",
      "source": "E15"
    },
    {
      "question": "Which of the following is not one of Kolmogorov’s axioms (it is instead a consequence of them)?",
      "options": [
        "P(A) ≥ 0 for every event A",
        "P(Ω) = 1",
        "Countable additivity for pairwise disjoint events",
        "P(Aᶜ) = 1 − P(A)"
      ],
      "answer": 3,
      "explanation": "Answer (D). The complement rule is derived: Ω = A ⊔ Aᶜ and additivity plus normalisation give 1 = P(A) + P(Aᶜ). Why the others are wrong: (A) This is axiom (A1), non-negativity. (B) This is axiom (A2), normalisation. (C) This is axiom (A3), countable additivity.",
      "difficulty": "easy",
      "source": "E26"
    },
    {
      "question": "If P(A) = 0.3, then P(Aᶜ) =",
      "options": [
        "0.3",
        "0.7",
        "1.3",
        "−0.3"
      ],
      "answer": 1,
      "explanation": "Answer (B). Complement rule: 1 − 0.3 = 0.7. Why the others are wrong: (A) Confuses A with Aᶜ; they have different probabilities unless P(A) = 1/2. (C) Adds instead of subtracting; probabilities cannot exceed 1. (D) Probabilities are never negative.",
      "difficulty": "easy",
      "source": "E12"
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
        "5/12",
        "5/11"
      ],
      "answer": 3,
      "explanation": "Answer (D). Σₖ≥1 (1/6)(5/6)^(2k−1) = (5/36)/(1 − 25/36) = 5/11. Why the others are wrong: (A) Parity is not symmetric: the first roll has a head start, so odd is more likely than even. (B) This is the probability of an odd roll number. (C) Has no derivation; it ignores the geometric series.",
      "difficulty": "medium",
      "source": "M27"
    },
    {
      "question": "Two players alternate tossing a fair coin; A starts and the first head wins. P(A wins) =",
      "options": [
        "1/2",
        "1/3",
        "2/3",
        "3/4"
      ],
      "answer": 2,
      "explanation": "Answer (C). Σₖ≥0 (1/2)^(2k) · 1/2 = (1/2)/(1 − 1/4) = 2/3. Why the others are wrong: (A) Ignores the advantage of tossing first. (B) This is P(B wins). (D) No derivation; the series gives 2/3.",
      "difficulty": "medium",
      "source": "M29"
    },
    {
      "question": "A fair coin is tossed repeatedly. P(the first head occurs on a toss number divisible by 3) =",
      "options": [
        "1/7",
        "1/3",
        "1/6",
        "2/7"
      ],
      "answer": 0,
      "explanation": "Answer (A). Σₖ≥1 2^(−3k) = (1/8)/(1 − 1/8) = 1/7. Why the others are wrong: (B) Wrongly assumes every residue class mod 3 is equally likely. (C) No derivation; only the first term gives 1/8. (D) This is the probability of residue class 2 mod 3 ((1/4)/(7/8) = 2/7).",
      "difficulty": "medium",
      "source": "M44"
    }
  ],
  "combinations": [
    {
      "question": "Two cards are dealt from a standard deck. P(both have the same suit) =",
      "options": [
        "1/4",
        "13/52",
        "4/17",
        "1/17"
      ],
      "answer": 2,
      "explanation": "Answer (C). Given the first card, 12 of the remaining 51 cards share its suit: 12/51 = 4/17. Why the others are wrong: (A) Would be correct with replacement, since then the suit would match with probability 1/4. (B) Same as 1/4; the probability for a single card to be of a given suit. (D) This is the probability of a pocket pair (same rank), not same suit.",
      "difficulty": "easy",
      "source": "E67"
    },
    {
      "question": "How many different 5-card hands (order irrelevant) are there from a 52-card deck?",
      "options": [
        "52⁵",
        "C(52, 5)",
        "52 · 51 · 50 · 49 · 48 (₅₂)",
        "5⁵⁵²"
      ],
      "answer": 1,
      "explanation": "Answer (B). Unordered selections without replacement: C(52,5) = 2,598,960. Why the others are wrong: (A) Counts ordered selections with replacement. (C) Counts ordered selections without replacement; each hand is counted 5! = 120 times. (D) Reverses base and exponent; meaningless here.",
      "difficulty": "easy",
      "source": "E22"
    },
    {
      "question": "An urn has 3 red and 2 blue balls. Two are drawn without replacement. P(exactly one red) =",
      "options": [
        "3/5",
        "3/10",
        "6/25",
        "12/25"
      ],
      "answer": 0,
      "explanation": "Answer (A). C(3,1)·C(2,1)/C(5,2) = 6/10 = 3/5. Why the others are wrong: (B) This is P(both red). (C) A with-replacement probability for the single ordering “red then blue”. (D) 2 · 3/5 · 2/5: the with-replacement value for exactly one red; here draws are without replacement.",
      "difficulty": "easy",
      "source": "E66"
    },
    {
      "question": "A 5-card hand is dealt from a standard deck. P(exactly two aces) ≈",
      "options": [
        "0.0452",
        "0.0399",
        "0.0465",
        "0.0040"
      ],
      "answer": 1,
      "explanation": "Answer (B). C(4,2)·C(48,3)/C(52,5) = (6·17296)/2598960 ≈ 0.0399. Why the others are wrong: (A) C(4,2)·C(50,3)/C(52,5): “choose two aces then any three cards” lets the other three be aces too, so hands with 3 or 4 aces are overcounted. (C) C(5,2)(1/13)²(12/13)³ treats the cards as drawn with replacement. (D) This is the probability of one specific arrangement (AAxxx in order) and omits the factor C(5,2) = 10 for which positions hold the aces.",
      "difficulty": "medium",
      "source": "M8"
    },
    {
      "question": "A 5-card hand is dealt. The probability that all five ranks are different (straights and flushes allowed) is",
      "options": [
        "0.4226",
        "0.5071",
        "0.5012",
        "0.3"
      ],
      "answer": 1,
      "explanation": "Answer (B). C(13,5) · 4⁵ / C(52,5) = (1287 · 1024)/2598960 ≈ 0.5071. Why the others are wrong: (A) This is P(exactly one pair). (C) This is the “high card” probability that excludes straights and flushes; here they are allowed. (D) Has no derivation.",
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
        "5/54",
        "1/6",
        "1/36",
        "5/9"
      ],
      "answer": 0,
      "explanation": "Answer (A). Choose three distinct values (C(6,3) = 20); exactly one ordering is increasing: 20/216 = 5/54. Why the others are wrong: (B) Given all three distinct, each of the 6 orderings is equally likely (1/6); but the event “all distinct” has probability only 5/9. (C) Has no derivation. (D) This is P(all three different).",
      "difficulty": "medium",
      "source": "M37"
    }
  ],
  "continuity": [
    {
      "question": "Events B₁ ⊇ B₂ ⊇ · · · satisfy ⋂ₙ Bₙ = ∅. Then P(Bₙ)",
      "options": [
        "tends to 1",
        "tends to 1/2",
        "cannot be determined",
        "tends to 0"
      ],
      "answer": 3,
      "explanation": "Answer (D). Continuity from above: P(Bₙ) ↓ P(⋂Bₙ) = P(∅) = 0. Why the others are wrong: (A) A decreasing sequence cannot tend to 1 unless the intersection has probability 1. (B) No such general value exists. (C) It can be determined; continuity of probability applies to every decreasing sequence.",
      "difficulty": "easy",
      "source": "E50"
    },
    {
      "question": "U is uniform on [0, 1] and Aₙ = {U ≤ 1 − 1/n } (n ≥ 2). Then limₙ P(Aₙ) =",
      "options": [
        "The limit is 0",
        "The limit is 1/2",
        "The limit does not exist",
        "The limit is 1"
      ],
      "answer": 3,
      "explanation": "Answer (D). P(Aₙ) = 1 − 1/n ↑ 1; also Aₙ ↑ {U < 1} whose probability is 1 (continuity). Why the others are wrong: (A) The probabilities increase from 1/2; they do not decrease to 0. (B) This is only the first value, at n = 2. (C) The sequence is increasing and bounded, so it converges.",
      "difficulty": "easy",
      "source": "E49"
    },
    {
      "question": "U is uniform on [0, 1]. Which statement is correct?",
      "options": [
        "P(U ∈ Q) = 0, so Q ∩ [0, 1] is empty",
        "P(U = x) = 0 for every x, so by additivity P(U ∈ [0, 1]) = 0",
        "P(U ∈ Q) = 0 even though Q ∩ [0, 1] is infinite",
        "P(U ∈ Q) = 1 because Q is dense"
      ],
      "answer": 2,
      "explanation": "Answer (C). Q ∩ [0,1] is a countable union of null points, hence null by countable additivity. Why the others are wrong: (A) Probability 0 does not make a set empty. (B) Additivity is only countable; [0,1] is an uncountable union of points, so this deduction is invalid. (D) Density is a topological property; it does not give probability 1. The irrationals have probability 1.",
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
      "question": "B₁ ⊇ B₂ ⊇ ⋯ with P(Bₙ) = 1/2 + 1/n. Then P(⋂ₙ Bₙ)",
      "options": [
        "equals one half",
        "equals zero",
        "equals one",
        "cannot be determined"
      ],
      "answer": 0,
      "explanation": "Answer (A). Continuity from above: P(⋂Bₙ) = limP(Bₙ) = 1/2. Why the others are wrong: (B) The probabilities do not decrease to 0. (C) The probabilities are decreasing, not approaching 1. (D) Continuity of probability determines the answer for every decreasing sequence.",
      "difficulty": "easy",
      "source": "M45"
    },
    {
      "question": "If Bₙ decreases to B and P(B₁)<∞, then",
      "options": [
        "P(Bₙ)→1 always",
        "P(B)=P(B₁)",
        "P(Bₙ) must be constant",
        "P(Bₙ)→P(B)"
      ],
      "answer": 3,
      "explanation": "Answer (D). Continuity from above requires finite probability of the first set; this holds automatically on a probability space. Why the others are wrong: (A) The probabilities of a decreasing sequence of events cannot rise towards 1 unless every set already has probability 1. (B) P(B) = P(B₁) only if no probability is lost along the way. In general P(B) ≤ P(Bₙ). (C) A decreasing sequence can lose probability at every step, so P(Bₙ) is not constant.",
      "difficulty": "easy",
      "source": "legacy-183"
    }
  ],
  "counting": [
    {
      "question": "A 3-letter “word” is formed by choosing each letter independently from {A, B, C, D} (repetition allowed). P(all letters different) =",
      "options": [
        "5/8",
        "1/16",
        "3/8",
        "1/2"
      ],
      "answer": 2,
      "explanation": "Answer (C). |Ω| = 4³ = 64; all-different words: 4 · 3 · 2 = 24; 24/64 = 3/8. Why the others are wrong: (A) This is P(at least two letters equal) = 1 − 3/8. (B) Mixes an unordered count (4 sets) with an ordered sample space (64). (D) Treats “all different” and “not all different” as equally likely; they are not.",
      "difficulty": "easy",
      "source": "E24"
    },
    {
      "question": "In how many different orders can 4 distinct books be arranged on a shelf?",
      "options": [
        "4",
        "24",
        "8",
        "16"
      ],
      "answer": 1,
      "explanation": "Answer (B). 4! = 24. Why the others are wrong: (A) Counts the books, not the arrangements. (C) 4 · 2 has no meaning here. (D) 4² or 2⁴: ignores that each book is used exactly once.",
      "difficulty": "easy",
      "source": "E68"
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
        "1/2",
        "1/3",
        "1/6",
        "2/3"
      ],
      "answer": 0,
      "explanation": "Answer (A). By symmetry A ahead of B and B ahead of A are equally likely and exhaustive: 1/2. Why the others are wrong: (B) Confuses with the probability that A is first among three. (C) This is the probability of one specific full ordering. (D) No symmetry argument gives 2/3.",
      "difficulty": "medium",
      "source": "E45"
    },
    {
      "question": "8 people are seated at random around a round table. P(A and B sit next to each other) =",
      "options": [
        "1/4",
        "1/7",
        "3/8",
        "2/7"
      ],
      "answer": 3,
      "explanation": "Answer (D). Fix A; B is equally likely to be in any of the other 7 seats, 2 of which are adjacent: 2/7. Why the others are wrong: (A) 2/n = 2/8 is the answer for a row of 8 seats (the two end seats have only one neighbour). (B) Counts only one neighbouring seat. (C) No counting argument yields 3 favourable seats.",
      "difficulty": "medium",
      "source": "M23"
    },
    {
      "question": "Four hats are returned to four owners uniformly at random. P(nobody gets their own hat) =",
      "options": [
        "3/8",
        "1/e ≈ 0.368",
        "5/8",
        "1/4"
      ],
      "answer": 0,
      "explanation": "Answer (A). There are 9 derangements of 4 objects out of 24 permutations: 9/24 = 3/8. Why the others are wrong: (B) This is the limit as n → ∞, not the exact value for n = 4. (C) This is P(at least one match) = 1 − 3/8. (D) No count gives 6 derangements.",
      "difficulty": "medium",
      "source": "M24"
    }
  ],
  "de-morgan": [
    {
      "question": "(A ∩ B)ᶜ equals",
      "options": [
        "Aᶜ ∪ Bᶜ",
        "Aᶜ ∩ Bᶜ",
        "A ∪ B",
        "Aᶜ ∩ B"
      ],
      "answer": 0,
      "explanation": "Answer (A). De Morgan: “not both” is “at least one fails”. Why the others are wrong: (B) Aᶜ ∩ Bᶜ = (A ∪ B)ᶜ is “neither”; it is the complement of the union. (C) A ∪ B is not related; e.g. if A = B = Ω then (A ∩ B)ᶜ = ∅ but A ∪ B = Ω. (D) Only one of the ways “not both” can happen.",
      "difficulty": "easy",
      "source": "E11"
    },
    {
      "question": "The complement of A∪B is",
      "options": [
        "Aᶜ∪Bᶜ",
        "A∩B",
        "Aᶜ∩Bᶜ",
        "Aᶜ∩B"
      ],
      "answer": 2,
      "explanation": "Answer (C). Not (A or B) means neither A nor B: both complements must occur. Why the others are wrong: (A) Aᶜ ∪ Bᶜ means “not A or not B”. That is the complement of A ∩ B, not of A ∪ B. (B) A ∩ B means both occur, which is the opposite of neither occurring. (D) Aᶜ ∩ B requires B to occur, but “neither” needs B to fail as well.",
      "difficulty": "easy",
      "source": "legacy-177"
    },
    {
      "question": "“Not both A and B” is",
      "options": [
        "Aᶜ∩Bᶜ",
        "A∩B",
        "A∪B",
        "Aᶜ∪Bᶜ"
      ],
      "answer": 3,
      "explanation": "Answer (D). The complement of an intersection is the union of the complements: at least one of A or B fails. Why the others are wrong: (A) This says neither occurs, which is stronger than “not both”. (B) This says both occur, the opposite of the statement. (C) This says at least one occurs, which is also true when both happen.",
      "difficulty": "easy",
      "source": "legacy-178"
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
    }
  ],
  "equally-likely": [
    {
      "question": "A fair coin is tossed three times. P(at most two heads) =",
      "options": [
        "7/8",
        "3/4",
        "1/2",
        "5/8"
      ],
      "answer": 0,
      "explanation": "Answer (A). Complement of “three heads”: 1 − 1/8 = 7/8. Why the others are wrong: (B) Treats the four values 0,1,2,3 of the head count as equally likely (so 3/4). (C) Looks at “at most one head” (4/8), which is a different event. (D) Has no derivation; it would correspond to 5 of the 8 outcomes, but 7 outcomes qualify.",
      "difficulty": "easy",
      "source": "E97"
    },
    {
      "question": "Two people are born on days chosen uniformly from 365 days. P(same birthday) =",
      "options": [
        "2/365",
        "1/730",
        "1/365²",
        "1/365"
      ],
      "answer": 3,
      "explanation": "Answer (D). Fix the first birthday; the second must match it: 1/365. Why the others are wrong: (A) Adds a second “chance”; there is only one way for the second person to match. (B) Halves incorrectly; no symmetry argument supports it. (C) This is the probability that both are born on one specific date.",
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
        "1/2",
        "1/3",
        "1/6",
        "5/12"
      ],
      "answer": 3,
      "explanation": "Answer (D). Ties have probability 1/6; by symmetry the remaining 5/6 splits evenly: 5/12 (or count 15 of 36 pairs). Why the others are wrong: (A) Ignores the possibility of ties. (B) No count gives 12 pairs. (C) This is the probability of a tie.",
      "difficulty": "medium",
      "source": "E64"
    },
    {
      "question": "A two-digit number 10 ≤ N ≤ 99 is chosen uniformly at random. P(N divisible by 5 or 7) =",
      "options": [
        "29/90",
        "31/90",
        "1/3",
        "7/18"
      ],
      "answer": 0,
      "explanation": "Answer (A). Multiples of 5: 18; multiples of 7 (14,...,98): 13; both (35,70): 2. Inclusion–exclusion: 18 + 13 − 2 = 29. Why the others are wrong: (B) 18 + 13 = 31 double-counts 35 and 70. (C) 30/90 would need 30 numbers; the count is 29. (D) 35/90 has no derivation here.",
      "difficulty": "medium",
      "source": "E94"
    },
    {
      "question": "Two fair dice are rolled. What is the probability that the sum is 7 or 11?",
      "options": [
        "1/6",
        "2/11",
        "7/36",
        "2/9"
      ],
      "answer": 3,
      "explanation": "Answer (D). Sum 7 has 6 ordered pairs and sum 11 has 2 ((5,6) and (6,5)). They cannot happen together, so P = (6 + 2)/36 = 2/9. Why the others are wrong: (A) Counts only the sum 7 (6 of 36) and forgets 11. (B) Treats the 11 possible sums 2 to 12 as equally likely, so 2 of 11. The 36 ordered pairs are the equally likely outcomes. (C) Counts the sum 11 as 1 outcome. It has two: (5,6) and (6,5).",
      "difficulty": "medium",
      "source": "repair-143"
    },
    {
      "question": "Three fair dice are rolled. P(sum = 10) =",
      "options": [
        "1/36",
        "25/216",
        "1/8",
        "1/6"
      ],
      "answer": 2,
      "explanation": "Answer (C). There are 27 ordered triples with sum 10 (six unordered patterns weighted by their number of orderings): 27/216 = 1/8. Why the others are wrong: (A) This is 6/216: counts only the six unordered decompositions. (B) This is P(sum = 9). (D) Has no derivation; 36 favourable triples is too many.",
      "difficulty": "medium",
      "source": "M34"
    },
    {
      "question": "Three fair dice are rolled. P(the maximum is exactly 4) =",
      "options": [
        "1/6",
        "8/27",
        "1/72",
        "37/216"
      ],
      "answer": 3,
      "explanation": "Answer (D). P(max ≤ 4) − P(max ≤ 3) = (64−27)/(216) = 37/216. Why the others are wrong: (A) Assumes the maximum is uniform on {1,...,6}; it is not. (B) This is P(max ≤ 4) = 64/216, which includes smaller maxima. (C) 3/216 counts only the outcomes with exactly one 4 and two lower values in a fixed pattern; it omits most cases.",
      "difficulty": "medium",
      "source": "M35"
    },
    {
      "question": "Three dice give a, b, c for ax² + bx + c = 0. P(real roots) =",
      "options": [
        "1/6",
        "1/4",
        "43/216",
        "5/216"
      ],
      "answer": 2,
      "explanation": "Answer (C). Count pairs (a,c) with ac ≤ b²/4 for b = 1,...,6: 0 + 1 + 3 + 8 + 14 + 17 = 43 of 216. Why the others are wrong: (A) Has no derivation. (B) Would be 54 favourable triples, too many. (D) This is the probability of equal roots (b² = 4ac).",
      "difficulty": "medium",
      "source": "M38"
    },
    {
      "question": "Two fair dice are rolled. P(the sum is prime) =",
      "options": [
        "5/12",
        "5/11",
        "1/2",
        "7/18"
      ],
      "answer": 0,
      "explanation": "Answer (A). Prime sums 2,3,5,7,11 occur 1 + 2 + 4 + 6 + 2 = 15 times: 15/36 = 5/12. Why the others are wrong: (B) Treats the 11 sums as equally likely (5 prime out of 11). (C) Overcounts; it would need 18 favourable pairs. (D) 14/36 misses one of the 15 favourable pairs (e.g. forgets (1,1)).",
      "difficulty": "medium",
      "source": "M39"
    },
    {
      "question": "Two fair dice are rolled. P(the numbers differ by exactly 2) =",
      "options": [
        "1/9",
        "1/6",
        "2/9",
        "5/18"
      ],
      "answer": 2,
      "explanation": "Answer (C). Ordered pairs: (1,3),(2,4),(3,5),(4,6) and their reverses: 8 of 36: 2/9. Why the others are wrong: (A) Counts only the 4 unordered pairs and divides by 36 ordered outcomes. (B) This is the probability of a tie (difference 0). (D) This is the probability of a difference of exactly 1 (10 pairs).",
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
        "Different sums arise from different numbers of ordered pairs",
        "Dice sums are continuous quantities, not discrete",
        "The two dice are dependent on each other"
      ],
      "answer": 1,
      "explanation": "Answer (B). For example, sum 2 has one ordered pair, while sum 7 has six. Equal likelihood applies to elementary ordered pairs, not to the coarser sum categories. Why the others are wrong: (A) Eleven sums is a small number. The problem is not how many there are but that they are not equally likely. (C) A sum of two dice takes only the whole-number values 2 to 12, so it is discrete. (D) Each die is rolled on its own, so knowing one die tells you nothing about the other. The sums are unequal because of how many pairs produce each.",
      "difficulty": "hard",
      "source": "legacy-114"
    }
  ],
  "events-operations": [
    {
      "question": "If A ⊆ B, which statement is always true?",
      "options": [
        "A ∩ B = A",
        "P(A) ≥ P(B)",
        "A ∪ B = A",
        "A ∩ B = ∅"
      ],
      "answer": 0,
      "explanation": "Answer (A). Every outcome of A lies in B, so the intersection is all of A. Why the others are wrong: (B) The inequality is reversed; monotonicity gives P(A) ≤ P(B). (C) Correct would be A ∪ B = B; A ∪ B = A holds only if B = A. (D) A ∩ B = ∅ would say the events are disjoint, which contradicts A ⊆ B unless A = ∅.",
      "difficulty": "easy",
      "source": "E6"
    },
    {
      "question": "The indicator function of A ∩ B equals",
      "options": [
        "1_A + 1_B",
        "max(1_A, 1_B)",
        "1_A · 1_B",
        "|1_A − 1_B|"
      ],
      "answer": 2,
      "explanation": "Answer (C). The product is 1 exactly when both indicators are 1, i.e. when both events occur. Why the others are wrong: (A) The sum can equal 2; it is not an indicator. (B) The maximum is the indicator of A ∪ B. (D) This is the indicator of A △ B (exactly one occurs).",
      "difficulty": "easy",
      "source": "E25"
    },
    {
      "question": "The indicator function of Aᶜ is",
      "options": [
        "1_A",
        "1 + 1_A",
        "1 − 1_A",
        "−1_A"
      ],
      "answer": 2,
      "explanation": "Answer (C). Where 1_A = 1 we need 0 and where 1_A = 0 we need 1: 1 − 1_A. Why the others are wrong: (A) This is the indicator of A itself, the opposite. (B) Takes the value 2 on A, which is not an indicator. (D) Takes values 0 and −1; not an indicator.",
      "difficulty": "easy",
      "source": "E70"
    },
    {
      "question": "For events A and B, the event “A occurs but B does not” is",
      "options": [
        "A ∩ B",
        "A \\ B",
        "A ∪ Bᶜ",
        "Aᶜ ∩ B"
      ],
      "answer": 1,
      "explanation": "Answer (B). “A but not B” is A ∩ Bᶜ = A \\ B. Why the others are wrong: (A) A ∩ B_cmeans both occur. (C) A ∪ B occurs whenever A occurs or B fails; it includes outcomes where both occur. (D) This is “B occurs but A does not”, the roles are swapped.",
      "difficulty": "easy",
      "source": "E3"
    },
    {
      "question": "The event “exactly one of A and B occurs” is",
      "options": [
        "(A ∪ B) ∪ (A ∩ B)",
        "(A ∪ B) ∩ (A ∩ B)",
        "(A ∪ B) \\ (A ∩ B)",
        "(A ∩ B)ᶜ"
      ],
      "answer": 2,
      "explanation": "Answer (C). Remove the outcomes where both occur from the outcomes where at least one occurs; this is the symmetric difference A △ B. Why the others are wrong: (A) A ∪ B also contains outcomes where both occur. (B) This is “both occur”, the opposite extreme. (D) (A ∩ B)ᶜ is “not both”, which also includes the outcomes where neither occurs.",
      "difficulty": "easy",
      "source": "E4"
    },
    {
      "question": "For events A, B, the event (A \\ B) ∪ (A ∩ B) equals",
      "options": [
        "A ∩ (A ∪ B)",
        "B ∩ (A ∪ B)",
        "A ∪ B",
        "Aᶜ ∪ (A ∩ B)"
      ],
      "answer": 0,
      "explanation": "Answer (A). Splitting: A = (A ∩ Bᶜ) ⊔ (A ∩ B). Why the others are wrong: (B) This simplifies to B, which is not equal to A in general. (C) This also contains the outcomes of B that are outside A. (D) This contains all of Aᶜ, so it has outcomes outside A and cannot equal A.",
      "difficulty": "easy",
      "source": "E88"
    }
  ],
  "exhaustive-partitions": [
    {
      "question": "A partition of a sample space Ω is a collection of events that are",
      "options": [
        "pairwise disjoint",
        "such that their union is Ω",
        "equally likely",
        "pairwise disjoint and with union Ω"
      ],
      "answer": 3,
      "explanation": "Answer (D). “Exactly one occurs” requires both conditions: at most one (disjoint) and at least one (exhaustive). Why the others are wrong: (A) Disjointness alone allows gaps; some outcomes might lie in none of the events. (B) Exhaustiveness alone allows overlaps; an outcome might lie in several. (C) A partition need not have equal probabilities.",
      "difficulty": "easy",
      "source": "E10"
    },
    {
      "question": "A₁, A₂, A₃ partition Ω with probabilities 0.2, 0.5, 0.3. For an event B, P(B ∩ Aᵢ) = 0.1, 0.25, 0.15 respectively. Then P(B) =",
      "options": [
        "0.3",
        "1.0",
        "0.25",
        "0.5"
      ],
      "answer": 3,
      "explanation": "Answer (D). P(B) = Σᵢ P(B ∩ Aᵢ) = 0.1 + 0.25 + 0.15 = 0.5 (decomposition along a partition). Why the others are wrong: (A) No such combination; it is neither a sum nor a weighted average of the given numbers. (B) This is Σᵢ P(Aᵢ), the probability of Ω. (C) Uses only the middle piece; B meets all three parts of the partition.",
      "difficulty": "easy",
      "source": "E53"
    },
    {
      "question": "One die is rolled. Which collection of events is exhaustive but not mutually exclusive?",
      "options": [
        "{1, 2, 3}, {3, 4, 5, 6}",
        "{1, 2}, {3, 4}",
        "{1, 2}, {3, 4}, {5, 6}",
        "“odd”, “even”"
      ],
      "answer": 0,
      "explanation": "Answer (A). The union is {1,...,6} (exhaustive) but both events contain 3 (overlap). Why the others are wrong: (B) Not exhaustive: 5 and 6 are missing. (C) A partition: exhaustive and mutually exclusive. (D) Also a partition: exactly one of “odd”, “even” always occurs.",
      "difficulty": "easy",
      "source": "E9"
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
      "question": "Which of the following is a partition of Ω = {1, 2, 3, 4, 5, 6}?",
      "options": [
        "{1, 2}, {2, 3, 4}, {5, 6}",
        "{1, 2}, {3, 4}",
        "{1, 2, 3}, {3, 4, 5}, {6}",
        "{1, 2}, {3, 4}, {5, 6}"
      ],
      "answer": 3,
      "explanation": "Answer (D). The three sets are disjoint and their union is Ω. Why the others are wrong: (A) 2 belongs to two of the sets, so they are not disjoint. (B) Not exhaustive; 5 and 6 are in no set. (C) 3 belongs to two sets; not disjoint.",
      "difficulty": "easy",
      "source": "E51"
    },
    {
      "question": "A and B are mutually exclusive and exhaustive events with P(A) = P(B) = 0.5. Then P(A ∪ B) =",
      "options": [
        "1.00",
        "0.50",
        "0.25",
        "0.00"
      ],
      "answer": 0,
      "explanation": "Answer (A). Exhaustive means A ∪ B = Ω, so the probability is 1 (consistent with 0.5 + 0.5 for disjoint events). Why the others are wrong: (B) Takes only one of the two events. (C) The product 0.5 × 0.5; not relevant to a union. (D) This would be P(A ∩ B), which is 0 by disjointness, but the question asks about the union.",
      "difficulty": "easy",
      "source": "E72"
    }
  ],
  "geometric-probability": [
    {
      "question": "(X, Y ) is uniform on the unit square. P(X + Y < 1) =",
      "options": [
        "1/4",
        "1",
        "3/4",
        "1/2"
      ],
      "answer": 3,
      "explanation": "Answer (D). The region below the diagonal is a triangle with area 1/2. Why the others are wrong: (A) 1/4 is the area of the small square [0, 1/2]²; it is unrelated to this region. (B) Would require every point to lie below the diagonal. (C) The diagonal x + y = 1 splits the square into two equal triangles, so the region is exactly half, not three quarters.",
      "difficulty": "easy",
      "source": "E81"
    },
    {
      "question": "A dart lands uniformly on a disc of radius 2. P(it lands within distance 1 of the centre) =",
      "options": [
        "1/2",
        "1/4",
        "1/8",
        "1/3"
      ],
      "answer": 1,
      "explanation": "Answer (B). Probability is the ratio of areas: π·1²/(π·2²) = 1/4. Why the others are wrong: (A) Compares radii (1/2) instead of areas. (C) Cubing the ratio of radii is not meaningful in two dimensions. (D) No ratio of areas or lengths gives 1/3.",
      "difficulty": "easy",
      "source": "E82"
    },
    {
      "question": "U is uniform on [0, 1]. P(0.2 < U < 0.7) =",
      "options": [
        "0.5",
        "0.7",
        "0.2",
        "0.9"
      ],
      "answer": 0,
      "explanation": "Answer (A). The probability is the length of the interval: 0.7 − 0.2 = 0.5. Why the others are wrong: (B) This is P(U < 0.7). (C) This is P(U < 0.2). (D) Adds the endpoints instead of subtracting.",
      "difficulty": "easy",
      "source": "E78"
    },
    {
      "question": "A point is chosen uniformly in the unit square. P(it is within distance 1/4 of at least one side) =",
      "options": [
        "1/4",
        "1/2",
        "7/16",
        "3/4"
      ],
      "answer": 3,
      "explanation": "Answer (D). Complement: the point is farther than 1/4 from all sides, i.e. in the inner square [1/4, 3/4]² of area 1/4. So 1 − 1/4 = 3/4. Why the others are wrong: (A) This is the area of the inner square (the complement), not of the boundary strip. (B) Would correspond to a strip of width 1/2; the inner square has side 1/2, not area 1/2. (C) This is P(|X − Y| < 1/4) = 1 − (3/4)², a different event.",
      "difficulty": "medium",
      "source": "M9"
    },
    {
      "question": "X, Y are uniform on [0, 1]². P(X + Y > 1.5) =",
      "options": [
        "1/4",
        "1/8",
        "1/2",
        "3/8"
      ],
      "answer": 1,
      "explanation": "Answer (B). The region is a right triangle in the corner (1,1) with legs 1/2: area 1/2 · 1/2 · 1/2 = 1/8. Why the others are wrong: (A) This is the area of a square with side 1/2, not of the triangle cut off. (C) This is P(X + Y > 1). (D) No region of the square of this shape has area 3/8.",
      "difficulty": "medium",
      "source": "M10"
    },
    {
      "question": "A stick of length 1 is broken at a uniformly random point. P(the shorter piece is shorter than 1/4 ) =",
      "options": [
        "1/4",
        "1/2",
        "1/3",
        "3/4"
      ],
      "answer": 1,
      "explanation": "Answer (B). The break point U satisfies min(U,1 − U) < 1/4 iff U < 1/4 or U > 3/4: probability 1/4 + 1/4 = 1/2. Why the others are wrong: (A) Counts only one end of the stick. (C) No region has length 1/3 here. (D) Has no derivation; the complement (shorter piece ≥ 1/4) has probability 1/2, not 1/4.",
      "difficulty": "medium",
      "source": "M11"
    },
    {
      "question": "A stick is broken at two independent uniformly random points. The probability that the three pieces can form a triangle is",
      "options": [
        "1/4",
        "1/2",
        "1/3",
        "1/8"
      ],
      "answer": 0,
      "explanation": "Answer (A). A triangle forms iff every piece is shorter than 1/2. The complement is the union of three disjoint events each of probability 1/4 (some piece ≥ 1/2), so P = 1 − 3/4 = 1/4. Why the others are wrong: (B) Too large: three disjoint bad events of probability 1/4 each make the triangle fail with probability 3/4. (C) No derivation gives 1/3; the three bad events have total probability 3/4, leaving 1/4. (D) Too small; it would need the three bad events to cover 7/8.",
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
      "explanation": "Answer (A). The chord is longer than 3 iff its midpoint is within distance 1/2 of the centre: area ratio (π/4)/π = 1/4. Why the others are wrong: (B) This is the answer for the “two random endpoints” model. (C) This is the answer for the “random distance along a radius” model. (D) No standard model gives 1/6.",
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
        "Circle area is not well-defined",
        "The chord length is random only in discrete models",
        "Different procedures induce different probability measures on chords",
        "All uniform distributions on a circle are identical"
      ],
      "answer": 2,
      "explanation": "Answer (C). Uniform endpoints, uniform radial distance and uniform midpoint-by-area are different random experiments and therefore induce different distributions on chords. Why the others are wrong: (A) The area of a circle is perfectly well defined. The ambiguity is in what “a random chord” means. (B) A chord’s length is random in every model. The issue is not discreteness but how the randomness is specified. (D) Uniform endpoints, uniform radial distance and uniform midpoints in the disc give different chord distributions, so this statement is false.",
      "difficulty": "hard",
      "source": "legacy-163"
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
      "question": "Eight people are split into two unlabelled teams of 4. How many splits are there?",
      "options": [
        "70",
        "35",
        "24",
        "8"
      ],
      "answer": 1,
      "explanation": "Answer (B). C(8, 4) = 70 counts each split twice, once for each way of naming the teams, so divide by 2 to get 35. Why the others are wrong: (A) C(8, 4) = 70 counts each split twice, because swapping the names of the two teams gives the same split. (C) 24 = 4! is the number of orderings inside one team, not the number of ways to split the group. (D) 8 is the number of people. It is not a count of splits.",
      "difficulty": "easy",
      "source": "legacy-69"
    },
    {
      "question": "How many distinct arrangements are there of the letters in ALLOY?",
      "options": [
        "120",
        "30",
        "20",
        "60"
      ],
      "answer": 3,
      "explanation": "Answer (D). 5 letters with the L repeated twice: 5! / 2! = 120 / 2 = 60. Why the others are wrong: (A) 5! = 120 treats the two L’s as different letters. Swapping them gives the same word, so divide by 2!. (B) 30 = 5!/4 divides by the wrong number. Only the two L’s repeat, so the divisor is 2! = 2. (C) 20 = 5!/3! divides by 3!, as if three letters were repeated. Only the L is repeated, twice.",
      "difficulty": "easy",
      "source": "legacy-68"
    },
    {
      "question": "A signal is 7 flags in a row: 3 red, 2 green, 2 yellow, with same-coloured flags identical. How many different signals?",
      "options": [
        "5,040",
        "420",
        "210",
        "35"
      ],
      "answer": 2,
      "explanation": "Answer (C). 7! / (3! × 2! × 2!) = 5,040 / 24 = 210. Why the others are wrong: (A) 7! = 5,040 treats flags of the same colour as different. Identical flags must be divided out. (B) 7!/(3! 2!) = 420 divides out the reds and the greens but forgets the two identical yellow flags (another 2!). (D) C(7, 3) = 35 only chooses the places of the 3 red flags. It ignores how the green and yellow flags fill the other 4 places.",
      "difficulty": "easy",
      "source": "legacy-70"
    },
    {
      "question": "The letters of BOOK are arranged in a uniformly random way among the distinct arrangements. P(the first letter is O) =",
      "options": [
        "1/4",
        "1/2",
        "1/3",
        "3/4"
      ],
      "answer": 1,
      "explanation": "Answer (B). There are (4!)/(2!) = 12 distinct arrangements; those starting with O: arrangements of {B,O,K}, 3! = 6. So 6/12 = 1/2. (Labelled letters: 2 of 4 letters are O.) Why the others are wrong: (A) Counts only one of the two O’s. (C) Treats the three distinct letters B,O,K as equally likely first letters; O is twice as likely because it appears twice. (D) No count supports 9 favourable arrangements.",
      "difficulty": "medium",
      "source": "M25"
    }
  ],
  "mutually-exclusive": [
    {
      "question": "Events A, B are mutually exclusive with positive probabilities. Which statement is guaranteed?",
      "options": [
        "A and B are independent",
        "P(A ∩ B) = P(A)P(B)",
        "P(A ∪ B) = P(A) + P(B)",
        "A ⊆ B"
      ],
      "answer": 2,
      "explanation": "Answer (C). Disjointness gives P(A ∩ B) = 0, so inclusion–exclusion reduces to simple addition. Why the others are wrong: (A) Disjoint events with positive probabilities are dependent: knowing A occurred rules out B. (B) Here P(A ∩ B) = 0 ≠ P(A)P(B) > 0. (D) Inclusion would force A ∩ B = A ≠ ∅, contradicting disjointness.",
      "difficulty": "easy",
      "source": "E33"
    },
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
      "question": "One die is rolled. Which pair of events is mutually exclusive?",
      "options": [
        "“even” and “greater than 4”",
        "“less than 3” and “greater than 4”",
        "“odd” and “prime”",
        "“at most 3” and “at least 3”"
      ],
      "answer": 1,
      "explanation": "Answer (B). {1,2} ∩ {5,6} = ∅. Why the others are wrong: (A) 6 is both even and greater than 4. (C) 3 and 5 are both odd and prime. (D) 3 satisfies both.",
      "difficulty": "easy",
      "source": "E8"
    },
    {
      "question": "Events A, B are mutually exclusive with P(A) = 0.2 and P(B) = 0.5. Then P(A ∪ B) =",
      "options": [
        "0.1",
        "0.3",
        "0.5",
        "0.7"
      ],
      "answer": 3,
      "explanation": "Answer (D). For disjoint events probabilities add: 0.2 + 0.5 = 0.7. Why the others are wrong: (A) The product 0.2 × 0.5 applies to independent intersections, not to unions of disjoint events. (B) Subtracts; the subtraction in inclusion–exclusion removes P(A ∩ B), which is 0 here. (C) Takes only the larger one; ignores A.",
      "difficulty": "easy",
      "source": "E13"
    },
    {
      "question": "If P(A)=0.25 and P(B)=0.15 and A,B are disjoint, P(A ∪ B) is",
      "options": [
        "0.10",
        "0.0375",
        "0.25",
        "0.40"
      ],
      "answer": 3,
      "explanation": "Answer (D). For disjoint events, add the probabilities: 0.25+0.15=0.40. Why the others are wrong: (A) This is P(A) − P(B), a subtraction. For disjoint events the probabilities are added. (B) This is the product 0.25 × 0.15, which belongs to independent events. It is not the probability of a union of disjoint events. (C) This is P(A) alone. It leaves out the probability of B.",
      "difficulty": "easy",
      "source": "legacy-29"
    },
    {
      "question": "Consider three events A, B, C. (I) If they are pairwise disjoint then A∩B∩C = ∅. (II) If A∩B∩C = ∅ then they are pairwise disjoint. (III) If they are pairwise disjoint then P(A ∪ B ∪ C) = P(A) + P(B) + P(C). Which statements are true?",
      "options": [
        "II only",
        "I and II only",
        "I and III only",
        "II and III only"
      ],
      "answer": 2,
      "explanation": "Answer (C). (I) pairwise disjoint implies even A ∩ B = ∅, so the triple intersection is empty. (III) is finite additivity. (II) is false: {1,2},{2,3},{1,3} have empty triple intersection but pairwise overlap. Why the others are wrong: (A) Statement (II) is false, and (I), (III) are true. (B) (II) is false; (III) is true. (D) (II) is false; (I) is true.",
      "difficulty": "medium",
      "source": "M4"
    }
  ],
  "probability-counting": [
    {
      "question": "A fair die is rolled four times. The probability of at least one six is",
      "options": [
        "4/6",
        "1 − (5/6)⁴",
        "(1/6)⁴",
        "1 − (1/6)⁴"
      ],
      "answer": 1,
      "explanation": "Answer (B). Complement: no six has probability (5/6)⁴. Why the others are wrong: (A) Adds four probabilities of 1/6; overlaps are double-counted, and the formula would exceed 1 for 7 rolls. (C) This is P(four sixes). (D) This is P(not four sixes), not “at least one six”.",
      "difficulty": "easy",
      "source": "E40"
    },
    {
      "question": "A fair die is rolled three times. P(at least one six) =",
      "options": [
        "1/2",
        "91/216",
        "125/216",
        "1/216"
      ],
      "answer": 1,
      "explanation": "Answer (B). Complement trick: no six in three rolls has 5³ = 125 of 216 outcomes, so 1 − 125/216 = 91/216. Why the others are wrong: (A) 3 · 1/6 = 1/2 adds overlapping events (several sixes) without correcting. (C) This is P(no six). (D) This is P(three sixes).",
      "difficulty": "easy",
      "source": "E36"
    },
    {
      "question": "A fair coin is tossed 5 times. P(at least one head) =",
      "options": [
        "1/32",
        "5/32",
        "31/32",
        "1/2"
      ],
      "answer": 2,
      "explanation": "Answer (C). Only TTTTT has no head: 1 − 1/32 = 31/32. Why the others are wrong: (A) This is the probability of no head. (B) This is P(exactly one head) = (5/1)/32, not “at least one”. (D) Looks at one toss only.",
      "difficulty": "easy",
      "source": "E41"
    },
    {
      "question": "Three fair dice are rolled. P(at least two show the same number) =",
      "options": [
        "1/2",
        "5/9",
        "1/6",
        "4/9"
      ],
      "answer": 3,
      "explanation": "Answer (D). Complement: all different, 120/216 = 5/9; so the answer is 1 − 5/9 = 4/9. Why the others are wrong: (A) No count gives 108 favourable outcomes. (B) This is P(all different). (C) This is the probability that two specific dice agree, which is smaller than the event “some two of the three agree”.",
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
        "4",
        "5",
        "6"
      ],
      "answer": 1,
      "explanation": "Answer (B). 1 − (5/6)³ ≈ 0.421 but 1 − (5/6)⁴ ≈ 0.518 > 1/2. Why the others are wrong: (A) n = 3 gives only 0.421. (C) n = 5 works but is not the smallest. (D) The expected number of sixes in 6 rolls is 1, but the probability of at least one is 0.665; the threshold is reached earlier.",
      "difficulty": "medium",
      "source": "M50"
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
    }
  ],
  "properties": [
    {
      "question": "Four events A₁, . . . , A₄ have probabilities 0.1, 0.2, 0.15, 0.05. A valid upper bound for P(A₁ ∪ A₂ ∪ A₃ ∪ A₄) with no other information is",
      "options": [
        "0.00015",
        "0.2",
        "0.65",
        "0.5"
      ],
      "answer": 3,
      "explanation": "Answer (D). Union bound: 0.1 + 0.2 + 0.15 + 0.05 = 0.5. Why the others are wrong: (A) The product of the four probabilities (as if all occurred together); unrelated to a union. (B) The largest single probability is a lower bound for the union, not an upper bound. (C) Not the sum of the given numbers.",
      "difficulty": "easy",
      "source": "E73"
    },
    {
      "question": "For any two events A, B, which statement is always true?",
      "options": [
        "P(A ∩ B) ≥ P(A)P(B)",
        "P(A ∩ B) ≥ max(P(A), P(B))",
        "P(A ∩ B) = P(A)P(B)",
        "P(A ∩ B) ≤ min(P(A), P(B))"
      ],
      "answer": 3,
      "explanation": "Answer (D). A ∩ B ⊆ A and A ∩ B ⊆ B, so monotonicity gives both bounds. Why the others are wrong: (A) False for disjoint events of positive probability: 0 < P(A)P(B). (B) Reversed: the intersection is at most the smaller of the two. (C) True only for independent events (Chapter 4), not in general.",
      "difficulty": "easy",
      "source": "E29"
    },
    {
      "question": "P(A) = 0.5, P(B) = 0.6, P(A ∪ B) = 0.8. The probability that exactly one of A, B occurs is",
      "options": [
        "0.3",
        "0.5",
        "0.8",
        "0.2"
      ],
      "answer": 1,
      "explanation": "Answer (B). P(A ∩ B) = 0.5 + 0.6 − 0.8 = 0.3, and P(A △ B) = P(A ∪ B) − P(A ∩ B) = 0.5. Why the others are wrong: (A) This is P(A ∩ B). (C) This is P(A ∪ B), which includes “both”. (D) This is P(A \\ B), only one of the two “exactly one” cases.",
      "difficulty": "easy",
      "source": "M16"
    },
    {
      "question": "P(A) = 0.7, P(B) = 0.6. The smallest possible value of P(A ∩ B) is",
      "options": [
        "0",
        "0.42",
        "0.3",
        "0.6"
      ],
      "answer": 2,
      "explanation": "Answer (C). P(A ∩ B) = P(A) + P(B) − P(A ∪ B) ≥ 0.7 + 0.6 − 1 = 0.3. Why the others are wrong: (A) Disjoint events would have total probability 1.3 > 1, impossible. (B) The value under independence; it is allowed but not the minimum. (D) This is the maximum possible value (case B ⊆ A).",
      "difficulty": "medium",
      "source": "E32"
    },
    {
      "question": "P(A) = P(B) = P(C) = 0.5, every pairwise intersection has probability 0.2, and P(A ∩ B ∩ C) = 0.1. Then P(A ∪ B ∪ C) =",
      "options": [
        "0.9",
        "1.1",
        "1.0",
        "0.7"
      ],
      "answer": 2,
      "explanation": "Answer (C). 1.5 − 3(0.2) + 0.1 = 1.0. Why the others are wrong: (A) Omits the triple-intersection term (1.5 − 0.6 = 0.9). (B) Exceeds 1; arises from subtracting too little (1.5 − 0.5 + 0.1); not a probability. (D) Over-subtracts; plugging into inclusion–exclusion gives 1.0.",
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
        "0.95",
        "0.8",
        "0.2"
      ],
      "answer": 2,
      "explanation": "Answer (C). Bonferroni: P(⋂Aᵢ) ≥ 1 − ΣP(Aᶜᵢ) = 1 − 4(0.05) = 0.8. Why the others are wrong: (A) 0.95⁴ ≈ 0.8145 holds only if the events are independent; with dependence the probability can be as low as 0.8. (B) This is an upper bound (P(⋂) ≤ minP(Aᵢ)), not a lower bound. (D) This is the union-bound upper limit on the probability that some event fails (4 × 0.05), not a bound on all four occurring.",
      "difficulty": "medium",
      "source": "M7"
    },
    {
      "question": "Which of the following is a sufficient and necessary condition for equality in the union bound P(⋃ᵢ Aᵢ) = Σᵢ P(Aᵢ) (for finitely many events)?",
      "options": [
        "The events are mutually independent",
        "The events are all identical to each other",
        "All pairwise intersections have probability 0",
        "The events are exhaustive, i.e. their union is Ω"
      ],
      "answer": 2,
      "explanation": "Answer (C). The union bound is tight iff the overlaps are null, i.e. events are pairwise disjoint almost surely. Why the others are wrong: (A) Independent events of positive probability overlap, so there is a strict inequality. (B) Equal events with positive probability give P(⋃Aᵢ) = P(A₁) < ΣP(Aᵢ). (D) Exhaustiveness says nothing about overlaps.",
      "difficulty": "medium",
      "source": "M28"
    },
    {
      "question": "Five events each have probability 0.2 and each of the ten pairs has intersection probability 0.02. Bonferroni’s second inequality gives the guaranteed lower bound P(⋃ Aᵢ) ≥",
      "options": [
        "1.0",
        "0.2",
        "0.8",
        "0.9"
      ],
      "answer": 2,
      "explanation": "Answer (C). Σ P(Aᵢ) − Σᵢ<ⱼ P(Aᵢ ∩ Aⱼ) = 1.0 − 10(0.02) = 0.8. Why the others are wrong: (A) This is the union-bound upper limit 5 × 0.2. (B) Only the largest single probability; much weaker than the Bonferroni bound. (D) Has no derivation from the given data.",
      "difficulty": "medium",
      "source": "M30"
    },
    {
      "question": "P(A) = 0.8, P(B) = 0.7. The smallest possible value of P(A ∩ B) is",
      "options": [
        "0.5",
        "0.56",
        "0.7",
        "0.1"
      ],
      "answer": 0,
      "explanation": "Answer (A). P(A ∩ B) ≥ 0.8 + 0.7 − 1 = 0.5. Why the others are wrong: (B) The value if the events were independent; it is possible but not minimal. (C) This is the largest possible value (B ⊆ A). (D) Has no basis; the correct combination is 0.8 + 0.7 − 1.",
      "difficulty": "medium",
      "source": "M31"
    },
    {
      "question": "Three events satisfy P(A₁) + P(A₂) + P(A₃) = 2.3. The strongest statement guaranteed for P(A₁ ∩ A₂ ∩ A₃) is",
      "options": [
        "P(A₁ ∩ A₂ ∩ A₃) ≥ 0.7",
        "P(A₁ ∩ A₂ ∩ A₃) ≥ 0.1",
        "P(A₁ ∩ A₂ ∩ A₃) = 0.3",
        "P(A₁ ∩ A₂ ∩ A₃) ≥ 0.3"
      ],
      "answer": 3,
      "explanation": "Answer (D). Bonferroni: P(⋂) ≥ 1 − ΣP(Aᶜᵢ) = 1 − (3 − 2.3) = 0.3, and this is attainable (when the complements are disjoint). Why the others are wrong: (A) Not guaranteed: if the complements are disjoint the intersection can be exactly 0.3. (B) True but weaker than 0.3; the question asks for the strongest guaranteed bound. (C) The intersection is not determined by the sum alone; it ranges up to minP(Aᵢ).",
      "difficulty": "medium",
      "source": "M41"
    },
    {
      "question": "P(A) = 0.4 and P(B) = 0.3. Which value is impossible for P(A ∪ B)?",
      "options": [
        "0.4",
        "0.75",
        "0.55",
        "0.7"
      ],
      "answer": 1,
      "explanation": "Answer (B). P(A ∪ B) ∈ [max(0.4,0.3), 0.4 + 0.3] = [0.4,0.7], so 0.75 is impossible. Why the others are wrong: (A) Attained when B ⊆ A. (C) Attained for suitable partial overlap. (D) Attained when A,B are disjoint.",
      "difficulty": "medium",
      "source": "M47"
    },
    {
      "question": "Which of these statements hold for all events A, B? (I) P(A∩B) ≥ P(A)+P(B)−1. (II) P(A∪B) ≥ max(P(A), P(B)). (III) P(A △ B) ≥ |P(A) − P(B)|. (IV) P(A ∩ B) ≤ P(A)P(B).",
      "options": [
        "Statement I only",
        "Statements I, II and III only",
        "Statements I and II only",
        "All four statements"
      ],
      "answer": 1,
      "explanation": "Answer (B). (I) is Bonferroni; (II) is monotonicity; (III) holds because P(A)−P(B) = P(A\\B)−P(B \\A). (IV) fails for A = B with P(A) = 1/2: 1/2 > 1/4. Why the others are wrong: (A) (II) and (III) are also true. (C) (III) is also true (Problem on the metric P(A △ B)). (D) (IV) is false in general; it is true only for negatively dependent events.",
      "difficulty": "medium",
      "source": "M48"
    }
  ],
  "sample-space": [
    {
      "question": "Two numbers are chosen from {1, 2, 3} without replacement and without regard to order. How many outcomes does the sample space have?",
      "options": [
        "3",
        "6",
        "9",
        "4"
      ],
      "answer": 0,
      "explanation": "Answer (A). C(3, 2) = 3: {1,2},{1,3},{2,3}. Why the others are wrong: (B) Counts ordered pairs (a,b) with a ≠ b. (C) Counts ordered pairs with replacement allowed. (D) No such count arises; the numbers selected are distinct.",
      "difficulty": "easy",
      "source": "E74"
    },
    {
      "question": "A die is rolled and a coin is flipped. How many outcomes does the (ordered) sample space contain?",
      "options": [
        "12",
        "8",
        "36",
        "6"
      ],
      "answer": 0,
      "explanation": "Answer (A). The experiment has two stages with 6 and 2 possibilities, so by the rule of product |Ω| = 6·2 = 12. Why the others are wrong: (B) Adds 6 + 2; stages combine by multiplying, not adding. (C) This is 6², the size of the sample space for two dice, not a die and a coin. (D) Counts only the die and ignores the coin.",
      "difficulty": "easy",
      "source": "E1"
    },
    {
      "question": "Two fair coins are tossed, and the outcome is recorded as an unordered multiset {HH}, {HT}, {TT}. P({HT}) =",
      "options": [
        "1/3",
        "1/2",
        "1/4",
        "2/3"
      ],
      "answer": 1,
      "explanation": "Answer (B). The multiset {HT} corresponds to two of the four equally likely ordered outcomes HT and TH: 2/4 = 1/2. Why the others are wrong: (A) Treats the three unordered outcomes as equally likely; they are not. (C) This is the probability of an ordered outcome like HT alone. (D) No outcome count supports 2/3.",
      "difficulty": "easy",
      "source": "E89"
    },
    {
      "question": "Two fair dice are rolled. How many of the 36 ordered outcomes have sum 7?",
      "options": [
        "6",
        "7",
        "5",
        "12"
      ],
      "answer": 0,
      "explanation": "Answer (A). (1,6),(2,5),(3,4),(4,3),(5,2),(6,1): six outcomes. Why the others are wrong: (B) Confuses the value 7 with the count of outcomes. (C) Misses one pair; there are 6 ordered pairs, one for each value of the first die. (D) Double-counts: {1,6} is already counted as both (1,6) and (6,1) among the 6.",
      "difficulty": "easy",
      "source": "E7"
    },
    {
      "question": "A fair coin is tossed repeatedly until the first head appears. Which is a correct sample space for the number of tosses needed (allowing for the possibility that no head ever appears, written ∞)?",
      "options": [
        "{H, T}",
        "{1, 2, . . . , 10}",
        "[0, ∞)",
        "{1, 2, 3, …} ∪ {∞}"
      ],
      "answer": 3,
      "explanation": "Answer (D). The number of tosses can be any positive integer, and in principle a head might never come, which the extra outcome ∞ records. Why the others are wrong: (A) This describes a single toss, not the number of tosses until the first head. (B) Imposes an arbitrary cap of 10 tosses; longer waits are possible, so outcomes would be missing (not exhaustive). (C) A continuous range of real numbers; the number of tosses is a whole number.",
      "difficulty": "medium",
      "source": "E2"
    },
    {
      "question": "A student claims P(sum = 2) = P(sum = 7) = 1/11 for two fair dice. The error is that",
      "options": [
        "the 11 sums are not equally likely, but the 36 ordered pairs are",
        "each sum should have probability 1/12, because the sums run from 2 to 12",
        "a sum of 2 is impossible, so the probabilities must be redistributed",
        "each sum should have probability 1/6, because a die has six faces"
      ],
      "answer": 0,
      "explanation": "Answer (A). The equally likely outcomes are the 36 ordered pairs; P(2) = 1/36, P(7) = 6/36. Why the others are wrong: (B) There are 11 sums, not 12; moreover the sums are not equally likely at all. (C) Sum 2 is possible: (1,1). (D) 1/6 is correct only for the sum 7.",
      "difficulty": "medium",
      "source": "E34"
    },
    {
      "question": "For two dice, someone uses the sample space Ω = {same, different}. Can this Ω be used to compute P(sum = 7)?",
      "options": [
        "No, “sum = 7” cannot be written in terms of Ω",
        "Yes, because 7 is the most likely sum with two dice",
        "Yes, provided both dice are fair and independent",
        "Yes, by taking P(different) = 5/6 as P(sum = 7)"
      ],
      "answer": 0,
      "explanation": "Answer (A). Outcomes of Ω do not determine whether the sum is 7; the sample space must be fine enough (e.g. the 36 ordered pairs). Why the others are wrong: (B) Which sum is most likely does not make the event expressible in a coarse space. (C) Fairness does not change the fact that Ω cannot express “sum = 7”. (D) P(different) = 5/6 is true but does not tell us how many of the “different” pairs sum to 7.",
      "difficulty": "medium",
      "source": "M42"
    }
  ],
  "set-theory": [
    {
      "question": "Which of the following sets is countable? ({0, 1}^ℕ is the set of infinite sequences of coin tosses.)",
      "options": [
        "The interval [0, 1]",
        "The set of real numbers",
        "The set of rational numbers",
        "The set {0, 1}^ℕ"
      ],
      "answer": 2,
      "explanation": "Answer (C). The rationals can be listed as a sequence, so Q is countable. Why the others are wrong: (A) Intervals are uncountable (Cantor’s diagonal argument). (B) R is uncountable. (D) Infinite binary sequences correspond to binary expansions of points in [0,1]; uncountable.",
      "difficulty": "easy",
      "source": "E76"
    },
    {
      "question": "Which law states A ∪ B = B ∪ A?",
      "options": [
        "Associative",
        "Distributive",
        "Complement",
        "Commutative"
      ],
      "answer": 3,
      "explanation": "Answer (D). Commutativity permits the order of the two sets to be exchanged. Why the others are wrong: (A) Associative laws regroup three sets, e.g. (A ∪ B) ∪ C = A ∪ (B ∪ C). They do not swap two sets. (B) Distributive laws mix ∪ and ∩, e.g. A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C). (C) Complement laws involve Aᶜ, such as A ∪ Aᶜ = Ω.",
      "difficulty": "easy",
      "source": "legacy-21"
    },
    {
      "question": "Ω = {1, . . . , 6}. How many events does the smallest σ-algebra containing {1, 2}, {3, 4} and {5, 6} have?",
      "options": [
        "8",
        "6",
        "3",
        "64"
      ],
      "answer": 0,
      "explanation": "Answer (A). It consists of all unions of the three blocks (each block in or out): 2³ = 8 events. Why the others are wrong: (B) Has no derivation: each of the 3 blocks is in or out of an event, giving 2³ = 8 events including ∅ and Ω, not 6. (C) Counts just the generating blocks; unions and complements must be included. (D) 2⁶ is the number of all subsets of Ω; the σ-algebra cannot separate 1 from 2.",
      "difficulty": "easy",
      "source": "M2"
    },
    {
      "question": "On Ω = {1, 2, 3, 4}, which collection of subsets is a σ-algebra?",
      "options": [
        "{∅, {1, 2}, {3, 4}, Ω}",
        "{∅, {1}, {2}, Ω}",
        "{∅, {1, 2}, {2, 3}, Ω}",
        "{{1}, {2}, {3}, {4}}"
      ],
      "answer": 0,
      "explanation": "Answer (A). It contains Ω, is closed under complements ({1,2}ᶜ = {3,4}) and under unions. Why the others are wrong: (B) Not closed under complements: {1}ᶜ = {2,3,4} is missing; also {1} ∪ {2} = {1,2} is missing. (C) {1,2} = {3,4} is missing, so it is not closed under complements. (D) Contains neither Ω nor ∅, and is not closed under unions.",
      "difficulty": "easy",
      "source": "M1"
    },
    {
      "question": "Let A₁ = {1, 2}, A₂ = {2, 3}, A₃ = {3, 4} and B₃ = A₃ ∩ A₁ᶜ ∩ A₂ᶜ be the third disjointified set. Then B₃ =",
      "options": [
        "{3, 4}",
        "{4}",
        "{3}",
        "∅"
      ],
      "answer": 1,
      "explanation": "Answer (B). B₃ = outcomes in A₃ that are in neither A₁ nor A₂: 3 ∈ A₂ is removed, leaving {4}. Why the others are wrong: (A) This is A₃ itself; the overlap with A₂ is not removed. (C) 3 is in A₂, so it belongs to B₂, not B₃. (D) 4 is in none of A₁,A₂, so B₃ is non-empty.",
      "difficulty": "easy",
      "source": "M3"
    },
    {
      "question": "A ∩ (B ∪ C) is equal to",
      "options": [
        "(A ∩ B) ∪ (A ∩ C)",
        "(A ∪ B) ∩ C",
        "A ∪ (B ∩ C)",
        "A ∩ B ∩ C"
      ],
      "answer": 0,
      "explanation": "Answer (A). Intersection distributes over union, just as multiplication distributes over addition. Why the others are wrong: (B) This distributes the wrong way: (A ∪ B) ∩ C = (A ∩ C) ∪ (B ∩ C), which can contain outcomes outside A. (C) This swaps the roles of ∪ and ∩. It contains all of A, while A ∩ (B ∪ C) contains only the part of A that meets B or C. (D) This needs B AND C, but the original only needs B OR C.",
      "difficulty": "easy",
      "source": "legacy-22"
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
      "question": "A 5-card poker hand is dealt from a standard deck. What is the probability that it contains at least one card of each of the four suits?",
      "options": [
        "0.105",
        "0.114",
        "0.264",
        "0.527"
      ],
      "answer": 2,
      "explanation": "Answer (C). All four suits in 5 cards means exactly one suit appears twice. Choose that suit (4 ways), its two cards (C(13,2) = 78), and one card from each other suit (13³): 4 × 78 × 2197 = 685,464 hands out of C(52,5) = 2,598,960, so P ≈ 0.264. Why the others are wrong: (A) Requires the FIRST four cards to be of four different suits. The fifth card can complete the set in other orders too. (B) Takes 1 − 4·P(a given suit is missing) and stops, forgetting the overlap terms of inclusion-exclusion. (D) Chooses one card from each suit (13⁴) and then any fifth card (48). Each hand is counted twice, once for each of the two cards in the repeated suit.",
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
        "51%",
        "25%",
        "94%"
      ],
      "answer": 1,
      "explanation": "Answer (B). About 0.507, as computed above. The number of pairs, C(23,2)=253, is what makes it large. Step 1: Compute the complement: P(all distinct)=∏_(k=0)^(22)(1-k/365). Step 2: Evaluating gives about 0.493. Step 3: So P(match)=1-0.493≈0.507, i.e. about 51%. Step 4: Check: 1-e^(-23·22/730)=1-e^(-0.693)≈0.5. Why the others are wrong: (A) Far too low: 253 pairs, each with chance 1/365, already give about 0.7 matches on average. (C) Still too low: about 25% is the value for roughly 15 people. (D) That level needs about 46 people. For 23 people the chance is just over one half.",
      "difficulty": "medium",
      "source": "occupancy-q3"
    },
    {
      "question": "Four people have birthdays uniformly among 365 days, independently. What is the probability at least two share a birthday? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.016356,
        "tolerance": 0.0005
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
        "tolerance": 0.0005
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
        "tolerance": 0.001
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
        "tolerance": 0.0005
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
      "question": "Three categories are equally likely and four independent draws are made. What is P(all three appear)?",
      "options": [
        "1/3",
        "4/9",
        "8/27",
        "2/3"
      ],
      "answer": 1,
      "explanation": "Answer (B). There are 3⁴ = 81 ordered sequences. Inclusion–exclusion leaves 81 − 3·16 + 3 = 36 sequences containing all three categories, so 36/81 = 4/9. Why the others are wrong: (A) 1/3 is the chance that one particular draw is of a given category. It ignores the 36 favourable sequences out of 81. (C) 8/27 = (2/3)³ is the chance that a given category is missing in THREE draws, not the requested event. (D) 2/3 is the chance that a single draw misses a given category. It says nothing about covering all three categories in four draws.",
      "difficulty": "hard",
      "source": "legacy-211"
    },
    {
      "question": "Five distinguishable balls are thrown uniformly into 3 bins. What is the probability that no bin is empty? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.617284,
        "tolerance": 0.0005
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
        "tolerance": 0.0005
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
      "explanation": "Answer (A, C, D). A, C and D are true; B is false. Step 1: A: P(match)≈0.507 at n=23. Step 2: B is false: it confuses a match with a specific person's birthday. There are C(n,2) pairs, so far fewer people are needed. Step 3: C is the standard approximation ∏(1-k/365)≈ e^(-Σ k/365). Step 4: D is the pigeonhole principle: 366 people, 365 days.",
      "difficulty": "hard",
      "source": "occupancy-b09"
    },
    {
      "question": "With 3 coupon types, find P(T>3), the probability that three boxes are not enough. Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.777778,
        "tolerance": 0.0005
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
        "tolerance": 0.0005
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
      "explanation": "Answer (A, C, D). A, C and D are true; the growth is nln n, not linear. Step 1: A is the main result: sum the stage waits (n)/(n-i+1). Step 2: B is false: nH_n≈ nln n, which grows faster than linearly. Step 3: C: the last stage has i=n, so its expected wait is (n)/(n-n+1)=n. Step 4: D: as i grows the denominator n-i+1 shrinks, so the wait grows.",
      "difficulty": "hard",
      "source": "coupon-collector-b09"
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
        "tolerance": 0.0005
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
      "explanation": "Answer (A, B, D). A, B, D are true; D_n is only the integer nearest to n!/e. Step 1: A: check D_5=4(9+2)=44. Step 2: B: check D_4=4·2+1=9 and D_5=5·9-1=44. Step 3: C is false: n!/e is not an integer, e.g. 4!/e≈8.83. Step 4: D follows from D_n/n!=Σ_(k≤ n)(-1)^k/k!→ e^(-1).",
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
        "19/30",
        "1/5",
        "4/5"
      ],
      "answer": 1,
      "explanation": "Answer (B). D₅=44, so the probability is 1−44/120=19/30. Why the others are wrong: (A) 11/30 is the probability of NO fixed point (D₅/5! = 44/120). (C) 1/5 is the chance that one particular object is fixed, not that at least one is. (D) 4/5 is the chance that one particular object is NOT fixed.",
      "difficulty": "hard",
      "source": "legacy-238"
    },
    {
      "question": "A random permutation of 6 objects is chosen. What is the probability it has exactly 3 fixed points? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.055556,
        "tolerance": 0.0005
      },
      "explanation": "(C(6,3) D_3)/(720)=(1)/(18)≈0.0556. Step 1: Choose the 3 fixed positions: C(6,3)=20. Step 2: The other 3 must be deranged: D_3=2. Step 3: (20·2)/(720)=(40)/(720)=(1)/(18)≈0.0556.",
      "difficulty": "hard",
      "source": "random-permutations-b07"
    },
    {
      "question": "In a random permutation sigma of n≥2 objects, a swap is a pair i<j with sigma(i)=j and sigma(j)=i. What is the expected number of swaps? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.5,
        "tolerance": 0.0005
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
        "tolerance": 0.0005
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
        "tolerance": 0.0005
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
      "question": "Two cards are dealt from a deck. Given that the second card is an ace, what is the probability the first card is an ace? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.058824,
        "tolerance": 0.0005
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
      "explanation": "Answer (A, B, D). A, B, D are true; C reverses the conditional. Step 1: A: P(·| B) is a probability, so complements add to 1. Step 2: B: A∩ B∩ B=A∩ B, so both sides equal (P(A∩ B))/(P(B)). Step 3: C is false in general (the numerators agree but denominators P(B) and P(A) differ). Step 4: D: if A⊆ B then A∩ B=A.",
      "difficulty": "hard",
      "source": "conditional-b09"
    },
    {
      "question": "A fair die is rolled; if it shows k, then k fair coins are flipped. Find the probability that all the coins show heads. Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.164062,
        "tolerance": 0.0005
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
        "tolerance": 0.0005
      },
      "explanation": "(1)/(3)(0.04+0.25+0.64)=0.31. Step 1: Given the coin, flips are independent: p^2 for two heads. Step 2: Squares: 0.04, 0.25, 0.64. Step 3: Average: (0.93)/(3)=0.31. Note 0.31>0.25=P(H)^2, since the flips share the coin.",
      "difficulty": "hard",
      "source": "partitions-total-probability-b08"
    },
    {
      "question": "Each day is rainy or sunny. P(rain tomorrow|rain today)=0.7 and P(rain tomorrow|sunny today)=0.2. Monday is rainy. Find the probability Wednesday is rainy. Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.55,
        "tolerance": 0.0005
      },
      "explanation": "0.7·0.7+0.3·0.2=0.55. Step 1: Partition on Tuesday: rain (0.7) or sunny (0.3), given rain on Monday. Step 2: If Tuesday is rainy, Wednesday is rainy with 0.7; if sunny, with 0.2. Step 3: 0.7·0.7+0.3·0.2=0.49+0.06=0.55.",
      "difficulty": "hard",
      "source": "partitions-total-probability-b09"
    },
    {
      "question": "A family has two children. You learn that at least one of them is a boy born on a Tuesday. Assume each child is independently a boy or a girl with probability 1/2, and is equally likely to be born on any of the 7 days. What is the probability that both children are boys?",
      "options": [
        "1/3",
        "13/27",
        "1/2",
        "14/27"
      ],
      "answer": 1,
      "explanation": "Answer (B). Each child is one of 14 equally likely types (boy/girl × 7 days), so there are 14×14 = 196 ordered pairs. Pairs with at least one boy-born-Tuesday: 196 − 13×13 = 27. Of those, both children are boys: 7×7 − 6×6 = 13. So P = 13/27. Why the others are wrong: (A) Uses only “at least one boy” and throws the Tuesday detail away. The extra detail makes the two children easier to tell apart, so it changes the answer. (C) Treats the other child as untouched by the information. That is only true if you were told about one specific child (e.g. the elder). (D) Right denominator, but counts the outcome (boy-Tuesday, boy-Tuesday) twice in the numerator.",
      "difficulty": "hard",
      "source": "new-P01"
    },
    {
      "question": "A 5-card poker hand is dealt from a standard 52-card deck. Given that the hand contains at least one ace, what is the probability that it contains at least two aces?",
      "options": [
        "0.221",
        "0.042",
        "0.122",
        "0.341"
      ],
      "answer": 2,
      "explanation": "Answer (C). P(no ace) = C(48,5)/C(52,5) = 0.6588, so P(≥1 ace) = 0.3412. P(exactly one ace) = 4·C(48,4)/C(52,5) = 0.2995, so P(≥2 aces) = 1 − 0.6588 − 0.2995 = 0.0417. Conditional probability = 0.0417 / 0.3412 ≈ 0.122. Why the others are wrong: (A) This is the answer if you are told the hand holds a particular ace (say the ace of spades). “At least one ace” is a weaker piece of information. (B) This is P(at least two aces) with no conditioning at all. (D) This is P(at least one ace), the denominator, reported as the answer.",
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
    }
  ],
  "conditional-independence": [
    {
      "question": "Which statement is true in general?",
      "options": [
        "A⊥ B | C implies A⊥ B",
        "A⊥ B implies A⊥ B | C",
        "Neither implication holds in general",
        "Both are always true"
      ],
      "answer": 2,
      "explanation": "Answer (C). A hidden randomly selected coin gives conditional independence but dependence overall. Conversely, two independent fair flips become dependent after conditioning on exactly one head. Neither implication holds in general. Why the others are wrong: (A) False: pick a fair or a biased coin at random and flip it twice. The flips are independent given the coin but dependent overall. (B) False: two independent fair flips become dependent once you condition on “exactly one head”. (D) Both implications fail, as the two examples show.",
      "difficulty": "medium",
      "source": "conditional-independence-q2"
    },
    {
      "question": "Two fair coins are tossed. Let A be first coin heads, B second coin heads, and C exactly one head. Find P(A∩ B | C).",
      "options": [
        "0.00",
        "0.25",
        "0.50",
        "0.33"
      ],
      "answer": 0,
      "explanation": "Answer (A). A∩ B means both flips are heads, which is impossible when C (exactly one head) is known. Thus the conditional probability is 0. Why the others are wrong: (B) 0.25 is P(A ∩ B) with no conditioning on C. (C) 0.50 is P(A | C), the chance that the first coin is heads given exactly one head. It is not the chance that both are heads. (D) 1/3 is P(both heads | at least one head), a different condition from “exactly one head”.",
      "difficulty": "medium",
      "source": "conditional-independence-q3"
    },
    {
      "question": "A and B are independent events. Which pairs are also independent? Select all that apply.",
      "options": [
        "A and B^c",
        "A^c and B^c",
        "A and A (when 0<P(A)<1)",
        "A∩ B and A∪ B (when all probabilities are in (0,1))"
      ],
      "answer": 0,
      "answers": [
        0,
        1
      ],
      "explanation": "Answer (A, B). Complements of independent events stay independent. Step 1: A: P(A∩ B^c)=P(A)-P(A∩ B)=P(A)(1-P(B))=P(A)P(B^c). Step 2: B: apply the same argument again to the pair (A,B^c). Step 3: C is false: P(A∩ A)=P(A)≠P(A)^2 unless P(A)∈(0,1). Step 4: D is false in general: A∩ B⊆ A∪ B, so the intersection is P(A∩ B), not the product.",
      "difficulty": "medium",
      "source": "independence-b03"
    },
    {
      "question": "Three independent events each have probability (1)/(3). What is the probability exactly one of them occurs? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.444444,
        "tolerance": 0.0005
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
        "A, B and C are pairwise independent but not mutually independent",
        "A and C are dependent on each other"
      ],
      "answer": 2,
      "explanation": "Answer (C). Each pair has probability (1)/(4), but P(A∩ B∩ C)=0. Step 1: Each event has probability (1)/(2). P(A∩ B)=(1)/(4). Step 2: P(A∩ C): first odd and sum odd means second even, probability (1)/(4). Likewise P(B∩ C)=(1)/(4). So all pairs are independent. Step 3: But if A and B both happen, the sum is even, so P(A∩ B∩ C)=0≠(1)/(8). Step 4: Hence pairwise but not mutual independence. Why the others are wrong: (A) Mutual independence would need P(A ∩ B ∩ C) = 1/8, but it is 0. (B) Every pair is independent: each pair of events has probability 1/4 = (1/2)(1/2). (D) P(A ∩ C) = 1/4 = P(A)P(C), so A and C are independent.",
      "difficulty": "medium",
      "source": "independence-b06"
    },
    {
      "question": "A bag holds a fair coin and a coin with P(H) = 0.9. One coin is chosen at random. It is tossed twice. Given that the biased coin was chosen, what is P(H₁ ∩ H₂ | biased)?",
      "options": [
        "0.81",
        "0.45",
        "0.9",
        "0.53"
      ],
      "answer": 0,
      "explanation": "Answer (A). 0.9×0.9=0.81. Step 1: Given the coin, the flips are independent. Step 2: Multiply: 0.9×0.9=0.81. Step 3: 0.53 is the unconditional P(H_1∩ H_2). Why the others are wrong: (B) 0.45 = 0.9 × 0.5 mixes in the 1/2 chance of choosing the biased coin. The question already assumes that choice. (C) 0.9 is the chance of heads on ONE toss. Two heads need the product. (D) 0.53 is the unconditional chance of two heads, averaged over which coin was chosen.",
      "difficulty": "medium",
      "source": "repair-302"
    },
    {
      "question": "A bag holds a fair coin and a coin with P(H) = 0.9. One coin is chosen at random. It is tossed once and shows heads. What is the probability that the biased coin was chosen? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.642857,
        "tolerance": 0.0005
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
        "tolerance": 0.0005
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
      "explanation": "Answer (A, C, D). A, C, D are true; B is false. Step 1: A holds by the definition of the experiment. Step 2: B is false: P(H_1∩ H_2)=0.53≠0.49=0.7·0.7. Step 3: C: P(H_2| H_1)=0.53/0.7≈0.757>0.7. Step 4: D: it rises from (1)/(2) to (9)/(14).",
      "difficulty": "medium",
      "source": "repair-305"
    },
    {
      "question": "A disease has prevalence 2%. The test is always positive for the sick and positive for 5% of the healthy. A person tests positive. Find the probability they are sick. Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.289855,
        "tolerance": 0.0005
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
        "tolerance": 0.0005
      },
      "explanation": "(0.005)/(0.017)=(5)/(17)≈0.2941. Step 1: Paths to defective: 0.006, 0.006, 0.005. Step 2: P(D)=0.017. Step 3: P(M_3| D)=(0.005)/(0.017)=(5)/(17)≈0.2941.",
      "difficulty": "medium",
      "source": "bayes-foundations-b05"
    },
    {
      "question": "A bag holds a fair coin and a two-headed coin. One is chosen at random and flipped once, giving heads. What is the probability it is the two-headed coin?",
      "options": [
        "(1)/(2)",
        "(2)/(3)",
        "(3)/(4)",
        "1"
      ],
      "answer": 1,
      "explanation": "Answer (B). (1/2)/(3/4)=(2)/(3). Step 1: P(H|two-headed)P(two-headed)=1·(1)/(2)=(1)/(2). Step 2: P(H)=(1)/(2)·(1)/(2)+(1)/(2)·1=(3)/(4). Step 3: (1/2)/(3/4)=(2)/(3). Why the others are wrong: (A) 1/2 is the prior. A head is evidence for the two-headed coin. (C) 3/4 is the overall chance of heads, not the posterior. (D) A fair coin also lands heads half the time, so one head cannot prove the coin is two-headed.",
      "difficulty": "medium",
      "source": "bayes-foundations-b06"
    },
    {
      "question": "A bag holds a fair coin and a two-headed coin. One coin is chosen at random and tossed twice, and both tosses are heads. What is the probability that it is the two-headed coin? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.8,
        "tolerance": 0.0005
      },
      "explanation": "(0.5)/(0.625)=0.8. Step 1: Two-headed: (1)/(2)·1=0.5. Step 2: Fair: (1)/(2)·(1)/(4)=0.125, so P(HH)=0.625. Step 3: (0.5)/(0.625)=0.8. Each extra head is more evidence.",
      "difficulty": "medium",
      "source": "repair-315"
    },
    {
      "question": "A bag holds a fair coin and a coin with P(H) = 0.9. One coin is chosen at random and tossed twice. Given that the first toss is heads, what is the probability that the second toss is also heads?",
      "options": [
        "0.500",
        "0.700",
        "0.757",
        "0.900"
      ],
      "answer": 2,
      "explanation": "Answer (C). P(H₁) = ½(0.5) + ½(0.9) = 0.70. P(H₁ ∩ H₂) = ½(0.25) + ½(0.81) = 0.53. So P(H₂ | H₁) = 0.53/0.70 ≈ 0.757. Why the others are wrong: (A) Treats the two tosses as independent. They are independent only given the coin, and a first head makes the biased coin more likely. (B) This is P(H₂) = P(H₁) = 0.7, the chance of heads before seeing the first toss. (D) Assumes the first head proves the coin is the biased one. It only makes it more likely (0.45/0.70 ≈ 0.64).",
      "difficulty": "hard",
      "source": "repair-284"
    },
    {
      "question": "A 2-out-of-3 system has independent components, each with reliability 0.9. What is its reliability?",
      "options": [
        "0.729",
        "0.972",
        "0.900",
        "0.990"
      ],
      "answer": 1,
      "explanation": "Answer (B). It works with exactly two or exactly three components: 3(0.9²)(0.1)+0.9³=0.243+0.729=0.972. Why the others are wrong: (A) 0.9³ is the chance that all three components work. It counts only one of the successful outcomes. (C) 0.9 is one component’s reliability. Redundancy improves on it. (D) 0.99 is the reliability when only ONE of two components is needed (1 − 0.1²). Here two of three must work.",
      "difficulty": "hard",
      "source": "ch4-k-out-of-n"
    },
    {
      "question": "A system works if component 1 works and at least one of components 2 and 3 works. The components fail independently, with reliabilities 0.9, 0.8, 0.7. Find the probability the system works. Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.846,
        "tolerance": 0.0005
      },
      "explanation": "0.9 (1-0.2·0.3)=0.846. Step 1: The parallel pair (2,3) works with probability 1-(0.2)(0.3)=0.94. Step 2: Component 1 is in series with that pair, so multiply by independence. Step 3: 0.9×0.94=0.846.",
      "difficulty": "hard",
      "source": "independence-b07"
    },
    {
      "question": "Which statements about independence are true? Select all that apply.",
      "options": [
        "Mutual independence of n events requires the product rule for all 2^n-n-1 sub-collections of size at least 2.",
        "Pairwise independence implies mutual independence.",
        "If P(A)=0, then A is independent of every event.",
        "If P(A)=1, then A is independent of every event."
      ],
      "answer": 0,
      "answers": [
        0,
        2,
        3
      ],
      "explanation": "Answer (A, C, D). A, C, D true; B is false (two-dice example). Step 1: A: there are 2^n subsets, minus the empty set and the n singletons. Step 2: B is false: first die odd, second die odd, sum odd is pairwise but not mutually independent. Step 3: C: P(A∩ B)=0=0·P(B). Step 4: D: P(A^c)=0 forces P(B∩ A^c)=0, so P(A∩ B)=P(B)=1·P(B).",
      "difficulty": "hard",
      "source": "independence-b09"
    },
    {
      "question": "Roll two fair dice. A = first die even, B = second die even, C = sum even. Find P(A∩ B| C). Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.5,
        "tolerance": 0.0005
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
        "tolerance": 0.0005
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
        "tolerance": 0.0005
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
        "tolerance": 0.0005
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
        "tolerance": 0.0005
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
  ],
  "gamblers-ruin": [
    {
      "question": "A player starts with 1 unit, the target is 3 units, and p = 0.6. What is the probability of reaching the target before ruin?",
      "options": [
        "1/3",
        "0.6",
        "9/19",
        "10/19"
      ],
      "answer": 2,
      "explanation": "Answer (C). Here q = 0.4 and ρ = q/p = 2/3. Thus r₁ = (1 − 2/3)/(1 − (2/3)³) = (1/3)/(19/27) = 9/19 ≈ 0.474. Why the others are wrong: (A) 1/3 = i/N is the fair-game answer. The bias p = 0.6 raises the chance above 1/3. (B) 0.6 is the single-bet win probability. Reaching 3 needs a run of wins. (D) 10/19 = 1 − 9/19 is the probability of ruin, not of reaching the target.",
      "difficulty": "medium",
      "source": "legacy-325"
    },
    {
      "question": "You win each bet with probability p=0.6. Start with USD 2, target USD 4. Find the probability of reaching USD 4 before USD 0. Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.692308,
        "tolerance": 0.0005
      },
      "explanation": "(1-ρ^2)/(1-ρ^4)=(9)/(13)≈0.6923 with ρ=(2)/(3). Step 1: ρ=(q)/(p)=(0.4)/(0.6)=(2)/(3). Step 2: r_2=(1-ρ^2)/(1-ρ^4)=(1-4/9)/(1-16/81)=(5/9)/(65/81). Step 3: =(5·9)/(65)=(9)/(13)≈0.6923. Also (1-ρ^2)/(1-ρ^4)=(1)/(1+ρ^2).",
      "difficulty": "medium",
      "source": "gamblers-ruin-b05"
    },
    {
      "question": "A city has 100,000 people, one of whom is guilty. A test always matches the guilty person and falsely matches an innocent one with probability (1)/(1000). A randomly chosen person matches. What is the probability they are guilty? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.009901,
        "tolerance": 0.0002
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
      "explanation": "Answer (A, B, D). A, B, D true; C false. Step 1: A is total probability. Step 2: B: the kidney-stone numbers are a real example. Step 3: C is false: the paradox is a feature of weighted averages, not a data error. Step 4: D: it compares like with like.",
      "difficulty": "medium",
      "source": "simpson-prosecutor-b06"
    },
    {
      "question": "A gambler wins each 1-unit bet with probability 2/3 and loses with probability 1/3. Starting with 2 units, what is the probability of reaching 5 units before going broke?",
      "options": [
        "3/31",
        "2/3",
        "2/5",
        "24/31"
      ],
      "answer": 3,
      "explanation": "Answer (D). With ρ = q/p = 1/2, P = (1 − ρ²)/(1 − ρ⁵) = (3/4)/(31/32) = 24/31 ≈ 0.774. Solving the first-step equations r(k) = (2/3) r(k+1) + (1/3) r(k−1) with r(0) = 0, r(5) = 1 gives the same value. Why the others are wrong: (A) Uses ρ = p/q instead of q/p in the formula. This gives the answer for a gambler with the losing odds. (B) Reads the single-bet win probability as the answer. Reaching 5 needs a run of several wins. (C) Uses i/N, which is only valid when the game is fair (p = 1/2).",
      "difficulty": "medium",
      "source": "new-P10"
    },
    {
      "question": "A fair ±1 random walk starts at 3 and stops as soon as it reaches 0 or 10. What is the expected number of steps until it stops?",
      "options": [
        "30",
        "10",
        "21",
        "9"
      ],
      "answer": 2,
      "explanation": "Answer (C). For a fair ±1 walk, S² − n is a martingale. Stopping at 0 or 10 starting from 3: E[S_T²] = E[T] + 3². The walk ends at 10 with probability 3/10 and at 0 with probability 7/10, so E[S_T²] = 100 × 3/10 = 30. Then E[T] = 30 − 9 = 21 = 3 × 7. Why the others are wrong: (A) Multiplies the start by the target (3 × 10). The formula uses the distances to the two barriers: 3 and 7. (B) Takes the distance between the barriers as the step count. (D) Uses 3² = 9, which would only be right for a walk with just ONE barrier at distance 3 AND a fixed step budget, not for two barriers.",
      "difficulty": "medium",
      "source": "new-N23"
    },
    {
      "question": "You win each bet with probability p=0.45. Start with USD 5, target USD 10. Find the probability of reaching USD 10 before USD 0. Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.2683,
        "tolerance": 0.002
      },
      "explanation": "ρ=(11)/(9), r_5=(1-ρ^5)/(1-ρ^(10))=(1)/(1+ρ^5)≈0.268. Step 1: ρ=(0.55)/(0.45)=(11)/(9)≈1.2222. Step 2: ρ^5≈2.727, since ρ^2≈1.494 and ρ^4≈2.232. Step 3: r_5=(1-ρ^5)/(1-ρ^(10))=(1)/(1+ρ^5)≈(1)/(3.727)≈0.268. A small house edge hurts a lot.",
      "difficulty": "hard",
      "source": "gamblers-ruin-b07"
    },
    {
      "question": "You win each bet with probability p=0.6 and start with USD 1 with no upper target (play forever). What is the probability you are never ruined? Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.333333,
        "tolerance": 0.0005
      },
      "explanation": "1-(q)/(p)=1-(2)/(3)=(1)/(3). Step 1: Let the target N→∞: since ρ=(2)/(3)<1, ρ^N→0. Step 2: r_1=(1-ρ)/(1-ρ^N)→1-ρ. Step 3: 1-(2)/(3)=(1)/(3)≈0.3333.",
      "difficulty": "hard",
      "source": "gamblers-ruin-b09"
    },
    {
      "question": "A town has 1,000,000 people, one guilty. A test always matches the guilty and falsely matches an innocent person with probability 10^(-5). A random suspect matches. Find the probability of guilt. Give your answer to 4 decimal places.",
      "options": [],
      "answer": 0,
      "numericAnswer": {
        "value": 0.090909,
        "tolerance": 0.0005
      },
      "explanation": "(10^(-6))/(10^(-6)+10^(-5))≈(1)/(11)≈0.0909. Step 1: Prior odds of guilt ≈10^(-6):1. Step 2: Likelihood ratio: (1)/(10^(-5))=10^5. Step 3: Posterior odds ≈10^(-6)×10^5=0.1:1, so P≈(0.1)/(1.1)=(1)/(11)≈0.0909. About 10 innocent people also match.",
      "difficulty": "hard",
      "source": "simpson-prosecutor-b07"
    },
    {
      "question": "Treatments A and B are given to groups with identical proportions of easy and hard cases. If A has the higher success rate in both groups, what can be said about the overall rates?",
      "options": [
        "A’s overall rate must also be higher",
        "A reversal of the ranking is still possible",
        "B’s overall rate must end up higher",
        "Nothing can be said about the overall rates"
      ],
      "answer": 0,
      "explanation": "Answer (A). Equal weights remove the paradox. Step 1: With equal weights w_c: overall =Σ_cw_cP(S| T,c) for each treatment. Step 2: If every term for A exceeds the matching term for B, then the weighted sum for A also exceeds B's. Step 3: So a reversal needs different weights (unbalanced allocation). Why the others are wrong: (B) With identical proportions in both groups, each overall rate is the same weighted average, so the ranking cannot flip. (C) B wins neither group, so it cannot win a weighted average of the group rates. (D) The weights are fully known (identical for both treatments), so the comparison is determined.",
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
      "explanation": "Answer (A, B, D). C is correct Bayesian reasoning; the others are fallacies. Step 1: A is the prosecutor's fallacy. Step 2: B is the defence attorney's fallacy: the match still sharply raises the odds of guilt (from 1:10^7 to about 1:10). Step 3: C is the odds form of Bayes' rule, which is valid. Step 4: D ignores the base rate.",
      "difficulty": "hard",
      "source": "simpson-prosecutor-b09"
    }
  ],
  "simpson-prosecutor": [
    {
      "question": "Two kidney-stone treatments gave these results (successes / patients). Treatment A: small stones 81/87, large stones 192/263. Treatment B: small stones 234/270, large stones 55/80. Which statement is correct?",
      "options": [
        "A is better within each stone size and also better overall",
        "A is better within each stone size, but B is better overall",
        "B is better within each stone size and also better overall",
        "B is better within each stone size, but A is better overall"
      ],
      "answer": 1,
      "explanation": "Answer (B). Small stones: A 81/87 ≈ 93% vs B 234/270 ≈ 87%. Large stones: A 192/263 ≈ 73% vs B 55/80 ≈ 69%. So A wins both groups. Overall: A 273/350 = 78% vs B 289/350 ≈ 83%. A did most of its work on the harder large stones (263 of 350 patients), B on the easier small stones (270 of 350), so B's overall rate looks better. This is Simpson's paradox. Why the others are wrong: (A) Assumes that winning every subgroup guarantees winning overall. Here the subgroups have very different sizes. (C) Reads the overall rates (78% vs 83%) and assumes the subgroup rates agree. (D) Has the paradox the wrong way round: A wins each subgroup, B wins overall.",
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
    }
  ],
  "total-probability": [
    {
      "question": "Urn I has 3 red and 2 blue balls; Urn II has 1 red and 4 blue. An urn is chosen by a fair coin, then a ball is drawn. Find P(red).",
      "options": [
        "1/2",
        "1/5",
        "2/5",
        "3/5"
      ],
      "answer": 2,
      "explanation": "Answer (C). (1/2)(3/5)+(1/2)(1/5)=2/5. Step 1: The urn choice is a partition: each urn has probability 1/2. Step 2: P(red | I)=3/5 and P(red | II)=1/5. Step 3: Weight and add: (1/2)(3/5)+(1/2)(1/5)=2/5. Why the others are wrong: (A) 1/2 would be right only if each urn had equal numbers of red and blue balls. (B) 1/5 is P(red | urn II) alone, ignoring urn I. (D) 3/5 is P(red | urn I) alone, ignoring urn II.",
      "difficulty": "easy",
      "source": "partitions-total-probability-q1"
    },
    {
      "question": "Which conditions must B₁,…,Bₙ satisfy for the law of total probability?",
      "options": [
        "Independent and equally likely",
        "Mutually exclusive and exhaustive",
        "Exhaustive only",
        "Each has probability 1/n"
      ],
      "answer": 1,
      "explanation": "Answer (B). Overlaps would double count, and gaps would lose probability. Equal probabilities are not required. The events must be mutually exclusive and exhaustive. Why the others are wrong: (A) Neither condition is needed. Independent events with positive probability overlap, which breaks the partition. (C) Without mutual exclusivity the same outcomes are counted twice in the sum. (D) Equal probabilities are not required, and they do not make the events disjoint or exhaustive.",
      "difficulty": "easy",
      "source": "partitions-total-probability-q2"
    },
    {
      "question": "A population is split into disjoint cases B₁ and B₂. Which expression gives P(A)?",
      "options": [
        "P(A | B₁)+P(A | B₂)",
        "P(B₁ | A)P(B₂ | A)",
        "P(A | B₁)/P(B₁)",
        "P(A | B₁)P(B₁)+P(A | B₂)P(B₂)"
      ],
      "answer": 3,
      "explanation": "Answer (D). Each conditional probability must be weighted by how often its case occurs. Without those weights, the expression ignores prior proportions. Why the others are wrong: (A) This adds the conditional probabilities without weights. The sum can exceed 1. (B) This multiplies two posterior probabilities. It has no connection with P(A). (C) Dividing by P(B₁) instead of multiplying can exceed 1 and leaves out B₂.",
      "difficulty": "easy",
      "source": "legacy-318"
    },
    {
      "question": "A factory produces 75% of items on A (2% defective) and 25% on B (6% defective). What is P(defective)?",
      "options": [
        "3%",
        "2%",
        "4%",
        "6%"
      ],
      "answer": 0,
      "explanation": "Answer (A). Total probability gives 0.75·0.02+0.25·0.06=0.015+0.015=0.03. Averaging 2% and 6% equally would ignore production shares. Why the others are wrong: (B) 2% is machine A’s rate alone. Machine B contributes too. (C) 4% is the unweighted average of 2% and 6%. It ignores the 75/25 split. (D) 6% is machine B’s rate alone.",
      "difficulty": "medium",
      "source": "legacy-319"
    },
    {
      "question": "Disease prevalence is 1%, sensitivity is 90%, and false-positive rate is 5%. Approximately what fraction of positive tests are true positives?",
      "options": [
        "90%",
        "50%",
        "7.7%",
        "15.4%"
      ],
      "answer": 3,
      "explanation": "Answer (D). Posterior = 0.90·0.01/[0.90·0.01+0.05·0.99]=0.009/0.0585≈0.1538, or 15.4%. Sensitivity is P(positive | disease), not P(disease | positive). Why the others are wrong: (A) 90% is the sensitivity P(positive | disease), not P(disease | positive). (B) Even odds would need as many false positives as true positives. Here false positives (4.95% of people) outnumber true positives (0.9%) by about 5.5 to 1. (C) 7.7% is too low: true positives (0.9% of everyone) are about 15% of all positives (5.85% of everyone).",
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
    }
  ],
  "bayes": [
    {
      "question": "A box holds one fair coin and one double-headed coin. A coin is chosen at random and tossed once. It lands heads. What is the probability that it is the double-headed coin?",
      "options": [
        "1/4",
        "1/2",
        "1",
        "2/3"
      ],
      "answer": 3,
      "explanation": "Answer (D). P(head and double-headed) = ½·1 = ½. P(head and fair) = ½·½ = ¼. P(double-headed | head) = (1/2)/(3/4) = 2/3. Why the others are wrong: (A) 1/4 is the chance of picking the double-headed coin and then also something else. It is not a conditional probability. (B) This is the prior: two coins, equally likely. A head is evidence for the double-headed coin. (C) A head is possible with the fair coin too, so the answer cannot be 1.",
      "difficulty": "easy",
      "source": "repair-348"
    },
    {
      "question": "A condition has prior probability 0.1. A test has sensitivity 0.8 (P(positive | condition)) and false-positive rate 0.1 (P(positive | no condition)). What is P(condition | positive)?",
      "options": [
        "0.100",
        "0.471",
        "0.800",
        "0.900"
      ],
      "answer": 1,
      "explanation": "Answer (B). P(positive) = 0.8(0.1) + 0.1(0.9) = 0.08 + 0.09 = 0.17. P(condition | positive) = 0.08/0.17 ≈ 0.471. Why the others are wrong: (A) This is the prior. A positive test should move it. (C) This is the sensitivity P(positive | condition), read as if it were P(condition | positive). (D) This is 1 − false-positive rate, the specificity. It is not a posterior.",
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
    }
  ],
  "discrete-distributions": [
    {
      "question": "X takes values 1,2,3 with probabilities 0.2,0.5,0.3. If Y=(X−2)², what is P(Y=1)?",
      "options": [
        "0.2",
        "0.5",
        "0.3",
        "0.8"
      ],
      "answer": 1,
      "explanation": "Answer (B). Y=1 occurs for X=1 or X=3, so add their masses: 0.2+0.3=0.5. Why the others are wrong: (A) 0.2 is P(X = 1) alone. X = 3 also gives Y = 1. (C) 0.3 is P(X = 3) alone. X = 1 also gives Y = 1. (D) 0.8 adds P(X = 2), but X = 2 gives Y = 0, not 1.",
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
        "0.2",
        "0.1",
        "0.28"
      ],
      "answer": 1,
      "explanation": "Answer (B). The probability of failing at time 2 after surviving time 1 is (0.9−0.72)/0.9=0.2. Why the others are wrong: (A) 0.18 = 0.9 − 0.72 is the unconditional chance of failing at time 2. The hazard divides by P(T ≥ 2) = 0.9. (C) 0.1 = 1 − S(1) is the chance of failing at time 1. (D) 0.28 = 1 − 0.72 is the chance of failing by time 2, not the conditional hazard.",
      "difficulty": "hard",
      "source": "ch5-discrete-hazard"
    },
    {
      "question": "A loss L has P(L=0)=0.90, P(L=1)=0.06 and P(L=3)=0.04. What is VaR at confidence level 0.95 using Q(α)=inf{x:F(x)≥α}?",
      "options": [
        "0",
        "3",
        "1",
        "0.95"
      ],
      "answer": 2,
      "explanation": "Answer (C). F(0)=0.90<0.95 while F(1)=0.96≥0.95, so the 95% quantile is 1. Why the others are wrong: (A) At level 0.95, F(0) = 0.90 is still below 0.95, so 0 is too small. (B) 3 is the maximum possible loss. F(1) = 0.96 already reaches 0.95. (D) 0.95 is the confidence level, not a loss value.",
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
        "1/5",
        "2/5",
        "1/4"
      ],
      "answer": 1,
      "explanation": "Answer (B). Condition on Y. Adding a fixed residue modulo 5 to a uniform residue remains uniform, so the conditional and unconditional probability is 1/5. Why the others are wrong: (A) Y can be any integer-valued variable. Adding it shifts the uniform residue but keeps it uniform, so the answer does not depend on Y. (C) 2/5 would need two of the five residues to qualify. For any given Y only one residue of X works. (D) 1/4 divides by 4, but X has five equally likely residues.",
      "difficulty": "hard",
      "source": "ch5-uniform-residue"
    },
    {
      "question": "In a uniform random permutation of four distinct values, what is the probability there are exactly two left-to-right records?",
      "options": [
        "1/2",
        "1/4",
        "11/24",
        "3/8"
      ],
      "answer": 2,
      "explanation": "Answer (C). The record-count distribution for n=4 has unsigned Stirling counts (6,11,6,1), so the probability of two records is 11/24. Why the others are wrong: (A) 1/2 = 12/24 is close, but exactly 11 of the 24 orderings have two records. (B) 1/4 = 6/24 is the probability of exactly 1 record (or exactly 3). (D) 3/8 = 9/24 does not match any record count (6, 11, 6, 1 out of 24).",
      "difficulty": "hard",
      "source": "ch5-records"
    },
    {
      "question": "Three fair dice are rolled. What is the probability that exactly two distinct face values appear?",
      "options": [
        "5/12",
        "1/36",
        "5/9",
        "1/2"
      ],
      "answer": 0,
      "explanation": "Answer (A). Choose the repeated face (6 ways), the singleton face (5 ways), and the singleton's position (3 ways): 90 outcomes out of 216, giving 5/12. Why the others are wrong: (B) 1/36 is the chance of one specific ordered outcome. It does not count the 90 outcomes with exactly two values. (C) 5/9 = 120/216 is the probability that all three values are different. (D) 1/2 = 108/216 is not supported by the count: only 90 of the 216 outcomes show exactly two values.",
      "difficulty": "hard",
      "source": "ch5-distinct-dice"
    }
  ],
  "distributions": [
    {
      "question": "For X ~ Binomial(n = 3, p = 1/2), what is P(X = 0)?",
      "options": [
        "1/8",
        "1/4",
        "1/2",
        "7/8"
      ],
      "answer": 0,
      "explanation": "Answer (A). P(X = 0) = C(3,0)(1/2)⁰(1/2)³ = 1/8. Why the others are wrong: (B) 1/4 = (1/2)² uses only two trials. All three must fail. (C) 1/2 is the chance that ONE trial fails, not all three. (D) 7/8 is P(X ≥ 1), the complement of the event asked about.",
      "difficulty": "easy",
      "source": "legacy-363"
    },
    {
      "question": "A Bernoulli(p) variable has variance",
      "options": [
        "p (1 − p)",
        "p² (1 − p)",
        "p (1 − p²)",
        "p² + (1 − p)²"
      ],
      "answer": 0,
      "explanation": "Answer (A). Since X²=X for a Bernoulli variable, Var(X)=E[X]−E[X]²=p−p²=p(1−p). Why the others are wrong: (B) This multiplies p² by (1 − p). The variance is E[X²] − E[X]² = p − p². (C) p(1 − p²) = p − p³ uses the wrong second moment. For a Bernoulli variable E[X²] = p, so Var = p − p². (D) p² + (1 − p)² is the chance that two independent Bernoulli(p) variables are equal. It is not the variance.",
      "difficulty": "easy",
      "source": "legacy-364"
    },
    {
      "question": "Which assumption is essential for a Binomial(n,p) model?",
      "options": [
        "A fixed number of independent trials, each with the same p",
        "Sampling without replacement from a small population",
        "A random number of trials, decided as you go",
        "A different success probability on every trial"
      ],
      "answer": 0,
      "explanation": "Answer (A). The binomial model counts successes in a fixed number of independent Bernoulli trials sharing the same p. Why the others are wrong: (B) Without replacement from a small population the trials become dependent, which gives a hypergeometric count. (C) The number of trials must be fixed in advance. A random number of trials gives a different distribution. (D) The binomial needs the same success probability on every trial.",
      "difficulty": "easy",
      "source": "legacy-365"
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
    }
  ],
  "negative-binomial": [
    {
      "question": "For a waiting time counting trials through the r-th success, the smallest possible value is",
      "options": [
        "0",
        "r",
        "1",
        "r+1"
      ],
      "answer": 1,
      "explanation": "Answer (B). At least r trials are required to observe r successes. Why the others are wrong: (A) You cannot get r successes in zero trials. (C) One trial gives at most one success. (D) r successes can occur on the first r trials, so r is possible.",
      "difficulty": "easy",
      "source": "legacy-393"
    },
    {
      "question": "If p=0.5, how many trials are expected to obtain four successes?",
      "options": [
        "2",
        "4",
        "16",
        "8"
      ],
      "answer": 3,
      "explanation": "Answer (D). E[T]=r/p=4/0.5=8 trials. Why the others are wrong: (A) 2 = 1/p is the expected wait for ONE success. (B) 4 is the number of successes, not the number of trials. (C) 16 = 4/0.5² overcorrects. The mean wait is r/p, not r/p².",
      "difficulty": "easy",
      "source": "legacy-394"
    },
    {
      "question": "With p=0.4, what is the probability the second success occurs on trial 4?",
      "options": [
        "0.0384",
        "0.13824",
        "0.2304",
        "0.1728"
      ],
      "answer": 3,
      "explanation": "Answer (D). P(T=4)=C(3,1)(0.4)²(0.6)²=0.1728. Why the others are wrong: (A) 0.0384 = 0.4³ × 0.6 uses three successes. The question asks for the second success. (B) 0.13824 = 4 × 0.4² × 0.6³ is the probability that the second success comes on trial 5. (C) 0.2304 allows 4 places for the first success. The second success must be on trial 4, so the first has only 3 places.",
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
    }
  ],
  "random-variables": [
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
      "question": "You can repeatedly bet any fraction of your current wealth on a coin that pays even money (win +1 per 1 bet, lose the stake) and lands in your favour with probability 0.6. Which fraction maximises the long-run growth rate of your wealth?",
      "options": [
        "20%",
        "60%",
        "100%",
        "40%"
      ],
      "answer": 0,
      "explanation": "Answer (A). Growth rate per bet g(f) = 0.6 ln(1 + f) + 0.4 ln(1 − f). Setting g′(f) = 0.6/(1+f) − 0.4/(1−f) = 0 gives f = 0.6 − 0.4 = 0.2. For even-money bets the Kelly fraction is p − q. Why the others are wrong: (B) Bets 60%, the win probability. That bets too much, and large swings eat the growth rate. (C) Maximises expected wealth after one bet by betting everything. A single loss would wipe you out. (D) Uses 2(p − q) = 0.4. The edge is p − q = 0.2.",
      "difficulty": "medium",
      "source": "new-N37"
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
      "question": "If X is Uniform(0,1), what is P(X² ≤ 1/4)?",
      "options": [
        "1/2",
        "1/4",
        "3/4",
        "1"
      ],
      "answer": 0,
      "explanation": "Answer (A). On [0,1], X²≤1/4 is equivalent to X≤1/2, which has probability 1/2. Why the others are wrong: (B) 1/4 squares the probability. The event X² ≤ 1/4 means X ≤ 1/2. (C) 3/4 = P(X ≥ 1/4) puts the threshold on X at 1/4 instead of the square root, 1/2. (D) X² ≤ 1/4 fails when X > 1/2, so the probability is less than 1.",
      "difficulty": "easy",
      "source": "legacy-400"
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
      "question": "A density is f(x)=cx on [0,2]. What is P(X>1)?",
      "options": [
        "3/4",
        "1/4",
        "1/2",
        "1"
      ],
      "answer": 0,
      "explanation": "Answer (A). Normalization gives c=1/2. Integrating from 1 to 2 gives ∫x/2 dx=3/4, not the density height at the endpoint. Why the others are wrong: (B) 1/4 is P(X ≤ 1) for this density, the opposite tail. (C) 1/2 is the height of the density at x = 1, not an area. (D) 1 is the total probability. The part above 1 is only 3/4 of it.",
      "difficulty": "hard",
      "source": "legacy-401"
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
        "7",
        "13",
        "9",
        "1"
      ],
      "answer": 0,
      "explanation": "Answer (A). Standard deviations are 2 and 3, so Cov=Corr·σXσY=−3. Therefore Var(X+Y)=4+9+2(−3)=7. Why the others are wrong: (B) 13 = 4 + 9 ignores the negative correlation. (C) 9 is Var(Y) alone. (D) 1 = 4 + 9 − 12 is the value for correlation −1, not −1/2.",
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
    }
  ],
  "gamma-beta-distributions": [
    {
      "question": "An exponential variable has rate 4 per hour. Its mean waiting time is",
      "options": [
        "4 hours",
        "1/4 hour",
        "1/16 hour",
        "2 hours"
      ],
      "answer": 1,
      "explanation": "Answer (B). The mean is 1/λ=1/4 hour, or 15 minutes. Why the others are wrong: (A) 4 is the rate (events per hour), not the mean waiting time. (C) 1/16 = 1/λ² is the variance, not the mean. (D) 2 hours would be the mean for a rate of 1/2 per hour.",
      "difficulty": "easy",
      "source": "legacy-405"
    },
    {
      "question": "A Gamma variable with shape 6 and rate 2 has mean",
      "options": [
        "12",
        "1/3",
        "3",
        "8"
      ],
      "answer": 2,
      "explanation": "Answer (C). Under rate parameterization, E[X]=α/λ=6/2=3. Why the others are wrong: (A) 12 = αθ would be the mean if 2 were the scale. Here 2 is the rate, so the mean is α/λ. (B) 1/3 = λ/α inverts the ratio. (D) 8 = α + λ adds the parameters.",
      "difficulty": "easy",
      "source": "legacy-406"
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
      "question": "Independent variables with variances 4 and 9 have difference variance",
      "options": [
        "5",
        "25",
        "13",
        "−5"
      ],
      "answer": 2,
      "explanation": "Answer (C). Var(X−Y)=Var(X)+Var(Y) under independence, so the result is 13. Why the others are wrong: (A) 5 = 9 − 4 subtracts the variances. Variances add, even for a difference. (B) 25 = (2 + 3)² adds the variances’ square roots and squares the result, which is not how variances combine. (D) A variance cannot be negative.",
      "difficulty": "easy",
      "source": "legacy-403"
    },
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
      "question": "Group means are 10 and 14 with equal probabilities, and each within-group variance is 4. What is Var(X)?",
      "options": [
        "8",
        "4",
        "6",
        "12"
      ],
      "answer": 0,
      "explanation": "Answer (A). Between-group variance is 4 and expected within-group variance is 4. Total variance is 8, not just either component. Why the others are wrong: (B) 4 is only the within-group part. The group means differ, which adds a between-group variance. (C) 6 has no basis in either component. The total is the within-group variance (4) plus the between-group variance (4). (D) 12 is the average of the two group means, not a variance.",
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
    }
  ],
  "generating-functions": [
    {
      "question": "For a nonnegative integer-valued X, what is the coefficient of s² in G_X(s)?",
      "options": [
        "E[X²]",
        "P(X=2)",
        "P(X≤2)",
        "Var(X)"
      ],
      "answer": 1,
      "explanation": "Answer (B). G_X(s)=ΣₖP(X=k)sᵏ, so the coefficient of s² is P(X=2). Derivatives, rather than raw coefficients, produce moments. Why the others are wrong: (A) E[X²] comes from derivatives of G at s = 1, not from a coefficient. (C) P(X ≤ 2) is the sum of the first three coefficients. (D) The variance needs G″(1) + G′(1) − G′(1)², not a single coefficient.",
      "difficulty": "easy",
      "source": "legacy-420"
    },
    {
      "question": "If independent X and Y have PGFs G_X and G_Y, the PGF of X+Y is",
      "options": [
        "G_X+G_Y",
        "G_X/G_Y",
        "G_XG_Y",
        "G_X(G_Y(1))"
      ],
      "answer": 2,
      "explanation": "Answer (C). E[s^(X+Y)]=E[s^X]E[s^Y] by independence, so PGFs multiply. This corresponds to convolution of the PMFs. Why the others are wrong: (A) Adding PGFs would give total mass 2 at s = 1, so it is not a PGF. (B) Dividing would correspond to a difference of variables, not a sum. (D) G_Y(1) = 1, so this equals the constant G_X(1) = 1. Composition is used for random sums, not for X + Y.",
      "difficulty": "easy",
      "source": "legacy-421"
    },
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
      "question": "If X and Y are independent Poisson variables with rates 2 and 3, then X+Y is",
      "options": [
        "Poisson(1)",
        "Binomial(5,1/2)",
        "Poisson(6)",
        "Poisson(5)"
      ],
      "answer": 3,
      "explanation": "Answer (D). Their MGFs multiply to the Poisson MGF with rate 2+3=5. Adding the rates is the correct operation. Why the others are wrong: (A) Poisson(1) subtracts the rates (3 − 2). For independent sums the rates add. (B) A Poisson count is unbounded. A binomial is capped at 5. (C) Poisson(6) multiplies the rates (2 × 3) instead of adding them.",
      "difficulty": "hard",
      "source": "legacy-422"
    }
  ],
  "joint-distributions": [
    {
      "question": "For discrete X and Y, how is the marginal P(X=x) obtained from the joint PMF?",
      "options": [
        "Multiply all joint probabilities",
        "Condition on X=x",
        "Sum P(X=x,Y=y) over all y",
        "Subtract P(Y=y)"
      ],
      "answer": 2,
      "explanation": "Answer (C). All possible values of Y partition the event X=x, so their joint probabilities are summed. Why the others are wrong: (A) Multiplying joint probabilities has no meaning here. Probabilities of different cases for Y are added. (B) Conditioning on X = x gives the distribution of Y given X, not the marginal of X. (D) Subtracting does not remove Y. Summing over all y does.",
      "difficulty": "easy",
      "source": "legacy-408"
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
      "question": "For f(x,y)=2 on 0<x<y<1, what is Cov(X,Y)?",
      "options": [
        "0",
        "1/12",
        "1/36",
        "−1/36"
      ],
      "answer": 2,
      "explanation": "Answer (C). The means are 1/3 and 2/3, and E[XY]=1/4. Therefore covariance is 1/4−2/9=1/36. Why the others are wrong: (A) X < Y always, so X and Y move together and the covariance is positive. (B) 1/12 is the variance of a uniform variable, not this covariance. (D) The sign is wrong: large X goes with large Y (since X < Y), so the covariance is positive.",
      "difficulty": "hard",
      "source": "legacy-410"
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
    }
  ],
  "joint-transformations": [
    {
      "question": "For U=X+Y and V=X/(X+Y), the inverse mapping is",
      "options": [
        "x = u(1 + v), y = u(1 − v)",
        "x = uv, y = u(1 − v)",
        "x = u(1 − v), y = uv",
        "x = u/(1 + v), y = uv/(1 + v)"
      ],
      "answer": 1,
      "explanation": "Answer (B). Since V=X/U, X=UV and Y=U−X. Why the others are wrong: (A) Here x + y = 2u, not u. (C) This swaps the roles of x and y. Since V = X/U, it is x that equals uv. (D) Here x + y = u, but x/(x + y) = 1/(1 + v), not v.",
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
      "question": "If the original joint density is e^(−u) and the inverse Jacobian magnitude is u, the transformed density is",
      "options": [
        "e^(−u)",
        "u²e^(−u)",
        "e^(−2u)",
        "u e^(−u)"
      ],
      "answer": 3,
      "explanation": "Answer (D). Multiply the original density by the absolute inverse Jacobian: u e^(−u). Why the others are wrong: (A) e^(−u) forgets the Jacobian factor u. (B) u²e^(−u) squares the Jacobian factor. (C) e^(−2u) changes the exponent. Nothing in the transformation does that.",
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
    }
  ],
  "sums-convolution": [
    {
      "question": "For IID exponential(rate 1) variables X,Y, the density of X+Y is",
      "options": [
        "e^(−s)",
        "2e^(−2s)",
        "s²e^(−s)",
        "s e^(−s)"
      ],
      "answer": 3,
      "explanation": "Answer (D). Convolution gives ∫₀ˢe^(−s)dx=s e^(−s). Why the others are wrong: (A) e^(−s) is the density of ONE exponential, not of the sum. (B) 2e^(−2s) is the density of an exponential with rate 2 (the minimum of two), not the sum. (C) s²e^(−s) is not normalised. A Gamma density with shape 3 would be s²e^(−s)/2.",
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
      "question": "The first Borel–Cantelli lemma says that if ΣP(Aₙ) is finite, then",
      "options": [
        "Aₙ occur only finitely often almost surely",
        "Aₙ are independent",
        "Aₙ occur infinitely often almost surely",
        "P(Aₙ)=0 for every n"
      ],
      "answer": 0,
      "explanation": "Answer (A). A finite sum of event probabilities forces the probability of infinitely many occurrences to be zero; no independence is needed. Why the others are wrong: (B) No independence is needed for the first lemma. (C) That is the conclusion of the SECOND lemma, which needs independence and a divergent sum. (D) Each P(Aₙ) can be positive. Only the sum has to be finite.",
      "difficulty": "easy",
      "source": "legacy-438"
    },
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
      "question": "If Aₙ = A₁ for every n and P(A₁) = 1/2, then ΣP(Aₙ) diverges but P(Aₙ i.o.)",
      "options": [
        "equals 0",
        "equals 1",
        "is undefined",
        "equals one half"
      ],
      "answer": 3,
      "explanation": "Answer (D). The events are perfectly dependent and Aₙ i.o. is just A₁. This shows why independence is needed for the divergent-sum converse. Why the others are wrong: (A) A₁ happens with probability 1/2, so it happens infinitely often with probability 1/2, not 0. (B) Without independence a divergent sum does not force probability 1. (C) The probability is perfectly well defined. It equals P(A₁).",
      "difficulty": "easy",
      "source": "legacy-440"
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
    }
  ],
  "chernoff-hoeffding": [
    {
      "question": "Chernoff's method applies Markov's inequality to",
      "options": [
        "S−E[S]",
        "S²−E[S²]",
        "e^(tS)",
        "Only an event indicator"
      ],
      "answer": 2,
      "explanation": "Answer (C). For t>0, e^(tS) is nonnegative and S≥a implies e^(tS)≥e^(ta). Why the others are wrong: (A) Markov needs a nonnegative variable, and S − E[S] can be negative. (B) S² − E[S²] can be negative, and it does not give an exponential bound. (D) An indicator has expectation equal to the probability itself, so Markov gives nothing new.",
      "difficulty": "easy",
      "source": "legacy-435"
    },
    {
      "question": "The standard Hoeffding inequality for independent bounded variables",
      "options": [
        "Assumes independence and bounded ranges",
        "Gives an exact probability",
        "Needs only a finite mean",
        "Means the true probability equals the bound"
      ],
      "answer": 0,
      "explanation": "Answer (A). Independence and bounded ranges are assumptions, and the result is an upper bound rather than an equality. Why the others are wrong: (B) Hoeffding gives an upper bound, not an exact probability. (C) A finite mean is not enough. The variables must also be independent and bounded. (D) The bound is usually conservative. The true probability is smaller.",
      "difficulty": "easy",
      "source": "legacy-437"
    },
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
    }
  ],
  "concentration-inequalities": [
    {
      "question": "If X≥0 and E[X]=8, Markov gives P(X≥40) ≤",
      "options": [
        "0.05",
        "0.32",
        "0.2",
        "5"
      ],
      "answer": 2,
      "explanation": "Answer (C). Markov gives E[X]/40=8/40=0.2. The bound is dimensionless; 5 is not a valid probability bound. Why the others are wrong: (A) 0.05 = 8/160 divides by the wrong threshold. Markov divides E[X] by 40. (B) 0.32 = 8/25 uses a threshold of 25 instead of 40. (D) 5 = 40/8 inverts the ratio. A probability bound cannot exceed 1.",
      "difficulty": "easy",
      "source": "legacy-432"
    },
    {
      "question": "A variable has variance 9. Chebyshev bounds P(|X−E[X]|≥6) by",
      "options": [
        "3/2",
        "1/2",
        "1/4",
        "1/6"
      ],
      "answer": 2,
      "explanation": "Answer (C). Chebyshev gives 9/6²=9/36=1/4. Divide the variance by the square of the deviation. Why the others are wrong: (A) 3/2 = 9/6 divides by the deviation instead of its square. The bound would exceed 1. (B) 1/2 = 9/18 divides by σ·k = 3 × 6 instead of k² = 36. (D) 1/6 is 1/k and ignores both the variance 9 and the square.",
      "difficulty": "medium",
      "source": "legacy-433"
    },
    {
      "question": "An IID sample has variance 16. What Chebyshev bound applies to P(|X̄ₙ−μ|≥2) for n=8?",
      "options": [
        "1",
        "1/2",
        "1/4",
        "1/8"
      ],
      "answer": 1,
      "explanation": "Answer (B). Var(X̄ₙ)=16/8=2, so the bound is 2/2²=1/2. Use the variance of the mean, not one observation. Why the others are wrong: (A) 1 comes from using Var = 16 for one observation: 16/2² = 4, a useless bound above 1. The mean of 8 observations has variance 2. (C) 1/4 would need Var(X̄) = 1, but Var(X̄) = 16/8 = 2. (D) 1/8 = 1/n ignores the variance and the deviation.",
      "difficulty": "hard",
      "source": "legacy-434"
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
      "question": "A 95% frequentist confidence procedure is interpreted as",
      "options": [
        "The fixed parameter has a 95% probability of lying in this realised interval",
        "95% of intervals from repeated samples cover the fixed parameter",
        "95% of observations lie inside every interval",
        "The null hypothesis has a 95% probability of being true"
      ],
      "answer": 1,
      "explanation": "Answer (B). The 95% describes the long-run coverage of the interval-generating procedure under its assumptions, not a posterior probability for the fixed parameter. Why the others are wrong: (A) The parameter is fixed, not random. The 95% describes the procedure, not this realised interval. (C) The interval is about the parameter, not about 95% of the observations. (D) A confidence interval says nothing about the probability that a hypothesis is true.",
      "difficulty": "easy",
      "source": "legacy-444"
    },
    {
      "question": "A test has significance level α=0.01. Under a true null hypothesis, its Type I error probability is",
      "options": [
        "0.99",
        "0.01",
        "0.10",
        "The power"
      ],
      "answer": 1,
      "explanation": "Answer (B). The significance level controls the probability of rejecting a true null hypothesis. Why the others are wrong: (A) 0.99 = 1 − α is the probability of NOT rejecting a true null. (C) 0.10 has no link to α = 0.01. (D) Power is the probability of rejecting a FALSE null, a different quantity.",
      "difficulty": "easy",
      "source": "legacy-445"
    },
    {
      "question": "A two-sided test reports p=0.03. Which interpretation is valid?",
      "options": [
        "There is a 3% probability that H₀ is true given the data",
        "There is a 97% probability that H₁ is true given the data",
        "Assuming H₀, data at least this extreme have probability 0.03",
        "The effect is necessarily large enough to matter in practice"
      ],
      "answer": 2,
      "explanation": "Answer (C). The p-value is computed under the null model and measures extremeness of the data. It is not the probability of either hypothesis and says nothing by itself about practical importance. Why the others are wrong: (A) The p-value is computed assuming H₀ is true. It is not the probability that H₀ is true. (B) The p-value gives no probability for H₁ either. (D) A small p-value says the data are unlikely under H₀. It does not say the effect is large or important.",
      "difficulty": "easy",
      "source": "legacy-446"
    },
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
    }
  ],
  "likelihood-estimation": [
    {
      "question": "When constructing a likelihood L(θ;x), which quantity is held fixed?",
      "options": [
        "The parameter θ",
        "The sample size must be random",
        "The observed data x",
        "The likelihood must integrate to one over θ"
      ],
      "answer": 2,
      "explanation": "Answer (C). The observed data are fixed and the likelihood is examined as a function of the unknown parameter. It is not automatically a probability distribution over parameters. Why the others are wrong: (A) θ is the unknown parameter and it varies. The data are what is fixed. (B) The sample size is not random in the definition of the likelihood. (D) The likelihood is not a density over θ. It need not integrate to one.",
      "difficulty": "easy",
      "source": "legacy-441"
    },
    {
      "question": "A Bernoulli sample contains 18 successes in 30 trials. Its maximum-likelihood estimate of p is",
      "options": [
        "0.30",
        "0.50",
        "0.80",
        "0.60"
      ],
      "answer": 3,
      "explanation": "Answer (D). The Bernoulli MLE is the observed success proportion: p̂=18/30=0.60. Why the others are wrong: (A) 0.30 = 9/30 would correspond to 9 successes. (B) 0.50 ignores the data. (C) 0.80 = 24/30 would correspond to 24 successes.",
      "difficulty": "easy",
      "source": "legacy-442"
    },
    {
      "question": "X₁, X₂, X₃, X₄ are independent with variance 8. The quantity S² = (1/4) Σ (Xᵢ − X̄)² divides by 4 instead of 3. What is E[S²]?",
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
      "question": "A fair coin has been tossed 8 times and landed heads every time. On the next toss, assuming a fair independent coin, what is P(heads)?",
      "options": [
        "0",
        "1/9",
        "8/9",
        "1/2"
      ],
      "answer": 3,
      "explanation": "Answer (D). Independent tosses do not remember previous results. The next toss still has probability 1/2 of heads. Why the others are wrong: (A) A fair coin has no memory, so tails is not forced after a streak. (B) 1/9 treats the streak as evidence that heads is rare. The coin is given to be fair. (C) 8/9 treats the streak as evidence that the coin favours heads. The coin is given to be fair.",
      "difficulty": "easy",
      "source": "legacy-426"
    },
    {
      "question": "The weak law of large numbers states that the sample mean",
      "options": [
        "becomes exactly equal to μ after a fixed number of trials",
        "converges in probability to μ under its assumptions",
        "makes individual observations less variable",
        "must be normally distributed for every n"
      ],
      "answer": 1,
      "explanation": "Answer (B). The weak law concerns convergence in probability of averages, not exact equality or a change in the individual observation distribution. Why the others are wrong: (A) The sample mean only gets close to μ in probability. It is not exactly μ after any fixed number of trials. (C) Individual observations keep their own variability. It is the average that becomes less variable. (D) No normality is needed. The law only needs a finite mean.",
      "difficulty": "easy",
      "source": "legacy-427"
    },
    {
      "question": "If σ=8 and n=64, the standard error of the sample mean is",
      "options": [
        "8",
        "4",
        "1",
        "1/8"
      ],
      "answer": 2,
      "explanation": "Answer (C). SE=σ/√n=8/8=1. The standard error falls with the square root of sample size. Why the others are wrong: (A) 8 is σ itself, the spread of a single observation. (B) 4 = σ/2 divides by 2 instead of √64 = 8. (D) 1/8 = 1/√64 forgets to multiply by σ = 8.",
      "difficulty": "easy",
      "source": "legacy-428"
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
    }
  ],
  "limit-theorems-deep": [
    {
      "question": "For IID data with finite variance σ², the standard deviation of the sample mean is",
      "options": [
        "σn",
        "σ/√n",
        "σ/n",
        "σ²/√n"
      ],
      "answer": 1,
      "explanation": "Answer (B). Var(X̄)=σ²/n, so its standard deviation is σ/√n. It is not σ/n. Why the others are wrong: (A) Multiplying by n would make the spread of the mean grow with n. (C) σ/n divides by n instead of √n. (D) σ²/√n mixes up variance and standard deviation. Var(X̄) = σ²/n.",
      "difficulty": "easy",
      "source": "legacy-429"
    },
    {
      "question": "The central limit theorem primarily describes the limiting distribution of",
      "options": [
        "A standardized sum or mean under suitable assumptions",
        "Every individual observation becoming normal",
        "The population mean changing with n",
        "All sample paths becoming constant"
      ],
      "answer": 0,
      "explanation": "Answer (A). The CLT applies to appropriately centered and scaled sums or sample means. It does not say each observation or the population itself becomes normal. Why the others are wrong: (B) Individual observations do not change with n. The CLT concerns standardised sums or means. (C) The population mean is a fixed number. It does not change with n. (D) Sample paths do not become constant. After standardising, the sum has a non-degenerate limit.",
      "difficulty": "easy",
      "source": "legacy-430"
    },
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
    }
  ],
  "markov": [
    {
      "question": "In a two-state Markov chain, a row of the transition matrix is [0.7, 0.3]. What does the 0.3 mean?",
      "options": [
        "The probability of the current state is 0.3",
        "The chain has 0.3 states",
        "The long-run probability is necessarily 0.3",
        "The probability of moving to the second state next is 0.3"
      ],
      "answer": 3,
      "explanation": "Answer (D). In a row-stochastic transition matrix, each entry is the one-step probability of moving from the row's current state to the column's destination state. Why the others are wrong: (A) 0.3 is a transition probability, not the probability of the current state. (B) “0.3 states” has no meaning. (C) The long-run probability comes from solving πP = π and is not generally 0.3.",
      "difficulty": "easy",
      "source": "legacy-447"
    },
    {
      "question": "If the current state is i, the Markov property says the distribution of the next state depends on",
      "options": [
        "the current state, not the earlier history",
        "the entire past history of the chain",
        "the initial state of the chain only",
        "the number of states in the chain"
      ],
      "answer": 0,
      "explanation": "Answer (A). Conditional on the present state, the next state is independent of the earlier history. Why the others are wrong: (B) That would make the chain non-Markov. The Markov property removes the dependence on the earlier history once the present is known. (C) The initial state matters only through the current state. (D) The number of states fixes the size of the matrix, not which row is used.",
      "difficulty": "easy",
      "source": "legacy-448"
    },
    {
      "question": "A valid row-stochastic transition matrix must have",
      "options": [
        "negative entries allowed, columns summing to 0",
        "identical rows in every transition matrix",
        "nonzero entries only on the diagonal",
        "nonnegative entries, with rows summing to 1"
      ],
      "answer": 3,
      "explanation": "Answer (D). Each row represents a probability distribution over next states, so entries are nonnegative and sum to one. Why the others are wrong: (A) Probabilities cannot be negative, and it is the rows (not the columns) that must sum to 1. (B) Rows can differ, and usually do. Equal rows are a very special case. (C) Only diagonal entries means every state is absorbing. That is allowed but not required.",
      "difficulty": "easy",
      "source": "legacy-449"
    },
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
    }
  ],
  "markov-chain-analysis": [
    {
      "question": "For P=[[0.8,0.2],[0.3,0.7]], a stationary distribution is",
      "options": [
        "(0.6,0.4)",
        "(0.5,0.5)",
        "(0.8,0.2)",
        "(0.3,0.7)"
      ],
      "answer": 0,
      "explanation": "Answer (A). Balance flow gives 0.2π₁=0.3π₂, so π₁:π₂=3:2 and π=(0.6,0.4). A row of P is not generally the stationary distribution. Why the others are wrong: (B) (0.5, 0.5) gives flows 0.5·0.2 = 0.10 and 0.5·0.3 = 0.15, which do not balance. (C) A row of P is not generally stationary. For (0.8, 0.2) the flows 0.16 and 0.06 do not balance. (D) For (0.3, 0.7) the flows 0.06 and 0.21 do not balance.",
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
      "explanation": "Answer (D). Given the number of arrivals in [0, 1], each arrival time is independently uniform on [0, 1]. So the number in the first half hour is Binomial(5, 1/2). P(exactly 2) = C(5,2)/2⁵ = 10/32 = 5/16. Why the others are wrong: (A) This is C(5,1)/32, the probability of exactly 1 arrival in the first half hour. (B) Reads 2 out of 5 as the probability. It is the observed fraction, not the probability of that split. (C) Assumes the split is equally likely to be 2 or not 2.",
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
      "question": "The survival function S(t) equals",
      "options": [
        "P(T≤t)",
        "f(t)/F(t)",
        "P(T>t)",
        "E[T]−t"
      ],
      "answer": 2,
      "explanation": "Answer (C). Survival is the probability the lifetime exceeds t. Why the others are wrong: (A) P(T ≤ t) is the CDF F(t), not the survival function. (B) The hazard rate is f(t)/S(t), and f(t)/F(t) is not a standard quantity. (D) E[T] − t is not a probability.",
      "difficulty": "easy",
      "source": "legacy-462"
    },
    {
      "question": "Two independent components have reliabilities 0.9 and 0.8. Their series reliability is",
      "options": [
        "0.72",
        "0.98",
        "0.85",
        "0.20"
      ],
      "answer": 0,
      "explanation": "Answer (A). Both components must work, so 0.9·0.8=0.72. Why the others are wrong: (B) 0.98 = 1 − 0.1 · 0.2 is the reliability of a PARALLEL system. (C) 0.85 is the average of the two, but in series both must work. (D) 0.20 is the failure probability of the weaker component.",
      "difficulty": "easy",
      "source": "legacy-463"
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
    }
  ],
  "bayesian-computation": [
    {
      "question": "For 400 independent posterior draws, the sample standard deviation of g(θ) is 2. What is the estimated MCSE of its sample mean?",
      "options": [
        "2",
        "0.5",
        "0.1",
        "0.01"
      ],
      "answer": 2,
      "explanation": "Answer (C). MCSE≈s/√n=2/20=0.1. This quantifies simulation error in the mean, not posterior spread. Why the others are wrong: (A) 2 is the sample standard deviation, the spread of the draws, not the error of their mean. (B) 0.5 = 2/4 divides by 4 (√16) instead of √400 = 20. (D) 0.01 = 2/200 divides by n/2 instead of √n = 20.",
      "difficulty": "easy",
      "source": "legacy-477"
    },
    {
      "question": "An MCMC chain has 2,000 retained draws and integrated autocorrelation time 8. Its approximate effective sample size is",
      "options": [
        "250",
        "16,000",
        "2,000",
        "8"
      ],
      "answer": 0,
      "explanation": "Answer (A). n_eff≈n/τ=2000/8=250. Dependence means the information content is much smaller than the iteration count. Why the others are wrong: (B) 16,000 = n·τ multiplies instead of dividing. (C) 2,000 = n counts every draw as independent. (D) 8 is the autocorrelation time τ itself.",
      "difficulty": "medium",
      "source": "legacy-478"
    },
    {
      "question": "Which conclusion is justified by R-hat close to 1 when trace plots still show chains stuck in distinct regions?",
      "options": [
        "Convergence is guaranteed by R-hat close to 1",
        "The diagnostics conflict, so convergence is not established",
        "The posterior variance must be close to zero",
        "The chains are mixing well and are independent"
      ],
      "answer": 1,
      "explanation": "Answer (B). R-hat is a diagnostic, not proof. Sticking and separated traces are warning signs that require investigation even when a scalar summary looks reassuring. Why the others are wrong: (A) R-hat close to 1 is necessary but not sufficient. Stuck chains can still produce it. (C) R-hat says nothing about the size of the posterior variance. (D) Chains stuck in different regions are not mixing, and R-hat near 1 does not show otherwise.",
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
    }
  ],
  "martingales": [
    {
      "question": "A fair simple random walk is stopped when it first reaches +1. Why does E[Sτ]=1 not violate optional stopping?",
      "options": [
        "The walk is not a martingale at all",
        "The stopping time is bounded by a constant",
        "The terminal value S_τ is not integrable",
        "The conditions for optional stopping are not met"
      ],
      "answer": 3,
      "explanation": "Answer (D). The hitting time is almost surely finite but unbounded with infinite expected duration. The conditions that justify optional stopping at this limit are not met. Why the others are wrong: (A) A fair ±1 walk is a martingale. (B) The hitting time is not bounded by any constant. It can be arbitrarily long. (C) S_τ = 1 is a constant, so it is integrable.",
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
      "explanation": "Answer (A). S² − n is a martingale, so E[S_T²] = E[T]. The walk ends at +5 with probability 3/8 and at −3 with probability 5/8, so E[S_T²] = 25 × 3/8 + 9 × 5/8 = 75/8 + 45/8 = 15. Hence E[T] = 15 = 3 × 5. Why the others are wrong: (B) Takes the distance between the two barriers (3 + 5) as the step count. (C) Uses (3 + 5)²/4, the value for a walk started exactly in the middle. (D) Uses 3² + 5², dropping the probabilities of ending at each barrier.",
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
      "explanation": "Answer (C). Each step has mean p − q = 0.2. By Wald’s identity, E[S_T] = E[T] × 0.2. The walk stops exactly when S_T = 5, so E[T] = 5/0.2 = 25. Why the others are wrong: (A) Assumes every step moves up. Down-steps have to be made up for, which takes more steps. (B) Divides 5 by 0.4 (the down-probability) instead of by the drift 0.6 − 0.4 = 0.2. (D) Divides 5 by a drift of 0.1. The drift is p − q = 0.2.",
      "difficulty": "hard",
      "source": "new-K36"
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
    }
  ],
  "mcmc": [
    {
      "question": "For a symmetric Metropolis proposal, the acceptance probability is",
      "options": [
        "π(x)+π(y)",
        "always 1/2",
        "min(1, π(y)/π(x))",
        "q(y|x)/q(x|y) only"
      ],
      "answer": 2,
      "explanation": "Answer (C). Proposal probabilities cancel because they are equal in both directions. The target density ratio remains, capped at one. Why the others are wrong: (A) A sum of densities is not a ratio and can exceed 1. (B) A constant 1/2 would ignore the target distribution. (D) The proposal ratio q(y|x)/q(x|y) equals 1 for a symmetric proposal. The target ratio is what remains.",
      "difficulty": "easy",
      "source": "legacy-474"
    },
    {
      "question": "Which statement about MCMC output is correct?",
      "options": [
        "Every iteration is independent by construction",
        "The raw iteration count always equals effective sample size",
        "Acceptance rate alone proves convergence",
        "Autocorrelation can reduce effective sample size"
      ],
      "answer": 3,
      "explanation": "Answer (D). MCMC samples are generally dependent, so autocorrelation reduces effective information. Neither iteration count nor acceptance rate alone proves convergence. Why the others are wrong: (A) MCMC draws are generally dependent. (B) Autocorrelation makes the effective sample size smaller than the iteration count. (C) The acceptance rate does not prove convergence. A chain can accept often and still move very slowly.",
      "difficulty": "easy",
      "source": "legacy-476"
    },
    {
      "question": "A proposed state has target density half the current state under a symmetric proposal. Its acceptance probability is",
      "options": [
        "α = 1/2",
        "α = 1",
        "α = 0",
        "α = 2"
      ],
      "answer": 0,
      "explanation": "Answer (A). α=min(1,0.5)=0.5. The chain sometimes accepts lower-density moves so it can explore the full target. Why the others are wrong: (B) α = 1 happens when the proposed state has higher or equal density. (C) α = 0 would never accept a lower-density move. Metropolis sometimes does. (D) A probability cannot exceed 1. The cap in min(1, ·) applies.",
      "difficulty": "easy",
      "source": "legacy-475"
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
    }
  ],
  "monte-carlo": [
    {
      "question": "If IID Monte Carlo sample size increases from 1,000 to 4,000, its standard error approximately",
      "options": [
        "Roughly doubles",
        "Falls to about a quarter",
        "Roughly halves",
        "Stays about the same"
      ],
      "answer": 2,
      "explanation": "Answer (C). Standard error scales as 1/√n. Quadrupling n halves error; it does not cut error to one quarter. Why the others are wrong: (A) The error shrinks with more samples. It does not grow. (B) A quarter would need 16 times as many samples, not 4 times. (D) More samples reduce the error.",
      "difficulty": "easy",
      "source": "legacy-471"
    },
    {
      "question": "Why may a very large Monte Carlo run still be misleading?",
      "options": [
        "Sampling error always grows with n",
        "It can estimate the wrong model very precisely",
        "Averages cannot estimate expectations",
        "Standard error does not depend on variance"
      ],
      "answer": 1,
      "explanation": "Answer (B). More samples reduce Monte Carlo noise for the implemented model, but cannot correct model misspecification, biased sampling, or coding errors. Why the others are wrong: (A) Sampling error shrinks as n grows. (C) Averages do estimate expectations. That is the law of large numbers. (D) The standard error is σ/√n, so it does depend on the variance.",
      "difficulty": "easy",
      "source": "legacy-473"
    },
    {
      "question": "A simulation estimates a probability as 0.25 from 10,000 independent trials. Its approximate standard error is",
      "options": [
        "0.25",
        "0.025",
        "0.075",
        "0.0043"
      ],
      "answer": 3,
      "explanation": "Answer (D). √(0.25·0.75/10,000)=√0.00001875≈0.00433. Standard error is not the probability itself. Why the others are wrong: (A) 0.25 is the probability estimate itself, not its standard error. (B) 0.025 = 0.25/10 divides by 10 instead of √10,000 = 100, and skips the p(1 − p) factor. (C) 0.075 = 0.75/10 makes the same slip as 0.025.",
      "difficulty": "medium",
      "source": "legacy-472"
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
    }
  ],
  "renewal-queueing": [
    {
      "question": "An M/M/1 system has λ=2 and μ=3 per hour. Its empty-system probability is",
      "options": [
        "2/3",
        "1/2",
        "1/6",
        "1/3"
      ],
      "answer": 3,
      "explanation": "Answer (D). ρ=2/3, hence P(N=0)=1−ρ=1/3. Why the others are wrong: (A) 2/3 is ρ, the probability that the server is busy. (B) 1/2 has no link with λ = 2 and μ = 3. (C) 1/6 has no meaning here. The empty probability is 1 − λ/μ.",
      "difficulty": "easy",
      "source": "legacy-469"
    },
    {
      "question": "For λ = 2/hour and μ = 3/hour, the mean count is L = 2 and the mean time is W = 1 hour. Which general relation, valid for any stable queue, do they satisfy?",
      "options": [
        "L=λ/W",
        "W=μ−λ",
        "L=λW",
        "L=ρ²"
      ],
      "answer": 2,
      "explanation": "Answer (C). Little's law is L=λW, giving 2=(2 per hour)(1 hour). Why the others are wrong: (A) L = λ/W has the wrong units. It matches here only because W = 1. (B) W = μ − λ = 1 holds here by coincidence. It is not a general law. (D) L = ρ² = 4/9, which is not 2.",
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
  ]
};
