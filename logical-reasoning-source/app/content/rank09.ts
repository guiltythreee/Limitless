import type { Lesson } from "./types";

/**
 * Sequence 09 · Initiate — statements, connectives and equivalence.
 * Original Limitless lessons; references guide topic selection only.
 */
export const rank09: Lesson[] = [
  {
    id: "statements-connectives", rank: 9, title: "Statements, Connectives & Truth Tables", minutes: 14,
    description: "Turn sentences into propositions and compute their truth values.",
    objective: "Decide which sentences are statements, build compound statements with ¬, ∧, ∨, ⊕, and evaluate them with truth tables.",
    body: [
      "A statement (proposition) is a sentence that is definitely true or definitely false. “7 is prime” is a statement. “Close the door” is a command and “Is it raining?” is a question, so neither is a statement. “x + 1 = 5” has no truth value until x is specified.",
      "Compound statements are built from simpler ones with connectives. ¬P (not P) flips the truth value. P ∧ Q (and) is true only when both parts are true. P ∨ Q (or) is true when at least one part is true: logic uses the inclusive “or” unless told otherwise. P ⊕ Q (exclusive or) is true when exactly one part is true.",
      "A truth table lists every combination of truth values of the basic statements and computes the compound statement row by row. With n basic statements there are 2ⁿ rows, so two statements give four rows and three give eight. List the rows in a fixed order so none is missed or repeated.",
      "Translate carefully. “P but Q” means P ∧ Q. “Neither P nor Q” means ¬P ∧ ¬Q, which is the same as ¬(P ∨ Q). “P unless Q” is usually read as P ∨ Q. Everyday English is looser than logic, so write the symbolic form before evaluating.",
      "A tautology is true in every row, a contradiction is false in every row, and a contingency is true in some rows and false in others. Recognising these quickly is the first step toward checking arguments."
    ],
    formulas: [
      { label: "Negation", text: "¬P is true exactly when P is false" },
      { label: "Conjunction and disjunction", text: "P ∧ Q is false unless both are true;  P ∨ Q is true unless both are false" },
      { label: "Number of rows", text: "n basic statements → 2ⁿ truth-table rows" },
      { label: "Exclusive or", text: "P ⊕ Q ≡ (P ∨ Q) ∧ ¬(P ∧ Q)" }
    ],
    examples: [
      { title: "Is it a statement?", problem: "Decide which are statements: (a) 12 is divisible by 4. (b) Is it raining? (c) x² = 9. (d) Every triangle has three sides.", steps: [
        "(a) is a statement and it is true.",
        "(b) is a question, so it is not a statement.",
        "(c) has no truth value until x is specified, so as written it is not a statement.",
        "(d) is a statement and it is true."
      ] },
      { title: "A truth table for P ∧ ¬Q", problem: "Build the truth table of P ∧ ¬Q.", steps: [
        "Two basic statements give 4 rows for (P, Q): (T,T), (T,F), (F,T), (F,F).",
        "¬Q takes the values F, T, F, T in those rows.",
        "P ∧ ¬Q is true only where P is true and ¬Q is true, giving F, T, F, F.",
        "So the statement is true exactly when P is true and Q is false."
      ] },
      { title: "Translating “neither … nor”", problem: "Let P = “It is hot” and Q = “It is humid”. Write “It is neither hot nor humid” symbolically and say when it is true.", steps: [
        "“Neither P nor Q” means both fail: ¬P ∧ ¬Q.",
        "Equivalently, it denies “hot or humid”: ¬(P ∨ Q).",
        "It is true only in the single row where P and Q are both false."
      ] }
    ],
    quiz: [
      { question: "Which of the following is a statement in logic?", options: ["Please sit down.", "Is 9 a square number?", "9 is a square number.", "x is a square number."], answer: 2, difficulty: "easy", explanation: "“9 is a square number” is definitely true. The first is a command, the second a question, and the fourth is an open sentence with no truth value until x is chosen." },
      { question: "If P is true and Q is false, what is the truth value of P ∨ Q?", options: ["False", "True", "Undefined", "It depends on the order"], answer: 1, difficulty: "easy", explanation: "The inclusive “or” is true when at least one part is true, and P is true." },
      { question: "How many rows does the truth table of a compound statement built from four basic statements have?", options: ["8", "12", "16", "4"], answer: 2, difficulty: "medium", explanation: "Each basic statement doubles the number of rows, so there are 2⁴ = 16 rows." },
      { question: "Which symbolic form means “neither P nor Q”?", options: ["¬P ∨ ¬Q", "¬(P ∧ Q)", "¬P ∧ ¬Q", "P ⊕ Q"], answer: 2, difficulty: "medium", explanation: "“Neither” means both fail, so ¬P ∧ ¬Q. The forms ¬P ∨ ¬Q and ¬(P ∧ Q) only say that at least one of them fails." },
      { question: "For which truth values of P and Q is P ⊕ Q false?", options: ["Only when both are true", "Only when both are false", "Whenever P and Q have the same truth value", "Whenever P and Q have different truth values"], answer: 2, difficulty: "hard", explanation: "Exclusive or is true when exactly one part is true. It is therefore false when the two parts agree: both true or both false." },
      { question: "The statement (P ∧ Q) ∨ ¬P is false in exactly which case?", options: ["P true and Q false", "P false and Q true", "P false and Q false", "It is never false"], answer: 0, difficulty: "hard", explanation: "If P is false then ¬P is true, so the statement is true. If P is true the statement reduces to Q, so it is false only when Q is false. It is false only for P true, Q false." }
    ]
  },
  {
    id: "logical-equivalence", rank: 9, title: "Logical Equivalence, De Morgan & Negation", minutes: 16,
    description: "Rewrite statements in equivalent forms and negate them correctly.",
    objective: "Test equivalence with truth tables, apply De Morgan’s laws, the double-negation and distributive laws, and negate compound statements.",
    body: [
      "Two statements are logically equivalent, written ≡, if they have the same truth value in every row of a truth table. Equivalent statements can be substituted for one another anywhere without changing meaning, which is what makes simplification possible.",
      "De Morgan’s laws describe how negation passes through ∧ and ∨: ¬(P ∧ Q) ≡ ¬P ∨ ¬Q and ¬(P ∨ Q) ≡ ¬P ∧ ¬Q. Negation flips the connective and negates each part. “It is not the case that both hold” means at least one fails.",
      "Other standard laws: double negation ¬¬P ≡ P; the commutative and associative laws for ∧ and ∨; the distributive laws P ∧ (Q ∨ R) ≡ (P ∧ Q) ∨ (P ∧ R) and P ∨ (Q ∧ R) ≡ (P ∨ Q) ∧ (P ∨ R); and absorption P ∨ (P ∧ Q) ≡ P.",
      "To negate a compound statement, push the negation inward one connective at a time with De Morgan’s laws and cancel double negations. Never negate by simply inserting “not” into one clause: ¬(P ∧ Q) is not ¬P ∧ ¬Q.",
      "To show two statements are not equivalent you need only one row where they differ. To show they are equivalent you must check every row or transform one into the other with known laws."
    ],
    formulas: [
      { label: "De Morgan (and)", text: "¬(P ∧ Q) ≡ ¬P ∨ ¬Q" },
      { label: "De Morgan (or)", text: "¬(P ∨ Q) ≡ ¬P ∧ ¬Q" },
      { label: "Double negation", text: "¬¬P ≡ P" },
      { label: "Distributive law", text: "P ∧ (Q ∨ R) ≡ (P ∧ Q) ∨ (P ∧ R)" },
      { label: "Absorption", text: "P ∨ (P ∧ Q) ≡ P" }
    ],
    examples: [
      { title: "Negate a compound statement", problem: "Negate: “The stock rose and volume increased.”", steps: [
        "Let R = the stock rose and V = volume increased. The statement is R ∧ V.",
        "By De Morgan, ¬(R ∧ V) ≡ ¬R ∨ ¬V.",
        "In words: the stock did not rise or volume did not increase, so at least one of the two failed."
      ] },
      { title: "Simplify with absorption", problem: "Simplify P ∨ (P ∧ Q).", steps: [
        "If P is true, the whole statement is true.",
        "If P is false, then P ∧ Q is false too, so the whole statement is false.",
        "In every row it matches P, so P ∨ (P ∧ Q) ≡ P."
      ] },
      { title: "Two statements that are not equivalent", problem: "Show that ¬(P ∧ Q) is not equivalent to ¬P ∧ ¬Q.", steps: [
        "Take P true and Q false. Then P ∧ Q is false, so ¬(P ∧ Q) is true.",
        "But ¬P is false, so ¬P ∧ ¬Q is false.",
        "The two statements differ in this row, so they are not equivalent."
      ] }
    ],
    quiz: [
      { question: "By De Morgan’s law, ¬(P ∨ Q) is equivalent to which statement?", options: ["¬P ∨ ¬Q", "¬P ∧ ¬Q", "P ∧ Q", "¬P ∧ Q"], answer: 1, difficulty: "easy", explanation: "Negation flips the connective and negates both parts: ¬(P ∨ Q) ≡ ¬P ∧ ¬Q." },
      { question: "What is ¬¬P equivalent to?", options: ["¬P", "P", "True", "False"], answer: 1, difficulty: "easy", explanation: "Two negations cancel: ¬¬P ≡ P." },
      { question: "Which statement is the negation of “The test passed and the build is green”?", options: ["The test failed and the build is not green", "The test passed or the build is green", "The test failed or the build is not green", "The test failed and the build is green"], answer: 2, difficulty: "medium", explanation: "The statement is T ∧ G. Its negation is ¬T ∨ ¬G: at least one of the two conditions failed." },
      { question: "Three of these statements are equivalent. Which one is the odd one out?", options: ["¬(P ∧ Q)", "¬P ∨ ¬Q", "¬(Q ∧ P)", "¬P ∧ ¬Q"], answer: 3, difficulty: "medium", explanation: "The first three all say that at least one of P, Q is false. ¬P ∧ ¬Q says both are false, which is stronger." },
      { question: "Which statement is equivalent to P ∧ (Q ∨ R)?", options: ["(P ∧ Q) ∨ R", "(P ∧ Q) ∨ (P ∧ R)", "(P ∨ Q) ∧ (P ∨ R)", "P ∨ (Q ∧ R)"], answer: 1, difficulty: "hard", explanation: "This is the distributive law. The first option differs when P is false and R is true; the last two are equivalent to P ∨ (Q ∧ R), which differs when P is false and Q and R are true." },
      { question: "Which statement is equivalent to ¬(P ∨ (Q ∧ ¬R))?", options: ["¬P ∧ (¬Q ∨ R)", "¬P ∨ (¬Q ∧ R)", "¬P ∧ (¬Q ∧ R)", "P ∧ (¬Q ∨ R)"], answer: 0, difficulty: "hard", explanation: "Apply De Morgan to the outer ∨ to get ¬P ∧ ¬(Q ∧ ¬R). Apply it again to the inner part: ¬(Q ∧ ¬R) ≡ ¬Q ∨ ¬¬R ≡ ¬Q ∨ R." }
    ]
  },
  {
    id: "tautologies-simplification", rank: 9, title: "Tautologies, Contradictions & Simplifying Formulas", minutes: 16,
    description: "Classify formulas and decide them without a full truth table.",
    objective: "Recognise tautologies, contradictions and contingencies, use the falsification method, and simplify formulas with the standard laws.",
    body: [
      "A tautology is true in every row, a contradiction is false in every row, and a contingency is true in some rows and false in others. P ∨ ¬P is a tautology (the law of excluded middle), P ∧ ¬P is a contradiction, and P → Q is a contingency.",
      "A full truth table has 2ⁿ rows, which grows quickly. The falsification method is faster: assume the formula is false and try to find truth values that make it false. If that is impossible the formula is a tautology; if it is possible, you have found a counterexample row.",
      "To show a formula is satisfiable (true in at least one row) you need only one row that makes it true. To show it is a contradiction you must show that every row makes it false. Satisfiable and tautology are different: satisfiable only means not a contradiction.",
      "Simplify with the standard laws: identity (P ∧ T ≡ P, P ∨ F ≡ P), domination (P ∨ T ≡ T, P ∧ F ≡ F), idempotence (P ∧ P ≡ P), complement (P ∨ ¬P ≡ T, P ∧ ¬P ≡ F), absorption, De Morgan and the rewrite P → Q ≡ ¬P ∨ Q. Rewriting every connective in terms of ¬, ∧ and ∨ is a good first step.",
      "A formula φ is a tautology exactly when ¬φ is a contradiction. An argument with premises A₁, …, Aₖ and conclusion C is valid exactly when (A₁ ∧ … ∧ Aₖ) → C is a tautology."
    ],
    formulas: [
      { label: "Excluded middle", text: "P ∨ ¬P ≡ T" },
      { label: "Non-contradiction", text: "P ∧ ¬P ≡ F" },
      { label: "Identity and domination", text: "P ∧ T ≡ P,  P ∨ F ≡ P,  P ∨ T ≡ T,  P ∧ F ≡ F" },
      { label: "Validity as a tautology", text: "A₁, …, Aₖ ⊢ C is valid ⟺ (A₁ ∧ … ∧ Aₖ) → C is a tautology" }
    ],
    examples: [
      { title: "Falsification", problem: "Is (P → Q) ∨ (Q → P) a tautology?", steps: [
        "Suppose it is false. Then both disjuncts are false.",
        "P → Q false requires P true and Q false; Q → P false requires Q true and P false. These requirements conflict.",
        "So the formula cannot be false: it is a tautology."
      ] },
      { title: "Simplify with the laws", problem: "Simplify (P ∧ Q) ∨ (P ∧ ¬Q).", steps: [
        "Factor with the distributive law: P ∧ (Q ∨ ¬Q).",
        "Since Q ∨ ¬Q ≡ T, this is P ∧ T.",
        "By the identity law, P ∧ T ≡ P."
      ] },
      { title: "Validity as a tautology", problem: "Show that P → Q, ¬Q ⊢ ¬P is valid by testing ((P → Q) ∧ ¬Q) → ¬P.", steps: [
        "Try to make it false: the conclusion ¬P must be false, so P is true; the premises must be true, so Q is false and P → Q is true.",
        "But P true and Q false makes P → Q false, a contradiction.",
        "So the formula cannot be false. It is a tautology and the argument is valid (modus tollens)."
      ] }
    ],
    quiz: [
      { question: "Which of these is a tautology?", options: ["P ∧ ¬P", "P ∨ ¬P", "P → ¬P", "P ∧ Q"], answer: 1, difficulty: "easy", explanation: "P ∨ ¬P is true whatever the value of P." },
      { question: "P ∧ ¬P is a…", options: ["tautology", "contradiction", "contingency", "conditional"], answer: 1, difficulty: "easy", explanation: "P and ¬P can never both be true, so the formula is false in every row." },
      { question: "Which formula is a contingency?", options: ["P → P", "P ∨ ¬P", "P → Q", "(P ∧ Q) → P"], answer: 2, difficulty: "medium", explanation: "P → Q is true in some rows and false in others. The other three are true in every row." },
      { question: "Simplify P ∧ (P ∨ Q).", options: ["Q", "P", "P ∨ Q", "P ∧ Q"], answer: 1, difficulty: "medium", explanation: "This is the absorption law: P ∧ (P ∨ Q) ≡ P." },
      { question: "Which formula is a tautology?", options: ["(P → Q) → (Q → P)", "(P ∧ Q) → (P ∨ Q)", "(P ∨ Q) → (P ∧ Q)", "(P → Q) → P"], answer: 1, difficulty: "hard", explanation: "If P ∧ Q is true then P ∨ Q is true, so the first implication never fails. The others each fail in some row, for example the first option when P is false and Q is true." },
      { question: "A formula φ is a tautology exactly when…", options: ["φ is satisfiable", "¬φ is a contradiction", "φ is a contingency", "¬φ is a tautology"], answer: 1, difficulty: "hard", explanation: "φ is true in every row exactly when ¬φ is false in every row." }
    ]
  }
];
