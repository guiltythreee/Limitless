# Chapter 12: Option Greeks & Hedging Strategies

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 11](ch11_black_scholes_model_via_replication.md) | [Ch 13 →](ch13_american_options_early_exercise.md) | [💡 Solutions](../solutions/ch12_solutions_a.md)

**⏱️ Reading Time**: 4-6 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐⭐☆☆ (Greeks intuition is accessible)
- Mathematical: ⭐⭐☆☆☆ (mostly derivatives, some PDE identities)
- Implementation: ⭐⭐⭐☆☆ (computing Greeks, hedging simulators)
- Production: ⭐⭐⭐⭐☆ (hedging in practice has many subtleties)

**🎯 Career Relevance**: 
- **Quant Researcher**: Important - Understanding sensitivity analysis and risk decomposition
- **Quant Trader**: Essential - Daily Greeks management, hedging, and PnL attribution
- **Quant Developer**: Essential - Building Greeks computation engines and hedging systems
- **Model Risk**: Important - Validating Greeks calculations and hedging effectiveness

**Prerequisites**: 
- Ch 11: Black-Scholes Model (option pricing formula and PDE)
- Ch 9: Itô's Lemma (for deriving sensitivities)

**After this chapter, you can claim on your CV**:
- "Implemented full Greeks computation engine (Delta, Gamma, Vega, Theta, Rho) for multi-asset option portfolios"
- "Developed delta-gamma hedging strategies with transaction cost optimization and rebalancing rules"

---

## Table of Contents

