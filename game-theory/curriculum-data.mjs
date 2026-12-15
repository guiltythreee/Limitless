/**
 * Canonical Game Theory curriculum data.
 *
 * The section page and the Studies registry both consume these exports, so search,
 * navigation and discovery stay in sync with the material actually published.
 * Every number in the worked examples and answers was checked by computation.
 *
 * Stage shape:
 * { id, title, note, topicIds: ["stable-topic-id", ...] }
 *
 * Topic shape:
 * { id, title, summary, objective, concepts, prerequisites, stage, lessons, checkpoint }
 * where stage is the matching stage id. Keep topic IDs stable once published.
 *
 * Lesson shape: { title, time, teach: [paragraph], worked: [{ q, a }], exercises: [{ q, a }] }
 * Checkpoint shape: { title, questions: [{ q, a }] }
 *
 * Topic resource shape for later curriculum additions:
 * { title, url, type, usage }
 * Use direct, publisher-owned URLs and state how each resource should be used.
 */
export const GAME_THEORY_STAGES = [
  {
    id: "static-games",
    title: "Static games",
    note: "Decisions under uncertainty and games where everyone chooses at the same time: utility, dominance, Nash equilibrium, mixed strategies and zero-sum games.",
    topicIds: ["decisions-and-utility", "normal-form-and-nash", "mixed-strategies-and-minimax"]
  }
];

