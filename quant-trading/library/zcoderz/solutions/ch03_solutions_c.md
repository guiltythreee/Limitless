# Chapter 3 Solutions: Financial Applications

**📖 [← Back to Chapter 3](../chapters/ch03_measure_theory_probability_spaces.md) | [Part A: Warm-up & Conceptual →](ch03_solutions_a.md) | [Part B: Mathematical Problems →](ch03_solutions_b.md) | [Part D: Advanced & Computational →](ch03_solutions_d.md)**

## Navigation
**Back to Chapter**: [Chapter 3: Measure Theory & Probability Spaces →](../chapters/ch03_measure_theory_probability_spaces.md)
**Part A**: [Warm-up & Conceptual Solutions →](ch03_solutions_a.md)

---

# Part C: Financial Applications (Real-World Context)

## Financial Applications (F.1-F.8)

## Quick Navigation

- [F.1: Option Pricing Setup - Building Your First Financial Model](#f-1)
- [F.2: Digital Option Payoff - The Simplest Derivative](#f-2)
- [F.3: Change of Measure for GBM - The Bridge Between Worlds](#f-3)
- [F.4: Two-Period Model - Learning About Information](#f-4)
- [F.5: Portfolio Construction - Building a Multi-Asset Model](#f-5)
- [F.6: Risk Measures with L² - The Foundation of Modern Risk Management](#f-6)
- [F.7: Martingale Pricing - The Heart of Modern Finance](#f-7)
- [F.8: Barrier Option Measurability - Path-Dependent Derivatives](#f-8)

---

<a id="f-1"></a>
### F.1: Option Pricing Setup - Building Your First Financial Model

**Problem**: Consider Apple stock (AAPL) currently trading at USD 180.
(a) Construct a probability space for the stock price over one month
(b) Define the events A = "stock price above USD 190" and B = "stock price below USD 170"
(c) What σ-algebra contains these events?
(d) Express a call option payoff with strike USD 185 as a measurable function

**💡 Why This Matters**: This is where theory meets practice! Every option on every exchange in the world is priced using these mathematical tools. Understanding this foundation is the first step toward becoming a quantitative trader or risk manager.

**Solution**:

**(a) Probability space construction**:

Think of building a probability space like setting up a game board. We need three things: all possible outcomes (Ω), ways to measure events (ℱ), and how likely each outcome is (ℙ).

**The Sample Space - What Could Happen?**

**Ω = [0, ∞)** (all possible stock prices in one month)

**Plain English**: Apple could theoretically trade anywhere from USD 0 (bankruptcy—unlikely!) to infinity (very unlikely!). In reality, most probability will be concentrated near USD 180.

**⚠️ Common Question**: "Why allow infinite prices?" Because we want our mathematical model to be general. The probability measure will make extremely high prices astronomically unlikely.

**The σ-Algebra - What Can We Observe?**

**ℱ = ℬ([0, ∞))** (Borel σ-algebra)

**Plain English**: This is the collection of all "reasonable" sets we might care about, like:
- {S₁ > 190} = "Stock rallied"
- {170 ≤ S₁ ≤ 190} = "Stock stayed flat" 
- {S₁ ≤ 170} = "Stock dropped"

**📊 Professional Insight**: In practice, we can't distinguish between S₁ = 180.0000 and S₁ = 180.0001 (market microstructure limits precision), but mathematically treating prices as continuous simplifies the theory enormously.

**The Probability Measure - How Likely?**

**ℙ**: Log-normal distribution with parameters μ and σ

**Why log-normal?** Two key facts about stock prices:
1. **Can't go negative** (limited liability) → normal distribution doesn't work
2. **Returns are roughly normal** (empirical observation) → log-prices should be normal

If ln(S₁) ~ Normal(μ, σ²), then S₁ ~ LogNormal(μ, σ²) ✓

**Calculate the parameters**:
- Current price: S₀ = USD 180
- Annual risk-free rate: r = 5%
- Annual volatility: σ_annual = 30%
- Time horizon: T = 1/12 years (one month)

**Monthly parameters**:
- μ = ln(180) + (0.05 - 0.30²/2) × (1/12) = 5.1930 + 0.00042 ≈ **5.1934**
- σ = 0.30/√12 = **0.0866**

**Complete probability space**: 
**(Ω, ℱ, ℙ) = ([0, ∞), ℬ([0, ∞)), LogNormal(5.1934, 0.0866²))**

**🎯 What We've Accomplished**: We've transformed "Apple stock in one month" from a vague concept into a precise mathematical object. This is the foundation for pricing every derivative on AAPL!

**(b) Event definitions**:

Now let's define two events that a trader might care about.

**Event A = {S₁ > 190} = (190, ∞)**

**What it means**: "Apple rallies above USD 190"
**Why we care**: A call option with strike USD 185 would be in-the-money
**Probability**: Using our log-normal model, ℙ(A) ≈ 26.8%

**Event B = {S₁ < 170} = [0, 170)**

**What it means**: "Apple drops below USD 170"  
**Why we care**: A put option with strike USD 175 would be in-the-money
**Probability**: ℙ(B) ≈ 25% (roughly 1-in-4 chance)

**⚠️ Key Observation**: A and B are **disjoint** (A ∩ B = ∅). The stock can't simultaneously be above USD 190 AND below USD 170! This means there's a "middle region" [170, 190] where neither event occurs.

**📊 Professional Insight**: Real traders think in terms of probabilities of events like these. An options market maker might quote: "I'll sell you a digital option paying USD 100 if AAPL > 190 for USD 27" (roughly the probability times the payoff).

**(c) σ-algebra containing these events**:

What's the **minimal** σ-algebra that contains both A and B? Think of this as: "What's the coarsest way to partition the sample space while still being able to distinguish these two events?"

**Building σ({A, B}) step-by-step**:

**Start with our events**:
- A = (190, ∞) = "Stock above USD 190"
- B = [0, 170) = "Stock below USD 170"

**σ-algebra requirements** (must close under complements and unions):
- A^c = [0, 190] = "Stock at or below USD 190"
- B^c = [170, ∞) = "Stock at or above USD 170"

**The "middle region"**: 
- M = [170, 190] = A^c ∩ B^c = "Stock between USD 170 and USD 190"

**Complete σ-algebra**: σ({A, B}) contains exactly **8 sets**:

```
1. ∅              (impossible event)
2. [0, 170)       (event B: stock dropped)
3. [170, 190]     (middle region: stock flat)
4. (190, ∞)       (event A: stock rallied)
5. [0, 190]       (not A: stock didn't rally)
6. [170, ∞)       (not B: stock didn't drop)
7. [0, 170) ∪ (190, ∞)  (A or B: stock moved significantly)
8. [0, ∞) = Ω    (certain event)
```

**💡 Intuitive Picture**: Think of this σ-algebra as dividing the price space into three zones: "down", "flat", and "up". We can distinguish any combination of these zones, giving us 2³ = 8 possible sets.

**🎯 Trading Application**: An options desk might use this partition to classify market scenarios: "If AAPL drops (B), we hedge this way; if it rallies (A), we hedge that way; otherwise (M), we do nothing."

**(d) Call option payoff as measurable function**:

**What's a call option?** It's a contract giving you the **right** (not obligation) to buy AAPL at USD 185. At expiration, you decide whether to exercise based on whether it's profitable.

**The payoff function**:

```
f(S₁) = max(S₁ - 185, 0) = {
  S₁ - 185   if S₁ > 185  (exercise: buy at USD 185, sell at S₁)
  0          if S₁ ≤ 185  (don't exercise: worthless)
}
```

**Concrete examples**:
- If S₁ = USD 200: Payoff = max(200 - 185, 0) = **USD 15** (buy at USD 185, sell at USD 200)
- If S₁ = USD 190: Payoff = max(190 - 185, 0) = **USD 5** (small profit)
- If S₁ = USD 180: Payoff = max(180 - 185, 0) = **USD 0** (out-of-the-money, expires worthless)
- If S₁ = USD 170: Payoff = max(170 - 185, 0) = **USD 0** (no point exercising!)

**Why is f measurable?**

**Intuitive answer**: We can calculate the payoff using only the stock price S₁, which is observable (ℱ-measurable). Since f is just "look at S₁, apply a formula", it must be measurable too.

**Technical verification**: We need f⁻¹(B) ∈ ℬ([0, ∞)) for all Borel sets B.

**Key observation**: f only takes values in [0, ∞), and:
- f⁻¹([0, y]) = {ω : f(S₁(ω)) ≤ y} = {S₁ ≤ 185 + y} ∈ ℬ([0,∞))

Since intervals are Borel sets, f is measurable ✓

**⚠️ Why Measurability Matters**: If the payoff weren't measurable, we couldn't compute 𝔼[f(S₁)] (the expected payoff), which means we couldn't price the option! Measurability ensures we can integrate the payoff against our probability measure.

**💡 Try This**: A **put** option with strike K = 185 has payoff g(S₁) = max(185 - S₁, 0). Verify it's also measurable. What are the concrete payoffs if S₁ ∈ {170, 180, 190, 200}?

<a id="f-2"></a>
### F.2: Digital Option Payoff - The Simplest Derivative

**Problem**: A digital option pays USD 100 if S_T > 100, and USD 0 otherwise.
(a) Express this payoff as a simple function
(b) Verify it is measurable
(c) If S_T ~ LogNormal(4.5, 0.2²), compute the expected payoff under ℙ

**💡 Why This Matters**: Digital options (also called "binary options") are pure bets on market direction. They're popular with retail traders and form building blocks for more complex payoffs. Every exotic option can be thought of as a portfolio of digital options!

**Solution**:

**(a) Simple function representation**:

Think of a digital option as a casino bet: "Pays USD 100 if stock > 100, otherwise USD 0."

**The payoff function**:

f(S_T) = 100 · 𝟙_{S_T > 100}

where 𝟙_{S_T > 100} is the indicator function:

```
𝟙_{S_T > 100} = {
  1  if S_T > 100  (stock above barrier → you win)
  0  if S_T ≤ 100  (stock at/below barrier → you lose)
}
```

**Why it's called a "simple function"**:
- Takes only **finitely many values** (here: 0 and 100)
- Each value corresponds to a **measurable set** (here: (100, ∞) and [0, 100])
- Can be written as Σ cᵢ · 𝟙_{Aᵢ} where cᵢ are constants and Aᵢ are measurable sets

**📊 Trading Reality**: On exchanges like Nadex, you can buy digital options like "SPY > 450 by Friday pays USD 100" for around USD 70 if there's a 70% chance of SPY > 450.

**(b) Measurability verification**:

For f to be measurable, we need f⁻¹(B) ∈ ℬ(ℝ) for all Borel sets B.

**Key observation**: f only takes two values (0 and 100), so we only need to check four cases based on whether B contains these values.

| B contains | f⁻¹(B) | Is it Borel? |
|------------|--------|--------------|
| Neither 0 nor 100 | ∅ | ✓ Yes |
| Only 0 | [0, 100] | ✓ Yes (closed interval) |
| Only 100 | (100, ∞) | ✓ Yes (open ray) |
| Both 0 and 100 | ℝ | ✓ Yes (entire space) |

All preimages are Borel sets, so **f is measurable** ✓

**🎯 General principle**: Any simple function (finitely many values on measurable sets) is automatically measurable. That's why we love simple functions—they're the easiest building blocks!

**(c) Expected payoff computation**:

**Given**: S_T ~ LogNormal(4.5, 0.2²), which means ln(S_T) ~ N(4.5, 0.04)

**Goal**: Compute 𝔼^ℙ[f(S_T)] = 𝔼^ℙ[100 · 𝟙_{S_T > 100}]

**Step 1: Use linearity of expectation**

𝔼^ℙ[100 · 𝟙_{S_T > 100}] = 100 · 𝔼^ℙ[𝟙_{S_T > 100}] = 100 · ℙ(S_T > 100)

The key insight: **expectation of an indicator equals the probability of the event**.

**Step 2: Transform to normal distribution**

ℙ(S_T > 100) = ℙ(ln(S_T) > ln(100)) = ℙ(ln(S_T) > 4.6052)

Since ln(S_T) ~ N(4.5, 0.2²), standardize:

```
Z = (ln(S_T) - 4.5)/0.2 ~ N(0, 1)

ℙ(ln(S_T) > 4.6052) = ℙ(Z > (4.6052 - 4.5)/0.2) = ℙ(Z > 0.526)
```

**Step 3: Look up standard normal**

ℙ(Z > 0.526) = 1 - Φ(0.526) ≈ 1 - 0.7005 = **0.2995 ≈ 30%**

**Final answer**: 𝔼^ℙ[f(S_T)] = 100 × 0.30 = **USD 30.00**

**🎯 Interpretation**: Fair price for this digital bet is USD 30. If someone offers it for USD 25, buy it (positive expected value). If they want USD 35, pass (negative expected value).

**📊 Volatility effect**: If σ increases, the probability spreads out—could go either way depending on where USD 100 sits relative to the median. Here, USD 100 is above e^{4.5} ≈ USD 90, so higher volatility increases ℙ(S_T > 100) here because (ln 100 - μ)/σ > 0; an increase in σ decreases this z-score, decreasing Φ(z), so 1 - Φ(z) increases.

<a id="f-3"></a>
### F.3: Change of Measure for GBM - The Bridge Between Worlds

**Problem**: Consider a stock following the real-world dynamics:

dS_t = 0.12 S_t dt + 0.25 S_t dW_t under ℙ

where μ = 12% is the expected return and σ = 25% is the volatility. The risk-free rate is r = 5%.

(a) Write the SDE under the risk-neutral measure ℚ
(b) Compute the market price of risk θ = (μ - r)/σ
(c) Derive the Radon-Nikodym derivative Z_T = dℚ/dℙ at time T
(d) Verify 𝔼^ℙ[Z_T] = 1 using properties of exponential martingales
(e) Explain financially why Z_T > 1 when W_T < 0 (market goes down)

**💡 Why This Matters**: This is **the fundamental tool** of derivative pricing! Black-Scholes, risk-neutral pricing, hedging—everything rests on changing probability measures. Without this, we'd have no consistent way to price options across different stocks and strikes.

**Solution**:

**(a) SDE under risk-neutral measure ℚ**:

**The big idea**: In the real world (ℙ), stocks earn high returns because they're risky. But for pricing derivatives, we want a "risk-neutral world" (ℚ) where everything grows at the risk-free rate. This eliminates risk preferences from pricing formulas!

**Real-world SDE** (under ℙ):
```
dS_t = 0.12 S_t dt + 0.25 S_t dW_t
       ↑              ↑
   12% drift    25% volatility
(actual return) (randomness)
```

**Transform to risk-neutral world**: By Girsanov's theorem, define new Brownian motion:

W̃_t = W_t + θt where θ = (μ - r)/σ = (0.12 - 0.05)/0.25 = **0.28**

Under ℚ, W̃_t is a Brownian motion, and:

**Risk-neutral SDE** (under ℚ):
```
dS_t = 0.05 S_t dt + 0.25 S_t dW̃_t
       ↑              ↑
   5% drift     25% volatility
(risk-free rate) (unchanged!)
```

**Key observations**:
- **Drift changes**: 12% → 5% (from actual return to risk-free rate)
- **Volatility unchanged**: 25% → 25% (risk stays the same)
- **W̃_t is ℚ-Brownian motion**: Properly behaves like Brownian motion under new measure

**🎯 Why this works**: The measure change "absorbs" the risk premium (12% - 5% = 7% extra return for taking risk) into the probability distribution, allowing us to price using the risk-free rate.

**(b) Market price of risk**:

θ = (μ - r)/σ = (0.12 - 0.05)/0.25 = 0.07/0.25 = **0.28**

**What does θ = 0.28 mean?**

Think of θ as the "price tag" for bearing risk:
- **Numerator (μ - r) = 7%**: Risk premium investors demand for holding this stock instead of bonds
- **Denominator σ = 25%**: Amount of volatility (risk) they must bear
- **Ratio θ = 0.28**: For each 1% of volatility, investors demand 0.28% extra return

**Concrete example**: If another stock has σ = 40% but the same θ = 0.28, investors would demand μ - r = 0.28 × 0.40 = 11.2% risk premium.

**📊 Market context**: Historically, U.S. equities have θ ≈ 0.3-0.5, meaning they're fairly risk-averse. During crises, θ spikes (risk becomes more "expensive").

**(c) Radon-Nikodym derivative**:

The Radon-Nikodym derivative Z_T = dℚ/dℙ is the "conversion factor" between measures. Think of it as an exchange rate for probabilities.

**By Girsanov's theorem**:

Z_T = exp(-θ W_T - ½θ²T)

Substituting θ = 0.28:

**Z_T = exp(-0.28 W_T - 0.0392 T)**

**Key properties**:
- **Z_T > 0 always**: Exponential never hits zero (can't have negative probabilities!)
- **Z_0 = 1**: Both measures agree at time 0
- **{Z_t}_{t≥0} is a ℙ-martingale**: Fair game under real-world measure
- **𝔼^ℙ[Z_T] = 1**: Total probability is preserved (verified in part d)

**How to use it**: To compute ℚ-expectations using ℙ-simulations:

𝔼^ℚ[X] = 𝔼^ℙ[X · Z_T]

This lets us price derivatives by simulating the real-world SDE and reweighting!

**(d) Verification that 𝔼^ℙ[Z_T] = 1**:

For ℚ to be a valid probability measure, we need 𝔼^ℙ[Z_T] = 1 (total probability is conserved).

**Method 1: Martingale property**

Z_T = exp(-θ W_T - ½θ²T) is an exponential martingale with Z_0 = 1.

By the martingale property: 𝔼^ℙ[Z_T] = Z_0 = **1** ✓

**Method 2: Direct calculation** (more instructive)

```
𝔼^ℙ[Z_T] = 𝔼^ℙ[exp(-0.28 W_T - 0.0392 T)]
         = exp(-0.0392 T) · 𝔼^ℙ[exp(-0.28 W_T)]
```

Since W_T ~ N(0, T) under ℙ, we have -0.28 W_T ~ N(0, 0.28² · T).

For Y ~ N(0, σ²): 𝔼[e^Y] = e^{σ²/2}

Therefore:
```
𝔼^ℙ[exp(-0.28 W_T)] = exp(½ · 0.28² · T) = exp(0.0392 T)

𝔼^ℙ[Z_T] = exp(-0.0392 T) · exp(0.0392 T) = 1 ✓
```

**🎯 Why this matters**: The drift correction term (-½θ²T) precisely cancels the MGF term to ensure the measure change is valid!

**(e) Financial interpretation of Z_T > 1 when W_T < 0**:

When W_T < 0 (market drops), we have:

Z_T = exp(-0.28 × (negative number) - 0.0392 T) = exp(positive number - 0.0392 T)

For large enough |W_T|, this gives **Z_T > 1**.

More precisely, Z_T > 1 ⟺ -θW_T - ½θ²T > 0 ⟺ W_T < -½θT = -0.14 (for θ = 0.28, T = 1 year). The intuitive shorthand "W_T < 0" captures the qualitative direction.

**What does this mean?**

**Mathematical interpretation**:
- Z_T > 1 means ℚ assigns **more** probability weight to this path than ℙ does
- We're "upweighting" bad scenarios when we transform to the risk-neutral measure

**Financial interpretation**: The risk-neutral measure tilts probabilities via θ.
- Under ℙ (real world): Market drops have their natural probability
- Under ℚ (pricing measure): When μ > r (so θ > 0), downside paths get relatively more weight

**Concrete example**: Suppose W_T = -1 (one standard deviation drop over time T)

```
Z_T = exp(-0.28 × (-1) - 0.0392 T) = exp(0.28 - 0.0392 T)
```

For T = 1 year: Z_T = exp(0.24) ≈ 1.27

**What this means for pricing**: A path where the market drops by 1σ gets weighted 27% more heavily in option pricing than its real-world probability suggests. This is why out-of-the-money puts are "expensive"—they pay off in scenarios that risk-averse investors want to hedge!

**🎯 Volatility smile connection**: This risk-aversion effect is part of why we see volatility smiles (implied vol increasing for OTM puts)—the market prices in this fear of downside moves.

<a id="f-4"></a>
### F.4: Two-Period Model - Learning About Information

**Problem**: Stock prices are S₀ = USD 100, and at t=1, S₁ can be USD 110 or USD 90 with equal probability. At t=2, S₂ can go up or down by 10% from S₁.
(a) Construct the probability space (Ω, ℱ, ℙ)
(b) Define the filtration {ℱ₀, ℱ₁, ℱ₂}
(c) Compute 𝔼[S₂|S₁]
(d) Show that S₁ is ℱ₁-measurable but S₂ is not

**💡 Why This Matters**: Filtrations model **information revelation over time**—the key to understanding conditional expectations, trading strategies, and what's knowable when. This discrete model is the binomial tree that underlies the Cox-Ross-Rubinstein option pricing formula!

**Solution**:

**(a) Probability space construction**:

This is a binomial tree model with two periods. Let's build it systematically.

**Sample space**: List all possible price paths over two periods:

```
Ω = {ω₁, ω₂, ω₃, ω₄}

ω₁: 100 → 90 → 81   (down-down: 100 × 0.90 × 0.90 = 81)
ω₂: 100 → 90 → 99   (down-up:   100 × 0.90 × 1.10 = 99)  
ω₃: 100 → 110 → 99  (up-down:   100 × 1.10 × 0.90 = 99)
ω₄: 100 → 110 → 121 (up-up:     100 × 1.10 × 1.10 = 121)
```

**σ-algebra**: ℱ = P(Ω) = all 2⁴ = 16 subsets
- For finite Ω, we always use the power set (all subsets are measurable)

**Probability measure**: Equal probability for each path:

ℙ(ω₁) = ℙ(ω₂) = ℙ(ω₃) = ℙ(ω₄) = 1/4

**Complete space**: **(Ω, ℱ, ℙ) = ({ω₁, ω₂, ω₃, ω₄}, P(Ω), Uniform)**

**📊 Binomial tree visualization**:
```text
   t=0         t=1            t=2

                                   121  (ω₄: uu)  100·1.10·1.10
                              ↗
                       110
                    ↗       ↘
                                   99   (ω₃: ud)  100·1.10·0.90
   100
                                   99   (ω₂: du)  100·0.90·1.10
                    ↘       ↗
                       90
                              ↘
                                   81   (ω₁: dd)  100·0.90·0.90
```

Each path has ℙ(ω_i) = 1/4. S_2 = 99 occurs on both (ud) and (du) paths,
so the t=2 node alone doesn't reveal whether the up-step came at t=1 or t=2.

Note that ω₂ and ω₃ both reach S₂ = 99 (path-dependence matters for American options!).

**(b) Filtration definition**:

A filtration models information revelation: what's observable at each time?

**Time 0 (before market opens)**:

ℱ₀ = {∅, Ω} (trivial σ-algebra)

**What we know**: Nothing! Stock hasn't moved yet.

**Time 1 (after first move)**:

ℱ₁ = {∅, {ω₁, ω₂}, {ω₃, ω₄}, Ω}

**What we know**: Whether S₁ = 90 (down-world {ω₁, ω₂}) or S₁ = 110 (up-world {ω₃, ω₄})  
**What we don't know**: Which of ω₁, ω₂ we're in (can't see S₂ yet)

**Explicit events in ℱ₁**:
- {ω₁, ω₂} = "S₁ = 90" (first move was down)
- {ω₃, ω₄} = "S₁ = 110" (first move was up)

**Time 2 (full information)**:

ℱ₂ = P(Ω) (all 16 subsets)

**What we know**: Complete price path—can distinguish all four outcomes

**Filtration property**: ℱ₀ ⊆ ℱ₁ ⊆ ℱ₂ ✓ (information increases, never decreases)

**🎯 Trading interpretation**: At t=1, you know S₁ but must decide on hedging before learning S₂. Adapted trading strategies can only use information in {ℱ_t}!

**(c) Computing 𝔼[S₂|S₁]**:

Conditional expectation asks: "Given what I know at time 1 (namely S₁), what's my best guess for S₂?"

**Case 1: If S₁ = 90** (we're in down-world {ω₁, ω₂}):

From 90, stock can go to 81 (ω₁) or 99 (ω₂) with equal probability:

𝔼[S₂ | S₁ = 90] = ½ · 81 + ½ · 99 = **90**

**Case 2: If S₁ = 110** (we're in up-world {ω₃, ω₄}):

From 110, stock can go to 99 (ω₃) or 121 (ω₄) with equal probability:

𝔼[S₂ | S₁ = 110] = ½ · 99 + ½ · 121 = **110**

**Result as a random variable**:

𝔼[S₂|S₁] = S₁ = {
  90   if ω ∈ {ω₁, ω₂}
  110  if ω ∈ {ω₃, ω₄}
}

**🎯 Key observation**: 𝔼[S₂|S₁] = S₁ (martingale property!)

This means the stock price is a **fair game**—knowing today's price, the expected future price equals today's price. This is the discrete version of the martingale property that underlies risk-neutral pricing.

**(d) Measurability verification**:

Measurability asks: "Can we determine the value of this random variable using only the information in the σ-algebra?"

**S₁ is ℱ₁-measurable**: ✓ YES

**Why?** S₁ takes two values (90 or 110), and ℱ₁ can distinguish between them:
- Event {S₁ = 90} = {ω₁, ω₂} ∈ ℱ₁ ✓
- Event {S₁ = 110} = {ω₃, ω₄} ∈ ℱ₁ ✓

**Intuition**: At time 1, we know S₁, so it's measurable with respect to ℱ₁. Makes sense!

**S₂ is NOT ℱ₁-measurable**: ✗ NO

**Why?** Consider the event {S₂ = 99}:
- {S₂ = 99} = {ω₂, ω₃} (both paths reach 99)

But {ω₂, ω₃} ∉ ℱ₁! The filtration ℱ₁ only contains:
- {∅, {ω₁, ω₂}, {ω₃, ω₄}, Ω}

We can't distinguish "ω₂ or ω₃" using only time-1 information.

**Intuition**: At time 1, we don't know S₂ yet—it's in the future! So it's not measurable with respect to ℱ₁.

**🎯 General principle**: For an adapted process, X_t is ℱ_s-measurable for all s ≥ t. The converse direction can fail: an ℱ_s-measurable random variable need not have t ≤ s (e.g., constants are ℱ_s-measurable for every s).

<a id="f-5"></a>
### F.5: Portfolio Construction - Building a Multi-Asset Model

**Problem**: Consider a portfolio with:
- Apple (AAPL): USD 10,000, σ = 0.30
- Microsoft (MSFT): USD 15,000, σ = 0.28  
- Google (GOOGL): USD 20,000, σ = 0.32
(a) Construct the probability space (Ω, ℱ, ℙ) for daily returns
(b) Express the portfolio value as a random variable
(c) What σ-algebra makes the portfolio value measurable?

**💡 Why This Matters**: Single-asset models are unrealistic—real portfolios have multiple correlated assets. This problem shows how measure theory handles multivariate returns, correlations, and portfolio risk!

**Solution**:

**(a) Probability space construction**:

We're modeling daily returns for three stocks simultaneously.

**Sample space**: Ω = ℝ³

Each outcome ω = (r_AAPL, r_MSFT, r_GOOGL) represents the three daily returns.

**σ-algebra**: ℱ = ℬ(ℝ³) (Borel sets in 3D)

We can measure events like:
- {r_AAPL > 0.02} = "Apple up more than 2%"
- {r_AAPL > 0, r_MSFT < 0} = "Apple up and Microsoft down"
- {||r|| < 0.01} = "All returns within ±1%"

**Probability measure**: Multivariate normal distribution

**(r_AAPL, r_MSFT, r_GOOGL) ~ N(μ, Σ)**

where:
- **μ** = mean vector (expected daily returns, typically ~0.05% each)
- **Σ** = covariance matrix (captures volatilities AND correlations!)

**Daily volatilities** (annual ÷ √252):
- σ_AAPL ≈ 0.019, σ_MSFT ≈ 0.018, σ_GOOGL ≈ 0.020

**Key point**: Σ is NOT diagonal—tech stocks are correlated (ρ ≈ 0.6-0.7)!

**Complete space**: **(Ω, ℱ, ℙ) = (ℝ³, ℬ(ℝ³), N(μ, Σ))**

**(b) Portfolio value as random variable**:

**Initial value**: V₀ = USD 10,000 + USD 15,000 + USD 20,000 = **USD 45,000**

**After one day**:

V₁ = V₀ + (change in AAPL) + (change in MSFT) + (change in GOOGL)

V₁ = 45,000 + 10,000 · r_AAPL + 15,000 · r_MSFT + 20,000 · r_GOOGL

**As a random variable**: V₁: ℝ³ → ℝ

**Key properties**:
- **Linear in returns**: V₁ = V₀ + w^T r where w = (10,000, 15,000, 20,000) and r = (r_AAPL, r_MSFT, r_GOOGL)
- **Normally distributed**: Since r ~ N(μ, Σ), we have V₁ ~ N(45,000 + w^T μ, w^T Σ w)
- **Portfolio variance**: Var(V₁) = w^T Σ w (depends on correlations!)

**📊 Example calculation**: If daily returns are r = (0.01, -0.005, 0.02):

V₁ = 45,000 + 10,000(0.01) + 15,000(-0.005) + 20,000(0.02) = **USD 45,425**

**(c) σ-algebra for portfolio value measurability**:

V₁ is measurable with respect to **σ({r_AAPL, r_MSFT, r_GOOGL}) = ℬ(ℝ³)**

**Why?** V₁ is a linear function of the three returns:
- V₁ = f(r_AAPL, r_MSFT, r_GOOGL) where f(x, y, z) = 45,000 + 10,000x + 15,000y + 20,000z
- Linear functions are continuous → continuous functions are measurable ✓

**What does this mean?**
- **Can compute V₁ knowing all three returns**: ✓
- **Can compute V₁ knowing only AAPL return**: ✗ (need all three!)
- **Can compute V₁ knowing AAPL and MSFT**: ✗ (still need GOOGL!)

**General principle**: A portfolio of n assets requires σ-algebra generated by all n returns.

**🎯 Practical insight**: Risk systems must track the **entire correlation matrix** Σ, not just individual volatilities. Portfolio risk ≠ sum of individual risks!

<a id="f-6"></a>
### F.6: Risk Measures with L² - The Foundation of Modern Risk Management

**Problem**: Consider a portfolio loss L ∈ L²(Ω, ℱ, ℙ) (positive means loss).
(a) Explain why VaR₀.₉₅(L) := inf{ℓ : ℙ(L ≤ ℓ) ≥ 0.95} is well-defined
(b) Define ES₀.₉₅(L) and explain when you can write ES₀.₉₅(L) = 𝔼[L | L ≥ VaR₀.₉₅(L)]
(c) Why is the L² assumption stronger than needed, and what does it buy you anyway?

**💡 Why This Matters**: Risk management is the heart of modern finance! This problem teaches you why the L² structure is so important for risk measures like VaR and Expected Shortfall. Understanding this is crucial for anyone working in quantitative finance or risk management.

**Solution**:

**(a) VaR₀.₉₅(L) is well-defined**:

**Step 1: What is Value at Risk?**
**Value at Risk definition (on loss)**: VaR₀.₉₅(L) = inf{ℓ : ℙ(L ≤ ℓ) ≥ 0.95}
- **In words**: The smallest loss such that there's a 95% chance the portfolio's loss won't exceed it
- **Example**: If VaR₀.₉₅ = USD 10,000, then with 95% probability the loss is ≤ USD 10,000

**Step 2: Why is it well-defined?**
**Why it's well-defined**:
1. **L is measurable**: Since L ∈ L²(Ω, ℱ, ℙ), we have L is ℱ-measurable
2. **Distribution function exists**: F_L(ℓ) = ℙ(L ≤ ℓ) is well-defined for all ℓ ∈ ℝ
3. **F_L is right-continuous**: ensures the infimum is attained, so VaR is a min, not just an inf.
4. **F_L is non-decreasing**: The quantile set is nonempty; we take the left-quantile

**Step 3: Mathematical justification**
**Mathematical justification**:
- **VaR is a quantile**: For any measurable L, the CDF F_L(ℓ) = ℙ(L ≤ ℓ) is defined and is right-continuous and non-decreasing, so the left-quantile inf{ℓ : F_L(ℓ) ≥ 0.95} is well-defined.
- **L² is not required for VaR**: We assume L ∈ L² mainly because it implies L ∈ L¹ (useful for ES and conditional expectations).

**🎯 Key Insight**: VaR is well-defined because we can always find the 95th percentile of any distribution!

**(b) Expected Shortfall exists**:

**Step 1: What is Expected Shortfall?**
**Expected Shortfall definition (on loss)**: ES₀.₉₅(L) = 𝔼[L | L ≥ VaR₀.₉₅(L)]
- **In words**: The average loss in the worst 5% of scenarios
- **Example**: If ES₀.₉₅ = USD 15,000, then in the worst 5% of cases, the average loss is USD 15,000

**Step 2: Why does it exist?**
**Why it exists**:
1. **Conditional expectation exists**: Since L ∈ L², we have L ∈ L¹, so 𝔼[L] exists
2. **Tail event handling**: For continuous L, ℙ(L ≥ VaR₀.₉₅(L)) = 1 - 0.95 = 0.05 > 0. In general, the identity ES_α(L) = 𝔼[L | L ≥ VaR_α(L)] holds when L has a continuous distribution (no atom at VaR_α). For discrete L, use the integral form ES_α(L) = (1/(1-α)) ∫_α^1 VaR_u(L) du, or equivalently the truncated-tail formula that compensates for atoms.
3. **Conditional expectation is well-defined (when used)**: 𝔼[L | L ≥ VaR₀.₉₅(L)] = 𝔼[L 𝟙_{L ≥ VaR₀.₉₅(L)}] / ℙ(L ≥ VaR₀.₉₅(L))

**Step 3: Mathematical justification**
**Mathematical justification**:
- **L 𝟙_{L ≥ VaR₀.₉₅(L)} is measurable**: Product of measurable functions
- **L 𝟙_{L ≥ VaR₀.₉₅(L)} ∈ L¹**: Since L ∈ L² and indicator functions are bounded
- **Therefore**: 𝔼[L 𝟙_{L ≥ VaR₀.₉₅(L)}] exists
- **Tail probability positive in continuous case**: Ensures the conditional expectation form is valid

**🎯 Key Insight**: Expected Shortfall is well-defined for L ∈ L¹; use the integral (quantile) definition in general, and the conditional-tail formula when applicable.

**(c) Why square integrability matters (and what it doesn’t)**:

- **VaR does not need L²**: VaR is a quantile of L; measurability is enough to define it.
- **ES needs integrability**: ES involves a tail expectation; L ∈ L² implies L ∈ L¹, so expressions like 𝔼[L 𝟙_{L ≥ VaR₀.₉₅(L)}] are finite and the tail-conditional formula (when applicable) makes sense.
- **L² unlocks geometry**: In L², conditional expectation 𝔼[X|𝒢] is an orthogonal projection and solves the mean-squared-error minimization problem.
- **Why we keep L² here**: Many later tools (martingales and the Itô integral) are first developed in an L² framework, so this assumption keeps the core machinery clean.

**💡 Try This**: What would happen if we tried to compute ES for a portfolio that wasn't in L¹? Hint: the integral defining ES is over the tail of L; if 𝔼[|L|·𝟙_{L ≥ VaR}] = ∞, ES is not finite.

<a id="f-7"></a>
### F.7: Martingale Pricing - The Heart of Modern Finance

**Problem**: Under risk-neutral measure ℚ, the discounted stock price e^{-rt}S_t is a martingale.
(a) Show that the discounted call option price e^{-rt}C_t is also a ℚ-martingale
(b) Use this to explain why C₀ = e^{-rT}𝔼^ℚ[max(S_T - K, 0)]
(c) What role does the Radon-Nikodym derivative play?

**💡 Why This Matters**: This is the foundation of modern derivative pricing! The martingale property ensures that option prices are consistent with no-arbitrage, and understanding this is crucial for anyone working with derivatives or quantitative finance.

**Solution**:

**(a) Discounted call option price is a martingale**:

**Step 1: What are we trying to show?**
We want to show that the discounted call option price is a martingale under the risk-neutral measure.

**Step 2: Set up the problem**
**Setup**: Under risk-neutral measure ℚ, e^{-rt}S_t is a martingale.

**Call option price**: C_t = e^{-r(T-t)}𝔼^ℚ[max(S_T - K, 0) | ℱ_t]
- **What this means**: The option price is the discounted expected payoff

**Step 3: Calculate the discounted option price**
**Discounted call option price**: e^{-rt}C_t = e^{-rt} × e^{-r(T-t)}𝔼^ℚ[max(S_T - K, 0) | ℱ_t]
= e^{-rT}𝔼^ℚ[max(S_T - K, 0) | ℱ_t]

**Step 4: Show the martingale property**
**Martingale property**: Need to show 𝔼^ℚ[e^{-rt}C_t | ℱ_s] = e^{-rs}C_s for s ≤ t

**Proof**:
𝔼^ℚ[e^{-rt}C_t | ℱ_s] = 𝔼^ℚ[e^{-rT}𝔼^ℚ[max(S_T - K, 0) | ℱ_t] | ℱ_s]

**Pull constant e^{-rT} outside the expectation (linearity)**: = e^{-rT}𝔼^ℚ[𝔼^ℚ[max(S_T - K, 0) | ℱ_t] | ℱ_s]

**Using tower property**: = e^{-rT}𝔼^ℚ[max(S_T - K, 0) | ℱ_s]

**By definition of C_s**: = e^{-rT}𝔼^ℚ[max(S_T - K, 0) | ℱ_s]
= e^{-rs} · e^{-r(T-s)}𝔼^ℚ[max(S_T - K, 0) | ℱ_s]
= e^{-rs} · C_s

**Therefore**: e^{-rt}C_t is a ℚ-martingale ✓

**🎯 Key Insight**: The discounted option price is a martingale because it represents the fair value of the option at each point in time!

**(b) Deriving C₀ = e^{-rT}𝔼^ℚ[max(S_T - K, 0)]**:

Apply the martingale property between t=0 and t=T to the discounted call price M_t := e^{-rt}C_t. Since M is a ℚ-martingale with terminal value M_T = e^{-rT}max(S_T - K, 0), the martingale property gives M_0 = 𝔼^ℚ[M_T], i.e., C_0 = 𝔼^ℚ[e^{-rT}max(S_T - K, 0)] = e^{-rT}𝔼^ℚ[max(S_T - K, 0)].

**🎯 Key Insight**: This is the **risk-neutral pricing formula** (the conditional expectation evaluated under the lognormal S_T distribution gives the closed-form Black-Scholes formula).

**(c) Role of the Radon-Nikodym derivative**:

**Step 1: What is the connection?**
**The connection**: The Radon-Nikodym derivative Z = dℚ/dℙ enables the change from real-world measure ℙ to risk-neutral measure ℚ.

**Step 2: Change of measure formula**
**Change of measure formula**: 𝔼^ℚ[max(S_T - K, 0)] = 𝔼^ℙ[max(S_T - K, 0) × Z]

**Complete pricing formula**: C_0 = e^{-rT}𝔼^ℚ[max(S_T - K, 0)] = e^{-rT}𝔼^ℙ[max(S_T - K, 0) × Z]

**Step 3: Why does this matter?**
**Why this matters**:
1. **Real-world simulation**: We can simulate under ℙ (easier) and use Z to convert to ℚ-expectations
2. **Risk adjustment**: Z accounts for risk preferences in the pricing
3. **Consistency**: All assets are priced consistently under the same measure ℚ
4. **Hedging**: The martingale property ensures that hedging strategies work

**Step 4: Concrete example**
**Concrete example**:
- **Under ℙ**: Stock has drift μ (real expected return)
- **Under ℚ**: Stock has drift r (risk-free rate)  
- **Z reweights ℙ-paths so that, under ℚ, the stock has drift r (this is the change-of-measure content of Girsanov's theorem)**
- **Result**: Option prices are consistent with no-arbitrage

**🎯 Key Insight**: The Radon-Nikodym derivative is the bridge between real-world probabilities (what actually happens) and risk-neutral probabilities (what we use for pricing). It ensures that option prices are consistent with market equilibrium and no-arbitrage conditions.

**💡 Try This**: What would happen if we tried to price options using the real-world measure instead of the risk-neutral measure? Would we get the same prices?

<a id="f-8"></a>
### F.8: Barrier Option Measurability - Path-Dependent Derivatives

**Problem**: A down-and-out call pays max(S_T - K, 0) if S_t > B for all t ∈ [0, T], and USD 0 otherwise.
(a) Express this payoff mathematically
(b) Is this payoff measurable with respect to ℱ_T? Why?
(c) What filtration is needed to define this payoff?

**💡 Why This Matters**: Barrier options are path-dependent derivatives that are very common in practice! Understanding their measurability is crucial for pricing and hedging. This problem teaches you how to handle more complex derivatives that depend on the entire price path.

**Solution**:

**(a) Mathematical expression**:

**Step 1: What is a down-and-out call?**
A down-and-out call is like a regular call option, but it becomes worthless if the stock price ever goes below a certain barrier level B.

**Step 2: Break down the payoff**
**Payoff function**: f(S) = {
  max(S_T - K, 0) if min_{t∈[0,T]} S_t > B  (stock never hit barrier)
  0                otherwise                 (stock hit barrier)
}

**Step 3: Express using indicator functions**
**Using indicator functions**: f(S) = max(S_T - K, 0) × 𝟙_{min_{t∈[0,T]} S_t > B}

**Alternative notation**: f(S) = max(S_T - K, 0) × 𝟙_{S_t > B for all t ∈ [0, T]}

**Step 4: Identify key components**
**Key components**:
- **Call payoff**: max(S_T - K, 0) (standard call option payoff)
- **Barrier condition**: 𝟙_{min_{t∈[0,T]} S_t > B} (barrier never hit)
- **Knock-out**: Payoff becomes 0 if barrier is hit

**🎯 Key Insight**: The payoff depends on the entire price path, not just the final price!

**(b) Measurability with respect to ℱ_T**:

**Step 1: What are we trying to show?**
**Answer**: **YES**, the payoff is ℱ_T-measurable.

**Step 2: Break down the components**
**Why**:
1. **S_T is ℱ_T-measurable**: By definition of adapted process
2. **max(S_T - K, 0) is ℱ_T-measurable**: Composition of measurable functions
3. **min_{t∈[0,T]} S_t is ℱ_T-measurable (under a.s. continuous paths)**: On [0, T], for continuous sample paths (e.g., GBM),
   min_{t∈[0,T]} S_t = inf_{t∈Q∩[0,T]} S_t, an infimum of a countable family of measurable r.v.'s
4. **𝟙_{min_{t∈[0,T]} S_t > B} is ℱ_T-measurable**: Indicator of a measurable set
5. **Product is ℱ_T-measurable**: Product of measurable functions

**Step 3: Detailed verification**
**Detailed verification**:
- **{S_T ≤ s} ∈ ℱ_T for all s**: S_T is adapted
- **With continuous paths**: {min_{t∈[0,T]} S_t > B} = ∪_{n≥1} ∩_{t∈Q∩[0,T]} {S_t ≥ B + 1/n}, a countable union of countable intersections of ℱ_T-events; hence the event lies in ℱ_T. (Equivalently, one can work with the weaker condition min S_t ≥ B, which differs from min S_t > B only on the null set {min S_t = B}.)
- **{max(S_T - K, 0) ≤ x} ∈ ℱ_T for all x**: Continuous function of measurable variable
- **Therefore**: f(S) is ℱ_T-measurable ✓

**🎯 Key Insight**: The payoff is measurable because we can determine it using only the information available at time T!

**(c) Required filtration**:

**Step 1: What information do we need?**
The terminal payoff is ℱ_T-measurable (see (b)), so it is defined as soon as ℱ_T is fine enough to see the entire path of S on [0, T]. For pricing/hedging we need the whole filtration {ℱ_t}_{t∈[0,T]} so the option price process C_t is adapted.

**Step 2: Why do we need the complete filtration?**
**Why**:
1. **S_t must be ℱ_t-measurable**: For all t ∈ [0, T]
2. **Barrier condition requires path information**: Need to know S_t for all t ∈ [0, T]
3. **Minimum requires all time points**: min_{t∈[0,T]} S_t needs S_t for all t

**Step 3: Explicit construction**
**Explicit construction**:
- **ℱ_t = σ({S_s : s ≤ t})**: Information up to time t
- **ℱ_T = σ({S_t : t ∈ [0, T]})**: Complete path information
- **Payoff is ℱ_T-measurable**: Can be computed using complete path

**Step 4: Financial interpretation**
**Financial interpretation**:
- **Path-dependent option**: Payoff depends on entire price path, not just final price
- **Barrier monitoring**: Must observe price continuously to detect barrier hits
- **Knock-out feature**: Option becomes worthless if barrier is hit at any time

**🎯 Key Insight**: Barrier options require more information than standard options because their payoff depends on the entire price path, not just the final price. This is why they need the complete filtration rather than just ℱ_T.

**💡 Try This**: What would happen if we tried to price a barrier option using only ℱ_T? Would we get the right price?

**🎯 Summary**: This problem shows how measure theory handles path-dependent derivatives - we need the complete filtration to capture all the information needed to determine the payoff!

---

*[Continue to Part D: Advanced & Computational →](ch03_solutions_d.md)*
