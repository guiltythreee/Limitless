// Interview-level problems written for Limitless. Every numeric answer is
// recomputed independently in interview-problems.test.mjs.
const p = (id, topic, q, answer, shown, hint, solution, follow, followAnswer) => ({ id, topic, q, answer, shown, hint, solution, follow, followAnswer });

export const PROBLEMS = [
  p("max-two", "Expected value", "You roll two dice and are paid the larger number in dollars. What is the fair price?", 161 / 36, "161/36 ≈ 4.47",
    "Find P(max ≤ k) first.", "P(max ≤ k) = k²/36, so P(max = k) = (2k−1)/36. Summing k(2k−1)/36 for k = 1..6 gives 161/36.",
    "What if you are paid the smaller number instead? Answer without a new sum.", "max + min = sum of both dice, average 7. So min = 7 − 161/36 = 91/36 ≈ 2.53."),
  p("reroll-once", "Optimal stopping", "Roll a die. You may keep it, or reroll once and keep the second result. What is the game worth?", 4.25, "4.25",
    "What is the second roll worth on its own?", "A reroll is worth 3.5, so keep 4, 5 or 6. Value = (4+5+6)/6 + (3/6)·3.5 = 4.25.",
    "Now you may reroll twice. Worth?", "After the first roll, what remains is worth 4.25, so keep only 5 or 6: 11/6 + (4/6)·4.25 = 14/3 ≈ 4.67."),
  p("paid-reroll", "Optimal stopping", "You are paid the die face you stop on. Each reroll costs $1, with unlimited rerolls. What is the first roll worth (it is free)?", 4, "4",
    "Call the value V. A reroll is worth V − 1.", "V = average of max(face, V−1). Trying V = 4: max(face,3) gives (3+3+3+4+5+6)/6 = 4. So V = 4.",
    "Which faces do you keep?", "4, 5 and 6 strictly; 3 is a tie, because rerolling is also worth 3."),
  p("stop-cards", "Optimal stopping", "A deck has 3 red and 3 black cards. Draw one at a time: red pays +1, black −1. You may stop whenever you like. What is the game worth?", 0.85, "0.85",
    "Work backwards from states (red left, black left).", "V(r,b) = max(0, r/(r+b)·(1+V(r−1,b)) + b/(r+b)·(−1+V(r,b−1))). Filling the small table gives V(3,3) = 17/20.",
    "Why is it worth more than zero when the deck is balanced?", "Stopping is your choice: you stop while ahead, and if behind you can draw the whole deck and finish at 0."),
  p("card-sides", "Conditioning", "Three cards: red/red, red/black, black/black. One is drawn and a random side shows red. Probability the other side is red?", 2 / 3, "2/3",
    "Count sides, not cards.", "There are three red sides, equally likely to be seen. Two belong to the red/red card, so 2/3.",
    "You then see the same card's side chosen at random again. Probability it shows red?", "With 2/3 it is red/red (always red), with 1/3 red/black (half red): 2/3 + 1/6 = 5/6."),
  p("double-head", "Bayes", "A bag holds 999 fair coins and 1 double-headed coin. You pick one and toss 10 heads. Probability it is double-headed?", 1024 / 2023, "1024/2023 ≈ 0.506",
    "Compare prior × likelihood for each kind.", "Double: 1·1. Fair: 999/1024. So 1024/(1024+999).",
    "What is the chance the 11th toss is heads?", "0.506·1 + 0.494·0.5 ≈ 0.753."),
  p("aces", "Conditioning", "You are dealt 2 cards. Told that at least one is an ace, what is the probability both are aces?", 1 / 33, "1/33",
    "Count hands with at least one ace.", "Hands with two aces: 6. With exactly one: 4·48 = 192. So 6/198 = 1/33.",
    "Told instead you hold the ace of spades?", "The other card is one of 51, of which 3 are aces: 1/17. The information is more specific."),
  p("even-rolls", "Conditioning", "Roll a die until a 6 appears. Given that every roll was even, what is the expected number of rolls?", 1.5, "1.5",
    "It is not 3. Which sequences survive the condition, and how likely is each length?", "Length n needs n−1 rolls in {2,4} then a 6: (1/3)^(n−1)·(1/6). Normalised, this is geometric with success 2/3, so the mean is 3/2.",
    "Why is 3 wrong?", "Longer games are less likely to stay all even, so conditioning favours short games. It is not the same as a three-sided die."),
  p("six-sum", "Conditioning", "Two dice; at least one shows a 6. Probability the sum is at least 10?", 5 / 11, "5/11",
    "How many of the 36 outcomes contain a 6?", "11 outcomes contain a 6. Sum ≥ 10: (4,6),(6,4),(5,6),(6,5),(6,6). So 5/11.",
    "What if you saw one particular die show 6?", "The other die must be 4, 5 or 6: 1/2."),
  p("monty-random", "Conditioning", "Three doors, one prize. You pick one. A host who does NOT know where the prize is opens another door and it happens to be empty. Probability that switching wins?", 0.5, "1/2",
    "The host could have revealed the prize.", "Given an empty door by chance, the two remaining doors are equally likely.",
    "And if the host knows and always opens an empty door?", "2/3. The host's knowledge changes what the opened door tells you."),
  p("hh", "Recursion", "Expected number of fair-coin tosses until two heads in a row?", 6, "6",
    "Set up states: no progress, one head.", "A = 1 + A/2 + B/2 and B = 1 + A/2. Solving, A = 6.",
    "Until heads followed by tails?", "4: wait 2 for a head, then 2 for a tail. A head after a head does not lose progress."),
  p("hhh", "Recursion", "Expected number of tosses until three heads in a row?", 14, "14",
    "Extend the states, or find the pattern from 1 and 2 heads.", "For n heads in a row the answer is 2^(n+1) − 2, so 14.",
    "Five heads in a row?", "62."),
  p("hh-th", "Recursion", "A fair coin is tossed until HH or TH appears. Probability HH appears first?", 0.25, "1/4",
    "What happens once any tail appears?", "HH wins only if the first two tosses are both heads. After any tail, the first following head completes TH. So 1/4.",
    "Would you pay even money to bet on HH?", "No. It wins only a quarter of the time."),
  p("ruin", "Random walks", "You have $3 and bet $1 on fair coin flips until you reach $10 or $0. Probability of reaching $10?", 0.3, "0.3",
    "Your expected money never changes.", "Fair game: 10·P = 3, so P = 0.3.",
    "Expected number of flips?", "3 × (10 − 3) = 21."),
  p("ruin-biased", "Random walks", "You have $2 and win each $1 bet with probability 0.6. Probability of reaching $4 before $0?", 9 / 13, "9/13 ≈ 0.692",
    "Use r = q/p.", "P = (1 − r²)/(1 − r⁴) with r = 2/3, which is 1/(1 + r²) = 9/13.",
    "Would betting all $2 at once be better for reaching $4?", "All-in wins 0.6, lower than 0.692. With an edge, small bets help."),
  p("coupon", "Expected value", "How many die rolls, on average, to see all six faces?", 14.7, "14.7",
    "Wait for each new face in turn.", "6/6 + 6/5 + 6/4 + 6/3 + 6/2 + 6/1 = 14.7.",
    "Expected number of distinct faces in 6 rolls?", "6·(1 − (5/6)^6) ≈ 3.99."),
  p("first-ace", "Expected value", "Turn cards from a shuffled deck. Expected position of the first ace?", 10.6, "53/5 = 10.6",
    "The four aces split the other 48 cards into five gaps.", "Each gap averages 48/5 = 9.6, so the first ace is at 10.6.",
    "Expected position of the last ace?", "53 − 10.6 = 42.4, by symmetry."),
  p("second-ace", "Symmetry", "Probability the second card of a shuffled deck is an ace?", 1 / 13, "1/13",
    "Does the first card matter if you never see it?", "Every position is equally likely to hold any card: 4/52.",
    "Given the first card is not an ace?", "4/51."),
  p("airplane", "Symmetry", "100 passengers board in order. The first sits at random; each later one takes their own seat if free, else a random one. Probability the last gets their own seat?", 0.5, "1/2",
    "Which two seats can the last passenger end up in?", "Only seat 1 or seat 100 can remain, and every random choice treats them identically.",
    "Probability the second passenger gets their own seat?", "1 − 1/100 = 0.99."),
  p("ants", "Symmetry", "Three ants sit on the corners of a triangle. Each walks to a random neighbour. Probability no two collide?", 0.25, "1/4",
    "They avoid each other only if all turn the same way.", "2 of the 8 direction choices: all clockwise or all anticlockwise.",
    "On a square with four ants?", "2/16 = 1/8."),
  p("triangle", "Geometry", "Break a stick at two uniformly random points. Probability the three pieces form a triangle?", 0.25, "1/4",
    "A triangle needs every piece shorter than half.", "In the unit square of break points, the allowed region has area 1/4.",
    "If you break once, then break the longer piece at random?", "2 ln 2 − 1 ≈ 0.386."),
  p("max-uniform", "Order statistics", "Expected largest of three independent uniform numbers on [0,1]?", 0.75, "3/4",
    "Three points split the interval into four equal parts on average.", "E[max of n] = n/(n+1) = 3/4.",
    "Expected middle value?", "1/2."),
  p("gap", "Order statistics", "Two uniform numbers on [0,1]. Expected distance between them?", 1 / 3, "1/3",
    "Two points make three gaps.", "By symmetry each gap averages 1/3.",
    "Probability they differ by more than 1/2?", "(1/2)² = 1/4."),
  p("kelly", "Bet sizing", "An even-money bet wins with probability 0.6. What fraction of your bankroll maximises long-run growth?", 0.2, "0.2",
    "Maximise p·ln(1+f) + q·ln(1−f).", "f = p − q = 0.2.",
    "What happens if you always bet 40%?", "Growth is about zero or slightly negative, despite a positive edge. Overbetting is costly."),
  p("product", "Market making", "Make a market on the product of two dice. What is the fair value in the middle of your quote?", 12.25, "12.25",
    "Are the dice independent?", "E[XY] = E[X]·E[Y] = 3.5² = 12.25.",
    "You learn the first die is 5. New fair value?", "5 × 3.5 = 17.5."),
  p("three-dice", "Market making", "Three hidden dice; you quote on their sum. One is revealed as a 6. New fair value?", 13, "13",
    "Only the hidden dice are uncertain.", "6 + 2 × 3.5 = 13.",
    "Should your spread be wider or narrower now?", "Narrower: two dice carry less uncertainty than three."),
  p("informed-ask", "Adverse selection", "An asset is worth 0 or 100, equally likely. 20% of buyers know the value and buy only if it is 100; the rest buy half the time. What ask makes you break even on a sale?", 60, "60",
    "Ask = expected value given that someone bought.", "P(buy|100) = 0.2 + 0.8·0.5 = 0.6 and P(buy|0) = 0.4. P(100|buy) = 0.6, so ask 60.",
    "What is the matching bid?", "40, by symmetry. The spread exists only because of informed traders."),
  p("second-buy", "Adverse selection", "Same market: 0 or 100, 20% informed. You sold once at 60 and a second, independent buyer arrives. What break-even ask now?", 900 / 13, "900/13 ≈ 69.2",
    "Your new prior is 0.6.", "0.6·0.6 / (0.6·0.6 + 0.4·0.4) = 9/13, so 69.2.",
    "A seller arrives after that first buy instead. Where is fair value?", "The buy and sell cancel: back to 50."),
  p("winners-curse", "Adverse selection", "A company is worth V, uniform on 0–100, known only to the seller. It is worth 1.5V to you. The seller accepts any bid of at least V. What should you bid?", 0, "0",
    "What is V on average when your bid is accepted?", "If accepted at b, V averages b/2, worth 0.75b to you: you lose on average at any positive bid.",
    "At what multiple would bidding become profitable?", "Above 2V."),
  p("spread-die", "Market making", "What is the standard deviation of one die roll (to help set your spread)?", Math.sqrt(35 / 12), "√(35/12) ≈ 1.71",
    "Variance = E[X²] − E[X]².", "91/6 − 49/4 = 35/12, square root ≈ 1.71.",
    "Standard deviation of the sum of 4 dice?", "Variances add: 2 × 1.71 ≈ 3.42."),
];

