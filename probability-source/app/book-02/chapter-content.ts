// Illustrations and practice problems for Book 02, Chapters 1-8.
// Chapters 9-13 deliberately remain empty until their own verified content is supplied.

export type Step = { note: string; work?: string };

export type Illustration = {
  title: string;
  setup: string;
  steps: Step[];
  takeaway: string;
};

export type Problem = {
  level: "Warm-up" | "Core" | "Challenge";
  statement: string;
  hint: string;
  solution: Step[];
  answer: string;
};

export type ChapterContent = {
  illustrations: Illustration[];
  problems: Problem[];
};

const chapter1: ChapterContent = {
  illustrations: [
    {
      title: "The multiplication rule: PIN codes",
      setup: "A PIN has 4 digits, each from 0 to 9. How many PINs are possible if digits may repeat, and how many if no digit may repeat?",
      steps: [
        { note: "Build the PIN one position at a time. Ask how many choices remain at each position." },
        { note: "Repeats allowed: every position has all 10 digits available.", work: "10 × 10 × 10 × 10 = 10^4 = 10000" },
        { note: "No repeats: each later position loses the digits already used.", work: "10 × 9 × 8 × 7 = 5040" },
      ],
      takeaway: "If a task has stages with n₁, n₂, … choices and each stage's number of choices is independent of earlier selections, multiply: n₁ × n₂ × ···.",
    },
    {
      title: "The naive definition: two dice",
      setup: "Roll two fair six-sided dice. What is the probability that the sum is 7?",
      steps: [
        { note: "Use ordered pairs (first die, second die). Each die has 6 faces.", work: "|S| = 6 × 6 = 36" },
        { note: "The pairs summing to 7 are (1,6), (2,5), (3,4), (4,3), (5,2), and (6,1): 6 outcomes." },
        { note: "All 36 outcomes are equally likely, so divide favorable outcomes by total outcomes.", work: "P(sum = 7) = 6/36 = 1/6" },
      ],
      takeaway: "The naive definition applies when every outcome in the sample space is equally likely. Keep ordered outcomes distinct when the experiment distinguishes order.",
    },
    {
      title: "Unordered choices and the complement trick",
      setup: "A club has 6 men and 4 women. A 3-person committee is chosen at random. How many committees contain at least one woman?",
      steps: [
        { note: "Count all committees. Order does not matter.", work: "C(10, 3) = 120" },
        { note: "Count the complement: committees with no women, so all three members are men.", work: "C(6, 3) = 20" },
        { note: "Subtract the complement from the total.", work: "120 − 20 = 100" },
      ],
      takeaway: "When 'at least one' is awkward to count directly, count the complement ('none') and subtract from the total.",
    },
    {
      title: "Arrangements with repeated letters",
      setup: "How many distinct strings can be made by rearranging all the letters of BANANA?",
      steps: [
        { note: "Pretend all six letters are different. There are 6! orderings." , work: "6! = 720" },
        { note: "The three A's can be swapped in 3! ways without changing the string, and the two N's in 2! ways." },
        { note: "Divide out the overcounting.", work: "6!/(3! 2! 1!) = 720/12 = 60" },
      ],
      takeaway: "For n objects with repeated groups of sizes a, b, …, the number of distinct arrangements is n!/(a! b! ···).",
    },
    {
      title: "Counting favorable hands: exactly two hearts",
      setup: "A 5-card hand is dealt from a standard 52-card deck. What is the probability that it has exactly two hearts?",
      steps: [
        { note: "A hand is an unordered set of 5 cards, so the total number is C(52, 5).", work: "C(52, 5) = 2,598,960" },
        { note: "Choose 2 of the 13 hearts and 3 of the 39 non-hearts.", work: "C(13, 2) × C(39, 3) = 712,842" },
        { note: "Divide favorable hands by all hands.", work: "P = 712,842/2,598,960 ≈ 0.274" },
      ],
      takeaway: "For an exact number of items of a type, choose that type and its complement separately, then multiply.",
    },
    {
      title: "The birthday problem",
      setup: "In a room of 23 people, what is the probability that at least two share a birthday? Assume 365 equally likely birthdays and ignore leap years.",
      steps: [
        { note: "Use the complement: nobody shares a birthday." },
        { note: "Assign birthdays one person at a time. Each new person must avoid all birthdays already taken.", work: "P(no match) = (365/365)(364/365)…(343/365) ≈ 0.493" },
        { note: "Take the complement.", work: "P(at least one match) = 1 − 0.493 = 0.507" },
      ],
      takeaway: "The complement often turns a difficult 'at least one match' count into a simple product.",
    },
  ],
  problems: [
    {
      level: "Warm-up",
      statement: "A restaurant offers 5 starters, 6 main courses and 4 desserts. How many three-course meals are possible if one of each is chosen?",
      hint: "Build the meal course by course.",
      solution: [{ note: "Multiply the independent choices at each stage.", work: "5 × 6 × 4 = 120" }],
      answer: "120",
    },
    {
      level: "Warm-up",
      statement: "A fair coin is flipped 3 times. What is the probability of exactly two heads?",
      hint: "There are 2³ equally likely sequences. Choose which 2 of the 3 positions are heads.",
      solution: [
        { note: "There are 2³ = 8 equally likely sequences.", work: "|S| = 8" },
        { note: "Choose the two positions occupied by heads.", work: "C(3, 2) = 3" },
        { note: "Divide.", work: "P(exactly 2 heads) = 3/8" },
      ],
      answer: "3/8",
    },
    {
      level: "Warm-up",
      statement: "A class has 12 students. In how many ways can a president, vice-president and treasurer be chosen as three different people?",
      hint: "The roles are distinct, so order matters.",
      solution: [{ note: "Choose each role in order.", work: "12 × 11 × 10 = 1320" }],
      answer: "1320",
    },
    {
      level: "Core",
      statement: "Of 40 students, 25 play chess, 18 play cricket and 8 play both. How many play neither, and what is the probability a randomly chosen student plays exactly one of the two games?",
      hint: "Use inclusion-exclusion for at least one game, then subtract the intersection to get exactly one.",
      solution: [
        { note: "At least one game:", work: "25 + 18 − 8 = 35" },
        { note: "Neither:", work: "40 − 35 = 5" },
        { note: "Exactly one game means chess only or cricket only.", work: "(25 − 8) + (18 − 8) = 27; P = 27/40" },
      ],
      answer: "5 play neither; P(exactly one) = 27/40",
    },
    {
      level: "Core",
      statement: "Three cards are dealt from a standard 52-card deck. What is the probability that all three have the same suit?",
      hint: "Choose the suit first, then choose 3 cards from its 13 cards. The total is C(52, 3).",
      solution: [
        { note: "Total number of 3-card hands:", work: "C(52, 3) = 22,100" },
        { note: "Favorable hands: 4 choices of suit, then C(13, 3) choices.", work: "4 × C(13, 3) = 4 × 286 = 1,144" },
        { note: "Divide.", work: "P = 1,144/22,100 = 286/5,525 ≈ 0.052" },
      ],
      answer: "286/5525 ≈ 0.052",
    },
    {
      level: "Challenge",
      statement: "Without using algebra, explain why C(n, k) = C(n, n − k). Give a story that counts the same thing in two ways.",
      hint: "Think of choosing a team of k people from n. What else is decided at the same time?",
      solution: [
        { note: "C(n, k) counts the ways to pick k people to be on a team." },
        { note: "Every time you choose the k team members, you have also chosen the n − k people left out." },
        { note: "Choosing the team and choosing who is left out describe the same split, so both counts are equal." },
      ],
      answer: "Choosing the k members is the same as choosing the n − k non-members.",
    },
  ],
};

