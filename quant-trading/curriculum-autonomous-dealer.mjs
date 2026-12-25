// Applied IMC 15.0 autonomous-dealer course. The official challenge is a reference,
// not a simulator clone: round kits and API details must be read from each supplied release.
const problem = (id, level, q, a, hints, commonWrong, whyWrong) => ({
  id, level, q, a, hints, commonWrong, whyWrong,
  sourceCheck: "Answer not confirmed by a published source; derive it from the stated challenge rules and lesson assumptions."
});
const WORKED_EXAMPLE_DETAILS = {
  "ad-rfq-warm-1": {
    methodSelection: "Translate the customer's side into the dealer's side, then calculate the dealer-side edge.",
    reasoningSteps: [
      "A customer BUY means the dealer sells, so the dealer executes at the ask of 100.20.",
      "The dealer's immediate edge per unit is 100.20 − 100.00 = 0.20.",
      "Multiply by the filled quantity: 12 × 0.20 = 2.40."
    ],
    interpretation: "The fill creates a positive mark-to-fair edge but leaves the dealer short 12 units. The 2.40 is not guaranteed realised profit because the asset can move after the fill.",
    resultCheck: "The customer pays 12 × 100.20 = 1,202.40 while the reference value is 12 × 100.00 = 1,200.00; the difference is 2.40.",
    unitsAndConditions: "Prices are per unit, quantity is 12 units, and the calculation excludes later markout, fees, hedge costs and inventory risk."
  },
  "ad-rfq-interview-1": {
    methodSelection: "For a customer SELL, take the opposite side as dealer; calculate both the price edge and the cash/inventory signs.",
    reasoningSteps: [
      "The dealer buys 8 units at its bid of 99.70.",
      "The edge per unit is 100.00 − 99.70 = 0.30, giving 8 × 0.30 = 2.40.",
      "The dealer receives 8 units, so inventory changes by +8.",
      "The dealer pays 8 × 99.70 = 797.60, so cash changes by −797.60."
    ],
    interpretation: "The dealer has a positive immediate mark-to-fair edge and becomes long 8 units. That new exposure can help or hurt depending on subsequent prices and hedging.",
    resultCheck: "The received inventory is worth 8 × 100.00 = 800.00 at fair value; 800.00 − 797.60 = 2.40.",
    unitsAndConditions: "Cash and edge are in currency units; inventory is in product units. Fees and subsequent price movement are excluded."
  },
  "ad-rfq-hard-1": {
    methodSelection: "Separate customer-limit eligibility from competitive allocation, then assess whether improving the quote is worth the extra price concession.",
    reasoningSteps: [
      "For a customer BUY, the dealer's ask is eligible when it is at or below the hidden customer limit.",
      "100.25 ≤ 100.40, so your ask is eligible.",
      "The rival's ask of 100.20 is lower, so the rival wins the RFQ under the best-eligible-quote rule.",
      "At 100.20 you would tie; below 100.20 you may win but surrender more edge. Estimate fill probability and post-fill risk before changing."
    ],
    interpretation: "Eligibility is necessary but not sufficient for a fill. A dealer must price against both the customer's hidden limit and competing dealers.",
    resultCheck: "Check the direction twice: a customer BUY compares asks and the lowest eligible ask wins. A customer SELL compares bids and the highest eligible bid wins.",
    unitsAndConditions: "All prices are per unit. The example assumes the stated limit and rival quote are evaluated at the same matching time; tie allocation follows the round's published rule."
  },
  "ad-fv-warm-1": {
    methodSelection: "Apply the exact settlement identity by substitution; do not confuse an exact payoff rule with a noisy current-price estimate.",
    reasoningSteps: [
      "The published relation is B = 2A.",
      "Substitute A = 50.40: B = 2 × 50.40 = 100.80."
    ],
    interpretation: "If the settlement rule is exact, B's settlement value is determined by A's settlement value. Before settlement, B's exchange price can still differ because of time, uncertainty and liquidity.",
    resultCheck: "Reverse the relation: 100.80 ÷ 2 = 50.40, which recovers A.",
    unitsAndConditions: "A and B are settlement prices in the same currency-per-unit convention; ignore fees and basis effects for this exact-rule example."
  },
  "ad-fv-interview-1": {
    methodSelection: "Use linearity of expectation for a basket whose settlement is a weighted sum of two component values.",
    reasoningSteps: [
      "The A contribution is 0.5 × 101.20 = 50.60.",
      "The C contribution is 0.5 × 98.80 = 49.40.",
      "Add the contributions: 50.60 + 49.40 = 100.00."
    ],
    interpretation: "The basket estimate is the weighted average of the component estimates. The exact weights determine the settlement identity, while uncertainty in A and C still creates uncertainty in the basket.",
    resultCheck: "The weights sum to 1 and the result 100.00 lies between 98.80 and 101.20, as expected for equal positive weights.",
    unitsAndConditions: "All values are per-unit settlement estimates; the calculation assumes the stated 0.5/0.5 settlement weights."
  },
  "ad-fv-hard-1": {
    methodSelection: "Evaluate the fitted conditional-mean model at the current observable input, then keep its residual uncertainty separate from the point estimate.",
    reasoningSteps: [
      "Multiply the lagged A value by the fitted slope: 1.8 × 52 = 93.60.",
      "Add the fitted intercept: 93.60 + 1.50 = 95.10.",
      "Retain the validation residual standard deviation of 0.60 as a measure of prediction dispersion."
    ],
    interpretation: "95.10 is a model estimate, not a known payoff. The 0.60 residual scale should influence quote width, position size and confidence in the relationship.",
    resultCheck: "Substituting 52 into the stated equation reproduces 95.10; do not add or subtract 0.60 from every prediction as if it were a deterministic correction.",
    unitsAndConditions: "The estimate and residual scale use the product's price units. The fitted relation is valid only for the data regime and decision-time information on which it was trained."
  },
  "ad-quote-warm-1": {
    methodSelection: "Compute edge from the dealer's execution side: a customer BUY is filled against the dealer's ask.",
    reasoningSteps: [
      "The dealer sells at 100.30.",
      "Subtract fair value: 100.30 − 100.20 = 0.10 per unit."
    ],
    interpretation: "The ask is 0.10 above fair value, so the immediate mark-to-fair edge is positive before adverse selection, fees and inventory effects.",
    resultCheck: "The ask is above fair value, which is the correct sign for a positive dealer selling edge.",
    unitsAndConditions: "The result is currency per unit; it is not total PnL until multiplied by filled quantity and adjusted for later costs and markout."
  },
  "ad-quote-interview-1": {
    methodSelection: "Use conditional expected value: multiply the probability of winning by the quantity and the net edge conditional on a fill.",
    reasoningSteps: [
      "Immediate edge is 100.30 − 100.20 = 0.10 per unit.",
      "Subtract the expected adverse markout of 0.04, leaving 0.06 net edge per filled unit.",
      "Multiply by fill probability and quantity: 0.35 × 10 × 0.06 = 0.21."
    ],
    interpretation: "The quote has expected value 0.21 in this simplified model, even though most individual RFQs may not fill. The result is an expectation, not a guaranteed outcome.",
    resultCheck: "The conditional net edge is positive and the win probability is between 0 and 1; do not subtract the 0.04 markout again elsewhere in the same calculation.",
    unitsAndConditions: "The expected value is currency per RFQ; quantity is 10 units. The example excludes additional portfolio-risk charges and assumes the win-probability estimate is calibrated."
  },
  "ad-quote-hard-1": {
    methodSelection: "Compare candidates using probability × quantity × conditional net edge, then state the assumptions that make this objective incomplete.",
    reasoningSteps: [
      "Candidate A: 0.60 × 20 × 0.03 = 0.36.",
      "Candidate B: 0.25 × 20 × 0.12 = 0.60.",
      "Candidate B has the larger simplified expected value, 0.60 versus 0.36."
    ],
    interpretation: "The wider quote wins less often but earns enough more per fill to have the higher expected value. It may still be inferior after inventory risk, correlated positions, tail losses or estimation error.",
    resultCheck: "Recompute each candidate independently; B exceeds A by 0.24 in the simplified model.",
    unitsAndConditions: "Expected values are currency per RFQ; each candidate is for 20 units. The comparison assumes calibrated win probabilities and ignores portfolio interactions and tail risk."
  },
  "ad-inv-warm-1": {
    methodSelection: "Apply the cash and signed-inventory ledger from the dealer's perspective.",
    reasoningSteps: [
      "The dealer sells 10 units, so it receives 10 × 100.20 = 1,002.00 cash.",
      "Selling reduces signed inventory by 10, so the position change is −10."
    ],
    interpretation: "The dealer has more cash but is now short 10 units. Cash alone is not profit; the short position must be valued at the later market or settlement price.",
    resultCheck: "The dealer's execution cash flow is positive and the inventory change is negative, consistent with selling.",
    unitsAndConditions: "Cash is in currency units and inventory is in product units; no fees or settlement mark are included."
  },
  "ad-inv-interview-1": {
    methodSelection: "Compute settlement PnL as the cash flow plus signed inventory multiplied by the settlement price.",
    reasoningSteps: [
      "The sale adds 1,002 to cash.",
      "The remaining short position is worth −10 × 100.50 = −1,005 at settlement.",
      "Total contribution is 1,002 − 1,005 = −3."
    ],
    interpretation: "The original quote was 0.20 above the 100.00 reference, but the market subsequently rose by 0.50. The short position loses more than the initial edge earned.",
    resultCheck: "The identity cash + inventory × settlement price gives 1,002 + (−10 × 100.50) = −3.",
    unitsAndConditions: "Cash and PnL are in currency units; inventory is −10 units and settlement is 100.50 per unit. Excludes fees, penalties and other products."
  },
  "ad-inv-hard-1": {
    methodSelection: "Use the linear inventory reservation-price shift, then centre a symmetric quote around the shifted value.",
    reasoningSteps: [
      "Reservation price: r = V − γx = 50 − 0.02 × 20 = 49.60.",
      "Bid: 49.60 − 0.15 = 49.45.",
      "Ask: 49.60 + 0.15 = 49.75."
    ],
    interpretation: "The dealer is long, so its reservation price and both quote sides shift down. This makes selling more attractive and discourages adding to the long position.",
    resultCheck: "The midpoint of 49.45 and 49.75 is 49.60 and the full spread is 0.30.",
    unitsAndConditions: "Prices are per unit; inventory is +20 units; γ = 0.02 is an illustrative risk coefficient and h = 0.15 is the half-spread. This is a stylised model, not the full Avellaneda–Stoikov policy."
  },
  "ad-regime-warm-1": {
    methodSelection: "Map the round number to the published complexity tier before selecting a model.",
    reasoningSteps: [
      "Rounds 1–2 are the introductory tier.",
      "Rounds 3–5 introduce probabilistic product relationships and lead–lag effects."
    ],
    interpretation: "A strategy that works in the first tier should not be assumed to work unchanged when relationships must be estimated from data.",
    resultCheck: "Check the round table in the problem statement; do not infer mechanics from the round number alone when the participant kit differs.",
    unitsAndConditions: "This is a round classification, not a price or PnL calculation; exact mechanics remain round-kit dependent."
  },
  "ad-regime-interview-1": {
    methodSelection: "Standardise the residual using its validation mean and standard deviation.",
    reasoningSteps: [
      "Subtract the validation mean: 0.80 − 0 = 0.80.",
      "Divide by the validation standard deviation: 0.80 ÷ 0.20 = 4."
    ],
    interpretation: "A residual four standard deviations from the validation mean is unusual and warrants investigation. It could be a shock, data error or relationship break; the statistic alone does not identify the cause.",
    resultCheck: "A z-score of 4 corresponds to four validation standard deviations, not four price units.",
    unitsAndConditions: "The residual and its standard deviation share price units; the z-score is dimensionless. The validation distribution must remain relevant to the current regime."
  },
  "ad-regime-hard-1": {
    methodSelection: "Compute volume-weighted average price from executed quantities and prices, not from the best displayed price or a simple midpoint.",
    reasoningSteps: [
      "First-level notional is 40 × 100.00 = 4,000.",
      "Second-level notional is 60 × 100.10 = 6,006.",
      "Total notional is 10,006 and total quantity is 100, so VWAP = 10,006 ÷ 100 = 100.06."
    ],
    interpretation: "The second 60 units execute at a worse price because the first 40 units exhaust the best level. A midpoint-only hedge model understates execution cost when liquidity is finite.",
    resultCheck: "The VWAP is between 100.00 and 100.10 and is closer to 100.10 because 60% of the quantity executes there.",
    unitsAndConditions: "Prices are per unit, quantities are units and the calculation assumes the stated two execution levels with no extra fees."
  },
  "ad-research-warm-1": {
    methodSelection: "Use a paired comparison because baseline and candidate were evaluated on the same seed.",
    reasoningSteps: [
      "Candidate PnL is 15 and baseline PnL is 12.",
      "Paired improvement is 15 − 12 = +3."
    ],
    interpretation: "The candidate improved by 3 on this particular seed. One seed is a debugging observation, not evidence of a stable strategy improvement.",
    resultCheck: "Reverse the subtraction: baseline 12 plus improvement 3 equals candidate 15.",
    unitsAndConditions: "PnL uses the simulator's currency units; both strategies must share the same seed, fees and evaluation conditions."
  },
  "ad-research-interview-1": {
    methodSelection: "Compute the paired-difference mean, sample standard deviation and standard error.",
    reasoningSteps: [
      "Mean difference is (2 + 4 − 1 + 3) ÷ 4 = 2.",
      "Squared deviations from 2 are 0, 4, 9 and 1; their sum is 14.",
      "Sample variance is 14 ÷ (4 − 1) = 14/3, so sample standard deviation is about 2.16.",
      "Standard error is 2.16 ÷ √4 = 1.08."
    ],
    interpretation: "The estimated mean improvement is positive, but four seeds give substantial uncertainty. More independent paired sessions are needed before claiming a robust effect.",
    resultCheck: "The deviations sum to zero and the sample-variance denominator is n − 1 = 3, not n = 4.",
    unitsAndConditions: "All differences and dispersion measures are in PnL units; seeds must be independent and paired across baseline and candidate."
  },
  "ad-research-hard-1": {
    methodSelection: "Identify selection bias from repeated strategy search, then design an untouched evaluation.",
    reasoningSteps: [
      "Each of the 100 parameter settings is evaluated on noisy data.",
      "Selecting the maximum Sharpe chooses both genuine signal and favourable noise.",
      "The more settings tested, the greater the opportunity for an extreme result by chance.",
      "Freeze the selected specification and evaluate it on an untouched set of independent sessions; report all trials and uncertainty."
    ],
    interpretation: "A best observed Sharpe of 2.1 is a selected maximum, not an unbiased estimate of future performance. The search process itself must be included in the evidence.",
    resultCheck: "The experiment log should contain all 100 settings, selection criteria and the untouched holdout results; reporting only the winner fails this check.",
    unitsAndConditions: "Sharpe is dimensionless after annualisation convention; comparisons require consistent return frequency, costs and risk-free assumptions."
  },
  "ad-code-warm-1": {
    methodSelection: "Convert the customer side to the dealer side, then apply the baseline edge before tick rounding.",
    reasoningSteps: [
      "A customer BUY means the dealer sells, so the dealer quotes an ask.",
      "The baseline ask is fair value plus edge: 80.00 + 0.15 = 80.15."
    ],
    interpretation: "The price is the unrounded dealer ask. The official helper must then place it on the product's tick grid.",
    resultCheck: "The ask is above fair value by exactly 0.15; a price below fair value would reverse the intended dealer edge.",
    unitsAndConditions: "Prices and edge are per unit. This is before tick rounding, inventory skew and any product-specific constraints."
  },
  "ad-code-interview-1": {
    methodSelection: "For a customer SELL, compute the dealer bid below the inventory-adjusted reservation price.",
    reasoningSteps: [
      "The customer sells, so the dealer buys and submits a bid.",
      "Subtract the half-spread from reservation price: 40.12 − 0.10 = 40.02.",
      "Pass the unrounded value through the SDK's side-aware tick helper."
    ],
    interpretation: "The inventory-adjusted reservation price is the quote centre; the bid is lower by one half-spread to preserve the dealer's intended edge.",
    resultCheck: "The bid is below 40.12 by 0.10. Verify the returned tick-rounded value using the actual SDK helper.",
    unitsAndConditions: "Prices are per unit; 40.12 is the reservation price and 0.10 is the half-spread. This is before tick rounding."
  },
  "ad-code-hard-1": {
    methodSelection: "Quantise the desired hedge to an integer number of lots, then calculate the residual exposure.",
    reasoningSteps: [
      "A lot contains 5 units; 13 units contain two complete lots plus 3 units.",
      "Two lots correspond to 2 × 5 = 10 units.",
      "Selling 10 reduces the long position from +13 to +3."
    ],
    interpretation: "The hedge respects the lot-size constraint but cannot eliminate the final 3 units. The residual remains a risk exposure and must be tracked.",
    resultCheck: "10 is divisible by 5, and 13 − 10 = 3. A 13-unit sell would violate the lot size.",
    unitsAndConditions: "Inventory and hedge quantity are product units; lot size is 5 units. The exact SDK rounding convention must be checked in the participant kit."
  }
};

