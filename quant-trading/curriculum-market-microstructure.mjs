// Market microstructure course: order books, queueing, fills and inventory.
export const QUANT_CURRICULUM_MARKET_MICROSTRUCTURE = {
  "market-microstructure": {
    title: "Market microstructure and execution",
    level: "Starts from price, quantity and probability fundamentals",
    hours: "About 30–36 hours across 6 lessons, a simulator project and a checkpoint",
    intro: "A market price is formed by orders interacting in a matching system. A trader needs to understand the book, queue priority, spread, order flow, fills, inventory and adverse selection before trying to improve a market-making strategy. This course starts with a small limit order book and builds toward measurable execution decisions.",
    outcomes: [
      "Read a limit order book and calculate the best bid, best ask, mid-price and spread.",
      "Explain price-time priority, marketable limit orders, partial fills and cancellations.",
      "Calculate queue imbalance and distinguish displayed liquidity from executable liquidity.",
      "Measure fill probability, markouts, adverse selection and execution costs.",
      "Explain how inventory risk changes a market maker's reservation price and quote skew.",
      "Build and validate a small event-driven matching and quoting simulator."
    ],
    lessons: [
      {
        title: "Lesson 1. The limit order book and the quoted market",
        time: "4–5 hours",
        teach: [
          "A limit order states a side, price and quantity. A bid is an instruction to buy at no more than a limit price; an ask is an instruction to sell at no less than a limit price. Resting orders are displayed in a limit order book, usually ranked by price and then by a priority rule such as arrival time.",
          "The best bid is the highest displayed buy price and the best ask is the lowest displayed sell price. The mid-price is their average: (best bid + best ask)/2. The quoted spread is best ask minus best bid. A positive spread separates the prices at which an immediate buyer and an immediate seller can trade.",
          "The spread is not free profit. A market maker who buys at the bid and later sells at the ask needs both sides to fill, and the mid-price can move while inventory is held. Fees, queue position and adverse selection can exceed the displayed spread.",
          "A tick is the minimum permitted price increment and a lot is a permitted quantity increment. A quote that violates either rule may be rejected or rounded by the venue. Calculations should use the instrument's actual tick and lot rules, not floating-point guesses."
        ],
        worked: [
          { q: "The best bid is 99.90 and best ask is 100.10. Find the mid-price and quoted spread.", a: "Mid-price = (99.90 + 100.10)/2 = 100.00. Spread = 100.10 - 99.90 = 0.20." },
          { q: "A buy limit order is placed at 100.05 while the best ask is 100.10. Is it marketable?", a: "No. It is below the best ask, so it cannot immediately execute against that ask. It may rest in the bid book, subject to venue rules and any better bid." }
        ],
        exercises: [
          { q: "Best bid 250.0, best ask 250.4. Calculate mid-price and spread.", a: "Mid-price = 250.2; spread = 0.4." },
          { q: "Why is the mid-price not necessarily an executable price?", a: "It may lie between the best bid and ask where no resting order exists. An immediate buy pays the ask and an immediate sell hits the bid." },
          { q: "What does a one-tick spread mean?", a: "The best ask is exactly one permitted minimum price increment above the best bid." },
          { q: "A quote is 101.03 but the instrument tick is 0.05. What is wrong?", a: "The price is not aligned to the permitted tick grid and may be rejected or rounded by the venue." },
          { q: "A maker buys at 100 and sells at 100.10, but pays 0.06 total fees. What is the gross and net round-trip result per unit?", a: "Gross spread capture is 0.10. Net after fees is 0.04, before inventory and adverse-selection effects." }
        ]
      },
      {
        title: "Lesson 2. Matching, priority and partial fills",
        time: "5 hours",
        teach: [
          "A market order asks to trade immediately against available opposite-side liquidity. It does not set a maximum buy price or minimum sell price, so its execution price may move through several levels. A marketable limit order has a price constraint and can execute immediately up to that constraint.",
          "Under price-time priority, the most competitive price executes first. At the same price, the earliest eligible order usually executes first. If an order at the front of the queue is partly filled, its remaining quantity normally keeps its priority; a new order joins behind it.",
          "A partial fill occurs when available eligible quantity is smaller than the submitted quantity. The unfilled remainder may rest, be cancelled or be handled according to the time-in-force instruction. IOC means immediate-or-cancel: execute what is immediately available and cancel the rest.",
          "A cancellation changes the future queue. A feed replay must process add, modify, cancel and trade events in a stable order. A backtest that ignores queue position may assume fills that a real order would never receive.",
          "Matching rules are venue-specific. The simulator should state the assumed rule set and should not claim to reproduce a venue unless it models that venue's order types, priority, hidden liquidity and auction rules."
        ],
        worked: [
          { q: "Bids at 100 are 10 units first and 5 units second. A market sell for 12 arrives. Show the fills under price-time priority.", a: "The first order receives 10 units, then the second receives 2 units. One unit remains in the second order. Both fills occur at 100." },
          { q: "The best ask has 6 units at 100.10 and the next ask has 8 at 100.20. A buy IOC limit at 100.15 requests 10 units. What happens?", a: "It buys 6 units at 100.10. The 100.20 ask is above the limit and cannot execute. The remaining 4 units are cancelled because the order is IOC." }
        ],
        exercises: [
          { q: "A buy market order for 15 faces asks of 4 at 10.00, 6 at 10.01 and 10 at 10.02. Calculate its volume-weighted average price.", a: "It buys 4 at 10.00, 6 at 10.01 and 5 at 10.02. VWAP = (40 + 60.06 + 50.10)/15 = 10.0106667." },
          { q: "Under price-time priority, which order executes first: 5 units at 100 entered at 10:00:01 or 8 units at 100 entered at 10:00:02?", a: "The first order, because both have the same price and it arrived earlier." },
          { q: "What happens to the unfilled part of an IOC order?", a: "It is cancelled immediately after available eligible liquidity has been executed." },
          { q: "Why can a 100-unit order fail to fill even when the last traded price touched its limit?", a: "The trade may have occurred against orders ahead in the queue, or on the opposite side, or before the order arrived. A price touch alone does not prove a fill." },
          { q: "What must an event replay do when two events share the same timestamp?", a: "Use a deterministic feed sequence or documented tie-break, because event order changes the book state." }
        ]
      },
      {
        title: "Lesson 3. Order flow, imbalance and the micro-price",
        time: "5 hours",
        teach: [
          "Displayed depth describes the quantity available at quoted prices. It is a snapshot, not a promise that the quantity will remain there: orders can cancel, new orders can arrive and hidden liquidity may exist. Compare depth with the trade and cancellation flow that changes it.",
          "For best bid size B and best ask size A, a simple queue imbalance is (B - A)/(B + A). It lies between -1 and 1. A positive value means more displayed quantity at the bid; it can be informative about short-horizon pressure, but it is not a guaranteed price direction.",
          "A common micro-price weights the ask and bid by the size on the opposite side: (bid × ask size + ask × bid size)/(bid size + ask size). If bid size is larger, the micro-price moves toward the ask; if ask size is larger, it moves toward the bid. It is a heuristic, not a fair-value theorem.",
          "Order-flow imbalance measures changes in supply and demand at the best quotes, including new limit orders, cancellations and marketable trades. Two snapshots with the same depth can have different histories and therefore different information content.",
          "Use units consistently. Queue imbalance is dimensionless; micro-price has price units. Always check that sizes are non-negative and the denominator is positive before calculating either statistic."
        ],
        worked: [
          { q: "Bid is 100 with size 10; ask is 101 with size 30. Find mid, queue imbalance and micro-price.", a: "Mid = 100.5. Imbalance = (10 - 30)/(10 + 30) = -0.5. Micro-price = (100×30 + 101×10)/40 = 100.25, below the mid because ask depth is larger." },
          { q: "Bid and ask sizes are equal. What does the micro-price equal?", a: "The weighted average is the midpoint because both prices receive equal weight." }
        ],
        exercises: [
          { q: "Bid size 40 and ask size 10. Calculate queue imbalance.", a: "(40 - 10)/(40 + 10) = 0.6." },
          { q: "Bid 50 with size 20; ask 50.10 with size 60. Calculate micro-price.", a: "(50×60 + 50.10×20)/80 = 50.025." },
          { q: "Does a positive queue imbalance guarantee an upward price move?", a: "No. Orders can cancel, informed trades can arrive, hidden liquidity may matter and the statistic is only a conditional signal." },
          { q: "A book has bid 100.00 × 30 and ask 100.10 × 10. A new sell cancellation removes 20 units from the bid. Calculate queue imbalance before and after, and explain why the change alone does not establish a price move.", a: "Initially I=(30-10)/(30+10)=0.5. After the cancellation, I=(10-10)/(10+10)=0. The displayed imbalance has moved to neutral, but this is a state statistic: new orders, hidden liquidity, trades and further cancellations can change the next event, so no deterministic price move follows." },
          { q: "Why should order-flow imbalance include cancellations as well as trades?", a: "A cancellation removes displayed supply or demand and changes the queue even though no trade occurs." }
        ]
      },
      {
        title: "Lesson 4. Queue position, fills and adverse selection",
        time: "5–6 hours",
        teach: [
          "A fill model asks whether an order would execute, when it would execute and how much would execute. A naive rule that fills every order whenever the market touches its price ignores orders ahead, cancellations, competing flow and the order's arrival time.",
          "A queue-ahead approximation tracks the displayed quantity ahead of the simulated order at its price. Trades at that price reduce queue-ahead; cancellations may or may not be attributable to orders ahead, depending on what the feed reveals. If the feed does not identify the cancelled order, the assumption must be stated.",
          "A markout compares the execution price with a later reference price. For a buy filled at P, a simple signed markout after horizon h is mid(t+h) - P. For a sell it is P - mid(t+h). A negative signed markout means the trade was followed by an adverse move.",
          "Adverse selection occurs when counterparties trade against stale or mispriced quotes, often because they have better information or faster reactions. A maker may earn the quoted spread on the fill but lose more when the fair price moves against the position.",
          "Measure fills by side, spread, volatility, queue position and time of day. Report fill rate and markout together: a high fill rate can be bad if the fills are systematically selected just before an adverse move."
        ],
        worked: [
          { q: "A buy fills at 100.10. The mid-price after one second is 100.04. Calculate the signed buy markout.", a: "100.04 - 100.10 = -0.06 per unit. The negative markout indicates an adverse move after the buy." },
          { q: "A buy order has 50 units ahead. Trades execute 30 units at its price. No cancellation information is available. What can be concluded?", a: "At least 20 units may still be ahead under the conservative assumption that no queue-ahead cancellations occurred. A fill cannot be asserted." }
        ],
        exercises: [
          { q: "A sell fills at 100.20 and the later mid is 100.25. What is its signed markout?", a: "100.20 - 100.25 = -0.05 per unit, an adverse move for the seller." },
          { q: "Why is a market touch not enough to model a passive fill?", a: "Orders ahead may consume the available trade volume, and the order may have arrived after the touch." },
          { q: "What should be reported alongside a high passive fill rate?", a: "Queue assumptions, fill timing and signed markouts, plus costs and results by market condition." },
          { q: "A passive buy fills 8 units at 50.00. The mid-price is 50.03 after 100 ms and 49.96 after one second. Calculate both signed markouts and explain why the horizon must be reported.", a: "The 100 ms markout is +0.03 per unit; the one-second markout is -0.04. The same fill looks favourable at the short horizon but adverse at the longer horizon, so markout horizon is part of the metric definition and should match the strategy's risk horizon." },
          { q: "Why is assuming every cancellation improves your queue position optimistic?", a: "The feed may not reveal which order was cancelled; the cancellation could have been behind the simulated order." }
        ]
      },
      {
        title: "Lesson 5. Inventory risk and quote skew",
        time: "5 hours",
        teach: [
          "A market maker's inventory is the net quantity held: buys increase it and sells reduce it. A long inventory exposes the maker to a falling price; a short inventory exposes it to a rising price. Inventory risk grows with position size, volatility and the time before the position can be unwound.",
          "A symmetric quote is centred on the mid-price. An inventory-aware quote shifts its centre, called the reservation price, to encourage trades that reduce inventory. A long maker generally makes the bid less attractive and the ask more attractive; a short maker does the opposite.",
          "One simplified Avellaneda–Stoikov reservation-price expression is r = s - q γ σ² τ, where s is mid-price, q is inventory, γ is risk aversion, σ is volatility per square-root time unit and τ is remaining horizon in matching time units. The formula is model-dependent; its inputs must use consistent time units.",
          "Quote width trades off fill probability and adverse selection. A wider quote tends to reduce fills but may earn more when it does fill. A narrower quote attracts more flow but may collect orders precisely when the market is moving. No fixed width is optimal in every regime.",
          "Set explicit inventory limits and quote-size limits. A robust strategy should have a safe response when the market moves sharply, data becomes stale or the position reaches its risk limit. Do not treat a theoretical quote as permission to ignore hard controls."
        ],
        worked: [
          { q: "Use r = s - qγσ²τ with s=100, q=1, γ=0.1, σ=2 and τ=1. Find the reservation price.", a: "The adjustment is 1×0.1×4×1 = 0.4. The reservation price is 99.6, below the mid because the maker is long." },
          { q: "What happens to the reservation price for the same inputs if q=-1?", a: "The adjustment changes sign. r = 100 - (-1)(0.1)(4)(1) = 100.4, above the mid, encouraging the short maker to buy back inventory." }
        ],
        exercises: [
          { q: "A simplified reservation price is r=s-qγσ²τ. Let s=200, q=5, γ=0.02, σ=1.5 and τ=4. Calculate r. If volatility doubles with other inputs fixed, calculate the new r and explain the change.", a: "Initially the adjustment is 5×0.02×(1.5²)×4 = 0.9, so r=199.1. Doubling σ quadruples σ², making the adjustment 3.6 and r=196.4. The stronger downward skew reflects greater modeled inventory risk; the formula remains a stylised model, not a venue-independent optimum." },
          { q: "If σ doubles while other inputs remain fixed, how does the absolute reservation-price adjustment change in this simplified formula?", a: "It quadruples because volatility enters as σ²." },
          { q: "Why must the time units of σ and τ be consistent?", a: "Volatility scales with the square root of time. Inconsistent units change the risk adjustment by an invalid factor." },
          { q: "What should happen at a hard inventory limit?", a: "The strategy must enforce its predefined risk response, such as reducing or disabling the risky side, rather than continuing normal quoting." },
          { q: "Why can a wider spread still lose money?", a: "Adverse selection, price movement, fees and inventory losses can exceed the spread captured." }
        ]
      },
      {
        title: "Lesson 6. Execution costs and honest performance measurement",
        time: "5–6 hours",
        teach: [
          "An execution benchmark needs a reference price and a time convention. Implementation shortfall compares the executed result with a decision price and can include explicit fees, spread crossing, market impact and delay. State whether each cost is included and avoid double counting.",
          "Market orders prioritise immediacy and can walk the book. Passive limit orders may reduce spread cost but introduce non-fill risk and adverse selection. The choice depends on urgency, volatility, depth, information and the cost of not completing the trade.",
          "Volume-weighted average price is total traded value divided by total quantity. It is a useful description of an execution, but a strategy can beat VWAP while still losing money relative to the decision price or an appropriate risk-adjusted benchmark.",
          "A market-making backtest must account for spread capture, fees, inventory mark-to-market, fill probability, adverse-selection markouts and rejected or unfilled orders. Report gross and net results separately, and include drawdown and position exposure.",
          "Stress the assumptions. Increase fees, reduce fill probability, delay events, widen spreads and vary informed order flow. If the strategy only works under optimistic queue and latency assumptions, that is a model limitation, not a profitable result."
        ],
        worked: [
          { q: "A buy order executes 100 units at 10.02. The decision price was 10.00 and explicit fees are 0.01 per unit. What is the signed cost per unit relative to decision price?", a: "The price cost is 0.02 and fees add 0.01, so total cost is 0.03 per unit, or 3.00 across 100 units." },
          { q: "An execution buys 5 units at 10.00 and 5 at 10.02. Calculate VWAP.", a: "Total value is 50.00 + 50.10 = 100.10. Divide by 10 units: VWAP = 10.01." }
        ],
        exercises: [
          { q: "Why can a passive limit order have higher total cost than a market order?", a: "It may not fill, and the fills that do occur may be adversely selected. The cost of delay or missed execution can exceed the spread saved." },
          { q: "A strategy earns 0.08 spread capture and pays 0.03 fees plus 0.07 adverse selection per unit. What is net before other costs?", a: "0.08 - 0.03 - 0.07 = -0.02 per unit." },
          { q: "What is missing if a report gives only gross spread capture?", a: "Fees, inventory P&L, markouts, rejected/unfilled orders, market impact, drawdown and capital exposure." },
          { q: "Why should the benchmark price be recorded at the decision time?", a: "It provides a stable reference for evaluating execution cost and prevents selecting a favourable benchmark after observing the outcome." },
          { q: "Name two adverse assumptions to stress in a passive market-making backtest.", a: "Lower fill probability and more conservative queue-ahead handling; one can also increase fees, latency or informed-flow share." }
        ]
      }
    ],
    project: {
      title: "Project: a deterministic limit order book and quote simulator",
      time: "8–10 hours",
      goal: "Implement a small price-time matching engine, then test how a market maker behaves under inventory and adverse selection.",
      tasks: [
        "Represent bid and ask queues with price-time priority. Support limit orders, market orders and cancellation with explicit event sequence numbers.",
        "Write tests for best-price selection, same-price time priority, partial fills, limit protection, IOC remainder cancellation and invalid quantities.",
        "Replay a small deterministic event stream and calculate the best bid, best ask, spread, mid-price, queue imbalance and micro-price after each event.",
        "Add a simple market maker with symmetric quotes, then an inventory-aware reservation-price shift and hard inventory limit.",
        "Record fills, spread capture, fees, inventory mark-to-market, signed markouts, fill rate and maximum inventory.",
        "Run a sensitivity analysis with more conservative queue assumptions and higher fees. Explain where the simulator is not a faithful model of a live venue."
      ],
      check: "The engine passes deterministic matching tests, replays the same events to the same book state, never violates the limit price, and reports net results with fees, inventory and adverse-selection markouts. The report states all fill and queue assumptions."
    },
    checkpoint: {
      title: "Market microstructure checkpoint",
      time: "60–75 minutes",
      questions: [
        { q: "Best bid 99.90 and ask 100.10. Find mid and spread.", a: "Mid 100.00; spread 0.20." },
        { q: "At the same price, which order has price-time priority: first or later arrival?", a: "The first eligible arrival, under price-time priority." },
        { q: "Bid size 10, ask size 30. Calculate queue imbalance.", a: "(10 - 30)/(10 + 30) = -0.5." },
        { q: "Bid 100 size 10, ask 101 size 30. Calculate micro-price.", a: "(100×30 + 101×10)/40 = 100.25." },
        { q: "A buy fills at 100.10 and later mid is 100.04. Calculate signed markout.", a: "-0.06 per unit, an adverse move for the buyer." },
        { q: "In r=s-qγσ²τ, what happens to r when inventory q is positive?", a: "The reservation price moves below the mid, all else equal, encouraging inventory reduction." },
        { q: "Why does a price touch not guarantee a passive fill?", a: "Orders ahead may have consumed the volume, or the simulated order may have arrived too late." },
        { q: "What should be included before claiming a market-making strategy is profitable?", a: "Fees, fills and queue assumptions, inventory P&L, adverse-selection markouts, drawdown, and out-of-sample results." }
      ]
    }
  }
};