const chapter2: ChapterContent = {
  illustrations: [
    {
      title: "Conditioning shrinks the sample space",
      setup: "Roll two fair dice. Given that the sum is at least 10, what is the probability that the first die shows a 6?",
      steps: [
        { note: "Conditioning on an event means restricting attention to the outcomes inside it. List the outcomes with sum ≥ 10.", work: "(4,6), (5,5), (5,6), (6,4), (6,5), (6,6): 6 outcomes" },
        { note: "Each of these is still equally likely, so count how many have first die 6.", work: "(6,4), (6,5), (6,6): 3 outcomes" },
        { note: "Divide within the reduced sample space. The same value comes from P(A ∩ B)/P(B).", work: "P(first = 6 | sum ≥ 10) = 3/6 = 1/2, since (3/36)/(6/36) = 1/2" },
      ],
      takeaway: "P(A|B) = P(A ∩ B)/P(B): the conditioned event B becomes the new whole universe, and we measure A inside it.",
    },
    {
      title: "Law of total probability: two machines",
      setup: "Machine A makes 60% of a factory's bolts and machine B makes 40%. Machine A's bolts are defective with probability 0.02 and machine B's with probability 0.05. What is the probability that a randomly chosen bolt is defective?",
      steps: [
        { note: "Partition the sample space by which machine made the bolt. A and B are disjoint and cover everything." },
        { note: "Weight the defect rate in each slice by the probability of the slice.", work: "P(D) = P(D|A)P(A) + P(D|B)P(B)" },
        { note: "Substitute.", work: "P(D) = 0.02 · 0.6 + 0.05 · 0.4 = 0.012 + 0.020 = 0.032" },
      ],
      takeaway: "LOTP: P(B) = Σ P(B|Aᵢ)P(Aᵢ) for a partition A₁,…,Aₙ. Choose a partition that makes each conditional probability easy.",
    },
    {
      title: "Bayes' rule: which machine?",
      setup: "Continuing the bolt problem, a randomly chosen bolt turns out to be defective. What is the probability that it came from machine A?",
      steps: [
        { note: "We know P(D|A) but want the reverse, P(A|D). That is exactly what Bayes' rule converts.", work: "P(A|D) = P(D|A)P(A)/P(D)" },
        { note: "The denominator is the total probability from the previous illustration.", work: "P(A|D) = (0.02 · 0.6)/0.032 = 0.012/0.032" },
        { note: "Simplify.", work: "P(A|D) = 3/8 = 0.375" },
      ],
      takeaway: "Prior P(A) = 0.6, but seeing a defect lowers it to 0.375 because machine B is more defect-prone. Always divide by the total P(evidence), not just a single numerator.",
    },
    {
      title: "The rare disease trap",
      setup: "A disease affects 2% of a population. A test detects it with probability 0.90 (sensitivity) and correctly clears healthy people with probability 0.95 (specificity). Given a positive test, what is the probability the person has the disease?",
      steps: [
        { note: "Define D (disease) and T (positive test). Record the givens.", work: "P(D) = 0.02, P(T|D) = 0.90, P(T|Dᶜ) = 1 − 0.95 = 0.05" },
        { note: "Find P(T) by LOTP over D and Dᶜ.", work: "P(T) = 0.90 · 0.02 + 0.05 · 0.98 = 0.018 + 0.049 = 0.067" },
        { note: "Apply Bayes' rule.", work: "P(D|T) = 0.018/0.067 ≈ 0.269" },
      ],
      takeaway: "Even a fairly accurate test gives only about a 27% chance of disease, because healthy people vastly outnumber sick ones and so false positives (0.049) outweigh true positives (0.018).",
    },
    {
      title: "Checking independence",
      setup: "Roll two fair dice. Let A be the event that the sum is 7 and B be the event that the first die shows 3. Are A and B independent?",
      steps: [
        { note: "Independence means P(A ∩ B) = P(A)P(B). Compute each probability.", work: "P(A) = 6/36 = 1/6, P(B) = 6/36 = 1/6" },
        { note: "A ∩ B is the single outcome (3, 4).", work: "P(A ∩ B) = 1/36" },
        { note: "Compare.", work: "P(A)P(B) = (1/6)(1/6) = 1/36 = P(A ∩ B)" },
      ],
      takeaway: "Independent events satisfy P(A|B) = P(A): learning that the first die is 3 does not change the chance of a sum of 7. Independence is a numerical check, not a matter of physical causation.",
    },
    {
      title: "Simpson's paradox",
      setup: "Two doctors treat easy and hard cases. Dr. A succeeds in 9 of 10 easy cases and 30 of 100 hard cases. Dr. B succeeds in 80 of 100 easy cases and 2 of 10 hard cases. Who has the higher success rate overall, and who is better within each case type?",
      steps: [
        { note: "Compare within each case type first.", work: "Easy: A 9/10 = 0.90 vs B 80/100 = 0.80. Hard: A 30/100 = 0.30 vs B 2/10 = 0.20" },
        { note: "So Dr. A is better in both groups. Now pool the data.", work: "Overall: A 39/110 ≈ 0.355, B 82/110 ≈ 0.745" },
        { note: "The ordering reverses because Dr. B handles mostly easy cases and Dr. A mostly hard ones. The case type is a confounder." },
      ],
      takeaway: "Aggregated rates can reverse the within-group comparison. By the law of total probability, the overall rate is a weighted average, and the weights differ between the doctors.",
    },
  ],
  problems: [
    {
      level: "Warm-up",
      statement: "Two cards are dealt from a well-shuffled standard deck, one after another without replacement. What is the probability that both are aces?",
      hint: "Use the multiplication rule: P(A ∩ B) = P(A)P(B|A).",
      solution: [
        { note: "The first card is an ace with probability 4/52." },
        { note: "Given that, 3 aces remain among 51 cards.", work: "P(both aces) = (4/52)(3/51) = 12/2652 = 1/221" },
      ],
      answer: "1/221",
    },
    {
      level: "Warm-up",
      statement: "An urn has 5 red and 3 blue balls. Two balls are drawn without replacement. Given that the first is red, what is the probability the second is red?",
      hint: "Update the urn after removing a red ball.",
      solution: [
        { note: "After a red ball is removed, 4 red and 3 blue remain, 7 in total.", work: "P(second red | first red) = 4/7" },
      ],
      answer: "4/7",
    },
    {
      level: "Warm-up",
      statement: "Events A and B are independent with P(A) = 0.3 and P(B) = 0.5. Find P(A ∪ B).",
      hint: "Use P(A ∪ B) = P(A) + P(B) − P(A ∩ B) and independence for the intersection.",
      solution: [
        { note: "For independent events the intersection factorizes.", work: "P(A ∩ B) = 0.3 · 0.5 = 0.15" },
        { note: "Apply inclusion-exclusion.", work: "P(A ∪ B) = 0.3 + 0.5 − 0.15 = 0.65" },
      ],
      answer: "0.65",
    },
    {
      level: "Core",
      statement: "30% of emails are spam. The word “free” appears in 60% of spam emails and in 5% of non-spam emails. Given that an email contains “free”, what is the probability that it is spam?",
      hint: "Apply Bayes' rule, with the denominator found by the law of total probability.",
      solution: [
        { note: "Let S be spam and W the event that the email contains “free”.", work: "P(W) = 0.6 · 0.3 + 0.05 · 0.7 = 0.18 + 0.035 = 0.215" },
        { note: "Apply Bayes' rule.", work: "P(S|W) = 0.18/0.215 = 36/43 ≈ 0.837" },
      ],
      answer: "36/43 ≈ 0.837",
    },
    {
      level: "Core",
      statement: "A bag holds three coins: one has heads on both sides and two are fair. A coin is picked at random and flipped twice, landing heads both times. What is the probability it is the two-headed coin?",
      hint: "Let H be the event of two heads. Find P(H | two-headed) and P(H | fair), then use Bayes' rule.",
      solution: [
        { note: "Two-headed coin: P(H|T) = 1 and P(T) = 1/3. Fair coin: P(H|F) = 1/4 and P(F) = 2/3." },
        { note: "Total probability of two heads.", work: "P(H) = 1 · 1/3 + (1/4)(2/3) = 1/3 + 1/6 = 1/2" },
        { note: "Bayes' rule.", work: "P(T|H) = (1/3)/(1/2) = 2/3" },
      ],
      answer: "2/3",
    },
    {
      level: "Challenge",
      statement: "Prove that if A and B are independent events, then A and Bᶜ are also independent.",
      hint: "Write P(A ∩ Bᶜ) as P(A) − P(A ∩ B).",
      solution: [
        { note: "A is the disjoint union of A ∩ B and A ∩ Bᶜ.", work: "P(A ∩ Bᶜ) = P(A) − P(A ∩ B)" },
        { note: "Use independence of A and B.", work: "P(A ∩ Bᶜ) = P(A) − P(A)P(B) = P(A)(1 − P(B))" },
        { note: "Since 1 − P(B) = P(Bᶜ), this equals P(A)P(Bᶜ), which is the definition of independence." },
      ],
      answer: "P(A ∩ Bᶜ) = P(A)P(Bᶜ), so A and Bᶜ are independent.",
    },
  ],
};

