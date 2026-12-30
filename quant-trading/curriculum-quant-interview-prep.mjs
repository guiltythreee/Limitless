// Quant trading interview practice: reasoning, quoting, coding and research communication.
export const QUANT_CURRICULUM_INTERVIEW_PREP = {
  "quant-interview-prep": {
    "title": "Quantitative trading interview preparation",
    "level": "Built on probability, Python and market-making foundations",
    "hours": "About 24–30 hours across 7 lessons, repeated mock rounds and a checkpoint",
    "intro": "Trading interviews test how you structure unfamiliar problems, reason under uncertainty, calculate accurately and communicate decisions. This course gives a repeatable method: define the model, state assumptions, calculate, sanity-check and explain. Use the canonical Probability course for deeper theory and the Competitive Programming workspace for sustained coding practice.",
    "outcomes": [
      "Use a consistent method for mental arithmetic and numerical estimation.",
      "Solve conditional-probability and counting problems by defining a sample space.",
      "Compare risky decisions with expected value and risk-aware sizing.",
      "Quote two-sided markets and update prices after information or inventory changes.",
      "Explain algorithmic complexity and write tested Python solutions.",
      "Present a research project with honest assumptions, uncertainty and failure cases."
    ],
    "lessons": [
      {
        "title": "Lesson 1. How to answer a question",
        "time": "1–2 hours",
        "teach": [
          "Start with what an interviewer wants. A bare number, such as \"one sixth\", shows them nothing: you might have guessed it. They want to hear how you got there, so that they can see whether you would get the next, harder question right too. So every answer has the same five steps. We will walk through them on one small question: you roll two dice. What is the chance that they add up to 7?",
          "Step 1, say the question back and say what you are assuming. \"Two ordinary six-sided dice, both fair, and I want the chance that the two numbers total 7.\" This takes five seconds. It catches a misheard question before you spend minutes on it, and it tells the interviewer which world you are solving in.",
          "Step 2, say everything that can happen. The first die has 6 results. For each of them the second die has 6 results. That is 6 × 6 = 36 pairs, and because the dice are fair, all 36 are equally likely. Think of (2, 5) and (5, 2) as different pairs: they come from different dice. If the things you list are not equally likely, you cannot simply count them.",
          "Step 3, pick out what you want: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). That is 6 pairs. Step 4, work it out: 6 wanted out of 36 possible is 6/36 = 1/6. Step 5, check it: a chance must lie between 0 and 1, and 7 is the most common total of two dice, so about 17% is believable.",
          "Then say why it matters, if there is money in the question: \"So if someone pays me 5 for every 1 I stake when the total is 7, that is exactly fair.\" When you get stuck on a bigger question, shrink it. Use 2 coins instead of 100, solve that, look for the pattern, then grow it back. Say what you are doing while you do it. A silent minute tells the interviewer nothing."
        ],
        "worked": [
          {
            "q": "You toss a fair coin 3 times. What is the chance of at least one head? Answer in the five steps.",
            "a": "Say it back: three fair tosses, chance that one or more is a head. Everything: 2 × 2 × 2 = 8 equally likely strings. Wanted: all except TTT, so 7. Work: 7/8. Check: more tosses should push this towards 1, and 7/8 is close to 1."
          },
          {
            "q": "A price of 250 rises by 1.2%. What is the new price?",
            "a": "Say it back: 1.2% of the current 250, added on. 1% of 250 is 2.5 and 0.2% is 0.5, so the rise is 3. New price 253. Check: 1% would give 252.5, and 253 is a little more."
          }
        ],
        "exercises": [
          {
            "q": "Two dice. What is the chance the total is 2? Say all the steps.",
            "a": "36 equally likely pairs. Only (1,1) is wanted. 1/36. Check: it is the rarest total, so it should be small."
          },
          {
            "q": "Two dice. What is the chance of a double?",
            "a": "36 pairs, 6 doubles, 6/36 = 1/6."
          },
          {
            "q": "Your calculation gives a probability of 1.4. What do you do?",
            "a": "Say out loud that it cannot be right, then recheck what you counted. Something has been counted twice or the total is too small."
          },
          {
            "q": "A question does not say whether the coin is fair. What do you say?",
            "a": "State your assumption: \"I will take it as fair; if the chance of heads is p, I would replace 1/2 by p.\""
          },
          {
            "q": "Explain why listing the 11 totals 2 to 12 does not let you say the chance of 7 is 1/11.",
            "a": "The totals are not equally likely. 7 happens in 6 of the 36 pairs, 2 in only 1. Count equally likely things, then group them."
          }
        ]
      },
      {
        "title": "Lesson 2. Counting and conditional probability",
        "time": "4–5 hours",
        "teach": [
          "Probability with equally likely results is just two counts: (number of results you want) ÷ (number of results possible). So the real skill is counting without listing everything. The first tool: if one choice has 3 options and a second has 4 options, together they have 3 × 4 = 12. Draw it once and you will see why: each of the 3 branches splits into 4.",
          "Now choose 2 people from 5. If it matters who is picked first, say captain then vice-captain, there are 5 × 4 = 20 ways. If you only care which two people you end up with, then each pair was counted twice (A then B, and B then A), so there are 20 ÷ 2 = 10. The first count is called a permutation and the second a combination. Always ask: would swapping two picks give me something new?",
          "Conditional probability means: you have been told something, so throw away every result that contradicts it, and count again among what is left. Two dice, told the total is at least 10. What is left is (4,6), (5,5), (6,4), (5,6), (6,5), (6,6): 6 results, not 36. The chance of double six is now 1 out of 6. Written as a formula this is P(A given B) = P(A and B) ÷ P(B).",
          "Two events are independent when being told about one does not change the chance of the other. A first coin showing heads says nothing about a second coin. Do not mix this up with \"cannot both happen\". If one die shows 1, it certainly does not show 6, so learning one changes the other completely.",
          "Sometimes you know the chance of the clue given the cause, and want the chance of the cause given the clue. Use real people instead of formulas. Out of 1000 people, 1% are sick: 10. The test catches 90% of them: 9 positives. It also wrongly flags 5% of the 990 healthy: about 50. So of roughly 59 positives, only 9 are sick, about 15%. This turning-round is Bayes' theorem."
        ],
        "worked": [
          {
            "q": "A fair die is rolled twice. Given the total is at least 10, find the chance both are six.",
            "a": "Keep only the results with total at least 10: (4,6), (5,5), (6,4), (5,6), (6,5), (6,6). One of these six is (6,6), so 1/6."
          },
          {
            "q": "1% of people have a disease. A test catches 90% of the sick and wrongly flags 5% of the healthy. You test positive. What is the chance you are sick?",
            "a": "Take 1000 people. 10 sick give 9 positives. 990 healthy give 49.5 positives. 9 ÷ (9 + 49.5) ≈ 0.154, about 15%."
          }
        ],
        "exercises": [
          {
            "q": "How many results are there when you roll two dice?",
            "a": "6 × 6 = 36."
          },
          {
            "q": "How many ways can you choose 2 people from 5 when order does not matter?",
            "a": "5 × 4 ÷ 2 = 10."
          },
          {
            "q": "P(A and B) = 0.2 and P(B) = 0.5. Find P(A given B).",
            "a": "0.2 ÷ 0.5 = 0.4."
          },
          {
            "q": "A family has two children and at least one is a girl. What is the chance both are girls?",
            "a": "Equally likely: GG, GB, BG, BB. Remove BB. Of the three left, one is GG: 1/3."
          },
          {
            "q": "A bag has one fair coin and one two-headed coin. You pick one, toss it, and see heads. What is the chance it is the two-headed one?",
            "a": "Count faces that show heads: the two-headed coin has 2, the fair coin has 1. All are equally likely, so 2/3."
          }
        ]
      },
      {
        "title": "Lesson 3. Expected value, when to stop, and bet size",
        "time": "4–5 hours",
        "teach": [
          "Imagine playing a game many thousands of times and writing down what you win each time. The average of that long list is the expected value. To get it without playing: multiply each possible win by its chance and add. One die, paid the number shown: (1+2+3+4+5+6) ÷ 6 = 3.5. You can never roll 3.5; it is an average, and also the most you should pay to play if you only care about the average.",
          "Now you may roll, look, and either keep the number or throw it away and roll once more. Work backwards from the last roll. The second roll is worth 3.5. So on the first roll, keep anything above 3.5 (4, 5, 6) and reroll the rest. Half the time you keep a 4, 5 or 6, which averages 5; half the time you get 3.5. Value: 0.5 × 5 + 0.5 × 3.5 = 4.25.",
          "With three rolls, use the same idea. After the first roll you still hold a two-roll game, worth 4.25. So keep only 5 or 6, which happens 2 times in 6 and averages 5.5. Otherwise carry on. Value: (2/6) × 5.5 + (4/6) × 4.25 ≈ 4.67. The rule for every stopping question is the same: keep what you have if it beats the value of carrying on.",
          "The average is not the whole story. Winning 1 for sure and a coin flip between winning 1001 and losing 999 both average 1, but the second can ruin you. Say both things in an interview: what you expect to make, and how badly it can go.",
          "When you bet again and again with your own money, a loss shrinks what you can bet next. Betting everything on a good coin eventually loses all of it. The Kelly rule gives the fraction that grows money fastest: for an even-money bet won with chance p, bet p − (1 − p). With p = 0.6 that is 20%. People often bet half of that, because they are not sure p is really 0.6."
        ],
        "worked": [
          {
            "q": "A bet wins 100 with chance 0.3 and loses 40 otherwise. Find the expected profit.",
            "a": "0.3 × 100 + 0.7 × (−40) = 30 − 28 = 2."
          },
          {
            "q": "You may roll a die up to twice and are paid the number you keep. What do you do and what is the game worth?",
            "a": "Keep 4, 5 or 6 on the first roll, otherwise reroll. Worth 0.5 × 5 + 0.5 × 3.5 = 4.25."
          }
        ],
        "exercises": [
          {
            "q": "A bet wins 20 with chance 0.4 and loses 10 otherwise. Expected profit?",
            "a": "0.4 × 20 − 0.6 × 10 = 2."
          },
          {
            "q": "A fair coin pays +1 for heads and −1 for tails. Expected profit over 10 tosses?",
            "a": "Each toss averages 0, so 10 tosses average 0."
          },
          {
            "q": "You may roll a die up to three times. Which first rolls do you keep?",
            "a": "Only 5 and 6, because carrying on is worth 4.25."
          },
          {
            "q": "Why can a bet with positive expected value still be a bad bet at full size?",
            "a": "One loss at full size removes the money you would need for later wins."
          },
          {
            "q": "An even-money bet is won with chance 0.55. What fraction does Kelly bet?",
            "a": "0.55 − 0.45 = 0.10, so 10%."
          }
        ]
      },
      {
        "title": "Lesson 4. Market-making games and dynamic quoting",
        "time": "4–5 hours",
        "teach": [
          "A market-making question usually asks for a bid and offer on an uncertain value. First calculate the fair value, often an expected value. Then assess uncertainty, choose a spread and size, and decide how you will update after receiving information or inventory.",
          "A quote should reflect the distribution of the value, the probability of informed flow, execution costs and inventory. A narrow spread attracts more trades but may be picked off; a wide spread reduces fills. State the trade-off rather than searching for one universally correct spread.",
          "When a counterparty trades repeatedly on one side, treat it as information. A buyer lifting the offer may indicate your offer is too cheap. Update the fair value, widen or reduce size if uncertainty rises, and avoid assuming every trade is uninformed.",
          "Inventory changes risk. If you are long, you generally want to encourage selling to you less and selling to the market more. Skew the centre of your quotes and adjust size as inventory approaches its limit.",
          "A good answer is conditional. Explain your starting quote, what event would move it, how far it would move and when you would stop quoting. Include a sanity check against the value range."
        ],
        "worked": [
          {
            "q": "You are asked to make a market on the sum of three fair six-sided dice. Find fair value.",
            "a": "Each die has expectation 3.5. By linearity, the sum has expectation 3×3.5 = 10.5."
          },
          {
            "q": "You are long inventory and a buyer repeatedly lifts your offer. What are two reasonable responses?",
            "a": "Raise the fair-value estimate if the trades are informative, and skew or widen quotes to reduce the risk of selling too cheaply while managing inventory."
          }
        ],
        "exercises": [
          {
            "q": "Find the expected number of heads in 100 fair coin flips.",
            "a": "100×0.5 = 50."
          },
          {
            "q": "What is the standard deviation of the number of heads in 100 fair independent coin flips?",
            "a": "√(np(1-p)) = √25 = 5."
          },
          {
            "q": "Why should a market maker reduce size when adverse selection rises?",
            "a": "The expected loss conditional on a fill rises; smaller size limits exposure while the quote is recalibrated."
          },
          {
            "q": "An informed buyer lifts your offer and the estimated fair value rises. Which quote side should move most urgently?",
            "a": "The offer must move up to avoid continuing to sell below the updated fair value; the bid may also shift with the market centre."
          },
          {
            "q": "What does the market maker do when no defensible fair-value estimate is available?",
            "a": "Reduce size, widen substantially or refrain from quoting until the information problem is resolved."
          }
        ]
      },
      {
        "title": "Lesson 5. Coding rounds and algorithmic explanation",
        "time": "4–5 hours",
        "teach": [
          "Before coding, restate the input, output and constraints. Ask whether values can be negative, duplicated, empty or very large. These details determine the correct data structure and the edge cases the solution must handle.",
          "Choose a simple correct algorithm first. Then explain its time complexity in terms of input size n and its additional memory. A hash set gives average constant-time membership under normal hashing assumptions; sorting typically costs O(n log n); scanning a list costs O(n).",
          "A correct solution needs tests, not just a successful example. Test the smallest input, largest permitted input, repeated values, sorted and reverse-sorted inputs, and cases with no valid answer.",
          "In Python, know dictionaries, sets, lists, sorting, heaps, binary search and generators. For a trading role, be comfortable manipulating numerical arrays and tabular data, but do not confuse algorithm interview preparation with building a low-latency matching engine.",
          "After the solution works, explain one optimisation and one trade-off. A sophisticated algorithm that is difficult to verify may be worse than a straightforward solution within the time and memory constraints."
        ],
        "worked": [
          {
            "q": "You need membership checks for many distinct integer keys. Which structure is appropriate?",
            "a": "A hash set provides average O(1) membership. Worst-case behaviour depends on hashing and implementation."
          },
          {
            "q": "Find two values in a list that sum to a target. Give an O(n) average-time approach.",
            "a": "Scan once while storing previously seen values in a hash set or map. For each x, check whether target-x has already appeared; if not, insert x."
          }
        ],
        "exercises": [
          {
            "q": "What is the time complexity of two nested loops each running n times?",
            "a": "O(n²)."
          },
          {
            "q": "Why might a sorted array plus binary search be preferable to a hash set?",
            "a": "When deterministic O(log n) lookup, ordering, range queries or memory layout is important; the right trade-off depends on use."
          },
          {
            "q": "What should a two-sum implementation do if no pair exists?",
            "a": "Return a clearly specified no-result value or state, rather than assuming a valid pair is always present."
          },
          {
            "q": "Name three edge cases for a function that searches an array.",
            "a": "Empty array, one element, duplicate values, target absent, target at an endpoint, or large input."
          },
          {
            "q": "What does O(n log n) mean as n doubles, approximately?",
            "a": "The work grows by slightly more than a factor of two, because 2n log(2n) is greater than 2n log n."
          }
        ]
      },
      {
        "title": "Lesson 6. Research walkthroughs and mock interviews",
        "time": "4–5 hours, then repeat weekly",
        "teach": [
          "A project walkthrough should state the question, hypothesis, data, decision timestamp, baseline, method and result. Then explain the limitations. A reviewer should be able to reproduce the experiment and understand what information was available at each decision.",
          "Separate discovery from validation. It is acceptable for an experiment to fail; it is not acceptable to hide failed variants or present a tuned in-sample result as independent evidence. Report what changed after each experiment and which period remained untouched.",
          "When asked an unfamiliar question, make progress in public. Define variables, write the simplest model, check boundary cases and state uncertainty. Ask for clarification when the missing detail changes the answer materially.",
          "Use mocks to improve accuracy and communication, not to memorise scripts. After each round, log the question type, the first incorrect assumption, the calculation or code error and one corrected method. Revisit the error with a different problem after a delay.",
          "Applications are role-specific. Verify office, degree and branch eligibility, graduation year, campus route, CGPA requirements and application dates in the actual vacancy. A broad company page does not guarantee eligibility for a particular cohort."
        ],
        "worked": [
          {
            "q": "You tested 40 parameter variants and the best has a Sharpe ratio of 2.1 in-sample. How should you present it?",
            "a": "State all 40 variants were searched, identify the winner as exploratory, and evaluate it on a chronological untouched period with realistic costs and uncertainty before making a predictive claim."
          },
          {
            "q": "A reviewer asks why your simulator's P&L changes with queue assumptions. What is a strong answer?",
            "a": "Explain that passive fills depend on queue position and cancellations. Show conservative and optimistic variants, report sensitivity and identify which assumptions the available data can validate."
          }
        ],
        "exercises": [
          {
            "q": "Name six sections of a reproducible research walkthrough.",
            "a": "Question, hypothesis, data and provenance, decision timestamp, baseline and method, result, uncertainty/limitations and reproduction steps."
          },
          {
            "q": "Why should a failed experiment appear in your research log?",
            "a": "It documents the search process and prevents selective reporting and repeated dead ends."
          },
          {
            "q": "What should you do when an interview problem is underspecified?",
            "a": "State the missing assumption, ask a concise clarification if it changes the result, or solve under an explicit assumption and explain alternatives."
          },
          {
            "q": "Why is a company's general internship eligibility page not enough to decide whether to apply?",
            "a": "Specific roles can have separate office, graduation year, degree, campus and academic filters."
          },
          {
            "q": "What should happen after a mock interview identifies an error?",
            "a": "Classify the error, write the corrected method and practise a different but related problem after a delay."
          }
        ]
      },
      {
        "title": "Lesson 7. Symmetry",
        "time": "2–3 hours",
        "teach": [
          "Some questions look long and are one line. The reason is symmetry: two things that are built the same way must have the same chance. A shuffled deck has 4 aces among 52 cards. What is the chance the 10th card is an ace? No card position is special, so it is the same as for the 1st card: 4/52 = 1/13. You do not need to think about the nine cards before it.",
          "Second use: swap the names. In a shuffled deck, does the ace of spades come before the ace of hearts? Take any order where it does and swap those two cards: now it does not. The swap pairs every \"yes\" with exactly one \"no\", so the chance is 1/2. With three particular cards, all 3 × 2 × 1 = 6 orders are equally likely.",
          "Third use: equal gaps. Shuffle the deck and look for the first ace. The 4 aces cut the other 48 cards into 5 groups: before the first ace, three in between, after the last. No group is favoured, so each holds 48/5 = 9.6 cards on average. The first ace therefore sits at position 10.6 on average. The same idea says n random points on a line from 0 to 1 leave gaps of average 1/(n + 1).",
          "How to use it: before calculating, ask what would change if you renamed the players, reversed the order or mirrored the picture. If nothing changes, the chances are equal. Then check that the things you call symmetric really are. A loaded die, or a player who moves first and can win immediately, breaks the symmetry."
        ],
        "worked": [
          {
            "q": "You and a friend each roll a die. What is the chance yours is higher?",
            "a": "Higher and lower are equal by swapping names. A tie has chance 1/6. So each of the others is (1 − 1/6) ÷ 2 = 5/12."
          },
          {
            "q": "You toss 11 fair coins and your friend tosses 10. What is the chance you get more heads?",
            "a": "Compare the first 10 each, then your extra coin. Either you are ahead, level or behind, with ahead and behind equally likely. If level, the extra coin wins half the time. Total is exactly 1/2."
          }
        ],
        "exercises": [
          {
            "q": "What is the chance the last card of a shuffled deck is a heart?",
            "a": "No position is special: 13/52 = 1/4."
          },
          {
            "q": "Three runners finish in a random order. Chance A beats B and B beats C?",
            "a": "One of 6 equally likely orders: 1/6."
          },
          {
            "q": "4 random points on a line from 0 to 1. Average position of the smallest?",
            "a": "4 points make 5 equal gaps on average, so 1/5."
          },
          {
            "q": "Two players draw one card each from the same deck. Chance the second card is higher in rank than the first?",
            "a": "A tie in rank has chance 3/51. The rest splits evenly: (1 − 3/51) ÷ 2 = 8/17."
          },
          {
            "q": "100 people stand in a random line. Chance Asha is somewhere ahead of Ravi?",
            "a": "Swapping their places pairs every yes with a no: 1/2."
          }
        ]
      }
    ],
    "project": {
      "title": "Project: a recorded mock trading interview",
      "time": "Three 45–60 minute sessions",
      "goal": "Demonstrate a complete answer from probability model to trading decision and project explanation.",
      "tasks": [
        "Round 1: solve a timed probability and expected-value set. State sample spaces, conditioning and assumptions aloud.",
        "Round 2: quote two-sided markets on uncertain values and react to informed flow and inventory changes.",
        "Round 3: complete a Python coding task and explain time/space complexity, tests and edge cases.",
        "Present the market-making simulator: data, event sequence, fill model, fees, markouts, baseline, out-of-sample results and failure cases.",
        "Ask a peer to score correctness, clarity, assumption management, speed and response to new information.",
        "Create an error log and schedule a second mock using different questions."
      ],
      "check": "The interviewer can follow the reasoning without guessing the assumptions. Answers include sanity checks, coding solutions include tests and complexity, and the project explanation distinguishes simulation from live performance."
    },
    "checkpoint": {
      "title": "Quant interview checkpoint",
      "time": "60 minutes",
      "questions": [
        {
          "q": "A bet wins 100 with probability 0.3 and loses 40 otherwise. Find expected value.",
          "a": "0.3×100 + 0.7×(-40) = 2."
        },
        {
          "q": "A fair die is rolled twice. Given a sum of at least 10, what is the probability both are six?",
          "a": "Six ordered outcomes satisfy the condition and one is (6,6), so 1/6."
        },
        {
          "q": "What is the expected sum of three fair dice?",
          "a": "3×3.5 = 10.5."
        },
        {
          "q": "What is the standard deviation of heads in 100 fair coin flips?",
          "a": "√(100×0.5×0.5) = 5."
        },
        {
          "q": "Best bid 99.90, ask 100.10. Find mid and spread.",
          "a": "Mid 100.00; spread 0.20."
        },
        {
          "q": "A market maker is long and sees adverse selection. How should the quote respond?",
          "a": "Move the reservation price down, reduce buying aggressiveness and/or size, make selling more attractive and obey inventory limits."
        },
        {
          "q": "What is the complexity of sorting n values with a comparison sort?",
          "a": "O(n log n) for standard efficient comparison sorts."
        },
        {
          "q": "A strategy was selected from 40 trials and tested on the same period. What is the concern?",
          "a": "Multiple-testing and selection bias; performance is optimistic and needs an untouched chronological evaluation."
        }
      ]
    }
  }
};
