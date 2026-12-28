# Chapter 15 Solutions: Risk-Neutral Pricing and Fundamental Theorems

**📖 [← Back to Chapter 15](../chapters/ch15_risk_neutral_pricing_fundamental_theorems.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

## Solution File Organization
- **[Part A: Exercises 15.1-15.11 →](ch15_solutions_a.md)** (This file - Arbitrage Detection through First FTAP)
- **[Part B: Exercises 15.12-15.19 →](ch15_solutions_b.md)** (Risk-Neutral Pricing through Practice)
- **[Part C: Exercises 15.20-15.23 →](ch15_solutions_c.md)** (Coding and Capstone Exercises)

## Navigation
**Back to Chapter**: [Chapter 15: Risk-Neutral Pricing and Fundamental Theorems →](../chapters/ch15_risk_neutral_pricing_fundamental_theorems.md)
**Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 15.1: Law of One Price with Two ETFs (Illustrative)](#exercise-15-1)
- [Exercise 15.2: SPX Put-Call Parity—Chapter Example](#exercise-15-2)
- [Exercise 15.3: Spot-Forward Basis and Cash-and-Carry](#exercise-15-3)
- [Exercise 15.4: NUPBR and Doubling Strategies](#exercise-15-4)
- [Exercise 15.5: Complete 3-State Market—Arrow-Debreu Pricing](#exercise-15-5)
- [Exercise 15.6: SDF, Risk-Neutral Measure, and Equivalence](#exercise-15-6)
- [Exercise 15.7: Linear Pricing Operator Properties](#exercise-15-7)
- [Exercise 15.8: Binomial CRR Model—Complete Market Pricing](#exercise-15-8)
- [Exercise 15.9: Geometric Intuition—Separation and State Prices](#exercise-15-9)
- [Exercise 15.10: Completeness via Volatility Matrix Rank](#exercise-15-10)
- [Exercise 15.11: First FTAP—NA ⟺ EMM Exists](#exercise-15-11)

---



## 🧭 Your Learning Journey: Section 15.1

You're about to work through eleven exercises that build systematically:

**Exercises 15.1-15.3: Arbitrage in Practice**
→ Real-world examples: Learn how to spot violations in actual markets
→ Skills: Transaction cost analysis, market microstructure awareness

**Exercise 15.4: Theory Deepening**
→ Why simple "no arbitrage" isn't enough in continuous time
→ Bridge to continuous-time mathematics (NFLVR, NUPBR)

**Exercises 15.5-15.8: Pricing Foundations**
→ State prices → SDF → Risk-neutral measure
→ The three faces of the same pricing object

**Exercises 15.9-15.11: Fundamental Theorems**
→ Geometric intuition → Completeness → EMM existence
→ The theoretical bedrock of derivative pricing

**How to approach this section:**
- Start with 15.1 (most concrete, least math)
- Each exercise builds on previous ones
- "Try It" prompts prepare you for the next exercise
- By Exercise 15.11, you'll see the complete theoretical picture

---

## Section 15.1: Arbitrage Detection & No-Arbitrage Conditions

### How to use these solutions (Teaching roadmap)
- Start with the Intuition box to anchor ideas before math.
- Use the Step-by-step map to follow the smallest sub-steps.
- Skim Common pitfalls to avoid typical errors.
- Do the Try It prompts to actively practice and test understanding.

<a id="exercise-15-1"></a>
### Exercise 15.1: Law of One Price with Two ETFs (Illustrative)

**⏱️ Estimated Time:** 20-30 minutes  
**🎯 Difficulty:** ⭐⭐☆☆☆ (Beginner-Friendly)

#### 🎬 Before You Start

**Prerequisites Check:**
- [ ] I understand what arbitrage means (§15.1.1)
- [ ] I can compute present values with discounting (Ch 1)
- [ ] I'm comfortable with bid-ask spreads (§15.1.4)

**What You'll Learn:**
- How to detect Law of One Price violations
- When transaction costs make arbitrage unprofitable
- Why "obvious" opportunities persist in real markets
- The role of market microstructure in pricing

**Tools You'll Need:**
- Calculator for arithmetic
- Pencil and paper for cash flow diagrams
- (Optional) Spreadsheet for sensitivity analysis

**💡 Intuition**
- Identical cash-flow assets (same index, same holdings) should have the same price; deviations scream "check frictions."

#### 🎯 Learning Objectives
By solving this exercise, you will learn to:
- Identify Law of One Price violations in real markets
- Calculate arbitrage profits after transaction costs
- Understand why "obvious" arbitrage opportunities persist
- Apply cost-benefit analysis to real trading decisions
- Appreciate market microstructure effects on pricing

---

#### 🗺️ Detailed Solution Map

**Step 1: Identify the assets and prices** (2 min)
└─ **What we're doing:** Compare identical ETFs tracking the same index
└─ **Watch out for:** Units (per share vs total), timing differences
└─ **Checkpoint:** Can you write down P_SPY, P_IVV, and transaction costs?

**Step 2: Compute raw arbitrage profit** (3 min)
└─ **What we're doing:** Calculate initial cash flow from long-short pair
└─ **Formula to use:** Initial CF = (Shares × Price_sell) - (Shares × Price_buy)
└─ **Checkpoint:** Did you get a positive number? That's potential profit!

**Step 3: Add realistic transaction costs** (3 min)
└─ **What we're doing:** Subtract all costs (commissions, spreads, fees)
└─ **Common mistake:** Forgetting to multiply cost-per-share by number of shares
└─ **Checkpoint:** Is net profit still positive after costs?

**Step 4: Interpret the result** (2 min)
└─ **What we're doing:** Decide if arbitrage is actionable in practice
└─ **Economic intuition:** Small profits may not justify operational complexity
└─ **Checkpoint:** Can you explain why this opportunity might persist?

---

#### The Setup

**Given:**
- SPY (SPDR S&P 500): USD 485.20
- IVV (iShares Core S&P 500): USD 485.85
- Transaction costs: USD 0.02/share

*(All prices here are illustrative example numbers, not live quotes.)*

Both ETFs track the S&P 500 with identical holdings. Should they trade at the same price?

**💡 Think First:** What would you expect? Why might they differ?

---

#### Part (a): Law of One Price Violation

**📚 The Law of One Price:** Identical assets must trade at the same price.

Since both ETFs are identical in their holdings and objectives, we'd expect them to trade at the same price. The USD 0.65 difference appears, *naïvely*, to violate the law of one price — but as we'll see below, transaction costs and other frictions explain why this small spread can persist.

**🎯 The Arbitrage Strategy:**
Let's see if we can profit from this discrepancy:

1. **Buy** 100 shares of SPY at USD 485.20 = **-USD 48,520** (money out)
2. **Sell** 100 shares of IVV at USD 485.85 = **+USD 48,585** (money in)
3. **Net cash flow**: -USD 48,520 + USD 48,585 = **+USD 65.00**

Wait, we're getting paid USD 65 to set up this trade!

**At expiration/at any future time:**
- Both ETFs move together (they hold the same stocks)
- Our SPY position cancels our IVV position
- Final payoff: **USD 0**

So we receive USD 65 today and owe USD 0 tomorrow = **Risk-free profit?**

**🔍 Instructor's Note:** This looks like strong arbitrage (ARB_003) - positive initial cash flow with non-negative future payoffs.

---

#### Part (b): Understanding the Arbitrage Type

**What Type of Arbitrage Is This?**

Let's categorize based on our rules:

| Criterion | Check |
|-----------|-------|
| Initial cash flow > 0? | Yes: +USD 65 |
| Future payoffs ≥ 0? | Yes: USD 0 (perfect hedge) |
| Risk involved? | No: Both positions move together |

**Classification:** This is **strong arbitrage (ARB_003)**.

**Why?** Because:
- We receive money upfront (+USD 65)
- We have non-negative future cash flows (exactly USD 0 in all scenarios)
- We're essentially being paid to own a risk-free portfolio

**🚨 Critical Point:** If markets were frictionless, this couldn't exist. So why does it persist?

#### Part (c): The Reality Check - Transaction Costs

In theory, USD 65 profit looks great. But let's add real-world costs...

**📊 Transaction Costs Breakdown:**

| Cost Component | Calculation | Amount |
|----------------|-------------|--------|
| SPY commission | USD 0.02 × 100 shares | USD 2.00 |
| IVV commission | USD 0.02 × 100 shares | USD 2.00 |
| **Total Costs** | | **USD 4.00** |

**Real Profit Calculation:**
- Gross profit: USD 65.00
- Transaction costs: -USD 4.00
- **Net profit**: **USD 61.00**

Still profitable! But wait...

**🎓 Key Insight:** Gross transaction costs on the 100-share leg total USD 4, so the gross spread needs to exceed USD 4 (equivalently, USD 0.04 per share) to break even.

**Minimum spread per share:**
- Total costs: USD 4.00
- Number of shares: 100
- **Minimum spread**: USD 4.00 ÷ 100 = **USD 0.04 per share**

**✅ Check:** Our spread is USD 0.65 > USD 0.04, so **profitable after costs!**

---

#### Part (d): Why Does This Persist?

If USD 61 profit is available, why doesn't everyone trade this immediately? Let's explore the hidden frictions:

**1. Liquidity Differences** 🔄
- Even “similar” instruments can have very different liquidity/market depth.
- **Impact:** You may not get simultaneous execution at the quoted prices, especially in size.

**2. Bid-Ask Spreads** 📊
- Quoted prices might be mid-prices, not executable
- Real execution happens inside the spread
- **Impact:** Effective spread might be USD 0.60, not USD 0.65

**3. Market Maker Inventory** 🏪
- Market makers may have inventory imbalances
- Temporary pricing differences don't always persist
- **Impact:** Price convergence may happen before you trade

**4. Tracking Error** 📈
- ETFs don't perfectly track their benchmarks due to:
  - Cash drag
  - Dividend handling differences
  - Index changes implementation
- **Impact:** Positions may not be perfectly correlated

**5. Execution Timing** ⏱️
- Markets move quickly
- By the time you place both orders, prices may have changed
- **Impact:** Cannot guarantee prices

**6. Regulatory and Capital Constraints** 🏛️
- Margin requirements for short positions
- Capital allocation limits
- **Impact:** Opportunity cost of capital

**🎓 The Big Picture:** Markets are usually efficient enough that small arbitrage opportunities are quickly closed by high-frequency traders who have:
- Ultra-low transaction costs
- Co-located servers (microsecond execution)
- Direct market access

---

#### 💡 Summary: What Have We Learned?

1. **The Law of One Price** is a theoretical ideal
2. **Transaction costs** turn many arbitrage opportunities into losses
3. **Hidden frictions** (liquidity, timing, execution) matter enormously
4. **Market microstructure** determines whether opportunities are real
5. **Cost-benefit analysis** is essential for trading decisions

**🎯 Bottom Line:** USD 0.65 spread - USD 0.04 costs = **USD 0.61 net profit per share** (≈ USD 61 per 100 shares)

But is it worth the operational hassle, capital commitment, and monitoring time? In institutional settings, maybe. For retail investors? Probably not.

---

#### 📊 Visual Summary

```
Price Comparison (per share):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SPY:  $485.20  ████████████████░░
IVV:  $485.85  ████████████████▓▓
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Spread: $0.65  ░░ (potential profit)

Transaction Cost Waterfall (per 100 shares):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Gross Spread:              $65.00  ████████████████
  - SPY commission:        -$2.00  ██
  - IVV commission:        -$2.00  ██
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Net Profit:                $61.00  ████████████
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Decision Tree:
                  ┌─ Spread > Costs? ─┐
                  │                    │
               YES │                   │ NO
                  ▼                    ▼
         Check Liquidity      No Arbitrage
                  │
        ┌─────────┴─────────┐
        │                   │
   Liquid?             Illiquid?
        │                   │
        ▼                   ▼
   Trade Now!        Monitor Only
```

---

#### ✋ Checkpoint: Understanding & Application

**Test yourself before moving on:**

1. **What are the three conditions for arbitrage?**
   <details><summary>Show answer</summary>
   
   1. V₀ ≤ 0 (non-positive initial cost) OR V₀ > 0 with V_T ≥ 0
   2. V_T ≥ 0 almost surely (non-negative payoff)
   3. P(V_T > 0) > 0 OR V₀ > 0 (positive profit probability)
   
   **Strong arbitrage:** V₀ > 0, V_T = 0 (get paid to set up risk-free position)
   </details>

2. **In this example, which type of arbitrage is it?**
   <details><summary>Show answer</summary>
   
   Strong arbitrage: V₀ = +USD 65 > 0 (we receive money today), V_T = 0 (positions perfectly offset).
   </details>

3. **Why doesn't everyone trade this immediately?**
   <details><summary>Show answer</summary>
   
   Hidden frictions: execution timing, bid-ask spreads, liquidity differences, shorting costs, capital requirements, operational complexity.
   </details>

---

#### 🔧 Troubleshooting Guide

**If your initial cash flow is negative:**
- ➜ Check: Did you buy cheaper (SPY) and sell expensive (IVV)?
- ➜ Remember: Buy low, sell high = positive cash
- ➜ Formula: Profit = USD 485.85 - USD 485.20 = +USD 0.65/share

**If costs exceed profit:**
- ➜ Normal! Most "arbitrages" disappear after costs
- ➜ Break-even: USD 4.00 / 100 = USD 0.04 per share minimum spread

**If confused about strong vs weak arbitrage:**
- ➜ **Strong:** Money now (+CF), zero risk later (0)
- ➜ **Weak:** Zero now (0), potential profit later (>0 with prob>0)

**Still stuck?**
- ➜ Draw timeline: t=0 (today) vs t=T (future)
- ➜ Key insight: Both ETFs track same index → future nets to zero

---

#### 🔬 For the Curious Expert

<details>
<summary><strong>Market Microstructure Deep Dive</strong> (Click to expand)</summary>

**Creation/Redemption Asymmetry:**
- Different creation/redemption mechanics and primary-market participation can lead to systematically different spreads and premium/discount dynamics.

**Stock Lending:**
- Borrow/shorting costs can differ across otherwise-similar instruments.
- **Impact:** Borrow costs alone can offset a small apparent arbitrage.

**HFT Considerations:**
- In very liquid markets, actionable edges are often **a few basis points** after costs; speed and fees dominate viability.

**Extended Exercise:** Build mean-reversion model
- dΔ = -λΔdt + σdW where Δ = P_IVV - P_SPY
- Estimate λ via Kalman filter from tick data
- Optimal entry: Δ > μ + k·σ with k ≈ 1.5-2.0

**Connections:**
- Ch 17: Monte Carlo execution simulation
- Ch 19: Jump processes for gap risk
- Ch 21: Stochastic volatility for time-varying spreads
</details>

---

**📚 Want to Dig Deeper?**
- Research: "ETF premium/discount dynamics"
- Read about: "Arbitrage in ETF markets" (Gastineau, 2010)
- Explore: "Market microstructure" (Madhavan, 2000)

**🔗 Related Exercises:**
- Exercise 15.2: Put-call parity (similar arbitrage detection)
- Exercise 15.3: Cash-and-carry arbitrage (futures pricing)

---

<a id="exercise-15-2"></a>
### Exercise 15.2: SPX Put-Call Parity—Chapter Example

**⏱️ Estimated Time:** 25-35 minutes  
**🎯 Difficulty:** ⭐⭐⭐☆☆ (Intermediate)

#### 🎬 Before You Start

**Prerequisites Check:**
- [ ] I understand put-call parity formula (§15.1.3)
- [ ] I can compute e^(-rT) for continuous discounting (Ch 1)
- [ ] I know how to handle dividend yields (§10.4)
- [ ] I completed Exercise 15.1 (arbitrage basics)

**What You'll Learn:**
- Apply put-call parity to detect market inefficiencies
- Calculate arbitrage opportunities in options markets
- Account for dividends and interest rates correctly
- Understand why violations persist despite apparent profits
- Navigate bid-ask spreads in multi-leg strategies

**Tools You'll Need:**
- Calculator with exponential functions
- Pencil for cash flow diagrams
- Understanding of 4-leg arbitrage portfolios

**💡 Intuition**
- Calls and puts with same (K, T) must satisfy a simple identity once you account for discounting and dividends; deviations can be traded—if costs allow.

#### 🎯 Learning Objectives
By solving this exercise, you will learn to:
- Apply put-call parity to detect market inefficiencies
- Calculate arbitrage opportunities in options markets
- Account for dividends, interest rates, and transaction costs correctly
- Understand why violations persist despite apparent profits
- Build and analyze 4-leg arbitrage portfolios

---

#### 🗺️ Detailed Solution Map

**Step 1: Understand the parity relationship** (3 min)
└─ **What we're doing:** Review put-call parity formula with dividends
└─ **Formula:** C - P = S·e^(-q·T) - K·e^(-r·T)
└─ **Checkpoint:** Can you explain why each term appears?

**Step 2: Compute theoretical parity** (5 min)
└─ **What we're doing:** Calculate what C-P *should* be (no-arbitrage)
└─ **Watch out for:** Continuous compounding (use e^x, not 1+x)
└─ **Checkpoint:** Should be around USD 10-15 for at-the-money options

**Step 3: Compute market parity** (3 min)
└─ **What we're doing:** Measure what C-P *actually* is from quotes
└─ **Three scenarios:** Mid prices, bid-based, ask-based
└─ **Checkpoint:** Market should be close to theoretical ±USD 2

**Step 4: Calculate violation size** (2 min)
└─ **What we're doing:** |Theoretical - Market| = opportunity size
└─ **Checkpoint:** Violations >USD 5 are suspicious (check data)

**Step 5: Estimate all-in costs** (8 min)
└─ **What we're doing:** Add up ALL friction costs
└─ **Components:** Option spreads, stock execution, financing, dividend risk
└─ **Checkpoint:** Costs typically USD 5-10 for index options

**Step 6: Decision** (2 min)
└─ **What we're doing:** Is violation > costs by enough margin?
└─ **Rule of thumb:** Need violation > 2× costs for safety
└─ **Checkpoint:** Can you explain the 4-leg arbitrage strategy?

---

#### The Setup

**Given:**
- Spot: S = 5,850.50
- Call bid/ask: 70.20 / 70.90
- Put bid/ask: 62.80 / 63.50
- Risk-free rate: r = 4.75%
- Dividend yield: q = 2.1%
- Time to expiry: T = 30 days = 0.0822 years
- Strike: K = 5,850

**💡 Think First:** Put-call parity says C - P should equal a function of S, K, r, q, and T. If the market violates this, can we profit?

---

#### Part (a): Theoretical Put-Call Parity

The put-call parity formula is:
```
C - P = S e^(-qT) - K e^(-rT)
```

**Calculations:**
- S e^(-qT) = 5,850.50 × e^(-0.021 × 0.0822) = 5,850.50 × 0.9983 = 5,840.41
- K e^(-rT) = 5,850 × e^(-0.0475 × 0.0822) = 5,850 × 0.9961 = 5,827.20
- **Theoretical parity**: C - P = 5,840.41 - 5,827.20 = **USD 13.21**

**b) Market Parity Using Mid-Prices**

**Mid-prices:**
- Call mid: (70.20 + 70.90) / 2 = USD 70.55
- Put mid: (62.80 + 63.50) / 2 = USD 63.15

**Market parity:**
- C - P = 70.55 - 63.15 = **USD 7.40**

**Violation:**
- Theoretical: USD 13.21
- Market: USD 7.40
- **Violation**: USD 13.21 - USD 7.40 = **USD 5.81**

**c) 4-Leg Arbitrage Portfolio**

**Strategy:** Since market parity (USD 7.40) < theoretical parity (USD 13.21), the call is cheap relative to the synthetic call (put + stock − bond). Buy the cheap real call, sell the rich synthetic:
- Buy call at ask: -USD 70.90
- Sell put at bid: +USD 62.80
- Short stock at bid: +USD 5,850.50
- Lend `K·e^(-rT) = USD 5,827.20` at risk-free rate: -USD 5,827.20

**Initial cash flow:**
- Call: -USD 70.90
- Put: +USD 62.80
- Stock: +USD 5,850.50
- Lending: -USD 5,827.20
- **Net initial cash**: +USD 15.20

Of this +USD 15.20, the short-stock leg owes the borrower the dividends earned over T (PV ≈ USD 10.09 here), leaving ≈ **USD 5.11** locked in at t=0. The remaining USD 0.70 gap from the USD 5.81 violation is precisely the option bid-ask crossing cost (USD 0.35 call spread + USD 0.35 put spread = USD 0.70), already paid by buying at the call ask and selling at the put bid.

#### Part (d): Transaction Costs Breakdown

The violation looks profitable, but let's add real-world costs:

**📊 Complete Cost Analysis:**

| Cost Component | Calculation | Amount |
|----------------|-------------|--------|
| Call bid-ask spread | USD 70.90 - USD 70.20 | USD 0.70 |
| Put bid-ask spread | USD 63.50 - USD 62.80 | USD 0.70 |
| Stock execution | Estimated institutional | USD 0.59 |
| Financing spread | Rate differential | USD 5.84 |
| Dividend uncertainty | Timing risk | USD 2.00 |
| **Total Costs** | | **USD 9.83** |

**e) Actionability Assessment**

- Violation: USD 5.81
- Total costs: USD 9.83
- **Net result**: USD 5.81 - USD 9.83 = -USD 4.02

**Not actionable** - costs exceed violation.

**Minimum violation needed to be actionable (2× cost cushion):**
- Required violation: 2 × USD 9.83 = USD 19.66
- As % of strike: USD 19.66 / USD 5,850 = 0.34%

**💡 Answer:** Theoretical parity ≈ USD 13.21; market = USD 7.40; violation USD 5.81; costs ≈ USD 9.83 → **not actionable**

---

#### 📊 Visual Summary

```
Put-Call Parity Diagram:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Portfolio at Expiration (all scenarios):
  Long Call + Short Put + Short Stock + Long Bond(K)

If S_T < K (In-the-money put):
  Long Call:     0
  Short Put:    -(K - S_T)   [exercised against us]
  Short Stock:  -S_T
  Long Bond:    +K
  ─────────────────────
  Net:          0  [perfect hedge]

If S_T > K (In-the-money call):
  Long Call:     (S_T - K)   [we exercise]
  Short Put:     0
  Short Stock:  -S_T
  Long Bond:    +K
  ─────────────────────
  Net:          0  [perfect hedge]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Violation Analysis:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Theoretical:   $13.21  █████████████▓
Market:         $7.40  ████████
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Violation:      $5.81  ▓▓▓▓
Costs:          $9.83  ████████
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Net:           -$4.02  [NOT PROFITABLE]

Cost Breakdown (pie chart):
┌────────────────────────────┐
│ Option Spreads:  14% ($1.40)│
│ Stock Execution:  6% ($0.59)│
│ Financing:       59% ($5.84)│
│ Dividend Risk:   20% ($2.00)│
└────────────────────────────┘
```

---

#### ✋ Checkpoint: Parity Mechanics

**Test your understanding:**

1. **Why do we need the e^(-qT) term for the stock?**
   <details><summary>Show answer</summary>
   
   The stock pays dividends continuously at rate q. To compare with a non-dividend-paying instrument, we need the forward price of the stock: S·e^(-q·T). This represents the stock price minus the present value of dividends.
   </details>

2. **Why is theoretical parity (USD 13.21) higher than market (USD 7.40)?**
   <details><summary>Show answer</summary>
   
   This means the synthetic forward (C-P) is cheaper than the actual forward (S·e^(-qT) - K·e^(-rT)). Market is underpricing the call relative to the put, or overpricing the put relative to the call. Could indicate:
   - Put demand (hedging)
   - Call supply (covered call writing)
   - Stale quotes
   </details>

3. **What's the largest cost component and why?**
   <details><summary>Show answer</summary>
   
   Financing spread (USD 5.84, or 59% of total). This is the difference between the risk-free rate (4.75%) and the actual borrowing/lending rate available to traders. Even small rate differentials compound over time.
   </details>

---

#### 🔧 Troubleshooting Guide

**If your theoretical parity is negative:**
- ➜ Check: Is S_0 much less than K? (deep OTM call)
- ➜ This is fine! Parity can be negative when strike > forward price
- ➜ Interpretation: Put is worth more than call (downside protection valued)

**If violation seems huge (>USD 10):**
- ➜ Check: Did you use continuous compounding (e^x)?
- ➜ Check: Did you include both r and q correctly?
- ➜ Check: Are quotes fresh? Stale data creates false violations

**If you forgot which way to trade:**
- ➜ Rule: If theoretical > market, synthetic is underpriced
- ➜ Strategy: BUY synthetic (long call + short put) + SHORT stock
- ➜ Mnemonic: "Buy cheap, sell expensive"

**If cost components confuse you:**
- ➜ **Spreads:** Crossing bid-ask on options
- ➜ **Stock execution:** Brokerage + market impact
- ➜ **Financing:** Actual borrowing rate > risk-free rate
- ➜ **Dividend risk:** Ex-div timing and amount uncertainty

---

#### 🔬 For the Curious Expert

<details>
<summary><strong>American Options and Early Exercise</strong> (Click to expand)</summary>

**Why European parity is simpler:**
- No early exercise → payoff only at T
- Can perfectly hedge with stock + bond
- Parity holds exactly (no arbitrage)

**American options complicate things:**
- Early exercise changes payoff timing
- **American call on non-dividend stock:** Never early exercise
  - C_american = C_european (same price)
- **American put:** May exercise early
  - P_american > P_european (early exercise premium)
  - **Adjusted parity:** C - P_american < S - K·e^(-rT)

**Practical impact:**
- SPX options are European → parity holds exactly
- Equity options are American → need inequality, not equality
- Early exercise detection: Compare put value to intrinsic K - S
</details>

<details>
<summary><strong>Box Spreads: Synthetic Lending</strong> (Click to expand)</summary>

**What is a box spread?**
- Combination of call spread and put spread with same strikes
- Creates a synthetic zero-coupon bond
- **Payoff:** K₂ - K₁ with certainty (no market risk)

**Formula:**
(C₁ - P₁) - (C₂ - P₂) = (K₂ - K₁)·e^(-rT)

**Using our data:**
- K₁ = 5,800, K₂ = 5,900
- **LHS:** (C₅₈₀₀ - P₅₈₀₀) - (C₅₉₀₀ - P₅₉₀₀)
- **RHS:** (5,900 - 5,800)·e^(-0.0475×0.0822) = 100·0.9961 = USD 99.61

**Why practitioners use boxes:**
- **Funding:** Can borrow/lend at implied rate from options
- **Rate arbitrage:** If box price ≠ theoretical, profit from rate differential
- **Conversion/reversal:** Components of box are classic arbitrage trades
</details>

<details>
<summary><strong>Pin Risk and Assignment</strong> (Click to expand)</summary>

**The nightmare scenario:**
You're short a put at strike K = 5,850 and SPX closes at exactly 5,850 at expiration.

**What happens:**
- You don't know if put will be exercised (holder's choice)
- If exercised: You're assigned 100 shares (cash-settled for SPX)
- If not exercised: Position expires worthless
- **Problem:** Can't hedge over weekend, market may gap Monday

**Real-world frequency:**
- Happens ~2-3% of expirations for at-the-money options
- More common with stock options (cash-settled index options less so)

**How pros handle it:**
- **Close position Friday:** Pay small premium to avoid pin risk
- **Insurance:** Buy cheap far OTM option to cap weekend risk
- **Gamma scalping:** Manage dynamically intraday
</details>

---

**📚 Further Reading:**
- **Stoll (1969):** "The Relationship Between Put and Call Prices" (original parity paper)
- **Ofek et al. (2004):** "Limited arbitrage and short sales constraints"
- **Lamont & Thaler (2003):** "Can the Market Add and Subtract?"

**🔗 Related Exercises:**
- **Exercise 15.1:** ETF arbitrage (simpler, no options)
- **Exercise 15.3:** Cash-and-carry (futures, similar parity logic)
- **Exercise 15.18:** Static arbitrage checks (butterfly, box, calendar)

---

<a id="exercise-15-3"></a>
### Exercise 15.3: Spot-Forward Basis and Cash-and-Carry

**⏱️ Estimated Time:** 25-30 minutes  
**🎯 Difficulty:** ⭐⭐⭐☆☆ (Intermediate)

#### 🎬 Before You Start

**Prerequisites Check:**
- [ ] I understand futures pricing (§15.1.2)
- [ ] I know cost-of-carry formula (Ch 10)
- [ ] I completed Exercises 15.1-15.2

**What You'll Learn:**
- Calculate theoretical futures prices with cost-of-carry
- Measure and interpret basis (F_market - F_theory)
- Build cash-and-carry arbitrage strategies
- Understand why basis persists despite apparent violations

**Tools You'll Need:**
- Calculator with exponentials
- Understanding of dividend yields
- Basis decomposition framework

**💡 Intuition**
- Futures should equal spot grown at (r − q). When they don't, basis indicates carry pressure; cash-and-carry harvests the gap if costs are small.

#### 🎯 Learning Objectives
By solving this exercise, you will learn to:
- Calculate theoretical futures prices using cost-of-carry model
- Measure and interpret basis (F_market - F_theoretical)
- Build cash-and-carry and reverse cash-and-carry strategies
- Understand basis persistence (backwardation vs contango)
- Quantify transaction costs in index arbitrage

---

#### 🗺️ Detailed Solution Map

**Step 1: Understand cost-of-carry** (3 min)
└─ **What we're doing:** Review futures pricing formula with dividends
└─ **Formula:** F = S₀·e^((r-q)T)
└─ **Checkpoint:** Can you explain why r increases F and q decreases F?

**Step 2: Calculate December theoretical price** (5 min)
└─ **What we're doing:** Apply formula to short maturity (62 days)
└─ **Watch out for:** Day count convention (62/365)
└─ **Checkpoint:** Should be slightly above spot due to net carry

**Step 3: Calculate March theoretical price** (5 min)
└─ **What we're doing:** Apply formula to longer maturity (152 days)
└─ **Watch out for:** Larger compounding effect
└─ **Checkpoint:** Basis should be larger in absolute terms

**Step 4: Measure basis** (3 min)
└─ **What we're doing:** Compute F_market - F_theoretical for both
└─ **Sign convention:** Negative = backwardation, Positive = contango
└─ **Checkpoint:** Both should show negative basis (market < theory)

**Step 5: Design cash-and-carry** (5 min)
└─ **What we're doing:** Buy index, sell futures, collect dividends
└─ **Profit source:** Lock in basis + collect dividends
└─ **Checkpoint:** Understand all 3 legs of the trade

**Step 6: Estimate all costs** (4 min)
└─ **What we're doing:** Add stock execution, rebalancing, dividend risk
└─ **Reality check:** Costs often larger than basis!
└─ **Checkpoint:** Can you calculate break-even basis?

---

**Given:**
- SPX spot: 5,850.50
- Dec 2024 futures (62 days): 5,859.25
- Mar 2025 futures (152 days): 5,883.00
- Rates: r = 4.75%, q = 2.1%

**a) December Futures Theoretical Price**

**Formula:** F = S₀ e^((r-q)T)

**Calculations:**
- T = 62/365 = 0.1699 years
- F = 5,850.50 × e^((0.0475-0.021) × 0.1699)
- F = 5,850.50 × e^(0.0045) = 5,850.50 × 1.0045 = **5,876.80**

**Basis:**
- Market: 5,859.25
- Theoretical: 5,876.80
- **Basis**: 5,859.25 - 5,876.80 = **-USD 17.55**

**b) March Futures**

**Calculations:**
- T = 152/365 = 0.4164 years
- F = 5,850.50 × e^((0.0475-0.021) × 0.4164)
- F = 5,850.50 × e^(0.0110) = 5,850.50 × 1.0111 = **5,915.30**

**Basis:**
- Market: 5,883.00
- Theoretical: 5,915.30
- **Basis**: 5,883.00 - 5,915.30 = **-USD 32.30**

**Why larger basis in absolute terms:**
- Longer time to expiry means more compounding of the cost-of-carry
- More time for market inefficiencies to accumulate
- Higher uncertainty about future dividend payments

**c) Reverse Cash-and-Carry Arbitrage**

Because market futures (5,859.25) trade **below** theoretical (5,876.80), the futures are cheap. The profitable trade is **reverse cash-and-carry** (short the rich synthetic, long the cheap futures), not standard cash-and-carry:

**Strategy:**
1. Short SPX basket (500 stocks) at 5,850.50, invest proceeds at r
2. Buy December futures at 5,859.25
3. Pay dividends to share lender over 62 days
4. At expiry: take delivery of stock via futures at 5,859.25, return to lender

**Costs:**
- **Stock execution (short)**: ~USD 0.10 per USD 1,000 notional = USD 585
- **Rebalancing**: ~USD 0.05 per USD 1,000 = USD 293
- **Dividend timing risk**: ~USD 200
- **Total costs**: ~USD 1,078

**Expected profit:**
- Basis capture: theoretical − market = 5,876.80 − 5,859.25 = USD 17.55 per point
- On USD 5.85M notional (~1,000 units): USD 17.55 × 1,000 = USD 17,550
- **Net profit**: USD 17,550 - USD 1,078 = USD 16,472

**d) Why Negative Basis Persists**

1. **Convenience yield**: Futures provide synthetic exposure without tying up the full notional (margin only, though variation margin still flows)
2. **Funding spreads**: Actual borrowing rates higher than risk-free
3. **Supply/demand imbalance**: More sellers than buyers
4. **Dividend uncertainty**: Timing and amount of dividends
5. **Regulatory costs**: Capital requirements for cash positions

**💡 Answer:** Dec theoretical ≈ 5,876.80, basis ≈ -USD 17.55; Mar ≈ 5,915.30, basis ≈ -USD 32.30

---

#### 📊 Visual Summary

```
Basis Convergence Diagram:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                      Futures Price
                           │
 December Future (T=62d):  │
   Theoretical: 5,876.80 ──┼──── ▲ (should be here)
   Market:      5,859.25 ──┼──   │ Basis = -$17.55
                           │     ▼ (market underpriced)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 
 March Future (T=152d):
   Theoretical: 5,915.30 ──┼──── ▲ (should be here)
   Market:      5,883.00 ──┼──   │ Basis = -$32.30
                           │     ▼ (larger gap)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Spot:          5,850.50 ───┼──── (reference)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Reverse Cash-and-Carry Strategy Timeline:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
t=0 (Today):
  Action:    Short SPX basket @ 5,850.50 (invest proceeds at r)
             Buy Dec futures @ 5,859.25
  Cash Flow: +$5,850.50 (short proceeds, invested at r)
             +$0 (futures, no initial cash)

t=1 to 62 days:
  Action:    Pay dividends to share lender
  Cash Flow: -q·S·T = -2.1% × 5,850.50 × (62/365) ≈ -$21
  Interest:  proceeds grow to 5,850.50 · e^(r·T) ≈ $5,897.90

t=62 days (Expiration):
  Action:    Take delivery via futures, return stock to lender
  Cash Flow: -$5,859.25 (futures purchase)
             +$5,897.90 (matured cash from short proceeds)
             -$21       (dividends paid over carry)

Total P&L:   $5,897.90 - $5,859.25 - $21 = $17.65 per unit
             ≈ theoretical_F - market_F = $17.55 per unit
             BUT costs ≈ $1,078 per $5.85M → ~$1.08 per unit
             Net ≈ $16.47 per unit
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Cost Breakdown (for $5.85M notional):
┌──────────────────────────────────────┐
│ Stock Execution:     54% ($585)      │
│ Rebalancing:         27% ($293)      │
│ Dividend Risk:       19% ($200)      │
│ ─────────────────────────────────────│
│ Total Costs:        100% ($1,078)    │
└──────────────────────────────────────┘
```

---

#### ✋ Checkpoint: Basis & Carry Mechanics

**Test your understanding:**

1. **Why does the formula F = S·e^((r-q)T) make economic sense?**
   <details><summary>Show answer</summary>
   
   **Intuition:** If you buy the stock today and hold to T:
   - You earn financing cost r on the money tied up (opportunity cost)
   - You receive dividends at rate q (income)
   - **Net carry:** (r - q)
   - **Fair futures price:** Spot × e^(net carry × T)
   
   If r > q (net cost to carry), futures > spot (contango)
   If q > r (net benefit to carry), futures < spot (backwardation)
   </details>

2. **Why is the March basis (-USD 32.30) larger in magnitude than December (-USD 17.55)?**
   <details><summary>Show answer</summary>
   
   **Three reasons:**
   - **Time:** Longer maturity → more time for compounding
   - **Uncertainty:** More dividend uncertainty over 152 days vs 62 days
   - **Demand:** Long-dated futures often have different supply/demand dynamics
   
   The basis compounds roughly linearly with time (in this case, 152/62 ≈ 2.45×, and USD 32.30/USD 17.55 ≈ 1.84×).
   </details>

3. **Is the December reverse cash-and-carry profitable after costs?**
   <details><summary>Show answer</summary>
   
   **Marginal.** On USD 5.85M notional (~1,000 units):
   - Gross profit: USD 17,550 (basis capture: theoretical − market)
   - Total costs: USD 1,078
   - **Net profit: USD 16,472** (~0.28% return over 62 days on USD 5.85M)
   
   Annualized: 0.28% × (365/62) ≈ 1.66% return
   
   This is low for the operational complexity. Most arbitrageurs need >2% annualized after costs.
   </details>

---

#### 🔧 Troubleshooting Guide

**If your theoretical futures price is below spot:**
- ➜ Check: Is q > r? (dividends exceed financing cost)
- ➜ This creates **backwardation** (futures < spot)
- ➜ For SPX: Usually r > q, so futures > spot (contango)

**If basis calculation gives positive number:**
- ➜ Check: Did you compute F_market - F_theoretical correctly?
- ➜ Positive basis (here = F_market − F_theoretical > 0): market futures rich
- ➜ Negative basis: market futures cheap (note: strict contango/backwardation refer to F vs S, not F vs F_theory)
- ➜ Our case: Market < Theoretical → negative basis

**If profit seems huge:**
- ➜ Check: Did you account for ALL costs?
- ➜ Missing costs: Stock execution, rebalancing, dividend uncertainty, financing spreads
- ➜ Reality check: Most index arb yields <1% annualized after costs

**If confused about trade direction:**
- ➜ **Negative basis (our case):** Market futures too cheap (market < theoretical)
- ➜ **Strategy:** Short spot + Buy futures (**reverse cash-and-carry**)
- ➜ **Positive basis:** Market futures too expensive (market > theoretical)
- ➜ **Strategy:** Buy spot + Sell futures (cash-and-carry)
- ➜ Mnemonic: you always *buy the cheap leg, sell the rich leg*.

---

#### 🔬 For the Curious Expert

<details>
<summary><strong>Backwardation vs Contango: Theory and Reality</strong> (Click to expand)</summary>

**Theoretical determinants:**
- **r > q:** Contango (normal for equities)
- **q > r:** Backwardation (sometimes in commodities)

**Equity index reality (SPX):**
- Historical r ≈ 3-5%, q ≈ 1.5-2.5%
- **Net carry:** r - q ≈ 1.5-3.5% (positive)
- **Expected:** Contango (futures > spot) — and indeed market futures (5,859.25) > spot (5,850.50) here
- **Our observation:** Market futures trade *below theoretical* (negative basis), even though the term structure is still in contango vs spot

**Why the discrepancy?**

1. **Convenience yield of futures:**
   - **Leverage:** Futures provide synthetic exposure without tying up capital
   - **No dividend timing risk:** Don't need to track ex-div dates
   - **Margin efficiency:** Lower capital requirements than cash position
   - **Implicit value:** Market pays a "convenience premium" for futures

2. **Funding spreads:**
   - **Theory uses risk-free rate r:** Assumption of borrowing at SOFR
   - **Reality:** Institutions borrow at SOFR + spread (typically 10-25 bp)
   - **Impact:** Increases cost of carrying cash position
   - **Result:** Theoretical futures price too high

3. **Supply and demand:**
   - **Hedgers dominate:** Portfolio managers short futures to hedge long equity
   - **Index arbitrageurs:** Provide liquidity but can't eliminate basis entirely
   - **Net effect:** Excess supply of futures → downward pressure on price

4. **Market segmentation:**
   - **Cash traders:** Value dividends highly (income portfolios)
   - **Futures traders:** Value leverage and capital efficiency
   - **Different clienteles → persistent basis**

**Empirical patterns:**
- Average SPX basis: -10 to -20 basis points (typical)
- Widens during market stress (March 2020: -100+ bp)
- Tighter for near-term contracts (less uncertainty)
- Seasonal effects around dividend payments (March, June, Sept, Dec)

**Trading implications:**
- **Systematic basis trading:** Harvest persistent negative basis
- **Conditional strategies:** Scale up when basis exceeds historical norms
- **Risk management:** Monitor dividend forecasts, funding costs, margin requirements
</details>

<details>
<summary><strong>Index Rebalancing and Tracking Error</strong> (Click to expand)</summary>

**The challenge:**
SPX has 500 stocks. Perfect replication is costly and complex.

**Replication strategies:**

1. **Full replication** (all 500 stocks)
   - **Pros:** Perfect tracking
   - **Cons:** High transaction costs, rebalancing complexity
   - **Used by:** Large arbitrageurs (USD 100M+ notional)

2. **Stratified sampling** (50-100 stocks)
   - **Pros:** Lower costs, 95%+ tracking
   - **Cons:** Small tracking error (5-10 bp/year)
   - **Used by:** Mid-size traders

3. **Optimization-based** (30-50 stocks)
   - **Pros:** Minimal transaction costs
   - **Cons:** Higher tracking error risk (10-20 bp/year)
   - **Used by:** Smaller traders, stat arb

**Tracking error sources:**
- **Sampling error:** Not holding all 500 stocks
- **Rebalancing lag:** Index changes quarterly (Russell recon, S&P additions)
- **Corporate actions:** M&A, spinoffs, special dividends
- **Intraday movements:** Can't perfectly match index performance

**Cost-tracking tradeoff:**
```
Full replication:  0 bp tracking error, $585 execution cost
100-stock sample:  8 bp tracking error, $200 execution cost
50-stock sample:   15 bp tracking error, $100 execution cost

Break-even analysis:
  If basis = 30 bp and holding period = 60 days:
  → Worth paying $200 to save 8 bp × (60/365) ≈ 1.3 bp? YES
  → Worth paying $485 to save 15 bp × (60/365) ≈ 2.5 bp? MAYBE
```

**Professional tools:**
- **Basket trading:** Algorithmic execution of entire portfolio
- **Program trading desks:** Specialize in index arbitrage
- **ETF creation/redemption:** Alternative to physical replication (use SPY/IVV as proxy)
</details>

<details>
<summary><strong>Dividend Forecasting and Ex-Div Risk</strong> (Click to expand)</summary>

**Why dividends matter:**
- SPX yield q = 2.1% annualized
- Over 62 days: ~USD 21 per USD 5,850 unit
- **Dividend forecast errors directly impact P&L**

**Sources of dividend uncertainty:**

1. **Amount uncertainty:**
   - Companies announce dividends 2-4 weeks before payment
   - **Special dividends:** Unpredictable (e.g., one-time cash distributions)
   - **Cuts/suspensions:** Rare but impactful (COVID-19: many companies cut dividends)

2. **Timing uncertainty:**
   - Ex-div date determines who receives dividend
   - **Calendar shifts:** Holidays, company decisions
   - **Index effects:** S&P removes stock on ex-div if it drops significantly

3. **Reinvestment assumptions:**
   - Do you reinvest dividends in the index?
   - **Cash drag:** Dividends sit in cash for 1-2 days before reinvestment
   - **Impact:** ~1-2 bp of performance

**Risk management:**
- **Dividend forecasting models:** Bloomberg BDVD, FactSet estimates
- **Scenario analysis:** Stress test +/- 10% dividend surprise
- **Hedging:** Options on high-dividend stocks (defensive sectors)
- **Monitoring:** Track forward dividend yield vs historical average

**Example:**
Our assumption: USD 21 in dividends over 62 days
Reality: USD 19 received (2 companies cut dividends unexpectedly)
**Impact:** -USD 2 per unit × 1,000 units = **-USD 2,000 unexpected loss**

This is why we included USD 200 "dividend uncertainty" cost in the analysis.
</details>

---

**🧪 Try It:**
- Increase dividend uncertainty by 50%: does the arb still hold on USD 5.85M notional?
  <details><summary>Show calculation</summary>
  
  New dividend risk cost: USD 200 × 1.5 = USD 300
  New total costs: USD 585 + USD 293 + USD 300 = USD 1,178
  Gross profit: USD 17,550
  Net profit: USD 17,550 - USD 1,178 = USD 16,372
  
  Return on USD 5.85M over 62 days: 16,372 / 5,850,000 ≈ 0.280%
  Annualized: 0.280% × (365/62) ≈ **1.65%** (vs 1.66% before the bump).
  
  **Still profitable**, but the cushion above costs has shrunk.
  </details>

**📚 Further Reading:**
- **Fama & French (1987):** "Commodity Futures Prices: Some Evidence on Forecast Power, Premiums, and the Theory of Storage"
- **Roll et al. (2007):** "Liquidity and the Basis"  
- **Fleming & Ostdiek (1999):** "The Impact of Large Changes in Asset Prices on Intra-Market Correlations in the Domestic and International Markets"

**🔗 Related Exercises:**
- **Exercise 15.1:** ETF arbitrage (simpler relative value trade)
- **Exercise 15.2:** Put-call parity (options arbitrage with similar cost-of-carry logic)
- **Exercise 15.18:** Static arbitrage checks (calendar spreads test time-value monotonicity)

---

<a id="exercise-15-4"></a>
### Exercise 15.4: NUPBR and Doubling Strategies

**⏱️ Estimated Time:** 30-40 minutes  
**🎯 Difficulty:** ⭐⭐⭐⭐☆ (Advanced)

#### 🎬 Before You Start

**Prerequisites Check:**
- [ ] I understand basic probability (expectations, almost sure convergence) (Ch 6)
- [ ] I know discrete-time arbitrage definitions (§15.1.1)
- [ ] I'm comfortable with sequences and limits (Ch 1)
- [ ] I completed Exercises 15.1-15.3 (arbitrage basics)

**What You'll Learn:**
- Why simple "no arbitrage" is insufficient in continuous time
- Understand NFLVR (No Free Lunch with Vanishing Risk)
- Recognize unbounded profit with bounded risk scenarios
- Connect discrete doubling strategies to continuous-time issues
- Bridge to Delbaen-Schachermayer framework

**Tools You'll Need:**
- Understanding of martingales (Ch 7-8)
- Familiarity with stopping times
- Probability theory foundations

**💡 Intuition**
- No-arbitrage alone is too weak in continuous time; sequences of "almost arbitrages" can sneak through unless we strengthen to NFLVR/NUPBR.

#### 🎯 Learning Objectives
By solving this exercise, you will learn to:
- Understand why simple NA is insufficient for continuous-time markets
- Recognize doubling strategies and their pathologies
- Grasp NFLVR (No Free Lunch with Vanishing Risk) concept
- Connect discrete and continuous-time arbitrage theory
- Appreciate the Delbaen-Schachermayer FTAP framework

---

#### 🗺️ Detailed Solution Map

**Step 1: Understand the doubling strategy** (8 min)
└─ **What we're doing:** Analyze the Martingale betting system
└─ **Key insight:** Guarantees USD 1 profit... if you have infinite capital
└─ **Checkpoint:** Can you see why this "works" in theory?

**Step 2: Compute bounded downside** (5 min)
└─ **What we're doing:** Calculate maximum loss if strategy stops after n bets
└─ **Formula:** Max loss = 2^n - 1
└─ **Checkpoint:** This is finite for any fixed n

**Step 3: Identify the problem** (5 min)
└─ **What we're doing:** Show how to get unbounded profit with bounded risk
└─ **Key:** Take sequence of strategies with vanishing risk
└─ **Checkpoint:** This violates the spirit of no-arbitrage

**Step 4: Define NFLVR** (7 min)
└─ **What we're doing:** State the formal definition
└─ **Condition:** No sequence {V^n} with V^n_0 ≤ 0, risk → 0, profit prob > δ
└─ **Checkpoint:** This rules out doubling-type strategies

**Step 5: Connect to continuous time** (5 min)
└─ **What we're doing:** Explain why NFLVR matters for FTAP
└─ **Insight:** Continuous trading allows "limit" strategies
└─ **Checkpoint:** NFLVR is minimal condition for EMM existence

---

**a) Doubling Strategy Description**

The doubling strategy works as follows:
1. Bet USD 1 on a fair coin flip
2. If you lose, bet USD 2 on the next flip
3. If you lose again, bet USD 4 on the next flip
4. Continue doubling until you win
5. When you win, you recover all previous losses plus USD 1 profit

**Mathematical formulation:**
- Bet sequence: bet `n` has size `2^(n-1)`, i.e. 1, 2, 4, 8, 16, 32, ...
- After `n-1` losses, cumulative loss = `1 + 2 + ... + 2^(n-2) = 2^(n-1) - 1`.
- Winning bet `n` pays `2^(n-1)`, so total profit = `2^(n-1) - (2^(n-1) - 1) = USD 1`.

**b) Bounded Downside, Guaranteed Positive Payoff**

**Bounded downside (per truncation):**
- If you stop after at most n bets, maximum loss = 1 + 2 + 4 + ... + 2^(n-1) = 2^n - 1
- This is finite for any finite n

**Guaranteed positive payoff (per single strategy):**
- If you win on the first bet, profit = USD 1
- If you lose 10 times then win, profit = USD 1
- A single (un-truncated) doubling strategy guarantees USD 1 profit — a *bounded* USD 1 upside, not unbounded

**Why this violates NUPBR but not simple NA:**

**Simple No-Arbitrage (NA):**
- Requires that no strategy can generate positive profit with zero initial cost
- The doubling strategy requires initial capital (the first bet)
- So it doesn't violate simple NA

**No Unbounded Profit with Bounded Risk (NUPBR):**
- NUPBR rules out *sequences* {V^n} of admissible strategies whose terminal wealth `(V^n_T)_{n}` is unbounded in probability while the downside `(V^n_T)^-` stays uniformly bounded (see the formal definition in the NUPBR collapsible below)
- The doubling strategy supplies the raw material for such a sequence: by truncating the doubling scheme at later and later horizons and rescaling, one can build admissible strategies with diverging upside in probability while keeping the downside uniformly controlled
- It is the *sequence* (V^n) — not any single doubling strategy — that violates NUPBR; the precise construction is technical and we defer it to the formal statement below

**c) NFLVR Condition**