const chapter3: ChapterContent = {
  illustrations: [
    {
      title: "A random variable is a function on outcomes",
      setup: "Toss a fair coin 3 times and let X be the number of heads. Write down the PMF of X.",
      steps: [
        { note: "The sample space has 2³ = 8 equally likely outcomes. X assigns to each outcome its number of heads, so X(HHT) = 2, X(TTT) = 0, and so on." },
        { note: "Count outcomes for each value of X.", work: "X = 0: 1 outcome, X = 1: 3, X = 2: 3, X = 3: 1" },
        { note: "Divide by 8.", work: "P(X = 0) = 1/8, P(X = 1) = 3/8, P(X = 2) = 3/8, P(X = 3) = 1/8" },
      ],
      takeaway: "A PMF lists P(X = x) for every value x. Check that the values are nonnegative and sum to 1: here 1/8 + 3/8 + 3/8 + 1/8 = 1.",
    },
    {
      title: "PMF of a function of two dice",
      setup: "Roll two fair dice with results X and Y. Find the PMF of D = |X − Y|.",
      steps: [
        { note: "D is a function of the outcome pair (X, Y). Count the ordered pairs giving each value among the 36 equally likely pairs." },
        { note: "D = 0 has 6 pairs (the doubles). For d ≥ 1 there are 2(6 − d) pairs, since either die can be the larger.", work: "d = 0: 6, d = 1: 10, d = 2: 8, d = 3: 6, d = 4: 4, d = 5: 2" },
        { note: "Divide by 36 and check the total.", work: "6 + 10 + 8 + 6 + 4 + 2 = 36, so P(D = d) = (6, 10, 8, 6, 4, 2)/36" },
      ],
      takeaway: "To find the PMF of g(X, Y), translate the event {g = k} into a set of outcomes of the underlying experiment and add their probabilities.",
    },
    {
      title: "Binomial: guessing on a test",
      setup: "A test has 10 multiple-choice questions, each with 4 options. A student guesses every answer independently. What is the probability of getting at least 8 correct?",
      steps: [
        { note: "Each guess is a Bernoulli trial with success probability 1/4, so the number correct is X ~ Bin(10, 1/4)." },
        { note: "Add the three relevant PMF values.", work: "P(X ≥ 8) = C(10,8)(1/4)^8(3/4)^2 + C(10,9)(1/4)^9(3/4) + (1/4)^10" },
        { note: "Evaluate. The first term is 45 · 9/4^10, the second 10 · 3/4^10, the last 1/4^10.", work: "P(X ≥ 8) = (405 + 30 + 1)/4^10 = 436/1,048,576 ≈ 0.000416" },
      ],
      takeaway: "Recognize the Binomial story: n independent trials, each with the same success probability. Then P(X = k) = C(n, k)p^k(1 − p)^(n−k).",
    },
    {
      title: "Hypergeometric: sampling without replacement",
      setup: "A club has 8 women and 12 men. A committee of 5 is chosen at random. What is the probability that it has exactly 2 women?",
      steps: [
        { note: "Sampling without replacement from two kinds of items is the Hypergeometric story, so X ~ HGeom(8, 12, 5)." },
        { note: "Choose the women, choose the men, and divide by all committees.", work: "P(X = 2) = C(8,2)C(12,3)/C(20,5)" },
        { note: "Evaluate.", work: "= (28 · 220)/15,504 = 6160/15,504 ≈ 0.397" },
      ],
      takeaway: "The difference from the Binomial is dependence between draws: without replacement the trials are not independent, so use HGeom rather than Bin.",
    },
    {
      title: "From PMF to CDF and back",
      setup: "Let X ~ Bin(3, 1/2). Find its CDF F and use it to compute P(0 < X ≤ 2).",
      steps: [
        { note: "The PMF values are 1/8, 3/8, 3/8, 1/8 at x = 0, 1, 2, 3. The CDF F(x) = P(X ≤ x) accumulates them.", work: "F(0) = 1/8, F(1) = 4/8, F(2) = 7/8, F(3) = 1" },
        { note: "Between support points the CDF stays flat, for example F(1.5) = F(1) = 1/2." },
        { note: "An interval probability is a difference of CDF values.", work: "P(0 < X ≤ 2) = F(2) − F(0) = 7/8 − 1/8 = 3/4" },
      ],
      takeaway: "The CDF is a staircase. The height of the jump at x equals P(X = x), and P(a < X ≤ b) = F(b) − F(a).",
    },
    {
      title: "Functions of a random variable",
      setup: "Let X be equally likely to be −2, −1, 0, 1, or 2, and let Y = X². Find the PMF of Y.",
      steps: [
        { note: "The function x ↦ x² is not one-to-one here, so different values of X can give the same Y. Possible values of Y are 0, 1, 4." },
        { note: "Add probabilities of all x with the same image.", work: "P(Y = 0) = P(X = 0) = 1/5" },
        { note: "Two values of X map to 1 and two map to 4.", work: "P(Y = 1) = P(X = −1) + P(X = 1) = 2/5, P(Y = 4) = 2/5" },
      ],
      takeaway: "P(g(X) = y) = Σ over {x : g(x) = y} of P(X = x). When g is one-to-one, the probabilities simply carry over to new values.",
    },
  ],
  problems: [
    {
      level: "Warm-up",
      statement: "A discrete random variable X takes values 1, 2, 3, 4, 5 with P(X = k) = ck for a constant c. Find c and P(X ≥ 4).",
      hint: "A PMF must sum to 1.",
      solution: [
        { note: "Sum the PMF and set it equal to 1.", work: "c(1 + 2 + 3 + 4 + 5) = 15c = 1, so c = 1/15" },
        { note: "Add the relevant probabilities.", work: "P(X ≥ 4) = (4 + 5)/15 = 9/15 = 3/5" },
      ],
      answer: "c = 1/15; P(X ≥ 4) = 3/5",
    },
    {
      level: "Warm-up",
      statement: "A fair coin is tossed 6 times. What is the probability of exactly 4 heads?",
      hint: "The number of heads is Bin(6, 1/2).",
      solution: [
        { note: "Use the Binomial PMF.", work: "P(X = 4) = C(6,4)(1/2)^6 = 15/64" },
      ],
      answer: "15/64",
    },
    {
      level: "Warm-up",
      statement: "A 5-card hand is dealt from a standard deck. What is the probability that it contains no aces?",
      hint: "The number of aces is HGeom(4, 48, 5).",
      solution: [
        { note: "Use the Hypergeometric PMF at k = 0.", work: "P(X = 0) = C(4,0)C(48,5)/C(52,5) = 1,712,304/2,598,960" },
        { note: "Simplify numerically.", work: "≈ 0.659" },
      ],
      answer: "C(48,5)/C(52,5) ≈ 0.659",
    },
    {
      level: "Core",
      statement: "An airline sells 12 tickets for a flight with 10 seats. Each ticketed passenger independently shows up with probability 0.9. What is the probability that there are enough seats for everyone who shows up?",
      hint: "Let X be the number who show up, X ~ Bin(12, 0.9). Everyone has a seat when X ≤ 10; use the complement.",
      solution: [
        { note: "The complement is X = 11 or X = 12.", work: "P(X = 11) = 12(0.9)^11(0.1) ≈ 0.3766, P(X = 12) = (0.9)^12 ≈ 0.2824" },
        { note: "Subtract.", work: "P(X ≤ 10) = 1 − 0.3766 − 0.2824 ≈ 0.341" },
      ],
      answer: "≈ 0.341",
    },
    {
      level: "Core",
      statement: "Let X ~ Bin(4, 1/2) and Y ~ Bin(6, 1/2) be independent. What is the probability that X + Y = 5?",
      hint: "What is the distribution of the sum of independent Binomials with the same p?",
      solution: [
        { note: "By the story of the Binomial, X + Y counts successes in 4 + 6 = 10 independent trials, so X + Y ~ Bin(10, 1/2)." },
        { note: "Evaluate the PMF at 5.", work: "P(X + Y = 5) = C(10,5)/2^10 = 252/1024 = 63/256" },
      ],
      answer: "63/256",
    },
    {
      level: "Challenge",
      statement: "Let X and Y be i.i.d. Bern(1/2). Show that X + Y and |X − Y| are not independent.",
      hint: "To disprove independence it is enough to find one pair of values where the joint probability is not the product of the marginals.",
      solution: [
        { note: "Compute the marginals.", work: "P(X + Y = 0) = 1/4 and P(|X − Y| = 1) = 1/2" },
        { note: "If X + Y = 0 then X = Y = 0, so |X − Y| = 0 and the joint event is impossible.", work: "P(X + Y = 0, |X − Y| = 1) = 0 ≠ (1/4)(1/2) = 1/8" },
        { note: "The product rule fails at one pair of values, so the variables are dependent." },
      ],
      answer: "P(X+Y = 0, |X−Y| = 1) = 0 ≠ 1/8, so they are not independent.",
    },
  ],
};

