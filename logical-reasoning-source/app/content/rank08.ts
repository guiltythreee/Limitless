import type { Lesson } from "./types";

/** Sequence 08 · Observer — conditionals and valid deduction. */
export const rank08: Lesson[] = [
  {
    id: "conditionals", rank: 8, title: "Conditionals, Converse & Contrapositive", minutes: 16,
    description: "Read “if … then” statements correctly and rewrite them in equivalent forms.",
    objective: "Evaluate P → Q, form its converse, inverse and contrapositive, and know which of them are equivalent.",
    body: [
      "The conditional P → Q (“if P then Q”) is false in exactly one case: P true and Q false. When P is false the conditional is true whatever Q is: it is vacuously true. This is the most commonly misunderstood row in logic, but a promise that is never tested is not a broken promise.",
      "P → Q is equivalent to ¬P ∨ Q, which explains the truth table. P is the hypothesis (a sufficient condition) and Q is the conclusion (a necessary condition). “P only if Q”, “Q if P”, “P is sufficient for Q” and “Q is necessary for P” all say P → Q.",
      "From P → Q we form three related statements. The converse is Q → P. The inverse is ¬P → ¬Q. The contrapositive is ¬Q → ¬P. The contrapositive is always equivalent to the original; the converse and the inverse are equivalent to each other but not to the original.",
      "The biconditional P ↔ Q (“P if and only if Q”) is true when P and Q have the same truth value. It is equivalent to (P → Q) ∧ (Q → P), so proving an “if and only if” requires proving both directions.",
      "The negation of a conditional is not another conditional: ¬(P → Q) ≡ P ∧ ¬Q. To refute “if P then Q”, exhibit a case where P holds and Q fails: a counterexample."
    ],
    formulas: [
      { label: "Conditional as a disjunction", text: "P → Q ≡ ¬P ∨ Q" },
      { label: "Contrapositive", text: "P → Q ≡ ¬Q → ¬P" },
      { label: "Converse and inverse", text: "Q → P ≡ ¬P → ¬Q, but neither is equivalent to P → Q" },
      { label: "Negation of a conditional", text: "¬(P → Q) ≡ P ∧ ¬Q" },
      { label: "Biconditional", text: "P ↔ Q ≡ (P → Q) ∧ (Q → P)" }
    ],
    examples: [
      { title: "A vacuous promise", problem: "A coach says: “If it rains, practice is cancelled.” It does not rain and practice is held. Was the promise broken?", steps: [
        "Let R = it rains and C = practice is cancelled. The promise is R → C.",
        "R is false, so R → C is true whatever happens to C.",
        "The promise was not broken; it simply was not tested."
      ] },
      { title: "Form the related statements", problem: "For “If a number is divisible by 6, then it is divisible by 3”, write the converse and the contrapositive and decide which are true.", steps: [
        "Converse: if a number is divisible by 3, then it is divisible by 6. This is false: 9 is a counterexample.",
        "Contrapositive: if a number is not divisible by 3, then it is not divisible by 6. This is true.",
        "It must be true, because the contrapositive is equivalent to the original, which is true."
      ] },
      { title: "Negating a conditional", problem: "Negate: “If the server is down, then the alert fires.”", steps: [
        "The statement is D → A.",
        "Its negation is D ∧ ¬A: the server is down and the alert does not fire.",
        "“If the server is down then the alert does not fire” would be wrong: that is a different conditional, not the negation."
      ] }
    ],
    quiz: [
      { question: "When is P → Q false?", options: ["When P is false", "When P is true and Q is false", "When both P and Q are false", "When P is false and Q is true"], answer: 1, difficulty: "easy", explanation: "A conditional fails only when the hypothesis is true and the conclusion is false." },
      { question: "What is the contrapositive of “If it is a square, then it is a rectangle”?", options: ["If it is a rectangle, then it is a square", "If it is not a square, then it is not a rectangle", "If it is not a rectangle, then it is not a square", "It is a square and not a rectangle"], answer: 2, difficulty: "easy", explanation: "The contrapositive of P → Q is ¬Q → ¬P: swap the parts and negate both." },
      { question: "Which statement is equivalent to P → Q?", options: ["Q → P", "¬P → ¬Q", "¬Q → ¬P", "P ∧ ¬Q"], answer: 2, difficulty: "medium", explanation: "Only the contrapositive is equivalent. Q → P is the converse and ¬P → ¬Q is the inverse; P ∧ ¬Q is the negation of P → Q." },
      { question: "“You may enter only if you have a ticket.” Let E = you may enter and T = you have a ticket. Which symbolic form is correct?", options: ["T → E", "E → T", "E ↔ T", "¬E → T"], answer: 1, difficulty: "medium", explanation: "“E only if T” means that entering requires a ticket: E → T. Having a ticket is necessary, not sufficient." },
      { question: "Statement S: “If x² > 4 then x > 2.” Which value of x is a counterexample to S?", options: ["x = 3", "x = 1", "x = −3", "x = 2"], answer: 2, difficulty: "hard", explanation: "A counterexample makes the hypothesis true and the conclusion false. For x = −3 we have x² = 9 > 4 but x > 2 is false. For x = 3 both parts are true, for x = 1 and x = 2 the hypothesis is false." },
      { question: "P → Q is true. Which of the following can you conclude for certain?", options: ["If Q is true then P is true", "If P is false then Q is false", "If Q is false then P is false", "P and Q have the same truth value"], answer: 2, difficulty: "hard", explanation: "That is the contrapositive, ¬Q → ¬P. The other three claims use the converse, the inverse, or a biconditional, none of which follows from P → Q." }
    ]
  },
  {
    id: "valid-arguments", rank: 8, title: "Valid Arguments & Rules of Inference", minutes: 18,
    description: "Decide whether a conclusion truly follows from its premises.",
    objective: "Distinguish validity from truth, apply modus ponens, modus tollens, hypothetical and disjunctive syllogism, and spot the converse and inverse fallacies.",
    body: [
      "An argument is a list of premises followed by a conclusion. It is valid when the conclusion is true in every situation in which all the premises are true. Validity is about form, not about whether the premises are actually true: a valid argument with a false premise can have a false conclusion, and an invalid argument can happen to have a true conclusion.",
      "To test validity with a truth table, list every row, keep the rows where all premises are true (the critical rows), and check the conclusion in each. A single critical row with a false conclusion makes the argument invalid, and that row is a counterexample.",
      "The standard valid forms are modus ponens (P → Q, P ⊢ Q), modus tollens (P → Q, ¬Q ⊢ ¬P), hypothetical syllogism (P → Q, Q → R ⊢ P → R) and disjunctive syllogism (P ∨ Q, ¬P ⊢ Q). Each can be checked once by a truth table and then used as a rule.",
      "Two common invalid forms look like valid ones. Affirming the consequent (P → Q, Q ⊢ P) and denying the antecedent (P → Q, ¬P ⊢ ¬Q) treat the converse or the inverse as if it were the original conditional.",
      "To analyse a verbal argument, name the basic statements, translate the premises and the conclusion into symbols, then compare with the standard forms or search for a counterexample row."
    ],
    formulas: [
      { label: "Modus ponens", text: "P → Q,  P  ⊢  Q" },
      { label: "Modus tollens", text: "P → Q,  ¬Q  ⊢  ¬P" },
      { label: "Hypothetical syllogism", text: "P → Q,  Q → R  ⊢  P → R" },
      { label: "Disjunctive syllogism", text: "P ∨ Q,  ¬P  ⊢  Q" },
      { label: "Invalid: affirming the consequent", text: "P → Q,  Q  ⊬  P" }
    ],
    examples: [
      { title: "Valid but not sound", problem: "All birds can fly. Penguins are birds. So penguins can fly. Is the argument valid?", steps: [
        "Read the first premise as “if x is a bird then x can fly”. With “penguins are birds”, the conclusion follows by modus ponens, so the form is valid.",
        "But the first premise is false in reality, so the argument is valid yet not sound.",
        "Validity does not guarantee a true conclusion; it only guarantees that true premises would give one."
      ] },
      { title: "Spot the fallacy", problem: "If the market crashes, bonds rally. Bonds rallied. So the market crashed. Is this valid?", steps: [
        "Let C = the market crashes and B = bonds rally. The premises are C → B and B; the conclusion is C.",
        "This is affirming the consequent.",
        "Counterexample: C false and B true makes both premises true and the conclusion false, so the argument is invalid."
      ] },
      { title: "Chain the rules", problem: "Premises: (1) A → B, (2) B → C, (3) ¬C. What follows?", steps: [
        "Hypothetical syllogism on (1) and (2) gives A → C.",
        "Modus tollens with (3) gives ¬A.",
        "So A is false (and also B is false, by modus tollens on (2) and (3))."
      ] }
    ],
    quiz: [
      { question: "An argument is valid when…", options: ["its premises are all true in reality", "its conclusion is true in reality", "the conclusion is true whenever all the premises are true", "it has at least two premises"], answer: 2, difficulty: "easy", explanation: "Validity is a property of form: no situation makes all premises true and the conclusion false." },
      { question: "“If it snows, school closes. It snows. So school closes.” Which rule is this?", options: ["Modus tollens", "Modus ponens", "Disjunctive syllogism", "Affirming the consequent"], answer: 1, difficulty: "easy", explanation: "From P → Q and P, conclude Q: this is modus ponens." },
      { question: "From P → Q and ¬Q you can validly conclude…", options: ["P", "Q", "¬P", "Nothing"], answer: 2, difficulty: "medium", explanation: "This is modus tollens: if the conclusion of a true conditional is false, the hypothesis must be false." },
      { question: "“If the alarm is armed, the door is locked. The door is locked. So the alarm is armed.” This argument is…", options: ["Valid by modus ponens", "Valid by modus tollens", "Invalid: it affirms the consequent", "Invalid: it denies the antecedent"], answer: 2, difficulty: "medium", explanation: "The premises are A → L and L, with conclusion A. A false and L true makes the premises true and the conclusion false, so it is invalid." },
      { question: "Premises: P ∨ Q, P → R, Q → R. Which conclusion follows validly?", options: ["R", "P", "Q", "¬R"], answer: 0, difficulty: "hard", explanation: "This is proof by cases. At least one of P, Q holds, and each leads to R, so R holds. Neither P nor Q is forced individually." },
      { question: "Premises: P → Q, Q → R, ¬R. Which of the following is NOT validly implied?", options: ["¬Q", "¬P", "P → R", "Q"], answer: 3, difficulty: "hard", explanation: "From Q → R and ¬R, modus tollens gives ¬Q; then P → Q gives ¬P; hypothetical syllogism gives P → R. Q itself is false, so it is not implied." }
    ]
  },
  {
    id: "necessary-sufficient", rank: 8, title: "Necessary, Sufficient & “Unless”", minutes: 15,
    description: "Translate conditional wording correctly.",
    objective: "Distinguish necessary from sufficient conditions, translate “only if”, “unless” and “if and only if”, and avoid the classic wording traps.",
    body: [
      "In P → Q, the condition P is sufficient for Q (P guarantees Q) and Q is necessary for P (without Q, P cannot hold). Being a square is sufficient for being a rectangle, and being a rectangle is necessary for being a square.",
      "Translate the wording carefully. “If P then Q”, “P implies Q”, “P only if Q”, “Q if P”, “Q whenever P”, “P is sufficient for Q” and “Q is necessary for P” all mean P → Q. The word “only” reverses “if”: “P only if Q” is P → Q, whereas “P if Q” is Q → P.",
      "“P if and only if Q” means both directions (P ↔ Q): P is necessary and sufficient for Q. “P unless Q” is read as P ∨ Q, equivalently ¬Q → P: if Q does not happen, then P does.",
      "To show that Q is necessary for P, prove P → Q or its contrapositive ¬Q → ¬P. To show that Q is sufficient for P, prove Q → P. Never mix the two up: evidence for sufficiency does not show necessity.",
      "A condition can be necessary but not sufficient (oxygen for a fire), sufficient but not necessary (being divisible by 6 for being even), both, or neither. Testing each direction with a counterexample settles which."
    ],
    formulas: [
      { label: "Sufficient", text: "P is sufficient for Q ⟺ P → Q" },
      { label: "Necessary", text: "Q is necessary for P ⟺ P → Q" },
      { label: "Only if", text: "P only if Q ≡ P → Q" },
      { label: "Unless", text: "P unless Q ≡ ¬Q → P ≡ P ∨ Q" }
    ],
    examples: [
      { title: "Translate the wording", problem: "Translate (a) “You pass only if you study” and (b) “You pass if you study”.", steps: [
        "Let P = you pass and S = you study.",
        "(a) is P → S, because “only if” points from the result to the requirement.",
        "(b) is S → P. The two statements are converses and say different things."
      ] },
      { title: "Necessary or sufficient?", problem: "For integers n, is “n is divisible by 6” necessary, sufficient or both for “n is even”?", steps: [
        "If n is divisible by 6 then n is even, so the condition is sufficient.",
        "But 4 is even and not divisible by 6, so the condition is not necessary.",
        "It is sufficient but not necessary."
      ] },
      { title: "Using “unless”", problem: "“The meeting is cancelled unless the director attends.” The director does not attend. What follows?", steps: [
        "“C unless D” means ¬D → C.",
        "The director does not attend, so ¬D holds.",
        "Therefore the meeting is cancelled."
      ] }
    ],
    quiz: [
      { question: "“P only if Q” is symbolised as…", options: ["Q → P", "P → Q", "P ↔ Q", "¬P → Q"], answer: 1, difficulty: "easy", explanation: "“Only if” introduces a requirement: P can hold only when Q holds, so P → Q." },
      { question: "In P → Q, the condition Q is…", options: ["sufficient for P", "necessary for P", "both necessary and sufficient", "neither"], answer: 1, difficulty: "easy", explanation: "If P holds then Q must hold, so Q is necessary for P." },
      { question: "“A number is divisible by 4” is ____ for “the number is even”.", options: ["necessary but not sufficient", "sufficient but not necessary", "both necessary and sufficient", "neither"], answer: 1, difficulty: "medium", explanation: "Divisible by 4 implies even, so it is sufficient. But 6 is even and not divisible by 4, so it is not necessary." },
      { question: "“I will go unless it rains.” It does not rain. What follows?", options: ["I will go", "I will not go", "Nothing follows", "It rains"], answer: 0, difficulty: "medium", explanation: "“G unless R” means ¬R → G. Since it does not rain, G follows." },
      { question: "Consider “A triangle is equilateral only if it is isosceles” and “A triangle is isosceles only if it is equilateral”. Which holds for triangles in general?", options: ["Only the first", "Only the second", "Both", "Neither"], answer: 0, difficulty: "hard", explanation: "Every equilateral triangle is isosceles, so the first statement holds. A triangle with two equal sides need not have three, so the second fails." },
      { question: "Which pair of statements is NOT equivalent?", options: ["P → Q and ¬Q → ¬P", "P only if Q and P → Q", "P if Q and P → Q", "P unless Q and ¬Q → P"], answer: 2, difficulty: "hard", explanation: "“P if Q” means Q → P, the converse of P → Q. The other pairs are equivalent." }
    ]
  }
];