**NFLVR (No Free Lunch with Vanishing Risk):**
A market satisfies NFLVR if there exists no sequence of strategies {V^n} such that:
1. V^n_0 ≤ 0 (non-positive initial cost)
2. V^n_T ≥ -ε_n with ε_n → 0 (vanishing risk)
3. P(V^n_T ≥ 1) ≥ δ > 0 (positive probability of profit)

**How NFLVR rules out "almost arbitrages":**
- The doubling strategy violates NFLVR because suitable sequences of truncated doubling strategies have *vanishing risk in probability* (the probability of a loss exceeding any ε > 0 tends to 0) while retaining a positive probability of profit
- NFLVR prevents sequences of strategies that get "closer and closer" to arbitrage

**d) Why NFLVR is Needed for Continuous-Time FTAP**

In continuous time, simple NA is not sufficient because:
1. **Doubling strategies**: Can be implemented in continuous time with vanishing risk
2. **Limiting arguments**: Sequences of discrete strategies can converge to continuous-time arbitrages
3. **Technical complications**: The mathematical framework requires stronger conditions

The Delbaen-Schachermayer theorem shows that NFLVR is the minimal condition needed to guarantee the existence of an equivalent martingale measure in continuous time.

---

#### 📊 Visual Summary

```
Doubling Strategy Tree:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Bet 1 ($1):
         Win (+$1) → STOP, Profit = $1 ✓
        /
  START
        \
         Lose (-$1) → Continue to Bet 2

Bet 2 ($2):
         Win (+$2) → STOP, Total = -$1 + $2 = $1 ✓
        /
  (-$1)
        \
         Lose (-$2) → Total = -$3, Continue to Bet 3

Bet 3 ($4):
         Win (+$4) → STOP, Total = -$3 + $4 = $1 ✓
        /
  (-$3)
        \
         Lose (-$4) → Total = -$7, Continue...

Pattern: Always win $1 eventually (if unlimited capital AND unlimited time)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Measure Hierarchy Diagram (Karatzas–Kardaras 2007):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                    [STRONGEST]
                        │
                     NFLVR
       (No Free Lunch with Vanishing Risk)
                  /          \
                 ▼            ▼
              NUPBR           NA
   (No Unbounded Profit   (No Arbitrage –
     with Bounded Risk)      simple)
                  \          /
                   [WEAKER, each implied by NFLVR]

Karatzas–Kardaras decomposition:  NFLVR  ⟺  NA  +  NUPBR
Continuous-Time FTAP requires NFLVR (not just NA)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Risk-Return Profile:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Doubling Strategy (stop after n bets):

Max Loss = 2^n - 1:
  n=1:  -$1      (bounded)
  n=2:  -$3      (bounded)
  n=3:  -$7      (bounded)
  n=10: -$1,023  (bounded but large)
  n=20: -$1.05M  (bounded but huge)

Profit (if any win): Always +$1

Problem: As n → ∞:
  - Max loss stays finite for each n
  - But can make loss arbitrarily small per unit of capital
  - This creates "free lunch with vanishing risk"
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

#### ✋ Checkpoint: NFLVR Concepts

**Test your understanding:**

1. **Why doesn't simple NA rule out the doubling strategy?**
   <details><summary>Show answer</summary>
   
   Simple NA says: "No strategy with V₀ ≤ 0 and V_T ≥ 0 a.s. with P(V_T > 0) > 0"
   
   The doubling strategy:
   - Requires V₀ = -1 (initial bet)
   - Can lose money (V_T = -(2^n - 1) if all n bets lose)
   - So it doesn't violate simple NA (downside exists)
   
   **But:** By taking a sequence of strategies with increasing n, we can make the risk vanishingly small per unit of capital while preserving profit probability. This is the "free lunch" NFLVR prevents.
   </details>

2. **What makes NFLVR stronger than NA?**
   <details><summary>Show answer</summary>
   
   **NA** prohibits a single strategy with guaranteed profit.
   
   **NFLVR** prohibits sequences of strategies that approach arbitrage:
   - Sequence {V^n} with V^n_0 ≤ 0
   - Risk ε_n → 0 (vanishing)
   - But P(V^n_T ≥ 1) ≥ δ > 0 (persistent profit probability)
   
   **Key difference:** NFLVR catches "limiting arbitrages" that NA misses.
   </details>

3. **Why is NFLVR necessary for continuous-time FTAP?**
   <details><summary>Show answer</summary>
   
   In continuous time:
   - Can construct doubling-like strategies using stopping times
   - Sequences of discrete strategies converge to continuous strategies
   - Need closure under limits → NFLVR ensures this
   
   **Delbaen-Schachermayer (1994):** Proved NFLVR ⟺ ∃ EMM in general semimartingale models. This is the modern version of FTAP for continuous time.
   </details>

---

#### 🔧 Troubleshooting Guide

**If you think doubling "always works":**
- ➜ Reality check: Requires **infinite capital**
- ➜ With finite capital, probability of ruin P(lose n times) = (1/2)^n > 0
- ➜ Expected value: E[Profit] = 0 (fair game)

**If confused about "vanishing risk":**
- ➜ Risk = maximum loss relative to capital
- ➜ **Example:** Risk_n = (2^n - 1) / Capital
- ➜ As Capital → ∞ faster than 2^n, risk → 0
- ➜ **But** profit probability stays bounded away from zero

**If NFLVR definition seems abstract:**
- ➜ Think: "No way to get arbitrarily close to free money"
- ➜ Captures spirit: Arbitrage should not be approximable
- ➜ Mathematical tool: Makes FTAP work in continuous time

---

#### 🔬 For the Curious Expert

<details>
<summary><strong>Delbaen-Schachermayer FTAP (1994)</strong> (Click to expand)</summary>

**The Modern FTAP:**

**Theorem (Delbaen-Schachermayer):**  
Let S be a semimartingale price process. Then:
1. **First FTAP:** NFLVR ⟺ ∃ EMM (equivalent martingale measure)
2. **Second FTAP:** Completeness ⟺ EMM is unique

**Why this matters:**
- Generalizes Harrison-Pliska (1981) to arbitrary semimartingales
- NFLVR is the minimal no-arbitrage condition
- Works for jump-diffusions, Lévy processes, even rough volatility models

**Technical requirements:**
- Locally bounded processes (prevents arbitrage from blowups)
- Filtration satisfies usual conditions
- Admissibility of trading strategies (integrability conditions)

**Connection to earlier work:**
- Kreps (1981): Introduced "no free lunch" concept
- Kreps–Yan (1978/1981): Characterized EMM existence via convex analysis (Kreps–Yan separation theorem)
- Kabanov-Kramkov (1994): Independent similar results

**Practical implications:**
- Any realistic continuous-time model must satisfy NFLVR
- Pricing formulas V = E^ℚ[payoff] require NFLVR
- Incomplete markets: Multiple EMMs, pricing bounds

**Further reading:**
- Delbaen & Schachermayer (1994): "A General Version of the Fundamental Theorem of Asset Pricing"
- Delbaen & Schachermayer (2006): "The Mathematics of Arbitrage" (definitive text)
</details>

<details>
<summary><strong>NUPBR: No Unbounded Profit with Bounded Risk</strong> (Click to expand)</summary>

**Weaker companion condition (NFLVR = NA + NUPBR):**

**NUPBR:** No strategy can generate:
- Unbounded profit: sup_n E[V^n_T] → ∞
- With bounded risk: E[(V^n_T)^-] ≤ C for all n

**Relationship (Karatzas–Kardaras 2007):**
```
        NFLVR ⟺ NA  +  NUPBR
       (strongest)
            /        \
           ▼          ▼
        NUPBR        NA