const chapter4: ChapterContent = {
  illustrations: [
    {
      title: "Expectation as a weighted average",
      setup: "A game pays $0 with probability 0.5, $2 with probability 0.3, and $10 with probability 0.2. What is the expected payout?",
      steps: [
        { note: "Expectation is the sum of each value times its probability.", work: "E(X) = Σ x P(X = x)" },
        { note: "Substitute.", work: "E(X) = 0 · 0.5 + 2 · 0.3 + 10 · 0.2 = 0.6 + 2.0 = 2.6" },
      ],
      takeaway: "E(X) is the long-run average payout per play, not necessarily a value X can take. Here $2.60 is never paid out on a single play.",
    },
    {
      title: "Linearity: sum of two dice",
      setup: "Roll two fair dice. What is the expected total?",
      steps: [
        { note: "Skip the 11-value PMF. First find the expectation of one die.", work: "E(X) = (1 + 2 + 3 + 4 + 5 + 6)/6 = 3.5" },
        { note: "Linearity of expectation holds for any random variables, dependent or not.", work: "E(X + Y) = E(X) + E(Y) = 3.5 + 3.5 = 7" },
      ],
      takeaway: "E(X + Y) = E(X) + E(Y) always. Breaking a complicated r.v. into simple pieces is the key technique of this chapter.",
    },
    {
      title: "Indicators and the fundamental bridge",
      setup: "A deck of n cards labelled 1 to n is shuffled. A card is a match if its label equals its position. What is the expected number of matches?",
      steps: [
        { note: "Let Iⱼ be the indicator that card j is in position j. The number of matches is X = I₁ + ··· + Iₙ." },
        { note: "The fundamental bridge says E(Iⱼ) = P(Iⱼ = 1). By symmetry card j is equally likely to be in any position.", work: "E(Iⱼ) = 1/n" },
        { note: "Apply linearity. The indicators are dependent, but that does not matter.", work: "E(X) = n · (1/n) = 1" },
      ],
      takeaway: "For counting problems, write the count as a sum of indicators, use E(I_A) = P(A), and add. The expected number of matches is 1 for every n.",
    },
    {
      title: "Geometric: waiting for a six",
      setup: "A fair die is rolled repeatedly until the first 6 appears. What is the expected number of rolls?",
      steps: [
        { note: "The number of failures (non-6 rolls) before the first success is X ~ Geom(1/6).", work: "E(X) = q/p = (5/6)/(1/6) = 5" },
        { note: "The total number of rolls is X + 1, since the successful roll is counted too.", work: "E(X + 1) = 5 + 1 = 6" },
      ],
      takeaway: "If Geom(p) counts failures before the first success, E = q/p. Counting the success as well gives 1/p (the First Success distribution).",
    },
    {
      title: "Variance via E(X²)",
      setup: "Find the variance of one roll X of a fair die.",
      steps: [
        { note: "Use Var(X) = E(X²) − (E(X))². We already have E(X) = 3.5. By LOTUS, square each value before averaging.", work: "E(X²) = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6" },
        { note: "Subtract the square of the mean.", work: "Var(X) = 91/6 − (7/2)² = 91/6 − 49/4 = 182/12 − 147/12 = 35/12 ≈ 2.92" },
      ],
      takeaway: "Variance measures spread as the expected squared distance from the mean. Remember that E(X²) ≠ (E(X))² in general.",
    },
    {
      title: "Poisson approximation to the Binomial",
      setup: "A factory makes 1000 items independently, each defective with probability 0.002. Approximate the probability that none is defective.",
      steps: [
        { note: "Exactly, X ~ Bin(1000, 0.002). With n large and p small, X is approximately Pois(λ) with λ = np.", work: "λ = 1000 · 0.002 = 2" },
        { note: "Evaluate the Poisson PMF at 0.", work: "P(X = 0) ≈ e^(−2) · 2^0/0! = e^(−2) ≈ 0.1353" },
        { note: "Sanity check against the exact value.", work: "(0.998)^1000 ≈ 0.1351" },
      ],
      takeaway: "Use Pois(np) for Bin(n, p) when n is large, p is small and np is moderate. It is the right model for counts of rare events.",
    },
  ],
  problems: [
    {
      level: "Warm-up",
      statement: "X takes values 0, 1, 3 with probabilities 0.2, 0.5, 0.3 respectively. Find E(X).",
      hint: "Multiply each value by its probability and add.",
      solution: [
        { note: "Apply the definition.", work: "E(X) = 0(0.2) + 1(0.5) + 3(0.3) = 0.5 + 0.9 = 1.4" },
      ],
      answer: "1.4",
    },
    {
      level: "Warm-up",
      statement: "If E(X) = 2 and E(Y) = 4, find E(3X − 2Y + 5).",
      hint: "Use linearity of expectation; E of a constant is the constant.",
      solution: [
        { note: "Split and pull out constants.", work: "E(3X − 2Y + 5) = 3(2) − 2(4) + 5 = 6 − 8 + 5 = 3" },
      ],
      answer: "3",
    },
    {
      level: "Warm-up",
      statement: "A 5-card hand is dealt from a standard deck. What is the expected number of aces?",
      hint: "Use one indicator per ace, or the HGeom expectation.",
      solution: [
        { note: "Let Iⱼ indicate that the jth ace is in the hand. Each ace is in the hand with probability 5/52.", work: "E(Iⱼ) = 5/52" },
        { note: "Add over the 4 aces.", work: "E(aces) = 4 · 5/52 = 5/13 ≈ 0.385" },
      ],
      answer: "5/13",
    },
    {
      level: "Core",
      statement: "A cereal box contains one of 4 equally likely toys, independently. What is the expected number of boxes needed to collect all 4 toys?",
      hint: "Split the wait into 4 stages. Stage j is a geometric wait for a new toy when j − 1 toys are already owned.",
      solution: [
        { note: "In stage j the chance of a new toy is (4 − j + 1)/4, so the expected number of boxes (counting the success) is 4/(4 − j + 1)." },
        { note: "Add the four stages.", work: "E = 4/4 + 4/3 + 4/2 + 4/1 = 4(1 + 1/2 + 1/3 + 1/4) = 25/3" },
      ],
      answer: "25/3 ≈ 8.33",
    },
    {
      level: "Core",
      statement: "X ~ Bin(20, 0.1). Find Var(X) and E(X²).",
      hint: "Recall E(X) = np and Var(X) = np(1 − p). Then use Var(X) = E(X²) − (E(X))².",
      solution: [
        { note: "Mean and variance of the Binomial.", work: "E(X) = 20 · 0.1 = 2, Var(X) = 20 · 0.1 · 0.9 = 1.8" },
        { note: "Rearrange the variance formula.", work: "E(X²) = Var(X) + (E(X))² = 1.8 + 4 = 5.8" },
      ],
      answer: "Var(X) = 1.8; E(X²) = 5.8",
    },
    {
      level: "Challenge",
      statement: "A fair die is rolled 6 times. What is the expected number of distinct values that appear?",
      hint: "For each face v, let Iᵥ indicate that v appears at least once. Use the complement to find P(Iᵥ = 1).",
      solution: [
        { note: "Face v never appears in 6 rolls with probability (5/6)^6, so it appears with probability 1 − (5/6)^6.", work: "E(Iᵥ) = 1 − (5/6)^6" },
        { note: "Add over the 6 faces (linearity, with no independence needed).", work: "E = 6[1 − (5/6)^6] = 6 − 6^(−5) · 5^6 ≈ 3.99" },
      ],
      answer: "6[1 − (5/6)^6] ≈ 3.99",
    },
  ],
};

