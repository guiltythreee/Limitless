import type { Lesson } from "./types";

/** Sequence 07 · Apprentice — quantifiers and categorical syllogisms. */
export const rank07: Lesson[] = [
  {
    id: "quantifiers", rank: 7, title: "Quantifiers & Their Negations", minutes: 16,
    description: "Say “for all” and “there exists” precisely, and negate them without error.",
    objective: "Translate sentences with ∀ and ∃, negate quantified statements, and handle nested quantifiers whose order matters.",
    body: [
      "A predicate P(x) becomes a statement once x is given a value or bound by a quantifier. The universal quantifier ∀x P(x) says that P holds for every x in the domain; the existential quantifier ∃x P(x) says that P holds for at least one x. Always state the domain: “every x is positive” means different things over the integers and over the positive reals.",
      "Negating a quantified statement swaps the quantifier and negates the predicate: ¬∀x P(x) ≡ ∃x ¬P(x) and ¬∃x P(x) ≡ ∀x ¬P(x). “Not everyone passed” means “someone failed”; “nobody passed” means “everyone failed”.",
      "A universal statement is refuted by a single counterexample, but no number of examples proves it (unless the domain is finite and fully checked). An existential statement is proved by one witness, but refuted only by showing that the predicate fails for every element.",
      "With ∀ and ∃ together, order matters. ∀x ∃y (y > x) says that every number has a larger one (true over the integers). ∃y ∀x (y > x) says that one number is larger than every number (false over the integers). Swapping unlike quantifiers changes the meaning.",
      "For restricted statements, “All A are B” is ∀x (A(x) → B(x)) and “Some A are B” is ∃x (A(x) ∧ B(x)). Using ∧ with ∀, or → with ∃, is the classic translation error."
    ],
    formulas: [
      { label: "Negating ∀", text: "¬∀x P(x) ≡ ∃x ¬P(x)" },
      { label: "Negating ∃", text: "¬∃x P(x) ≡ ∀x ¬P(x)" },
      { label: "All A are B", text: "∀x (A(x) → B(x))" },
      { label: "Some A are B", text: "∃x (A(x) ∧ B(x))" },
      { label: "Order matters", text: "∀x ∃y R(x, y) is not equivalent to ∃y ∀x R(x, y)" }
    ],
    examples: [
      { title: "Negate a claim", problem: "Negate: “Every trade in the log was profitable.”", steps: [
        "This is ∀t Profit(t).",
        "Its negation is ∃t ¬Profit(t): at least one trade in the log was not profitable.",
        "It does not say that every trade lost money."
      ] },
      { title: "Order of quantifiers", problem: "Over the integers, decide the truth of (a) ∀x ∃y (x + y = 0) and (b) ∃y ∀x (x + y = 0).", steps: [
        "(a) is true: given any x, take y = −x.",
        "(b) is false: a single y would have to equal −x for every x at once, and −x changes with x.",
        "Same symbols, different order, different truth value."
      ] },
      { title: "Translating “some”", problem: "Translate “Some students are athletes” and explain why ∃x (S(x) → A(x)) is wrong.", steps: [
        "The correct form is ∃x (S(x) ∧ A(x)).",
        "The conditional version is true as soon as any element is not a student, because then S(x) → A(x) is vacuously true.",
        "So it does not assert that any student is an athlete."
      ] }
    ],
    quiz: [
      { question: "Which statement is the negation of “Every question was answered”?", options: ["No question was answered", "Some question was not answered", "Every question was unanswered", "Some question was answered"], answer: 1, difficulty: "easy", explanation: "¬∀x P(x) ≡ ∃x ¬P(x): at least one question was left unanswered." },
      { question: "How can a statement of the form ∀x P(x) be disproved?", options: ["By giving one x where P(x) is true", "By giving one x where P(x) is false", "By checking many x where P(x) is true", "It cannot be disproved"], answer: 1, difficulty: "easy", explanation: "A single counterexample, an x where P(x) fails, refutes a universal claim." },
      { question: "Over the integers, which is the negation of ∃x (x > 5 ∧ x is even)?", options: ["∀x (x ≤ 5 ∨ x is odd)", "∀x (x ≤ 5 ∧ x is odd)", "∃x (x ≤ 5 ∨ x is odd)", "∃x (x ≤ 5 ∧ x is odd)"], answer: 0, difficulty: "medium", explanation: "Swap ∃ for ∀ and negate the predicate. By De Morgan, ¬(x > 5 ∧ x is even) becomes x ≤ 5 ∨ x is odd." },
      { question: "Which formula correctly expresses “All pilots are trained”?", options: ["∀x (Pilot(x) ∧ Trained(x))", "∃x (Pilot(x) → Trained(x))", "∀x (Pilot(x) → Trained(x))", "∃x (Pilot(x) ∧ Trained(x))"], answer: 2, difficulty: "medium", explanation: "“All A are B” is ∀x (A(x) → B(x)). The first option claims that everything is a trained pilot." },
      { question: "Over the positive integers, which statement is true?", options: ["∃y ∀x (y > x)", "∀x ∀y (x > y)", "∀x ∃y (y < x)", "∃y ∀x (y ≤ x)"], answer: 3, difficulty: "hard", explanation: "Take y = 1: every positive integer x satisfies 1 ≤ x. The first fails because there is no largest positive integer, the second fails for x = y, and the third fails for x = 1 because no positive integer is below 1." },
      { question: "Let D(x, y) mean “x divides y” over the positive integers. Which statement is false?", options: ["∃x ∀y D(x, y)", "∀y ∃x D(x, y)", "∃y ∀x D(x, y)", "∀x ∃y D(x, y)"], answer: 2, difficulty: "hard", explanation: "∃y ∀x D(x, y) would need one number divisible by every positive integer, which does not exist. The others hold: x = 1 divides everything, every y is divisible by itself, and every x divides some y (namely y = x)." }
    ]
  },
  {
    id: "syllogisms-sets", rank: 7, title: "Syllogisms & Set Diagrams", minutes: 17,
    description: "Test categorical arguments with Venn diagrams.",
    objective: "Interpret All, No and Some statements as set relations and test syllogisms by drawing the minimal diagram of the premises.",
    body: [
      "Categorical statements relate two groups. “All A are B” means A ⊆ B. “No A are B” means A ∩ B = ∅. “Some A are B” means A ∩ B ≠ ∅. “Some A are not B” means that A has a member outside B. In logic, “some” means at least one; it does not mean “not all”.",
      "A syllogism has two premises and a conclusion that link three groups. The standard test is to draw a Venn diagram of the premises only, shading regions that are empty and marking regions that must be non-empty, then see whether the conclusion is forced by the picture.",
      "Draw universal premises (All, No) first, since they shade regions. Then draw existential premises (Some). If a “Some” mark could sit in two regions, place it on the boundary: it is not yet known which region it is in, and a conclusion that needs a specific region does not follow.",
      "A conclusion follows only if it must be true in every diagram consistent with the premises. If you can draw one consistent diagram where the conclusion fails, the argument is invalid. Do not use outside knowledge about whether the statements are really true.",
      "Useful valid patterns: All A are B and All B are C give All A are C. All A are B and Some A are C give Some B are C. Two “Some” premises, or two negative premises, generally force nothing."
    ],
    formulas: [
      { label: "All A are B", text: "A ⊆ B" },
      { label: "No A are B", text: "A ∩ B = ∅" },
      { label: "Some A are B", text: "A ∩ B ≠ ∅" },
      { label: "Chain", text: "A ⊆ B and B ⊆ C ⟹ A ⊆ C" },
      { label: "Some A are not B", text: "A has a member outside B" }
    ],
    examples: [
      { title: "An All–All chain", problem: "All traders are analysts. All analysts are graduates. Must all traders be graduates?", steps: [
        "Traders ⊆ analysts and analysts ⊆ graduates.",
        "Therefore traders ⊆ graduates.",
        "Yes, every trader is a graduate: this is the transitive pattern."
      ] },
      { title: "A “Some” premise that does not chain", problem: "Some coders are gamers. Some gamers are chess players. Must some coders be chess players?", steps: [
        "No. Draw coders and chess players as separate circles and let the gamers circle overlap both.",
        "Both “Some” premises are satisfied, yet no coder is a chess player.",
        "One consistent diagram that breaks the conclusion means the conclusion does not follow."
      ] },
      { title: "Use the empty region", problem: "No dogs are cats. All poodles are dogs. What follows about poodles and cats?", steps: [
        "Poodles ⊆ dogs, and dogs ∩ cats = ∅.",
        "So poodles ∩ cats = ∅.",
        "Therefore no poodle is a cat."
      ] }
    ],
    quiz: [
      { question: "“No A are B” is best described by…", options: ["A ⊆ B", "A ∩ B = ∅", "A ∩ B ≠ ∅", "B ⊆ A"], answer: 1, difficulty: "easy", explanation: "“No A are B” says that the two sets share no members." },
      { question: "All cats are mammals. All mammals are animals. Which conclusion follows?", options: ["All animals are cats", "Some animals are not mammals", "All cats are animals", "No cats are animals"], answer: 2, difficulty: "easy", explanation: "Subset relations chain: cats ⊆ mammals ⊆ animals. The other conclusions are either reversed or not forced." },
      { question: "Some A are B. All B are C. Which conclusion follows?", options: ["All A are C", "Some A are C", "No A are C", "Some C are not A"], answer: 1, difficulty: "medium", explanation: "Take an element in both A and B. Since B ⊆ C, it is also in C, so some A are C. Nothing forces all A to be in C, or any C to be outside A." },
      { question: "All A are B. Some C are not B. Which conclusion follows?", options: ["Some C are not A", "All C are A", "Some A are not C", "No C are A"], answer: 0, difficulty: "medium", explanation: "Take a member of C outside B. Because A ⊆ B, that member cannot be in A, so some C are not A. Nothing forces any A to lie outside C." },
      { question: "No A are B. Some C are B. Which conclusion must follow?", options: ["Some C are not A", "Some A are C", "No C are A", "All C are B"], answer: 0, difficulty: "hard", explanation: "A member of C that is in B cannot be in A, because A and B are disjoint. So some C are not A. “No C are A” is not forced, since other members of C may lie in A." },
      { question: "Some A are B. Some B are C. Which conclusion is guaranteed?", options: ["Some A are C", "No A are C", "All A are C", "None of these is guaranteed"], answer: 3, difficulty: "hard", explanation: "The A members that are in B and the C members that are in B can be different elements, so A and C may even be disjoint. Two “Some” premises force nothing about A and C." }
    ]
  },
  {
    id: "quantified-proofs", rank: 7, title: "Proving Quantified Statements: Witnesses & Arbitrary Elements", minutes: 16,
    description: "Prove and disprove statements with ∀ and ∃.",
    objective: "Prove ∃ by exhibiting a witness, prove ∀ by taking an arbitrary element, and disprove by a counterexample or by showing that no witness exists.",
    body: [
      "To prove ∃x P(x), exhibit a witness: a specific x for which P(x) holds, and verify it. To prove ∀x P(x), take an arbitrary x in the domain, assume nothing about it except that it belongs to the domain, and show P(x).",
      "To disprove ∀x P(x), give a counterexample, which proves ∃x ¬P(x). To disprove ∃x P(x), prove ∀x ¬P(x): show that no element can work.",
      "A common error is to prove ∀ by examples. Checking x = 1, 2, 3 proves nothing about all integers. Another is to lose generality: an “arbitrary” element must stay arbitrary, and picking x = 4 means you have only proved the claim for 4.",
      "For a statement ∀x (P(x) → Q(x)), take an arbitrary x, assume P(x), and derive Q(x). Existence statements often need a construction: to show that between any two distinct reals there is another, take their average.",
      "When quantifiers are mixed, prove them in the order they appear. For ∀x ∃y R(x, y), choose x arbitrarily first and then produce y, which may depend on x."
    ],
    formulas: [
      { label: "Prove ∃", text: "exhibit a witness a and show P(a)" },
      { label: "Prove ∀", text: "take an arbitrary x and show P(x)" },
      { label: "Disprove ∀", text: "find an x with ¬P(x)" },
      { label: "Disprove ∃", text: "prove ∀x ¬P(x)" }
    ],
    examples: [
      { title: "A witness", problem: "Prove that there is an integer n with n² = 2n + 8.", steps: [
        "Try n = 4: n² = 16 and 2n + 8 = 16.",
        "So n = 4 is a witness and the existence statement is proved.",
        "(n = −2 also works.)"
      ] },
      { title: "An arbitrary element", problem: "Prove that for every integer n, if n is even then n² is even.", steps: [
        "Let n be an arbitrary even integer, so n = 2k for some integer k.",
        "Then n² = 4k² = 2(2k²).",
        "That is twice an integer, so n² is even."
      ] },
      { title: "Order of quantifiers", problem: "Prove ∀x ∃y (y > x) over the integers.", steps: [
        "Let x be an arbitrary integer.",
        "Choose y = x + 1. This witness depends on x, which is allowed because ∃y comes after ∀x.",
        "Then y > x, so the statement holds."
      ] }
    ],
    quiz: [
      { question: "To prove ∃x P(x) you should…", options: ["show P(x) for many values", "exhibit one x with P(x)", "assume ¬P(x) for all x", "take an arbitrary x"], answer: 1, difficulty: "easy", explanation: "One verified witness proves an existence statement." },
      { question: "To prove ∀x P(x) over the integers you should…", options: ["check x = 1, 2, 3", "take an arbitrary integer x and show P(x)", "find a counterexample", "find a single witness"], answer: 1, difficulty: "easy", explanation: "A universal claim needs an argument that works for an arbitrary element, not a list of examples." },
      { question: "Which value disproves “For every real x, x² > x”?", options: ["x = 2", "x = 1", "x = −1", "x = 3"], answer: 1, difficulty: "medium", explanation: "For x = 1 we get 1 > 1, which is false. The values 2, −1 and 3 all satisfy x² > x." },
      { question: "To disprove ∃x (x² = −1) over the reals you must show…", options: ["one x with x² = −1", "every real x satisfies x² ≠ −1", "one x with x² > −1", "some x with x² < 0"], answer: 1, difficulty: "medium", explanation: "The negation of ∃x P(x) is ∀x ¬P(x), so you must show that no real x has x² = −1." },
      { question: "For ∀x ∃y (y > x²) over the reals, which choice of y works for an arbitrary x?", options: ["y = x", "y = x² + 1", "y = 0", "y = −x²"], answer: 1, difficulty: "hard", explanation: "For every real x, x² + 1 > x². The other choices fail for some x, for example y = x fails for x = 1." },
      { question: "A “proof” that n² + n + 41 is prime for every integer n ≥ 1 checks n = 1, …, 10. What is wrong?", options: ["Nothing: ten cases suffice", "Examples cannot prove a universal statement; indeed n = 40 gives 1681 = 41²", "The statement is an existence claim", "n must be negative"], answer: 1, difficulty: "hard", explanation: "A universal statement needs a proof for all n. Here n = 40 gives 40² + 40 + 41 = 1681 = 41², which is not prime." }
    ]
  }
];