```
Both NUPBR and NA are *strictly weaker* than NFLVR; jointly they are equivalent to NFLVR.

**When can NUPBR fail?**
- Models with **bubbles** where the deflated price has a free-lunch-with-vanishing-risk sequence (Loewenstein–Willard 2000, Jarrow–Protter–Shimbo 2007).
- Note: Strict local martingales (e.g. CEV with β < 1 under a candidate pricing measure) violate the *true-martingale* property and can prevent the existence of an EMM, but NUPBR by itself is a *deflator* condition that may still hold even in some strict-local-martingale models — they are subtly different.

**Financial interpretation:**
- NUPBR ensures prices are "reasonable"
- Prevents assets from having arbitrarily large growth with bounded downside
- Related to "no dominance" principle in utility theory

**Modern applications:**
- Jarrow-Protter-Shimbo (2007): Bubble models in asset pricing
- Karatzas-Kardaras (2007): "The Numéraire Portfolio in Semimartingale Financial Models" — establishes `NFLVR = NA + NUPBR`
- Ruf (2013): Hedging under arbitrage / numéraire portfolio
</details>

---

**📚 Further Reading:**
- **Delbaen & Schachermayer (1994):** "A General Version of the Fundamental Theorem of Asset Pricing" (original NFLVR paper)
- **Harrison & Kreps (1979):** "Martingales and Arbitrage in Multiperiod Securities Markets" (foundational)
- **Kabanov & Kramkov (1994):** "No-Arbitrage and Equivalent Martingale Measures"

**🔗 Related Exercises:**
- **Exercise 15.5-15.8:** Discrete-time pricing (simpler, no NFLVR issues)
- **Exercise 15.11:** First FTAP (NA ⟺ ∃EMM, illustrated in the incomplete case)
- **Ch 14:** Girsanov Theorem (tool for constructing EMMs)

---

## Section 15.2: Discrete-Time Pricing—Arrow-Debreu, SDF, Linear Operator

<a id="exercise-15-5"></a>
### Exercise 15.5: Complete 3-State Market—Arrow-Debreu Pricing

**⏱️ Estimated Time:** 35-45 minutes  
**🎯 Difficulty:** ⭐⭐⭐☆☆ (Intermediate)

#### 🎬 Before You Start

**Prerequisites Check:**
- [ ] I can solve systems of linear equations (Ch 1)
- [ ] I understand discrete probability (states and probabilities) (Ch 6)
- [ ] I know what arbitrage means (§15.1.1)
- [ ] I completed Exercises 15.1-15.3

**What You'll Learn:**
- Understand Arrow-Debreu state prices (φ)
- Solve for state prices from traded asset prices
- Price any derivative using state prices
- Verify market completeness conditions
- Connect state prices to risk-neutral probabilities

**Tools You'll Need:**
- Linear algebra (3×3 systems)
- Calculator for arithmetic
- Understanding of contingent claims

**💡 Intuition**
- State prices are today's prices for USD 1 in each state; with as many independent assets as states, you can solve prices uniquely and replicate anything.

#### 🎯 Learning Objectives
By solving this exercise, you will learn to:
- Compute state prices from asset prices (Arrow-Debreu framework)
- Verify market completeness (# assets = # states)
- Price derivatives using φ·X formula
- Understand why φ > 0 ensures no arbitrage
- Connect to risk-neutral probabilities ℚ

---

#### 🗺️ Detailed Solution Map

**Step 1: Set up the payoff matrix** (5 min)
└─ **What we're doing:** Write asset payoffs in each state
└─ **Matrix form:** [Bond, Stock, Call] × [R, N, B] states
└─ **Checkpoint:** Do you have 3 assets × 3 states?

**Step 2: Write pricing equations** (5 min)
└─ **What we're doing:** Each asset price = φ·(payoff vector)
└─ **Three equations, three unknowns:** Solvable system
└─ **Checkpoint:** Can you write Φ^T · p = prices?

**Step 3: Solve for φ_B from call** (3 min)
└─ **What we're doing:** Call only pays in Boom → directly gives φ_B
└─ **Simplification:** 30φ_B = 8.00 → φ_B = 0.2667
└─ **Checkpoint:** This is the easiest state price

**Step 4: Use bond to relate φ_R + φ_N** (4 min)
└─ **What we're doing:** Bond pays equally in all states
└─ **Equation:** 1.05(φ_R + φ_N + φ_B) = 1.00
└─ **Checkpoint:** Should get φ_R + φ_N ≈ 0.686

**Step 5: Use stock to solve for φ_R and φ_N** (8 min)
└─ **What we're doing:** Stock payoffs different in each state
└─ **System:** Two equations, two unknowns
└─ **Checkpoint:** Both φ > 0? (ensures no arbitrage)

**Step 6: Verify and price derivatives** (10 min)
└─ **What we're doing:** Check solutions, price put, price digital
└─ **Verification:** All asset prices match
└─ **Checkpoint:** Put-call parity holds?

---

**Given:**
- States: Recession (R), Normal (N), Boom (B)
- Bond: pays 1.05 in all states, costs 1.00
- Stock: pays (80, 100, 140) in (R, N, B), costs 100
- Call (K=110): pays (0, 0, 30), costs 8.00

**a) Setting Up the System**

We need to solve for state prices (φ_R, φ_N, φ_B) such that:

**Bond equation:**
1.05φ_R + 1.05φ_N + 1.05φ_B = 1.00

**Stock equation:**
80φ_R + 100φ_N + 140φ_B = 100

**Call equation:**
0φ_R + 0φ_N + 30φ_B = 8.00

**b) Solving the 3×3 System**

From the call equation:
30φ_B = 8.00
φ_B = 8.00/30 = 0.2667

From the bond equation:
1.05(φ_R + φ_N + φ_B) = 1.00
φ_R + φ_N + φ_B = 1.00/1.05 = 0.9524
φ_R + φ_N = 0.9524 - 0.2667 = 0.6857

From the stock equation:
80φ_R + 100φ_N + 140(0.2667) = 100
80φ_R + 100φ_N = 100 - 140(0.2667) = 100 - 37.33 = 62.67

We have:
- φ_R + φ_N = 0.6857
- 80φ_R + 100φ_N = 62.67

Solving:
- From first equation: φ_N = 0.6857 - φ_R
- Substituting: 80φ_R + 100(0.6857 - φ_R) = 62.67
- 80φ_R + 68.57 - 100φ_R = 62.67
- -20φ_R = 62.67 - 68.57 = -5.90
- φ_R = 5.90/20 = 0.295

Therefore:
- φ_N = 0.6857 - 0.295 = 0.3907
- φ_B = 0.2667

**Final state prices:**
- φ_R ≈ 0.295
- φ_N ≈ 0.391
- φ_B ≈ 0.267

**c) Verification**

**Bond pricing:**
1.05(0.295 + 0.391 + 0.267) = 1.05(0.953) = 1.000 ✓

**Stock pricing:**
80(0.295) + 100(0.391) + 140(0.267) = 23.6 + 39.1 + 37.38 = 100.08 ≈ 100 ✓

**Call pricing:**
0(0.295) + 0(0.391) + 30(0.267) = 8.01 ≈ 8.00 ✓

**All φ > 0:** ✓ (no arbitrage condition satisfied)

**d) Pricing a Put with K=110**

**Put payoffs:** (30, 10, 0) in (R, N, B)

**Put price:**
P = 30(0.295) + 10(0.391) + 0(0.267) = 8.85 + 3.91 + 0 = 12.76

**Put-call parity check:**
C - P = S - K e^(-rT)
8.00 - 12.76 = 100 - 110 e^(-rT)
-4.76 = 100 - 110 e^(-rT)

From bond: 1.05 = e^(rT), so e^(-rT) = 1/1.05 = 0.9524
-4.76 = 100 - 110(0.9524) = 100 - 104.76 = -4.76 ✓

**e) Pricing a Digital**

**Digital payoffs:** (0, 0, 10) in (R, N, B)

**Digital price:**
D = 0(0.295) + 0(0.391) + 10(0.267) = 2.67

**Linearity verification:**
Let X = (10, 5, 15) and Y = (5, 10, 5)

**Pricing X:**
Π(X) = 10(0.295) + 5(0.391) + 15(0.267) = 2.95 + 1.96 + 4.01 = 8.92

**Pricing Y:**
Π(Y) = 5(0.295) + 10(0.391) + 5(0.267) = 1.48 + 3.91 + 1.34 = 6.73

**Pricing X+Y:**
X+Y = (15, 15, 20)
Π(X+Y) = 15(0.295) + 15(0.391) + 20(0.267) = 4.43 + 5.87 + 5.34 = 15.64

**Verification:**
Π(X) + Π(Y) = 8.92 + 6.73 = 15.65 ≈ 15.64 ✓ (the 0.01 gap is rounding of Π(X), Π(Y) to two decimals)

**💡 Answer:** φ_R ≈ 0.295, φ_N ≈ 0.391, φ_B ≈ 0.267; Put ≈ USD 12.76; Digital = USD 2.67

---

#### 📊 Visual Summary

```
State Space Diagram (3 States, fanning out from t=0):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                              ● ω₁: Recession (R)
                            ╱   Stock: $80
                          ╱     φ_R = 0.295
                        ╱