const chapter5: ChapterContent = {
  illustrations: [
    {
      title: "From a PDF to probabilities",
      setup: "X has PDF f(x) = 3x² for 0 < x < 1 (and 0 elsewhere). Check that f is valid, then find P(X < 1/2) and E(X).",
      steps: [
        { note: "A PDF must be nonnegative and integrate to 1.", work: "∫₀¹ 3x² dx = [x³]₀¹ = 1" },
        { note: "Probabilities are areas under the PDF.", work: "P(X < 1/2) = ∫₀^(1/2) 3x² dx = (1/2)³ = 1/8" },
        { note: "The expectation weights x by the density.", work: "E(X) = ∫₀¹ x · 3x² dx = 3/4" },
      ],
      takeaway: "For a continuous r.v., P(X = x) = 0 for every x, so only intervals have positive probability. A PDF value f(x) is a density, not a probability.",
    },
    {
      title: "From a CDF to a PDF",
      setup: "A waiting time T has CDF F(t) = 1 − e^(−2t) for t > 0. Find its PDF and P(1 < T < 2).",
      steps: [
        { note: "The PDF is the derivative of the CDF.", work: "f(t) = F′(t) = 2e^(−2t), t > 0" },
        { note: "An interval probability is a CDF difference.", work: "P(1 < T < 2) = F(2) − F(1) = e^(−2) − e^(−4)" },
        { note: "Evaluate.", work: "≈ 0.1353 − 0.0183 = 0.1170" },
      ],
      takeaway: "CDF and PDF carry the same information: f = F′ and F(x) = ∫ f. Use whichever makes the question easier.",
    },
    {
      title: "Uniform distribution",
      setup: "X ~ Unif(2, 10). Find P(X > 7), E(X) and Var(X).",
      steps: [
        { note: "The PDF is constant, 1/(10 − 2) = 1/8, on (2, 10). Probability is proportional to length.", work: "P(X > 7) = (10 − 7)/8 = 3/8" },
        { note: "The mean is the midpoint, and the variance of Unif(a, b) is (b − a)²/12.", work: "E(X) = 6, Var(X) = 64/12 = 16/3" },
      ],
      takeaway: "For Unif(a, b), probabilities of subintervals are ratios of lengths. The mean is (a + b)/2 and the variance is (b − a)²/12.",
    },
    {
      title: "Normal: standardize, then use Φ",
      setup: "Scores are N(100, 15²). Find P(X > 130) and P(85 < X < 115).",
      steps: [
        { note: "Standardize with Z = (X − µ)/σ, which is N(0, 1).", work: "P(X > 130) = P(Z > 2) = 1 − Φ(2) ≈ 0.0228" },
        { note: "85 and 115 are exactly one standard deviation from the mean.", work: "P(85 < X < 115) = Φ(1) − Φ(−1) = 2Φ(1) − 1 ≈ 0.6827" },
      ],
      takeaway: "Memorize the 68–95–99.7 rule. Always rewrite a Normal probability in terms of Φ by subtracting the mean and dividing by the SD.",
    },
    {
      title: "Exponential: memorylessness",
      setup: "A bus arrives after a time T ~ Expo(1/10) minutes. You have already waited 5 minutes. What is the probability you wait more than 10 additional minutes?",
      steps: [
        { note: "The tail of Expo(λ) is P(T > t) = e^(−λt).", work: "P(T > t) = e^(−t/10)" },
        { note: "Memoryless property: P(T > s + t | T > s) = P(T > t).", work: "P(T > 15 | T > 5) = P(T > 10) = e^(−1) ≈ 0.368" },
      ],
      takeaway: "The Exponential forgets the past: the remaining wait has the same Expo(λ) distribution however long you've already waited. It is the only continuous distribution with this property.",
    },
    {
      title: "Universality of the Uniform and LOTUS",
      setup: "(a) Use U ~ Unif(0, 1) to generate X ~ Expo(2). (b) For X ~ Unif(0, 2), find E(X²).",
      steps: [
        { note: "Invert the CDF F(x) = 1 − e^(−2x): set U = F(X), so X = −ln(1 − U)/2.", work: "For U = 0.5: X = ln 2 / 2 ≈ 0.347" },
        { note: "For (b), LOTUS says E(g(X)) = ∫ g(x) f(x) dx with f(x) = 1/2 on (0, 2).", work: "E(X²) = ∫₀² x² (1/2) dx = 4/3" },
      ],
      takeaway: "If F is a continuous CDF and U ~ Unif(0, 1), then F^(−1)(U) has CDF F. LOTUS computes E(g(X)) without first finding the distribution of g(X).",
    },
  ],
  problems: [
    {
      level: "Warm-up",
      statement: "X has PDF f(x) = cx for 0 < x < 2 and 0 otherwise. Find c and P(X > 1).",
      hint: "The PDF must integrate to 1.",
      solution: [
        { note: "Normalize.", work: "∫₀² cx dx = 2c = 1, so c = 1/2" },
        { note: "Integrate over (1, 2).", work: "P(X > 1) = ∫₁² x/2 dx = (4 − 1)/4 = 3/4" },
      ],
      answer: "c = 1/2; P(X > 1) = 3/4",
    },
    {
      level: "Warm-up",
      statement: "Let Z ~ N(0, 1). Express P(−1 < Z < 2) in terms of Φ and give a numerical value.",
      hint: "P(a < Z < b) = Φ(b) − Φ(a), and Φ(−1) = 1 − Φ(1).",
      solution: [
        { note: "Subtract CDF values.", work: "P(−1 < Z < 2) = Φ(2) − Φ(−1) = Φ(2) + Φ(1) − 1" },
        { note: "Evaluate.", work: "≈ 0.9772 + 0.8413 − 1 = 0.8186" },
      ],
      answer: "Φ(2) − Φ(−1) ≈ 0.8186",
    },
    {
      level: "Warm-up",
      statement: "T ~ Expo(3). Find P(T > 0.5) and E(T).",
      hint: "For Expo(λ): P(T > t) = e^(−λt) and E(T) = 1/λ.",
      solution: [
        { note: "Apply the tail formula and the mean.", work: "P(T > 0.5) = e^(−1.5) ≈ 0.223, E(T) = 1/3" },
      ],
      answer: "e^(−1.5) ≈ 0.223; E(T) = 1/3",
    },
    {
      level: "Core",
      statement: "Heights of adults are N(170, 7²) in centimetres. Find the height h such that 90% of adults are shorter than h.",
      hint: "Standardize: P(X < h) = Φ((h − 170)/7) = 0.9.",
      solution: [
        { note: "Find the 90th percentile of Z: Φ⁻¹(0.9) ≈ 1.2816." },
        { note: "Convert back.", work: "h = 170 + 1.2816 · 7 ≈ 178.97 cm" },
      ],
      answer: "h ≈ 179 cm",
    },
    {
      level: "Core",
      statement: "X has PDF f(x) = 2x for 0 < x < 1. Find the median, E(X) and Var(X).",
      hint: "The median m satisfies F(m) = 1/2 where F(x) = x².",
      solution: [
        { note: "CDF is F(x) = x² on (0, 1), so F(m) = 1/2 gives m = 1/√2 ≈ 0.707." },
        { note: "Moments.", work: "E(X) = ∫₀¹ 2x² dx = 2/3, E(X²) = ∫₀¹ 2x³ dx = 1/2" },
        { note: "Variance.", work: "Var(X) = 1/2 − 4/9 = 1/18" },
      ],
      answer: "median 1/√2, E(X) = 2/3, Var(X) = 1/18",
    },
    {
      level: "Challenge",
      statement: "Show that if X ~ Expo(λ) then P(X > s + t | X > s) = e^(−λt) for all s, t > 0.",
      hint: "Use the definition of conditional probability and P(X > x) = e^(−λx).",
      solution: [
        { note: "Since {X > s + t} ⊆ {X > s}, the intersection is {X > s + t}.", work: "P(X > s + t | X > s) = P(X > s + t)/P(X > s) = e^(−λ(s+t))/e^(−λs)" },
        { note: "Simplify.", work: "= e^(−λt)" },
      ],
      answer: "e^(−λt), the same as P(X > t): the Exponential is memoryless.",
    },
  ],
};

