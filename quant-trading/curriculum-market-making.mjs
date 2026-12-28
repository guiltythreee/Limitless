// Market Making curriculum module. Kept in its own file so it merges cleanly with other curriculum work;
// curriculum.mjs spreads it into QUANT_CURRICULUM. Every number below was checked by computation.
export const QUANT_CURRICULUM_MARKET_MAKING = {
  "market-making": {
    title: "Market Making: a complete course",
    level: "Needs basic probability (expectation and Bayes' rule) and Calculus Lesson 2 (derivatives)",
    hours: "About 54 hours over 7 lessons, a project and a checkpoint",
    intro: "A market maker quotes a price at which it will buy and a price at which it will sell, and earns the gap between them for providing immediacy. The craft is earning that gap without being picked off by traders who know more, and without carrying more risk than the gap pays for. This course builds the whole picture: pricing a payoff, learning from trades, protecting against informed flow, managing inventory, choosing the spread, measuring performance and extending the same discipline to options quotes. Work the lessons in order and do the exercises before you open the answers.",
    outcomes: [
      "Quote a two-sided market around a fair value and compute edge, spread and expected profit.",
      "Value random payoffs by linearity of expectation and update fair value when you learn something.",
      "Derive bid and ask prices under adverse selection with Bayes' rule (the Glosten–Milgrom model).",
      "Update quotes trade by trade and explain why the best estimate of value is a martingale.",
      "Skew quotes against inventory using the Avellaneda–Stoikov reservation price and spread.",
      "Choose a spread from fill intensity, and measure a strategy with markouts and P&L attribution.",
      "Build options quotes from a volatility surface, translate volatility width into price width, and manage delta, gamma, vega and skew exposure."
    ],
    lessons: [
      {
        title: "Lesson 1. Quotes, spread and edge",
        time: "5 hours",
        teach: [
          "A two-sided quote has a bid, the price at which you will buy, and an ask (or offer), the price at which you will sell. The ask is always above the bid. The gap, ask − bid, is the spread. The midpoint, (bid + ask)/2, is the mid, and half the spread is the half-spread. Someone who posts a quote and waits is a maker; someone who accepts a posted quote is a taker. A buyer who wants to trade now pays the ask, a seller who wants to trade now receives the bid, and the market maker stands on the other side of both.",
          "Every trade should be judged against your best estimate of what the asset is worth, called fair value. Edge is how much a trade favours you compared with fair value: buying at price p gives edge V − p, and selling at price p gives edge p − V, where V is fair value. A trade with positive edge is worth taking on average; a trade with negative edge is not. If you quote V − h and V + h, every fill earns edge h, and one buy plus one sell, a round trip, earns the full spread 2h. The business is the sum of many small positive edges.",
          "Why does anyone pay the spread? Three reasons, and the rest of this course is about them. First, immediacy: the taker wants to trade now rather than wait for a counterparty. Second, inventory: after a fill the maker holds a position whose value moves, which is risk and has to be paid for. Third, information: some takers know more than the maker, so a fill is partly a sign that the price is about to move against the maker. A spread that ignores any of the three loses money in the long run.",
          "Prices live on a grid. The tick size is the smallest allowed price step, so the smallest possible spread is one tick. When the market is already one tick wide, a maker cannot quote tighter and instead competes by joining the queue at the same price. Real venues rank orders at one price by arrival time, so being early matters; that is a topic for the last lesson."
        ],
        worked: [
          { q: "Fair value is 100 and you quote 99.5 / 100.5. A buyer lifts your ask and a seller hits your bid. What is your edge on each trade and in total?", a: "Selling at 100.5 has edge 100.5 − 100 = 0.5. Buying at 99.5 has edge 100 − 99.5 = 0.5. The round trip earns 0.5 + 0.5 = 1.0, which equals the spread 100.5 − 99.5." },
          { q: "A die pays its face value in dollars. You quote 3 / 4. What is the edge per trade, and what is the expected profit from 600 trades if buyers and sellers are equally likely and nobody is informed?", a: "Fair value is (1 + 2 + 3 + 4 + 5 + 6)/6 = 3.5. Selling at 4 has edge 0.5 and buying at 3 has edge 0.5, so every trade is worth 0.5 on average. Over 600 trades the expected profit is 600 × 0.5 = 300." }
        ],
        exercises: [
          { q: "The market is bid 49, ask 53. Find the mid, the spread and the half-spread.", a: "Mid = (49 + 53)/2 = 51, spread = 53 − 49 = 4, half-spread = 2." },
          { q: "Fair value is 100. You buy at 101.5. What is your edge? What if you had sold at 101.5?", a: "Buying at 101.5 gives 100 − 101.5 = −1.5, a loss of 1.5 in expectation. Selling at 101.5 gives 101.5 − 100 = +1.5." },
          { q: "Two fair coins each pay $1 for heads. What is fair value, and what is the edge on each side if you quote 0.75 / 1.25?", a: "Fair value is 0.5 + 0.5 = 1. Selling at 1.25 earns 0.25 and buying at 0.75 earns 0.25." },
          { q: "You quote 99.90 / 100.10 around a fair value of 100 and trade 2,000 times a day with balanced, uninformed flow. What is the expected daily profit?", a: "Each trade has edge 0.10, so 2,000 × 0.10 = 200 per day." },
          { q: "Tick size is 0.05 and fair value is 100.02. What are the best bid and ask on the grid that keep positive edge, and what is the edge on each?", a: "The highest tick below 100.02 is 100.00 (edge 0.02 when buying) and the lowest tick above is 100.05 (edge 0.03 when selling). The spread is one tick, 0.05." },
          { q: "Name the three reasons a spread exists and say which one a fixed-value toy game such as the die hides.", a: "Immediacy, inventory risk and information (adverse selection). The die game hides information: nobody knows more than you, so a fill carries no news." }
        ]
      },
      {
        title: "Lesson 2. Fair value of random payoffs",
        time: "6 hours",
        teach: [
          "Fair value is an expected value: the sum of each outcome times its probability. The tool that makes this fast is linearity of expectation: E[X + Y] = E[X] + E[Y] always, even when X and Y depend on each other. The sum of two dice has fair value 3.5 + 3.5 = 7 with no table of 36 outcomes. The sum of three cards drawn from a shuffled deck, with ace = 1 up to king = 13, has fair value 3 × 7 = 21, because each card on its own has mean (1 + 2 + ... + 13)/13 = 7, and dependence from drawing without replacement does not change a mean.",
          "Linearity does not work through nonlinear functions. For a die, E[X²] = 91/6 = 15.17, not (E[X])² = 12.25. For a product of two independent variables the mean is the product of the means, so two dice multiplied together have fair value 3.5 × 3.5 = 12.25, but this needs independence. For a maximum or a minimum there is no shortcut: write P(max ≤ m) = m²/36 for two dice and sum, giving E[max] = 161/36 = 4.47 and, by symmetry, E[min] = 91/36 = 2.53. As a check, the two add to 7.",
          "When you learn something, fair value changes. This is conditional expectation: recompute the mean over the outcomes that are still possible. Suppose you are making a market on the sum of two dice and are told that the sum is at least 9. The four sums 9, 10, 11, 12 occur 4, 3, 2 and 1 ways, so the fair value is (9·4 + 10·3 + 11·2 + 12·1)/10 = 10. Every quote you make must already account for what a trade tells you, which is the subject of the next lesson.",
          "Cards show how conditioning interacts with a shrinking deck. A full deck has total value 4 × 91 = 364 over 52 cards. Once you have seen one card, the remaining cards have mean (364 − that card)/51, which is slightly different from 7. After seeing a 10, the other two cards in a three-card sum have mean 354/51 = 6.94 each, so the sum has fair value 10 + 2 × 6.94 = 23.88, not 24. The bias is small, but interviewers notice when you use 7 where the deck has changed."
        ],
        worked: [
          { q: "Three cards are dealt from a shuffled deck (ace = 1, king = 13). What is the fair value of their sum, and what is it after you see that one card is a 10?", a: "Each card has mean 7, so the sum has fair value 21. After seeing a 10, the remaining 51 cards total 364 − 10 = 354, so each of the other two cards has mean 354/51 = 6.9412. Fair value = 10 + 2 × 6.9412 = 23.88." },
          { q: "What is the fair value of the larger of two fair dice?", a: "P(max ≤ m) = m²/36, so P(max = m) = (2m − 1)/36. E[max] = Σ m(2m − 1)/36 = (1 + 6 + 15 + 28 + 45 + 66)/36 = 161/36 = 4.472." }
        ],
        exercises: [
          { q: "Find the fair value of the product of two independent fair dice.", a: "E[XY] = E[X]E[Y] = 3.5 × 3.5 = 12.25 by independence." },
          { q: "Find the expected absolute difference between two fair dice.", a: "Add |a − b| over the 36 outcomes. The total is 70, so the mean is 70/36 = 35/18 = 1.944." },
          { q: "You are told that at least one of two fair dice shows a 6. What is the fair value of the sum?", a: "There are 11 equally likely outcomes. Their sums total 102 (the 6 on the first die gives 57, the 5 other outcomes with a 6 on the second give 45), so the fair value is 102/11 = 9.27." },
          { q: "A secret integer is uniform on 1 to 100. What is fair value, and what is E[X²]?", a: "Fair value is 50.5. E[X²] = (100)(101)(201)/(6 × 100) = 3383.5, much larger than 50.5² = 2550.25." },
          { q: "Three cards are dealt and you see two of them, a 10 and a 13. Find the fair value of the sum.", a: "The remaining 50 cards total 364 − 23 = 341, mean 6.82. Fair value = 10 + 13 + 6.82 = 29.82." },
          { q: "A fair coin is tossed until the first head. A contract pays the number of tosses. What is fair value, and why is it a problem to quote 0 / 2 on it?", a: "E = Σ k (1/2)^k = 2. Selling at 2 has zero edge, and a bid of 0 is so far below fair value that nobody would sell to you, so the quote earns nothing. A usable market has edge on both sides, for example 1.5 / 2.5." }
        ]
      },
      {
        title: "Lesson 3. Adverse selection: a trade is information",
        time: "7 hours",
        teach: [
          "So far nobody knew more than you. In real markets some takers do. Suppose an asset is worth either 90 or 110 with equal chance, so your prior fair value is 100. A fraction μ of the traders who show up are informed: they know the true value and buy if it is 110 and sell if it is 90. The rest are uninformed and buy or sell with equal probability whatever the price. You cannot tell them apart. If you quote 100 / 100, informed buyers only ever buy from you when the asset is worth 110 and informed sellers only sell to you when it is worth 90, so you lose to them and break even on everyone else.",
          "The fix is to make the quote correct conditional on the trade. If a trader buys from you, the right ask is E[V | buy], not E[V]. Use Bayes' rule. P(buy | V = 110) = μ + (1 − μ)/2 = (1 + μ)/2, because informed traders always buy and uninformed traders buy half the time. P(buy | V = 90) = (1 − μ)/2. With equal priors, P(V = 110 | buy) = (1 + μ)/2, so the ask is 90 + 20 × (1 + μ)/2 = 100 + 10μ. By symmetry the bid is 100 − 10μ. The spread is 20μ, which is μ times the range of possible values.",
          "Read that result as a statement about information. Among everyone who buys, the informed fraction is exactly μ, so a buy moves your belief about V up by an amount proportional to μ. If μ = 0.2 the quotes are 98 / 102. Quote tighter and you lose money to informed flow; quote wider and uninformed traders go elsewhere. In a competitive market, where several makers undercut one another, the zero-profit quote above is what remains. This is the Glosten–Milgrom model, and its idea, that the spread is the price of being picked off, is the core of market making.",
          "Expected profit per trade at a half-spread h is h − 10μ in this model, because after a buy the expected value is 100 + 10μ and you sell at 100 + h. The break-even half-spread is therefore 10μ, and any narrower spread loses h − 10μ per trade. This is also the sensible way to explain a wide spread in an interview: spreads are wide when many takers are informed, when the possible value range is large, or when you are unsure of fair value yourself."
        ],
        worked: [
          { q: "V is 90 or 110 with equal probability and μ = 0.2 of traders are informed. Derive the ask and the bid.", a: "P(buy | V = 110) = 0.2 + 0.8/2 = 0.6 and P(buy | V = 90) = 0.4. With equal priors P(V = 110 | buy) = 0.6/(0.6 + 0.4) = 0.6. Ask = 90 + 20 × 0.6 = 102. By symmetry P(V = 110 | sell) = 0.4, so bid = 90 + 20 × 0.4 = 98." },
          { q: "In the same market you quote 100 / 100. What do you earn per trade?", a: "After a buy the expected value is 102 and you sold at 100, so you lose 2. After a sell the expected value is 98 and you bought at 100, so you lose 2. A simulation of 400,000 trades gives about −2.01 per trade." }
        ],
        exercises: [
          { q: "V is 90 or 110 with equal chance. What are the bid and ask if 10% of traders are informed?", a: "Ask = 100 + 10 × 0.1 = 101 and bid = 99." },
          { q: "Same market with μ = 0.5. What are the quotes?", a: "Ask = 100 + 5 = 105 and bid = 95." },
          { q: "V is 80 or 120 with equal chance and μ = 0.15. Find the quotes and the spread.", a: "The spread is μ times the range: 0.15 × 40 = 6. The quotes are 100 ± 3, so 97 / 103." },
          { q: "V is 90 or 110, but the prior is P(V = 110) = 0.6 and μ = 0.2. Find the ask and the bid.", a: "Ask: P(V = 110 | buy) = 0.6 × 0.6/(0.6 × 0.6 + 0.4 × 0.4) = 0.36/0.52 = 0.6923, so ask = 90 + 20 × 0.6923 = 103.85. Bid: P(V = 110 | sell) = 0.6 × 0.4/(0.6 × 0.4 + 0.4 × 0.6) = 0.5, so bid = 100." },
          { q: "In the μ = 0.2 market you quote 99 / 101. What is your expected profit per trade, and what half-spread is break-even?", a: "Half-spread h = 1, so profit per trade is h − 10μ = 1 − 2 = −1 (a simulation gives −1.01). Break-even is h = 10μ = 2, the quotes 98 / 102." },
          { q: "Show that among all buyers in the symmetric model the informed fraction is exactly μ.", a: "P(buy) = μ/2 + (1 − μ)/2 = 1/2 because only half the informed traders buy (those who see V = 110, probability 1/2). The informed buy probability is μ/2, so P(informed | buy) = (μ/2)/(1/2) = μ." }
        ]
      },
      {
        title: "Lesson 4. Learning from the order flow",
        time: "7 hours",
        teach: [
          "A market maker sees a stream of trades, not just one. Each buy is evidence that the value is high, each sell is evidence that it is low, and your belief about V should move after every one. Let π be your current probability that V is high. After a buy, π becomes π(1 + μ) / (π(1 + μ) + (1 − π)(1 − μ)), and after a sell it becomes π(1 − μ) / (π(1 − μ) + (1 − π)(1 + μ)). The quotes are the conditional expected values E[V | next trade is a buy] and E[V | next trade is a sell], computed from the current π.",
          "Run the numbers with μ = 0.2 and a start of π = 0.5. The first quotes are 98 / 102. After one buy π = 0.6, the value estimate 90 + 20π is 102 and the next quotes are 100 / 103.85. After a second buy π = 0.6923, the estimate is 103.85 and the quotes are 102 / 105.43. After a third buy the estimate is 105.43 and the quotes 103.85 / 106.70. A buy followed by a sell brings you back to π = 0.5 and the quotes 98 / 102: buys and sells of equal strength cancel exactly.",
          "Two facts follow. First, the value estimate is a martingale: its expected value after the next trade equals its value now. From π = 0.5, a buy (probability 1/2) moves the estimate to 102 and a sell moves it to 98, and 0.5 × 102 + 0.5 × 98 = 100. You cannot predict the direction of your own revisions; if you could, you would have used that information already. Second, the spread shrinks as you become certain. At π = 0.5 it is 4, at π = 0.7 it is 3.38 and at π = 0.9 it is 1.48. Once most of the uncertainty is gone there is little left for an informed trader to know.",
          "The model also shows why uninformed flow matters. With μ = 0 every quote is 100 / 100 and a long run of buys moves nothing, because buys carry no information. The more uninformed traders there are relative to informed ones, the tighter the spread and the slower the price learns. This is the trade-off that exchanges and market makers manage every day: attract uninformed flow to tighten spreads, and accept that the informed traders will move the price when they arrive."
        ],
        worked: [
          { q: "μ = 0.2 and the first quotes are 98 / 102. What are the quotes after one buy, and after two buys?", a: "After one buy π = 0.6, so the next quotes are 100 / 103.85. After two buys π = 0.6923, so the next quotes are 102 / 105.43. The value estimates are 102 and 103.85." },
          { q: "After a buy and then a sell, what are the quotes?", a: "A sell reverses a buy exactly: π goes 0.5 to 0.6 to 0.5, so the quotes return to 98 / 102." }
        ],
        exercises: [
          { q: "μ = 0.2, π starts at 0.5, and three buys arrive. What are the next quotes and the value estimate?", a: "After three buys the estimate is 105.43 and the next quotes are 103.85 / 106.70." },
          { q: "Two buys then a sell. What are the next quotes?", a: "π returns to 0.6, so the quotes are 100 / 103.85 and the value estimate is 102." },
          { q: "μ = 0.3. What are the first quotes, and the quotes after two buys?", a: "First quotes: 100 ± 10 × 0.3 = 97 / 103. After one buy π = 0.65 (quotes 100 / 105.50). After two buys π = 0.7752 and the quotes are 103 / 107.30." },
          { q: "μ = 0.2 and π = 0.9. What are the quotes and the spread?", a: "Quotes 107.14 / 108.62, spread 1.48." },
          { q: "Show that from π = 0.5 with μ = 0.2 the expected value estimate after the next trade equals today's estimate.", a: "A buy has probability 1/2 and moves the estimate to 102. A sell has probability 1/2 and moves it to 98. Expected next estimate = 0.5 × 102 + 0.5 × 98 = 100, today's estimate." },
          { q: "Why do quotes in the μ = 0 market not respond to a long run of buys?", a: "When nobody is informed, a buy has the same probability under high and low value, so Bayes' rule leaves π at 0.5. The quotes stay at 100 / 100." }
        ]
      },
      {
        title: "Lesson 5. Inventory risk and the reservation price",
        time: "7 hours",
        teach: [
          "Fills leave you with a position. Being long 5 units means a fall in the price hurts you, and the bigger the position and the more volatile the price, the more it can hurt. A risk-neutral maker would ignore this and quote around the mid. A maker who dislikes risk leans against the position: if you are long, you would like to sell, so you lower both quotes to make your ask more attractive to buyers and your bid less attractive to sellers. This is called skewing, and it does not change the fair value, only the price at which you are willing to trade.",
          "Avellaneda and Stoikov made this precise. Let s be the mid, q your inventory (positive is long), γ your risk aversion, σ the volatility of the mid per unit of time and τ the time left until you stop (or until your risk horizon). The reservation price is r = s − q γ σ² τ. It is the price at which you are indifferent between holding your position and being flat, and each unit of inventory moves it down by γσ²τ. With s = 100, q = 5, γ = 0.1, σ = 2 and τ = 1, the shift per unit is 0.1 × 4 × 1 = 0.4, so r = 100 − 5 × 0.4 = 98.",
          "Their optimal total spread, when buy and sell orders arrive at rate A·e^(−kδ) at a distance δ from the mid, is γσ²τ + (2/γ) ln(1 + γ/k). Quotes sit symmetrically around the reservation price: bid = r − spread/2 and ask = r + spread/2. With k = 1.5 the spread above is 0.4 + 20 × ln(1.0667) = 0.4 + 1.2908 = 1.6908, so the quotes are 97.15 / 98.85. A long maker's quotes sit below the mid of 100, and a maker who is short by the same amount quotes 101.15 / 102.85 above it.",
          "Read the formula for what it says. The shift grows with inventory, risk aversion, volatility squared and time left, so doubling σ quadruples the shift. The spread has two parts: a risk part, γσ²τ, which shrinks to zero as the horizon ends, and a competition part, (2/γ) ln(1 + γ/k), which is about 2/k when γ is small. If γ tends to zero the maker is risk-neutral, quotes symmetrically around the mid and sets a spread 2/k purely from how fast orders dry up with distance."
        ],
        worked: [
          { q: "s = 100, q = +5, γ = 0.1, σ = 2, τ = 1, k = 1.5. Find the reservation price, the spread and the quotes.", a: "r = 100 − 5 × 0.1 × 4 × 1 = 98. Spread = 0.1 × 4 × 1 + (2/0.1) ln(1 + 0.1/1.5) = 0.4 + 20 × 0.06454 = 1.6908. Bid = 98 − 0.8454 = 97.15, ask = 98 + 0.8454 = 98.85." },
          { q: "Same market but q = −5. What are the quotes, and what happens to the spread?", a: "r = 100 + 2 = 102, so the quotes are 101.15 / 102.85. The spread is unchanged at 1.6908: inventory moves the centre, not the width, in this model." }
        ],
        exercises: [
          { q: "Same parameters with q = 0. What are the quotes?", a: "r = 100, so the quotes are 99.15 / 100.85." },
          { q: "q = +5 with τ = 0.5 and everything else unchanged. Find the reservation price, spread and quotes.", a: "r = 100 − 5 × 0.1 × 4 × 0.5 = 99. Spread = 0.2 + 1.2908 = 1.4908. Quotes 98.25 / 99.75." },
          { q: "s = 100, q = +10, γ = 0.2, σ = 1, τ = 1, k = 3. Find the quotes.", a: "r = 100 − 10 × 0.2 × 1 × 1 = 98. Spread = 0.2 + (2/0.2) ln(1 + 0.2/3) = 0.2 + 10 × 0.06454 = 0.8454. Quotes 97.58 / 98.42." },
          { q: "In the first problem (q = +5), volatility doubles from 2 to 4. What is the new reservation price?", a: "The shift is q γ σ² τ = 5 × 0.1 × 16 × 1 = 8, so r = 92. Doubling σ multiplies the shift by 4." },
          { q: "What does the spread tend to as γ → 0, with τ fixed? Check with k = 1.5.", a: "γσ²τ → 0 and (2/γ) ln(1 + γ/k) → 2/k, so the spread tends to 2/1.5 = 1.333. With γ = 0.001 it is 1.3329." },
          { q: "Why does a long maker lower both quotes rather than only the ask?", a: "Lowering only the ask would sell inventory more easily but also keep a high bid, which buys even more. Lowering both makes selling more likely and buying less likely at once, so the position is pushed back towards zero." }
        ]
      },
      {
        title: "Lesson 6. Choosing the spread and measuring performance",
        time: "7 hours",
        teach: [
          "A wider spread earns more per fill but gets fewer fills. A common model says that orders reach you at rate λ(δ) = A·e^(−kδ) per unit of time when your quote is δ away from the mid. The profit rate on one side is then δ × A·e^(−kδ). Differentiate: d/dδ of δ·e^(−kδ) is e^(−kδ)(1 − kδ), which is zero at δ = 1/k. So the best distance is 1/k, the profit rate there is A/(ke), and doubling k (orders that vanish twice as fast with distance) halves the best distance. With A = 100 fills an hour at zero distance and k = 1.5 per dollar, the best δ is 0.667, you get 36.8 fills an hour and a profit of 24.53 an hour per side.",
          "Spreads are not chosen once. Fill rates change through the day and with the size of the book, so the model is refitted. Counting fills at different distances, and fitting the exponential, gives A and k for a given market. The model ignores adverse selection, so in practice the best distance is wider than 1/k when fills are informed, which the markout analysis below makes visible.",
          "To see what really happens, measure after each fill. The markout of a fill is the move in the mid some time later, signed in your favour. Spread capture is the difference between the fill price and the mid at the moment of the fill. For a sell at 100.05 when the mid is 100.00 the capture is 0.05. If the mid is 100.04 a minute later, the markout is −0.04 and the net on that fill is 0.05 − 0.04 = 0.01. Averaging spread capture and markouts over many fills, by venue, size and time of day, tells you whether you are quoting too tight or being picked off by informed flow.",
          "A day's P&L can be split into spread capture, adverse selection (markouts), the change in the value of your inventory, and fees or rebates. If you capture 420 in spreads, lose 310 to adverse selection, lose 45 on inventory and receive 30 in rebates, the net is 95. Fills also arrive randomly, as a Poisson process with rate λ. At 36.8 fills an hour the chance of no fill in five minutes is exp(−36.8/12) = 0.047, so a quiet five minutes is unusual but not alarming. Controls protect the rest: inventory limits that force quotes to skew harder, pulling quotes when data is stale or volatility jumps, a maximum order rate, a kill switch and a daily loss limit."
        ],
        worked: [
          { q: "Fills arrive at rate 100·e^(−1.5δ) per hour on each side. Find the best δ, the fill rate there and the profit per hour per side.", a: "The best δ is 1/k = 0.6667. Fills = 100 e^(−1) = 36.79 an hour. Profit = 0.6667 × 36.79 = 24.53 an hour per side (equal to A/(ke))." },
          { q: "You sell at 100.05 when the mid is 100.00, and the mid is 100.04 a minute later. Split the result into spread capture and markout.", a: "Spread capture = 100.05 − 100.00 = 0.05. Markout = 100.00 − 100.04 = −0.04 because the price rose after you sold. Net = 0.05 − 0.04 = 0.01." }
        ],
        exercises: [
          { q: "With A = 100 and k = 1.5, compute the profit per hour per side at δ = 0.3, 0.5, 1.0 and 1.5. Which of those is best?", a: "Profits are 19.13, 23.62, 22.31 and 15.81. Of the four, δ = 0.5 is best, and the true optimum is at 0.667 with 24.53." },
          { q: "Spread capture is 0.05 per fill and the mean 1-minute markout is −0.03. What is the daily P&L on 5,000 fills?", a: "Net per fill = 0.05 − 0.03 = 0.02, so 5,000 × 0.02 = 100." },
          { q: "80% of fills are uninformed with markout 0 and 20% are informed with markout −0.15. Spread capture is 0.05. What is the average net per fill?", a: "0.05 + 0.2 × (−0.15) = 0.05 − 0.03 = 0.02." },
          { q: "Using the same capture and the informed markout of −0.15, what informed share makes the strategy break even?", a: "Capture 0.05 equals share × 0.15, so the share is 1/3." },
          { q: "A day has spread capture +420, adverse selection −310, inventory change −45 and fees +30. What is the net P&L, and what share of capture was lost to adverse selection?", a: "Net = 420 − 310 − 45 + 30 = 95. Adverse selection took 310/420 = 74% of the capture." },
          { q: "Fills arrive at 36.79 an hour. What is the probability of no fill in a five-minute window?", a: "The rate over five minutes is 36.79/12 = 3.066, so P(no fill) = e^(−3.066) = 0.0466, about 4.7%." }
        ]

      },
      {
        title: "Lesson 7. Options market making: volatility quotes, Greeks and inventory",
        time: "8 hours",
        openingProblem: {
          q: "A one-month at-the-money call has a surface volatility of 20%. You are short vega in that expiry and the underlying has just risen. Explain which quantities must be refreshed before you repost the quote, and why simply shifting the old option price by delta is not enough.",
          solution: "Refresh the forward and surface point, then reprice the option and recompute its Greeks. Delta captures only the first-order underlying move; gamma captures curvature, and a smile-aware volatility move contributes vega P&L. The quote must also reflect the expiry bucket's inventory, hedge costs, adverse-selection estimate, tick size and current market. A short-vega book may lean that expiry's quoted volatility upward to attract option sellers and discourage buyers, subject to limits."
        },
        teach: [
          "An options market maker does not begin with an arbitrary price spread. The starting point is a consistent theoretical value from the current forward, discounting convention, expiry-specific volatility surface and exercise model. For a European option, a Black–Scholes–Merton price is a useful baseline; American exercise, discrete dividends, borrow constraints or unusual settlement terms require an appropriate tree or other model. The surface lesson explains how to obtain and validate the volatility input. This lesson begins after that point: turning the model value into a two-sided, risk-aware quote.",
          "A volatility half-width is not a price half-width. For a small change in implied volatility, the option-price change is approximately vega times the volatility change. Be explicit about units: if vega is quoted per 1.00 change in volatility, a one-vol-point move is 0.01 and the price change is 0.01 times that vega. A desk may choose a volatility width first because it is comparable across strikes, then translate it into price, add fees and hedge costs, round outward to the venue tick and verify the resulting quote against the live market. The approximation is local; for wide volatility intervals, reprice both endpoints rather than relying on vega alone.",
          "The option quote is also a risk decision. Delta is commonly hedged in the underlying or a future, but a delta hedge does not remove gamma, vega, theta, skew or term-structure exposure. Aggregate Greeks by expiry and relevant surface factors, not merely as one total vega number. A parallel volatility shift, a front-end event repricing and a change in downside skew can have very different effects on a portfolio whose net vega is near zero. Keep units and contract multipliers explicit when aggregating positions.",
          "The quote itself can manage inventory. If the book is short vega in one expiry, a controlled upward volatility lean makes the option more expensive on both sides: the bid becomes more attractive to option sellers, while the ask becomes less attractive to buyers. That tends to bring in flow that buys options from the market maker and reduces the short-vega position. For a long-vega book the direction reverses. Similar but distinct adjustments can be made for delta, gamma and skew exposures. A lean is not a substitute for a hedge: it changes the probability and composition of future fills, so it must be bounded, measured and disabled when the surface or underlying data are stale.",
          "A practical quote is built in a sequence: validate market data; update the forward and surface; calculate theoretical price and Greeks; aggregate portfolio risk; choose a base width from uncertainty, competition, fees, hedge costs and adverse selection; apply a bounded inventory lean; convert to price; round bid down and ask up; then run parity, static-arbitrage, market-protection and risk-limit checks. Recompute after material underlying moves, volatility moves, fills, hedge executions, event announcements or changes in the book. Near expiry, gamma and assignment exposure can change rapidly; use the dedicated options-risk material for exercise, dividends and pin-risk mechanics rather than treating those as ordinary quote-width adjustments."
        ],
        workflow: [
          "Validate timestamps, underlying/future, rates, dividends, borrow, option identifiers and quote status.",
          "Refresh the relevant forward and expiry/strike volatility; reject stale or arbitrage-inconsistent inputs.",
          "Reprice both volatility quote endpoints and compute delta, gamma, vega and theta with consistent units.",
          "Aggregate position Greeks by expiry, strike region and surface factor; identify the risk that the next fill should reduce.",
          "Set base width from model uncertainty, fees, hedge spread, adverse selection and competition; apply only bounded inventory leans.",
          "Convert to price, round outward to ticks, check parity and risk limits, then monitor fills, hedge slippage and markouts."
        ],
        failureCase: {
          title: "Failure case: a delta-flat book that is still exposed",
          text: "A desk offsets its net delta and reports the options book as hedged. It is still short gamma and short vega in the front expiry. A modest underlying move creates convexity losses, while an event-driven volatility rise creates a separate loss. The delta hedge only neutralised the first-order spot exposure at the hedge time; it did not remove gamma or volatility risk. The correct report shows the remaining Greek buckets and their scenario P&L."
        },
        worked: [
          {
            id: "market-making-options-worked-vol-width",
            level: "warm-up",
            q: "A European call has theoretical value 3.9878 and vega 19.9222 per 1.00 volatility. You quote 19.5 / 20.5 volatility around a 20.0 surface value. Estimate the two option prices using the local vega approximation and find the price width.",
            a: "Each side is 0.5 volatility points, or 0.005 in decimal volatility. The price half-width is 19.9222 × 0.005 = 0.09961. The approximate bid and ask are 3.88815 and 4.08737, for a width of about 0.19922. Repricing the endpoints gives 3.88815 and 4.08737 to the shown precision.",
            hints: ["Convert 0.5 volatility points to 0.005 in decimal volatility.", "Multiply vega by 0.005 to obtain the price half-width.", "Subtract and add that half-width to theoretical value."],
            commonWrong: "Multiplying vega by 0.5 rather than 0.005 because the quote width is stated in volatility points."
          },
          {
            id: "market-making-options-worked-greek-move",
            level: "interview",
            q: "An option has delta 0.51994, gamma 0.039844 per dollar and vega 19.9222 per 1.00 volatility. The underlying rises by 1.50 and implied volatility rises by 0.3 vol points. Estimate the option-price change to second order, ignoring theta and cross-Greeks.",
            a: "The delta term is 0.51994 × 1.50 = 0.77991. The gamma term is 0.5 × 0.039844 × 1.50² = 0.04482. The volatility term is 19.9222 × 0.003 = 0.05977. Total estimated change is 0.88450. The volatility move is 0.003 in decimal units, not 0.3.",
            hints: ["Use ΔV ≈ Δ ΔS + ½ Γ(ΔS)² + Vega Δσ.", "Convert 0.3 vol points into a decimal volatility change.", "Calculate the delta, gamma and vega contributions separately before adding."],
            commonWrong: "Omitting the gamma term or using 0.3 rather than 0.003 for the volatility change."
          },
          {
            id: "market-making-options-worked-inventory",
            level: "hard",
            q: "A delta-hedged options book has gamma −18 shares per dollar, vega −$850 per volatility point and theta +$120 per day. Over one day the underlying rises by $2 and implied volatility rises by 2 vol points. Estimate the local P&L from gamma, vega and theta, ignoring higher-order and cross terms.",
            a: "Gamma P&L is approximately ½ × (−18) × 2² = −$36. Vega P&L is −$850 × 2 = −$1,700. Theta contributes +$120. The combined local estimate is −$1,616. Delta is already hedged, but the book remains short gamma and short vega; delta neutrality does not imply risk neutrality.",
            hints: ["Use ½ Γ(ΔS)² for the second-order spot contribution.", "Multiply vega by the change measured in volatility points, because vega is quoted per point here.", "Add theta for one day and keep the three risk contributions separate."],
            commonWrong: "Treating the delta hedge as if it also removed gamma and vega, or mixing decimal volatility with vega-per-point units."
          }
        ],
        exercises: [
          {
            id: "market-making-options-ex-01",
            level: "warm-up",
            q: "A call's vega is 12.4 per 1.00 volatility. What is its approximate price change for a 0.25-vol-point increase?",
            a: "0.25 vol points is 0.0025 in decimal volatility. The change is 12.4 × 0.0025 = 0.031.",
            hints: ["Convert vol points to decimal volatility.", "A quarter of one percentage point is 0.0025.", "Multiply by vega."],
            commonWrong: "Using 0.25 as the decimal volatility change."
          },
          {
            id: "market-making-options-ex-02",
            level: "warm-up",
            q: "The theoretical option price is 5.42 and the price half-width is 0.08. State the unrounded two-sided quote.",
            a: "Bid = 5.42 − 0.08 = 5.34; ask = 5.42 + 0.08 = 5.50.",
            hints: ["A symmetric quote is theo minus/plus the half-width.", "Subtract for the bid.", "Add for the ask."],
            commonWrong: "Adding the half-width to the bid or confusing half-width with full spread."
          },
          {
            id: "market-making-options-ex-03",
            level: "warm-up",
            q: "A book is long 120 call contracts with delta +0.55 and short 80 put contracts with delta −0.40. Each contract represents 100 shares. Compute the book's net underlying delta and the number of shares to trade for a one-for-one delta hedge, ignoring basis and discrete-lot constraints.",
            a: "The long calls contribute 120×100×0.55=+6,600 shares of delta. The short puts contribute −80×100×(−0.40)=+3,200 shares. Net delta is +9,800 shares, so sell 9,800 shares to make the first-order net delta zero. The short-put position contributes positive delta because the position sign and the put's negative option delta both matter.",
            hints: ["Multiply each contract count by the contract multiplier and the option delta.", "Apply the short-position sign separately from the put's negative delta.", "Trade the opposite of the resulting net share delta."],
            commonWrong: "Ignoring the contract multiplier or treating a short put as having the same delta sign as a long put."
          },
          {
            id: "market-making-options-ex-04",
            level: "interview",
            q: "A call has delta 0.40, gamma 0.06 per dollar and vega 8 per 1.00 volatility. Spot rises by $2 and implied volatility falls by 0.5 vol points. Estimate the price change, ignoring theta and cross-Greeks.",
            a: "Delta: 0.40 × 2 = 0.80. Gamma: ½ × 0.06 × 4 = 0.12. Vega: 8 × (−0.005) = −0.04. Total ≈ +0.88.",
            hints: ["Write the three-term Taylor approximation.", "A fall of half a vol point is −0.005.", "Add 0.80, 0.12 and −0.04."],
            commonWrong: "Using a negative gamma contribution for a long call; gamma is positive in this example."
          },
          {
            id: "market-making-options-ex-05",
            level: "interview",
            q: "A market maker is short $600 of vega per vol point in the June expiry and approximately flat vega in September. What is the direction of a small June-only volatility lean if the aim is to attract option-selling flow that reduces the June short-vega exposure?",
            a: "Raise June quoted volatility, leaving September unchanged. The higher June theo makes the bid more attractive to sellers, encouraging the market maker to buy options and add vega. The lean should be bounded and monitored.",
            hints: ["A seller trades into the market maker's bid.", "Buying options adds positive vega to the market maker's book.", "Raise the June quote, not every expiry indiscriminately."],
            commonWrong: "Applying a parallel surface shift despite the exposure being concentrated in one expiry."
          },
          {
            id: "market-making-options-ex-06",
            level: "interview",
            q: "A portfolio has delta −2,400 shares, gamma +35 shares per dollar and vega +$500 per vol point. What is the immediate delta hedge, and which risks remain after it is applied?",
            a: "Buy 2,400 shares to offset the −2,400 delta. The +35 gamma and +$500-per-point vega remain; the book is still exposed to curvature in spot and changes in implied volatility.",
            hints: ["Offset delta with an equal and opposite underlying position.", "The hedge instrument changes delta, not the option convexity.", "List gamma and vega after setting net delta to zero."],
            commonWrong: "Reporting the whole position as risk-free once net delta is zero."
          },
          {
            id: "market-making-options-ex-07",
            level: "interview",
            q: "A quote is 2.10 / 2.26 and the venue tick is 0.05. Round the bid down and ask up so neither side becomes more aggressive than intended.",
            a: "Bid rounds down to 2.10; ask rounds up to 2.30. The rounded spread is 0.20.",
            hints: ["The bid must not increase when rounded.", "The ask must not decrease when rounded.", "Use the next valid tick in the outward direction."],
            commonWrong: "Rounding both sides to the nearest tick, which can make one side more aggressive."
          },
          {
            id: "market-making-options-ex-08",
            level: "interview",
            q: "A short-vega front-month book loses $1,250 when front-month implied volatility rises by 2.5 points. Estimate the vega per point and explain why a flat total vega number could conceal this risk.",
            a: "Vega is −$1,250 / 2.5 = −$500 per point. A total across expiries can hide offsetting long and short buckets; the front-month exposure must be shown separately from back-month vega.",
            hints: ["Divide the P&L change by the volatility change.", "The sign is negative because the book loses when vol rises.", "Think about offsetting expiry buckets."],
            commonWrong: "Netting all expiries before checking the shape of the term-structure exposure."
          },
          {
            id: "market-making-options-ex-09",
            level: "interview",
            q: "A delta-hedged options book has gamma −24 shares per dollar. The underlying rises by $1.50. Using the local approximation, compute (i) the change in the option book's delta, (ii) the underlying trade required to restore delta neutrality, and (iii) the option book's gamma P&L. Explain why the hedge trade and gamma P&L are different quantities.",
            a: "The option book's delta changes by gamma×spot move = −24×1.50=−36 shares. To restore neutrality, buy 36 shares. The option book's gamma P&L is ½×(−24)×1.50²=−$27. The delta change determines the new hedge quantity; gamma P&L is the second-order change in option value. They are related through gamma but are not interchangeable. The execution cost and subsequent P&L of the new hedge depend on the actual trade price and are not included in the option-only gamma approximation.",
            hints: ["Use gamma times the spot move for the first-order change in delta.", "The hedge trade must offset that delta change.", "Use one-half gamma times the squared spot move for option gamma P&L."],
            commonWrong: "Using gamma×spot move as the option P&L, or confusing the hedge quantity with the second-order value change."
          },
          {
            id: "market-making-options-ex-10",
            level: "hard",
            q: "Two expiries have vega buckets +$900 and −$850 per vol point. The parallel net is only +$50. A scenario raises the front expiry by 3 points and lowers the back expiry by 1 point. Find the vega P&L and explain why net vega is misleading here.",
            a: "P&L = 900 × 3 + (−850) × (−1) = 2,700 + 850 = +$3,550. A parallel net vega of +$50 would predict only +$50 for a one-point parallel move; it does not describe a non-parallel term-structure shock.",
            hints: ["Apply each expiry's own volatility shock to its own vega.", "The back bucket has both negative vega and a negative volatility shock.", "Add the two bucket P&Ls; do not multiply the net by one assumed move."],
            commonWrong: "Multiplying the net +$50 by an arbitrary average volatility move."
          },
          {
            id: "market-making-options-ex-11",
            level: "hard",
            q: "A call quote is built from a 30-vol-point surface value with a 1.2-point half-width. Vega is 0.16 per vol point. Estimate the price half-width. If fees and expected hedge cost total 0.035, what minimum additional edge remains before adverse-selection allowance?",
            a: "The volatility-derived price half-width is 0.16 × 1.2 = 0.192. After 0.035 in fees and expected hedge cost, 0.157 remains for adverse selection and minimum required edge. This is a quote-budget calculation, not a guarantee of realised profit.",
            hints: ["Vega is already stated per vol point, so no extra 0.01 conversion is needed.", "Multiply 0.16 by 1.2.", "Subtract the 0.035 cost budget."],
            commonWrong: "Converting the volatility points again even though the vega unit is explicitly per point."
          },
          {
            id: "market-making-options-ex-12",
            level: "hard",
            q: "A delta-neutral options book has short gamma and short front-expiry vega. A scheduled announcement is imminent, the front expiry is especially sensitive, and market data have become stale. State the correct quote-control response and identify the two independent reasons a delta hedge is insufficient.",
            a: "Do not continue quoting from stale inputs. Pull or disable affected quotes until data and the surface are refreshed; when quoting resumes, use appropriately wider prices and smaller size under the desk's event and risk limits. Delta hedging does not remove short gamma exposure to spot curvature or short vega exposure to the event-driven volatility change.",
            hints: ["A stale surface is not a valid theoretical input.", "Separate quote availability from the risk settings after the event.", "Name gamma and vega as distinct residual risks after delta hedging."],
            commonWrong: "Keeping quotes live because delta is neutral, even though both model inputs and non-delta risks are uncontrolled."
          }
        ]
      }
    ],
    project: {
      title: "Project: simulate a market maker in Python",
      time: "10 hours",
      goal: "Build the models from the course as simulations and check each against the number you derived by hand, then extend the simulator to options quotes and Greek-aware inventory control.",
      tasks: [
        "Simulate 400,000 rounds of the Lesson 3 market: V is 90 or 110 with equal chance, μ = 0.2 of traders are informed and the rest buy or sell with equal chance. For half-spreads h = 0, 1, 2, 3, 4 quote 100 ± h and record the mean profit per trade with its standard error. Compare each with h − 2.",
        "In the same simulation report the informed fraction among buyers and the share of buys that occurred when V = 110. Compare them with μ and (1 + μ)/2.",
        "Write update(π, trade, μ) and quotes(π, μ). Print the quote table for buy-buy-buy and buy-buy-sell from π = 0.5, then simulate 1,000,000 first trades and confirm that the average value estimate after the trade is 100.",
        "Write avellaneda_stoikov(s, q, γ, σ, τ, k) returning the reservation price, the spread, the bid and the ask. Reproduce the Lesson 5 table.",
        "Simulate 4,000 paths with a mid that moves by σ√dt × N(0, 1) each step (σ = 2, T = 1, dt = 0.005). On each step a buy arrives with probability 40·e^(−1.5·δ_ask)·dt and a sell with probability 40·e^(−1.5·δ_bid)·dt, where δ is the quote's distance from the mid. Use γ = 0.1 and a fixed half-spread of 0.8454. Run once with quotes centred on the mid and once centred on the reservation price s − qγσ²(T − t). Compare mean final wealth, its standard deviation and the standard deviation of final inventory.",
        "For each simulated fill record spread capture (its distance from the mid at the fill, in your favour) and the 10-step markout. Check that total spread capture plus the inventory P&L, the sum over steps of q × (change in mid), equals final wealth to rounding error.",
        "Extend the simulator to one European option across three expiries. At every time step obtain the forward and expiry-specific volatility from a supplied surface, reprice the option and calculate delta, gamma and vega. Build volatility bid/ask quotes, reprice both endpoints exactly, and compare their price widths with the local vega approximation across strikes and quote widths.",
        "Maintain a portfolio with positions in at least two expiries. Hedge delta in the underlying after fills, but retain gamma and vega buckets. Run separate parallel-volatility, front-up/back-down term-structure and spot-gap scenarios; attribute P&L to delta, gamma, vega, theta, spread capture, hedge slippage and fees, and reconcile the components to total simulated P&L within a stated numerical tolerance.",
        "Add a bounded expiry-specific volatility lean that responds to the sign and size of the vega bucket. Compare no lean, a fixed parallel lean and an expiry-specific lean using fill rates, residual bucket risk, adverse-selection markouts and P&L dispersion. Do not assume a higher fill rate is automatically better.",
        "Inject a stale surface timestamp and a scheduled-event volatility shock. Verify that stale inputs disable affected quotes, that quotes reopen only after a successful refresh, and that event mode changes width and size under explicit risk limits. Record every quote-state transition and assert that no fill is accepted while quoting is disabled."
      ],
      check: "The mean profit per trade is about −2.01, −1.01, −0.01, 0.99 and 1.99 for h = 0 to 4 (standard error about 0.015), so the break-even half-spread is 2. The informed fraction among buyers is about 0.200 and P(V = 110 | buy) is about 0.600. The quote table matches Lesson 4 (98 / 102, then 100 / 103.85, 102 / 105.43, 103.85 / 106.70), and the average estimate after one trade is 100. The Avellaneda–Stoikov function gives 97.15 / 98.85 for q = 5. In the inventory simulation (4,000 paths, seed-dependent, so expect a few percent of noise) mean final wealth is about 19 for both strategies (19.2 centred on the mid and 18.3 with skewing), the standard deviation of final wealth falls from about 7.8 to 4.6 and the standard deviation of final inventory halves from about 4.6 to 2.3: skewing gives up a little profit for much less risk. Spread capture averages about 18 per path with inventory P&L near zero, and capture plus inventory P&L matches final wealth to about 1e-12."
    },
    checkpoint: {
      title: "Checkpoint test",
      time: "105 minutes, closed book. Pass mark: 10 out of 12.",
      questions: [
        { q: "Fair value is 250 and you quote 248 / 252. What is the edge per fill, and the expected profit from 300 balanced, uninformed trades?", a: "Edge 2 per fill. Expected profit = 300 × 2 = 600." },
        { q: "What is the fair value of the larger of two fair dice, and of the sum of two dice given that the sum is at least 9?", a: "Larger die: 161/36 = 4.47. Sum given at least 9: 10." },
        { q: "Three cards are dealt (ace = 1, king = 13) and you see that one is a 10. What is the fair value of the three-card sum?", a: "10 + 2 × 354/51 = 23.88." },
        { q: "V is 80 or 120 with equal chance and 40% of traders are informed. What are the Glosten–Milgrom bid and ask?", a: "The spread is μ × range = 0.4 × 40 = 16, so the quotes are 100 ± 8 = 92 / 108." },
        { q: "V is 90 or 110 and 25% of traders are informed. What half-spread breaks even, and what happens at a half-spread of 1?", a: "Break-even half-spread is 10μ = 2.5. At 1 the profit per trade is 1 − 2.5 = −1.5." },
        { q: "μ = 0.2, V is 90 or 110 with equal prior. After one buy, what are the new bid and ask?", a: "π = 0.6, so the quotes are 100 / 103.85." },
        { q: "s = 200, q = −3, γ = 0.1, σ = 1, τ = 2. Find the reservation price.", a: "r = 200 − (−3)(0.1)(1)(2) = 200.6." },
        { q: "Fills arrive at A·e^(−kδ) with k = 2. What distance maximises profit per side, and what is the profit rate as a fraction of A?", a: "δ = 1/k = 0.5, and the profit rate is A/(ke) = A/(2e) = 0.184 A." },
        { q: "A strategy captures 0.05 per fill and loses 0.15 on each informed fill. What informed share makes it break even?", a: "0.05/0.15 = 1/3." },
        { q: "You make 5,000 fills with mean spread capture 0.05 and mean 1-minute markout −0.03. What is the expected P&L, and what does it say about the strategy?", a: "5,000 × 0.02 = 100. It is profitable, but more than half of the capture (0.03 of 0.05) goes to adverse selection, so a small rise in informed flow would turn it unprofitable." },
        { q: "A call has vega 15 per 1.00 volatility. What is the local price change for a 0.4-vol-point rise?", a: "0.4 vol points is 0.004 in decimal volatility, so the approximate price change is 15 × 0.004 = 0.06." },
        { q: "A delta-neutral book is short $700 vega per point in the front expiry and long $500 per point in the back expiry. Front vol rises 2 points while back vol falls 1 point. Find the first-order vega P&L and name the risk a delta hedge leaves untouched.", a: "Vega P&L = (−700 × 2) + (500 × −1) = −1,400 − 500 = −$1,900. Delta hedging does not remove gamma or expiry-bucket vega exposure." }
      ]
    }
  }
};