Today ●───────────────►────────● ω₂: Normal (N)
(t=0)                   ╲       Stock: $100
                          ╲     φ_N = 0.391
                            ╲
                              ● ω₃: Boom (B)
                                Stock: $140
                                φ_B = 0.267
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Payoff Matrix:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Asset     │  Recession  │  Normal  │  Boom   │ Price
──────────┼─────────────┼──────────┼─────────┼───────
Bond      │    1.05     │   1.05   │  1.05   │ $1.00
Stock     │     80      │   100    │  140    │ $100
Call K=110│      0      │    0     │   30    │ $8.00
──────────┼─────────────┼──────────┼─────────┼───────
State φ   │   0.295     │  0.391   │  0.267  │ Σ=0.953
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Completeness Check:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# States:        3 (R, N, B)
# Assets:        3 (Bond, Stock, Call)
Rank(Payoff):    3 (linearly independent)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Conclusion: Market is COMPLETE ✓
           Can replicate any payoff!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

#### ✋ Checkpoint: Arrow-Debreu Fundamentals

**Test your understanding:**

1. **Why must all φ > 0 for no arbitrage?**
   <details><summary>Show answer</summary>
   
   If φ_i ≤ 0 for some state i:
   - Buy Arrow security paying USD 1 in state i
   - Price = φ_i ≤ 0 (receive money or free)
   - Payoff ≥ 0 in all states, = 1 in state i
   - **This is arbitrage!**
   
   Therefore: **φ > 0** (strictly positive) is necessary for no arbitrage.
   </details>

2. **Why can we price any derivative using φ?**
   <details><summary>Show answer</summary>
   
   **Market completeness:**
   - 3 states, 3 linearly independent assets
   - Any payoff X = (X_R, X_N, X_B) can be replicated
   - **Price formula:** V = φ_R·X_R + φ_N·X_N + φ_B·X_B
   
   **No arbitrage → unique price:** If two portfolios have same payoff, they must have same price.
   </details>

3. **How do you verify the solution?**
   <details><summary>Show answer</summary>
   
   **Three checks:**
   1. **Asset prices match:** Plug φ back into original equations
   2. **All φ > 0:** Ensures no arbitrage
   3. **Put-call parity:** Independent verification of consistency
   
   In our solution: All three checks pass ✓
   </details>

---

#### 🔧 Troubleshooting Guide

**If you get negative φ:**
- ➜ Check arithmetic: Sign errors in solving equations?
- ➜ Check setup: Asset prices consistent with payoffs?
- ➜ If truly negative: **Arbitrage exists** in the market!

**If system is unsolvable:**
- ➜ **Underdetermined** (fewer assets than states): Market incomplete
- ➜ **Overdetermined** (more constraints): Prices may be inconsistent (arbitrage)
- ➜ Check: Are asset payoffs linearly independent?

**If put-call parity fails:**
- ➜ Recheck φ calculations
- ➜ Verify e^(-rT) = 1/1.05 from bond
- ➜ Small numerical errors (<0.01) are acceptable

---

#### 🔬 For the Curious Expert

<details>
<summary><strong>Arrow-Debreu Theory & Complete Markets</strong> (Click to expand)</summary>

**Historical Context:**

**Arrow (1953)** and **Debreu (1959)** received Nobel Prizes for general equilibrium theory, which provides the foundation for modern financial economics.

**Key innovation:** If markets are complete (# securities = # states), competitive equilibrium achieves Pareto efficiency—no one can be made better off without making someone else worse off.

**Connection to Welfare Theorems:**

**First Welfare Theorem:**
```
Complete markets + No externalities → Pareto efficient allocation
```

**Proof sketch:**
- Agents trade until marginal rates of substitution equalize
- State prices reflect social marginal utility
- No unexploited gains from trade remain

**Second Welfare Theorem:**
```
Any Pareto optimum can be achieved via competitive equilibrium + transfers
```

**Financial implication:** Efficient risk-sharing requires complete markets.

**State Prices vs Arrow Securities:**

**Arrow security for state ω:**
```
Payoff = 𝟙_ω = {1 if state ω occurs, 0 otherwise}
```

**State price φ_ω:** Current price of Arrow security for state ω

**Key property:** Any payoff X can be replicated:
```
X = Σ_ω X_ω · 𝟙_ω  (decomposition)
Price = Σ_ω X_ω · φ_ω  (linear pricing)
```

**Spanning vs Completeness:**

**Definition:** Market is complete if span(assets) = all possible payoffs

**In our example:**
- 3 states (R, N, B)
- 3 assets (Bond, Stock, Call)
- Payoff matrix has rank 3 → span = ℝ³ → Complete ✓

**Practical construction of Arrow securities:**

Since Arrow securities aren't directly traded, we synthesize them:

**Example: Create Arrow security for Boom state**
```
Need: (0, 0, 1) payoff
Have: Bond (1.05, 1.05, 1.05), Stock (80, 100, 140), Call (0, 0, 30)

Solution: Solve for portfolio weights (α, β, γ):
  α(1.05) + β(80) + γ(0) = 0    (Recession)
  α(1.05) + β(100) + γ(0) = 0   (Normal)
  α(1.05) + β(140) + γ(30) = 1  (Boom)

Result: α ≈ 0, β ≈ 0, γ = 1/30
Cost: γ · 8.00 = 0.267 = φ_B ✓
```

**Incomplete Markets:**

When # assets < # states:
- **Cannot span all payoffs**
- **State prices not unique** (infinitely many solutions)
- **Pricing bounds** instead of exact prices
- **Example:** Exercise 15.11 (2 assets, 3 states)

**Breeden-Litzenberger Formula:**

In continuous strikes, state prices from option prices:
```
φ(K) = e^{rT} · ∂²C/∂K²
```

where C(K) = call price at strike K.

**Interpretation:** Risk-neutral density = second derivative of call price surface

**Application:** Extract state prices from SPX option chain

**State-Price Density:**

For continuous states S ∈ [0, ∞):
```
φ(s) ds = price of $1 if S_T ∈ [s, s+ds]
```

**Properties:**
- φ(s) ≥ 0 (no arbitrage)
- ∫ φ(s) ds = e^{-rT} (bond pricing)
- ∫ max(s-K, 0)φ(s)ds = e^{-rT}·C(K) (call pricing)

**Connection to Risk-Neutral Density:**
```
φ(s) = e^{-rT} · q(s)
where q(s) = ℚ-density of S_T
```

**Extracting q from Market Prices:**

**Method 1: Breeden-Litzenberger**
```
q(K) = e^{rT} · ∂²C/∂K²
```

**Method 2: Butterfly spreads**
```
q(K) ≈ e^{rT} · [C(K-Δ) - 2C(K) + C(K+Δ)] / Δ²
```

**Method 3: Implied volatility surface**
- Fit smooth function σ_impl(K, T)
- Invert Black-Scholes to get q(K)

**Numerical Stability:**

**Challenge:** Second derivatives amplify noise in option prices

**Solutions:**
1. **Smoothing:** Fit parametric model (polynomial, spline) to C(K)
2. **Regularization:** Penalize wild oscillations in q(K)
3. **No-arbitrage constraints:** Ensure C is convex, decreasing in K

**Practical Implementation:**

**Given:** Option chain with strikes K₁, ..., K_n and prices C₁, ..., C_n

**Step 1: Check no-arbitrage**
```
C_{i+1} - C_i ≤ 0  (decreasing)
C_i - 2C_{i+1} + C_{i+2} ≥ 0  (convex)
```

**Step 2: Fit smooth curve**
```
C(K) = Σ_j a_j · B_j(K)  (cubic splines)
subject to: no-arbitrage constraints
```

**Step 3: Differentiate**
```
q(K) = e^{rT} · B''(K)
```

**Connections to Asset Pricing:**

**Euler equation:**
```
p_i = 𝔼[M · X_i]
where M = marginal utility / discount factor
```

**Connection:** State prices φ_ω = 𝔼[M | state ω] · ℙ(state ω)

**Consumption-based model:**
```
φ_ω = β · u'(C_ω) / u'(C_0) · ℙ(state ω)
```

where β = time discount, u = utility function, C = consumption

**Research Applications:**

**1. Equity premium puzzle (Mehra-Prescott 1985):**
- Historical: r_equity - r_bond ≈ 6%
- Implied state prices suggest unrealistically high risk aversion
- Resolution: Habit formation, rare disasters, long-run risks

**2. Option pricing puzzles:**
- Volatility smile: Implied state prices deviate from lognormal
- Put skew: Deep OTM puts expensive → fat left tail
- Interpretation: Market fears crashes more than lognormal predicts

**3. Disaster risk (Barro 2006):**
- Rare but severe economic disasters (Great Depression, wars)
- Low-probability states get high state prices
- Resolves equity premium puzzle

**Connections to Later Material:**
- **Ch 14 (Girsanov):** State prices determine measure change
- **Ch 17 (Numerical methods):** Discretize state space, solve for φ
- **Ch 18 (American options):** Snell envelope uses state prices
- **Ch 21 (Stoch vol):** Extended state space (S, v) needs 2D φ

**Reading List:**
- **Arrow (1953):** "The Role of Securities in the Optimal Allocation of Risk-Bearing"
- **Debreu (1959):** "Theory of Value" (foundational text)
- **Breeden & Litzenberger (1978):** "Prices of State-Contingent Claims Implicit in Option Prices"
- **Cochrane (2005):** "Asset Pricing" (Ch 4: State prices and SDFs)
- **Duffie (2001):** "Dynamic Asset Pricing Theory" (Ch 1: Complete markets)

</details>

---

**🔗 Related Exercises:**
- **Exercise 15.6:** SDF and risk-neutral measure (alternative representations of φ)
- **Exercise 15.7:** Linear pricing operator (formalized pricing with φ)
- **Exercise 15.11:** First FTAP (connects state prices to EMM existence)

---

<a id="exercise-15-6"></a>
### Exercise 15.6: SDF, Risk-Neutral Measure, and Equivalence

**⏱️ Estimated Time:** 30-40 minutes  
**🎯 Difficulty:** ⭐⭐⭐⭐☆ (Advanced)

#### 🎬 Before You Start

**Prerequisites Check:**
- [ ] I completed Exercise 15.5 (understand state prices φ)
- [ ] I know what a probability measure is (Ch 6)
- [ ] I understand expectations and marginal utility (Ch 6, basic economics)
- [ ] I'm comfortable with Radon-Nikodym derivatives (§14.3)

**What You'll Learn:**
- Compute Stochastic Discount Factor (SDF) M = φ/ℙ
- Convert state prices φ to risk-neutral measure ℚ
- Price using three equivalent methods: φ, ℚ, SDF
- Understand measure equivalence (φ ~ ℚ)
- Connect to asset pricing theory (CAPM, C-CAPM)

**Tools You'll Need:**
- State prices from Exercise 15.5
- Calculator for ratio computations
- Understanding of probability normalization
- (Optional) Spreadsheet for verification

**💡 Intuition**
- SDF scales physical probabilities into state prices; normalizing state prices yields ℚ. Pricing is equivalent via φ, ℚ, or SDF.

#### 🎯 Learning Objectives
By solving this exercise, you will learn to:
- Understand the stochastic discount factor and its economic meaning
- Convert between state prices and risk-neutral probabilities
- Price derivatives using multiple equivalent methods
- Appreciate the connection between pricing measures
- Recognize why M(Recession) > M(Boom) reflects risk aversion

---

#### 🗺️ Detailed Solution Map

**Step 1: Compute SDF in each state** (8 min)
└─ **What we're doing:** Divide state prices by physical probabilities
└─ **Formula:** M(ω) = φ(ω) / ℙ(ω)
└─ **Checkpoint:** M should be higher in bad states (risk aversion!)

**Step 2: Interpret SDF economically** (5 min)
└─ **What we're doing:** Explain why M_R > M_B
└─ **Key insight:** Marginal utility higher in recession
└─ **Checkpoint:** This reflects risk premium

**Step 3: Convert to risk-neutral probabilities** (8 min)
└─ **What we're doing:** Normalize state prices to sum to 1
└─ **Formula:** ℚ(ω) = φ(ω) / Σφ
└─ **Checkpoint:** Verify Σℚ = 1 and all ℚ > 0

**Step 4: Price call with state prices** (4 min)
└─ **What we're doing:** V₀ = Σφᵢ·Xᵢ
└─ **Watch out for:** Direct multiplication, no discounting needed
└─ **Checkpoint:** Should get USD 8.00-USD 8.01

**Step 5: Price call with risk-neutral measure** (5 min)
└─ **What we're doing:** V₀ = e^(-rT)·𝔼^ℚ[X]
└─ **Watch out for:** Must discount by e^(-rT)
└─ **Checkpoint:** Should match state price result

**Step 6: Price call with SDF** (5 min)
└─ **What we're doing:** V₀ = 𝔼^ℙ[M·X]
└─ **Watch out for:** Use physical probabilities, not ℚ
└─ **Checkpoint:** All three methods must agree!

**Step 7: Verify equivalence** (3 min)
└─ **What we're doing:** Confirm all three prices match
└─ **Economic interpretation:** Different computational approaches, same economics
└─ **Checkpoint:** Understand why they're equivalent

---

#### The Setup

**Given:**
- State prices from Exercise 15.5: φ_R ≈ 0.295, φ_N ≈ 0.391, φ_B ≈ 0.267
- Physical probabilities: ℙ(R) = 0.25, ℙ(N) = 0.35, ℙ(B) = 0.40

**💡 Think First:** How do state prices relate to physical probabilities? What does their ratio tell us about risk preferences?

---

#### Part (a): Stochastic Discount Factor

**💡 What is a Stochastic Discount Factor?**

Think of it as "how much is USD 1 in state ω worth today?"

It's the ratio of state price to physical probability.

**Intuition:**
- State price φ(ω): Price today for USD 1 in state ω
- Physical probability ℙ(ω): How likely is state ω?
- SDF = φ(ω) / ℙ(ω): Discount factor that varies by state

**Why do we care?**
- M_R > 𝔼[M] (here M_R ≈ 1.18 vs 𝔼[M] ≈ 0.95) means: "Recession dollars are worth MORE than average" (risk aversion!)
- M_B < 𝔼[M] (here M_B ≈ 0.67 vs 𝔼[M] ≈ 0.95) means: "Boom dollars are worth LESS than average" (diminishing utility!)

**Now the Math:**

**Formula:** M(ω) = φ(ω) / ℙ(ω)

**Calculations:**
- M_R = 0.295 / 0.25 = **1.18** ✓ (recession is "expensive")
- M_N = 0.391 / 0.35 = **1.117** ✓ (normal is slightly expensive)
- M_B = 0.267 / 0.40 = **0.6675** ✓ (boom is "cheap")

**b) Economic Interpretation of M(R) > M(B)**