const chapter6: ChapterContent = {
  illustrations: [
    {
      title: "Moments of the Uniform",
      setup: "For X ~ Unif(0, 1), find E(X^n) for every n, and Var(X).",
      steps: [
        { note: "By LOTUS with f(x) = 1 on (0, 1):", work: "E(X^n) = ∫₀¹ x^n dx = 1/(n + 1)" },
        { note: "Variance from the first two moments.", work: "Var(X) = 1/3 − (1/2)² = 1/12" },
      ],
      takeaway: "The nth moment is E(X^n). The mean is the first moment; variance combines the first two.",
    },
    {
      title: "Skewness of the Exponential",
      setup: "For X ~ Expo(1), E(X^n) = n!. Find the skewness.",
      steps: [
        { note: "Skewness is the third standardized moment: E((X − µ)³)/σ³. Here µ = 1 and σ = 1." },
        { note: "Expand the third central moment.", work: "E(X − 1)³ = E(X³) − 3E(X²) + 3E(X) − 1 = 6 − 6 + 3 − 1 = 2" },
        { note: "Since σ = 1, the skewness is 2: a long right tail." },
      ],
      takeaway: "Skewness measures asymmetry: positive means a long right tail. The Normal has skewness 0 and the Exponential has skewness 2.",
    },
    {
      title: "Mean, median, mode",
      setup: "For X ~ Expo(λ), compare the mean, median and mode.",
      steps: [
        { note: "The PDF λe^(−λx) is decreasing, so its maximum is at x = 0.", work: "mode = 0" },
        { note: "Median m: P(X > m) = e^(−λm) = 1/2.", work: "median = ln 2/λ ≈ 0.693/λ" },
        { note: "Mean.", work: "E(X) = 1/λ" },
      ],
      takeaway: "For right-skewed distributions: mode < median < mean. Different notions of “center” answer different questions.",
    },
    {
      title: "MGF of a Bernoulli",
      setup: "Find the MGF of X ~ Bern(p) and use it to get E(X) and E(X²).",
      steps: [
        { note: "M(t) = E(e^(tX)), and X is 1 with probability p and 0 with probability q = 1 − p.", work: "M(t) = q + pe^t" },
        { note: "Moments are derivatives at 0: E(X^n) = M^(n)(0).", work: "M′(t) = pe^t, so E(X) = p; M″(0) = p, so E(X²) = p" },
      ],
      takeaway: "The MGF encodes all moments: its nth derivative at t = 0 is E(X^n). Here every moment of a Bernoulli equals p.",
    },
    {
      title: "MGFs of sums",
      setup: "Show that if X ~ Bin(n, p) then its MGF is (q + pe^t)^n.",
      steps: [
        { note: "Write X = X₁ + ··· + Xₙ with Xⱼ i.i.d. Bern(p)." },
        { note: "For independent variables the MGF of a sum is the product of the MGFs.", work: "M_X(t) = (q + pe^t)^n" },
      ],
      takeaway: "M_{X+Y}(t) = M_X(t)M_Y(t) for independent X, Y. MGFs turn convolutions (sums) into products.",
    },
    {
      title: "MGF of the standard Normal",
      setup: "Z ~ N(0, 1) has MGF M(t) = e^(t²/2). Use its Taylor series to find E(Z⁴).",
      steps: [
        { note: "Expand the MGF.", work: "e^(t²/2) = 1 + t²/2 + (t²/2)²/2! + ··· = 1 + t²/2 + t⁴/8 + ···" },
        { note: "The coefficient of t^n/n! is E(Z^n). The t⁴ coefficient is 1/8 = E(Z⁴)/4!.", work: "E(Z⁴) = 24/8 = 3" },
      ],
      takeaway: "Reading moments off a Taylor expansion is often easier than differentiating repeatedly or integrating.",
    },
  ],
  problems: [
    {
      level: "Warm-up",
      statement: "If E(X) = 2 and E(X²) = 5, find Var(X).",
      hint: "Var(X) = E(X²) − (E(X))².",
      solution: [{ note: "Apply the formula.", work: "Var(X) = 5 − 4 = 1" }],
      answer: "1",
    },
    {
      level: "Warm-up",
      statement: "X ~ Pois(λ) has MGF M(t) = e^(λ(e^t − 1)). Find E(X) from the MGF.",
      hint: "Differentiate and set t = 0.",
      solution: [
        { note: "Differentiate with the chain rule.", work: "M′(t) = λe^t · e^(λ(e^t − 1))" },
        { note: "Evaluate at 0.", work: "E(X) = M′(0) = λ" },
      ],
      answer: "λ",
    },
    {
      level: "Warm-up",
      statement: "For X ~ Unif(0, 1), find E(X³).",
      hint: "E(X^n) = 1/(n + 1).",
      solution: [{ note: "Integrate.", work: "E(X³) = ∫₀¹ x³ dx = 1/4" }],
      answer: "1/4",
    },
    {
      level: "Core",
      statement: "A random variable X has MGF M(t) = 1/3 + (2/3)e^t. Identify its distribution and find P(X = 1).",
      hint: "Compare with the MGF of a Bernoulli.",
      solution: [
        { note: "A Bern(p) variable has MGF q + pe^t, so p = 2/3." },
        { note: "An MGF that is finite near 0 determines the distribution, so X ~ Bern(2/3).", work: "P(X = 1) = 2/3" },
      ],
      answer: "X ~ Bern(2/3); P(X = 1) = 2/3",
    },
    {
      level: "Core",
      statement: "Let X ~ Expo(λ). Find its MGF and use it to show E(X^n) = n!/λ^n.",
      hint: "M(t) = ∫₀^∞ e^(tx) λe^(−λx) dx, valid for t < λ. Then expand 1/(1 − t/λ) as a geometric series.",
      solution: [
        { note: "Integrate.", work: "M(t) = λ/(λ − t) = 1/(1 − t/λ) for t < λ" },
        { note: "Geometric series: 1/(1 − t/λ) = Σ (t/λ)^n = Σ (n!/λ^n) t^n/n!." },
        { note: "The coefficient of t^n/n! is E(X^n), so E(X^n) = n!/λ^n." },
      ],
      answer: "M(t) = λ/(λ − t); E(X^n) = n!/λ^n",
    },
    {
      level: "Challenge",
      statement: "Use MGFs to show that if X ~ Pois(a) and Y ~ Pois(b) are independent then X + Y ~ Pois(a + b).",
      hint: "Multiply the two MGFs.",
      solution: [
        { note: "For independent X and Y, M_{X+Y}(t) = M_X(t)M_Y(t).", work: "= e^(a(e^t − 1)) e^(b(e^t − 1)) = e^((a + b)(e^t − 1))" },
        { note: "That is the MGF of Pois(a + b), and the MGF determines the distribution." },
      ],
      answer: "X + Y ~ Pois(a + b)",
    },
  ],
};

