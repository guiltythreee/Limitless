import type { Example, Formula } from "./types";

// Trial topic written to docs/QUANT_AUTHORING_RULEBOOK.md: expected value only, not variance.
export const expectedValueBody: string[] = [
  "Opening problem. Toss a fair coin until you see two heads in a row. How many tosses do you expect to need? Try it before reading on. Listing every possible sequence never ends, so a better tool is needed.",
  "Definition. A random variable X is a number decided by the outcome of an experiment. If X takes the values x with probability P(X=x), its expected value is E[X]=Σ x P(X=x). Here X takes countably many values, and we require the sum Σ |x| P(X=x) to be finite. E[X] is the long-run average over many independent repetitions; it need not be a value X can take.",
  "Theorem (linearity). For random variables X and Y with finite expectations, E[X+Y]=E[X]+E[Y], and E[aX+c]=aE[X]+c.",
  "Proof. Write the expectation as a sum over outcomes: E[X]=Σ X(ω)P(ω), because grouping the outcomes with X(ω)=x gives x P(X=x). Then E[X+Y]=Σ (X(ω)+Y(ω))P(ω)=Σ X(ω)P(ω)+Σ Y(ω)P(ω)=E[X]+E[Y]. The same step with aX(ω)+c gives the second rule, since Σ P(ω)=1. The sums may be split because |X(ω)+Y(ω)| ≤ |X(ω)|+|Y(ω)|, so all of them converge absolutely. Independence was never used.",
  "Intuition. An indicator is 1 if an event A happens and 0 if not, so its expected value is 1·P(A)+0·(1−P(A))=P(A). To find the expected size of a count, write the count as a sum of indicators and add their probabilities.",
  "Theorem (conditioning on cases). If the events B₁, …, Bₙ are disjoint, cover every outcome and each has P(Bᵢ)>0, then E[X]=Σᵢ E[X|Bᵢ]P(Bᵢ), where E[X|Bᵢ]=Σ x P(X=x|Bᵢ).",
  "Proof. By the law of total probability, P(X=x)=Σᵢ P(X=x|Bᵢ)P(Bᵢ). Multiply by x, add over x, and exchange the two sums, which is allowed because they converge absolutely.",
  "Working rule. For waiting problems, name the states that remember what matters, let e be the expected number of further steps from each state, and write one equation per state: e = 1 + Σ P(next state)·e(next state). The finished state has e=0.",
  "Theorem (waiting for a success). If independent trials each succeed with probability p>0, the expected number of trials up to the first success is 1/p.",
  "Proof. Let m be that number. One trial is always used, and with probability 1−p we start again, so m = 1 + (1−p)m. Hence m = 1/p. The expectation is finite because the chance of k failures in a row is (1−p)ᵏ.",
  "Intuition. The equations assume the expected waits are finite. This holds when, from every state, the next m steps finish with probability at least q>0: the chance of still waiting after km steps is at most (1−q)ᵏ, which falls geometrically.",
  "Intuition. In a shuffled deck every ordering is equally likely. So, given the cards already seen, each remaining card is equally likely to be in any remaining position, including the next one.",
  "The method of states fails if a state forgets something that changes the future. Suppose for the opening problem you use one state and say each pair of tosses succeeds with probability 1/4, so the wait is 4 pairs or 8 tosses. This only checks tosses 1–2, 3–4, and so on. It misses HH at tosses 2–3, so it overstates the wait.",
  "Proof. Solving the opening problem. Let a be the expected further tosses from the start and b the expected further tosses after one head. From the start: a = 1 + (1/2)b + (1/2)a. After one head: b = 1 + (1/2)·0 + (1/2)a. The first gives a = 2 + b. Substituting b = 1 + a/2 gives a = 3 + a/2, so a = 6.",
];

export const expectedValueFormulas: Formula[] = [
  { label: "Conditioning on cases", text: "E[X] = Σᵢ E[X|Bᵢ] P(Bᵢ)" },
];

export const expectedValueWorked: Example[] = [
  { title: "Worked (warm-up): a fair price", level: "warm-up", problem: "You are paid the face value of one fair die roll. What is a fair price to play?", steps: [
    "A fair price is one that makes the expected profit zero, so it equals the expected payment.",
    "E[X] = (1+2+3+4+5+6)·(1/6) = 21/6 = 3.5.",
    "Check: the average of equally spaced values is their midpoint, 3.5.",
  ] },
  { title: "Worked (interview): one optional reroll", level: "interview", problem: "Roll a fair die. You may keep the value, or discard it and roll once more, keeping the second value. What is the game worth if you play well?", steps: [
    "Work backwards. The second roll is worth 3.5, so keep the first value only if it beats 3.5: keep 4, 5 or 6.",
    "You reroll with probability 1/2. If you keep, the value averages 5.",
    "By conditioning on cases, value = (1/2)·5 + (1/2)·3.5 = 4.25.",
    "Check: 4.25 lies above 3.5, as an extra choice cannot hurt.",
  ] },
  { title: "Worked (hard): joining loose ends", level: "hard", problem: "A bowl holds 100 strings. Repeatedly pick two loose ends at random and tie them, until no loose ends remain. What is the expected number of loops?", steps: [
    "First attempt: list every way to pair 200 ends and count loops in each. There are 199·197·…·3·1 pairings, so this is hopeless.",
    "What suggests a better idea: we want the expected value of a count, and a loop can only be created at the moment of a tie. So give each tie an indicator.",
    "With k strings left there are 2k loose ends. Pick up one end. Of the other 2k−1 ends, exactly one belongs to the same string, so this tie closes a loop with probability 1/(2k−1).",
    "Either way, one tie leaves k−1 strings or chains. By linearity the answer is 1 + 1/3 + 1/5 + … + 1/199, about 3.28.",
    "Check with 1 string: one tie, one loop, and the formula gives 1.",
  ] },
];

