# Chapter 15: Risk-Neutral Pricing & Fundamental Theorems

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 14](ch14_change_of_measure_girsanov.md) | [Ch 16 →](ch16_feynman_kac_computational_pricing.md) | [💡 Solutions](../solutions/ch15_solutions_a.md)

**⏱️ Reading Time**: 6-8 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐⭐⭐⭐ (Fundamental Theorems are the deepest results in mathematical finance)
- Mathematical: ⭐⭐⭐⭐⭐ (measure theory, martingale theory, functional analysis required)
- Implementation: ⭐⭐☆☆☆ (theory more than implementation)
- Production: ⭐⭐⭐⭐☆ (arbitrage detection and no-arbitrage validation)

**🎯 Career Relevance**: 
- **Quant Researcher**: Essential - Theoretical foundation for all derivative pricing
- **Quant Trader**: Important - Understanding no-arbitrage principles and pricing bounds
- **Quant Developer**: Useful - Implementation follows from theoretical framework
- **Model Risk**: Essential - Validating no-arbitrage conditions and market completeness

**Prerequisites**: 
- Ch 14: Girsanov's Theorem (measure change fundamentals)
- Ch 6: Martingales (martingale representation)
- Ch 3: Measure Theory (Radon-Nikodym densities)

**After this chapter, you can claim on your CV**:
- "Applied Fundamental Theorems of Asset Pricing to verify no-arbitrage conditions in derivatives"
- "Implemented arbitrage detection algorithms for volatility surface validation and pricing bounds"

 ---
 
## Table of Contents

