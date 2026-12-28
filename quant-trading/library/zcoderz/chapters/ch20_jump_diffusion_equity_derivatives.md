# Chapter 20: Jump-Diffusion for Equity Derivatives

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 19](ch19_poisson_processes_jump_diffusion_risk.md) | [Ch 21 →](ch21_stochastic_volatility_models.md) | [💡 Solutions](../solutions/ch20_solutions_a.md)

**⏱️ Reading Time**: 3-4 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐⭐☆☆ (Merton and Kou models extend Black-Scholes intuitively)
- Mathematical: ⭐⭐⭐☆☆ (PIDEs - partial integro-differential equations)
- Implementation: ⭐⭐⭐☆☆ (pricing with jumps, characteristic functions)
- Production: ⭐⭐⭐⭐☆ (calibration to implied volatility skew can be challenging)

**🎯 Career Relevance**: 
- **Quant Researcher**: Important - Extensions beyond Black-Scholes for capturing skew
- **Quant Trader**: Important - Understanding volatility skew and jump risk hedging
- **Quant Developer**: Important - Implementing Merton and Kou models for equity options
- **Model Risk**: Important - Validating jump parameter calibration and model selection

**Prerequisites**: 
- Ch 19: Poisson Processes (jump process foundations)
- Ch 11: Black-Scholes (baseline European option pricing)

**After this chapter, you can claim on your CV**:
- "Implemented Merton jump-diffusion model for equity options with volatility skew calibration"
- "Calibrated Kou double-exponential jump parameters to market implied volatility surfaces"

---

## Table of Contents

