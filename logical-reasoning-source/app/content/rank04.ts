import type { Lesson } from "./types";

/** Sequence 04 · Arithmetician — number patterns and modular reasoning. */
export const rank04: Lesson[] = [
  {
    id: "sequences-patterns", rank: 4, title: "Number Sequences & Patterns", minutes: 15,
    description: "Find the rule behind a sequence and justify it.",
    objective: "Identify arithmetic, geometric and polynomial-difference patterns, use recurrences, and check that a rule really fits every given term.",
    body: [
      "An arithmetic sequence adds a constant difference d at each step: aₙ = a₁ + (n − 1)d. A geometric sequence multiplies by a constant ratio r: aₙ = a₁ · rⁿ⁻¹. Test for these first by taking differences or ratios of consecutive terms.",
      "If the first differences are not constant, take differences again. When the second differences are constant the sequence is quadratic in n, constant third differences indicate a cubic, and so on. Differences also expose mistakes: one wrong term breaks the pattern.",
      "Some sequences are defined by a recurrence, where each term depends on earlier ones, as in the Fibonacci numbers Fₙ = Fₙ₋₁ + Fₙ₋₂. To continue the sequence, apply the rule; to find a closed form, look for a pattern in the first few values and then prove it.",
      "A finite list never determines its rule uniquely, because many rules fit the same first few terms. A good answer states the rule, checks it against every given term, and says which assumption (constant difference, constant ratio, …) was made.",
      "Useful sums: 1 + 2 + … + n = n(n + 1)/2. The sum of an arithmetic sequence is the number of terms times the average of the first and last terms. The geometric sum a + ar + … + arⁿ⁻¹ equals a(rⁿ − 1)/(r − 1) for r ≠ 1."
    ],
    formulas: [
      { label: "Arithmetic term", text: "aₙ = a₁ + (n − 1)d" },
      { label: "Geometric term", text: "aₙ = a₁ · rⁿ⁻¹" },
      { label: "Sum of 1 to n", text: "1 + 2 + … + n = n(n + 1)/2" },
      { label: "Geometric sum", text: "a + ar + … + arⁿ⁻¹ = a(rⁿ − 1)/(r − 1),  r ≠ 1" }
    ],
    examples: [
      { title: "Arithmetic pattern", problem: "Continue 3, 7, 11, 15, … and give the 20th term.", steps: [
        "The differences are 4, 4, 4, so the sequence is arithmetic with d = 4.",
        "The next term is 19.",
        "The 20th term is a₂₀ = 3 + 19 × 4 = 79."
      ] },
      { title: "Second differences", problem: "Find the next term of 2, 5, 10, 17, 26, …", steps: [
        "The first differences are 3, 5, 7, 9.",
        "The second differences are 2, 2, 2, which are constant, so the sequence is quadratic in n.",
        "The next first difference is 11, so the next term is 26 + 11 = 37. (The terms are n² + 1.)"
      ] },
      { title: "Sum of an arithmetic sequence", problem: "Find 5 + 8 + 11 + … + 50.", steps: [
        "The common difference is 3, so the number of terms is (50 − 5)/3 + 1 = 16.",
        "The sum is the number of terms times the average of the first and last terms: 16 × (5 + 50)/2.",
        "That equals 16 × 27.5 = 440."
      ] }
    ],
    quiz: [
      { question: "What is the next term of 2, 6, 18, 54, …?", options: ["108", "162", "216", "72"], answer: 1, difficulty: "easy", explanation: "Each term is 3 times the previous one, so the next term is 54 × 3 = 162." },
      { question: "What is the 10th term of the arithmetic sequence 4, 7, 10, …?", options: ["30", "31", "34", "37"], answer: 1, difficulty: "easy", explanation: "Here a₁ = 4 and d = 3, so a₁₀ = 4 + 9 × 3 = 31." },
      { question: "A sequence has constant second differences. It is…", options: ["Arithmetic", "Geometric", "Quadratic in n", "Periodic"], answer: 2, difficulty: "medium", explanation: "Constant second differences mean the terms follow a quadratic in n. An arithmetic sequence has constant first differences instead." },
      { question: "What is 1 + 2 + … + 100?", options: ["5000", "5050", "5100", "10100"], answer: 1, difficulty: "medium", explanation: "Use n(n + 1)/2 with n = 100: 100 × 101 / 2 = 5050." },
      { question: "What is the next term of 1, 3, 7, 13, 21, …?", options: ["29", "31", "33", "34"], answer: 1, difficulty: "hard", explanation: "The first differences are 2, 4, 6, 8, so the next difference is 10 and the next term is 21 + 10 = 31." },
      { question: "What is 1 + 2 + 4 + … + 2⁹?", options: ["1022", "1023", "1024", "2047"], answer: 1, difficulty: "hard", explanation: "This is a geometric sum with a = 1, r = 2 and 10 terms, so the sum is (2¹⁰ − 1)/(2 − 1) = 1023." }
    ]
  },
  {
    id: "modular-reasoning", rank: 4, title: "Parity, Remainders & Modular Arithmetic", minutes: 17,
    description: "Use remainders to prove impossibility and to compute large powers.",
    objective: "Work with congruences, add and multiply remainders, find last digits, and use parity and modular arguments to rule out cases.",
    body: [
      "a ≡ b (mod m) means that a and b leave the same remainder when divided by m, which is equivalent to m dividing a − b. Parity is the case m = 2: every integer is even (≡ 0) or odd (≡ 1).",
      "Congruences respect addition, subtraction and multiplication: if a ≡ b and c ≡ d (mod m), then a + c ≡ b + d, a − c ≡ b − d and ac ≡ bd. So you can replace any number by its remainder before computing. Division is not allowed in general.",
      "To find the remainder of a large power, reduce the base first and look for a repeating cycle. The powers of 2 end in 2, 4, 8, 6 and then repeat with period 4, so the last digit of 2ⁿ depends only on n mod 4.",
      "Squares are very restricted. Every square is congruent to 0 or 1 modulo 3, and to 0 or 1 modulo 4. These facts rule out many equations quickly.",
      "To prove that an equation has no integer solutions, reduce both sides modulo a well-chosen m and show that the remainders can never match. A single failing modulus is a complete proof of impossibility."
    ],
    formulas: [
      { label: "Definition", text: "a ≡ b (mod m) ⟺ m divides a − b" },
      { label: "Arithmetic", text: "a ≡ b and c ≡ d ⟹ a + c ≡ b + d and ac ≡ bd (mod m)" },
      { label: "Squares", text: "n² ≡ 0 or 1 (mod 3) and n² ≡ 0 or 1 (mod 4)" },
      { label: "Powers of 3", text: "3ⁿ ends in 3, 9, 7, 1 repeating with period 4" }
    ],
    examples: [
      { title: "Last digit of a large power", problem: "Find the last digit of 3²⁰²⁶.", steps: [
        "The powers of 3 end in 3, 9, 7, 1 and repeat with period 4.",
        "2026 = 4 × 506 + 2, so 3²⁰²⁶ has the same last digit as 3².",
        "The last digit is 9."
      ] },
      { title: "Remainders before computing", problem: "Find the remainder of 17 × 23 + 5 when divided by 6.", steps: [
        "17 ≡ 5 and 23 ≡ 5 (mod 6), so 17 × 23 ≡ 25 ≡ 1.",
        "Adding 5 gives 1 + 5 = 6 ≡ 0.",
        "The remainder is 0. (Check: 17 × 23 + 5 = 396 = 6 × 66.)"
      ] },
      { title: "A proof of impossibility", problem: "Show that x² + y² = 4003 has no integer solutions.", steps: [
        "Reduce modulo 4: 4003 ≡ 3.",
        "Every square is 0 or 1 modulo 4, so x² + y² is 0, 1 or 2 modulo 4, and never 3.",
        "Hence there are no integer solutions."
      ] }
    ],
    quiz: [
      { question: "What is 47 mod 5?", options: ["1", "2", "3", "4"], answer: 1, difficulty: "easy", explanation: "47 = 5 × 9 + 2, so the remainder is 2." },
      { question: "The sum of two odd integers is always…", options: ["odd", "even", "a multiple of 4", "prime"], answer: 1, difficulty: "easy", explanation: "Odd + odd ≡ 1 + 1 ≡ 0 (mod 2), so the sum is even." },
      { question: "What is the last digit of 7²⁰?", options: ["1", "3", "7", "9"], answer: 0, difficulty: "medium", explanation: "The powers of 7 end in 7, 9, 3, 1 with period 4. Since 20 is a multiple of 4, 7²⁰ ends in 1." },
      { question: "What is the remainder when 2¹⁰⁰ is divided by 3?", options: ["0", "1", "2", "4"], answer: 1, difficulty: "medium", explanation: "2 ≡ −1 (mod 3), so 2¹⁰⁰ ≡ (−1)¹⁰⁰ = 1." },
      { question: "Which of these numbers cannot be written as a sum of two integer squares, by a modulo-4 argument?", options: ["34", "45", "39", "50"], answer: 2, difficulty: "hard", explanation: "39 ≡ 3 (mod 4), but a sum of two squares is 0, 1 or 2 modulo 4. The others work: 34 = 25 + 9, 45 = 36 + 9 and 50 = 25 + 25." },
      { question: "How many integers n with 0 ≤ n < 7 satisfy n² ≡ 2 (mod 7)?", options: ["0", "1", "2", "3"], answer: 2, difficulty: "hard", explanation: "The squares of 0 to 6 modulo 7 are 0, 1, 4, 2, 2, 4, 1. The value 2 appears for n = 3 and n = 4." }
    ]
  }
];
