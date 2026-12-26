import type { Lesson } from "./types";

/** New Sequence 07 lessons from the validated supplemental content pack. */
export const probabilityPackLessons: Lesson[] = [
  {
    id: "gamblers-ruin", rank: 7, title: "Absorbing Random Walks & Boundary Hitting", minutes: 22,
    description: "Use first-step equations to analyze finite-state hitting probabilities and absorption times.",
    objective: "Derive first-step equations, impose absorbing boundary conditions, and solve finite-state hitting and expected-time systems.",
    body: [
      "First-step analysis conditions on the next transition. The Markov property says that once the next state is known, the remaining hitting problem has the same structure as the original problem but begins from that new state. Summing over possible next states gives a linear equation.",
      "Consider a finite Markov chain with two disjoint absorbing sets L and U and transient states T. Define hᵢ=Pᵢ(T_U<T_L), the probability of reaching U before L when starting from transient state i. The boundary values are h=0 on L and h=1 on U. For each transient state, hᵢ=ΣⱼPᵢⱼhⱼ, where the sum includes both transient and absorbing destinations.",
      "Let Q be the transition matrix restricted to transient-to-transient moves, and let rᵢ be the one-step probability of entering U from transient state i. When absorption occurs with probability one, the hitting probabilities solve (I−Q)h=r. This is a finite linear system; its boundary terms are contained in r.",
      "Expected absorption times use the same first-step partition. If tᵢ is the expected number of transitions before reaching either absorbing set, then tᵢ=1+Σⱼ∈T Pᵢⱼtⱼ, with t=0 on L∪U. In matrix form, (I−Q)t=1. The extra 1 counts the transition just taken.",
      "For the simple symmetric nearest-neighbour walk on states 0,1,…,N with absorbing endpoints, hᵢ=(hᵢ₊₁+hᵢ₋₁)/2. Rearranging shows that successive differences hᵢ−hᵢ₋₁ are constant; the boundary values h₀=0 and h_N=1 therefore give hᵢ=i/N. This is a special case of the general first-step system.",
      "A finite chain is absorbed almost surely from every transient state when there is no closed communicating class outside the absorbing sets. Equivalently, the transient transition matrix satisfies Qⁿ→0. If a closed class can trap the process, an absorbing state may exist without being reached from every starting state. Always check reachability before solving or interpreting the system."
    ],
    formulas: [
      { label: "Hitting probability recurrence", text: "hᵢ = Σⱼ Pᵢⱼ hⱼ on transient states; h=0 on L, h=1 on U" },
      { label: "Transient-state system", text: "(I−Q)h = r" },
      { label: "Expected absorption time", text: "tᵢ = 1 + Σⱼ∈T Pᵢⱼtⱼ; t=0 on absorbing states" },
      { label: "Expected-time system", text: "(I−Q)t = 1" },
      { label: "Symmetric nearest-neighbour case", text: "hᵢ = i/N on {0,…,N} with absorbing endpoints" }
    ],
    examples: [
      { title: "A two-state hitting system", problem: "A finite chain has absorbing states L and U and transient states A and B. From A it moves to L or B with probability 1/2 each. From B it moves to A or U with probability 1/2 each. Find the probability of reaching U before L from A.", steps: [
        "Let h_A and h_B be the required probabilities. The boundary values are h_L=0 and h_U=1.",
        "First-step equations give h_A=(1/2)h_B and h_B=(1/2)h_A+(1/2).",
        "Substitute the first equation into the second: h_B=(1/4)h_B+(1/2), so h_B=2/3 and h_A=1/3."
      ] },
      { title: "Expected time to absorption", problem: "For the same four-state chain, find the expected number of transitions before absorption when starting from A.", steps: [
        "Let t_A and t_B be expected remaining transition counts. Each step is taken before the process can stop, so t_A=1+(1/2)t_B and t_B=1+(1/2)t_A.",
        "Substitute: t_A=1+(1/2)(1+(1/2)t_A)=3/2+(1/4)t_A.",
        "Thus (3/4)t_A=3/2 and t_A=2. By symmetry, t_B=2 as well."
      ] },
      { title: "A symmetric boundary problem", problem: "A symmetric nearest-neighbour process moves on states 0 through 6 and is absorbed at 0 or 6. Starting from state 4, find the probability of reaching 6 first.", steps: [
        "For a symmetric walk, the first-step recurrence has zero second difference, so the hitting probability is linear in the starting state.",
        "The boundary values are h_0=0 and h_6=1, giving h_i=i/6.",
        "At state 4, h_4=4/6=2/3."
      ] }
    ],
    quiz: [
      { question: "For a finite Markov chain, let hᵢ be the probability of reaching absorbing set U before absorbing set L. What equation holds at a transient state i?", options: ["hᵢ = 1 + Σⱼ Pᵢⱼhⱼ", "hᵢ = Σⱼ Pᵢⱼhⱼ", "hᵢ = P(i∈U)", "hᵢ = Σⱼ Pⱼᵢhⱼ"], answer: 1, difficulty: "medium", explanation: "Condition on the next state and apply the Markov property. The extra 1 belongs in an expected-time recurrence, not a hitting-probability recurrence; the other options confuse a boundary value or use incoming rather than outgoing transition probabilities." },
      { question: "For hᵢ=Pᵢ(T_U<T_L), which boundary values are correct?", options: ["h=1 on L and h=0 on U", "h=0 on both sets", "h=0 on L and h=1 on U", "h=1 on both sets"], answer: 2, difficulty: "medium", explanation: "Starting in L means U is reached before L with probability zero; starting in U means the target has already been reached. The other assignments reverse or erase these boundary conditions." },
      { question: "If Q is the transient-to-transient transition matrix and rᵢ is the one-step probability of entering U, which system gives the hitting probabilities?", options: ["(I+Q)h=r", "Qh=r", "(I−Qᵀ)h=r", "(I−Q)h=r"], answer: 3, difficulty: "hard", explanation: "The first-step equations are h=Qh+r, so rearranging gives (I−Q)h=r. The other matrices do not represent that equation under the stated row-transition convention." }
    ]
  },
  {
    id: "simpson-prosecutor", rank: 7, title: "Simpson's Paradox & the Prosecutor's Fallacy", minutes: 12,
    description: "Two classic traps involving conditional probabilities and base rates.",
    objective: "Explain how subgroup weights can reverse an aggregate comparison and distinguish a likelihood from its reverse conditional.",
    body: [
      "Simpson's paradox occurs when one treatment performs better within every subgroup but worse in the combined data. This is not an arithmetic error. The overall rate is a weighted average of subgroup rates, and the weights can differ between treatments.",
      "For a treatment T and outcome S, the overall success probability is the sum over groups c of P(S | T,c) P(c | T). If one treatment is used more often on harder cases, its overall rate can be lower even when its success rate is higher in every comparable subgroup. The group variable is a potential confounder. Compare like with like and inspect the weights before interpreting an aggregate rate.",
      "The prosecutor's fallacy reverses a conditional probability. A small value of P(evidence | innocent) does not mean P(innocent | evidence) is equally small. Bayes' theorem also requires the prior probability of guilt and the probability of the evidence under each possible state.",
      "When evidence is rare, the size of the population matters. Even a low false-match rate can produce many innocent matches when there are very many innocent people. Count expected cases in each group, then calculate the fraction among all matches."
    ],
    formulas: [
      { label: "Weighted subgroup rate", text: "P(S | T) = Σc P(S | T,c) P(c | T)" },
      { label: "The reversed conditional", text: "P(guilty | match) is not generally equal to P(match | innocent)" }
    ],
    examples: [
      { title: "Kidney stones", problem: "Treatment A succeeds for 81 of 87 patients with small stones and 192 of 263 with large stones. Treatment B succeeds for 234 of 270 with small stones and 55 of 80 with large stones. Compare the treatments.", steps: [
        "For small stones, A succeeds at 81/87 ≈ 93.1%, while B succeeds at 234/270 ≈ 86.7%.",
        "For large stones, A succeeds at 192/263 ≈ 73.0%, while B succeeds at 55/80 ≈ 68.8%. A is better in both groups.",
        "Overall, A succeeds at 273/350 = 78.0%, while B succeeds at 289/350 ≈ 82.6%. The aggregate comparison reverses.",
        "A treated mostly large, harder cases (263 of 350); B treated mostly small cases (270 of 350). The different subgroup weights explain the reversal."
      ] },
      { title: "A DNA match", problem: "A town has 1,000,000 people, exactly one of whom is guilty. A test always matches the guilty person and falsely matches an innocent person with probability 1/10,000. A randomly selected suspect matches. Find the approximate probability the suspect is guilty.", steps: [
        "The prior probability of guilt is 1/1,000,000 = 0.000001.",
        "There is one expected guilty match and about 999,999/10,000 ≈ 100 innocent matches.",
        "Among roughly 101 matches, one is guilty. The posterior probability is about 1/101 ≈ 0.0099, or 1%.",
        "The false-match probability P(match | innocent) is not the posterior P(innocent | match). The prior population base rate changes the answer."
      ] }
    ],
    quiz: [
      { question: "In the kidney-stone data, what is Treatment A's overall success rate?", options: ["73%", "78%", "83%", "93%"], answer: 1, difficulty: "easy", explanation: "Answer (B). Treatment A has 81 + 192 = 273 successes among 87 + 263 = 350 patients. Its overall rate is 273/350 = 78%." },
      { question: "Simpson's paradox can occur because", options: ["the data must be incorrect", "subgroup sizes and weights differ between treatments", "conditional probabilities are undefined", "averages cannot be compared"], answer: 1, difficulty: "medium", explanation: "Answer (B). The overall rate is a weighted average. If the treatments have different subgroup weights, the aggregate comparison can reverse even when one treatment wins in every subgroup." },
      { question: "The prosecutor's fallacy is", options: ["using Bayes' theorem without a prior", "treating P(evidence | innocent) as P(innocent | evidence)", "assuming events are independent", "using the complement rule"], answer: 1, difficulty: "medium", explanation: "Answer (B). These are reverse conditional probabilities. Bayes' theorem connects them through the prior probability and the total probability of the evidence." }
    ]
  }
];