The stochastic discount factor represents marginal utility. M(R) > M_B means:
- **Recession states are valued more highly** (higher marginal utility)
- Investors are **risk-averse** - they value consumption more in bad states
- This reflects the **equity risk premium** - investors demand compensation for bearing market risk
- In good times (boom), marginal utility is lower, so M_B < M_R

**c) Risk-Neutral Probabilities**

**Formula:** ℚ(ω) ∝ φ(ω), normalized so ∑ℚ(ω) = 1. Concretely, `φ_ω = e^(-rT) · ℚ(ω)`, so summing the state prices gives `Σφ_ω = e^(-rT) ` (which equals `1/(1+r)` in the one-period gross-return convention). Dividing each `φ_ω` by `Σφ` therefore recovers `ℚ(ω)`.

**Unnormalized probabilities:**
- ℚ_R ∝ 0.295
- ℚ_N ∝ 0.391  
- ℚ_B ∝ 0.267

**Normalization factor:**
Sum = 0.295 + 0.391 + 0.267 = 0.953 = e^(-rT) (with r ≈ ln(1.05) ≈ 0.0488 → e^(-r) ≈ 0.9524, matches up to rounding)

**Normalized probabilities:**
- ℚ_R = 0.295 / 0.953 = 0.309
- ℚ_N = 0.391 / 0.953 = 0.410
- ℚ_B = 0.267 / 0.953 = 0.280

**Verification:** 0.309 + 0.410 + 0.280 = 0.999 ≈ 1 ✓

**Equivalence check:**
- All ℚ(ω) > 0 ✓
- ℚ and ℙ have same support ✓
- Therefore ℚ ~ ℙ (equivalent measures)

**d) Pricing the Call Two Ways**

**Call payoffs:** (0, 0, 30) in (R, N, B)

**Method (i): State prices**
V₀ = ∑φᵢXᵢ = 0(0.295) + 0(0.391) + 30(0.267) = 8.01

**Method (ii): Risk-neutral pricing**
V₀ = e^(-rT)∑ℚᵢXᵢ = e^(-rT)[0(0.309) + 0(0.410) + 30(0.280)]
V₀ = e^(-rT)(8.40)

From bond: 1.05 = e^(rT), so e^(-rT) = 1/1.05 = 0.9524
V₀ = 0.9524 × 8.40 = 8.00

**Both methods give the same result (to rounding):** USD 8.00–8.01 ✓ (state-price method gives 8.01, risk-neutral 8.00; the 0.01 discrepancy is rounding of `φ` to three decimals)

**e) SDF Pricing Formula**

**Formula:** V₀ = 𝔼^ℙ[M·X_T]

**Calculation:**
V₀ = 0.25(1.18)(0) + 0.35(1.117)(0) + 0.40(0.6675)(30)
V₀ = 0 + 0 + 8.01 = 8.01

**This matches the other methods:** USD 8.01 ≈ USD 8.00 ✓

**💡 Answer:** M_R ≈ 1.18, M_N ≈ 1.117, M_B ≈ 0.6675; ℚ ≈ (0.309, 0.410, 0.280); Call ≈ USD 8.00 by all three methods (state prices and SDF give 8.01, risk-neutral gives 8.00 — the 0.01 gap is rounding of the state prices to three decimals)

---

#### 📊 Visual Summary

```
Three Pricing Methods:
State    │  φ     │  ℙ    │  M=φ/ℙ │  ℚ=φ/Σφ
─────────┼────────┼───────┼────────┼─────────
Recession│  0.295 │  0.25 │ 1.1800 │  0.309
Normal   │  0.391 │  0.35 │ 1.1170 │  0.410
Boom     │  0.267 │  0.40 │ 0.6675 │  0.280

Call (0,0,30): All three give ~$8.00 ✓
• Method 1: Σφᵢ·Xᵢ = 8.01
• Method 2: e^(-r)Σℚᵢ·Xᵢ = 8.00
• Method 3: Σℙᵢ·Mᵢ·Xᵢ = 8.01
```

---

#### ✋ Checkpoint

**Why M_R > 1 but M_B < 1?**
<details><summary>Answer</summary>
M_R = 1.18: High marginal utility in recession (risk aversion).  
M_B = 0.6675: Low marginal utility in boom. Creates equity risk premium.
</details>

**φ ↔ ℚ conversion?**
<details><summary>Answer</summary>
φ → ℚ: Normalize φ by Σφ. ℚ → φ: Multiply ℚ by e^(-rT).
</details>

**Why three methods agree?**
<details><summary>Answer</summary>
φᵢ = ℚᵢ·e^(-rT) = ℙᵢ·Mᵢ. Different representations, same economics.
</details>

---

#### 🔧 Troubleshooting

**Negative SDF?** Check φ/ℙ calculation. If correct, arbitrage exists.  
**ℚ doesn't sum to 1?** Recheck normalization: ℚ(ω) = φ(ω)/Σφ.  
**Methods disagree?** Verify e^(-rT) = 0.9524; use ℙ for SDF, not ℚ.  
**ℙ vs ℚ?** ℙ for forecasting, ℚ for pricing (never mix!).

---

#### 🔬 For the Curious Expert

<details>
<summary><strong>Consumption-Based Pricing & CAPM</strong></summary>

**SDF from marginal utility:** M = β·(u'(C_{t+1})/u'(C_t)). For CRRA: M = β·(C_{t+1}/C_t)^(-γ).

**Connection to CAPM:** 𝔼[R_i] = r_f + β_i·(𝔼[R_m] - r_f) where β_i = Cov(R_i, M)/Var(M).

**Hansen-Jagannathan bound:** Std(M)/𝔼[M] ≥ max Sharpe ratio. Our example: Std(M)/𝔼[M] = 0.234/0.953 ≈ 0.246 ≥ stock Sharpe (0.11 − 0.05)/0.249 ≈ 0.241 ✓

**Further reading:** Cochrane (2005), Hansen & Singleton (1983).
</details>

---

**🧪 Try It:**
- Recompute with different physical probabilities: ℙ = (0.30, 0.35, 0.35). How do SDF and ℚ change?
  <details><summary>Show calculation</summary>
  
  **New SDF:**
  - M_R = 0.295/0.30 = 0.983
  - M_N = 0.391/0.35 = 1.117 (unchanged)
  - M_B = 0.267/0.35 = 0.763
  
  **New ℚ (same as before):**
  - ℚ doesn't depend on ℙ, only on φ!
  - ℚ_R = 0.309, ℚ_N = 0.410, ℚ_B = 0.280
  
  **Key lesson:** Changing ℙ changes M but not ℚ or prices!
  </details>

- Verify put-call parity using all three methods (φ, ℚ, M).

**📚 Further Reading:**
- **Cochrane (2005):** "Asset Pricing" (Chapters 1-4 on SDF framework)
- **Hansen & Singleton (1983):** "Stochastic Consumption, Risk Aversion, and the Temporal Behavior of Asset Returns"
- **Hansen & Jagannathan (1991):** "Implications of Security Market Data for Models of Dynamic Economies"

**🔗 Related Exercises:**
- **Exercise 15.5:** Arrow-Debreu state prices (foundation for SDF)
- **Exercise 15.7:** Linear pricing operator (alternative formalization)
- **Exercise 15.12:** Black-Scholes risk-neutral pricing (continuous-time ℚ)

---

<a id="exercise-15-7"></a>
### Exercise 15.7: Linear Pricing Operator Properties

**⏱️ Estimated Time:** 25-35 minutes  
**🎯 Difficulty:** ⭐⭐⭐☆☆ (Intermediate)

#### 🎬 Before You Start

**Prerequisites Check:**
- [ ] I completed Exercise 15.5 (understand state prices φ)
- [ ] I know basic linear algebra (vector spaces, linearity)
- [ ] I'm comfortable with inequalities and component-wise operations
- [ ] I understand the concept of a mathematical operator

**What You'll Learn:**
- Verify linearity properties (additivity, homogeneity)
- Understand positivity and its connection to no-arbitrage
- Recognize monotonicity in pricing
- Connect Law of One Price to operator properties
- Appreciate functional analysis perspective on pricing

**Tools You'll Need:**
- State prices from Exercise 15.5
- Calculator for verification
- Understanding of vector operations

**💡 Intuition**
- Linear pricing means additivity and homogeneity; positivity and monotonicity encode no-arbitrage in the operator itself.

#### 🎯 Learning Objectives
By solving this exercise, you will learn to:
- Understand why pricing must be a linear operator
- Verify the five fundamental properties of no-arbitrage pricing
- Connect operator properties to economic principles
- Recognize when arbitrage exists via operator violations

---

#### 🗺️ Detailed Solution Map

**Step 1: Verify additivity** (6 min)
└─ **What we're doing:** Π(X+Y) = Π(X) + Π(Y)
└─ **Formula:** Compute Π(X), Π(Y), Π(X+Y) separately
└─ **Checkpoint:** Should be equal (within rounding)

**Step 2: Verify homogeneity** (5 min)
└─ **What we're doing:** Π(aX) = a·Π(X) for scalar a
└─ **Formula:** Compare Π(2X) with 2·Π(X)
└─ **Checkpoint:** Scaling preserves pricing

**Step 3: Check positivity** (5 min)
└─ **What we're doing:** X ≥ 0, X ≠ 0 → Π(X) > 0
└─ **Economic meaning:** Can't get something for nothing
└─ **Checkpoint:** All φ > 0 ensures this

**Step 4: Law of One Price** (6 min)
└─ **What we're doing:** X = Y → Π(X) = Π(Y)
└─ **Economic meaning:** Identical payoffs must have identical prices
└─ **Checkpoint:** Understand arbitrage if violated

**Step 5: Monotonicity** (6 min)
└─ **What we're doing:** X ≥ Y → Π(X) ≥ Π(Y)
└─ **Formula:** Use φ > 0 to prove inequality
└─ **Checkpoint:** More payoff = higher price

**Step 6: Synthesize properties** (5 min)
└─ **What we're doing:** Connect all five properties
└─ **Key insight:** These encode no-arbitrage as operator axioms
└─ **Checkpoint:** Could you recognize arbitrage from operator violations?

---

**Given:**
- State prices: φ_R ≈ 0.295, φ_N ≈ 0.391, φ_B ≈ 0.267
- Pricing operator: Π(X) = φ_R X_R + φ_N X_N + φ_B X_B

**a) Linearity**

**Given:** X = (10, 5, 15), Y = (5, 10, 5)

**Pricing X:**
Π(X) = 0.295(10) + 0.391(5) + 0.267(15) = 2.95 + 1.96 + 4.01 = 8.92

**Pricing Y:**
Π(Y) = 0.295(5) + 0.391(10) + 0.267(5) = 1.48 + 3.91 + 1.34 = 6.73

**Pricing X+Y:**
X+Y = (15, 15, 20)
Π(X+Y) = 0.295(15) + 0.391(15) + 0.267(20) = 4.43 + 5.87 + 5.34 = 15.64

**Verification:**
Π(X) + Π(Y) = 8.92 + 6.73 = 15.65 ≈ 15.64 ✓ (the 0.01 gap is rounding of Π(X), Π(Y) to two decimals)

**b) Homogeneity**

**Pricing 2X:**
2X = (20, 10, 30)
Π(2X) = 0.295(20) + 0.391(10) + 0.267(30) = 5.90 + 3.91 + 8.01 = 17.82

**Verification:**
2Π(X) = 2(8.92) = 17.84 ≈ 17.82 ✓

**c) Positivity**

**Given:** Z = (0, 0, 10)

**Pricing Z:**
Π(Z) = 0.295(0) + 0.391(0) + 0.267(10) = 0 + 0 + 2.67 = 2.67

**Since Z ≥ 0 and Z ≠ 0, and Π(Z) = 2.67 > 0, positivity is satisfied.** ✓

**d) Law of One Price**

**If X = Y (identical payoffs), then:**
Π(X) = φ_R X_R + φ_N X_N + φ_B X_B
Π(Y) = φ_R Y_R + φ_N Y_N + φ_B Y_B

**Since X = Y componentwise:**
Π(X) = φ_R X_R + φ_N X_N + φ_B X_B = φ_R Y_R + φ_N Y_N + φ_B Y_B = Π(Y)

**If Π(X) ≠ Π(Y) for identical payoffs:**
This would create an arbitrage opportunity:
- If Π(X) > Π(Y), buy Y and sell X for profit Π(X) - Π(Y)
- If Π(X) < Π(Y), buy X and sell Y for profit Π(Y) - Π(X)

**e) Monotonicity**

**If X ≥ Y componentwise, then X_i ≥ Y_i for all i.**

**Proof:**
Π(X) = φ_R X_R + φ_N X_N + φ_B X_B
Π(Y) = φ_R Y_R + φ_N Y_N + φ_B Y_B

**Since φ_i > 0 and X_i ≥ Y_i:**
φ_i X_i ≥ φ_i Y_i for all i

**Therefore:**
Π(X) = ∑φ_i X_i ≥ ∑φ_i Y_i = Π(Y)

**💡 Answer:** Π(X) ≈ 8.92, Π(Y) ≈ 6.73, Π(X+Y) ≈ 15.64; Π(Z) = 2.67 > 0

---

#### 📊 Visual Summary

```
Five Properties: Π(X) = Σφᵢ·Xᵢ
Property     │  Formula           │  Meaning
─────────────┼────────────────────┼──────────────────
Additivity   │  Π(X+Y)=Π(X)+Π(Y) │  Portfolio decomp
Homogeneity  │  Π(aX)=a·Π(X)     │  Scaling preserves
Positivity   │  X≥0,X≠0→Π(X)>0   │  No free lunch
Law of Price │  X=Y→Π(X)=Π(Y)    │  Same payoff=price
Monotonicity │  X≥Y→Π(X)≥Π(Y)    │  More is better

Example: X=(10,5,15)→8.92, Y=(5,10,5)→6.73, X+Y→15.64 ✓
```