const chapter7: ChapterContent = {
  illustrations: [
    {
      title: "A joint PDF and its marginals",
      setup: "(X, Y) has joint PDF f(x, y) = x + y on the unit square 0 < x, y < 1. Check validity and find the marginal PDF of X.",
      steps: [
        { note: "Integrate over the square.", work: "∫₀¹∫₀¹ (x + y) dy dx = ∫₀¹ (x + 1/2) dx = 1/2 + 1/2 = 1" },
        { note: "The marginal PDF integrates out y.", work: "f_X(x) = ∫₀¹ (x + y) dy = x + 1/2, for 0 < x < 1" },
      ],
      takeaway: "Marginals come from integrating out the other variable. Joint PDFs integrate to 1 over the whole plane.",
    },
    {
      title: "Independence check",
      setup: "For the joint PDF f(x, y) = x + y on the unit square, are X and Y independent?",
      steps: [
        { note: "By symmetry f_Y(y) = y + 1/2. Independence needs f(x, y) = f_X(x)f_Y(y)." },
        { note: "Compare.", work: "f_X(x)f_Y(y) = (x + 1/2)(y + 1/2) = xy + x/2 + y/2 + 1/4 ≠ x + y" },
        { note: "For example at (0, 0): the joint is 0 but the product is 1/4." },
      ],
      takeaway: "Independence requires the joint PDF to factor everywhere. One point where it fails (on a set of positive area) is enough to show dependence.",
    },
    {
      title: "2D LOTUS and covariance",
      setup: "Continuing with f(x, y) = x + y on the unit square, find Cov(X, Y) and the correlation.",
      steps: [
        { note: "E(XY) by 2D LOTUS.", work: "E(XY) = ∫₀¹∫₀¹ xy(x + y) dy dx = 1/6 + 1/6 = 1/3" },
        { note: "Marginal means: E(X) = ∫ x(x + 1/2)dx = 7/12 = E(Y).", work: "Cov(X, Y) = 1/3 − 49/144 = −1/144" },
        { note: "Variances: E(X²) = 5/12, so Var(X) = 5/12 − 49/144 = 11/144.", work: "Corr(X, Y) = (−1/144)/(11/144) = −1/11" },
      ],
      takeaway: "Cov(X, Y) = E(XY) − E(X)E(Y). A negative covariance means the variables tend to move in opposite directions, here only weakly (correlation −1/11).",
    },
    {
      title: "Multinomial",
      setup: "A die-like experiment gives outcome 1 with probability 0.5, outcome 2 with probability 0.3, outcome 3 with probability 0.2. In 10 independent trials, what is the probability of exactly 5, 3 and 2 of the three outcomes?",
      steps: [
        { note: "The counts follow a Multinomial(10, (0.5, 0.3, 0.2)).", work: "P = 10!/(5!·3!·2!) · 0.5^5 · 0.3^3 · 0.2^2" },
        { note: "Evaluate.", work: "= 2520 · 0.03125 · 0.027 · 0.04 ≈ 0.0851" },
      ],
      takeaway: "The multinomial coefficient counts the orderings. Individual counts are Binomial, but different counts are negatively correlated, since they must sum to n.",
    },
    {
      title: "Uncorrelated does not mean independent",
      setup: "Let Z ~ N(0, 1) and Y = Z². Show Cov(Z, Y) = 0 even though Y is a function of Z.",
      steps: [
        { note: "Cov(Z, Z²) = E(Z³) − E(Z)E(Z²).", work: "E(Z³) = 0 by symmetry, E(Z) = 0, so Cov = 0" },
        { note: "But knowing Z determines Y exactly, so they are strongly dependent." },
      ],
      takeaway: "Independent ⇒ uncorrelated, but not the other way around. Covariance only detects linear association. (For jointly Normal variables, uncorrelated does imply independent.)",
    },
    {
      title: "Chicken–egg",
      setup: "A hen lays N ~ Pois(λ) eggs and each egg hatches independently with probability p. What is the distribution of the number hatched, and is it independent of the number unhatched?",
      steps: [
        { note: "Condition on N: given N = n the number hatched is Bin(n, p). Summing over n with the Poisson weights gives hatched ~ Pois(λp), unhatched ~ Pois(λq)." },
        { note: "The joint PMF factors: P(H = h, U = u) = [e^(−λp)(λp)^h/h!] · [e^(−λq)(λq)^u/u!]." },
      ],
      takeaway: "Poisson thinning: splitting a Poisson number of items into two types independently gives two independent Poissons. Randomizing the total makes the parts independent.",
    },
  ],
  problems: [
    {
      level: "Warm-up",
      statement: "X and Y are independent Bern(1/2). Find P(X = Y).",
      hint: "Add P(X = Y = 0) and P(X = Y = 1).",
      solution: [{ note: "By independence.", work: "P(X = Y) = (1/2)(1/2) + (1/2)(1/2) = 1/2" }],
      answer: "1/2",
    },
    {
      level: "Warm-up",
      statement: "(X, Y) is uniform on the unit square. Find P(X + Y < 1).",
      hint: "Probability is area.",
      solution: [{ note: "The region x + y < 1 is a triangle of area 1/2.", work: "P = 1/2" }],
      answer: "1/2",
    },
    {
      level: "Warm-up",
      statement: "Var(X) = 4, Var(Y) = 9 and Cov(X, Y) = −3. Find Var(X + Y).",
      hint: "Var(X + Y) = Var(X) + Var(Y) + 2Cov(X, Y).",
      solution: [{ note: "Substitute.", work: "4 + 9 + 2(−3) = 7" }],
      answer: "7",
    },
    {
      level: "Core",
      statement: "(X, Y) has joint PDF 2 on the triangle 0 < x < y < 1. Find the marginal PDFs of X and Y.",
      hint: "For f_X, integrate y from x to 1; for f_Y, integrate x from 0 to y.",
      solution: [
        { note: "Area of the triangle is 1/2, so density 2 is valid." },
        { note: "Marginals.", work: "f_X(x) = ∫ₓ¹ 2 dy = 2(1 − x); f_Y(y) = ∫₀^y 2 dx = 2y" },
        { note: "They are not independent: the support is not a rectangle." },
      ],
      answer: "f_X(x) = 2(1 − x) on (0, 1), f_Y(y) = 2y on (0, 1)",
    },
    {
      level: "Core",
      statement: "Five balls are thrown independently and uniformly into 3 boxes. What is the probability that the box counts are 2, 2, 1 in that order?",
      hint: "The counts are Multinomial(5, (1/3, 1/3, 1/3)).",
      solution: [
        { note: "Multinomial probability.", work: "P = 5!/(2!·2!·1!) · (1/3)^5 = 30/243 = 10/81 ≈ 0.123" },
      ],
      answer: "10/81",
    },
    {
      level: "Challenge",
      statement: "Prove that if X and Y are independent then Cov(X, Y) = 0, and give an example showing the converse is false.",
      hint: "Use E(XY) = E(X)E(Y) for independent variables. For the counterexample, try Y = X² with a symmetric X.",
      solution: [
        { note: "For independent X, Y, E(XY) = E(X)E(Y), so Cov(X, Y) = E(XY) − E(X)E(Y) = 0." },
        { note: "Counterexample: X ~ Unif(−1, 1), Y = X². E(X) = 0 and E(XY) = E(X³) = 0, so Cov = 0, but Y is determined by X." },
      ],
      answer: "Independent implies Cov = 0; the converse fails (e.g., X uniform on (−1, 1) and Y = X²).",
    },
  ],
};

