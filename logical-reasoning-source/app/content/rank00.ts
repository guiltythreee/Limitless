import type { Lesson } from "./types";

/** Sequence 00 · Archon — interview-style puzzles that combine the earlier tools. */
export const rank00: Lesson[] = [
  {
    id: "information-counting", rank: 0, title: "Information Counting & Weighing Puzzles", minutes: 16,
    description: "Use the number of possible outcomes to bound how many tests a puzzle needs.",
    objective: "Count distinguishable outcomes, find the least number of weighings or questions that can work, and design a strategy that meets the bound.",
    body: [
      "Many interview puzzles are limited by information. Every question, test or weighing has a fixed number of possible outcomes, and the number of cases you must tell apart cannot exceed the number of outcome sequences. With k tests of b outcomes each there are bᵏ distinguishable results.",
      "A balance scale has three outcomes: the left side is heavier, the right side is heavier, or they balance. So k weighings can distinguish at most 3ᵏ cases. To find one coin known to be heavier among n coins you need 3ᵏ ≥ n. Nine coins need 2 weighings and 27 coins need 3.",
      "The strategy that meets the bound splits the candidates into three equal groups. Weigh two groups against each other. If they balance, the odd coin is in the third group; otherwise it is in the heavier group. Each weighing divides the candidates by three.",
      "If the odd coin may be heavier or lighter, every coin gives two cases, so 12 coins give 24 cases. That fits within 3³ = 27 outcomes, so counting does not rule out three weighings. Counting gives a lower bound; a construction is still needed to show it can be achieved.",
      "Yes/no questions have two outcomes each, so identifying one of N equally possible items needs at least ⌈log₂ N⌉ questions. Binary search reaches that bound by halving the candidates each time."
    ],
    formulas: [
      { label: "Distinguishable outcomes", text: "k tests with b outcomes each: bᵏ" },
      { label: "Balance scale", text: "k weighings distinguish at most 3ᵏ cases" },
      { label: "One coin known heavier", text: "n coins can be solved in k weighings iff n ≤ 3ᵏ" },
      { label: "Yes/no questions", text: "at least ⌈log₂ N⌉ questions for N possibilities" }
    ],
    examples: [
      { title: "Nine coins", problem: "One of 9 coins is heavier. Find it in 2 weighings.", steps: [
        "Split the coins into three groups of 3: A, B and C. Weigh A against B. If one side is heavier, the heavy coin is in that group; if they balance, it is in C.",
        "Take the group of 3 that holds the heavy coin and weigh two of its coins against each other.",
        "The heavier of the two is the odd coin; if they balance, it is the third coin. Two weighings suffice, matching 3² = 9."
      ] },
      { title: "Twenty questions", problem: "What is the least number of yes/no questions that always identifies a number from 1 to 1000?", steps: [
        "Each question has 2 outcomes, so k questions give 2ᵏ cases.",
        "We need 2ᵏ ≥ 1000. Since 2⁹ = 512 is too small and 2¹⁰ = 1024 is enough, k = 10.",
        "Binary search achieves this: each question halves the remaining range."
      ] },
      { title: "A bound that rules out a plan", problem: "A heavier coin hides among 30 coins. Is it possible to find it in 3 weighings?", steps: [
        "Three weighings give at most 3³ = 27 distinguishable outcomes.",
        "There are 30 cases to separate, which is more than 27.",
        "So it is impossible in 3 weighings. Four weighings give 81 ≥ 30 outcomes and are enough."
      ] }
    ],
    quiz: [
      { question: "How many outcomes can a single weighing on a balance scale have?", options: ["2", "3", "4", "It depends on the coins"], answer: 1, difficulty: "easy", explanation: "The scale tips left, tips right or balances: three outcomes." },
      { question: "At minimum, how many yes/no questions are needed to pick out one of 8 equally possible items?", options: ["2", "3", "4", "8"], answer: 1, difficulty: "easy", explanation: "k questions distinguish 2ᵏ items, and 2³ = 8." },
      { question: "One of 27 coins is heavier. What is the least number of weighings that guarantees finding it?", options: ["2", "3", "4", "9"], answer: 1, difficulty: "medium", explanation: "Two weighings give only 3² = 9 outcomes, while three give 3³ = 27, exactly enough." },
      { question: "One of 28 coins is heavier. What is the least number of weighings that guarantees finding it?", options: ["3", "4", "5", "28"], answer: 1, difficulty: "medium", explanation: "Three weighings give at most 27 outcomes, which is fewer than 28 cases, so four weighings are needed." },
      { question: "What is the least number of yes/no questions that always identifies a chosen card from a 52-card deck?", options: ["5", "6", "26", "52"], answer: 1, difficulty: "hard", explanation: "2⁵ = 32 is less than 52 and 2⁶ = 64 is at least 52, so 6 questions are needed." },
      { question: "One of 12 coins is either heavier or lighter, you do not know which, and you must find it and say which. What is the smallest number of weighings that the information count alone allows?", options: ["2", "3", "4", "12"], answer: 1, difficulty: "hard", explanation: "There are 12 × 2 = 24 cases. Two weighings give only 9 outcomes, while three give 27 ≥ 24, so counting allows 3." }
    ]
  },
  {
    id: "mixed-problem-sets", rank: 0, title: "Mixed Interview Problems: Putting the Tools Together", minutes: 18,
    description: "Solve problems that do not name their technique, and check the answer.",
    objective: "Choose a technique from the structure of a problem, solve divisor, parity and timing puzzles, and verify an answer before presenting it.",
    body: [
      "Interview problems rarely announce their technique. Start by restating the problem in your own words to confirm what is asked, then try small cases to look for a pattern.",
      "Look for structure: a symmetry, an invariant, a parity or counting argument, an extreme case, or a way to split into cases. Name the technique aloud. It shows your reasoning even before you have the answer.",
      "Divisors come in pairs. For each divisor d of n, n/d is also a divisor, and the pair collapses into one divisor only when d = n/d, that is when n is a perfect square. So a positive integer has an odd number of divisors exactly when it is a perfect square.",
      "Handshake counting is a parity argument. Adding up how many hands each person shook counts every handshake twice, so the total is even. Therefore the number of people who shook an odd number of hands is always even.",
      "Timing puzzles are information puzzles. Ask which events you can observe and which new starting points they create. A rope that takes 60 minutes to burn unevenly will still burn out in exactly 30 minutes if it is lit at both ends. Finish by checking your answer on a small case and by stating your assumptions."
    ],
    formulas: [
      { label: "Divisors pair up", text: "d and n/d are paired; a divisor is unpaired only when d² = n" },
      { label: "Odd number of divisors", text: "n has an odd number of positive divisors ⟺ n is a perfect square" },
      { label: "Handshake lemma", text: "the sum of all handshake counts is even, so the number of odd counts is even" },
      { label: "Rope lit at both ends", text: "a rope that burns in 60 minutes burns out in 30" }
    ],
    examples: [
      { title: "The 100 doors", problem: "100 doors are closed. For k = 1 to 100, person k toggles every k-th door. Which doors are open at the end?", steps: [
        "Door n is toggled once for each divisor of n, so it ends open exactly when n has an odd number of divisors.",
        "That happens exactly when n is a perfect square.",
        "The open doors are 1, 4, 9, 16, 25, 36, 49, 64, 81 and 100: ten doors."
      ] },
      { title: "Measuring 45 minutes", problem: "Two ropes each burn out in exactly 60 minutes, but unevenly. Measure 45 minutes.", steps: [
        "At time 0, light rope A at both ends and rope B at one end.",
        "Rope A burns out after 30 minutes. At that moment, light the other end of rope B, which has 30 minutes of burning left.",
        "Now B burns from both ends and finishes after 15 more minutes, so the total time is 45 minutes."
      ] },
      { title: "A handshake parity claim", problem: "Show that at a party the number of people who shook an odd number of hands is even.", steps: [
        "Add up the number of hands each person shook. Every handshake involves two people, so it is counted twice and the total is even.",
        "A sum of whole numbers is even only if it contains an even number of odd terms.",
        "So the number of people with an odd count is even."
      ] }
    ],
    quiz: [
      { question: "A positive integer has an odd number of positive divisors exactly when it is…", options: ["prime", "a perfect square", "even", "a power of 2"], answer: 1, difficulty: "easy", explanation: "Divisors pair up as d and n/d, and the pairing collapses only when d = n/d, which means n is a perfect square." },
      { question: "100 doors start closed. For k = 1 to 100, person k toggles every k-th door. How many doors end up open?", options: ["1", "10", "50", "100"], answer: 1, difficulty: "easy", explanation: "The open doors are the perfect squares from 1 to 100, which are 1², 2², …, 10²: ten doors." },
      { question: "At a party, can exactly 3 people have shaken an odd number of hands?", options: ["Yes", "No: the number of such people is always even", "Only if there are exactly 3 guests", "Only if nobody shakes hands"], answer: 1, difficulty: "medium", explanation: "The total of all handshake counts is even, so the number of odd counts must be even. Three is impossible." },
      { question: "A rope burns in exactly 60 minutes but unevenly. If it is lit at both ends at the same moment, it burns out after…", options: ["15 minutes", "30 minutes", "45 minutes", "60 minutes"], answer: 1, difficulty: "medium", explanation: "Two flames consume the rope twice as fast overall, so it burns out in 30 minutes, however unevenly it burns." },
      { question: "You light rope A at both ends and rope B at one end at time 0. What do you do when rope A burns out, to measure 45 minutes?", options: ["Light the other end of B; it then burns out 15 minutes later", "Stop: 30 minutes have passed", "Light a third rope", "Wait 45 more minutes"], answer: 0, difficulty: "hard", explanation: "Rope A burns out at 30 minutes. Rope B then has 30 minutes of burning left, and lighting its other end halves that to 15 minutes, giving a total of 45." },
      { question: "30 doors start closed and person k toggles every k-th door for k = 1 to 30. How many doors end up open?", options: ["3", "5", "6", "15"], answer: 1, difficulty: "hard", explanation: "The open doors are the perfect squares up to 30: 1, 4, 9, 16 and 25, which is five doors." }
    ]
  },
  {
    id: "hats-parity", rank: 0, title: "Hats, Cards & Parity Strategies", minutes: 17,
    description: "Use parity to pass information with a single announcement.",
    objective: "Design strategies in which one announcement carries a parity that lets everyone else deduce their own value.",
    body: [
      "In hat puzzles each person sees the other hats but not their own. The key idea is that one announcement can carry information about the whole group, such as the parity of the number of black hats, which each later person combines with what they see.",
      "Consider n prisoners in a line, each wearing a black or white hat and facing forward, so each sees all hats in front. From the back, each in turn guesses their own colour aloud, and all hear the guesses. The person at the back announces “black” if the number of black hats in front is even and “white” if it is odd. That person survives only by luck, but everyone else survives for certain.",
      "It works because everyone now knows the parity of black hats in front of the first speaker. The next person compares that parity with the parity they see and with the hats already revealed behind them, and deduces their own hat. Each later person repeats the same reasoning, updating for the hats already announced.",
      "In the two-person simultaneous version, A and B each see the other’s hat and guess their own colour without communicating. A guesses “same colour as B’s hat” and B guesses “different from A’s hat”. Exactly one of them is correct, whatever the hats.",
      "The general principle: when you cannot make everyone right, use a rule that depends on what others see, such as a parity or a modular sum, to guarantee a good number of correct guesses."
    ],
    formulas: [
      { label: "Parity code", text: "the first speaker announces the parity of black hats in front" },
      { label: "Deduction", text: "own hat ≡ announced parity − parity seen − parity already revealed (mod 2)" },
      { label: "Two-person rule", text: "A guesses “same colour”, B guesses “different colour”" },
      { label: "Guarantee", text: "at least n − 1 of n prisoners are certain to survive" }
    ],
    examples: [
      { title: "Two people", problem: "A and B each wear a black or white hat, see the other’s hat, and guess their own simultaneously. Find a strategy with at least one correct guess every time.", steps: [
        "A guesses “the same colour as B’s hat”. B guesses “a different colour from A’s hat”.",
        "If the two hats are the same colour, A is correct. If they differ, B is correct.",
        "So exactly one guess is correct in every case."
      ] },
      { title: "Three prisoners in a line", problem: "P1 (back), P2 and P3 (front) wear black, black and white hats. P1 announces “black” for an even number of black hats in front and “white” for an odd number. Walk through the strategy.", steps: [
        "P1 sees one black hat (P2), which is odd, so P1 announces “white”. P1 is wrong, since his hat is black.",
        "P2 sees P3 in white: no black hats. The announced parity is odd, so P2’s own hat must be black. P2 says “black”, which is correct.",
        "P3 knows the announced parity is odd and that P2 is black, accounting for one black hat. The rest is even, so P3 is white. P3 says “white”, which is correct."
      ] },
      { title: "A guaranteed count", problem: "With 10 prisoners using the parity strategy, how many are guaranteed to survive?", steps: [
        "Every prisoner except the first speaker deduces their hat with certainty.",
        "So at least 9 survive.",
        "The first speaker survives only with probability 1/2, which is a matter of luck."
      ] }
    ],
    quiz: [
      { question: "In the line-of-prisoners strategy, what does the first speaker announce?", options: ["Their own hat colour", "The parity of the black hats they see", "The number of white hats", "Nothing"], answer: 1, difficulty: "easy", explanation: "The parity of the hats in front is the information that everyone else decodes." },
      { question: "In the two-person puzzle, A guesses “same colour as B” and B guesses “different from A”. How many guesses are correct?", options: ["0", "Exactly 1", "Exactly 2", "It depends on the hats"], answer: 1, difficulty: "easy", explanation: "If the hats match, A is right and B is wrong. If they differ, B is right and A is wrong." },
      { question: "With 20 prisoners using the parity strategy, at least how many are guaranteed to survive?", options: ["10", "19", "20", "1"], answer: 1, difficulty: "medium", explanation: "Everyone except the first speaker survives for certain." },
      { question: "The first prisoner sees 6 black hats and announces “black” for an even number and “white” for an odd number. What does he say?", options: ["White", "Black", "He cannot decide", "He says nothing"], answer: 1, difficulty: "medium", explanation: "6 is even, so he announces “black”." },
      { question: "P1 (back), P2 and P3 (front). P1 announces “black”, meaning an even number of black hats in front of him. P2 sees P3 wearing black. What is P2’s own hat?", options: ["Black", "White", "It cannot be determined", "It depends on P1’s hat"], answer: 0, difficulty: "hard", explanation: "P2 and P3 together have an even number of black hats. P3 is black, so P2 must be black too." },
      { question: "P1 announces that there is an odd number of black hats in front of him. P2 sees P3 in white and P4 in black. What is P2’s own hat?", options: ["Black", "White", "It cannot be determined", "The same as P1’s"], answer: 1, difficulty: "hard", explanation: "The hats of P2, P3 and P4 contain an odd number of black hats. P3 and P4 contribute one black hat, so P2 must not be black." }
    ]
  }
];