- [Fast Path (10 minutes)](#fast-path-10-minutes)
- [Prerequisites](#prerequisites)
- [20.1: Kou Double-Exponential Model](#20-1-kou-model)
  - [20.1.1: Why Jumps in Equity Options?](#section-20-1-1-why-jumps-in-equity-options)
  - [20.1.2: Kou Model Specification](#section-20-1-2-kou-model-specification)
  - [20.1.3: Characteristic Function and Pricing](#section-20-1-3-characteristic-function-and-pricing)
  - [20.1.4: Calibration to Market Data](#section-20-1-4-calibration-to-market-data)
- [20.2: Jump Greeks and Event Hedging](#20-2-jump-greeks)
  - [20.2.1: Why Jump Greeks Are Different](#section-20-2-1-why-jump-greeks-are-different)
  - [20.2.2: Jump Delta and Gamma](#section-20-2-2-jump-delta-and-gamma)
  - [20.2.3: Event Hedging Strategies](#section-20-2-3-event-hedging-strategies)
- [20.3: Advanced Jump Models](#20-3-advanced-jumps)
  - [20.3.1: Variance Gamma (VG) Model](#section-20-3-1-variance-gamma-vg-model)
  - [20.3.2: Normal Inverse Gaussian (NIG)](#section-20-3-2-normal-inverse-gaussian-nig)
  - [20.3.3: Model Selection Criteria](#section-20-3-3-model-selection-criteria)
- [20.4: Numerical Methods for Jumps](#20-4-numerics)
  - [20.4.1: PIDE Discretization](#section-20-4-1-pide-discretization)
  - [20.4.2: Monte Carlo with Jumps](#section-20-4-2-monte-carlo-with-jumps)
  - [20.4.3: Fourier Methods](#section-20-4-3-fourier-methods)
  - [20.4.4: Stability and Convergence](#section-20-4-4-stability-and-convergence)
- [Summary](#summary)
  - [Key Takeaways](#key-takeaways)
  - [Connections to Previous Material](#connections-to-previous-material)
  - [Looking Ahead to Chapter 21](#looking-ahead-to-chapter-21)
  - [Final Thoughts](#final-thoughts)
- [Quick Reference Card](#quick-reference-card-chapter-20-jump-diffusion-models-equity-derivatives)
- [References](#references)
- [Exercises](#exercises)
  - [Tier 1: Foundations (Exercises 1-5)](#tier-1-foundations-exercises-1-5)
  - [Tier 2: Pricing & Calibration (Exercises 6-9)](#tier-2-pricing-calibration-exercises-6-9)
  - [Tier 3: Greeks & Hedging (Exercises 10-13)](#tier-3-greeks-hedging-exercises-10-13)
  - [Tier 4: Advanced Models (Exercises 14-16)](#tier-4-advanced-models-exercises-14-16)
  - [Tier 5: Numerical Methods (Exercises 17-19)](#tier-5-numerical-methods-exercises-17-19)
  - [Tier 6: Comprehensive Application (Exercise 20)](#tier-6-comprehensive-application-exercise-20)
- [Solutions](#solutions)

---

<a id="key-concepts-defined"></a>
## Fast Path (10 minutes)

- **Why jumps?**: smiles/skews at short maturities often reflect discontinuous tail risk that diffusion-only models struggle to match.
- **Kou model**: jump sizes are double-exponential (asymmetric, heavier downside tail), which yields closed-form characteristic functions and efficient pricing.
- **Martingale drift**: under $\mathbb{Q}$, the drift includes a compensator to account for expected jump gains/losses (don’t “double count” mean jumps).
- **Pricing toolchain**: characteristic function → Carr–Madan FFT/COS (Chapter 18) or PIDE methods (Chapter 17/20.4).
- **Jump Greeks**: delta/gamma hedge diffusion moves, but jumps create residual risk; event hedging is about managing discrete gap risk rather than pretending it’s hedgeable.
- **Model selection**: pick the simplest jump model that matches the surface (skew + kurtosis) without overfitting; validate stability across dates.

---

## Prerequisites

- **Chapter 19**: Poisson / compound Poisson processes (jump timing and jump aggregation)
- **Chapter 11**: Black–Scholes pricing baseline (what jumps are fixing)
- **Chapter 18**: Fourier/FFT tooling and calibration basics (fast surface pricing + parameter fitting)

---

<a id="20-1-kou-model"></a>

## 20.1: Kou Double-Exponential Model {#20-1-kou-model}

<a id="section-20-1-1-why-jumps-in-equity-options"></a>

### 20.1.1: Why Jumps in Equity Options?

You've probably noticed that when you look at option prices in the market, something doesn't quite add up. Black-Scholes tells us that implied volatility should be constant across strikes and maturities, but reality shows us something very different—the famous **volatility smile**. Why does this happen, and what does it tell us about the underlying price dynamics?

The answer lies in a fundamental assumption that Black-Scholes makes: **continuous price paths**. In reality, stock prices don't move smoothly—they jump. Earnings announcements, macro announcements, geopolitical events, and even routine corporate news can cause sudden, discontinuous price movements that no amount of continuous trading can hedge away.

💡 **Key Intuition**: "Short-dated smiles are steep because jumps dominate over short horizons—the opposite of what Black-Scholes predicts."

#### The Empirical Evidence

In both return data and implied-vol surfaces, two qualitative facts show up again and again:

1. **Tails are heavier than Gaussian**: extreme moves occur more often than an i.i.d. normal model predicts.
2. **The left tail is heavier**: downside moves tend to be more “expensive” (puts richer than calls), which shows up as **put skew**.

A simple sanity check: under a normal model, “3σ daily moves” should be rare; in real return series they occur more often (exact counts depend on the sample window and how you estimate σ). This is one motivation for models that allow discontinuities (jumps) and/or stochastic volatility.

🎯 **Takeaway**: jumps are one parsimonious way to generate steep short-maturity skew and fat tails, but they are not the only mechanism (stochastic volatility and regime switching can also do similar work).

#### The Volatility Smile Puzzle

The most direct evidence comes from the options market itself. If Black-Scholes were correct, we should see flat implied volatility surfaces. Instead, we observe:

1. **Strike effect**: Out-of-the-money puts are more expensive than Black-Scholes predicts
2. **Maturity effect**: Short-dated options show steeper smiles than long-dated ones
3. **Asymmetry**: The smile is typically skewed, not symmetric

The short-maturity effect is particularly telling. Black-Scholes assumes log-returns are exactly Gaussian at every horizon. Empirically, however, only **long-horizon** returns look approximately Gaussian — the natural CLT regime where many small daily shocks aggregate. **Short-horizon** returns are visibly fatter-tailed and more skewed, because there is no aggregation to smooth out the underlying jump-like dynamics. That is exactly where Black-Scholes mismatches reality the most, and exactly where the implied-vol smile is steepest.

#### Why This Matters for Pricing

The implications are profound. When you're pricing a 1-month equity index option, you're not just pricing diffusion risk—you're pricing the possibility of sudden, large moves that can't be hedged away with continuous trading.

**Market Implications (Qualitative)**:

1. **Short maturities can look “more skewed” than long maturities**: short-horizon tail risk has less time to average out.
2. **Deep OTM puts can be rich vs diffusion models**: the market is pricing crash insurance.
3. **Skew is asymmetric**: downside tail risk dominates, which jump models can represent via asymmetric jump sizes/probabilities.

🔗 **Connection**: "The Greeks we learned in [Ch 12](ch12_option_greeks_hedging_strategies.md) assumed continuous paths. Jump models require [modified Greeks](#20-2-jump-greeks) that account for discontinuous risk."

**Key insight**: Jumps (or other non-Gaussian mechanisms) help explain why short-dated skew/smile can be steep.

⚠️ **Mistake**: "Don't assume you can hedge perfectly—jump markets are incomplete, so perfect replication is impossible."

🔗 **Connection**: "This incompleteness was introduced in [Ch 15](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-5-incomplete-markets) (FTAP and incomplete markets). Jump models are a concrete example where perfect hedging fails."

#### Power vs Exponential Tails

The debate over tail heaviness is important for model selection:

- **Power-law tails**: P(|X| > x) ~ x^{-α} (heavy tails)
- **Exponential tails**: P(|X| > x) ~ e^{-βx} (semi-heavy tails)

**Key insight**: With limited data, it can be hard to reliably distinguish tail families. Exponential tails (Kou) are a pragmatic compromise: flexible enough to create skew, but still tractable for characteristic-function pricing.

<a id="section-20-1-2-kou-model-specification"></a>

### 20.1.2: Kou Model Specification

Now that we understand why jumps matter, let's build a model that captures this reality. The Kou double-exponential model extends Black-Scholes by adding a jump component that can handle both the fat tails and the asymmetry we observe in the data.

#### Mathematical Setup

The Kou model describes the stock price evolution as:

```
dS(t) = S(t-)[μdt + σdW(t) + dJ(t)]
```

where:
- **S(t-)**: Stock price just before time t (left limit)
- **μ**: Drift parameter
- **σ**: Diffusion volatility (same as Black-Scholes)
- **W(t)**: Standard Brownian motion
- **dJ(t)**: Compound-Poisson jump increment expressed in **multiplicative log-jump form** — concretely, dJ(t) = (e^{Y_n} − 1) when a jump arrives at time t (with Y_n the n-th log-jump size) and dJ(t) = 0 otherwise. So a single jump multiplies the stock by e^{Y_n}: S(t) = S(t-)·e^{Y_n}. We use the same convention throughout (compensator κ = E[e^Y − 1], MC step `S = S × exp(Y)`, etc.).

🔗 **Connection**: "Uses [Ch 19](ch19_poisson_processes_jump_diffusion_risk.md) compound Poisson foundations, [Ch 11](ch11_black_scholes_model_via_replication.md) Black-Scholes PDE, [Ch 12](ch12_option_greeks_hedging_strategies.md) Greeks framework."

#### Double-Exponential Jump Sizes

The Kou model assumes that when a jump occurs, the log jump size Y follows a **double-exponential distribution**:

- **Up jumps**: Y⁺ ~ Exp(η₁) with probability p
- **Down jumps**: Y⁻ ~ Exp(η₂) with probability (1-p)

The log-jump density is:

```
f(y) = p·η₁·exp(-η₁·y)·1_{y>0} + (1-p)·η₂·exp(η₂·y)·1_{y<0}
```

#### Parameter Interpretation

Let's break down what each parameter means:

- **λ**: Jump intensity (arrivals per year)
  - Example: λ = 3.5 means ~3.5 jumps per year on average

- **p**: Probability of up jump
  - Range: [0,1]
  - Example: p = 0.3 means 30% of jumps are positive

- **η₁**: Up jump decay rate
  - Smaller values = larger up log-jumps
  - Example: η₁ = 10 implies E[Y⁺] = 0.1 (≈ 10% in log terms; price jump ≈ 10.5%)

- **η₂**: Down jump decay rate  
  - Smaller values = larger crashes
  - Example: η₂ = 5 implies E[Y⁻] = -0.2 (≈ −20% in log terms; price jump ≈ −18.1%)

- **σ**: Diffusion volatility
  - Same interpretation as Black-Scholes
  - Example: σ = 0.2 means 20% annualized volatility

#### Worked Example: 1-Month Equity Index (Illustrative)

Let's work through a concrete example with an illustrative parameter set:

**Given**: Equity index at $S_0 = 4000$, 1-month horizon, Kou parameters:
- λ = 3.5/year, p = 0.3, η₁ = 10, η₂ = 5, σ = 0.2, r = 0.05

**Step 1**: Calculate compensator κ

The compensator ensures the discounted stock price is a martingale under Q:
```
κ = E[e^Y - 1] = p·η₁/(η₁-1) + (1-p)·η₂/(η₂+1) - 1
```

Computing each term (kept as exact fractions to avoid round-off):
- Up-jump contribution: p·η₁/(η₁-1) = 0.3 × 10/9 = 1/3 ≈ 0.3333
- Down-jump contribution: (1-p)·η₂/(η₂+1) = 0.7 × 5/6 = 7/12 ≈ 0.5833
- Total compensator: κ = 1/3 + 7/12 - 1 = -1/12 ≈ **-0.0833**

**Step 2**: Risk-neutral drift

Under the risk-neutral measure Q:
```
μ_Q = r - λκ = 0.05 - 3.5 × (-1/12) = 0.05 + 0.2917 ≈ 0.3417 (34.2% annualized)
```

This is the **diffusion drift term in the $dS/S$ SDE** under $\mathbb{Q}$. If $\kappa\lt 0$ (expected jump multiplier below 1 under $\mathbb{Q}$), then $(r-\lambda\kappa)$ exceeds $r$ so that the discounted stock price remains a martingale once you include the jump term.

**Step 3**: Expected log jump sizes

For exponential distributions (log space):
- Up jumps: E[Y⁺] = 1/η₁ = 1/10 = **0.1** (≈ 10% in log; price ≈ +10.5%)
- Down jumps: E[Y⁻] = -1/η₂ = -1/5 = **-0.2** (≈ −20% in log; price ≈ −18.1%)

**Step 4**: Martingale sanity check

Under a correctly specified risk-neutral jump-diffusion, you should have

$$
\mathbb{E}^{\mathbb{Q}}[e^{-rT} S_T] = S_0
$$

If your implementation violates this, it usually means the compensator $\kappa=\mathbb{E}[e^Y-1]$ (or the way you apply it in the drift) is wrong.

#### Why Double-Exponential?

The double-exponential choice is both practical and theoretically motivated:

1. **Asymmetric jumps**: Separate parameters for up/down tails gives a direct knob for skew.
2. **Analytical tractability**: Leads to a closed-form characteristic function and efficient pricing.
3. **Pragmatic flexibility**: Richer than Gaussian jumps while remaining relatively parsimonious.

The exponential tails provide a good balance between realism and tractability. While power-law tails might be more realistic for extreme events, the exponential assumption allows us to derive analytical formulas and keeps the model parsimonious.

<a id="section-20-1-3-characteristic-function-and-pricing"></a>

### 20.1.3: Characteristic Function and Pricing

Once we have the model specification, we need a way to price options. The characteristic function approach, combined with FFT methods, provides an elegant and computationally efficient solution.

#### Risk-Neutral Pricing

Under the risk-neutral measure Q, the Kou model becomes:

```
dS(t) = S(t-)[(r-λκ)dt + σdW(t) + dJ(t)]
```

where κ = E[e^Y - 1] is the compensator that ensures the discounted stock price is a martingale.

The compensator for the double-exponential model is:

```
κ = p·η₁/(η₁-1) + (1-p)·η₂/(η₂+1) - 1
```

#### Characteristic Function

The characteristic function of log(S_T/S_0) under Q is:

```
φ(u) = E^Q[exp(iu·log(S_T/S_0))]
     = exp{iu(r-λκ-½σ²)t - ½σ²u²t + λt[pη₁/(η₁-iu) + (1-p)η₂/(η₂+iu) - 1]}
```

This formula is the key to pricing. It contains all the information about the distribution of log returns, including both the diffusion and jump components.

#### Worked Example: Characteristic Function Calculation

Using the illustrative parameters above (λ=3.5, p=0.3, η₁=10, η₂=5, σ=0.2, r=0.05, t=1/12):

**Step 1**: Calculate compensator κ = -1/12 ≈ -0.0833 (from previous example)

**Step 2**: Set up characteristic function at u = 1

The full formula is:
```
φ(u) = exp{iu(r-λκ-½σ²)t - ½σ²u²t + λt[pη₁/(η₁-iu) + (1-p)η₂/(η₂+iu) - 1]}
```

For u = 1 (note we substitute the FULL drift coefficient r-λκ-½σ², not just r-λκ):
```
φ(1) = exp{i·(0.05 - 3.5×(-1/12) - ½×0.2²)×(1/12) - ½×0.2²×1²×(1/12) 
           + 3.5×(1/12)[0.3×10/(10-i) + 0.7×5/(5+i) - 1]}
```

**Step 3**: Evaluate each term separately

Drift term (Itô-corrected log-drift):
```
iu(r-λκ-½σ²)t = i × (0.3417 - 0.02) × (1/12) = i × 0.3217 × (1/12) ≈ 0.0268i
```

Diffusion term (Brownian variance contribution):
```
-½σ²u²t = -½ × 0.04 × 1 × (1/12) ≈ -0.0017
```

Jump terms (using complex arithmetic):
- Up-jump: 0.3×10/(10-i) = 3/(10-i) = 3(10+i)/(100+1) = (30+3i)/101 ≈ **0.297 + 0.030i**
- Down-jump: 0.7×5/(5+i) = 3.5/(5+i) = 3.5(5-i)/(25+1) = (17.5-3.5i)/26 ≈ **0.673 - 0.135i**
- Sum: 0.970 - 0.105i
- Subtract 1: **-0.030 - 0.105i**

Jump contribution:
```
λt × jump terms = 3.5 × (1/12) × (-0.030 - 0.105i) ≈ **-0.0087 - 0.0306i**
```

**Step 4**: Combine all terms
```
φ(1) ≈ exp{0.0268i - 0.0017 - 0.0087 - 0.0306i}
     = exp{-0.0104 - 0.0038i}
     ≈ 0.9897 - 0.0038i
```

**Interpretation**: 
- φ(0) = 1 by definition (a basic property of any characteristic function), and the magnitude |φ(u)| ≤ 1 for any random variable. The value |φ(1)| ≈ 0.99 is therefore not by itself a finiteness check — it just reflects that the log-return distribution has small variance over one month.
- The (separate) **finite-mean condition** for $S_T$ requires η₁ > 1 so that E[e^Y] is finite. With η₁ = 10 this is comfortably satisfied; if you ever pick η₁ ≤ 1, the compensator κ blows up before you ever reach the characteristic function.
- The small imaginary part reflects the asymmetry from jumps.
- This characteristic function value is used in FFT pricing to compute option prices across all strikes.

🎯 **Application**: With a closed-form characteristic function, FFT/COS-style methods can price a grid of strikes efficiently; benchmark runtime/accuracy on your own implementation.

#### FFT Pricing Implementation

To price European options, we use the Carr-Madan FFT method from [Chapter 18](ch18_greeks_transform_methods_calibration.md):

1. **Dampen the payoff**: Multiply by e^{αk} for numerical stability
2. **Compute Fourier transform**: Use the characteristic function
3. **Apply inverse FFT**: Recover option prices across all strikes

The key advantage is speed: we can price options across the entire volatility surface in O(N log N) time, where N is the number of grid points.

#### FFT Implementation Details

**Grid Selection**:

1. **Number of points**: N = 2^n (powers of 2 for FFT efficiency)
   - Start with a moderate N and increase until prices/IVs stabilize (convergence check)

2. **Frequency spacing**: Δu controls strike density
   ```
   Smaller Δu → wider strike range but sparser grid
   Larger Δu → narrower strike range but denser grid
   ```

3. **Strike spacing**: Automatically determined by FFT
   ```
   Δk = 2π/(N·Δu)
   Example: Δk = 2π/(4096×0.025) ≈ 0.061
   ```

4. **Strike range**: 
   ```
   k ∈ [k_min, k_max] where k = log(K/S₀)
   k_min ≈ -L,  k_max ≈ +L
   Pick L large enough to cover the moneyness band you care about. Note this is the *integration* domain for k = log(K/S₀), **not** a list of strikes you actually trade — values like K/S₀ = e^{-5} ≈ 0.7% are there to keep tail-error tiny, not because anyone quotes a 0.7%-of-spot strike. In practice, L = 4–6 is plenty for liquid equity-index work; only push to L = 8 or so if the calibrated tails are unusually fat (small η₁ in Kou, small α in NIG).
   ```

**Damping Parameter Selection**:

The damping parameter α must be chosen so the required exponential moment exists. For Kou model calls, a common sufficient condition is:

```
0 < α < η₁ − 1
```

Practical tuning (high level):
- Too small α → slower decay / noisier integrand (harder truncation).
- Too large α → can violate moment conditions (divergence) or amplify numerical error.

For Kou with η₁ = 10:
- **Valid range**: α ∈ (0, 9)
- A reasonable **starting point** is α around 1–2; then verify convergence by varying (α, N, Δu) on your strike band.

**Implementation Algorithm**:

```
Input: Characteristic function φ(u), α, N, Δu
Output: Option prices C(K₁), ..., C(K_N)

1. Initialize frequency grid:
   u_j = (j-1)·Δu,  j = 1, ..., N

2. Compute modified characteristic function (discounted):
   ψ(u_j) = e^{-rT} · φ(u_j - (α+1)i) / (α² + α - u_j² + i(2α+1)u_j)

3. Apply FFT:
   ψ̃ = FFT(ψ)

4. Extract option prices:
   C_j = (S₀/π) · e^{-α·k_j} · Re(ψ̃_j) · Δu
   where k_j = k_min + (j-1)·Δk

5. Interpolate to desired strikes
```

**Performance Note (High Level)**:
FFT-style pricing computes many strikes in one go, and the runtime typically scales like $O(N\log N)$ in the FFT grid size $N$. Accuracy depends on grid choices ($N$, step sizes, truncation, damping). Treat any concrete timing/“× faster” numbers as implementation-dependent; benchmark on your own stack.

#### Damping Parameter Selection

The damping parameter α is crucial for numerical stability:

- **Constraint**: Choose α so the required moment exists (for Kou, a common sufficient condition for calls is $0 \lt \alpha \lt \eta_1 - 1$).
- **Effect**: Too small → slow decay / noisy integrand; too large → numerical instability or loss of precision.

#### Alternative: Analytical Formula

For European calls, Kou provides a closed-form solution using special functions (the H-h function):

While the analytical formula is elegant, the FFT approach is more flexible and can handle any payoff function.

<a id="section-20-1-4-calibration-to-market-data"></a>

### 20.1.4: Calibration to Market Data

Having a model is only half the battle—we need to calibrate it to market data. This involves finding parameter values that best fit observed option prices.

#### Objective Function

We minimize the weighted sum of squared errors:

```
min Σᵢ wᵢ|σᵢ^market - σᵢ^model|²
```

where:
- σᵢ^market: Market implied volatility for option i
- σᵢ^model: Model implied volatility for option i  
- wᵢ: Weight (typically inverse of bid-ask spread)

#### Parameter Constraints

The Kou model parameters must satisfy several constraints:

- **η₁ > 1**: Ensures finite first moment (E[e^Y] < ∞)
- **η₂ > 0**: Ensures positive decay rate
- **λ > 0**: Positive jump intensity
- **p ∈ [0,1]**: Valid probability
- **σ > 0**: Positive volatility

#### Regularization

To avoid overfitting, we add a prior-penalty regularizer (sometimes loosely called "entropy regularization" — see note below for the precise framing):

```
min Σᵢ wᵢ|σᵢ^market - σᵢ^model|² + α·R(θ)
```

where R(θ) is a **prior penalty** that pulls the calibrated parameters toward a reference vector θ^prior (e.g., last week's calibration or a long-run historical estimate). Practical choices are a quadratic Tikhonov penalty $R(\theta)=\sum_i ((\theta_i-\theta_i^{\text{prior}})/s_i)^2$ or a log-Tikhonov penalty $R(\theta)=\sum_i (\log(\theta_i/\theta_i^{\text{prior}}))^2$ (only sensible for positive parameters like λ, η, σ). Some references call this "entropy regularization", but strict relative entropy / KL only applies if (θᵢ) and (θᵢ^prior) are non-negative and sum to 1 — which is not generally true for jump-model parameters, so we treat it as a generic Bayesian-style prior penalty.

#### Calibration Example: 1-Month Equity Index (Toy Data)

Let's calibrate the Kou model to a small **toy implied-vol slice**. The numbers here are illustrative; the point is the workflow, not the specific level.

**Toy Data**: $S_0 = 4000$, 1-month options (30 days)

| **Strike** | **Moneyness** | **Market IV** | **Type** |
|-----------|---------------|---------------|----------|
| 3600 | 90% | 28.5% | Put |
| 3800 | 95% | 23.2% | Put |
| 4000 | 100% | 20.0% | ATM |
| 4200 | 105% | 18.5% | Call |
| 4400 | 110% | 17.8% | Call |

**Initial Parameter Guesses**:
- σ = 0.20 (from ATM IV)
- λ = 3.5/year
- p = 0.3
- η₁ = 10 (moderate up jumps)
- η₂ = 5 (larger down jumps)

**Optimization Setup**:

Objective function (weighted least squares):
```
min Σᵢ wᵢ|σᵢ^market - σᵢ^model(λ,p,η₁,η₂,σ)|²
```

Weights: wᵢ = 1/(bid-ask spread)ᵢ (more liquid options get higher weight)

Constraints:
```
λ > 0
p ∈ [0, 1]
η₁ > 1 (moment condition)
η₂ > 0
σ > 0
```

**Calibration Results** (after optimization):

**Calibrated Parameters**:
- λ = **3.52**/year
- p = **0.28**
- η₁ = **10.3**
- η₂ = **4.8**
- σ = **0.195**

**Model Fit**:

| **Strike** | **Market IV** | **Model IV** | **Error** |
|-----------|---------------|--------------|-----------|
| 3600 | 28.5% | 28.3% | -0.2% |
| 3800 | 23.2% | 23.4% | +0.2% |
| 4000 | 20.0% | 20.0% | 0.0% |
| 4200 | 18.5% | 18.6% | +0.1% |
| 4400 | 17.8% | 17.9% | +0.1% |

**RMSE (implied vol)**: ≈ 0.14 vol points (illustrative)

**Parameter Interpretation**:

1. **Jump intensity**: λ = 3.52/year
   - Expect ~3.5 jumps per year on average
   - Approximately 1 jump every 3.4 months

2. **Jump asymmetry**: p = 0.28
   - 28% of jumps are positive (rallies)
   - 72% of jumps are negative (crashes)
   - Under this toy fit, down-jumps are more frequent than up-jumps (a mechanism for left skew)

3. **Up jump size**: η₁ = 10.3
   - Average up jump: 1/η₁ = 9.7%
   - Standard deviation: 1/η₁ = 9.7%

4. **Down jump size**: η₂ = 4.8
   - Average down jump: -1/η₂ = -20.8%
   - Standard deviation: 1/η₂ = 20.8%

5. **Diffusion volatility**: σ = 19.5%
   - Continuous component of volatility
   - Slightly lower than ATM IV (jump contribution adds to total volatility)

**Economic Interpretation**:

This toy fit illustrates how a jump model can generate skew and fat tails while matching a cross-section of option prices.

**Out-of-Sample Validation**:

Testing on 3-month options (not used in calibration):

| **Strike** | **Market IV** | **Model IV** | **Error** |
|-----------|---------------|--------------|-----------|
| 3600 | 25.2% | 24.8% | -0.4% |
| 4000 | 19.5% | 19.7% | +0.2% |
| 4400 | 17.2% | 17.5% | +0.3% |

**Out-of-sample error (illustrative)**: compare errors to in-sample to diagnose overfitting or missing structure.

**Regularization Effect (High Level)**:
Without regularization, it’s easy to overfit a single maturity/slice (and get unstable parameters). Regularization trades a slightly worse in-sample fit for improved stability and out-of-sample behavior.

#### Worked Example: Calibration Process

**Step 1**: Set up objective function
```
min Σᵢ wᵢ|σᵢ^market - σᵢ^model|² + α·R(θ)
```

**Step 2**: Apply constraints
- η₁ > 1 ✓ (10 > 1)
- η₂ > 0 ✓ (5 > 0)  
- λ > 0 ✓ (3.5 > 0)
- p ∈ [0,1] ✓ (0.3 ∈ [0,1])
- σ > 0 ✓ (0.2 > 0)

**Step 3**: Regularization term — a generic prior penalty pulling each parameter toward a reference θᵢ^prior. A practical choice for positive parameters (λ, η₁, η₂, σ) is the log-Tikhonov form
```
R(θ) = Σᵢ wᵢ · (log(θᵢ/θᵢ^prior))²
```
(rather than literal KL divergence — see §20.1.4 note).

**Step 4**: Optimization result
- Report fit quality (price-space or IV-space), convergence diagnostics, and parameter stability across nearby maturities/dates.

---

<a id="20-2-jump-greeks"></a>

## 20.2: Jump Greeks and Event Hedging {#20-2-jump-greeks}

<a id="section-20-2-default-intensity"></a>

### Sidebar: Default Intensity (Jump-to-Default) vs Equity Jump Models

Before diving into Greeks, a quick reminder that the same Poisson clock shows up in credit. In credit modeling, "default" is often modeled as the **first jump time** of a Poisson/Cox process:

- **Default time**: $\tau$ is the first event time; with constant intensity $\lambda$, $\mathbb{P}(\tau\gt t)=e^{-\lambda t}$ (exponential waiting time).
- **Stochastic intensity (Cox)**: $\mathbb{P}(\tau\gt t \mid (\lambda_s)_{s\le t})=\exp\left(-\int_0^t \lambda_s ds\right)$.

This is closely related to equity jump models (same Poisson clock), but conceptually different:

- **Equity jumps**: price jumps by a random multiplier $J$ and continues trading.
- **Default**: typically an absorbing "jump-to-default" event (equity to ~0, or to recovery value in credit).

We covered the intensity framework (hazard rates, CDS/CVA) in Chapter 19; here it's a useful mental model for "event arrival rates" even when the event is not literal default (earnings gaps, macro shocks).

<a id="section-20-2-1-why-jump-greeks-are-different"></a>

### 20.2.1: Why Jump Greeks Are Different

In the Black-Scholes world, Greeks have a clean interpretation: delta tells us how much the option price changes for a small change in the underlying, gamma tells us about convexity, and so on. But when jumps are present, this intuition breaks down completely.

💡 **Key Intuition**: "Jump Greeks are discontinuous because delta changes instantly at jump times—you can't hedge a jump with continuous trading."

#### The Delta Discontinuity Problem

Consider what happens to delta when a jump occurs. In Black-Scholes, delta changes smoothly as the stock price moves. But with jumps, delta can change **instantly** at jump times, making continuous hedging impossible.

This creates a fundamental problem: you can't hedge a jump with continuous trading. If you're long a call option and the stock jumps down 10%, your delta changes instantly, but you can't adjust your hedge position until after the jump has already occurred.

#### Market Incompleteness

The deeper issue is that jump models create **incomplete markets**. In Black-Scholes, any derivative can be perfectly replicated with the underlying and risk-free asset. With jumps, this is no longer true—options become genuinely risky assets that can't be hedged away.

This means that:
- **Options are not redundant**: They carry genuine risk
- **Perfect hedging is impossible**: You can only minimize risk, not eliminate it
- **Pricing becomes subjective**: Different risk preferences lead to different prices

#### Event Risk and Hedging Costs

The practical implications show up around earnings announcements, macro announcements, or other major events:

- **Transaction costs can increase**: many participants try to rebalance at once
- **Liquidity can deteriorate**: hedges become harder to execute near the jump
- **Residual risk remains**: even a good delta/gamma hedge leaves gap risk

**Key insight**: "You can't hedge a jump with continuous trading"

<a id="section-20-2-2-jump-delta-and-gamma"></a>

### 20.2.2: Jump Delta and Gamma

Given these challenges, we need to rethink how we compute and interpret Greeks in jump models.

#### Jump Delta Definition

Over a short horizon Δt, an effective delta that accounts for jump risk is:

```
Δ_eff ≈ ∂V/∂S + λΔt·E[(∂V/∂S)(S·e^Y) - (∂V/∂S)(S)]
```

The first term is the familiar Black-Scholes delta. The second term accounts for the expected change in delta due to jumps.

#### Key Properties

Jump delta has several important properties:

1. **Discontinuous**: Changes instantly at jump times
2. **Asymmetric**: Different for up vs down jumps (due to double-exponential)
3. **Event-dependent**: If you model higher λ around known events, the correction term becomes larger

#### Mean-Variance Optimal Hedge

Since perfect hedging is impossible, we need to find the "best" hedge. The minimum-variance hedge ratio minimizes the **variance** of the hedging error (not its second moment, which differs by the squared mean):

```
ξ* = argmin Var(V_T - ξ·S_T)
   = Cov(V_T, S_T) / Var(S_T)
```

Equivalently, you can pair this stock holding with a cash position so that the residual mean is zero, in which case minimizing the second moment $E[(V_T - \xi S_T - c)^2]$ over (ξ, c) gives the same ξ* and c* = $E[V_T] - \xi^\ast E[S_T]$. Either way, you get the hedge ratio that minimizes P&L variance — but it does not eliminate risk, since jumps create components of V_T that are not in the span of S_T.

#### Worked Example: Single-Stock Event Hedge (Toy)

Let's work through a complete toy example of hedging event risk around a single-stock event.

**Setup**: Long stock straddle 1 week before the event
- **Current price**: S₀ = \$150
- **Strike**: K = \$150 (at-the-money)
- **Maturity**: T = 7 days (1 week)
- **Position**: 100 contracts each side (100 calls + 100 puts)
- **Strategy**: Volatility expansion play

**Scenario Inputs (Toy)**:
- **Jump size**: assume a mean gap ≈ 6% with dispersion ≈ 2% (illustrative)
- **Stock–index correlation**: ρ = 0.7 (illustrative systematic exposure)
- **Base volatility**: σ = 25% (outside event window; illustrative)
- **Pre-event IV**: 35% (illustrative “volatility expansion”)

**Step 1**: Estimate jump delta

For an ATM straddle, the BS delta is approximately zero by symmetry. The jump delta is the BS delta plus a correction for the expected delta change after one jump, scaled by the expected number of jumps over the horizon (λ·T):

```
Δ_jump ≈ ∂V/∂S + λ·T·E[(∂V/∂S)(S·e^Y) - (∂V/∂S)(S)]   (T in years; valid when λ·T is small)
```

For an ATM straddle V = C + P, ∂V/∂S = N(d₁) + (N(d₁) − 1) = 2N(d₁) − 1:
- Black-Scholes delta: Δ_BS ≈ 0 (call delta +0.5, put delta −0.5 cancel).
- Jump correction sign: the **change in straddle delta** from one jump of size Y is approximately Γ_straddle · S · (e^Y − 1), so the **expected** change is proportional to E[e^Y − 1] = κ. With Kou's negative-skew calibration (p < ½, η₂ < η₁) we get κ < 0, so the jump correction is **negative** — averaged over the jump distribution, the post-jump delta of an initially flat straddle is slightly short rather than long.
- Don't confuse this with gamma. The straddle is gamma-positive (it gains on **either** large move), but the expected *delta* change after a jump is set by the jump-distribution mean, not by convexity.
- For the toy parameters used earlier (κ ≈ −0.083, λ = 3.5, T = 1 week ≈ 1/52 yr) the correction is small in absolute size; the straddle's risk profile here is dominated by gamma/vega, with delta close to flat.

**Step 2**: Compute systematic vs idiosyncratic risk

Total risk decomposition:
```
Var(Stock) = β² Var(Index) + Var(ε)
```

For this toy setup we work with a single number — the **R² of stock-on-index returns**, which equals ρ² = 0.49 — to split variance into systematic vs idiosyncratic. Note that the slope coefficient β = ρ · σ_stock/σ_index can be very different from ρ; with the assumed σ_stock ≈ 35% and σ_index ≈ 15%, β ≈ 0.7 × 35/15 ≈ 1.6, *not* 0.7. In the worked example we deliberately do **not** rely on β; we only use:
- Systematic share of variance: ρ² = 49% (this is R², the fraction of stock variance explained by the index).
- Idiosyncratic share: 51%.
That decomposition is what feeds into the hedge-ratio derivation in Step 3.

**Step 3**: Mean-variance optimal hedge ratio

To hedge the systematic component, treat the stock straddle and index straddle as the two random P&Ls and apply the minimum-variance hedge ratio:
```
ξ* = Cov(P&L_stock_straddle, P&L_index_straddle) / Var(P&L_index_straddle)
   = ρ · σ_stock_straddle / σ_index_straddle
```
The ratio σ_stock_straddle / σ_index_straddle is **not** 1 in general — single-name pre-event vol of ~35% versus index vol of ~15% gives a per-contract dollar-vol ratio more like 1.5–2. For this toy worked example we deliberately collapse the sizing problem by assuming "comparable per-contract vega/notional" so that the ratio is ≈ 1 (purely so we can quote a clean number); the result is then
```
Number of index straddles ≈ ρ · 100 = 0.7 · 100 = 70 contracts.
```
On a real desk you would size from vega-equivalence or gamma-equivalence rather than this 1-for-1 stand-in. The point of the example is the *structure* of the hedge (idiosyncratic event-vol kept, systematic vol partially neutralized), not the precise contract count.

**Step 4**: Implement hedge with index options

**Hedge position**:
- **Short index straddle**: 70 contracts at-the-money
- **Strike**: current index level (e.g., \$420 as a placeholder)
- **Maturity**: same horizon (1 week)
- **Rationale**: Captures systematic volatility movement

**Net position**:
- **Long single-stock volatility**: 100 contracts (full exposure to the event jump distribution)
- **Short index volatility**: 70 contracts (hedges a portion of systematic risk)
- **Net exposure**: idiosyncratic risk + residual systematic risk

**Step 5**: P&L attribution

Scenario (toy): stock gaps +8% on an idiosyncratic event, index up +1%

Stock straddle P&L (rough gamma-style P&L from intrinsic-value change at expiry; ignores premium paid and time value):
```
Long call gain  ≈ 100 × USD 150 × 0.08 × 100 = USD 120,000
Long put loss   ≈ 0   (put goes to zero on an up-move)
Approx stock P&L ≈ +USD 120,000
```

Index hedge P&L (same convention):
```
Short call loss ≈ −70 × USD 420 × 0.01 × 100 = −USD 29,400
Short put gain  ≈ 0
Approx index P&L ≈ −USD 29,400
```

Net **payoff at expiry** (gross of premium paid) ≈ USD 120,000 − USD 29,400 = **+USD 90,600**

To get to **realized P&L** you must subtract the premium paid for the long stock straddle and add the premium collected from the short index straddle. As a sanity check, an ATM straddle's price is roughly $S \sigma\sqrt{T/(2\pi)}$ per share. For the long stock straddle (S=USD 150, σ≈35%, T=1/52): price ≈ 150 × 0.35 × √(1/(52·2π)) ≈ USD 2.9 per share, so ≈ USD 290 per contract × 100 contracts ≈ **USD 29,000** premium paid. The short index-straddle premium is smaller (lower vol, fewer contracts). So a net realized P&L is closer to USD +60k–80k, not the +USD 90,600 payoff figure above. The point of the example is the **direction and rough magnitude** of payoff exposure, not a precise dollar figure.

**Interpretation**:
1. The move is largely idiosyncratic (+8% vs index +1%), so the long straddle captures most of it.
2. The index hedge loses money when the index rises, but it helps reduce exposure to market-wide moves.
3. This is an example of **correlation/beta hedging**: reduce systematic risk while keeping idiosyncratic event exposure.

**Risk choice**: You can flatten before the event to avoid gap risk, or hold through the event if your thesis is about the jump itself. Treat this as a toy attribution example, not a universal playbook.

#### Jump Gamma

Gamma in jump models captures second-order exposure to both continuous moves and jumps:

```
Γ_jump = ∂²V/∂S² + jump correction terms
```

The jump correction terms account for the convexity effects of large price moves.

#### Local Risk Minimization

An alternative to mean-variance hedging is **local risk minimization**, which targets risk reduction step-by-step rather than only at the terminal horizon.

This approach can be more practical for dynamic hedging strategies.

<a id="section-20-2-3-event-hedging-strategies"></a>

### 20.2.3: Event Hedging Strategies

Given the limitations of continuous hedging, we need to develop alternative strategies for managing jump risk.

#### Static vs Dynamic Hedging

**Static hedging** uses liquid vanilla options to hedge exotic jump risk:

The idea is to construct a portfolio of vanilla options that has similar jump sensitivity to your exotic position. This is much more robust than trying to delta-hedge with the underlying.

**Dynamic hedging** attempts continuous rebalancing but fails with jumps, as we've seen.

#### Pre-Earnings Positioning

A common strategy is to position around known events like earnings announcements:

**Long straddles**: Profit from volatility expansion around events
- **Setup**: Buy both calls and puts at the money
- **Timing**: Enter days/weeks before the event (depends on liquidity and carry)
- **Risk choice**: Decide whether to hold through the jump (gap risk) or flatten ahead of the event

**Short wing spreads**: Collect premium on unlikely moves with limited risk
- **Setup**: Sell far out-of-the-money vertical spreads (or iron condors)
- **Risk**: Limited by long protective wing; avoid naked short options (unbounded risk)
- **Timing**: Enter when implied volatility is high

**Dynamic hedging**: Adjust positions as event approaches
- **Early stage**: Light positions, focus on gamma
- **Event week**: Increase hedging, reduce net exposure
- **Day before**: Close most positions

#### Jump Risk Management

**Portfolio limits**: Set maximum jump exposure per name/sector (policy-specific) and account for correlated jumps

**Correlation hedging**: Use index options to hedge single-name jumps
- **Index options**: Hedge broad market risk
- **Sector ETFs**: Hedge sector-specific risk
- Estimate hedge ratios from data (and stress them; correlations can move in stress)

**Liquidity management**: Ensure ability to trade during events
- **Position sizing**: Don't exceed daily volume limits
- **Multiple venues**: Use different exchanges/brokers
- **Cash reserves**: Maintain liquidity for adjustments

#### Utility Indifference Pricing

For pricing options in incomplete markets, we can use **utility indifference pricing**:

```
Find p such that   sup_π E[U(W_T^π + p − V)] = sup_π E[U(W_T^π)].
```

where U is a utility function (e.g., exponential utility U(x) = -e^{-γx}).

This approach incorporates risk preferences directly into pricing, which is necessary when perfect hedging is impossible.

#### Example: Single-Stock Event Trade (Toy)

Same idea as the worked example above: take a single-stock event-volatility view (e.g., long a straddle into an event), and hedge part of the systematic component with an index/sector instrument sized by an estimated correlation/beta. Treat jump size/intensity assumptions as scenario inputs and run multiple gap-up/gap-down scenarios.

---

<a id="20-3-advanced-jumps"></a>

## 20.3: Advanced Jump Models {#20-3-advanced-jumps}

<a id="section-20-3-1-variance-gamma-vg-model"></a>

### 20.3.1: Variance Gamma (VG) Model

While the Kou model is excellent for capturing asymmetric jumps, it's not the only game in town. The Variance Gamma model offers a different approach—a **pure jump process** with no diffusion component.

#### Pure Jump Process

The VG model is constructed by subordinating a Brownian motion with a Gamma process:

```
X(t) = θG(t) + σW(G(t))
```

where G(t) ~ Gamma(t/ν, 1/ν) is a Gamma subordinator.

The key insight is that we're using **business time** rather than calendar time. The Gamma process G(t) represents the amount of "activity" that has occurred up to time t, and we run a Brownian motion in this business time.

#### Exponential VG Model

For option pricing under the risk-neutral measure, we use the exponential VG model with a martingale correction:

$$
S(t) = S(0)\exp\big((r-\omega)t + X(t)\big)
$$

with parameters (θ, σ, ν) and

$$
\omega = -\frac{1}{\nu}\log\big(1-\theta\nu-\tfrac{1}{2}\sigma^2\nu\big)
$$

ensuring E^Q[S(t)] = S(0)e^{rt} (martingale condition). Parameters:

- **θ**: Drift parameter in business time
- **σ**: Volatility parameter
- **ν**: Variance rate of the Gamma subordinator

#### Characteristic Function

The VG characteristic function is remarkably simple:

```
φ(u) = (1 - iuθν + ½σ²νu²)^(-t/ν)
```

This simplicity makes VG very attractive for numerical implementation.

#### Advantages and Disadvantages

**Advantages**:
- **Mathematical elegance**: Pure jump, no Brownian motion
- **Flexibility**: Three parameters control distribution shape
- **Tractability**: Closed-form characteristic function
- **Infinite activity**: Jumps at every instant (Lévy process)

**Disadvantages**:
- **Calibration**: More complex than Kou (no closed-form for vanilla options)
- **Interpretation**: Less intuitive than jump-diffusion
- **Implementation**: Requires FFT or numerical methods

#### Parameter Intuition (VG)

- **θ** mainly controls skew (θ < 0 gives left skew).
- **ν** is the variance rate of the Gamma subordinator; larger ν → **heavier tails** (more dispersion in the random business clock), with mass in the Lévy density shifted toward fewer / larger jumps. Smaller ν → closer to a pure-Brownian regime.
- **σ** sets the overall scale.

**Illustrative VG parameter set (toy)**:

| **Parameter** | **Value** | **Interpretation** |
|--------------|----------|-------------------|
| θ | -0.12 | Left skew (illustrative) |
| σ | 0.18 | Scale (illustrative) |
| ν | 0.25 | Activity / tail control (illustrative) |

<a id="section-20-3-2-normal-inverse-gaussian-nig"></a>

### 20.3.2: Normal Inverse Gaussian (NIG)

The Normal Inverse Gaussian model provides even more flexibility with four parameters and **hyperbolic tails**.

#### Four-Parameter Model

NIG is specified by (α, β, δ, μ):

- **α > 0**: Tail decay rate (larger α ⇒ **lighter** tails, more Gaussian-like; smaller α ⇒ heavier tails). Same role as η in Kou — it's a *rate*, not a tail-heaviness exponent.
- **β ∈ (-α, α)**: Skewness (asymmetry parameter); β < 0 gives left skew.
- **δ > 0**: Scale parameter (controls overall dispersion).
- **μ ∈ ℝ**: Location parameter (drift / shift).

#### Lévy Density

The Lévy density is:

```
ν(x) = (αδ/π) · exp(βx)/|x| · K₁(α|x|)
```

where K₁ is the modified Bessel function of the second kind.

#### Characteristic Function

```
φ(u) = exp{iuμ + δ(√(α²-β²) - √(α²-(β+iu)²))}
```

#### Risk-Neutral Martingale Correction

Mirroring the VG construction, the exponential NIG model under $\mathbb{Q}$ is

$$
S(t) = S(0)\exp\big((r-\omega)t + X(t)\big),\quad X(t)\sim\mathrm{NIG}(\alpha,\beta,\delta t,0),
$$

with martingale corrector

$$
\omega = \delta\big(\sqrt{\alpha^2-\beta^2} - \sqrt{\alpha^2-(\beta+1)^2}\big),
$$

which forces E^Q[S(t)] = S(0)e^{rt}. (Derivation: setting u = -i in the NIG characteristic function gives E[e^{X(t)}] = exp(δt·(√(α²-β²) − √(α²-(β+1)²))); equating S(0)e^{(r-ω)t}E[e^{X(t)}] to S(0)e^{rt} pins down ω.) The condition $\alpha \gt |\beta+1|$ is required for the radical to be real (analogue of Kou's η₁ > 1 / VG's $1-\theta\nu-\tfrac{1}{2}\sigma^2\nu \gt 0$); if you calibrate near the boundary, the moment condition breaks and pricing diverges.

#### When to Use NIG

NIG is particularly useful for:

- **High-frequency data**: Infinite activity captures microstructure
- **Complex smile patterns**: Four parameters provide flexibility
- **Hyperbolic tails**: Semi-heavy tails between exponential and power-law

#### Calibration

NIG requires FFT-based pricing (no closed-form) and has 4 parameters, making it more flexible but also more prone to overfitting.

<a id="section-20-3-3-model-selection-criteria"></a>

### 20.3.3: Model Selection Criteria

With three different jump models available, how do we choose? The answer depends on the specific application and data characteristics.

#### Performance Metrics

- **Fit quality**: IV-space or price-space error, and (crucially) out-of-sample performance.
- **Computational cost**: calibration time, pricing speed, Greeks/adjoints.
- **Stability**: parameter sensitivity across strikes/maturities and across dates.
- **Interpretability**: economic meaning of parameters and failure modes.
- **Overfitting risk**: whether you need regularization/priors to keep parameters stable.

#### Model Comparison Table

| **Model** | **Parameters** | **Pricing primitive** | **Jump activity** | **Tail family** | **Notes** |
|-----------|----------------|-----------------------|------------------|----------------|----------|
| **Kou** | 5 (λ, p, η₁, η₂, σ) | CF + FFT/COS (and some closed-form for vanillas) | Finite | Exponential | Direct knobs for skew via asymmetry. |
| **VG** | 3 (θ, σ, ν) | CF + FFT/COS | Infinite | Exponential | Parsimonious pure-jump Lévy model. |
| **NIG** | 4 (α, β, δ, μ) | CF + FFT/COS | Infinite | Hyperbolic | Flexible tails; calibration can be more delicate. |
| **Black-Scholes** | 1 (σ) | closed-form | None | Gaussian | Baseline; cannot generate skew endogenously. |

#### Decision Framework

**Kou** — best for **asymmetric smiles** and **event-driven** markets:
- 5 parameters (λ, p, η₁, η₂, σ); each has an event-style interpretation (intensity, up/down asymmetry, decay rates).
- Tractable: characteristic function plus an H-h closed form for vanillas; finite-activity jumps are straightforward to simulate.
- Trade-off: 5 parameters can overfit a single slice; calibration needs priors / out-of-sample checks.

**VG** — best for **parsimonious pure-jump** modeling when symmetric / mildly skewed surfaces suffice:
- 3 parameters (θ, σ, ν); θ controls skew, ν controls activity / tail heaviness, σ sets scale.
- Pure-jump Lévy with infinite activity (jumps at every instant); subordinated Brownian motion gives a clean characteristic function.
- Trade-off: no closed form for vanillas (FFT/COS only); less flexible than 4–5 parameter models if the surface has rich asymmetric structure.

**NIG** — best for **flexible hyperbolic tails** at the cost of more delicate calibration:
- 4 parameters (α, β, δ, μ); α is a tail-decay rate, β skew, δ scale, μ location.
- Pure-jump Lévy with infinite activity; characteristic function is closed-form, Lévy density needs the modified Bessel function K₁.
- Trade-off: more flexible than VG but harder to keep stable across dates without regularization.

#### Practical Notes

- More parameters can improve fit, but increase overfitting risk and calibration instability.
- Regularization (priors/penalties) and out-of-sample checks are often essential for stable parameters.
- Prefer a model that is stable across dates over one that wins a single-day fit.

---

<a id="20-4-numerics"></a>

## 20.4: Numerical Methods for Jumps {#20-4-numerics}

<a id="section-20-4-1-pide-discretization"></a>

### 20.4.1: PIDE Discretization

Pricing options in jump models requires solving **Partial Integro-Differential Equations (PIDEs)**, which are more complex than the standard Black-Scholes PDE.

#### The PIDE Equation

For a European option under jump-diffusion (S-space form):

```
∂V/∂t + ½σ²S²∂²V/∂S² + (r-λκ)S∂V/∂S - rV 
       + λ∫_{-∞}^{∞} [V(Se^y) - V(S)]f(y)dy = 0
```

For numerics we typically work in log-space x = log S. Substituting and using V_x = S V_S, V_{xx} = S²V_{SS} + SV_S, the equation becomes

```
∂V/∂t + ½σ²V_{xx} + (r-λκ-½σ²)V_x - rV
       + λ∫_{-∞}^{∞} [V(x+y) - V(x)]f(y)dy = 0,
```

which is the form we discretize below. The key difference from Black-Scholes is the **integral term**, which couples option values at different stock prices.

#### Non-Locality Challenge

The integral term creates a fundamental challenge: it's **non-local**. Unlike the Black-Scholes PDE, where the value at each grid point depends only on nearby points, the PIDE couples values across the entire domain.

This means we can't use standard PDE solvers—we need specialized methods.

#### Numerical Challenges

**Non-local term**: Integral over all jump sizes
**Boundary conditions**: Different from Black-Scholes (jumps can cross boundaries)

**Stability**: CFL condition more complex

#### Finite Difference Scheme

We use an **explicit-implicit** scheme:

```
V^{n+1}_j = V^n_j + Δt[L_diff V^{n+1} + L_jump V^n - rV^n]
```

where L_diff is the diffusion (advection-diffusion in log-space) operator and L_jump is the integral operator. The −rV term applies the discount factor at each step.

The diffusion term is treated implicitly (for stability) while the jump term is treated explicitly (for efficiency).

#### PIDE Implementation Details

**Grid Setup**:

1. **Spatial grid** (log-space for better accuracy):
   ```
   x = log(S) domain: [x_min, x_max]
   x_min = log(S₀) - L,  x_max = log(S₀) + L,  where L is chosen wide enough that boundary effects and jump truncation error are negligible for your payoff region
   Grid points: x_j = x_min + j·Δx,  j = 0, 1, ..., N_x
   Choose Δx (and N_x) by refinement: halve Δx until prices/IVs stabilize
   ```

2. **Time grid** (we step **backward** from maturity):
   ```
   t_n = n·Δt,  n = 0, 1, ..., N_t,  with t_0 = 0 and t_{N_t} = T
   We solve from V(·, T) (the payoff) down to V(·, 0) (today's price), so V^n denotes V(·, t_{N_t-n}).
   Choose Δt by stability/convergence: refine until prices stabilize; expect a CFL-type constraint from the diffusion term and additional constraints from the explicit jump term.
   ```

**Jump Integral Discretization**:

For Kou model with double-exponential jumps:
```
L_jump V^n_j = λ ∫_{-∞}^{∞} [V^n(x_j + y) - V^n(x_j)] f(y) dy
             ≈ λ Σ_k [V^n_k - V^n_j] f(y_{jk}) Δy
```

where y_{jk} = x_k - x_j and f(y) is the double-exponential density.

**Efficient computation**:
- Precompute jump weights: w_{jk} = λ·f(y_{jk})·Δy
- Truncate y where the tail mass is negligible for your target accuracy
- If the discretization has convolution structure, you can accelerate the integral via FFT-style convolution

**Boundary Conditions**:

1. **Terminal condition** (at t = T):
   ```
   V(S, T) = payoff(S)
   Example for call: max(S - K, 0)
   ```

2. **Spatial boundaries** (at x = x_min and x = x_max):
   - **Far OTM** (x → -∞): V → 0
   - **Deep ITM** (x → +∞): V → S - Ke^{-r(T-t)} (call)
   - **Practical**: Use Dirichlet conditions with payoff values

3. **Jump truncation**: 
   - Integrate over a bounded y-range where tail mass is small, and validate convergence by expanding the range

**Explicit-Implicit Scheme**:

```
V^{n+1}_j - V^n_j
─────────────────  = L_diff V^{n+1}_j + L_jump V^n_j - rV^n_j
      Δt

where:
L_diff = ½σ²∂²/∂x² + (r-λκ-½σ²)∂/∂x  (implicit, stable)
L_jump = λ∫[V(x+y)-V(x)]f(y)dy      (explicit, non-local)
```

Matrix form:
```
(I - Δt·L_diff) V^{n+1} = V^n + Δt·(L_jump V^n - rV^n)
           A        V^{n+1} = b^n
```

Solve with:
- **Direct**: LU decomposition (tridiagonal for 1D)
- **Iterative**: SOR or GMRES for large systems
- Benchmark and tune: the non-local term can dominate runtime without acceleration

#### Localization

We truncate the infinite domain to a finite [S_min, S_max]:

The truncation error is approximately the probability of jumps outside the domain, which can be made arbitrarily small by choosing appropriate bounds.

<a id="section-20-4-2-monte-carlo-with-jumps"></a>

### 20.4.2: Monte Carlo with Jumps

Monte Carlo simulation provides a flexible alternative to PIDE methods, especially for exotic payoffs.

#### Simulation Algorithm (Kou Model)

**Algorithm**: Monte Carlo Simulation for Kou Jump-Diffusion

```
Input: S₀, r, σ, λ, p, η₁, η₂, T, M (number of paths)
Output: Option price V

For each path i = 1 to M:
    
    1. Initialize: S = S₀, t = 0
    
    2. Generate number of jumps: N ~ Poisson(λT)
    
    3. Generate jump times: τ₁, ..., τ_N
       For j = 1 to N:
           τⱼ ~ Uniform(0, T)
       Sort: τ₁ < τ₂ < ... < τ_N
    
    4. Generate jump sizes: Y₁, ..., Y_N
       For j = 1 to N:
           U ~ Uniform(0, 1)
           If U < p:
               Yⱼ ~ Exp(η₁)  // Up jump
           Else:
               Yⱼ ~ -Exp(η₂)  // Down jump
    
    5. Simulate path with jumps:
       Set τ₀ = 0, τ_{N+1} = T
       Pre-compute compensator κ = p·η₁/(η₁-1) + (1-p)·η₂/(η₂+1) - 1
       
       For j = 0 to N:
           // Diffusion between τⱼ and τⱼ₊₁ under Q.
           // The risk-neutral drift of dS/S is (r-λκ); applying Itô to log S
           // gives a log-drift of (r-λκ-½σ²). Omitting -λκ here would
           // bias E^Q[S_T] away from S_0·e^{rT}.
           Δt = τⱼ₊₁ - τⱼ
           Z ~ Normal(0, 1)
           S = S × exp((r - λκ - ½σ²)Δt + σ√Δt·Z)
           
           // Apply jump at τⱼ₊₁ (if j < N)
           If j < N:
               S = S × exp(Yⱼ₊₁)
    
    6. Compute discounted payoff:
       Vᵢ = e^{-rT} × payoff(S)

7. Estimate option price:
   V = (1/M) × Σᵢ Vᵢ

8. Estimate standard error:
   SE = √(Var(V)/M)
```

**Key Implementation Details**:

1. **Jump time generation**: Uniform distribution ensures Poisson property
2. **Jump size sampling**: Use inverse CDF method for exponential distributions
   - Up jump: Y = -(1/η₁) × log(U)
   - Down jump: Y = (1/η₂) × log(U)
3. **Exact simulation**: No time discretization error for the jump component
4. **Diffusion between jumps**: risk-neutral geometric Brownian motion with drift (r − λκ) on dS/S, i.e., log-drift (r − λκ − ½σ²). Forgetting the −λκ piece is a common bug; check that E^Q[e^{−rT} S_T] ≈ S_0 on a few thousand paths before trusting prices.
5. **Monte Carlo error**: Choose M to hit a target standard error; always report SE/CI for VaR/price estimates

#### Variance Reduction

**Antithetic variates**: Use -Y for each jump Y (limited effectiveness for asymmetric Kou model)

**Control variates**: Use Black-Scholes as control
```
V̂ = V_jump + β(V_BS - E[V_BS])
```

**Importance sampling**: Weight by jump probability

#### Barrier Options

For barrier options, we need continuous monitoring. This requires Brownian bridge techniques for jumps:

The key insight is to simulate the maximum/minimum of the jump-diffusion process between monitoring dates.

<a id="section-20-4-3-fourier-methods"></a>

### 20.4.3: Fourier Methods

FFT methods provide the most efficient approach for European options across multiple strikes.

#### FFT Implementation (Carr-Madan)

1. **Dampen payoff**: Multiply by e^{αk} to ensure integrability
2. **Fourier transform**: 
   ```
   ψ(v) = ∫ e^{ivk} e^{αk} payoff(k) φ(v-(α+1)i) dk
   ```
3. **Discretize**: Use FFT with N points, spacing Δk
4. **Invert**: Apply inverse FFT to get option prices

#### Damping Parameter α

**Range**: α ∈ (0, η₁ − 1) for calls (ensures convergence)
**Effect**: Too small → slow convergence; too large → numerical instability (check by convergence testing)

#### Grid Selection

**Strike spacing**: Δk = 2π/(NΔu)
**Frequency spacing**: Δu chosen for desired strike range
**Truncation**: Integration limits based on tail behavior

#### COS Method (Alternative to FFT)

The COS (Cosine Series) method is an alternative Fourier approach that avoids the damping parameter issue.

**Key Idea**: Expand the option payoff in a cosine series over truncated domain [a, b]:

```
V(x) ≈ Σ_{k=0}^{N-1} A_k cos(kπ(x-a)/(b-a))
```

where the coefficients are:
```
A_k = (2/(b-a)) ∫_a^b V(x) cos(kπ(x-a)/(b-a)) dx
```

**Advantages**:
- **No damping parameter**: Avoids α selection problem of Carr-Madan
- **Faster convergence**: Exponential convergence for smooth payoffs
- **Simpler**: Direct use of characteristic function without modification
- **Efficient**: O(N) complexity (vs O(N log N) for FFT)

**Implementation**:

1. **Truncation domain**: Choose [a, b] based on characteristic function tails
   ```
   a = log(S₀/K) - L,  b = log(S₀/K) + L
   L = 8-12 typically (covers 99.9% of probability mass)
   ```

2. **Compute coefficients via characteristic function**:
   ```
   A_k = Re{φ(kπ/(b-a)) exp(-ikπa/(b-a))} × payoff_coefficients_k
   ```

3. **Sum cosine series**:
   ```
   V(x) = Σ_{k=0}^{N-1} A_k cos(kπ(x-a)/(b-a))
   ```

**Performance intuition (high level)**:
- COS is often convenient for pricing a single strike quickly once you have a characteristic function.
- FFT-style methods shine when you want many strikes on a grid.
Actual runtime/accuracy depends on implementation and grid choices—benchmark on your stack.

<a id="section-20-4-4-stability-and-convergence"></a>

### 20.4.4: Stability and Convergence

Understanding the numerical properties of these methods is crucial for practical implementation.

#### PIDE Stability

Stability constraints are more subtle than pure diffusion because of the non-local jump term. In practice, you verify stability/convergence by refining $\Delta t$ and $\Delta x$ and checking that prices/Greeks stabilize.

#### Numerical Issues

**Jump truncation**: Finite integration domain [-L, L]
- Error ~ ∫_{|y|>L} f(y)dy (tail probability)

**Boundary treatment**: 
- Extrapolation for American options
- Dirichlet (V=payoff) for Europeans at far boundaries

#### Validation Framework

1. **Analytical benchmarks**: Compare with Kou closed-form (when available)
2. **Convergence tests**: 
   - Grid refinement: h → h/2 check convergence order
   - Richardson extrapolation for higher accuracy
3. **Cross-method validation**: PIDE vs MC vs FFT
   - Should agree within a tolerance consistent with grid/MC error

#### Method Selection Guide

- **FFT/COS**: common choices for European options when you have a characteristic function
- **PIDE**: common for American/barrier-style problems in 1D/2D
- **Monte Carlo**: common for high-dimensional or path-dependent payoffs
- **Trees**: useful for simple models and pedagogy

#### Performance Comparison

**Convergence Rates**:
- **PIDE (explicit-implicit)**: O(Δt) + O((Δx)²) in the log-space spatial grid (or O((ΔS)²) in S-space).
- **Monte Carlo**: O(1/√M) where M = number of paths.
- **FFT/COS**: spectral / exponential convergence for **smooth** payoffs and well-behaved characteristic functions; rates degrade for non-smooth payoffs (digital, barrier) and require careful damping/grid choices.

**Computational Cost (Qualitative)**:
- FFT/COS can be very fast for vanillas; PIDE can be heavier due to the non-local term; Monte Carlo cost scales with paths and payoff complexity.

**Accuracy (high level)**:
- FFT/COS can achieve very high accuracy for many European payoffs when implemented carefully.
- PIDE accuracy is grid- and truncation-dependent (verify by refinement).
- Monte Carlo error is sampling error (O(1/sqrt(M))); report standard errors/CI.

**Memory Usage (high level)**:
- FFT/COS is $O(N)$ in grid size.
- PIDE memory depends on grid layout and whether you store full time-slices.
- Monte Carlo can be streamed (low memory) or store paths (high memory), depending on payoff.

---

## Summary

In this chapter, we've explored how jump-diffusion models address the fundamental limitations of Black-Scholes for equity derivatives. The key insight is that **jumps matter**—they explain volatility smiles, they make markets incomplete, and they require fundamentally different hedging approaches.

### Key Takeaways

**1. Why Jumps Matter** ([Section 20.1](#20-1-kou-model)):
- **Implied vols are not flat**: skew/smile encode tail asymmetry.
- **Short maturities can show steep skew**: discontinuous risk has less time to average out.
- **Jump models are one mechanism**: they generate heavy tails and skew (alongside stochastic volatility and regime models).
- **Markets are incomplete**: with jumps, replication is no longer exact; hedging becomes approximate.

**2. Model Selection** ([Section 20.3](#20-3-advanced-jumps)):
- **Kou**: finite-activity jump-diffusion with asymmetric jump sizes (direct knobs for skew).
- **VG**: pure-jump infinite-activity Lévy model; parsimonious and tractable via characteristic functions.
- **NIG**: flexible infinite-activity model with hyperbolic tails; more parameters and potentially more calibration fragility.

**3. Jump Greeks & Hedging** ([Section 20.2](#20-2-jump-greeks)):
- **Delta discontinuity**: Changes instantly at jump times
- **Mean-variance hedging**: ξ* = Cov(V,S)/Var(S) minimizes hedge-error variance (not zero)
- **Event strategies**: isolate idiosyncratic vs systematic risk and run scenario tests
- **Utility-based pricing**: one way to price when hedging is imperfect

**4. Numerical Methods** ([Section 20.4](#20-4-numerics)):
- **FFT/COS**: efficient for European vanillas when a characteristic function is available.
- **PIDE**: useful in low dimensions for early-exercise/barrier-style problems; validate truncation and stability by refinement.
- **Monte Carlo**: flexible for path-dependent/high-dimensional payoffs; report standard errors and use variance reduction.

**5. Practical Habits**:
- Separate physical vs risk-neutral inputs (estimation vs calibration).
- Stress jump parameters and event scenarios; treat “best-fit” parameters as uncertain.
- Validate: in-sample fit, out-of-sample stability, and cross-method consistency.

### Connections to Previous Material

- **[Ch 19](ch19_poisson_processes_jump_diffusion_risk.md)**: Compound Poisson foundations, jump simulation
- **[Ch 18](ch18_greeks_transform_methods_calibration.md)**: FFT/Carr-Madan method, calibration
- **[Ch 15](ch15_risk_neutral_pricing_fundamental_theorems.md#section-15-5-incomplete-markets)**: Incomplete markets theory
- **[Ch 12](ch12_option_greeks_hedging_strategies.md)**: Greeks framework (extended here for jumps)
- **[Ch 11](ch11_black_scholes_model_via_replication.md)**: Black-Scholes PDE (extended to PIDE)

### Looking Ahead to Chapter 21

The jump models we've studied capture discontinuous price moves but assume **constant volatility**. In reality, volatility itself fluctuates over time—sometimes dramatically. [Chapter 21](ch21_stochastic_volatility_models.md) introduces **stochastic volatility models** (Heston, SABR, local volatility) that allow volatility to evolve randomly.

The natural question is: **What if we combine both effects?** This leads to the **Bates model** (Heston + jumps), which we’ll revisit when discussing surface engineering. SVJ (stochastic volatility with jumps) models are common in equity derivatives modeling when both skew and short-maturity tail risk matter.

### Final Thoughts

Jump models represent a fundamental shift in how we think about derivatives pricing:

1. **Markets are incomplete**: Perfect replication is impossible
2. **Hedging is approximate**: Mean-variance or utility-based approaches required
3. **Events matter**: Earnings and macro announcements can create discontinuous risk
4. **Calibration is crucial**: Model parameters must fit market data with regularization

The tools we’ve developed—characteristic functions, FFT/COS pricing, PIDE methods, and quadratic hedging ideas—are practical building blocks you’ll see repeatedly in model implementation and validation.

🔗 **Connection**: "Uses [Ch 19](ch19_poisson_processes_jump_diffusion_risk.md) compound Poisson foundations, [Ch 18](ch18_greeks_transform_methods_calibration.md) FFT methods, [Ch 12](ch12_option_greeks_hedging_strategies.md) Greeks framework."

As we move to [Chapter 21](ch21_stochastic_volatility_models.md), we'll see how these jump models combine with stochastic volatility to create even more sophisticated models that can capture the full complexity of market dynamics.

---

<a id="quick-reference-card-chapter-20-jump-diffusion-models-equity-derivatives"></a>

## 📋 Quick Reference Card — Chapter 20: Jump-Diffusion Models for Equity Derivatives

### 🎯 Five Must-Knows

1. **Kou Double-Exponential**: Asymmetric jumps with exponential distribution  
   Upjumps $\sim \text{Exp}(\eta_1)$, downjumps $\sim \text{Exp}(\eta_2)$; captures crash skew → See [§20.1](#20-1-kou-model)

2. **Variance Gamma (VG)**: Pure jump process (no diffusion); subordinated Brownian motion  
   $X_t = \theta G_t + \sigma W_{G_t}$ where $G_t \sim \text{Gamma}(t/\nu, 1/\nu)$ → See [§20.3.1](#section-20-3-1-variance-gamma-vg-model)

3. **Normal Inverse Gaussian (NIG)**: Four-parameter Lévy process with hyperbolic tails  
   Parameters $(\alpha, \beta, \delta, \mu)$; infinite activity; flexible skew and kurtosis → See [§20.3.2](#section-20-3-2-normal-inverse-gaussian-nig)

4. **Jump Greeks**: Delta changes discontinuously at jump times. **First-order** correction valid when $\lambda\Delta t$ is small:  
   $\Delta_{\mathrm{eff}} \approx \partial V/\partial S + \lambda \Delta t \cdot E[(\partial V/\partial S)(S e^Y) - (\partial V/\partial S)(S)]$ → See [§20.2](#20-2-jump-greeks)

5. **Characteristic Function Pricing**: FFT enables fast smile calibration  
   Kou, VG, NIG all admit closed-form $\phi(u)$; use Carr-Madan FFT → See [§20.4.3](#section-20-4-3-fourier-methods)

---

### ⚠️ Three Common Pitfalls

1. **Wrong jump compensation**: Under $\mathbb{Q}$, drift must account for jump intensity and size  
   → **Fix**: Ensure $e^{-rt}S_t$ is $\mathbb{Q}$-martingale; compute compensator $\kappa = E[e^Y - 1]$ correctly

2. **Incomplete market hedging**: Assuming continuous delta hedging eliminates jump risk  
   → **Fix**: Use mean-variance optimal hedging; accept residual risk; consider event-specific strategies

3. **Overfitting in calibration**: Jump models have 3-5 parameters; easy to overfit to noise  
   → **Fix**: Use a Tikhonov-style prior penalty pulling parameters toward a stable reference; validate out-of-sample; monitor parameter stability across dates

---

### 💡 Three Interview Questions

1. **What's the difference between Merton and Kou jump models?**  
   **Answer**: Merton has Gaussian jumps (symmetric); Kou has double-exponential jumps (asymmetric). Kou captures skew better—negative jumps larger and more frequent than positive. Kou has analytical formulas for many Greeks.

2. **Explain the Variance Gamma model.**  
   **Answer**: VG is pure jump (no diffusion): time-changed Brownian motion where the clock runs at a random Gamma rate. It has infinite activity (many small jumps) and generates skew and heavy tails.

3. **How do you calibrate jump-diffusion models?**  
   **Answer**: Minimize the difference between market and model prices (or IVs) across strikes and maturities. Use characteristic function + FFT/COS for speed. Challenge: multiple parameters (often 3–5) and a non-convex objective; you need good initialization and out-of-sample checks.

---

### ✓ Two Production Checks

1. **Martingale Property**: Under $\mathbb{Q}$, verify $\mathbb{E}^{\mathbb{Q}}[e^{-rT}S_T] = S_0$  
   If violated, drift compensation incorrect

2. **Smile Fit**: Calibrated model should match market implied vol across strikes  
   Check fit within bid/ask where possible, and confirm the residuals are stable across nearby maturities/dates (avoid “one-day overfit”).

---

### 🔗 Related Chapters

- [Ch 19: Poisson Processes](ch19_poisson_processes_jump_diffusion_risk.md) — Foundation for jump processes
- [Ch 18: Fourier Methods](ch18_greeks_transform_methods_calibration.md) — Carr-Madan pricing for jump models
- [Ch 22: Volatility Surface](ch22_volatility_surface_engineering.md) — Jump models generate endogenous smile

---

**Print-Friendly**: This card designed for single-page printing or mobile reference.

---

## References

- Kou — “A Jump-Diffusion Model for Option Pricing” (double-exponential jump diffusion; parameter interpretation and tractable formulas).
- Cont & Tankov — *Financial Modelling with Jump Processes*: jump models, implied-volatility smile intuition, and calibration/hedging considerations in incomplete markets.
- Oosterlee — *Mathematical Modeling and Computation in Finance*: Fourier/FFT methods and practical parameter choices for surface pricing under jump models.
- Lord, Fang, Bervoets & Oosterlee (eds.) — *Option Valuation Using the Fast Fourier Transform*: FFT-based valuation workflows for models with characteristic functions.

---

## Exercises

### **Tier 1: Foundations (Exercises 1-5)**

### Exercise 20.1: Kou Model Parameter Interpretation
Consider a Kou jump-diffusion **parameter set** for 1-month equity-index options (illustrative numbers):
- λ = 3.5/year, p = 0.3, η₁ = 10, η₂ = 5, σ = 0.20, r = 0.05

**(a)** Calculate the expected jump sizes for up and down jumps in log space: E[Y⁺] and E[Y⁻].

**(b)** What is the expected price-space jump *per jump occurrence*? Compute it two ways and compare:
   - The **exact** expected price jump E[e^Y − 1] (this equals κ and is what the risk-neutral drift compensates for).
   - A small-jump **approximation** e^{E[Y]} − 1 ≈ E[Y] (this matches the log-space mean computed in part (c) but differs from κ by Jensen's inequality — note which one is larger and why).

**(c)** Compute the overall expected jump impact per jump: p·E[Y⁺] + (1-p)·E[Y⁻].

**(d)** Explain why p < 0.5 and η₂ < η₁ creates left skewness. How does this relate to equity-index put skew?

**(e)** If λ = 3.5/year, what is the expected time between jumps?

### Exercise 20.2: Compensator and Risk-Neutral Drift
Using the Kou parameters from Exercise 20.1:

**(a)** Calculate the compensator κ = E[e^Y - 1] using the formula:
```
κ = p·η₁/(η₁-1) + (1-p)·η₂/(η₂+1) - 1
```

**(b)** Compute each term separately and verify your final κ value.

**(c)** Compute the drift terms under $\mathbb{Q}$:
   - For $dS/S$: $(r-\lambda\kappa)$
   - For $d\log S$: $(r-\lambda\kappa-\tfrac{1}{2}\sigma^2)$

**(d)** If $\kappa\lt 0$, then $(r-\lambda\kappa)\gt r$. Explain why this does **not** mean “the stock has a huge expected return under $\mathbb{Q}$”, and how the jump term offsets it.

**(e)** If S₀ = \$4000, compute E^Q[S_T] for T = 1 month using the martingale property.

### Exercise 20.3: Empirical Evidence for Jumps
Suppose you compute the following sample statistics for a daily equity-index return series (toy numbers):

| Statistic | Normal | Toy Sample |
|---|---|---|
| Kurtosis | 3.0 | ≈ 42 |
| Skewness | 0.0 | ≈ -1.73 |
| P(\|X\| \gt 3σ) | 0.3% | 2-3% |

**(a)** Calculate the excess kurtosis (kurtosis - 3). What does this tell you about tail risk vs a normal model?

**(b)** If we observe 1000 daily returns, how many extreme moves (\gt 3σ) would we expect under:

- Normal distribution
- The empirical (toy) distribution above

**(c)** Explain why this evidence supports jump models over Black-Scholes.

**(d)** The chapter states that short-dated options are more expensive than Black-Scholes predicts. Why does the Central Limit Theorem fail to apply here?

### Exercise 20.4: Volatility Smile Analysis
Consider the following toy 1-month implied-vol “smile slice” (illustrative):

| Strike | Moneyness | Market IV | Model IV |
|---|---|---|---|
| 3600 | 90% | 28.5% | 28.3% |
| 3800 | 95% | 23.2% | 23.4% |
| 4000 | 100% | 20.0% | 20.0% |
| 4200 | 105% | 18.5% | 18.6% |
| 4400 | 110% | 17.8% | 17.9% |

**(a)** Calculate the put skew: IV(90% strike) - IV(100% strike).

**(b)** Calculate the call skew: IV(100% strike) - IV(110% strike).

**(c)** Why is put skew larger than call skew? What does this reveal about jump asymmetry?

**(d)** Compute the RMSE (root mean squared error) between market and model IVs. State units clearly (vol points vs decimals).

**(e)** If Black-Scholes predicts constant IV = 20%, what would its RMSE be?

### Exercise 20.5: Characteristic Function Basics
Using Kou parameters: λ = 2.5/year, p = 0.4, η₁ = 8, η₂ = 6, σ = 0.18, r = 0.03, T = 1/4 year.

**(a)** Calculate the compensator κ first (needed for the characteristic function).

**(b)** Evaluate the characteristic function φ(u) at u = 0. What should φ(0) equal and why?

**(c)** Evaluate φ(1) by computing each term separately:
   - Drift term: iu(r-λκ-½σ²)T
   - Diffusion term: -½σ²u²T
   - Jump terms: λT[pη₁/(η₁-iu) + (1-p)η₂/(η₂+iu) - 1]

**(d)** Compute |φ(1)|. Then explain what this number does and **does not** tell you: in particular, why |φ(u)| ≤ 1 holds for any random variable, so |φ(1)| < 1 is *not* a finite-mean check. State the actual moment condition needed for E[e^Y] (and hence κ) to be finite under the Kou parameters.

**(e)** What is the economic interpretation of the jump term in the characteristic function?

---

### **Tier 2: Pricing & Calibration (Exercises 6-9)**

### Exercise 20.6: FFT Grid Setup and Strike Spacing
You need to price equity-index options using Carr-Madan FFT with Kou model (η₁ = 10).

**(a)** Choose appropriate values for:
   - N (number of FFT points)
   - Δu (frequency spacing)
   - α (damping parameter)
   
   Justify your choices based on stability/convergence considerations (Section 20.1.3).

**(b)** Calculate the strike spacing: Δk = 2π/(N·Δu).

**(c)** If the spot price is S₀ = \$4000, what is the range of strikes covered: [K_min, K_max]?

**(d)** How many strikes fall within the ±20% moneyness range [3200, 4800]?

**(e)** What happens if you choose α = 10 (exceeding η₁ - 1 = 9)? Why is this invalid?

### Exercise 20.7: FFT Implementation and Performance
Implement the Carr-Madan FFT pricing for a European call option.

**(a)** Using the characteristic function from Exercise 20.5, set up the modified characteristic function:
```
ψ(u_j) = e^{-rT} · φ(u_j - (α+1)i) / (α² + α - u_j² + i(2α+1)u_j)
```

**(b)** For S₀ = \$100, K = \$100, T = 1 month, compute the call price using FFT with N = 2^12, α = 1.5, Δu = 0.025.

**(c)** Compare with Black-Scholes price (using ATM IV = 20%). What is the difference?

**(d)** What is the computational complexity (in big-O) of FFT pricing in the grid size N? How does the cost compare to pricing strikes one-by-one via numerical integration?

**(e)** How would you interpolate the FFT output to price an option at K = \$4150 (not on the grid)?

### Exercise 20.8: Calibration with Regularization
You're calibrating the Kou model to the toy data from Exercise 20.4.

**(a)** Write the objective function for weighted least squares:
```
min Σᵢ wᵢ|σᵢ^market - σᵢ^model(λ,p,η₁,η₂,σ)|²
```

**(b)** List all parameter constraints (Section 20.1.4):
   - λ, p, η₁, η₂, σ ranges
   - Moment conditions

**(c)** Add a prior penalty with α = 0.1 (a log-Tikhonov form is appropriate because the parameters are positive and span different scales):
```
R(θ) = Σᵢ wᵢ · (log(θᵢ/θᵢ^prior))²
```
Explain why this prevents overfitting, and pick reasonable per-parameter scales/weights wᵢ for (λ, p, η₁, η₂, σ).

**(d)** Suppose a fit without regularization has much lower in-sample error but much worse out-of-sample error. Why does overfitting occur in jump-model calibration?

**(e)** Suggest reasonable initial parameter guesses for λ, p, η₁, η₂, σ based on the chapter's examples.

### Exercise 20.9: Out-of-Sample Validation
After calibrating to 1-month options (Exercise 20.8), you test on 3-month options.

**(a)** Why is out-of-sample error typically higher than in-sample error (even when you are not “overfitting badly”)?

**(b)** If 3-month out-of-sample error were dramatically worse than in-sample, what would this indicate about the calibration?

**(c)** Design a cross-validation scheme for multi-maturity calibration:
   - Split data into training/validation sets
   - Define success criteria

**(d)** Should you recalibrate parameters daily, weekly, or monthly? Consider stability vs responsiveness trade-offs.

**(e)** How would you detect when the model is no longer valid and needs recalibration?

---

### **Tier 3: Greeks & Hedging (Exercises 10-13)**

### Exercise 20.10: Jump Delta vs Black-Scholes Delta
Consider an ATM call option: S₀ = K = \$100, T = 1 month, Kou model from Exercise 20.1.

**(a)** Calculate the Black-Scholes delta using σ = 20%.

**(b)** The jump delta includes a correction term:
```
Δ_jump = ∂V/∂S + λΔt·E[(∂V/∂S)(S·e^Y) - (∂V/∂S)(S)]
```
Explain why this term is non-zero even for small Δt.

**(c)** For an ATM call, estimate the sign of the jump correction term. Does it increase or decrease delta?

**(d)** Explain why jump delta is discontinuous at jump times while BS delta is continuous.

**(e)** As T → 0, does jump delta converge to BS delta? Why or why not?

### Exercise 20.11: Mean-Variance Optimal Hedging
You hold V = 100 single-stock call options (K = \$150, T = 1 week) worth \$5 each (\$500 total).

**(a)** Given:
   - Var(V) = \$10,000 (variance of option position value)
   - Var(S) = \$400 (variance of the stock price)
   - Cov(V, S) = \$1,800 (covariance)
   
   Calculate the optimal hedge ratio: ξ* = Cov(V,S)/Var(S).

**(b)** How many shares of stock should you short?

**(c)** After hedging, what is the residual variance: Var(V - ξ*·S)?

**(d)** What percentage of risk have you eliminated through hedging?

**(e)** Why can't you achieve zero variance (perfect hedge) with jump models?

### Exercise 20.12: Single-Stock Event Hedging Strategy
Replicate the toy event-hedging setup from Section 20.2.2:

**Setup**:
- Long 100 stock straddles at K = \$150 (ATM)
- T = 1 week to earnings
- Event gap size assumptions are scenario inputs (choose a few gap-up/gap-down scenarios)
- Stock–index correlation ρ = 0.7 (illustrative)

**(a)** Calculate the systematic hedge position:
```
Number of index contracts = ρ × 100 = ?
```

**(b)** Scenario analysis: stock gaps +8%, index rises +1%
   - Stock straddle P&L = ?
   - Index hedge P&L = ?
   - Net P&L = ?

**(c)** What if stock drops -10%, index drops -2%?
   - Stock straddle P&L = ?
   - Index hedge P&L = ?
   - Net P&L = ?

**(d)** Discuss the tradeoff between flattening before the event (avoid gap risk) versus holding through the event (take jump risk).

**(e)** What idiosyncratic risks remain unhedged in this strategy?

### Exercise 20.13: Incomplete Markets and Hedging Error
Compare hedging in complete vs incomplete markets.

**(a)** In Black-Scholes (complete market), show that continuous delta hedging eliminates all risk.

**(b)** In the Kou model (incomplete market), explain why continuous delta hedging fails:
   - What happens at jump times?
   - Can you trade fast enough?

**(c)** The chapter presents utility indifference pricing (Section 20.2.3):
```
Find p such that sup_π E[U(W_T^π + p - V)] = sup_π E[U(W_T^π)]
```
Explain this equation in plain language.

**(d)** Two traders with different risk aversion (γ₁ = 0.05, γ₂ = 0.15) use exponential utility U(x) = -e^{-γx}. Who will pay more for a jump-risky option? Why?

**(e)** List three practical implications of market incompleteness for options trading desks.

---

### **Tier 4: Advanced Models (Exercises 14-16)**

### Exercise 20.14: Variance Gamma Model
Compare VG and Kou models using parameters from Section 20.3.

**VG**: θ = -0.12, σ = 0.18, ν = 0.25  
**Kou**: λ = 3.5, p = 0.3, η₁ = 10, η₂ = 5, σ = 0.20

**(a)** Write the VG characteristic function:
```
φ_VG(u) = (1 - iuθν + ½σ²νu²)^(-t/ν)
```

**(b)** Evaluate φ_VG(1) for T = 3 months and compare with φ_Kou(1).

**(c)** Key differences:
   - **Jump activity**: VG has infinite activity (jumps at every instant), Kou has finite activity. Explain what this means.
   - **Parameters**: VG has 3, Kou has 5. Which is more flexible? More interpretable?

**(d)** VG has fewer parameters than Kou. Explain why “infinite activity” does **not** guarantee a better fit of an implied-vol surface, and why fewer parameters can lead to higher calibration error.

**(e)** When would you prefer VG over Kou? Consider parsimony vs fit quality trade-offs.

### Exercise 20.15: Normal Inverse Gaussian (NIG) Model
Implement the NIG model with parameters: α = 15.2, β = -2.1, δ = 0.8, μ = 0.1 (toy numbers).

**(a)** Verify parameter constraints:
   - α > 0 ✓
   - |β| < α ✓
   - δ > 0 ✓
   
   Check: Is |−2.1| < 15.2?

**(b)** The NIG characteristic function is:
```
φ_NIG(u) = exp{iuμ + δ(√(α²-β²) - √(α²-(β+iu)²))}
```
Evaluate φ_NIG(1) for T = 6 months.

**(c)** The Lévy density involves modified Bessel functions K₁. Why does this make NIG harder to implement than Kou or VG?

**(d)** NIG has hyperbolic tails between exponential (Kou/VG) and power-law (heavy-tailed). For what applications is this tail behavior critical?

**(e)** Compare model complexity:

| **Model** | **Parameters** | **Tail Type** | **Activity** | **Implementation** |
|-----------|----------------|---------------|--------------|-------------------|
| Kou | 5 | Exponential | Finite | CF + FFT/COS (and a closed-form via H-h functions for vanillas) |
| VG | 3 | Exponential | Infinite | CF + FFT/COS |
| NIG | 4 | Hyperbolic | Infinite | CF + FFT/COS; Lévy density needs Bessel K₁ |

Which would you choose for a production trading system? Why?

### Exercise 20.16: Model Selection Decision Framework
You're choosing a model for three different trading desks (Chapter 20.3.3):

**Desk A**: High-frequency market making (need speed, 1000s of prices/second)  
**Desk B**: Risk management (need stability, interpretability)  
**Desk C**: Exotic derivatives (need flexibility, accuracy)

**(a)** Create a decision matrix (use qualitative scores or your own toy numbers):

| Criterion | Weight | Kou | VG | NIG |
|---|---|---|---|---|
| Fit quality (in-/out-of-sample) | 30% | High | Medium | High |
| Speed (prices/sec) | 40% | Fast | Medium | Slow |
| Parameters | 20% | 5 | 3 | 4 |
| Interpretability | 10% | High | Low | Medium |

Calculate weighted scores for each model.

**(b)** Recommendation for each desk:
   - Desk A: Which model? Why?
   - Desk B: Which model? Why?
   - Desk C: Which model? Why?

**(c)** Tie-break by *parameter stability*. Suppose two of your three models reach similar weighted RMSE on a single trading day, but model X's calibrated parameters jump by 30–50% from one day to the next while model Y's drift by ≤5%. Which would you ship to production, and what is the operational cost of the unstable one (PnL noise, risk-attribution noise, audit/governance friction)?

**(d)** Design a validation framework:
   - Training data: 1-month options
   - Validation data: 3-month options
   - Success criteria: define an out-of-sample error tolerance and parameter-stability checks

---

### **Tier 5: Numerical Methods (Exercises 17-19)**

### Exercise 20.17: PIDE Discretization and Stability
Implement the PIDE from Section 20.4.1:

```
∂V/∂t + ½σ²S²∂²V/∂S² + (r-λκ)S∂V/∂S - rV 
       + λ∫ [V(Se^y) - V(S)]f(y)dy = 0
```

**(a)** Set up the log-space grid:
   - Domain: x ∈ [log(S₀) - L, log(S₀) + L] where L = 6
   - Grid: x_j = x_min + j·Δx, j = 0, ..., N_x with N_x = 1000
   - Calculate Δx

**(b)** The explicit-implicit scheme is:
```
V^{n+1}_j = V^n_j + Δt[L_diff V^{n+1} + L_jump V^n - rV^n]
```
Why is diffusion implicit but jumps explicit?

**(c)** With diffusion treated **implicitly** (per the scheme in part (b)), the diffusion term contributes no CFL constraint and stability is set by the explicit jump term plus the discounting/drift terms:
```
Δt ≤ 1 / (λ + r + |r-λκ-½σ²|/Δx)
```
For σ = 0.2, λ = 3.5, r = 0.05, κ = -1/12 ≈ -0.0833, Δx = 0.012, what is max Δt? (Optional: also derive what the CFL bound `Δt ≤ (Δx)²/σ²` would be if diffusion were *explicit* instead, and explain why this would force much smaller time steps for fine spatial grids.)

**(d)** Discretize the jump integral for Kou model:
```
L_jump V^n_j ≈ λ Σ_k [V^n_k - V^n_j] f(y_{jk}) Δy
```
How many grid points k contribute significantly (f(y_{jk}) > 10^{-6})?

**(e)** What is the computational complexity of one backward time step if you evaluate the jump integral naively? How can you reduce the cost (e.g., convolution/FFT ideas or truncation/sparsity)?

### Exercise 20.18: Monte Carlo Simulation with Variance Reduction
Implement the Monte Carlo algorithm from Section 20.4.2.

**(a)** Write pseudocode for simulating one Kou jump-diffusion path:

```
1. Generate N ~ Poisson(λT)
2. Generate jump times τ₁, ..., τ_N
3. Generate jump sizes Y₁, ..., Y_N
4. Simulate path between jumps
5. Apply jumps at τ_j
6. Return S_T
```

**(b)** Price a European call (S₀ = \$100, K = \$100, T = 1 month) with M = 100,000 paths. Report:
   - Estimated price
   - Standard error: SE = √(Var(V)/M)
   - 95% confidence interval: [V - 1.96·SE, V + 1.96·SE]

**(c)** Implement antithetic variates by mirroring the **Brownian shocks** Z_j → −Z_j on each path. Then think about the **jump component** separately: if you also flip jump signs Y_i → −Y_i, you sample from a *different distribution* (the up- and down-jump rates swap). Quantify on a few thousand paths how much variance reduction you get from (i) only the Brownian antithetic, (ii) Brownian + jump-sign flip. Report variance ratios and explain the result you observe.

**(d)** Implement control variate using Black-Scholes:
```
V̂ = V_jump + β(V_BS - E[V_BS])
```
where β = Cov(V_jump, V_BS)/Var(V_BS).

How much variance reduction do you achieve?

**(e)** For barrier options, explain the Brownian bridge technique (Section 20.4.2):
   - Why continuous monitoring is needed
   - How to simulate maximum/minimum between jump times
   - Computational cost vs European options

### Exercise 20.19: Fourier Method Comparison (FFT vs COS)
Compare Carr-Madan FFT and COS method (Section 20.4.3).

**(a)** **FFT Setup**:
   - N = 2^12, α = 1.5, Δu = 0.025
   - Price 100 strikes simultaneously
   - Discuss expected scaling and what convergence checks you would run

**(b)** **COS Setup**:
   - Truncation domain: [a, b] = [log(S₀/K) - 10, log(S₀/K) + 10]
   - N = 128 cosine terms
   - Price 1 strike at a time
   - Discuss expected scaling and what truncation/N checks you would run

**(c)** Performance comparison table:

| Method | Single Strike | 100 Strikes | Damping Issue? |
|---|---|---|---|
| FFT | Good | Very good | Yes (α choice) |
| COS | Very good | Less convenient | No |

**(d)** The chapter (§20.4.3) frames the methods as "COS = single strike, FFT = many strikes". Critique this guidance for **calibration** specifically: at each optimizer step you typically reprice every observed strike under the trial parameters, so calibration is itself a many-strike problem. When does COS still beat FFT inside a calibration loop, and when does FFT win? Consider grid reuse, damping selection, and Greeks computation.

**(e)** What happens if α = 10 in FFT (violating α < η₁ - 1)? Explain why the integrals no longer converge.

---

### **Tier 6: Comprehensive Application (Exercise 20)**

### Exercise 20.20: Integrative Concept Playbook — Managing Equity Jump Risk
Synthesize the key ideas from this chapter into a coherent, non-computational playbook that a trading desk could use to manage equity jump risk. Focus on reasoning, structure, and communication. No pricing or coding is required.

**(a) Concept map (1 page)**
Create a diagram that links the main building blocks:
   - Empirical smile and tails (Section 20.1.1) → Kou parameters
   - Characteristic function & FFT (Section 20.1.3) → fast smile construction
   - Incomplete markets and jump Greeks (Section 20.2)
   - Numerical methods landscape (Section 20.4)
Add brief captions (≤15 words each) explaining each arrow.

**(b) Model-choice memo (≤500 words)**
Choose between Kou, VG, and NIG for a specified desk (market making, risk, or exotics). Justify using:
   - Fit/stability (in-sample vs out-of-sample)
   - Interpretability and governance
   - Computational footprint and operational simplicity

**(c) Event hedge blueprint (single-stock event)**
Outline a qualitative hedge plan based on Section 20.2.2:
   - Objective (hedge systematic vs keep idiosyncratic)
   - Instruments (single-name vs index options) and timing (enter/exit)
   - 3 residual risks you accept and why

**(d) Method selection checklist**
For each payoff, select FFT, PIDE, or MC and justify with one sentence using Section 20.4:
   - European vanilla, American put, down-and-out barrier, Asian
Include target latency/accuracy appropriate to the payoff and desk constraints.

**(e) Calibration governance plan**
Write a bullet plan covering:
   - Regularization/priors (and why they’re needed)
   - Out-of-sample validation and parameter sanity ranges (λ, p, η₁, η₂, σ)
   - Alert thresholds and when to freeze parameters

**(f) Stress scenarios (qualitative)**
Propose three stresses (e.g., λ↑, p↓, η₂↓, σ↑) and predict directionally how the smile and hedging difficulty change (level, skew, wings, liquidity). No numbers.

**(g) Cross-method parity plan**
Describe how you would check that FFT, PIDE, and MC agree to within 1e−3 on vanillas. Specify the test set and acceptance criteria.

**(h) Communication artifacts**
Write two short paragraphs:
   - For a non-quant stakeholder: why short-dated options are expensive (Section 20.1.1)
   - For traders: why perfect hedging is impossible with jumps (Section 20.2.1)

**(i) Model risk note**
List the three most material model risks (e.g., mis-specified tails, parameter instability, numerical error) and one mitigation each.

References: Section 20.1–20.4 of this chapter.

---

## Solutions

- [Solutions Part A](../solutions/ch20_solutions_a.md)
- [Solutions Part B](../solutions/ch20_solutions_b.md)

---

**Next**: [Chapter 21: Stochastic Volatility Models →](ch21_stochastic_volatility_models.md)  
**Previous**: [← Chapter 19: Poisson Processes & Jump-Diffusion for Risk](ch19_poisson_processes_jump_diffusion_risk.md)  
**Solutions**: [📚 Part A →](../solutions/ch20_solutions_a.md) | [Part B →](../solutions/ch20_solutions_b.md)