---

#### ✋ Checkpoint: Operator Properties

**Test your understanding:**

1. **Why must pricing be additive?**
   <details><summary>Show answer</summary>
   
   **Portfolio argument:**
   - If you hold portfolio X and portfolio Y separately
   - Combined position gives payoffs (X+Y)
   - **Economic consistency:** Total value = Π(X) + Π(Y)
   
   **Arbitrage argument:**
   - If Π(X+Y) < Π(X) + Π(Y): Buy (X+Y), sell X and Y separately
   - If Π(X+Y) > Π(X) + Π(Y): Sell (X+Y), buy X and Y separately
   - **Either direction creates risk-free profit!**
   
   Therefore: Additivity is required by no-arbitrage
   </details>

2. **What would happen if φ_R < 0 (negative state price)?**
   <details><summary>Show answer</summary>
   
   **Arbitrage opportunity:**
   - Consider payoff X = (1, 0, 0) (Arrow security for recession)
   - Price: Π(X) = φ_R(1) + φ_N(0) + φ_B(0) = φ_R < 0
   - **You receive money today AND get USD 1 in recession!**
   
   **Violation of positivity:**
   - X ≥ 0 and X ≠ 0, but Π(X) < 0
   - Contradicts "no free lunch"
   
   **Conclusion:** All φ > 0 is necessary for no arbitrage
   </details>

3. **How does monotonicity connect to common sense?**
   <details><summary>Show answer</summary>
   
   **Intuition:** More is better
   - If X gives at least as much as Y in every state
   - X should cost at least as much as Y
   
   **Mathematical proof:**
   - X ≥ Y means X_i ≥ Y_i for all i
   - Since φ_i > 0: φ_i·X_i ≥ φ_i·Y_i
   - Summing: Σφ_i·X_i ≥ Σφ_i·Y_i
   - Therefore: Π(X) ≥ Π(Y)
   
   **Arbitrage if violated:**
   - If Π(X) < Π(Y) but X ≥ Y everywhere
   - Buy X, sell Y for immediate profit
   - X dominates Y, so zero risk
   </details>

---

#### 🔧 Troubleshooting Guide

**If additivity fails (Π(X+Y) ≠ Π(X) + Π(Y)):**
- ➜ Check arithmetic: Did you add component-wise correctly?
- ➜ X+Y = (X_R+Y_R, X_N+Y_N, X_B+Y_B)
- ➜ Small rounding errors (<0.05) are acceptable
- ➜ If large discrepancy: Recheck φ values from Exercise 15.5

**If homogeneity fails (Π(aX) ≠ a·Π(X)):**
- ➜ Verify scalar multiplication: (aX)_i = a·X_i for all i
- ➜ Check: Did you multiply by a correctly?
- ➜ Remember: Π is linear in the payoff, not in state prices

**If monotonicity seems violated:**
- ➜ Check: Is X ≥ Y truly component-wise?
- ➜ Remember: X ≥ Y means X_i ≥ Y_i for ALL i
- ➜ If X > Y in some states but X < Y in others → incomparable
- ➜ Monotonicity only applies when X dominates Y everywhere

**If confused about linearity:**
- ➜ **Linearity = Additivity + Homogeneity**
- ➜ Test with simple examples: Π(0) = 0, Π(-X) = -Π(X)
- ➜ Geometric interpretation: Π is a linear functional on payoff space

---

#### 🔬 For the Curious Expert

<details>
<summary><strong>Functional Analysis & Pricing Operator Theory</strong> (Click to expand)</summary>

**Riesz Representation Theorem:**

In finite-dimensional spaces, every linear functional Π on ℝⁿ can be represented as an inner product:
```
Π(X) = ⟨φ, X⟩ = Σᵢ φᵢ·Xᵢ
```

**Properties of the pricing functional:**
- **Domain:** Space of all contingent claims L(Ω) = ℝⁿ (n states)
- **Range:** ℝ (prices)
- **Norm:** ||Π|| = sup{|Π(X)| : ||X|| = 1} = ||φ||₁ = Σ|φᵢ|

**In our example:**
```
||Π|| = 0.295 + 0.391 + 0.267 = 0.953 ≈ e^(-rT)
```
This is not coincidental—it equals the bond price!

**Farkas' Lemma and No-Arbitrage:**

**Theorem (Farkas):** For a matrix A and vector p, exactly one holds:
1. ∃x ≥ 0 such that Ax = p (system is solvable)
2. ∃y such that A^Ty ≥ 0 and p^Ty < 0 (arbitrage exists)

**Translation to finance:**
- A = payoff matrix
- p = prices
- x = state prices φ
- y = arbitrage portfolio weights

**Geometric interpretation:** State prices φ separate the set of achievable payoffs from the negative orthant.

**Extension to Infinite Dimensions:**

In continuous time with L² payoffs:
```
Π: L²(Ω, ℱ, ℙ) → ℝ
Π(X) = 𝔼^ℚ[e^(-rT) X]
```

**Key differences:**
- Domain is infinite-dimensional Hilbert space
- φ becomes Radon-Nikodym derivative dℚ/dℙ
- Riesz theorem requires completeness of L²
- FTAP ensures ||dℚ/dℙ||_{L¹} < ∞

**Dual Spaces and Pricing:**

The space of prices is the dual space L^∞* (if payoffs in L^∞):
```
Pricing functionals ↔ Finitely additive measures
```

**Why this matters:**
- Not all "measures" on L^∞ are countably additive
- Delbaen-Schachermayer FTAP carefully addresses this
- Practical: Use σ-additive measures (EMMs)

**Operator Properties in Practice:**

**1. Positive operators:**
If Π(X) ≥ 0 for all X ≥ 0, then Π is positive. This is equivalent to φ ≥ 0 componentwise.

**Application:** Option prices must be non-negative.

**2. Monotone operators:**
Π preserves order: X ≥ Y ⟹ Π(X) ≥ Π(Y)

**Application:** Derivatives with higher payoffs cost more.

**3. Law of One Price:**
If X and Y have identical payoffs, Π(X) = Π(Y)

**Application:** Synthetic replication pricing.

**Continuous-Time Extensions:**

**Stochastic integrals as pricing operators:**
```
Π_t(X) = 𝔼^ℚ[e^(-r(T-t)) X | ℱ_t]
```

This is a **martingale** under ℚ:
```
Π_t(X) is a ℚ-martingale in t
```

**Connection to PDEs:**
For smooth payoffs, Π satisfies Black-Scholes PDE:
```
∂Π/∂t + rS·∂Π/∂S + ½σ²S²·∂²Π/∂S² = rΠ
```

The pricing operator "propagates" prices backward in time via the PDE.

**Spectral Theory:**

View Π as a matrix operator: Π(X) = φ^T X

**Eigenvalues and eigenvectors:**
- Eigenvectors: Payoffs that are "multiples" of state prices
- Eigenvalues: Scaling factors
- Spectral radius: ρ(Π) = max|eigenvalues| determines convergence

**Application:** Multi-period pricing via operator iteration.

**Non-Linear Pricing Operators:**

When markets are incomplete or have transaction costs, pricing becomes non-linear:

**Bid-ask spread:**
```
Π_bid(X) ≤ Π(X) ≤ Π_ask(X)
```
No longer a single linear functional!

**Transaction costs:**
```
Π(X+Y) ≤ Π(X) + Π(Y) + TC(X,Y)
```
Sublinearity instead of linearity.

**Utility-based pricing:**
```
π(X) = U^{-1}(𝔼[U(W₀ - π + X)])
```
Highly non-linear, agent-specific.

**Convex Risk Measures:**

Modern extension: Coherent risk measures (Artzner et al. 1999):
```
ρ: L^∞ → ℝ satisfying:
1. Monotonicity: X ≤ Y ⟹ ρ(X) ≥ ρ(Y)
2. Translation invariance: ρ(X + m) = ρ(X) - m
3. Subadditivity: ρ(X+Y) ≤ ρ(X) + ρ(Y)
4. Positive homogeneity: ρ(λX) = λρ(X) for λ > 0
```

**Examples:**
- Value-at-Risk (VaR): Fails subadditivity!
- Conditional VaR (CVaR): Coherent ✓
- Worst-case scenario: ρ(X) = -min(X)

**Dual representation:**
```
ρ(X) = sup_{ℚ ∈ 𝒬} 𝔼^ℚ[-X]
```
where 𝒬 is a set of probability measures.

**Connection to pricing:** Coherent risk measures generalize arbitrage-free pricing to incomplete markets.

**Numerical Implementation:**

**Computing Π efficiently:**
For large n (many states):
1. **Sparse representation:** Store only non-zero φᵢ
2. **Matrix-vector multiplication:** O(n) complexity
3. **Parallel computation:** Evaluate Π(Xⱼ) for many payoffs simultaneously

**Example (Python-like pseudocode):**
```
def price_operator(payoffs, state_prices):
    """
    Vectorized pricing for multiple payoffs
    payoffs: (m × n) matrix, m payoffs, n states
    state_prices: (n,) vector
    returns: (m,) vector of prices
    """
    return payoffs @ state_prices
```

**Complexity:** O(mn) for m payoffs, n states.

**Connections to Other Topics:**

**Portfolio optimization:**
```
max 𝔼[U(X)] subject to Π(X) = W₀
```
The pricing operator appears as constraint.

**Game theory:**
```
V_seller = inf_{ℚ} Π^ℚ(X)  (seller's price)
V_buyer = sup_{ℚ} Π^ℚ(X)  (buyer's price)
```
Pricing as a two-player game.

**Optimal stopping:**
```
V(x) = sup_{τ} Π(X_τ | X₀ = x)
```
American option pricing as optimal stopping problem.

**Connections to Later Material:**
- **Ch 14 (Girsanov):** Changing measure = changing pricing operator
- **Ch 17 (Numerical PDE):** Discrete pricing operators on grids
- **Ch 18 (American options):** Non-linear operators (max over exercise times)
- **Ch 20 (Credit):** Pricing with default risk (modified operator)

**Research Directions:**

**1. Robust pricing:**
- Model uncertainty: 𝒫 = set of models
- Robust price: sup_{ℙ ∈ 𝒫} inf_{ℚ ∈ EMM(ℙ)} Π^ℚ(X)

**2. Deep learning:**
- Learn Π from data: Neural network approximation
- Input: Market state + payoff → Output: Price
- Challenge: Ensure no-arbitrage constraints

**3. High-dimensional pricing:**
- Curse of dimensionality: n = 10⁶⁺ states
- Solution: Reduced basis methods, sparse grids
- Application: Multi-asset derivatives

**Reading List:**
- **Rudin (1991):** "Functional Analysis" (Ch 3: Linear functionals)
- **Duffie (2001):** "Dynamic Asset Pricing Theory" (Ch 2: Pricing operators)
- **Föllmer & Schied (2011):** "Stochastic Finance" (§1.3: Linear pricing)
- **Artzner et al. (1999):** "Coherent Measures of Risk"
- **Delbaen (2002):** "Coherent Risk Measures on General Probability Spaces"

</details>

---

**🧪 Try It:**
- Construct payoffs X = (12, 8, 20) and Y = (8, 6, 15). Verify X ≥ Y and Π(X) ≥ Π(Y).
  <details><summary>Show calculation</summary>
  
  **Component-wise check:**
  - X_R = 12 ≥ 8 = Y_R ✓
  - X_N = 8 ≥ 6 = Y_N ✓
  - X_B = 20 ≥ 15 = Y_B ✓
  
  **Pricing:**
  - Π(X) = 0.295(12) + 0.391(8) + 0.267(20) = 3.54 + 3.13 + 5.34 = 11.01
  - Π(Y) = 0.295(8) + 0.391(6) + 0.267(15) = 2.36 + 2.35 + 4.01 = 8.72
  
  **Verification:** 11.01 ≥ 8.72 ✓ (Monotonicity holds)
  </details>

- Show that if φ had a negative component, positivity would fail.

**📚 Further Reading:**
- **Rudin (1991):** "Functional Analysis" (Chapter 3 on linear functionals)
- **Duffie (2001):** "Dynamic Asset Pricing Theory" (Chapter 2 on pricing operators)
- **Föllmer & Schied (2011):** "Stochastic Finance" (Section 1.3 on no-arbitrage and pricing)

**🔗 Related Exercises:**
- **Exercise 15.5:** Arrow-Debreu (foundation for state prices φ)
- **Exercise 15.6:** SDF and ℚ (alternative representations of Π)
- **Exercise 15.9:** Geometric intuition (separating hyperplanes)

---

<a id="exercise-15-8"></a>
### Exercise 15.8: Binomial CRR Model—Complete Market Pricing

**⏱️ Estimated Time:** 20-30 minutes  
**🎯 Difficulty:** ⭐⭐⭐☆☆ (Intermediate)

#### 🎬 Before You Start

**Prerequisites:** Understand no-arbitrage (§15.1), state prices (Ex 15.5), basic probability

**What You'll Learn:** CRR no-arbitrage condition (d < e^r < u), risk-neutral probabilities, perfect replication, martingale property

**💡 Intuition**
One-period CRR is the smallest lab where FTAP lives: unique ℚ, replication, and martingale property all coincide.

#### 🗺️ Solution Map
1. **Verify d < e^r < u** (no-arbitrage requirement)
2. **Compute ℚ** = (e^r - d)/(u - d)  
3. **Price options** via V = e^(-r)𝔼^ℚ[payoff]
4. **Build replicating portfolio** (Δ, B)
5. **Verify martingale:** 𝔼^ℚ[S₁] = S₀e^r

**Given:**
- S₀ = 100
- u = 1.20 (up factor)
- d = 0.90 (down factor)
- r = 5% (continuous)
- Δt = 1 year

**a) No-Arbitrage Condition**

**Condition:** d < e^r < u

**Verification:**
- d = 0.90
- e^r = e^0.05 = 1.0513
- u = 1.20

**Check:** 0.90 < 1.0513 < 1.20 ✓

**b) Risk-Neutral Probabilities**

**Formula:** ℚ(up) = (e^r - d)/(u - d)

**Calculation:**
ℚ(up) = (1.0513 - 0.90)/(1.20 - 0.90) = 0.1513/0.30 = 0.5043

ℚ(down) = 1 - ℚ(up) = 1 - 0.5043 = 0.4957

**c) European Call K=105**

**Payoffs:** (15, 0) in (up, down)

**Pricing formula:** V₀ = e^(-r)[ℚ(up)·15 + ℚ(down)·0]

**Calculation:**
V₀ = e^(-0.05)[0.5043(15) + 0.4957(0)]
V₀ = 0.9512[7.565 + 0] = 7.20

**d) Digital Option**

**Payoff:** USD 100 if up, USD 0 if down

**Pricing:**
V₀ = e^(-r)[ℚ(up)·100 + ℚ(down)·0]
V₀ = 0.9512[0.5043(100) + 0] = 0.9512(50.43) = 48.00

**Replicating portfolio:**
Let Δ = shares, B = bond position

**Up state:** Δ(120) + B·e^r = 100
**Down state:** Δ(90) + B·e^r = 0

**From down state:** B = -Δ(90)/e^r

**Substituting into up state:**
Δ(120) + ( -Δ(90)/e^r )·e^r = 100
Δ(120) - Δ(90) = 100
Δ(30) = 100
Δ = 100/30 = 3.33

**Bond position:**
B = -300/e^r ≈ -285.37

**e) Martingale Property**

**Under ℚ:** 𝔼^ℚ[S₁] = S₀ e^r

**Verification:**
𝔼^ℚ[S₁] = ℚ(up)·S_up + ℚ(down)·S_down
𝔼^ℚ[S₁] = 0.5043(120) + 0.4957(90) = 60.52 + 44.61 = 105.13

S₀ e^r = 100(1.0513) = 105.13 ✓

**f) Market Completeness**

**Any derivative on S₁ can be replicated by (Δ, B) because:**
1. **Two states, two assets:** We have exactly as many assets as states
2. **Linear independence:** The payoff vectors (120, 90) and (1.05, 1.05) are linearly independent
3. **Full rank:** The payoff matrix has full rank, so any payoff vector can be expressed as a linear combination

**Mathematical proof:**
For any payoff (X_up, X_down), we can solve:
- Δ(120) + B(1.05) = X_up
- Δ(90) + B(1.05) = X_down

This system has a unique solution for any (X_up, X_down).

**💡 Answer:** ℚ(up) ≈ 0.504, ℚ(down) ≈ 0.496; Call ≈ USD 7.20; Digital portfolio: Δ=3.33, B=-USD 285.37 (continuous compounding, B = -300/e^r)

---

#### 📊 Binomial Tree Visual
```
CRR One-Period Model:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       S_up = 120
      /  ℚ = 0.504
S₀=100
      \  ℚ = 0.496  
       S_down = 90

No-arbitrage: 0.90 < e^0.05 = 1.05 < 1.20 ✓
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

#### ✋ Checkpoint
**Why must d < e^r < u?**
<details><summary>Show answer</summary>
If e^r ≤ d: Bond dominates stock → sell stock, buy bond (arbitrage)  
If u ≤ e^r: Stock dominates bond → buy stock, short bond (arbitrage)
</details>

**🧪 Try It:** Set u=1.04, d=0.90, r=0.05. Identify the arbitrage.

---

#### 🔧 Troubleshooting Guide

**If ℚ comes out negative or > 1:**
- ➜ Check: Is d < e^r < u satisfied?
- ➜ Common error: Using e^(rΔt) vs (1+r) incorrectly
- ➜ Fix: For continuous compounding, always use e^(0.05) = 1.0513, not 1.05

**If your call price doesn't match:**
- ➜ Verify payoffs: Call K=105 pays max(S-105, 0) = (15, 0) in (up, down)
- ➜ Check discount: Must use e^(-r) = e^(-0.05) = 0.9512
- ➜ Formula: V = e^(-r)[ℚ(up)·15] = 0.9512 × 0.5043 × 15 = 7.20

**If replicating portfolio gives wrong initial cost:**
- ➜ Verify: Initial cost = Δ·S₀ + B should equal option price
- ➜ Check units: Δ in shares, B in dollars
- ➜ Self-financing: Must hold at t=0 and match payoffs at t=1

**If martingale property fails:**
- ➜ Common mistake: Forgetting to use ℚ probabilities (not physical ℙ)
- ➜ Under ℚ: 𝔼^ℚ[S₁] = S₀·e^r MUST hold (definitional property)
- ➜ If fails: Recheck ℚ calculation

**Still stuck?**
- ➜ Draw the binomial tree with all numbers labeled
- ➜ Verify: Portfolio (Δ, B) matches payoffs in BOTH states
- ➜ Cross-check: Price via ℚ should equal replication cost

---

#### 🔬 For the Curious Expert

<details>
<summary><strong>The CRR Model: Theory and Practice</strong> (Click to expand)</summary>

**Historical Context:**
Cox-Ross-Rubinstein (1979) showed that discrete-time binomial converges to Black-Scholes as Δt → 0. Their key insight: Choose u, d, ℚ to match GBM moments.

**Matching Black-Scholes:**
For GBM with volatility σ, set:
```
u = e^(σ√Δt)
d = e^(-σ√Δt) = 1/u
ℚ = (e^(rΔt) - d)/(u - d)
```

**Why this works:**
- Mean: 𝔼^ℚ[ln(S₁/S₀)] → (r - σ²/2)Δt as Δt → 0
- Variance: Var^ℚ[ln(S₁/S₀)] → σ²Δt as Δt → 0
- Converges to lognormal distribution

**Multi-Period Extension:**
For N steps to maturity T:
- Δt = T/N
- u = e^(σ√(T/N)), d = e^(-σ√(T/N))
- As N → ∞: Binomial → Black-Scholes

**Convergence Rate:**
Error = O(1/√N), so:
- N=100 steps: Error ~1%
- N=10,000 steps: Error ~0.1%
- Trade-off: Accuracy vs computational cost

**American Options:**
CRR shines for early exercise:
```
For each node (i,j) at time step i:
  Continuation value: e^(-rΔt)[ℚ·V_up + (1-ℚ)·V_down]
  Exercise value: max(S - K, 0)
  V = max(continuation, exercise)
