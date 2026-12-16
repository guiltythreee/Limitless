// Quant trading interview practice: reasoning, quoting, coding and research communication.
export const QUANT_CURRICULUM_INTERVIEW_PREP = {
  "quant-interview-prep": {
    title: "Quantitative trading interview preparation",
    level: "Built on probability, Python and market-making foundations",
    hours: "About 24–30 hours across 6 lessons, repeated mock rounds and a checkpoint",
    intro: "Trading interviews test how you structure unfamiliar problems, reason under uncertainty, calculate accurately and communicate decisions. This course gives a repeatable method: define the model, state assumptions, calculate, sanity-check and explain. Use the canonical Probability course for deeper theory and the Competitive Programming workspace for sustained coding practice.",
    outcomes: [
      "Use a consistent method for mental arithmetic and numerical estimation.",
      "Solve conditional-probability and counting problems by defining a sample space.",
      "Compare risky decisions with expected value and risk-aware sizing.",
      "Quote two-sided markets and update prices after information or inventory changes.",
      "Explain algorithmic complexity and write tested Python solutions.",
      "Present a research project with honest assumptions, uncertainty and failure cases."
    ],
    lessons: [
      {
        title: "Lesson 1. A repeatable method for quantitative questions",
        time: "3–4 hours",
        teach: [
          "An interview answer should expose the reasoning, not only the number. Start by restating the problem, defining the quantity being asked for and listing assumptions. If the problem is ambiguous, say what you need to assume and how the answer changes under another interpretation.",
          "Break a calculation into exact structure and arithmetic. For a percentage, identify the base. For a rate, identify the time unit. For a probability, define the sample space and event. For a market, identify whether the question asks for mid, spread, execution price or expected value.",
          "Estimate before calculating. An order of magnitude catches arithmetic errors: a 1% move on 100 is about 1, not 10; a probability must lie between zero and one; a weighted average must lie between its inputs when weights are non-negative.",
          "For a harder problem, solve a smaller version first. Replace 100 trials with 2, use a symmetric distribution, or examine one order-book level. Then generalise the reasoning and check the edge cases."
        ],
        worked: [
          { q: "A price of 250 rises by 1.2%. Estimate the new price without a calculator.", a: "1% of 250 is 2.5 and 0.2% is 0.5, so the increase is 3. The new price is 253." },
          { q: "A problem asks for the probability of at least one success in 10 independent trials with success probability 0.1. What is the cleanest setup?", a: "Use the complement: P(at least one) = 1 - P(none) = 1 - 0.9^10." }
        ],
        exercises: [
          { q: "What is 2.5% of 800?", a: "1% is 8, 2% is 16 and 0.5% is 4. Total = 20." },
          { q: "A value falls from 120 to 114. What is the percentage change?", a: "(114 - 120)/120 = -0.05, or -5%." },
          { q: "A probability calculation produces 1.4. What should you do first?", a: "Check the event definition and arithmetic because a probability cannot exceed one." },
          { q: "Why is the complement useful for 'at least one' questions?", a: "The complement 'none' is often a single product of independent failure probabilities, making it easier to calculate." },
          { q: "What should be stated when a question omits whether a die is fair?", a: "State the assumption that all six faces are equally likely, or ask for the face probabilities before calculating." }
        ]
      },
      {
        title: "Lesson 2. Counting and conditional probability",
        time: "4–5 hours",
        teach: [
          "Counting starts by deciding whether order matters and whether replacement is allowed. A permutation counts ordered arrangements; a combination counts selections where order does not matter. The sample space must match the experiment, not the calculation you wish to perform.",
          "Conditional probability restricts the sample space to cases where the condition is true. P(A|B) = P(A and B)/P(B), provided P(B) is positive. The denominator is the probability of the condition, not the probability of the target event.",
          "Independence means learning B does not change the probability of A: P(A|B)=P(A). It is stronger than being mutually exclusive. Two disjoint events with positive probabilities cannot be independent, because one rules out the other.",
          "Bayes' theorem reverses a conditional probability: P(A|B)=P(B|A)P(A)/P(B). In a screening problem, the base rate matters. A test can be accurate conditional on a rare event and still produce many false positives.",
          "When a problem involves many paths, use a probability tree or condition on the first event. Label the branches and preserve the path probability by multiplying along a path and adding disjoint paths."
        ],
        worked: [
          { q: "A fair die is rolled twice. Given the sum is at least 10, find the probability both rolls are six.", a: "The ordered outcomes are (4,6), (5,5), (5,6), (6,4), (6,5), (6,6). One of six is (6,6), so the probability is 1/6." },
          { q: "A disease affects 1% of people. A test has 90% sensitivity and 95% specificity. Find P(disease | positive).", a: "P(positive)=0.01×0.90 + 0.99×0.05 = 0.0585. Posterior = 0.009/0.0585 ≈ 0.1538, or 15.4%. The low base rate matters." }
        ],
        exercises: [
          { q: "How many ordered outcomes are possible when rolling two six-sided dice?", a: "6×6 = 36." },
          { q: "How many ways can you choose 2 people from 5 when order does not matter?", a: "C(5,2)=5×4/(2×1)=10." },
          { q: "If P(A∩B)=0.2 and P(B)=0.5, calculate P(A|B).", a: "0.2/0.5 = 0.4." },
          { q: "Can two mutually exclusive events with positive probability be independent?", a: "No. If A occurs, B cannot occur, so P(B|A)=0 rather than P(B)>0." },
          { q: "A rare event has base rate 0.1%. Why can a positive screening result still be more likely false than true?", a: "Even a small false-positive rate applied to the much larger healthy population can create more false positives than true positives." }
        ]
      },
      {
        title: "Lesson 3. Expected value, risk and repeated decisions",
        time: "4–5 hours",
        teach: [
          "Expected value is a probability-weighted average of outcomes. It is the long-run average per repetition under the model, not a promise about the next outcome. List every outcome, its probability and its payoff before multiplying.",
          "Two decisions with the same expected value can have different risk. Variance, downside probability, tail loss and capital constraints matter. A trader should explain both the expected gain and the possibility of a large or repeated loss.",
          "For a repeated bet, expected log growth captures compounding. If wealth is multiplied by 1+fR, log growth is E[ln(1+fR)]. A positive arithmetic expected return does not guarantee positive log growth at an excessive position size.",
          "The Kelly fraction maximises expected log growth under a specified probability model. It is sensitive to estimation error and assumes the model is correct. In practice, fractional Kelly, risk limits and explicit drawdown constraints reduce sensitivity to uncertain inputs.",
          "Condition on new information rather than defending the first estimate. Update the probabilities or payoff distribution when a new observation arrives, and say which part of the model changed."
        ],
        worked: [
          { q: "A bet wins 100 with probability 0.3 and loses 40 otherwise. Find expected profit.", a: "0.3×100 + 0.7×(-40) = 30 - 28 = 2." },
          { q: "A fair coin pays +1 for heads and -1 for tails. What is expected profit over 10 independent tosses?", a: "Each toss has expected profit 0.5×1 + 0.5×(-1)=0, so the sum has expected profit 0." }
        ],
        exercises: [
          { q: "A bet wins 20 with probability 0.4 and loses 10 otherwise. Find expected profit.", a: "0.4×20 + 0.6×(-10) = 8 - 6 = 2." },
          { q: "Why does a positive expected value not guarantee a positive result over a short horizon?", a: "The realised outcomes are random and may differ substantially from their expected average, especially with high variance or tail risk." },
          { q: "What does expected log growth capture that arithmetic expected return does not?", a: "The multiplicative effect of repeated gains and losses on compounded wealth." },
          { q: "Why can using full Kelly be dangerous when win probability is estimated imprecisely?", a: "The optimal fraction is sensitive to the estimated edge; estimation error can cause severe overbetting and drawdown." },
          { q: "A new observation changes the posterior probability of a high-value state. What should a decision-maker update?", a: "The conditional expected value and the resulting quote or action, not just repeat the initial estimate." }
        ]
      },
      {
        title: "Lesson 4. Market-making games and dynamic quoting",
        time: "4–5 hours",
        teach: [
          "A market-making question usually asks for a bid and offer on an uncertain value. First calculate the fair value, often an expected value. Then assess uncertainty, choose a spread and size, and decide how you will update after receiving information or inventory.",
          "A quote should reflect the distribution of the value, the probability of informed flow, execution costs and inventory. A narrow spread attracts more trades but may be picked off; a wide spread reduces fills. State the trade-off rather than searching for one universally correct spread.",
          "When a counterparty trades repeatedly on one side, treat it as information. A buyer lifting the offer may indicate your offer is too cheap. Update the fair value, widen or reduce size if uncertainty rises, and avoid assuming every trade is uninformed.",
          "Inventory changes risk. If you are long, you generally want to encourage selling to you less and selling to the market more. Skew the centre of your quotes and adjust size as inventory approaches its limit.",
          "A good answer is conditional. Explain your starting quote, what event would move it, how far it would move and when you would stop quoting. Include a sanity check against the value range."
        ],
        worked: [
          { q: "You are asked to make a market on the sum of three fair six-sided dice. Find fair value.", a: "Each die has expectation 3.5. By linearity, the sum has expectation 3×3.5 = 10.5." },
          { q: "You are long inventory and a buyer repeatedly lifts your offer. What are two reasonable responses?", a: "Raise the fair-value estimate if the trades are informative, and skew or widen quotes to reduce the risk of selling too cheaply while managing inventory." }
        ],
        exercises: [
          { q: "Find the expected number of heads in 100 fair coin flips.", a: "100×0.5 = 50." },
          { q: "What is the standard deviation of the number of heads in 100 fair independent coin flips?", a: "√(np(1-p)) = √25 = 5." },
          { q: "Why should a market maker reduce size when adverse selection rises?", a: "The expected loss conditional on a fill rises; smaller size limits exposure while the quote is recalibrated." },
          { q: "An informed buyer lifts your offer and the estimated fair value rises. Which quote side should move most urgently?", a: "The offer must move up to avoid continuing to sell below the updated fair value; the bid may also shift with the market centre." },
          { q: "What does the market maker do when no defensible fair-value estimate is available?", a: "Reduce size, widen substantially or refrain from quoting until the information problem is resolved." }
        ]
      },
      {
        title: "Lesson 5. Coding rounds and algorithmic explanation",
        time: "4–5 hours",
        teach: [
          "Before coding, restate the input, output and constraints. Ask whether values can be negative, duplicated, empty or very large. These details determine the correct data structure and the edge cases the solution must handle.",
          "Choose a simple correct algorithm first. Then explain its time complexity in terms of input size n and its additional memory. A hash set gives average constant-time membership under normal hashing assumptions; sorting typically costs O(n log n); scanning a list costs O(n).",
          "A correct solution needs tests, not just a successful example. Test the smallest input, largest permitted input, repeated values, sorted and reverse-sorted inputs, and cases with no valid answer.",
          "In Python, know dictionaries, sets, lists, sorting, heaps, binary search and generators. For a trading role, be comfortable manipulating numerical arrays and tabular data, but do not confuse algorithm interview preparation with building a low-latency matching engine.",
          "After the solution works, explain one optimisation and one trade-off. A sophisticated algorithm that is difficult to verify may be worse than a straightforward solution within the time and memory constraints."
        ],
        worked: [
          { q: "You need membership checks for many distinct integer keys. Which structure is appropriate?", a: "A hash set provides average O(1) membership. Worst-case behaviour depends on hashing and implementation." },
          { q: "Find two values in a list that sum to a target. Give an O(n) average-time approach.", a: "Scan once while storing previously seen values in a hash set or map. For each x, check whether target-x has already appeared; if not, insert x." }
        ],
        exercises: [
          { q: "What is the time complexity of two nested loops each running n times?", a: "O(n²)." },
          { q: "Why might a sorted array plus binary search be preferable to a hash set?", a: "When deterministic O(log n) lookup, ordering, range queries or memory layout is important; the right trade-off depends on use." },
          { q: "What should a two-sum implementation do if no pair exists?", a: "Return a clearly specified no-result value or state, rather than assuming a valid pair is always present." },
          { q: "Name three edge cases for a function that searches an array.", a: "Empty array, one element, duplicate values, target absent, target at an endpoint, or large input." },
          { q: "What does O(n log n) mean as n doubles, approximately?", a: "The work grows by slightly more than a factor of two, because 2n log(2n) is greater than 2n log n." }
        ]
      },
      {
        title: "Lesson 6. Research walkthroughs and mock interviews",
        time: "4–5 hours, then repeat weekly",
        teach: [
          "A project walkthrough should state the question, hypothesis, data, decision timestamp, baseline, method and result. Then explain the limitations. A reviewer should be able to reproduce the experiment and understand what information was available at each decision.",
          "Separate discovery from validation. It is acceptable for an experiment to fail; it is not acceptable to hide failed variants or present a tuned in-sample result as independent evidence. Report what changed after each experiment and which period remained untouched.",
          "When asked an unfamiliar question, make progress in public. Define variables, write the simplest model, check boundary cases and state uncertainty. Ask for clarification when the missing detail changes the answer materially.",
          "Use mocks to improve accuracy and communication, not to memorise scripts. After each round, log the question type, the first incorrect assumption, the calculation or code error and one corrected method. Revisit the error with a different problem after a delay.",
          "Applications are role-specific. Verify office, degree and branch eligibility, graduation year, campus route, CGPA requirements and application dates in the actual vacancy. A broad company page does not guarantee eligibility for a particular cohort."
        ],
        worked: [
          { q: "You tested 40 parameter variants and the best has a Sharpe ratio of 2.1 in-sample. How should you present it?", a: "State all 40 variants were searched, identify the winner as exploratory, and evaluate it on a chronological untouched period with realistic costs and uncertainty before making a predictive claim." },
          { q: "A reviewer asks why your simulator's P&L changes with queue assumptions. What is a strong answer?", a: "Explain that passive fills depend on queue position and cancellations. Show conservative and optimistic variants, report sensitivity and identify which assumptions the available data can validate." }
        ],
        exercises: [
          { q: "Name six sections of a reproducible research walkthrough.", a: "Question, hypothesis, data and provenance, decision timestamp, baseline and method, result, uncertainty/limitations and reproduction steps." },
          { q: "Why should a failed experiment appear in your research log?", a: "It documents the search process and prevents selective reporting and repeated dead ends." },
          { q: "What should you do when an interview problem is underspecified?", a: "State the missing assumption, ask a concise clarification if it changes the result, or solve under an explicit assumption and explain alternatives." },
          { q: "Why is a company's general internship eligibility page not enough to decide whether to apply?", a: "Specific roles can have separate office, graduation year, degree, campus and academic filters." },
          { q: "What should happen after a mock interview identifies an error?", a: "Classify the error, write the corrected method and practise a different but related problem after a delay." }
        ]
      }
    ],
    project: {
      title: "Project: a recorded mock trading interview",
      time: "Three 45–60 minute sessions",
      goal: "Demonstrate a complete answer from probability model to trading decision and project explanation.",
      tasks: [
        "Round 1: solve a timed probability and expected-value set. State sample spaces, conditioning and assumptions aloud.",
        "Round 2: quote two-sided markets on uncertain values and react to informed flow and inventory changes.",
        "Round 3: complete a Python coding task and explain time/space complexity, tests and edge cases.",
        "Present the market-making simulator: data, event sequence, fill model, fees, markouts, baseline, out-of-sample results and failure cases.",
        "Ask a peer to score correctness, clarity, assumption management, speed and response to new information.",
        "Create an error log and schedule a second mock using different questions."
      ],
      check: "The interviewer can follow the reasoning without guessing the assumptions. Answers include sanity checks, coding solutions include tests and complexity, and the project explanation distinguishes simulation from live performance."
    },
    checkpoint: {
      title: "Quant interview checkpoint",
      time: "60 minutes",
      questions: [
        { q: "A bet wins 100 with probability 0.3 and loses 40 otherwise. Find expected value.", a: "0.3×100 + 0.7×(-40) = 2." },
        { q: "A fair die is rolled twice. Given a sum of at least 10, what is the probability both are six?", a: "Six ordered outcomes satisfy the condition and one is (6,6), so 1/6." },
        { q: "What is the expected sum of three fair dice?", a: "3×3.5 = 10.5." },
        { q: "What is the standard deviation of heads in 100 fair coin flips?", a: "√(100×0.5×0.5) = 5." },
        { q: "Best bid 99.90, ask 100.10. Find mid and spread.", a: "Mid 100.00; spread 0.20." },
        { q: "A market maker is long and sees adverse selection. How should the quote respond?", a: "Move the reservation price down, reduce buying aggressiveness and/or size, make selling more attractive and obey inventory limits." },
        { q: "What is the complexity of sorting n values with a comparison sort?", a: "O(n log n) for standard efficient comparison sorts." },
        { q: "A strategy was selected from 40 trials and tested on the same period. What is the concern?", a: "Multiple-testing and selection bias; performance is optimistic and needs an untouched chronological evaluation." }
      ]
    }
  }
};
