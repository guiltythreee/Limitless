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
  },
  {
    id: "dynamic-games",
    title: "Dynamic games",
    note: "Games played over time: sequential moves, credible threats, commitment, bargaining and repeated interaction.",
    topicIds: ["extensive-form-and-bargaining", "repeated-games"]
  },
  {
    id: "information-and-auctions",
    title: "Information and auctions",
    note: "Games where some players know more than others: Bayesian games, adverse selection, the bid-ask spread, auctions and the winner's curse.",
    topicIds: ["incomplete-information-and-adverse-selection", "auctions-and-winners-curse"]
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
          "A utility function u(w) converts wealth into a measure of satisfaction, and the standard model says a rational person chooses the option with the highest expected utility, E[u(W)]. If u is concave (bends downward, like a square root or a logarithm), the person is weakly risk averse: Jensen's inequality gives u(E[W]) ≥ E[u(W)], so a sure amount equal to the expected wealth is at least as good as the gamble. The inequality is strict when u is strictly concave over the range of possible wealth outcomes and the gamble is non-degenerate. With linear utility, equality holds; concavity alone does not imply a strict preference. A straight-line u means risk neutral, where only the EV matters, and a convex u means risk seeking.",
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
  },
  {
    id: "extensive-form-and-bargaining",
    stage: "dynamic-games",
    title: "Sequential games, commitment and bargaining",
    summary: "Analyse games where players move in turn, and see why credible commitment and patience decide outcomes.",
    objective: "Solve a sequential game by backward induction, identify non-credible threats, compute Stackelberg outcomes, and solve finite and infinite alternating-offer bargaining.",
    concepts: "Game trees and strategies; backward induction; subgames and subgame-perfect equilibrium; credible and non-credible threats; first-mover advantage and Stackelberg competition; ultimatum and alternating-offer bargaining; discounting.",
    prerequisites: "Normal-form games and Nash equilibrium.",
    lessons: [
      {
        title: "Lesson 1. Game trees, backward induction and credible threats",
        time: "5 hours",
        teach: [
          "When players move in turn, and later movers see earlier moves, the game is drawn as a tree. Each node is a decision point labelled with the player who moves, each branch is an action, and each end point (leaf) carries payoffs. A strategy for a player is a complete plan: it names an action at every node where that player might have to move, including nodes that will never be reached. A player with two decision nodes and two actions at each has 2 × 2 = 4 strategies.",
          "In a game where everyone sees everything, solve it by backward induction: start at the last decision nodes, pick the action that is best for the player moving there, replace each node by the resulting payoffs, and work back to the start. This gives the subgame-perfect equilibrium (SPE), where play is optimal from every node onward, not only along the path actually followed. A subgame is any part of the tree that starts at a single node and includes everything after it.",
          "Backward induction removes non-credible threats. Take an entry game: an Entrant chooses Out or In; after In, the Incumbent chooses Fight or Accommodate. Payoffs (Entrant, Incumbent): Out (0, 4), In then Fight (−1, 0), In then Accommodate (2, 2). If the Entrant enters, the Incumbent compares 0 with 2 and accommodates, so the Entrant, comparing 0 with 2, enters. The SPE is (In, Accommodate) with payoffs (2, 2). In normal form there is a second Nash equilibrium, (Out, Fight): staying out is a best reply to a threat of Fighting, and Fighting is a best reply (4 against 4) when no one enters. But the threat to fight is not credible, because after entry fighting pays 0 against 2 for accommodating, so this equilibrium is not subgame perfect.",
          "The lesson for strategy is that a threat or promise only matters if it is credible, meaning it is in the speaker's interest to carry it out when the time comes. Anyone who can change the game so that fighting becomes optimal, by committing in advance, changes the outcome. Here a credible commitment to fight would give the Incumbent 4 instead of 2. That is the value of commitment, the subject of the next lesson."
        ],
        worked: [
          { q: "Solve the entry game with payoffs (Entrant, Incumbent): Out (0, 4), In-Fight (−1, 0), In-Accommodate (1, 1). Find the SPE, then list the Nash equilibria of the normal form.", a: "After In, the Incumbent gets 0 from Fight and 1 from Accommodate, so it accommodates. The Entrant then compares Out (0) with In (1) and enters. SPE: (In, Accommodate) with payoffs (1, 1). Normal form: rows In and Out, columns Fight and Accommodate, payoffs In: (−1, 0), (1, 1); Out: (0, 4), (0, 4). Nash equilibria are (In, Accommodate) and (Out, Fight); only the first is subgame perfect." },
          { q: "A take-or-pass game has four nodes in order: Player 1, Player 2, Player 1, Player 2. Taking at node 1, 2, 3, 4 gives (1, 0), (0, 2), (3, 1), (2, 4); if Player 2 passes at node 4 the payoffs are (4, 3). Solve by backward induction.", a: "Node 4 (Player 2): take gives 4, pass gives 3, so take, giving (2, 4). Node 3 (Player 1): take gives 3, pass leads to (2, 4), which gives Player 1 only 2, so take, giving (3, 1). Node 2 (Player 2): take gives 2, pass leads to (3, 1), which gives Player 2 only 1, so take, giving (0, 2). Node 1 (Player 1): take gives 1, pass leads to (0, 2), which gives Player 1 0, so take. The SPE outcome is (1, 0): the game ends at once, although later payoffs are larger in total." }
        ],
        exercises: [
          { q: "A player has two decision nodes, with two actions at the first and three at the second. How many pure strategies does that player have?", a: "2 × 3 = 6, because a strategy names an action at each node." },
          { q: "Player 1 chooses Up or Down. Player 2 sees it and chooses L or R. Payoffs (1, 2): Up-L (3,1), Up-R (0,0), Down-L (1,2), Down-R (2,1). Find the SPE.", a: "After Up, Player 2 prefers L (1 > 0), giving (3, 1). After Down, Player 2 prefers L (2 > 1), giving (1, 2). Player 1 compares 3 and 1 and plays Up. SPE: Up, then L after either move; outcome (3, 1)." },
          { q: "In the entry game with In-Fight (−1, 0), In-Accommodate (1, 1), Out (0, 4), what would the Incumbent get if it could credibly commit to Fight? Would the Entrant enter?", a: "If the Entrant knows the Incumbent will Fight, entering pays −1 against 0 for staying out, so the Entrant stays out and the Incumbent gets 4 (against 1 without commitment)." },
          { q: "How many subgames does the entry game have, counting the whole game?", a: "Two: the whole game and the subgame starting at the Incumbent's node after In." },
          { q: "Why is (Out, Fight) a Nash equilibrium of the entry game but not subgame perfect?", a: "Given Out, the Incumbent's choice is never reached, so Fight costs nothing and is a best reply. But if In happened, Fight would pay less than Accommodate, so the plan is not optimal at that node." },
          { q: "In the take-or-pass game above, what do both players get if they cooperate by passing at nodes 1 to 3 and Player 2 takes at node 4, and why does the SPE not reach it?", a: "They reach (2, 4), which beats the SPE outcome (1, 0) for both players (2 > 1 and 4 > 0). But Player 1 would not pass at node 3, because taking there gives 3 against 2, so the plan unravels from the end." }
        ]
      },
      {
        title: "Lesson 2. Commitment and first-mover advantage (Stackelberg)",
        time: "4 hours",
        teach: [
          "Moving first can help when you can commit to your move and the other player must react. Stackelberg competition changes Cournot competition by letting one firm, the leader, choose its quantity first. The follower observes it and then chooses its best reply. The leader solves by backward induction: it knows the follower's best-reply rule and chooses the quantity that maximises its own profit given that rule.",
          "Take price P = 100 − q₁ − q₂ and unit cost 10. The follower's best reply is q₂ = (90 − q₁)/2. The leader's profit is q₁(90 − q₁ − q₂) = q₁(90 − q₁)/2, maximised at q₁ = 45. The follower then chooses q₂ = 22.5, the price is 100 − 67.5 = 32.5, the leader earns 45 × 22.5 = 1,012.5 and the follower 22.5 × 22.5 = 506.25. In simultaneous Cournot each firm earned 900. So the leader gains 112.5 from moving first, and the follower loses 393.75; total profit 1,518.75 falls below the Cournot total of 1,800.",
          "Why does the leader do better? By producing more (45 against 30), it credibly shrinks the follower's best reply (22.5 against 30). The leader can do this because the quantity is committed before the follower moves, and the follower, who is best replying, accepts it. Commitment is valuable exactly when it changes what the other side finds best to do.",
          "First-mover advantage is not universal. In sequential matching pennies, the second mover sees the first coin and simply matches or mismatches as desired and wins every time, so moving second is better. Whether to move first depends on whether your move gives information the other side can use against you or a commitment they must respect. In trading, the same logic explains why a firm that can visibly commit to a size (for example by posting resting orders) can change how others behave."
        ],
        worked: [
          { q: "Find the Stackelberg outcome with P = 100 − q₁ − q₂ and unit cost 10, and compare it with Cournot.", a: "Follower: q₂ = (90 − q₁)/2. Leader maximises q₁(90 − q₁)/2, so q₁ = 45, q₂ = 22.5, P = 32.5. Profits: leader 45 × 22.5 = 1,012.5, follower 22.5 × 22.5 = 506.25. Cournot had q = 30 each, P = 40, profit 900 each. The leader gains 112.5, the follower loses 393.75, and total output (67.5) exceeds Cournot's 60." },
          { q: "Matching pennies is played sequentially: the second player sees the first player's coin. Player 2 wins 1 on a mismatch and loses 1 on a match. What is the outcome?", a: "Player 2 simply mismatches whatever Player 1 chose, so Player 2 wins 1 every time and Player 1 gets −1. Seeing the move turns the simultaneous game, whose value was 0, into a sure win for the second mover." }
        ],
        exercises: [
          { q: "Stackelberg with P = 100 − q₁ − q₂ and zero cost. Find q₁, q₂, the price and each profit.", a: "Follower: q₂ = (100 − q₁)/2. Leader maximises q₁(100 − q₁)/2, so q₁ = 50, q₂ = 25, P = 25. Leader profit 50 × 25 = 1,250 and follower profit 25 × 25 = 625." },
          { q: "In the same zero-cost market, compare total output in Stackelberg, Cournot and monopoly.", a: "Stackelberg 75, Cournot 200/3 = 66.7, monopoly 50. More firms and more flexibility means more output and a lower price." },
          { q: "In that market, what does the leader gain from committing compared with Cournot?", a: "Cournot profit is (100/3)² = 1,111.1 and Stackelberg leader profit is 1,250, so the gain is 138.9." },
          { q: "With unit cost 10, by how much does the follower cut its quantity relative to Cournot, and why?", a: "From 30 to 22.5, a cut of 7.5. The leader's larger committed quantity (45) lowers the price, and the follower's best reply falls." },
          { q: "Why is a threat to flood the market not credible if it hurts the threatener more than giving in?", a: "A rational opponent expects the threatener to give in when the time comes, because carrying out the threat is not a best reply. Only a commitment that removes that choice makes the threat believable." },
          { q: "Give a game from this lesson where moving second is better, and explain.", a: "Sequential matching pennies: the second mover sees the first move and can always choose the winning response, so the first mover gets −1 for sure." }
        ]
      },
      {
        title: "Lesson 3. Bargaining: ultimatum and alternating offers",
        time: "5 hours",
        teach: [
          "Bargaining is a sequential game: players take turns proposing how to split a total of 1, and the other accepts or rejects. In the ultimatum game, Player 1 makes one offer and Player 2 accepts or rejects; rejection gives both nothing. By backward induction, if Player 2 accepts any positive amount, Player 1 offers the smallest positive amount and keeps almost everything. The proposer has all the power because the responder's only alternative is zero.",
          "Now let there be several rounds, with delay costly: a unit received one round later is worth only δ (the discount factor, between 0 and 1). With two rounds, Player A proposes in round 1. If B rejects, B proposes in round 2, and A will accept anything positive, so B would keep 1, worth δ × 1 = δ in round 1 units. So in round 1, A must offer B δ to be accepted, and keeps 1 − δ. With δ = 0.9, A keeps 0.1 and offers 0.9. Being second is an advantage here because the last proposer holds all the power.",
          "With three rounds (A, B, A proposing), the last proposer is A in round 3 and keeps 1. In round 2, B must offer A δ (the discounted value of round 3), so B keeps 1 − δ. In round 1, A must give B δ(1 − δ) and keeps 1 − δ + δ². For δ = 0.9 this is 1 − 0.9 + 0.81 = 0.91. The shares move back and forth with the number of rounds, and settle as the number of rounds grows.",
          "With no last round, Rubinstein's alternating-offers game has a unique subgame-perfect equilibrium in which agreement is immediate. The proposer's share x must satisfy x = 1 − δx: the responder would get δx by waiting and becoming the proposer, so the proposer offers δx and keeps 1 − δx, which equals x. So x = 1/(1 + δ). For δ = 0.9, the proposer keeps 0.526 and the responder gets 0.474. As δ approaches 1 (very patient players), the split approaches one half each. If players have different discount factors δ₁ and δ₂, Player 1's share as first proposer is (1 − δ₂)/(1 − δ₁δ₂), so the more patient player gets more."
        ],
        worked: [
          { q: "Two traders split 1 unit. In round 1 A proposes; if B rejects, B proposes in round 2 and A must accept; round 2 values are discounted by δ = 0.9. What does A offer and keep?", a: "In round 2, B can propose to keep everything and A accepts any positive amount, so rejecting is worth 0.9 × 1 = 0.9 to B. A must offer B 0.9, and keeps 0.1." },
          { q: "Alternating offers with no last round and δ = 0.9 for both. Find the first proposer's share and the responder's. Then find it for δ₁ = 0.9 (first proposer) and δ₂ = 0.8.", a: "Equal δ: x = 1/(1 + 0.9) = 0.526; the responder gets 0.474. Different δ: x = (1 − δ₂)/(1 − δ₁δ₂) = 0.2/(1 − 0.72) = 0.2/0.28 = 0.714." }
        ],
        exercises: [
          { q: "In an ultimatum game over 10 whole dollars, Player 2 accepts any offer of at least 1. What does Player 1 offer and keep?", a: "Offer 1 and keep 9." },
          { q: "Two-round bargaining with δ = 0.8, A proposing first. What does A keep?", a: "B's rejection value is 0.8, so A offers 0.8 and keeps 0.2." },
          { q: "Three-round bargaining (A, B, A) with δ = 0.9. What does A keep in round 1?", a: "1 − δ + δ² = 1 − 0.9 + 0.81 = 0.91, and B gets 0.09." },
          { q: "Infinite-horizon alternating offers: find the proposer's share for δ = 0.5 and δ = 0.9, and the limit as δ → 1.", a: "δ = 0.5: 1/1.5 = 2/3. δ = 0.9: 1/1.9 = 0.526. As δ → 1 the share tends to 1/2." },
          { q: "Why does a more patient player get a larger share?", a: "Waiting costs the patient player less, so their threat to reject and wait is stronger, which forces the other side to offer more to be accepted." },
          { q: "Why does the first proposer have an advantage in the infinite-horizon game even with equal patience?", a: "The proposer keeps 1/(1 + δ), which is more than one half for any δ below 1, because the responder can only wait one round and receive a discounted share of the proposer's role." }
        ]
      }
    ],
    checkpoint: {
      title: "Checkpoint: sequential games, commitment and bargaining",
      questions: [
        { q: "What is a strategy in a game tree?", a: "A complete plan naming an action at every node where the player might move, including nodes that are never reached." },
        { q: "What does backward induction produce, and why is it better than just finding a Nash equilibrium?", a: "A subgame-perfect equilibrium, where every player's plan is optimal at every node. It removes equilibria that rely on non-credible threats." },
        { q: "Entry game: Out (0, 4), In-Fight (−1, 0), In-Accommodate (2, 2). Give the SPE and payoffs.", a: "The Incumbent accommodates (2 > 0) and the Entrant enters (2 > 0), so (In, Accommodate) with payoffs (2, 2)." },
        { q: "Stackelberg with P = 100 − q₁ − q₂ and cost 10: leader quantity and profit?", a: "q₁ = 45 and profit 45 × 22.5 = 1,012.5 (follower q₂ = 22.5, profit 506.25)." },
        { q: "Why can commitment help the leader?", a: "A committed quantity changes the follower's best reply, so the follower backs off, which is good for the leader." },
        { q: "Two-round bargaining with δ = 0.75: what does the first proposer keep?", a: "1 − δ = 0.25 (offering 0.75 to the other player)." },
        { q: "Infinite-horizon alternating offers with δ = 0.8, same for both: proposer's share?", a: "1/(1 + 0.8) = 0.556." },
        { q: "Give one example where the second mover is better off.", a: "Sequential matching pennies, or two-round bargaining, where the last proposer holds the power." }
      ]
    }
  },
  {
    id: "repeated-games",
    stage: "dynamic-games",
    title: "Repeated games and cooperation",
    summary: "See when threats of future punishment can sustain cooperation that a single round cannot.",
    objective: "Compute the discount factor needed to sustain cooperation with a trigger strategy, explain why finite repetition unravels, and apply the idea to tacit collusion.",
    concepts: "Finite and infinitely repeated games; discounting and continuation probability; grim trigger and tit-for-tat; one-shot deviation check; folk theorem; tacit collusion in a Cournot market.",
    prerequisites: "Normal-form games, Nash equilibrium and sequential games.",
    lessons: [
      {
        title: "Lesson 1. Repeating the Prisoner's Dilemma",
        time: "4 hours",
        teach: [
          "A repeated game plays the same stage game many times, and players can condition today's move on past play. That opens the door to rewards and punishments that a one-shot game lacks. The payoffs are labelled as follows. In a Prisoner's Dilemma, T (temptation) is the payoff for defecting against a cooperator, R (reward) for mutual cooperation, P (punishment) for mutual defection and S (sucker) for cooperating against a defector, with T > R > P > S. A standard set is T = 5, R = 3, P = 1, S = 0.",
          "If the game is repeated a known, finite number of times, cooperation unravels. In the last round there is no future, so both players defect. Knowing that, the second-to-last round also has no future that depends on today's move, so both defect, and so on back to round one. By backward induction the only subgame-perfect outcome is defection in every round. Cooperation needs an unknown or unlimited horizon.",
          "Now let the game continue forever, with a discount factor δ between 0 and 1 (which can also be read as the probability that the game continues). Consider the grim trigger strategy: cooperate until anyone defects, then defect forever. Cooperating forever gives R/(1 − δ) = 3/(1 − δ). A single deviation gives T today, then P forever: T + δP/(1 − δ) = 5 + δ/(1 − δ). Cooperation is an equilibrium if 3/(1 − δ) ≥ 5 + δ/(1 − δ). Multiplying by (1 − δ): 3 ≥ 5(1 − δ) + δ, so 3 ≥ 5 − 4δ, giving δ ≥ 1/2. In general, δ ≥ (T − R)/(T − P).",
          "This one-shot deviation check, comparing the payoff from deviating once and then being punished with the payoff from continuing, is the basic tool. A large temptation T, a weak punishment P, or a low δ (impatient players or a game likely to end) all make cooperation harder to sustain. Tit-for-tat, which copies the opponent's last move, also sustains cooperation for patient players and performed well in Axelrod's tournaments, because it is nice, retaliates, forgives and is easy to read."
        ],
        worked: [
          { q: "With T = 5, R = 3, P = 1, S = 0, find the smallest δ at which grim trigger sustains cooperation, and check δ = 0.4 and δ = 0.6.", a: "δ ≥ (T − R)/(T − P) = 2/4 = 0.5. At δ = 0.4: cooperating gives 3/0.6 = 5.0, deviating gives 5 + 0.4/0.6 = 5.667, so deviation pays and cooperation fails. At δ = 0.6: cooperating gives 3/0.4 = 7.5, deviating gives 5 + 0.6/0.4 = 6.5, so cooperation holds." },
          { q: "Show that a Prisoner's Dilemma repeated exactly three times has no cooperation in any round.", a: "In round 3 there is no future, so defecting is dominant for both. Given that, round 2's choice cannot affect round 3, so defecting is dominant again. The same argument applies to round 1. The unique subgame-perfect outcome is defection in all three rounds." }
        ],
        exercises: [
          { q: "T = 8, R = 4, P = 2. Find the grim-trigger threshold δ.", a: "(T − R)/(T − P) = 4/6 = 0.667." },
          { q: "If each round the game continues with probability 0.4 and there is no other discounting, can cooperation be sustained in the game with T = 5, R = 3, P = 1?", a: "No. δ = 0.4 is below the threshold 0.5, so deviating pays." },
          { q: "Over 5 rounds, Tit-for-tat plays Always-defect. Find each player's total payoff with T = 5, R = 3, P = 1, S = 0. Compare with Tit-for-tat against Tit-for-tat.", a: "Round 1: TFT cooperates and gets 0, Always-defect gets 5. Rounds 2 to 5: both defect, 1 each. TFT total = 0 + 4 = 4 and Always-defect total = 5 + 4 = 9. TFT against TFT: 3 × 5 = 15 each." },
          { q: "Why does knowing the exact last round destroy cooperation in the finitely repeated Prisoner's Dilemma?", a: "Defection is dominant in the last round, which removes any future reward for cooperating in the round before, and the argument repeats back to round one." },
          { q: "What happens to the threshold (T − R)/(T − P) if the punishment P rises towards R?", a: "The denominator T − P shrinks, so the threshold rises towards 1: a mild punishment makes cooperation harder to sustain." },
          { q: "Why is Tit-for-tat easier to understand than a complicated strategy, and why does that matter?", a: "Opponents can quickly see that cheating is answered by cheating, and that cooperation is rewarded. A clear rule makes the threat credible and the cooperation stable." }
        ]
      },
      {
        title: "Lesson 2. The folk theorem and tacit collusion",
        time: "4 hours",
        teach: [
          "The folk theorem says that in an infinitely repeated game, almost any outcome in which every player gets more than their minmax payoff can be sustained as a subgame-perfect equilibrium if players are patient enough. A player's minmax payoff is the lowest payoff the others can hold that player to, while the player best replies. In the Prisoner's Dilemma with T = 5, R = 3, P = 1, S = 0, the minmax payoff is 1, so any average payoff above 1 that is feasible can be sustained. The message is that repetition creates many equilibria, and the theory alone does not pick which one is played.",
          "A concrete application is tacit collusion in a market. Two firms with P = 100 − q₁ − q₂ and unit cost 10 can each produce half the monopoly output, 22.5, and earn 1,012.5 each. A firm that deviates, best replying to 22.5, produces (90 − 22.5)/2 = 33.75 and earns 33.75 × (100 − 22.5 − 33.75 − 10) = 1,139.06. After a deviation, both revert to the Cournot outcome, 900 each, forever. Cooperation is sustained if 1,012.5/(1 − δ) ≥ 1,139.06 + 900δ/(1 − δ), so δ ≥ (1,139.06 − 1,012.5)/(1,139.06 − 900) = 126.56/239.06 = 0.529.",
          "The threshold depends on the shape of the payoffs, not their scale. With zero cost the numbers change: each cooperating firm earns 1,250, a deviator produces 37.5 and earns 1,406.25, and the Cournot payoff is 1,111.1, but the threshold is (1,406.25 − 1,250)/(1,406.25 − 1,111.1) = 0.529 again. Collusion is harder with more firms, since each firm's share of the collusive profit shrinks while the gain from undercutting stays large, and easier when deviations are quickly observed and punished.",
          "In trading, the same logic explains why market makers sometimes keep spreads wider than competition would force: if undercutting is seen quickly and the rivals respond, the short-term gain from undercutting is smaller than the long-term loss. It also explains why such arrangements can collapse when markets become fast, fragmented or anonymous, since a lower effective δ weakens the punishment. (Explicit collusion is illegal; this is only the logic of why tacit patterns can be fragile.)"
        ],
        worked: [
          { q: "Two firms, P = 100 − q₁ − q₂, unit cost 10. They collude at 22.5 each. Find the deviation profit, the Cournot profit and the minimum δ for grim-trigger collusion.", a: "Collusion profit: 22.5 × (100 − 45 − 10) = 1,012.5. A deviator best replies to 22.5 with q = (90 − 22.5)/2 = 33.75 and earns 33.75 × (100 − 56.25 − 10) = 33.75 × 33.75 = 1,139.06. Cournot profit is 900. The threshold is (1,139.06 − 1,012.5)/(1,139.06 − 900) = 0.529." },
          { q: "Repeat with zero cost, P = 100 − q₁ − q₂. Is the threshold the same?", a: "Collusion: 25 each, profit 25 × 50 = 1,250. Deviation: q = (100 − 25)/2 = 37.5, profit 37.5 × (100 − 62.5) = 1,406.25. Cournot: (100/3)² = 1,111.1. Threshold = 156.25/295.14 = 0.529. It is the same, because every profit scales with the square of (demand intercept − unit cost), and the threshold is a ratio of profit differences, so the scale cancels." }
        ],
        exercises: [
          { q: "What is the minmax payoff of the Prisoner's Dilemma with T = 5, R = 3, P = 1, S = 0, and what does the folk theorem say about payoffs above it?", a: "1, from the opponent always defecting. Any feasible payoff above 1 can be sustained as an equilibrium for patient enough players." },
          { q: "Two firms collude at 25 each with zero cost and demand 100 − q₁ − q₂. What is the profit gain from deviating once?", a: "1,406.25 − 1,250 = 156.25 in the deviation round." },
          { q: "In the same market, how much does a firm lose per round forever after the punishment starts (compared with collusion)?", a: "1,250 − 1,111.1 = 138.9 per round." },
          { q: "Why does collusion become harder as the number of firms grows?", a: "Each firm's share of the collusive profit shrinks while the gain from undercutting stays large, so the discount factor needed rises." },
          { q: "Explain how faster detection of cheating affects the threshold δ.", a: "Quicker detection means the punishment starts sooner, which reduces the profit from a deviation and lowers the δ needed for cooperation." },
          { q: "The folk theorem allows many equilibria. Why is that a limitation for prediction?", a: "Theory alone does not tell which equilibrium will be played, so extra information about conventions, history or the players' goals is needed to predict an outcome." }
        ]
      }
    ],
    checkpoint: {
      title: "Checkpoint: repeated games and cooperation",
      questions: [
        { q: "Why does a finitely repeated Prisoner's Dilemma end in constant defection?", a: "Defection is dominant in the last round, and backward induction removes any reason to cooperate in each earlier round." },
        { q: "State the grim-trigger condition for T, R, P.", a: "δ ≥ (T − R)/(T − P)." },
        { q: "T = 6, R = 4, P = 2: threshold δ?", a: "(6 − 4)/(6 − 2) = 0.5." },
        { q: "What does the folk theorem say, in one sentence?", a: "In an infinitely repeated game with patient players, any feasible payoff above each player's minmax payoff can be sustained as a subgame-perfect equilibrium." },
        { q: "What is a one-shot deviation check?", a: "Comparing the payoff from deviating once and then being punished with the payoff from continuing to follow the strategy." },
        { q: "A duopoly collusion threshold is 0.529. Can it be sustained if δ = 0.5? If δ = 0.6?", a: "No at 0.5 (below 0.529); yes at 0.6." },
        { q: "Tit-for-tat against Always-defect for 5 rounds: payoffs with T = 5, R = 3, P = 1, S = 0?", a: "Tit-for-tat 4, Always-defect 9." },
        { q: "Name two things that make tacit collusion harder to sustain.", a: "More firms, a lower discount factor (impatience or a likely end), a bigger temptation to undercut, a weaker punishment, or slow detection of cheating." }
      ]
    }
  },
  {
    id: "incomplete-information-and-adverse-selection",
    stage: "information-and-auctions",
    title: "Incomplete information and adverse selection",
    summary: "Model what happens when one side knows more, and see how that creates lemons markets and bid-ask spreads.",
    objective: "Solve a Bayesian game, explain why adverse selection can unravel a market, and derive the Glosten–Milgrom bid, ask and spread and how quotes update after trades.",
    concepts: "Types, beliefs and Bayesian Nash equilibrium; private information and its value; the market for lemons; pooling and unravelling; Glosten–Milgrom quotes; spread as compensation for informed trading; price updating as a martingale.",
    prerequisites: "Normal-form and sequential games; Bayes' rule.",
    lessons: [
      {
        title: "Lesson 1. Bayesian games and private information",
        time: "4 hours",
        teach: [
          "In many games a player knows something the others do not, such as their own cost, their valuation or whether they hold inside information. We model this by giving each player a type, a piece of private information, and by letting everyone hold beliefs about the others' types, usually a common prior probability distribution. A strategy is now a function: it says what to do for each possible type of the player. A Bayesian Nash equilibrium is a set of such strategies in which every type of every player maximises expected payoff, given the other players' strategies and the beliefs.",
          "A standard example is Cournot competition with an unknown cost. Price is P = 100 − q₁ − q₂. Firm 1 has unit cost 10 and knows it. Firm 2's unit cost is 10 (low) or 30 (high), each with probability 1/2, and firm 2 knows its own cost while firm 1 does not. Each type of firm 2 best replies to q₁: the low type chooses (90 − q₁)/2 and the high type (70 − q₁)/2. Firm 1 cannot see the type, so it best replies to firm 2's expected quantity E[q₂]: q₁ = (90 − E[q₂])/2.",
          "Solving, E[q₂] = ((90 − q₁)/2 + (70 − q₁)/2)/2 = (80 − q₁)/2, so q₁ = (90 − (80 − q₁)/2)/2 = 25 + q₁/4, giving q₁ = 33.33. Then the low type produces 28.33 and the high type 18.33. Profits follow: the low type, facing price 100 − 33.33 − 28.33 = 38.33, earns 28.33 × (38.33 − 10) = 802.8; the high type, facing price 48.33, earns 18.33 × (48.33 − 30) = 336.1; and firm 1 earns 33.33 × (100 − 33.33 − 23.33 − 10) = 1,111.1 in expectation.",
          "Private information has value and has consequences. Each type of firm 2 adjusts its quantity to its own cost, and firm 1, which cannot see the cost, has to commit to a quantity that is good on average. In markets this is the basic reason that uninformed parties (market makers, insurers, buyers) must protect themselves against the types they cannot observe, which leads directly to the next two lessons."
        ],
        worked: [
          { q: "Firm 1 has cost 10. Firm 2's cost is 10 or 30 with equal probability and is known only to firm 2. Demand is P = 100 − q₁ − q₂. Find the Bayesian Nash equilibrium quantities.", a: "Firm 2's best replies are q₂ = (90 − q₁)/2 (low cost) and (70 − q₁)/2 (high cost). Firm 1 best replies to the average: q₁ = (90 − E[q₂])/2 with E[q₂] = (80 − q₁)/2. This gives q₁ = 25 + q₁/4, so q₁ = 33.33, and q₂ = 28.33 (low type) and 18.33 (high type)." },
          { q: "In that equilibrium find the profit of each type of firm 2 and the expected profit of firm 1.", a: "Low type: price 100 − 33.33 − 28.33 = 38.33, profit 28.33 × 28.33 = 802.8. High type: price 100 − 33.33 − 18.33 = 48.33, profit 18.33 × 18.33 = 336.1. Firm 1: E[q₂] = 23.33, so expected profit is 33.33 × (100 − 33.33 − 23.33 − 10) = 33.33 × 33.33 = 1,111.1." }
        ],
        exercises: [
          { q: "In the Bayesian Cournot game, how many numbers make up firm 2's strategy and why?", a: "Two, one quantity for each type (low cost and high cost), because a strategy says what to do for each type." },
          { q: "Given E[q₂] = 23.33, what is firm 1's best reply?", a: "q₁ = (90 − 23.33)/2 = 33.33." },
          { q: "Change the prior: firm 2 has high cost with probability 1/4 and low cost with probability 3/4. Find q₁ and each type's quantity.", a: "E[q₂] = (85 − q₁)/2. Then q₁ = (90 − E[q₂])/2 = 23.75 + q₁/4, so q₁ = 31.67. The low type produces (90 − 31.67)/2 = 29.17 and the high type (70 − 31.67)/2 = 19.17." },
          { q: "Why does the high-cost type produce less?", a: "A higher unit cost lowers the profit margin on each unit, so the best-reply quantity (a − c − q₁)/2 falls." },
          { q: "A player has two types and two actions per type. How many pure strategies does that player have?", a: "2 × 2 = 4, because a strategy picks an action for each type." },
          { q: "Why might a firm try to hide private cost information from rivals?", a: "Rivals best reply to what they believe about it, so revealing a low cost can make them cut output or retaliate, while keeping it hidden preserves the current balance." }
        ]
      },
      {
        title: "Lesson 2. Adverse selection and the market for lemons",
        time: "4 hours",
        teach: [
          "Adverse selection arises when one side of a trade knows more about quality than the other, and the people who are most willing to trade at a given price are those for whom trading is least good for the uninformed side. Akerlof's market for lemons is the classic case: sellers know the quality of a used car and buyers do not. A buyer who knows only the average quality will pay a price based on the average, but good cars are worth more to their owners than that price, so owners of good cars withdraw. The average quality of cars still on sale then falls, the price falls with it, and more owners withdraw.",
          "Take a market with 40% good cars and 60% lemons. A good car is worth 10,000 to its seller and 12,000 to a buyer; a lemon is worth 4,000 to its seller and 5,000 to a buyer. If everyone sold, a buyer who cannot tell them apart values a random car at 0.4 × 12,000 + 0.6 × 5,000 = 7,800. That price is below the 10,000 that good-car owners require, so good cars stay off the market. Only lemons are left, and the price settles between 4,000 and 5,000. Trades that would benefit both sides (a good car moving to a buyer who values it at 12,000) do not happen.",
          "The mechanism generalises. Suppose quality q is uniform on [0, 1], a seller values a car at q and a buyer at 1.5q. At price p, only cars with q ≤ p are offered, so their average quality is p/2 and the buyer values them at 1.5 × p/2 = 0.75p, which is less than p. No positive price survives, and the market collapses even though every car is worth more to buyers than to sellers. Whether a market survives depends on how large the buyer's premium is and how much of the supply is good. The same logic appears in insurance, where people who expect high claims buy more, driving up premiums and pushing out the low-risk customers.",
          "Markets develop remedies: warranties, inspections, certification and reputation, which let sellers signal quality or reduce the uninformed side's risk. In trading, the same problem faces anyone quoting prices. The people who take your quote are partly those who know the price is about to move, so a quote that looks profitable on average loses money to informed traders. The compensation for this risk is the bid-ask spread, the subject of the next lesson."
        ],
        worked: [
          { q: "40% of cars are good (seller values 10,000, buyer 12,000) and 60% are lemons (seller 4,000, buyer 5,000). Do good cars trade at a single price? What is the minimum share of good cars at which they would?", a: "A buyer who cannot tell cars apart values the pool at 12,000g + 5,000(1 − g), where g is the share of good cars. At g = 0.4 this is 7,800, below the 10,000 good sellers need, so good cars do not trade. They trade if 12,000g + 5,000(1 − g) ≥ 10,000, that is 7,000g ≥ 5,000, so g ≥ 5/7 = 0.714." },
          { q: "Quality q is uniform on [0, 1]. Sellers value a car at q and buyers at 1.5q. Show that no positive price clears the market.", a: "At price p, only cars with q ≤ p are offered, with average quality p/2. A buyer values them at 1.5 × p/2 = 0.75p, which is below p for any p > 0, so buyers lose money at every positive price and the market unravels." }
        ],
        exercises: [
          { q: "Same car market with 70% good cars. Do good cars trade? And with 80%?", a: "Pool value at 70%: 0.7 × 12,000 + 0.3 × 5,000 = 9,900, below 10,000, so no. At 80%: 0.8 × 12,000 + 0.2 × 5,000 = 10,600, above 10,000, so yes." },
          { q: "Quality is uniform on [0, 1], sellers value at q and buyers at 3q. Does the market clear?", a: "At price p the offered cars average p/2, and buyers value them at 3 × p/2 = 1.5p, above p. Buyers gain at any price, so trade occurs; at p = 1 every car is sold." },
          { q: "Buyers value at 2q instead. What happens?", a: "The pool is worth 2 × p/2 = p at price p, exactly break-even for buyers at every price: a knife-edge case where the market just survives." },
          { q: "An insurer covers a population in which 70% have expected claims of 1,000 and 30% have 5,000. What premium breaks even if everyone buys? What happens if the low-risk people will pay at most 1,200?", a: "Break-even is 0.7 × 1,000 + 0.3 × 5,000 = 2,200. The low-risk people value cover at only 1,200, so they leave, the pool becomes the high-risk group, and the break-even premium rises to 5,000. That is the adverse-selection spiral." },
          { q: "Name two remedies for adverse selection in a used-car market.", a: "Warranties (the seller bears the risk of a bad car) and independent inspections or certification (which reveal quality to the buyer)." },
          { q: "Explain how adverse selection hits a market maker.", a: "Traders who know the price is about to move are more likely to hit a quote, so fills are biased towards trades that lose money. The market maker must widen the spread to cover those losses." }
        ]
      },
      {
        title: "Lesson 3. Glosten–Milgrom: where the bid-ask spread comes from",
        time: "5 hours",
        teach: [
          "The Glosten–Milgrom model turns adverse selection into a precise formula for the spread. An asset is worth V = 1 or V = 0, each with probability 1/2. A competitive market maker posts a bid and an ask, and then one trader arrives. With probability μ the trader is informed: they know V, buy if V = 1 and sell if V = 0. With probability 1 − μ the trader is uninformed and buys or sells with probability 1/2 each. Competition drives the market maker's expected profit to zero on each trade, so each quote equals the expected value of the asset given the trade it attracts.",
          "Compute the ask. The probability of a buy is (1 + μ)/2 if V = 1 (informed buyers plus half the uninformed) and (1 − μ)/2 if V = 0 (only uninformed buyers). By Bayes' rule with equal priors, P(V = 1 | buy) = ((1 + μ)/2)/((1 + μ)/2 + (1 − μ)/2) = (1 + μ)/2. So the ask is (1 + μ)/2 and, by symmetry, the bid is (1 − μ)/2. With μ = 0.2 the quotes are 0.4 and 0.6, so the spread is 0.2, equal to μ. A market maker selling at 0.6 wins 0.6 when V = 0 (probability 0.4) and loses 0.4 when V = 1 (probability 0.6): 0.4 × 0.6 − 0.6 × 0.4 = 0, so the expected profit is zero.",
          "Quotes then move with the order flow. A buy is evidence that V is high, so the market maker raises its belief. After one buy, P(V = 1) = 0.6. After two buys, P(V = 1) = 0.36/(0.36 + 0.16) = 0.692, and the next ask is the probability of V = 1 given a third buy, 0.771. A sale after a buy pushes the belief back to 0.5. The expected value of the asset given the history is a martingale: it moves only when new information arrives, and on average it does not drift. Trades therefore have price impact, and the impact is larger when the share of informed traders is higher.",
          "The model says three things. The spread is wider when more traders are informed (μ larger), tends to zero as μ falls to zero, and reaches the full width of the value range as μ approaches 1, at which point no trade is possible. Uninformed traders pay the spread, and informed traders profit from it, so the spread is a transfer from the uninformed. And quotes must respond to trade direction. These are the foundations of the quoting rules in the Market Making course in Quant Trading."
        ],
        worked: [
          { q: "V is 0 or 1 with equal probability. A fraction μ = 0.2 of traders is informed and the rest trade randomly. Find the bid, ask and spread, and check that the market maker breaks even on a sale at the ask.", a: "P(buy | V=1) = (1 + 0.2)/2 = 0.6 and P(buy | V=0) = 0.4. So ask = P(V=1 | buy) = 0.6, and by symmetry bid = 0.4, spread 0.2. Selling at 0.6: if V = 1 (probability 0.6) the market maker loses 0.4, and if V = 0 (probability 0.4) it gains 0.6. Expected profit = 0.4 × 0.6 − 0.6 × 0.4 = 0." },
          { q: "After two consecutive buys, with μ = 0.2, what is the belief that V = 1 and the next ask?", a: "Belief after two buys: 0.6²/(0.6² + 0.4²) = 0.36/0.52 = 0.692. The next ask is P(V = 1 | three buys) = 0.6³/(0.6³ + 0.4³) = 0.216/0.280 = 0.771." }
        ],
        exercises: [
          { q: "Find the bid, ask and spread when μ = 0.5.", a: "Ask = (1 + 0.5)/2 = 0.75, bid = 0.25, spread 0.5." },
          { q: "Find the bid, ask and spread when μ = 0.1.", a: "Ask 0.55, bid 0.45, spread 0.1." },
          { q: "What happens to the spread as μ goes to 0 and as μ goes to 1?", a: "At μ = 0 the spread is 0 (no information risk). As μ goes to 1 the spread approaches 1, the whole value range, and no one would trade at those quotes." },
          { q: "After a buy and then a sale (μ = 0.2), what is the belief that V = 1?", a: "Back to 0.5. The buy and the sale are equally likely under both values in the symmetric model, so they cancel." },
          { q: "Prior P(V = 1) = 0.6 and μ = 0.2. What is the ask?", a: "P(buy | V=1) = 0.6 and P(buy | V=0) = 0.4. Ask = 0.6 × 0.6/(0.6 × 0.6 + 0.4 × 0.4) = 0.36/0.52 = 0.692." },
          { q: "Why do uninformed traders lose money on average in this model, and who gains?", a: "They pay the spread and trade at prices that carry the information of informed traders. The informed traders, who know V, buy below it or sell above it and earn the difference." }
        ]
      }
    ],
    checkpoint: {
      title: "Checkpoint: incomplete information and adverse selection",
      questions: [
        { q: "What is a type, and what is a strategy in a Bayesian game?", a: "A type is a piece of private information. A strategy gives an action for each type." },
        { q: "Define a Bayesian Nash equilibrium.", a: "Strategies for every type of every player such that each type maximises expected payoff given the others' strategies and the beliefs about types." },
        { q: "Why does adverse selection make good cars leave the used-car market?", a: "Buyers pay for average quality, which is below what owners of good cars need, so good cars withdraw, lowering average quality further." },
        { q: "In the car market with buyer values 12,000 and 5,000 and seller values 10,000 and 4,000, what share of good cars is needed for good cars to trade at one price?", a: "At least 5/7 = 0.714." },
        { q: "Glosten–Milgrom with μ = 0.3: bid, ask and spread?", a: "Ask = 0.65, bid = 0.35, spread 0.3." },
        { q: "With μ = 0.2, what is the belief after one buy?", a: "0.6." },
        { q: "Why is the conditional expected value of the asset a martingale?", a: "It changes only when new information (a trade) arrives and has no predictable drift: the average of the updated belief equals the current belief." },
        { q: "Who pays the spread in Glosten–Milgrom and who receives it?", a: "Uninformed traders pay it; informed traders' profits come from it, and the market maker only breaks even." }
      ]
    }
  },
  {
    id: "auctions-and-winners-curse",
    stage: "information-and-auctions",
    title: "Auctions and the winner's curse",
    summary: "Work out how to bid in standard auctions and why winning can mean you overpaid.",
    objective: "Show that truthful bidding is optimal in a second-price auction, derive equilibrium bids and revenue in a first-price auction, and quantify the winner's curse in a common-value auction.",
    concepts: "Private and common values; first-price, second-price, English and Dutch auctions; dominant strategy bidding; equilibrium bid shading; revenue equivalence; winner's curse and bid adjustment.",
    prerequisites: "Bayesian games and expected value; basic calculus.",
    lessons: [
      {
        title: "Lesson 1. Auction formats and the second-price auction",
        time: "4 hours",
        teach: [
          "An auction sells an item to the highest bidder by a stated rule. In a first-price sealed-bid auction each bidder submits one bid, the highest wins and pays their own bid. In a second-price (Vickrey) auction the highest bidder wins but pays the second-highest bid. An English auction raises the price until one bidder remains; a Dutch auction lowers it until someone accepts. With private values, each bidder knows their own value v for the item and it does not depend on what others know.",
          "The second-price auction has a simple best strategy: bid your true value. Let m be the highest rival bid. If you bid b, you win when b > m and pay m, so your surplus is v − m. Bidding your value v wins exactly when v > m, that is, exactly when the surplus is positive. Bidding higher than v wins additionally when v < m < b, where you pay more than the item is worth to you. Bidding lower than v loses when b < m < v, giving up a positive surplus. So bidding v is at least as good as any other bid whatever the rivals do: it is a dominant strategy.",
          "Take bidders with values 50, 70 and 60. All bid truthfully. The bidder with value 70 wins and pays 60, the second-highest bid, so their surplus is 10. Notice that the price is set by a rival's bid, not your own, which is why there is no benefit to shading your bid below your value. An English auction, where bidders drop out when the price reaches their value, gives the same outcome: the last rival drops out at 60, and the winner pays 60.",
          "Second-price rules appear in many real systems, including sponsored search advertising. Their value is that they make bidding simple: no one needs to guess what rivals will do. First-price auctions, which are more common in practice, require bidders to shade their bids, as the next lesson shows."
        ],
        worked: [
          { q: "Three bidders with values 50, 70 and 60 bid truthfully in a second-price auction. Who wins, what is paid, and what is the winner's surplus?", a: "The bidder with value 70 wins and pays the second-highest bid, 60. The surplus is 70 − 60 = 10. The other bidders pay and earn nothing." },
          { q: "Your value is 70. A rival bids 65. Compare bidding 70, 60 and 80 in a second-price auction. Then repeat with a rival bid of 75.", a: "Rival bids 65: bid 70 wins at price 65 (surplus 5); bid 60 loses (surplus 0); bid 80 wins at 65 (surplus 5). Rival bids 75: bid 70 loses (0); bid 60 loses (0); bid 80 wins at 75 and loses 5. Bidding 70 never does worse than the alternatives." }
        ],
        exercises: [
          { q: "In a second-price auction your value is 40 and the highest rival bid is 35. What do you pay and gain if you bid truthfully?", a: "You win and pay 35, for a surplus of 5." },
          { q: "Your value is 40 and the highest rival bid is 45. What happens if you bid truthfully, and what would you lose by bidding 50?", a: "Truthfully you lose, with surplus 0. Bidding 50 would win at 45 and give a surplus of 40 − 45 = −5." },
          { q: "In an English auction with values 55, 80 and 65, at what price does it end and who wins?", a: "The bidder with value 65 drops out at 65, and the bidder with value 80 wins at 65, matching the second-price outcome." },
          { q: "Why does shading a bid below your value never help in a second-price auction?", a: "The price you pay depends on the rival's bid, not yours. Shading only risks losing auctions you could have won with positive surplus." },
          { q: "In a first-price auction with values 50 and 70, if both bid their true values, what is the winner's surplus? Why would the winner want to bid lower?", a: "The winner (70) pays 70 and gets a surplus of 0. By bidding less (but above 50) they would still win and earn a positive surplus, so truthful bidding is not an equilibrium." }
        ]
      },
      {
        title: "Lesson 2. First-price auctions and revenue equivalence",
        time: "5 hours",
        teach: [
          "In a first-price auction you pay what you bid, so bidding your value guarantees zero surplus. You trade off two effects: a lower bid raises your surplus when you win but lowers the chance of winning. Take two bidders whose values are independent and uniform on [0, 1]. Suppose the rival bids half their value. A bid b wins if the rival's value is below 2b, which has probability 2b. Your expected surplus with value v is (v − b) × 2b. Setting the derivative 2v − 4b to zero gives b = v/2, so bidding half your value is a best reply to a rival who does the same. That is a Bayesian Nash equilibrium.",
          "For a bidder with value v = 0.8, the equilibrium bid is 0.4, the probability of winning is 0.8 and the expected surplus is (0.8 − 0.4) × 0.8 = 0.32. With n bidders, uniform values, the equilibrium bid is b = (n − 1)v/n: you shade more when there are few rivals and bid closer to your value when there are many. With n = 3, a bidder with value 0.9 bids 0.6.",
          "Revenue equivalence says that, for private independent values and risk-neutral bidders, any standard auction in which the highest-value bidder wins and the lowest type expects zero surplus gives the seller the same expected revenue. Check it for two bidders: in the first-price auction the winning bid is half the higher value, whose expectation is (1/2) × (2/3) = 1/3. In the second-price auction the price is the lower of the two values, whose expectation is also 1/3. With n bidders both formats give (n − 1)/(n + 1): 1/3 for n = 2, 1/2 for n = 3, and 2/3 for n = 5.",
          "Revenue equivalence has limits. It fails if bidders are risk averse, if values are correlated, or if there are reserve prices or collusion. But it explains why formats that look very different give the same average revenue, and why the seller's real levers are the number of bidders and the reserve price, not the choice among standard formats."
        ],
        worked: [
          { q: "Two bidders with values uniform on [0, 1] bid half their value in a first-price auction. Check that bidding v/2 is a best reply for value v = 0.8, and find the expected surplus.", a: "If the rival bids half their value, a bid b wins when the rival's value is below 2b, with probability 2b. Expected surplus is (0.8 − b) × 2b, whose derivative 1.6 − 4b is zero at b = 0.4. At b = 0.4 the win probability is 0.8 and the expected surplus is 0.4 × 0.8 = 0.32." },
          { q: "Check revenue equivalence for n = 3 bidders with uniform values.", a: "First-price: the winner bids (2/3) × the highest value, and the expected highest of three uniforms is 3/4, so revenue is (2/3)(3/4) = 1/2. Second-price: the price is the second-highest of three, whose expectation is 1/2. Both give 1/2, matching (n − 1)/(n + 1) = 2/4." }
        ],
        exercises: [
          { q: "Three bidders have uniform values. What does a bidder with value 0.9 bid in a first-price auction?", a: "(n − 1)v/n = (2/3) × 0.9 = 0.6." },
          { q: "Expected seller revenue with five bidders, uniform values?", a: "(n − 1)/(n + 1) = 4/6 = 2/3." },
          { q: "Why do bids get closer to values as the number of bidders grows?", a: "With more rivals, a low bid is very likely to lose, so the gain from shading is outweighed by the loss in win probability and bidders shade less." },
          { q: "Two bidders, uniform values. What bid and win probability does value 0.5 have, and the expected surplus?", a: "Bid 0.25, win probability 0.5, expected surplus (0.5 − 0.25) × 0.5 = 0.125." },
          { q: "Give two conditions under which revenue equivalence can fail.", a: "Risk-averse bidders, correlated values, a reserve price, or collusion among bidders." },
          { q: "Two bidders, uniform values. Show the expected revenue is the same in the first-price and the second-price auction.", a: "First-price: the winner bids half the higher value, and the expected higher value is 2/3, so the revenue is 1/3. Second-price: the price is the lower value, whose expectation is 1/3. Both equal 1/3." }
        ]
      },
      {
        title: "Lesson 3. Common values and the winner's curse",
        time: "4 hours",
        teach: [
          "In a common-value auction the item is worth the same to everyone, but nobody knows the value exactly: each bidder has a noisy estimate. A jar of coins, an oil lease and a block of shares are examples. Here, winning carries bad news. The winner is the bidder with the highest estimate, and the highest estimate is likely to be one with a positive error. If everyone bids their own estimate, the winner pays more than the item is worth on average. This is the winner's curse.",
          "The size of the curse can be computed. Suppose each of n bidders sees a signal s = V + ε, where the error ε is uniform on [−10, 10] and independent across bidders. The winner is the one with the highest signal, and their error is the largest of n errors. The expected maximum of n uniform [−10, 10] errors is 10(n − 1)/(n + 1). For n = 2 it is 3.33, for n = 5 it is 6.67 and for n = 10 it is 8.18; as n grows it approaches 10. So a naive bidder who bids their own signal overpays by that amount on average when they win.",
          "The remedy is to bid as if you had already won, to condition on winning. A bidder should assume that, if they win, their own estimate is probably too high, and shade the bid down accordingly. The more bidders there are and the noisier the signals, the larger the shading needed. Bidders who ignore this lose money on average even though every one of them is unbiased before the auction.",
          "The same logic appears throughout trading. When your order is filled it is partly because others valued the trade less than you did; when a strategy back-test looks best out of many candidates it has probably benefited from luck; and when you post a bid, being hit tells you the seller may know something. In each case, the event of winning or being filled carries information that must be taken into account before you act."
        ],
        worked: [
          { q: "Five bidders see signals equal to the true value plus an independent error, uniform on [−10, 10]. If each bids their own signal, by how much does the winner overpay on average?", a: "The winner's error is the maximum of five errors, with expectation 10(n − 1)/(n + 1) = 10 × 4/6 = 6.67. The winner overpays by 6.67 on average." },
          { q: "How does the curse change with 10 bidders, and with errors uniform on [−20, 20] and 5 bidders?", a: "With 10 bidders and errors in [−10, 10]: 10 × 9/11 = 8.18. With errors in [−20, 20] and 5 bidders: 20 × 4/6 = 13.33. More bidders and noisier signals both make the curse larger." }
        ],
        exercises: [
          { q: "Two bidders, errors uniform on [−10, 10], naive bidding. Expected overpayment?", a: "10 × (2 − 1)/(2 + 1) = 3.33." },
          { q: "Why does the winner's curse not arise in a private-value auction?", a: "Each bidder's value is their own and does not depend on others' information, so learning that you won says nothing about your value." },
          { q: "What happens to the curse as the number of bidders goes to infinity (errors uniform on [−10, 10])?", a: "The expected maximum error tends to 10, the top of the range, so the overpayment approaches 10." },
          { q: "If you subtract the expected winner's error from your signal before bidding in the five-bidder example, what happens to the average overpayment?", a: "The bid is signal − 6.67. On average the winner's signal is V + 6.67, so the bid equals V on average and the average overpayment disappears (you would still shade a little more to earn a profit)." },
          { q: "Give one trading example of a winner's curse.", a: "Being filled on a resting order often means the market moved against you, or the strategy with the best back-test out of many was selected partly because of luck, so its live results are worse." },
          { q: "Why is a bid based on the unconditional estimate wrong in a common-value auction?", a: "The bid wins only in some states of the world, namely those where your estimate was high relative to rivals. The right estimate is conditional on winning, which is lower." }
        ]
      }
    ],
    checkpoint: {
      title: "Checkpoint: auctions and the winner's curse",
      questions: [
        { q: "In a second-price auction, what is the best bidding strategy and why?", a: "Bid your true value. It is a dominant strategy because the price you pay depends on the rival's bid, so shading only loses profitable wins and overbidding adds unprofitable ones." },
        { q: "Values 40, 90 and 70 in a second-price auction: winner, price and surplus?", a: "The bidder with value 90 wins, pays 70 and gets surplus 20." },
        { q: "Two bidders, uniform values, first-price: equilibrium bid for value 0.6?", a: "0.3 (half the value)." },
        { q: "Four bidders, uniform values: first-price equilibrium bid for value 0.8?", a: "(n − 1)v/n = 0.75 × 0.8 = 0.6." },
        { q: "Expected revenue with four bidders in either standard auction?", a: "(n − 1)/(n + 1) = 3/5 = 0.6." },
        { q: "What is the winner's curse?", a: "In a common-value auction the winner tends to be the bidder with the most optimistic estimate, so bidding your unadjusted estimate leads to overpaying on average." },
        { q: "Eight bidders, errors uniform on [−10, 10]: expected winner's error?", a: "10 × 7/9 = 7.78." },
        { q: "How should a bidder in a common-value auction adjust?", a: "Shade the bid down by about the expected size of the winner's error, bidding as if conditional on winning." }
      ]
    }
  }
];