const chapter8: ChapterContent = {
  illustrations: [
    {
      title: "Change of variables",
      setup: "Let X ~ N(0, 1) and Y = e^X (a Log-Normal). Find the PDF of Y.",
      steps: [
        { note: "The map g(x) = e^x is strictly increasing, with inverse x = ln y and dx/dy = 1/y." },
        { note: "Change of variables: f_Y(y) = f_X(x)|dx/dy|.", work: "f_Y(y) = φ(ln y) · (1/y) = (1/(y√(2π))) e^(−(ln y)²/2), y > 0" },
      ],
      takeaway: "f_Y(y) = f_X(g⁻¹(y)) |d g⁻¹(y)/dy|. The derivative factor (Jacobian) accounts for stretching of the axis.",
    },
    {
      title: "Convolution: a sum of Exponentials",
      setup: "X, Y are i.i.d. Expo(1). Find the PDF of T = X + Y.",
      steps: [
        { note: "Convolution formula for independent variables.", work: "f_T(t) = ∫₀^t f_X(x) f_Y(t − x) dx = ∫₀^t e^(−x) e^(−(t−x)) dx" },
        { note: "The integrand is constant e^(−t).", work: "f_T(t) = t e^(−t), t > 0 (a Gamma(2, 1))" },
      ],
      takeaway: "The sum of two independent Expo(λ) has PDF λ²te^(−λt): Gamma(2, λ), the waiting time for the second arrival of a Poisson process.",
    },
    {
      title: "Beta: mean and variance",
      setup: "B ~ Beta(2, 3). Find E(B) and Var(B).",
      steps: [
        { note: "For Beta(a, b): E(B) = a/(a + b) and Var(B) = ab/((a + b)²(a + b + 1)).", work: "E(B) = 2/5" },
        { note: "Variance.", work: "Var(B) = 6/(25 · 6) = 1/25" },
      ],
      takeaway: "The Beta is the natural distribution for an unknown probability in (0, 1). Its mean a/(a + b) is the expected success probability.",
    },
    {
      title: "Order statistics",
      setup: "X₁, X₂, X₃ are i.i.d. Unif(0, 1). Find the PDF and mean of the maximum M.",
      steps: [
        { note: "M ≤ x iff all three are ≤ x.", work: "F_M(x) = x³, so f_M(x) = 3x²" },
        { note: "Mean.", work: "E(M) = ∫₀¹ 3x³ dx = 3/4" },
        { note: "Similarly the minimum has mean 1/4 and the median has mean 1/2: in general the jth order statistic of n i.i.d. Unif(0, 1) is Beta(j, n − j + 1)." },
      ],
      takeaway: "The jth smallest of n i.i.d. Unif(0, 1) values is Beta(j, n − j + 1), with mean j/(n + 1): order statistics split the interval into equal-expected pieces.",
    },
    {
      title: "Poisson process and Gamma",
      setup: "Customers arrive as a Poisson process with rate 2 per minute. What is the distribution and mean of the time of the 3rd arrival?",
      steps: [
        { note: "The time until the jth arrival in a rate-λ Poisson process is Gamma(j, λ)." },
        { note: "Here j = 3, λ = 2.", work: "T₃ ~ Gamma(3, 2), E(T₃) = 3/2 minutes" },
      ],
      takeaway: "Gamma(j, λ) is a sum of j independent Expo(λ) waiting times. Gamma and Poisson are two views of the same process.",
    },
    {
      title: "Beta–Gamma connection",
      setup: "X ~ Gamma(2, 1) and Y ~ Gamma(3, 1) are independent. What is the distribution of X/(X + Y) and its mean?",
      steps: [
        { note: "For independent Gamma(a, 1) and Gamma(b, 1), the fraction X/(X + Y) is Beta(a, b), and it is independent of X + Y ~ Gamma(a + b, 1).", work: "X/(X + Y) ~ Beta(2, 3)" },
        { note: "Mean of the Beta.", work: "E(X/(X + Y)) = 2/5" },
      ],
      takeaway: "The Beta–Gamma relationship (the bank–post office story): the share of the total contributed by one Gamma component is Beta and independent of the total.",
    },
  ],
  problems: [
    {
      level: "Warm-up",
      statement: "U ~ Unif(0, 1). Find the PDF of √U.",
      hint: "Find the CDF of √U first.",
      solution: [
        { note: "P(√U ≤ x) = P(U ≤ x²) = x² for 0 < x < 1." },
        { note: "Differentiate.", work: "f(x) = 2x, 0 < x < 1" },
      ],
      answer: "2x on (0, 1)",
    },
    {
      level: "Warm-up",
      statement: "T₁, T₂ are i.i.d. Expo(λ). Find E(T₁ + T₂) and say what distribution T₁ + T₂ has.",
      hint: "Linearity, and the sum of two Exponentials is a Gamma.",
      solution: [{ note: "E = 2/λ, and T₁ + T₂ ~ Gamma(2, λ), whose mean is 2/λ." }],
      answer: "2/λ; Gamma(2, λ)",
    },
    {
      level: "Warm-up",
      statement: "Which Beta distribution is the same as Unif(0, 1)?",
      hint: "Beta(a, b) has PDF proportional to x^(a−1)(1 − x)^(b−1).",
      solution: [{ note: "With a = b = 1 the PDF is constant on (0, 1), so Beta(1, 1) = Unif(0, 1)." }],
      answer: "Beta(1, 1)",
    },
    {
      level: "Core",
      statement: "X₁, ..., Xₙ are i.i.d. Unif(0, 1). Find the PDF and expected value of the maximum.",
      hint: "The maximum is at most x iff all Xⱼ are at most x.",
      solution: [
        { note: "CDF of the maximum.", work: "F(x) = x^n, so f(x) = n x^(n−1) on (0, 1)" },
        { note: "Expectation.", work: "E(M) = ∫₀¹ n x^n dx = n/(n + 1)" },
      ],
      answer: "f(x) = nx^(n−1); E(max) = n/(n + 1)",
    },
    {
      level: "Core",
      statement: "Let Z ~ N(0, 1) and Y = Z². Find E(Y) and Var(Y).",
      hint: "Y is Chi-Square(1). Use E(Z²) = 1 and E(Z⁴) = 3.",
      solution: [
        { note: "Mean.", work: "E(Y) = E(Z²) = 1" },
        { note: "Variance.", work: "Var(Y) = E(Z⁴) − (E Z²)² = 3 − 1 = 2" },
      ],
      answer: "E(Y) = 1, Var(Y) = 2",
    },
    {
      level: "Challenge",
      statement: "Use MGFs to show that if X ~ Gamma(a, λ) and Y ~ Gamma(b, λ) are independent then X + Y ~ Gamma(a + b, λ).",
      hint: "The Gamma(a, λ) MGF is (λ/(λ − t))^a for t < λ.",
      solution: [
        { note: "Independence makes MGFs multiply.", work: "M_{X+Y}(t) = (λ/(λ − t))^a (λ/(λ − t))^b = (λ/(λ − t))^(a+b)" },
        { note: "This is the Gamma(a + b, λ) MGF, which determines the distribution." },
      ],
      answer: "X + Y ~ Gamma(a + b, λ)",
    },
  ],
};

export const chapterContent: Record<number, ChapterContent> = {
  1: chapter1,
  2: chapter2,
  3: chapter3,
  4: chapter4,
  5: chapter5,
  6: chapter6,
  7: chapter7,
  8: chapter8,
};