const p = (title: string, level: NonNullable<Example["level"]>, problem: string, hints: string[], answer: string, steps: string[], mistake: string): Example =>
  ({ title, level, problem, hints, answer, steps, mistake });

export const expectedValueProblems: Example[] = [
  p("EV-01 · Paying to play", "warm-up", "You pay 4 coins, roll a fair die once and receive as many coins as the face shows. What is your expected profit?",
    ["Profit is a random variable.", "Profit = face − 4.", "Use E[aX+c]=aE[X]+c."], "−0.5 coins", ["E[profit] = E[face] − 4 = 3.5 − 4 = −0.5."], "Answering 3.5 gives the expected payment and forgets the price."),
  p("EV-02 · Aces in a hand", "warm-up", "Five cards are dealt from a shuffled 52-card deck. What is the expected number of aces?",
    ["Do not compute the whole distribution.", "Give each of the five cards an indicator.", "Each card alone is an ace with probability 4/52."], "5/13", ["Let Iᵢ be 1 if card i is an ace. E[Iᵢ]=1/13.", "By linearity the total is 5·1/13 = 5/13, although the cards are dependent."], "Refusing to add because the cards are dependent. Linearity does not need independence."),
  p("EV-03 · Waiting for HT", "interview", "Toss a fair coin until a head is immediately followed by a tail. What is the expected number of tosses?",
    ["Which progress can be lost?", "After a head, another head keeps you one step from the end.", "Find the wait for the first head, then the wait for the next tail."], "4", ["The first head takes 2 tosses on average.", "After it, extra heads lose nothing, so we only wait for a tail: 2 more on average.", "Total 4."], "6, copied from HH. HT never sends you back to the start."),
  p("EV-04 · Three heads in a row", "interview", "Toss a fair coin until three heads appear in a row. What is the expected number of tosses?",
    ["Use states.", "States: 0, 1 or 2 heads in a row.", "Every tail returns you to state 0."], "14", ["e₀ = 1 + (e₁+e₀)/2, e₁ = 1 + (e₂+e₀)/2, e₂ = 1 + e₀/2.", "From the first, e₁ = e₀ − 2. From the second, e₂ = 2e₁ − e₀ − 2 = e₀ − 6.", "The third gives e₀ − 6 = 1 + e₀/2, so e₀ = 14."], "8, from 2³. That is the number of length-3 sequences, not a waiting time."),
  p("EV-05 · Every face", "interview", "Roll a fair die until every face has appeared at least once. What is the expected number of rolls?",
    ["Split the wait into stages.", "A stage ends when a new face appears.", "With k faces seen, a roll is new with probability (6−k)/6."], "14.7", ["A stage with success probability q takes 1/q rolls on average: if m is that wait, m = 1 + (1−q)m.", "Stages take 6/6, 6/5, 6/4, 6/3, 6/2, 6/1 rolls.", "Their sum is 14.7."], "6. Repeats make later faces take much longer."),
  p("EV-06 · Counting runs", "interview", "A fair coin is tossed 100 times. A run is a maximal block of equal results. What is the expected number of runs?",
    ["Where does a new run begin?", "Use an indicator for each neighbouring pair.", "A pair of tosses differs with probability 1/2."], "50.5", ["Runs = 1 + number of positions i ≥ 2 where toss i differs from toss i−1.", "There are 99 such positions, each with probability 1/2.", "1 + 99/2 = 50.5."], "50, from forgetting the first run."),
  p("EV-07 · The first ace", "interview", "Cards are turned over from a shuffled 52-card deck until the first ace appears. What is the expected number of cards turned, counting the ace?",
    ["Think about the 48 other cards.", "For one non-ace, what is the chance it comes before all four aces?", "Among that card and the four aces, each is equally likely to be first."], "53/5 = 10.6", ["Each non-ace precedes all aces with probability 1/5.", "Expected non-aces before the first ace: 48/5.", "Add the ace: 48/5 + 1 = 53/5."], "13, from 52/4. The four aces cut the deck into five gaps, not four."),
  p("EV-08 · Across a cube", "interview", "An ant starts at one corner of a cube. Each step it walks along one of the three edges at its corner, chosen uniformly. What is the expected number of steps to first reach the opposite corner?",
    ["Do not track all eight corners.", "Group corners by their distance from the target.", "Three states: distance 3, 2 and 1."], "10", ["Let a, b, c be the expected steps from distance 3, 2, 1.", "a = 1 + b. b = 1 + (2/3)c + (1/3)a. c = 1 + (2/3)b.", "Substituting gives b = 9 and a = 10."], "3, the length of a shortest path. Most walks step backwards at some point."),
  p("EV-09 · Empty boxes", "warm-up", "Ten balls are each thrown into one of ten boxes, independently and uniformly. What is the expected number of empty boxes?",
    ["Count boxes, not balls.", "Give each box an indicator.", "A given box is missed by one ball with probability 9/10."], "10·(9/10)¹⁰, about 3.49", ["A box is empty with probability (9/10)¹⁰.", "Add over ten boxes."], "0, from one ball per box on average."),
  p("EV-10 · Call the red card", "hard", "A shuffled deck has 26 red and 26 black cards. Cards are turned over one at a time. At one moment of your choosing, just before a card is turned, you may say “next”: you win 1 coin if that card is red. If you never say it, you bet on the last card. What is the value of the best strategy?",
    ["Try a deck with one red and one black card.", "Let V(r, b) be the value with r red and b black cards left.", "Show V(r, b) = r/(r+b) by induction on the cards left."], "1/2", ["Stopping now wins with probability r/(r+b).", "Waiting is worth (r/(r+b))·V(r−1, b) + (b/(r+b))·V(r, b−1).", "Suppose V equals the fraction of red cards for every smaller deck. Then waiting is worth (r(r−1) + br)/((r+b)(r+b−1)) = r/(r+b).", "Stopping and waiting are equal, and the one-card deck starts the induction. So every strategy is worth 26/52 = 1/2."], "Waiting for more black cards than red to have gone and claiming an edge. The times that never happens cancel the gain exactly."),
  p("EV-11 · Only even rolls", "interview", "Roll a fair die until a 6 appears. Given that every roll turned out to be even, what is the expected number of rolls?",
    ["The answer is not 3.", "Do not delete the odd faces from the die. Condition on the whole sequence.", "Find P(first 6 on roll k and all rolls even)."], "3/2", ["That probability is (2/6)ᵏ⁻¹·(1/6): each earlier roll is 2 or 4.", "Divide by the total over k. The result is P(k) = (2/3)·(1/3)ᵏ⁻¹.", "This is a waiting time with success probability 2/3, so its mean is 3/2."], "3, from treating the die as having only faces 2, 4, 6. Long sequences are less likely to stay all even."),
  p("EV-12 · A total divisible by six", "interview", "Roll a fair die again and again, keeping a running total. Stop the first time the total is divisible by 6. What is the expected number of rolls?",
    ["Only the remainder of the total matters.", "From any remainder, which remainders can the next roll give?", "How likely is remainder 0 on each roll?"], "6", ["The six faces move any remainder to six different remainders, so each has probability 1/6.", "Every roll therefore ends the game with probability 1/6, whatever came before.", "A waiting time with success probability 1/6 has mean 6."], "Setting up six unknowns and guessing from symmetry without checking that every state has the same stopping chance."),
  p("EV-13 · Comparisons in quicksort", "hard", "100 distinct numbers are sorted as follows: pick one of them uniformly as the pivot, compare it with every other number, split the rest into smaller and larger, and repeat on each group of two or more, picking each pivot uniformly within its group. What is the expected number of comparisons?",
    ["Do not follow the recursion.", "Give each pair of numbers an indicator for ever being compared.", "Among the numbers ranked i to j, which pivot choices make i meet j?"], "2·101·(1+1/2+…+1/100) − 400, about 647.85", ["Ranks i and j are compared only if one of them is the first pivot chosen among ranks i to j.", "Each of those j−i+1 ranks is equally likely to be first, so the probability is 2/(j−i+1).", "There are 100−d pairs with j−i = d, so the total is Σ (100−d)·2/(d+1) for d = 1 to 99, about 647.85."], "4950, the number of pairs. A pivot between two numbers separates them for good."),
  p("EV-14 · The lost boarding pass", "hard", "100 passengers board a 100-seat plane in order, each with an assigned seat. The first sits in a uniformly random seat. Each later passenger takes their own seat if it is free, and otherwise a uniformly random free seat. What is the expected number of passengers who are not in their own seat?",
    ["Give each passenger an indicator.", "Passenger k (k ≥ 2) is displaced only if seat k is already taken on arrival.", "Just before passenger k boards, seats 1 and k to 100 are on an equal footing for the wandering passenger."], "99/100 + 1/100 + 1/99 + … + 1/2, about 5.18", ["Passenger 1 is displaced with probability 99/100.", "For k ≥ 2, follow the passenger whose seat choice is random. The chain ends on seat 1 or passes to a later passenger. Each random choice treats seat 1 and seats k to 100 alike, so seat k is the first of these 102−k seats to be taken with probability 1/(102−k).", "By linearity the total is 99/100 + Σ 1/(102−k) for k = 2 to 100, about 5.18."], "1/2, the famous chance that the last passenger is displaced. That is a different question."),
];