```
Work backward from maturity to t=0.

**Greeks in Binomial:**
- Delta: Δ = (V_up - V_down)/(S_up - S_down)
- Gamma: Γ = (Δ_up - Δ_down)/(S₀(u-d))
- Theta: Θ = (V_middle - V_now)/Δt (use 3-step tree)

**Practical Implementation:**
Matrix approach for efficiency:
```
V[N+1] = payoffs at maturity
For i from N-1 down to 0:
  V[0:i+1] = e^(-rΔt)[ℚ·V[1:i+2] + (1-ℚ)·V[0:i+1]]
Return V[0]
```
Complexity: O(N²) for N steps

**Connection to PDEs:**
As Δt → 0, CRR discretization converges to Black-Scholes PDE:
```
∂V/∂t + rS·∂V/∂S + ½σ²S²·∂²V/∂S² = rV
```
Binomial is essentially explicit finite difference method.

**Advanced Topics:**
- **Trinomial trees:** Add middle branch for better stability
- **Adaptive grids:** Refine mesh near strikes and barriers
- **Richardson extrapolation:** Accelerate convergence to O(1/N²)

**Industry Use:**
- Exotic options with path-dependence
- American options (no closed form for puts)
- Bermudan options (early exercise on specific dates)
- Convertible bonds (multiple embedded options)

**Connections:**
- Ch 17: Finite difference methods for PDEs
- Ch 18: American option pricing algorithms
- Ch 19: Jump-diffusion binomial (add jump states)

**Research Extensions:**
- Heston binomial: Incorporate stochastic volatility
- Regime-switching: Different (u,d) in different market regimes
- Multi-asset: Binomial lattice in multiple dimensions

</details>

---

## Section 15.3: Fundamental Theorems of Asset Pricing

<a id="exercise-15-9"></a>
### Exercise 15.9: Geometric Intuition—Separation and State Prices

**⏱️ Estimated Time:** 25-35 minutes  
**🎯 Difficulty:** ⭐⭐⭐⭐☆ (Advanced)

#### 🎬 Before You Start

**Prerequisites:** Linear algebra (hyperplanes), Ex 15.5 (state prices), geometric intuition

**What You'll Learn:** Zero-cost attainable set, separating hyperplanes, geometric FTAP, visualization of no-arbitrage

**💡 Intuition**  
No-arbitrage is geometric: zero-cost attainable set must not intersect positive orthant except at origin; positive separating hyperplane provides state prices.

#### 🗺️ Solution Map
1. **Plot positive orthant** ℝ²₊ (all x,y ≥ 0)
2. **Find zero-cost set** 𝒜 (combinations costing V₀=0)
3. **Check intersection** (should be only {0})
4. **Find separating hyperplane** φ₁x + φ₂y = 0
5. **Compute φ from asset prices**

**Given:**
- Bond: pays (1.05, 1.05)
- Stock: pays (90, 120)
- Both at t=1

**a) Plotting in Payoff Plane**

**Positive orthant ℝ²₊:**
- All points (x, y) where x ≥ 0, y ≥ 0
- Shaded region in first quadrant

**Zero-cost attainable set 𝒜:**
- All combinations of bond and stock that cost V₀ = 0
- If we buy α shares of stock and β units of bond:
  - Cost: α(100) + β(1.00) = 0
  - So: β = -100α
- Payoffs: α(90, 120) + β(1.05, 1.05) = α(90, 120) - 100α(1.05, 1.05)
- Payoffs: α(90 - 105, 120 - 105) = α(-15, 15)

**Zero-cost attainable set is the line through origin with slope -1:**
- All points of form α(-15, 15) for any α
- This is the line y = -x

**Intersection with ℝ²₊:**
- The line y = -x intersects ℝ²₊ only at the origin (0, 0)
- This confirms no arbitrage: no zero-cost strategy can generate positive payoffs

**b) Separating Hyperplane**

**The separating hyperplane has equation:** φ₁x + φ₂y = 0

**This line separates 𝒜 (y = -x) from ℝ²₊ (x ≥ 0, y ≥ 0)**

**Normal vector (φ₁, φ₂) must be positive** to point toward ℝ²₊

**c) Finding State Prices**

**Bond equation:** 1.05φ₁ + 1.05φ₂ = 1.00
**Stock equation:** 90φ₁ + 120φ₂ = 100

**From bond equation:**
φ₁ + φ₂ = 1.00/1.05 = 0.9524
φ₂ = 0.9524 - φ₁

**Substituting into stock equation:**
90φ₁ + 120(0.9524 - φ₁) = 100
90φ₁ + 114.29 - 120φ₁ = 100
-30φ₁ = 100 - 114.29 = -14.29
φ₁ = 14.29/30 = 0.476

**Therefore:**
φ₂ = 0.9524 - 0.476 = 0.476

**State prices:** (φ₁, φ₂) = (0.476, 0.476)

**d) Verification**

**Both φ > 0:** ✓

**Risk-neutral probabilities:**
ℚ₁ = φ₁/(φ₁ + φ₂) = 0.476/0.952 = 0.5
ℚ₂ = φ₂/(φ₁ + φ₂) = 0.476/0.952 = 0.5

**Verification:**
- ℚ₁ + ℚ₂ = 0.5 + 0.5 = 1 ✓
- ℚ₁ > 0, ℚ₂ > 0 ✓

**e) Extension to Three States**

**With three states (Recession, Normal, Boom), payoff space is 3D**

**For completeness, we need 3 assets because:**
1. **Dimension matching:** 3 states require 3-dimensional payoff space
2. **Linear independence:** Need 3 linearly independent payoff vectors to span ℝ³
3. **Full rank condition:** The 3×3 payoff matrix must have full rank

**Geometrically:** the separating hyperplane between zero-cost portfolios `𝒜` and the positive orthant `ℝ³₊` is now a **2-dimensional plane through the origin** (rather than a line in the 2-state case), and its normal vector `φ = (φ₁, φ₂, φ₃)` is the state-price vector.

**If we only have 2 assets:**
- Payoff vectors lie in a 2-dimensional subspace of ℝ³
- Cannot replicate arbitrary 3-dimensional payoffs
- Market is incomplete

**💡 Answer:** φ₁ ≈ 0.476, φ₂ ≈ 0.476 (symmetric); ℚ ≈ (0.5, 0.5)

---

#### 📊 Geometric Visualization
```
Payoff Space ℝ²:
━━━━━━━━━━━━━━━━━━━━━━━━━━━
              y (state 2)
              ▲
        ╲     │     ▓▓▓▓▓▓▓▓
         ╲    │     ▓ ℝ²₊  ▓
          ╲   │     ▓▓▓▓▓▓▓▓
           ╲  │  ▓▓▓▓▓▓▓▓▓▓▓
            ╲ │  ▓▓▓▓▓▓▓▓▓▓▓
       ──────╲┼──────────────► x (state 1)
              ╲  𝒜 = {α(-15,15): α∈ℝ}
              │╲   (zero-cost line
              │ ╲   y = −x)
              │  ╲
━━━━━━━━━━━━━━━━━━━━━━━━━━━
Separating hyperplane: φ₁x + φ₂y = 0
Normal φ = (0.476, 0.476) points into ℝ²₊
```

#### ✋ Checkpoint
**Why does 𝒜 ∩ ℝ²₊ = {0} ensure no arbitrage?**
<details><summary>Show answer</summary>
𝒜 contains all zero-cost portfolios. If any point in 𝒜 ∩ ℝ²₊ besides origin, you'd have zero cost + positive payoff = arbitrage!
</details>

---

#### 🔧 Troubleshooting Guide

**If you can't visualize the separation:**
- ➜ Start with 2D case: Draw axes for two states
- ➜ Plot: Asset payoff vectors as points/arrows
- ➜ Zero-cost space 𝒜: All combinations summing to 0
- ➜ Separating hyperplane: Normal vector is φ

**If state prices come out negative:**
- ➜ This means no separating hyperplane exists → arbitrage!
- ➜ Check: Asset payoffs might allow zero-cost positive payoff
- ➜ Verify: Are asset prices consistent with no-arbitrage?

**If confused about "orthogonal" interpretation:**
- ➜ Key insight: φ is normal vector to zero-cost space
- ➜ φ · X = price: Dot product gives value
- ➜ φ points "into" positive orthant for no-arbitrage

**If struggling with dimension > 2:**
- ➜ Same logic, harder to visualize
- ➜ Use algebra: Solve φ · A = p for state prices
- ➜ Check φ > 0 (componentwise positive)

**Still stuck?**
- ➜ Work through 2-state case first (1D separation)
- ➜ Gradually increase states (2D, then 3D)
- ➜ Focus on: Zero-cost space vs positive orthant

---

#### 🔬 For the Curious Expert

<details>
<summary><strong>Geometric View of Fundamental Theorems</strong> (Click to expand)</summary>

**The Separation Approach to FTAP:**

The geometric intuition connects directly to the Hahn-Banach theorem from functional analysis:

**Theorem (Separation):**
Let 𝒜 be a subspace and C be a convex cone in ℝⁿ. If 𝒜 ∩ C = {0}, there exists a linear functional φ such that:
- φ(a) = 0 for all a ∈ 𝒜
- φ(c) > 0 for all c ∈ C \ {0}

**Translation to finance:**
- 𝒜 = zero-cost portfolios
- C = ℝⁿ₊ = non-negative payoffs
- φ = state prices
- φ(a) = 0 means pricing is linear
- φ(c) > 0 means strictly positive pricing

**Why This Works:**

In finite-dimensional spaces (n states), separation is equivalent to:
```
No arbitrage ⟺ ∃φ ∈ ℝⁿ₊₊ such that p = Φ^T φ
```
where Φ is the payoff matrix.

**Extension to Infinite Dimensions:**

The FTAP in continuous time (Harrison-Pliska 1981) required more sophisticated tools:
- Spaces of càdlàg functions (discontinuous paths)
- Weak convergence topologies
- Banach space separation theorems
- Riesz representation for martingale measures

**Key challenges:**
- Doubling strategies (NFLVR needed)
- L∞ vs L¹ duality
- Delbaen-Schachermayer strengthening (1994)

**Connection to Convex Analysis:**

State prices φ are dual variables in the primal problem:
```
Primal: Find arbitrage in 𝒜 ∩ ℝⁿ₊
Dual: Find φ > 0 separating 𝒜 from ℝⁿ₊
```

Strong duality (Farkas lemma) says: Exactly one has a solution.

**Computational Geometry:**

Finding state prices = solving:
```
minimize  0
subject to  Φ^T φ = p
            φ > 0
```

This is a linear feasibility problem (Phase I of simplex).

**Connection to Stochastic Discount Factor:**

The SDF M is the density process: M_T = φ_ω / ℙ(ω) where ω is the state.

**Martingale representation:**
```
φ_ω = 𝔼^ℚ[𝟙_ω] × (bond price)
```

So state prices ARE the risk-neutral probabilities (up to discounting).

**Higher-Order Relationships:**

**Incomplete markets:**
- 𝒜 doesn't span ℝⁿ → multiple separating φ
- Convex set of state prices
- Pricing intervals, not points

**Market frictions:**
- Bid-ask spreads → "thick" separating hyperplane
- Transaction costs → cone instead of hyperplane
- Borrowing constraints → restricted domain

**Practical Applications:**

**Portfolio optimization:**
State prices φ determine optimal portfolios via:
```
max 𝔼[U(W_T)]  subject to  𝔼[φ·W_T] = W_0
```

First-order condition: U'(W_T*) ∝ φ (Euler equation)

**Risk measurement:**
Value-at-Risk and CVaR can be expressed as:
```
VaR_α = inf{x : 𝔼[φ·(X - x)₊] ≤ (1-α)·𝔼[φ·X]}
```

**Model calibration:**
Given market prices p, solve for φ that best fits:
```
min ||Φ^T φ - p||²  subject to  φ > 0
```

This is constrained least squares (easy in practice).

**Connections to Later Material:**
- Ch 14 (Girsanov): Measure change = tilting φ
- Ch 18 (American options): Snell envelope uses state prices
- Ch 20 (Credit risk): Recovery rates as state-dependent φ

**Research Directions:**
- Ambiguity aversion: Robust separation with multiple priors
- Model uncertainty: Min-max pricing over φ sets
- Machine learning: Neural network approximation of φ

</details>

---

<a id="exercise-15-10"></a>
### Exercise 15.10: Completeness via Volatility Matrix Rank

**⏱️ Estimated Time:** 20-30 minutes  
**🎯 Difficulty:** ⭐⭐⭐⭐☆ (Advanced)

#### 🎬 Before You Start

**Prerequisites:** Linear algebra (rank, determinants), stochastic calculus (Brownian motion), diffusion models

**What You'll Learn:** Volatility matrix Σ, rank condition for completeness, FX example, connection to Second FTAP

**💡 Intuition**  
Diffusion markets are complete when asset volatilities span all Brownian shocks; rank(Σ) equals number of risk sources.

#### 🗺️ Solution Map
1. **Write volatility matrix** Σ from asset dynamics
2. **Compute rank/determinant**
3. **Complete ⟺ rank(Σ) = # Brownian motions**
4. **Connect to Second FTAP** (unique EMM)

**Given:**
- Asset 1: dS¹ = μ₁S¹dt + σ₁₁S¹dW¹ + σ₁₂S¹dW²
- Asset 2: dS² = μ₂S²dt + σ₂₁S²dW¹ + σ₂₂S²dW²
- Volatility matrix: Σ = [[σ₁₁, σ₁₂], [σ₂₁, σ₂₂]]

**a) Completeness Criterion**

**Market is complete ⟺ rank(Σ) = # of Brownian motions = 2**

**Intuition:**
- 2 Brownian motions create 2 independent sources of risk
- Need 2 independent assets to hedge both risks
- Volatility matrix must have full rank to span the risk space

**b) Example 1: EUR/USD and GBP/USD**

**Given:**
- EUR/USD: σ = 8%
- GBP/USD: σ = 7%
- Correlation: ρ = 0.85

**Volatility matrix:**
Σ = [[0.08, 0], [0.07×0.85, 0.07×√(1-0.85²)]]
Σ = [[0.08, 0], [0.0595, 0.07×√(0.2775)]]
Σ = [[0.08, 0], [0.0595, 0.07×0.527]] = [[0.08, 0], [0.0595, 0.037]]

**Determinant:**
det(Σ) = (0.08)(0.037) - (0)(0.0595) = 0.00296 ≠ 0

**Since det(Σ) ≠ 0, rank(Σ) = 2 = # Brownian motions**

**Market is complete** (given the additional USD risk-free asset for cash) — with USD bank + EUR/USD + GBP/USD as the three tradables, we can perfectly hedge EUR/GBP cross-rate options.

**c) Example 2: Two Stocks with Same Brownian Motion**

**Given:**
- Both stocks driven by W¹ only
- σ₂₁ = 0, σ₂₂ = 0

**Volatility matrix:**
Σ = [[σ₁₁, σ₁₂], [0, 0]]

**Rank calculation:**
- First row: [σ₁₁, σ₁₂] (non-zero)
- Second row: [0, 0] (zero)
- rank(Σ) = 1 < 2

**Market is incomplete** - cannot hedge independent risks

**Unhedgeable risk:**
- Any risk that depends on W² cannot be hedged
- Only W¹-dependent risks can be hedged

**d) Connection to Second FTAP**

**Second FTAP:** Completeness ⟺ EMM is unique

**When rank(Σ) < # Brownian motions:**
- Multiple equivalent martingale measures exist
- Different EMMs give different prices for unhedgeable derivatives
- Price bounds rather than unique prices

**When rank(Σ) = # Brownian motions:**
- Unique EMM exists
- All derivatives have unique prices
- Perfect hedging possible

**💡 Answer:** EUR/USD example: det(Σ) ≈ 0.003 ≠ 0 → complete; Stock example: rank=1 → incomplete

---

#### 📊 Completeness Matrix
```
Completeness Criterion:
━━━━━━━━━━━━━━━━━━━━━━━━━━━
rank(Σ) = # Brownian motions

Example 1 (FX markets):
Σ = [[0.08,   0   ]
     [0.0595, 0.037]]
det(Σ) = 0.00296 ≠ 0 → rank=2 → COMPLETE ✓

Example 2 (Parallel stocks):
Σ = [[σ₁₁, σ₁₂]
     [ 0,    0 ]]
rank = 1 < 2 → INCOMPLETE ✗
━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

#### ✋ Checkpoint
**Why does rank(Σ) < dim determine incompleteness?**
<details><summary>Show answer</summary>
If rank(Σ) < # Brownian motions, some risk directions can't be hedged with available assets. Leads to multiple EMMs and price intervals (not unique prices).
</details>

**🧪 Try It:** Set ρ=1 in FX example. Show det(Σ)→0 and market becomes incomplete.

---

#### 🔧 Troubleshooting Guide

**If determinant calculation is wrong:**
- ➜ For 2×2 matrix: det([[a,b],[c,d]]) = ad - bc
- ➜ Be careful with signs and order
- ➜ Example: det([[0.08, 0],[0.0595, 0.037]]) = 0.08×0.037 - 0×0.0595 = 0.00296

**If confused about correlation → volatility matrix:**
- ➜ Asset 1 independent part: Use W¹ only (coefficient σ₁)
- ➜ Asset 2 split: Correlated part uses W¹, independent part uses W²
- ➜ Cholesky decomposition: [[σ₁, 0], [ρσ₂, √(1-ρ²)σ₂]]

**If rank ≠ determinant check:**
- ➜ For 2×2: rank=2 ⟺ det≠0
- ➜ For larger matrices: Use row reduction or eigenvalues
- ➜ Computational tip: rank(Σ) = # non-zero singular values

**If "completeness" concept unclear:**
- ➜ Complete = can perfectly hedge every derivative
- ➜ Mathematical: # independent assets = # risk sources
- ➜ Practical: Need as many liquid instruments as Brownian motions

**Still stuck?**
- ➜ Start with 1 Brownian motion, 1 asset (always complete)
- ➜ Add 2nd Brownian: Need 2 assets with different exposures
- ➜ Check: Can you solve for any hedge portfolio?

---

#### 🔬 For the Curious Expert