const worked = (id, level, q, a, failedApproach = null) => {
  const details = WORKED_EXAMPLE_DETAILS[id];
  if (!details) throw new Error(`Missing structured worked-example details for ${id}`);
  return {
    id, level, q, a, setup: q, ...details,
    ...(failedApproach ? { failedApproach } : {})
  };
};

export const QUANT_CURRICULUM_AUTONOMOUS_DEALER = {
  "autonomous-dealer": {
    title: "Autonomous Dealer: multi-product RFQ trading",
    level: "Beginner-friendly domain entry; basic Python, algebra and elementary probability are assumed",
    hours: "About 64–78 focused hours: 50–58 hours for the seven lessons, 12–18 hours for the capstone and 90–120 minutes for the checkpoint.",
    intro: "Build a dealer that prices customer requests for quotes (RFQs), wins trades without giving away its edge, manages inventory across related products and hedges when doing so is worth the cost. This course uses the 2026 Inter IIT Tech Meet 15.0 IMC Trading challenge as a concrete case study. It teaches the published rules and the transferable quantitative ideas; it does not reproduce the organisers' private runner or claim that a toy simulator predicts the competition leaderboard. Work in order. Attempt each opening problem before reading its solution, derive the quote logic yourself, and keep every experiment reproducible.",
    outcomes: [
      "Translate a customer RFQ into the dealer's opposite-side bid or ask, test eligibility and identify the winning quote under the published allocation rule.",
      "Distinguish a product's settlement dependency from its current market fair value, and estimate exact or statistical relationships without using future information.",
      "Derive an RFQ quote from expected value, fill probability, competitor prices and conditional adverse-selection cost.",
      "Track cash, signed inventory, settlement exposure, position limits, penalties and exchange hedge costs across a multi-product portfolio.",
      "Adapt models and risk limits as the number of products, relationship uncertainty, regime changes, market impact and liquidity constraints increase.",
      "Design seed-separated experiments, compare against baselines, run ablations and explain performance without overfitting a public path.",
      "Implement and test the documented Python Dealer interface with correct tick/lot handling, bounded runtime and safe return types."
    ],
    prerequisites: [
      "Basic Python: functions, dictionaries, loops and classes.",
      "Algebra and elementary probability: expected value, conditional probability and variance.",
      "Recommended companion study: Quant Trading → Market Making and Market Microstructure. Those courses own the general foundations; this course owns the RFQ-dealer application."
    ],
    lessons: [
      {
        title: "Lesson 1. The RFQ auction and dealer economics",
        time: "5–6 hours",
        basics: "An RFQ is a customer's request for a price on a particular product and quantity. The customer says whether they want to BUY or SELL. That is the customer's side, not yours: when the customer buys, you are the seller and quote an ask; when the customer sells, you are the buyer and quote a bid. Example: a customer asks to buy 10 units and you quote 100.20. If your quote wins and is eligible, you sell 10 units at 100.20.",
        assumptions: ["The customer side is stated from the customer's perspective; the dealer takes the opposite side.","The hidden limit is unique to each RFQ and is measured from the exchange price at matching.","Only the best eligible quote wins; ties are random and fills are all-or-nothing.","The latest quote before the deadline is the one evaluated."],
        openingProblem: {
          id: "ad-rfq-opening",
          prompt: "At the matching-time exchange price of 100.00, the customer's hidden relative tolerance is 0.004 (0.4%), so its maximum acceptable price is 100.40. Your ask is 100.25 and a rival's ask is 100.20. Are you eligible? Do you win? What must you check before calling this a profitable trade?"
        },
        teach: [
          "Treat every RFQ as a small auction. The customer publishes the product, side, quantity and deadline. Dealers submit or update quotes. When the deadline closes, the best eligible quote wins. On a customer BUY, the lowest eligible ask is best; on a customer SELL, the highest eligible bid is best. A quote can be eligible but still lose because another dealer is more competitive.",
          "The hidden customer limit is not a fixed price the dealer can read. The challenge defines it as a maximum relative distance from the exchange price at the instant of matching. Let Xₘ be that matching-time exchange price and τ the order's hidden tolerance fraction; d = τXₘ. A customer BUY has limit Lᵦ = Xₘ(1 + τ); a customer SELL has limit Lₛ = Xₘ(1 − τ). Your ask must be at or below Lᵦ, or your bid at or above Lₛ. The tolerance varies by RFQ and is never shown to the dealer. Because exchange prices update while an RFQ is open, the matching-time reference can differ from the price you saw when you first quoted.",
          "In the published challenge, fills are all-or-nothing at the dealer's quoted price. The latest quote you submitted before the deadline is the one that counts. This makes quote replacement a state-management problem: a strategy must know which quote is currently live, avoid accidentally leaving stale prices in place and handle a decision to withdraw.",
          "The default session format uses five-second RFQ intervals, ten exchange-price updates per interval (one every 0.5 seconds), and a two-second final hedge window after the last interval. RFQs per interval grow from roughly three in small rounds to 50 or more in large rounds. The demo starts with 100,000 in capital. Treat these as published defaults and confirm the current round's specification before coding.",
          "A customer fill changes both cash and inventory. Selling to a customer increases cash and makes your position more short; buying from a customer spends cash and makes your position more long. The quoted spread is not automatically profit. The asset may move after the fill, your inventory may be expensive to hold, and you may pay to hedge or face a settlement penalty."
        ],
        definitions: [
          { term: "RFQ", definition: "Request for quote: a customer asks dealers to price a stated product, side and quantity before a deadline." },
          { term: "Customer side", definition: "BUY means the customer wants to buy from you; SELL means the customer wants to sell to you." },
          { term: "Ask / bid", definition: "Your ask is the price at which you sell to the customer; your bid is the price at which you buy from the customer." },
          { term: "Hidden customer limit", definition: "The maximum permitted distance from the exchange price at matching; it induces a maximum acceptable ask for a customer BUY or a minimum acceptable bid for a customer SELL." },
          { term: "Eligibility", definition: "Your ask must be no higher than a BUY customer's derived limit; your bid must be no lower than a SELL customer's derived limit." },
          { term: "Allocation", definition: "Among eligible quotes, the lowest ask wins a customer BUY and the highest bid wins a customer SELL; ties follow the stated random rule." },
          { term: "All-or-nothing fill", definition: "The complete RFQ quantity trades or none of it does. Do not assume partial fills." }
        ],
        derivation: [
          { title: "Step 1 — write the customer constraint", text: "Let Xₘ be the exchange price at matching and τ the hidden relative tolerance fraction. Then Lᵦ = Xₘ(1 + τ) and Lₛ = Xₘ(1 − τ). For requested quantity q and quote p, eligibility is p ≤ Lᵦ for a customer BUY and p ≥ Lₛ for a customer SELL. The inequalities reverse because the dealer is on the opposite side of the customer. Use Xₘ, not a stale exchange price from the first quote update." },
          { title: "Step 2 — add competition", text: "Let A* be the lowest rival ask for a customer BUY and B* the highest rival bid for a customer SELL. Ignoring the tie rule, you win a BUY RFQ only if p ≤ L and p < A*. You win a SELL RFQ only if p ≥ L and p > B*. Passing the eligibility test alone is not enough." },
          { title: "Step 3 — compute the immediate mark at a fair value", text: "If V is your current fair-value estimate, a customer BUY gives the dealer a short position: the immediate mark-to-fair edge is q(p − V). A customer SELL gives the dealer a long position: the immediate mark-to-fair edge is q(V − p). Positive edge is favourable before later price movement, fees, penalties and risk." },
          { title: "Step 4 — keep the state transition explicit", text: "After a customer BUY fill, cash changes by +qp and position changes by −q. After a customer SELL fill, cash changes by −qp and position changes by +q. This sign convention must remain consistent in your simulator, risk model and final PnL calculation." }
        ],
        figure: {
          asset: "./assets/autonomous-dealer-rfq-cycle.svg",
          alt: "A flow diagram from customer RFQ through dealer quote, eligibility and competition, fill, inventory update and hedge or settlement.",
          caption: "The trade is only one transition in a longer decision loop. A quote can be eligible without winning; a fill then changes inventory and later PnL."
        },
        worked: [
          worked("ad-rfq-warm-1", "Warm-up", "A customer BUY RFQ has quantity 12, fair value 100.00 and your ask is 100.20. If it fills, what is the immediate edge before subsequent price movement?", "You sell 12 at 100.20 while the reference value is 100.00. Edge per unit is 100.20 − 100.00 = 0.20. Total immediate mark-to-fair edge is 12 × 0.20 = 2.40. This is not guaranteed realised profit: the asset can move after the fill."),
          worked("ad-rfq-interview-1", "Interview", "A customer SELL RFQ has quantity 8, fair value 100.00 and your bid is 99.70. If it fills, calculate the dealer's immediate edge and the position change.", "You buy 8 from the customer. Edge per unit is 100.00 − 99.70 = 0.30, so immediate mark-to-fair edge is 8 × 0.30 = 2.40. Dealer inventory increases by +8 and cash decreases by 8 × 99.70 = 797.60."),
          worked("ad-rfq-hard-1", "Hard", "The customer BUY limit is 100.40, your ask is 100.25 and the best rival ask is 100.20. Determine eligibility, allocation and the information needed to decide whether to quote again.", "Your ask is eligible because 100.25 ≤ 100.40, but you lose because 100.20 is a better eligible rival ask. Re-quoting at 100.20 would create a tie and the published tie rule would matter; quoting below 100.20 may win but gives away more edge. Before updating, estimate fill probability, post-fill value risk and the value of keeping the RFQ.", "A common failed approach checks only whether your quote is inside the customer's limit. That proves eligibility, not allocation. The correct approach evaluates both constraints, then compares the expected value of the quote with the value of passing.")
        ],
        failureCase: "Do not confuse the side in the RFQ with the side of your position. If you treat a customer BUY as your own BUY, you will quote a bid instead of an ask and update cash and inventory with the wrong signs. Also, a quote inside the customer limit can still lose to a rival.",
        openingSolution: "You are eligible because 100.25 ≤ 100.40. You do not win because the rival's 100.20 ask is lower. You should not automatically move to 100.19: first estimate the chance of winning, the edge left at that price, the risk of an informed customer and the effect on your inventory. A price that wins more orders can still lower expected net PnL.",
        exercises: [
          problem("ad-rfq-01","Warm-up","A customer BUYs 5 units. Which side do you quote, and what happens to your position if the quote fills?","Quote an ask. Your position decreases by 5 because you sell 5 units.",["Read BUY as the customer's action.","You are on the opposite side.","Selling reduces signed inventory."],"Quote a bid and increase inventory.","BUY describes the customer, not the dealer; the dealer sells."),
          problem("ad-rfq-02","Warm-up","A customer SELLs 7 units. Your bid is 49.80 and the hidden limit is 49.70. Is the quote eligible?","Yes. A seller requires a bid at or above its minimum acceptable price, and 49.80 ≥ 49.70.",["A customer SELL needs you to buy.","The customer sets a minimum sale price.","Check bid ≥ limit."],"No, because 49.80 is below 50.00.","The relevant threshold is 49.70, not an assumed round number."),
          problem("ad-rfq-03","Warm-up","For a customer BUY, your ask is 100.10, the rival ask is 100.10 and both are eligible. What decides the winner?","The stated tie rule. In this challenge specification, ties are resolved randomly; a tie does not guarantee a fill.",["Compare the best eligible asks.","Recognise equality.","Read the published tie rule."],"You always win because you arrived first.","Do not import price-time priority from an exchange limit order book into a separate RFQ allocation rule."),
          problem("ad-rfq-04","Interview","A customer BUYs 20 units. Your ask is 25.15, rival asks are 25.10 and 25.30, and the customer limit is 25.25. State the result.","Your quote is eligible, the 25.10 rival is also eligible, and you lose to that rival.",["Check 25.15 ≤ 25.25.","Find the lowest eligible ask.","Compare your ask with 25.10."],"You win because you are inside the customer limit.","Eligibility and best-quote allocation are separate tests."),
          problem("ad-rfq-05","Interview","You quote 99.90 on a customer SELL RFQ, then replace it with 99.85 before the deadline. Which quote is evaluated?","Only the latest quote, 99.85, is evaluated at the deadline.",["Identify the deadline rule.","Replacement changes the current quote.","Do not combine both quotes."],"Both quotes remain live and the best one counts.","The published format states that only the latest quote counts.")
        ]
      },
      {
        title: "Lesson 2. Product fair value and settlement relationships",
        time: "7–8 hours",
        basics: "A product's exchange price is what the market is trading now. Fair value is your estimate of what that product is worth given information available now. A settlement rule describes how the final payoff is calculated. These are related, but they are not the same object. Example: if product B settles at twice product A's final price, B's settlement value depends on A at settlement; B's current exchange price can still differ because time, uncertainty and liquidity remain.",
        assumptions: ["Published settlement identities are exact at settlement; current fair values remain estimates before settlement.","Historical observations must be aligned by timestamp and use no future data.","Estimated relationships must be validated on data not used to fit them."],
        openingProblem: {
          id: "ad-fair-opening",
          prompt: "The published rule says B settles at 2 × A's final settlement price. A currently trades at 50.10 and B at 100.10. Is B's current fair value automatically 100.20? Explain what is known exactly, what must be forecast and what uncertainty remains."
        },
        teach: [
          "The problem statement separates products with exact settlement formulas from products whose relationships must be estimated. If B settles at 2 × A, the final settlement value of B is exactly twice A's final settlement price. That identity does not force today's exchange price of B to equal twice today's price of A. Before settlement, A can move, B can carry a different liquidity premium and the market can price uncertainty about the remaining path.",
          "For an exact basket rule such as Basket = 0.5A + 0.5C, the final basket settlement follows the published formula. Your task is to estimate the relevant final values from current public prices and the available history, then quantify the remaining uncertainty. Keep the contract formula exact and the forecast uncertain; never blur the two.",
          "For a probabilistic relationship, estimate a model from the released historical series. A simple starting point is Bₜ = α + βAₜ₋ₗ + εₜ, where l is a lead/lag measured in observations and ε is the residual. The fitted value is a conditional estimate, not a guarantee. Check residual spread, parameter uncertainty, time alignment and whether the relationship survives on data not used for fitting.",
          "A correlation coefficient is not a pricing model by itself. Two products may move together because of a shared market factor, but the correlation can change or disappear. A useful dealer model needs a reason for the relationship, a forecast of the relevant horizon, an uncertainty estimate and a rule for reducing exposure when the relationship breaks."
        ],
        definitions: [
          { term: "Fair value", definition: "A current estimate of value conditional on the information available at the decision time; it is not necessarily the last traded price." },
          { term: "Settlement rule", definition: "The published formula used to calculate a product's terminal settlement value." },
          { term: "Exact dependency", definition: "A deterministic relationship in the settlement formula, such as Bₛ = 2Aₛ; it does not imply current exchange prices must satisfy the same identity." },
          { term: "Residual", definition: "The difference between an observed product value and a model's fitted value." },
          { term: "Lead–lag", definition: "A relationship in which movements in one time series tend to precede movements in another." },
          { term: "Prediction uncertainty", definition: "Uncertainty about the future value around a fitted expectation; it should affect quote width and position size." }
        ],
        derivation: [
          { title: "Step 1 — write the terminal contract", text: "For Bₛ = 2Aₛ, the settlement identity is exact at settlement time s. For Basketₛ = 0.5Aₛ + 0.5Cₛ, the weights are exact. Treat these as contract rules, not estimated regression coefficients." },
          { title: "Step 2 — turn the contract into a current estimate", text: "Before settlement, use the information available at time t to form conditional expectations. For the first rule, E[Bₛ | information at t] = 2E[Aₛ | information at t]. If no price drift is assumed and the horizon is short, current A may be a starting estimate, but uncertainty and any known carry or liquidity effects must be stated." },
          { title: "Step 3 — estimate only what is not published", text: "For an unknown relationship, fit Bₜ = α + βAₜ₋ₗ + εₜ on historical data. Estimate α and β using training observations only, then forecast B from information available at the live decision time. Never use a future A value or the hidden session seed." },
          { title: "Step 4 — carry the residual into risk", text: "Let εₜ = Bₜ − (α̂ + β̂Aₜ₋ₗ). A large or unstable residual means the relationship is less reliable. Track residual mean and scale, compare them out of sample and reduce the position or widen quotes when the current residual is unusual." }
        ],
        figure: {
          asset: "./assets/autonomous-dealer-settlement-graph.svg",
          alt: "A two-layer diagram separates the exact terminal settlement formula from the uncertain current estimate built from public prices and historical data.",
          caption: "Exact settlement rules define the final payoff. The dealer still estimates current value and uncertainty before that payoff is known."
        },
        worked: [
          worked("ad-fv-warm-1","Warm-up","At settlement, B = 2A and A settles at 50.40. What is B's settlement value?","B settles at 2 × 50.40 = 100.80. This is an exact calculation because the rule is published."),
          worked("ad-fv-interview-1","Interview","A basket settles at 0.5A + 0.5C. Your estimates of their settlement values are 101.20 and 98.80. Find the basket estimate.","The weighted estimate is 0.5 × 101.20 + 0.5 × 98.80 = 50.60 + 49.40 = 100.00. The weights come from the exact rule; uncertainty in A and C still creates uncertainty in the basket."),
          worked("ad-fv-hard-1","Hard","A model fitted on training data is B̂ₜ = 1.5 + 1.8Aₜ₋₁. At the decision time, Aₜ₋₁ = 52 and the residual standard deviation on validation data is 0.60. Compute the point estimate and explain why quoting as if it were exact is unsound.","Point estimate is 1.5 + 1.8 × 52 = 95.10. The validation residual scale of 0.60 means realised B values have material dispersion around the fitted line. Quote width and inventory should reflect that uncertainty, and the relationship should be checked for parameter drift.", "The failed shortcut treats the fitted value 95.10 as a known payoff. A regression prediction is an estimate; it does not remove residual risk or parameter uncertainty.")
        ],
        failureCase: "A common modelling error is to substitute a current exchange price into a final settlement formula and call the result an arbitrage. The formula is exact only for settlement values. Before settlement, future prices are unknown, and hedging, fees, liquidity and timing can erase the apparent difference.",
        openingSolution: "No. The rule tells you that B's final settlement equals twice A's final settlement. If you use A's current price as a simple no-drift proxy, you get 2 × 50.10 = 100.20, but that is a forecast assumption, not an identity for today's B price. A proper value estimate must state the horizon, expected movement, residual or forecast uncertainty and execution costs.",
        exercises: [
          problem("ad-fv-01","Interview","A settles at 41.50 and C settles at 3A − 2. Compute C's settlement value.","C = 3 × 41.50 − 2 = 122.50.",["Substitute the terminal A value.","Multiply before subtracting.","Keep the rule exact."],"C = 3 × current C price − 2.","The settlement rule references A, not C."),
          problem("ad-fv-02","Interview","A basket settles at 0.25A + 0.75C. If estimated settlement values are A=80 and C=100, find the basket estimate.","0.25 × 80 + 0.75 × 100 = 20 + 75 = 95.",["Multiply each product by its published weight.","Add the weighted terms.","Check that weights sum to one."],"The answer is the unweighted average, 90.","The formula gives different weights; it is not a simple average."),
          problem("ad-fv-03","Interview","A fitted relationship is B̂=2+1.5A. Find B̂ when A=40. What does the value not tell you?","B̂=2+1.5×40=62. It does not tell you the residual, parameter uncertainty or whether the model is stable.",["Substitute A into the fitted equation.","Compute the point prediction.","Separate point prediction from uncertainty."],"62 is guaranteed to be B's next price.","The model is an estimate, not a deterministic rule."),
          problem("ad-fv-04","Hard","A and B have correlation 0.98 in the first sample and 0.35 in the holdout. What should a dealer conclude?","The relationship is unstable across samples. Do not deploy the first-sample model unchanged; investigate regime differences, reduce exposure, widen quotes or stop using the relationship until validated.",["Compare both periods, not only the fit sample.","Ask whether the difference is sampling noise or a regime break.","Choose a risk response, not just a new coefficient."],"Use 0.98 because the largest correlation is best.","Selecting the more favourable sample is look-ahead/selection bias and ignores the holdout evidence."),
          problem("ad-fv-05","Hard","A signal uses Aₜ₊₁ to predict Bₜ. Why is it invalid for a live quote at time t?","Aₜ₊₁ is future information unavailable when the quote is submitted. The backtest leaks information and will overstate live predictive ability.",["Write down the decision timestamp.","Check when each feature becomes available.","Remove any future observation."],"It is acceptable because A and B are correlated.","Correlation does not make future data observable.")
        ]
      },
      {
        title: "Lesson 3. Winning RFQs without giving away edge",
        time: "8–9 hours",
        basics: "A quote controls two competing probabilities. A tighter quote may win more RFQs, but it leaves less edge on each fill. A wider quote preserves more edge but may lose every order. The correct question is not simply 'How do I win more?' It is 'Which quote gives the best expected net value after the chance of winning, post-fill price movement and the risk created by another position?'",
        assumptions: ["Win probability is conditional on customer eligibility and rival quotes.","Expected edge is measured from the dealer's side, not the customer's side.","Adverse markout, hedge cost and risk charges are conditional on a fill and must not be double-counted.","Passing has value zero in the simplified quote comparison."],
        openingProblem: {
          id: "ad-quote-opening",
          prompt: "A customer BUY RFQ is for 10 units. Your ask is 100.30, current fair value is 100.20, estimated win probability is 0.35 and the expected adverse markout conditional on a fill is 0.04 per unit. Ignoring inventory cost, what is the expected value of this quote?"
        },
        teach: [
          "A quote is a decision under incomplete information. You see the public market and the RFQ, but you do not see the customer's reservation limit or the rival quotes. A useful model estimates how likely the customer is to trade at your price and how much value you lose, on average, when that trade occurs.",
          "For a customer BUY, you sell at an ask. If the ask is above your current fair value, the immediate edge per unit is ask − fair value. For a customer SELL, you buy at a bid; immediate edge per unit is fair value − bid. These signs are easy to reverse, so write the dealer's cash and position changes before building an optimiser.",
          "The customer can be informed. If an informed customer buys from you, it may be because the asset is worth more than your estimate; you are short just before an upward move. If an informed customer sells to you, it may be because the asset is worth less; you are long just before a downward move. The average loss conditional on a fill is adverse selection.",
          "A first expected-value model is probability of winning multiplied by expected net edge conditional on winning, multiplied by quantity. The conditional net edge must include the expected post-fill markout and any transaction or risk cost. Passing has expected value zero in the simplified comparison, so a quote with negative expected net value should not be submitted merely to increase order count."
        ],
        definitions: [
          { term: "Win probability", definition: "The probability that your quote is both customer-eligible and best among the competing quotes." },
          { term: "Customer limit distribution", definition: "A model of hidden reservation prices inferred from available RFQ outcomes; each order may have its own limit." },
          { term: "Adverse selection", definition: "Expected price movement against the dealer conditional on being filled, often because the customer has better information." },
          { term: "Markout", definition: "The change in the reference price after a fill, measured at a stated horizon and with a stated sign convention." },
          { term: "Net edge", definition: "Immediate quote edge after subtracting expected adverse markout, fees, impact and any modelled risk charge." },
          { term: "Pass decision", definition: "Choosing not to quote or returning None when the expected value of trading is worse than abstaining." }
        ],
        derivation: [
          { title: "Step 1 — compute immediate edge", text: "For customer BUY with ask a and fair value V, e₀ = a − V. For customer SELL with bid b, e₀ = V − b. Both are measured from the dealer's perspective and are positive when the quoted trade is favourable at the current estimate." },
          { title: "Step 2 — subtract conditional adverse selection", text: "Let m be the expected adverse markout per unit conditional on a fill, measured positive when it hurts the dealer. Let c collect per-unit fees, hedge cost and any other execution cost. Then the conditional net edge is e = e₀ − m − c." },
          { title: "Step 3 — include the chance of winning", text: "Let Pᵥ be the probability that the quote wins and q the requested quantity. A simple expected value is EV = Pᵥ × q × e. If passing has value zero, quote only when EV exceeds the required buffer for model error and portfolio risk. This simple equation assumes the order's value can be treated independently; later lessons relax that assumption." },
          { title: "Step 4 — recognise that the quote changes Pᵥ", text: "Changing a quote changes both e₀ and Pᵥ. You therefore evaluate a set of candidate prices or a calibrated policy rather than maximise quote width or fill rate in isolation. Estimate the win curve from past outcomes, but do not treat a competitor model fitted on one public path as ground truth." }
        ],
        figure: {
          asset: "./assets/autonomous-dealer-quote-probability.svg",
          alt: "A conceptual curve where tighter quotes increase fill probability but reduce edge per fill; expected value is the product of the two after adverse selection.",
          caption: "The best quote balances probability of winning against net edge per fill. This is a conceptual illustration, not a fitted curve."
        },
        worked: [
          worked("ad-quote-warm-1","Warm-up","A customer BUY ask is 100.30 and fair value is 100.20. Find the immediate edge per unit.","The dealer sells for 100.30 while fair value is 100.20, so immediate edge is 0.10 per unit."),
          worked("ad-quote-interview-1","Interview","Using the opening problem, compute expected quote value for 10 units.","Immediate edge is 100.30 − 100.20 = 0.10 per unit. Conditional net edge after the 0.04 adverse markout is 0.06. Expected value is 0.35 × 10 × 0.06 = 0.21, before any further portfolio-risk charge."),
          worked("ad-quote-hard-1","Hard","Two candidate asks have (win probability, net edge) of (0.60, 0.03) and (0.25, 0.12). For 20 units, compare expected values and explain a limitation.","Candidate A gives 0.60 × 20 × 0.03 = 0.36. Candidate B gives 0.25 × 20 × 0.12 = 0.60, so B has the higher simplified expected value. This assumes the estimates are calibrated, the RFQ's outcome does not change other positions and the tail risk is acceptable.", "The failed rule 'choose the tightest quote because it wins more' selects A and ignores edge. The opposite rule 'always choose the widest quote' ignores fill probability. Compare their expected net values and then account for uncertainty and portfolio risk.")
        ],
        failureCase: "A high observed fill rate does not prove a good strategy. If customers trade precisely when your value estimate is stale, filled orders can have negative markouts. Measure markouts conditional on a fill and by product, side, quote distance and horizon; do not mix filled and unfilled RFQs.",
        openingSolution: "Immediate edge is 100.30 − 100.20 = 0.10 per unit. Conditional net edge after the 0.04 adverse markout is 0.06. Expected value is 0.35 × 10 × 0.06 = 0.21. It is positive in this simplified model, but the model still omits inventory risk, parameter uncertainty and any impact or penalty cost.",
        exercises: [
          problem("ad-quote-01","Interview","A customer SELL RFQ has a bid of 49.80 and fair value 50.00. Find the dealer's immediate edge per unit.","50.00 − 49.80 = 0.20 per unit.",["Customer SELL means the dealer buys.","Compare fair value with the bid.","Use V − b."],"49.80 − 50.00 = −0.20.","That is the customer-side sign; from the dealer's perspective a buy below fair value has positive edge."),
          problem("ad-quote-02","Interview","A quote has win probability 0.4, quantity 15 and conditional net edge 0.08 per unit. Calculate simplified expected value.","0.4 × 15 × 0.08 = 0.48.",["Multiply probability by quantity.","Multiply by edge per unit.","Interpret as expected value, not a guaranteed fill."],"15 × 0.08 = 1.20.","That is the value conditional on filling; expected value must include the probability of filling."),
          problem("ad-quote-03","Interview","A customer BUY ask is 101.10, fair value 101.00 and expected adverse markout is 0.14 per unit. Fees and inventory cost are zero. Should the dealer quote under the simplified model?","No. Net edge is 0.10 − 0.14 = −0.04 per unit; expected value is negative for any positive win probability.",["Compute immediate ask edge.","Subtract the conditional markout.","Check the sign before multiplying by win probability."],"Yes, because the ask is above fair value.","The positive immediate edge is smaller than the expected loss after the fill."),
          problem("ad-quote-04","Hard","A model predicts win probability 0.7 on a sample of 10 RFQs. Why is that estimate fragile, and what would improve it?","Ten observations give high sampling uncertainty and may not represent current products, sides or regimes. Use more independent data, report uncertainty, stratify carefully and validate on a held-out period; shrink extreme estimates when data are sparse.",["Count how many outcomes support the estimate.","Ask whether the sample matches the current regime.","Separate fitting data from validation data."],"The estimate is reliable because 0.7 is a large probability.","A high point estimate is not evidence of precision; the sample size and selection matter."),
          problem("ad-quote-05","Hard","A quote has immediate edge 0.12, adverse markout 0.05, hedge cost 0.02 and a separate risk charge 0.03 per unit. Its win probability is 0.5 for quantity 40. Compute the modelled expected value.","Net edge is 0.12 − 0.05 − 0.02 − 0.03 = 0.02. EV = 0.5 × 40 × 0.02 = 0.40.",["Subtract every per-unit cost once.","Do not double count the risk charge.","Multiply net edge by win probability and quantity."],"EV = 0.5 × 40 × 0.12 = 2.40.","That ignores adverse selection, hedge cost and the explicit risk charge.")
        ]
      },
      {
        title: "Lesson 4. Inventory, portfolio risk and hedging",
        time: "8–9 hours",
        basics: "Inventory is the collection of positions left after customer fills and exchange trades. A long position means you own units; a short position means you owe units. Cash and inventory must be tracked together. Example: selling 10 units at 100 adds 1,000 to cash and changes inventory by −10. If the asset later settles at 101, the short position is worth −1,010, so the total marked value is −10 before other costs.",
        assumptions: ["Positions are signed and maintained separately for each product.","Settlement multipliers, exchange fees and product-specific penalties come from the applicable round specification.","Customer fills may breach position limits; excess units are charged at interval boundaries and settlement.","Exchange trades that would move a position further beyond its limit are rejected."],
        openingProblem: {
          id: "ad-inventory-opening",
          prompt: "You sell 10 units to a customer at 100.20 and later the product settles at 100.50. Ignore fees and penalties. What are the cash change, position change and PnL contribution? Why did the initially positive quote edge not protect you?"
        },
        teach: [
          "For each product i, let cash be C and signed position be xᵢ. A positive xᵢ is long; a negative xᵢ is short. Before fees and penalties, the marked value is C + ΣxᵢPᵢ. At settlement, replace Pᵢ by the product's settlement value and subtract starting capital, fees and penalties to obtain net PnL.",
          "A dealer should not assess each RFQ in isolation. Two products may be economically linked, so a long in one and a short in another can partially offset exposure. Conversely, a portfolio with small net dollar value can still have concentrated basis, correlation or liquidity risk. Measure exposures using the relationship model and stress the model when it fails.",
          "An inventory-aware quote shifts the dealer's reservation price. If inventory is too long, the dealer should generally lower its willingness to buy and make selling more attractive. If inventory is too short, it should generally raise its willingness to sell and make buying more attractive. This is a risk adjustment, not a free source of profit.",
          "Hedging trades on the exchange to reduce or reshape the portfolio. It costs fees and may incur spread, impact or finite-liquidity costs. The challenge permits holding positions; the decision is whether expected settlement risk and penalties are greater than the cost of hedging now. A universal 'always hedge to zero' rule is a baseline, not an optimal strategy. Customer trades are free under the published rules; exchange trades incur the stated per-unit and/or notional fees. Confirm any round-specific change in the product specification.",
          "Position limits apply per product and direction. Exchange trades that would move a position further beyond its limit are rejected, but customer fills can breach the limit. Excess units are penalised at every interval boundary and again at settlement until the position is reduced. The actual limit and penalty rate are product-specific and must be read from that round's product specifications."
        ],
        definitions: [
          { term: "Signed inventory", definition: "Positive quantity is long; negative quantity is short. Customer BUY fills reduce dealer inventory, customer SELL fills increase it." },
          { term: "Cash ledger", definition: "Customer sales add cash; customer purchases spend cash; exchange hedges change cash at the execution price and incur the specified exchange fees." },
          { term: "Marked portfolio value", definition: "Cash plus each signed position multiplied by its current or settlement price and product multiplier." },
          { term: "Reservation price", definition: "The dealer's inventory-adjusted estimate of the price at which it is indifferent to buying or selling another unit." },
          { term: "Hedge", definition: "An exchange trade that reduces or changes exposure; it is not counted as customer volume in the published scoring rules." },
          { term: "Position-limit penalty", definition: "A charge for quantities beyond the stated limit, applied at the times and by the formula in the round specification." }
        ],
        derivation: [
          { title: "Step 1 — update cash and inventory consistently", text: "For a customer BUY of quantity q at ask a: C′ = C + qa and x′ = x − q. For a customer SELL of quantity q at bid b: C′ = C − qb and x′ = x + q. Write these updates into one tested function and reuse it everywhere." },
          { title: "Step 2 — mark the whole portfolio", text: "For product prices Pᵢ and multipliers mᵢ, marked value is C + ΣxᵢPᵢmᵢ. At settlement use settlement prices. Net PnL also subtracts starting capital, exchange fees and any position or rule penalties. Do not count hedge turnover as customer order volume." },
          { title: "Step 3 — shift price for inventory", text: "A simple reservation-price model is rᵢ = Vᵢ − γᵢxᵢ, with γᵢ ≥ 0. A long position xᵢ > 0 lowers rᵢ; a short position raises it. An ask can be rᵢ + hᵢ and a bid rᵢ − hᵢ. The parameter γ must be scaled to product units and risk, not copied blindly across assets." },
          { title: "Step 4 — compare holding with hedging", text: "Let H be the expected loss avoided by hedging, F the exchange fees and S the expected spread/impact cost. Hedging is attractive when the reduction in risk and expected penalties exceeds F + S. This comparison is state- and horizon-dependent; it is not a fixed instruction to flatten every position." }
        ],
        figure: {
          asset: "./assets/autonomous-dealer-inventory-skew.svg",
          alt: "A dealer's reservation price shifts down when long and up when short; bid and ask move with it while retaining a spread.",
          caption: "Inventory skew moves the centre of the quote. Spread width and inventory skew are separate controls."
        },
        worked: [
          worked("ad-inv-warm-1","Warm-up","You sell 10 units at 100.20. Find the cash and position changes.","Cash increases by 10 × 100.20 = 1,002. Position decreases by 10, so the dealer becomes 10 units shorter."),
          worked("ad-inv-interview-1","Interview","Use the opening problem. Compute PnL contribution at settlement.","Cash change is +1,002 and position is −10. Settlement contribution is 1,002 + (−10 × 100.50) = 1,002 − 1,005 = −3. The initial quote was 0.20 above the 100.00 reference, but the subsequent 0.50 price rise cost 0.50 per short unit."),
          worked("ad-inv-hard-1","Hard","A product has fair value 50, inventory +20 and γ=0.02. With half-spread h=0.15, compute reservation price, bid and ask. Interpret the change.","Reservation price r = 50 − 0.02×20 = 49.60. Bid = 49.60 − 0.15 = 49.45; ask = 49.60 + 0.15 = 49.75. The dealer is long, so both quotes shift down by 0.40 to encourage selling and discourage further buying.", "A failed approach changes only the bid because a long position is created by customer SELL fills. But both sides should be centred on the lower reservation price; the ask is also more attractive so that inventory can be reduced.")
        ],
        failureCase: "Do not mark a short position as a positive asset or add the hedge quantity instead of subtracting it. Those sign errors can make a losing portfolio appear profitable. Customer trades are free under the published challenge rules; exchange trades incur the specified per-unit and/or notional fees. Recheck the applicable round specification in case it changes.",
        openingSolution: "Cash increases by 10 × 100.20 = 1,002 and the dealer's position changes by −10. At settlement the contribution is 1,002 − 10 × 100.50 = −3. The initial quote earned 0.20 relative to the old fair value, but the subsequent upward move cost 0.50 per unit on the short position. Quote edge is only one part of the result.",
        exercises: [
          problem("ad-inv-01","Interview","A customer SELLs 6 units at 49.90. What are the dealer's cash and position changes?","Cash changes by −6×49.90 = −299.40 and position changes by +6.",["Customer SELL means you buy.","Buying spends cash.","Buying increases signed inventory."],"Cash increases and inventory falls.","Those are the signs for a customer BUY fill."),
          problem("ad-inv-02","Interview","Cash is 10,000, position is −20 and settlement price is 101. What is the marked value before fees and penalties?","10,000 + (−20×101) = 7,980.",["Multiply signed quantity by settlement price.","A short position has negative value.","Add it to cash."],"12,020.","That adds the absolute value of a short instead of its signed value."),
          problem("ad-inv-03","Interview","A product is long 15 units. A simple reservation-price model has fair value 80 and γ=0.04. Find the reservation price.","80 − 0.04×15 = 79.40.",["Start from fair value.","Multiply γ by signed inventory.","Subtract a positive long inventory."],"80.60.","A long inventory should lower the reservation price in this convention."),
          problem("ad-inv-04","Hard","A long position is 25 units. A hedge can reduce it by 20 units at a total expected fee and impact of 3. The estimated loss avoided by reducing risk over the remaining horizon is 4. Should you hedge under this simplified comparison?","Yes: expected risk reduction 4 exceeds expected cost 3, so the simplified net benefit is 1. Recheck assumptions and remaining exposure; this is not a universal hedge rule.",["Compare avoided loss with total cost.","Subtract cost once.","Consider the residual position."],"No, because hedging reduces customer order volume.","Hedge turnover does not earn customer-volume points, but risk reduction can still improve net PnL and survival."),
          problem("ad-inv-05","Hard","Two products have positions x=(+10,−10), prices P=(100,100) and unit multipliers. Why does zero net quantity not prove the portfolio is riskless?","The products may not move one-for-one, may have different settlement relationships, liquidity and impact, and the two positions can lose together if the hedge relationship breaks. Evaluate covariance/basis risk and stress the relationship.",["Net quantity ignores product identity.","Compare the price changes and covariance.","Consider liquidity and relationship breaks."],"The portfolio is riskless because +10 and −10 cancel.","Quantities cancel only for the same perfectly matched risk factor and settlement exposure."),
          problem("ad-inv-06","Hard","Your position is +125, the limit is +100, and the penalty is 0.20 per excess unit at every interval boundary and at settlement. If the position remains unchanged for three interval boundaries and settlement, what penalty is charged?","The excess is 25 units and there are four charges: 25 × 0.20 × 4 = 20.",["Compute only the amount beyond the limit.","Count three interval-boundary charges plus the settlement charge.","Multiply excess units by the per-unit penalty and number of charges."],"Charge only once at settlement.","The published rule charges at every interval boundary and again at settlement until the position is reduced.")
        ]
      },
      {
        title: "Lesson 5. Regime changes, market impact and scale",
        time: "7–8 hours",
        basics: "A model is useful only while its assumptions describe the market you are trading. The 2026 challenge deliberately increases difficulty: early rounds have relatively few products and published fixed relationships; middle rounds add estimated relationships and lead–lag effects; later rounds add more products, nonlinear links, regime changes, relationship breaks, market impact and stressed liquidity. The strategy must become more robust as the model becomes less certain.",
        assumptions: ["Released histories follow the same stochastic model as evaluation but not the same future random path.","Market impact and finite exchange liquidity matter in later rounds.","A previously stable statistical relationship can break; risk must be reduced when model validity is doubtful.","The runtime and product-count constraints are fixed by the round kit."],
        openingProblem: {
          id: "ad-regime-opening",
          prompt: "A strategy is profitable on 80 products when the relationship between A and B is stable. In a later round the same products number 600, the correlation changes sharply and hedging has finite liquidity. Which parts of the model can you keep, which assumptions must be retested, and what should happen when the relationship breaks?"
        },
        teach: [
          "The published round ladder is a change in the statistical and computational problem, not merely a larger CSV. Rounds 1–2 contain 2–40 products and published fixed settlement relationships. Rounds 3–5 contain 60–300 products with probabilistic relationships, mean-reverting spreads, lead–lag effects and changing correlations. Rounds 6–9 contain 400–1,000 products with nonlinear links, regime changes, relationship breaks, market impact and stressed liquidity.",
          "Early-round logic can exploit exact published settlement formulas, but it must not treat every observed price relationship as exact. Middle rounds require parameter estimation and residual diagnostics. Difficult rounds require models that can detect when a previously useful relationship is no longer trustworthy and reduce risk instead of extrapolating confidently.",
          "Market impact changes the economics of hedging. If your own trades move the price, the execution price depends on quantity and market conditions. If the exchange book has finite liquidity, a hedge request cannot be treated as an unlimited trade at the displayed midpoint. Separate temporary execution cost from any persistent price effect and measure both in the available simulator.",
          "At scale, a strategy needs bounded computation and selective state. Avoid recomputing every pairwise relationship from scratch at every quote call. Precompute stable structure offline where allowed, update only the state that changes, use sparse product graphs when relationships are sparse and put a time budget around every decision."
        ],
        definitions: [
          { term: "Regime", definition: "A period in which the market's statistical behaviour and model parameters are sufficiently stable for a particular model to apply." },
          { term: "Regime change", definition: "A shift in price, volatility, correlation, order flow or liquidity behaviour that can invalidate prior estimates." },
          { term: "Relationship break", definition: "A previously stable product relationship no longer explains observed prices or settlement behaviour." },
          { term: "Market impact", definition: "The effect of your own trading on the prices at which you execute or on subsequent market prices." },
          { term: "Finite liquidity", definition: "Only a limited quantity is available at each price; a large hedge may sweep multiple levels or remain incomplete." },
          { term: "Sparse relationship graph", definition: "A representation that stores only meaningful product links instead of every possible product pair." }
        ],
        derivation: [
          { title: "Step 1 — classify what is known", text: "For each product, separate exact settlement metadata, current observable market data, estimated statistical relations and assumptions. Give each field a provenance and timestamp. Exact rules can be reused as contracts; estimated relations need validation and a confidence measure." },
          { title: "Step 2 — monitor prediction errors", text: "For a model prediction V̂ᵢₜ, track residual eᵢₜ = Pᵢₜ − V̂ᵢₜ at a clearly defined horizon. Compare the residual to its recent scale, check whether its mean drifts and monitor out-of-sample errors. A large standardised residual is a warning, not proof by itself of a regime change." },
          { title: "Step 3 — adapt risk before adapting complexity", text: "When evidence of a break appears, reduce position size, widen uncertainty buffers, stop quoting the affected product or disable the relationship feature. A complicated new model is not automatically safer; a transparent fallback with smaller limits can be preferable while evidence is weak." },
          { title: "Step 4 — budget computation and execution", text: "A useful design precomputes product relationships and model parameters offline, then performs only the necessary lookups and small updates during the call. For hedging, estimate the cost of consuming available liquidity rather than assuming every unit trades at one price." }
        ],
        figure: {
          asset: "./assets/autonomous-dealer-round-ladder.svg",
          alt: "The nine rounds are grouped into beginner rounds 1–2, moderate rounds 3–5 and difficult rounds 6–9, with increasing products and model complexity.",
          caption: "The official challenge's progression is a useful curriculum sequence: exact structure first, statistical estimation next, then nonstationarity and execution impact."
        },
        worked: [
          worked("ad-regime-warm-1","Warm-up","Which rounds introduce probabilistic product relationships and lead–lag effects?","Moderate rounds 3–5."),
          worked("ad-regime-interview-1","Interview","A two-product model has residual mean 0 and residual standard deviation 0.20 on validation data. The current residual is +0.80. What is its standardised residual and what does it suggest?","z = (0.80 − 0)/0.20 = 4. The observation is four residual standard deviations from the validation mean and deserves investigation. It may indicate a rare shock, bad data or a relationship break; it is not enough by itself to identify the cause."),
          worked("ad-regime-hard-1","Hard","Your hedge quantity is 100 units. The first 40 units execute at 100.00 and the next 60 at 100.10. Compute the volume-weighted execution price and explain why the midpoint is misleading.","VWAP = (40×100.00 + 60×100.10)/100 = (4,000 + 6,006)/100 = 100.06. A midpoint-only model at 100.00 understates the cost of consuming the finite book.", "A failed approach prices the entire hedge at the best displayed level. It ignores that the first 40 units exhaust that level and the remaining quantity executes more expensively.")
        ],
        failureCase: "Do not call every large residual a regime change and immediately rebuild the model. A one-off shock, stale data point or timestamp mismatch can produce the same symptom. Check data quality, residual persistence, multiple products and holdout behaviour before escalating. The safe response can still be to cut risk while diagnosis continues.",
        openingSolution: "Keep the general accounting, sign conventions, quote-side mapping and experiment discipline. Retest the relationship parameters, residual distribution, correlation, lead–lag stability, liquidity and impact assumptions on the new round's data. If the A–B relationship breaks, disable that hedge link or reduce the associated position and widen quotes until a replacement model passes holdout checks. At 600 products, use a sparse relationship structure and enforce the call-time budget.",
        exercises: [
          problem("ad-regime-01","Interview","How many products are in the difficult-round tier, and which rounds does it cover?","Rounds 6–9 cover 400–1,000 products.",["Use the published round table.","Identify the difficult tier.","State both the range and rounds."],"Rounds 3–5, 60–300.","That is the moderate tier."),
          problem("ad-regime-02","Interview","A hedge has 10 units available at 100.00 and 10 units at 100.20. You must buy 20. Find execution VWAP.","(10×100.00 + 10×100.20)/20 = 100.10.",["Multiply price by available quantity at each level.","Add notional.","Divide by total quantity."],"100.00, the best ask.","The best ask is only available for 10 units."),
          problem("ad-regime-03","Interview","A model trained on 2026 round history predicts the exact live path. Why is that claim inconsistent with the challenge design?","Evaluation sessions follow the same model but different random paths. Released history can estimate behaviour, not reveal future prices or the unseen session path.",["Separate model from random draw.","Read how holdout sessions are generated.","Do not use seed leakage."],"It is valid because the simulator uses the same model.","The same stochastic model does not mean the same future random path."),
          problem("ad-regime-04","Hard","A pair relationship has been stable, but its residuals are now biased positive for 30 consecutive observations. Give two plausible explanations and one conservative response.","Possible explanations include a regime shift/relationship break or a persistent timestamp/data-alignment error. Conservative response: reduce or disable the pair exposure, widen quotes and investigate both data integrity and out-of-sample model stability.",["Do not jump straight to one explanation.","Check timestamps and signs.","Reduce risk while validating."],"Increase position because the residual is predictable.","A persistent residual can signal a broken model; extrapolating the bias may increase exposure to a regime break."),
          problem("ad-regime-05","Hard","A call must finish in less than one second and has 1,000 products. Why is recomputing a full 1,000×1,000 covariance matrix after every price update a poor design?","It requires roughly one million pair entries per update before estimation and inversion costs, consumes time and memory and is unnecessary if the dependency graph is sparse. Estimate structure offline, update affected states only and use bounded approximate risk summaries where appropriate.",["Count pairwise terms.","Remember that matrix operations cost more than storing values.","Exploit sparse links and precomputation."],"Use a faster laptop during the competition.","The execution environment and call budget are fixed; algorithmic complexity must fit the published constraints.")
        ]
      },
      {
        title: "Lesson 6. Simulation, backtesting and statistical evidence",
        time: "7–8 hours",
        basics: "A backtest is an experiment, not a proof. The development data lets you estimate the model and find obvious bugs. A holdout path asks whether the strategy works on a different realisation from the same process. If you repeatedly tune on the holdout, it stops being a holdout. Example: choose a spread using training seeds, freeze it, and evaluate it once on untouched seeds.",
        assumptions: ["Training and holdout paths are separate; holdout outcomes do not influence model selection.","Baseline and candidate comparisons use paired seeds to isolate strategy changes.","The scoring rules are fixed within a round and must be computed from session-level results.","A reported edge must survive uncertainty, costs and out-of-sample testing."],
        openingProblem: {
          id: "ad-research-opening",
          prompt: "You test 100 spread values on the same released dataset and report the best PnL. Why is this result optimistic? Design a test that could reveal whether the chosen strategy generalises to unseen sessions."
        },
        teach: [
          "The challenge releases historical prices from the same model as the live evaluation, but sessions use different random paths. The data can help estimate volatility, correlations, spreads and lead–lag effects; it cannot tell you the exact future prices. Build all features using information available at the decision time and split experiments by independent paths or seeds. Average PnL is computed across all sessions in a round: a session with no connection counts as zero, while a crashed session is scored at its actual settled PnL with open positions and penalties.",
          "Always compare with a baseline. A baseline gives you a reference for the value added by your model. Start with a simple fair-value quote and a conservative inventory rule. Then add one feature at a time, keeping the same seeds and execution assumptions for paired comparisons.",
          "An ablation study removes one component at a time. If removing inventory skew improves PnL and reduces drawdown, the current skew may be poorly calibrated or duplicated elsewhere. If removing a relationship model makes results worse only in one regime, document that dependence instead of claiming universal improvement.",
          "The total competition evaluation is not only the round leaderboard: the published matrix assigns 20% to mid-evaluation, 40% to round results/rubrics, 30% to final evaluation and 10% to presentation. The mid report is limited to seven pages and the final report to fifteen pages, including cover and appendix. Include scripts, settings, seeds, baseline comparisons, ablations and failure analysis so the results can be reproduced.",
          "The published scoring mechanism has three rankings: net PnL, customer notional and customer order count. The base P is 100 points in rounds 1–2, 1,000 in rounds 3–5 and 2,500 in rounds 6–9. Net PnL uses P; customer notional and customer order count each use P/2. For a category with base points B, the statement prints ((N − r) / N)² × B, where N is the number of team submissions and r is rank. It also says first place receives full points, which conflicts with the printed formula if r is the usual one-based rank. Preserve this as an unresolved specification ambiguity and seek organiser clarification rather than silently choosing a convention. Ties use dense ranking and tied teams share the points for the ranks they occupy. Zero or negative average net PnL earns no points in any ranking. The two customer-activity rankings require positive average net PnL and at least one customer trade; exchange hedge turnover earns no customer-activity points. Optimise net performance first, then customer participation subject to profitability and risk."
        ],
        definitions: [
          { term: "Training path", definition: "A released history or seed set used to estimate parameters, select features and debug implementation." },
          { term: "Holdout path", definition: "An untouched sample used to estimate performance on unseen realisations; it must not guide repeated tuning." },
          { term: "Baseline", definition: "A simple, explicit reference strategy against which each proposed improvement is measured." },
          { term: "Ablation", definition: "An experiment that removes one strategy component while holding other conditions fixed." },
          { term: "Leakage", definition: "Using information that would not have been available at the decision time or allowing holdout results to influence model selection." },
          { term: "Net PnL", definition: "The score after cash flows, settlement, multipliers, exchange fees and penalties, using the rules for that round." }
        ],
        derivation: [
          { title: "Step 1 — define the experimental unit", text: "The unit is a complete session or a group of independent session seeds, not an individual RFQ treated as independent. RFQs within one session share prices, inventory and market state, so naive standard errors across RFQs understate uncertainty." },
          { title: "Step 2 — separate model selection from final evaluation", text: "Use training sessions to estimate parameters and choose a strategy. Use validation sessions to compare a small, predeclared set of alternatives. Keep a final holdout untouched until choices are frozen. If you inspect it repeatedly, label it validation and obtain a new holdout." },
          { title: "Step 3 — pair comparisons", text: "Run baseline and candidate on the same independent seeds. For seed j, compute Δⱼ = PnL_candidate,j − PnL_baseline,j. Report mean Δ, its standard error across seeds, and the distribution of outcomes; paired differences remove some variation caused by different market paths." },
          { title: "Step 4 — report more than one number", text: "Track average net PnL, dispersion and downside, drawdown, customer fills, customer notional, fill rate, hedge cost, fees, position-limit penalties, inventory peaks and crash/timeout count. The competition's leaderboard weights rankings, but your research report must explain the behaviour behind the score." }
        ],
        figure: {
          asset: "./assets/autonomous-dealer-research-loop.svg",
          alt: "A loop separates training, validation, frozen holdout evaluation, diagnostics and strategy revision.",
          caption: "A holdout is only independent until you use its results to choose the next strategy."
        },
        worked: [
          worked("ad-research-warm-1","Warm-up","A baseline earns 12 and your candidate earns 15 on the same seed. What is the paired improvement?","15 − 12 = +3 on that seed."),
          worked("ad-research-interview-1","Interview","Across four independent paired seeds, candidate-minus-baseline PnL is (2, 4, −1, 3). Find mean improvement and sample standard deviation.","Mean is (2+4−1+3)/4 = 2. Sample variance is [(0²)+(2²)+(−3²)+(1²)]/3 = 14/3, so sample standard deviation is about 2.16. Standard error of the mean is 2.16/√4 = 1.08. Four sessions are too few for a confident claim of a stable improvement."),
          worked("ad-research-hard-1","Hard","A strategy is tested on 100 parameter settings and the best observed Sharpe is 2.1. Explain why this does not establish a real edge and give a defensible next step.","The best result is selected from many noisy trials, so it has selection bias. The 100 attempts increase the chance of finding a high Sharpe by chance. Freeze the chosen specification, record the full trial count and test on an untouched set of independent sessions; report uncertainty and downside, not just the maximum.", "The failed approach reports only the winning parameter. That hides the number of trials and ignores the winner's upward selection bias.")
        ],
        failureCase: "Do not use the same holdout to pick the spread, pick the best model, change the risk penalty and then quote the resulting PnL as out-of-sample. Each decision consumes holdout information. Keep an experiment log with data splits, seeds, configurations and every attempted variant.",
        openingSolution: "The best of 100 trials is selected partly because it benefited from noise, so its measured PnL is biased upward. Split independent sessions into training, validation and a final holdout; tune only on training/validation, freeze the code and parameters, then evaluate once on holdout. Compare against a baseline on the same seeds, report paired differences, downside and every trial attempted.",
        exercises: [
          problem("ad-research-01","Interview","A candidate beats baseline by (1, 3, 2, 0) on four paired seeds. Find mean paired improvement.","Mean = (1+3+2+0)/4 = 1.5.",["Use candidate minus baseline for each paired seed.","Add the differences.","Divide by four."],"Mean is 6.","6 is the sum, not the mean."),
          problem("ad-research-02","Interview","Why should the same seeds be used for baseline and candidate comparisons?","Paired seeds hold the market path fixed, reducing noise from different random paths and making the strategy change easier to isolate.",["Identify a major source of simulation variance.","Keep it common across both strategies.","Compare paired outcomes."],"Different seeds are better because they create more data.","Different seeds can be useful for generalisation, but paired comparisons need common seeds to isolate the effect."),
          problem("ad-research-03","Interview","A bot earns positive customer volume but negative average net PnL. Does it qualify for the customer-volume ranking under the published rules?","No. Customer-volume and customer-order rankings are restricted to teams with positive average net PnL.",["Read the eligibility condition before comparing volume.","Separate PnL ranking from activity rankings.","Check the sign of average net PnL."],"Yes, because volume is ranked separately.","It is ranked separately only among teams that satisfy the positive-PnL eligibility condition."),
          problem("ad-research-04","Hard","You evaluate 50 independent variants at a 5% false-positive threshold. Approximately how many false positives do you expect if all variants have no true edge?","50 × 0.05 = 2.5 expected false positives under the simplifying independence and valid-test assumptions.",["Multiply the number of tests by the nominal rate.","Interpret the result as an expectation.","Remember dependence can change the distribution."],"Exactly 2 or 3 will be false positives.","The expectation is 2.5; realised counts vary."),
          problem("ad-research-05","Hard","A holdout result is poor. You change the model, rerun on the same holdout and obtain a good result. Can the second result still be called untouched holdout performance?","No. The first result informed the model change, so the same data is now part of model selection. Treat it as validation and obtain a new untouched holdout for a final claim.",["Ask whether the data affected a design decision.","If it did, it is no longer independent.","Name the correct next step."],"Yes, because the second run used different code.","The code changed because of information learned from the holdout.")
        ]
      },
      {
        title: "Lesson 7. Implementing and defending the dealer",
        time: "8–10 hours",
        basics: "The competition runner handles networking and timing; your submission is one Python class named Dealer. The constructor must work with no arguments. The documented quote method receives orders, market and portfolio, and returns a mapping from order ID to a price or None. The hedge method returns exchange actions. Your strategy must respect the exact round's API and must never assume that an example interface is a substitute for the current participant guide.",
        assumptions: ["The participant kit for the applicable round is the final API authority.","Only Python 3.11, the standard library, NumPy 2.3.5 and rfq.sdk are permitted unless organisers approve more.","No file, network, thread or subprocess I/O is allowed during a bot call; every call must finish under one second.","None withdraws an existing quote; omitting an order ID leaves its previous quote unchanged."],
        openingProblem: {
          id: "ad-code-opening",
          prompt: "A quote method is called repeatedly as prices update. Your code reads a CSV file, uses a third-party package and takes 1.2 seconds to return. Why is that unsafe even if the quote logic is profitable? What architecture fits the documented runtime contract?"
        },
        teach: [
          "The 2026 challenge statement shows a Python 3.11 Dealer class. The runner calls quote at each RFQ interval and after every exchange-price update; the bot does not control event scheduling. Its example quote method returns a dictionary {order_id: price or None}; its hedge method returns a list of (product_id, BUY or SELL, quantity) tuples. Return None to withdraw an existing quote; omitting an order_id leaves its previous quote unchanged. Only the latest quote for each RFQ counts. It uses helpers round_quote and round_lot from rfq.sdk. Use the actual round kit and PARTICIPANTS.md as the final API authority, because round-specific fields can change.",
          "The allowed runtime imports are the Python standard library, NumPy 2.3.5 and rfq.sdk, unless organisers approve another package for later rounds. Your bot must not read files, use a network, spawn threads or subprocesses during a call. Estimate parameters offline and embed them in the self-contained submission. The one-second call budget and message-rate caps apply; read PARTICIPANTS.md for the exact per-round limits.",
          "Each call must return in under one second. Exceptions, timeouts or wrong return types disconnect the bot for the rest of the session, while open positions remain exposed to settlement and penalties. Correctness and defensive handling are therefore part of strategy performance, not merely software polish.",
          "A robust architecture separates static parameters, product metadata, state extraction, fair-value calculation, risk controls, quote generation, hedge selection and output validation. Keep each function small and test its edge cases. Clamp or withdraw quotes when input data are missing, quantities are invalid or estimates are outside the validated range.",
          "No manual intervention is allowed once a session starts. Follow the published fair-play rules: submit your team's own work, do not interfere with the simulator or other teams, and do not access unauthorised data or communication channels."
        ],
        definitions: [
          { term: "Dealer.quote", definition: "The method called with orders, market and portfolio; the example returns {order_id: price or None}." },
          { term: "Dealer.hedge", definition: "The method called with market and portfolio; the example returns a list of product-side-quantity exchange actions." },
          { term: "Quote withdrawal", definition: "Return None for an order_id to withdraw its current quote; omit the order_id to leave the previous quote unchanged." },
          { term: "Tick size", definition: "The minimum allowed price increment for a product; quotes must be rounded using the provided helper and side rule." },
          { term: "Lot size", definition: "The permitted quantity increment for a product; hedge quantities must respect the product lot rule." },
          { term: "Precomputation", definition: "Estimating stable model parameters from released data before a session, then embedding them in the self-contained bot." },
          { term: "Fail-safe", definition: "A conservative, valid response when data or model state are unusable; it is preferable to a crash or malformed return." }
        ],
        derivation: [
          { title: "Step 1 — parse only the public contract", text: "Read order_id, product_id and the customer's side from each order. Read current prices and product tick/lot information from market, and your own positions and cash from portfolio. Do not depend on customer limits, rival inventory or future prices because the bot is not given them." },
          { title: "Step 2 — calculate a side-aware price", text: "For a customer BUY, calculate an ask above the inventory-adjusted fair value; for a customer SELL, calculate a bid below it. Round with round_quote(price, tick_size, customer_side). Preserve the order ID as the output key and return None when the strategy deliberately withdraws." },
          { title: "Step 3 — create valid hedge actions", text: "For each product, calculate a hedge quantity that is an allowed multiple of lot size and a BUY or SELL that reduces the intended exposure. Use round_lot and validate that the resulting tuple has the required types. A hedge policy can retain a small position; it need not flatten every product." },
          { title: "Step 4 — bound work and test failure paths", text: "Avoid file and network access, unbounded loops and expensive full-matrix recalculations inside quote or hedge. Test missing product IDs, empty order lists, zero positions, invalid prices, extreme inventory, tick/lot rounding and the worst product count expected in the round." }
        ],
        figure: {
          asset: "./assets/autonomous-dealer-api-loop.svg",
          alt: "An API flow diagram from runner inputs through data validation, fair value and risk, quote or hedge output validation, then return before the time limit.",
          caption: "The strategy sits inside a narrow API boundary. The runner owns networking; the dealer owns valid decisions and timely returns."
        },
        worked: [
          worked("ad-code-warm-1","Warm-up","An order has side BUY and fair value 80.00. Your edge is 0.15. What price does the example baseline quote before tick rounding?","The customer wants to buy, so you sell at an ask: 80.00 + 0.15 = 80.15."),
          worked("ad-code-interview-1","Interview","An order asks for SELL, fair value is 40.00 and inventory skew has shifted reservation price to 40.12. Half-spread is 0.10. What is the unrounded bid?","The customer is selling, so the dealer buys at a bid below reservation price: 40.12 − 0.10 = 40.02. Apply the product tick rule through round_quote before returning it."),
          worked("ad-code-hard-1","Hard","A portfolio reports +13 units long and the product lot size is 5. A policy wants to reduce the long position. What is a valid full-lot hedge quantity and side? What residual remains if fractional lots cannot be traded?","Sell 10 units (two lots of 5), leaving +3 units long. If the official helper rounds differently, follow the actual SDK's documented round_lot behaviour and test its exact return value.", "A failed approach sells 13 units, which violates the lot size. The correct approach quantises the hedge quantity and explicitly accounts for the residual exposure.")
        ],
        failureCase: "Do not assume that a profitable backtest excuses an invalid API response. A malformed quote dictionary, incorrect side, unrounded tick, non-lot hedge or runtime timeout can disconnect the bot. Also, do not read CSV files or call external services inside the session when the rules prohibit I/O.",
        openingSolution: "File reads and network access violate the runtime contract; an unapproved package may fail in the runner; and 1.2 seconds exceeds the one-second call budget. The safe architecture estimates parameters offline, stores them as constants, validates only the supplied state, uses the allowed libraries and SDK helpers, and returns a correctly typed result well within the time limit.",
        exercises: [
          problem("ad-code-01","Interview","What does the example Dealer.quote method return for each RFQ?","A dictionary mapping each order_id to a quote price or None.",["Find the method's documented return contract.","Keep one output per order ID.","None represents a deliberate withdrawal."],"A list of product IDs and quantities.","Those are not the documented quote outputs; hedge actions use a separate list."),
          problem("ad-code-02","Interview","Which data is unavailable to the dealer: current exchange prices, customer limits, own positions or product tick sizes?","Customer limits are unavailable. The dealer sees public prices, its own positions and product specifications such as tick size.",["Separate public data from private customer data.","Check what the PDF says the bot can see.","Do not infer hidden fields."],"Its own positions are hidden.","The bot receives its own portfolio state."),
          problem("ad-code-03","Interview","The allowed package list names Python 3.11, standard library, NumPy 2.3.5 and rfq.sdk. Can a bot assume SciPy is available?","No. It needs organiser approval; an unapproved import can make the submission fail.",["Read the allowed-import list.","Do not infer transitive dependencies.","Check the explicit approval process."],"Yes, because NumPy and SciPy are both scientific Python packages.","The allowed list is explicit; one package does not imply another."),
          problem("ad-code-04","Hard","A quote function takes 0.7 seconds for 40 products. If work scales approximately as n², estimate the time at 400 products and judge it against a one-second limit.","The product count grows by 10, so quadratic work grows by 100: estimated time is 70 seconds. This is far above one second; the complexity or algorithm must change.",["Compare the product-count ratio.","Square the ratio for quadratic work.","Multiply the original runtime."],"7 seconds.","That is linear scaling; the stated assumption is quadratic."),
          problem("ad-code-05","Hard","A product has tick size 0.05. A raw ask is 100.023. Why should you not use ordinary round(100.023, 2) and assume the result is valid?","Rounding to two decimal places gives 100.02, which is not a multiple of 0.05. The quote must use the SDK's side-aware round_quote helper and the product's actual tick size.",["Check whether 0.02 is a multiple of 0.05.","Tick rounding depends on the allowed grid.","Use the SDK helper and test side behaviour."],"100.02 is fine because it has two decimal places.","Decimal precision is not the same as tick-grid validity.")
        ]
      }
    ],
    project: {
      title: "Capstone — build, test and defend a multi-product dealer",
      starterFile: "./autonomous-dealer-starter.py",
      time: "12–18 hours beyond the lessons; Python 3.11",
      goal: "Turn the concepts into an auditable dealer strategy. Start from the provided baseline in the official development kit, change one component at a time and keep an honest record of what improves or damages performance.",
      tasks: [
        "Read the current round's README and PARTICIPANTS.md. Record the API version, allowed imports, product fields, tick and lot rules, position limits, fees, penalties, evaluation schedule and any round-specific changes. Do not rely on a remembered interface.",
        "Run the supplied baseline on the demo simulator. Save the command, seed, start row, configuration, results and trade log. Confirm that the pre-flight check passes before changing strategy logic.",
        "Build a product map from settlement_rules_round_x.csv. Separate exact formulas from statistically estimated links, represent dependencies as a graph and annotate which model parameters are estimated offline.",
        "Implement a fair-value baseline, a side-aware quote function and explicit cash/inventory accounting. Add inventory skew and a selective hedge policy only after the baseline is reproducible.",
        "Add one feature at a time: customer-win estimation, adverse-selection markouts, pair/basket signals, relationship-break guards or impact-aware hedging. Keep each feature behind a configuration switch so it can be ablated.",
        "Use separate training, validation and final holdout seeds. Compare the baseline and candidate on paired sessions; report average net PnL, downside, drawdown, customer fills, notional, fees, hedge cost, position-limit penalties, inventory peaks and runtime.",
        "Write a research report with a hypothesis, model assumptions, data split, methods, results, ablations, failure cases and reproduction commands. State where the strategy underperforms and what evidence would make you disable it."
      ],
      check: "A successful capstone has a self-contained Dealer that passes the official pre-flight and completes a full session, a reproducible baseline comparison, at least three ablations, a genuine untouched holdout, explicit accounting checks and a report that explains losses as well as gains. A high score on one seed is not a completion criterion.",
      deliverables: [
        "One self-contained round-specific Python file implementing Dealer.quote and Dealer.hedge.",
        "A deterministic research harness or scripts/configuration that reproduce each reported run.",
        "A results table comparing baseline, candidate and component ablations on the same seeds.",
        "A failure-analysis note covering adverse selection, relationship breaks, inventory limits, hedge liquidity and runtime."
      ],
      reference: "Use the official 2026 problem statement and the actual development kit supplied for the round. This course does not redistribute the organisers' runner, datasets or SDK."
    },
    checkpoint: {
      title: "Checkpoint — explain the dealer, not just the code",
      time: "90–120 minutes, closed notes before opening answers",
      questions: [
        { q: "A customer BUY RFQ is for 10 units. Your ask is 20.10, fair value is 20.00 and the order fills. State the position and cash changes and the immediate edge.", a: "Position changes by −10; cash increases by 10×20.10 = 201. Immediate mark-to-fair edge is 10×(20.10−20.00) = 1.00." },
        { q: "A product's final settlement is exactly twice another product's final settlement. Does that prove their current exchange prices have the same ratio?", a: "No. The identity applies to terminal settlement values. Current prices reflect expected future settlement, uncertainty, timing, liquidity and risk." },
        { q: "A quote has win probability 0.3, quantity 25 and conditional net edge 0.04. Find the simplified expected value.", a: "0.3×25×0.04 = 0.30." },
        { q: "Why can a dealer lose money on a fill that has positive immediate edge?", a: "The customer may be informed. The reference value can move against the dealer after the fill; the conditional markout can exceed the initial quote edge." },
        { q: "Write the marked portfolio value using cash C, signed positions xᵢ, prices Pᵢ and multipliers mᵢ.", a: "C + Σᵢ xᵢPᵢmᵢ. At settlement use settlement prices, then subtract starting capital, fees and penalties for net PnL." },
        { q: "What is the difference between a reservation-price shift and spread widening?", a: "Reservation-price shift moves the centre of both quotes to manage inventory direction. Spread widening increases distance from that centre to demand more edge or compensate for uncertainty." },
        { q: "Which round tier first adds probabilistic product links and lead–lag effects, and which tier adds market impact and stressed liquidity?", a: "Moderate rounds 3–5 add estimated probabilistic relationships and lead–lag effects. Difficult rounds 6–9 add nonlinear links, regime changes, relationship breaks, market impact and stressed liquidity." },
        { q: "Why is a public-history strategy that predicts the exact live path invalid?", a: "Evaluation follows the same stochastic model with different random paths. Public history estimates the process, not the future path or seed." },
        { q: "Name the documented quote and hedge return shapes.", a: "quote returns {order_id: price or None}. hedge returns a list of (product_id, BUY or SELL, quantity) tuples. Confirm the actual round's participant guide before submission." },
        { q: "Why must customer volume and order count be evaluated only after net PnL?", a: "The published challenge gives customer activity points only to teams with positive average net PnL. Exchange hedge turnover earns no customer-volume or customer-order points." }
      ]
    }
  }
};
