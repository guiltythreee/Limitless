import type { Lesson } from "./types";

/** Sequence 06 · Diviner — truth-teller puzzles and proof techniques. */
export const rank06: Lesson[] = [
  {
    id: "knights-knaves", rank: 6, title: "Knights, Knaves & Truth-Teller Puzzles", minutes: 18,
    description: "Solve puzzles in which some speakers always lie.",
    objective: "Translate each speaker’s statement into a logical condition and solve truth-teller and liar puzzles systematically.",
    body: [
      "In a knights-and-knaves puzzle every inhabitant is either a knight, who always tells the truth, or a knave, who always lies. A speaker’s statement is true exactly when the speaker is a knight. That one fact, “S says X” means “S is a knight if and only if X is true”, is the whole method.",
      "Give each person a variable (true = knight). For each statement write the biconditional “speaker is a knight ↔ statement”. The puzzle becomes a set of conditions over true and false, which you can solve by cases or with a truth table.",
      "Self-reference gives quick results. If A says “I am a knave”, then A cannot be a knight (the statement would be true) and cannot be a knave (the statement would be a truth, which a knave cannot say). So nobody can say it. By contrast, “I am a knight” can be said by either type, so it carries no information.",
      "Statements about others are easy to decode. If A says “B is a knave”, A and B are of different types; if A says “B is a knight”, A and B are of the same type. A statement such as “at least one of us is a knave” is true or false depending on the speakers’ types, so test each case.",
      "Work with the two possibilities for one person, follow the consequences, and discard any case that leads to a contradiction. If both cases survive, check whether the puzzle really determines the answer."
    ],
    formulas: [
      { label: "Speaker rule", text: "S says X ⟹ (S is a knight ↔ X is true)" },
      { label: "A says “B is a knave”", text: "A and B are of different types" },
      { label: "A says “B is a knight”", text: "A and B are of the same type" },
      { label: "“I am a knight”", text: "Consistent for both types, so it gives no information" }
    ],
    examples: [
      { title: "Different types", problem: "A says: “B is a knave.” B says: “A and I are of the same type.” Find the types.", steps: [
        "From A’s statement, A and B are of different types.",
        "B says they are of the same type, which is false. A false statement means B is a knave.",
        "Then A, being different, is a knight. Check: A truly says B is a knave, and B falsely claims they match."
      ] },
      { title: "“We are both knaves”", problem: "A says: “Both of us are knaves.” What are A and B?", steps: [
        "If A were a knight, the statement would be true, so A would be a knave: a contradiction.",
        "So A is a knave and the statement is false. It is false when at least one of the two is a knight.",
        "A is a knave, so B must be the knight."
      ] },
      { title: "“At least one of us is a knave”", problem: "A says: “At least one of us is a knave.” What are A and B?", steps: [
        "If A were a knave, the statement would have to be false, meaning both are knights: a contradiction with A being a knave.",
        "So A is a knight and the statement is true: at least one of the two is a knave.",
        "A is a knight, so B is the knave."
      ] }
    ],
    quiz: [
      { question: "Knights always tell the truth and knaves always lie. If someone says “I am a knight”, what can you conclude?", options: ["They are a knight", "They are a knave", "They could be either", "The statement is impossible"], answer: 2, difficulty: "easy", explanation: "A knight truthfully says it and a knave falsely says it, so the statement gives no information about the speaker." },
      { question: "A says “B is a knight.” What does this tell you about A and B?", options: ["They are of different types", "They are of the same type", "Both are knights", "Both are knaves"], answer: 1, difficulty: "easy", explanation: "If A is a knight, B is a knight; if A is a knave, the statement is false so B is a knave. Either way they match." },
      { question: "A says: “B is a knave.” B says: “A is a knave.” Which of the following is certain?", options: ["Both are knights", "Both are knaves", "Exactly one is a knight", "Neither statement can be made"], answer: 2, difficulty: "medium", explanation: "Each statement says the two are of different types, so exactly one is a knight. Both arrangements (A knight and B knave, or the reverse) are consistent, so the puzzle does not say which." },
      { question: "A says: “Exactly one of us is a knight.” What can you conclude about B?", options: ["B is a knight", "B is a knave", "B has the same type as A", "Nothing can be determined"], answer: 1, difficulty: "medium", explanation: "If A is a knight the statement is true, so B is a knave. If A is a knave the statement is false, so the pair is not “exactly one knight”; with A a knave that means B is a knave too. B is a knave in every case." },
      { question: "A says: “I am a knave or B is a knight.” What are A and B?", options: ["Both are knights", "A is a knight and B is a knave", "A is a knave and B is a knight", "Both are knaves"], answer: 0, difficulty: "hard", explanation: "If A were a knave, “I am a knave” would be true, making the whole statement true, which a knave cannot say. So A is a knight, the statement is true, and since “I am a knave” is false, B must be a knight." },
      { question: "A says “B is a knave.” B says “C is a knave.” C says “A and B are both knights.” How many of the three are knights?", options: ["0", "1", "2", "3"], answer: 1, difficulty: "hard", explanation: "A and B are of different types, and B and C are of different types, so A and C match. C’s claim “A and B are both knights” is impossible because A and B differ, so C is a knave, and so is A. Then B is the single knight." }
    ]
  },
  {
    id: "case-analysis", rank: 6, title: "Case Analysis & Proof by Contradiction", minutes: 17,
    description: "Split a problem into exhaustive cases, or assume the opposite and reach an absurdity.",
    objective: "Use exhaustive case splits, proof by contradiction, contrapositive proofs and counterexamples to settle logical questions.",
    body: [
      "Case analysis splits a problem into cases that together cover every possibility. The cases must be exhaustive, because a missed possibility leaves the proof incomplete, and the conclusion must be established in each case. Overlapping cases are harmless.",
      "Proof by contradiction assumes that the statement to be proved is false and derives something impossible: a statement together with its negation, or a fact known to be false. Since the assumption leads to an absurdity, it must be false, and the original statement is true.",
      "To prove P → Q by contradiction, assume P ∧ ¬Q and derive a contradiction; this works because ¬(P → Q) ≡ P ∧ ¬Q. A related technique, proving the contrapositive ¬Q → ¬P, is often cleaner because ¬Q gives you something concrete to work with.",
      "Counterexamples disprove universal claims. To refute “for every x, P(x)”, produce one x where P fails. A counterexample must satisfy the hypotheses exactly: a case that violates a hypothesis proves nothing.",
      "In puzzles, combine these tools: pick the most constrained person or object, split into its possible states, propagate the consequences, and discard cases that contradict a given fact. Record why each case dies so you do not repeat work."
    ],
    formulas: [
      { label: "Proof by cases", text: "P ∨ Q,  P → R,  Q → R  ⊢  R" },
      { label: "Contradiction", text: "¬S → (X ∧ ¬X)  ⊢  S" },
      { label: "Negating a conditional", text: "¬(P → Q) ≡ P ∧ ¬Q" },
      { label: "Contrapositive proof", text: "prove ¬Q → ¬P in place of P → Q" }
    ],
    examples: [
      { title: "A parity argument", problem: "Prove: if n² is even then n is even.", steps: [
        "Use the contrapositive: if n is odd then n² is odd.",
        "Write n = 2k + 1. Then n² = 4k² + 4k + 1 = 2(2k² + 2k) + 1, which is odd.",
        "So the contrapositive is true, and therefore the original statement is true."
      ] },
      { title: "Contradiction", problem: "Prove that among any three integers, two have the same parity.", steps: [
        "Suppose, for contradiction, that no two of the three have the same parity.",
        "There are only two parities (even and odd), so three integers with pairwise different parities would need three distinct parities.",
        "That is impossible, so two of the integers share a parity."
      ] },
      { title: "A case split", problem: "Show that n² + n is even for every integer n.", steps: [
        "Case 1, n even: n = 2k gives n² + n = 4k² + 2k = 2(2k² + k), which is even.",
        "Case 2, n odd: n = 2k + 1 gives n² + n = (4k² + 4k + 1) + (2k + 1) = 4k² + 6k + 2 = 2(2k² + 3k + 1), which is even.",
        "The two cases cover every integer, so n² + n is always even."
      ] }
    ],
    quiz: [
      { question: "Proof by contradiction starts by assuming that…", options: ["the statement to be proved is true", "the statement to be proved is false", "the premises are false", "a counterexample to the premises exists"], answer: 1, difficulty: "easy", explanation: "You assume the negation of what you want to prove and show that this leads to an impossibility." },
      { question: "Which value disproves “Every prime number is odd”?", options: ["The prime 3", "The prime 2", "The number 4", "The number 9"], answer: 1, difficulty: "easy", explanation: "2 is a prime and it is even. The number 4 is not prime and 9 is odd and not prime, so neither is a counterexample." },
      { question: "To prove P → Q by contradiction, you assume…", options: ["¬P ∧ Q", "P ∧ ¬Q", "¬P ∧ ¬Q", "P ∧ Q"], answer: 1, difficulty: "medium", explanation: "The negation of P → Q is P ∧ ¬Q, so that is the assumption from which a contradiction must be derived." },
      { question: "A case analysis proves R by showing P → R and Q → R. What else is needed for the argument to be complete?", options: ["P and Q must be disjoint", "P and Q must both be true", "P ∨ Q must be established, so the cases cover every possibility", "R must be known beforehand"], answer: 2, difficulty: "medium", explanation: "Each case only helps if the cases between them exhaust the possibilities. Disjointness is not required." },
      { question: "Claim: “If x is real and x² > 1, then x > 1.” Which value is a counterexample?", options: ["x = 2", "x = 0.5", "x = −2", "x = 1"], answer: 2, difficulty: "hard", explanation: "A counterexample makes the hypothesis true and the conclusion false. x = −2 gives x² = 4 > 1 but x > 1 fails. x = 2 satisfies both parts, and x = 0.5 and x = 1 violate the hypothesis." },
      { question: "Which statement is equivalent to “If n² is divisible by 3 then n is divisible by 3” (n an integer)?", options: ["If n is divisible by 3 then n² is divisible by 3", "If n is not divisible by 3 then n² is not divisible by 3", "If n² is not divisible by 3 then n is divisible by 3", "If n² is divisible by 3 then n is not divisible by 3"], answer: 1, difficulty: "hard", explanation: "The contrapositive of P → Q is ¬Q → ¬P. Here P is “n² is divisible by 3” and Q is “n is divisible by 3”, so ¬Q → ¬P is the second option." }
    ]
  },
  {
    id: "self-reference-consistency", rank: 6, title: "Self-Reference, Paradoxes & Consistency", minutes: 16,
    description: "See why some statements cannot be given a truth value, and test sets of statements for consistency.",
    objective: "Analyse self-referential statements, recognise the liar and barber paradoxes, and test whether a set of statements is consistent.",
    body: [
      "A set of statements is consistent if some assignment of truth values makes all of them true at once. If no assignment works, the set is inconsistent. Consistency does not mean the statements are actually true, only that they could all be true together.",
      "To test consistency, search for an assignment (a model) that satisfies every statement, or derive a contradiction. One satisfying assignment is enough to show consistency, whereas showing inconsistency requires ruling out every assignment.",
      "Self-reference can break truth values. The liar sentence “This statement is false” is true only if it is false and false only if it is true, so no assignment works. By contrast, “This statement is true” is consistent with either value and carries no information.",
      "The barber paradox: a barber shaves exactly those who do not shave themselves. Does the barber shave himself? If he does, he should not; if he does not, he should. The conclusion is that no such barber can exist. It is a proof by contradiction that the conditions are inconsistent.",
      "In puzzles, a statement such as “Exactly one of these statements is false” must be analysed over all assignments. Work out the true statements in each case and keep only the cases that agree with what the statements claim."
    ],
    formulas: [
      { label: "Consistent", text: "some truth assignment makes every statement true" },
      { label: "Liar sentence", text: "L ↔ ¬L has no solution" },
      { label: "Barber", text: "Shaves(b, b) ↔ ¬Shaves(b, b) is impossible" },
      { label: "Inconsistent", text: "no assignment satisfies all the statements" }
    ],
    examples: [
      { title: "A consistent set", problem: "Is the set {P ∨ Q, ¬P, Q → R} consistent?", steps: [
        "¬P forces P false, and then P ∨ Q forces Q true.",
        "Q → R with Q true forces R true.",
        "The assignment P = F, Q = T, R = T satisfies all three, so the set is consistent."
      ] },
      { title: "An inconsistent set", problem: "Is {A → B, B → C, A, ¬C} consistent?", steps: [
        "A is true, so A → B forces B true.",
        "B is true, so B → C forces C true.",
        "But ¬C requires C false. No assignment works, so the set is inconsistent."
      ] },
      { title: "Statements about statements", problem: "S1 says “S2 is false.” S2 says “S3 is false.” S3 says “S1 and S2 are both false.” Which are true?", steps: [
        "S1 and S2 have opposite truth values, so they cannot both be false, and S3 is false.",
        "S3 false means S2 is true, since S2 says exactly that.",
        "Then S1 is false. Check S3: “S1 and S2 are both false” is false, as claimed. Only S2 is true."
      ] }
    ],
    quiz: [
      { question: "A set of statements is consistent when…", options: ["each statement is true in reality", "some truth assignment makes all of them true", "at least one is true", "none is a conditional"], answer: 1, difficulty: "easy", explanation: "Consistency only asks whether all of them could be true together." },
      { question: "The liar sentence “This statement is false” is problematic because…", options: ["it is long", "assuming it true makes it false and assuming it false makes it true", "it uses negation", "it has no subject"], answer: 1, difficulty: "easy", explanation: "Neither truth value is stable, so classical logic cannot assign it one." },
      { question: "Which set is inconsistent?", options: ["{P, P → Q}", "{P ∨ Q, ¬P}", "{P → Q, ¬Q, P}", "{P ∧ Q, Q}"], answer: 2, difficulty: "medium", explanation: "P true and Q false would make P → Q false, so {P → Q, ¬Q, P} has no satisfying assignment. The others are all satisfiable." },
      { question: "A barber shaves exactly those who do not shave themselves. The correct conclusion is…", options: ["the barber shaves himself", "the barber does not shave himself", "no such barber can exist", "the barber shaves no one"], answer: 2, difficulty: "medium", explanation: "Either answer to “does he shave himself?” contradicts the condition, so no such barber exists." },
      { question: "S1: “S2 is false.” S2: “S3 is false.” S3: “S1 and S2 are both false.” Which statements are true?", options: ["Only S1", "Only S2", "Only S3", "S1 and S3"], answer: 1, difficulty: "hard", explanation: "S1 and S2 are opposite, so “both false” is impossible and S3 is false. Then S2, which says S3 is false, is true, and S1 is false." },
      { question: "Is the set {P ∨ Q, ¬P ∨ R, ¬Q ∨ R, ¬R} consistent?", options: ["Yes: P = T, Q = T, R = F", "Yes: P = F, Q = F, R = F", "No: the set is inconsistent", "Only if R is true"], answer: 2, difficulty: "hard", explanation: "¬R forces R false, so ¬P ∨ R forces P false and ¬Q ∨ R forces Q false. Then P ∨ Q is false, a contradiction." }
    ]
  }
];