<details>
<summary><strong>Volatility Matrix Theory and Applications</strong> (Click to expand)</summary>

**Mathematical Foundation:**

The volatility matrix Σ encodes the diffusion structure of the market. For N assets driven by M Brownian motions:

```
dS^i = μ^i S^i dt + Σ_{j=1}^M σ_{ij} S^i dW^j
```

The volatility matrix Σ ∈ ℝ^{N×M} has entries σ_{ij}.

**Completeness Theorem:**
Market is complete ⟺ rank(Σ) = M (number of Brownian motions)

**Proof sketch:**
- Hedging portfolio: dΠ = θ·dS (self-financing)
- Perfect hedge: dΠ has no dW terms
- Requires solving: Σ^T θ = 0 for specific choice
- Solvable for any derivative ⟺ Σ has full column rank

**Connection to Second FTAP:**
- Complete market ⟺ EMM unique
- rank(Σ) = M ⟺ market price of risk λ unique
- λ = Σ^{-1}(μ - r𝟙) when Σ square and invertible

**Multi-Asset Extensions:**

**Case 1: More assets than risks (N > M)**
- Σ is "tall" (more rows than columns)
- Can still be complete if rank(Σ) = M
- Redundant assets don't hurt completeness
- Example: 10 stocks driven by 2 factors

**Case 2: More risks than assets (M > N)**
- Σ is "wide" (more columns than rows)
- Can never be complete (rank ≤ N < M)
- Need derivatives to complete the market
- Example: 2 stocks, 3 Brownian motions

**Practical Completeness:**

Real markets are never truly complete:
- **Stochastic volatility:** Hidden state variable
- **Jumps:** Poisson risk not hedgeable by stock
- **Liquidity risk:** Can't trade continuously
- **Transaction costs:** Make hedging imperfect

**Approximate Completeness:**
Use liquid derivatives to "nearly" span:
- Options of multiple strikes → vol surface
- Variance swaps → hedge vol risk
- VIX futures → hedge jump risk

**FX Market Structure:**

The FX example illustrates a key property: With N currencies, there are only N-1 independent exchange rates (triangle relationships).

For USD, EUR, GBP:
```
EUR/USD: dS¹ = ...
GBP/USD: dS² = ...
EUR/GBP: Implied by S¹/S² (not independent!)
```

**There are only N-1 = 2 independent exchange rates** for N=3 currencies, because the triangular identity `S^{EUR/GBP} = S^{EUR/USD} / S^{GBP/USD}` constrains the system. The number of *independent Brownian factors* driving those two rates is a separate modeling choice (typically also 2, but could be larger if, e.g., stochastic-vol factors are added); what's pinned down by the no-triangular-arbitrage constraint is the *number of independent exchange-rate processes*, not directly the rank of the volatility matrix.

**Stochastic Volatility Impact:**

With Heston dynamics:
```
dS = rS dt + √v S dW¹
dv = κ(θ-v)dt + ξ√v dW²
```

**Augmented volatility matrix:**
```
Σ = [[√v S,    0    ]    ← Stock row
     [ 0,    ξ√v   ]]    ← Vol row
```

Rank = 2, but **market still incomplete** because:
- Can't trade volatility directly
- Need options to span vol risk
- This is why options have non-zero vega!

**Numerical Methods:**

**Computing rank robustly:**
```
1. Compute SVD: Σ = UΣV^T
2. Count singular values > tolerance
3. Tolerance: ε·σ_max where ε ≈ 10^{-10}
```

**Why not just check det(Σ)?**
- Only works for square matrices
- Numerical instability for near-singular Σ
- SVD more robust and general

**Factor Models:**

With K common factors:
```
dS^i = r S^i dt + Σ_{k=1}^K β_{ik} S^i dF^k + σ_ε^i S^i dW_ε^i
```

where:
- F^k = common factors (market, sector, etc.)
- W_ε^i = idiosyncratic shocks

**Implied volatility matrix:**
```
Σ has rank = K + N (factors + idiosyncratic)
```

**For large N, K << N:**
- K = 5-10 factors explain most variation
- Market approximately complete with K factor portfolios
- Basis: PCA or factor analysis on returns

**Connection to Options:**

Options implicitly complete markets by:
- Creating synthetic exposures to vol
- Spanning higher moments (skew, kurtosis)
- Providing payoffs non-linear in S

**Extended completeness:**
- Stock + bond: Complete for GBM (rank=1)
- Add call options: Complete for stoch vol (rank=2)
- Add VIX futures: Complete for vol-of-vol (rank=3)

**Research Applications:**
- Portfolio optimization under incompleteness
- Hedging error minimization (Föllmer-Schweizer)
- Utility indifference pricing (Davis & Zariphopoulou)
- Model uncertainty and robust control

**Connections:**
- Ch 14 (Measure Change): λ = market price of risk from Σ
- Ch 18 (Greeks): Hedging ratios solve Σ^T Δ = ∂V/∂S
- Ch 21 (Stoch Vol): Extended Σ includes vol dimension

</details>

---

<a id="exercise-15-11"></a>
### Exercise 15.11: First FTAP—NA ⟺ EMM Exists

**⏱️ Estimated Time:** 30-40 minutes  
**🎯 Difficulty:** ⭐⭐⭐⭐⭐ (Expert - Capstone)

#### 🎬 Before You Start

**Prerequisites:** All previous exercises, understand EMM concept, systems of equations

**What You'll Learn:** First FTAP statement, underdetermined systems, EMM family parametrization, pricing bounds in incomplete markets

**💡 Intuition**  
No-arbitrage implies at least one EMM; uniqueness arrives only with completeness. Extra states without assets produce price intervals, not points.

#### 🗺️ Solution Map
1. **Set up EMM equations** (bond + stock pricing)
2. **Parametrize solution** (underdetermined system with parameter t)
3. **Find feasibility bounds** (all qᵢ > 0)
4. **Price derivative** under different EMMs
5. **Compute price bounds** [V_min, V_max]

**Given:**
- Bond: pays 1.05 in all states, costs 1.00
- Stock: pays (80, 110, 130) in states (1, 2, 3), costs 100
- Gross risk-free return R = 1.05 (so `e^r = 1.05`, i.e. continuous rate `r = ln(1.05) ≈ 0.0488`; we use the same `R = 1.05` for both assets throughout)

**a) No-Arbitrage Check**

**We need risk-neutral probabilities ℚ = (q₁, q₂, q₃) with qᵢ > 0, ∑qᵢ = 1 that price both assets.**

**Bond normalization:**
q₁ + q₂ + q₃ = 1  (probabilities sum to 1)

**Stock equation (price · R = 𝔼^ℚ[payoff]):**
80q₁ + 110q₂ + 130q₃ = 100 · R = 100 · 1.05 = 105

**b) Solving the System**

**We have 2 equations, 3 unknowns (underdetermined system):**
- q₁ + q₂ + q₃ = 1
- 80q₁ + 110q₂ + 130q₃ = 105

**Parametrize:** q₁ = t, solve for q₂ and q₃

**From first equation:**
q₂ + q₃ = 1 - t

**From second equation:**
80t + 110q₂ + 130q₃ = 105
110q₂ + 130q₃ = 105 - 80t

**Substituting q₃ = 1 - t - q₂:**
110q₂ + 130(1 - t - q₂) = 105 - 80t
110q₂ + 130 - 130t - 130q₂ = 105 - 80t
-20q₂ = 105 - 80t - 130 + 130t
-20q₂ = -25 + 50t
q₂ = (25 - 50t)/20 = 1.25 - 2.5t

**Therefore:**
q₃ = 1 - t - (1.25 - 2.5t) = 1 - t - 1.25 + 2.5t = -0.25 + 1.5t

**c) Feasibility Analysis**

**For all qᵢ > 0:**
- q₁ = t > 0
- q₂ = 1.25 - 2.5t > 0 → t < 1.25/2.5 = 0.500
- q₃ = -0.25 + 1.5t > 0 → t > 0.25/1.5 = 0.167

**Feasible range:** 0.167 < t < 0.500

**Example solution (t = 0.3):**
- q₁ = 0.3
- q₂ = 1.25 - 2.5(0.3) = 1.25 - 0.75 = 0.500
- q₃ = -0.25 + 1.5(0.3) = -0.25 + 0.45 = 0.200

**Verification:**
- q₁ + q₂ + q₃ = 0.3 + 0.500 + 0.200 = 1.000 ✓
- All qᵢ > 0 ✓
- 80(0.3) + 110(0.500) + 130(0.200) = 24 + 55 + 26 = 105 ✓

**Market satisfies NA and EMM exists (First FTAP)** ✓

**d) Incompleteness**

**Since 2 assets but 3 states, market is incomplete:**
- Multiple EMMs exist (infinite family parameterized by t)
- Each t ∈ (0.167, 0.500) gives a different EMM
- Different EMMs give different prices for unhedgeable derivatives

**e) Digital Option Pricing**

**Digital paying USD 10 in state 3 only:**
- Payoff: (0, 0, 10)

**Price under EMM with parameter t:**
V(t) = R⁻¹[0·q₁ + 0·q₂ + 10·q₃]
V(t) = (1/1.05)[10(-0.25 + 1.5t)]
V(t) = 9.524(-0.25 + 1.5t)
V(t) = -2.381 + 14.286 t

**Price range (open interval, attained in the limit):**
- V_min = V(0.167) = -2.381 + 14.286(0.167) = -2.381 + 2.381 ≈ 0.00
- V_max = V(0.500) = -2.381 + 14.286(0.500) = -2.381 + 7.143 ≈ 4.76

**Price range: (V_min, V_max) = (0.00, 4.76)** (open interval — endpoints attained only in the limit as t → 0.167⁺ or t → 0.500⁻, where q₃ or q₂ hits 0 and the EMM degenerates)

**💡 Answer:** System is underdetermined; multiple EMMs exist; price range (0.00, 4.76)

---

#### 📊 EMM Family Visualization
```
First FTAP: NA ⟺ ∃ EMM
━━━━━━━━━━━━━━━━━━━━━━━━━━━
System: 2 equations, 3 unknowns
q₁ + q₂ + q₃ = 1
80q₁ + 110q₂ + 130q₃ = 105

Parametrize: q₁ = t
Solution:
q₁ = t
q₂ = 1.25 - 2.5t
q₃ = -0.25 + 1.5t

Feasibility: 0.167 < t < 0.500
━━━━━━━━━━━━━━━━━━━━━━━━━━━
Digital (0, 0, 10) price range:
V(t) = -2.381 + 14.286 t
(V_min, V_max) ≈ (0.00, 4.76)
━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

#### ✋ Checkpoint
**Why does incompleteness lead to price intervals?**
<details><summary>Show answer</summary>
Incomplete markets → multiple EMMs exist. Each EMM gives different price for unhedgeable derivatives. No-arbitrage only constrains prices to lie within [V_min, V_max], not unique point.
</details>

**🧪 Try It:** Price a call (0, 10, 30) across the EMM family. Find its price range.

---

#### 🔧 Troubleshooting Guide

**If your system of equations has no solution:**
- ➜ This means no-arbitrage is violated!
- ➜ Check: Are stock prices consistent with discounted payoffs?
- ➜ Verify: Bond pricing equation q₁ + q₂ + q₃ = 1.00 (since 1.00 · R = 1.05 = bond payoff sum-weighted)

**If parametric solution gives negative probabilities:**
- ➜ Normal! This determines feasibility bounds
- ➜ For q₁ = t, solve: q₂ > 0, q₃ > 0
- ➜ Example: q₂ = 1.25 - 2.5t > 0 ⟹ t < 0.500

**If confused about "underdetermined" system:**
- ➜ 2 equations (bond + stock), 3 unknowns (q₁, q₂, q₃)
- ➜ Infinite solutions! Parametrize by free variable
- ➜ Physical analogy: Line in 3D space (1-parameter family)

**If price bounds seem wrong:**
- ➜ V(t) = payoff · q(t), so it's linear in t
- ➜ Min/max at boundary: Evaluate V(t_min) and V(t_max)
- ➜ Don't forget discount: V₀ = e^(-rT)·𝔼^ℚ[X]

**If completeness condition unclear:**
- ➜ Complete: # assets = # states (unique EMM)
- ➜ Incomplete: # assets < # states (EMM family)
- ➜ This exercise: 2 assets, 3 states → incomplete

**Still stuck?**
- ➜ Draw EMM feasibility region in (q₁, q₂, q₃) simplex
- ➜ Work through 2-state case first (always complete)
- ➜ Verify: Price bounds should bracket any reasonable guess

---

#### 🔬 For the Curious Expert

<details>
<summary><strong>The First Fundamental Theorem: Deep Dive</strong> (Click to expand)</summary>

**Statement (Finite Discrete Time):**
```
No arbitrage (NA) ⟺ ∃ EMM ℚ (ℚ ≈ ℙ, martingale property)
```

**Why "Equivalent" Matters:**

ℚ ≈ ℙ means:
- ℚ(A) = 0 ⟺ ℙ(A) = 0 for all events A
- Both measures agree on which events are impossible
- Radon-Nikodym derivative dℚ/dℙ > 0 almost surely

**Why equivalence is necessary:**
- If ℚ(ω) = 0 but ℙ(ω) > 0: State ω is "ignored" by pricing
- Could have arbitrage in state ω that ℚ doesn't see
- **Example:** State prices φ_ω = 0 → arbitrage via buying asset paying only in ω

**The Second FTAP:**
```
Market complete ⟺ EMM unique
```

**In our exercise:**
- First FTAP: ∃ EMM family (parametrized by t ∈ (0.167, 0.500))
- Second FTAP: Not unique → market incomplete (2 assets < 3 states)

**Extension to Continuous Time:**

The FTAP in continuous time (Harrison-Pliska 1981, revised Delbaen-Schachermayer 1994) required:

**First FTAP (continuous):**
```
NFLVR ⟺ ∃ EMM ℚ such that discounted price S̃_t is ℚ-martingale
```

where:
- NFLVR = No Free Lunch with Vanishing Risk (stronger than NA)
- Prevents doubling strategies and other "limit arbitrages"

**Key technical issues:**
- Simple NA too weak (doubling strategy exploits)
- Need L∞ topology, not just L¹
- Delbaen-Schachermayer used "maximal elements" approach

**The Role of Incompleteness:**

When market incomplete (# assets < # risk sources):

**Pricing approach 1: Bounds**
```
V_sub ≤ V ≤ V_super
where:
  V_sub = sup{V₀ : ∃ replicating from below}
  V_super = inf{V₀ : ∃ replicating from above}
```

**Pricing approach 2: Choose EMM**
- Minimal entropy: Choose ℚ closest to ℙ (KL divergence)
- Minimal martingale: Choose ℚ minimizing variance
- Market calibration: Choose ℚ matching liquid prices

**Pricing approach 3: Utility indifference**
```
π(X) such that:
  𝔼^ℙ[U(W)] = 𝔼^ℙ[U(W - π + X)]
```
Agent indifferent to selling X for price π.

**Connection to Optimization:**

Finding EMM is dual to finding arbitrage:

**Primal (arbitrage search):**
```
max  𝔼[V_T]
s.t.  V₀ ≤ 0
      V_T ≥ 0
```

**Dual (EMM search):**
```
find  ℚ (probability measure)
s.t.  𝔼^ℚ[V_T] ≤ V₀  for all V admissible
      ℚ ≈ ℙ
```

Strong duality (minimax theorem): Exactly one has solution.

**Practical Implementation:**

**Step 1: Write asset pricing equations**
```
For each asset i:
  p_i = e^(-rT) Σ_ω q_ω · X_i(ω)
```

**Step 2: Solve for q**
- If # assets = # states: Unique solution (complete)
- If # assets < # states: Parametrize solution (incomplete)
- If # assets > # states: May have no solution (arbitrage!)

**Step 3: Check feasibility**
- q_ω > 0 for all ω (equivalence with ℙ)
- Σ q_ω = 1 (probability)

**Step 4: Price derivatives**
```
V_0 = e^(-rT) Σ_ω q_ω · payoff(ω)
```

**Incomplete Market Strategies:**

**High-touch approach (boutique):**
- Choose specific EMM based on client risk preferences
- Utility-based pricing for customized products
- Report: "Fair value = X ± model risk"

**Systematic approach (sell-side):**
- Calibrate to liquid options (smile surface)
- Use interpolation/extrapolation for illiquid strikes
- Hedge residual risk in risk book

**Model-agnostic approach (regulators):**
- Report price bounds [V_min, V_max]
- Require capital against model risk
- Stress test across EMM family

**Research Extensions:**

**1. Model uncertainty (robust finance):**
- Multiple ℙ's (Knightian uncertainty)
- Min-max pricing: sup_{ℙ ∈ 𝒫} inf_{ℚ ∈ EMM(ℙ)} 𝔼^ℚ[X]
- Connects to robust control theory

**2. Dynamic incompleteness:**
- Market completeness changes over time
- Information arrives → reduces uncertainty
- Applications: Credit risk, merger arbitrage

**3. Fractional Brownian motion:**
- Long memory (H ≠ 1/2) creates incompleteness
- No perfect hedge → arbitrage or multiple EMMs?
- Resolution: Enlarge filtration (mixed BM)

**4. Rough volatility:**
- Rough paths (H < 1/2) observed empirically
- Options smile steeper than standard models
- Consequences for hedging and completeness

**Connections:**
- Ch 14 (Girsanov): Changing measure IS choosing EMM
- Ch 18 (Americans): Multiple EMMs → optimal stopping becomes harder
- Ch 19 (Jumps): Jump models typically incomplete
- Ch 20 (Credit): Default events create incompleteness

**Philosophical Note:**

The FTAP is arguably the most important result in mathematical finance. It says:
```
Economics (no arbitrage) ⟺ Mathematics (martingale measure)
```

This bridge between real-world constraints and abstract probability is what makes quantitative finance possible.

**Reading List:**
- Harrison & Kreps (1979): Original paper (discrete time)
- Harrison & Pliska (1981): Continuous-time extension
- Delbaen & Schachermayer (1994): "A general version of the FTAP"
- Duffie (2001): Dynamic Asset Pricing Theory, Ch 6 (textbook treatment)

</details>

---

## 🎉 Phase 1 Complete!

You've now mastered the fundamental building blocks of risk-neutral pricing:
- **Exercises 15.1-15.3:** Practical arbitrage detection
- **Exercise 15.4:** Why simple NA isn't enough (NFLVR)
- **Exercise 15.5:** Arrow-Debreu state prices
- **Exercise 15.6:** SDF, ℚ, and their equivalence
- **Exercise 15.7:** Pricing operator properties
- **Exercise 15.8:** Binomial CRR model
- **Exercise 15.9:** Geometric intuition (separation)
- **Exercise 15.10:** Completeness via volatility
- **Exercise 15.11:** First FTAP (capstone)

**Next:** Part B (15.12-15.19) applies these concepts to Black-Scholes, numeraires, and incomplete markets.

---

**📋 [← Back to Chapter 15](../chapters/ch15_risk_neutral_pricing_fundamental_theorems.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md) | [Part B: Exercises 15.12-15.19 →](ch15_solutions_b.md) | [Part C: Exercises 15.20-15.23 →](ch15_solutions_c.md)**