- [Fast Path (10 minutes)](#fast-path-10-minutes)
- [Section 12.1: The Five Core Greeks - Definitions & Intuition](#section-12-1-the-five-core-greeks---definitions-intuition)
- [Section 12.2: Delta Hedging in Practice](#section-12-2-delta-hedging-in-practice)
- [Section 12.3: Gamma and Convexity](#section-12-3-gamma-and-convexity)
- [Section 12.4: Theta and Time Decay](#section-12-4-theta-and-time-decay)
- [Section 12.5: Vega and Volatility Sensitivity](#section-12-5-vega-and-volatility-sensitivity)
- [Section 12.6: Advanced Greeks & Cross-Sensitivities](#section-12-6-advanced-greeks-cross-sensitivities)
- [Section 12.7: Greeks-Based PnL Attribution](#section-12-7-greeks-based-pnl-attribution)
- [Section 12.8: When Hedging Breaks Down](#section-12-8-when-hedging-breaks-down)
- [Summary](#summary)
- [📋 Quick Reference Card](#quick-reference-card-chapter-12-option-greeks-hedging-strategies)
- [References](#references)
- [Exercises](#exercises)
- [Solutions](#solutions)

---

## Fast Path (10 minutes)

- **Delta** ($\Delta$) is first-order spot risk: $\Delta=\partial V/\partial S$.
- **Gamma** ($\Gamma$) is curvature (rebalancing intensity): $\Gamma=\partial^2 V/\partial S^2$; the “convexity PnL” term is $\approx \tfrac{1}{2}\Gamma(\Delta S)^2$.
- **Vega** ($\nu$) is implied-vol risk: $\nu=\partial V/\partial\sigma$; it dominates long-dated options and smile regimes.
- **Theta** ($\Theta$) is time decay: $\Theta=\partial V/\partial t$ (watch convention); in Black–Scholes it ties to gamma + financing via the Greeks identity.
- **Rho** ($\rho$) is rate sensitivity: $\rho=\partial V/\partial r$ (important for long maturities / rates products).
- **PnL attribution (small move)**: $\Delta \cdot \Delta S+\tfrac{1}{2}\Gamma(\Delta S)^2+\nu \cdot \Delta\sigma+\Theta \cdot \Delta t+\cdots$.
- Hedging fails when assumptions fail: **jumps**, **discrete hedging**, **transaction costs**, **liquidity**, and **correlation breaks**.

---


> **🗺️ Chapter Roadmap: The Complete Journey**
>
> This chapter follows a deliberate progression from understanding to application:
>
> **PART 1: Understanding (Section 12.1)**
> ```
> Greek Definitions → Comparative Analysis → Individual Deep Dives → Master Identity
>      ↓                      ↓                       ↓                    ↓
>   What they are      How they relate    Delta→Gamma→Theta→Vega    How they fit together
> ```
> **Goal**: Build a complete mental model of option risk
>
> **PART 2: Application (Sections 12.2-12.5)**
> ```
> Delta Hedging → Gamma Trading → Theta Management → Vega Strategies
>      ↓               ↓                 ↓                 ↓
>  Manage direction  Trade volatility  Collect decay   Bet on expectations
> ```
> **Goal**: Use Greeks to construct and manage real trading strategies
>
> **PART 3: Advanced Topics (Sections 12.6-12.8)**
> ```
> Cross-Greeks → PnL Attribution → Failure Modes
>      ↓               ↓                 ↓
>  Precision tools  Daily reporting   Reality checks
> ```
> **Goal**: Handle edge cases and avoid disasters
>
> **The Narrative Arc**:
> 1. **Learn the language** (Greeks as risk measures)
> 2. **Apply in theory** (Perfect hedging with math)
> 3. **Face reality** (Transaction costs, jumps, failures)
> 4. **Master the craft** (Professional techniques)
>
> **Time Investment**: ~90 minutes to read, hours to master, years to perfect

---

## Section 12.1: The Five Core Greeks - Definitions & Intuition

### 12.1.1: The Problem & Mathematical Foundation

#### The Problem: Managing Option Risk in a Volatile World

**The Setting (Illustrative)**: You're a market maker at a large options dealer during a sharp selloff and volatility spike. The tape is fast, spreads are wide, and your book is moving in ways that are hard to explain by “delta” alone.

You have:
- 10,000 long call options on SPY (S&P 500 ETF)
- 5,000 short put options on QQQ (Nasdaq ETF)  
- Various other positions across 200+ stocks

**The Questions**:
- How much will you lose if the market drops another 5% tomorrow?
- Which positions are most dangerous?
- How can you hedge this risk?
- What's driving your daily PnL?

**The Answer**: Option Greeks. These five mathematical measures tell you everything you need to know about your risk exposure.

> **📖 Context (Illustrative Stress Scenarios)**
>
> Rather than tie the discussion to a specific date or headline, keep three generic regimes in mind:
>
> - **Equity crash + vol repricing**: spot moves fast, implied vol jumps, correlations rise  
>   → vega and correlation assumptions start to dominate “directional” thinking.
>
> - **Sector-specific stress**: an idiosyncratic shock becomes systemic within a sector  
>   → cross-hedging and concentration become the main risk drivers.
>
> - **24/7 high-vol markets**: large intraday ranges, thin liquidity, continuous trading  
>   → gamma management becomes an operational problem, not just a formula.
>
> The point: Greeks are the language for decomposing PnL and sizing hedges when regimes shift.

#### The Mathematical Foundation: From Black-Scholes to Greeks

**The Starting Point**: The Black-Scholes formula for a European call option:

$$C(S,t) = S\Phi(d_1) - Ke^{-r(T-t)}\Phi(d_2)$$

where:
- $d_1 = \frac{\ln(S/K) + (r + \frac{1}{2}\sigma^2)(T-t)}{\sigma\sqrt{T-t}}$
- $d_2 = d_1 - \sigma\sqrt{T-t}$
- $\Phi(x)$ is the cumulative standard normal distribution

**The Greeks Derivation**: Each Greek is a partial derivative of the option price with respect to a specific variable. This mathematical relationship is fundamental to understanding option risk.

**Why Partial Derivatives Matter**: In multivariate calculus, the partial derivative $\frac{\partial f}{\partial x}$ measures how much $f$ changes when $x$ changes by a small amount, holding all other variables constant. For options, this means:

- **Delta**: How much the option price changes when the stock price changes
- **Gamma**: How much delta changes when the stock price changes  
- **Theta**: How much the option price changes as time passes
- **Vega**: How much the option price changes when volatility changes
- **Rho**: How much the option price changes when interest rates change

**The Economic Interpretation**: Greeks represent the "sensitivity" of option prices to various market factors. Just as a car's speedometer tells you how fast you're going, Greeks tell you how "fast" your option position is changing in response to market movements.

### 12.1.2: Comparative Analysis - The Greeks Dashboard

> **🎯 Quick Summary for Beginners**
> 
> Before diving into the mathematical details, here's what you need to know:
> - **Delta** = How much you make/lose per USD 1 stock move (like your car's speed)
> - **Gamma** = How fast your delta changes (like your car's acceleration)
> - **Theta** = How much you lose per day from time passing (like paying rent)
> - **Vega** = How much you make/lose per 1% volatility change (like weather insurance)
> - **Rho** = How much interest rates affect you (usually small, like tire pressure)
>
> **The key insight**: You can't maximize all Greeks at once. High gamma means high theta. It's always a trade-off!

Think of Greeks as the dashboard of your car. Just as speed, fuel, and temperature tell you about your vehicle's status, Greeks tell you about your option portfolio's risk status. Before diving into each Greek individually, let's see how they compare and relate to each other.

#### The Five Greeks: Summary Table

| Greek | Definition | Long Position Sign | Peaks Where | Typical magnitude (ATM, 1M) |
|---|---|---|---|---|
| Delta (Δ) | ∂V/∂S | Call: +, Put: − | Increases with moneyness | ~0.5 (call), −0.5 (put) |
| Gamma (Γ) | ∂²V/∂S² | + | Highest at-the-money | 0.01–0.05 per USD 1 move |
| Theta (Θ) | ∂V/∂t | − (usually) | Most negative at-the-money | −USD 0.05 to −USD 0.20/day |
| Vega (ν) | ∂V/∂σ | + | Highest at-the-money; increases with T | USD 0.10–USD 0.40 per 1 vol pt |
| Rho (ρ) | ∂V/∂r | Call: +, Put: − | Larger for long maturities | Small (near-dated), material (long-dated) |

#### Greeks Relationship Matrix: Who Affects Whom?

Understanding how Greeks interact is crucial for risk management:

| **Primary Greek** | **Changes When...** | **Related Cross-Greek** | **Trading Implication** |
|---|---|---|---|
| **Delta (Δ)** | Stock moves | → Gamma (∂Δ/∂S) | Hedge ratio changes with stock movement |
| **Delta (Δ)** | Time passes | → Charm (∂Δ/∂t) | Hedge ratio changes over weekends |
| **Delta (Δ)** | Volatility changes | → Vanna (∂Δ/∂σ) | Hedge ratio changes in vol spikes |
| **Gamma (Γ)** | Stock moves | → Speed (∂Γ/∂S) | Convexity changes with stock level |
| **Gamma (Γ)** | Time passes | → Color (∂Γ/∂t) | Convexity explodes near expiration |
| **Vega (ν)** | Volatility changes | → Vomma (∂ν/∂σ) | Vol sensitivity changes with vol |
| **Theta (Θ)** | Always active | − (time always passes) | Decay accelerates near expiration |

#### Risk Factor Hierarchy: What Matters Most?

**For Short-Dated Options (< 1 week to expiry)**:
1. **Gamma** (explodes near expiration) - Most dangerous
2. **Theta** (massive decay acceleration)
3. **Delta** (becomes binary 0 or 1)
4. **Vega** (diminishes near expiry)
5. **Rho** (negligible for short dates)

**For Medium-Dated Options (1-3 months)**:
1. **Delta** (primary directional risk)
2. **Vega** (implied vol sensitivity)
3. **Gamma** (moderate convexity)
4. **Theta** (steady decay)
5. **Rho** (small but measurable)

**For Long-Dated Options (> 1 year)**:
1. **Vega** (dominant risk factor)
2. **Delta** (large absolute exposure)
3. **Rho** (interest rate matters)
4. **Theta** (slow but steady)
5. **Gamma** (spread out, less concentrated)

#### Behavioral Patterns Across Moneyness

**At-The-Money (S ≈ K)**:
- ✅ **Highest**: Gamma, Theta, Vega (maximum uncertainty)
- → **Delta**: ≈ 0.5 for calls, -0.5 for puts
- 📊 **Trading**: Most sensitive to all factors, requires active management

**In-The-Money (S > K for calls)**:
- ↗ **Delta**: Approaches 1.0 (behaves like stock)
- ↘ **Gamma, Theta, Vega**: Decrease (less optionality)
- 📊 **Trading**: More directional, less volatility exposure

**Out-of-The-Money (S < K for calls)**:
- ↘ **Delta**: Approaches 0.0 (lottery ticket)
- ↘ **Gamma, Theta, Vega**: Decrease (less optionality)
- 📊 **Trading**: High leverage, high risk of total loss

#### Key Relationships: The Greeks Interact

> **📊 Visual Concept: The Gamma-Theta Seesaw**
>
> Imagine a seesaw where gamma sits on one end and theta on the other:
> - When gamma is **high** (big convexity benefit), theta is **very negative** (pay more rent)
> - When gamma is **low** (less convexity), theta is **less negative** (pay less rent)
> - You can't have high gamma without paying the theta cost!
>
> **Picture this**: An ATM 1-week option has massive gamma (great convexity) but burns USD 0.50/day in theta. A 1-year option has moderate gamma but only loses USD 0.02/day. Same seesaw, different balance points.

**The Theta-Gamma Trade-Off**:

$$\Theta \approx -\frac{1}{2}\sigma^2 S^2 \Gamma$$

**Translation**: You "pay" for gamma (convexity) through theta (time decay). High gamma positions hemorrhage time value.

**The Vega-Maturity Relationship**:

$$\nu \propto \sqrt{T-t}$$

**Translation**: Longer-dated options have higher vega. A 1-year option has ~3.5× the vega of a 1-month option (√12 ≈ 3.5).

> **💭 Think About It**
>
> Why does vega increase with the square root of time, not linearly?
> 
> **Hint**: It's related to how volatility scales with time. Brownian motion variance grows linearly with time, but standard deviation (volatility) grows with √t. Since option value is tied to the uncertainty of outcomes, and uncertainty scales with √t, vega follows the same pattern.
>
> **For experts**: This √t relationship breaks down for very long-dated options due to mean reversion in volatility, which is why stochastic volatility models (Ch 21) become essential for LEAPS and multi-year options.

**Delta vs “Probability of Finishing ITM” (Be Careful)**:

In Black–Scholes (no dividends):
- Call delta: $\Delta_{call}=N(d_1)$
- Risk-neutral ITM probability: $\mathbb{Q}(S_T \gt K) = N(d_2)$

So delta is **not** exactly the risk-neutral probability of finishing ITM. The two can be close for short maturities because $d_1 = d_2 + \sigma\sqrt{T-t}$.

> **⚡ Advanced Topic: What N(d₁) and N(d₂) Mean**
>
> - $N(d_2)$ is the risk-neutral probability the call finishes ITM (bond-numeraire / risk-neutral world).
> - $N(d_1)$ appears in the replicating portfolio and can be interpreted as an ITM probability under the stock-numeraire (share measure).
>
> **Practical heuristic (with caveat)**: Delta is often used as a rough “moneyness/probability” proxy, but if you need the ITM probability under your pricing model, compute it directly. In Black–Scholes, that probability is $N(d_2)$. Don't confuse “chance of profit” with “chance of finishing ITM”.

> **💡 Key Intuition**
> - **Δ** tells you how stock-like your option is (directional exposure)
> - **Γ** tells you how quickly Δ changes as price moves (convexity)
> - **Θ** is the rent you pay for optionality; more Γ means more negative Θ
> - **ν** is exposure to implied volatility (market's fear gauge)
> - **ρ** matters when maturities are long or rates move materially

> **🔧 Units and Conventions**
> - Vega is quoted per 1 vol point (1% = 0.01). A vega of 0.25 ≈ USD 0.25 per 1% vol change per option.
> - Equity options typically represent 100 shares per contract; multiply per-option PnL by 100 for contract PnL.
> - Unless stated, rates and volatility are annualized; time is in years.

> **🔗 Dividends and Carry**
> With continuous dividend yield q, replace r by (r − q) in d₁, d₂ and include e^{−q(T−t)} factors. Dividends reduce Δ and ν for calls relative to non-dividend cases. [Source: Hull, Options, Futures and Other Derivatives, Ch. 15–19]

---

> **🗺️ Roadmap: Where We're Going**
>
> Now that we've compared all five Greeks and understand their relationships, we'll dive deep into each one:
> 1. **Delta** (12.1.3) - Your directional exposure and hedge ratio
> 2. **Gamma** (12.1.4) - How fast delta changes (convexity)
> 3. **Theta** (12.1.5) - Time decay (the cost of convexity)
> 4. **Vega** (12.1.6) - Volatility sensitivity
> 5. **Rho** (12.1.7) - Interest rate sensitivity
> 6. **The Identity** (12.1.8) - How they all fit together mathematically
>
> For each Greek, we'll follow the same structure: definition → intuition → examples → practical implications. By the end of Section 12.1, you'll have a complete mental model of option risk.

### 12.1.3: Delta (Δ) - The Directional Risk
<a id="section-12-1-3-delta-the-directional-risk"></a>

> **🎯 Quick Summary**
>
> **For beginners**: Delta tells you how much money you make/lose per USD 1 move in the stock. A delta of 0.5 means you gain USD 0.50 when stock goes up USD 1, lose USD 0.50 when it drops USD 1.
>
> **For practitioners**: Delta is your hedge ratio. To delta-hedge 100 options with Δ = 0.6, short 60 shares.
>
> **For experts**: In Black–Scholes, $\Delta_{call}=\Phi(d_1)$ (replicating-portfolio weight). The risk-neutral ITM probability is $\mathbb{Q}(S_T \gt K)=\Phi(d_2)$; $\Phi(d_1)$ is related but not identical.

**Mathematical Definition**: Delta is the first partial derivative of the option price with respect to the underlying asset price:

$$\Delta = \frac{\partial V}{\partial S}$$

**The Complete Derivation**: For a European call option, we can derive delta analytically:

$$\Delta_{call} = \frac{\partial C}{\partial S} = \Phi(d_1)$$

where $\Phi(d_1)$ is the cumulative standard normal distribution evaluated at $d_1$.

**Why This Formula Works**: The mathematical derivation reveals why delta has this form:

1. **Start with Black-Scholes**: $C = S\Phi(d_1) - Ke^{-r(T-t)}\Phi(d_2)$
2. **Take partial derivative**: $\frac{\partial C}{\partial S} = \Phi(d_1) + S\frac{\partial \Phi(d_1)}{\partial S} - Ke^{-r(T-t)}\frac{\partial \Phi(d_2)}{\partial S}$
3. **Simplify using chain rule**: The second and third terms cancel out due to the relationship between $d_1$ and $d_2$
4. **Result**: $\Delta = \Phi(d_1)$

**The Economic Intuition**: Delta represents the "stock-equivalent" exposure of an option position. If you own 100 call options with Δ = 0.6, you're effectively long 60 shares of stock.

**Sign Conventions and Economic Logic**:
- **Long call**: Δ > 0 (benefits from stock price increases)
  - *Why*: Call options give you the right to buy at a fixed price
  - *As stock rises*: Your right becomes more valuable
- **Long put**: Δ < 0 (benefits from stock price decreases)
  - *Why*: Put options give you the right to sell at a fixed price  
  - *As stock falls*: Your right becomes more valuable
- **Short call**: Δ < 0 (loses from stock price increases)
  - *Why*: You've sold the right to buy, so you lose when stock rises
- **Short put**: Δ > 0 (loses from stock price decreases)
  - *Why*: You've sold the right to sell, so you lose when stock falls

**Delta Behavior Across Moneyness**:

**Deep In-The-Money (S >> K for calls)**:
- **Delta approaches 1.0**: Option behaves like stock
- **Mathematical reason**: $\Phi(d_1) \to 1$ as $d_1 \to \infty$
- **Economic reason**: Option is almost certain to be exercised
- **Hedge ratio**: 1:1 with stock (100 options = 100 shares)

**At-The-Money (S ≈ K)**:
- **Delta ≈ 0.5**: Option is 50% stock-like
- **Mathematical reason**: $\Phi(0) = 0.5$ when $d_1 \approx 0$
- **Economic reason**: 50% chance of being in-the-money at expiration
- **Hedge ratio**: 1:2 with stock (100 options = 50 shares)

**Deep Out-of-The-Money (S << K for calls)**:
- **Delta approaches 0.0**: Option behaves like lottery ticket
- **Mathematical reason**: $\Phi(d_1) \to 0$ as $d_1 \to -\infty$
- **Economic reason**: Option is almost certain to expire worthless
- **Hedge ratio**: Minimal (100 options ≈ 0 shares)

**Detailed Financial Example 1: Apple Stock Options (Traditional)**

Consider a call option on Apple stock:
- **Stock price**: S = USD 150
- **Strike price**: K = USD 155 (slightly OTM)
- **Time to expiry**: T = 1 month = 0.0833 years
- **Volatility**: σ = 25% = 0.25
- **Risk-free rate**: r = 3% = 0.03

**Step-by-step calculation**:
1. **Calculate d₁**: $d_1 = \frac{\ln(150/155) + (0.03 + 0.5 \times 0.25^2) \times 0.0833}{0.25 \times \sqrt{0.0833}} = -0.382$
2. **Calculate d₂**: $d_2 = -0.382 - 0.25 \times \sqrt{0.0833} = -0.454$
3. **Calculate option price**: $C = 150 \times \Phi(-0.382) - 155 \times e^{-0.03 \times 0.0833} \times \Phi(-0.454) \approx 150 \times 0.351 - 155 \times 0.9975 \times 0.325 = 2.43$
4. **Calculate delta**: $\Delta = \Phi(-0.382) = 0.351$

**What this means in practice**:
- **Current exposure**: 100 options ≈ 35 shares of stock exposure (since Δ = 0.351)
- **If stock moves to USD 151**: option gains ≈ USD 0.35 per option → ≈ USD 35 total
- **If stock moves to USD 149**: option loses ≈ USD 0.35 per option → ≈ USD 35 total
- **Hedge requirement**: to be delta-neutral, short ≈ 35 shares

**Detailed Financial Example 2: Bitcoin Options (Crypto)**

> **📊 Modern Example: Bitcoin Options on Deribit**
>
> Consider a BTC call option (Bitcoin trades 24/7):
> - **BTC price**: S = USD 30,000
> - **Strike**: K = USD 32,000 (OTM)
> - **Time to expiry**: T = 7 days = 0.0192 years
> - **Implied volatility**: σ = 80% (typical for crypto)
> - **Risk-free rate**: r = 4%
>
> **Calculation**:
> - $d_1 = \frac{\ln(30000/32000) + (0.04 + 0.5 \times 0.80^2) \times 0.0192}{0.80 \times \sqrt{0.0192}} = -0.38$
> - **Delta**: $\Delta = \Phi(-0.38) = 0.352$
>
> **What makes crypto different**:
> - **24/7 trading**: Delta changes constantly, no overnight hedge reprieve
> - **High volatility**: 80% vs 20% for stocks means delta changes 4× faster
> - **Settlement in crypto**: Hedging with BTC futures, not USD
> - **Liquidity issues**: Large positions can't be hedged atomically
> - **Correlation risk**: During crashes, BTC/ETH/ALT all move together
>
> **Microstructure pitfall (illustrative)**:
> - In 24/7 markets, large moves can happen in illiquid hours.
> - Your delta can change fast, forcing hedge trades when spreads are wide.
> - Execution slippage can dominate the “model PnL” even if your Greeks are right.
>
> **Key lesson**: High volatility + 24/7 trading + illiquidity = Greek management is much harder in crypto than traditional markets.

**Delta vs ITM Probability**: Delta is a hedge ratio. In Black–Scholes (no dividends), $\Delta_{call}=N(d_1)$, while the risk-neutral probability of finishing ITM is $N(d_2)$. In our example, $N(d_2)\approx 0.325$ while $\Delta\approx 0.351$ — close, but not identical.

**Delta and Time Decay**: Delta changes as time passes:
- **Far from expiration**: Delta changes slowly
- **Near expiration**: Delta changes rapidly, especially for ATM options
- **At expiration**: Delta becomes binary (0 or 1)

**Delta and Volatility**: Delta also depends on volatility:
- **High volatility**: Delta is more stable across stock prices
- **Low volatility**: Delta changes more rapidly near the strike
- **This is why**: Volatility affects the "width" of the delta curve

---

> **✅ What We Just Learned About Delta**
>
> - **Core concept**: Delta is your directional exposure (∂V/∂S)
> - **Practical use**: It's your hedge ratio—tells you how many shares to trade
> - **Key insight**: Delta is the hedge ratio; ITM probability is related but not identical. In BS, the risk-neutral ITM probability is $\mathbb{Q}(\text{ITM})=N(d_2)$.
> - **Behavior**: Ranges from 0 (deep OTM) to 1 (deep ITM), peaks at 0.5 for ATM
> - **Changes with**: Stock price, time, and volatility
>
> **Building Block**: Delta tells you your *current* exposure. But what happens when the stock moves? Your delta *changes*. That's where gamma comes in...

> **🔄 Transition: From Static to Dynamic**
>
> **The Problem**: You perfectly delta-hedge your position. The stock moves USD 1. Are you still hedged?
>
> **The Answer**: No! Your delta has changed because of gamma. If you have Γ = 0.02 and the stock moves USD 1, your delta changes by 0.02. You need to rebalance.
>
> **Why This Matters**: Understanding gamma is understanding why hedging is *dynamic*, not static. It's the reason option trading is so different from stock trading. Let's see why...

---

### 12.1.4: Gamma (Γ) - The Convexity Risk
<a id="section-12-1-4-gamma-the-convexity-risk"></a>

> **🎯 Quick Summary**
>
> **For beginners**: Gamma tells you how fast your delta changes. High gamma means your hedge gets out of whack quickly as the stock moves. Think of it like your car's acceleration—high gamma is like a sports car that picks up speed fast.
>
> **For practitioners**: Gamma is curvature. When you're delta-hedged, gamma PnL = ½Γ(ΔS)². This is always positive for long options, always negative for short options. It's why options have convexity value.
>
> **For experts**: Gamma peaks at ATM and scales as $\frac{1}{\sigma\sqrt{T-t}}$. Near expiration, gamma → ∞ for ATM options, creating massive pin risk. This is why professional traders avoid holding ATM options into expiration Friday.

> **💭 Think About It Before Reading**
>
> Why would you *want* high gamma? Isn't it scary that your hedge changes so fast?
>
> **Hint**: Consider both directions—stock up AND stock down. What does the (ΔS)² term tell you?
>
> **Answer revealed below**: Gamma is *always* your friend when you're long options because the squared term means you benefit from movement in EITHER direction. When stock moves, you make money from the move faster than you lose from time decay (at least over short periods).

**Mathematical Definition**: Gamma is the second partial derivative of the option price with respect to the underlying asset price:

$$\Gamma = \frac{\partial^2 V}{\partial S^2} = \frac{\partial \Delta}{\partial S}$$

**The Complete Derivation**: For a European call option, gamma can be derived analytically:

$$\Gamma_{call} = \frac{\partial^2 C}{\partial S^2} = \frac{\phi(d_1)}{S\sigma\sqrt{T-t}}$$

where $\phi(d_1)$ is the standard normal probability density function evaluated at $d_1$.

**Mathematical Derivation Steps**:
1. **Start with delta**: $\Delta = \Phi(d_1)$
2. **Take derivative with respect to S**: $\frac{\partial \Delta}{\partial S} = \frac{\partial \Phi(d_1)}{\partial S}$
3. **Apply chain rule**: $\frac{\partial \Phi(d_1)}{\partial S} = \phi(d_1) \cdot \frac{\partial d_1}{\partial S}$
4. **Calculate $\frac{\partial d_1}{\partial S}$**: $\frac{\partial d_1}{\partial S} = \frac{1}{S\sigma\sqrt{T-t}}$
5. **Result**: $\Gamma = \frac{\phi(d_1)}{S\sigma\sqrt{T-t}}$

**The Economic Intuition**: Gamma represents the "acceleration" of your option position. Just as acceleration measures how quickly velocity changes, gamma measures how quickly delta changes.

**Why Gamma is the Source of Convexity**:
- **Mathematical reason**: Gamma is the second derivative, which measures curvature
- **Economic reason**: Options have asymmetric payoffs—limited downside, unlimited upside
- **Trading implication**: High gamma means your position becomes more sensitive as the stock moves

**Gamma Behavior Across Moneyness**:

**At-The-Money (S ≈ K)**:
- **Gamma is highest**: Maximum convexity at the strike
- **Mathematical reason**: $\phi(0)$ is the maximum of the normal distribution
- **Economic reason**: ATM options have the most uncertainty about final outcome
- **Typical values**: Γ ≈ 0.01-0.05 for 1-month options

**In-The-Money (S > K for calls)**:
- **Gamma decreases**: Less convexity as you move away from strike
- **Mathematical reason**: $\phi(d_1)$ decreases as $|d_1|$ increases
- **Economic reason**: ITM options are more certain to finish in-the-money
- **Typical values**: Γ ≈ 0.001-0.01

**Out-of-The-Money (S < K for calls)**:
- **Gamma decreases**: Less convexity as you move away from strike
- **Mathematical reason**: $\phi(d_1)$ decreases as $|d_1|$ increases
- **Economic reason**: OTM options are more certain to expire worthless
- **Typical values**: Γ ≈ 0.001-0.01

**Deep ITM/OTM**:
- **Gamma approaches zero**: Minimal convexity
- **Mathematical reason**: $\phi(d_1) \to 0$ as $|d_1| \to \infty$
- **Economic reason**: Deep options are almost certain in their outcome
- **Typical values**: Γ ≈ 0.0001

**The Gamma PnL Formula**: When you're delta-hedged, your PnL from gamma is:

$$PnL_{gamma} = \frac{1}{2}\Gamma \cdot (\Delta S)^2$$

**Why the ½ Factor?**: This comes from the Taylor expansion of the option price:

$$V(S + \Delta S) = V(S) + \frac{\partial V}{\partial S}\Delta S + \frac{1}{2}\frac{\partial^2 V}{\partial S^2}(\Delta S)^2 + \text{higher order terms}$$

The second-order term always has a factor of ½ in Taylor expansions.

**The Convexity Benefit**: This term is **always positive** for long options because:
- **Γ > 0** for long options (convexity)
- **($\Delta S$)^2 ≥ 0** always (squared term)
- **Result**: Long options always benefit from gamma, regardless of direction

**Detailed Example**: Consider the Apple call option from before:
- **Current parameters**: S = USD 150, K = USD 155, T = 1 month, σ = 25%, r = 3%
- **Calculate gamma**: $\Gamma = \frac{\phi(-0.382)}{150 \times 0.25 \times \sqrt{0.0833}} = \frac{0.370}{150 \times 0.25 \times 0.289} = 0.034$

**Scenario 1: Stock moves from USD 150 to USD 155 (+USD 5)**:
- **Delta PnL**: 0.351 × USD 5 = USD 1.76 per option
- **Gamma PnL**: ½ × 0.034 × (USD 5)² = USD 0.43 per option
- **Total PnL**: USD 1.76 + USD 0.43 = USD 2.18 per option

**Scenario 2: Stock moves from USD 150 to USD 145 (-USD 5)**:
- **Delta PnL**: 0.351 × (-USD 5) = -USD 1.76 per option
- **Gamma PnL**: ½ × 0.034 × (-USD 5)² = USD 0.43 per option
- **Total PnL**: -USD 1.76 + USD 0.43 = -USD 1.33 per option

**The Key Insight**: In both scenarios, gamma helps you. Even when the stock moves against you, gamma reduces your loss.

**Gamma and Time Decay**: Gamma changes dramatically as expiration approaches:
- **Far from expiration**: Gamma is relatively stable
- **Near expiration**: Gamma explodes, especially for ATM options
- **At expiration**: Gamma → ∞ for ATM options (infinite convexity)

**Mathematical reason**: $\Gamma \propto \frac{1}{\sqrt{T-t}}$, so as $T-t \to 0$, $\Gamma \to \infty$.

**Gamma and Volatility**: Gamma depends on volatility:
- **High volatility**: Lower gamma (more spread out)
- **Low volatility**: Higher gamma (more concentrated)
- **This is why**: Volatility affects the "sharpness" of the gamma curve

**The Trading Implications**:
- **For option buyers**: High gamma amplifies profits from large moves
- **For option sellers**: High gamma amplifies losses from large moves
- **For hedgers**: High gamma requires frequent rebalancing
- **For market makers**: High gamma positions are dangerous near expiration

---

> **✅ What We Just Learned About Gamma**
>
> - **Core concept**: Gamma measures convexity (∂²V/∂S²)
> - **Key formula**: Gamma PnL = ½Γ(ΔS)²—always positive for long options
> - **Behavior**: Peaks at ATM, explodes near expiration
> - **Economic meaning**: "Volatility insurance"—you benefit from moves in either direction
> - **Cost**: You pay for gamma through theta (next section!)
>
> **Building Block**: Gamma is your friend when the stock moves. But there's no free lunch in finance...

> **🔄 Transition: The Price of Convexity**
>
> **The Question**: If gamma is so great (you make money from moves in *either* direction), why doesn't everyone just buy tons of options?
>
> **The Answer**: Because you pay for gamma through theta. Every day that passes, your option loses value. High gamma options have high theta—they bleed money fast when nothing happens.
>
> **The Trade-Off**: Remember the gamma-theta seesaw from Section 12.1.2? Now we'll quantify exactly how much you pay for that convexity...

---

### 12.1.5: Theta (Θ) - The Time Decay
<a id="section-12-1-5-theta-the-time-decay"></a>

**Mathematical Definition**: Theta is the partial derivative of the option price with respect to time:

$$\Theta = \frac{\partial V}{\partial t}$$

**The Complete Derivation**: For a European call option, theta can be derived analytically:

$$\Theta_{call} = -\frac{S\phi(d_1)\sigma}{2\sqrt{T-t}} - rKe^{-r(T-t)}\Phi(d_2)$$

where $\phi(d_1)$ is the standard normal probability density function.

**Mathematical Derivation Steps**:
1. **Start with Black-Scholes**: $C = S\Phi(d_1) - Ke^{-r(T-t)}\Phi(d_2)$
2. **Take partial derivative with respect to t**: $\frac{\partial C}{\partial t} = S\frac{\partial \Phi(d_1)}{\partial t} - K\frac{\partial}{\partial t}[e^{-r(T-t)}\Phi(d_2)]$
3. **Apply chain rule**: $\frac{\partial \Phi(d_1)}{\partial t} = \phi(d_1) \cdot \frac{\partial d_1}{\partial t}$
4. **Calculate $\frac{\partial d_1}{\partial t}$**: $\frac{\partial d_1}{\partial t} = \frac{1}{2\sigma\sqrt{T-t}} \cdot \frac{r + \frac{1}{2}\sigma^2}{\sigma\sqrt{T-t}}$
5. **Simplify**: $\Theta = -\frac{S\phi(d_1)\sigma}{2\sqrt{T-t}} - rKe^{-r(T-t)}\Phi(d_2)$

**The Economic Intuition**: Theta represents the "time decay" of an option. Every day that passes, the option loses some of its time value because there's less time for the stock to move in your favor.

**Why Theta is Usually Negative**:
- **Mathematical reason**: Time appears in the denominator of $d_1$ and $d_2$
- **Economic reason**: Options lose value as expiration approaches
- **Trading implication**: Time is the enemy of option buyers, friend of option sellers

**Sign Conventions and Economic Logic**:
- **Long call/put**: Θ < 0 (lose value over time)
  - *Why*: Less time for favorable moves
  - *As time passes*: Option becomes less valuable
- **Short call/put**: Θ > 0 (gain value over time)
  - *Why*: Less time for unfavorable moves
  - *As time passes*: Option becomes less valuable to buyer

**Theta Behavior Across Moneyness**:

**At-The-Money (S ≈ K)**:
- **Theta is most negative**: Maximum time decay
- **Mathematical reason**: ATM options have the most time value
- **Economic reason**: Most uncertainty about final outcome
- **Typical values**: Θ ≈ -USD 0.20 to -USD 0.50 per day (1 week), -USD 0.05 to -USD 0.15 per day (1 month)

**In-The-Money (S > K for calls)**:
- **Theta is less negative**: Less time decay
- **Mathematical reason**: ITM options have less time value
- **Economic reason**: More certain to finish in-the-money
- **Typical values**: Θ ≈ -USD 0.01 to -USD 0.05 per day

**Out-of-The-Money (S < K for calls)**:
- **Theta is less negative**: Less time decay
- **Mathematical reason**: OTM options have less time value
- **Economic reason**: More certain to expire worthless
- **Typical values**: Θ ≈ -USD 0.01 to -USD 0.05 per day

**Deep ITM/OTM**:
- **Theta approaches zero**: Minimal time decay
- **Mathematical reason**: Deep options have minimal time value
- **Economic reason**: Almost certain in their outcome
- **Typical values**: Θ ≈ -USD 0.001 to -USD 0.01 per day

**The Theta-Gamma Relationship**: From the Black-Scholes PDE:

$$\Theta \approx -\frac{1}{2}\sigma^2 S^2 \Gamma$$

**Mathematical Derivation**: This relationship comes from the Black-Scholes PDE:

$$\frac{\partial V}{\partial t} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2} + rS\frac{\partial V}{\partial S} = rV$$

Rearranging: $\Theta + \frac{1}{2}\sigma^2 S^2 \Gamma + rS\Delta = rV$

For ATM options where $\Delta \approx 0.5$ and $r$ is small: $\Theta \approx -\frac{1}{2}\sigma^2 S^2 \Gamma$

**Economic Interpretation**: "You pay for gamma through theta." The more convexity (gamma) you own, the more time decay (theta) you pay.

> **📚 Deeper Dive**
> The identity $\Theta + \tfrac{1}{2}\sigma^2 S^2 \Gamma + rS\Delta = rV$ follows from the Black–Scholes PDE and serves as a consistency check for analytic or numerical Greeks. [Source: Hull, Options, Futures and Other Derivatives, Ch. 15–19]

**Detailed Example**: Consider the Apple call option from before:
- **Current parameters**: S = USD 150, K = USD 155, T = 1 month, σ = 25%, r = 3%
- **Calculate theta**: $\Theta = -\frac{150 \times 0.370 \times 0.25}{2 \times \sqrt{0.0833}} - 0.03 \times 155 \times e^{-0.03 \times 0.0833} \times 0.325 \approx -0.07$ per day

**What this means**:
- **Daily decay**: Option loses USD 0.07 per day
- **Weekly decay**: Option loses USD 0.07 × 7 = USD 0.49 per week
- **Monthly decay**: Option loses USD 0.07 × 30 = USD 2.10 per month

**Theta and Time Decay Acceleration**: Theta changes dramatically as expiration approaches:
- **Far from expiration**: Theta is relatively constant
- **Near expiration**: Theta accelerates exponentially
- **At expiration**: Theta → -∞ for ATM options

**Mathematical reason**: $\Theta \propto \frac{1}{\sqrt{T-t}}$, so as $T-t \to 0$, $|\Theta| \to \infty$.

**The Decay Profile**: Plot theta vs time to expiration:
- **1 month to expiry**: Θ ≈ -USD 0.05 per day
- **1 week to expiry**: Θ ≈ -USD 0.20 per day
- **1 day to expiry**: Θ ≈ -USD 0.50 per day
- **At expiry**: Θ → -∞

**Theta and Volatility**: Theta depends on volatility:
- **High volatility**: More negative theta (more time value to decay)
- **Low volatility**: Less negative theta (less time value to decay)
- **This is why**: Volatility affects the "amount" of time value

**The Trading Implications**:
- **For option buyers**: Theta is the daily cost of owning options
- **For option sellers**: Theta is the daily income from selling options
- **For hedgers**: Theta must be considered in PnL attribution
- **For market makers**: Theta affects inventory management

---

> **✅ What We Just Learned About Theta**
>
> - **Core concept**: Theta is time decay (∂V/∂t)—usually negative for long options
> - **Key relationship**: Θ ≈ -½σ²S²Γ (you pay for gamma through theta)
> - **Behavior**: Most negative for ATM options, accelerates near expiration
> - **Economic meaning**: The "rent" you pay for owning optionality
> - **Profile**: Slow at first, then exponential near expiration
>
> **Building Block**: We've covered directional risk (delta), convexity (gamma), and time decay (theta). But what about market *expectations* of future volatility?

> **🔄 Transition: From Realized to Implied Volatility**
>
> **So Far**: We've focused on how options behave when the stock *actually moves* (delta, gamma) and when time passes (theta).
>
> **But What About**: What if the market's *expectations* about future volatility change? Even if the stock doesn't move and time doesn't pass significantly, your option value can change dramatically.
>
> **Enter Vega**: This is sensitivity to **implied volatility**—what the market *thinks* will happen, not what actually happens. In a volatility repricing, vega can dominate daily PnL even if spot barely moves. Let's see why...

---

### 12.1.6: Vega (ν) - The Volatility Risk
<a id="section-12-1-6-vega-the-volatility-risk"></a>

**Definition**: Vega measures how much the option price changes for a small change in implied volatility. If volatility is quoted in decimals (e.g., 25% = 0.25), then a **1 vol-point** move corresponds to $\Delta\sigma = 0.01$.

$$\nu = \frac{\partial V}{\partial \sigma}$$

**The Intuition**: Vega is your "volatility exposure." High vega means you're betting on volatility changes.

**Sign Conventions**:
- **Long options**: ν > 0 (benefit from volatility increases)
- **Short options**: ν < 0 (lose from volatility increases)

**Scaling (order-of-magnitude)**: In Black–Scholes (no dividends),

$$\nu = S \phi(d_1) \sqrt{T-t}.$$

For an at-the-money option, $d_1$ is often near 0, so $\phi(d_1)\approx \phi(0)\approx 0.4$ and **vega scales like** $\nu \approx 0.4 \cdot S \sqrt{T-t}$. Longer-dated options typically have much larger vega than near-dated options.

> **📏 Units Note**  
> Some systems quote “vega per 1.00 volatility” (i.e., per 100 vol points), while others quote “vega per 1 vol point”. Always check the unit before doing PnL attribution.

**Key Distinction**: 
- **Vega** measures sensitivity to **implied volatility** (market's expectation)
- **Gamma** measures sensitivity to **realized volatility** (actual stock movement)

---

### 12.1.7: Rho (ρ) - The Interest Rate Risk

**Definition**: Rho measures how much the option price changes when the risk-free rate changes by 1%.

$$\rho = \frac{\partial V}{\partial r}$$

**The Intuition**: Rho is your "interest rate exposure." For most options, rho is small and rarely hedged.

**Typical Values**:
- **Long-dated options**: ρ ≈ USD 0.01 to USD 0.10 per 1% rate change
- **Short-dated options**: ρ ≈ USD 0.001 to USD 0.01 per 1% rate change

**When Rho Matters**:
- **Long-dated options** (1+ years)
- **High interest rate environments**
- **Currency options** (where rates matter more)

---

### 12.1.8: The Greeks Identity & Behavioral Patterns

#### The Greeks Identity: The Master Relationship

From the Black-Scholes PDE, we have the fundamental relationship:

$$\Theta + \frac{1}{2}\sigma^2 S^2 \Gamma + rS\Delta = rV$$

**What this means**:
- **Theta**: Time decay (usually negative)
- **½σ²S²Γ**: Gamma PnL from volatility (always positive for long options)
- **rSΔ**: Interest on the delta hedge (can be positive or negative)
- **rV**: Interest on the option value (usually positive)

**The Economic Interpretation**: This equation says that the total return from an option position equals the risk-free rate. Any deviation represents arbitrage opportunities.

**Practical Use**: This identity is your sanity check. If your Greeks don't satisfy this relationship, you've made an error.

#### Greeks by Moneyness and Maturity

**ATM Options (S ≈ K)**:
- **Delta**: ≈ 0.5 (calls) or -0.5 (puts)
- **Gamma**: Highest (most convexity)
- **Theta**: Most negative (fastest time decay)
- **Vega**: Highest (most vol sensitivity)

**ITM Options (S > K for calls)**:
- **Delta**: > 0.5 (more stock-like)
- **Gamma**: Lower (less convexity)
- **Theta**: Less negative (slower time decay)
- **Vega**: Lower (less vol sensitivity)

**OTM Options (S < K for calls)**:
- **Delta**: < 0.5 (less stock-like)
- **Gamma**: Lower (less convexity)
- **Theta**: Less negative (slower time decay)
- **Vega**: Lower (less vol sensitivity)

#### Greeks at Expiration: The Final Countdown

As T → 0, Greeks exhibit extreme behavior:

**For ATM options**:
- **Gamma** → ∞ (infinite convexity)
- **Theta** → -∞ (infinite time decay)
- **Delta** → 0 or 1 (binary outcome)

**For ITM options**:
- **Delta** → 1 (becomes stock)
- **Gamma** → 0 (no convexity)
- **Theta** → 0 (no time value)

**For OTM options**:
- **Delta** → 0 (becomes worthless)
- **Gamma** → 0 (no convexity)
- **Theta** → 0 (no time value)

**The Pin Risk**: Near expiration, small stock movements can cause massive gamma changes, making hedging extremely difficult.

---

> **✅ Section 12.1 Complete: Understanding the Greeks**
>
> **What We've Built**:
> - **Comparative framework**: How all five Greeks relate and trade off
> - **Delta** (Δ): Directional exposure and hedge ratio
> - **Gamma** (Γ): Convexity and how delta changes
> - **Theta** (Θ): Time decay—the cost of convexity
> - **Vega** (ν): Sensitivity to implied volatility expectations
> - **Rho** (ρ): Interest rate sensitivity (usually small)
> - **The Identity**: How they fit together mathematically
>
> **Key Mental Models**:
> - Greeks as your risk dashboard
> - Gamma-theta seesaw (high convexity = high cost)
> - Delta is the hedge ratio; ITM probability is related but not identical. In BS, the risk-neutral ITM probability is $\mathbb{Q}(\text{ITM})=N(d_2)$.
> - √t relationships for vega and time scaling
>
> **Now we have the tools. Time to use them...**

---

> **💡 Interview Spotlight — Explain the Greeks relationships and the Black-Scholes identity**
>
> **🎯 60-Second Answer**: The Greeks aren't independent—they're linked by the **Black-Scholes identity**: Θ + rS·Δ + ½σ²S²·Γ = r·V. This says that for a delta-hedged portfolio, theta and gamma must balance to grow at the risk-free rate (no-arbitrage). Economically: **gamma is your friend** (benefit from moves) but **theta is your enemy** (time decay cost). High gamma options have high theta—there's no free lunch. The gamma-theta trade-off is the fundamental economics of options.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. Start with Black-Scholes PDE: V_t + ½σ²S²V_SS + rSV_S = rV
> 2. Identify Greeks: Θ = V_t (theta), Γ = V_SS (gamma), Δ = V_S (delta)
> 3. Substitute: Θ + ½σ²S²Γ + rSΔ = rV
> 4. Rearrange: Θ + rSΔ + ½σ²S²Γ = rV (the Greeks identity)
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: What happens for a delta-hedged position (Δ = 0)?  
>   **A**: The identity simplifies to Θ + ½σ²S²Γ = 0, meaning theta exactly offsets gamma. You're trading time decay for convexity
> - **Q**: Why is theta usually negative for long options?  
>   **A**: Because gamma is positive (convexity benefit), theta must be negative to balance the equation—you pay for gamma with theta
> - **Q**: What if I want positive theta?  
>   **A**: Sell options (negative gamma). You collect time decay but suffer from convexity—you lose on big moves
>
> **✓ Sanity Checks** (Do This at the Board):
> - For ATM call with 1 month to expiry: If Γ = 0.03, σ = 25%, S = USD 100, the PDE-derived **annualized** theta is Θ ≈ −½(0.25)²(100)²(0.03) ≈ −USD 9.38/year. Convert to per-calendar-day: ≈ −USD 9.38 / 365 ≈ −USD 0.026/day. (σ is annualized, so the formula's output is dollars *per year*.)
> - Long straddle (both call and put): Γ > 0, Θ < 0—paying theta to collect gamma from either direction
> - Short iron condor: Γ < 0, Θ > 0—collecting theta but exposed to large moves
> - Portfolio Greeks sum linearly: If you have 100 contracts, multiply each Greek by 100
> - Near expiration ATM: Γ→∞, |Θ|→∞ (both explode, maintaining balance)
> - Deep ITM/OTM: Γ≈0, Θ≈0 (no time value, no convexity)
>
> **⚠️ Production Gotcha**: The Greeks identity is a **model/no-arbitrage statement** about instantaneous sensitivities. Your **realized hedging PnL** depends on the realized path (realized variance, jumps/gaps), discrete rebalancing, transaction costs, and how accurately your implied-vol surface matches tradable market quotes. In practice, “theta vs gamma balance” does not guarantee profitability — you need enough realized variance *net of costs*, and you must stress-test gap risk.

---

> **🔄 Major Transition: From Theory to Practice**
>
> **So far**: We've learned *what* each Greek measures and *why* it matters. You can calculate delta, gamma, theta, vega, and rho for any option.
>
> **But here's the challenge**: In Section 12.1, we assumed you could instantly trade any amount at no cost. In reality:
> - Trading has **transaction costs** (bid-ask spread, commissions, slippage)
> - Markets are **not continuous** (closed at night, weekends, holidays)
> - You can't trade **infinite size** without moving prices
> - Stocks can **gap** overnight (breaking the continuous assumption)
>
> **Section 12.2**: We'll tackle the hardest problem in option trading—**delta hedging in practice**. You'll learn:
> - How often should you rebalance? (The mathematical optimum)
> - How to decompose PnL into Greek components
> - What transaction costs do to hedging effectiveness
> - When delta hedging fails completely (and what to do)
>
> **The Reality**: Perfect hedging is impossible. But understanding the trade-offs makes you a better trader. Let's bridge theory and practice...

---

## Section 12.2: Delta Hedging in Practice

#### The Hedging Dilemma: Theory vs Reality

**The Theoretical Foundation**: The Black-Scholes model assumes continuous trading, which means you can rebalance your hedge every instant to maintain delta neutrality. In this idealized world, delta hedging should eliminate all directional risk.

**The Mathematical Basis**: The self-financing portfolio condition states that:

$$d\Pi = \Delta \cdot dS + \phi \cdot dB$$

where $\Pi$ is the portfolio value, $\Delta$ is the number of shares, and $\phi$ is the number of bonds. For perfect hedging, we need $\Delta = \frac{\partial V}{\partial S}$ at all times.

**The Reality Check**: In practice, continuous trading is impossible. You face multiple constraints:

**Transaction Costs**: Every trade has a cost:
- **Bid-ask spreads**: The difference between buying and selling prices
- **Market impact**: Large trades move prices against you
- **Commission fees**: Brokerage costs per trade
- **Slippage**: The difference between expected and actual execution prices

**Market Microstructure Constraints**:
- **Trading hours**: Markets are closed overnight, weekends, holidays
- **Liquidity limits**: Can't trade infinite size without moving prices
- **Execution delays**: Orders take time to fill, especially large ones
- **Price gaps**: Stocks can jump between trades, breaking the continuous assumption

**The Fundamental Question**: How often should you rebalance? The answer depends on the trade-off between hedging effectiveness and transaction costs.

---

### 12.2.1: Static vs Dynamic Hedging

> **🎯 Quick Summary**
>
> **For beginners**: Static hedging = set it and forget it (cheap but risky). Dynamic hedging = constantly rebalance (expensive but safer). The sweet spot is somewhere in between.
>
> **For practitioners**: Optimal rebalancing frequency $f^* \propto \frac{|\Gamma| \sigma S}{\sqrt{c}}$. Double your gamma or volatility? Rebalance 2× more often.
>
> **For experts**: The discrete hedging error scales as $1/\sqrt{n}$ where n is rebalancing frequency, not linearly. This is why transaction costs matter less than intuition suggests at high frequencies.

#### Rebalancing Strategies: The Core Trade-Off

The central question in delta hedging is: **how often should you rebalance your hedge?** This decision involves balancing hedging effectiveness against transaction costs.

> **💭 Think About It**
>
> If you rebalance twice as often, does your hedging error get cut in half?
>
> **Surprising answer**: No! The error scales with 1/√n, not 1/n. Rebalancing 4× as often only cuts error in half. This square-root relationship comes from the central limit theorem and is why ultra-high-frequency hedging has diminishing returns.
>
> **Practical implication**: Going from daily to hourly rebalancing (24× frequency) only reduces error by √24 ≈ 4.9×, not 24×. But transaction costs increase 24×! This is why the optimal frequency exists.

#### The Mathematical Framework for Optimal Rebalancing

Let's derive the optimal rebalancing frequency mathematically.

**Step 1: Define the Hedging Error**
The hedging error over a time interval $\Delta t$ is:

$$\text{Error} = \int_t^{t+\Delta t} [\Delta(u) - \Delta(t)] dS(u)$$

**Step 2: Calculate the Expected Squared Error**

$$E[\text{Error}^2] = E\left[\left(\int_t^{t+\Delta t} [\Delta(u) - \Delta(t)] dS(u)\right)^2\right]$$

**Step 3: Use Itô's Lemma**
Since $\Delta = \frac{\partial V}{\partial S}$, we have:

$$d\Delta = \frac{\partial \Delta}{\partial S} dS + \frac{\partial \Delta}{\partial t} dt + \frac{1}{2}\frac{\partial^2 \Delta}{\partial S^2} (dS)^2$$

**Step 4: Simplify Using Greeks**

$$d\Delta = \Gamma \cdot dS + \text{Charm} \cdot dt + \text{higher order terms}$$

**Step 5: Calculate the Variance**

$$E[\text{Error}^2] \approx C \Gamma^2   \sigma^2   S^2   \Delta t$$

**The Key Insight**: The hedging error is proportional to $\Gamma^2 \sigma^2 S^2   \Delta t$. This means:
- **Higher gamma** → More frequent rebalancing needed
- **Higher volatility** → More frequent rebalancing needed
- **Longer intervals** → Larger hedging errors

**The Cost-Benefit Analysis**: The total cost of hedging is:

$$\text{Total Cost} = \text{Hedging Error} + \text{Transaction Costs}$$

**Hedging Error**: $\propto \Gamma^2 \sigma^2 S^2   \Delta t$
**Transaction Costs**: $\propto \frac{c}{\Delta t}$ (where $c$ is cost per trade)

**The Optimization Problem**: Minimize total cost with respect to $\Delta t$:

$$\frac{d}{d(\Delta t)}\left[A \Delta t + \frac{c}{\Delta t}\right] = 0, \quad \text{with } A \propto \Gamma^2 \sigma^2 S^2$$

**The Solution**: The optimal rebalancing frequency is:

$$f^* = \frac{1}{\Delta t^*} = \sqrt{\frac{A}{c}} \propto \frac{|\Gamma| \sigma S}{\sqrt{c}}$$

**Practical Interpretation**:
- **High gamma positions**: Rebalance more frequently
- **High volatility markets**: Rebalance more frequently
- **High transaction costs**: Rebalance less frequently
- **Large positions**: Rebalance more frequently

#### Hedging Strategy Comparison

#### **Static Hedging**: Set and Forget

**The Strategy**: Calculate delta once, set up the hedge, and never rebalance.

**Example**: You sell 100 call options with Δ = 0.5. You buy 50 shares of stock and hold them until expiration.

**Pros**:
- **Low transaction costs** (only one trade)
- **Simple to implement**
- **No timing decisions**

**Cons**:
- **Delta changes** as stock moves and time passes
- **Hedge becomes ineffective** over time
- **Large PnL swings** possible

**When to Use**: Short-term positions, high transaction cost environments, or when you expect minimal stock movement.

#### **Dynamic Hedging**: Continuous Rebalancing

**The Strategy**: Rebalance your hedge whenever delta changes by a threshold amount.

**Example**: You sell 100 call options. You start with 50 shares (Δ = 0.5). When stock moves and delta becomes 0.6, you buy 10 more shares. When delta becomes 0.4, you sell 10 shares.

**Pros**:
- **Maintains delta neutrality**
- **Reduces PnL volatility**
- **More precise risk management**

**Cons**:
- **High transaction costs** (many trades)
- **Execution risk** (slippage, delays)
- **Complex to implement**

**When to Use**: Long-term positions, liquid markets, or when precision matters more than cost.

---

> **✅ What We Just Learned: Static vs Dynamic Hedging**
>
> - **Core insight**: Optimal rebalancing frequency $f^* \propto \sqrt{\Gamma\sigma^2/c}$
> - **Key trade-off**: Hedging effectiveness vs transaction costs
> - **Surprising result**: Error scales with √n, not n (diminishing returns to frequency)
> - **Practical choices**: Static (set and forget) vs dynamic (continuous)
>
> Note (units): When costs are dollar-per-share, the dimensional form is $f^* \propto |\Gamma| \sigma S/\sqrt{c}$; the shorthand above assumes normalized units and omits S.
> **Building Block**: Now we know *when* to rebalance. Next question: When you do rebalance, how do you know if you're making or losing money? What's driving your PnL?

> **🔄 Transition: Understanding Your PnL**
>
> **The Problem**: Your option position made USD 10,000 today. But why?
> - Was it the stock move? (Delta)
> - Was it convexity? (Gamma)
> - Was it time decay? (Theta)
> - Was it volatility change? (Vega)
> - Or something else?
>
> **Why This Matters**: Without PnL attribution, you're flying blind. You need to know what risks you're taking and what's paying off. Professional traders decompose PnL every single day. Let's learn how...

---

### 12.2.2: PnL Attribution Framework

**The Master Formula**: When you delta hedge an option, your PnL comes from several sources:

$$PnL = \Delta \cdot \Delta S + \frac{1}{2}\Gamma \cdot (\Delta S)^2 + \Theta \cdot \Delta t + \nu \cdot \Delta\sigma + \rho \cdot \Delta r + \text{residual}$$

**The Mathematical Derivation**: This formula comes from the Taylor expansion of the option price:

$$V(S + \Delta S, t + \Delta t, \sigma + \Delta\sigma, r + \Delta r) = V(S,t,\sigma,r) + \frac{\partial V}{\partial S}\Delta S + \frac{\partial V}{\partial t}\Delta t + \frac{\partial V}{\partial \sigma}\Delta\sigma + \frac{\partial V}{\partial r}\Delta r + \frac{1}{2}\frac{\partial^2 V}{\partial S^2}(\Delta S)^2 + \text{higher order terms}$$

**Substituting Greeks**:
- $\frac{\partial V}{\partial S} = \Delta$
- $\frac{\partial V}{\partial t} = \Theta$
- $\frac{\partial V}{\partial \sigma} = \nu$
- $\frac{\partial V}{\partial r} = \rho$
- $\frac{\partial^2 V}{\partial S^2} = \Gamma$

**The Complete PnL Attribution**:

**1. Delta PnL (Δ·ΔS)**: 
- **What it measures**: Direct exposure to stock price movements
- **For long options**: Positive when stock rises, negative when stock falls
- **For short options**: Negative when stock rises, positive when stock falls
- **Hedging goal**: Make this term zero through delta hedging

**2. Gamma PnL (½Γ·(ΔS)²)**:
- **What it measures**: Convexity benefit from stock price movements
- **Mathematical property**: Always positive for long options (convexity benefit)
- **Economic interpretation**: "Volatility insurance" - you benefit from large moves
- **Key insight**: This is why options are valuable - asymmetric payoffs

**3. Theta PnL (Θ·Δt)**:
- **What it measures**: Time decay over the holding period
- **For long options**: Usually negative (lose value over time)
- **For short options**: Usually positive (gain value over time)
- **Economic interpretation**: The "rent" you pay for owning convexity

**4. Vega PnL (ν·Δσ)**:
- **What it measures**: Sensitivity to implied volatility changes
- **For long options**: Positive when volatility increases
- **For short options**: Negative when volatility increases
- **Trading implication**: Volatility bets through options

**5. Rho PnL (ρ·Δr)**:
- **What it measures**: Sensitivity to interest rate changes
- **For long options**: Usually positive (higher rates = higher option values)
- **For short options**: Usually negative (higher rates = higher option values)
- **Practical note**: Usually small for short-dated options

**6. Residual PnL**:
- **Cross-Greeks**: Charm (∂Δ/∂t), Vanna (∂Δ/∂σ), Vomma (∂²V/∂σ²)
- **Model error**: Wrong volatility, interest rates, or other parameters
- **Execution slippage**: Bid-ask spreads, market impact, timing delays
- **Jumps**: Overnight gaps, news events, market disruptions

**The Magic of Delta Hedging**: If you hedge perfectly, the Δ·ΔS term should be zero, leaving only the other terms. This transforms a directional bet into a volatility bet.

**Detailed Example**: Consider a delta-hedged call option position:
- **Position**: Long 1000 call options, short 500 shares (delta hedge)
- **Market move**: Stock +USD 2, time +1 day, volatility +1%
- **Greeks**: Δ = 0.5, Γ = 0.02, Θ = -0.10, ν = 0.25, ρ = 0.01

**PnL Calculation** (using vega quoted *per 1 vol point*, so $\Delta\sigma=+1\\%$ multiplies as 1):
1. **Delta PnL**: 1000 × 0.5 × USD 2 − 500 × USD 2 = USD 1000 − USD 1000 = USD 0 (hedged!)
2. **Gamma PnL**: 1000 × ½ × 0.02 × (USD 2)² = USD 40 (convexity benefit)
3. **Theta PnL**: 1000 × (−0.10) × 1 = −USD 100 (time decay cost)
4. **Vega PnL**: 1000 × 0.25 × 1 = USD 250 (volatility benefit)
5. **Rho PnL**: 1000 × 0.01 × 0 = USD 0 (no rate change)
6. **Residual**: USD 5 (cross-Greeks, execution, etc.)

**Total PnL**: USD 0 + USD 40 − USD 100 + USD 250 + USD 0 + USD 5 = **USD 195**

**The Analysis**:
- **Delta hedge worked**: No directional exposure
- **Gamma helped**: Convexity benefit from the move (+USD 40)
- **Theta hurt**: Time decay cost (−USD 100)
- **Vega dominated**: Volatility increase added +USD 250 — the largest single contributor
- **Net result**: Modest profit, driven by vega; theta was the main offset

**The Key Insight**: Delta hedging eliminates directional risk but exposes you to other risks (time decay, volatility changes, etc.). This is why delta hedging is not a "free lunch" - you're trading one risk for others.

#### Why the ½Γ(ΔS)² Term? The Mathematical Derivation

**The Taylor Expansion**: For any smooth function f(x), we can write:

$$f(x + h) = f(x) + f'(x)h + \frac{1}{2}f''(x)h^2 + \text{higher order terms}$$

**Applied to Option Pricing**: If V(S) is the option value, then:

$$V(S + \Delta S) = V(S) + \frac{\partial V}{\partial S}\Delta S + \frac{1}{2}\frac{\partial^2 V}{\partial S^2}(\Delta S)^2 + \text{higher order terms}$$

**Substituting Greeks**:

$$V(S + \Delta S) = V(S) + \Delta \cdot \Delta S + \frac{1}{2}\Gamma \cdot (\Delta S)^2 + \text{higher order terms}$$

**The PnL**: The change in option value is:

$$\Delta V = \Delta \cdot \Delta S + \frac{1}{2}\Gamma \cdot (\Delta S)^2 + \text{higher order terms}$$

**Why ½, not 1?**: This comes from the Taylor expansion formula. The second derivative term always has a factor of ½.

---

### 12.2.3: Transaction Costs & Hedging Efficiency

**The Cost-Benefit Analysis**: Hedging reduces risk but increases costs. You need to find the optimal balance.

**Hedging Efficiency Metrics**:

1. **Variance Reduction**: 
   $\text{Efficiency} = \frac{\text{Var}(\text{unhedged}) - \text{Var}(\text{hedged})}{\text{Var}(\text{unhedged})}$

2. **Sharpe Ratio Improvement**:
   $\mathrm{Improvement} = \frac{SR_h - SR_u}{SR_u}$

3. **Cost-Adjusted Return**:
   $\text{Net Return} = \text{Gross Return} - \text{Transaction Costs}$

**Optimal Rebalancing Frequency**: The theoretical optimum balances hedging effectiveness against transaction costs:

$$f^* \propto \frac{|\Gamma| \sigma S}{\sqrt{c}}$$

Where:
- f* = optimal rebalancing frequency
- Γ = gamma exposure
- σ = volatility
- c = transaction cost per trade

**Practical Guidelines**:
- **High gamma positions**: Rebalance more frequently
- **High transaction costs**: Rebalance less frequently
- **Volatile markets**: Rebalance more frequently
- **Liquid markets**: Rebalance more frequently

---

### 12.2.4: When Delta Hedging Fails

**The Reality Check**: Delta hedging works in theory but often fails in practice.

#### **Failure Mode 1: Jumps and Gaps**

**The Problem**: Delta hedging assumes continuous stock price movements. But stocks can gap (jump) overnight.

**Example**: You're short 1000 call options on a biotech stock. The stock closes at USD 50, but opens at USD 30 the next day (40% gap). Your delta hedge is completely ineffective.

**The Solution**: Use options to hedge options. Buy put options as "gap insurance."

#### **Failure Mode 2: Liquidity Constraints**

**The Problem**: You can't always trade the size you need.

**Example**: You need to sell 100,000 shares to rebalance your hedge, but the market can only absorb 10,000 shares without moving the price.

**The Solution**: 
- **Stagger your trades** over time
- **Use limit orders** to control execution
- **Hedge with options** instead of stock

#### **Failure Mode 3: Correlation Breakdown**

**The Problem**: Your hedge assumes the stock and option move together, but correlations can break down.

**Example**: You hedge SPY options with SPY stock, but during a crisis, the ETF and its underlying stocks can diverge.

**The Solution**: 
- **Monitor correlation** continuously
- **Use multiple hedging instruments**
- **Stress test** your hedges

#### **Failure Mode 4: Model Risk**

**The Problem**: Your Greeks calculations assume the Black-Scholes model is correct, but it's not.

**Example**: You calculate delta using σ = 20%, but realized volatility is 40%. Your hedge is wrong.

**The Solution**:
- **Use realized volatility** for hedging
- **Regularly recalibrate** your model
- **Monitor model performance**

---

> **✅ Section 12.2 Complete: Delta Hedging in Practice**
>
> **What We've Learned**:
> - **Optimal rebalancing**: Balance hedging error vs transaction costs
> - **PnL attribution**: Decompose profits into delta, gamma, theta, vega components
> - **Transaction costs**: Reduce hedging effectiveness, create optimal frequency
> - **Failure modes**: Jumps, liquidity, correlation, model risk
>
> **Key Insights**:
> - Perfect hedging is impossible in reality
> - The optimal exists: $f^* \propto \sqrt{\Gamma\sigma^2/c}$
> - Delta hedging transforms directional risk → volatility risk
> - When hedging fails, use options to hedge options
>
> **The Big Picture**: Delta hedging manages directional risk. But gamma is where the real value (and danger) lies...

> **🔄 Major Transition: From Hedging to Convexity Trading**
>
> **In Section 12.2**: We learned how to *eliminate* delta risk through hedging. The goal was to be delta-neutral.
>
> **But here's the opportunity**: When you're delta-hedged, you're not risk-free. You have:
> - **Gamma exposure**: Benefit from moves in either direction
> - **Theta exposure**: Lose money as time passes
> - **Net effect**: You're trading volatility, not direction
>
> **Section 12.3**: We'll explore gamma trading strategies:
> - **Why gamma is valuable**: The convexity premium
> - **Gamma scalping**: How professionals monetize realized volatility
> - **Risk management**: Why firms cap gamma exposure
> - **Pin risk**: The expiration nightmare
>
> **The Philosophy Shift**: Stop thinking "which way will the stock move?" Start thinking "how much will it move?" That's the gamma trader's mindset...

---

## Section 12.3: Gamma and Convexity

### 12.3.1: The Convexity Premium

#### Why Gamma Matters: The Source of Asymmetric Payoffs

**The Fundamental Insight**: Gamma is the source of the "convexity premium" in options. When you own an option, you benefit from large stock movements in either direction.

**The Mathematical Foundation**: The gamma PnL term comes from the second-order term in the Taylor expansion:

$$PnL_{gamma} = \frac{1}{2}\Gamma \cdot (\Delta S)^2$$

**Why This Term is Always Positive for Long Options**:
- **Γ > 0** for long options (convexity)
- **($\Delta S$)^2 ≥ 0** always (squared term)
- **Result**: Long options always benefit from gamma, regardless of direction

**The Economic Intuition**: Think of gamma as "volatility insurance." You pay for this insurance through theta (time decay), but you collect when the stock moves.

**The Mathematical Proof**: Let's prove why gamma is always positive for long options.

**Step 1: Start with the Black-Scholes formula**

$$C = S\Phi(d_1) - Ke^{-r(T-t)}\Phi(d_2)$$

**Step 2: Calculate the first derivative (delta)**

$$\Delta = \frac{\partial C}{\partial S} = \Phi(d_1)$$

**Step 3: Calculate the second derivative (gamma)**

$$\Gamma = \frac{\partial^2 C}{\partial S^2} = \frac{\partial \Phi(d_1)}{\partial S} = \phi(d_1) \cdot \frac{\partial d_1}{\partial S}$$

**Step 4: Calculate $\frac{\partial d_1}{\partial S}$**

$$d_1 = \frac{\ln(S/K) + (r + \frac{1}{2}\sigma^2)(T-t)}{\sigma\sqrt{T-t}}$$

$$\frac{\partial d_1}{\partial S} = \frac{1}{S\sigma\sqrt{T-t}}$$

**Step 5: Combine the results**

$$\Gamma = \frac{\phi(d_1)}{S\sigma\sqrt{T-t}}$$

**Step 6: Analyze the sign**
- $\phi(d_1) \gt 0$ (probability density is always positive)
- $S \gt 0$ (stock price is positive)
- $\sigma \gt 0$ (volatility is positive)
- $\sqrt{T-t} \gt 0$ (time to expiration is positive)

**Conclusion**: $\Gamma \gt 0$ for all long options, regardless of moneyness.

**The Convexity Benefit in Detail**: Let's see exactly how gamma helps you.

**Scenario 1: Stock moves up by USD 5**
- **Delta PnL**: $\Delta \times USD 5$ (linear benefit)
- **Gamma PnL**: $\frac{1}{2}\Gamma \times (USD 5)^2$ (quadratic benefit)
- **Total PnL**: Linear + Quadratic (amplified benefit)

**Scenario 2: Stock moves down by USD 5**
- **Delta PnL**: $\Delta \times (-USD 5)$ (linear loss)
- **Gamma PnL**: $\frac{1}{2}\Gamma \times (-USD 5)^2$ (quadratic benefit)
- **Total PnL**: Linear loss + Quadratic benefit (reduced loss)

**The Asymmetric Advantage**: This is why options are valuable - you get asymmetric payoffs:
- **Limited downside**: Gamma reduces your losses when stock moves against you
- **Unlimited upside**: Gamma amplifies your gains when stock moves in your favor
- **Net effect**: You benefit from volatility regardless of direction

#### The Convexity Benefit: A Detailed Example

**The Setup**: You own 100 call options on Apple stock:
- Stock price: S = USD 150
- Strike price: K = USD 150 (ATM)
- Time to expiry: T = 1 month
- Volatility: σ = 25%
- Delta: Δ = 0.5
- Gamma: Γ = 0.02

**Scenario 1: Stock moves +USD 5 (from USD 150 to USD 155)**
- **Delta PnL**: 0.5 × USD 5 = USD 2.50 per option
- **Gamma PnL**: ½ × 0.02 × (USD 5)² = USD 0.25 per option
- **Total PnL**: USD 2.50 + USD 0.25 = USD 2.75 per option

**Scenario 2: Stock moves -USD 5 (from USD 150 to USD 145)**
- **Delta PnL**: 0.5 × (-USD 5) = -USD 2.50 per option
- **Gamma PnL**: ½ × 0.02 × (-USD 5)² = USD 0.25 per option
- **Total PnL**: -USD 2.50 + USD 0.25 = -USD 2.25 per option

**The Key Insight**: In both scenarios, you benefit from gamma. Even when the stock moves against you, gamma reduces your loss.

**The Magic**: This is why options are valuable. You get asymmetric payoffs—limited downside, unlimited upside.

---

### 12.3.2: Gamma Scalping Mechanics

#### Gamma Scalping: The Professional's Game

**What is Gamma Scalping?**: A sophisticated trading strategy where you profit from gamma by delta hedging your options. It's the bread and butter of professional market makers and volatility traders.

**The Strategy Mechanics**:
1. **Buy options** (long gamma position)
2. **Delta hedge** with stock (eliminate directional risk)
3. **Rebalance** as stock moves (maintain delta neutrality)
4. **Profit** from the gamma PnL (convexity benefit)

**The Mathematical Foundation**: Let's derive the complete PnL formula for gamma scalping.

**Step 1: Define the Strategy**
- **Long options**: N options with gamma Γ
- **Delta hedge**: Short N×Δ shares
- **Rebalancing**: Adjust hedge when delta changes

**Step 2: Calculate the PnL Components**

**Gamma PnL**: From the Taylor expansion:

$$PnL_{gamma} = \frac{1}{2}\Gamma \cdot (\Delta S)^2$$

**Theta PnL**: Time decay cost:

$$PnL_{theta} = \Theta \cdot \Delta t$$

**Transaction Costs**: Cost of rebalancing:

$$PnL_{costs} = n \cdot c$$

where n = number of rebalancing trades, c = cost per trade.

**Step 3: Aggregate Over Time Period T**

**Total Gamma PnL**: Sum over all price movements:

$$PnL_{gamma} = \frac{1}{2}\Gamma \sum_{i=1}^{n} (\Delta S_i)^2$$

**Total Theta PnL**: Time decay over the period:

$$PnL_{theta} = \Theta \cdot T$$

**Total Transaction Costs**: Cost of all rebalancing:

$$PnL_{costs} = n \cdot c$$

**Step 4: Use Quadratic Variation**

**The Key Insight**: The sum of squared price movements is related to realized volatility:

$$\sum_{i=1}^{n} (\Delta S_i)^2 \approx \sigma_{realized}^2 S^2 T$$

**The Complete PnL Formula**: For a perfectly hedged long-gamma scalping strategy ($\Theta \lt 0$ for the long option, so $|\Theta|$ is the daily decay magnitude):

$$E[PnL] = \frac{1}{2}\Gamma \sigma_{realized}^2 S^2 T - |\Theta| \cdot T - n \cdot c$$

**The Break-Even Analysis**: You profit when:

$$\frac{1}{2}\Gamma \sigma_{realized}^2 S^2 T \gt |\Theta| \cdot T + n \cdot c$$

**Solving for break-even volatility (over horizon T)**:

$$\sigma_{breakeven} = \sqrt{\frac{2 (|\Theta| + n c/T)}{\Gamma S^2}}$$

> **🔎 Units Note**  
> $\sigma_{breakeven}$ refers to volatility over the horizon T; if using annualized inputs, convert T to years and $\Theta$ and costs to the same time basis. [Source: Tools for Computational Finance]

**The Economic Interpretation**: 
- **Gamma benefit**: $\frac{1}{2}\Gamma \sigma_{realized}^2 S^2 T$ (quadratic in volatility)
- **Theta cost**: $|\Theta| \cdot T$ (linear in time)
- **Transaction cost**: $n \cdot c$ (linear in number of trades)

**The Key Insight**: Gamma scalping profits are quadratic in volatility, but costs are linear. This creates a "volatility threshold" below which the strategy loses money.

**When Gamma Scalping Works**:
- **High realized volatility**: More than break-even level
- **Frequent rebalancing**: Capture more gamma PnL
- **Low transaction costs**: Reduce the cost burden
- **Liquid markets**: Easy to rebalance without slippage

**When Gamma Scalping Fails**:
- **Low realized volatility**: Below break-even level
- **High transaction costs**: Eat into profits
- **Illiquid markets**: Hard to rebalance efficiently
- **Jumps and gaps**: Break the continuous hedging assumption

> **📖 Illustrative Scenario: Long Gamma During a Volatile Episode**
>
> All numbers in this box are **toy numbers** meant to illustrate how a long-gamma book is “paid” by realized variance and “taxed” by theta and costs. Do not treat them as historical data.
>
> **Toy setup**:
> - **Underlying**: a high-beta single-name equity
> - **Position**: long 100 ATM 1-month calls (or a straddle), delta-hedged intraday
> - **Implied vol**: high
> - **Realized vol**: higher than implied over the holding window
> - **Execution**: frequent re-hedging with transaction costs/slippage
>
> **Toy PnL decomposition (4 weeks)**:
> - **Gamma capture**: +USD 127,000
> - **Theta**: -USD 70,000
> - **Costs/slippage**: -USD 15,000
> - **Net**: +USD 42,000
>
> **Key lesson**: Gamma scalping can work when the realized variance delivered exceeds what you paid in implied variance, **after costs**. But gaps, liquidity, and event risk can dominate.

**The Professional's Edge**: Successful gamma scalpers:
- **Use sophisticated models** to predict optimal rebalancing times
- **Minimize transaction costs** through smart execution  
- **Monitor volatility forecasts** to time their entries
- **Diversify across multiple underlyings** to reduce concentration risk
- **Set stop-losses on vega**: Exit if implied vol collapses (realized may follow)

---

> **💡 Interview Spotlight — Explain gamma scalping and when it's profitable**
>
> **🎯 60-Second Answer**: **Gamma scalping** is the strategy of buying options (long gamma), delta-hedging them, and profiting from the convexity as the stock moves. The PnL formula is: PnL = ½Γσ²_realized·S²T - |Θ|T - transaction costs. You profit when **realized volatility exceeds breakeven volatility**: σ_breakeven = √(2|Θ|/ΓS²). The key insight: gamma PnL is **quadratic in volatility** while theta cost is linear, so if the stock moves enough, gamma wins. But if realized vol is below implied, you lose money every day through theta bleed.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. Buy N call options: pay premium, get gamma Γ > 0, pay theta Θ < 0 daily
> 2. Delta-hedge: short Δ shares to eliminate directional risk; rebalance as stock moves
> 3. Gamma PnL from moves: ½Γ(ΔS)² accumulates to ½Γσ²_realized·S²T over time T
> 4. Net PnL: Gamma benefit - Theta cost - Rebalancing costs → profitable if realized > breakeven vol
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Why is gamma PnL always positive for long gamma?  
>   **A**: Because gamma PnL = ½Γ(ΔS)² and the square makes it positive regardless of direction—you profit from volatility, not direction
> - **Q**: How often should you rebalance?  
>   **A**: There’s a trade-off: rebalance more often reduces hedging error, but increases transaction costs and slippage. The “optimal” frequency depends on volatility, your gamma profile, liquidity, and costs; in practice you stress-test a few rules (time-based and threshold-based) and choose one that is robust.
> - **Q**: What kills gamma scalping strategies?  
>   **A**: Three things: (1) realized vol below implied, (2) gaps/jumps that break continuous hedging, (3) high transaction costs eating profits
>
> **✓ Sanity Checks** (Do This at the Board):
> - ATM call, S=USD 100, Γ=0.03, |Θ|=USD 10 / **year** (≈ USD 0.027 / calendar day), σ_implied=25%: breakeven σ_realized = √(2|Θ|/(ΓS²)) = √(2×10/(0.03×100²)) ≈ 0.258 ≈ 26% annualized. (σ and |Θ| must share the same time basis — both annualized here.)
> - If realized vol is 30% > 26% breakeven → profitable; if 20% < 26% → losing money
> - 1% daily stock moves (ΔS = USD 1): Gamma PnL = ½×0.03×1² = USD 0.015 per option per move
> - Over 20 trading days with one such move per day: total gamma PnL ≈ 20 × 0.015 = USD 0.30, vs theta cost ≈ USD 0.027 × 20 ≈ USD 0.55 per option — net loss because daily moves were too small (1% < ~1.6% required)
> - Transaction-cost rule of thumb: USD 0.01 per share × 100 shares × 20 rebalances = USD 20 of costs per contract; eats into gamma capture
> - Higher gamma lowers the breakeven *implied* variance, but it also increases gap/pin risk near expiry.
>
> **⚠️ Production Gotcha (Gap Risk)**: The textbook derivation assumes continuous paths and continuous hedging. In reality, prices **gap** (weekends, announcements) and you cannot rebalance at intermediate prices. Always stress-test long-gamma books under discrete hedging and gap scenarios (e.g., ±5–10% overnight moves) and include slippage/market impact.

---

### 12.3.3: Gamma Risk Management

**The Problem**: High gamma positions can be extremely dangerous.

**Why Firms Cap Gamma Exposure**:
1. **Pin Risk**: Near expiration, gamma explodes
2. **Hedging Difficulty**: High gamma requires frequent rebalancing
3. **Transaction Costs**: More rebalancing = higher costs
4. **Execution Risk**: Can't always trade when you need to

**Gamma Limits (Policy-Dependent)**: Limits are often expressed in “PnL per 1% move” units (since gamma PnL scales like $(\Delta S)^2$). The actual thresholds depend on mandate, liquidity, and hedging capacity. Example placeholders:
- **Individual position**: |Γ| < *X* per 1% move
- **Portfolio**: |Γ| < *Y* per 1% move
- **Desk**: |Γ| < *Z* per 1% move

**Managing High Gamma**:
1. **Close positions** before expiration
2. **Use spreads** to reduce gamma
3. **Hedge with options** instead of stock
4. **Set stop-losses** on gamma exposure

### Pin Risk: The Expiration Nightmare

**What is Pin Risk?**: The risk that an option expires exactly at-the-money, making it impossible to hedge.

**The Mathematical Reason**: As T → 0, gamma → ∞ for ATM options:

$$\Gamma \approx \frac{1}{S\sigma\sqrt{2\pi T}}$$

**The Practical Problem**:
- As expiration approaches, gamma concentrates near the strike.
- Near the close, you have limited time/liquidity to adjust hedges.
- A small move around the strike can create a large assignment swing.

**Illustrative scenario (toy numbers)**:
- **Friday close**: stock at USD 150.00, strike USD 150.00, short 1000 call contracts
- **Monday open**: stock at USD 152.00 (gap)
- If assigned on all calls, you deliver $1000 \times 100 = 100{,}000$ shares at USD 150 while the stock trades at USD 152, implying a loss of about USD 200,000 (ignoring hedges/fees).

**Solutions**:
1. **Close positions** before expiration
2. **Use spreads** to limit exposure
3. **Hedge with options** that expire later
4. **Set position limits** near expiration

---

> **💡 Interview Spotlight — Explain pin risk and why it's dangerous**
>
> **🎯 60-Second Answer**: **Pin risk** is the risk that an option expires exactly at-the-money, creating uncertainty about exercise/assignment and leaving you with very large, hard-to-hedge gamma exposure. Mathematically, as $T\to 0$, ATM gamma grows like $1/\sqrt{T}$ (under Black–Scholes), so tiny stock moves create large delta swings. Practically: if you're short 10,000 ATM calls that expire Friday at USD 100 strike and the stock closes at USD 100.00, you don’t know final assignment until after the cutoff. If the stock gaps Monday, you can be exposed. A common risk control is to reduce ATM gamma into expiration.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. Show gamma formula: Γ = φ(d₁)/(S·σ√T) where φ is standard normal PDF
> 2. As T→0 for ATM option (S=K): d₁→0, so φ(d₁)→φ(0) = 1/√(2π) ≈ 0.4
> 3. Therefore Γ → 0.4/(S·σ√T) → ∞ as T→0 (gamma explodes)
> 4. Delta swing from USD 1 move: ΔΔ = Γ·ΔS → ∞ (unhedgeable position risk)
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: What's the worst-case scenario with pin risk?  
>   **A**: Short 10k ATM calls, stock closes exactly at strike Friday. You think 50% will be exercised. Actually 100% are exercised. Monday you're short 1M shares unhedged, stock gaps up 3%, you lose USD 3M instantly
> - **Q**: How do market makers manage pin risk?  
>   **A**: Three ways: (1) close all ATM positions by Thursday, (2) use spreads to cap gamma, (3) hedge with next-expiry options to carry exposure forward
> - **Q**: Why can't you just hedge the delta?  
>   **A**: Because gamma can be so high near expiry that by the time you calculate and execute a hedge, delta has already moved. Hedging lag and discrete trading matter.
>
> **✓ Sanity Checks** (Do This at the Board):
> - Under Black–Scholes, ATM gamma behaves like $\Gamma \approx 1/(S\sigma\sqrt{2\pi T})$, so shrinking $T$ by a factor of 100 increases gamma by a factor of 10.
> - Delta swing from a move $\Delta S$ is $\Delta\Delta \approx \Gamma \cdot \Delta S$; multiply by contracts × multiplier to get share-equivalents.
> - Even small close-to-open gaps can create large hedge adjustments when gamma is concentrated near the strike.
>
> **⚠️ Production Gotcha (Assignment Uncertainty)**: Near expiry, exercise/assignment is operationally messy: holders may not exercise even if slightly ITM, cutoffs vary, and you only learn final assignment after the close. Treat the close-to-close window as jump risk; build procedures (closing concentrated gamma, hedging with next-expiry options, tracking exercise notices) rather than relying on a “perfectly hedged” narrative.

---

## Section 12.4: Theta and Time Decay

### 12.4.1: The Cost of Convexity

#### Understanding Theta: The Rent for Gamma

**The Economic Intuition**: Theta is the "rent" you pay for owning gamma (convexity). The more convexity you own, the more time decay you pay.

**The Mathematical Relationship**: From the Black-Scholes PDE:

$$\Theta \approx -\frac{1}{2}\sigma^2 S^2 \Gamma$$

**Translation**: Theta is proportional to gamma. High gamma = high theta.

**Why Theta is Negative**: Options lose value over time because:
1. **Time to expiration decreases** (less time for favorable moves)
2. **Optionality decreases** (fewer opportunities to profit)
3. **Time value erodes** (less uncertainty = less value)

#### The Theta Decay Profile

**How Theta Changes Over Time**:

**Far from Expiration (T > 1 month)**:
- Theta is small and relatively constant
- Time decay is slow and predictable
- Options lose ~USD 0.01-0.05 per day

**Near Expiration (T < 1 week)**:
- Theta accelerates dramatically
- Time decay becomes exponential
- Options can lose USD 0.20-0.50 per day

**At Expiration (T → 0)**:
- Theta → -∞ for ATM options
- Time decay is instantaneous
- Options lose all time value

**The Mathematical Reason**: Theta is proportional to 1/√T:

$$\Theta \propto \frac{1}{\sqrt{T}}$$

**Visualization**: Plot theta vs time to expiration. You'll see a curve that starts flat and then curves sharply downward as expiration approaches.

---

### 12.4.2: Theta Decay Strategies

#### **Selling Time Premium: The Theta Collection Game**

**The Strategy**: Sell options to collect theta, then buy them back cheaper as time passes.

**Example**: Sell 1-month ATM call for USD 5.00. If stock doesn't move, option will be worth ~USD 2.50 in 2 weeks. Buy it back for USD 2.50, profit = USD 2.50.

**The Risks**:
1. **Stock moves against you** (delta risk)
2. **Volatility increases** (vega risk)
3. **Assignment risk** (for short options)

**When to Use**:
- **High implied volatility** (expensive options)
- **Range-bound markets** (low directional risk)
- **Short time horizons** (fast theta decay)

#### **Calendar Spreads: Exploiting Theta Differences**

**The Strategy**: Buy long-dated option, sell short-dated option with same strike.

**Example**: 
- Buy 3-month USD 150 call for USD 8.00
- Sell 1-month USD 150 call for USD 3.00
- Net cost: USD 5.00

**The Theta Profile**:
- **Initially**: Positive theta (collecting from short option)
- **After 1 month**: Long option remains, short option expires
- **Final**: Own long option for net cost

**The Profit Sources**:
1. **Theta differential** (short option decays faster)
2. **Volatility changes** (if implied vol increases)
3. **Stock movement** (if stock moves favorably)

**When to Use**:
- **Expecting volatility increase**
- **Neutral on direction**
- **Want to reduce cost** of long position

### The Iron Condor: A Theta Collection Machine

**The Strategy**: Sell both call and put spreads to collect theta from both sides.

**Example** (SPY at USD 400):
- Sell USD 410 call, buy USD 415 call (call spread)
- Sell USD 390 put, buy USD 385 put (put spread)
- Collect premium from both spreads

**The Theta Profile**:
- **High theta** (collecting from both spreads)
- **Limited risk** (defined by spread width)
- **Profit zone** (between the short strikes)

**The Profit Sources**:
1. **Theta decay** (both spreads lose value)
2. **Range-bound stock** (stays between strikes)
3. **Volatility decrease** (options become cheaper)

**The Risks**:
1. **Stock breaks out** (moves beyond profit zone)
2. **Volatility increases** (options become more expensive)
3. **Assignment risk** (short options can be exercised)

**Management**:
- **Close at 50% profit** (standard practice)
- **Roll if threatened** (adjust strikes)
- **Set stop-losses** (limit losses)

---

## Section 12.5: Vega and Volatility Sensitivity

### Vega: The Volatility Greek

**The Definition**: Vega measures how much the option price changes when implied volatility changes by 1%.

$$\nu = \frac{\partial V}{\partial \sigma}$$

**The Key Distinction**:
- **Vega** = sensitivity to **implied volatility** (market's expectation)
- **Gamma** = sensitivity to **realized volatility** (actual stock movement)

**The Trading Implication**:
- **Long vega + delta hedge** = bet on implied volatility rising
- **Gamma scalping** = bet on realized volatility > implied volatility

### Implied vs Realized Volatility: The Trader's Dilemma

**The Setup**: You're a volatility trader. You need to decide whether to buy or sell volatility.

**The Question**: Should you bet on implied volatility (vega) or realized volatility (gamma)?

**The Framework**:

**Scenario 1: High Implied, Low Realized**
- **Implied vol**: 30% (expensive options)
- **Realized vol**: 20% (calm market)
- **Strategy**: Sell options (short vega), delta hedge (long gamma)
- **Profit**: Collect premium, scalp gamma

**Scenario 2: Low Implied, High Realized**
- **Implied vol**: 20% (cheap options)
- **Realized vol**: 30% (volatile market)
- **Strategy**: Buy options (long vega), delta hedge (short gamma)
- **Profit**: Options appreciate, hedge costs manageable

**Scenario 3: High Implied, High Realized**
- **Implied vol**: 30% (expensive options)
- **Realized vol**: 30% (volatile market)
- **Strategy**: Neutral (no edge)
- **Action**: Stay out or trade other factors

### Vega by Moneyness and Maturity

**The Vega Surface**: Vega varies dramatically across strikes and maturities.

**ATM Options (Highest Vega)**:
- **1 month**: ν ≈ USD 0.12 per 1% vol change
- **3 months**: ν ≈ USD 0.25 per 1% vol change
- **1 year**: ν ≈ USD 0.50 per 1% vol change

**ITM/OTM Options (Lower Vega)**:
- **1 month**: ν ≈ USD 0.08 per 1% vol change
- **3 months**: ν ≈ USD 0.15 per 1% vol change
- **1 year**: ν ≈ USD 0.30 per 1% vol change

**The Pattern**: Vega peaks at ATM and increases with maturity.

**The Economic Reason**: ATM options have the most time value, and time value is most sensitive to volatility changes.

### Vega Trading Strategies

#### **Long Vega: Straddles and Strangles**

**The Strategy**: Buy both call and put options to profit from volatility increases.

**Straddle Example** (SPY at USD 400):
- Buy USD 400 call for USD 8.00
- Buy USD 400 put for USD 8.00
- Total cost: USD 16.00
- Break-even: Stock at USD 384 or USD 416

**Strangle Example** (SPY at USD 400):
- Buy USD 410 call for USD 4.00
- Buy USD 390 put for USD 4.00
- Total cost: USD 8.00
- Break-even: Stock at USD 382 or USD 418

**The Profit Sources**:
1. **Volatility increase** (options become more expensive)
2. **Large stock moves** (either direction)
3. **Time decay** (if volatility stays high)

**The Risks**:
1. **Volatility decrease** (options become cheaper)
2. **Small stock moves** (lose on time decay)
3. **High cost** (expensive to establish)

#### **Short Vega: Iron Condors and Calendars**

**The Strategy**: Sell options to profit from volatility decreases.

**Iron Condor Example** (SPY at USD 400):
- Sell USD 410 call, buy USD 415 call
- Sell USD 390 put, buy USD 385 put
- Collect premium from both spreads

**Calendar Example** (SPY at USD 400):
- Buy 3-month USD 400 call for USD 12.00
- Sell 1-month USD 400 call for USD 4.00
- Net cost: USD 8.00

**The Profit Sources**:
1. **Volatility decrease** (options become cheaper)
2. **Range-bound stock** (stays between strikes)
3. **Time decay** (options lose value)

**The Risks**:
1. **Volatility increase** (options become more expensive)
2. **Large stock moves** (break out of profit zone)
3. **Assignment risk** (short options can be exercised)

### The Earnings Volatility Trade

**The Setup**: Apple earnings in 2 weeks. Stock at USD 150, implied vol = 60% (elevated).

**The Trade**: Long ATM straddle
- Buy USD 150 call for USD 8.00
- Buy USD 150 put for USD 7.00
- Total cost: USD 15.00

**The Scenarios** (post-earnings, IV crushed to ~30%, ~1 week of time-value remaining):

**Scenario 1: Stock moves 10%** (to USD 165 or USD 135)
- **Call value**: ≈ USD 15.00 (deep ITM, almost all intrinsic)
- **Put value**: ≈ USD 0 (deep OTM, residual TV is small)
- **Total value**: ≈ USD 15.00
- **PnL**: ≈ USD 0 (roughly breakeven)

**Scenario 2: Stock moves 15%** (to USD 172.50 or USD 127.50)
- **Call value**: ≈ USD 22.50 (intrinsic dominates)
- **Put value**: ≈ USD 0
- **Total value**: ≈ USD 22.50
- **PnL**: ≈ +USD 7.50 (50% profit)

**Scenario 3: Stock stays flat** (at USD 150, both legs ATM with reduced IV)
- **Call value**: ≈ USD 2.00 (pure time value at IV=30%)
- **Put value**: ≈ USD 2.00
- **Total value**: ≈ USD 4.00
- **PnL**: ≈ −USD 11.00 (~73% loss — the IV-crush hits you even though spot didn't move)

**The Break-Even Analysis**: Ignoring post-earnings IV changes, a long straddle breaks even when |S_T − K| > total premium. Here you need a move larger than USD 15 (≈ 10%) by expiration. In practice, IV often drops after earnings, so required moves are typically larger. [Source: Hull, Ch. 19]

**The Volatility Impact**: If implied vol drops to 30% after earnings, options become much cheaper, but you still need the stock to move to profit.

---

## Section 12.6: Advanced Greeks & Cross-Sensitivities

> **🎯 Quick Summary**
>
> **For beginners**: Cross-Greeks tell you how the main Greeks change. Most of the time, you can ignore them. But when options are near expiration or volatility spikes, cross-Greeks can dominate your PnL.
>
> **For practitioners**: The big three cross-Greeks are:
> - **Charm**: Delta changes over weekends (time decay)
> - **Vanna**: Delta changes during vol spikes (most important!)
> - **Vomma**: Vega changes when vol changes (vol-of-vol)
>
> **For experts**: Cross-Greeks complete the Taylor expansion: $dV = \Delta dS + \Theta dt + \nu d\sigma + \frac{1}{2}\Gamma (dS)^2 + \text{Vanna} dS d\sigma + \frac{1}{2}\text{Vomma} (d\sigma)^2 + \ldots$ The cross-terms become material when correlations between S and σ are non-zero (which is always in reality—stocks and vol are negatively correlated).

> **⚡ Advanced Topic: The Color-Charm-Speed Trinity**
>
> For absolute precision in gamma management, you need three additional Greeks. The closed forms below use calendar time $t$ (so $\partial/\partial t$); with $\tau = T-t$ as time-to-expiry, switching to $\tau$ flips the sign because $\partial/\partial t = -\partial/\partial \tau$. (Wikipedia and many practitioner sources publish the same formulas in $\tau$-form, so signs may differ from your risk system.)
>
> **Charm** ($\partial \Delta/\partial t$, calendar-time form): How delta drifts as time passes
> - Formula (no dividends): $\text{Charm} = \frac{\partial \Delta}{\partial t} = -\phi(d_1)\frac{2 r (T-t) - d_2\sigma\sqrt{T-t}}{2(T-t)\sigma\sqrt{T-t}}$
> - **Why it matters**: Over weekends/holidays, your delta drifts even if spot is unchanged.
> - **Sign**: Typically negative for OTM and ATM long calls (delta decays toward 0 or 0.5 as $t$ progresses), positive for ITM long calls (delta drifts toward 1).
> - **Typical magnitudes** (calendar-time): Charm ≈ −0.02/day (1 month), −0.15/day (1 week) for an OTM call.
>
> **Color** ($\partial \Gamma/\partial t$, calendar-time form): How gamma evolves as time passes
> - Formula (no dividends): $\text{Color} = \frac{\partial \Gamma}{\partial t} = \frac{\phi(d_1)}{2 S \sigma (T-t)\sqrt{T-t}}\left[1 + d_1 \cdot \frac{2 r (T-t) - d_2\sigma\sqrt{T-t}}{\sigma\sqrt{T-t}}\right]$
> - **Why it matters**: Near expiration, ATM gamma explodes. Color quantifies this acceleration.
> - **Sign**: Positive for ATM long calls (gamma rises as $t$ approaches $T$), small or negative away from the strike.
>
> **Speed** ($\partial \Gamma/\partial S = \partial^3 V/\partial S^3$): How gamma changes with stock price
> - Formula: $\text{Speed} = \frac{\partial \Gamma}{\partial S} = -\frac{\phi(d_1)}{S^2\sigma\sqrt{T-t}}\left(1 + \frac{d_1}{\sigma\sqrt{T-t}}\right)$
> - **Why it matters**: For large moves, gamma doesn't stay constant. Speed captures this.
> - **Trading implication**: When rehedging after a big move, your new gamma is different.
>
> **When to use them**: 
> - Institutional desks: Always monitor for portfolios > USD 100M
> - Expiration week: Critical for managing pin risk
> - Volatility events: Color and charm interact with vanna during vol spikes
>
> **Academic references**:
> - Taleb, N. N. (1997) *Dynamic Hedging*, Wiley. (Comprehensive practitioner guide)
> - Bergomi, L. (2015) *Stochastic Volatility Modeling*, CRC Press. (Rigorous treatment of cross-Greeks in stochastic vol)

### Why Second-Order Greeks Matter

**The Fundamental Problem**: First-order Greeks (delta, theta, vega) change as market conditions change. You need to track these changes to manage risk effectively.

**The Mathematical Foundation**: Second-order Greeks measure how first-order Greeks change:

- **Charm**: How delta changes over time (∂Δ/∂t)
- **Vanna**: How delta changes with volatility (∂Δ/∂σ)
- **Vomma**: How vega changes with volatility (∂²V/∂σ²)
- **Speed**: How gamma changes with stock price (∂Γ/∂S)
- **Color**: How gamma changes over time (∂Γ/∂t)

**The Economic Hierarchy**:
- **Tier 1 (Always Monitor)**: Delta, Gamma, Theta, Vega
  - *Why*: These drive most of your PnL
  - *When*: All positions, all times
- **Tier 2 (For Vol Traders)**: Vanna, Vomma
  - *Why*: Volatility trading requires precision
  - *When*: Large vol positions, near expiration
- **Tier 3 (For Specialists)**: Charm, Speed, Color
  - *Why*: Fine-tuning for large positions
  - *When*: Institutional portfolios, complex strategies

**The Decision Framework**: Track cross-Greeks when:
- **Portfolio value** > USD 10M (materiality threshold)
- **Time to expiry** < 1 week (rapid Greek changes)
- **Volatility changes** > 5% in one day (regime shifts)
- **Stock moves** > 10% in one day (large moves)

**The Mathematical Justification**: The complete Taylor expansion of option price is:

$$V(S+\Delta S, t+\Delta t, \sigma+\Delta\sigma) = V(S,t,\sigma) + \frac{\partial V}{\partial S}\Delta S + \frac{\partial V}{\partial t}\Delta t + \frac{\partial V}{\partial \sigma}\Delta\sigma + \frac{1}{2}\frac{\partial^2 V}{\partial S^2}(\Delta S)^2 + \frac{\partial^2 V}{\partial S \partial t}\Delta S \Delta t + \frac{\partial^2 V}{\partial S \partial \sigma}\Delta S \Delta\sigma + \frac{1}{2}\frac{\partial^2 V}{\partial \sigma^2}(\Delta\sigma)^2 + \text{higher order terms}$$

**The Cross-Terms**:
- **∂²V/∂S∂t**: Charm effect (delta changes over time)
- **∂²V/∂S∂σ**: Vanna effect (delta changes with volatility)
- **∂²V/∂σ²**: Vomma effect (vega changes with volatility)

**When Cross-Greeks Dominate**: Cross-Greeks become important when:
- **First-order Greeks change rapidly** (near expiration, high volatility)
- **Large market moves** (cross-terms become significant)
- **Complex positions** (multiple options with different characteristics)

### The Essential Cross-Greeks

#### Charm (∂Δ/∂t) — Delta Decay Over Time

**Mathematical Definition**: Charm measures how much delta changes as time passes:

$$\text{Charm} = \frac{\partial \Delta}{\partial t} = \frac{\partial^2 V}{\partial S \partial t}$$

**Convention warning**: Many pricing/Greeks engines parameterize option value by time-to-maturity $\tau = T-t$ (not calendar time $t$). If your system reports $\partial/\partial \tau$ instead of $\partial/\partial t$, then the sign flips:

$$\frac{\partial}{\partial t} = -\frac{\partial}{\partial \tau}.$$

Always confirm whether “per day” means per calendar day, per trading day, and which time variable is being differentiated.

**Computation**: Closed forms exist in Black–Scholes, but in production it’s common to compute charm by bump-and-revalue (or automatic differentiation) with consistent time units.

**The Economic Intuition**: Charm represents the "delta decay" of an option. As time passes, the option's delta changes even if the stock price stays the same.

**Why Charm Matters**:
- **Near expiration**: Delta changes rapidly as time passes
- **ATM options**: Highest charm (most uncertainty about final outcome)
- **Weekend effects**: 3 days of time decay without trading
- **Hedging implications**: Your hedge ratio changes over time

**The Friday-to-Monday Effect (Toy Hedge Attribution)**: Even if spot doesn’t move, time still passes.

Suppose your risk report on Friday close for a near-expiry position shows:
- $\Delta = 0.50$
- $\text{Charm} = -0.03$ per day

Over a 3-day weekend (holding spot fixed), the delta drift from charm is approximately:

$$\Delta_{\text{Mon}} \approx 0.50 + (-0.03)\times 3 = 0.41.$$

For 1000 contracts, that’s a change of about $1000 \times 0.09 = 90$ deltas from time passing alone — enough to matter in PnL if you don’t re-hedge.

**Charm and Moneyness**: Charm varies across strikes:
- **ATM options**: Highest charm (most uncertainty)
- **ITM options**: Lower charm (more certain outcome)
- **OTM options**: Lower charm (more certain outcome)

**Charm and Time**: Charm can change quickly near expiration, especially for strikes near spot. The exact behavior depends on your model and your convention — compute it rather than assuming a universal “blows up like 1/√T” rule.

**Practical Implications**:
- **For option buyers**: Monitor charm to understand delta changes
- **For option sellers**: Monitor charm to understand hedge adjustments
- **For hedgers**: Adjust hedges more frequently near expiration
- **For market makers**: Limit charm exposure near expiration

#### Vanna (∂Δ/∂σ) — Delta-Volatility Sensitivity

**Mathematical Definition**: Vanna measures how much delta changes when volatility changes:

$$\text{Vanna} = \frac{\partial \Delta}{\partial \sigma} = \frac{\partial^2 V}{\partial S \partial \sigma}$$

**Two Common Definitions**: Practitioners use "vanna" to mean either (i) $\partial \Delta/\partial \sigma$ or (ii) $\partial^2 V/(\partial S \partial \sigma)$. Closed forms exist under Black–Scholes, but conventions vary; in production, compute by finite differences (bump-and-revalue) with consistent units and time basis. [Source: Tools for Computational Finance]

**The Economic Intuition**: Vanna represents the "delta–volatility sensitivity" of an option. When volatility changes, your delta hedge becomes wrong, requiring immediate rebalancing.

**Why Vanna Matters**:
- **Volatility regime changes**: large moves in implied vol can make a delta hedge stale quickly.
- **Event-driven repricing**: earnings and macro releases can move IV even if spot is unchanged.
- **Portfolio fragility**: in stress, cross-terms that are “second order” in calm markets can drive real hedge flows.

**Volatility spike scenario (toy numbers)**: The vanna effect on delta is (approximately):

$$\Delta\Delta \approx \text{Vanna} \times \Delta\sigma$$

Example (toy): you are long 500 calls on an index future and your risk report shows:
- $\Delta = 0.48$
- $\text{Vanna} = 0.06$ (delta change per 1.00 volatility)
and implied volatility jumps from 15% to 40% ($\Delta\sigma = +0.25$). Then:

$$\Delta\Delta \approx 0.06 \times 0.25 = 0.015,$$

so total delta shifts by about $500 \times 0.015 = 7.5$ delta-units (rounded according to your hedge instrument’s contract size).

**Vanna and moneyness/time**: Vanna is often most relevant near-the-money and for shorter maturities, but the exact behavior depends on the model and the convention used. In production, compute it (and stress it) rather than assuming a universal scaling law.

**Risk management implications**:
- Treat vanna as a “hedge fragility” metric: large |vanna| + plausible large $\Delta\sigma$ ⇒ large forced delta hedge changes.
- Volatility and spot can move together in stress; include joint $(\Delta S, \Delta\sigma)$ scenarios, not one-factor bumps.

**Practical Implications**:
- **For option buyers**: Monitor vanna to understand delta changes
- **For option sellers**: Monitor vanna to understand hedge adjustments
- **For hedgers**: Rebalance more frequently during volatility spikes
- **For market makers**: Limit vanna exposure near expiration

**The Trading Strategy**: Use vanna to your advantage:
- **Long vanna**: Profit from volatility increases (delta becomes more positive)
- **Short vanna**: Profit from volatility decreases (delta becomes less positive)
- **Neutral vanna**: Minimize delta changes from volatility moves

**The Risk Management**: Vanna creates several risks:
- **Hedge ratio changes**: Delta changes with volatility
- **Rebalancing costs**: Frequent adjustments during volatility spikes
- **Execution risk**: Can't always trade when you need to
- **Model risk**: Vanna calculations assume continuous volatility changes

#### Vomma (∂²V/∂σ²) — Volatility Gamma

**Definition**: Vomma measures how much vega changes when volatility changes.

$$\text{Vomma} = \frac{\partial^2 V}{\partial \sigma^2} = \frac{\partial \nu}{\partial \sigma}$$

**When It Matters**:
- **Volatility trading** (vol of vol)
- **Stochastic volatility models** (Ch 21)
- **Volatility surface dynamics**

**The Economic Interpretation**: Vomma is the "gamma of volatility." Just as gamma amplifies stock movements, vomma amplifies volatility movements.

**The Trading Strategy**: 
- **Long vomma**: Profit from volatility acceleration
- **Short vomma**: Profit from volatility deceleration

**Example**: If you're long vega and volatility increases, your vega exposure increases even more (positive vomma effect).

### Cross-Greek Magnitude Analysis

**The Question**: When do cross-Greeks dominate first-order Greeks?

**A practical framework**: Compare how much **delta** changes under different shocks.

- **Spot-driven delta change**: $\Delta\Delta_{\text{spot}} \approx \Gamma \cdot \Delta S$
- **Vol-driven delta change**: $\Delta\Delta_{\text{vol}} \approx \text{Vanna} \cdot \Delta\sigma$
- **Time-driven delta drift**: $\Delta\Delta_{\text{time}} \approx \text{Charm} \cdot \Delta t$

These are all in *delta units*, so you can compare them directly under your stress scenarios $(\Delta S,\Delta\sigma,\Delta t)$.

**Practical triggers (policy-dependent)**:
- short time-to-expiry books (Greeks change fast),
- large implied-vol shocks $\Delta\sigma$ or spot moves $\Delta S$,
- portfolios where the resulting hedge trade would be large relative to liquidity.

The goal is operational: know when a delta hedge can change materially even if spot hasn’t moved much (vol/time shocks), and refresh/hedge accordingly.

---

## Section 12.7: Greeks-Based PnL Attribution

### Diagnostic Flowchart (Quick Use)

1. Actual PnL ≈ Expected PnL? → Proceed; Greeks are consistent
2. Large Δ·ΔS mismatch? → Check hedge timing, thresholds, underlying mapping
3. Large ν·Δσ mismatch? → Verify IV sources, surface interpolation, calendar roll
4. Residual large and jump-signed? → Attribute to gaps/news; consider option overlays
5. Systematic bias over days? → Recalibrate parameters; review model assumptions

### The Master Attribution Formula

**The Complete PnL Decomposition**:

$$PnL = \Delta \cdot \Delta S + \frac{1}{2}\Gamma \cdot (\Delta S)^2 + \Theta \cdot \Delta t + \nu \cdot \Delta\sigma + \rho \cdot \Delta r + \text{residual}$$

**Breaking Down Each Term**:

1. **Δ·ΔS**: Delta PnL from stock movement
   - **Positive**: Stock moves in your favor
   - **Negative**: Stock moves against you
   - **Zero**: Perfectly hedged (the goal)

2. **½Γ·(ΔS)²**: Gamma PnL from convexity
   - **Always positive** for long options (convexity benefit)
   - **Always negative** for short options (convexity cost)
   - **Amplifies** large stock movements

3. **Θ·Δt**: Theta PnL from time decay
   - **Usually negative** for long options (time decay)
   - **Usually positive** for short options (time premium)
   - **Accelerates** near expiration

4. **ν·Δσ**: Vega PnL from volatility changes
   - **Positive**: Volatility increases (long options benefit)
   - **Negative**: Volatility decreases (long options lose)
   - **Most important** for volatility traders

5. **ρ·Δr**: Rho PnL from interest rate changes
   - **Usually small** for short-dated options
   - **More important** for long-dated options
   - **Can be positive or negative** depending on position

6. **Residual**: Everything else
   - **Cross-Greeks**: Charm, vanna, vomma effects
   - **Model error**: Wrong volatility, interest rates, or other parameters
   - **Execution slippage**: Bid-ask spreads, market impact
   - **Jumps**: Overnight gaps, news events

### Daily PnL Attribution: A Real Example

**The Setup**: You're a market maker with the following positions:
- **Long**: 1000 SPY USD 400 calls (expiring in 1 month)
- **Short**: 500 SPY USD 395 puts (expiring in 1 month)
- **Hedge**: Long 300 shares of SPY

**Market Data**:
- **Yesterday**: SPY = USD 400, σ = 20%, r = 3%
- **Today**: SPY = USD 405, σ = 22%, r = 3.1%

**Per-option Greeks** (long-position convention — short positions flip sign on every Greek):
- **Call (long)**: Δ = 0.6, Γ = 0.02, Θ = −0.15, ν = 0.25, ρ = 0.01
- **Put (long)**: Δ = −0.4, Γ = 0.02, Θ = −0.15, ν = 0.25, ρ = −0.01

**Position-signed quantities**: use +1000 for long calls, −500 for short puts, +300 for long shares.

**The Calculation**:

**Delta PnL** (ΔS = +USD 5):
- **Calls**: +1000 × 0.6 × USD 5 = +USD 3,000
- **Short puts**: −500 × (−0.4) × USD 5 = +USD 1,000 (short puts gain when SPY rallies)
- **Stock hedge**: +300 × USD 5 = +USD 1,500
- **Net delta PnL**: USD 3,000 + USD 1,000 + USD 1,500 = **USD 5,500**

**Gamma PnL**:
- **Calls**: +1000 × ½ × 0.02 × (USD 5)² = +USD 250
- **Short puts**: −500 × ½ × 0.02 × (USD 5)² = −USD 125 (short gamma absorbs the convexity loss)
- **Net gamma PnL**: USD 250 − USD 125 = **USD 125**

**Theta PnL** (Δt = 1 day):
- **Calls**: +1000 × (−0.15) × 1 = −USD 150
- **Short puts**: −500 × (−0.15) × 1 = +USD 75 (short options earn theta)
- **Net theta PnL**: −USD 150 + USD 75 = **−USD 75**

**Vega PnL** (Δσ = +2 vol points):
- **Calls**: +1000 × 0.25 × 2 = +USD 500
- **Short puts**: −500 × 0.25 × 2 = −USD 250
- **Net vega PnL**: USD 500 − USD 250 = **USD 250**

**Rho PnL** (Δr = +0.1 percentage point):
- **Calls**: +1000 × 0.01 × 0.1 = +USD 1
- **Short puts**: −500 × (−0.01) × 0.1 = +USD 0.50
- **Net rho PnL**: USD 1 + USD 0.50 = **USD 1.50**

**Total PnL**: USD 5,500 + USD 125 − USD 75 + USD 250 + USD 1.50 = **USD 5,801.50**

**The Analysis**:
- **Delta dominated** (USD 5,500) — net long delta benefited from the rally
- **Gamma helped a little** (USD 125) — calls' convexity outweighed the short puts' negative gamma
- **Theta hurt** (−USD 75) — long calls bled more theta than the short puts collected
- **Vega helped** (USD 250) — net long vega benefited from the IV rise
- **Rho was negligible** (USD 1.50) — small rate move

### PnL Reconciliation: The Diagnostic Framework

**The Process**: Compare your actual PnL to your Greeks prediction.

**Step 1: Calculate Expected PnL**
- Use the attribution formula above
- Include all known market moves
- Account for all Greeks

**Step 2: Compare to Actual PnL**
- **Match**: Your Greeks are accurate
- **Small difference** (< 5%): Normal noise
- **Large difference** (> 5%): Something's wrong

**Step 3: Diagnose the Discrepancy**

**If PnL is higher than expected**:
- **Cross-Greeks**: Charm, vanna effects
- **Model error**: Wrong volatility assumption
- **Execution**: Better fills than expected
- **Jumps**: Overnight gaps helped you

**If PnL is lower than expected**:
- **Cross-Greeks**: Charm, vanna effects
- **Model error**: Wrong volatility assumption
- **Execution**: Worse fills than expected
- **Jumps**: Overnight gaps hurt you

**Step 4: Take Action**
- **Recalibrate model**: Update volatility, interest rates
- **Adjust hedges**: Rebalance based on new Greeks
- **Review execution**: Check fill quality
- **Monitor cross-Greeks**: Track charm, vanna, vomma

### Greeks Validation Techniques

**The Problem**: How do you know your Greeks are correct?

**Method 1: Bump-and-Revalue**
- **Shift stock price** by +1% and -1%
- **Recalculate option values**
- **Compute delta**: Δ = (V(+1%) - V(-1%))/2%
- **Compare** to analytical delta

**Method 2: Finite Difference**
- **Use smaller bumps**: ±0.1% instead of ±1%
- **More accurate** but more computationally expensive
- **Check convergence** as bump size decreases

**Method 3: Cross-Check with Different Models**
- **Black-Scholes**: Analytical Greeks
- **Binomial tree**: Numerical Greeks
- **Monte Carlo**: Simulation-based Greeks
- **Compare results** across methods

**Method 4: Backtesting**
- **Historical simulation**: Use past data to test Greek predictions
- **Metrics**: Mean absolute error, root mean square error
- **Benchmark**: Compare to simple delta hedging

**The Tolerance**: |Analytical - Numerical| / |Analytical| < 0.1%

**Example**: If analytical delta = 0.5, numerical delta should be between 0.495 and 0.505.

> **📚 Deeper Dive**
> Cross-check analytic formulas against a binomial tree and finite-difference PDE Greeks to ensure stability across methods. [Source: Tools for Computational Finance]

---

## Section 12.8: When Hedging Breaks Down

### The Reality of Hedging: Theory vs Practice

**The Theory**: Continuous delta hedging should eliminate all risk. You rebalance your hedge every instant to maintain delta neutrality.

**The Practice**: Hedging often fails. Here's why:

#### **Failure Mode 1: Jumps and Gaps**

**The Problem**: Delta hedging assumes continuous stock price movements. But stocks can gap (jump) overnight.

**Illustrative stress scenario**:
- A large close-to-open gap (e.g., −10% to −20%) occurs with no opportunity to rebalance in-between.
- Short-gamma books lose because the hedge is “stuck” at the old delta while the underlying jumps.

**The Mathematical Reason**: Delta hedging works for small moves:

$$PnL \approx \Delta \cdot \Delta S + \frac{1}{2}\Gamma \cdot (\Delta S)^2$$

But for large jumps, higher-order terms matter:

$$PnL = \Delta \cdot \Delta S + \frac{1}{2}\Gamma \cdot (\Delta S)^2 + \frac{1}{6}\text{Speed} \cdot (\Delta S)^3 + \ldots$$

(The third-order coefficient in $\Delta S$ is **Speed** $=\partial^3 V/\partial S^3$. *Color* is $\partial \Gamma/\partial t$, a time-derivative — it does **not** appear in a pure spot-Taylor expansion.)

**The Solution**: Use options to hedge options. Buy put options as "gap insurance."

#### **Failure Mode 2: Liquidity Constraints**

**The Problem**: You can't always trade the size you need.

**Illustrative stress scenario**:
- Liquidity dries up, spreads widen, and the market moves while you’re trying to hedge.
- Market impact grows nonlinearly with trade size and urgency (details are venue- and regime-dependent).

**The Solution**: 
- **Stagger your trades** over time
- **Use limit orders** to control execution
- **Hedge with options** instead of stock

#### **Failure Mode 3: Correlation Breakdown**

**The Problem**: Your hedge assumes the stock and option move together, but correlations can break down.

**Illustrative stress scenario**:
- Correlations/bases shift abruptly (e.g., sector correlations jump, ETF-vs-basket basis widens, or vol–spot relationships change).
- A hedge that “usually works” can stop working exactly when you need it most.

**The Solution**: 
- **Monitor correlation** continuously
- **Use multiple hedging instruments**
- **Stress test** your hedges

#### **Failure Mode 4: Model Risk**

**The Problem**: Your Greeks calculations assume the Black-Scholes model is correct, but it's not.

**Real Example**: Volatility Smile
- **The setup**: Calculate delta using σ = 20%
- **The problem**: Realized volatility varies by strike
- **The result**: Wrong hedge ratios

**The Mathematical Reason**: Black-Scholes assumes constant volatility, but volatility is stochastic.

**The Solution**:
- **Use realized volatility** for hedging
- **Regularly recalibrate** your model
- **Monitor model performance**

### Practical Hedging Improvements

#### **Level 1: Basic Delta Hedging**
- **Hedge with stock** only
- **Rebalance** when delta changes by threshold
- **Use** for simple, liquid positions

#### **Level 2: Delta-Gamma Hedging**
- **Hedge with stock + another option**
- **Neutralize** both delta and gamma
- **Use** for high gamma positions

#### **Level 3: Multi-Greek Hedging**
- **Hedge with option portfolio**
- **Neutralize** delta, gamma, theta, vega
- **Use** for complex, large positions

#### **Level 4: Dynamic Strategy with Circuit Breakers**
- **Monitor** all Greeks continuously
- **Set limits** on each Greek
- **Automatically** reduce position when limits hit
- **Use** for institutional portfolios

### Risk Limits and Controls

**Position Limits (policy-dependent)**:
- Define limits in consistent units (e.g., delta in USD per USD 1 move; gamma in USD per 1% move; vega per vol point; theta per day).
- Set per-underlying limits and concentration limits (by underlying, expiry bucket, and liquidity).

**Scenario Limits**:
- Stress-test Greeks under large spot moves, vol jumps, rate shifts, and close-to-open gaps.
- Define escalation/stop-out rules based on residual PnL and your ability to execute hedges under stress.

**Operational Limits**:
- Put caps on hedge frequency and expected transaction costs (to prevent “death by a thousand cuts”).
- Track time-to-hedge for large adjustments (liquidity can evaporate when you most need it).

### The Black Monday Case Study: A Deep Dive

**Context (Stylized “Black Monday”-type event)**: A one-day ~20% index drop is a canonical stress for delta hedging. We use a toy example (numbers made up) to show how Greeks-based PnL attribution behaves in a crash + vol repricing.

**Stylized move (toy)**:
- Spot: $S_0=100 \to S_1=80$ (so $\Delta S=-20$)
- Implied vol: $\sigma_0=20\\% \to \sigma_1=60\\%$ (so $\Delta\sigma=+0.40$)
- Horizon: 1 trading day (theta is typically smaller than the shock terms)

**Toy option Greeks (per option, before the shock)**:
- $\Delta=0.50$
- $\Gamma=0.063$ (per USD $1^2$)
- $\nu=12.6$ (per 1.00 volatility)

Using the second-order Taylor expansion,

$$\Delta V \approx \Delta \cdot \Delta S + \tfrac{1}{2}\Gamma(\Delta S)^2 + \nu \cdot \Delta\sigma + \Theta \cdot \Delta t,$$

we get the rough decomposition (per option):
- **Delta**: $0.50 \times (-20) = -10$
- **Gamma**: $\tfrac{1}{2}\times 0.063 \times 20^2 \approx +12.6$
- **Vega**: $12.6 \times 0.40 \approx +5.0$

**Takeaway**: Even in a crash, long-gamma positions *can* be profitable if the implied-vol repricing is big enough. But the discrete/jumpy nature of the move and the liquidity conditions determine whether your hedge actually behaves the way the Taylor expansion suggests.

**What Went Wrong for Market Makers**:

**1. Jumps and Gaps**: 
- **Assumption**: Continuous price movements
- **Reality**: 20% jump in one day
- **Impact**: Can't hedge during jumps

**2. Volatility Explosion**:
- **Assumption**: Constant volatility
- **Reality**: Implied vol can reprice sharply
- **Impact**: Vega exposure became massive

**3. Liquidity Crisis**:
- **Assumption**: Can always trade
- **Reality**: Markets became illiquid
- **Impact**: Can't rebalance hedges

**4. Correlation Breakdown**:
- **Assumption**: Diversification works
- **Reality**: All correlations went to 1
- **Impact**: Portfolio diversification failed

**The Professional's Response**:

**1. Model Improvements**:
- **Jump-diffusion models**: Account for large moves
- **Stochastic volatility**: Model volatility changes
- **Regime-switching**: Different models for different market states

**2. Risk Management**:
- **Position limits**: Cap exposure to prevent disasters
- **Stress testing**: Model portfolio under extreme scenarios
- **Scenario analysis**: Plan for various market conditions

**3. Hedging Strategies**:
- **Options to hedge options**: More stable than stock hedges
- **Dynamic hedging**: Adjust strategies based on market conditions
- **Portfolio hedging**: Hedge at portfolio level, not individual positions

**The Lessons Learned**:

**1. Model Risk**: Black-Scholes assumptions can break down
**2. Liquidity Risk**: Can't always trade when you need to
**3. Correlation Risk**: Diversification can fail during crises
**4. Volatility Risk**: Volatility can change dramatically

**The Modern Response**: Today's risk management systems incorporate these lessons:
- **Multi-factor models**: Account for jumps, volatility changes, correlations
- **Stress testing**: Regular scenario analysis
- **Position limits**: Cap exposure to prevent disasters
- **Dynamic hedging**: Adjust strategies based on market conditions

---

## Summary

> **📊 Conceptual Map: How It All Fits Together**
>
> ```
>                         BLACK-SCHOLES MODEL
>                                 ↓
>                    Take Partial Derivatives
>                                 ↓
>         ┌────────────────────────────────────────┐
>         │          THE FIVE GREEKS               │
>         ├────────────────────────────────────────┤
>         │  Delta (∂V/∂S)    → Directional Risk  │
>         │  Gamma (∂²V/∂S²)  → Convexity         │
>         │  Theta (∂V/∂t)    → Time Decay        │
>         │  Vega (∂V/∂σ)     → Vol Sensitivity   │
>         │  Rho (∂V/∂r)      → Rate Sensitivity  │
>         └────────────────────────────────────────┘
>                         ↓
>              GREEKS IDENTITY (PDE)
>       Θ + ½σ²S²Γ + rSΔ = rV
>                         ↓
>         ┌─────────────────────────────┐
>         │   TRADING APPLICATIONS      │
>         ├─────────────────────────────┤
>         │  Delta Hedging → Manage     │
>         │  Gamma Scalping → Profit    │
>         │  Theta Collection → Income  │
>         │  Vega Trading → Volatility  │
>         └─────────────────────────────┘
>                         ↓
>              REALITY CHECKS
>     Transaction Costs | Jumps | Model Risk
>                         ↓
>         PROFESSIONAL RISK MANAGEMENT
> ```

**Key Takeaways** (Organized by Section):

**Section 12.1: The Five Greeks**
1. ✅ **Greeks are your risk dashboard** - five numbers that capture all option risk
2. ✅ **Delta is the hedge ratio** - related to (but not equal to) ITM probability under the pricing model
3. ✅ **Gamma is convexity** - always positive for long options, the source of value
4. ✅ **Theta is the cost of gamma** - the gamma-theta seesaw is fundamental
5. ✅ **Vega ≠ gamma** - implied vs realized volatility are different bets

**Section 12.2: Delta Hedging in Practice**
6. ✅ **Rebalancing is a trade-off** - continuous hedging is impossible; choose robust time/threshold rules that balance hedge error vs costs
7. ✅ **PnL attribution is essential** - understand Δ·ΔS + ½Γ(ΔS)² + Θ·Δt + ν·Δσ
8. ✅ **Transaction costs matter** - hedging error scales as √n, costs scale linearly
9. ✅ **Hedging transforms risk** - from directional (delta) to volatility (gamma)

**Section 12.3: Gamma and Convexity**
10. ✅ **Gamma scalping works when** - realized vol > implied vol + costs
11. ✅ **The convexity premium is real** - (ΔS)² term is always positive
12. ✅ **Pin risk is dangerous** - ATM gamma → ∞ as T → 0

**Section 12.4-12.5: Theta and Vega**
13. ✅ **Theta accelerates** - exponential near expiration, not linear
14. ✅ **Vega peaks ATM** - and scales with √T-t (not T-t)

**Section 12.6: Cross-Greeks**
15. ✅ **Vanna dominates in vol spikes** - delta changes when volatility spikes
16. ✅ **Charm matters over weekends** - delta decays with time
17. ✅ **Track cross-Greeks when** - vol/time shocks can move your hedge materially (short-dated books, large Δσ, or large positions)

**Section 12.7-12.8: Attribution and Failures**
18. ✅ **Daily PnL reconciliation** - expected vs actual diagnostic framework
19. ✅ **Four failure modes** - jumps, liquidity, correlation, model risk
20. ✅ **Use options to hedge options** - more stable than stock hedges

---

> **🎓 What You Should Be Able to Do Now**
>
> **Basic Competency**:
> - ✓ Calculate all five Greeks for any European option
> - ✓ Explain the gamma-theta trade-off to a colleague
> - ✓ Set up a delta-neutral position
> - ✓ Decompose daily PnL into Greek components
>
> **Intermediate Competency**:
> - ✓ Determine optimal rebalancing frequency given costs
> - ✓ Explain when gamma scalping is profitable
> - ✓ Identify which Greek dominates in different scenarios
> - ✓ Use Greeks identity to validate calculations
>
> **Advanced Competency**:
> - ✓ Apply cross-Greeks in high-stakes situations
> - ✓ Diagnose hedging failures using PnL attribution
> - ✓ Design multi-Greek hedging strategies
> - ✓ Set risk limits based on Greek exposure

---

**Next Steps in Your Learning Journey**:

**Immediate Next Chapter**:
- **Chapter 13**: American Options & Early Exercise
  - *Why it matters*: Greeks change at the early exercise boundary
  - *Connection*: Delta → 1 at exercise for calls, perpetual American puts
  - *New challenge*: Free boundary problem, no closed-form solution

**Numerical Implementation**:
- **Chapter 18**: Greeks Computation, Transform Methods & Calibration
  - *Why it matters*: Compute Greeks for complex options
  - *Techniques*: Finite differences, binomial trees, Monte Carlo
  - *Practical*: How to validate your Greeks calculations

**Advanced Theory**:
- **Chapter 21**: Stochastic Volatility Models
  - *Why it matters*: Black–Scholes assumes constant vol; stochastic vol changes Greeks and hedging behavior
  - *Reality*: stock–vol correlation creates vanna risk and skew dynamics
- **Chapters 19–20**: Jumps and Jump-Diffusion Derivatives
  - *Why it matters*: jumps break continuous hedging assumptions; jump risk becomes a first-order failure mode

**Practical Risk Management**:
- **Chapter 26**: Hedging Backtests & Execution
  - *Why it matters*: transaction costs, slippage, and discrete hedging turn “Greeks” into realized PnL
- **Chapter 27**: Model Validation, Monitoring & Governance
  - *Why it matters*: wrong model/surface → wrong Greeks → wrong hedges; validation makes this visible before it’s expensive

---

**The Bottom Line**: 

Greeks are powerful tools for understanding and managing option risk. But they're not perfect:

**What Greeks Do Well**:
- Quantify risk exposure in tractable terms
- Enable systematic hedging and risk management
- Provide a common language for traders
- Work well in liquid, continuous markets

**What Greeks Miss**:
- Jumps and gaps (discrete moves)
- Stochastic volatility (vol changes randomly)
- Correlation risk (everything moves together in crises)
- Liquidity risk (can't actually hedge at the Greeks)

**The Professional Approach**:
1. **Use Greeks as your first-order tool** - they're essential
2. **Monitor them continuously** - they change constantly
3. **Know when they fail** - jumps, liquidity, correlations
4. **Have backup plans** - options to hedge options, position limits
5. **Test everything** - backtest, stress test, scenario test

**Remember**: Perfect hedging is impossible. But understanding Greeks makes you a better trader, a better risk manager, and a better thinker about uncertainty. Use them wisely, monitor them closely, and always have a Plan B.

---

> **🎯 Self-Check: Before Moving On**
>
> Can you answer these without looking back?
>
> 1. What's the relationship between theta and gamma? (Θ ≈ ?)
> 2. When does gamma scalping make money? (realized vol vs ?)
> 3. What scales the hedging error? (√n or n?)
> 4. Which Greek peaks at ATM for all maturities? (hint: 3 Greeks)
> 5. What's the optimal rebalancing frequency formula? (f* ∝ ?)
>
> If you can answer all five, you're ready for Chapter 13. If not, review the relevant sections—these concepts build on each other!

---

<a id="quick-reference-card-chapter-12-option-greeks-hedging-strategies"></a>
## 📋 Quick Reference Card — Chapter 12: Option Greeks & Hedging Strategies

### 🎯 Five Must-Knows

1. **Delta ($\Delta$)**: $\Delta = \frac{\partial V}{\partial S}$ — sensitivity to spot price  
   For BS call: $\Delta = N(d_1) \in (0,1)$; for put: $\Delta = N(d_1) - 1 \in (-1,0)$ → See [§12.1.3](#section-12-1-3-delta-the-directional-risk)

2. **Gamma ($\Gamma$)**: $\Gamma = \frac{\partial^2 V}{\partial S^2}$ — curvature, rate of Delta change  
   Peaks at ATM, near expiry; measures hedge rebalancing frequency $\Gamma = \frac{\phi(d_1)}{S\sigma\sqrt{T-t}}$ → See [§12.3](#section-12-3-gamma-and-convexity)

3. **Vega ($\nu$)**: $\nu = \frac{\partial V}{\partial \sigma}$ — sensitivity to volatility  
   Not a Greek letter! Peaks ATM with $\nu = S \phi(d_1) \sqrt{T-t}$; vega risk dominates for long-dated options → See [§12.5](#section-12-5-vega-and-volatility-sensitivity)

4. **Theta ($\Theta$)**: $\Theta = \frac{\partial V}{\partial t}$ — time decay  
   Usually negative (options lose value as expiry approaches); $\Theta + rS\Delta + \frac{1}{2}\sigma^2 S^2 \Gamma = rV$ → See [§12.4](#section-12-4-theta-and-time-decay)

5. **Delta-Gamma Hedging**: Hold $\Delta$ shares + a second option chosen to zero $\Gamma$ to hedge both spot and convexity  
   A single instrument can't hedge both; you need two (stock + another option) → See [§12.8](#section-12-8-when-hedging-breaks-down)

---

### ⚠️ Three Common Pitfalls

1. **Ignoring Gamma when Delta hedging**: Delta hedge only works for small moves; large moves require Gamma hedge  
   → **Fix**: Rebalance frequently or add Gamma hedge with another option

2. **Confusing Vega with volatility**: Vega measures PnL from $\sigma$ change, not realized vol  
   → **Fix**: Vega is sensitivity to *implied* vol; realized vol affects Gamma PnL

3. **Forgetting Greeks sum rule**: For portfolio, $\Delta_{\text{port}} = \sum_i \Delta_i \times Q_i$ (linear)  
   → **Fix**: Gamma and Vega also add linearly; simplifies hedging multi-option books

---

### 💡 Three Interview Questions

1. **Explain Delta and how it's used for hedging.**  
   **Answer**: Delta measures option sensitivity to spot: $\Delta = \partial V/\partial S$. To delta-hedge, hold $-\Delta$ shares per option, making portfolio locally insensitive to spot moves. Rebalance as Delta changes.

2. **Why is Gamma important for risk management?**  
   **Answer**: Gamma measures Delta's curvature. Large Gamma means Delta changes rapidly, requiring frequent rehedging. Short Gamma (sold options) is dangerous—losses accelerate with large spot moves.

3. **What's the difference between Vega and realized volatility?**  
   **Answer**: Vega is PnL sensitivity to *implied* volatility $\sigma$. Realized vol affects PnL through Gamma (hedging frequency). You can be Vega-neutral but still have realized vol risk.

---

### ✓ Two Production Checks

1. **Delta Sum Check**: For hedged portfolio, verify $\sum_i \Delta_i \times Q_i \approx 0$  
   If not, portfolio has directional exposure

2. **Gamma-Theta Relationship**: For European options, check $\Theta + \frac{1}{2}\sigma^2 S^2 \Gamma \approx rV - rS\Delta$ (PDE)  
   Violations indicate Greeks computation error

---

### 🔗 Related Chapters

- [Ch 11: Black-Scholes Model](ch11_black_scholes_model_via_replication.md) — Derives option formula; Greeks are partial derivatives
- [Ch 18: Advanced Greeks & Calibration](ch18_greeks_transform_methods_calibration.md) — Higher-order Greeks and numerical methods
- [Ch 26: Hedging & Execution](ch26_hedging_backtests_execution.md) — Practical hedging with transaction costs

---

**Print-Friendly**: This card designed for single-page printing or mobile reference.

---

## References

- Taleb, *Dynamic Hedging* — practitioner-oriented discussion of Greeks, hedging, and where textbook assumptions break.
- *Stochastic Calculus: An Introduction Through Theory and Exercises* — Greeks as sensitivities; multi-asset Greek definitions and hedging viewpoints.
- McNeil, Frey & Embrechts, *Quantitative Risk Management* — Greeks in risk management context and sensitivity-based approximations.
- Brandimarte, *Numerical Methods in Finance and Economics* — computing Greeks numerically (finite differences/MC) and implementation pitfalls.
- *Implementing Models in Quantitative Finance* — practical recipes for computing and validating Greeks in production.

---

## Exercises

> **📚 Exercise Philosophy**
>
> These exercises progress through four levels:
> - **Foundation (1-8)**: Basic Greeks calculations and relationships
> - **Application (9-20)**: Hedging, PnL attribution, trading strategies
> - **Computational (21-28)**: Python simulations and dynamic hedging
> - **Integration (29-35)**: Multi-Greek portfolios and real-world scenarios
>
> **Computational exercises** require Python (NumPy, SciPy recommended). Solutions include code.

---

### Part A: Foundation - Building Blocks (Exercises 1-8)

**Exercise 12.1** (Complete Greeks Calculation) ⭐
Calculate all five Greeks (Δ, Γ, Θ, ν, ρ) for a European call option:
- Stock price: S = USD 150
- Strike: K = USD 155 (slightly OTM)
- Time to expiry: T = 3 months (0.25 years)
- Risk-free rate: r = 4% per year
- Volatility: σ = 25% per year

**Parts**: (a) Calculate all Greeks using Black-Scholes formulas
(b) Verify the Greeks identity: Θ + ½σ²S²Γ + rSΔ = rV
(c) What is the approximate probability this option finishes ITM?

---

**Exercise 12.2** (Greeks Across Moneyness) ⭐
For the same option parameters as Exercise 12.1, calculate delta and gamma at:
- S = USD 135, USD 145, USD 150, USD 155, USD 165 (deep OTM to deep ITM)

**Parts**: (a) Create a table of results
(b) Plot Δ vs S—explain the S-curve shape
(c) Plot Γ vs S—explain why gamma peaks at ATM
(d) At what stock price is gamma highest? Why?

---

**Exercise 12.3** (Time Decay Acceleration) ⭐
Using S = USD 150, K = USD 150 (ATM), σ = 25%, r = 4%, calculate theta at:
- T = 90, 60, 30, 14, 7, 3, 1 days to expiry

**Parts**: (a) Calculate Θ for each T
(b) Plot |Θ| vs T—describe the curve
(c) Verify that Θ scales approximately as 1/√T
(d) What happens to theta in the last week before expiration?

---

**Exercise 12.4** (Put-Call Greeks Parity) ⭐⭐
Using the parameters from Exercise 12.1, calculate Greeks for both call and put.

**Parts**: (a) Verify Γ_call = Γ_put and ν_call = ν_put
(b) Show that Δ_call - Δ_put = 1 (no dividends)
(c) Derive and verify: Θ_call - Θ_put = rK·e^(-rT)
(d) Explain economically why gamma and vega are identical

---

**Exercise 12.5** (The Gamma-Theta Seesaw) ⭐⭐
For an ATM option with S = USD 100, K = USD 100, T = 30 days, r = 3%:

**Parts**: (a) Calculate Γ and Θ at σ = 15%, 25%, 35%, 50%
(b) For each volatility, verify: |Θ| ≈ ½σ²S²Γ
(c) Plot |Θ| vs Γ—explain the linear relationship
(d) If you want Γ = 0.03, how much daily theta will you pay?

---

**Exercise 12.6** (Vega Time Scaling) ⭐⭐
For S = USD 100, K = USD 100, σ = 20%, r = 3%, calculate vega at:
- T = 1 month, 3 months, 6 months, 1 year, 2 years

**Parts**: (a) Calculate ν for each maturity
(b) Plot ν vs T and ν vs √T
(c) Show that ν approximately scales with √T
(d) Why does vega increase with maturity? (Economic intuition)

---

**Exercise 12.7** (Greeks at Expiration) ⭐⭐
Consider S = USD 100, K = USD 100, σ = 25%, r = 3%. Calculate all Greeks at:
- T = 10 days, 5 days, 1 day, 0.25 days (6 hours), 0.04 days (1 hour)

**Parts**: (a) What happens to Δ, Γ, Θ as T → 0?
(b) Calculate the gamma explosion factor: Γ(1 day) / Γ(10 days)
(c) Explain "pin risk" using your calculations
(d) Why do professionals avoid ATM options on expiration day?

---

**Exercise 12.8** (Multi-Strike Greeks Profile) ⭐⭐
Stock at USD 100, T = 30 days, σ = 30%, r = 3%. Calculate Greeks for calls at:
- Strikes: USD 90, USD 95, USD 100, USD 105, USD 110

**Parts**: (a) Create a comprehensive Greeks table
(b) Plot all five Greeks vs strike price (5 separate plots)
(c) Which strike has highest gamma? Highest vega? Highest |theta|?
(d) Design a strategy that maximizes gamma while minimizing theta

---

### Part B: Application - Hedging & Trading (Exercises 9-20)
<a id="part-b-application---hedging-trading-exercises-9-2"></a>

**Exercise 12.9** (Delta Hedging Setup) ⭐⭐
You sell 1000 call options: S = USD 100, K = USD 105, T = 30 days, σ = 25%, r = 3%.

**Parts**: (a) Calculate the option price and delta
(b) How many shares must you buy to be delta-neutral?
(c) Stock moves to USD 102. Calculate new delta and rebalancing need
(d) Stock moves to USD 98. Calculate new delta and rebalancing need
(e) Total shares traded across both rebalances?

---

**Exercise 12.10** (PnL Attribution Framework) ⭐⭐
Your position: Long 1000 calls (Δ=0.60, Γ=0.025, Θ=-0.12, ν=0.28, ρ=0.05).
Market moves: Stock USD 100→USD 104, 1 day passes, vol +2%, rates +0.1%.

**Parts**: (a) Calculate PnL from each Greek: Δ, Γ, Θ, ν, ρ
(b) Calculate total PnL from Greeks
(c) If actual PnL = USD 4,200 and Greeks predict USD 4,050, what's the residual?
(d) List 3 possible causes for a USD 150 residual

---

**Exercise 12.11** (Optimal Rebalancing Frequency) ⭐⭐⭐
Position: Γ = 0.03, σ = 30%, S = USD 150, transaction cost c = USD 0.015/share.

**Parts**: (a) Derive the optimal rebalancing frequency formula
(b) Calculate f* ∝ (|Γ|·σ·S)/√c in rebalances per day (assume proportionality constant = 1 for numeric illustration)
(c) If volatility doubles, by what factor does f* increase?
(d) If transaction costs double, by what factor does f* decrease?
(e) Create a table showing f* for σ = 20%, 40%, 60% and c = USD 0.01, USD 0.02, USD 0.05

---

**Exercise 12.12** (Transaction Cost Impact) ⭐⭐⭐
Delta hedge 1000 calls (Γ=0.02) over 5 days with σ=25%, S=USD 100.

**Parts**: (a) Compare three strategies:
   - Static: Hedge once, never rebalance
   - Daily: Rebalance every day (5 times)
   - Hourly: Rebalance every hour (40 times, 8 hours/day)
(b) For each strategy, calculate:
   - Expected hedging error: (Γ·σ·S)·√(T/n)  (error ∝ 1/√n over fixed horizon T)
   - Total transaction costs: n·c (use c = USD 0.01)
(c) Which strategy minimizes total cost (error + transaction costs)?
(d) What if c = USD 0.05? Does the optimal strategy change?

---

**Exercise 12.13** (Gamma Scalping Break-Even) ⭐⭐⭐
Long 500 ATM calls: Γ=0.03, Θ=-0.25, S=USD 100, rebalance 3×/day, c=USD 0.01.

**Parts**: (a) Calculate daily theta cost
(b) Calculate daily transaction costs (3 rebalances × cost)
(c) Derive the break-even realized volatility formula
(d) Calculate σ_breakeven for 5-day holding period
(e) If realized vol = 35%, what's your expected PnL?

---

**Exercise 12.14** (Calendar Spread Analysis) ⭐⭐
Stock USD 100, strikes USD 100. Buy 90-day call, sell 30-day call.

**Parts**: (a) Calculate Greeks for each leg (use σ=25%, r=3%)
(b) Calculate net position Greeks (long - short)
(c) Is net theta positive or negative? Why?
(d) What happens when:
   - 30 days pass (short option expires)?
   - Volatility increases by 5%?
   - Stock moves to USD 110?

---

**Exercise 12.15** (Iron Condor Theta Collection) ⭐⭐⭐
SPY at USD 400, T=30 days, σ=18%, r=3%. Construct iron condor:
- Sell USD 410 call, buy USD 415 call (call spread)
- Sell USD 390 put, buy USD 385 put (put spread)

**Parts**: (a) Calculate premium collected for entire structure
(b) Calculate net theta per day
(c) Calculate maximum profit (stock stays in range)
(d) Calculate maximum loss (stock breaks out)
(e) What's the theta decay rate per day as % of max profit?
(f) At what stock prices do you start losing money?

---

**Exercise 12.16** (Vega Trading - Earnings Straddle) ⭐⭐⭐
AAPL at USD 175, earnings in 7 days. Current IV = 30%, expect spike to 50%.

**Parts**: (a) Buy ATM straddle: Calculate cost and vega
(b) Calculate PnL if IV → 50% immediately (no stock move, no time decay)
(c) Calculate PnL if IV → 50% AND stock moves ±USD 10
(d) After earnings, IV drops to 20%. What's your net PnL?
(e) What realized move (%) do you need to break even on the straddle?

---

**Exercise 12.17** (Cross-Greek Analysis - Weekend Effect) ⭐⭐⭐
Friday close: Long 1000 calls, S=USD 100, K=USD 100, T=7 days, Δ=0.50, Charm=-0.03/day.

**Parts**: (a) Expected delta after 3-day weekend (no stock move)?
(b) How many shares to adjust hedge on Monday open?
(c) If stock also moves to USD 103 over weekend, decompose delta change:
   - From charm (time decay)
   - From gamma (stock move)
(d) What's the cost of not adjusting for charm?

---

**Exercise 12.18** (Vanna Effect - Volatility Spike Simulation) ⭐⭐⭐
SPX at 2800, long 500 calls: Δ=0.48, Vanna=0.06. Implied vol increases from 15% to 40% (Δσ = +0.25).

**Parts**: (a) Calculate the vanna effect on delta: ΔΔ = Vanna×Δσ
(b) New delta after vol spike (before stock moves)?
(c) How many SPX futures to rebalance? (Each future = 1 delta)
(d) If SPX simultaneously drops 5%, decompose delta change:
   - From vanna (vol effect)
   - From gamma (price effect)
(e) Which dominates: vanna or gamma?

---

**Exercise 12.19** (Multi-Leg Position Greeks) ⭐⭐⭐
Portfolio with:
- 1000 calls: K=USD 105, Δ=0.45, Γ=0.028, Θ=-0.15, ν=0.30
- -500 calls: K=USD 110, Δ=0.28, Γ=0.022, Θ=-0.10, ν=0.24
- 200 shares: Δ=1.0, Γ=0, Θ=0, ν=0

**Parts**: (a) Calculate aggregate portfolio Greeks
(b) Is the portfolio delta-neutral? If not, how to adjust?
(c) What's the net gamma exposure?
(d) If stock moves USD 5, what's the estimated PnL?
(e) If volatility drops 3%, what's the estimated PnL?

---

**Exercise 12.20** (Dynamic Hedging Decision Tree) ⭐⭐⭐
Position: Short 2000 puts, K=USD 95, S=USD 100, T=14 days, Δ=-0.25, Γ=0.035.

Design a dynamic hedging protocol:

**Parts**: (a) Set rebalancing triggers:
   - Delta threshold?
   - Time threshold?
   - Volatility regime threshold?
(b) Calculate initial hedge (shares)
(c) Map out adjustments for scenarios:
   - Stock drops to USD 97
   - Stock drops to USD 93
   - Stock drops to USD 88 (near strike)
   - Volatility spikes 10%
(d) When should you hedge with options instead of stock?

---

### Part C: Computational & Simulation (Exercises 21-28)

**Exercise 12.21** (Monte Carlo Greeks Validation) 💻⭐⭐
**Computational Exercise - Python Required**

Validate Black-Scholes Greeks using Monte Carlo simulation.

**Task**: Write Python code to:
(a) Simulate 100,000 stock paths using GBM
(b) Calculate option payoffs at expiration
(c) Estimate Greeks using finite differences:
   - Delta: bump S by ±1%, average
   - Gamma: second difference
   - Vega: bump σ by ±1%
(d) Compare to analytical Black-Scholes Greeks
(e) Plot convergence as # simulations increases

**Parameters**: S=USD 100, K=USD 100, T=0.25, r=3%, σ=25%

---

**Exercise 12.22** (Dynamic Hedging Simulation) 💻⭐⭐⭐
**Computational Exercise - Python Required**

Simulate a delta-hedging strategy over time.

**Task**: Write Python code to:
(a) Simulate stock path (GBM, 30 days, hourly timesteps)
(b) Start: Short 1000 calls (ATM, 30-day expiry)
(c) Delta hedge initially
(d) Rebalance when |delta error| > threshold
(e) Track:
   - Cumulative PnL (option + hedge)
   - Number of rebalances
   - Transaction costs
   - Greeks over time

**Experiment**: Run with different rebalancing thresholds (0.01, 0.05, 0.10) and compare results.

---

**Exercise 12.23** (Gamma Scalping PnL Distribution) 💻⭐⭐⭐
**Computational Exercise - Python Required**

Analyze gamma scalping profitability under different volatility regimes.

**Task**: Write Python code to:
(a) Setup: Long 500 ATM calls, Γ=0.03, Θ=-0.20
(b) Simulate 1000 price paths (20 days)
(c) For each path, implement gamma scalping:
   - Delta hedge dynamically
   - Rebalance 3×/day
   - Track: gamma PnL, theta PnL, transaction costs
(d) Plot PnL distribution
(e) Calculate:
   - % of paths that profit
   - Average PnL
   - Break-even realized volatility

**Test scenarios**: σ_realized = 20%, 30%, 40%

---

**Exercise 12.24** (PnL Attribution System) 💻⭐⭐⭐
**Computational Exercise - Python Required**

Build an automated PnL attribution system.

**Task**: Write Python functions for:
```python
def calculate_greeks(S, K, T, r, sigma, option_type):
    """Returns dict of all Greeks"""
    
def attribute_pnl(greeks_t0, greeks_t1, market_moves):
    """Decomposes PnL into Greek components"""
    return {
        'delta_pnl': ...,
        'gamma_pnl': ...,
        'theta_pnl': ...,
        'vega_pnl': ...,
        'rho_pnl': ...,
        'residual': ...
    }
```

**Test**: Run on 5-day historical data (AAPL, SPY, or simulated) and generate daily PnL reports.

---

**Exercise 12.25** (Greeks Surface Visualization) 💻⭐⭐
**Computational Exercise - Python Required**

Create interactive 3D visualizations of Greeks surfaces.

**Task**: Generate 3D surface plots for:
(a) Delta surface: Δ(S, T) - strike fixed at USD 100
(b) Gamma surface: Γ(S, T) - strike fixed at USD 100
(c) Vega surface: ν(K, T) - stock fixed at USD 100
(d) Theta surface: Θ(S, T) - strike fixed at USD 100

Use: S ∈ [USD 80, USD 120], T ∈ [0.01, 1.0], K ∈ [USD 85, USD 115]

**Deliverable**: Four 3D plots with labeled axes and color maps.

---

**Exercise 12.26** (Hedging Error Analysis) 💻⭐⭐⭐
**Computational Exercise - Python Required**

Quantify hedging error vs rebalancing frequency.

**Task**: 
(a) Simulate 500 paths (30 days, σ=30%)
(b) For each path, delta hedge with different frequencies:
   - Daily, 2×/day, 4×/day, hourly
(c) Calculate hedging error: std dev of terminal PnL
(d) Plot: Hedging error vs frequency (should see √n relationship)
(e) Include transaction costs and find optimal frequency
(f) Compare to theoretical formula: Error ∝ Γ·σ·√(Δt)

---

**Exercise 12.27** (Real Market Data - VIX Spike Analysis) 💻⭐⭐⭐
**Computational Exercise - Python + Data Required**

Analyze actual options portfolio behavior during volatility spike.

**Task**: Use historical data (Feb 5, 2018 Volmageddon OR March 2020):
(a) Download SPX and VIX data
(b) Assume you owned ATM straddle on day before spike
(c) Calculate daily PnL attribution:
   - Stock move contribution (delta + gamma)
   - Volatility move contribution (vega)
   - Time decay (theta)
(d) Plot cumulative PnL by component
(e) What % of total PnL came from vega?

---

**Exercise 12.28** (Greeks-Based Portfolio Optimizer) 💻⭐⭐⭐⭐
**Computational Exercise - Python Required**

Build an optimizer to construct desired Greeks profile.

**Task**: Given target Greeks (e.g., Γ=100, Θ=-50, ν=0, Δ=0), find optimal portfolio of options (calls/puts, various strikes) that:
(a) Minimizes deviation from target Greeks
(b) Minimizes cost
(c) Uses at most 4 option positions

**Approach**: Use scipy.optimize or similar.

**Test cases**:
- Max gamma, zero theta (impossible—show trade-off)
- Max gamma, theta < -USD 100/day
- Delta-neutral, gamma = 0, vega = 1000

---

### Part D: Advanced Integration (Exercises 29-35)

**Exercise 12.29** (Earnings Trade Design) ⭐⭐⭐⭐
NVDA earnings tomorrow. Stock USD 450, current IV=45%, expect post-earnings IV=30%.

Design three strategies:
1. **Long volatility**: Profit if realized move > implied
2. **Short volatility**: Profit if realized move < implied  
3. **Gamma scalping**: Delta hedge and profit from convexity

**Parts**: For each strategy:
(a) Specify exact positions (strikes, quantities)
(b) Calculate Greeks
(c) Calculate PnL for scenarios:
   - Stock ±5%, ±10%, ±15%
   - IV drops to 30% immediately
   - Combine stock move + IV drop
(d) Which strategy has best risk/reward for your view?

---

**Exercise 12.30** (Multi-Greek Hedging) ⭐⭐⭐⭐
You have a large position: Long 5000 calls, K=USD 100, S=USD 105, T=45 days.
Calculate: Δ=0.72, Γ=0.018, Θ=-0.11, ν=0.26

**Goal**: Hedge to achieve Δ=0, Γ>0 (keep some convexity), minimize cost.

**Parts**: (a) Consider hedging instruments:
   - Underlying stock (Δ=1, Γ=0, ν=0)
   - ATM calls, K=USD 105 (calculate Greeks)
   - OTM puts, K=USD 100 (calculate Greeks)

(b) Set up system of equations for target Greeks
(c) Solve for quantities of each instrument
(d) Calculate:
   - Total hedge cost
   - Residual Greeks
   - PnL if stock moves ±USD 5
   - PnL if vol drops 5%

---

**Exercise 12.31** (Risk Limits System Design) ⭐⭐⭐⭐
Design a comprehensive Greeks-based risk management system.

**Task**: For a USD 50M options portfolio, specify:

(a) **Position Limits**:
   - Maximum |Δ| exposure?
   - Maximum |Γ| per 1% move?
   - Maximum |ν| per 1% vol move?
   - Maximum |Θ| decay per day?

(b) **Concentration Limits**:
   - Max % in one underlying?
   - Max % in one expiration?
   - Max % in one strike?

(c) **Scenario Limits**:
   - Stress test: -20% crash
   - Stress test: +10% gap up
   - Stress test: VIX doubles
   - Maximum loss in each scenario?

(d) **Monitoring & Alerts**:
   - What triggers immediate rebalancing?
   - What triggers partial position exit?
   - What triggers full liquidation?

(e) **Justify** each limit with numerical examples.

---

**Exercise 12.32** (Black Monday Forensic Analysis) ⭐⭐⭐⭐
Stylized one-day crash scenario (inspired by historical events like “Black Monday”):
- SPX: −20% close-to-open gap (toy)
- Implied vol: 20% → 60% (toy)

**Position**: Market maker short 10,000 SPX calls, K=280, 30 days to expiry.
**Initial Greeks** (per option): Δ=0.53, Γ=0.016, Θ=-0.18, ν=0.31

**Parts**: 
(a) Calculate initial hedge (SPX futures, each = USD 250×SPX)
(b) Calculate expected PnL if could rebalance continuously (theoretical)
(c) Calculate actual PnL given:
   - Overnight gap (no rebalancing opportunity)
   - Implied vol jump from 20% → 60%
   - Use full PnL attribution formula
(d) Decompose PnL:
   - Delta PnL (stock move)
   - Gamma PnL (convexity)
   - Vega PnL (vol spike)
   - Theta PnL (time decay)
(e) What % of loss came from inability to hedge (jump risk)?
(f) How could this be hedged with options?

---

**Exercise 12.33** (Crypto Options Hedging Challenge) ⭐⭐⭐⭐
BTC options on Deribit: BTC=USD 30k, strike=USD 32k, T=7 days, σ=80% (typical crypto vol).

**Challenges unique to crypto**:
- 24/7 trading (no overnight reprieve)
- High volatility (80% vs 20% for stocks)
- Settlement in BTC (not USD)
- Low liquidity (large spread)
- Frequent gaps

**Parts**:
(a) Calculate Greeks (note: use σ=80%)
(b) Compare rebalancing frequency to stock options:
   - Optimal f* for crypto vs equity
   - Why is crypto 4× higher?
(c) Design hedging strategy that accounts for:
   - Weekend trading
   - High transaction costs (0.05% vs 0.01%)
   - Gap risk
(d) Simulate 7-day period with realistic vol
(e) Calculate hedging efficiency and costs

---

**Exercise 12.34** (Volmageddon Trade Reconstruction) ⭐⭐⭐⭐
**Context (stylized vol spike)**: VIX 17→37, SPX −4% in a day. (Use actual historical data if you want; these are toy numbers.)

**Your position** (day before): Short VIX calls (bet on low vol continuing)
- Short 1000 VIX calls, K=20, VIX=17
- Greeks: Δ=0.35, Γ=0.08, ν=0.45, Θ=-0.25

**Parts**:
(a) What was the initial intuition? (Why short vol?)
(b) Calculate PnL from the VIX spike (17→37):
   - Delta effect
   - Gamma effect (huge!)
   - Vega effect
   - Total PnL
(c) What was your maximum loss if VIX→40, 50, 75?
(d) Design a hedging strategy that would have protected against this:
   - Using VIX puts (cost?)
   - Using put spreads (cheaper?)
   - Position sizing to limit max loss
(e) What was the fundamental flaw in the "short volatility" trade?

---

**Exercise 12.35** (Build a Trading System) 💻⭐⭐⭐⭐⭐
**Capstone Computational Exercise - Python Required**

Build a complete options trading and risk management system.

**System Requirements**:

```python
class OptionsPortfolio:
    def add_position(self, option, quantity)
    def calculate_portfolio_greeks(self)
    def rebalance_delta_hedge(self, underlying_price)
    def check_risk_limits(self) -> List[str]  # warnings
    def simulate_scenario(self, price_change, vol_change, days)
    def generate_pnl_report(self) -> dict
    
class GreeksCalculator:
    def black_scholes_greeks(self, S, K, T, r, sigma)
    def cross_greeks(self, S, K, T, r, sigma)
    
class HedgingEngine:
    def optimal_rebalance_frequency(self, gamma, sigma, cost)
    def execute_delta_hedge(self, target_delta, current_delta)
    def calculate_hedge_effectiveness(self)
```

**Deliverables**:
(a) Working code (documented, tested)
(b) Example portfolio with 5-10 positions
(c) Real-time PnL tracking
(d) Greeks dashboard (visualization)
(e) Risk limit monitoring
(f) Backtested performance on historical data

**Grading**: Code quality, completeness, documentation, testing.

---

## Solutions

> **📚 Complete Solutions Available**
> 
> Comprehensive, step-by-step solutions for all Chapter 12 exercises are available across multiple files:
> 
> ## Solution File Organization
> - **[Part A: Exercises 12.1-12.18 →](../solutions/ch12_solutions_a.md)** (Core Greeks + hedging foundations)
> - **[Part B: Exercises 12.19-12.25 →](../solutions/ch12_solutions_b.md)** (Portfolio Greeks + computational tooling)
> - **[Part C: Exercises 12.26-12.35 →](../solutions/ch12_solutions_c.md)** (Advanced computational + integration problems)
> 
> Solutions include:
> - Detailed mathematical derivations
> - Numerical examples with realistic market data
> - Code implementations for computational problems
> - Financial interpretation of results
> - Cross-references to related concepts