// Accepts "0.25", "1/4", "25%".
export function parseAnswer(text) {
  const clean = String(text).trim().replace(/[$,\s]/g, "");
  const match = clean.match(/^(-?\d*\.?\d+)(?:\/(\d*\.?\d+))?(%?)$/);
  if (!match) return null;
  const value = Number(match[1]) / (match[2] === undefined ? 1 : Number(match[2])) / (match[3] ? 100 : 1);
  return Number.isFinite(value) ? value : null;
}
export const isCorrect = (problem, value) => value !== null && Math.abs(value - problem.answer) <= Math.max(0.005, Math.abs(problem.answer) * 0.005);

// Five mixed problems: missed ones first, then unseen, then solved. One per topic where possible.
export function pickSet(results, random = Math.random, size = 5) {
  const rank = (problem) => ({ missed: 0, solved: 2 })[results[problem.id]] ?? 1;
  const ordered = PROBLEMS.map((problem) => [rank(problem), random(), problem]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((entry) => entry[2]);
  const chosen = [], topics = new Set();
  for (const problem of ordered) if (chosen.length < size && !topics.has(problem.topic)) { chosen.push(problem); topics.add(problem.topic); }
  for (const problem of ordered) if (chosen.length < size && !chosen.includes(problem)) chosen.push(problem);
  return chosen;
}