export const GAME_THEORY_TOPICS = [
  {
    id: "decisions-and-utility",
    stage: "static-games",
    title: "Decisions, expected value and utility",
    summary: "Choose among risky options, and see why expected value alone is not always the right guide.",
    objective: "Compute expected values, certainty equivalents and risk premiums, and explain why a bet with positive expected value can still be a bad repeated bet.",
    concepts: "Lotteries and expected value; variance; repeated bets and geometric growth; expected utility; concave utility and risk aversion; certainty equivalent and risk premium; Arrow–Pratt risk aversion.",
    prerequisites: "Basic probability (expectation) and logarithms.",
    lessons: [
      {
        title: "Lesson 1. Expected value and its limits",
        time: "3 hours",
        teach: [
          "A decision under uncertainty is a choice among lotteries. A lottery lists the possible outcomes and the probability of each. Its expected value (EV) is the probability-weighted average, the sum of probability times outcome. A bet paying 100 with probability 0.3 and nothing otherwise has EV 0.3 × 100 = 30. If you could repeat the same bet many times, your average result per bet would settle near 30 (the law of large numbers), so for many small repeated bets the EV is the right number to compare.",
          "EV ignores spread. A sure 50 and a coin flip for 100 or 0 both have EV 50, yet most people would take the sure 50 and the two are clearly not the same. Spread is measured by the variance, the expected squared distance from the EV, and by its square root, the standard deviation. The coin flip for 100 or 0 has variance (1/2)(50²) + (1/2)(50²) = 2,500 and standard deviation 50; the sure 50 has none. Two options with equal EV differ in how much risk they carry, and risk is something you can be paid for or charged for.",
          "EV can also mislead when a bet is taken once and could ruin you, or when it is repeated and your wealth compounds. Suppose each round, with probability 1/2 your wealth doubles and with probability 1/2 it falls to a tenth. The EV multiplier is (1/2)(2) + (1/2)(0.1) = 1.05, a 5% expected gain per round. But the typical outcome is governed by the geometric mean, √(2 × 0.1) = 0.447, so a typical path loses more than half its wealth each round. Average log growth is (1/2)ln 2 + (1/2)ln 0.1 = −0.805 per round. The EV is dominated by rare huge wins that almost nobody experiences.",
          "A clean way to decide is to write the decision as a small tree: list the options, the outcomes and probabilities under each, compute the EV of each, then ask whether the spread or the compounding changes the answer. For one-off small stakes relative to your wealth, EV is a good guide. For large stakes or repeated reinvestment, use the growth rate (the expected logarithm of the wealth multiplier) instead. That leads straight to utility in the next lesson and to the Kelly criterion in Quant Trading."
        ],
        worked: [
          { q: "Option A pays 40 for sure. Option B pays 60 with probability 0.7 and loses 10 with probability 0.3. Which has the higher EV?", a: "EV of B = 0.7 × 60 + 0.3 × (−10) = 42 − 3 = 39. EV of A = 40. A is better by 1. B also carries spread, so nothing argues for B." },
          { q: "Each round your wealth doubles with probability 1/2 and falls to a tenth with probability 1/2. Find the EV multiplier, the geometric-mean multiplier and the average log growth.", a: "EV multiplier = 0.5 × 2 + 0.5 × 0.1 = 1.05. Geometric mean = √(2 × 0.1) = 0.447. Average log growth = 0.5 ln 2 + 0.5 ln 0.1 = 0.5 × (0.6931 − 2.3026) = −0.805. So the average is +5% but the typical path shrinks by about 55% per round." }
        ],
        exercises: [
          { q: "A fair die pays its face value in dollars. What is the EV and the variance?", a: "EV = (1 + 2 + 3 + 4 + 5 + 6)/6 = 3.5. E[X²] = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6 = 15.1667, so variance = 15.1667 − 3.5² = 2.9167." },
          { q: "A sure 30, or a 40% chance of 80 and otherwise nothing. Which has the higher EV and by how much?", a: "The gamble has EV 0.4 × 80 = 32, so it beats 30 by 2 on EV alone." },
          { q: "A ticket costs 2 and pays 1,000,000 with probability 1 in 1,000,000. What is the expected profit?", a: "EV of the prize is 1,000,000 × 1/1,000,000 = 1, so the expected profit is 1 − 2 = −1 per ticket." },
          { q: "A bet wins 1 with probability 0.6 and loses 1 with probability 0.4. Find the EV and the standard deviation.", a: "EV = 0.6 − 0.4 = 0.2. E[X²] = 1, so variance = 1 − 0.2² = 0.96 and the standard deviation is √0.96 = 0.980." },
          { q: "Each round your wealth rises 60% or falls 40% with equal probability. What is the EV gain per round, and the average log growth?", a: "EV multiplier = 0.5 × 1.6 + 0.5 × 0.6 = 1.10, a 10% expected gain. Average log growth = 0.5 ln 1.6 + 0.5 ln 0.6 = 0.5 × (0.4700 − 0.5108) = −0.0204, so the typical path shrinks about 2% per round despite the +10% EV." },
          { q: "The coin flip for 100 or 0 has standard deviation 50. How many independent repeats are needed so the average result has standard deviation at most 5?", a: "The standard deviation of an average of n repeats is 50/√n. Setting 50/√n ≤ 5 gives √n ≥ 10, so n ≥ 100 repeats." }
        ]
      },
      {
        title: "Lesson 2. Utility, risk aversion and certainty equivalents",
        time: "4 hours",
        teach: [
          "A utility function u(w) converts wealth into a measure of satisfaction, and the standard model says a rational person chooses the option with the highest expected utility, E[u(W)]. If u is concave (bends downward, like a square root or a logarithm), the person is risk averse: by Jensen's inequality, u(E[W]) is greater than E[u(W)], so a sure amount equal to the EV is preferred to the gamble. A straight-line u means risk neutral, where only the EV matters, and a convex u means risk seeking.",
          "Two quantities make this concrete. The certainty equivalent (CE) of a gamble is the sure amount that gives the same utility: u(CE) = E[u(W)]. The risk premium is the EV minus the CE, the amount the person would give up to avoid the risk. For u(w) = √w and a 50/50 gamble between 100 and 0, E[u] = 0.5 × 10 + 0.5 × 0 = 5, and √CE = 5 gives CE = 25. The EV is 50, so the risk premium is 25: this person treats the gamble as worth only 25.",
          "Logarithmic utility, u(w) = ln w, is the most important case for trading. Its certainty equivalent of a gamble over wealth outcomes is their geometric average. Start with wealth 100 and take a 50/50 bet that either adds 100 or subtracts 50, so final wealth is 200 or 50. Then E[ln W] = 0.5 ln 200 + 0.5 ln 50 = ln 100, so CE = 100: the person is exactly indifferent to the bet even though its EV is 125. Maximising the expected log of wealth is the Kelly criterion, so Kelly sizing is simply the optimal bet for a log-utility investor.",
          "How risk averse someone is can be measured by the Arrow–Pratt coefficient A(w) = −u″(w)/u′(w). For u = ln w it is 1/w, and for u = √w it is 1/(2w): both fall as wealth rises, so richer investors are less averse in this model and take proportionally more risk. Remember that utility is a modelling device. Adding a constant or multiplying by a positive number (u → a·u + b, a > 0) changes no choices, so the numbers inside u have no meaning on their own; only the rankings of gambles do."
        ],
        worked: [
          { q: "u(w) = √w. A gamble pays 100 or 0 with equal probability. Find the expected utility, certainty equivalent and risk premium.", a: "E[u] = 0.5 × √100 + 0.5 × √0 = 5. √CE = 5, so CE = 25. EV = 50, so the risk premium is 50 − 25 = 25." },
          { q: "u(w) = ln w, wealth 100, and a 50/50 bet that adds 100 or subtracts 50. Would this person accept it? What sure payment would she prefer to it?", a: "Final wealth is 200 or 50. E[ln W] = 0.5 ln 200 + 0.5 ln 50 = 0.5 × (5.2983 + 3.9120) = 4.6052 = ln 100. So the bet is worth exactly as much as keeping 100 and she is indifferent. She would prefer any sure gain, since ln 101 = 4.6151 is larger. The EV of the bet is +25, so the risk premium is 25." }
        ],
        exercises: [
          { q: "u = √w. A gamble pays 36 or 100 with equal probability. Find the CE, the EV and the risk premium.", a: "E[u] = 0.5 × 6 + 0.5 × 10 = 8, so CE = 8² = 64. EV = 68, so the risk premium is 4." },
          { q: "u = ln w. A gamble leaves final wealth 100 or 400 with equal probability. Find the CE, EV and risk premium.", a: "E[ln W] = 0.5 ln 100 + 0.5 ln 400 = ln 200 (the geometric mean √(100 × 400) = 200), so CE = 200. EV = 250 and the risk premium is 50." },
          { q: "Is u = w² risk averse, neutral or risk seeking? Find the CE of a 50/50 gamble between 100 and 0.", a: "u is convex, so risk seeking. E[u] = 0.5 × 10,000 + 0 = 5,000, so CE = √5,000 = 70.7, above the EV of 50." },
          { q: "Find the Arrow–Pratt coefficient of u = ln w at w = 50 and w = 200.", a: "u′ = 1/w and u″ = −1/w², so A(w) = 1/w. A(50) = 0.02 and A(200) = 0.005. The richer person is less risk averse." },
          { q: "Does u = 3√w + 7 lead to different choices from u = √w? Check on the 50/50 gamble between 100 and 0.", a: "No: a positive scale and shift never changes rankings. E[u] = 3 × 5 + 7 = 22, and the sure amount 25 gives 3 × 5 + 7 = 22, so the CE is still 25." },
          { q: "A log-utility trader with wealth 100 is offered a 50/50 bet to win 20 or lose 10 (EV +5). Does she accept it? Find the CE.", a: "Final wealth is 120 or 90. E[ln W] = 0.5 ln 120 + 0.5 ln 90 = 4.6436, which exceeds ln 100 = 4.6052, so she accepts. The CE is the geometric mean √(120 × 90) = 103.92, so the bet is worth about 3.9 to her." }
        ]
      }
    ],
    checkpoint: {
      title: "Checkpoint: decisions, expected value and utility",
      questions: [
        { q: "Option X pays 50 with probability 0.2 and 10 otherwise. Option Y pays 18 for sure. Which has the higher EV?", a: "EV of X = 0.2 × 50 + 0.8 × 10 = 18, exactly equal to Y. On EV they tie; a risk-averse person prefers Y." },
        { q: "State when EV is the right guide to a repeated bet and when it is not.", a: "It is right when stakes are small relative to wealth, outcomes are added rather than compounded, and the bet repeats many times. It misleads when wealth compounds or one loss could be ruinous, where the expected log growth should be used." },
        { q: "A bet multiplies wealth by 1.5 or 0.7 with equal probability. Find the EV multiplier and the average log growth.", a: "EV = 0.5 × 1.5 + 0.5 × 0.7 = 1.1. Average log growth = 0.5 ln 1.5 + 0.5 ln 0.7 = 0.5 × (0.4055 − 0.3567) = 0.0244 > 0, so here the typical path also grows (about 2.5% per round)." },
        { q: "What does a concave utility function imply about a gamble and its expected value?", a: "The person prefers the sure EV to the gamble (u(E[W]) > E[u(W)]), so the certainty equivalent is below the EV and the risk premium is positive." },
        { q: "u = √w. A gamble pays 16 or 64 with equal probability. Find the CE.", a: "E[u] = 0.5 × 4 + 0.5 × 8 = 6, so CE = 36 (EV is 40, risk premium 4)." },
        { q: "u = ln w. Wealth is 100 and a 50/50 bet adds 50 or subtracts 20. Accept?", a: "Final wealth 150 or 80. Geometric mean √(150 × 80) = √12,000 = 109.5 > 100, so she accepts; the bet is worth about 9.5 to her." },
        { q: "Why do we say a maximiser of expected log wealth is a Kelly bettor?", a: "The Kelly criterion chooses the bet size that maximises the expected logarithm of wealth after each bet, which is exactly the expected-utility problem for u = ln w." },
        { q: "Name two changes to a utility function that leave all choices unchanged.", a: "Adding a constant and multiplying by a positive constant (u → a·u + b with a > 0)." }
      ]
    }
  },
  {
    id: "normal-form-and-nash",
    stage: "static-games",
    title: "Normal-form games, dominance and Nash equilibrium",
    summary: "Model simultaneous choices in a payoff table and find the outcomes where nobody wants to deviate.",
    objective: "Write a game in normal form, eliminate dominated strategies, find pure-strategy Nash equilibria, and solve a Cournot duopoly.",
    concepts: "Players, strategies and payoffs; payoff tables; dominant and dominated strategies; iterated elimination; best responses; pure Nash equilibrium; coordination and Prisoner's Dilemma games; Cournot competition.",
    prerequisites: "Decisions, expected value and utility; basic algebra.",
    lessons: [
      {
        title: "Lesson 1. Games in normal form and dominance",
        time: "4 hours",
        teach: [
          "A game has three ingredients: the players, the strategies each player can choose, and the payoff each player receives for every combination of choices. In a normal-form game the players choose simultaneously, without seeing each other's move, and the game is written as a table. Rows are the first player's strategies, columns the second player's, and each cell holds the payoffs as a pair (row player, column player). We assume each player maximises their own payoff and knows the table.",
          "The Prisoner's Dilemma is the basic example. Each player chooses Cooperate (C) or Defect (D). Payoffs are: (C, C) = (−1, −1), (C, D) = (−3, 0), (D, C) = (0, −3), (D, D) = (−2, −2). Whatever the other player does, Defect pays more: against C it gives 0 rather than −1, and against D it gives −2 rather than −3. A strategy that beats another no matter what the opponent does is strictly dominant, and a rational player uses it. Both defect and get −2 each, although (C, C) would give both −1. Individual rationality does not guarantee a good collective outcome. Two market makers who each choose between a tight and a wide spread face exactly this problem, and it explains price wars.",
          "Strict dominance can be applied repeatedly. A strategy is strictly dominated if another strategy of the same player gives a strictly higher payoff against every choice of the opponent. Delete it, rewrite the smaller table, and look again: a strategy that was not dominated before may be dominated now. This is iterated elimination of strictly dominated strategies. The result does not depend on the order of deletion, and if only one cell is left, the game is solved by pure logic. Weak dominance (never worse, sometimes better) is more delicate, because the order of deletion can change the result.",
          "One more point: a pure strategy can be dominated by a mixture of other strategies even when no single pure strategy dominates it. Suppose a player has A paying (3, 0), B paying (0, 3) and M paying (1, 1) against the opponent's two choices. No pure strategy beats M everywhere, but a 50/50 mixture of A and B pays 1.5 against each choice, which beats the 1. So M is never worth playing. Mixed strategies get their own lesson later in this topic."
        ],
        worked: [
          { q: "Show that Defect is strictly dominant in the Prisoner's Dilemma with payoffs (C, C) = (−1, −1), (C, D) = (−3, 0), (D, C) = (0, −3), (D, D) = (−2, −2), and say what outcome results.", a: "For the row player: if the column player picks C, row gets −1 from C and 0 from D, so D is better; if the column player picks D, row gets −3 from C and −2 from D, so D is better. D is strictly dominant. The game is symmetric, so the same holds for the column player. The outcome is (D, D) with payoffs (−2, −2), worse for both than (C, C)." },
          { q: "Solve by iterated elimination. Rows U, M, D; columns L, C, R. Payoffs (row, column): U: (4,3) (5,1) (6,2); M: (2,1) (8,4) (3,6); D: (3,0) (9,6) (2,8).", a: "Step 1: for the column player, R beats C in every row (2 > 1, 6 > 4, 8 > 6), so delete C. Step 2: with columns L and R left, row U gives 4 and 6, while M gives 2 and 3 and D gives 3 and 2, so U strictly dominates both; delete M and D. Step 3: with only row U left, the column player gets 3 from L and 2 from R, so delete R. Only (U, L) remains, with payoffs (4, 3)." }
        ],
        exercises: [
          { q: "Payoffs (T, L) = (3,3), (T, R) = (0,4), (B, L) = (4,0), (B, R) = (1,1). Find any dominant strategies and the outcome.", a: "Row: B beats T against L (4 > 3) and against R (1 > 0), so B is strictly dominant. By symmetry R is dominant for the column player. The outcome is (B, R) with payoffs (1, 1)." },
          { q: "In the coordination game (A, A) = (2,2), (A, B) = (0,0), (B, A) = (0,0), (B, B) = (1,1), does either player have a dominant strategy?", a: "No. Against A the best reply is A, but against B the best reply is B, so neither strategy is dominant." },
          { q: "A has payoffs (3, 0), B has (0, 3) and M has (1, 1) against the opponent's two choices. Show that M is dominated.", a: "Mix A and B with probability 1/2 each. Against the first choice the mixture pays 0.5 × 3 + 0.5 × 0 = 1.5 > 1, and against the second 0.5 × 0 + 0.5 × 3 = 1.5 > 1. So the mixture strictly dominates M." },
          { q: "Three players each choose one of two strategies. How many cells (strategy profiles) does the game have?", a: "2 × 2 × 2 = 8 profiles." },
          { q: "In the Prisoner's Dilemma above, how much does a player gain by deviating from (C, C), and why does this make (C, C) unstable?", a: "Deviating to D raises the deviator's payoff from −1 to 0, a gain of 1, while the other player falls to −3. Since each player gains by deviating whatever the other does, mutual cooperation cannot hold." },
          { q: "Two market makers choose Tight or Wide. Payoffs: (Wide, Wide) = (3,3), (Tight, Wide) = (5,0), (Wide, Tight) = (0,5), (Tight, Tight) = (1,1). What happens, and how much is lost compared with cooperation?", a: "Tight beats Wide against Wide (5 > 3) and against Tight (1 > 0), so Tight is dominant for both. The outcome is (Tight, Tight) = (1, 1), instead of (3, 3), so each loses 2." }
        ]
      },
      {
        title: "Lesson 2. Best responses and Nash equilibrium",
        time: "5 hours",
        teach: [
          "Dominance often does not settle a game. A more general idea is the best response: given what the other players do, your best response is the strategy that maximises your payoff. A Nash equilibrium is a profile of strategies in which every player is playing a best response to the others, so no player can gain by changing only their own strategy. To find pure equilibria in a table, mark in each column the row player's best payoff and in each row the column player's best payoff; any cell with both marks is a Nash equilibrium.",
          "Games can have several equilibria. In a coordination game such as (A, A) = (2,2), (A, B) = (0,0), (B, A) = (0,0), (B, B) = (1,1), both (A, A) and (B, B) are equilibria. In the Stag Hunt, (S, S) = (4,4), (S, H) = (0,3), (H, S) = (3,0), (H, H) = (3,3): the equilibria are (S, S) and (H, H). The first pays more but is risky, since playing Stag when the other plays Hare pays 0; the second is safe. In Battle of the Sexes, (O, O) = (2,1), (O, F) = (0,0), (F, O) = (0,0), (F, F) = (1,2), both (O, O) and (F, F) are equilibria, and the players disagree about which is better. Equilibrium tells you where play can settle, not which equilibrium will be chosen.",
          "An equilibrium is stable but not necessarily efficient. The Prisoner's Dilemma has the single equilibrium (D, D), which both players dislike compared with (C, C). Some games have no equilibrium in pure strategies at all, such as matching pennies, where one player wants to match and the other to mismatch; the next lesson shows that equilibrium then needs randomisation.",
          "Strategies can also be continuous. In Cournot competition two firms choose quantities q₁ and q₂, the price is P = a − q₁ − q₂, and each has a constant unit cost c. Firm i's profit is qᵢ(a − qᵢ − qⱼ − c); maximising over qᵢ gives the best response qᵢ = (a − c − qⱼ)/2. The equilibrium is where both best-response lines cross. With a = 100 and c = 10, the best responses are qᵢ = (90 − qⱼ)/2 and the intersection is q₁ = q₂ = 30. Price is 100 − 60 = 40 and each firm earns 30 × (40 − 10) = 900, a total of 1,800. A single monopolist would choose q = 45, set P = 55 and earn 45 × 45 = 2,025. Competition lowers the total profit, but both firms still cannot do better by changing alone."
        ],
        worked: [
          { q: "Find all pure Nash equilibria of the Stag Hunt: (S, S) = (4,4), (S, H) = (0,3), (H, S) = (3,0), (H, H) = (3,3).", a: "Row's best reply: to S it is S (4 > 3); to H it is H (3 > 0). Column's best reply works the same way by symmetry. A cell is an equilibrium if both play best replies: (S, S) and (H, H). (S, H) fails because row would switch to H, and (H, S) fails the same way. There are two equilibria; (S, S) pays more but is riskier." },
          { q: "Two firms compete in quantities with P = 100 − q₁ − q₂ and unit cost 10. Find the Cournot equilibrium, price and profits, and compare with a monopoly.", a: "Firm 1's profit is q₁(90 − q₁ − q₂), so the best reply is q₁ = (90 − q₂)/2; firm 2's is symmetric. Setting q₁ = q₂ = q gives q = (90 − q)/2, so q = 30. Price = 100 − 60 = 40, profit per firm = 30 × 30 = 900, total 1,800. A monopolist maximises q(90 − q) at q = 45, price 55, profit 45 × 45 = 2,025. So the duopoly produces more (60 against 45), at a lower price, and with less total profit." }
        ],
        exercises: [
          { q: "Find the pure Nash equilibrium of the Prisoner's Dilemma (C, C) = (−1,−1), (C, D) = (−3,0), (D, C) = (0,−3), (D, D) = (−2,−2).", a: "(D, D). Each player's best reply is D whatever the other does, and no other cell has both players best-replying." },
          { q: "Find the pure Nash equilibria of Battle of the Sexes: (O, O) = (2,1), (O, F) = (0,0), (F, O) = (0,0), (F, F) = (1,2).", a: "(O, O) and (F, F). At (O, F), row would switch to F and get 1 rather than 0, so it is not an equilibrium; (F, O) fails the same way." },
          { q: "Matching pennies: row wins 1 if the two coins match and loses 1 otherwise (column's payoff is the opposite). Is there a pure Nash equilibrium?", a: "No. At a matching cell the column player wants to switch to mismatch, and at a mismatching cell the row player wants to switch to match, so every cell has a player who would deviate." },
          { q: "Cournot with P = 100 − q₁ − q₂ and zero cost. Find the equilibrium quantity, price and profit per firm, and the monopoly profit.", a: "Best reply qᵢ = (100 − qⱼ)/2 gives q = 100/3 = 33.33 each. Price = 100 − 66.67 = 33.33 and profit per firm = 33.33² = 1,111.1 (total 2,222). A monopolist picks q = 50, price 50, profit 2,500." },
          { q: "In the game of the previous lesson (rows U, M, D against columns L, C, R), which cell is the only pure Nash equilibrium?", a: "(U, L). It is the only cell where U is a best reply to L (4 is the largest in column L) and L is a best reply to U (3 is the largest in row U)." },
          { q: "Why can a Nash equilibrium be inefficient? Give one example from this lesson.", a: "Equilibrium only requires that no one can gain by deviating alone, not that the outcome is best for the group. In the Prisoner's Dilemma, (D, D) pays (−2, −2) while (C, C) pays (−1, −1); in Cournot, the equilibrium total profit 1,800 is below the monopoly profit 2,025." }
        ]
      }
    ],
    checkpoint: {
      title: "Checkpoint: normal-form games and Nash equilibrium",
      questions: [
        { q: "Define a strictly dominant strategy and say what a rational player does with one.", a: "A strategy that gives a strictly higher payoff than every other strategy against every choice of the opponent. A rational player plays it." },
        { q: "Define a Nash equilibrium in one sentence.", a: "A profile of strategies in which each player's strategy is a best response to the others', so no player can gain by changing only their own strategy." },
        { q: "Find the pure equilibria of the coordination game (A, A) = (2,2), (A, B) = (0,0), (B, A) = (0,0), (B, B) = (1,1).", a: "(A, A) and (B, B). Both are stable; (A, A) pays more to both." },
        { q: "Rows T, B; columns L, R. Payoffs (T, L) = (2,1), (T, R) = (0,0), (B, L) = (3,0), (B, R) = (1,2). Solve by dominance, then state the outcome.", a: "For row, B beats T against L (3 > 2) and against R (1 > 0), so delete T. Column then picks R (2 > 0). The outcome is (B, R) = (1, 2)." },
        { q: "Why does iterated elimination of strictly dominated strategies not depend on the order?", a: "Deleting a strictly dominated strategy never removes a strategy that could be part of an equilibrium, so whatever order you use, the same set of strategies survives." },
        { q: "Cournot with P = 120 − q₁ − q₂ and cost 20. Find each firm's quantity and profit.", a: "Best reply qᵢ = (100 − qⱼ)/2, so q = 100/3 = 33.33. Price = 120 − 66.67 = 53.33. Profit per firm = 33.33 × (53.33 − 20) = 33.33² = 1,111.1." },
        { q: "How many pure Nash equilibria does Stag Hunt have, and which is risk dominant?", a: "Two: (S, S) and (H, H). (H, H) is risk dominant because Hare pays 3 for sure, while Stag could pay 0." },
        { q: "Why is mutual undercutting between market makers a Prisoner's Dilemma?", a: "Tight quoting is the best reply whatever the rival does, yet both quoting tight earns less than both quoting wide. Each firm's self-interest pushes the pair to the worse outcome." }
      ]
    }
  },
  {
    id: "mixed-strategies-and-minimax",
    stage: "static-games",
    title: "Mixed strategies and zero-sum games",
    summary: "Randomise to avoid being exploited, and solve games where one player's gain is the other's loss.",
    objective: "Find mixed-strategy equilibria with the indifference principle, and solve zero-sum games using maximin, minimax and the value of the game.",
    concepts: "Mixed strategies; indifference principle; existence of equilibrium; expected payoffs; zero-sum games; maximin and minimax; saddle points; the 2×2 value formula; the minimax theorem.",
    prerequisites: "Normal-form games and Nash equilibrium; expected value.",
    lessons: [
      {
        title: "Lesson 1. Mixed strategies and the indifference principle",
        time: "4 hours",
        teach: [
          "A mixed strategy is a probability distribution over a player's pure strategies. Randomising matters when being predictable is costly: in matching pennies, any fixed choice can be exploited by the opponent. Nash proved that every finite game has an equilibrium once mixed strategies are allowed, so the search for equilibrium is never hopeless. In a mixed equilibrium each player's mix is a best response to the other's mix, and a player who mixes must be indifferent among the pure strategies in the mix (otherwise they would just play the best one).",
          "The indifference principle gives the method: choose your own probabilities so that the opponent is indifferent among the strategies they mix over. Matching pennies has payoffs ±1; if the row player plays Heads with probability p, the column player gets the same payoff from either side only when p = 1/2, and by symmetry the column player also mixes 1/2. The value of the game to each player is 0. Rock–paper–scissors works the same way, with (1/3, 1/3, 1/3) for each player.",
          "Battle of the Sexes, (O, O) = (2,1), (O, F) = (0,0), (F, O) = (0,0), (F, F) = (1,2), has a mixed equilibrium too. Let row play O with probability p. The column player's payoff from O is 1 × p, and from F it is 2 × (1 − p). Equal payoffs require p = 2(1 − p), so p = 2/3. Let column play O with probability q: row gets 2q from O and 1 × (1 − q) from F, so 2q = 1 − q and q = 1/3. Each player's expected payoff is 2/3, worse than either pure equilibrium, because the players miscoordinate often. The game has three equilibria in total: two pure and one mixed. A generic finite game always has an odd number of equilibria.",
          "Mixing is not a literal coin flip in practice. In trading, randomising matters whenever a predictable pattern can be exploited: if you always slice an order the same way, others will front-run it. The practical lesson is to avoid exploitable regularities, and the mathematical lesson is that the equilibrium mix is chosen to make the opponent indifferent, not to maximise your own payoff directly."
        ],
        worked: [
          { q: "Find the mixed equilibrium of Battle of the Sexes: (O, O) = (2,1), (O, F) = (0,0), (F, O) = (0,0), (F, F) = (1,2).", a: "Let row play O with probability p. Column's payoff from O is p, from F is 2(1 − p). Equal when p = 2(1 − p), so p = 2/3. Let column play O with probability q. Row's payoff from O is 2q and from F is 1 − q; equal when q = 1/3. Each gets 2q = 2/3 (row) and p = 2/3 (column). So row plays O with probability 2/3 and column plays O with probability 1/3." },
          { q: "In the coordination game (A, A) = (2,2), (A, B) = (0,0), (B, A) = (0,0), (B, B) = (1,1), find the mixed equilibrium and the payoff.", a: "Let row play A with probability p. Column gets 2p from A and 1 − p from B, so 2p = 1 − p and p = 1/3. By symmetry column also plays A with probability 1/3. The payoff is 2 × 1/3 = 2/3, worse than either pure equilibrium (2 or 1)." }
        ],
        exercises: [
          { q: "Rock–paper–scissors: what is each player's equilibrium mix and the value of the game?", a: "Each plays rock, paper and scissors with probability 1/3. The value is 0." },
          { q: "Matching pennies: if the row player plays Heads with probability 0.6, what is the column player's best reply and the row player's expected payoff?", a: "Row wins 1 when coins match. Against p = 0.6, column's Heads gives it 0.6 × (−1) + 0.4 × (+1) = −0.2 and Tails gives 0.6 × (+1) + 0.4 × (−1) = +0.2, so column plays Tails. Row's expected payoff is −0.2, which shows why 0.6 is exploitable." },
          { q: "In the matrix game with row payoffs [[3, −1], [−2, 1]], row plays (3/7, 4/7). Find row's expected payoff against each column.", a: "Against column 1: (3/7)(3) + (4/7)(−2) = 1/7. Against column 2: (3/7)(−1) + (4/7)(1) = 1/7. Equal, so row guarantees 1/7 whatever the column does." },
          { q: "How many Nash equilibria does Battle of the Sexes have, and how does the count compare with the Prisoner's Dilemma?", a: "Three (two pure and one mixed), against one for the Prisoner's Dilemma. Both counts are odd." },
          { q: "In a mixed equilibrium of the coordination game above, why must a player be indifferent between A and B?", a: "If they were not indifferent, one of the two would give a strictly higher payoff, and playing only that strategy would beat mixing, so mixing would not be a best response." },
          { q: "A trader chooses between slicing an order the same way every day and randomising. Using the idea of equilibrium, explain why randomising helps.", a: "A fixed pattern lets other traders predict and trade ahead of the order. A random mix leaves the other side indifferent among their responses, so there is nothing to exploit." }
        ]
      },
      {
        title: "Lesson 2. Zero-sum games, maximin and the minimax theorem",
        time: "5 hours",
        teach: [
          "In a zero-sum game, the two players' payoffs always add to zero, so one player's gain is exactly the other's loss. It is enough to give the row player's payoff matrix A; the column player wants to minimise it. The security level of a pure row strategy is its worst payoff (the row minimum), and maximin is the best security level, the largest row minimum. Likewise the column player's minimax is the smallest column maximum. The maximin can never exceed the minimax.",
          "If the two are equal, the cell where they meet is a saddle point: a pure equilibrium, and the common value is the value of the game. For A = [[3, 1], [2, 0]] the row minima are 1 and 0, so maximin = 1; the column maxima are 3 and 1, so minimax = 1. The saddle point is row 1, column 2, and the value is 1. When maximin is less than minimax there is no saddle, and players must mix. Von Neumann's minimax theorem says that with mixed strategies the two always agree: max over row mixes of the worst-case payoff equals min over column mixes of the best-case payoff, and this common number v is the value.",
          "For a 2×2 game A = [[a, b], [c, d]] with no saddle point, the indifference principle gives closed forms. Row plays row 1 with probability p = (d − c)/(a − b − c + d), and the value is v = (ad − bc)/(a − b − c + d). For A = [[3, −1], [−2, 1]] the denominator is 3 + 1 + 2 + 1 = 7, so p = 3/7 and v = (3 × 1 − (−1)(−2))/7 = 1/7. The column player plays column 1 with probability q = (d − b)/(a − b − c + d) = 2/7. Row can guarantee at least 1/7 and column can hold row to at most 1/7.",
          "Larger zero-sum games are solved by linear programming, and two shortcuts help: delete dominated rows (for row) and dominated columns (for column) first, and check for a saddle point. The value is a guarantee, not a forecast: it is what you can secure against an opponent who plays perfectly, and if the opponent makes mistakes you may do better. This worst-case thinking is the logic behind hedging and behind quoting against an informed trader."
        ],
        worked: [
          { q: "Solve the zero-sum game with row payoffs [[3, 1], [2, 0]].", a: "Row minima are 1 and 0, so maximin = 1. Column maxima are 3 and 1, so minimax = 1. They are equal, so there is a saddle point at (row 1, column 2) and the value is 1. Row plays row 1 and column plays column 2." },
          { q: "Solve [[3, −1], [−2, 1]]. Then solve the penalty-kick game with kicker scoring probabilities (Left, Left) = 0.58, (Left, Right) = 0.95, (Right, Left) = 0.93, (Right, Right) = 0.70.", a: "First game: no saddle (maximin −1, minimax 1). Denominator 7, so row plays row 1 with probability 3/7, column plays column 1 with probability 2/7, and the value is 1/7. Penalty game: let the kicker aim Left with probability p. Against a keeper diving Left the kicker scores 0.58p + 0.93(1 − p); against Right, 0.95p + 0.70(1 − p). Setting them equal: 0.93 − 0.35p = 0.70 + 0.25p, so p = 0.23/0.60 = 0.383. The scoring probability is 0.93 − 0.35 × 0.383 = 0.796. The keeper dives Left with probability 0.25/0.60 = 0.417, giving the same value." }
        ],
        exercises: [
          { q: "What is the value of rock–paper–scissors, and why?", a: "0. The game is symmetric: each player can guarantee 0 by mixing 1/3 each, and neither can do better." },
          { q: "Solve [[2, −1], [−3, 4]].", a: "No saddle (maximin −1, minimax 2). Denominator 2 + 1 + 3 + 4 = 10. Row plays row 1 with probability p = (4 + 3)/10 = 0.7, and the value is (2 × 4 − (−1)(−3))/10 = 5/10 = 0.5." },
          { q: "Find the saddle point of [[4, 2, 3], [1, 0, 5]].", a: "Row minima: 2 and 0, so maximin = 2. Column maxima: 4, 2, 5, so minimax = 2. The saddle point is row 1, column 2, value 2." },
          { q: "Reduce [[1, 3, 2], [0, 2, 5]] by dominance and solve.", a: "The column player minimises, and column 2 (3, 2) is worse for the column player than column 1 (1, 0) in every row, so delete column 2, leaving [[1, 2], [0, 5]]. Row minima 1 and 0, so maximin 1; column maxima 1 and 5, so minimax 1. Saddle at (row 1, column 1) with value 1." },
          { q: "If the value of a game is 0.5 for the row player, what does that guarantee, and does it limit what the row player can win against a weak opponent?", a: "Row can guarantee an expected payoff of at least 0.5 using the optimal mix, and the column player can hold it to at most 0.5. Against a weak opponent who does not play optimally, row may win more; the value is only the guarantee." },
          { q: "Why can maximin never exceed minimax?", a: "For any row i and column j, the row minimum of row i is at most A[i, j], which is at most the column maximum of column j. So every row minimum is at most every column maximum, and in particular the largest row minimum is at most the smallest column maximum." }
        ]
      }
    ],
    checkpoint: {
      title: "Checkpoint: mixed strategies and zero-sum games",
      questions: [
        { q: "State the indifference principle in one sentence.", a: "In a mixed equilibrium each player chooses their probabilities so that the opponent is indifferent among the pure strategies the opponent mixes over." },
        { q: "Find the mixed equilibrium of matching pennies and the value.", a: "Each player plays Heads and Tails with probability 1/2, and the value is 0." },
        { q: "Solve [[3, 1], [2, 0]]. What is the value and the equilibrium?", a: "Saddle point at (row 1, column 2), value 1 (maximin = minimax = 1)." },
        { q: "Solve [[3, −1], [−2, 1]]: row mix and value.", a: "Row plays row 1 with probability 3/7, column plays column 1 with probability 2/7, value 1/7." },
        { q: "What does the minimax theorem say?", a: "In a finite two-player zero-sum game, with mixed strategies the largest guaranteed payoff of the row player equals the smallest worst-case loss of the column player; this common number is the value." },
        { q: "In Battle of the Sexes, what are the mixed-equilibrium probabilities and each player's expected payoff?", a: "Row plays O with probability 2/3, column plays O with probability 1/3, and each player expects 2/3." },
        { q: "Why does a fixed trading pattern lose money against a watchful opponent, in game-theory terms?", a: "A pure, predictable strategy is exploitable: the opponent can play a best reply to it. Only a mix that makes the opponent indifferent leaves nothing to exploit." },
        { q: "When is a 2×2 zero-sum game solved by a saddle point and when by the mixing formula?", a: "If maximin equals minimax there is a saddle point and both players use pure strategies. If not, there is no saddle, the denominator a − b − c + d is non-zero, and the formula for the mix and the value applies." }
      ]
    }
  }
];
