import type { Lesson } from "./types";

/** Sequence 03 · Scholar — induction, invariants and extremal arguments. */
export const rank03: Lesson[] = [
  {
    id: "induction", rank: 3, title: "Mathematical Induction", minutes: 17,
    description: "Prove a statement for every positive integer in two steps.",
    objective: "Write a complete induction proof with a base case, an inductive hypothesis and an inductive step, and recognise broken inductions.",
    body: [
      "Induction proves a statement P(n) for all integers n ≥ n₀. First prove the base case P(n₀). Then prove the inductive step: for any k ≥ n₀, if P(k) is true (the inductive hypothesis) then P(k + 1) is true. Together they show P(n₀), P(n₀ + 1), P(n₀ + 2), … like falling dominoes.",
      "In the inductive step you must use the hypothesis. A typical shape is to start from the left side of P(k + 1), rewrite it in terms of the left side of P(k), apply the hypothesis, and simplify to the right side of P(k + 1).",
      "Both parts are essential. Without the base case the chain never starts, and without a valid step the chain breaks. The classic false proof that all horses have the same colour has a step that silently fails at the first transition, from one horse to two.",
      "Strong induction assumes P(m) for every m from n₀ up to k and proves P(k + 1). It is natural when P(k + 1) depends on several earlier cases, as in the proof that every integer greater than 1 is a product of primes.",
      "Always state P(n) explicitly, so that you know exactly what is being assumed and what must be shown. Induction is used for sums, inequalities, divisibility claims and for justifying recursive definitions."
    ],
    formulas: [
      { label: "Principle", text: "P(n₀) and [P(k) ⟹ P(k + 1) for all k ≥ n₀]  ⟹  P(n) for all n ≥ n₀" },
      { label: "Sum of integers", text: "1 + 2 + … + n = n(n + 1)/2" },
      { label: "Sum of odd numbers", text: "1 + 3 + … + (2n − 1) = n²" },
      { label: "Geometric sum", text: "1 + 2 + … + 2ⁿ⁻¹ = 2ⁿ − 1" }
    ],
    examples: [
      { title: "Sum of odd numbers", problem: "Prove 1 + 3 + 5 + … + (2n − 1) = n² for all n ≥ 1.", steps: [
        "Base case n = 1: the left side is 1 and the right side is 1² = 1.",
        "Inductive step: assume 1 + 3 + … + (2k − 1) = k². Then 1 + 3 + … + (2k − 1) + (2k + 1) = k² + 2k + 1 = (k + 1)².",
        "So P(k) implies P(k + 1), and the statement holds for all n ≥ 1."
      ] },
      { title: "A divisibility claim", problem: "Prove that 6ⁿ − 1 is divisible by 5 for all n ≥ 1.", steps: [
        "Base case n = 1: 6 − 1 = 5, which is divisible by 5.",
        "Inductive step: assume 6ᵏ − 1 = 5m for some integer m. Then 6ᵏ⁺¹ − 1 = 6 · 6ᵏ − 1 = 6(5m + 1) − 1 = 30m + 5 = 5(6m + 1).",
        "That is divisible by 5, so the statement holds for all n ≥ 1."
      ] },
      { title: "A missing base case", problem: "Let P(n) be “n = n + 1”. Assuming P(k), add 1 to both sides to get k + 1 = k + 2, which is P(k + 1). Why is this not a proof that P(n) holds for all n?", steps: [
        "The inductive step is valid: P(k) does imply P(k + 1).",
        "But there is no base case: P(1) says 1 = 2, which is false.",
        "Without a true base case the chain never starts, so nothing follows."
      ] }
    ],
    quiz: [
      { question: "A proof by induction has two required parts. They are…", options: ["A base case and an inductive step", "A counterexample and a proof", "Two different base cases", "A contradiction and a case split"], answer: 0, difficulty: "easy", explanation: "You prove the first case directly, then prove that each case implies the next." },
      { question: "In the inductive step, what is the inductive hypothesis?", options: ["P(k + 1) is true", "P(k) is true for some k ≥ n₀", "P(n) is false", "The base case holds"], answer: 1, difficulty: "easy", explanation: "The hypothesis is the assumption that the statement holds for the current case k, which is then used to prove case k + 1." },
      { question: "To prove 1 + 2 + … + n = n(n + 1)/2 by induction, after assuming it for n = k, what must you show for n = k + 1?", options: ["1 + 2 + … + k = k(k + 1)/2", "1 + 2 + … + (k + 1) = (k + 1)(k + 2)/2", "1 + 2 + … + k = (k + 1)(k + 2)/2", "k + 1 = (k + 1)(k + 2)/2"], answer: 1, difficulty: "medium", explanation: "Replace n by k + 1 on both sides: the sum up to k + 1 must equal (k + 1)(k + 2)/2." },
      { question: "Which is the base case check for proving 3ⁿ ≥ 2n + 1 for all n ≥ 1?", options: ["3⁰ ≥ 1", "3¹ ≥ 3", "3² ≥ 5", "3ⁿ ≥ 2n + 1 for some n"], answer: 1, difficulty: "medium", explanation: "The statement starts at n = 1, so the base case is 3¹ ≥ 2(1) + 1, that is 3 ≥ 3." },
      { question: "To prove that 7ⁿ − 1 is divisible by 6, you assume 7ᵏ − 1 = 6m. Which expression correctly shows that 7ᵏ⁺¹ − 1 is divisible by 6?", options: ["6(7m + 1)", "6(6m + 1)", "7(6m)", "6m + 7"], answer: 0, difficulty: "hard", explanation: "7ᵏ⁺¹ − 1 = 7 · 7ᵏ − 1 = 7(6m + 1) − 1 = 42m + 6 = 6(7m + 1)." },
      { question: "The induction “proof” that all horses have the same colour fails because…", options: ["the base case n = 1 is false", "the inductive step is invalid when going from k = 1 to k + 1 = 2", "induction cannot be used for horses", "the hypothesis is never used"], answer: 1, difficulty: "hard", explanation: "The argument relies on two overlapping groups of horses sharing a horse. With two horses, the groups are single horses and do not overlap, so the step breaks there." }
    ]
  },
  {
    id: "invariants-extremal", rank: 3, title: "Invariants, Pigeonhole & Extremal Arguments", minutes: 17,
    description: "Find quantities that never change, and use the pigeonhole and extremal principles.",
    objective: "Prove impossibility with an invariant, apply the pigeonhole principle, and use a smallest or largest case to force a conclusion.",
    body: [
      "An invariant is a quantity that stays the same, or keeps a property such as its parity, through every allowed move. If the start and the target differ in the invariant, the target cannot be reached. Typical invariants are parity, a remainder, a sum or a colouring count.",
      "If a move changes two numbers by +1 each, the total changes by 2, so the parity of the total never changes. If the target has a total of different parity, it is unreachable however many moves are allowed.",
      "The pigeonhole principle says that if n + 1 objects are placed into n boxes, some box holds at least two objects. More generally, if more than kn objects go into n boxes, some box holds more than k. The art lies in choosing the objects and the boxes.",
      "The extremal principle considers the smallest, largest, closest or first object of a finite set. Then you show either that such an object would lead to a contradiction or that it has a special property. It is often paired with proof by contradiction.",
      "Colouring arguments are invariants in disguise. A chessboard colouring shows that every domino covers one white and one black square, so a board with unequal numbers of the two colours cannot be tiled by dominoes."
    ],
    formulas: [
      { label: "Invariant", text: "start has property I, every move preserves I, target lacks I ⟹ target unreachable" },
      { label: "Pigeonhole", text: "n + 1 objects in n boxes ⟹ some box holds at least 2" },
      { label: "Generalised pigeonhole", text: "more than kn objects in n boxes ⟹ some box holds more than k" },
      { label: "Extremal principle", text: "take the smallest or largest element and derive a contradiction or a property" }
    ],
    examples: [
      { title: "A sum that never changes", problem: "The numbers 1, 2, …, 10 are on a board. A move erases two numbers and writes their sum. After 9 moves one number remains. What is it?", steps: [
        "Each move replaces a and b by a + b, so the total of all numbers on the board does not change.",
        "The initial total is 1 + 2 + … + 10 = 55.",
        "After 9 moves one number is left and it must equal the total, so it is 55."
      ] },
      { title: "Pigeonhole", problem: "Show that among any 13 people, two were born in the same month.", steps: [
        "The boxes are the 12 months of the year.",
        "The objects are the 13 people, each placed in the box of their birth month.",
        "With 13 objects in 12 boxes, some box holds at least two people."
      ] },
      { title: "Chessboard colouring", problem: "Two opposite corner squares are removed from an 8 × 8 board. Can the remaining 62 squares be tiled with 1 × 2 dominoes?", steps: [
        "Colour the board like a chessboard. Opposite corners have the same colour, so the board now has 30 squares of that colour and 32 of the other.",
        "Each domino covers one square of each colour, so 31 dominoes would cover 31 squares of each colour.",
        "Since 30 ≠ 32, no tiling exists."
      ] }
    ],
    quiz: [
      { question: "Which situation proves that a target position is unreachable in an invariant argument?", options: ["The target has the same invariant value as the start", "The target has a different invariant value from the start", "The invariant is a prime number", "Every move changes the invariant"], answer: 1, difficulty: "easy", explanation: "If every move preserves the invariant, a position with a different invariant value can never be reached." },
      { question: "If 5 socks are put into 4 drawers, what is guaranteed?", options: ["Every drawer is non-empty", "Some drawer has at least 2 socks", "Some drawer is empty", "Each drawer has at most 1 sock"], answer: 1, difficulty: "easy", explanation: "This is the pigeonhole principle: n + 1 objects in n boxes force a box with at least two." },
      { question: "Among 26 people, some birth month is shared by at least how many of them?", options: ["2", "3", "4", "13"], answer: 1, difficulty: "medium", explanation: "26 > 2 × 12, so by the generalised pigeonhole principle some month has more than 2 people, that is at least 3." },
      { question: "The numbers 1 through 6 are on a board. A move erases two numbers and writes their difference |a − b|. After five moves, what is the parity of the remaining number?", options: ["Even", "Odd", "It could be either", "It is zero"], answer: 1, difficulty: "medium", explanation: "The sum changes from a + b to |a − b|, a change of 2·min(a, b), which is even, so the parity of the total never changes. The initial total 21 is odd, so the final number is odd." },
      { question: "Any 6 distinct numbers are chosen from 1 to 10. Which statement is guaranteed?", options: ["Two of them sum to 11", "Two of them differ by 2", "Two of them sum to 10", "Three of them are even"], answer: 0, difficulty: "hard", explanation: "Use the 5 boxes {1,10}, {2,9}, {3,8}, {4,7}, {5,6}. Six numbers force two into one box, and those two sum to 11. The other statements can fail, for example for {1, 2, 5, 6, 9, 10}, {1, 2, 3, 4, 5, 10} and {1, 2, 3, 5, 7, 9}." },
      { question: "Two opposite corner squares are removed from a 6 × 6 board. Can the rest be tiled with 1 × 2 dominoes?", options: ["Yes, in exactly one way", "No, because the colours are unbalanced (16 and 18 squares)", "Yes, in several ways", "It depends on the orientation of the dominoes"], answer: 1, difficulty: "hard", explanation: "Opposite corners have the same colour, so removing them leaves 16 squares of one colour and 18 of the other. Each domino covers one of each, so no tiling exists." }
    ]
  },
  {
    id: "strong-induction", rank: 3, title: "Strong Induction & Recursive Reasoning", minutes: 17,
    description: "Prove statements where each case depends on several earlier cases.",
    objective: "Use strong induction, prove statements about recursively defined sequences and postage problems, and recognise when more than one base case is needed.",
    body: [
      "In strong induction you assume P(m) for every m from the starting value up to k, and prove P(k + 1). Ordinary induction is the special case that uses only P(k). Strong induction is needed when P(k + 1) depends on cases other than the immediate predecessor.",
      "More than one base case may be required. If the step uses both P(k − 1) and P(k), you need two base cases, so that the first application of the step has the earlier cases it relies on.",
      "Example: every integer n ≥ 2 is a product of primes. For n = k + 1, either it is prime, and we are done, or it factors as ab with 2 ≤ a, b ≤ k, and by the hypothesis both a and b are products of primes.",
      "Recursive sequences such as aₙ = aₙ₋₁ + aₙ₋₂ need proofs that look back two terms, so they use strong (two-step) induction with two base cases.",
      "Postage problems are a standard use. With 4-cent and 5-cent stamps, every amount n ≥ 12 can be made. The base cases are 12, 13, 14 and 15. To make k + 1 ≥ 16, take the amount (k + 1) − 4 ≥ 12, which can be made by hypothesis, and add a 4-cent stamp."
    ],
    formulas: [
      { label: "Strong induction", text: "P(n₀), …, P(k) ⟹ P(k + 1) for every k ≥ n₀" },
      { label: "Fibonacci", text: "Fₙ = Fₙ₋₁ + Fₙ₋₂ with F₁ = F₂ = 1" },
      { label: "Postage step", text: "n = (n − 4) + 4, so n − 4 ≥ 12 suffices" },
      { label: "Base cases", text: "as many as the step looks back" }
    ],
    examples: [
      { title: "Postage stamps", problem: "Prove that every amount of n ≥ 12 cents can be made from 4-cent and 5-cent stamps.", steps: [
        "Base cases: 12 = 4 + 4 + 4, 13 = 4 + 4 + 5, 14 = 4 + 5 + 5, 15 = 5 + 5 + 5.",
        "Step: let k + 1 ≥ 16 and assume every amount from 12 to k can be made. Then (k + 1) − 4 lies between 12 and k, so it can be made.",
        "Adding one 4-cent stamp makes k + 1."
      ] },
      { title: "A sum of Fibonacci numbers", problem: "With F₁ = F₂ = 1 and Fₙ = Fₙ₋₁ + Fₙ₋₂, prove F₁ + F₂ + … + Fₙ = Fₙ₊₂ − 1.", steps: [
        "Base case n = 1: F₁ = 1 and F₃ − 1 = 2 − 1 = 1.",
        "Step: assume the formula for k. Then the sum up to k + 1 equals (Fₖ₊₂ − 1) + Fₖ₊₁.",
        "By the recursion, Fₖ₊₂ + Fₖ₊₁ = Fₖ₊₃, so the sum equals Fₖ₊₃ − 1, which is the formula for k + 1."
      ] },
      { title: "Two base cases", problem: "Let a₁ = 1, a₂ = 3 and aₙ = aₙ₋₁ + 2aₙ₋₂ for n ≥ 3. Prove that every aₙ is odd.", steps: [
        "Base cases: a₁ = 1 and a₂ = 3 are both odd. Two are needed because the step looks back two terms.",
        "Step: for n ≥ 3 assume aₙ₋₁ and aₙ₋₂ are odd.",
        "Then aₙ = aₙ₋₁ + 2aₙ₋₂ is odd plus even, which is odd."
      ] }
    ],
    quiz: [
      { question: "Strong induction assumes…", options: ["only P(k)", "P(m) for all m from the start up to k", "P(k + 1)", "¬P(k)"], answer: 1, difficulty: "easy", explanation: "The strong hypothesis uses every earlier case, not just the immediate predecessor." },
      { question: "If an inductive step uses the two previous cases P(k − 1) and P(k), how many base cases are typically needed?", options: ["One", "Two", "Three", "None"], answer: 1, difficulty: "easy", explanation: "The first application of the step already needs two cases to exist." },
      { question: "In the postage proof for 4-cent and 5-cent stamps, which base cases are needed?", options: ["12 only", "12, 13, 14 and 15", "4 and 5", "16 only"], answer: 1, difficulty: "medium", explanation: "The step adds a 4-cent stamp to an amount that is 4 smaller, so four consecutive starting amounts are needed." },
      { question: "Which combination makes 17 cents from 4-cent and 5-cent stamps?", options: ["4 + 4 + 4 + 5", "4 + 5 + 5 + 5", "4 + 4 + 5 + 5", "5 + 5 + 5 + 5"], answer: 0, difficulty: "medium", explanation: "4 + 4 + 4 + 5 = 17. The other combinations give 19, 18 and 20." },
      { question: "With F₁ = F₂ = 1 and Fₙ = Fₙ₋₁ + Fₙ₋₂, what is F₁ + F₂ + … + F₈?", options: ["33", "54", "55", "88"], answer: 1, difficulty: "hard", explanation: "The terms are 1, 1, 2, 3, 5, 8, 13, 21 with sum 54, which equals F₁₀ − 1 = 55 − 1." },
      { question: "Let a₁ = 2, a₂ = 4 and aₙ = aₙ₋₁ + aₙ₋₂. Which claim can be proved by two-step induction?", options: ["aₙ is even for all n", "aₙ is odd for all n", "aₙ is prime for all n", "aₙ = 2n for all n"], answer: 0, difficulty: "hard", explanation: "A sum of two even numbers is even, so every term is even. The sequence is 2, 4, 6, 10, …, so aₙ = 2n fails at n = 4." }
    ]
  }
];