- [Learning Objectives](#learning-objectives)
- [Fast Path (10 minutes)](#fast-path-10-minutes)
- [Prerequisites](#prerequisites)
- [15.1: Arbitrage Notions and No-Arbitrage Conditions](#15-1-arbitrage-notions-and-no-arbitrage-conditions)
- [15.2: Discrete-Time Pricing – Arrow–Debreu, State Prices, and SDF](#15-2-discrete-time-pricing-arrowdebreu-state-prices-and-sdf)
- [15.3: Fundamental Theorems of Asset Pricing – Discrete and Continuous](#15-3-fundamental-theorems-of-asset-pricing-discrete-and-continuous)
- [15.4: Risk-Neutral Pricing, SDF Identity, and Numeraires](#15-4-risk-neutral-pricing-sdf-identity-and-numeraires)
- [15.5: Incomplete Markets and Pricing Bounds](#15-5-incomplete-markets-and-pricing-bounds)
- [15.6: Practice and Reality – Using the Framework](#15-6-practice-and-reality-using-the-framework)
- [Summary](#summary)
- [📋 Quick Reference Card](#quick-reference-card-chapter-15-risk-neutral-pricing-fundamental-theorems)
- [References](#references)
- [Exercises](#exercises)
- [Solutions to Exercises](#solutions-to-exercises)

<details>
<summary>Detailed section-by-section contents (legacy; anchors may be stale)</summary>

- [🎯 What You'll Discover](#learning-objectives)
- [15.1: Arbitrage Notions and No-Arbitrage Conditions](#section-15-1-arbitrage-notions-and-no-arbitrage-conditions)
  - [🍎 The Law of One Price: Why Unique Prices Must Exist](#the-law-of-one-price-why-unique-prices-must-exist)
  - [15.1.1: Arbitrage Definition and Types](#section-15-1-1-arbitrage-definition-and-types)
  - [15.1.2: No-Arbitrage (NA)](#section-15-1-2-no-arbitrage-na)
  - [15.1.3: Stronger Notions - NUPBR and NFLVR](#section-15-1-3-stronger-notions---nupbr-and-nflvr)
  - [📊 Summary Table: No-Arbitrage Conditions Hierarchy](#summary-table-no-arbitrage-conditions-hierarchy)
  - [15.1.4: Practical Diagnostics and Market Frictions](#section-15-1-4-practical-diagnostics-and-market-frictions)
  - [🏦 Practitioner Workflow: Daily Arbitrage Monitoring](#practitioner-workflow-daily-arbitrage-monitoring)
- [15.2: Discrete-Time Pricing – Arrow–Debreu, State Prices, and SDF](#section-15-2-discrete-time-pricing-arrowdebreu-state-prices-and)
  - [🎯 The Pricing Problem in Discrete Time](#the-pricing-problem-in-discrete-time)
  - [15.2.1: Arrow–Debreu State Prices](#section-15-2-1-arrowdebreu-state-prices)
  - [15.2.2: Linear Pricing Operator](#section-15-2-2-linear-pricing-operator)
  - [15.2.3: Stochastic Discount Factor (SDF)](#section-15-2-3-stochastic-discount-factor-sdf)
  - [15.2.4: Equivalence of Representations](#section-15-2-4-equivalence-of-representations)
- [15.3: Fundamental Theorems of Asset Pricing – Discrete and Continuous](#section-15-3-fundamental-theorems-of-asset-pricing-discrete-and)
  - [🎯 The Central Question: When Does Pricing Make Sense?](#the-central-question-when-does-pricing-make-sense)
  - [📚 For the Advanced Reader: Historical Development of FTAP](#for-the-advanced-reader-historical-development-of-)
  - [15.3.1: Discrete-Time FTAP](#section-15-3-1-discrete-time-ftap)
  - [15.3.2: Continuous-Time FTAP](#section-15-3-2-continuous-time-ftap)
  - [📊 Visual Understanding: Complete vs Incomplete Markets](#visual-understanding-complete-vs-incomplete-market)
  - [📊 Summary Table: Complete vs Incomplete Markets](#summary-table-complete-vs-incomplete-markets)
  - [15.3.3: Proof Sketch and Tools ](#section-15-3-3-proof-sketch-and-tools-ftap-003)
  - [📚 For the Advanced Reader: Functional Analysis Tools in FTAP](#for-the-advanced-reader-functional-analysis-tools-)
  - [15.3.4: Scope, Limitations, and When FTAP Fails](#section-15-3-4-scope-limitations-and-when-ftap-fails)
  - [📚 For the Advanced Reader: Large Financial Markets Theory](#for-the-advanced-reader-large-financial-markets-th)
- [15.4: Risk-Neutral Pricing, SDF Identity, and Numeraires](#section-15-4-risk-neutral-pricing-sdf-identity-and-numeraires)
  - [🎯 Two Ways to Price: Risk-Neutral vs SDF](#two-ways-to-price-risk-neutral-vs-sdf)
  - [15.4.1: Risk-Neutral Pricing Formula](#section-15-4-1-risk-neutral-pricing-formula)
  - [📊 Visual Comparison: Risk-Neutral ℚ vs Physical ℙ Measures](#visual-comparison-risk-neutral-ℚ-vs-physical-ℙ-mea)
  - [15.4.2: SDF Identity and Equivalence](#section-15-4-2-sdf-identity-and-equivalence)
  - [📊 Summary Table: Risk-Neutral vs SDF Pricing](#summary-table-risk-neutral-vs-sdf-pricing)
  - [15.4.3: Numeraires and Forward Measures](#section-15-4-3-numeraires-and-forward-measures)
  - [15.4.4: Sanity Checks and Inequalities](#section-15-4-4-sanity-checks-and-inequalities)
- [15.5: Incomplete Markets and Pricing Bounds](#section-15-5-incomplete-markets-and-pricing-bounds)
  - [🎯 When Pricing Isn't Unique](#when-pricing-isnt-unique)
  - [15.5.1: Incomplete Markets Defined](#section-15-5-1-incomplete-markets-defined)
  - [📊 Summary Table: Model Completeness](#summary-table-model-completeness)
  - [15.5.2: Multiple EMMs and Price Ranges](#section-15-5-2-multiple-emms-and-price-ranges)
  - [📊 Visualizing Multiple EMMs and Pricing Bounds](#visualizing-multiple-emms-and-pricing-bounds)
  - [15.5.3: Super-Replication](#section-15-5-3-super-replication)
  - [15.5.4: Utility-Based Pricing](#section-15-5-4-utility-based-pricing)
  - [15.5.5: Practical Guidance](#section-15-5-5-practical-guidance)
- [15.6: Practice and Reality – Using the Framework](#section-15-6-practice-and-reality-using-the-framework)
  - [15.6.1: Frictions and Real Markets](#section-15-6-1-frictions-and-real-markets)
  - [15.6.2: Diagnostics and Validation](#section-15-6-2-diagnostics-and-validation)
  - [🔍 Comprehensive Validation Framework](#comprehensive-validation-framework)
  - [🎯 Validation Checklist for Practitioners](#validation-checklist-for-practitioners)
  - [15.6.3: Model Selection and Calibration](#section-15-6-3-model-selection-and-calibration)
  - [🎯 Practitioner Workflow: Daily EMM Calibration](#practitioner-workflow-daily-emm-calibration)
  - [🔬 Model Risk Deep Dive: How Model Choice Affects ℚ Selection](#model-risk-deep-dive-how-model-choice-affects-ℚ-se)
  - [15.6.4: Common Misconceptions & Troubleshooting](#section-15-6-4-common-misconceptions-troubleshooting)
  - [🎯 Troubleshooting Decision Tree](#troubleshooting-decision-tree)
  - [📋 Pre-Flight Checklist: Before Pricing Any Derivative](#pre-flight-checklist-before-pricing-any-derivative)
- [Summary](#summary)
  - [🎯 Exercise Structure](#exercise-structure)
- [Section 15.1: Arbitrage Detection & No-Arbitrage Conditions](#section-15-1-arbitrage-detection-no-arbitrage-conditions)
- [Section 15.2: Discrete-Time Pricing—Arrow-Debreu, SDF, Linear Operator](#section-15-2-discrete-time-pricingarrow-debreu-sdf-linear-opera)
- [Section 15.3: Fundamental Theorems of Asset Pricing](#section-15-3-fundamental-theorems-of-asset-pricing)
- [Section 15.4: Risk-Neutral Pricing, SDF, Numeraires](#section-15-4-risk-neutral-pricing-sdf-numeraires)
- [Section 15.5: Incomplete Markets & Pricing Bounds](#section-15-5-incomplete-markets-pricing-bounds)
- [Section 15.6: Practice and Reality—Validation & Model Selection](#section-15-6-practice-and-realityvalidation-model-selection)
- [🎯 Capstone Exercise](#capstone-exercise)
- [📚 Solutions to Exercises](#solutions-to-exercises)

</details>

---


## Learning Objectives

By the end of this chapter, you will be able to:

- **🕵️ Detect arbitrage** by understanding the hierarchy of no-arbitrage conditions (NA, NUPBR, NFLVR) and their economic meaning
- **🧮 Master discrete-time pricing** using Arrow-Debreu state prices and stochastic discount factors with step-by-step examples
- **📜 State and interpret** the Fundamental Theorems of Asset Pricing—the "constitution" of derivative pricing
- **⚖️ Apply risk-neutral pricing** V₀ = e^{-rT}𝔼^ℚ[payoff] and understand why it's equivalent to SDF pricing
- **🎯 Handle incomplete markets** using pricing bounds, super-replication, and utility-based approaches
- **🔍 Diagnose arbitrage** using parity relationships and validate pricing in practice

---

## Fast Path (10 minutes)

- **FTAP I (existence)**: “No free lunch” (formally: NFLVR) ⟺ there exists an **equivalent (local) martingale measure** $\mathbb{Q}\\sim\\mathbb{P}$ under which discounted traded prices are (local) martingales.
- **FTAP II (uniqueness)**: **Completeness** ⟺ the EMM is **unique** ⟺ every payoff can be replicated (so price is unique).
- **Risk-neutral pricing (time 0)**: $V_0 = \\mathbb{E}^{\\mathbb{Q}}[e^{-rT} \\Phi_T]$ (for money-market numeraire).
- **Risk-neutral pricing (time t)**: $V_t = \\mathbb{E}^{\\mathbb{Q}}[e^{-r(T-t)} \\Phi_T \\mid \\mathcal{F}_t]$ (tower property does the heavy lifting).
- **Discrete-time intuition**: Arrow–Debreu **state prices** (or risk-neutral probabilities) are the finite-state version of $\mathbb{Q}$.
- **SDF identity**: Pricing can also be written under $\mathbb{P}$ as $V_0 = \\mathbb{E}^{\\mathbb{P}}[M_T \\Phi_T]$; $M_T$ and $\mathbb{Q}$ are two faces of the same dual object.
- **Incomplete markets**: multiple EMMs → **price interval**; use super-replication (upper bound), sub-replication (lower bound), or utility/indifference pricing.
- **Common pitfall**: confusing “expected return” ($\\mu$ under $\mathbb{P}$) with “pricing drift” ($r$ under $\mathbb{Q}$).

---

## Prerequisites

**What You Need to Know:**
- **Chapter 14**: Change of measure, Radon-Nikodym derivatives, Girsanov theorem (we'll reference these without re-derivation)
- **Chapter 6**: Martingales, conditional expectation, fair game interpretation
- **Chapter 4**: Conditional expectation properties, L² space structure
- **Chapter 3**: Measure theory, σ-algebras, probability spaces

**Don't Worry If:** You're not completely comfortable with all the measure theory. We'll build intuition first, then connect it to the rigorous mathematics.

---

**Concept Map: Fundamental Theorems of Asset Pricing (FTAP)**

This map shows the logical structure of FTAP—the "constitution" of derivative pricing. It connects economic concepts (no-arbitrage) to mathematical objects (measures and martingales).

```
                    FINANCIAL MARKET MODEL
                 (Assets: S₁, S₂, ..., Sₙ; Strategies: φ)
                              |
                              |
              ┌───────────────┴───────────────┐
              |                               |
       ECONOMIC QUESTION              MATHEMATICAL STRUCTURE
              |                               |
              ↓                               ↓
       No Arbitrage?                   Equivalent Martingale
    (Can't make money                 Measure (EMM) ℚ exists?
     from nothing)                    (Make prices martingales)
              |                               |
              └───────────────┬───────────────┘
                              |
                              ↓
                    ══════════════════════════
                    FIRST FUNDAMENTAL THEOREM
                    ══════════════════════════
                              |
                    No-arbitrage (NFLVR)
                              ⟺
                   EMM ℚ ~ ℙ exists such that
              discounted prices are ℚ-martingales
                              |
                              ↓
                    PRICING FORMULA WORKS:
              V₀ = e^(-rT) 𝔼^ℚ[Payoff at T]
                              |
                              |
              ┌───────────────┴───────────────┐
              |                               |
    COMPLETE MARKET?                   INCOMPLETE MARKET?
    (Can replicate any                 (Some payoffs cannot
     payoff with trading)               be replicated)
              |                               |
              ↓                               ↓
    ══════════════════════           ═══════════════════════
    SECOND FUNDAMENTAL                MULTIPLE EMMs exist
    THEOREM (COMPLETE)                ═══════════════════════
    ══════════════════════                    |
              |                               ↓
    Market complete ⟺              PRICING BOUNDS:
    EMM is UNIQUE                  [V_min, V_max]
              |                     Super-replication
              ↓                     + Utility pricing
    UNIQUE PRICE:                          |
    V = e^(-rT) 𝔼^ℚ[Payoff]               ↓
    (No ambiguity)              Price depends on risk
                                preferences & hedging
                                        constraints
```

**Key Insights from the Map**:

1. **First Fundamental Theorem (FTAP I)**:
   - Economic concept: No-arbitrage (can't get something for nothing)
   - Mathematical equivalent: Risk-neutral measure ℚ exists
   - Consequence: We CAN price (formula V₀ = e^(-rT)𝔼^ℚ[·] makes sense)

2. **Second Fundamental Theorem (FTAP II)**:
   - Economic concept: Market completeness (can hedge everything)
   - Mathematical equivalent: Risk-neutral measure ℚ is UNIQUE
   - Consequence: Price is UNIQUE (no ambiguity)

3. **The Hierarchy**:
   ```
   No FTAP violation → Can't price (arbitrage exists)
   FTAP I satisfied → Can price (range of valid prices)
   FTAP I + II satisfied → Unique price (complete market)
   ```

4. **Practical Implications**:
   - **Complete markets** (Black-Scholes world): Vanilla options have unique prices
   - **Incomplete markets** (real world): Exotic options → pricing bounds → model risk
   - **Arbitrage detection**: Check if EMM exists; if not → mispricing!

5. **The Girsanov Connection** (from Ch 14):
   - Girsanov provides the TOOL to construct the EMM ℚ
   - Change drift μ → r (stock becomes martingale under ℚ)
   - FTAP provides the THEORY (why EMM existence matters for pricing)

**Why This Structure Matters**:
- FTAP connects ECONOMICS (no free lunch) to MATHEMATICS (martingale measures)
- It's the foundation for ALL derivative pricing methods (PDE, Monte Carlo, trees)
- Understanding FTAP explains WHY Black-Scholes works (and when it doesn't)

---

<a id="section-151-arbitrage-notions"></a>
## 15.1: Arbitrage Notions and No-Arbitrage Conditions {#15-1-arbitrage-notions-and-no-arbitrage-conditions}

### 🍎 The Law of One Price: Why Unique Prices Must Exist

**Think of it like this:** You're at a farmers market where identical apples are being sold at different prices by different vendors. What would happen? You'd buy from the cheapest vendor and sell to the most expensive one, making risk-free profit. This is exactly what we mean by arbitrage in financial markets.

**The fundamental principle**: In a well-functioning market, identical payoffs must have identical prices. If they don't, someone can make money from nothing, which violates the basic economic principle that there's no such thing as a free lunch.

**Why this matters for derivatives:**
This isn't just a theoretical curiosity—it's the foundation of all derivative pricing. The Black-Scholes formula, the binomial model, and every other pricing method ultimately rely on this principle. When we say an option is "fairly priced," we mean its price is consistent with no-arbitrage.

**💡 Key Insight**: Arbitrage is like finding a USD 20 bill on the ground—if it's really there, someone will pick it up quickly. In efficient markets, arbitrage opportunities disappear almost instantly because traders exploit them.

<a id="section-15-1-1-arbitrage-definition"></a>
### 15.1.1: Arbitrage Definition and Types

**Step 1: What is Arbitrage?**

Let's break down arbitrage into simple, digestible pieces. Think of arbitrage as a "magic money machine" that violates the laws of economics.

** (arbitrage)**: A trading strategy is an arbitrage opportunity if it satisfies three conditions:
- **Prerequisite**: Trading strategies (Ch 11), Self-financing portfolios (Ch 11)
- **Used in**: FTAP (§15.3), No-arbitrage pricing (§15.4), Arbitrage detection (§15.6.2)
- **See also**: No-arbitrage conditions , Put-call parity (§15.1.4)

**Condition 1: Zero or negative initial cost** (V₀ ≤ 0)
- You don't pay anything to enter the strategy, OR
- You actually get paid to enter the strategy
- **Real-world analogy**: Like getting paid to take a free vacation

**Condition 2: Non-negative final payoff** (V_T ≥ 0 almost surely)
- You never lose money, no matter what happens
- "Almost surely" means with probability 1 (it's guaranteed)
- **Real-world analogy**: Like a bet where you can only win or break even

**Condition 3: Positive probability of profit** (P(V_T > 0) > 0)
- There's a real chance you make money
- Not just breaking even—actual profit is possible
- **Real-world analogy**: Like a lottery ticket that costs nothing but has a chance of winning

**🎯 Economic interpretation**: Arbitrage is "money from nothing" or "risk-free profit with no initial investment."

**⚠️ Why arbitrage is impossible in efficient markets**: If such opportunities existed, everyone would exploit them until they disappeared. The very act of exploiting arbitrage eliminates it.

**Step 2: Let's Find Arbitrage in Action**

Let's work through a concrete example step by step. We'll set up a simple market and see if we can find arbitrage.

**Our Simple Market Setup:**
- **Assets**: 
  - Bond: costs $1.00, pays$1.05 in both states (5% risk-free rate)
  - Stock: costs USD 100, pays USD 90 in recession or USD 140 in boom
- **States**: Recession (40% chance), Boom (60% chance)

**Step 2a: Check if something looks suspicious**
The expected stock return is:
𝔼[S₁] = 0.4 × USD 90 + 0.6 × USD 140 = USD 36 + USD 84 = USD 120

But the stock costs USD 100, so the expected return is 20%, while the risk-free rate is only 5%. This suggests the stock might be underpriced, but let's construct an arbitrage portfolio to be sure.

**Step 2b: Try to construct arbitrage**

**Attempt 1: Simple leverage**
- Buy 1 share of stock: cost = USD 100, payoff = (USD 90, USD 140)
- Borrow $100 at 5%: cost = -$100, payoff = (-$105, -$105)
- **Net portfolio**: cost = USD 0, payoff = (-USD 15, USD 35)

**Analysis**: This portfolio has zero cost but positive expected payoff! However, it's not quite arbitrage because we can lose USD 15 in the recession state. Remember, arbitrage requires non-negative payoff in ALL states.

**Attempt 2: More leverage**
- Buy 2 shares of stock: cost = USD 200, payoff = (USD 180, USD 280)
- Borrow $200 at 5%: cost = -$200, payoff = (-$210, -$210)
- **Net portfolio**: cost = USD 0, payoff = (-USD 30, USD 70)

**Analysis**: Still not arbitrage. We're losing even more in the recession state.

**Step 2c: The key insight**
The issue is that we need the payoff to be non-negative in all states. In this simple model, there might not be arbitrage—the prices could be consistent with some risk-neutral probabilities. This is actually a good thing! It means the market is functioning properly.

**💡 Learning moment**: Not every market has arbitrage. Sometimes prices are fair, and that's exactly what we want to detect.

**Step 3: Types of Arbitrage**

** (strong arbitrage)** vs ** (weak arbitrage)**:

**Strong arbitrage**: V₀ = 0, V_T ≥ 0 a.s., V_T > 0 with positive probability
- You pay nothing upfront
- You never lose money
- You have a chance to make money
- **Analogy**: Like a free lottery ticket that can only win or break even

**Weak arbitrage**: V₀ < 0, V_T ≥ 0 a.s.
- You get paid upfront (negative cost)
- You never lose money
- **Analogy**: Like getting paid to take a free vacation that can only be good or neutral

**Why the distinction matters**: For technical conditions in theorems. Strong arbitrage is more restrictive but easier to work with mathematically.

**Step 4: Real-World Arbitrage Example**

Let's see a real arbitrage opportunity using put-call parity—one of the most important relationships in options trading.

**The Setup:**
- Stock: S = USD 100
- Strike: K = USD 100  
- Call: C = USD 11
- Put: P = USD 8
- Risk-free rate: r = 5%
- Time to expiry: T = 1 year

**Step 4a: Check put-call parity**
**Put-call parity** says: C - P = S - Ke^{-rT}

Let's check both sides:
- **Left side**: C - P = USD 11 - USD 8 = USD 3
- **Right side**: S - Ke^{-rT} = USD 100 - USD 100e^{-0.05} = USD 100 - USD 95.12 = USD 4.88

**The parity is violated!** The call is underpriced relative to the put.

**Step 4b: Construct the arbitrage strategy**
1. **Buy the call** (cost = USD 11)
2. **Sell the put** (receive = USD 8)  
3. **Sell the stock short** (receive = USD 100)
4. **Lend $95.12** at 5% (cost =$95.12)

**Net initial cost**: $11 -$8 - $100 +$95.12 = -$1.88 (we get paid$1.88!)

**Step 4c: Verify the payoff at maturity**

Let's check both possible scenarios at time T:

**Scenario 1: Stock rises (S_T > USD 100)**
| Position | Payoff |
|----------|--------|
| Long call (K=100) | S_T - 100 |
| Short put (K=100) | 0 (expires worthless) |
| Short stock | -S_T (must buy back) |
| Bond (lent $95.12) | +$100 (principal + interest) |
| **Net payoff** | (S_T - 100) + 0 - S_T + 100 = **USD 0** |

**Scenario 2: Stock falls (S_T ≤ USD 100)**
| Position | Payoff |
|----------|--------|
| Long call (K=100) | 0 (expires worthless) |
| Short put (K=100) | -(100 - S_T) (must pay) |
| Short stock | -S_T (must buy back) |
| Bond (lent $95.12) | +$100 (principal + interest) |
| **Net payoff** | 0 - (100 - S_T) - S_T + 100 = **USD 0** |

**🎯 Result**: 
- **Initial cash flow**: +USD 1.88 (we get paid upfront!)
- **Final payoff**: USD 0 in ALL possible scenarios
- **This is textbook arbitrage**: Risk-free profit with no capital required

**Verification using put-call parity**:
The theoretical relationship says: C - P = S - Ke^{-rT}
- **Theoretical**: 4.88 (right side)
- **Market**: 3.00 (left side)  
- **Mispricing**: USD 1.88, which is exactly our arbitrage profit!

**💡 Why this matters**: Put-call parity violations are rare in liquid markets because traders exploit them immediately. When you see violations in real data, check for:
- Transaction costs (bid-ask spreads)
- Dividend payments (our formula assumes no dividends)
- Early exercise features (this is for European options only)
- Stale prices or data errors

---

> **💡 Interview Spotlight — Derive and explain put-call parity: $C - P = S - Ke^{-rT}$**
>
> **🎯 60-Second Answer**: **Put-call parity** $C - P = S - Ke^{-rT}$ relates European call and put prices for same strike $K$ and maturity $T$. It's a **no-arbitrage relationship** (not model-dependent—holds under any pricing model). **Intuition**: Long call + short put $(C - P)$ replicates a forward contract $(S - Ke^{-rT})$. If violated, construct arbitrage: buy cheap side, sell expensive side. **Proof**: Both portfolios have identical payoff at $T$ ($S_T - K$), so by no-arbitrage they must have same value today. **Extensions**: With dividends ($q$): $C - P = Se^{-qT} - Ke^{-rT}$; American options: inequalities become bounds, not equalities.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. **Portfolio A**: Long call $C$ + lend $Ke^{-rT}$ (invest strike PV at risk-free rate)
> 2. **Portfolio B**: Long stock S + long put P
> 3. **Payoffs at T**: (A) max(S_T-K,0) + K = max(S_T,K); (B) S_T + max(K-S_T,0) = max(S_T,K) → identical!
> 4. **No-arbitrage**: Identical payoffs → identical prices: $C + Ke^{-rT} = S + P \Rightarrow C - P = S - Ke^{-rT}$ ✓
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Does put-call parity require any pricing model?  
>   **A**: No—it's pure no-arbitrage (replication); holds in Black-Scholes, Heston, jump-diffusion, any model; only requires no-arbitrage and European exercise
> - **Q**: What changes with dividends?  
>   **A**: Stock worth less by dividend PV; $C - P = Se^{-qT} - Ke^{-rT}$ where $q$ is continuous dividend yield
> - **Q**: Does it hold for American options?  
>   **A**: No (early exercise changes payoffs); instead get inequalities: $S - K \le C_A - P_A \le S - Ke^{-rT}$ (bounds, not equality)
>
> **✓ Sanity Checks** (Do This at the Board):
> - **At-the-money (S=K=100, r=5%, T=1yr)**: $C - P$ should equal USD 100 - 100e^{-0.05} = USD 4.88 (independent of volatility sigma)
> - **Rearrange for synthetics**: Long call = long put + long stock - bond ($C = P + S - Ke^{-rT}$); or synthetic stock: $S = C - P + Ke^{-rT}$
> - **Box spread**: Combine two strikes $K_1 \\lt K_2$: $(C(K_1)-C(K_2)) - (P(K_1)-P(K_2)) = e^{-rT}(K_2-K_1)$; if violated → arbitrage
> - **Currency options**: For FX, replace $S$ with forward $F_0 = S_0e^{(r_d-r_f)T}$: $C - P = e^{-r_d T}(F_0 - K)$
>
> **⚠️ Production Gotcha**: **Transaction costs invalidate “arbitrage” signals**. Put-call parity is an equality in frictionless theory, but in real markets you only get **bounds** once you respect bid/ask, financing spreads, dividends, and (for Americans) early exercise. Trading every apparent parity “violation” is a reliable way to donate P&L to the spread. **Fix**: (1) Adjust parity for dividends (ex-div schedule), (2) use simultaneous bid/ask (not stale last trades), (3) require a violation meaningfully larger than total execution + financing costs, (4) handle American exercise correctly, (5) verify all legs are actually tradeable. Rule: **Parity defines no-arb bounds bid(C-P) \le S-Ke^{-rT} \le ask(C-P)**, not point equality.

---

<a id="section-15-1-2-no-arbitrage"></a>
### 15.1.2: No-Arbitrage (NA)

**Step 5: What is No-Arbitrage?**

** (no_arbitrage)**: A market satisfies the no-arbitrage condition if no trading strategy satisfies the arbitrage conditions.

**🎯 Economic meaning**: No free lunches; markets are efficient in the sense that you can't make money without taking risk.

**The Law of One Price** as a consequence of NA:
If two assets have identical payoffs X_T = Y_T almost surely, then they must have identical prices X_0 = Y_0. Otherwise, you could buy the cheaper one and sell the more expensive one, making risk-free profit.

**💡 Think of it like this**: In a well-functioning market, identical things must have identical prices. If they don't, someone will exploit the difference until it disappears.

**Step 6: Binomial Model with NA Condition**

Let's see how no-arbitrage works in the simplest possible model—the binomial model.

**Our Setup:**
- Stock: S₀ = 100, moves to either uS₀ = 120 or dS₀ = 90
- Bond: B₀ = 1, pays B₁ = 1.05 in both states
- Risk-neutral probability: q (probability of up move)

**The NA condition**: We need 0 < q < 1 for no arbitrage.

**Step 6a: Why q > 0?**
If q = 0, the stock always goes down. Let's see what happens:

**Attempt 1: Simple strategy**
- Buy the bond (cost = 1, payoff = 1.05)
- Sell the stock short (receive = 100, payoff = -90)
- Net: cost = -99, payoff = 1.05 - 90 = -88.95

This is not arbitrage (negative payoff), but let's try a more sophisticated approach:

**Attempt 2: Sophisticated strategy**
- Buy the bond (cost = 1, payoff = 1.05)  
- Sell short 1.05/90 ≈ 0.0117 shares (receive = 1.17, payoff = -1.05)
- Net: cost = -0.17, payoff = 0

**This is weak arbitrage!** We get paid 17 cents and have zero payoff.

**Step 6b: Why q < 1?**
If q = 1, the stock always goes up. Let's see what happens:

**Attempt 1: Simple strategy**
- Sell the bond short (receive = 1, payoff = -1.05)
- Buy the stock (cost = 100, payoff = 120)
- Net: cost = 99, payoff = 120 - 1.05 = 118.95

This is not arbitrage (large positive cost), but we can scale it down:

**Attempt 2: Sophisticated strategy**
- Buy 1.05/120 ≈ 0.00875 shares (cost = 0.875, payoff = 1.05)
- Sell the bond short (receive = 1, payoff = -1.05)
- Net: cost = -0.125, payoff = 0

**Again, weak arbitrage!** We get paid 12.5 cents today and have zero payoff at T.

**🎯 Conclusion**: For no arbitrage, we need 0 < q < 1, which means the risk-neutral probability must be strictly between 0 and 1.

**💡 Key insight**: The risk-neutral probability can't be 0 or 1 because that would make the market predictable, creating arbitrage opportunities.

---

> **💡 Interview Spotlight — Derive risk-neutral probabilities in the binomial model**
>
> **🎯 60-Second Answer**: **Binomial model** has stock moving S₀ → {uS₀, dS₀} with bond growing at rate r. **Risk-neutral probability** q is determined by no-arbitrage: discounted stock must be martingale under ℚ. **Derivation**: 𝔼ℚ[S₁] = S₀e^r → q·uS₀ + (1-q)·dS₀ = S₀e^r → q = (e^r - d)/(u - d). **No-arbitrage constraints**: 0 < q < 1 requires d < e^r < u (stock can't dominate bond or vice versa). **Completeness**: Binomial is complete (2 states, 2 assets) → unique ℚ. Used for: American options (backward induction), convergence to Black-Scholes (Cox-Ross-Rubinstein).
>
> **📝 Whiteboard Derivation** (5 steps):
> 1. **Setup**: S₀=100, u=1.2 (up to 120), d=0.9 (down to 90), r=5% per period
> 2. **Martingale condition**: Discounted stock is ℚ-martingale: 𝔼ℚ[S₁/e^r] = S₀/e^r → 𝔼ℚ[S₁] = S₀e^r
> 3. **Expand expectation**: q·(uS₀) + (1-q)·(dS₀) = S₀e^r → S₀[q·u + (1-q)·d] = S₀e^r
> 4. **Solve for q**: q·u + d - q·d = e^r → q(u-d) = e^r - d → q = (e^r - d)/(u - d)
> 5. **Plug in numbers**: q = (1.05 - 0.9)/(1.2 - 0.9) = 0.15/0.30 = **0.50** (50-50 risk-neutral probability) ✓
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: What happens if q ≤ 0 or q ≥ 1?  
>   **A**: Arbitrage exists! If q≤0, bond dominates stock (short stock, buy bond); if q≥1, stock dominates bond (borrow, buy stock); no-arb requires d < e^r < u ⟺ 0 < q < 1
> - **Q**: Is the binomial model complete?  
>   **A**: Yes—2 states (up/down), 2 assets (stock, bond) → can replicate any payoff; ℚ unique; portfolio Δ·stock + β·bond can match any (Φ_u, Φ_d)
> - **Q**: How does binomial converge to Black-Scholes?  
>   **A**: Cox-Ross-Rubinstein: set u=e^(σ√Δt), d=e^(-σ√Δt), r_Δt = rΔt; as Δt→0, binomial → continuous GBM, prices → Black-Scholes; convergence rate O(1/√N)
>
> **✓ Sanity Checks** (Do This at the Board):
> - **Risk-neutral drift**: 𝔼ℚ[S₁] = qS₀u + (1-q)S₀d = S₀[0.5×1.2 + 0.5×0.9] = 1.05S₀ = S₀e^r ✓ (stock grows at risk-free rate under ℚ)
> - **Option pricing**: Call K=100: Φ_u=20, Φ_d=0; C = (1/(1+r))[q·20 + (1-q)·0] = (1/1.05)×0.5×20 = **USD 9.52** (using one-period discount 1/1.05)
> - **Replication**: Δ = (Φ_u - Φ_d)/(uS₀ - dS₀) = (20-0)/(120-90) = 20/30 ≈ 0.667; bond holdings β = -(Δ·dS₀)/(105) = -60/105 ≈ -0.571 (units of bond with face 100, payoff 105); verify: up: 0.667×120 - 0.571×105 ≈ 20 ✓, down: 0.667×90 - 0.571×105 ≈ 0 ✓
> - **No-arb bounds**: Must have d < e^r < u; here 0.9 < 1.05 < 1.2 ✓; if u=1.04 < e^r=1.05, arbitrage (buy bond short stock)
>
> **⚠️ Production Gotcha**: **American options need an actual tree (or PDE), not a one-step expectation**. A common mistake is to treat an American option like a one-step binomial payoff: that gives a **European** price. American options require **multi-period backward induction** with early exercise at every node: $V_t = \\max(\\mathrm{intrinsic}_t, e^{-r\\Delta t}[qV_u+(1-q)V_d])$. **Fix**: (1) build a sufficiently fine tree (or solve the PDE), (2) check convergence as $N$ increases, (3) remember the key exception: American calls on non-dividend stocks equal Europeans (no early exercise), but puts or dividend-paying underlyings generally do not.

---

<a id="section-15-1-3-stronger-notions"></a>
### 15.1.3: Stronger Notions - NUPBR and NFLVR

**Step 7: Why We Need Stronger Conditions**

In continuous time, the simple no-arbitrage condition may be too weak. We need stronger conditions to ensure our pricing theorems work.

**🤔 The Problem**: In continuous time, you can construct sneaky strategies that aren't quite arbitrage but come arbitrarily close. Think of them as "almost free money" schemes.

** (no unbounded profit with bounded risk)**:

**🎰 Motivation**: The "doubling strategy" problem
Imagine a casino game where you can bet any amount. You could:
- Bet $1, lose, bet$2, lose, bet $4, lose, bet$8, win
- You've lost $1+$2+$4 =$7, but won $8, so you're up$1
- But what if you lose 10 times in a row? You'd need to bet USD 1,024!

**Definition**: No sequence of trading strategies exists with:
- Uniformly bounded downside risk (you can't lose more than a fixed amount)
- Unbounded upside potential (but you could make unlimited money)

**🎯 Economic interpretation**: You can't get "free options" from trading. Every strategy that might make a lot of money must also risk losing a lot of money.

**When it matters**: Models with bubbles, non-locally bounded processes, or when you allow strategies that can lose infinite amounts.

** (no free lunch with vanishing risk)**:

**🎯 Motivation**: The Fundamental Theorem of Asset Pricing requires NFLVR in continuous time, not just NA.

**Definition (intuitive)**: No sequence of "almost arbitrage" strategies exists that converges to true arbitrage.

**🔍 Technical definition**: No sequence of strategies exists with:
- Initial cost approaching 0 (getting cheaper and cheaper)
- Final payoff approaching a non-negative random variable (always non-negative in the limit)
- The limiting payoff is positive with positive probability (real chance of profit)

**Link to separating hyperplane theorem**: NFLVR ensures that the set of attainable payoffs and the set of non-negative payoffs can be separated by a hyperplane. This hyperplane defines the pricing functional.

**📊 Hierarchy (weakest → strongest)**: NA < NUPBR < NFLVR

**Visual representation**:
```
NA (No Arbitrage)
  ↓ (stronger)
NUPBR (No Unbounded Profit with Bounded Risk)  
  ↓ (stronger)
NFLVR (No Free Lunch with Vanishing Risk)
```

**🎯 When to use each**:
- **Discrete time**: NA is sufficient (like our binomial model)
- **Continuous time**: Need NFLVR for FTAP (like Black-Scholes)
- **General semimartingales**: NUPBR is often appropriate

**💡 Think of it like this**: 
- NA: "No free money"
- NUPBR: "No free money, even with clever strategies"
- NFLVR: "No free money, even with infinitely clever strategies"

---

### 📊 Summary Table: No-Arbitrage Conditions Hierarchy

| Condition | Definition | When Used | Example Violation | Strength |
|-----------|------------|-----------|-------------------|----------|
| **NA** (No Arbitrage) | No strategy with V₀≤0, V_T≥0 a.s., P(V_T>0)>0 | Discrete time, finite states | Negative state price φᵢ < 0 | Weakest |
| **NUPBR** (No Unbounded Profit with Bounded Risk) | No sequence with uniformly bounded downside, unbounded upside | General semimartingales, bubbles | Admissibility too loose (e.g., allows doubling-type pathologies) | Medium |
| **NFLVR** (No Free Lunch with Vanishing Risk) | No sequence converging to arbitrage | Continuous time, FTAP | Sequence of strategies → arbitrage in limit | Strongest |
| **Hierarchy** | NA < NUPBR < NFLVR | (weakest → strongest) | — | Increasing restrictions |

**Key insight**: NFLVR is the "right" condition for continuous-time FTAP—it rules out both outright arbitrage and sneaky limiting strategies that converge to arbitrage.

---

> **💡 Interview Spotlight — Define arbitrage precisely and explain the no-arbitrage hierarchy**
>
> **🎯 60-Second Answer**: **Arbitrage** is a self-financing trading strategy with V₀ ≤ 0 (no upfront cost or receive money), V_T ≥ 0 a.s. (never lose), and ℙ(V_T > 0) > 0 (positive chance of profit)—a "free lunch". The **no-arbitrage hierarchy** has three levels: (1) **NA (No Arbitrage)**: no outright arbitrage (sufficient for discrete time); (2) **NUPBR (No Unbounded Profit with Bounded Risk)**: rules out “bounded downside / unbounded upside” sequences; (3) **NFLVR (No Free Lunch with Vanishing Risk)**: rules out sequences converging to arbitrage (required for continuous-time FTAP). Strength increases as you go down: NA < NUPBR < NFLVR.
>
> **📝 Whiteboard Derivation** (4 steps for detecting arbitrage):
> 1. Check put-call parity: C - P should equal S - Ke^(-rT); violation → arbitrage
> 2. Example: C=$11, P=$8, S=$100, K=$100, r=5%, T=1yr → C-P=3 but S-Ke^(-rT)=4.88 (mispricing!)
> 3. Arbitrage strategy: Buy call, sell put, short stock, lend 95.12 → net cash inflow USD 1.88 today
> 4. Verify payoff: At maturity, portfolio nets zero in both cases (S_T>K or S_T≤K) → risk-free USD 1.88 profit ✓
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Why isn't NA sufficient for continuous-time FTAP?  
>   **A**: Continuous time allows "almost arbitrage" sequences (doubling strategies, bubble strategies) that aren't NA violations but converge to arbitrage; NFLVR rules these out
> - **Q**: What's an example of NUPBR violation?  
>   **A**: Doubling strategy (martingale betting): bet USD 1, if lose bet USD 2, USD 4, USD 8...; bounded downside (max loss from any starting point), unbounded upside (always recover + USD 1)
> - **Q**: Can you have NA but violate NFLVR?  
>   **A**: Yes—construct a sequence of strategies (θⁿ) with cost→0, payoff→non-negative r.v.; individually no arbitrage, but limit is arbitrage
>
> **✓ Sanity Checks** (Do This at the Board):
> - Put-call parity: If violated, construct: long underpriced side, short overpriced side, hedge with stock/bond → zero final payoff, non-zero initial cash
> - Box spread arbitrage: For strikes K₁<K₂, (C(K₁)-C(K₂)) - (P(K₁)-P(K₂)) must equal e^(-rT)(K₂-K₁); deviation → arbitrage
> - Convexity: C(K) must be convex in K (butterfly spread ≥ 0); violation means negative butterfly price → arbitrage
> - Time value: Call price C(T₁) ≤ C(T₂) for T₁<T₂ (longer maturity more valuable); if reversed → calendar arbitrage
>
> **⚠️ Production Gotcha**: **Stale quotes** create fake arbitrage. Put-call parity (and other static arb checks) only make sense if all legs are priced off **synchronized** and **tradeable** quotes. If calls are live but puts are stale (or vice versa), you can “detect” dozens of arbs that disappear as soon as the lagging book updates—after you’ve already paid spreads and slippage. **Fix**: (1) timestamp every quote, (2) require call/put legs within a tight freshness window, (3) block trading when markets are crossed/illiquid or quotes are one-sided, (4) backtest the detector on truly synchronized data. Rule: if you detect many arbs in liquid names, assume **data quality** until proven otherwise.

---

<a id="section-15-1-4-practical-diagnostics"></a>
### 15.1.4: Practical Diagnostics and Market Frictions

**Step 8: How to Detect Arbitrage in Real Markets**

Now that we understand arbitrage theoretically, let's see how to detect it in practice using parity relationships.

**🔍 Parity relationships as arbitrage tests**:

**Put-call parity**: C - P = S - Ke^{-rT} (for European options, no dividends)

**Illustrative example with bid-ask spreads**: SPX options (snapshot, Oct 2024)
- **Spot**: S = 5,850.50
- **Risk-free rate**: r = 4.75% (3-month Treasury)
- **Expected dividends**: 2.1% annualized
- **Expiration**: 30 days (T = 0.0822 years)

**Put-call parity check across strikes** (with bid-ask spreads):

| Strike | Call Bid | Call Ask | Put Bid | Put Ask | Parity Check | Status |
|--------|----------|----------|---------|---------|--------------|--------|
| 5,800 | 95.80 | 96.40 | 38.60 | 39.20 | |
| 5,850 | 70.20 | 70.90 | 62.80 | 63.50 | (analyzed below) | ✓ |
| 5,900 | 48.30 | 49.00 | 91.40 | 92.20 | |
| 5,950 | 31.50 | 32.20 | 124.80 | 125.60 | |

**Detailed analysis for K = 5,850 (ATM)**:

**Step 1: Calculate theoretical parity**

Adjust for dividends: S e^{-qT} − K e^{-rT}
- Dividend yield: q = 2.1% annualized
- Risk-free rate: r = 4.75%

Theoretical parity:
C − P = S e^{-qT} − K e^{-rT}
     ≈ 5,850.50 × e^{−0.021×0.0822} − 5,850 × e^{−0.0475×0.0822}
     ≈ 5,840.41 − 5,827.20
     = **≈USD 13.21**

**Step 2: Check market prices**

Using mid-prices:
- Call mid = (70.20 + 70.90)/2 = 70.55
- Put mid = (62.80 + 63.50)/2 = 63.15
- Market parity: C - P = 70.55 - 63.15 = **USD 7.40**

**Difference**: 13.21 − 7.40 = **USD 5.81** mid-price mispricing.

**Step 3: Check if arbitrage exists after transaction costs**

**Theoretical arbitrage strategy** (since C − P (market) < theoretical: buy the cheap synthetic options-forward, sell the expensive synthetic spot-forward):
- Buy call at ask: pay 70.90
- Sell put at bid: receive 62.80
- Short stock at bid: receive 5,850.50, but owe the 30-day dividend (PV ≈ S(1 − e^{−qT}) ≈ USD 10.10)
- Lend discounted strike K e^{−rT}: pay 5,827.20

**Realizable PV edge** (after bid-ask on options): mid-violation USD 5.81 − bid-ask round-trip on call+put USD 0.70 ≈ **USD 5.11**.

**Transaction costs (additional, beyond bid-ask already netted above)**:
- Stock execution: ~0.01% × 5,850.50 ≈ USD 0.59
- Options commission: 2 × USD 0.15 per contract ≈ USD 0.30
- Stock-loan / financing spread (period, not annual): ~USD 5.83
- Dividend-capture uncertainty (announced vs actual): ±USD 2.00
- **Total additional costs**: ≈ USD 8.72

**Net P&L**: Edge USD 5.11 − costs USD 8.72 ≈ **−USD 3.61** (loss). The apparent mispricing isn't large enough to overcome trading frictions → **No actionable arbitrage**.

**🎯 Key insight**: Apparent parity violations often disappear when you account for:
1. **Bid-ask spreads**: Options have ≈USD 0.60-0.70 spreads
2. **Dividend uncertainty**: SPX dividends aren't perfectly predictable
3. **Financing spreads**: Borrow rate ≠ lend rate for most participants
4. **Early exercise premium**: Though SPX is European-style, American-style SPY has similar violations
5. **Liquidity**: Market-moving trades affect prices

**📊 Practical monitoring**: Traders monitor parity violations > 2× bid-ask spread as potential opportunities.

**📊 Spot-forward parity**: F = S₀e^{(r-q)T}

**Illustrative example**: S&P 500 E-mini futures (ticker: `ES`, snapshot, Oct 2024)
- **Spot (SPX)**: 5,850.50
- **December 2024 futures** (62 days): 5,859.25
- **March 2025 futures** (152 days): 5,883.00
- **Risk-free rate**: r = 4.75%
- **Dividend yield**: q = 2.1% (estimated from index components)

**Check December futures** (T = 62/365 = 0.1699):
- Theoretical: F = 5,850.50 × e^{(0.0475-0.021)×0.1699} = 5,850.50 × e^{0.0045} = 5,876.80
- Market: 5,859.25
- **Basis**: 5,859.25 - 5,876.80 = **-USD 17.55** (futures underpriced)

**Check March futures** (T = 152/365 = 0.4164):
- Theoretical: F = 5,850.50 × e^{(0.0475-0.021)×0.4164} = 5,850.50 × e^{0.0110} = 5,915.30
- Market: 5,883.00
- **Basis**: 5,883.00 - 5,915.30 = **-USD 32.30** (futures underpriced)

**Why the underpricing?**
1. **Dividend timing uncertainty**: Actual ex-div dates may differ from estimates
2. **Financing costs**: Institutional funding rates vary; not all participants can borrow at Treasury rates
3. **Convenience yield**: Futures provide leverage and ease of trading
4. **Supply/demand imbalance**: More hedgers shorting futures than going long

---

> **💡 Interview Spotlight — Explain market frictions and why arbitrage bounds exist**
>
> **🎯 60-Second Answer**: **Market frictions** are real-world costs that prevent perfect arbitrage, creating **no-arbitrage bounds** rather than exact prices. Key frictions: (1) **Bid-ask spreads** (buy high, sell low → round-trip cost), (2) **Transaction costs** (commissions, exchange fees), (3) **Financing spreads** (borrow rate > lend rate), (4) **Short-sale constraints** (borrow fees, hard-to-borrow stocks), (5) **Discrete trading** (can't rehedge continuously). **Result**: "Arbitrage-free" becomes interval [V_min, V_max], not point V₀. **Example**: Put-call parity C-P=S-Ke^(-rT) becomes inequality: (C-P)_bid - spread ≤ S-Ke^(-rT) ≤ (C-P)_ask + spread. **Practical**: Traders monitor violations > 2-3× bid-ask spread as actionable arbitrage.
>
> **📝 Whiteboard Derivation** (4 steps for put-call parity with frictions):
> 1. **Theoretical**: C-P = S-Ke^(-rT); if violated, construct arbitrage (buy underpriced side, sell overpriced side)
> 2. **Reality**: Buy at ask, sell at bid; C_ask-P_bid vs S_bid-Ke^(-rT); round-trip cost = spread_C + spread_P + spread_S
> 3. **Example**: C_mid=70.55, P_mid=63.15, S=5850, K=5850, spread≈$0.70; apparent violation $5.81
> 4. **After costs**: Transaction costs (USD 9) exceed mispricing (USD 5) → no actionable arbitrage; parity holds within bounds ✓
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: What's the largest friction in practice?  
>   **A**: Depends on market; in equities: bid-ask spreads + short-sale costs (borrow fees 0.1%-20%/yr); in rates: financing spreads; in FX: rollover costs
> - **Q**: How do market makers profit from frictions?  
>   **A**: Capture bid-ask spread by providing liquidity; hedge to stay market-neutral; profit from turnover (volume × spread), not from directional bets
> - **Q**: Can frictions eliminate arbitrage completely?  
>   **A**: For small mispricings yes (noise within bounds); large violations (fat fingers, flash crashes) still exploitable if you can act fast
>
> **✓ Sanity Checks** (Do This at the Board):
> - **Bid-ask bounds**: For any asset, V_bid ≤ V_theory ≤ V_ask; if V_theory outside [bid, ask], arbitrage exists (ignoring other frictions)
> - **Put-call parity bounds**: C_ask - P_bid - spread ≤ S - Ke^(-rT) ≤ C_bid - P_ask + spread (no arb if true)
> - **Financing spread**: If borrow rate r_b and lend rate r_l with r_b > r_l, forward bounds: Se^((r_l-q)T) ≤ F ≤ Se^((r_b-q)T)
> - **Short-sale cost**: For hard-to-borrow stock (e.g., meme stocks), borrow fee b = 50%/yr → C-P ≥ S-Ke^(-rT) - bST (put-call parity relaxed)
>
> **⚠️ Production Gotcha**: **Ignoring short-sale costs blows up “arb” backtests**. Any strategy that is short volatility and delta-hedged is often implicitly **short stock** at some point, so borrow fees matter. If you backtest with “free shorting” but trade names that become hard-to-borrow, borrow costs can easily dominate the option edge. **Fix**: (1) Check stock loan availability/fees before trading, (2) include borrow cost in hedge P&L (roughly +b·S·dt when short), (3) for hard-to-borrow names consider skipping or using a synthetic short (put-call parity), (4) monitor borrow fees daily (they can spike sharply). **Lesson**: theoretical arbitrage ≠ practical arbitrage; frictions (especially dynamic ones like borrow) can flip sign.

---
5. **Roll costs**: Near-expiry contracts may trade at discount

**💡 Practical implication**: The negative basis creates an opportunity for **cash-and-carry arbitrage**:
- Buy SPX basket (all 500 stocks)
- Sell futures
- Collect dividends and capture basis
- Unwind at expiry

However, execution costs (buying 500 stocks, rebalancing, dividend capture) often exceed the basis, so only large institutions can profitably exploit this.

### 🏦 Practitioner Workflow: Daily Arbitrage Monitoring

**Real-world perspective**: How do trading desks actually detect and exploit arbitrage opportunities?

**Time**: Daily, starting pre-market (6:30 AM ET for US equities)

**Step 1: Pre-Market Data Collection** (6:30-7:00 AM)
- **Pull overnight option prices**: Bid, ask, last trade, implied volatility for all listed strikes/maturities
- **Update underlying prices**: Stock spot, index levels, futures prices
- **Refresh risk-free rates**: SOFR, Treasury yields, repo rates for multiple tenors
- **Update dividend expectations**: Check for announcements, ex-div dates, special dividends
- **Data sources**: Bloomberg (OMON), FactSet, exchange feeds (OPRA for US options)

**Step 2: Systematic Parity Checks** (7:00-7:30 AM)

**Put-Call Parity Scan**:
```
For each (strike K, maturity T):
    deviation = |C_bid - P_ask - S + K·e^{-rT}| or |C_ask - P_bid - S + K·e^{-rT}|
    threshold = 3 × max(bid-ask spread of call, bid-ask spread of put)
    
    If deviation > threshold:
        Flag as potential arbitrage
        Priority = (deviation - threshold) × open_interest × liquidity_score
```

**Typical findings** (SPX options):
- **~200 strike/maturity combinations** scanned daily
- **5-10 violations** flagged (deviation > 3× spread)
- **1-2 actionable opportunities** per week after filtering

**Forward-Spot Parity Check**:
```
For each futures contract:
    basis = F_market - S_spot × e^{(r-q)×T}
    cost_to_carry = (bid-ask_futures + bid-ask_spot + financing_spread) × S_spot
    
    If |basis| > cost_to_carry:
        Flag for cash-and-carry or reverse cash-and-carry
```

**Box Spread Analysis** (synthetic borrowing/lending):
```
box_value = (C_K1 - P_K1) - (C_K2 - P_K2) where K1 < K2
implied_rate = -ln(box_value / (K2 - K1)) / T
market_rate = SOFR or relevant repo rate

If |implied_rate - market_rate| > financing_tolerance:
    Flag as rate arbitrage
```

**Step 3: Root Cause Analysis** (7:30-7:50 AM)

For each flagged opportunity, investigate:

**Transaction Cost Reality Check**:
- **Bid-ask spreads**: Options typically $0.05-$0.20 for SPX, wider for individual stocks
- **Market impact**: Large size (>100 contracts) may move market
- **Exchange fees**: ~USD 0.50 per contract round-trip
- **Borrowing costs**: Stock loan rate vs Treasury rate spread (10-50 bps for most names)
- **Clearance/settlement**: Margin requirements, capital charges

**Corporate Actions & Dividends**:
- **Ex-dividend date**: Is stock going ex-div soon? Affects early exercise for American options
- **Special dividends**: Announced but not yet reflected in option prices
- **Earnings announcements**: May explain temporary dislocations

**Model Issues**:
- **Volatility surface**: Is implied vol surface stable or shifting?
- **Interest rate curve**: Are we using the right rate for discounting?
- **Dividend expectations**: Market may have different view than our model

**Liquidity & Operational**:
- **Stale quotes**: Last trade was hours ago, quotes may not be firm
- **Wide markets**: Bid-ask spread is unusually wide (low liquidity)
- **Pin risk**: Near expiration, assignment risk complicates execution

**Step 4: Execution Decision** (7:50-8:00 AM)

**Decision tree**:
```
If true_arbitrage (high confidence, sufficient size):
    → Execute immediately with appropriate risk limits
    → Typical allocation: $1-5M notional for market maker
    → Hedge dynamically until convergence

Else if quasi_arbitrage (persistent, structural):
    → Monitor for pattern
    → May be due to friction (e.g., dividend uncertainty, hard-to-borrow stock)
    → Document and revisit if conditions improve

Else if model_issue:
    → Update pricing parameters (volatility, rate, dividend)
    → Recalibrate models
    → Alert quant team if systematic issue
    
Else if false_alarm:
    → Log for pattern recognition
    → Improve filtering criteria
```

**Step 5: Intraday Monitoring** (Market Hours)

**Continuous surveillance**:
- **Real-time parity tracking**: Alert if new violations emerge
- **Position monitoring**: Track P&L on arbitrage positions
- **Convergence tracking**: Are positions moving toward expected convergence?
- **Risk management**: Stop-loss if position moves against us beyond threshold

**Typical trade lifecycle**:
- **Entry**: Execute 4-leg arbitrage (buy call, sell put, sell/buy stock, lend/borrow cash)
- **Hold period**: 0 days (immediate unwind) to several weeks (American option arbitrage)
- **Exit**: Unwind as prices converge or at expiration
- **Expected profit**: 5-20% of initial deviation after all costs

**Step 6: Post-Trade Analysis** (End of Day)

**Performance metrics**:
- **Hit rate**: % of flagged opportunities that were profitable (target: >70%)
- **False positive rate**: % of flags that weren't actionable (target: <30%)
- **Average profit per trade**: After all costs (target: >USD 500 per leg)
- **Sharpe ratio**: Risk-adjusted returns on arbitrage book (target: >3.0)

**Model refinement**:
- **Update thresholds**: If too many false positives, tighten filters
- **Calibrate cost estimates**: Actual transaction costs vs modeled
- **Document lessons**: What caused misidentification? How to improve?

**Tools Used in Practice**:
- **Bloomberg OMON**: Options monitor, real-time analytics
- **FactSet**: Historical data, corporate actions
- **Proprietary surveillance**: Custom scanners, alerting systems
- **Execution platforms**: Direct market access (DMA), smart order routing
- **Risk systems**: Real-time P&L, Greeks, exposure monitoring

**💡 Key Insight**: True arbitrage is rare and fleeting in liquid markets. Most "arbitrages" are quasi-arbitrages that persist due to frictions. The practitioner's job is to distinguish between genuine opportunities and false signals, executing quickly when real arbitrage appears.

**⚠️ Common Mistakes**:
1. **Ignoring transaction costs**: apparent mispricing (USD 0.05) is less than total costs (USD 0.15)
2. **Stale data**: Using yesterday's prices or quotes from illiquid options
3. **Model misspecification**: Wrong dividend estimate, incorrect interest rate
4. **Overleveraging**: Sizing too large on low-confidence opportunities
5. **Ignoring assignment risk**: American options near expiration can be exercised early

**Step 9: The Role of Market Frictions**

**💰 Transaction costs**: Even if parity is violated by a small amount, it may not be profitable after accounting for:
- Bid-ask spreads (typically 0.1-0.5% for liquid options)
- Commissions and fees
- Market impact for large trades

**🏦 Borrowing constraints**: 
- Can't always short sell unlimited amounts
- Different borrowing and lending rates
- Margin requirements

**💧 Liquidity**: 
- Large trades may move prices
- Some instruments may be illiquid
- Settlement and delivery costs

**🎯 Quasi-arbitrage vs true arbitrage**:
- **True arbitrage**: Risk-free profit after all costs
- **Quasi-arbitrage**: Small violations that persist due to frictions
- **Statistical arbitrage**: Profitable on average but not risk-free

**💡 Key insight**: In real markets, perfect arbitrage is rare, but understanding these relationships helps traders identify profitable opportunities and risk managers spot potential problems.

---

## 15.2: Discrete-Time Pricing – Arrow–Debreu, State Prices, and SDF {#15-2-discrete-time-pricing-arrowdebreu-state-prices-and-sdf}

Now that we understand when arbitrage exists and how to detect it, the natural question arises: **How do we actually price derivatives?** 

In this section, we'll build the pricing machinery from the ground up, starting with the simplest possible setting: a finite number of future states (like "recession," "normal," "boom"). This discrete-time framework will give us the intuition we need before tackling continuous-time pricing in Section 15.3.

**The big idea**: We'll discover that pricing boils down to assigning "state prices"—the value of USD 1 delivered in each possible future state. Once we have state prices, we can price ANY derivative by simply adding up its payoffs weighted by these state prices. It's elegant, powerful, and remarkably intuitive once you see it in action!

### 🎯 The Pricing Problem in Discrete Time

**Step 10: Building Intuition with Simple Examples**

Let's start with a finite-state world to build intuition before moving to continuous time. This approach will help us understand the fundamental concepts without the technical complexity of continuous-time stochastic calculus.

**Our Simple Setup**: 
- Finite states: Ω = {ω₁, ω₂, ..., ω_N} (like "recession", "normal", "boom")
- Traded assets with known prices (like stocks and bonds)
- Contingent claims (derivatives) we want to price

**🎯 Goal**: Find prices for contingent claims that are consistent with no-arbitrage.

**💡 Why discrete first**: The intuition is clearer, and the continuous-time results are natural extensions of the discrete case. Think of it like learning to walk before you run.

**🔍 The Big Question**: How do we price something we can't directly trade, using only things we can trade?

### 15.2.1: Arrow–Debreu State Prices

**Step 11: The Building Blocks of All Payoffs**

** (arrow_debreu_state_price)**: A state security (or Arrow-Debreu security) for state ωᵢ pays $1 if state ωᵢ occurs and$0 in all other states.

**🎯 Think of it like this**: State securities are like insurance policies for specific outcomes. You buy a "recession insurance" that pays $1 if there's a recession, and$0 otherwise.

**State price φᵢ**: The current price of the state security for state ωᵢ.

**🏗️ Financial interpretation**: State securities are the "elementary building blocks" for all possible payoffs. Just as any vector can be written as a linear combination of basis vectors, any payoff can be written as a linear combination of state securities.

**🔧 Pricing by state claims**:
Any payoff X = (X₁, X₂, ..., X_N) can be decomposed as:
X = ∑ᵢ₌₁^N Xᵢ · 𝟙{ωᵢ}

where 𝟙{ωᵢ} is the indicator function for state ωᵢ.

**📊 Pricing formula**: V₀ = ∑ᵢ₌₁^N φᵢ Xᵢ

This is linear in payoffs—the price of a portfolio is the sum of the prices of its components.

**💡 Key insight**: If we can price the basic building blocks (state securities), we can price anything!

**Step 12: A Complete 3-State Example**

Let's work through a complete example step by step. To have a well-defined system, we need as many traded assets as states.

**Our Market Setup**:
- **States**: Recession (R), Normal (N), Boom (B)
- **Risk-free rate**: r = 4.88% (so e^{-r} ≈ 0.9524)
- **Traded assets**: 
  - **Bond**: pays 1.05 in all states, costs 1.00
  - **Stock**: pays 90 in R, 110 in N, 140 in B, costs 100
  - **Call option (K=110)**: pays 0 in R, 0 in N, 30 in B, costs 8.00

**Why three assets?** With 3 states, we need 3 linearly independent traded assets to have a complete market and uniquely determine state prices.

**Step 12a: Set up the pricing equations**

Each asset's price equals the sum of its state-contingent payoffs weighted by state prices:

**From the bond**: 
1.05φ_R + 1.05φ_N + 1.05φ_B = 1.00
⟹ φ_R + φ_N + φ_B = 1.00/1.05 = 0.9524

**From the stock**: 
90φ_R + 110φ_N + 140φ_B = 100

**From the call**: 
0φ_R + 0φ_N + 30φ_B = 8.00
⟹ φ_B = 8.00/30 = 0.2667

**Step 12b: Solve for state prices**

From the call, we immediately get: **φ_B = 0.2667**

Substitute into the bond equation:
φ_R + φ_N = 0.9524 - 0.2667 = 0.6857

Substitute into the stock equation:
90φ_R + 110φ_N = 100 - 140(0.2667) = 100 - 37.33 = 62.67

Now we have two equations in two unknowns:
- φ_R + φ_N = 0.6857 ... (1)
- 90φ_R + 110φ_N = 62.67 ... (2)

From (1): φ_R = 0.6857 - φ_N

Substitute into (2):
90(0.6857 - φ_N) + 110φ_N = 62.67
61.71 - 90φ_N + 110φ_N = 62.67
20φ_N = 0.96
**φ_N = 0.048**

Therefore: **φ_R = 0.6857 - 0.048 = 0.6377**

**Summary of state prices**:
- **φ_R = 0.6377** (Recession state)
- **φ_N = 0.048** (Normal state)
- **φ_B = 0.2667** (Boom state)

**Step 12c: Verification - Do state prices satisfy all constraints?**

**Bond check**: 
φ_R + φ_N + φ_B = 0.6377 + 0.048 + 0.2667 = 0.9524 ✓

**Stock check**: 
90(0.6377) + 110(0.048) + 140(0.2667) = 57.39 + 5.28 + 37.34 = 100.01 ✓
(Small rounding error is acceptable)

**Call check**: 
0(0.6377) + 0(0.048) + 30(0.2667) = 8.00 ✓

**Positivity check**: All state prices are positive, so no-arbitrage is satisfied ✓

---

> **💡 Interview Spotlight — What are Arrow-Debreu state prices and how do you solve for them?**
>
> **🎯 60-Second Answer**: **Arrow-Debreu state prices** φᵢ are prices of securities paying $1 in state i,$0 otherwise. They're the **building blocks** for all payoffs: any asset with payoff X = (X₁, X₂, ..., X_N) has price V₀ = Σφᵢ·Xᵢ (linear pricing). **To solve**: Set up system of equations from traded assets. Example: 3 states, 3 assets (bond, stock, call) → 3 equations in 3 unknowns (φ_R, φ_N, φ_B). **No-arbitrage**: Requires all φᵢ > 0. **Connection to ℚ**: Risk-neutral probabilities qᵢ = e^r·φᵢ (state prices = discounted probabilities). **Use**: Price any new derivative by computing payoff vector and taking φ·X dot product.
>
> **📝 Whiteboard Derivation** (4 steps, 3-state example):
> 1. **Setup**: States (R,N,B); Bond pays 1.05 everywhere, costs USD 1; Stock pays (90,110,140), costs USD 100; Call K=110 pays (0,0,30), costs USD 8
> 2. **Equations**: Bond: 1.05(φ_R+φ_N+φ_B)=1 → φ_R+φ_N+φ_B=0.952; Stock: 90φ_R+110φ_N+140φ_B=100; Call: 30φ_B=8 → φ_B=0.267
> 3. **Solve**: Substitute φ_B into bond: φ_R+φ_N=0.685; into stock: 90φ_R+110φ_N=62.7 → 20φ_N=0.96 → φ_N=0.048, φ_R=0.638
> 4. **State prices**: φ_R=0.638, φ_N=0.048, φ_B=0.267; all > 0 ✓; Price put K=110: P=(20,0,0)·(0.638,0.048,0.267)=**USD 12.76** ✓
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: How do state prices relate to risk-neutral probabilities?  
>   **A**: qᵢ = e^{rT}·φᵢ (state price = PV of risk-neutral probability); e.g., with one-period growth factor 1.05: q_R = 1.05×0.638 = 0.670 (67% recession prob under ℚ)
> - **Q**: What if you get negative state price?  
>   **A**: Arbitrage exists! Negative φᵢ means state security "pays you" to buy it and gives positive payoff → free money; no-arbitrage requires φᵢ > 0 for all i
> - **Q**: Can you always solve for state prices uniquely?  
>   **A**: Only if market is complete (# independent assets ≥ # states); if incomplete, system is underdetermined → multiple solutions (pricing interval)
>
> **✓ Sanity Checks** (Do This at the Board):
> - **Sum of state prices**: Σφᵢ = price of risk-free bond paying USD 1 = e^(-rT) = 1/(1+r per period); here: 0.638+0.048+0.267 = 0.953 ≈ 1/1.05 ✓
> - **Positivity**: All φᵢ > 0 required for no-arbitrage; if any φᵢ ≤ 0, can construct arbitrage
> - **Linearity**: Price of (X+Y) = Price(X) + Price(Y); e.g., put+call = (20,0,0)+(0,0,30) = (20,0,30) → φ·X = 12.76+8=20.76 ✓
> - **Replication check**: Bond = 1.05×(state security R + state security N + state security B); price = 1.05×0.953 = 1.00 ✓
>
> **⚠️ Production Gotcha**: **Negative state prices are a red flag, not “numerical noise.”** If a calibration produces any state price φᵢ ≤ 0, something is wrong: stale quotes, bad inputs, wrong contract specs, or a model/instrument inconsistency. Do **not** “fix” it by taking absolute values—this bakes arbitrage into your pricing. **Fix**: (1) halt and investigate, (2) re-check the input surface (bid/ask + timestamps), (3) verify dividends/rates/exercise conventions, (4) enforce φᵢ>0 in the solver, (5) if the issue is genuine market arbitrage, treat it as an opportunity/risk, not a calibration target.

---

**Step 12d: Use state prices to price a new derivative**

Now suppose we want to price a **put option with strike K = 110**:
- Payoff in R: max(110 - 90, 0) = 20
- Payoff in N: max(110 - 110, 0) = 0  
- Payoff in B: max(110 - 140, 0) = 0

**Put value**: P = φ_R × 20 + φ_N × 0 + φ_B × 0 = 0.6377 × 20 = **USD 12.75**

**Step 12e: Verify put-call parity**

Put-call parity says: C - P = S - Ke^{-rT}

**Left side**: C - P = 8.00 - 12.75 = -4.75
**Right side**: S - Ke^{-rT} = 100 - 110(0.9524) = 100 - 104.76 = -4.76

The difference is due to rounding, but parity holds! ✓

**💡 Key insight**: State prices tell us how much the market values each possible outcome. Notice that φ_R is much higher than φ_N despite recession being a worse outcome. Why? Because the market assigns significant value to payoffs in bad states (think insurance). The boom state also has high state price because it offers the highest payoffs.

### 15.2.2: Linear Pricing Operator

**Step 13: The Pricing Machine**

** (linear_pricing_operator)**: A linear pricing operator Π maps the space of possible payoffs to real numbers (prices).

**🎯 Think of it like this**: The pricing operator is like a "pricing machine" that takes any payoff and tells you its fair price.

**Properties**:
1. **Linearity**: Π(aX + bY) = aΠ(X) + bΠ(Y)
   - *Why?* If you have two payoffs, the price of their combination should be the sum of their individual prices
2. **Positivity**: If X ≥ 0 and X ≠ 0, then Π(X) > 0
   - *Why?* If something always pays non-negative amounts and sometimes pays positive amounts, it should have a positive price

**Representation via state prices**: Π(X) = ∑ᵢ₌₁^N φᵢ Xᵢ

**🔍 Uniqueness on span of traded assets**:
- For payoffs that can be replicated by trading the basic assets, the price is unique
- For non-replicable payoffs (in incomplete markets), pricing requires additional assumptions

**Connection to linear algebra**: The pricing operator is a linear functional on the payoff space. The state prices φ = (φ₁, φ₂, ..., φ_N) form the dual space representation of this functional.

**Step 13a: Example with our 3-state model**

In our 3-state model, the pricing operator is:
Π(X) = 0.6377X_R + 0.048X_N + 0.2667X_B

**Verification of linearity**: 
If X = (10, 5, 15) (payoffs in R, N, B states) and Y = (5, 10, 5), then:

Π(X) = 0.6377(10) + 0.048(5) + 0.2667(15) = 6.377 + 0.240 + 4.001 = 10.618
Π(Y) = 0.6377(5) + 0.048(10) + 0.2667(5) = 3.189 + 0.480 + 1.334 = 5.003
Π(X + Y) = Π(15, 15, 20) = 0.6377(15) + 0.048(15) + 0.2667(20) 
         = 9.566 + 0.720 + 5.334 = 15.620

Check: Π(X) + Π(Y) = 10.618 + 5.003 = 15.621 ✓ (small rounding difference)

**Verification of positivity**: 
For X = (0, 0, 10) (only pays in Boom state):
Π(X) = 0.6377(0) + 0.048(0) + 0.2667(10) = 2.667 > 0 ✓

Since X ≥ 0 and X ≠ 0, we have Π(X) > 0, confirming the positivity property.

**💡 Key insight**: The pricing operator is linear, which means we can price complex payoffs by breaking them down into simpler components. The positivity property ensures that assets with non-negative payoffs always have positive prices.

### 15.2.3: Stochastic Discount Factor (SDF)

**Step 14: The Risk-Adjusted Pricing Machine**

** (stochastic_discount_factor)** and ** (state_price_density)**:

**Definition**: A stochastic discount factor M is a random variable such that for any traded payoff X_T:
V₀ = 𝔼^ℙ[M · X_T]

**🎯 Think of it like this**: The SDF is like a "risk-adjustment factor" that tells us how much we value money in different states of the world.

**State price density relationship**: φᵢ = ℙ(ωᵢ) · M(ωᵢ)

Therefore: M(ωᵢ) = φᵢ/ℙ(ωᵢ)

**💡 Economic interpretation - marginal rate of substitution**:
The SDF measures how much we value consumption in different states of the world:
- **High M in bad states**: We value consumption more when times are tough (insurance is valuable)
- **Low M in good states**: We value consumption less when times are good (diminishing marginal utility)

**Step 14a: Example with our 3-state model**

Given our state prices φ = (0.6377, 0.048, 0.2667) and let's assume physical probabilities ℙ = (0.25, 0.30, 0.45):

**Calculate the SDF**:
M_R = φ_R/ℙ(R) = 0.6377/0.25 = 2.551
M_N = φ_N/ℙ(N) = 0.048/0.30 = 0.160  
M_B = φ_B/ℙ(B) = 0.2667/0.45 = 0.593

**Step 14b: Verify SDF pricing formula**

Let's verify that V₀ = 𝔼^ℙ[M · X_T] gives correct prices for our traded assets:

**Bond pricing** (pays 1.05 in all states):
V_bond = ℙ(R)·M_R·1.05 + ℙ(N)·M_N·1.05 + ℙ(B)·M_B·1.05
       = 0.25(2.551)(1.05) + 0.30(0.160)(1.05) + 0.45(0.593)(1.05)
       = 0.6697 + 0.0504 + 0.2804 = 1.001 ✓ (matches bond price of 1.00)

**Stock pricing** (pays 90, 110, 140):
V_stock = ℙ(R)·M_R·90 + ℙ(N)·M_N·110 + ℙ(B)·M_B·140
        = 0.25(2.551)(90) + 0.30(0.160)(110) + 0.45(0.593)(140)
        = 57.40 + 5.28 + 37.35 = 100.03 ✓ (matches stock price of 100)

**Call pricing** (pays 0, 0, 30):
V_call = ℙ(R)·M_R·0 + ℙ(N)·M_N·0 + ℙ(B)·M_B·30
       = 0 + 0 + 0.45(0.593)(30) = 8.01 ✓ (matches call price of 8.00)

**🔍 Economic Interpretation of SDF values**: 
- **Recession state**: M_R = 2.551 (very high!) - The market highly values payoffs in recession
- **Normal state**: M_N = 0.160 (low) - Less valuable since it's the most common outcome
- **Boom state**: M_B = 0.593 (moderate) - Moderate value despite good outcome

**🤔 Why is the recession state SDF so high?** This makes economic sense! The SDF reflects marginal utility of consumption. In a recession (bad state), an extra dollar is much more valuable than in a boom (good state). This is the insurance principle: we value protection against bad outcomes more highly.

**Connection to risk aversion**: High M in bad states reflects risk aversion. Investors are willing to pay a premium (via state prices) for assets that pay well when times are tough.

**Step 14c: Positivity and no-arbitrage**

- **NA ⟹ ∃ SDF with M > 0 everywhere**
- **If M ≤ 0 in some state, we can construct arbitrage**

**Proof sketch**: If M(ωᵢ) ≤ 0, then φᵢ = ℙ(ωᵢ)M(ωᵢ) ≤ 0. We can buy a payoff that pays only in state ωᵢ, getting positive payoff at zero or negative cost.

**💡 Key insight**: The SDF connects the physical probabilities (what actually happens) with the state prices (what the market values). It's the bridge between reality and pricing.

### 15.2.4: Equivalence of Representations

**Step 15: Three Ways to Price the Same Thing**

We now have three equivalent ways to price any payoff:

**1. State prices**: V₀ = ∑ᵢ₌₁^N φᵢ Xᵢ
**2. SDF under ℙ**: V₀ = 𝔼^ℙ[M · X_T] = ∑ᵢ₌₁^N ℙ(ωᵢ) M(ωᵢ) Xᵢ  
**3. Risk-neutral measure ℚ**: V₀ = e^{-rT} 𝔼^ℚ[X_T] when EMM exists

**🔗 Relationship between M and ℚ**:
Define ℚ(ωᵢ) = e^{+rT} ℙ(ωᵢ) M(ωᵢ)

This ensures ∑ᵢ₌₁^N ℚ(ωᵢ) = e^{+rT} ∑ᵢ₌₁^N ℙ(ωᵢ) M(ωᵢ) = e^{+rT} 𝔼^ℙ[M] = e^{+rT} · e^{-rT} = 1

Then: V₀ = 𝔼^ℙ[M · X_T] = e^{-rT} 𝔼^ℚ[X_T]

**Key relationship**: M = e^{-rT} dℚ/dℙ (the Radon-Nikodym derivative, scaled)

**Step 15a: Worked numerical example**

Let's verify all three formulas give the same option price.

**Setup**: Use our 3-state model with the call option (K = 110):
- Payoffs: X = (0, 0, 30) in states (R, N, B)
- State prices: φ = (0.6377, 0.048, 0.2667)
- Physical probabilities: ℙ = (0.25, 0.30, 0.45)
- SDF: M = (2.551, 0.160, 0.593)
- Risk-free rate: r = 4.88% (so e^{-r} = 0.9524), T = 1

**Method 1 - State prices**:
V₀ = φ_R·0 + φ_N·0 + φ_B·30 
   = 0.6377(0) + 0.048(0) + 0.2667(30) 
   = **USD 8.00** ✓

**Method 2 - SDF under physical measure**:
V₀ = 𝔼^ℙ[M · X_T] = ∑ ℙ(ωᵢ)·M(ωᵢ)·X(ωᵢ)
   = ℙ(R)·M_R·0 + ℙ(N)·M_N·0 + ℙ(B)·M_B·30
   = 0.25(2.551)(0) + 0.30(0.160)(0) + 0.45(0.593)(30)
   = 0 + 0 + 8.00 
   = **USD 8.00** ✓

**Method 3 - Risk-neutral measure**:
First, compute risk-neutral probabilities using ℚ(ωᵢ) = e^{+rT}·ℙ(ωᵢ)·M(ωᵢ). With r = 4.88%, e^{rT} = 1.05:

ℚ(R) ≈ 1.05 × 0.25 × 2.551 = 0.670
ℚ(N) ≈ 1.05 × 0.30 × 0.160 = 0.050
ℚ(B) ≈ 1.05 × 0.45 × 0.593 = 0.280

**Verification**: ℚ(R) + ℚ(N) + ℚ(B) ≈ 1.000 (rounding)

Now price the call:
V₀ = e^{-rT}·𝔼^ℚ[X_T]
   = 0.9524 × [ℚ(R)·0 + ℚ(N)·0 + ℚ(B)·30]
   = 0.9524 × [0 + 0 + 0.280×30]
   = 0.9524 × 8.40
   = **USD 8.00** ✓

**Alternative calculation** (without normalization):
Since only the boom state matters for the call payoff:
V₀ = φ_B × 30 = 0.2667 × 30 = USD 8.00

This is the most direct approach!

**🔍 Verification**: All three methods give **exactly USD 8.00**, confirming their equivalence.

**💡 Key insight**: All three methods are mathematically equivalent—they're just different perspectives on the same pricing problem:
- **State prices**: Most direct for discrete states
- **SDF**: Connects to consumption-based asset pricing theory  
- **Risk-neutral measure**: Standard in continuous-time finance

Choose the method that's most convenient for your problem. For derivatives with simple payoff structures, state prices are often quickest. For complex models, risk-neutral pricing tends to be more tractable.

---

<a id="section-153-fundamental-theorems"></a>
## 15.3: Fundamental Theorems of Asset Pricing – Discrete and Continuous {#15-3-fundamental-theorems-of-asset-pricing-discrete-and-continuous}

We've now seen how to price derivatives using state prices, SDFs, and risk-neutral measures. But we haven't answered the most fundamental question: **When is pricing even possible? And when is it unique?**

This is where the Fundamental Theorems of Asset Pricing (FTAP) come in—they're the "rules of the game" that tell us exactly when derivative pricing makes sense and when it doesn't. Think of them as the mathematical foundation that every pricing model must respect.

**The journey ahead**: We'll start with discrete-time markets where the intuition is clearest, then extend to continuous time where additional technical conditions are needed. By the end, you'll understand the theoretical bedrock that underlies every pricing formula in quantitative finance.

### 🎯 The Central Question: When Does Pricing Make Sense?

**Step 16: The "Constitution" of Derivative Pricing**

The Fundamental Theorems of Asset Pricing answer the most important questions in quantitative finance:

1. **When can we price derivatives?** (When does a pricing measure exist?)
2. **When is pricing unique?** (When is there only one way to price?)
3. **What does this tell us about market structure?** (Complete vs incomplete markets)

**🏛️ Historical context**: 
- **Harrison-Kreps-Pliska (1979)**: First rigorous treatment in continuous time
- **Dalang-Morton-Willinger (1990)**: Complete characterization in discrete time  
- **Delbaen-Schachermayer (1994)**: NFLVR condition for continuous time

**💡 Why FTAP matters**: This is the theoretical foundation for all derivative pricing. Every time you use Black-Scholes, binomial trees, or Monte Carlo, you're implicitly using these theorems.

**🎯 Think of it like this**: The FTAP is like the "constitution" of derivative pricing—it tells us the fundamental rules that all pricing methods must follow.

---

### 📚 For the Advanced Reader: Historical Development of FTAP

The Fundamental Theorems of Asset Pricing didn't emerge fully formed—they represent decades of mathematical finance research. Understanding this evolution helps appreciate why certain technical conditions (like NFLVR) are necessary.

**Early Foundations (1960s-1970s)**
- **Black-Scholes-Merton (1973)**: Showed that under no-arbitrage, option prices are unique in their model
  - **Key insight**: Hedging argument eliminates risk preferences from pricing
  - **Limitation**: Specific to their diffusion model; didn't prove general result
- **Arrow-Debreu (1950s)**: General equilibrium theory with state prices
  - **Foundation**: Complete markets, state-contingent claims
  - **Gap**: Didn't connect to dynamic trading and arbitrage

**First Breakthrough: Harrison-Kreps-Pliska (1979-1981)**
- **Harrison & Kreps (1979)**: "Martingales and arbitrage in multiperiod securities markets"
  - **Achievement**: First rigorous connection between no-arbitrage and martingale measures
  - **Setting**: Discrete time, finite states
  - **Key tool**: Separating hyperplane theorem from functional analysis
- **Harrison & Pliska (1981)**: "Martingales and stochastic integrals in the theory of continuous trading"
  - **Extension**: Continuous-time semimartingales
  - **Contribution**: Showed how to construct EMM using Girsanov theorem
  - **Limitation**: Required bounded price processes

**Refinement: Dalang-Morton-Willinger (1990)**
- **DMW Theorem**: Complete characterization in discrete time
  - **No Free Lunch condition**: More general than simple arbitrage
  - **Proof technique**: Elegant use of functional analysis and topology
  - **Impact**: Became standard reference for discrete-time FTAP

**Definitive Treatment: Delbaen-Schachermayer (1990s)**
- **Delbaen & Schachermayer (1994)**: "A general version of the fundamental theorem of asset pricing"
  - **Setting**: General semimartingales (most general stochastic processes for price dynamics)
  - **Key innovation**: NFLVR condition (stronger than simple no-arbitrage)
  - **Why needed**: Rules out "free lunch with vanishing risk" (sequences converging to arbitrage)
  - **Result**: NFLVR ⟺ ∃ EMM (most general version of FTAP)
- **Delbaen & Schachermayer (1998)**: Extension to unbounded processes
  - **Problem**: Prices might go to infinity (e.g., geometric Brownian motion)
  - **Solution**: Use σ-martingales instead of true martingales
  - **Application**: Allows for realistic models with unbounded growth

**Why So Many Conditions?** (NA vs NUPBR vs NFLVR)
- **NA (No Arbitrage)**: Too weak in continuous time
  - **Counterexample**: Can construct "doubling strategies" that come arbitrarily close to arbitrage
- **NUPBR (No Unbounded Profit with Bounded Risk)**: Rules out doubling strategies
  - **Still not enough**: Sequences of "almost arbitrages" might exist
- **NFLVR (No Free Lunch with Vanishing Risk)**: Rules out limiting arbitrages
  - **Just right**: Strong enough to guarantee EMM exists, weak enough to be realistic

**Impact on Practice**
1. **Before FTAP (1970s)**:
   - Ad-hoc pricing methods
   - Model-specific derivations (Black-Scholes, binomial)
   - No understanding of when pricing is unique

2. **After FTAP (1990s-present)**:
   - Systematic framework for all derivative pricing
   - Understanding of complete vs incomplete markets
   - Model risk quantification (multiple EMMs)
   - Foundation for regulatory capital (Basel III uses FTAP concepts)

**Open Questions and Active Research**
- **Large financial markets**: Infinitely many assets (see previous advanced box)
- **Model uncertainty**: Pricing under ambiguity (robust FTAP)
- **Transaction costs**: FTAP with frictions (bid-ask spreads, proportional costs)
- **Credit risk**: FTAP with default risk and incomplete information
- **High-frequency trading**: FTAP at microstructure level (millisecond timescales)

**Key references** (chronological):
- **Harrison & Kreps (1979)**: Original discrete-time result
- **Harrison & Pliska (1981)**: Continuous-time extension
- **Dalang, Morton & Willinger (1990)**: Discrete-time characterization
- **Delbaen & Schachermayer (1994)**: General continuous-time FTAP
- **Delbaen & Schachermayer (2006)**: "The Mathematics of Arbitrage" (Springer) - Comprehensive monograph

**💡 Takeaway**: The modern FTAP is the result of 40+ years of research by some of the greatest mathematical minds in finance. The technical conditions (NFLVR, semimartingales, etc.) aren't arbitrary—they're necessary to make the theorems work in full generality. For practitioners, the main message is: "No-arbitrage ⟺ EMM exists" with the understanding that this requires appropriate technical conditions.

---

<a id="section-15-3-1-discrete-ftap"></a>
### 15.3.1: Discrete-Time FTAP

<a id="section-152-first-fundamental-theorem"></a>
<a id="section-15-2-first-fundamental-theorem"></a>
<a id="section-15-2-ftap1"></a>
**Step 17: The First Fundamental Theorem**

**Setup**: Finite sample space Ω, finite horizon, discrete trading times.

** (dalang_morton_willinger_theorem)** - First FTAP (discrete):

**Statement**: No arbitrage ⟺ ∃ equivalent martingale measure ℚ

**🎯 Think of it like this**: This theorem says that "no free money" is equivalent to "there exists a way to price things fairly."

**Step 17a: Intuitive proof idea**

**"⟸" direction (easier)**: If EMM exists, show no arbitrage.

Suppose there exists an arbitrage portfolio V with:
- V₀ ≤ 0 (zero or negative cost)
- V_T ≥ 0 a.s. (non-negative payoff)  
- P(V_T > 0) > 0 (positive probability of profit)

Under the EMM ℚ, discounted values are martingales:
𝔼^ℚ[e^{-rT}V_T] = V₀ ≤ 0

But V_T ≥ 0 and ℚ(V_T > 0) > 0 (since ℚ ~ ℙ) implies:
𝔼^ℚ[e^{-rT}V_T] > 0

This is a contradiction! Therefore, no arbitrage exists.

**"⟹" direction (harder)**: If NA holds, construct EMM.

**Step 1**: Define the attainable set
𝒜 = {payoffs reachable with zero initial cost}

**Step 2**: Define the positive orthant  
ℝ₊^N = {non-negative payoffs}

**Step 3**: NA implies 𝒜 ∩ ℝ₊^N = {0} (they only intersect at the origin)

**Step 4**: Apply separating hyperplane theorem
Since 𝒜 and ℝ₊^N are disjoint convex sets, there exists a linear functional φ that separates them:
- φ(x) > 0 for all x ∈ ℝ₊^N, x ≠ 0
- φ(x) ≤ 0 for all x ∈ 𝒜

**Step 5**: This φ defines state prices
The separating functional φ gives us state prices φᵢ > 0.

**Step 6**: Construct ℚ from state prices
Define ℚ(ωᵢ) = φᵢ/∑ⱼ φⱼ to get a probability measure.

**🎨 Geometric intuition - Building from 2D to 3D**:

Let's build geometric intuition step by step, starting with the simplest case.

**2-STATE CASE (2D Visualization)**:

Imagine a coordinate plane where:
- **x-axis**: Payoff in State 1 (Recession)
- **y-axis**: Payoff in State 2 (Boom)
- **Every point (x, y)** represents a possible payoff: $x in recession,$y in boom

**The Positive Orthant** ℝ₊²:
- This is the **first quadrant** (x ≥ 0, y ≥ 0)
- Contains all **non-negative payoffs**
- Think: "Things you might want to buy"

**The Attainable Set** 𝒜:
- A **line through the origin** representing all payoffs you can create with **zero initial cost**
- Example: If you can trade a stock and bond, this line shows all combinations you can build for free
- Key property: It's a **vector space** (can scale and add positions)

**No-Arbitrage Condition**:
- The attainable set 𝒜 and positive orthant ℝ₊² **only touch at the origin**
- They don't overlap (except at 0)
- Why? If they overlapped elsewhere, you could get positive payoffs for zero cost = arbitrage!

**The Separating Hyperplane**:
```
        y (State 2: Boom)
        ↑
        |     ℝ₊² (positive payoffs)
        |    ╱╱╱╱╱╱╱╱
        |   ╱╱╱╱╱╱╱╱
        |  ╱╱╱╱╱╱╱╱
        | ╱╱╱╱╱╱╱╱
    ----╱------------→ x (State 1: Recession)
       ╱|
      ╱ | 𝒜 (attainable set)
     ╱  |
    ╱   |
   ╱    | 
  ╱ separating line (defines state prices)
```

- A **line that separates** the two sets
- Has equation: **φ₁x + φ₂y = 0** (passes through origin)
- The coefficients **(φ₁, φ₂)** are the **state prices**!
- **Normal vector** to this line points into the positive orthant

**Why this works**:
- Positive payoffs lie on **one side** of the hyperplane (φ₁x + φ₂y > 0)
- Zero-cost attainable payoffs lie on **the other side** (φ₁x + φ₂y ≤ 0)
- State prices φ₁, φ₂ must be **positive** to separate correctly

**3-STATE CASE (3D Visualization)**:

Now extend to three states (Recession, Normal, Boom):

**The Setup**:
- **3D coordinate system**: axes are (x₁, x₂, x₃) = payoffs in three states
- **Positive orthant** ℝ₊³: The **first octant** where all coordinates ≥ 0
- **Attainable set** 𝒜: Now a **2D plane** through the origin (with 2 assets: stock + bond)

**The Separating Plane**:
```
               x₃ (Boom)
               ↑
               |    ╱╱╱╱╱ ℝ₊³ (positive octant)
               |   ╱╱╱╱╱
               |  ╱╱╱╱╱
               | ╱╱╱╱╱
    ———————————●—————————→ x₂ (Normal)
             ╱ |
            ╱  |
           ╱   | 𝒜 (2D plane of zero-cost payoffs)
          ╱    |
         ╱     ↓
        x₁ (Recession)
        
    Separating plane: φ₁x₁ + φ₂x₂ + φ₃x₃ = 0
    Normal vector: (φ₁, φ₂, φ₃) = state prices
```

**Key Insights**:
1. **Dimension**: With N states and M assets, 𝒜 is (M-1)-dimensional (one dimension for the bond)
2. **State prices as normal vector**: The normal vector to the separating hyperplane gives us pricing weights
3. **Positivity**: State prices must be positive (φᵢ > 0) to properly separate the sets
4. **Uniqueness**: If 𝒜 has dimension N-1 (complete market), the separating hyperplane is unique → unique state prices

**Connection to Linear Algebra**:
- **Dual space perspective**: State prices φ = (φ₁, ..., φ_N) live in the **dual space**
- **Linear functional**: Pricing is a linear functional Π: payoff space → ℝ
- **Riesz representation**: φ represents the linear pricing functional

**Why Separation Fails with Arbitrage**:
If arbitrage exists, 𝒜 **intersects** ℝ₊^N away from origin:
- No hyperplane can separate them
- State prices don't exist (or would be negative/zero)
- Market is inconsistent

**💡 Practical intuition**: Think of state prices as "shadow prices" that make zero-cost portfolios have zero value and positive payoffs have positive value. They're the **consistency check** that ensures the market makes economic sense.

**💡 Key insight**: The theorem connects geometry (separating hyperplanes) with probability (martingale measures) to solve the pricing problem.

<a id="section-153-second-fundamental-theorem"></a>
<a id="section-15-4-second-fundamental-theorem"></a>
**Step 17b: The Second Fundamental Theorem**

**Second FTAP (discrete)**: Market completeness ⟺ EMM uniqueness

**Statement**: The market is complete if and only if the EMM is unique.

**🎯 Think of it like this**: This theorem tells us when pricing is unique. If the market is complete (you can replicate everything), then there's only one way to price things. If it's incomplete, there are multiple valid ways to price.

**Step 17c: Proof sketch**

**Complete ⟹ Unique EMM**:
If the market is complete, every payoff can be replicated. The price of any payoff is determined by the prices of the basic traded assets. Since these prices are given, there's only one way to extend the pricing to all payoffs.

**Incomplete ⟹ Multiple EMMs**:
If the market is incomplete, some payoffs cannot be replicated. There are multiple ways to price these non-replicable payoffs, each corresponding to a different EMM.

**🔢 Linear algebra perspective**:
- N states, M traded assets (including bond)
- Complete ⟺ rank(payoff matrix) = N (spans all payoffs)
- Incomplete ⟺ rank < N (leaves degrees of freedom for ℚ)

**Step 17d: Worked example - CRR binomial model**

**Setup**: 1-period binomial tree
- **Stock**: S₀ = 100, moves to S_up = uS₀ = 120 or S_down = dS₀ = 90
- **Parameters**: u = 1.2, d = 0.9
- **Risk-free rate**: r = 5% per period
- **Bond**: B₀ = 1, grows to B₁ = e^r = 1.0513

**Goal**: Find the risk-neutral probability ℚ(up) that makes the discounted stock a martingale.

**Step 1: Apply martingale condition**

Under the EMM ℚ, discounted stock prices must be martingales:
S₀ = 𝔼^ℚ[e^{-r}S₁]

Expanding:
100 = e^{-0.05}[ℚ(up)·120 + ℚ(down)·90]

**Step 2: Solve for ℚ(up)**

Since ℚ(down) = 1 - ℚ(up):
100 = 0.9512[ℚ(up)·120 + (1 - ℚ(up))·90]
100 = 0.9512[120·ℚ(up) + 90 - 90·ℚ(up)]
100 = 0.9512[30·ℚ(up) + 90]
105.13 = 30·ℚ(up) + 90
15.13 = 30·ℚ(up)
**ℚ(up) = 0.5043**

Therefore: **ℚ(down) = 1 - 0.5043 = 0.4957**

**Step 3: Verification**

Check that discounted stock is a martingale:
𝔼^ℚ[e^{-r}S₁] = e^{-0.05}[0.5043×120 + 0.4957×90]
                = 0.9512[60.52 + 44.61]
                = 0.9512 × 105.13
                = 100.00 ✓

Alternative check using forward value:
𝔼^ℚ[S₁] = 0.5043×120 + 0.4957×90 = 105.13
S₀·e^r = 100×1.0513 = 105.13 ✓

**Step 4: Price a call option**

Consider a European call with strike K = 105:
- Payoff if up: max(120 - 105, 0) = 15
- Payoff if down: max(90 - 105, 0) = 0

**Call price**:
C₀ = e^{-r}𝔼^ℚ[payoff] = e^{-0.05}[0.5043×15 + 0.4957×0]
   = 0.9512 × 7.56 = **USD 7.19**

**Market completeness**: 2 states, 2 assets (bond, stock) → rank = 2 → complete → unique ℚ

**💡 Key insight**: The binomial model is complete because we have exactly as many assets as states, so we can replicate any payoff. This is why the risk-neutral probability is uniquely determined by the no-arbitrage condition.

**Step 17e: Multi-Period Binomial Tree with American Option**

Now let's extend to a **3-period binomial tree** and price an **American put option** to see how early exercise affects valuation.

**Setup**: 3-period tree (quarterly steps)
- **Stock**: S₀ = 100
- **Parameters**: u = 1.15, d = 0.90 (per period)
- **Risk-free rate**: r = 1.2% per period (≈ 5% annual)
- **Time steps**: 3 quarters (T = 0.75 years)
- **Option**: American put with K = 100

**Step 1: Construct the stock price tree**

The tree is recombining (UD = DU = 0.9 × 1.15 = 1.035), so each period has one more node than the previous:

```
t=0:                       100.00
t=1:                115.00          90.00
t=2:         132.25         103.50          81.00
t=3:    152.09     119.03          93.15         72.90
```

**Stock prices at each node**:
- Period 0: S₀ = 100
- Period 1: S_u = 115.00, S_d = 90.00
- Period 2: S_uu = 132.25, S_ud = 103.50, S_dd = 81.00
- Period 3: S_uuu = 152.09, S_uud = 119.03, S_udd = 93.15, S_ddd = 72.90

**Step 2: Calculate risk-neutral probability** (same for each period)

ℚ(up) = (e^r - d)/(u - d) = (1.0121 - 0.90)/(1.15 - 0.90) = 0.112/0.25 = **0.4484**
ℚ(down) = 1 - 0.4484 = **0.5516**

**Step 3: Price European put** (backward induction, no early exercise)

**At maturity (Period 3)**: Intrinsic value = max(K - S, 0)
- P_uuu = max(100 - 152.09, 0) = 0
- P_uud = max(100 - 119.03, 0) = 0
- P_udd = max(100 - 93.15, 0) = 6.85
- P_ddd = max(100 - 72.90, 0) = 27.10

**At Period 2**: Discounted expected value under ℚ
- P_uu = e^{-r}[ℚ(up)×0 + ℚ(down)×0] = 0
- P_ud = e^{-0.012}[0.4484×0 + 0.5516×6.85] = 0.9881×3.78 = **3.73**
- P_dd = e^{-0.012}[0.4484×6.85 + 0.5516×27.10] = 0.9881×18.02 = **17.81**

**At Period 1**:
- P_u = e^{-0.012}[0.4484×0 + 0.5516×3.73] = 0.9881×2.06 = **2.03**
- P_d = e^{-0.012}[0.4484×3.73 + 0.5516×17.81] = 0.9881×11.50 = **11.36**

**At Period 0**:
- P_0^{Euro} = e^{-0.012}[0.4484×2.03 + 0.5516×11.36] = 0.9881×7.18 = **USD 7.10**

**Step 4: Price American put** (check early exercise at each node)

**At Period 2**: Compare continuation value vs intrinsic value
- P_uu: max(0, 100-132.25) = **0** (out of money, don't exercise)
- P_ud: max(3.73, 100-103.50) = max(3.73, -3.50) = **3.73** (don't exercise)
- P_dd: max(17.81, 100-81.00) = max(17.81, 19.00) = **19.00** ← **EXERCISE!**

**At Period 1**:
- P_u: max(2.03, 100-115) = max(2.03, -15) = **2.03** (don't exercise)
- P_d = e^{-0.012}[0.4484×3.73 + 0.5516×19.00] = 0.9881×12.15 = **12.01**
  - Compare: max(12.01, 100-90) = max(12.01, 10.00) = **12.01** (don't exercise)

**At Period 0**:
- P_0^{Amer} = e^{-0.012}[0.4484×2.03 + 0.5516×12.01] = 0.9881×7.54 = **USD 7.45**
  - Compare: max(7.45, 100-100) = max(7.45, 0) = **USD 7.45** (don't exercise)

**Results comparison**:
- **European put**: USD 7.10
- **American put**: USD 7.45
- **Early exercise premium**: USD 0.35 (4.9% of European value)

**Step 5: Where early exercise occurs**

The **dd node** (Period 2, stock at USD 81) is the only early exercise point:
- Stock has fallen 19% from initial
- Continuation value (USD 17.81) is below intrinsic value (USD 19.00)
- Optimal to exercise immediately rather than wait

**Verification**: American value ≥ European value ✓ (7.45 ≥ 7.10)

**🎯 Key insights**:
1. **Backward induction**: Work from maturity to present, checking early exercise at each node
2. **American premium**: Comes from optimal stopping—ability to lock in gains early
3. **Deep in-the-money**: Early exercise more likely when far ITM and time value low
4. **Complete market**: Even with early exercise, pricing is unique (one EMM)

**Step 17f: Convergence to Black-Scholes**

How does binomial pricing converge to continuous-time Black-Scholes as we increase the number of periods?

**Setup**: Price European call, K = 100, S₀ = 100, σ = 30%, r = 5%, T = 1

**Binomial parameters**: 
- Δt = T/N (time step)
- u = e^{σ√Δt} ≈ 1 + σ√Δt
- d = e^{-σ√Δt} ≈ 1 - σ√Δt
- ℚ(up) = (e^{rΔt} - d)/(u - d)

**Convergence results**:

| N periods | Δt | Binomial Price | Black-Scholes | Error | Time |
|-----------|-----|----------------|---------------|-------|------|
| 10 | 0.100 | USD 13.89 | USD 14.23 | -USD 0.34 | <1ms |
| 50 | 0.020 | USD 14.08 | USD 14.23 | -USD 0.15 | 2ms |
| 100 | 0.010 | USD 14.15 | USD 14.23 | -USD 0.08 | 5ms |
| 500 | 0.002 | USD 14.21 | USD 14.23 | -USD 0.02 | 120ms |
| 1000 | 0.001 | USD 14.22 | USD 14.23 | -USD 0.01 | 480ms |

**Black-Scholes price** (from Step 22b): C_BS = USD 14.23

**Observations**:
1. **Monotonic convergence**: Binomial approaches Black-Scholes from below
2. **Rate**: Error ~ O(1/√N), so need 4× periods to halve error
3. **Practical**: N=100-500 sufficient for most applications (error < USD 0.10)
4. **Computational cost**: O(N²) for tree, O(N) for PDE methods

**💡 Why convergence works**: As Δt → 0, discrete random walk → Brownian motion (Central Limit Theorem). The binomial distribution approaches the lognormal distribution for stock prices.

**💡 Key insight**: The binomial model demonstrates that continuous-time models (like Black-Scholes) are limiting cases of discrete-time models. This provides both theoretical justification and numerical methods for pricing.

<a id="section-15-3-2-continuous-ftap"></a>
### 15.3.2: Continuous-Time FTAP

**Step 18: Moving to Continuous Time**

** (harrison_kreps_pliska_framework)**: Modeling assumptions for continuous time:
- Filtered probability space (Ω, ℱ, {ℱ_t}, ℙ)
- Adapted price processes for traded assets
- Self-financing trading strategies  
- Discounted prices as semimartingales

**🎯 Think of it like this**: Continuous time is like having infinite trading opportunities, which creates new challenges and opportunities.

** (first_fundamental_theorem)** - Continuous time:

**Statement (practical form)**: NFLVR ⟺ ∃ equivalent (local) martingale measure $\mathbb{Q}\\sim\\mathbb{P}$ such that discounted traded prices are $\mathbb{Q}$-(local) martingales.

**Technical note**: In very general semimartingale settings (especially with unbounded jumps), “martingale measure” is sometimes replaced by a sigma-martingale (or local martingale) measure; the exact statement depends on admissibility/integrability assumptions.

**🤔 Why NFLVR (not just NA)**: In continuous time, you can construct "free lunch with vanishing risk" strategies that aren't quite arbitrage but come arbitrarily close. NFLVR rules out these pathological cases.

** (equivalent_martingale_measure)**: 
- ℚ ~ ℙ: equivalent measures (agree on null sets)
- For the bank account numeraire $B_t$, the discounted price $S_t/B_t$ is a $\mathbb{Q}$-(local) martingale for all traded assets $S$ (with dividends treated in the usual “cum-dividend total return” way).
- Financial interpretation: after discounting by $B_t$, tradable prices have no drift in the martingale sense under $\mathbb{Q}$.
- **Prerequisite**: Equivalent measures (Ch 14), Radon-Nikodym derivatives (Ch 14), Martingales (Ch 6)
- **Used in**: Risk-neutral pricing (§15.4.1), Girsanov theorem applications (Ch 14), FTAP (§15.3)
- **See also**: Completeness , Change of measure (Ch 14), SDF 

**Step 18a: The Second FTAP in Continuous Time**

** (second_fundamental_theorem)** - Continuous time:

**Statement**: Market is complete ⟺ EMM is unique

** (market_completeness)**: 
Every ℱ_T-measurable payoff X (with 𝔼^ℚ[|X|] < ∞) can be replicated by trading the basic assets.
- **Prerequisite**: Replication strategies (Ch 11), Self-financing portfolios (Ch 11), Measurability (Ch 3)
- **Used in**: Second FTAP (§15.3.1), Incomplete markets (§15.5), Pricing uniqueness (§15.3.2)
- **See also**: EMM uniqueness , Dimension criterion , Hedging (Ch 17)

** (completeness_criteria)**:

**Diffusion rank criterion (rule of thumb)**: if prices are driven by a $d$-dimensional Brownian motion and there are $n$ traded risky assets, then completeness (w.r.t. the model filtration) requires the $n\\times d$ volatility matrix to have full rank $d$ (so necessarily $d \\le n$).

**Examples**:
- **Black-Scholes**: 1 stock + 1 Brownian motion → complete (rank 1)
- **Two stocks, one Brownian factor**: still complete (the extra stock is redundant, not an extra risk source)
- **Stochastic volatility**: 1 stock + 2 Brownian motions (price + vol) → incomplete
- **Stock with jumps**: diffusion + jump risk → incomplete unless additional traded assets span the jump risk (Ch 19–20)

**Volatility matrix criterion**: The diffusion coefficient matrix must be non-degenerate (full rank).

---

### 📊 Visual Understanding: Complete vs Incomplete Markets

Let's visualize the key difference between complete and incomplete markets through the relationship between tradeable assets and risk sources.

**DIAGRAM 1: Complete Market (Black-Scholes)**

```
TRADEABLE ASSETS          RISK SOURCES          MARKET STATUS
─────────────────         ────────────          ─────────────

   📊 Stock              ━━━━━━━━━━━━━━━━     ✓ COMPLETE
        ↕                     W_t              
   💰 Bond               (1 Brownian motion)    • Every payoff 
                                                  replicable
                                                • Unique EMM ℚ
                                                • Perfect hedging
Dimension: 2 assets - 1 (bond) = 1 dimension
Risk sources: 1 Brownian motion
Match: 1 = 1 ✓
```

**Why complete?** The stock's randomness is driven by a single Brownian motion W_t. Since we can trade the stock continuously, we can replicate any payoff that depends on W_t. The bond provides the risk-free component.

**DIAGRAM 2: Incomplete Market (Stochastic Volatility)**

```
TRADEABLE ASSETS          RISK SOURCES          MARKET STATUS
─────────────────         ────────────          ─────────────

   📊 Stock              ━━━━━━━━━━━━━━━━     ✗ INCOMPLETE
        ↕                W₁_t (price BM)
   💰 Bond                                      • Some payoffs
                         ━━━━━━━━━━━━━━━━       NOT replicable
                         W₂_t (vol BM)        • Multiple EMMs
                                              • Imperfect hedging
   ❌ Cannot trade                            • Pricing bounds
      volatility
      directly!

Dimension: 2 assets - 1 (bond) = 1 dimension
Risk sources: 2 Brownian motions (W₁, W₂)
Mismatch: 1 < 2 ✗
```

**Why incomplete?** The stock is driven by TWO sources of randomness: price movements (W₁) and volatility changes (W₂). We can only trade the stock (which gives us access to W₁), but we **cannot directly trade volatility**. This creates a "missing market" for volatility risk.

**DIAGRAM 3: Dimension Criterion Visualization**

```
MODEL COMPARISON TABLE:

┌──────────────────────┬─────────────┬──────────────┬───────────┬────────────┐
│ Model                │ Assets      │ Risk Sources │ Complete? │ EMM Status │
├──────────────────────┼─────────────┼──────────────┼───────────┼────────────┤
│ Black-Scholes        │ Stock, Bond │ 1 BM (W)     │ ✓ Yes     │ Unique ℚ   │
│                      │ Dim: 1      │ Dim: 1       │ Match!    │            │
├──────────────────────┼─────────────┼──────────────┼───────────┼────────────┤
│ Two stocks (same BM) │ S₁, S₂,     │ 1 BM (shared)│ ✓ Yes     │ Unique ℚ   │
│ (consistent SR)      │ Bond        │ Dim: 1       │ S₂ is     │ (or no ℚ   │
│ dS₁ = μ₁ S₁ dt +     │ Dim: 2      │              │ redundant │  if SRs    │
│   σ₁ S₁ dW           │             │              │           │  differ)   │
│ dS₂ = μ₂ S₂ dt +     │             │              │           │            │
│   σ₂ S₂ dW (same W!) │             │              │           │            │
├──────────────────────┼─────────────┼──────────────┼───────────┼────────────┤
│ Heston               │ Stock, Bond │ 2 BMs        │ ✗ No      │ Multiple ℚ │
│ (Stochastic Vol)     │ Dim: 1      │ (W_S, W_v)   │ 1 < 2     │            │
│                      │             │ Dim: 2       │           │            │
├──────────────────────┼─────────────┼──────────────┼───────────┼────────────┤
│ Jump-Diffusion       │ Stock, Bond │ 1 BM + Jumps │ ✗ No      │ Multiple ℚ │
│ (Merton)             │ Dim: 1      │ Dim: ∞       │ 1 < ∞     │            │
│                      │             │ (uncountable)│           │            │
├──────────────────────┼─────────────┼──────────────┼───────────┼────────────┤
│ Black-Scholes        │ Stock, VIX, │ 2 BMs        │ ✓ Yes     │ Unique ℚ   │
│ + VIX futures        │ Bond        │ (W_S, W_v)   │ Match!    │            │
│ (if VIX tradeable)   │ Dim: 2      │ Dim: 2       │ 2 = 2     │            │
└──────────────────────┴─────────────┴──────────────┴───────────┴────────────┘
```

**DIAGRAM 4: Information Flow - Complete vs Incomplete**

```
COMPLETE MARKET:
All risk sources → Can be hedged with traded assets

    ┌─────────────┐
    │   W_t       │  (Brownian motion)
    │  (risk)     │
    └──────┬──────┘
           │
           ├──→ Drives stock price S_t
           │
           └──→ Trade stock → Hedge W_t risk ✓
           
Result: Perfect replication of any W_t-contingent payoff


INCOMPLETE MARKET:
Some risk sources → CANNOT be hedged

    ┌─────────────┐         ┌─────────────┐
    │   W₁_t      │         │   W₂_t      │
    │ (price BM)  │         │  (vol BM)   │
    └──────┬──────┘         └──────┬──────┘
           │                       │
           ├──→ Drives S_t         │
           │                       │
           │    Cannot trade ──────┘
           │    volatility! ✗
           │
           └──→ Trade stock → Hedge W₁ only ✓
           
Result: W₂-contingent payoffs CANNOT be perfectly replicated
        → Multiple ways to "price" the unhedgeable risk
        → Multiple EMMs ℚ ∈ 𝒬
```

**DIAGRAM 5: Volatility Matrix Criterion**

For a system of SDEs:
```
dS₁ = μ₁ dt + σ₁₁ dW₁ + σ₁₂ dW₂
dS₂ = μ₂ dt + σ₂₁ dW₁ + σ₂₂ dW₂
```

The **volatility matrix** is:
```
Σ = [ σ₁₁  σ₁₂ ]
    [ σ₂₁  σ₂₂ ]
```

**Completeness criterion**: rank(Σ) must equal the number of *independent* Brownian drivers in the model. If Σ is m × d with m risky assets and d Brownian motions, completeness requires rank(Σ) = d. (So we need d ≤ m, but m can exceed d — extra assets are redundant, not a problem.)

**Example - Two Stocks Driven by One BM (Redundantly Complete)**:
```
dS₁ = μ₁ S₁ dt + σ₁ S₁ dW
dS₂ = μ₂ S₂ dt + σ₂ S₂ dW   (same Brownian motion!)

Σ = [ σ₁ ]    (one column: only one BM)
    [ σ₂ ]

rank(Σ) = 1 = number of BMs → COMPLETE (S₂ is redundant)
```

Both stocks are driven by the same W. Either stock alone already spans the W-risk, so the natural filtration ℱ_t^W is hedgeable with one stock + bond. The model is arbitrage-free only if Sharpe ratios match ((μ₁−r)/σ₁ = (μ₂−r)/σ₂); otherwise no EMM exists (arbitrage). When an EMM exists, it is unique.

**Example - Black-Scholes + VIX (Complete)**:
```
dS = r S dt + √v S dW_S
dv = κ(θ - v) dt + ξ√v dW_v

If VIX futures are traded, we effectively have 2 assets for 2 BMs:

Σ = [ √v S    0      ]  (stock driven by W_S)
    [   0    ξ√v    ]  (VIX driven by W_v)

det(Σ) = √v S · ξ√v ≠ 0 → Full rank → COMPLETE
```

**💡 Key Insights**:

1. **Completeness = Dimension matching**: # (independent traded assets) = # (independent risk sources)

2. **Linear algebra connection**: The volatility matrix Σ must have full rank (no redundant assets or "missing markets")

3. **Why it matters**: 
   - Complete → Unique pricing via replication
   - Incomplete → Pricing bounds, model risk, unhedgeable exposures

4. **Real world**: Most markets are incomplete (stochastic vol, jumps, credit risk, liquidity risk)

5. **Solutions for incompleteness** (Ch 15.5):
   - Super-replication (conservative bounds)
   - Utility-based pricing (personal preferences)
   - Calibration to liquid instruments (pick specific ℚ ∈ 𝒬)

**💡 Practical takeaway**: In continuous time, completeness depends on having enough independent sources of randomness to hedge all possible risks. When markets are incomplete, derivative pricing requires additional assumptions beyond no-arbitrage.

---

### 📊 Summary Table: Complete vs Incomplete Markets

| Aspect | Complete Market | Incomplete Market |
|--------|----------------|-------------------|
| **Definition** | Every ℱ_T-measurable payoff is replicable | Some payoffs cannot be replicated |
| **EMM** | Unique risk-neutral measure ℚ | Multiple EMMs: ℚ ∈ 𝒬 |
| **Pricing** | Unique price for every derivative | Pricing bounds [V_min, V_max] |
| **Criterion** | # (independent assets) = # (risk sources) | # (assets) < # (risk sources) |
| **Example (Complete)** | Black-Scholes: 1 stock + 1 BM | - |
| **Example (Incomplete)** | - | Heston: 1 stock driven by 2 BMs (price, vol) |
| **Another Example** | Black-Scholes + VIX tradeable: 2 assets, 2 BMs | Merton jump-diffusion: 1 BM + jumps |
| **Hedging** | Perfect replication possible | Imperfect hedging, residual unhedgeable risk |
| **Model Selection** | Any consistent model gives same price | Different models → different ℚ → different prices |
| **Practical Reality** | Rare (idealization) | Most real markets are incomplete |
| **Trading Implications** | Zero bid-ask spread (theoretically) | Non-zero spreads reflect hedging uncertainty |

**Key takeaway**: The Second FTAP says "Unique EMM ⟺ Complete market". When you lose uniqueness, you get pricing intervals instead of single prices—this is model risk in action!

---

> **💡 Interview Spotlight — State the First and Second Fundamental Theorems of Asset Pricing**
>
> **🎯 60-Second Answer**: **First FTAP**: No-arbitrage (NFLVR in continuous time) is **equivalent to** the existence of an **equivalent (local) martingale measure** ℚ ~ ℙ under which discounted traded prices are (local) martingales. **Second FTAP**: A market is **complete** (every payoff replicable) **if and only if** the EMM is **unique**. Together: arbitrage-free guarantees pricing is possible; completeness guarantees pricing is unique. **Incompleteness** means multiple valid prices (pricing bounds), reflecting unhedgeable risks.
>
> **📝 Whiteboard Derivation** (4 key steps):
> 1. **First FTAP**: NFLVR ⟺ ∃ ℚ ~ ℙ such that $S_t/B_t$ is a ℚ-(local) martingale for all traded assets $S$
> 2. **Second FTAP**: Market complete ⟺ ℚ is unique (only one EMM)
> 3. **Completeness criterion (diffusions)**: Complete if the volatility matrix has full rank (all Brownian risk sources are spanned)
> 4. **Incomplete example**: Heston: 1 stock driven by 2 BMs (price W_S, vol W_v) → 1 asset < 2 sources → incomplete, multiple ℚ
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Why NFLVR instead of just NA for continuous time?  
>   **A**: Continuous time allows "free lunch with vanishing risk" (doubling strategies, near-arbitrage sequences) not ruled out by NA; NFLVR prevents these pathological cases
> - **Q**: What does "equivalent" mean in EMM?  
>   **A**: ℚ ~ ℙ means same null sets: ℙ(A)=0 ⟺ ℚ(A)=0; ensures strategies impossible under ℙ remain impossible under ℚ (no "probability leakage")
> - **Q**: Can you have no-arbitrage but incomplete market?  
>   **A**: Yes—First FTAP gives ∃ ℚ (at least one), Second FTAP says unique ℚ only if complete; incomplete means multiple ℚ ∈ 𝒬 all valid
>
> **✓ Sanity Checks** (Do This at the Board):
> - **Dimension test**: Black-Scholes has 1 risky asset (stock) + 1 BM → 1=1 → complete ✓; Heston has 1 asset + 2 BMs → 1<2 → incomplete ✓
> - **EMM count**: Complete → unique ℚ → unique price V=𝔼ℚ[e^(-rT)Φ]; Incomplete → multiple ℚᵢ → price interval [min V_i, max V_i]
> - **Replication**: Complete → every payoff Φ(S_T) has replicating portfolio θ with V_t = 𝔼ℚ[e^(-r(T-t))Φ | ℱ_t]; Incomplete → some Φ not replicable
> - **Jump-diffusion**: Merton model has 1 asset + 1 BM + jump process → 1 < ∞ risk sources → incomplete; need infinitely many assets to complete!
>
> **⚠️ Production Gotcha**: **Incompleteness is model risk**. In incomplete markets, FTAP gives existence of arbitrage-free pricing measures but not uniqueness; different defensible choices of ℚ (or equivalently different SDFs / risk premia for unhedgeable factors) can move prices materially. Treat this as a governance item: report pricing bounds/sensitivity, align on a desk convention (or a calibration target), and hedge what you can with liquid instruments. **Lesson**: First FTAP says “pricing exists”, Second FTAP says “when unique.” If it’s not unique, don’t pretend there is a single canonical price without a model-risk story.

---

<a id="section-15-3-3-proof-sketch"></a>
<a id="section-15-3-3-proof-sketch-and-tools-ftap-003"></a>
### 15.3.3: Proof Sketch and Tools 

**Step 19: The Technical Machinery**

**What we do NOT provide**: Full rigorous proofs (see references: Delbaen-Schachermayer, Karatzas-Shreve)

** (ftap_proof_sketch)**: Tool map for "⟹" direction (NFLVR → EMM exists):

**Step 1**: Localization and compactification
- Work with bounded strategies to avoid technical issues
- Use compactness arguments

**Step 2**: Separating convex sets (functional analysis)
- Attainable payoffs vs positive payoffs
- Apply Hahn-Banach theorem

**Step 3**: Hahn-Banach theorem → existence of linear functional
- This gives us the pricing functional
- Must be positive (no negative prices)

**Step 4**: Construct density process Z_t (martingale under ℙ)
- Z_t = 𝔼^ℙ[Z_T | ℱ_t]
- This is the Radon-Nikodym derivative process

**Step 5**: Define ℚ via dℚ/dℙ = Z_T
- Change of measure formula
- Verify ℚ is a probability measure

**Step 6**: Verify Z_t makes discounted prices martingales under ℚ
- Apply Girsanov theorem
- Check martingale property

**🔧 Key technical ingredients**: 
- Stochastic calculus
- Martingale theory  
- Functional analysis
- Convex optimization

**💡 Think of it like this**: The proof is like building a bridge between the geometric world (separating hyperplanes) and the probabilistic world (martingale measures).

---

### 📚 For the Advanced Reader: Functional Analysis Tools in FTAP

The full rigorous proof of the continuous-time FTAP relies on several deep results from functional analysis and measure theory. Here's a roadmap for those interested in the mathematical machinery:

**1. Hahn-Banach Theorem**
- **Role**: Extends linear functionals from subspaces to the full space while preserving bounds
- **Application**: Takes pricing functional defined on span of traded assets and extends to all contingent claims
- **Key property**: The extension maintains positivity (no negative prices)
- **Why it matters**: This is how we go from "pricing what we can trade" to "pricing everything"

**2. Kreps-Yan Theorem**
- **Role**: Characterizes absence of arbitrage in terms of closedness properties of convex sets in L⁰ topology
- **Statement**: No arbitrage ⟺ {V_T : V₀ = 0} ∩ L⁰₊ = {0} (weak closure)
- **Technical tool**: Key for proving NFLVR implies existence of EMM
- **Subtlety**: Uses sequential compactness arguments in function spaces

**3. Doob-Meyer Decomposition**
- **Role**: Separates semimartingales into martingale component + finite variation component
- **Form**: X_t = M_t + A_t where M is martingale, A is finite variation
- **Application**: Identifies drift changes needed for measure change
- **Connection to pricing**: Discounted price process must have zero drift (martingale) under EMM

**4. Girsanov-Maruyama Theorem** (generalized Girsanov)
- **Role**: More general than Girsanov for non-adapted or predictable drifts
- **Application**: Construction of EMM with general predictable integrands
- **Technical requirement**: Novikov condition for exponential martingale
- **Why needed**: Standard Girsanov assumes adapted drift; FTAP needs more generality

**5. Separating Hyperplane Theorem** (functional analysis version)
- **Setting**: Locally convex topological vector spaces
- **Statement**: Disjoint convex sets can be separated by continuous linear functional
- **Application**: Separate attainable set from positive orthant → get state prices
- **Requirement**: One set has non-empty interior (ensured by NFLVR)

**Key references for rigorous proofs**:
- **Delbaen & Schachermayer (1994)**: "A general version of the fundamental theorem of asset pricing" (Mathematische Annalen)
- **Delbaen & Schachermayer (1998)**: "The fundamental theorem of asset pricing for unbounded stochastic processes" (Mathematische Annalen)
- **Karatzas & Shreve (1998)**: "Methods of Mathematical Finance" (Chapter 1, Springer) - More accessible treatment
- **Rogers & Williams (2000)**: "Diffusions, Markov Processes and Martingales, Vol 2" (Cambridge) - Background on semimartingales
- **Protter (2004)**: "Stochastic Integration and Differential Equations" (Springer) - Comprehensive stochastic calculus reference

**⚠️ Warning**: These proofs are highly technical and assume strong background in:
- Measure theory (Radon-Nikodym theorem, absolute continuity, σ-algebras)
- Functional analysis (Banach spaces, weak topologies, convex analysis)
- Stochastic analysis (martingales, semimartingales, stochastic integration)

**💡 For practitioners**: The economic intuition we provide in the main text is sufficient for applications. The technical machinery ensures that intuition holds rigorously under general conditions. Focus on understanding what FTAP tells us (NA ⟺ EMM exists) rather than how to prove it.

---

<a id="section-15-3-4-scope-limitations"></a>
### 15.3.4: Scope, Limitations, and When FTAP Fails

**Step 20: When Theory Meets Reality**

**Assumptions required**:
- Locally bounded semimartingale price processes
- No transaction costs (frictionless trading)
- Continuous trading (can trade any time)
- No constraints (short-selling allowed, no margin requirements)

**🚨 Where FTAP may fail or need modification**:

**Transaction costs**: NFLVR may not imply unique pricing
- Bid-ask spreads create pricing ranges
- Small arbitrages may persist due to costs

**Constraints**: 
- Short-sale constraints reduce attainable set
- Margin requirements limit leverage
- Different borrowing/lending rates

**Illiquid markets**: 
- Large trades affect prices (market impact)
- Perfect replication breaks down

**Model misspecification**: 
- Real assets may not be semimartingales
- Jumps, defaults, or other discontinuities

**Extensions and generalizations**:
- **Portfolio constraints**: Cone of admissible strategies
- **Stochastic interest rates**: Numeraire approach  
- **Large financial markets**: Infinite-dimensional asset space

**🎯 Practical takeaway**: FTAP provides the idealized foundation. Real markets require adaptations, which we'll explore in Chapter 21.

**💡 Key insight**: The FTAP is like the laws of physics—they work perfectly in ideal conditions, but real-world applications require adjustments for friction, constraints, and imperfections.

---

### 📚 For the Advanced Reader: Large Financial Markets Theory

When markets have infinitely many assets (e.g., continuum of bond maturities in interest rate models), classical FTAP requires significant modifications. This is the realm of **large financial markets theory**.

**Finite vs Infinite Dimensional Markets**

| Aspect | Finite Markets (Standard FTAP) | Large Markets (Extension) |
|--------|-------------------------------|---------------------------|
| **Asset space** | Finite number of stocks/bonds | Continuum of assets (e.g., all maturities) |
| **Completeness** | Unique EMM ⟺ Completeness | May have "approximate completeness" without uniqueness |
| **Example** | Black-Scholes (1 stock) | Heath-Jarrow-Morton (continuum of zero-coupon bonds) |
| **Arbitrage** | Classical arbitrage: finite strategies | Need to rule out "asymptotic arbitrage" |

**Asymptotic Arbitrage** (the problem)
- **Definition**: Sequence of strategies with uniformly bounded downside risk but growing profit
- **Example in term structure**: 
  - Strategy: Long very long-dated bonds, short rolling short-dated bonds
  - Result: No finite-dimensional arbitrage, but asymptotic profit as T → ∞
  - **Issue**: Classical NFLVR doesn't rule this out!
  
**Solution: No Asymptotic Free Lunch (NAFL)**
- **Condition**: Stronger than NFLVR; rules out sequences converging to arbitrage
- **Technical definition**: No sequence of admissible strategies (θⁿ) with:
  - Uniformly bounded: sup_n |V_T^n|₋ < M < ∞ (limited downside)
  - Growing profit: lim inf_n V_T^n = +∞ in probability
- **Economic meaning**: Can't make unbounded profit with bounded risk, even "in the limit"

**Extended FTAP for Large Markets** (Kabanov-Kramkov 1994)
- **Statement**: NAFL ⟺ ∃ equivalent martingale measure
- **But**: EMM may not be unique even if market is "approximately complete"
- **Why**: Infinite dimensions create additional degrees of freedom

**Practical Implications**

1. **Fixed Income Markets**
   - Term structure has continuum of maturities (bonds for every T ∈ [0, T_max])
   - Classical FTAP doesn't directly apply
   - **Solution**: Work with finite-dimensional approximation (key rates, principal components)
   - **Trade-off**: Dimension reduction introduces model risk

2. **Model Risk in Large Markets**
   - Multiple EMMs exist even for "approximately complete" markets
   - Different yield curve models (Vasicek, CIR, HJM) → different pricing
   - **Impact**: Larger pricing ranges for exotic interest rate derivatives
   - **Example**: Long-dated swaptions have 5-10% model risk across standard models

3. **Hedging in Large Markets**
   - Perfect replication impossible (can't hold continuum of bonds)
   - **Industry practice**: Hedge with finite set of liquid instruments (2Y, 5Y, 10Y, 30Y bonds)
   - **Residual risk**: Basis risk between hedge portfolio and exotic derivative

**Contiguity and Equivalent Martingale Measures**
- **Technical issue**: When moving to infinitely many assets, EMM ℚ may not be absolutely continuous w.r.t. ℙ
- **Relaxation**: Use **contiguous measures** instead of equivalent measures
- **Definition**: ℚ contiguous to ℙ if ℙ(A) = 0 ⟹ ℚ(A) = 0 (one direction only)
- **Implication**: Allows more general pricing measures, but interpretation changes

**When Large Markets Theory Matters**
- ✓ Interest rate modeling (HJM, BGM/LIBOR market models)
- ✓ Commodity forward curves (continuum of futures maturities)
- ✓ Variance swaps (in continuous-tenor implied volatility surface)
- ✗ Single-stock equity derivatives (finite assets, standard FTAP applies)
- ✗ FX options with finite maturities (finite assets)

**Key references**:
- **Kabanov & Kramkov (1994)**: "Large financial markets: Asymptotic arbitrage and contiguity" (Theory of Probability & Its Applications)
- **Delbaen & Schachermayer (1997)**: "The Banach space of workable contingent claims in arbitrage theory" (Annales de l'Institut Henri Poincaré)
- **Klein & Schachermayer (1996)**: "Asymptotic arbitrage in non-complete large financial markets" (Theory of Probability & Its Applications)
- **Björk (2009)**: "Arbitrage Theory in Continuous Time" (Oxford) - Chapter 14 on large markets

**💡 Bottom line**: For standard equity and FX derivatives, classical FTAP is sufficient. For interest rate derivatives with many maturities, be aware that you're implicitly using finite-dimensional approximation, which introduces model risk beyond the usual completeness issues.

---

### 🎯 Interview Checkpoint — Section 15.3: Fundamental Theorems of Asset Pricing

**Quick Questions** (2-3 minutes each):
1. **Recall**: State the First Fundamental Theorem: NA ⟺ ∃ EMM.
2. **Concept**: What does the Second Fundamental Theorem say about market completeness?
3. **Application**: How do you check if a binomial tree model is complete?

**Whiteboard Challenge** (5-7 minutes):
- For a binomial model with u=1.2, d=0.9, r=0.05, show EMM exists and find ℚ(up).
- Hint: Solve d < e^r < u for existence, then ℚ(up) = (e^r - d)/(u - d).

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

<a id="section-154-replication"></a>
<a id="section-154-risk-neutral"></a>
## 15.4: Risk-Neutral Pricing, SDF Identity, and Numeraires {#15-4-risk-neutral-pricing-sdf-identity-and-numeraires}

### 🎯 Two Ways to Price: Risk-Neutral vs SDF

**Step 21: The Two Faces of Pricing**

We now have two equivalent approaches to pricing derivatives:
1. **Risk-neutral expectation**: V₀ = e^{-rT}𝔼^ℚ[payoff_T]
2. **SDF expectation**: V₀ = 𝔼^ℙ[M·payoff_T]

Both give the same answer, but they use different perspectives. When should you use each? It depends on what information you have and what you're trying to compute.

**🎯 Think of it like this**: It's like having two different calculators that give the same answer—one might be more convenient for certain problems than the other.

<a id="section-151-risk-neutral-pricing"></a>
<a id="section-15-3-risk-neutral-pricing-formula"></a>
<a id="section-15-3-risk-neutral-formula"></a>
<a id="section-15-3-pricing-at-different-times"></a>
<a id="section-15-3-constructing-risk-neutral-measure"></a>
<a id="section-15-3-constructing-emm"></a>
<a id="section-15-3-constructing-emm-girsanov"></a>
<a id="section-15-3-constructing-density"></a>
<a id="section-15-3-risk-neutral-drift"></a>
<a id="section-15-4-pricing-calls-via-ftap"></a>
### 15.4.1: Risk-Neutral Pricing Formula

**Step 22: The Magic Formula**

** (risk_neutral_pricing_formula)**: V₀ = e^{-rT}𝔼^ℚ[payoff_T]

**🎯 Why this works**: Under the EMM ℚ, discounted prices are martingales (by definition of EMM). This means:
𝔼^ℚ[e^{-rT}S_T | ℱ_0] = S₀

**💡 Why drift μ doesn't matter**: The EMM eliminates risk preferences from pricing. The physical drift μ includes a risk premium, but under ℚ, all assets have the same expected return r.

**🤝 Why everyone agrees on price**: The EMM ℚ is determined by no-arbitrage conditions, not by individual risk preferences. It's an "objective" measure in the sense that all market participants should agree on it.

**Step 22a: How ℚ is found**

** (emm_construction)**: How ℚ is found (conceptual, no Ch 14 re-derivation):

**In Black-Scholes**: Change drift from μ to r via Girsanov theorem
- Under ℙ: dS = μS dt + σS dW^ℙ  
- Under ℚ: dS = rS dt + σS dW^ℚ
- The transformation: W^ℚ = W^ℙ + ∫₀ᵗ θ_s ds where θ = (μ-r)/σ

**In binomial**: Solve for ℚ(up) making discounted stock a martingale
- We saw this in the CRR example: ℚ(up) = (e^r - d)/(u - d)

**General principle**: ℚ must make all discounted traded assets martingales

**Step 22b: Worked example - European call in Black-Scholes**

**Setup**: 
- **Stock price**: S₀ = 100
- **Strike**: K = 100 (at-the-money)
- **Risk-free rate**: r = 5% per year
- **Volatility**: σ = 30% per year
- **Time to maturity**: T = 1 year

**Step 1: Stock dynamics under ℚ**

Under the risk-neutral measure ℚ, the stock price at time T is:
S_T = S₀ exp((r - σ²/2)T + σ√T Z) where Z ~ N(0,1)

Substituting values:
S_T = 100 exp((0.05 - 0.045)×1 + 0.30×√1×Z)
    = 100 exp(0.005 + 0.30Z)

**🎯 Key observation**: No physical drift μ appears! Only r (the risk-free rate).

**Step 2: Apply risk-neutral pricing formula**

The call price is:
C = e^{-rT}𝔼^ℚ[max(S_T - K, 0)]

This expectation can be evaluated using the Black-Scholes formula:
C = S₀Φ(d₁) - Ke^{-rT}Φ(d₂)

where:
d₁ = [ln(S₀/K) + (r + σ²/2)T] / (σ√T)
d₂ = d₁ - σ√T
Φ(·) is the standard normal CDF

**Step 3: Calculate d₁ and d₂**

d₁ = [ln(100/100) + (0.05 + 0.045)×1] / (0.30×1)
   = [0 + 0.095] / 0.30
   = **0.3167**

d₂ = 0.3167 - 0.30×1 = **0.0167**

**Step 4: Look up normal CDF values**

Φ(d₁) = Φ(0.3167) = 0.6243
Φ(d₂) = Φ(0.0167) = 0.5067

**Step 5: Calculate call price**

C = S₀Φ(d₁) - Ke^{-rT}Φ(d₂)
  = 100×0.6243 - 100×e^{-0.05}×0.5067
  = 62.43 - 100×0.9512×0.5067
  = 62.43 - 48.20
  = **USD 14.23**

**Interpretation**:
- An at-the-money call with 30% volatility and 1-year maturity costs **USD 14.23**
- This is about 14% of the stock price
- The price depends only on (S₀, K, r, σ, T), **not** on the physical drift μ
- All market participants should agree on this price (given they agree on σ)

**💡 Why no μ?** The risk-neutral measure ℚ adjusts probabilities to eliminate risk preferences. The physical drift μ contains a risk premium, but under ℚ, the drift is replaced by r. This is the magic of risk-neutral pricing!

---

> **💡 Interview Spotlight — Apply Black-Scholes: C = S₀Φ(d₁) - Ke^(-rT)Φ(d₂)**
>
> **🎯 60-Second Answer**: **Black-Scholes formula** prices European calls as C = S₀Φ(d₁) - Ke^(-rT)Φ(d₂) where d₁ = [ln(S₀/K) + (r+½σ²)T]/(σ√T) and d₂ = d₁ - σ√T. **Interpretation**: S₀Φ(d₁) = expected stock value if exercised (Δ-weighted), Ke^(-rT)Φ(d₂) = expected strike payment discounted. Φ(d₂) ≈ risk-neutral probability of finishing ITM. **Key insight**: Depends only on (S₀, K, r, σ, T), NOT on μ (real drift)—hedging eliminates directional risk. For puts: P = Ke^(-rT)Φ(-d₂) - S₀Φ(-d₁). **Assumptions**: Constant σ, no jumps, continuous trading, no transaction costs.
>
> **📝 Whiteboard Derivation** (5 steps for ATM call):
> 1. **Inputs**: S₀=100, K=100, r=5%, σ=30%, T=1yr
> 2. **d₁**: d₁ = [ln(100/100) + (0.05+0.045)×1]/(0.30×1) = 0.095/0.30 = 0.317; Φ(0.317) = 0.624
> 3. **d₂**: d₂ = 0.317 - 0.30×1 = 0.017; Φ(0.017) = 0.507
> 4. **Price**: C = 100×0.624 - 100×e^(-0.05)×0.507 = 62.4 - 48.2 = **USD 14.2**
> 5. **Sanity**: 14% of stock price; ITM prob ≈ 51% (Φ(d₂)); higher vol → higher C ✓
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: What do Φ(d₁) and Φ(d₂) represent?  
>   **A**: Φ(d₂) ≈ ℚ(S_T > K) (risk-neutral ITM probability); Φ(d₁) is Δ (hedge ratio, ∂C/∂S), also equals ℙ^S(S_T > K) under stock numeraire
> - **Q**: Why is d₁ = d₂ + σ√T?  
>   **A**: Adjustment for lognormal drift; d₁ accounts for convexity (Jensen's inequality) when computing 𝔼[S_T·𝟙{S_T>K}]; σ√T term is ½σ²T drift correction
> - **Q**: How does Black-Scholes handle dividends?  
>   **A**: Replace S₀ with S₀e^(-qT) (continuous yield q) or S₀-PV(divs) (discrete); or modify d₁, d₂: d₁ = [ln(S₀/K)+(r-q+½σ²)T]/(σ√T)
>
> **✓ Sanity Checks** (Do This at the Board):
> - **ATM (S=K)**: ln(S₀/K)=0, so d₁ ≈ (r+½σ²)T/(σ√T) > 0; d₂ ≈ (r-½σ²)T/(σ√T); Φ(d₂) ≈ 0.5 (50% ITM prob if r≈0)
> - **Deep ITM (S>>K)**: d₁, d₂ → ∞, Φ(d₁),Φ(d₂) → 1; C → S₀ - Ke^(-rT) (intrinsic value, no time value)
> - **Deep OTM (S<<K)**: d₁, d₂ → -∞, Φ → 0; C → 0 (worthless)
> - **Zero vol (σ=0)**: C = max(S₀e^(rT) - K, 0)e^(-rT) = max(S₀ - Ke^(-rT), 0) (deterministic, forward value)
> - **Put-call parity check**: C - P = S₀ - Ke^(-rT); P = Ke^(-rT)Φ(-d₂) - S₀Φ(-d₁); verify C-P = S-Ke^(-rT) ✓
>
> **⚠️ Production Gotcha**: **Negative rates break naive implementations**. Black–Scholes works fine with negative $r$ (just plug it in), but production code often contains hidden assumptions like `assert r >= 0` or special-case logic that crashes or silently misprices when $r \\lt 0$. **Fix**: (1) test `r < 0` cases explicitly, (2) remove arbitrary `r > 0` assertions, (3) remember that for sufficiently negative rates the forward can decline, which changes intuition for deep ITM/OTM options. This is a model implication, not a bug.

---

**Step 22c: Common misconception clarifications**

❌ **"Stocks grow at rate r under ℚ"** 
✓ **"Discounted stocks are martingales under ℚ"** - This is the precise statement

❌ **"Investors are risk-neutral"**
✓ **"ℚ is a mathematical tool, not a description of preferences"**

❌ **"ℚ represents actual probabilities"**
✓ **"ℚ removes risk preferences from pricing"** - This is the economic insight

**💡 Key insight**: Risk-neutral pricing doesn't mean investors are risk-neutral—it means we can price derivatives without knowing their risk preferences!

---

### 📊 Visual Comparison: Risk-Neutral ℚ vs Physical ℙ Measures

One of the most confusing aspects of derivative pricing is understanding the difference between the physical measure ℙ (reality) and the risk-neutral measure ℚ (pricing tool). Let's visualize this clearly.

**DIAGRAM 1: Side-by-Side Comparison**

```
┌────────────────────────────────────┬────────────────────────────────────┐
│   PHYSICAL MEASURE ℙ               │   RISK-NEUTRAL MEASURE ℚ           │
│   (What actually happens)          │   (Pricing tool)                   │
├────────────────────────────────────┼────────────────────────────────────┤
│                                    │                                    │
│ PURPOSE:                           │ PURPOSE:                           │
│ • Forecasting future prices       │ • Pricing derivatives              │
│ • Risk management                  │ • Computing fair values            │
│ • Statistical estimation           │ • Hedging portfolios               │
│                                    │                                    │
│ STOCK DYNAMICS:                    │ STOCK DYNAMICS:                    │
│ dS = μ S dt + σ S dW^ℙ             │ dS = r S dt + σ S dW^ℚ             │
│      ↑              ↑               │      ↑              ↑               │
│   Real drift    Real BM            │  Risk-free    Modified BM          │
│   (with risk                       │  rate (no                          │
│   premium)                         │  premium)                          │
│                                    │                                    │
│ DRIFT:                             │ DRIFT:                             │
│ μ = r + λσ                         │ r (risk-free rate)                 │
│ where λ = risk premium (Sharpe)    │                                    │
│ Typical: μ ≈ 8-12% for stocks      │ Typical: r ≈ 4-5%                  │
│                                    │                                    │
│ VOLATILITY:                        │ VOLATILITY:                        │
│ σ (actual volatility)              │ σ (SAME volatility!)               │
│ Typical: σ ≈ 15-30% for stocks     │ ✓ Unchanged by measure change      │
│                                    │                                    │
│ PROBABILITY:                       │ PROBABILITY:                       │
│ Real-world probabilities           │ "Risk-adjusted" probabilities      │
│ Estimated from historical data     │ Implied from market prices         │
│                                    │                                    │
│ RELATIONSHIP:                      │ RELATIONSHIP:                      │
│ dℚ/dℙ = Z_T (density)              │ ℚ defined via Girsanov theorem     │
│ M = (1/B_T)·Z_T (SDF)              │ W^ℚ = W^ℙ + ∫θdt where θ=(μ-r)/σ   │
│                                    │                                    │
│ USES:                              │ USES:                              │
│ ✓ Portfolio optimization           │ ✓ Option pricing (Black-Scholes)   │
│ ✓ Risk budgeting                   │ ✓ Hedging strategies               │
│ ✓ Backtesting strategies           │ ✓ Arbitrage detection              │
│ ✓ Performance attribution          │ ✓ Mark-to-market valuation         │
│ ✗ DO NOT use for pricing!          │ ✗ DO NOT use for forecasting!      │
└────────────────────────────────────┴────────────────────────────────────┘
```

**DIAGRAM 2: Stock Price Distribution Under Both Measures**

```
Stock price S_T distribution at T = 1 year
Starting price S₀ = $100, σ = 30%, r = 5%, μ = 10%

Under Physical Measure ℙ:
    
    Density
      │         Mean = S₀ e^μT = $110.52
      │           ↓
      │          ╱│╲
      │         ╱ │ ╲
      │        ╱  │  ╲
      │       ╱   │   ╲___
      │      ╱    │       ╲___
      │_____╱_____|___________╲_______→ S_T
            $80  $100  $120  $140  $160


Under Risk-Neutral Measure ℚ:
    
    Density
      │      Mean = S₀ e^rT = $105.13
      │        ↓
      │       ╱│╲
      │      ╱ │ ╲
      │     ╱  │  ╲
      │    ╱   │   ╲___
      │   ╱    │       ╲___
      │__╱_____|___________╲_______→ S_T
           $80  $100  $120  $140  $160

KEY OBSERVATIONS:
• SAME volatility σ (distributions have same spread)
• DIFFERENT means (ℙ has higher expected value due to risk premium)
• SAME support (both can take same range of values)
• Shape is similar (both lognormal with same σ)
```

**DIAGRAM 3: What Changes vs What Stays the Same**

```
MEASURE CHANGE ℙ → ℚ (via Girsanov Theorem)

WHAT CHANGES:
═════════════════════════════════════════
✗ Drift coefficient:        μ  →  r
✗ Expected stock return:    𝔼^ℙ[S_T] = S₀e^{μT}  →  𝔼^ℚ[S_T] = S₀e^{rT}
✗ Brownian motion:          W^ℙ  →  W^ℚ = W^ℙ + (μ-r)/σ · t
✗ Probabilities of events:  ℙ(S_T > K)  →  ℚ(S_T > K)

WHAT STAYS THE SAME:
═════════════════════════════════════════
✓ Volatility coefficient:   σ  =  σ
✓ Quadratic variation:      [S, S]_t = σ²S²t  (same under both measures)
✓ Realized paths:           Actual stock movements don't change!
✓ Option payoffs:           max(S_T - K, 0) is same random variable
✓ Filtration:               ℱ_t is same information structure

WHY VOLATILITY DOESN'T CHANGE:
    Volatility is determined by quadratic variation:
    σ² = lim_{Δt→0} 1/Δt · 𝔼[(ΔS/S)²]
    
    Quadratic variation is PATHWISE (doesn't depend on measure):
    [W, W]_t = t under ANY equivalent measure
    
    Therefore: σ^ℙ = σ^ℚ always!
```

**DIAGRAM 4: Calibration - Where Each Measure Comes From**

```
OBTAINING THE PHYSICAL MEASURE ℙ:
═════════════════════════════════════════════════════

Historical Data → Statistical Estimation → ℙ parameters
    │                    │
    │                    ├─→ μ: Historical average return
    │                    ├─→ σ: Historical volatility
    │                    └─→ ℙ(events): Empirical frequencies
    │
    └─→ Example: S&P 500 daily returns (1990-2024)
        • μ ≈ 10% per year (including dividends)
        • σ ≈ 18% per year
        • ℙ(crash > 20%) ≈ 2% per year


OBTAINING THE RISK-NEUTRAL MEASURE ℚ:
═════════════════════════════════════════════════════

Market Option Prices → Calibration → ℚ parameters
    │                      │
    │                      ├─→ r: Risk-free rate (observable)
    │                      ├─→ σ: Implied volatility from options
    │                      └─→ ℚ(events): Risk-neutral probabilities
    │
    └─→ Example: S&P 500 options (October 2024)
        • r = 4.75% (3-month Treasury)
        • σ_implied ≈ 18% (ATM implied vol)
        • ℚ(S_T > K): Inferred from option prices

KEY INSIGHT:
Both measures can use the SAME volatility σ ≈ 18%,
but differ in drift: μ = 10% vs r = 4.75%
Difference = 5.25% is the equity risk premium
```

**DIAGRAM 5: When to Use Which Measure - Decision Tree**

```
                    START: What are you doing?
                              │
                ┌─────────────┴─────────────┐
                │                           │
         Pricing a derivative?       Forecasting returns?
         (What's fair value?)        (What will happen?)
                │                           │
                ↓                           ↓
         USE ℚ                           USE ℙ
         ═════                           ═════
         • Option pricing                • Portfolio optimization
         • Mark-to-market                • Risk budgeting
         • Hedging                       • Performance forecasting
         • Arbitrage checks              • Backtesting
                                        • Strategy evaluation
         
         Formula:                        Formula:
         V = e^{-rT} 𝔼^ℚ[payoff]         𝔼^ℙ[S_T] = S₀ e^{μT}
         
         Example:                        Example:
         Call = S₀Φ(d₁) - Ke^{-rT}Φ(d₂) Expected SPX in 1 year:
                                        5,000 × e^{0.10} = 5,525
```

**DIAGRAM 6: Common Mistakes and How to Avoid Them**

```
MISTAKE #1: Using ℚ for forecasting
════════════════════════════════════════════════════
❌ WRONG: "Under ℚ, stock grows at r=5%, so expected 
           value in 1 year is $105"
           → Used for investment decision!

✓ RIGHT:  "Under ℙ, stock grows at μ=10%, so expected
           value is $110. But for PRICING options, I 
           use ℚ with drift r=5%."

Why it matters: You'd underestimate returns and miss
                profitable opportunities!


MISTAKE #2: Using ℙ for pricing
════════════════════════════════════════════════════
❌ WRONG: "Option price = e^{-rT} 𝔼^ℙ[max(S_T - K, 0)]"
           → Uses physical probabilities for pricing!

✓ RIGHT:  "Option price = e^{-rT} 𝔼^ℚ[max(S_T - K, 0)]"
           → Uses risk-neutral probabilities!

Why it matters: You'd misprice options and create
                arbitrage opportunities for others!


MISTAKE #3: Thinking volatility changes under ℚ
════════════════════════════════════════════════════
❌ WRONG: "Under ℚ, volatility is different from ℙ"

✓ RIGHT:  "Volatility σ is SAME under both measures!
           Only the drift changes: μ → r"

Why it matters: You'd double-count volatility risk!


MISTAKE #4: Thinking ℚ represents beliefs
════════════════════════════════════════════════════
❌ WRONG: "Traders believe stock will return 5% (using ℚ)"

✓ RIGHT:  "Traders believe stock will return 10% (ℙ),
           but for PRICING they use mathematical tool ℚ
           that assumes 5% drift to eliminate preferences"

Why it matters: Confusing pricing tool with forecasts
                leads to poor investment decisions!
```

**💡 Key Insights Summary**:

1. **Two tools for two jobs**: 
   - ℙ for forecasting (what will happen)
   - ℚ for pricing (what's it worth)

2. **Only drift changes**: μ → r when going from ℙ to ℚ
   - Volatility σ stays the same
   - This is the essence of Girsanov theorem

3. **Connection**: ℚ is derived from ℙ via SDF
   - Density (GBM example): dℚ/dℙ = Z_T = exp(-θW_T - ½θ²T) where θ = (μ-r)/σ
   - SDF: M = (1/B_T)·Z_T (so if B_T = e^{rT}, then M = e^{-rT}Z_T)

4. **Calibration sources**:
   - ℙ from historical data
   - ℚ from current market prices (implied vol, option prices)

5. **Why this works**:
   - No-arbitrage pins down relative prices → ℚ is unique (in complete markets)
   - Actual returns include risk premium → ℙ has higher drift
   - Both are consistent (related via SDF)

**🎯 Practical Rule**: 
- **Pricing**: Always use ℚ (risk-neutral measure)
- **Forecasting**: Always use ℙ (physical measure)
- Never mix them up!

---

> **💡 Interview Spotlight — Explain risk-neutral pricing: V₀ = e^(-rT)𝔼ℚ[Φ_T]**
>
> **🎯 60-Second Answer**: **Risk-neutral pricing** values derivatives as V₀ = e^(-rT)𝔼ℚ[Φ_T] where ℚ is the **risk-neutral measure** (EMM) under which discounted asset prices are martingales. Key insight: we price under ℚ (where drift = r, no risk premium) rather than physical ℙ (where drift = μ with risk premium) because **hedging eliminates risk**, allowing us to price as if investors were risk-neutral. Critically, **only drift changes** (μ → r); **volatility σ stays the same** under both measures (Girsanov only changes drift, not diffusion). This eliminates investor risk preferences from pricing—no need to know μ!
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. Under ℙ: dS = μS dt + σS dW^ℙ where μ = r + risk premium (actual drift)
> 2. Define ℚ via Girsanov: dℚ/dℙ = exp(-θW_T - ½θ²T) where θ = (μ-r)/σ (market price of risk)
> 3. Under ℚ: dS = rS dt + σS dW^ℚ (risk-neutral drift r, same volatility σ)
> 4. Price derivative: V₀ = e^(-rT)𝔼ℚ[Φ(S_T)] where Φ is payoff; no μ appears in formula! ✓
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Why don't we need to know μ (real drift) for pricing?  
>   **A**: Hedging removes directional risk; option price depends only on σ (determines replication cost via Δ-hedging), not on μ which is investor-specific
> - **Q**: Does σ change under ℚ?  
>   **A**: No—volatility is measure-invariant; quadratic variation [W,W]_t = t under any equivalent measure (Girsanov changes drift only)
> - **Q**: When would you use ℙ instead of ℚ?  
>   **A**: For forecasting (expected stock returns, risk management scenarios) use ℙ; for pricing derivatives use ℚ; never mix!
>
> **✓ Sanity Checks** (Do This at the Board):
> - Forward: F₀ = 𝔼ℚ[S_T] = S₀e^(rT) (under ℚ, stock grows at r); real-world: 𝔼ℙ[S_T] = S₀e^(μT) > F₀ (risk premium)
> - Call price: C = S₀Φ(d₁) - Ke^(-rT)Φ(d₂) uses r (not μ) in d₁ formula; d₁ = [ln(S₀/K) + (r+½σ²)T]/(σ√T)
> - Put-call parity: C - P = S - Ke^(-rT) holds under ℚ pricing (no μ term); violated if use ℙ
> - Martingale test: e^(-rt)S_t is ℚ-martingale: 𝔼ℚ[e^(-rT)S_T | ℱ_t] = e^(-rt)S_t (no drift in expectation) ✓
>
> **⚠️ Production Gotcha**: **Mixing ℙ and ℚ leads to systematic errors**. A common failure mode is: price a portfolio correctly under ℚ, then reuse the same ℚ dynamics for forecasting P&L / VaR scenarios (which should be under ℙ). This can materially misstate expected growth and risk because ℙ includes risk premia and real-world dynamics. **Fix**: use ℚ for pricing/hedging, use ℙ for forecasting and risk scenarios. Rule: **price with ℚ, forecast with ℙ**.

---

### 15.4.2: SDF Identity and Equivalence

**Step 23: The Other Side of the Coin**

**SDF pricing formula**: V₀ = 𝔼^ℙ[M·payoff_T]

**Uses physical measure ℙ** (actual probabilities) but requires knowing the SDF M (which incorporates risk preferences).

**🔗 Equivalence to risk-neutral formula**:
Let $B_t$ be the bank account numeraire (money-market account),

$$B_t = \exp\left(\int_0^t r_s ds\right).$$

If $\mathbb{Q}$ is the equivalent martingale measure associated with $B$, then the SDF can be written as

$$M_T=\frac{1}{B_T}\frac{d\mathbb{Q}}{d\mathbb{P}}.$$

Then the pricing formulas are equivalent:

$$\mathbb{E}^{\mathbb{P}}[M_T X_T]
= \mathbb{E}^{\mathbb{P}}\left[\frac{1}{B_T}\frac{d\mathbb{Q}}{d\mathbb{P}} X_T\right]
= \mathbb{E}^{\mathbb{Q}}\left[\frac{X_T}{B_T}\right].$$

In the constant-rate special case $B_T=e^{rT}$, this reduces to $V_0=e^{-rT}\mathbb{E}^{\mathbb{Q}}[X_T]$.

---

> **💡 Interview Spotlight — What is the Stochastic Discount Factor (SDF) and how does it relate to ℚ?**
>
> **🎯 60-Second Answer**: The **Stochastic Discount Factor (SDF)** M_T prices assets via V₀ = 𝔼ℙ[M_T·Φ_T] using the **physical measure ℙ** (actual probabilities). M incorporates both discounting (time value) and risk aversion (risk premium). **Connection to ℚ**: M_T = e^(-rT)·(dℚ/dℙ) links SDF to risk-neutral pricing. Equivalence: 𝔼ℙ[M·X] = e^(-rT)𝔼ℚ[X], so SDF-pricing and risk-neutral pricing give **identical results**. SDF is more general (works with investor preferences, incomplete markets); ℚ is more convenient (no need to specify M, just discount and take expectation under ℚ).
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. SDF pricing: V₀ = 𝔼ℙ[M_T·Φ_T] where M incorporates discount + risk adjustment
> 2. Martingale connection: M_T = e^(-rT)·Z_T where Z_T = dℚ/dℙ (Radon-Nikodym derivative)
> 3. Substitute: 𝔼ℙ[M·X] = 𝔼ℙ[e^(-rT)·Z·X] = e^(-rT)𝔼ℙ[Z·X] = e^(-rT)𝔼ℚ[X] (change of measure)
> 4. Conclusion: V₀ = 𝔼ℙ[M·Φ] = e^(-rT)𝔼ℚ[Φ] (both formulas identical!) ✓
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: When would you use SDF instead of ℚ?  
>   **A**: (1) Asset pricing with specific utility functions (CAPM, consumption-based models), (2) incomplete markets where M isn't unique, (3) empirical work with historical data
> - **Q**: What determines M in practice?  
>   **A**: Investor marginal utility M = β·(u'(C_T)/u'(C₀)); in equilibrium, M prices all assets; alternatively, M = exp(-∫λ_s dW_s - ½∫λ_s² ds) where λ is market price of risk
> - **Q**: Is M unique?  
>   **A**: In complete markets yes (unique ℚ → unique M); in incomplete markets no (multiple valid Ms correspond to multiple ℚs)
>
> **✓ Sanity Checks** (Do This at the Board):
> - Normalization: 𝔼ℙ[M_T] = e^(-rT) (price of risk-free bond: 1 = 𝔼[M·1·e^(rT)] → 𝔼[M] = e^(-rT)) ✓
> - Risk-free asset: V₀ = 𝔼ℙ[M_T·e^(rT)] = e^(rT)·𝔼ℙ[M_T] = e^(rT)·e^(-rT) = 1 ✓
> - Stock: S₀ = 𝔼ℙ[M_T·S_T]; expanding via covariance, 𝔼ℙ[S_T] = S₀·e^{rT} − e^{rT}·Cov(M_T, S_T). For a risky asset, Cov(M, S_T) < 0 (M is high in bad states where S is low), so 𝔼ℙ[S_T] > S₀·e^{rT}: real-world expected return exceeds risk-free rate by the risk premium.
> - Identity: For any X, e^(rT)·𝔼ℙ[M·X] = 𝔼ℚ[X] (fundamental SDF-ℚ equivalence)
>
> **⚠️ Production Gotcha**: **SDF estimation errors compound for long horizons**. If you model an SDF with an exponential form, small errors in the (time-aggregated) market price of risk can lead to large relative changes in $M_T$ for long-dated payoffs. **Fix**: (1) prefer pricing via calibrated ℚ when possible (avoid estimating $M$ directly), (2) if you do estimate an SDF, report sensitivity/bounds to key parameters rather than a single point estimate, (3) separate “asset pricing research” use-cases from production pricing.

---

**Step 23a: When to use which**

**Risk-neutral**: Easiest for derivatives (standard in finance)
- Direct expectation under ℚ
- No need to specify risk preferences
- Works well with Monte Carlo

**SDF**: Useful in asset pricing theory
- Connects to consumption-based models
- Shows how risk preferences affect pricing
- Useful for understanding risk premiums

**Equivalence**: Ensures consistency between approaches

**Step 23b: Example connecting both**

Price a binary option using both methods

**Setup**: Binary option pays USD 1 if $S_T \\gt K$, else USD 0
- S₀ = 100, K = 100, r = 5%, σ = 30%, T = 1

**Method 1 - Risk-neutral**:
V₀ = e^{-rT} ℚ(S_T > K) = e^{-0.05} ℚ(S_T > 100)

Under ℚ: S_T = 100e^{0.05-0.045+0.3Z} = 100e^{0.005+0.3Z}

S_T > 100 ⟺ e^{0.005+0.3Z} > 1 ⟺ 0.005 + 0.3Z > 0 ⟺ Z > -0.0167

V₀ = e^{-0.05} × ℚ(Z > -0.0167) = 0.951 × 0.507 = USD 0.482

**Method 2 - SDF**:
V₀ = 𝔼^ℙ[M·𝟙{S_T > K}] = ∫_{S>K} M(S) f^ℙ(S) dS

This requires specifying the SDF M, which depends on risk preferences. The calculation is more complex but gives the same answer.

**💡 Key insight**: Both methods give the same answer—they're just different ways of looking at the same mathematical truth. Choose the one that's most convenient for your problem!

---

### 📊 Summary Table: Risk-Neutral vs SDF Pricing

| Aspect | Risk-Neutral Pricing (ℚ) | SDF Pricing (ℙ) |
|--------|-------------------------|----------------|
| **Formula** | V₀ = e^{-rT} 𝔼^ℚ[X_T] | V₀ = 𝔼^ℙ[M·X_T] |
| **Measure Used** | Artificial pricing measure ℚ | Physical (real-world) measure ℙ |
| **Key Input** | Risk-neutral measure ℚ (from no-arbitrage) | SDF M (from preferences/market data) |
| **Drift** | Stock drift μ^ℚ = r (risk-free rate) | Stock drift μ^ℙ = r + risk_premium |
| **Volatility** | σ (same as under ℙ) | σ (same as under ℚ) |
| **Risk Premium** | Eliminated (absorbed into measure change) | Captured in SDF M |
| **Connection** | dℚ/dℙ = B_T·M (and 𝔼^ℙ[B_T M]=1) | M = (1/B_T)·dℚ/dℙ |
| **Primary Use** | Derivative pricing (standard in practice) | Asset pricing theory, linking to consumption |
| **Advantage** | No need to specify risk preferences | Explicit connection to investor utility |
| **When to Use** | Pricing derivatives, computing hedge ratios | Understanding risk premiums, cross-sectional asset pricing |
| **Computational** | Direct expectation under ℚ (Monte Carlo, PDE) | Need to estimate both ℙ and M |
| **Examples** | Black-Scholes option pricing | Consumption CAPM, Equity premium puzzle |

**Key insight**: Risk-neutral pricing doesn't mean investors are risk-neutral—it means we can price derivatives without knowing their risk preferences! The magic is that no-arbitrage pins down ℚ uniquely (in complete markets), making pricing objective rather than subjective.

---

### 15.4.3: Numeraires and Forward Measures

**Step 24: Choosing Your Unit of Account**

**Concept**: Instead of measuring prices in dollars (cash), measure them in units of other assets

**🎯 Think of it like this**: It's like choosing whether to measure heights in feet, meters, or "number of apples stacked". Different units can make certain calculations easier.

**Common numeraires**:
- **Cash numeraire** (B_t = e^{rt}): Standard risk-neutral measure ℚ
- **Stock numeraire** (S_t): Stock measure ℚ^S  
- **Zero-coupon bond numeraire** (P(t,T)): T-forward measure ℚ^T

**Why change numeraire**: Certain derivatives become much easier to price under the "right" numeraire

**Step 24a: Detailed Example - Forward Contract Pricing**

Let's price a **6-month forward contract on SPX** using two different approaches.

**Market data** (illustrative snapshot, Oct 2024):
- **Spot**: S₀ = 5,850.50
- **Risk-free rate**: r = 4.75% (continuously compounded)
- **Dividend yield**: q = 2.1% annualized
- **Time**: T = 0.5 years (6 months)

---

**Approach 1: Cash numeraire (standard risk-neutral measure ℚ)**

Under ℚ, the stock follows:
dS_t = (r - q)S_t dt + σS_t dW^ℚ_t

**Key property**: Discounted dividend-adjusted stock is a martingale under ℚ
𝔼^ℚ[e^{-rt}S_t] = S₀e^{-qt}

**Pricing the forward**:

The forward price F₀ is defined so that the forward contract has zero value at inception:
V₀ = e^{-rT}𝔼^ℚ[S_T - F₀] = 0

This implies:
e^{-rT}𝔼^ℚ[S_T] - e^{-rT}F₀ = 0
𝔼^ℚ[S_T] = F₀

From the martingale property:
𝔼^ℚ[S_T] = S₀e^{(r-q)T}

Therefore:
**F₀ = S₀e^{(r-q)T} = 5,850.50 × e^{(0.0475-0.021)×0.5} = 5,850.50 × e^{0.01325} ≈ 5,850.50 × 1.01334 ≈ USD 5,928.54**

**Verification**:
- V₀ = e^{-rT}𝔼^ℚ[S_T - F₀] = e^{-0.02375}[5,928.54 - 5,928.54] = USD 0 ✓

**Summary of approach**:
- ✓ Straightforward calculation
- ✗ Requires discounting at risk-free rate
- ✗ Need to track dividend adjustments carefully

---

**Approach 2: T-forward measure ℚ^T (zero-coupon bond numeraire)**

**Change of numeraire**: Use P(t,T) (zero-coupon bond maturing at T) as numeraire

**Key property**: Under ℚ^T, forward prices are martingales (no discounting needed!)

**Define the T-forward measure** ℚ^T via Radon-Nikodym derivative:
For $t\\le T$,

$$\\left.\\frac{d\\mathbb{Q}^T}{d\\mathbb{Q}}\\right|_{\\mathcal{F}_t}
=\\frac{\\frac{P(t,T)}{B_t}}{\\frac{P(0,T)}{B_0}}.$$

**Under ℚ^T**, the forward price F_t is directly a martingale:
𝔼^{ℚ^T}[F_T | ℱ_t] = F_t

At maturity T: F_T = S_T (forward converges to spot)

**Pricing the forward**:
F₀ = 𝔼^{ℚ^T}[F_T] = 𝔼^{ℚ^T}[S_T]

Under ℚ^T, the forward price is a martingale; detailed drift of S under ℚ^T is not needed here.

But we don't need to compute the expectation explicitly. By no-arbitrage:
𝔼^{ℚ^T}[S_T] = S₀e^{(r-q)T}

Therefore:
**F₀ = S₀e^{(r-q)T} ≈ 5,850.50 × 1.01334 ≈ USD 5,928.54**

Same answer!

**Summary of approach**:
- ✓ **No discounting** required (already "priced in" the numeraire)
- ✓ Forward prices are martingales (elegant)
- ✓ Generalizes naturally to interest rate derivatives
- ✗ Requires understanding measure change

---

> **💡 Interview Spotlight — Derive the forward price F₀ = S₀e^((r-q)T) and explain change of numeraire**
>
> **🎯 60-Second Answer**: **Forward price** F₀ is the delivery price that makes a forward contract worth zero at inception. **Derivation**: V₀ = e^(-rT)𝔼ℚ[S_T - F₀] = 0 → F₀ = 𝔼ℚ[S_T] = S₀e^((r-q)T) where q is dividend yield. **Intuition**: Forward grows at rate (r-q): earn r on cash, lose q dividends. **Change of numeraire**: Using different numeraire (unit of account) gives different EMM but same prices. **Example**: T-forward measure ℚ^T (bond numeraire) makes forward prices F_t martingales directly (no discounting!). Used heavily in rates (LIBOR Market Model). **Key**: Numeraire choice doesn't change price, just simplifies calculation.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. Forward contract: At T, receive S_T and pay F₀ (fixed today); value today: V₀ = e^(-rT)𝔼ℚ[S_T - F₀]
> 2. Zero-value condition: V₀ = 0 at inception → e^(-rT)[𝔼ℚ[S_T] - F₀] = 0 → F₀ = 𝔼ℚ[S_T]
> 3. Under ℚ, discounted dividend-adjusted stock is martingale: e^(-rt)S_te^(qt) = martingale → 𝔼ℚ[S_T] = S₀e^((r-q)T)
> 4. Conclusion: F₀ = S₀e^((r-q)T) (stock grows at r, loses q in dividends; net drift r-q) ✓
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Why is F₀ ≠ 𝔼ℙ[S_T] (forward ≠ expected spot)?  
>   **A**: F₀ = 𝔼ℚ[S_T] uses risk-neutral measure ℚ (drift r); 𝔼ℙ[S_T] = S₀e^(μT) uses physical ℙ (drift μ > r); forward eliminates risk premium
> - **Q**: What changes with storage costs (commodities)?  
>   **A**: Replace q with u (storage/convenience): F₀ = S₀e^((r+u)T) where u = storage cost - convenience yield; gold u≈0, oil u can be negative (backwardation)
> - **Q**: Explain change of numeraire in one sentence  
>   **A**: Changing numeraire (e.g., cash to bond) is like changing units (USD to EUR); relative prices unchanged, but drift/martingale properties adjust; lets you pick numeraire making your problem simplest
>
> **✓ Sanity Checks** (Do This at the Board):
> - **No-dividend stock (q=0)**: F₀ = S₀e^(rT); at r=5%, T=1yr, S₀=$100 → F₀ =$105.13 (forward grows at risk-free rate)
> - **Index with 2% dividend (q=2%)**: F₀ = S₀e^((r-q)T) = 100e^(0.03) = USD 103.05 (grows slower due to divs)
> - **Convergence**: F_T = S_T always (forward equals spot at maturity); F_t → S_T as t → T
> - **Arbitrage check**: If F₀ > S₀e^((r-q)T), short forward + buy stock + borrow → risk-free profit; if F₀ < S₀e^((r-q)T), long forward + short stock + lend → arb
>
> **⚠️ Production Gotcha**: **Dividend timing errors can dominate forward pricing**. The continuous dividend-yield formula $F_0=S_0e^{(r-q)T}$ is an approximation. For real equity forwards, dividends are **discrete and lumpy**, and the right approach is
>
> $$
> F_0=(S_0-\\mathrm{PV}(\\text{scheduled divs}))e^{rT}.
> $$
>
> **Fix**: (1) pull the actual dividend schedule (ex-div dates + amounts), (2) handle specials separately, (3) for longer tenors model dividend growth explicitly, (4) treat $q$ as a convenience approximation, not a contract spec.

---

**Step 24b: When Forward Measures Shine - Caplet Pricing**

Forward measures are particularly useful for interest rate derivatives. Here's a preview:

**Product**: Caplet on 3-month LIBOR, strike K = 5%, maturity T = 1 year

**Under cash numeraire ℚ**: Must discount and compute conditional expectations (messy)

**Under T-forward measure ℚ^T**: 
Caplet = P(0,T) × 𝔼^{ℚ^T}[max(L_T - K, 0)]

where L_T is the LIBOR rate at time T

The expectation can be computed directly because L_T is a martingale under ℚ^T!

**Result**: Black's formula for caps/floors falls out naturally
Caplet = P(0,T)[L₀Φ(d₁) - KΦ(d₂)]

where d₁, d₂ are similar to Black-Scholes but with no discounting.

---

**Step 24c: Stock Measure - Exchange Options**

**Product**: Option to exchange 1 share of Stock A for 1 share of Stock B

**Payoff**: max(S^B_T - S^A_T, 0)

**Under cash numeraire ℚ**: 
V₀ = e^{-rT}𝔼^ℚ[max(S^B_T - S^A_T, 0)]

Need to compute expectation of correlated lognormals (doable but tedious)

**Under Stock A numeraire** (ℚ^A):
V₀ = S^A_0 × 𝔼^{ℚ^A}[max(S^B_T/S^A_T - 1, 0)]

Under ℚ^A, the ratio S^B_t/S^A_t is a martingale!

**Result**: Margrabe's formula
V₀ = S^B_0 Φ(d₁) - S^A_0 Φ(d₂)

where:
d₁ = [ln(S^B_0/S^A_0) + σ²T/2]/(σ√T)
d₂ = d₁ - σ√T  
σ² = σ²_A + σ²_B - 2ρσ_Aσ_B

No interest rate appears! The optionality is purely about the relative performance.

---

**🎯 Summary: When to Use Each Numeraire**

| Numeraire | Best For | Key Advantage | Example |
|-----------|----------|---------------|---------|
| **Cash (ℚ)** | Equity derivatives, general pricing | Standard framework, well-understood | Black-Scholes options |
| **T-forward (ℚ^T)** | Interest rate derivatives, forward contracts | No discounting, forward prices are martingales | Caps, floors, swaptions |
| **Stock (ℚ^S)** | Exchange options, relative value | Ratios become martingales | Best-of options, spread options |
| **Bond (ℚ^B)** | Fixed income, quanto derivatives | Currency/rate simplifications | Quanto options, cross-currency |

**💡 Key insight**: Different numeraires are like different coordinate systems—they all describe the same reality, but some make certain calculations much easier! The choice of numeraire doesn't affect the final price (no-arbitrage ensures consistency), but it can dramatically simplify the computation.

### 15.4.4: Sanity Checks and Inequalities

**Step 25: How to Spot Pricing Errors**

**Positivity implications**:
- X_T ≥ 0 ⟹ V₀ ≥ 0 (from SDF positivity or ℚ being a probability)
- X_T ≥ Y_T ⟹ V_X ≥ V_Y (monotonicity)

**🎯 Bounds from payoff structure**:
- **Call**: 0 ≤ C ≤ S (can't be worth more than stock itself)
- **Put**: 0 ≤ P ≤ Ke^{-rT} (can't be worth more than discounted strike)
- **Violations → arbitrage opportunity**

**Step 25a: Put-call parity as consistency check**

C - P = S - Ke^{-rT} (for European, no dividends)

**Example**: If C - P > S - Ke^{-rT}, construct arbitrage:
- Sell call (receive C)
- Buy put (pay P)
- Buy stock (pay S)
- Borrow Ke^{-rT} (receive Ke^{-rT}; repay K at maturity)
- **Net cash inflow today**: C - P - S + Ke^{-rT} > 0 (we get paid!)
- **Payoff at T**: Always zero (regardless of S_T) — long stock + short call + long put + repay K nets to zero by put-call identity

**Step 25b: Forward pricing as martingale check**

Forward price F_t = 𝔼^ℚ[S_T | ℱ_t]
- Today: F₀ = S₀e^{(r-q)T}
- If F₀ ≠ S₀e^{(r-q)T}, arbitrage exists

**Example**: If F₀ > S₀e^{(r-q)T}:
- Buy spot (pay S₀)
- Sell forward (receive F₀ at T)
- Borrow S₀ (pay S₀e^{rT} at T) and receive dividends at rate q
- **Net payoff**: F₀ - S₀e^{(r-q)T} > 0 (risk-free profit)

**💡 Key insight**: These sanity checks are like spell-checkers for pricing—they catch obvious errors before they become expensive mistakes!

---

<a id="section-15-5-incomplete-markets"></a>

## 15.5: Incomplete Markets and Pricing Bounds {#15-5-incomplete-markets-and-pricing-bounds}

So far, we've focused primarily on complete markets where the EMM is unique and pricing is straightforward. But what happens when the market is incomplete—when we can't perfectly replicate every payoff?

This is where theory meets reality. **Most real-world markets are incomplete**: volatility isn't directly tradeable, jumps can't be hedged continuously, and there are always more sources of risk than tradeable assets. In these situations, the FTAP still tells us that pricing is arbitrage-free, but it doesn't give us a unique price—it gives us a **range** of possible prices.

**The journey ahead**: We'll explore how to handle incomplete markets using super-replication, utility-based pricing, and pricing bounds. We'll also see concrete examples from real markets where incompleteness matters for pricing and risk management.

### 🎯 When Pricing Isn't Unique

**Step 26: The Reality of Incomplete Markets**

In complete markets, the FTAP tells us there's a unique EMM, which means unique pricing. But what happens when markets are incomplete?

**The problem**: Multiple EMMs exist, each giving different prices for non-replicable payoffs.

**Why incompleteness arises**: More sources of risk than traded assets to hedge them.

**🎯 Think of it like this**: It's like trying to solve a system of equations with more unknowns than equations—you get a range of possible solutions, not a unique one.

### 15.5.1: Incomplete Markets Defined

**Step 27: What Makes a Market Incomplete?**

** (incomplete_markets)**: A market is incomplete if not every contingent claim can be replicated by trading the basic assets.

**Mathematical condition**: dimension(risk sources) > dimension(traded assets)

**🎯 Think of it like this**: It's like having a recipe that calls for 5 ingredients, but you only have 3 in your kitchen. You can't make the dish exactly as specified.

**Common sources of incompleteness**:

**Jumps** (Ch 18): Stock with jumps, but only stock and bond tradeable
- Example: 1 Brownian motion + 1 Poisson jump process, but only 2 assets
- Cannot hedge jump risk with continuous trading

**Stochastic volatility** (Ch 19): Volatility is random but not tradeable  
- Example: Heston model has 2 BMs (stock, vol), but only stock tradeable
- Cannot perfectly hedge volatility risk

**Multi-asset correlation** (Ch 20): N assets driven by < N Brownian motions
- Example: 3 stocks, 2 correlated Brownian motions

**Step 27a: Worked example - stock with jumps**

**Market**: Bond (deterministic), Stock (BM + Poisson jumps)
- dS = μS dt + σS dW + S dJ where J is compound Poisson

**Derivative**: Pays USD 100 if stock jumps down more than 10% before time T, else USD 0

**Why not replicable**: Jump is instantaneous, can't hedge with continuous trading

**Consequence**: No unique price! Different EMMs assign different probabilities to jump events.

**💡 Key insight**: Incomplete markets are the rule, not the exception. Most real-world markets are incomplete, which is why pricing bounds and utility-based approaches are so important.

---

### 📊 Summary Table: Model Completeness

| Model | Tradeable Assets | Risk Sources | Complete? | EMM Status | Key Issue |
|-------|-----------------|--------------|-----------|----------|-----------|
| **Black-Scholes** | Stock, Bond | 1 BM (W_t) | ✓ Yes | Unique ℚ_BS | Baseline complete market; constant vol assumption |
| **Black-Scholes + Dividends** | Stock (with divs), Bond | 1 BM | ✓ Yes | Unique ℚ | Dividends don't affect completeness |
| **Two Stocks, Same BM** | S₁, S₂, Bond | 1 BM (shared) | ✓ Yes (with redundancy) | Unique ℚ when arb-free | S₂ redundant; arb-free only if Sharpe ratios match — else no EMM (arbitrage) |
| **Merton Jump-Diffusion** | Stock, Bond | 1 BM + Poisson jumps | ✗ No | Multiple ℚ | Jump intensity λ unhedgeable (infinite risk sources) |
| **Heston (Stochastic Vol)** | Stock, Bond | 2 BMs (price W_S, vol W_v) | ✗ No | Multiple ℚ | Volatility not directly tradeable |
| **Heston + VIX Tradeable** | Stock, VIX futures, Bond | 2 BMs (S, v) | ✓ Yes | Unique ℚ | If vol is tradeable, becomes complete |
| **SABR** | Forward, Bond | 2 BMs (F, vol-of-vol α) | ✗ No | Multiple ℚ | Stochastic volatility and vol-of-vol |
| **Multi-Asset (Independent)** | N stocks, Bond | N BMs (independent) | ✓ Yes | Unique ℚ | Each stock hedges one BM |
| **CIR (Interest Rates)** | Zero-coupon bonds (continuum), Bond | 1 BM | ✗ No | Multiple ℚ | Infinitely many bonds, only 1 BM (large markets) |
| **Commodity + Convenience** | Futures, Bond | 1 BM + stochastic convenience yield | ✗ No | Multiple ℚ | Convenience yield unhedgeable |

**Dimension criterion**: Market is complete ⟺ rank(volatility matrix Σ) = # (Brownian motions) = # (independent risky assets)

**Practical implication**: Most quantitative models are incomplete! This means:
- Model risk is unavoidable
- Pricing gives bounds, not unique values
- Calibration choices matter (picking specific ℚ ∈ 𝒬)
- Bid-ask spreads reflect unhedgeable risks

---

> **💡 Interview Spotlight — What are incomplete markets and how do you price derivatives in them?**
>
> **🎯 60-Second Answer**: **Incomplete markets** have more risk sources than tradeable assets, so not every payoff can be replicated. By First FTAP, **no-arbitrage still holds** (EMM ℚ exists), but by Second FTAP, **ℚ is not unique**—there's a set 𝒬 of valid EMMs. This gives **pricing bounds**: V_min = inf{𝔼ℚ[e^(-rT)Φ]: ℚ∈𝒬} and V_max = sup{...}. **Three approaches**: (1) **Super-replication**: price to guarantee you can pay off (conservative, V_max), (2) **Utility-based**: use investor preferences to select ℚ ∈ 𝒬, (3) **Calibration**: pick ℚ matching liquid market prices. **Real world**: Most markets incomplete (stochastic vol, jumps, unhedgeable risks).
>
> **📝 Whiteboard Derivation** (5 steps):
> 1. **Incompleteness criterion**: # (risk sources) > # (tradeable assets); e.g., Heston: 1 stock + 2 BMs (price W_S, vol W_v) → 1 < 2 → incomplete
> 2. **FTAP implications**: First FTAP: No-arb → ∃ ℚ (at least one EMM); Second FTAP: Incomplete → multiple ℚᵢ ∈ 𝒬 (not unique)
> 3. **Pricing bounds**: Each ℚᵢ gives price V_i = 𝔼ℚᵢ[e^(-rT)Φ]; valid prices lie in interval [V_min, V_max] where V_min = inf V_i, V_max = sup V_i
> 4. **Example**: Variance swap in Heston; different ℚ choices (different vol-of-vol risk premiums) give prices USD 18K-USD 28K per USD 1M vega
> 5. **Resolution**: (a) Super-replicate: pay V_max to guarantee payoff, or (b) Calibrate: pick ℚ matching SPX option skew → unique "market-implied" price ✓
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Give examples of complete vs incomplete markets  
>   **A**: Complete: Black-Scholes (1 stock + 1 BM), Multi-asset with N stocks + N independent BMs; Incomplete: Heston (1 stock + 2 BMs), Jump-diffusion (1 stock + BM + Poisson jumps)
> - **Q**: How does incompleteness affect hedging?  
>   **A**: Can't perfectly replicate payoff with traded assets; hedging leaves residual unhedgeable risk (e.g., vol risk in Heston, jump risk in Merton)
> - **Q**: What's super-replication?  
>   **A**: Construct portfolio that dominates payoff (V_t ≥ Φ_T always); costs V_max (most expensive ℚ); conservative but guarantees no shortfall
>
> **✓ Sanity Checks** (Do This at the Board):
> - **Black-Scholes**: 1 stock (risky) + bond → dimension 1; 1 BM W → dimension 1; match → complete ✓
> - **Heston**: 1 stock + bond → dimension 1; 2 BMs (W_S, W_v) → dimension 2; 1<2 → incomplete ✓
> - **Pricing bounds**: [V_min, V_max] must contain super-replication price V_max and all arbitrage-free prices; interval collapses to point V_BS in complete markets
> - **Jump-diffusion**: 1 BM + compound Poisson (jump sizes random) → ∞ risk sources (uncountable jumps) → severely incomplete; 1 asset << ∞ sources
>
> **⚠️ Production Gotcha**: **Hidden model risk from ignoring incompleteness**. In incomplete markets, “the price” is not pinned down by no-arbitrage alone: different defensible choices of $\mathbb{Q}\\in\\mathcal{Q}$ (or different risk premia for unhedgeable factors) can move the valuation. If you trade as if one calibration is universally correct, you invite adverse selection and accumulate exposure to the unhedgeable risk you implicitly priced at zero. **Fix**: (1) recognize incompleteness, (2) quantify bounds/sensitivities across reasonable $\mathbb{Q}$ choices, (3) charge a model-risk reserve / bid-ask for the unhedgeable component, (4) hedge proxy risks with liquid instruments where possible.

---

**Step 27b: Real-World Incomplete Market Case Studies**

Let's examine three concrete examples of incomplete markets and how practitioners handle pricing in each case.

---

**📊 CASE STUDY 1: VIX Options (Stochastic Volatility)**

**Market structure**:
- **Tradeable assets**: SPX spot, SPX options (various strikes/maturities), VIX futures, VIX options
- **Risk sources**: 2 Brownian motions (stock price, volatility)
- **Why incomplete**: Even with VIX futures, the market is incomplete because:
  - VIX futures have basis risk vs spot VIX
  - Volatility-of-volatility is not directly tradeable
  - Correlation between stock and vol changes is unhedgeable

**Concrete example**: Price a **1-month VIX call option** with K = 20

**Market data** (illustrative snapshot, Oct 2024):
- VIX spot: 18.50
- 1-month VIX futures: 19.80
- Risk-free rate: 4.75%
- Historical vol-of-vol: 80-120% (wide range!)

**Pricing challenge**: The Heston model (or similar stochastic vol model) has parameters:
- κ (mean reversion speed)
- θ (long-run variance)
- ξ (volatility of volatility)  
- ρ (correlation between S and v)
- **λ (market price of volatility risk)** ← This is NOT determined by no-arbitrage!

---

### 🎯 Interview Checkpoint — Section 15.4: Risk-Neutral Pricing and Numeraires

**Quick Questions** (2-3 minutes each):
1. **Recall**: Write the risk-neutral pricing formula: V₀ = e^(-rT)𝔼^ℚ[V_T].
2. **Concept**: What is the SDF (stochastic discount factor) and how does it relate to ℚ?
3. **Application**: What happens to drift when you change numeraire from cash to stock?

**Whiteboard Challenge** (5-7 minutes):
- Show that SDF pricing $V_0 = \mathbb{E}^{\mathbb{P}}[M_T V_T]$ with $M_T = \frac{1}{B_T}\frac{d\mathbb{Q}}{d\mathbb{P}}$ is equivalent to risk-neutral pricing $V_0 = \mathbb{E}^{\mathbb{Q}}\left[\frac{V_T}{B_T}\right]$.
- Hint: Let $Z_T := d\mathbb{Q}/d\mathbb{P}$. Then $M_T = Z_T/B_T$ and $\mathbb{E}^{\mathbb{P}}[Z_T]=1$. Use $\mathbb{E}^{\mathbb{Q}}[X]=\mathbb{E}^{\mathbb{P}}[Z_T X]$.

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

**Step 1: Calibrate to liquid SPX options**
From SPX option surface, we can pin down: κ ≈ 2.5, θ ≈ 0.04, ξ ≈ 0.90, ρ ≈ -0.70

**Step 2: Multiple EMMs for λ**
Different assumptions about volatility risk premium λ give different VIX option prices:

| λ value | Interpretation | VIX Call Price | Justification |
|---------|----------------|----------------|---------------|
| λ = -3.0 | Low vol risk premium | USD 1.45 | Conservative: Investors don't fear vol spikes much |
| λ = -4.5 | Medium premium (historical) | USD 1.82 | Based on historical vol risk premium |
| λ = -6.0 | High premium | USD 2.28 | Aggressive: High insurance demand |

**Pricing bounds**: [**$1.45**, **$2.28**] - about 57% range!

**What traders actually do**:
1. **Mark to market**: Use liquid VIX option prices to back out implied λ
2. **Historical average**: λ ≈ -4.5 from regression of realized returns
3. **Supply-demand**: Recent crisis → higher λ (more insurance demand)
4. **Bid-ask spread**: Quote USD 1.75 / USD 1.95 around fair value USD 1.85

**Key takeaway**: VIX options have wide pricing bounds because volatility risk is difficult to hedge. Market makers charge wider spreads to compensate for model risk.

---

**📊 CASE STUDY 2: Credit Default Swaps (Jump-to-Default)**

**Market structure**:
- **Tradeable assets**: Corporate bond, CDS (5-year standard), equity
- **Risk sources**: 2 processes (diffusion + jump-to-default)
- **Why incomplete**: Default is a catastrophic jump that cannot be hedged continuously

**Concrete example**: Price a **5-year CDS** on XYZ Corp

**Market data** (illustrative snapshot, Oct 2024):
- XYZ bond yield: 6.25% (vs Treasury 4.75% → spread = 1.50%)
- XYZ equity: USD 45, volatility 35%
- Recovery rate: 40% (typical for senior unsecured)
- Historical default probability: 2.5% per year (from Moody's data)

**Pricing challenge**: The default intensity λ under ℚ is not uniquely determined

**Step 1: Extract risk-neutral default probability from bond spread**

Bond pricing: P = e^{-(r+λ(1-R))T}
where r = risk-free rate, λ = default intensity, R = recovery rate

Solving for λ:
6.25% = 4.75% + λ(1 - 0.40)
1.50% = 0.60λ
**λ^ℚ = 2.50% per year**

**Step 2: Multiple EMMs**

But is λ^ℚ = 2.50% the "correct" risk-neutral intensity? Different models give different answers:

| Approach | Default intensity λ^ℚ | 5Y CDS spread | Rationale |
|----------|----------------------|---------------|-----------|
| **Structural (Merton)** | 2.20% | 132 bps | Based on equity vol + leverage |
| **Reduced-form (bond)** | 2.50% | 150 bps | Calibrated to bond spread |
| **Historical + premium** | 2.80% | 168 bps | Historical 2.5% + 0.30% risk premium |

**Pricing bounds**: [**132 bps**, **168 bps**] - about 27% range

**What determines λ^ℚ in practice?**
1. **Liquid CDS quotes**: If 5Y CDS trades actively, market sets λ^ℚ
2. **Bond-CDS basis**: Should be zero in theory, but often 10-30 bps in practice
3. **Rating agency data**: Moody's/S&P historical default frequencies
4. **Equity-credit correlation**: Strong equity performance → lower λ^ℚ

**Real-world practice**:
- **Market makers**: Use liquid 5Y CDS to set λ^ℚ, then price off-market tenors
- **Credit traders**: Monitor bond-CDS basis for arbitrage opportunities
- **Portfolio managers**: Use structural models for relative value across names

**Key takeaway**: Credit derivatives have model risk because default is unhedgeable. The jump-to-default intensity contains an unobservable risk premium that varies over time and across credits.

---

**📊 CASE STUDY 3: Commodity Options (Multiple Unhedgeable Risk Factors)**

**Market structure**:
- **Tradeable assets**: WTI crude oil futures (monthly contracts), options
- **Risk sources**: Multiple factors:
  - Spot price changes (Brownian + jumps)
  - Convenience yield fluctuations
  - Storage costs
  - Geopolitical event risk
- **Why incomplete**: Convenience yield not directly tradeable; geopolitical jumps unhedgeable

**Concrete example**: Price a **3-month Asian call option** on WTI crude

**Market data** (illustrative snapshot, Oct 2024):
- WTI spot: USD 82.50/barrel
- 3-month futures: USD 84.20
- Implied volatility (ATM): 28%
- Convenience yield: 4.5% (inferred from futures curve)
- Risk-free rate: 4.75%

**Pricing challenge**: Asian options depend on path, AND commodity has multiple unhedgeable factors

**Step 1: Black-Scholes baseline** (complete market assumption)
Using standard Black-Scholes for European option as approximation:
C_European ≈ $5.80 (K =$85, 3-month)

**Step 2: Asian adjustment**
Asian options are cheaper than European (averaging reduces volatility):
C_Asian ≈ 0.85 × C_European ≈ USD 4.93 (using σ_eff = σ/√3)

**Step 3: Multiple EMMs for unhedgeable risks**

Different assumptions about convenience yield volatility and jump risk:

| Scenario | Description | Price adjustment | Asian call price |
|----------|-------------|------------------|------------------|
| **Base case** | No jumps, stable convenience yield | 0% | USD 4.93 |
| **Convenience yield vol** | Conv. yield volatility 30% | +8% | USD 5.32 |
| **Geopolitical risk** | 5% annual jump probability, ±$15 jump | +12% |$5.52 |
| **Combined** | Both factors | +22% | USD 6.01 |

**Pricing bounds**: [**$4.93**, **$6.01**] - about 22% range

**What traders actually do**:
1. **Calibrate to vanilla options**: Fit model to liquid monthly option prices
2. **Historical jump frequency**: Look at past geopolitical events (wars, sanctions)
3. **Term structure**: Use futures curve to infer convenience yield behavior
4. **Wide bid-ask**: Quote $5.20 /$5.80 to account for model uncertainty
5. **Hedging portfolio**: Dynamic delta hedge + vega hedge, accept residual basis risk

**Key takeaway**: Commodity options have significant model risk due to multiple unhedgeable factors. Practitioners use wide bid-ask spreads and stress-test pricing across different models to manage this risk.

---

**🎯 Summary of Case Studies**

| Market | Incompleteness Source | Pricing Range | Key Challenges |
|--------|----------------------|---------------|----------------|
| **VIX options** | Vol-of-vol, stock-vol correlation | ±30-50% | Calibrating vol risk premium λ |
| **CDS** | Jump-to-default intensity | ±15-30% | Structural vs reduced-form models |
| **Commodity options** | Convenience yield, geopolitical jumps | ±20-30% | Multiple unhedgeable factors |

**Common themes**:
1. Incompleteness leads to **pricing ranges**, not unique prices
2. Traders use **multiple models** and take the consensus
3. **Bid-ask spreads** reflect model risk and hedging uncertainty
4. **Liquid instruments** help pin down some EMM parameters
5. **Historical data** and **market consensus** fill remaining gaps

### 15.5.2: Multiple EMMs and Price Ranges

**Step 28: The Pricing Problem with Multiple EMMs**

**Set of EMMs**: 𝒬 = {ℚ : ℚ ~ ℙ, discounted prices are ℚ-martingales}

**Different ℚ ∈ 𝒬 give different prices** for non-replicable payoffs.

**Example**: For jump derivative, different ℚ assign different probabilities to jump:
- Conservative ℚ: Low jump probability → Low option price
- Aggressive ℚ: High jump probability → High option price

**🎯 No-arbitrage bounds**:
- **Lower bound**: V₀^{min} = inf_{ℚ ∈ 𝒬} e^{-rT} 𝔼^ℚ[X_T]
- **Upper bound**: V₀^{max} = sup_{ℚ ∈ 𝒬} e^{-rT} 𝔼^ℚ[X_T]  
- **Any price in [V₀^{min}, V₀^{max}] is arbitrage-free**
- **Outside this range → arbitrage exists**

---

### 📊 Visualizing Multiple EMMs and Pricing Bounds

Let's build visual intuition for how incomplete markets create pricing ranges instead of unique prices.

**DIAGRAM 1: The EMM Set 𝒬 in Incomplete Markets**

```
COMPLETE MARKET (Black-Scholes):
────────────────────────────────
                 ℚ_BS
                  ●  ← Single point: Unique EMM
                  
All derivatives have unique prices determined by ℚ_BS


INCOMPLETE MARKET (e.g., Heston with stochastic volatility):
────────────────────────────────────────────────────────────

        ℚ₁    ℚ₂    ℚ₃    ℚ₄    ℚ₅    ℚ₆   ...
         ●     ●     ●     ●     ●     ●
        ╱───────────────────────────────────╲
       ╱  Set 𝒬 of equivalent martingale     ╲
      ╱   measures (infinite-dimensional!)     ╲
     ╱───────────────────────────────────────────╲
     
Each ℚ ∈ 𝒬:
  • Makes discounted stock price a martingale ✓
  • Is equivalent to physical measure ℙ ✓  
  • But assigns DIFFERENT probabilities to volatility events
  
Result: Different ℚ → Different derivative prices
```

**DIAGRAM 2: How Different EMMs Assign Probabilities**

Consider a **jump-diffusion model** where stock can jump down 20%:

```
                    Stock at T = 1 year
                    
Physical ℙ:         Historical jump freq ≈ 10% per year
                    
                         ╱──→ No jump (90%)  → S_T = $110
            S₀ = $100 ──┤
                         ╲──→ Jump down (10%) → S_T = $80


EMM Set 𝒬:          Different risk-neutral jump probabilities

ℚ₁ (Conservative):   λ = 5% per year  (low jump risk)
                     
                         ╱──→ No jump (95%)  → S_T ≈ $108
            S₀ = $100 ──┤
                         ╲──→ Jump (5%)      → S_T ≈ $80


ℚ₂ (Moderate):       λ = 10% per year (medium jump risk)
                     
                         ╱──→ No jump (90%)  → S_T ≈ $106
            S₀ = $100 ──┤
                         ╲──→ Jump (10%)     → S_T ≈ $80


ℚ₃ (Aggressive):     λ = 15% per year (high jump risk)
                     
                         ╱──→ No jump (85%)  → S_T ≈ $104
            S₀ = $100 ──┤
                         ╲──→ Jump (15%)     → S_T ≈ $80


All three ℚ₁, ℚ₂, ℚ₃ are valid EMMs!
They all make discounted stock a martingale,
but assign different probabilities to jumps.
```

**DIAGRAM 3: Pricing Bounds for Derivative**

Consider a **binary option** that pays $1 if stock jumps,$0 otherwise:

```
PRICING ACROSS DIFFERENT EMMs:

              Derivative Value = e^{-rT} × ℚ(jump occurs)
              
ℚ₁: V₀ = e^{-0.05} × 0.05 = 0.9512 × 0.05 = $0.048  ◄─── Lower bound
                                              │
ℚ₂: V₀ = e^{-0.05} × 0.10 = 0.9512 × 0.10 = $0.095  │
                                              │
ℚ₃: V₀ = e^{-0.05} × 0.15 = 0.9512 × 0.15 = $0.143  ◄─── Upper bound

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        $0.048                                 $0.143
         └────────────────┬──────────────────────┘
                          │
              NO-ARBITRAGE PRICING INTERVAL
              
• Any price P ∈ [$0.048, $0.143] is consistent with no-arbitrage
• Price P < $0.048 → Arbitrage by buying the option
• Price P > $0.143 → Arbitrage by selling the option
• Width of interval: $0.095 (about 100% of midpoint!)
```

**DIAGRAM 4: Pricing Ranges Visualized**

```
COMPLETE MARKET                    INCOMPLETE MARKET
────────────────                   ─────────────────

Derivative Price                   Derivative Price
     │                                  │
     │    ✓                             │         
     ●────|────────→                    │    ╔════╗
   Unique                               │    ║    ║
    ℚ                                   │    ║    ║ ← Pricing
                                        │    ║    ║   interval
                                        │    ╚════╝
                                        │    │    │
                                        │   min  max
                                        │  
• Single price                         • Range of prices
• No model risk                        • Model risk
• Perfect replication                  • Imperfect hedging


WHERE YOU PRICE WITHIN THE RANGE:
──────────────────────────────────

        V_min                                    V_max
         │                                         │
    ─────●─────────────●────────────●──────────────●─────
         │            │            │              │
         │            │            │              │
   Super-rep    Conservative   Market      Aggressive
   (seller)     calibration   consensus   calibration
```

**DIAGRAM 5: Super-Replication Visualization**

```
Super-replication: Payoff that DOMINATES the target in ALL scenarios

Target Derivative Payoff X_T across states:
States:      ω₁      ω₂      ω₃      ω₄      ω₅
X_T:         $10     $15     $8      $20     $12

Super-replicating Portfolio V_T:
V_T:         $12     $18     $10     $25     $15
             ↑       ↑       ↑       ↑       ↑
             ≥       ≥       ≥       ≥       ≥
             Always dominates!

Visual representation:
    Payoff ($)
        │
     25 │              ╔═══════════╗ V_T (super-replicating)
     20 │         ╔════╝           ╚════╗
     15 │    ╔════╝                     ╚════╗
     10 │════╝                               ╚════
      5 │       ┌────────┐
        │   ┌───┘        └────┐        ┌────┐     X_T (target)
      0 └───┴───┴───┴───┴───┴─┴───┴───┴───┴─┴──→ States
           ω₁  ω₂  ω₃  ω₄  ω₅

Cost of super-replicating portfolio = Upper bound V₀^{max}
This is the MOST you should pay as a buyer
```

**DIAGRAM 6: How Traders Navigate Pricing Ranges**

```
PRACTITIONER WORKFLOW FOR INCOMPLETE MARKETS:

Step 1: Compute No-Arbitrage Bounds
    ├─→ V_min = inf_{ℚ ∈ 𝒬} e^{-rT} 𝔼^ℚ[X_T]  (best for seller)
    └─→ V_max = sup_{ℚ ∈ 𝒬} e^{-rT} 𝔼^ℚ[X_T]  (worst for seller)

Step 2: Calibrate to Liquid Options
    ├─→ Fit model to vanilla option prices
    └─→ This pins down a SPECIFIC ℚ* ∈ 𝒬
    
Step 3: Price Exotic Using ℚ*
    └─→ V₀^{model} = e^{-rT} 𝔼^{ℚ*}[X_T]

Step 4: Validate Against Bounds
    ├─→ Check: V_min ≤ V₀^{model} ≤ V_max ✓
    └─→ If outside bounds → Model error!

Step 5: Quote Bid-Ask Around Model Price
    ├─→ Bid  = V₀^{model} - (hedging cost + model risk)
    └─→ Ask  = V₀^{model} + (hedging cost + model risk)

Example:
    No-arbitrage bounds: [$8.50, $10.50]
    Calibrated model:     $9.30
    Bid-Ask quote:        $9.10 / $9.50
                          └─→ 20 bp spread reflects model uncertainty
```

**DIAGRAM 7: Visualizing Why Incompleteness Creates Bounds**

```
REPLICATION PERSPECTIVE:

Complete Market:
    Target payoff X_T = α·S_T + β·B_T  (perfect replication)
                        ↑              ↑
                    can trade      can trade
    
    → Cost = α·S₀ + β·B₀  (UNIQUE!)


Incomplete Market:
    Target payoff X_T ≠ any combination of traded assets
    
    Best we can do:
    • Sub-replicate:  V_T^{sub} ≤ X_T  (always less or equal)
    • Super-replicate: V_T^{sup} ≥ X_T  (always more or equal)
    
    Cost of sub-rep:    V₀^{sub} = V_min  (least you should pay)
    Cost of super-rep:  V₀^{sup} = V_max  (most you should pay)
    
    Fair price: Somewhere in [V_min, V_max]
    
    
    Payoff in state ω:
         │
    sup  ├─────────────────────  V_T^{sup}
         │      ╱╲    ╱╲
         │     ╱  ╲  ╱  ╲
    X_T  ├────●────●────●───── Target payoff
         │   ╱      ╲╱  
         │  ╱            ╲
    sub  ├──────────────────── V_T^{sub}
         │
         └──────────────────────→ States
```

**💡 Key Takeaways**:

1. **Complete market**: One ℚ → One price (like Black-Scholes)

2. **Incomplete market**: Many ℚ ∈ 𝒬 → Pricing interval [V_min, V_max]

3. **Width of interval**: Measures degree of incompleteness
   - Narrow interval: Nearly complete (e.g., liquid options on single stock)
   - Wide interval: Very incomplete (e.g., jump derivatives, long-dated volatility products)

4. **Practical pricing**: Choose specific ℚ* ∈ 𝒬 by:
   - Calibrating to liquid instruments
   - Using historical estimates + risk premium
   - Super-replication for conservative bounds
   - Utility-based pricing for personal valuation

5. **Model risk**: Different models → Different 𝒬 → Different pricing
   - This is why bid-ask spreads exist
   - Wider spreads for exotics in incomplete markets

**🎯 Connection to FTAP**: Second FTAP says "Unique EMM ⟺ Complete market". When market is incomplete, we lose uniqueness and get a set 𝒬 of EMMs, leading to pricing intervals instead of unique prices.

**Step 28a: Worked numerical example**

**Market setup**:
- **Stock**: Follows jump-diffusion with Poisson jumps
- **Jump size**: -20% (downward jump only)
- **Jump intensity**: λ ∈ [0.05, 0.15] per year (unobservable/unhedgeable)
- **Risk-free rate**: r = 5%
- **Time horizon**: T = 1 year
- **Traded assets**: Stock and bond only (no jump derivatives)

**Why incomplete?** The jump intensity λ is not directly tradeable, so we cannot perfectly hedge jump risk. Different risk-neutral measures ℚ ∈ 𝒬 assign different values to λ.

**Derivative to price**: Binary option that pays $1 if at least one jump occurs before T=1, else$0

**Step 1: Pricing formula**

The option payoff is 𝟙{N_T ≥ 1} where N_T is a Poisson process with intensity λ.

Probability of at least one jump: P(N_T ≥ 1) = 1 - P(N_T = 0) = 1 - e^{-λT}

Under EMM ℚ_λ (parameterized by λ):
V₀(λ) = e^{-rT}𝔼^{ℚ_λ}[𝟙{N_T ≥ 1}] = e^{-rT}(1 - e^{-λT})

**Step 2: Compute prices for different EMMs**

**Conservative EMM** (λ = 0.05, low jump frequency):
V₀^{min} = e^{-0.05×1} × (1 - e^{-0.05×1})
         = 0.9512 × (1 - 0.9512)
         = 0.9512 × 0.0488
         = **USD 0.046**

**Moderate EMM** (λ = 0.10, medium jump frequency):
V₀^{mid} = e^{-0.05} × (1 - e^{-0.10})
         = 0.9512 × (1 - 0.9048)
         = 0.9512 × 0.0952
         = **USD 0.091**

**Aggressive EMM** (λ = 0.15, high jump frequency):
V₀^{max} = e^{-0.05} × (1 - e^{-0.15})
         = 0.9512 × (1 - 0.8607)
         = 0.9512 × 0.1393
         = **USD 0.132**

**Step 3: No-arbitrage pricing bounds**

**Price range**: [**$0.046**, **$0.132**]

- Any price P ∈ [$0.046,$0.132] is consistent with no-arbitrage
- Price P < USD 0.046: Arbitrage by buying the option
- Price P > USD 0.132: Arbitrage by selling the option
- **Width of interval**: USD 0.086 (about 187% of V_min, or 97% of midpoint!)

**Step 4: Interpretation**

**What determines where you price within the range?**
- **Market view on jump risk**: Bearish → use higher λ → price near USD 0.132
- **Historical calibration**: Fit λ to past jump frequency
- **Super-replication**: Conservative seller → use upper bound USD 0.132
- **Utility-based**: Depends on risk aversion and hedging portfolio

**Real-world practice**: Traders typically:
1. Calibrate λ from liquid options (if available)
2. Use historical jump frequency as baseline
3. Add risk premium for unhedgeable jump risk
4. Quote bid-ask around estimated fair value

**💡 Key insight**: In incomplete markets, we get pricing ranges instead of unique prices. The width of the range reflects the degree of incompleteness—here, jump risk is completely unhedgeable, leading to a wide range.

---

### 🎯 Interview Checkpoint — Section 15.1: No-Arbitrage Conditions

**Quick Questions** (2-3 minutes each):
1. **Recall**: Define arbitrage: What are the three conditions (V₀, V_T, probability)?
2. **Concept**: Explain the no-arbitrage hierarchy: NA, NUPBR, NFLVR.
3. **Application**: How do you detect arbitrage using put-call parity?

**Whiteboard Challenge** (5-7 minutes):
- Given C=$11, P=$8, S=$100, K=$100, r=5%, T=1, show there's arbitrage and construct the strategy.
- Hint: Check C - P vs S - Ke^(-rT), construct offsetting portfolio.

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

### 15.5.3: Super-Replication

**Step 29: The Conservative Approach**

** (super_replication)**: Dominating strategy approach

**Super-replicating portfolio**: V_T ≥ X_T for all outcomes
**Price**: V₀^{sup} = inf{cost of super-replicating portfolios}

**🎯 Why this works**: Seller wants cheapest portfolio that guarantees payout

**Duality result** (intuition only):
V₀^{sup} = sup_{ℚ ∈ 𝒬} e^{-rT} 𝔼^ℚ[X_T] (upper bound from pricing interval)

**Interpretation**: Super-replication price = worst-case EMM valuation

**Sub-replication** (briefly):
- **Sub-replicating**: V_T ≤ X_T always  
- **Buyer's perspective**: Most they should pay
- **V₀^{sub} = V₀^{min}**

**Example**: Digital option on stock with jumps
- **Super-replicating**: Hold option that pays even if no jump (conservative)
- **Price**: V₀^{sup} (upper bound of arbitrage-free interval)

**💡 Key insight**: Super-replication is like buying insurance—you pay more than the expected value, but you're guaranteed to cover the liability no matter what happens.

### 15.5.4: Utility-Based Pricing

**Step 30: Incorporating Personal Preferences**

** (utility_based_pricing)**: Incorporating preferences

**Agent with utility function U** (e.g., U(x) = -e^{-ax} for CARA)
**Indifference price**: p such that U(W + X_T - p) ~ U(W)

**Depends on**:
- Risk aversion parameter a
- Initial wealth W
- Specific utility function

**🎯 Why use utility pricing**:
- **Incomplete markets**: No unique arbitrage-free price
- **Provides "personal" price** within no-arbitrage range
- **Matches buyer's and seller's perspectives** (can differ)

**Example**: Indifference price for jump-risk derivative
- **Risk-averse agent**: Pays less for exposure to jump risk
- **Risk-seeking agent**: Pays more  
- **Both prices within [V₀^{min}, V₀^{max}]**

**💡 Key insight**: Utility-based pricing bridges the gap between objective no-arbitrage bounds and subjective risk preferences. It's like asking "What would I personally pay for this risk?"

### 15.5.5: Practical Guidance

**Step 31: How to Choose Your Pricing Approach**

**Choosing a pricing approach in incomplete markets**:

1. **If possible**: Estimate "market price of unhedgeable risk" from related traded instruments
2. **Conservative (seller)**: Use super-replication  
3. **Institution-specific**: Use utility-based pricing
4. **Validate**: Price must be in no-arbitrage range

**Model selection consequences**: Different models (Merton vs Kou for jumps) imply different 𝒬

**Connection to calibration (Ch 21)**: Fitting model to liquid options pins down specific ℚ ∈ 𝒬

**💡 Key insight**: In incomplete markets, pricing is as much an art as a science. The key is to be consistent, transparent, and always validate against no-arbitrage bounds.

---

## 15.6: Practice and Reality – Using the Framework {#15-6-practice-and-reality-using-the-framework}

We've now covered the theoretical foundations of derivative pricing: no-arbitrage conditions, the FTAP, risk-neutral pricing, and how to handle incomplete markets. But theory is just the beginning—**how do practitioners actually use these concepts in daily trading and risk management?**

This final section bridges the gap between elegant mathematical theorems and messy reality. We'll explore:
- How market frictions (transaction costs, liquidity constraints) affect pricing
- Validation procedures that practitioners use to ensure model consistency
- Real-world workflows for model calibration and derivative pricing
- Common pitfalls and how to avoid them

**Think of this section as your "field guide"** to applying FTAP concepts in practice. The theory tells us what's possible; this section tells us what's practical.

### 15.6.1: Frictions and Real Markets

**Step 32: When Theory Meets Reality**

**Transaction costs and spreads**:
- **Bid-ask spread** creates interval, not single price
- **NFLVR with friction**: no-arbitrage range widens
- **Example**: Option bid USD 9.80, ask USD 10.20 (vs theoretical USD 10.00)

**Short-sale constraints and borrowing limits**:
- **Can't short certain assets** → reduces attainable set
- **Different borrowing/lending rates** (r_borrow > r_lend)
- **Impact**: EMM may not exist in strict sense, but "quasi-EMM" does

**Liquidity and market impact**:
- **Large trades move prices** (not price-takers)
- **Hedging affects what you're hedging**
- **Consequence**: Perfect replication breaks down

**Practical adaptation**: Models remain useful as benchmarks; adjust for frictions

**💡 Key insight**: Real markets are messy, but the theoretical framework provides a solid foundation. Think of it like physics—Newton's laws don't work perfectly in the real world, but they're still incredibly useful.

### 15.6.2: Diagnostics and Validation

**Step 33: How to Validate Your Pricing**

**Put-call parity checks**:
- **Monitor C - P - S + Ke^{-rT} ≈ 0** for liquid options
- **Violations exceeding transaction costs** → potential mispricing
- **Example**: SPX options 2024-01-15, check if parity holds within spreads

**Forward/spot parity**:
- **Check F_T = S₀e^{(r-q)T}** for stock index futures
- **Violations** → arbitrage or model misspecification (dividend timing)

**Implied repo rate**:
- **Infer financing rate** from put-call parity
- **Compare to actual borrowing costs**

**Box spread pricing** (brief mention):
- **Synthetic borrowing/lending** via options
- **Tests consistency** of option prices

**💡 Key insight**: These diagnostics are like health checks for your pricing model. They catch problems before they become expensive mistakes.

---

### 🔍 Comprehensive Validation Framework

Let's expand these diagnostics into a systematic validation framework that practitioners use daily.

#### Validation Category 1: Static Arbitrage Checks

These check for arbitrage opportunities that don't require dynamic trading—just buy/sell and hold to maturity.

**Butterfly Spread Non-Negativity**:
```
For strikes K₁ < K₂ < K₃ with equal spacing (K₂ - K₁ = K₃ - K₂):
    
    Call butterfly value = C(K₁) - 2C(K₂) + C(K₃) ≥ 0
    Put butterfly value = P(K₁) - 2P(K₂) + P(K₃) ≥ 0
    
    Interpretation: Convexity of option prices in strike
    
    If violated: Static arbitrage exists
    Action: Buy butterfly (if negative), check for data errors first
```

**Example validation** (SPX options, 30-day maturity):
| K₁ | K₂ | K₃ | C(K₁) | C(K₂) | C(K₃) | Butterfly | Status |
|----|----|----|-------|-------|-------|-----------|--------|
| 5,800 | 5,850 | 5,900 | $96.10 |$70.55 | $48.65 | 96.10 - 2(70.55) + 48.65 =$3.65 | ✓ Valid |
| 5,850 | 5,900 | 5,950 | $70.55 |$48.65 | $31.85 | 70.55 - 2(48.65) + 31.85 =$5.10 | ✓ Valid |

**Calendar Spread Monotonicity**:
```
For same strike K, different maturities T₁ < T₂:
    
    European calls (no dividends): C(K, T₂) ≥ C(K, T₁) (always monotonic)
    American options (calls or puts): V_A(K, T₂) ≥ V_A(K, T₁) (always monotonic;
        the longer-dated option dominates because you can choose to exercise
        at any earlier time)
    European puts: NOT necessarily monotonic in T — for deep-ITM puts with
        r > 0, longer T can give a SMALLER price because Ke^{−rT} shrinks.
    European calls with dividends: also can fail monotonicity around ex-div.
    
    If a Euro put violates "longer ≥ shorter": that may be fine, not arbitrage.
    Action: distinguish American vs European; check dividends; only flag as
    arbitrage for American options or no-div European calls.
```

**Example** (AAPL calls, K = USD 175):
| Maturity | Days to Expiry | Call Price | Check |
|----------|----------------|------------|-------|
| Nov 2024 | 30 | USD 8.50 | Reference |
| Dec 2024 | 60 | USD 11.20 | USD 11.20 ≥ USD 8.50 ✓ |
| Jan 2025 | 90 | USD 13.75 | USD 13.75 ≥ USD 11.20 ✓ |

**Put-Call Parity Bounds**:
```
For European options:
    C - P = S - Ke^{-rT} - D (where D = present value of dividends)
    
    With transaction costs:
    S_bid - Ke^{-rT} - D ≤ C_bid - P_ask ≤ S_ask - Ke^{-rT} - D + spreads
    
    Tolerance: |deviation| < 2 × (bid-ask spread)
    
    If violated: Potential arbitrage (after costs)
```

**Box Spread Consistency** (advanced):
```
Box spread = (C(K₁) - P(K₁)) - (C(K₂) - P(K₂)) where K₁ < K₂

Theoretical value = (K₂ - K₁) × e^{-rT}
Market value = use bid/ask to get bounds

Implied rate: r_implied = -ln(box_value / (K₂ - K₁)) / T

Check: |r_implied - r_market| < 0.5% (50 bps)

If violated: Financing arbitrage may exist
```

**Example** (SPX, K₁=5,800, K₂=5,900, T=30 days, mid-prices from the §15.1.4 chain — same data as Exercise 15.18):
- Calls C(5800)=96.10, C(5900)=48.65; Puts P(5800)=38.90, P(5900)=91.80
- Box value (mid): (96.10−38.90) − (48.65−91.80) = 57.20 − (−43.15) = USD 100.35
- Theoretical: USD 100 × e^{-0.0475×0.0822} = USD 99.61
- Apparent mispricing: USD +0.74 (market box above theoretical)
- Implied rate from box: −ln(100.35/100) / 0.0822 ≈ −4.25% (negative — anomalous)
- This is a symptom of the same put-call-parity violations on both 5800 and 5900 strikes
  that we analyzed in §15.1.4. After ~USD 0.70 round-trip bid-ask, no actionable arbitrage.

---

#### Validation Category 2: Dynamic Arbitrage Checks

These checks involve dynamic hedging and require continuous trading.

**Spot-Futures Basis Monitoring**:
```
Futures basis = F_t - S_t × e^{(r-q)(T-t)}

Acceptable range: |basis| < carrying_cost_band where:
    carrying_cost_band = transaction costs + dividend uncertainty + financing spread
    
For SPX: Typical band ≈ $5-10 (0.1-0.2% of spot)

If basis > band: Futures overpriced → short futures, long spot (cash-and-carry)
If basis < -band: Futures underpriced → long futures, short spot (reverse cash-and-carry)
```

**Monitoring table** (S&P 500 E-mini futures, ticker: `ES`, illustrative snapshot, Oct 2024):
| Contract | Days to Expiry | Futures | Spot | Theoretical F | Basis | Status |
|----------|----------------|---------|------|---------------|-------|--------|
| Dec 2024 | 62 | 5,859 | 5,850.50 | 5,877 | -18 | Normal (div uncertainty) |
| Mar 2025 | 152 | 5,883 | 5,850.50 | 5,915 | -32 | Wide (supply/demand) |
| Jun 2025 | 242 | 5,920 | 5,850.50 | 5,948 | -28 | Monitoring |

**Implied Dividend Extraction**:
```
From put-call parity: C - P = S - Ke^{-rT} - PV(dividends)

Rearrange: PV(dividends) = S - Ke^{-rT} - (C - P)

Compare to announced dividends: If mismatch > $1 per share, investigate
    → Market expects special dividend?
    → Dividend cut priced in?
    → Mispricing opportunity?
```

**Example** (AAPL, K=USD 175, T=90 days):
- S = USD 175.50, C = USD 8.40, P = USD 7.20, r = 4.75%
- 175 × e^{-0.0475×0.246} = 175 × e^{-0.01169} = 175 × 0.98839 = USD 172.97
- PV(div) from parity: 175.50 − 172.97 − (8.40 − 7.20) = USD 1.33
- Announced dividend (90-day window): 1 dividend @ USD 0.24 × e^{-0.0475×0.041} ≈ USD 0.24
- Annualized div yield from parity: (1.33/175.50) × (365/90) ≈ 3.1%
- Company's historical yield: 0.55%
- **Interpretation**: Market pricing in higher dividends or special dividend

**Implied Repo Rate Calculation**:
```
From put-call parity with dividends: C - P = S e^{-qT} - K e^{-r_implied×T}

Solve for r_implied: r_implied = -\ln\left(\frac{S e^{-qT} - (C - P)}{K}\right) / T

Compare to market rates:
    r_treasury = 4.75% (risk-free)
    r_repo = 5.10% (general collateral repo)
    r_stock_borrow = 5.50% (stock-specific borrow cost)
    
If r_implied >> r_repo: Options imply high financing cost (hard-to-borrow stock)
If r_implied << r_treasury: Check for dividends or data error
```

---

#### Validation Category 3: Model Consistency Checks

These ensure your pricing model satisfies theoretical requirements.

**EMM Equivalence Test**:
```
Check: ℚ ~ ℙ (measures are equivalent)

Practical test: For each state/scenario ω ∈ Ω:
    If ℙ(ω) = 0, then ℚ(ω) must = 0
    If ℙ(ω) > 0, then ℚ(ω) must > 0
    
Implementation (Monte Carlo):
    Generate N paths under ℚ
    Check that paths cover same regions as historical paths (ℙ)
    
Red flag: ℚ assigns zero probability to historically observed events
```

**Martingale Property Verification**:
```
Under EMM ℚ, discounted prices must be martingales:
    𝔼^ℚ[e^{-r(T-t)} S_T | ℱ_t] = S_t

Monte Carlo test (N=10,000 paths):
    1. Simulate S_t under calibrated ℚ
    2. For each t < T, compute: avg[e^{-r(T-t)} S_T | S_t] 
    3. Compare to S_t
    
Tolerance: |avg - S_t| / S_t < 0.5% (Monte Carlo error)

If violated: Drift under ℚ is incorrect → recalibrate
```

**Example** (Black-Scholes model, S₀=100, r=5%, σ=30%, T=1):
```python
# Monte Carlo verification
np.random.seed(42)
N, dt = 10000, 1/252
S = np.zeros((N, 252))
S[:, 0] = 100

for t in range(1, 252):
    dW = np.random.randn(N) * np.sqrt(dt)
    S[:, t] = S[:, t-1] * np.exp((0.05 - 0.5*0.3**2)*dt + 0.3*dW)

# Check martingale at t=126 (6 months)
t_check = 126
S_t = S[:, t_check].mean()  # Should be ≈ 100 * exp(0.05 * 0.5) = 102.53
discount_factor = np.exp(-0.05 * 0.5)
discounted_St = S_t * discount_factor  # Should be ≈ 100

print(f"Discounted E[S_t]: {discounted_St:.2f}, S_0: 100.00")
# Output: Discounted E[S_t]: 99.87, S_0: 100.00 (within MC error)
```

---

> **💡 Interview Spotlight — Implement Monte Carlo pricing: V₀ = e^(-rT)·(1/N)Σᵢ Φ(S_T^i)**
>
> **🎯 60-Second Answer**: **Monte Carlo** prices derivatives by simulating N paths under ℚ, computing payoff on each path, averaging: V₀ = e^(-rT)·𝔼ℚ[Φ] ≈ e^(-rT)·(1/N)ΣΦᵢ. **Key steps**: (1) Generate S_T paths under risk-neutral dynamics (dS=rS dt + σS dW^ℚ), (2) Compute payoff Φ(S_T^i) per path, (3) Average and discount. **Convergence**: Error = O(1/√N) (halve error → 4× paths). **Advantages**: Works for path-dependent options (Asians, barriers), high-dimensional problems (basket options). **Disadvantages**: Slow for simple options (use Black-Scholes), poor for early exercise (American options need LSM/tree methods). **Variance reduction**: Antithetic variates, control variates cut paths needed by 50-90%.
>
> **📝 Whiteboard Derivation** (4 steps for European call):
> 1. **Simulate under ℚ**: For each path i=1..N: S_T^i = S₀·exp((r-½σ²)T + σ√T·Zᵢ) where Zᵢ~N(0,1) (risk-neutral drift r)
> 2. **Compute payoffs**: Φᵢ = max(S_T^i - K, 0) for each path
> 3. **Average**: V_MC = e^(-rT)·(1/N)ΣΦᵢ; for N=10,000, S₀=100, K=100, r=5%, σ=30%, T=1yr → V_MC ≈ USD 14.23
> 4. **Standard error**: SE = e^(-rT)·std(Φ)/√N ≈ $0.15 for N=10K; 95% CI: [$13.93, $14.53]; Black-Scholes exact:$14.23 ✓
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: How many paths do you need for accuracy?  
>   **A**: For ±$0.01 accuracy (1 cent), need SE=0.005; if std(Φ)≈$15, need N=(15/0.005)²=9M paths; variance reduction techniques reduce this 10-100×
> - **Q**: Why not use Monte Carlo for simple European options?  
>   **A**: Black-Scholes is exact and instant; Monte Carlo needs 10K+ paths for 2-digit accuracy, takes 0.1s vs 0.0001s; use MC only when no closed-form (path-dependent, barriers)
> - **Q**: How do you price American options with Monte Carlo?  
>   **A**: Need Longstaff-Schwartz (LSM): simulate forward, regress continuation value at each step, backward induction deciding exercise; more complex than binomial trees
>
> **✓ Sanity Checks** (Do This at the Board):
> - **Martingale check**: 𝔼ℚ[e^(-rT)S_T] should equal S₀; simulate, compute avg(e^(-rT)S_T^i), compare to S₀; if off by >1%, drift is wrong
> - **Convergence**: Run with N=1K, 10K, 100K; price should converge; error should scale as 1/√N: if error_10K/error_100K ≈ √10 ≈ 3.16 ✓
> - **Put-call parity**: Price call and put separately via MC; check C_MC - P_MC ≈ S₀ - Ke^(-rT); if violated, implementation bug (wrong drift or discounting)
> - **Digital option**: Φ=𝟙{S_T>K}; MC gives ℚ(S_T>K)·e^(-rT); compare to Φ(d₂) from Black-Scholes
>
> **⚠️ Production Gotcha**: **Hardcoding random seeds can wreck risk estimates**. Fixed seeds are great for unit tests, but if a production risk engine accidentally reuses the same seed day after day (or per-trade), you can create artificial dependence and distort portfolio aggregation (correlations, diversification benefits, VaR/ES). **Fix**: (1) use deterministic-but-varying seeds keyed by (trade_id, valuation_date) when you need reproducibility, (2) for portfolio risk aggregation use shared random numbers across trades *within a run* (to get correlation right), but vary the seed across runs/days, (3) never ship code with a global `np.random.seed(...)` in the hot path.

---

**Monotonicity Checks**:
```
Theoretical requirements:
    1. ∂C/∂K < 0 (call price decreases in strike)
    2. ∂P/∂K > 0 (put price increases in strike)
    3. ∂C/∂T > 0 (call price increases in maturity, for European)
    4. ∂C/∂σ > 0 (vega is positive)
    
Numerical test: For each parameter, bump ±1% and check sign of change

If violated: 
    → Calibration issue (check optimizer convergence)
    → Numerical instability (refine grid, increase precision)
    → Model misspecification (wrong dynamics)
```

**Convergence Verification** (for numerical methods):
```
For binomial/finite-difference/Monte Carlo:
    Price at N steps: P_N
    Price at 2N steps: P_{2N}
    Price at 4N steps: P_{4N}
    
Convergence rate: log₂(|P_N - P_{2N}| / |P_{2N} - P_{4N}|)
    Expected: ≈ 1 for O(1/N) methods, ≈ 2 for O(1/N²) methods
    
If convergence slow: Increase steps or switch method
```

**Example** (European call, binomial convergence):
| Steps (N) | Price | Δ from Previous | Convergence Rate |
|-----------|-------|----------------|------------------|
| 50 | USD 14.08 | - | - |
| 100 | $14.15 |$0.07 | - |
| 200 | $14.19 |$0.04 | 0.81 (≈1, as expected) |
| 400 | $14.21 |$0.02 | 1.00 |
| BS Analytical | $14.23 |$0.02 | - |

---

#### Validation Category 4: Stress Testing & Sensitivity Analysis

**Parameter Sensitivity**:
```
Bump each input parameter ±10% and observe price change:
    ΔS = +10%: Price should change by Δ × ΔS ≈ 0.6 × $10 = $6
    Δσ = +10%: Price should change by Vega × Δσ ≈ 40 × 3% = $1.20
    Δr = +10%: Price should change by Rho × Δr ≈ 25 × 0.5% = $0.12
    
Red flag: Discontinuous or unexpected behavior → model issue
```

**Scenario Analysis**:
```
Test extreme scenarios:
    1. Market crash: S drops 20%, vol spikes to 60%
    2. Rally: S rises 15%, vol drops to 10%
    3. Volatility explosion: S flat, vol jumps to 80%
    4. Time decay: Roll forward 1 week, all else constant
    
Check: Option value should behave consistently with intuition
```

**Stress example** (ATM call, S=$100, K=$100, T=30d, σ=30%, r=5%):
| Scenario | S | σ | T | Price | Change from Base |
|----------|---|---|---|-------|------------------|
| Base | 100 | 30% | 30d | USD 4.20 | - |
| Crash | 80 | 60% | 30d | $3.85 | -$0.35 (deep OTM, high vol helps) |
| Rally | 115 | 10% | 30d | $15.50 | +$11.30 (deep ITM) |
| Vol spike | 100 | 80% | 30d | $10.50 | +$6.30 (vega effect) |
| Time decay | 100 | 30% | 23d | $3.50 | -$0.70 (theta effect) |

**Calibration Stability Test**:
```
Recalibrate model on:
    → T: today's option prices
    → T-1: yesterday's option prices
    → T-7: last week's option prices
    
Check parameter drift:
    If parameters change dramatically day-to-day → model unstable
    Expected: Smooth evolution of parameters (κ, θ, ξ in Heston)
    
Large jumps indicate:
    → Market regime change
    → Calibration non-uniqueness
    → Need for regularization
```

---

### 🎯 Validation Checklist for Practitioners

**Daily (Pre-Market)**:
- [ ] Put-call parity for all liquid strikes (flag violations > 2× spread)
- [ ] Spot-futures basis within acceptable bands
- [ ] Implied dividend consistent with corporate actions
- [ ] Volatility surface smooth (no arbitrage in butterflies)

**Weekly (Risk Review)**:
- [ ] Model parameters stable over past 5 days (no large jumps)
- [ ] Calibration error within tolerance (RMSE < 1% of ATM option price)
- [ ] Greeks behave monotonically and continuously
- [ ] Backtesting: Compare last week's predictions to realized outcomes

**Monthly (Model Validation)**:
- [ ] Convergence tests for numerical methods (binomial, MC, PDE)
- [ ] Stress testing under extreme scenarios
- [ ] Model comparison: Price representative exotics under different models
- [ ] Out-of-sample validation: Price options not used in calibration

**Quarterly (Deep Dive)**:
- [ ] Model risk assessment: Compare Black-Scholes, local vol, stochastic vol
- [ ] Calibration methodology review: Is optimization stable?
- [ ] Parameter sensitivity analysis: Which inputs matter most?
- [ ] Literature review: Are there better models available?

**When Things Go Wrong** (Troubleshooting Guide):

| Symptom | Possible Cause | Fix |
|---------|----------------|-----|
| Parity violations everywhere | Stale data, wrong discount rate | Update prices, check rate curve |
| Negative butterfly spreads | Calibration error, illiquid strikes | Exclude outliers, smooth surface |
| Model won't calibrate | Poor initial guess, non-convex landscape | Try multiple starting points, add regularization |
| Prices jump day-to-day | Market regime change, parameter instability | Review fundamentals, add parameter smoothing |
| Greeks look wrong | Numerical differentiation error | Increase precision, use analytical Greeks |
| Convergence too slow | Coarse discretization | Increase time steps/paths |

**💡 Key Insight**: Validation is not a one-time activity—it's a continuous process. Markets evolve, models drift, and new edge cases emerge. A robust validation framework catches problems early, before they result in trading losses.

### 15.6.3: Model Selection and Calibration

**Step 34: Choosing and Calibrating Your Model**

**FTAP perspective on model choice**:
- **Model defines specific ℚ** (or set 𝒬 if incomplete)
- **Calibration**: Find parameters matching liquid option prices
- **Validation**: Check if implied ℚ is consistent with NA

**Connection to Ch 21 (model risk)**:
- **Different models** (local vol vs stochastic vol) → different ℚ
- **Prices for exotics** can differ significantly
- **Risk**: Choosing wrong model → mispricing

**Practical workflow**:
1. **Choose model class** (complete: Black-Scholes, local vol; incomplete: jump, stoch vol)
2. **Calibrate to liquid options** (determines ℚ or pins down element of 𝒬)
3. **Price exotic using calibrated ℚ**
4. **Validate**: Check consistency, stress test

**💡 Key insight**: Model selection is like choosing the right tool for the job. The FTAP tells us what's theoretically possible, but choosing the right model is where the art comes in.

---

### 🎯 Practitioner Workflow: Daily EMM Calibration

**Real-world perspective**: How do quants calibrate models and select specific ℚ from the set of EMMs?

**Asset Class**: Equity index options (e.g., SPX)

**Time**: Daily, 7:30 AM-8:30 AM (before market open)

---

**Step 1: Model Selection Decision** (7:30-7:40 AM)

**Decision tree**:
```
What derivative are we pricing?
│
├─→ Vanilla options (< 3 months)?
│   → Use Black-Scholes or Local Volatility
│   → Reason: Complete market approximation, fast calibration
│
├─→ Path-dependent options (barriers, Asians)?
│   → Use Local Volatility
│   → Reason: Spot-dependent volatility captures smile dynamics
│
├─→ Long-dated options (> 1 year)?
│   → Use Stochastic Volatility (Heston)
│   → Reason: Vol mean-reversion matters over long horizons
│
├─→ Options on realized variance?
│   → Use Stochastic Volatility (mandatory!)
│   → Reason: Need explicit vol process
│
└─→ Jump risk significant (earnings, M&A)?
    → Use Jump-Diffusion (Merton, Kou)
    → Reason: Captures discontinuous moves
```

**Example decision**: Pricing a 2-year barrier option on SPX
- **Choose**: Heston stochastic volatility model
- **Why**: Long maturity (vol mean-reversion matters), path-dependent (need accurate dynamics)
- **Trade-off**: Incomplete market → pricing bounds, slower calibration

---

**Step 2: Data Preparation** (7:40-7:50 AM)

**Input data** (from Bloomberg, FactSet, or exchange feeds):

**Calibration universe** (SPX options, illustrative snapshot, Oct 26, 2024, S₀ = 5,850.50):
| Maturity | Strike Range | # Options | Weight in Calibration |
|----------|--------------|-----------|----------------------|
| 30 days | 5,600 - 6,100 (±5%) | 15 strikes | 40% (high liquidity) |
| 60 days | 5,500 - 6,200 (±6%) | 12 strikes | 30% |
| 90 days | 5,400 - 6,300 (±8%) | 10 strikes | 20% |
| 180 days | 5,200 - 6,500 (±10%) | 8 strikes | 10% (lower liquidity) |

**Total**: ~45 liquid options across strikes and maturities

**Market data cleaning**:
```python
# Pseudocode for data cleaning
for each option:
    # Filter 1: Liquidity
    if open_interest < 100 or bid_ask_spread > 0.05 * mid_price:
        exclude_from_calibration
    
    # Filter 2: Arbitrage-free
    if violates_butterfly_spread or violates_calendar_spread:
        flag_for_review
    
    # Filter 3: Moneyness
    if K/S < 0.80 or K/S > 1.20:
        exclude_deep_OTM_ITM  # Too illiquid, model-dependent
```

**After filtering**: ~35 options remain for calibration

**Other inputs**:
- Risk-free rate curve: SOFR or Treasury yields (30d: 4.75%, 60d: 4.78%, 90d: 4.80%, 180d: 4.85%)
- Dividend yield: 2.1% annualized (from index components)
- Current VIX: 18.5 (market's view on ATM 30-day vol)

---

**Step 3: Model Calibration - Determining ℚ** (7:50-8:10 AM)

**Goal**: Find model parameters θ = (κ, θ, ξ, ρ) that minimize calibration error

**For Heston model**:
```
dS_t = rS_t dt + √v_t S_t dW_S^ℚ
dv_t = κ(θ - v_t) dt + ξ√v_t dW_v^ℚ
⟨dW_S, dW_v⟩ = ρ dt

Parameters to calibrate:
    κ: mean-reversion speed (typical range: 0.5 - 5.0)
    θ: long-run variance (typical range: 0.02 - 0.10, i.e., 14% - 32% vol)
    ξ: volatility of volatility (typical range: 0.1 - 1.0)
    ρ: correlation S and v (typical range: -0.9 to -0.5 for equity)
    v₀: initial variance (often pinned to ATM implied vol²)
```

**Calibration objective function**:
```
Minimize: ∑_{i=1}^N w_i (C_i^{market} - C_i^{model}(θ))²

where:
    C_i^{market}: Market price of option i
    C_i^{model}(θ): Model price given parameters θ
    w_i: Weight based on liquidity and vega
    
Weights: w_i = vega_i × sqrt(open_interest_i) / ∑_j vega_j × sqrt(OI_j)
         → Emphasizes options sensitive to parameters (high vega)
```

---

### 🎯 Interview Checkpoint — Section 15.5: Incomplete Markets and Pricing Bounds

**Quick Questions** (2-3 minutes each):
1. **Recall**: What makes a market incomplete?
2. **Concept**: Why do incomplete markets have multiple EMMs and pricing ranges instead of unique prices?
3. **Application**: How do you compute super-replication price bounds?

**Whiteboard Challenge** (5-7 minutes):
- For a market with jump risk (unhedgeable), explain why pricing bounds exist and how traders select prices.
- Hint: Multiple EMMs → [V_min, V_max] range, traders add risk premium for unhedgeable exposure.

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

**Optimization setup**:
```python
# Pseudocode for calibration
from scipy.optimize import minimize

def objective(theta):
    kappa, theta_lr, xi, rho, v0 = theta
    
    # Price all calibration options using Heston model (Fourier inversion)
    model_prices = heston_price_batch(strikes, maturities, S0, r, q,
                                      kappa, theta_lr, xi, rho, v0)
    
    # Compute weighted squared error
    errors = (market_prices - model_prices) * weights
    return np.sum(errors**2)

# Initial guess (from previous day or heuristics)
theta_0 = [2.0, 0.04, 0.5, -0.7, 0.04]  # κ, θ, ξ, ρ, v₀

# Parameter bounds (enforce economic constraints)
bounds = [(0.1, 10),    # κ > 0 (mean-reversion)
          (0.01, 0.20),  # θ > 0 (long-run var)
          (0.01, 2.0),   # ξ > 0 (vol-of-vol)
          (-1.0, 0.0),   # ρ ∈ [-1, 0] (negative for equities)
          (0.01, 0.20)]  # v₀ > 0 (initial var)

# Constraints: Feller condition 2κθ > ξ² (ensures v stays positive)
constraints = {'type': 'ineq', 'fun': lambda t: 2*t[0]*t[1] - t[2]**2}

# Optimize
result = minimize(objective, theta_0, method='SLSQP',
                  bounds=bounds, constraints=constraints,
                  options={'maxiter': 100})

theta_calibrated = result.x
calibration_error = np.sqrt(result.fun / len(market_prices))  # RMSE
```

**Typical calibration results** (SPX, illustrative snapshot, Oct 2024):
| Parameter | Calibrated Value | Economic Interpretation |
|-----------|------------------|-------------------------|
| κ | 2.35 | Volatility mean-reverts with half-life ln(2)/κ ≈ 0.295 years (≈ 3.5 months) |
| θ | 0.0385 | Long-run vol ≈ 19.6% |
| ξ | 0.62 | Vol-of-vol ≈ 62% (high uncertainty in vol dynamics) |
| ρ | -0.68 | Negative correlation (vol spikes when stock drops) |
| v₀ | 0.0342 | Current vol ≈ 18.5% (matches VIX) |

**Note on Feller condition**: With these parameters, 2κθ = 2·2.35·0.0385 ≈ 0.181 vs ξ² = 0.62² ≈ 0.384, so 2κθ < ξ², i.e. **the Feller condition is violated**. This is typical for SPX-calibrated Heston: the variance process can hit zero with positive probability in finite time, but practitioners proceed (using full-truncation Euler or QE simulation). The optimizer above included Feller as a constraint; in practice, calibration to SPX surfaces routinely produces non-Feller fits. Either relax the constraint, or use Feller as a soft regularizer rather than a hard wall.

**Calibration quality**:
- RMSE: USD 0.75 (about 1% of ATM option price)
- Max absolute error: USD 2.20 (on a deep OTM 90-day put)
- 95% of errors within ±USD 1.50 (acceptable for liquid SPX)

---

**Step 4: Model Validation - Is ℚ Arbitrage-Free?** (8:10-8:20 AM)

**Check 1: No-arbitrage constraints**
```python
# Butterfly spreads from calibrated model
for each maturity T:
    for each K1 < K2 < K3:
        butterfly = C(K1) - 2*C(K2) + C(K3)
        if butterfly < -0.01:  # tolerance for numerical error
            raise ArbitragViolation("Negative butterfly")
```

**Check 2: Martingale property** (spot check via Monte Carlo)
```python
# Simulate under calibrated ℚ
N_paths = 10000
paths = simulate_heston(S0, r, q, kappa, theta, xi, rho, v0, T, N_paths)

# Check: 𝔼^ℚ[e^{-rT} S_T] ≈ S_0 e^{-qT}
discounted_ST = np.exp(-r*T) * paths[:, -1]
theoretical = S0 * np.exp(-q*T)
error_pct = abs(discounted_ST.mean() - theoretical) / theoretical

if error_pct > 0.01:  # 1% tolerance
    raise CalibrationError("Martingale property violated")
```

**Check 3: Parameter stability** (compare to yesterday)
```python
theta_yesterday = load_previous_calibration()

for param_name, param_today, param_yesterday in zip(names, theta, theta_yesterday):
    pct_change = abs(param_today - param_yesterday) / param_yesterday
    
    if pct_change > 0.20:  # 20% daily change threshold
        log_warning(f"{param_name} jumped {pct_change:.1%}: "
                    f"{param_yesterday:.4f} → {param_today:.4f}")
        # Investigate: Market regime change? Calibration issue?
```

---

**Step 5: Price Target Derivative Using Calibrated ℚ** (8:20-8:25 AM)

**Example**: Price a 2-year down-and-out barrier call option
- Strike K = USD 6,000
- Barrier H = USD 5,500 (94% of spot)
- Maturity T = 2 years

**Pricing method**: Monte Carlo under calibrated Heston ℚ
```python
N_paths = 100000
N_steps = 504  # daily monitoring (2 years × 252 days)

S_paths, v_paths = simulate_heston_paths(S0, r, q, kappa, theta, xi, rho, v0,
                                          T, N_steps, N_paths)

# Check barrier condition
barrier_hit = np.any(S_paths < H, axis=1)  # Hit at any time?

# Payoff only if barrier NOT hit
payoffs = np.where(barrier_hit, 0, np.maximum(S_paths[:, -1] - K, 0))

# Price = discounted expected payoff
price = np.exp(-r*T) * np.mean(payoffs)
std_error = np.exp(-r*T) * np.std(payoffs) / np.sqrt(N_paths)

print(f"Barrier option price: ${price:.2f} ± ${1.96*std_error:.2f} (95% CI)")
# Output: Barrier option price: $142.35 ± $0.85 (95% CI)
```

**Compare to vanilla European call** (no barrier):
- Vanilla call price: USD 185.20
- Barrier option price: USD 142.35
- Knock-out discount: 23% (due to 6% barrier proximity)

---

**Step 6: Report Pricing Bounds (for Incomplete Markets)** (8:25-8:30 AM)

Since Heston is incomplete (volatility risk not fully hedgeable), pricing depends on choice of ℚ ∈ 𝒬.

**Sensitivity to volatility risk premium λ**:

The volatility risk premium λ affects the drift of variance under ℚ:
```
dv_t = κ(θ - v_t) dt + ξ√v_t dW_v^ℚ

becomes under ℙ (physical measure):
dv_t = [κ(θ - v_t) - λξ√v_t] dt + ξ√v_t dW_v^ℙ

Our calibration found κ, θ, ξ, ρ under ℚ.
But λ is NOT determined by calibration to vanilla options!
```

**Compute pricing bounds** (illustrative — the exact ℙ→ℚ translation depends on convention; below we perturb κ_ℚ around the calibrated value to span a plausible range of ℚ ∈ 𝒬):
```python
# Test different assumptions about the unhedgeable vol risk premium.
# Calibration gave us (κ_ℚ, θ_ℚ, ξ, ρ, v₀); other ℚ ∈ 𝒬 differ by a free
# parameter. We perturb κ_ℚ by ±Δκ to span the bounds.
delta_kappa = [-0.5, 0.0, +0.5]  # Conservative, Base, Aggressive

prices = []
for dk in delta_kappa:
    kappa_adj = max(kappa + dk, 0.05)  # keep mean-reversion positive
    theta_adj = theta                   # hold long-run variance fixed
    price = price_barrier_heston(S0, K, H, T, r, q, kappa_adj, theta_adj,
                                  xi, rho, v0, method='MC')
    prices.append(price)

print(f"Pricing bounds: [${min(prices):.2f}, ${max(prices):.2f}]")
# Output: Pricing bounds: [$136.80, $147.20]

print(f"Mid-price: ${np.mean(prices):.2f}")
print(f"Bid-offer spread (model risk): ${max(prices) - min(prices):.2f} (7.4%)")
```

**Final report to trading desk**:
```
Product: 2Y down-and-out barrier call, K=$6,000, H=$5,500
Model: Heston calibrated to SPX surface (illustrative snapshot, Oct 26, 2024)

Pricing (perturbing κ_ℚ by Δκ ∈ {-0.5, 0, +0.5} to span ℚ ∈ 𝒬):
    Base case (Δκ = 0): $142.35
    Conservative (Δκ = -0.5): $136.80
    Aggressive (Δκ = +0.5): $147.20
    
    Model price: $142.35
    Pricing bounds: [$136.80, $147.20]
    Model risk: ±7.4%
    
Suggested market quote:
    Bid: $138.50 (base - buffer)
    Ask: $146.00 (base + buffer)
    Mid: $142.25
    
Greeks (at base case):
    Delta: 0.58
    Gamma: 0.012
    Vega: 85.5 (sensitive to vol changes!)
    Theta: -12.3 per day
```

**💡 Key Insight**: Calibrating to liquid vanilla options pins down most model parameters, but in incomplete markets (like Heston), some degrees of freedom remain (volatility risk premium λ). This creates model risk, which manifests as pricing bounds rather than a unique price. Practitioners manage this by computing bounds and quoting wide bid-ask spreads for exotic derivatives.

---

### 🔬 Model Risk Deep Dive: How Model Choice Affects ℚ Selection

Let's see how different models lead to different EMMs ℚ and thus different prices for the same exotic derivative.

**Scenario**: Pricing a **1-year variance swap** on SPX

**Variance swap payoff**: (Realized variance - Strike variance) × Notional
- Pays the difference between realized variance and a fixed strike
- Popular for trading volatility directly (not just options on volatility)

**Market data** (illustrative snapshot, Oct 2024):
- S₀ = USD 5,850.50
- Current VIX: 18.5% (implied vol)
- Historical realized vol (1Y): 16.2%
- Risk-free rate: 4.85%

---

#### Model 1: Black-Scholes (Complete Market)

**Assumptions**:
- Constant volatility σ = 18.5% (from ATM implied vol)
- No jumps, no stochastic volatility

**EMM**: Unique ℚ_BS determined by no-arbitrage
```
dS_t = rS_t dt + σS_t dW_t^ℚ_BS
```

**Variance swap pricing**:
Under constant vol, realized variance is deterministic:
```
Fair strike = σ² = 0.185² = 0.0342 (variance units)
            = 18.5% (volatility units)
```

**Price** (per 1 vol point notional):
- Fair strike: **18.5%**
- Mark-to-market: If you bought at 18% and fair is 18.5%, P&L = 0.5 × USD 50,000 = USD 25,000 (assuming USD 50k per vol point)

**Issue with Black-Scholes**: 
- Assumes constant volatility → underprices convexity of variance
- Misses volatility smile/skew in SPX options
- Variance swap price from replicating portfolio of log strikes doesn't match this!

---

#### Model 2: Local Volatility (Complete Market)

**Assumptions**:
- Volatility is deterministic function σ_LV(S, t)
- Fit to entire implied vol surface (smile and term structure)

**Calibration**: 
Extract σ_LV(S, t) from market option prices via Dupire formula:
```
σ_LV²(K, T) = [∂C/∂T + (r-q)K ∂C/∂K] / [½K² ∂²C/∂K²]
```

**Typical local vol surface** (SPX):
| S/S₀ | 30d | 90d | 180d | 360d |
|------|-----|-----|------|------|
| 0.90 | 24% | 22% | 21% | 20% | (downside: high vol)
| 0.95 | 21% | 20% | 19% | 18.5% |
| 1.00 | 18.5% | 18.5% | 18.5% | 18.5% | (ATM: flat term structure)
| 1.05 | 16% | 17% | 17.5% | 18% |
| 1.10 | 14% | 15.5% | 16.5% | 17.5% | (upside: low vol)

**EMM**: Unique ℚ_LV determined by Dupire's formula
```
dS_t = rS_t dt + σ_LV(S_t, t)S_t dW_t^ℚ_LV
```

**Variance swap pricing**: Monte Carlo under ℚ_LV
```python
# Simulate local vol paths
S_paths = simulate_local_vol(S0, r, q, sigma_LV_surface, T=1, N_paths=50000)

# Compute realized variance for each path
realized_var = np.zeros(N_paths)
for i in range(N_paths):
    log_returns = np.diff(np.log(S_paths[i, :]))
    realized_var[i] = np.var(log_returns) * 252  # Annualize

# Fair strike = expected realized variance under ℚ_LV
fair_strike_LV = np.mean(realized_var)
fair_vol_LV = np.sqrt(fair_strike_LV)

print(f"Local vol fair strike: {fair_vol_LV:.2%}")
# Output: Local vol fair strike: 19.2%
```

**Price**: Fair strike = **19.2%**

**Why higher than Black-Scholes (18.5%)?**
- Local vol captures the **volatility skew** (higher vol when stock drops)
- Path-dependent: Realized variance accounts for likely downside moves with higher local vol
- Formula: Var swap strike ≈ ATM implied vol + (1/2) × skew × convexity ≈ 18.5% + 0.7% = 19.2%

**Issue with Local vol**:
- **Forward smile dynamics are wrong**: Model predicts "sticky-strike" (smile moves with spot), but reality is closer to "sticky-delta"
- **Underprices vol-of-vol**: Assumes vol is deterministic, but realized vol varies randomly

---

#### Model 3: Heston Stochastic Volatility (Incomplete Market)

**Assumptions**:
- Variance v_t follows CIR process:
  ```
  dS_t = rS_t dt + √v_t S_t dW_S^ℚ
  dv_t = κ(θ - v_t) dt + ξ√v_t dW_v^ℚ
  ⟨dW_S, dW_v⟩ = ρ dt
  ```
- Calibrated parameters (from Step 3): κ=2.35, θ=0.0385, ξ=0.62, ρ=-0.68, v₀=0.0342

**EMM**: **Multiple** ℚ ∈ 𝒬 depending on volatility risk premium λ
```
Under ℙ: dv_t = κ_ℙ(θ_ℙ - v_t) dt + ξ√v_t dW_v^ℙ
Under ℚ: dv_t = κ(θ - v_t) dt + ξ√v_t dW_v^ℚ

Relationship: κ_ℙθ_ℙ = κθ - λξ (risk premium λ is unobservable!)
```

**Variance swap pricing**: Heston admits closed-form solution!
```
Var swap fair strike = v₀ + (θ - v₀) × [1 - (1 - e^{-κT})/(κT)]

Plugging in parameters:
Fair strike = 0.0342 + (0.0385 - 0.0342) × [1 - (1 - e^{-2.35×1})/(2.35×1)]
            = 0.0342 + 0.0043 × [1 - 0.385]
            = 0.0342 + 0.0043 × 0.615
            = 0.0342 + 0.00264
            = 0.0368 (variance units)
            ≈ 19.2% (volatility units, sqrt of 0.0368)
```

**Price**: Fair strike ≈ **19.2%** (base case, λ = -4.5)

**But this depends on λ!** Let's compute pricing bounds:

| Volatility risk premium λ | Fair strike (vol) | Interpretation |
|---------------------------|-------------------|----------------|
| λ = -6.0 (conservative) | 18.7% | Low risk premium (vol risk less scary) |
| λ = -4.5 (base case) | 19.2% | Calibrated to market |
| λ = -3.0 (aggressive) | 19.7% | High risk premium (demand for vol protection) |

**Pricing bounds**: [**18.7%**, **19.7%**]

**Advantage of Heston**:
- **Realistic forward smile**: Stochastic vol creates proper term structure
- **Captures vol-of-vol**: Parameter ξ = 0.62 means vol itself is volatile
- **Mean-reversion**: Vol doesn't stay extreme forever (κ = 2.35)

**Disadvantage**:
- **Incomplete market**: λ not observable → pricing bounds, not unique price
- **Calibration complexity**: 5 parameters vs 1 (Black-Scholes)

---

#### Model Comparison Summary

| Model | Fair Strike | Completeness | EMM | Key Issue |
|-------|-------------|--------------|-----|-----------|
| **Black-Scholes** | 18.5% | Complete | Unique ℚ_BS | Ignores smile/skew, misses convexity |
| **Local Volatility** | 19.2% | Complete | Unique ℚ_LV | Fits vanillas perfectly, wrong forward dynamics |
| **Heston** | 18.7% - 19.7% | **Incomplete** | Multiple ℚ ∈ 𝒬 | Realistic dynamics, but pricing bounds |

**Pricing difference**: 18.5% (BS) vs 19.2% (LV) vs 18.7-19.7% (Heston)
- Range: **1.2 vol points** (about 6% of fair value)
- For a vega notional of USD 10k per vol point: **about USD 12,000 model risk**

**💡 Key Insight**: Model choice is not just academic—it has real P&L implications! For exotics that depend on path/smile dynamics (like variance swaps, barriers), model risk can be 5-10% of notional. Practitioners mitigate this by:
1. Using the most realistic model (stochastic vol for vol-sensitive products)
2. Computing pricing bounds from incomplete markets
3. Quoting wide bid-ask spreads to cover model risk
4. Hedging dynamically and managing residual risk

**⚠️ Model Risk Management**:
- **Diversify models**: Price with Black-Scholes, Local Vol, AND Heston → report range
- **Calibrate carefully**: Ensure all models fit liquid vanillas within tolerance
- **Stress test**: Bump parameters ±20% and observe price changes
- **Backtest**: Compare historical model predictions to realized outcomes
- **Reserve for model risk**: Set aside capital for model uncertainty (typically 5-15% of exotic P&L)

### 15.6.4: Common Misconceptions & Troubleshooting

**Step 35: Avoiding the Pitfalls**

Let's systematically address the most common mistakes practitioners make when applying risk-neutral pricing theory, complete with warnings, fixes, and real-world examples.

---

#### Pitfall #1: Confusing ℚ and ℙ (The Most Common Mistake!)

**❌ WRONG: Using ℚ for Forecasting**

Mistake: "Under the risk-neutral measure, SPX is expected to return 5% per year, so I'll invest expecting that return."

**Why this is dangerous**:
- ℚ is a pricing tool, not a forecast
- Real-world expected return (under ℙ) is higher due to equity risk premium
- You'll systematically underestimate returns and make poor investment decisions

**Example of the error**:
```python
# WRONG! Using risk-neutral drift for portfolio allocation
S0 = 5850
r = 0.05  # Risk-free rate
T = 1
E_S_wrong = S0 * np.exp(r * T)        # ≈ 5850 * 1.0513 ≈ 6,150 (using ℚ)

# Compare to historical equity returns
mu_historical = 0.10                   # 10% long-term SPX return
E_S_correct = S0 * np.exp(mu_historical * T)  # ≈ 5850 * 1.1052 ≈ 6,465 (using ℙ)

# Difference: ≈ 315 per share! Huge for portfolio sizing
```

**✓ RIGHT: Separate ℚ and ℙ Use Cases**
- **For derivative pricing**: Use ℚ (risk-neutral measure)
  - Example: Pricing options, calculating hedge ratios
- **For forecasting/risk management**: Use ℙ (physical measure)
  - Example: VaR calculations, portfolio optimization, performance forecasting

**Practical tip**: Label your code explicitly!
```python
# Good practice: Clear naming
mu_physical = 0.10  # Expected return under ℙ (for forecasting)
r_risk_neutral = 0.05  # Drift under ℚ (for pricing)

# Use the right one for each purpose
option_price = price_option(S0, K, T, sigma, r=r_risk_neutral)  # Pricing → ℚ
expected_return = forecast_return(S0, T, mu=mu_physical)  # Forecasting → ℙ
```

---

#### Pitfall #2: Thinking Volatility Changes Under ℚ

**❌ WRONG: Different Volatilities Under Different Measures**

Mistake: "Under the risk-neutral measure, volatility is different from the physical measure because we're changing probabilities."

**Why this is wrong**:
- Volatility σ is determined by **quadratic variation**: d[S, S]_t = σ²S²_t dt
- Quadratic variation is **pathwise** (doesn't depend on the probability measure)
- Only the **drift** changes: μ → r

**Mathematical proof** (intuitive):
```
Under ℙ: dS = μS dt + σS dW^ℙ
Under ℚ: dS = rS dt + σS dW^ℚ

where W^ℚ = W^ℙ + ∫₀ᵗ ((μ-r)/σ) ds (Girsanov)

Quadratic variation: [S, S]_t = ∫₀ᵗ σ²S²_s ds (same under both measures!)
```

**✓ RIGHT: Only Drift Changes**
- **What changes**: Drift coefficient (μ → r)
- **What stays same**: Volatility coefficient (σ = σ)
- **Why**: Girsanov theorem changes drift but preserves quadratic variation

**Practical example** (calibrating volatility):
```python
# Estimate volatility from historical data (under ℙ)
returns_hist = np.diff(np.log(S_historical))
sigma_historical = np.std(returns_hist) * np.sqrt(252)  # 18.5%

# Extract implied volatility from option prices (market's view under ℚ)
sigma_implied = implied_vol_from_option(C_market, S0, K, T, r)  # 18.5%

# They should be similar! (small differences due to risk premium in vol)
print(f"Historical vol: {sigma_historical:.2%}")
print(f"Implied vol: {sigma_implied:.2%}")
# Output: Historical vol: 18.5%, Implied vol: 18.5%

# If very different, investigate:
# → Market regime change?
# → Anticipating event (earnings, M&A)?
# → Vol risk premium?
```

---

#### Pitfall #3: Forgetting Market Incompleteness

**❌ WRONG: Assuming Unique Pricing Always**

Mistake: "I calibrated my Heston model to vanilla options, so the barrier option price is THE correct price."

**Why this is problematic**:
- Heston is **incomplete** (volatility risk is not fully hedgeable)
- Calibration pins down most parameters, but volatility risk premium λ remains free
- Result: Pricing **bounds**, not a unique price

**Example of model risk**:
```python
# Calibrate Heston to liquid SPX options
params = calibrate_heston(option_surface)  # κ, θ, ξ, ρ, v₀

# Price barrier option with different λ assumptions
lambda_low = -3.0
lambda_high = -6.0

price_low = price_barrier_heston(S0, K, H, T, r, q, params, lambda=lambda_low)
price_high = price_barrier_heston(S0, K, H, T, r, q, params, lambda=lambda_high)

print(f"Pricing bounds: [${price_low:.2f}, ${price_high:.2f}]")
# Output: Pricing bounds: [$136.80, $147.20]
# Range: $10.40 (7.6% model risk!)
```

**✓ RIGHT: Acknowledge Incomplete Markets**
- **Check completeness**: # assets vs # risk sources
- **Compute pricing bounds**: Test multiple ℚ ∈ 𝒬
- **Quote wide spreads**: Reflect model uncertainty
- **Hedge residual risk**: Manage unhedgeable exposures

**Completeness diagnostic**:
```python
def check_completeness(model_name):
    completeness = {
        'Black-Scholes': ('Complete', 'Unique ℚ'),
        'Local Vol': ('Complete', 'Unique ℚ'),
        'Heston': ('Incomplete', 'Multiple ℚ (λ unobservable)'),
        'Merton Jump': ('Incomplete', 'Multiple ℚ (jump intensity unhedgeable)'),
        'SABR': ('Incomplete', 'Multiple ℚ (vol-of-vol risk)')
    }
    
    status, note = completeness.get(model_name, ('Unknown', 'Check literature'))
    print(f"{model_name}: {status} → {note}")
    
    if status == 'Incomplete':
        print("⚠️  Compute pricing bounds, not unique price!")

check_completeness('Heston')
# Output: Heston: Incomplete → Multiple ℚ (λ unobservable)
#         ⚠️ Compute pricing bounds, not unique price!
```

---

#### Pitfall #4: Ignoring Transaction Costs

**❌ WRONG: Claiming Arbitrage Without Cost Analysis**

Mistake: "I found a USD 0.05 put-call parity violation—let's arbitrage it!"

**Why this often fails**:
- **Bid-ask spreads**: USD 0.05-0.20 for SPX options
- **Exchange fees**: ~USD 0.50 per contract round-trip
- **Financing spread**: Borrow rate ≠ lend rate (10-50 bps)
- **Market impact**: Large trades move prices
- **Dividend uncertainty**: Announced vs actual ex-div dates

**Example failure**:
```python
# Apparent arbitrage
C_bid, C_ask = 70.20, 70.90
P_bid, P_ask = 62.80, 63.50
S = 5850.50
K = 5850
r = 0.0475
T = 30/365

# Theoretical parity (with dividends q)
q = 0.021
parity_theoretical = S * np.exp(-q*T) - K * np.exp(-r*T)  # ≈ $13.21

# Market parity (using mid-prices)
C_mid = (C_bid + C_ask) / 2  # 70.55
P_mid = (P_bid + P_ask) / 2  # 63.15
parity_market = C_mid - P_mid  # $7.40

# Apparent mid-price violation
violation = abs(parity_theoretical - parity_market)  # ≈ $5.81

# Bid-ask round-trip on call+put (already eaten when buying ask / selling bid):
options_spread_loss = ((C_ask - C_bid) + (P_ask - P_bid)) / 2  # ≈ $0.70
realizable_edge = violation - options_spread_loss              # ≈ $5.11

# Additional transaction costs (matches §15.1.4 worked example):
cost_stock_execution = 0.0001 * S            # ≈ $0.59  (1 bp on SPX)
cost_options_commission = 2 * 0.15           # ≈ $0.30  (2 contracts × $0.15)
cost_financing = 0.001 * K * np.exp(-r*T)    # ≈ $5.83  (period borrow/lend
                                              #          spread × strike PV)
cost_div_uncertainty = 2.00                  # ≈ $2.00  (SPX dividend timing)

total_costs = (cost_stock_execution + cost_options_commission
               + cost_financing + cost_div_uncertainty)  # ≈ $8.72

print(f"Apparent mispricing: ${violation:.2f}")
print(f"Total transaction costs: ${total_costs:.2f}")
print(f"Net P&L: ${realizable_edge - total_costs:+.2f}")
# Output: Apparent mispricing: $5.81
#         Total transaction costs: $8.72
#         Net P&L: -$3.61 (loss — not actionable, matches §15.1.4 conclusion)
```

**✓ RIGHT: Always Subtract Realistic Costs**
- **Get actual bid-ask spreads**: Don't use mid-prices for arb analysis
- **Include all fees**: Exchange, clearing, financing, custody
- **Account for market impact**: Especially for large size
- **Check execution risk**: Can you actually trade at quoted prices?

**Decision rule**:
```
If apparent_mispricing > 3 × max(bid_ask_spreads) + fixed_costs:
    Flag for deeper investigation
Else:
    Likely quasi-arbitrage (persists due to frictions)
```

---

#### Pitfall #5: Using Stale or Illiquid Data

**❌ WRONG: Calibrating to Yesterday's Prices**

Mistake: "I calibrated my model this morning, so I can use it all day without recalibrating."

**Why this fails**:
- **Vol regimes change**: Market vol can shift 5-10% intraday (especially around news)
- **Spot moves**: A 2% spot move changes implied vol surface (skew effects)
- **Time decay**: Options lose value every second (theta decay)
- **Liquidity**: Some strikes/maturities are stale (last trade was hours/days ago)

**Example of staleness impact**:
```python
# Morning calibration (9:30 AM)
params_morning = calibrate_model(option_data_930am)
price_morning = price_exotic(params_morning)  # $142.35

# Afternoon (2:00 PM): Spot moved, vol changed
S_new = S0 * 1.015  # +1.5% move
VIX_new = VIX_old * 1.08  # +8% vol increase

# Using stale parameters → WRONG
price_stale = price_exotic(params_morning, S=S_new)  # $145.20 (outdated!)

# Recalibrating → RIGHT
params_afternoon = calibrate_model(option_data_2pm)
price_fresh = price_exotic(params_afternoon, S=S_new)  # $148.50

# Difference: $3.30 (2.3% pricing error!)
print(f"Stale model error: ${price_fresh - price_stale:.2f}")
```

**✓ RIGHT: Timely Calibration & Data Quality**
- **Recalibrate frequently**: At least twice daily (open/close), or on significant moves (>1% spot, >5% VIX)
- **Filter illiquid options**: Exclude if open_interest < 100 or last_trade > 1 hour ago
- **Use recent data**: Trade timestamp should be within last 15 minutes
- **Monitor staleness**: Track calibration timestamp, alert if > 2 hours old

**Data quality checks**:
```python
def filter_calibration_data(options_df):
    now = pd.Timestamp.now()
    
    # Filter 1: Liquidity
    liquid = options_df[
        (options_df['open_interest'] >= 100) &
        (options_df['bid_ask_spread'] < 0.05 * options_df['mid_price'])
    ]
    
    # Filter 2: Freshness
    fresh = liquid[
        (now - liquid['last_trade_time']).dt.total_seconds() < 900  # 15 min
    ]
    
    # Filter 3: Moneyness (exclude deep OTM/ITM)
    reasonable = fresh[
        (fresh['strike'] / fresh['spot'] > 0.85) &
        (fresh['strike'] / fresh['spot'] < 1.15)
    ]
    
    print(f"Original: {len(options_df)} options")
    print(f"After filtering: {len(reasonable)} options")
    
    return reasonable
```

---

#### Pitfall #6: Assuming Continuous Hedging

**❌ WRONG: "My Delta Hedge Will Replicate Perfectly"**

Mistake: "I'll delta-hedge my short option position, so I'm fully hedged and have no risk."

**Why this is overly optimistic**:
- **Discrete rehedging**: Real hedging is discrete (hourly/daily), not continuous
- **Gamma risk**: Between rehedges, P&L accumulates proportional to γ × (ΔS)²
- **Transaction costs**: Each rehedge costs bid-ask spread + fees
- **Slippage**: Large hedges move the market

**Rehedging error example**:
```python
# Short 1,000 ATM call contracts; each contract = 100 shares (standard).
# So total = 100,000 share-equivalents short. (S=$100, K=$100, T=30d, σ=30%)
delta_initial = 0.52     # Delta per share
gamma = 0.015            # Gamma per share, per $ of stock
n_contracts = -1000      # Short 1000 contracts
shares_per_contract = 100
shares_short = n_contracts * shares_per_contract   # -100,000 share-equiv

# Day 1: Delta-hedge by buying delta × |shares_short| stock
hedge_shares = -shares_short * delta_initial       # Buy 52,000 shares

# Day 2: Stock moves up $2 (S=100 → 102), delta moves to 0.58
S, S_new = 100, 102
delta_new = 0.58

# Rehedging need: increase stock holding by Δdelta × |shares_short|
rehedge_needed = -shares_short * (delta_new - delta_initial)  # Buy 6,000 more

# P&L from gamma risk (loss for short option position):
#   ΔP&L = ½ · Γ_total · (ΔS)²  where Γ_total = shares_short × gamma
gamma_pnl = 0.5 * shares_short * gamma * (S_new - S)**2
print(f"Gamma P&L: ${gamma_pnl:,.2f}")
# Output: Gamma P&L: $-3,000 (loss for short — ouch)

# Transaction costs for rehedge
cost_rehedge = abs(rehedge_needed) * 0.01           # $0.01 bid-ask per share
print(f"Rehedge cost: ${cost_rehedge:,.2f}")
# Output: Rehedge cost: $60
```

**✓ RIGHT: Account for Discrete Hedging Costs**
- **Estimate rehedging frequency**: Daily? Hourly? On |ΔS| > threshold?
- **Budget for gamma risk**: Higher for short-dated, ATM options
- **Include transaction costs**: Bid-ask × shares traded × rehedge frequency
- **Use vega hedging**: For vol-sensitive positions, hedge vega with other options

**Rehedging strategy**:
```python
def optimal_rehedging_policy(position, vol, days_to_expiry):
    """Determine rehedging frequency and threshold."""
    
    # More frequent rehedging for:
    # 1. Short-dated options (high gamma)
    # 2. High volatility (larger moves)
    # 3. Large positions (more gamma risk)
    
    if days_to_expiry < 7:
        frequency = 'Hourly'
        threshold_pct = 0.5  # Rehedge on 0.5% spot move
    elif days_to_expiry < 30:
        frequency = 'Twice daily'
        threshold_pct = 1.0
    else:
        frequency = 'Daily'
        threshold_pct = 1.5
    
    # Estimate cost
    daily_vol = vol / np.sqrt(252)
    expected_rehedges_per_day = (daily_vol / (threshold_pct/100))
    
    print(f"Rehedging policy: {frequency} or on {threshold_pct}% move")
    print(f"Expected rehedges: {expected_rehedges_per_day:.1f} per day")
    print(f"Budget: {expected_rehedges_per_day * transaction_cost} per day")
```

---

#### Pitfall #7: Calibrating to the Wrong Options

**❌ WRONG: Including All Available Options in Calibration**

Mistake: "More data is better—I'll calibrate to all 500 listed SPX options!"

**Why this is bad**:
- **Illiquid options**: Deep OTM/ITM options have wide spreads, stale prices
- **Noise**: Including noisy data degrades calibration quality
- **Overfitting**: Too many options → model overfits to noise, not signal
- **Non-representative**: Far strikes may not reflect liquid market prices

**Bad calibration example**:
```python
# Bad: Include all strikes
all_strikes = np.arange(5000, 6700, 25)  # 68 strikes!
# Many of these are illiquid (OI < 10, spread > 10%)

# Calibrate (overfits to illiquid options)
params_bad = calibrate_heston(option_data, strikes=all_strikes)

# Calibration looks good on RMSE...
rmse_bad = 0.35  # Low!

# ...but fails on liquid options
liquid_strikes = [5700, 5800, 5850, 5900, 6000]
rmse_liquid_bad = 2.50  # High! (model ignores liquid market)
```

**✓ RIGHT: Select Representative Liquid Options**
- **Moneyness range**: 0.85 ≤ K/S ≤ 1.15 (±15% moneyness)
- **Liquidity filters**: open_interest ≥ 100, bid-ask < 5% of mid
- **Maturity coverage**: Include multiple maturities (30d, 60d, 90d, 180d)
- **Weight by liquidity**: Higher weight for more liquid options

**Good calibration practice**:
```python
def select_calibration_universe(option_data, S0):
    """Select representative liquid options for calibration."""
    
    # Filter by moneyness
    moneyness = option_data['strike'] / S0
    in_range = option_data[(moneyness >= 0.85) & (moneyness <= 1.15)]
    
    # Filter by liquidity
    liquid = in_range[
        (in_range['open_interest'] >= 100) &
        (in_range['bid_ask_spread'] / in_range['mid_price'] < 0.05)
    ]
    
    # Select key maturities (30d, 60d, 90d, 180d)
    maturities = [30, 60, 90, 180]
    selected = pd.DataFrame()
    
    for mat in maturities:
        # Find options close to target maturity (±7 days tolerance)
        mat_options = liquid[abs(liquid['days_to_expiry'] - mat) < 7]
        
        # Select ~10 strikes around ATM for this maturity
        strikes_sorted = mat_options.nsmallest(10, key=lambda x: abs(x['strike'] - S0))
        selected = pd.concat([selected, strikes_sorted])
    
    print(f"Selected {len(selected)} options from {len(option_data)} available")
    
    return selected

# Result: 30-40 high-quality options for calibration
# → Better fit to liquid market, less overfitting
```

---

#### Pitfall #8: Misinterpreting "Risk-Neutral"

**❌ WRONG: "Investors Are Risk-Neutral"**

Mistake: "The risk-neutral measure means investors don't care about risk."

**Why this misunderstands the concept**:
- **ℚ is a mathematical tool**, not a description of investor behavior
- **Investors ARE risk-averse** (that's why stocks have higher expected returns than bonds!)
- **Risk-neutral pricing eliminates preferences**, not risk itself

**Correct interpretation**:
```
Risk-Neutral Measure ℚ:
    → Math tool for pricing derivatives
    → "As if" investors were risk-neutral
    → Doesn't mean actual investors are risk-neutral
    → Derived from no-arbitrage, not from investor preferences

Physical Measure ℙ:
    → Describes actual investor behavior
    → Incorporates risk aversion (equity risk premium)
    → Used for forecasting, not pricing

Connection: dℚ/dℙ = B_T·M  (so M = (1/B_T)·dℚ/dℙ)
    → M captures risk aversion + discounting
    → High M in bad states (value protection)
    → Low M in good states
```

**✓ RIGHT: Risk-Neutral ≠ Risk-Free**
- **ℚ removes preferences**: Makes pricing objective, not subjective
- **Risk still exists**: Stock can still go up/down randomly
- **Risk premium is in ℙ, not ℚ**: μ_ℙ = r + risk_premium, μ_ℚ = r

---

### 🎯 Troubleshooting Decision Tree

When something goes wrong, use this flowchart:

```
My pricing looks wrong. What should I check?

├─→ Prices violate arbitrage bounds?
│   ├─→ Check butterfly spreads (convexity)
│   ├─→ Check calendar spreads (monotonicity)
│   └─→ Check put-call parity (consistency)
│
├─→ Model won't calibrate?
│   ├─→ Check initial guess (try multiple starting points)
│   ├─→ Check parameter bounds (are they too tight?)
│   ├─→ Check data quality (filter illiquid options)
│   └─→ Check constraints (Feller condition for Heston?)
│
├─→ Prices jump day-to-day?
│   ├─→ Check spot move (>2%? Expected)
│   ├─→ Check vol change (VIX moved >10%? Expected)
│   ├─→ Check calibration data (same options used?)
│   └─→ Check parameter stability (20% daily change? Red flag)
│
├─→ Greeks look wrong?
│   ├─→ Check numerical differentiation (bump size too large?)
│   ├─→ Check convergence (enough time steps/paths?)
│   ├─→ Check formula (using analytical Greeks?)
│   └─→ Check units (per share vs per contract?)
│
└─→ Model prices differ significantly?
    ├─→ Expected for exotics in incomplete markets
    ├─→ Compute pricing bounds (test multiple ℚ)
    ├─→ Compare to market consensus (Bloomberg BVAL, other dealers)
    └─→ Reserve for model risk (5-15% of P&L)
```

---

### 📋 Pre-Flight Checklist: Before Pricing Any Derivative

**Data Quality** ✓
- [ ] Option prices are recent (< 30 min old)
- [ ] Filtered for liquidity (OI ≥ 100, spread < 5%)
- [ ] Spot, rates, dividends are up-to-date
- [ ] No obvious data errors (negative prices, etc.)

**Model Selection** ✓
- [ ] Chosen appropriate model for derivative type
- [ ] Understand completeness (complete → unique ℚ, incomplete → bounds)
- [ ] Know model limitations (e.g., BS ignores smile)
- [ ] Calibration universe is representative

**Calibration** ✓
- [ ] Model converged (optimizer successful)
- [ ] Calibration error acceptable (RMSE < 1% of ATM option)
- [ ] Parameters are economically reasonable (check ranges)
- [ ] Parameters are stable vs yesterday (< 20% change)

**Validation** ✓
- [ ] No arbitrage violations (butterflies, calendars positive)
- [ ] Martingale property holds (Monte Carlo check)
- [ ] Greeks are continuous and monotonic
- [ ] Numerical methods converged (binomial/MC/PDE)

**Risk Management** ✓
- [ ] Computed pricing bounds for incomplete markets
- [ ] Estimated hedge costs (discrete rehedging, transaction costs)
- [ ] Stress tested (spot ±20%, vol ±50%)
- [ ] Reserved for model risk (5-15% of notional)

**💡 Final Thought**: Most pricing errors come from rushed analysis, stale data, or forgetting that theory assumes perfect markets. Always account for real-world frictions, incompleteness, and model risk. When in doubt, compute pricing bounds and quote wide spreads—it's better to lose a trade than to misprice systematically!

---

## Summary

**🎯 The Journey We've Taken**

In this chapter, we've built the theoretical foundation for all derivative pricing. We started with simple examples (like a farmers market) and built up to the sophisticated mathematical framework that powers Wall Street.

**Key Takeaways**:

1. **No-arbitrage ⟺ EMM exists** (First FTAP): This is THE foundational result
2. **Completeness ⟺ EMM unique** (Second FTAP): This determines pricing uniqueness  
3. **Risk-neutral vs SDF**: Two equivalent perspectives, know when to use each
4. **Incomplete markets**: Price ranges, super-replication, practical relevance

**The Big Picture**:
- **FTAP provides the theoretical foundation** for all pricing methods
- **Risk-neutral pricing** eliminates risk preferences from derivative valuation
- **Market completeness** determines whether pricing is unique
- **Real markets** require adaptations for frictions and incompleteness

**What's Next**:
- **Chapter 16**: Feynman-Kac theorem (PDE-expectation link via risk-neutral pricing)
- **Chapter 17**: Finite difference + advanced Monte Carlo (pricing PDEs and MC in practice)
- **Chapters 19–20**: Jump processes and jump-diffusion models (incompleteness, jump risk)
- **Chapter 21**: Stochastic volatility (incomplete markets, pricing bounds)
- **Chapters 22–23**: Vol surface engineering + calibration playbooks (choosing a model/ℚ consistent with market data)

**💡 Final Thought**: The concepts in this chapter are the backbone of modern quantitative finance. Every time you price a derivative, you're implicitly using these fundamental theorems. Understanding them deeply will make you a better quant, whether you're building models, managing risk, or developing trading strategies.

**🎯 Remember**: The FTAP is like the "constitution" of derivative pricing—it tells us the fundamental rules that all pricing methods must follow. Master these concepts, and you'll have a solid foundation for everything that follows.

---

<a id="quick-reference-card-chapter-15-risk-neutral-pricing-fundamental-theorems"></a>

## 📋 Quick Reference Card — Chapter 15: Risk-Neutral Pricing & Fundamental Theorems

### 🎯 Five Must-Knows

1. **First Fundamental Theorem of Asset Pricing (FTAP)**: No arbitrage ⇔ existence of equivalent (local) martingale measure $\mathbb{Q}$  
   Market admits no free lunch iff discounted prices are $\mathbb{Q}$-(local) martingales → See [§15.2](#section-152-first-fundamental-theorem)

2. **Second Fundamental Theorem**: Market complete ⇔ unique risk-neutral measure $\mathbb{Q}$  
   Can replicate any payoff iff only one EMM; incomplete markets have multiple $\mathbb{Q}$ → See [§15.3](#section-153-second-fundamental-theorem)

3. **Risk-Neutral Pricing Formula**: $V_0 = e^{-rT} \mathbb{E}^{\mathbb{Q}}[\text{Payoff}(S_T)]$  
   Price as discounted expectation under $\mathbb{Q}$ (not real-world $\mathbb{P}$) → See [§15.1](#section-151-risk-neutral-pricing)

4. **Self-Financing Condition**: $dV_t = \Delta_t dS_t + (V_t - \Delta_t S_t) r dt$ (no cash injected/withdrawn)  
   Portfolio grows from trading gains and interest only → See [§15.4](#section-154-replication)

5. **Completeness in Black-Scholes**: One stock + one bond ⇒ complete market  
   Any European payoff replicable with dynamic trading strategy → See [§15.3](#section-153-second-fundamental-theorem)

---

### ⚠️ Three Common Pitfalls

1. **Using real-world probability for pricing**: Must use risk-neutral $\mathbb{Q}$, not $\mathbb{P}$  
   → **Fix**: Change measure via Girsanov; stock drifts at $r$ under $\mathbb{Q}$

2. **Assuming all markets are complete**: Many markets incomplete (can't replicate all payoffs)  
   → **Fix**: Check if payoff is attainable; incomplete ⇒ multiple prices (bid-ask spread)

3. **Forgetting self-financing**: Replication must be self-financing (no external cash)  
   → **Fix**: Verify $dV = \Delta dS + (V - \Delta S) r dt$ holds throughout

---

### 💡 Three Interview Questions

1. **State the First Fundamental Theorem of Asset Pricing.**  
   **Answer**: No arbitrage (NFLVR) is equivalent to existence of an equivalent (local) martingale measure $\mathbb{Q}$ under which discounted traded prices are (local) martingales. Economically: consistent pricing requires a risk-neutral measure.

2. **What does market completeness mean and why does it matter?**  
   **Answer**: Complete market means every contingent claim can be replicated by dynamic trading. Equivalent to uniqueness of risk-neutral measure $\mathbb{Q}$. Matters because incomplete markets have bid-ask spreads (multiple "fair" prices).

3. **Explain why we price using $\mathbb{Q}$ instead of real-world $\mathbb{P}$.**  
   **Answer**: Replication argument eliminates dependence on real-world drift $\mu$. Hedged portfolio grows at $r$, implying pricing under measure where stock drifts at $r$ (the risk-neutral $\mathbb{Q}$). No arbitrage forces this.

---

### ✓ Two Production Checks

1. **Martingale Property**: Under $\mathbb{Q}$, verify $e^{-rt}S_t$ is a martingale  
   Check: $\mathbb{E}^{\mathbb{Q}}[e^{-rT}S_T | \mathcal{F}_t] = e^{-rt}S_t$

2. **No-Arbitrage Bounds**: European call price must satisfy $\max(S - Ke^{-rT}, 0) \leq C \leq S$  
   Violations indicate arbitrage or model error

---

### 🔗 Related Chapters

- [Ch 14: Girsanov Theorem](ch14_change_of_measure_girsanov.md) — Constructs risk-neutral measure via measure change
- [Ch 11: Black-Scholes](ch11_black_scholes_model_via_replication.md) — Applies risk-neutral pricing to European options
- [Ch 13: American Options](ch13_american_options_early_exercise.md) — Extends to optimal stopping in complete markets

---

**Print-Friendly**: This card designed for single-page printing or mobile reference.

---

## References

- Duffie — *Dynamic Asset Pricing Theory*: martingale measures and pricing under no-arbitrage; links between economic and probabilistic formulations.
- Tankov — *Financial Modelling with Jump Processes*: FTAP statements in semimartingale/jump settings; completeness vs uniqueness (and the need for technical care in continuous time).
- Klebaner — *Introduction to Stochastic Calculus with Applications*: change of numeraire intuition, arbitrage-free pricing via EMM, and practical measure-change setups.
- *Interest Rate Modeling* (MCP library) — change-of-numeraire toolkit and technical subtleties (martingale vs local/sigma-martingale language, and why continuous-time “no arbitrage” needs careful definitions).
- *Monte Carlo Methods in Financial Engineering* (MCP library) — completeness intuition (risk sources vs tradeable assets), and the practical meaning of incomplete-market pricing ranges.

## Exercises

### 🎯 Exercise Structure
These exercises build from concrete arbitrage detection through fundamental theorems to incomplete markets and practitioner validation—mirroring the chapter's structure (§15.1→§15.6).

---

## Section 15.1: Arbitrage Detection & No-Arbitrage Conditions

### Exercise 15.1: Law of One Price with Two ETFs (Illustrative)
Two ETFs tracking the S&P 500 with identical holdings and expense ratios trade at (illustrative numbers; not live quotes):
- **SPY** (SPDR S&P 500): USD 485.20
- **IVV** (iShares Core S&P 500): USD 485.85

**a)** Explain why this violates the Law of One Price (§15.1.1). Calculate the risk-free profit per 100 shares if you could execute simultaneously.  
**b)** Which arbitrage definition applies: strong  or weak ?  
**c)** Transaction costs are USD 0.02/share. Is the arbitrage exploitable? What minimum price difference (in cents) would be needed?  
**d)** If the spread persists, what market frictions might explain it? (liquidity, different exchanges, tracking error)

**💡 Target:** Profit before costs = USD 65.00; after costs = USD 61.00; exploitable if spread > USD 0.04

---

### Exercise 15.2: SPX Put-Call Parity—Chapter Example (§15.1.4)
Using the example data from the chapter (illustrative snapshot; numbers made up, K = 5,850 ATM):
- **Spot**: S = 5,850.50
- **Call bid/ask**: 70.20 / 70.90
- **Put bid/ask**: 62.80 / 63.50
- **Risk-free rate**: r = 4.75%, **Dividend yield**: q = 2.1%
- **Time to expiry**: T = 30 days = 0.0822 years

**a)** Compute the theoretical put-call parity: C − P = S e^{-qT} − K e^{-rT}  
**b)** Using mid-prices, calculate the market parity and the apparent USD 5.81 violation mentioned in §15.1.4  
**c)** Construct the 4-leg arbitrage portfolio (buy call at ask, sell put at bid, short stock, lend). Calculate initial cash flow.  
**d)** Itemize transaction costs: bid-ask spreads ($0.60 total), stock execution ($0.59), financing spread ($5.84), dividend uncertainty ($2.00). Is the arbitrage actionable?  
**e)** What violation size (as % of strike) would make this worth trading for a desk with 5 bps total costs?

**💡 Target:** Theoretical parity ≈ USD 13.21; market = USD 7.40; mid violation ≈ USD 5.81; realizable edge after bid-ask ≈ USD 5.11; additional costs ≈ USD 8.72 → **not actionable** (net ≈ −USD 3.61)

---

### Exercise 15.3: Spot-Forward Basis and Cash-and-Carry
S&P 500 futures data from §15.1.4 (illustrative snapshot; numbers made up):
- **SPX spot**: 5,850.50
- **Dec 2024 futures** (62 days): 5,859.25
- **Mar 2025 futures** (152 days): 5,883.00
- **Rates**: r = 4.75%, q = 2.1%

**a)** Calculate theoretical December futures price F = S₀ e^{(r-q)T}. Compare to market (5,859.25). What is the basis?  
**b)** Repeat for March futures. Why is the basis larger in absolute terms?  
**c)** Explain the **cash-and-carry arbitrage**: buy SPX basket, sell futures, collect dividends. Estimate costs (buying 500 stocks, rebalancing, dividend timing).  
**d)** Why does the negative basis persist? (convenience yield, funding spreads, supply/demand)

**💡 Target:** Dec theoretical ≈ 5,876.80, basis ≈ -$17.55; Mar ≈ 5,915.30, basis ≈ -$32.30

---

### Exercise 15.4: NUPBR and Doubling Strategies (§15.1.3)
Consider a continuous-time model where you can bet on fair coin flips (50/50) at any time.

**a)** Describe the "doubling strategy": Bet USD 1, if lose bet USD 2, if lose bet USD 4, etc. until you win.  
**b)** Show this has bounded downside (you stop at some max loss) but unbounded upside (could win arbitrarily large if lucky). Why does this violate NUPBR but not simple NA?  
**c)** State the NFLVR condition from §15.1.3 and explain how it rules out sequences of "almost arbitrages."  
**d)** Why is NFLVR (not just NA) needed for the continuous-time FTAP (Delbaen-Schachermayer)?

---

## Section 15.2: Discrete-Time Pricing—Arrow-Debreu, SDF, Linear Operator

### Exercise 15.5: Complete 3-State Market—Arrow-Debreu Pricing (§15.2.1)
States: Recession (R), Normal (N), Boom (B). Three traded assets make the market complete (using the chapter's §15.2.1 setup):
- **Bond**: pays 1.05 in all states, costs 1.00
- **Stock**: pays (90, 110, 140) in (R, N, B), costs 100
- **Call (K=110)**: pays (0, 0, 30), costs 8.00

**a)** Set up three equations φ_R·payoff_R + φ_N·payoff_N + φ_B·payoff_B = price for each asset.  
**b)** Solve the 3×3 system for state prices (φ_R, φ_N, φ_B).  
**c)** Verify all φ > 0 (no-arbitrage condition) and that they price all three assets correctly.  
**d)** Use state prices to price a **put with K=110**: payoff = (20, 0, 0). Check put-call parity.  
**e)** Price a **digital** that pays USD 10 in Boom only. Verify linear pricing Π(X+Y) = Π(X) + Π(Y).

**💡 Target:** φ_R ≈ 0.638, φ_N ≈ 0.048, φ_B ≈ 0.267; Put ≈ $12.75; Digital =$2.67

---

### Exercise 15.6: SDF, Risk-Neutral Measure, and Equivalence (§15.2.3-15.2.4)
Use state prices from Exercise 15.5. Physical probabilities: ℙ(R) = 0.25, ℙ(N) = 0.35, ℙ(B) = 0.40.

**a)** Compute the Stochastic Discount Factor: M(ω) = φ(ω) / ℙ(ω) for each state.  
**b)** Explain why M(R) > M(B) economically (marginal utility interpretation from §15.2.3).  
**c)** Derive risk-neutral probabilities: ℚ(ω) ∝ φ(ω). Normalize so ∑ℚ(ω) = 1. Verify ℚ ~ ℙ (equivalence).  
**d)** Price the call (0, 0, 30) two ways: (i) V₀ = ∑φᵢXᵢ, (ii) V₀ = e^{-rT}∑ℚᵢXᵢ. Confirm they match.  
**e)** Show the SDF pricing formula: V₀ = 𝔼^ℙ[M·X_T] = (0.25)(M_R)(0) + (0.35)(M_N)(0) + (0.40)(M_B)(30).

**💡 Target:** M_R ≈ 2.55, M_N ≈ 0.14, M_B ≈ 0.67; ℚ ≈ (0.670, 0.050, 0.280); Call = USD 8.00 both ways

---

### Exercise 15.7: Linear Pricing Operator Properties (§15.2.2)
Using state prices φ from Exercise 15.5, define Π(X) = φ_R X_R + φ_N X_N + φ_B X_B.

**a)** **Linearity**: Take X=(10, 5, 15) and Y=(5, 10, 5). Compute Π(X), Π(Y), and Π(X+Y). Verify Π(X+Y) = Π(X) + Π(Y).  
**b)** **Homogeneity**: Verify Π(2X) = 2Π(X).  
**c)** **Positivity**: For Z=(0, 0, 10), show Π(Z) > 0 since Z≥0 and Z≠0.  
**d)** **Law of One Price**: If two derivatives have identical payoffs X=Y, show Π(X)=Π(Y). What happens if Π(X)≠Π(Y)?  
**e)** **Monotonicity**: If X ≥ Y componentwise, prove Π(X) ≥ Π(Y).

**💡 Target:** Π(X) ≈ 10.62, Π(Y) ≈ 5.00, Π(X+Y) ≈ 15.62; Π(Z) = 2.67 > 0

---

### Exercise 15.8: Binomial CRR Model—Complete Market Pricing (§15.1.2)
One-period CRR model from the chapter:
- **S₀ = 100**, **u = 1.20** (up factor), **d = 0.90** (down factor)
- **Risk-free rate**: r = 5% (continuous), **Δt = 1** year

**a)** Verify no-arbitrage condition: d < e^r < u, i.e., 0.90 < 1.0513 < 1.20 ✓  
**b)** Solve for risk-neutral probability: ℚ(up) = (e^r − d)/(u − d). Compute ℚ(up) and ℚ(down).  
**c)** Price a **European call K=105**: payoffs (15, 0) in (up, down). Use V₀ = e^{-r}[ℚ(up)·15 + ℚ(down)·0].  
**d)** Price a **digital** paying $100 if up. Construct replicating portfolio: Δ shares +$B in bond.  
**e)** Verify 𝔼^ℚ[S₁] = S₀ e^r (martingale property under ℚ).  
**f)** Explain why this market is complete: any derivative on S₁ can be replicated by (Δ, B).

**💡 Target:** ℚ(up) ≈ 0.506, ℚ(down) ≈ 0.494; Call ≈ $7.23; Digital portfolio: Δ=3.33, B=−$287

---

## Section 15.3: Fundamental Theorems of Asset Pricing

### Exercise 15.9: Geometric Intuition—Separation and State Prices (§15.3.1)
Two-state market: Bond pays (1.05, 1.05), Stock pays (90, 120), both at t=1.

**a)** In the payoff plane (x=Recession, y=Boom), plot:
   - Positive orthant ℝ²₊ (x≥0, y≥0, shaded)
   - Zero-cost attainable set 𝒜 (line through origin: what combos of bond/stock cost V₀=0?)
   - Where do they intersect? (only at origin if NA holds)

**b)** Draw the separating hyperplane φ₁x + φ₂y = 0 that separates 𝒜 and ℝ²₊. This line has positive normal vector (φ₁, φ₂).  
**c)** Find (φ₁, φ₂) explicitly: use bond equation 1.05φ₁ + 1.05φ₂ = 1.00 and stock equation 90φ₁ + 120φ₂ = 100.  
**d)** Show these φ are positive and induce ℚ via ℚ(ω) = φ(ω)/∑φⱼ. Verify ℚ is a probability measure.  
**e)** **Extension**: Add a third state (Normal, payoffs 100). Now payoff space is 3D. Sketch why you need 3 assets for completeness.

**💡 Target:** φ₁ ≈ 0.476, φ₂ ≈ 0.476 (symmetric); ℚ ≈ (0.5, 0.5)

---

### Exercise 15.10: Completeness via Volatility Matrix Rank (§15.3.2)
Two-asset continuous model driven by two Brownian motions W¹, W²:
- **Asset 1**: dS¹ = μ₁S¹dt + σ₁₁S¹dW¹ + σ₁₂S¹dW²
- **Asset 2**: dS² = μ₂S²dt + σ₂₁S²dW¹ + σ₂₂S²dW²

Volatility matrix: Σ = [[σ₁₁, σ₁₂], [σ₂₁, σ₂₂]]

**a)** State the completeness criterion: market is complete ⟺ rank(Σ) = # of Brownian motions = 2.  
**b)** **Example 1**: EUR/USD (σ=8%) and GBP/USD (σ=7%) with correlation ρ=0.85.  
    - Write Σ = [[0.08, 0], [0.07×0.85, 0.07×√(1−0.85²)]]. Compute det(Σ). Is it complete?  
    - Can you perfectly hedge a EUR/GBP cross-rate option?

**c)** **Example 2**: Two stocks driven by the *same* Brownian motion (σ₂₁=0, σ₂₂=0, both have dW¹ only).  
    - Show rank(Σ) = 1 < 2 → incomplete.  
    - What risk is unhedgeable?

**d)** Connect to Second FTAP (§15.3.1): Completeness ⟺ EMM is unique. When rank(Σ) < # BMs, multiple ℚ exist.

**💡 Target:** EUR/USD example: det(Σ) ≈ 0.003 ≠ 0 → complete; Stock example: rank=1 → incomplete

---

### Exercise 15.11: First FTAP—NA ⟺ EMM Exists (§15.3.1)
Three-state market with bond (1.05 in all states, costs 1.00) and stock (payoffs 80, 110, 130, costs 100).

**a)** Check NA: are there risk-neutral probabilities ℚ=(q₁,q₂,q₃) with qᵢ>0, ∑qᵢ=1 that price both assets?  
    - Bond paying 1.05 with cost 1.00 implies one-period growth (1+r) = 1.05, equivalently r = ln(1.05) ≈ 0.0488 in continuous compounding. Use the discrete-period form everywhere below.
    - Bond: q₁+q₂+q₃ = 1 (probabilities sum to one) and 1.05(q₁+q₂+q₃) = 1.05 (bond prices itself).
    - Stock under ℚ: 𝔼ℚ[S₁] = (1+r)·S₀, i.e. 80q₁ + 110q₂ + 130q₃ = 105.

**b)** Solve for q₂ and q₃ in terms of q₁. Plot the feasible region. Are all qᵢ > 0 possible?  
**c)** If yes, the market satisfies NA and EMM exists (First FTAP). If no, construct an arbitrage strategy.  
**d)** **Incompleteness**: Since 2 assets but 3 states, market is incomplete. Show multiple EMMs exist (infinite family).  
**e)** Price a digital paying USD 10 in state 3 only. What's the price range [V_min, V_max] over all ℚ?

**💡 Hint:** System is underdetermined (2 equations, 3 unknowns). Use parametrization q₁ = t, solve for q₂(t), q₃(t).

---

## Section 15.4: Risk-Neutral Pricing, SDF, Numeraires

### Exercise 15.12: Black-Scholes Risk-Neutral Pricing (§15.4.1)
Stock dynamics under physical measure ℙ: dS = μS dt + σS dW^ℙ with μ=10%, σ=25%, r=3%.

**a)** Apply Girsanov theorem (from Ch 14): θ = (μ−r)/σ. Compute θ and show W^ℚ = W^ℙ + θt.  
**b)** Write dynamics under ℚ: dS = rS dt + σS dW^ℚ. Note μ disappears!  
**c)** Simulate 10,000 paths to maturity T=1 under both ℙ and ℚ. Plot mean path: 𝔼^ℙ[S_T] vs 𝔼^ℚ[S_T].  
**d)** Price a call K=105 using Black-Scholes formula. Does μ appear? Why not?  
**e)** Compare to Monte Carlo: V₀ = e^{-rT} × (average of max(S_T−105, 0) under ℚ). Report 95% CI.  
**f)** **Key lesson**: Derivative prices depend on (S₀, K, r, σ, T) but **not μ**. Explain why via ℚ.

**💡 Target:** 𝔼^ℙ[S_T] = 100·e^{0.10} ≈ 110.5, 𝔼^ℚ[S_T] = 100·e^{0.03} ≈ 103.0; with d₁ ≈ 0.05, d₂ ≈ −0.20: Call ≈ USD 9.12 (BS formula and MC should match within CI)

---

### Exercise 15.13: Numeraire Change—Forward Measure (§15.4.3)
SPX data: S₀=5,850.50, r=4.75%, q=2.1%, T=0.5 years.

**a)** **Cash numeraire** (standard ℚ): Compute forward price F₀ = 𝔼^ℚ[S_T] = S₀ e^{(r−q)T}.  
**b)** **T-forward measure** ℚ^T (numeraire = zero-coupon bond P(0,T)): Under ℚ^T, forward F_t is a martingale.  
    - Show F₀ = 𝔼^{ℚ^T}[F_T] = 𝔼^{ℚ^T}[S_T] (since F_T = S_T).  
    - Recover same F₀ without discounting—no e^{−rT} factor!

**c)** When is ℚ^T useful? (interest rate products, convexity adjustments, Libor market model)  
**d)** **Stock numeraire**: If numeraire = S_t, what is the probability measure ℚ^S? (Hint: Radon-Nikodym derivative involves S_T/S₀.)

**💡 Target:** F₀ ≈ 5,928.54 (both methods)

---

### Exercise 15.14: Margrabe Formula—Stock Numeraire Application (§15.4.3)
Two stocks: S^A (σ_A=25%), S^B (σ_B=30%), correlation ρ=0.6. No dividends, T=1.

**a)** Price an **exchange option**: max(S_T^B − S_T^A, 0). Why is standard Black-Scholes not directly applicable?  
**b)** Under S^A numeraire, the relative price Y_t = S_t^B / S_t^A is a martingale. Show Y follows GBM with drift 0.  
**c)** Effective volatility: σ_eff = √(σ_A² + σ_B² − 2ρσ_Aσ_B). Compute for given parameters.  
**d)** State Margrabe's formula (similar to Black-Scholes but with Y₀, no discounting, no r).  
**e)** Why does r not appear? (numeraire cancels out r in both legs)

**💡 Target:** σ_eff² = 0.25² + 0.30² − 2·0.6·0.25·0.30 = 0.0625 + 0.09 − 0.09 = 0.0625, so σ_eff = 25.0%; Margrabe gives closed form analogous to BS with σ→σ_eff, K=0 effectively

---

## Section 15.5: Incomplete Markets & Pricing Bounds

### Exercise 15.15: Multiple EMMs and Price Ranges (§15.5.2)
Jump-diffusion model (Merton): dS = (r−λk)S dt + σS dW + (J−1)S dN, where N is Poisson(λ), jump J ~ lognormal.

**a)** Market has only stock and bond tradeable. Risk sources: W (diffusion) + N (jumps). Why incomplete?  
**b)** Consider λ ∈ [0.05, 0.15] as plausible range under ℚ (calibrate to market). Fix r=3%, T=1, mean jump −5%.  
**c)** Price a **binary option** paying USD 100 if ≥1 jump occurs by T=1:  
    - Payoff = 100 · 𝟙{N_T ≥ 1}  
    - Under ℚ_λ: ℙ^ℚ(N_T ≥ 1) = 1 − e^{−λT}  
    - Price: V(λ) = 100 e^{−rT}(1 − e^{−λ})

**d)** Compute [V_min, V_max] = [V(0.05), V(0.15)]. Report midpoint. Is midpoint = (min+max)/2? (Yes, linear in λ here.)  
**e)** How do market option prices narrow λ? (Calibrate to OTM puts sensitive to jumps.)

**💡 Target:** V(λ=0.05) ≈ $4.73, V(λ=0.15) ≈$13.50; range ≈ [$4.73,$13.50]; wide range reflects model risk

---

### Exercise 15.16: Super-Replication Cost (§15.5.3)
Four-state market, two assets (bond, stock):
- **Bond**: (1.05, 1.05, 1.05, 1.05), costs 1.00
- **Stock**: (80, 100, 120, 140), costs 100
- **Derivative X**: payoff (10, 5, 15, 8)

**a)** Why is this market incomplete? (2 assets, 4 states; dimension mismatch)  
**b)** **Super-replication**: Find minimum V₀ such that a strategy (α, β) in (stock, bond) satisfies:  
    αS + βB ≥ X in all states.  
    - Set up 4 inequalities: α·80 + β·1.05 ≥ 10, α·100 + β·1.05 ≥ 5, etc.  
    - Minimize V₀ = α·100 + β·1.00 subject to constraints.

**c)** **Sub-replication**: Max V₀ with strategy satisfying αS + βB ≤ X in all states.  
**d)** Verify pricing interval: V_sub ≤ V ≤ V_super.  
**e)** Formulate as **linear program**:
```
Minimize: V₀ = 100α + 1.00β
Subject to: 80α + 1.05β ≥ 10
            100α + 1.05β ≥ 5
            120α + 1.05β ≥ 15
            140α + 1.05β ≥ 8
```
Solve numerically. Is solution tight for some state (binding constraint)?

**💡 Hint:** Use scipy.optimize.linprog or graphically (α, β plane).

---

### Exercise 15.17: Utility-Based Pricing—CARA (§15.5.4)
Agent with CARA utility U(x) = −e^{−γx}, risk aversion γ=0.01, wealth W₀=USD 10,000.

**a)** **Indifference price** π: Agent is indifferent between:
   - (i) Wealth W₀  
   - (ii) Wealth W₀ − π + X_T (buy derivative for π)  
   Define via 𝔼[U(W₀)] = 𝔼[U(W₀ − π + X_T)].

**b)** For CARA, show π ≈ 𝔼[X_T] − (γ/2)Var(X_T) (certainty-equivalent approximation).  
**c)** Derivative X_T = 100 with prob 0.6, X_T = 0 with prob 0.4 (binary, unhedgeable).  
    - Risk-neutral price (if EMM exists): 𝔼[X_T] = 60  
    - Var(X_T) = (100−60)²·0.6 + (0−60)²·0.4 = 1600·0.6 + 3600·0.4 = 960 + 1440 = **2400**  
    - Utility-based price (small-γ approximation): π ≈ 60 − (0.01/2)·2400 = 60 − 12 = USD 48

**d)** Compare to super-replication bound. Explain why utility-based price lies within [V_sub, V_super].  
**e)** How does π change with γ? (Higher risk aversion → lower bid price for risky payoff.)

**💡 Target:** π ≈ USD 48, which is below USD 60 (risk-neutral); agent demands discount for unhedgeable risk. (For CARA with binary X = aB where B ~ Bernoulli(p), Var = a²p(1−p) = 100²·0.6·0.4 = 2400.)

---

## Section 15.6: Practice and Reality—Validation & Model Selection

### Exercise 15.18: Static Arbitrage Checks—Butterfly and Box (§15.6.2)
SPX option chain, T=30 days, strikes K ∈ {5,800, 5,850, 5,900}:
- **Calls**: C(5800)=96.10, C(5850)=70.55, C(5900)=48.65
- **Puts**: P(5800)=38.90, P(5850)=63.15, P(5900)=91.80
- **Spot** S=5,850.50, r=4.75%, q=2.1%

**a)** **Butterfly spread**: Buy 1×C(5800), sell 2×C(5850), buy 1×C(5900). Cost = C(5800) − 2C(5850) + C(5900).  
    - Compute cost. Must be ≥ 0 (no arbitrage). Verify.  
    - Repeat for put butterfly: P(5800) − 2P(5850) + P(5900) ≥ 0?

**b)** **Calendar spread** (if 60-day data available): C_30d < C_60d for European? (time-value monotonicity)  
**c)** **Box spread**: (C(K₁)−P(K₁)) − (C(K₂)−P(K₂)) = (K₂−K₁)e^{−rT} (no-arbitrage).  
    - Take K₁=5,800, K₂=5,900. Compute LHS from market prices. Compute RHS. Difference = implied rate.  
    - If implied rate ≠ r, is there arbitrage? (after transaction costs, unlikely)

**d)** **Decision**: Which violations (if any) are large enough to trade? (Need >2× bid-ask spread typically.)

**💡 Target:** Call butterfly = 96.10 − 2·70.55 + 48.65 = USD 3.65 > 0 ✓; Put butterfly = 38.90 − 2·63.15 + 91.80 = USD 4.40 > 0 ✓; Box value (mid) = (96.10 − 38.90) − (48.65 − 91.80) = 57.20 − (−43.15) = 100.35 vs theoretical 100·e^{−0.0475·0.0822} ≈ 99.61 → mispricing ≈ +0.74 (these option mids are not perfectly self-consistent — both legs share a put-call-parity violation, and ~0.70 round-trip bid-ask wipes out the deviation)

---

### Exercise 15.19: Common Pitfall—Confusing ℙ and ℚ (§15.6.4)
A junior quant makes these statements. Identify and correct each error:

**a)** *"The risk-neutral drift is r=5%, so I expect the stock to grow at 5% per year in reality."*  
   - ❌ **Error**: Confuses ℚ (pricing tool) with ℙ (forecasting measure).  
   - ✓ **Correct**: Under ℙ, stock grows at μ ≈ 8-12% (with equity risk premium). Under ℚ, drift is r for **pricing**, not forecasting.

**b)** *"Physical volatility is σ_ℙ=20%, so for pricing I should use risk-neutral volatility σ_ℚ=15%."*  
   - ❌ **Error**: Volatility is **unchanged** by measure change (Girsanov only changes drift).  
   - ✓ **Correct**: σ_ℚ = σ_ℙ = 20%. Use same σ for pricing and hedging.

**c)** *"This stock has μ=12% real drift, so call options should be worth more than Black-Scholes predicts."*  
   - ❌ **Error**: Option prices depend on ℚ, not μ. Higher μ means higher equity risk premium but doesn't affect derivative pricing.  
   - ✓ **Correct**: V₀ = e^{−rT}𝔼^ℚ[payoff]; μ does not appear. (Hedging argument eliminates μ-dependence.)

**d)** *"Risk-neutral probabilities ℚ predict future returns."*  
   - ❌ **Error**: ℚ is artificial, constructed for pricing, not predictive.  
   - ✓ **Correct**: Use ℙ for forecasting, ℚ for pricing. Under ℚ, all assets earn r in expectation (martingale property).

**e)** For each, explain the economic intuition or reference chapter section (§15.4.1, §15.6.4).

---

### Exercise 15.20: Coding—Enhanced Parity Scanner with Diagnostics
Build a comprehensive put-call parity validation tool.

**Inputs:**
- DataFrame with columns: `[S, K, T, r, q, C_bid, C_ask, P_bid, P_ask, volume, open_interest]`
- Transaction cost parameters: `[spread_bps, stock_fee_bps, financing_spread_bps]`

**Outputs:**
- List of flagged violations with severity score
- Heat map: violation size (%) vs (K, T)
- Trade recommendations: [Symbol, Direction, Est. P&L, Risk Level]

**Requirements:**
1. Compute theoretical parity: `C − P = S·exp(−q·T) − K·exp(−r·T)` for each row
2. Check market parity using mid, bid, and ask prices (best/worst case scenarios)
3. Calculate transaction costs: bid-ask + fees + financing
4. Flag if violation > 2× total costs
5. Assign severity: Red (>5σ), Yellow (>3σ), Green (noise)
6. Plot violation % vs strike (smile effect? more violations OTM?)
7. Filter by liquidity: require volume>100, open_interest>500
8. Output top 5 actionable trades with estimated P&L after costs

**Test data:**
Generate synthetic violations:
- 20 option chains, T ∈ [0.1, 1.0], K/S ∈ [0.9, 1.1]
- Inject 3 true violations (10-20 bps misprice)
- Add 5 false positives due to wide spreads or stale prices

**Bonus:** Add dynamic checks—does violation persist over multiple timestamps? (§15.6.2 practitioner workflow)

---

### Exercise 15.21: Coding—Incomplete Market Pricer with Bounds
Implement a pricing tool for derivatives in incomplete markets using multiple EMMs.

**Setup:**
Jump-diffusion model: `dS = μS dt + σS dW + (J−1)S dN`
- Parameters: S₀=100, μ=8%, σ=20%, r=3%, T=1
- Jump: Poisson(λ), log(J) ~ N(−0.05, 0.05²)
- **Incomplete**: λ not uniquely determined; plausible range λ ∈ [0.1, 0.3]

**Tasks:**
1. **Generate EMM family**: For λ ∈ [0.10, 0.30] in steps of 0.02, create ℚ_λ
2. **Price digital option**: Pays USD 100 if final S_T < 90 (OTM put-like)
   - Under each ℚ_λ: P(S_T<90) depends on λ (more jumps → higher prob)
   - V(λ) = 100·e^{−rT}·P^{ℚ_λ}(S_T < 90)

3. **Compute bounds**: [V_min, V_max] = [min_λ V(λ), max_λ V(λ)]
4. **Visualization**:
   - Plot V(λ) vs λ
   - Show Black-Scholes price (ignoring jumps) as horizontal line
   - Shade [V_min, V_max] region

5. **Super-replication**: Approximate V_super via:
   - Discretize state space (S_T ∈ [50, 150] in bins)
   - Solve linear program: min V₀ subject to replicating constraints
   - Compare to max_λ V(λ) (should be equal by duality)

6. **Calibration**: Given market call/put prices at 5 strikes, narrow λ:
   - For each λ, price market options under ℚ_λ
   - Find λ* minimizing squared error: ∑(V_market − V_model(λ))²
   - Recompute bounds using λ ∈ [λ*−0.05, λ*+0.05]

**Deliverables:**
- Function: `price_incomplete(S0, r, sigma, lambda_range, payoff_func)` → [V_min, V_max]
- Plot: Pricing bounds vs λ
- Report: "Market-calibrated λ* = 0.18; bounds narrow to [$XX,$YY]"

**💡 Expected:** Wide initial bounds (±20%); narrower after calibration (±5%)

---

### Exercise 15.22: Coding—Martingale Diagnostic for Monte Carlo
Implement risk-neutral Monte Carlo with quality checks.

**Setup:**
GBM under ℚ: `dS = rS dt + σS dW^ℚ`
- Parameters: S₀=100, r=4%, σ=25%, T=1, N_paths={1000, 10000, 100000}

**Requirements:**
1. **Simulate paths**: S_T = S₀ exp((r − σ²/2)T + σ√T·Z), Z ~ N(0,1)
2. **Price call** (K=105) and put (K=95):
   - V_call = e^{−rT} × mean(max(S_T − 105, 0))
   - V_put = e^{−rT} × mean(max(95 − S_T, 0))
   - Report 95% CI: V ± 1.96σ_V / √N

3. **Martingale test**: Check 𝔼^ℚ[e^{−rT}S_T] = S₀
   - Compute: ⟨e^{−rT}S_T⟩ (sample mean)
   - Error: |⟨e^{−rT}S_T⟩ − S₀| / S₀
   - **Pass criteria**: error < 0.5% for N=100,000

4. **Convergence analysis**:
   - Plot: Call price vs N_paths on log scale
   - Show: σ_V ∝ 1/√N
   - Compare to Black-Scholes analytical price (error → 0 as N → ∞)

5. **Variance reduction** (bonus):
   - Antithetic variates: (Z, −Z)
   - Control variates: use stock as control
   - Report variance reduction factor

**Expected output** (with S₀=100, r=4%, σ=25%, T=1, K_call=105, K_put=95):
```
N=1000:   Call=$9.4±0.7, Put=$5.7±0.4, Martingale error=0.8%
N=10000:  Call=$9.5±0.2, Put=$5.8±0.1, Martingale error=0.2%
N=100000: Call=$9.54±0.07, Put=$5.78±0.04, Martingale error=0.05% ✓
Black-Scholes: Call=$9.54, Put=$5.78 (match within CI)
```

---

## 🎯 Capstone Exercise

### Exercise 15.23: End-to-End Derivative Pricing—Variance Swap
You are hired by a trading desk to price a **6-month variance swap** on AAPL.

**Market data provided (illustrative; numbers made up):**
- **AAPL spot**: S₀ = USD 175.50
- **Risk-free rate**: r = 5.25% (SOFR)
- **Dividend yield**: q = 0.5% (continuous)
- **Option chain** (30, 60, 180 days; strikes 160-190 in USD 5 increments)
- **Historical realized vol**: 28%
- **Current IV (ATM)**: 32%

**Your tasks:**

**Part A: Arbitrage Validation (§15.1, §15.6)**
1. Check put-call parity for 10 strikes at T=180 days. Flag violations > 2× bid-ask.
2. Compute butterfly spreads (K−Δ, K, K+Δ) for Δ=5. Verify all ≥ 0 (convexity).
3. Check calendar spreads:  ≥ C_60 ≥ C_30 for same strike.
4. Report: "Market passes NA checks" or flag anomalies.

**Part B: Model Selection (§15.5, §15.6.3)**
5. Fit Black-Scholes: calibrate IV surface IV(K, T) to market.
6. Recognize incompleteness: IV smile → stochastic vol (unhedgeable risk).
7. Discuss: What risk cannot be hedged with AAPL stock + bond?

**Part C: Variance Swap Pricing (§15.4)**
8. Replicating portfolio: Variance swap ≈ portfolio of OTM puts (K<S) + calls (K>S):
   ```
   Var_swap ≈ (2/T)∫[option value/K²]dK
   ```
9. Discretize: Sum over available strikes with weights 1/K².
10. Compute fair strike K_var (annualized variance).
11. Compare to IV²: why K_var ≠ IV_ATM²? (convexity adjustment)

**Part D: Incomplete Market Analysis (§15.5)**
12. Pricing bounds: Min/max over plausible vol models (e.g., Heston with v₀ ∈ [0.28, 0.36]).
13. Super-replication cost (hedge with discrete strikes).
14. Model risk: Report [K_var,min, K_var,max] and midpoint.

**Part E: Recommendation**
15. Illustrative market quote: K_var = 0.105 (annualized variance; implied vol ≈ √0.105 ≈ 32%).
16. Your fair value: K_var = 0.102 with bounds [0.098, 0.106].
17. **Decision**: Long (market overpriced), Short (underpriced), or Pass (fair)?
18. Risk assessment: What could go wrong? (gap risk, gamma rehedging costs, vol-of-vol)

**Deliverables:**
- PDF report (3-4 pages) with sections A-E
- Python notebook with all computations
- Executive summary: "Recommend SHORT variance swap at K_var=0.105; fair value 0.102; expected P&L $XXk on$10M notional; risks: [list]"

**💡 Learning integration:**
This synthesizes: arbitrage detection (§15.1), FTAP (§15.3), risk-neutral pricing (§15.4), incomplete markets (§15.5), validation (§15.6).

---

<a id="solutions-to-exercises"></a>

## 📚 Solutions to Exercises

**Complete Solutions Available:**
- **[Part A: Exercises 15.1-15.11 →](../solutions/ch15_solutions_a.md)** (Arbitrage Detection through First FTAP)
- **[Part B: Exercises 15.12-15.19 →](../solutions/ch15_solutions_b.md)** (Risk-Neutral Pricing through Practice)  
- **[Part C: Exercises 15.20-15.23 →](../solutions/ch15_solutions_c.md)** (Coding and Capstone Exercises)

**📖 [← Back to Chapter Outline](CHAPTER_OUTLINE.md) | [Previous Chapter →](ch14_change_of_measure_girsanov.md) | [Next Chapter →](ch16_feynman_kac_computational_pricing.md) | [📚 Solutions →](../solutions/ch15_solutions_a.md)**
