# Chapter 18: Greeks Computation, Transform Methods & Calibration

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 17](ch17_finite_difference_methods_advanced_monte_carlo.md) | [Ch 19 →](ch19_poisson_processes_jump_diffusion_risk.md) | [💡 Solutions](../solutions/ch18_solutions_a.md)

**⏱️ Reading Time**: 4-6 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐⭐☆☆ (transform methods require some conceptual leaps)
- Mathematical: ⭐⭐⭐⭐☆ (Fourier transforms, complex analysis, characteristic functions)
- Implementation: ⭐⭐⭐⭐☆ (FFT algorithms, pathwise derivatives, calibration routines)
- Production: ⭐⭐⭐⭐☆ (calibration can be numerically unstable without proper regularization)

**🎯 Career Relevance**: 
- **Quant Researcher**: Essential - Advanced valuation techniques and model calibration
- **Quant Trader**: Important - Fast Greeks computation for real-time hedging
- **Quant Developer**: Essential - Implementing FFT-based pricers and calibration engines
- **Model Risk**: Important - Validating Greeks methods and calibration procedures

**Prerequisites**: 
- Ch 12: Greeks (baseline Greeks understanding)
- Ch 17: Numerical Methods (Monte Carlo, finite differences)

**After this chapter, you can claim on your CV**:
- "Implemented Carr-Madan FFT method for fast European option pricing and Greeks computation across strikes"
- "Developed model calibration algorithms using least-squares optimization with Tikhonov regularization"

---

## Table of Contents

- [Fast Path (10 minutes)](#fast-path-10-minutes)
- [Prerequisites](#prerequisites)
- [Section 18.1: Greeks Computation via Simulation (8-10 pages)](#section-18-1-greeks-computation-via-simulation-8-10-pages)
  - [18.1.1: Finite Difference Bumping (2 pages)](#section-18-1-1-finite-difference-bumping-2-pages)
  - [18.1.2: Pathwise Derivative Method (3 pages)](#section-18-1-2-pathwise-derivative-method-3-pages)
  - [18.1.3: Likelihood Ratio Method (3 pages)](#section-18-1-3-likelihood-ratio-method-3-pages)
  - [18.1.4: Adjoint and Tangent Methods (Brief) (2 pages)](#section-18-1-4-adjoint-and-tangent-methods-brief-2-pages)
  - [18.1.5: Greeks from PDE Grids (2 pages)](#section-18-1-5-greeks-from-pde-grids-2-pages)
- [Section 18.2: Transform Methods: FFT for Option Pricing (6-8 pages)](#section-18-2-transform-methods-fft-for-option-pricing-6-8-pages)
  - [18.2.1: Fourier Transform Basics (2 pages)](#section-18-2-1-fourier-transform-basics-2-pages)
  - [18.2.2: Carr-Madan FFT Method (4 pages)](#section-18-2-2-carr-madan-fft-method-4-pages)
  - [18.2.3: COS Method (Brief) (1 page)](#section-18-2-3-cos-method-brief-1-page)
  - [18.2.4: Connection to Chapter 19 (Jumps) (1 page)](#section-18-2-4-connection-to-chapter-19-jumps-1-page)
- [Section 18.3: Calibration and Implied Volatility (4-6 pages)](#section-18-3-calibration-and-implied-volatility-4-6-pages)
  - [18.3.1: Implied Volatility Inversion (3 pages)](#section-18-3-1-implied-volatility-inversion-3-pages)
  - [18.3.2: Model Calibration to Market Data (2 pages)](#section-18-3-2-model-calibration-to-market-data-2-pages)
  - [18.3.3: Practical Tips (1 page)](#section-18-3-3-practical-tips-1-page)
- [Section 18.4: Method Comparison and Validation (3-4 pages)](#section-18-4-method-comparison-and-validation-3-4-pages)
  - [18.4.1: Cross-Method Validation Framework](#section-18-4-1-cross-method-validation-framework)
  - [18.4.2: Convergence Analysis](#section-18-4-2-convergence-analysis)
  - [18.4.3: Sanity Checks (Built-In Validators)](#section-18-4-3-sanity-checks-built-in-validators)
- [Section 18.5: Summary and Decision Framework (2 pages)](#section-18-5-summary-and-decision-framework-2-pages)
  - [Method Selection Guide](#method-selection-guide)
  - [Performance Comparison (Rough Guidelines)](#performance-comparison-rough-guidelines)
- [Summary](#summary)
- [Quick Reference Card](#quick-reference-card-chapter-18-greeks-transform-methods-calibration)
- [References](#references)
- [Exercises](#exercises)
- [Solutions](#solutions)
- [Additional Reference Books for Implementation](#additional-reference-books-for-implementation)

---

## Fast Path (10 minutes)

- **Greeks (simulation)**:  
  - **Bump-and-revalue**: universal but noisy; use **common random numbers** and sensible bump sizes.  
  - **Pathwise**: best variance for smooth payoffs; breaks on discontinuities.  
  - **Likelihood ratio**: handles digitals/barriers and is often the go-to for **vega**; can have higher variance.  
  - **Adjoints/AAD**: the scaling solution for portfolio Greeks (many risk factors, many trades).
- **Second-order Greeks are fragile**: gamma (and friends) amplify noise; prefer PDE-grid second differences or “finite diff of a low-noise delta”.
- **FFT/COS pricing**: when the model has a characteristic function (affine/jump models), transforms price a whole strike surface fast; numerical stability depends on damping/truncation/grid choices.
- **Implied vol inversion**: Newton-Raphson is fast but needs reliable vega and guardrails; keep a bracketed fallback (e.g., Brent) when vega is small.
- **Calibration**: choose an objective (prices vs vols), add weights (vega/spreads), regularize, constrain parameters, and always validate out-of-sample stability.
- **Validation habit**: cross-check methods (analytic vs MC vs PDE/FFT), enforce arbitrage sanity checks (monotonicity/convexity/parity), and track convergence.

---


## Prerequisites

- **Chapter 12**: Analytical Greeks and hedging strategies
- **Chapter 16**: Basic Monte Carlo and minimal variance reduction
- **Chapter 17**: Finite difference methods and advanced Monte Carlo

---

**Concept Map: Greeks Computation Methods**

This map compares three main approaches to computing option sensitivities (Greeks): finite differences, pathwise derivatives, and likelihood ratio.

```
                    OPTION GREEKS COMPUTATION
              (Need sensitivities: ∂V/∂S, ∂V/∂σ, ∂V/∂r...)
                              |
                              |
      ┌───────────────────────┼───────────────────────┐
      |                       |                       |
      ↓                       ↓                       ↓
  METHOD 1:               METHOD 2:               METHOD 3:
  FINITE DIFFERENCE      PATHWISE                LIKELIHOOD RATIO
  (Bumping)              DERIVATIVES             (Score Method)
      |                       |                       |
      ↓                       ↓                       ↓
  Δ ≈ [V(S+h) - V(S-h)]  Δ = e^{-rT}·𝔼[g'(S_T)·  Δ = e^{-rT}·𝔼[g(S_T)·
        / (2h)                ∂S_T/∂S₀]                ∂(log p)/∂S₀]
                                |                       |
      |                 (Differentiate            (Reweight paths)
      |                  path directly)                 |
      ↓                       ↓                       ↓
  ══════════════════  ══════════════════  ══════════════════
  PROS:               PROS:               PROS:
  ══════════════════  ══════════════════  ══════════════════
  - Simple            - Low variance      - Works for
  - General (any      - Unbiased            discontinuous
    pricer)           - Efficient           payoffs
  - Easy to debug                         - Handles non-
                                            differentiable
                                            paths
      |                       |                       |
  ══════════════════  ══════════════════  ══════════════════
  CONS:               CONS:               CONS:
  ══════════════════  ══════════════════  ══════════════════
  - High variance     - Fails for         - High variance
  - Expensive           discontinuous     - Complex to
    (2-3 pricings)      payoffs             implement
  - Discretization    - Requires smooth   - Need score
    error (h choice)    functions           function
      |                       |                       |
      └───────────────────────┼───────────────────────┘
                              |
                              ↓
              ══════════════════════════════════════════
                    DECISION TREE: WHICH METHOD?
              ══════════════════════════════════════════
                              |
                  Payoff is SMOOTH (no discontinuities)?
                              |
              ┌───────────────┴───────────────┐
              |                               |
            YES                              NO
              |                               |
              ↓                               ↓
    Use PATHWISE DERIVATIVES          Payoff has BARRIERS/DIGITALS?
    (Best variance, efficient)                |
              |                   ┌───────────┴───────────┐
              ↓                   |                       |
    Examples:                   YES                      NO
    - European vanilla          |                        |
    - Asian (arithmetic avg)    ↓                        ↓
    - Forward-starting    Use LIKELIHOOD RATIO      Use FINITE DIFF
                          (Handles discontinuities) (Fallback, general)
                                |                        |
                                ↓                        ↓
                          Examples:              Examples:
                          - Barrier options      - Complex exotics
                          - Digital options      - Black-box pricer
                          - Binary payoffs       - Quick prototyping
```

**Detailed Comparison Table**:

```
═══════════════════════════════════════════════════════════════════
METHOD          FORMULA              VARIANCE    WHEN TO USE
═══════════════════════════════════════════════════════════════════
Finite          Δ ≈ [V(S+h)-V(S)]/h  HIGH        - Black-box pricer
Difference                                       - Quick & dirty
(One-Sided)                                      - Validation
───────────────────────────────────────────────────────────────────
Finite          Δ ≈ [V(S+h)-V(S-h)]  HIGH        - More accurate
Difference           /(2h)                       - Still simple
(Centered)                                       - O(h²) error
───────────────────────────────────────────────────────────────────
Pathwise        Δ = 𝔼[∂Payoff/∂S]    LOW ✓✓      - Smooth payoffs
Derivatives                                      - Production Greeks
                                                 - Best variance
───────────────────────────────────────────────────────────────────
Likelihood      Δ = 𝔼[Payoff·         MEDIUM      - Barriers
Ratio                (∂logf/∂S)]                 - Digitals
(Score)                                          - Discontinuous
═══════════════════════════════════════════════════════════════════
```

**Key Insights**:

1. **Finite Differences (The Fallback)**:
   ```python
   # Simplest but expensive
   delta = (price(S + h) - price(S - h)) / (2*h)
   
   Problems:
   - Need to price option 2-3 times (expensive)
   - Variance doubles (two MC estimates)
   - h choice tricky: too large → bias, too small → roundoff
   ```

2. **Pathwise Derivatives (The Winner for Smooth Payoffs)**:
   ```python
   # For European call: Payoff = max(S_T - K, 0)
   # ∂Payoff/∂S₀ = 1{S_T > K} · (∂S_T/∂S₀)
   #              = 1{S_T > K} · (S_T/S₀)  [for GBM]

   delta = exp(-r*T) * mean([indicator(S_T[i] > K) * (S_T[i]/S_0)
                             for i in paths])

   Advantages:
   - Single simulation (reuse paths)
   - Low variance (no cancellation)
   - Unbiased estimate
   ```

3. **Likelihood Ratio (The Specialist)**:
   ```python
   # For any payoff:
   # Δ = e^(-rT) · 𝔼[Payoff · score]
   # For GBM (lognormal) with Z ~ N(0,1):
   # score = Z / (S0 · σ · √T)
   # (equivalently: score = [ln(S_T/S0) - (r-½σ²)T] / (S0 · σ² · T))

   delta = exp(-r*T) * mean([payoff[i] * score[i] for i in paths])
   
   Advantages:
   - Works for barriers, digitals
   - Don't need to differentiate payoff
   
   Disadvantages:
   - Higher variance than pathwise
   - Score function can be complex
   ```

4. **Production Best Practices**:
   - **Default**: Use pathwise for vanilla/smooth exotics
   - **Barriers/Digitals**: Use likelihood ratio
   - **Validation**: Cross-check with finite differences (small sample)
   - **Vega**: Usually needs likelihood ratio (σ not in payoff directly)
   - **Gamma**: Pathwise twice, or finite diff of delta

5. **Variance Comparison** (European call example):
   ```
   Method               Std Error (N=10,000 paths)
   ────────────────────────────────────────────────
   Finite Diff          ±0.08  (HIGH - need 2 simulations)
   Pathwise             ±0.02  (LOW - winner! ✓✓✓)
   Likelihood Ratio     ±0.05  (MEDIUM)
   ```

6. **Transform Methods Alternative** (Ch 18.2):
   - For models with characteristic functions (Heston, Lévy)
   - Greeks via FFT: ∂V/∂θ from ∂φ/∂θ
   - Semi-analytical, very fast (~10ms)
   - Covered later in chapter

**Interview Angles**:
- "How do you compute Greeks in Monte Carlo?" → Pathwise for smooth, likelihood ratio for barriers
- "What's wrong with finite differences?" → High variance, expensive (2-3 pricings)
- "When does pathwise fail?" → Discontinuous payoffs (barriers, digitals)

---

## Section 18.1: Greeks Computation via Simulation (8-10 pages)

<a id="section-18-1-greeks-advanced"></a>

**Primary Sources**:
- Glasserman Ch 7 (Estimating sensitivities)
- Seydel Ch 3.7 (Adjoints), Ch 1.4.6 (Binomial Greeks)

<a id="section-18-3-second-order-greeks"></a>

### 18.1.1: Finite Difference Bumping (2 pages)

**The Problem**: You've priced your option, but now you need to know how sensitive it is to changes in the underlying stock price, volatility, or other parameters. These sensitivities (Greeks) are crucial for risk management and hedging.

**The Intuition**: The simplest approach is to "bump" a parameter slightly, reprice the option, and see how much the price changes. This is like measuring the slope of a function by looking at nearby points.

**Why This Matters**: Greeks tell you how much money you'll lose if the market moves against you. Delta tells you how much to hedge with the underlying, gamma tells you how much your hedge needs to change, and vega tells you about volatility risk.

**Finite Difference Bumping** :

**Definition**: A numerical approximation of derivatives using finite differences. For a function $V(\theta)$, we approximate its derivative with respect to parameter $\theta$ by:

$$\frac{\partial V}{\partial \theta} \approx \frac{V(\theta + h) - V(\theta - h)}{2h}$$

This is called a **centered difference** (second-order accurate).

**Standard Greeks Formulas**:
- **Delta**: $\Delta \approx \frac{V(S_0 + h) - V(S_0 - h)}{2h}$ (how much does price change with stock price?)
- **Gamma**: $\Gamma \approx \frac{V(S_0 + h) - 2V(S_0) + V(S_0 - h)}{h^2}$ (how much does delta change?)
- **Vega**: $\nu \approx \frac{V(\sigma + h) - V(\sigma - h)}{2h}$ (how much does price change with volatility?)

**💡 Key Insight**: We're using the calculus definition of the derivative: $f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x-h)}{2h}$, but with finite (small) $h$.

---

> **💡 Interview Spotlight — Compute Greeks (Delta, Gamma, Vega) via finite difference bumping**
>
> **🎯 60-Second Answer**: **Greeks** measure option price sensitivity to parameters. **Delta** Δ=∂V/∂S (hedge ratio), **Gamma** Γ=∂²V/∂S² (delta convexity), **Vega** ν=∂V/∂σ (vol sensitivity). **Finite difference bumping**: Perturb parameter by h, reprice, compute difference. **Delta**: Δ≈[V(S+h)-V(S-h)]/(2h) (centered difference, O(h²) bias). **Gamma**: Γ≈[V(S+h)-2V(S)+V(S-h)]/h². **Key**: Use **Common Random Numbers (CRN)**—reuse the same underlying random draws for V(S+h) and V(S-h) so the estimators are positively correlated and the difference has much lower noise. **Choosing h**: Too large → truncation error; too small → cancellation error (and in MC, division by h amplifies noise); start with h≈0.01·S for Delta and check stability. **Production**: Treat Monte Carlo Greeks as random variables: monitor their standard errors and reject estimates that are too noisy to hedge.
>
> **📝 Whiteboard Derivation** (4 steps for Delta):
> 1. **Definition**: Δ=∂V/∂S ≈ [V(S+h)-V(S-h)]/(2h) (centered difference for second-order accuracy)
> 2. **Example**: S=K=100, r=5%, σ=20%, T=1 → V(100)=USD 10.45, V(101)=USD 11.10, V(99)=USD 9.83; Δ≈(11.10-9.83)/(2×1)=**0.635** (≈64 shares to hedge), matching BS Δ=Φ(0.35)=0.6368
> 3. **Common Random Numbers**: Use SAME random seed Z for both V(S+h) and V(S-h); paths correlated → Var(Δ)≈0 as correlation→1
> 4. **Error tradeoff**: Centered differences have bias O(h²); Monte Carlo noise in (V(S+h)-V(S-h))/(2h) scales like O(1/(h√N)). In practice, scan a few h values and pick a stable plateau (with CRN on). ✓
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Why use centered difference (V(S+h)-V(S-h))/(2h) instead of forward (V(S+h)-V(S))/h?  
>   **A**: Centered has O(h²) bias, forward has O(h) bias; for small h, centered typically has much lower truncation error.
> - **Q**: What's Common Random Numbers (CRN) intuitively?  
>   **A**: Reuse the same underlying randomness for the two bumped prices; the two estimates move together, so their difference cancels noise instead of amplifying it.
> - **Q**: How do you choose h in practice?  
>   **A**: Delta: h≈0.01·S₀ (USD 1 bump for a USD 100 stock); Vega: h≈0.001 (0.1% vol bump); Gamma: smaller h needed (second derivative, h²-sensitive); test: Δ(h=0.01) vs Δ(h=0.005), should agree to 1%
>
> **✓ Sanity Checks** (Do This at the Board):
> - **Delta range**: For calls 0≤Δ≤1 (ATM≈0.5, ITM→1, OTM→0); for puts -1≤Δ≤0; if |Δ|>1, error
> - **Gamma symmetry**: Γ(call)=Γ(put) for same K,T (put-call symmetry); Γ>0 always (convexity); Γ peaks at ATM
> - **Vega**: ν>0 always (higher vol → higher option value); peaks at ATM; ν=S·√T·ϕ(d₁) (Black-Scholes); check against analytic
> - **CRN test**: Compute Δ with/without CRN; std(Δ_CRN) should drop materially; if not, the bumped runs are not actually sharing randomness
>
> **⚠️ Production Gotcha**: **Forgetting CRN makes Monte Carlo Greeks unusably noisy**. If you compute V(S+h) and V(S-h) with independent randomness, the noise in each price does not cancel and the finite-difference ratio amplifies it (division by 2h). Symptoms: rerunning the same job gives materially different deltas, and the reported standard error of Δ is a large fraction of |Δ|. **Fix**: (1) Reuse the same random draws (or Brownian increments) for the bumped prices, (2) report standard errors for Greeks (not just prices), and (3) sanity-check correlation between the bumped price estimators—if it is near zero, CRN is not working.

---

**Choosing $h$ - The Goldilocks Problem**:
- **Too large**: Truncation error - we're not close enough to the true derivative
- **Too small**: Cancellation error - floating point precision limits kick in
- **Just right (deterministic pricing)**: For smooth functions, roundoff-vs-truncation heuristics often suggest $h \approx \sqrt{\epsilon}\\, S_0$ (machine precision $\epsilon\approx 10^{-16}$).
- **Just right (Monte Carlo pricing)**: The choice also trades off discretization bias vs MC noise amplified by division by h; scan a few h values and choose a stable region.
- **Rule of thumb (starting point)**: $h = 0.01\times S_0$ for delta, $h = 0.01\times \sigma$ for vega

**Common Random Numbers (CRN)** :

**Definition**: A variance reduction technique for sensitivity analysis where the same random number sequence is used across different parameter values. This induces positive correlation between estimators, causing random errors to cancel when computing differences.

**The Problem**: If you use independent random numbers for $V(S_0+h)$ and $V(S_0-h)$, the noise in each estimate is uncorrelated. Let $Y_i^{+}$ and $Y_i^{-}$ denote the discounted payoffs (or pathwise price contributions) used to estimate these two prices on path $i$:

$$
\widehat{\Delta}
= \frac{1}{N}\sum_{i=1}^N \frac{Y_i^{+} - Y_i^{-}}{2h},
\qquad
\mathrm{Var}(\widehat{\Delta})
= \frac{\mathrm{Var}(Y^{+}) + \mathrm{Var}(Y^{-})}{4h^2 N}.
$$

**The Solution**: Use the same random numbers for both prices, creating correlation:

$$
\mathrm{Var}\big(\widehat{\Delta}_{\mathrm{CRN}}\big)
= \frac{\mathrm{Var}(Y^{+}) + \mathrm{Var}(Y^{-}) - 2 \mathrm{Cov}(Y^{+},Y^{-})}{4h^2 N}.
$$

When the covariance is strongly positive, the variance of the difference can drop dramatically.

**💡 Key Insight**: The noise cancels out! If one path is unusually high under both scenarios, the difference remains stable.

**🎯 Practical note**: CRN does not change the formal Monte Carlo rate, but it often reduces the variance constant for finite-difference Greeks so you hit a target error bar with fewer paths.

**Pros**: 
- Simple to implement
- Works for any payoff function
- Model-agnostic (works with any underlying process)

**Cons**: 
- Requires 2-3 Monte Carlo runs per Greek (expensive for many Greeks)
- Still has some numerical error from finite differences

**Worked Example**: Let's compute delta and gamma for a European call on AAPL with $S_0 = 150$, $K = 150$, $r = 3\\%$, $\sigma = 25\\%$, $T = 0.5$ years.

**Step 1**: Price the option at $S_0 = 150$ using Monte Carlo
**Step 2**: Price at $S_0 = 150.01$ using the SAME random numbers
**Step 3**: Price at $S_0 = 149.99$ using the SAME random numbers
**Step 4**: Compute delta and gamma using the formulas above

**Code**: Here's how to implement finite difference Greeks with common random numbers:

```python
import numpy as np

def finite_difference_greeks(S0, K, r, sigma, T, N, h_S_rel=0.01, h_sigma_rel=0.01):
    """Compute Greeks using finite differences with common random numbers.
    h_S_rel and h_sigma_rel are relative bump sizes (e.g., 0.01 = 1%).
    """

    # Generate common random numbers (CRN)
    np.random.seed(42)
    Z = np.random.normal(0, 1, N)

    # Absolute bumps
    h_S = h_S_rel * S0
    h_sigma = h_sigma_rel * sigma

    # Base price
    ST = S0 * np.exp((r - 0.5 * sigma**2) * T + sigma * np.sqrt(T) * Z)
    V0 = np.exp(-r * T) * np.mean(np.maximum(ST - K, 0))

    # Delta/Gamma with same Z
    ST_up = (S0 + h_S) * np.exp((r - 0.5 * sigma**2) * T + sigma * np.sqrt(T) * Z)
    V_up = np.exp(-r * T) * np.mean(np.maximum(ST_up - K, 0))

    ST_down = (S0 - h_S) * np.exp((r - 0.5 * sigma**2) * T + sigma * np.sqrt(T) * Z)
    V_down = np.exp(-r * T) * np.mean(np.maximum(ST_down - K, 0))

    delta = (V_up - V_down) / (2 * h_S)
    gamma = (V_up - 2 * V0 + V_down) / (h_S ** 2)

    # Vega with same Z
    ST_vega_up = S0 * np.exp((r - 0.5 * (sigma + h_sigma) ** 2) * T + (sigma + h_sigma) * np.sqrt(T) * Z)
    V_vega_up = np.exp(-r * T) * np.mean(np.maximum(ST_vega_up - K, 0))

    ST_vega_down = S0 * np.exp((r - 0.5 * (sigma - h_sigma) ** 2) * T + (sigma - h_sigma) * np.sqrt(T) * Z)
    V_vega_down = np.exp(-r * T) * np.mean(np.maximum(ST_vega_down - K, 0))

    vega = (V_vega_up - V_vega_down) / (2 * h_sigma)

    return V0, delta, gamma, vega

# Example usage
S0, K, r, sigma, T = 150, 150, 0.03, 0.25, 0.5
V0, delta, gamma, vega = finite_difference_greeks(S0, K, r, sigma, T, 100000)

print(f"Option Price: {V0:.4f}")
print(f"Delta: {delta:.4f}")
print(f"Gamma: {gamma:.6f}")
print(f"Vega: {vega:.4f}")
```

**⚠️ Common Pitfall**: Always use the same random numbers (common random numbers) for all the prices you're comparing. Different random numbers will make your Greeks estimates very noisy!

**🧪 Experiment**: Try this to see the power of common random numbers: Compute delta using finite differences with different random seeds for each price, then compute it again with the same random seed. You'll see that the second approach gives much more accurate results!

**🎯 Real-World Insight**: In practice, when computing Greeks for a large portfolio, you might need to compute delta for 1000 different options. Using common random numbers can reduce the computation time from hours to minutes while improving accuracy. This is why it's a standard technique in quantitative finance.

### 18.1.2: Pathwise Derivative Method (3 pages)

**Sources**: Glasserman Ch 7.2 (Pathwise derivatives)

**The Problem**: Finite difference bumping requires multiple Monte Carlo runs (expensive!). For a portfolio with 1000 options, computing all deltas via bumping would require 2000+ simulations. Can we do better?

**The Intuition**: Instead of bumping the parameter and rerunning the simulation, what if we could track how sensitive each individual path is to the parameter? It's like asking: "If I had started with $S_0 = 101$ instead of $S_0 = 100$, how would this particular path change?" If we can answer that for each path, we can average to get delta!

**Why This Matters**: Pathwise derivatives can compute Greeks in a **single simulation** - same cost as pricing! For complex portfolios, this means 100x speedup compared to finite difference bumping.

**Pathwise Derivative Method** :

**Definition**: A technique for computing sensitivities by differentiating individual Monte Carlo paths with respect to the parameter of interest, then averaging the derivatives. Under regularity conditions, we can interchange differentiation and expectation:

$$\frac{\partial}{\partial \theta} \mathbb{E}[f(X)] = \mathbb{E}\left[\frac{\partial}{\partial \theta} f(X)\right]$$

**The Idea**: Differentiate the path with respect to parameter, then average.

**Mathematical Framework**: To compute delta $\Delta = \frac{\partial V}{\partial S_0}$ where $V = \mathbb{E}[e^{-rT} f(S_T)]$:

1. **Move derivative inside**: $\Delta = \mathbb{E}\left[\frac{\partial}{\partial S_0} e^{-rT} f(S_T)\right]$
2. **Apply chain rule**: $\Delta = \mathbb{E}\left[e^{-rT} f'(S_T) \frac{\partial S_T}{\partial S_0}\right]$
3. **Estimate via Monte Carlo**: $\hat{\Delta} = \frac{1}{N}\sum_{i=1}^N e^{-rT} f'(S_T^{(i)}) \frac{\partial S_T^{(i)}}{\partial S_0}$

**Requirements**:
- Payoff $f$ must be differentiable (or piecewise differentiable)
- Path derivative $\frac{\partial S_T}{\partial S_0}$ must be computable
- Dominated convergence conditions must hold for interchange

**💡 Key Insight**: We can interchange $\frac{\partial}{\partial S_0}$ and $\mathbb{E}[\cdot]$ IF the payoff is sufficiently smooth. This is the pathwise method's power - and its limitation!

---

> **💡 Interview Spotlight — Compute Delta using pathwise derivatives instead of finite difference**
>
> **🎯 60-Second Answer**: **Pathwise method** computes Greeks by differentiating individual MC paths, then averaging: Δ=𝔼[e^(-rT)·f'(S_T)·∂S_T/∂S₀]. **Key**: Interchange ∂/∂S₀ and 𝔼 (valid if f smooth). **Advantages**: (1) **Single simulation** (same paths for price + Greeks), (2) **Low variance** (exploits path smoothness), (3) **Fast** (no multiple MC runs). **For European call**: ∂S_T/∂S₀=S_T/S₀ (easy!); f'(S_T)=𝟙{S_T>K} (indicator); Δ=e^(-rT)·avg(𝟙·S_T/S₀). **Limitations**: Breaks for discontinuous payoffs (digitals, barriers) where f' undefined. **Solution**: Smooth discontinuities or use likelihood ratio method instead.
>
> **📝 Whiteboard Derivation** (4 steps for call Delta):
> 1. **Start**: Δ=∂V/∂S₀ where V=𝔼[e^(-rT)max(S_T-K,0)]; move ∂/∂S₀ inside 𝔼 (interchange, valid if f smooth)
> 2. **Chain rule**: Δ=𝔼[e^(-rT)·f'(S_T)·∂S_T/∂S₀]; for call f'=𝟙{S_T>K}, for GBM ∂S_T/∂S₀=S_T/S₀
> 3. **Substitute**: Δ=𝔼[e^(-rT)·𝟙{S_T>K}·(S_T/S₀)] = (1/N)Σe^(-rT)·𝟙ᵢ·(S_T^i/S₀) over N paths
> 4. **Example**: S₀=100, K=100; simulate 10K paths; for each ITM path (S_T>100), contribute e^(-rT)·S_T/100; average → Δ≈0.57 ✓
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Why does pathwise have lower variance than finite difference?  
>   **A**: Exploits path-by-path correlation; f'(S_T)·∂S_T/∂S₀ smooth in S₀ → low variance; finite difference uses difference of two noisy estimates → variance adds
> - **Q**: What breaks for digital options?  
>   **A**: f(S)=𝟙{S>K} has f'(S)=δ(S-K) (Dirac delta) → undefined at K; pathwise gives 0 contribution everywhere except exactly at K (measure zero) → biased/noisy
> - **Q**: How do you fix discontinuities?  
>   **A**: Smooth payoff: replace 𝟙{S>K} with Φ((S-K)/ε) (Gaussian smoothing) or 1/(1+e^(-(S-K)/ε)) (logistic); as ε→0 recovers original; or use likelihood ratio method (handles discontinuities)
>
> **✓ Sanity Checks** (Do This at the Board):
> - **ATM call**: Δ_pathwise ≈ 0.5-0.6 (depends on T,σ); compare to Black-Scholes Φ(d₁); should agree to MC error (~1%)
> - **Path sensitivity**: ∂S_T/∂S₀=S_T/S₀ for GBM; verify: bump S₀ by 1%, S_T should increase by 1% on average (linear in S₀)
> - **Variance**: for smooth payoffs, pathwise often has much lower variance than finite-difference bumping (which subtracts two noisy estimates and divides by h)
> - **Gamma via pathwise**: Γ=∂Δ/∂S₀ requires second derivatives → more complex; often better to use finite difference on Δ_pathwise
>
> **⚠️ Production Gotcha**: **Pathwise can silently fail for discontinuous payoffs** (digitals, barriers, lookbacks). If the payoff depends on an indicator event (hit/no-hit) the pathwise derivative is not well-defined in the usual sense, and a naive implementation can be biased or degenerate. **Fix**: (1) Route discontinuous payoffs to LRM or finite-difference bumping with CRN, (2) consider smoothing/conditional Monte Carlo if appropriate, and (3) validate by comparing two methods on a toy case; if they disagree materially, investigate the payoff smoothness and discretization.

---

**Step-by-Step for European Call**:

**Step 1: Find the path sensitivity** $\frac{\partial S_T}{\partial S_0}$

For GBM: $S_T = S_0 \exp\left((r - \frac{1}{2}\sigma^2)T + \sigma\sqrt{T}Z\right)$

Taking the derivative:

$$\frac{\partial S_T}{\partial S_0} = \exp\left((r - \frac{1}{2}\sigma^2)T + \sigma\sqrt{T}Z\right) = \frac{S_T}{S_0}$$

**Amazing!** The sensitivity is just the ratio of final to initial price - super easy to compute!

**Step 2: Find the payoff derivative**

For call option: $f(S_T) = \max(S_T - K, 0)$

The derivative is 1 when $S_T \gt K$, 0 when $S_T \lt K$, and undefined exactly at $S_T = K$.

So $f'(S_T) = I(S_T \gt K)$ (indicator function).

**Step 3: Combine them**

$$\Delta = \mathbb{E}\left[e^{-rT} I(S_T \gt K) \frac{S_T}{S_0}\right]$$

**Estimator**:

$$\hat{\Delta} = \frac{1}{N} \sum_{i=1}^{N} e^{-rT} I(S_T^{(i)} \gt K) \frac{S_T^{(i)}}{S_0}$$

**Implementation**: Here's the complete code:

```python
import numpy as np

def pathwise_delta_european_call(S0, K, r, sigma, T, N):
    """Compute delta using pathwise derivative method"""
    # Generate paths (just terminal values for European)
    Z = np.random.normal(0, 1, N)
    ST = S0 * np.exp((r - 0.5*sigma**2)*T + sigma*np.sqrt(T)*Z)
    
    # Payoff derivative: indicator that we're in the money
    in_the_money = (ST > K).astype(float)
    
    # Path sensitivity: dST/dS0 = ST/S0
    path_sensitivity = ST / S0
    
    # Pathwise delta
    delta = np.exp(-r*T) * np.mean(in_the_money * path_sensitivity)
    
    return delta

# Example: AAPL call
S0, K, r, sigma, T = 150, 150, 0.03, 0.25, 0.5
delta_pw = pathwise_delta_european_call(S0, K, r, sigma, T, 100000)
print(f"Pathwise Delta: {delta_pw:.4f}")
# Compare with analytical: 0.5686
```

**Advantages of Pathwise Method**:
1. ✅ **Single simulation**: Same paths used for pricing and Greeks
2. ✅ **Low variance**: Exploits smoothness of path dependence
3. ✅ **Fast**: No need for multiple MC runs
4. ✅ **Accurate**: Often more accurate than finite differences

**Limitations**:
1. ❌ **Discontinuous payoffs**: $f'$ undefined at strike (digital options)
2. ❌ **Barriers**: Discontinuous at barrier level
3. ❌ **Requires analytical sensitivity**: Need $\frac{\partial S_T}{\partial S_0}$ in closed form

**Pathwise for Asian Options** (Path-Dependent Example):

For arithmetic Asian call: $f = \max\left(\frac{1}{n}\sum_{i=1}^{n} S_{t_i} - K, 0\right)$

**Path sensitivity**: Each $S_{t_i}$ depends on $S_0$, so:

$$\frac{\partial S_{t_i}}{\partial S_0} = \frac{S_{t_i}}{S_0}$$

**Payoff derivative**: $f'(\bar{S}) = I(\bar{S} \gt K)$ where $\bar{S}$ is the average

**Combined**:

$$\Delta_A = \mathbb{E}\left[e^{-rT} I(\bar{S} \gt K) \cdot \frac{1}{n}\sum_{i=1}^{n} \frac{S_{t_i}}{S_0}\right]$$

**Smoothing for Discontinuities** :

**The Problem**: For digital options where $f(S_T) = I(S_T \gt K)$, the derivative $f'$ is a Dirac delta - infinite at $K$ and zero elsewhere!

**The Solution**: Replace the hard threshold with a smooth approximation.

**Method 1: Gaussian Smoothing**

$$I(S_T \gt K) \approx \Phi\left(\frac{S_T - K}{\epsilon}\right)$$

where $\Phi$ is the standard normal CDF and $\epsilon$ controls smoothing width.

**Method 2: Logistic Smoothing**

$$I(S_T \gt K) \approx \frac{1}{1 + e^{-(S_T - K)/\epsilon}}$$

**Choosing $\epsilon$**:
- **Too large**: Over-smooth, lose accuracy
- **Too small**: Not smooth enough, high variance
- **Rule of thumb**: $\epsilon \approx 0.01 \times K$ (1% of strike)

**Code Example**:
```python
from scipy.stats import norm

def pathwise_delta_digital_smoothed(S0, K, r, sigma, T, N, epsilon):
    """Pathwise delta for digital call with smoothing"""
    Z = np.random.normal(0, 1, N)
    ST = S0 * np.exp((r - 0.5*sigma**2)*T + sigma*np.sqrt(T)*Z)
    
    # Smooth indicator function
    smooth_indicator = norm.cdf((ST - K) / epsilon)
    
    # Derivative of smooth indicator
    smooth_indicator_deriv = norm.pdf((ST - K) / epsilon) / epsilon
    
    # Path sensitivity
    path_sensitivity = ST / S0
    
    # Pathwise delta
    delta = np.exp(-r*T) * np.mean(smooth_indicator_deriv * path_sensitivity)
    
    return delta
```

**Gamma via Pathwise**:

The naive pathwise gamma comes from differentiating the pathwise delta once more. Applying the chain rule twice gives two terms:

$$\Gamma = \mathbb{E}\left[e^{-rT}\left(f''(S_T)\\,(\partial S_T/\partial S_0)^2 + f'(S_T)\\,\partial^2 S_T/\partial S_0^2\right)\right].$$

**Why both terms misbehave for a European call under GBM**:

1. **Path has no curvature in $S_0$.** Since $S_T = S_0\exp(\cdot)$ is linear in $S_0$ (the exponential factor does not depend on $S_0$),

$$\frac{\partial^2 S_T}{\partial S_0^2} = 0.$$

   Equivalently, starting from $\partial S_T/\partial S_0 = S_T/S_0$, $\frac{\partial}{\partial S_0}(S_T/S_0) = -S_T/S_0^2 + (1/S_0)(S_T/S_0) = 0$. So the **second** term in $\Gamma$ vanishes.

2. **Payoff has no classical second derivative.** For the call $f(x)=\max(x-K,0)$, $f'(x)=\mathbf{1}\{x \gt K\}$ and $f''(x)=\delta(x-K)$ (a Dirac mass at $K$). The remaining term collapses to a point mass — not directly usable as a Monte Carlo estimator.

**What this means**: Pathwise gamma for a European call doesn't work directly — neither term in the formula yields a usable estimator.

**Solution**: Use finite differences on pathwise deltas, smooth the payoff (Section 18.1.2), or use likelihood-ratio / weak-derivative methods.

**When to Use Pathwise**:
- ✅ **European calls/puts**: Delta, vega (not gamma)
- ✅ **Asian options**: Excellent for delta
- ✅ **Lookback options**: Works if payoff is smooth
- ⚠️ **Barriers**: Need smoothing or different method
- ❌ **Digitals**: Need smoothing or use likelihood ratio instead

**Comparison Table**:

| Greek | Option Type | Pathwise | Finite Diff | Winner |
|-------|-------------|----------|-------------|---------|
| Delta | European Call | ✓✓✓ | ✓✓ | Pathwise |
| Gamma | European Call | ✗ | ✓✓ | Finite Diff |
| Delta | Asian | ✓✓✓ | ✓ | Pathwise |
| Delta | Digital | ✗ (needs smoothing) | ✓✓ | Finite Diff |
| Delta | Barrier | ✗ (needs smoothing) | ✓✓ | Finite Diff |

**Worked Example**: Let's compute delta for an Asian call on SPY

**Setup**: $S_0 = 400$, $K = 400$, $r = 4\\%$, $\sigma = 25\\%$, $T = 1$ year, monthly averaging (12 observations)

**Pathwise Method**:
```python
def pathwise_delta_asian(S0, K, r, sigma, T, N, n_steps):
    dt = T / n_steps
    deltas = []
    
    for _ in range(N):
        # Generate path
        S = np.zeros(n_steps + 1)
        S[0] = S0
        for i in range(n_steps):
            Z = np.random.normal()
            S[i+1] = S[i] * np.exp((r - 0.5*sigma**2)*dt + sigma*np.sqrt(dt)*Z)
        
        # Average price
        avg_S = np.mean(S[1:])
        
        # Payoff derivative
        in_the_money = 1.0 if avg_S > K else 0.0
        
        # Path sensitivity: sum of all dS_i/dS0
        path_sens = np.sum(S[1:] / S0) / n_steps
        
        # Contribution to delta
        deltas.append(in_the_money * path_sens)
    
    return np.exp(-r*T) * np.mean(deltas)

# Run it
delta = pathwise_delta_asian(400, 400, 0.04, 0.25, 1.0, 10000, 12)
print(f"Asian Call Delta: {delta:.4f}")
# Sanity check: for an ATM-ish call you should get a delta in (0,1); validate by comparing to finite-difference bumping with CRN.
```

**Compare with Finite Difference**:
- Run pathwise and finite-difference (with CRN) using the same path count, and **report standard errors** for both estimators.
- For smooth payoffs, pathwise often has meaningfully lower variance; for non-smooth payoffs, validate carefully (or route to LRM / smoothing).

---

> **💡 Interview Spotlight — What is the likelihood ratio method and when should you use it?**
>
> **🎯 60-Second Answer**: **Likelihood ratio method** (LRM) computes Greeks by weighting payoffs with a score function (log-density derivative): Δ=𝔼[e^(-rT)·f(S_T)·∂log p/∂S₀]. **Key advantage**: Works for **discontinuous payoffs** (digitals, barriers) where naive pathwise estimators can fail. **How**: ∂𝔼[f]/∂θ = 𝔼[f·∂log p/∂θ] (no need to differentiate f). **Score for GBM**: ∂log p/∂S₀ = Z/(σS₀√T) where Z is the standard normal used to generate $S_T$. **Trade-off**: Often higher variance than pathwise for smooth payoffs, but broadly applicable.
>
> **📝 Whiteboard Derivation** (4 steps): 1. Start: Δ=∂𝔼[e^(-rT)f(S_T)]/∂S₀; 2. Interchange: Δ=𝔼[e^(-rT)f·∂p/∂S₀/p] = 𝔼[e^(-rT)f·∂log p/∂S₀]; 3. For GBM: log S_T = log S₀+(r-½σ²)T+σ√T·Z → ∂log p/∂S₀ = Z/(σS₀√T); 4. Estimate: Δ = (1/N)Σe^(-rT)·f(S_T^i)·(Z_i/(σS₀√T)) ✓
>
> **✓ Sanity Checks**: Works for digitals (f=𝟙) where pathwise fails; variance higher than pathwise for smooth f; score 𝔼[∂log p/∂θ]=0 (zero mean)
>
> **⚠️ Production Gotcha**: **LRM can be extremely high variance for rare-event payoffs** (e.g., deep OTM digitals/barriers). If only a tiny fraction of paths contribute, the score-function weights can create unstable estimates. **Fix**: Consider importance sampling / stratification / control variates, or use smoothing/conditional MC where appropriate; always report and monitor standard errors.

---

<a id="section-18-3-computing-vega"></a>

### 18.1.3: Likelihood Ratio Method (3 pages)

**Sources**: Glasserman Ch 7.3 (Likelihood ratio method)

**The Problem**: Pathwise derivatives work great for smooth payoffs, but what about digital options, barriers, or other payoffs with discontinuities? For those, pathwise fails completely because the derivative $f'$ is either undefined or infinite!

**The Intuition**: Instead of differentiating the payoff, let's differentiate the **probability** of getting each path! Think of it this way: when we increase $S_0$, we don't just change the endpoints - we change how likely we are to see different paths. By tracking how the probabilities shift, we can compute sensitivities even for discontinuous payoffs!

**Why This Matters**: Many real-world derivatives have discontinuous payoffs (digitals, barriers, etc.). LRM is a robust go-to sensitivity estimator in these cases, but you should still validate variance and consider alternatives (smoothing, conditional Monte Carlo, finite-difference bumping with CRN).

**Likelihood Ratio Method (LRM)** :

**Definition**: A technique for computing sensitivities by differentiating the probability density rather than the payoff. The method uses the **score function** (derivative of log-likelihood) to weight Monte Carlo samples.

**The Idea**: Differentiate the density instead of the payoff.

**Mathematical Foundation**:

Start with the option price as an integral:

$$V(S_0) = \mathbb{E}\left[e^{-rT} f(S_T)\right] = \int e^{-rT} f(S_T) p(S_T; S_0) dS_T$$

where $p(S_T; S_0)$ is the probability density of $S_T$ given $S_0$.

Differentiate with respect to $S_0$ (Leibniz rule):

$$\Delta = \frac{\partial V}{\partial S_0} = \int e^{-rT} f(S_T) \frac{\partial p(S_T; S_0)}{\partial S_0} dS_T$$

**The Clever Trick** (logarithmic derivative): Rewrite using

$$\frac{\partial p}{\partial S_0} = p \cdot \frac{\partial \ln p}{\partial S_0}$$

Therefore:

$$\Delta = \mathbb{E}\left[e^{-rT} f(S_T) \cdot \underbrace{\frac{\partial \ln p(S_T; S_0)}{\partial S_0}}_{\text{score function } L(S_0)}\right]$$

**The Score Function**: $L(\theta) = \frac{\partial \ln p}{\partial \theta}$ has the key property $\mathbb{E}[L] = 0$.

**💡 Key Insight**: We've moved the derivative from the payoff $f$ (which might be discontinuous) to the log-density $\ln p$ (which is always smooth!). This is why LRM works for digital options when pathwise fails.

**The Score Function for GBM**:

For geometric Brownian motion, $S_T = S_0 \exp((r - \frac{1}{2}\sigma^2)T + \sigma\sqrt{T}Z)$ where $Z \sim N(0,1)$.

The log-density of $\ln(S_T/S_0)$ is:

$$\ln p(S_T; S_0) = -\frac{1}{2\sigma^2 T}\left[\ln(S_T/S_0) - (r - \frac{1}{2}\sigma^2)T\right]^2 - \frac{1}{2}\ln(2\pi\sigma^2 T) - \ln S_T$$

Taking the derivative with respect to $S_0$:

$$\frac{\partial \ln p}{\partial S_0} = \frac{1}{\sigma^2 T S_0}\left[\ln(S_T/S_0) - (r - \frac{1}{2}\sigma^2)T\right]$$

**The Estimator**:

$$\hat{\Delta} = \frac{1}{N}\sum_{i=1}^{N} e^{-rT} f(S_T^{(i)}) \cdot \underbrace{\frac{1}{\sigma^2 T S_0}\left[\ln(S_T^{(i)}/S_0) - (r - \frac{1}{2}\sigma^2)T\right]}_{\text{score function}}$$

**Implementation for Digital Call**:

```python
import numpy as np

def lrm_delta_digital_call(S0, K, r, sigma, T, N):
    """Compute delta for digital call using likelihood ratio method"""
    # Generate paths
    Z = np.random.normal(0, 1, N)
    ST = S0 * np.exp((r - 0.5*sigma**2)*T + sigma*np.sqrt(T)*Z)
    
    # Digital payoff (discontinuous!)
    payoff = (ST > K).astype(float)
    
    # Score function: derivative of log-density w.r.t. S0
    score = (1.0 / (sigma**2 * T * S0)) * (np.log(ST/S0) - (r - 0.5*sigma**2)*T)
    
    # LRM delta
    delta = np.exp(-r*T) * np.mean(payoff * score)
    
    return delta

# Example: Digital call on TSLA
S0, K, r, sigma, T = 200, 220, 0.04, 0.40, 0.5
delta_lrm = lrm_delta_digital_call(S0, K, r, sigma, T, 100000)
print(f"LRM Delta (Digital): {delta_lrm:.6f}")
```

**Why LRM Works for Discontinuous Payoffs**:

For a digital call where $f(S_T) = I(S_T \gt K)$:
- **Pathwise method**: Needs $f'(S_T)$ which is a Dirac delta at $K$ - numerically unstable!
- **LRM**: Uses $f(S_T)$ directly (no differentiation of payoff needed) ✓

**Advantages of LRM**:
1. ✅ **Works for discontinuous payoffs**: Digitals, barriers, etc.
2. ✅ **Single simulation**: No bumping needed
3. ✅ **General**: Works for any payoff function
4. ✅ **Model-independent formula**: Same approach works for any underlying process (once you derive the score)

**Limitations of LRM**:
1. ❌ **High variance**: Score function can be very large, especially for OTM options
2. ❌ **Model-specific derivation**: Must derive $\frac{\partial \ln p}{\partial \theta}$ for each model
3. ❌ **Harder to implement**: More complex than pathwise

**The Variance Problem**:

Let's see why LRM has high variance. The score function is:

$$\text{score} = \frac{1}{\sigma^2 T S_0}\left[\ln(S_T/S_0) - (r - \frac{1}{2}\sigma^2)T\right]$$

For deep OTM options:
- Most paths have $S_T \ll K$ → payoff = 0
- But the score function can be large (positive or negative)
- We're multiplying zero by large numbers → high variance!

**Pathwise vs LRM Comparison**:

| Feature | Pathwise | LRM |
|---------|----------|-----|
| **Payoff smoothness** | Required | Not required |
| **Variance** | Low ✓ | High ✗ |
| **Generality** | Limited | Very general ✓ |
| **Implementation** | Easy ✓ | Harder |
| **Best for** | European/Asian smooth | Digitals/barriers |
| **Gamma** | Fails for Europeans | Works (but high variance) |

**Variance Reduction for LRM**:

**Method 1: Control Variates**

A key fact: The score function has **zero mean**:

$$\mathbb{E}\left[\frac{\partial \ln p}{\partial S_0}\right] = 0$$

This means we can use it as a control variate:
Control-variate estimator (plain form): `delta_cv = delta_lrm - beta * (1/N) * sum_{i=1}^N s_i`, with `s_i = ∂ ln p_i / ∂ S0`.

**Method 2: Baseline Subtraction**

Subtract a constant from the payoff:

$$f(S_T) - b$$

where $b$ is chosen to minimize variance (often $b = \mathbb{E}[f]$ works well).

**Worked Example: Digital vs European Call**

**Setup**: $S_0 = 150$, $K = 160$, $r = 3\\%$, $\sigma = 25\\%$, $T = 0.5$ years

**European Call** (smooth payoff; analytical $\Delta = N(d_1) \approx 0.4239$):
- **Pathwise**: $\Delta \approx 0.4234 \pm 0.007$ (95% CI for $N=10^5$ paths)
- **LRM**: $\Delta \approx 0.4251 \pm 0.014$ (95% CI for the same $N$) — about $4\times$ the variance of pathwise here.
- Pathwise often has lower variance on smooth payoffs; verify empirically via repeated runs and reported standard errors.

**Digital Call** (discontinuous payoff):
- **Pathwise**: Naive pathwise is not appropriate (payoff discontinuity at the strike)
- **LRM**: Applicable, but can be high variance when the ITM event is rare; consider variance reduction / smoothing / conditional MC

**Complete Code Example**:

```python
import numpy as np
from scipy.stats import norm

def compare_methods(S0, K, r, sigma, T, N):
    """Compare pathwise and LRM for both European and Digital calls"""
    
    # Generate common paths
    Z = np.random.normal(0, 1, N)
    ST = S0 * np.exp((r - 0.5*sigma**2)*T + sigma*np.sqrt(T)*Z)
    
    # === European Call ===
    euro_payoff = np.maximum(ST - K, 0)
    euro_indicator = (ST > K).astype(float)
    
    # Pathwise delta (European)
    euro_delta_pw = np.exp(-r*T) * np.mean(euro_indicator * ST / S0)
    euro_delta_pw_std = np.exp(-r*T) * np.std(euro_indicator * ST / S0) / np.sqrt(N)
    
    # LRM delta (European)
    score = (1.0 / (sigma**2 * T * S0)) * (np.log(ST/S0) - (r - 0.5*sigma**2)*T)
    euro_delta_lrm = np.exp(-r*T) * np.mean(euro_payoff * score)
    euro_delta_lrm_std = np.exp(-r*T) * np.std(euro_payoff * score) / np.sqrt(N)
    
    # === Digital Call ===
    digital_payoff = (ST > K).astype(float)
    
    # LRM delta (Digital) - pathwise doesn't work!
    digital_delta_lrm = np.exp(-r*T) * np.mean(digital_payoff * score)
    digital_delta_lrm_std = np.exp(-r*T) * np.std(digital_payoff * score) / np.sqrt(N)
    
    print("=== European Call ===")
    print(f"Pathwise: Δ = {euro_delta_pw:.4f} ± {1.96*euro_delta_pw_std:.4f}")
    print(f"LRM:      Δ = {euro_delta_lrm:.4f} ± {1.96*euro_delta_lrm_std:.4f}")
    print(f"Variance ratio: {(euro_delta_lrm_std/euro_delta_pw_std)**2:.1f}x higher for LRM")
    
    print("\n=== Digital Call ===")
    print(f"Pathwise: Not applicable (discontinuous payoff)")
    print(f"LRM:      Δ = {digital_delta_lrm:.6f} ± {1.96*digital_delta_lrm_std:.6f}")
    
    return {
        'euro_pw': (euro_delta_pw, euro_delta_pw_std),
        'euro_lrm': (euro_delta_lrm, euro_delta_lrm_std),
        'digital_lrm': (digital_delta_lrm, digital_delta_lrm_std)
    }

# Run comparison
results = compare_methods(150, 160, 0.03, 0.25, 0.5, 100000)
```

**Example Output (illustrative — will vary with random seed; the analytical Black–Scholes values are $\Delta_{\text{call}}=N(d_1)\approx 0.4239$ and $\Delta_{\text{digital}}=e^{-rT}\phi(d_2)/(S_0\sigma\sqrt{T})\approx 0.01385$ for these parameters)**:
```
=== European Call ===
Pathwise: Δ = 0.4234 ± 0.0036
LRM:      Δ = 0.4251 ± 0.0072
Variance ratio: ≈ 4x higher for LRM

=== Digital Call ===
Pathwise: Not applicable (discontinuous payoff)
LRM:      Δ = 0.01388 ± 0.00015
```

**Gamma via LRM**:

For second derivatives, we need:

$$\Gamma = \mathbb{E}\left[e^{-rT} f(S_T) \left(\frac{\partial^2 \ln p}{\partial S_0^2} + \left[\frac{\partial \ln p}{\partial S_0}\right]^2\right)\right]$$

For GBM:

$$\frac{\partial^2 \ln p}{\partial S_0^2} = -\frac{1}{\sigma^2 T S_0^2}\left[1 + \ln(S_T/S_0) - (r - \frac{1}{2}\sigma^2)T\right]$$

**Warning**: Gamma via LRM has VERY high variance - often impractical for production use. Stick with finite differences for gamma!

**When to Use LRM**:
- ✅ **Digital options**: Only viable method
- ✅ **Barrier options**: Works when pathwise fails
- ✅ **Discrete monitoring**: Handles discontinuities
- ⚠️ **Path-dependent with discontinuities**: Use if pathwise won't work
- ❌ **Smooth European/Asian**: Use pathwise instead (much lower variance)

**🎯 Practical Tip**: Always try pathwise first! Only use LRM when you have discontinuous payoffs that pathwise can't handle. The variance penalty is significant.

**Connection to Chapter 14**: The score function $\frac{\partial \ln p}{\partial \theta}$ is closely related to the Radon-Nikodym derivative we saw in change of measure. Both involve manipulating probability densities!

### 18.1.4: Adjoint and Tangent Methods (Brief) (2 pages)

**Sources**: Seydel Ch 3.7 (Adjoint methods for sensitivity analysis)

**The Problem**: Imagine you're a risk manager at a bank with a portfolio of 1,000 options across 100 different strikes and 10 maturities. You need to compute delta for ALL of them. Using finite difference bumping, that's 2,000 pricing runs! Even with pathwise derivatives, you need 1,000 Monte Carlo simulations. Is there a better way?

**The Intuition**: Think of your pricing function as a complex computation graph: inputs → calculations → output. There are two ways to compute sensitivities:
- **Forward mode (tangent)**: Start at inputs, push derivatives forward through the graph
- **Reverse mode (adjoint)**: Start at outputs, pull derivatives backward through the graph

The magic is that reverse mode can compute ALL input sensitivities in roughly the same time as ONE forward pass!

**Why This Matters**: For portfolio Greeks, adjoint methods can reduce computation from hours to seconds. This is why Google built JAX, and why machine learning frameworks use automatic differentiation - it's the same mathematical idea!

**Adjoint Method (Reverse Mode AD)** :

**The Big Idea**: "One backward pass gives you all the Greeks!"

**How It Works**:
1. **Forward pass**: Compute option price $V(S_1, S_2, \ldots, S_n, \sigma, r, \ldots)$, recording all intermediate computations
2. **Backward pass**: Apply chain rule in reverse to compute $\frac{\partial V}{\partial S_i}$ for ALL inputs simultaneously

**Computational Cost**:
- **Forward pass**: $O(n)$ operations
- **Backward pass**: $O(n)$ operations
- **Total**: $O(n)$ for ALL derivatives!

**Compare with Finite Differences**:
- Need $2n$ forward passes (bump each parameter up and down)
- Total cost: $O(n^2)$
- **Adjoint speedup**: Factor of $n$!

**Example**: Portfolio of 1,000 options
- Finite difference: 2,000 price evaluations
- Adjoint: 1 forward + 1 backward pass
- **Speedup**: ~1000x!

**Tangent Method (Forward Mode AD)**:
- **Idea**: Propagate $\frac{\partial}{\partial S_i}$ forward alongside the computation
- **Cost**: $O(n)$ per input derivative
- **Total**: $O(n^2)$ for all inputs
- **Best for**: Few inputs, many outputs (opposite of adjoint!)

**When to Use Which** (the rule of thumb is: tangent (forward) mode costs $\sim$ #inputs forward passes, adjoint (reverse) mode costs $\sim$ #outputs backward passes; pick the cheaper):

| Scenario | #Inputs differentiated | #Scalar outputs | Best Method | Why |
|----------|------------------------|-----------------|-------------|-----|
| Portfolio Greeks (one portfolio value, many model/risk-factor inputs) | Many | 1 | Adjoint ✓ | One backward pass returns all input sensitivities |
| Calibration gradient (loss vs many parameters) | Many | 1 | Adjoint ✓ | Same shape as portfolio Greeks |
| Surface of prices (one option type, many strikes/maturities) | Few (e.g., $S, \sigma, r$) | Many | Tangent ✓ | One forward pass per input propagates to every output |
| One option, many model-parameter sensitivities | Few-to-many | 1 | Adjoint ✓ | One backward pass per output |

**Automatic Differentiation (AD)**:

**The Modern Approach**: Don't code derivatives by hand - use AD libraries!

**Popular Tools**:
- **JAX** (Python): Google's AD library, GPU-accelerated
- **PyTorch/TensorFlow**: Machine learning frameworks with AD
- **CppAD** (C++): Production-grade AD for C++
- **Tapenade** (Fortran): Automatic differentiation compiler

**JAX Example**:
```python
import jax
import jax.numpy as jnp
from jax import grad, vmap

def black_scholes_call(S, K, r, sigma, T):
    """Black-Scholes call price"""
    d1 = (jnp.log(S/K) + (r + 0.5*sigma**2)*T) / (sigma*jnp.sqrt(T))
    d2 = d1 - sigma*jnp.sqrt(T)
    return S * jax.scipy.stats.norm.cdf(d1) - K * jnp.exp(-r*T) * jax.scipy.stats.norm.cdf(d2)

# Compute delta automatically!
delta_fn = grad(black_scholes_call, argnums=0)  # Derivative w.r.t. S

# Example usage
S, K, r, sigma, T = 100.0, 100.0, 0.05, 0.25, 1.0
delta = delta_fn(S, K, r, sigma, T)
print(f"Delta: {delta:.6f}")

# Compute ALL Greeks at once!
def all_greeks(S, K, r, sigma, T):
    """Compute price and all first-order Greeks"""
    price = black_scholes_call(S, K, r, sigma, T)
    
    # Use JAX's grad to compute derivatives
    delta = grad(black_scholes_call, argnums=0)(S, K, r, sigma, T)
    vega = grad(black_scholes_call, argnums=3)(S, K, r, sigma, T)
    rho = grad(black_scholes_call, argnums=2)(S, K, r, sigma, T)
    
    # Gamma (second derivative)
    gamma = grad(grad(black_scholes_call, argnums=0), argnums=0)(S, K, r, sigma, T)
    
    return {
        'price': price,
        'delta': delta,
        'gamma': gamma,
        'vega': vega,
        'rho': rho
    }

greeks = all_greeks(S, K, r, sigma, T)
for name, value in greeks.items():
    print(f"{name}: {value:.6f}")
```

**Portfolio-Level Greeks**:
```python
# Price portfolio of 1000 options with different strikes
strikes = jnp.linspace(80, 120, 1000)

# Vectorize the delta computation
delta_vec = vmap(delta_fn, in_axes=(None, 0, None, None, None))
all_deltas = delta_vec(S, strikes, r, sigma, T)

# Computed 1000 deltas in one pass!
print(f"Computed {len(all_deltas)} deltas in milliseconds")
```

**Advantages of AD**:
1. ✅ **Exact**: No discretization error (unlike finite differences)
2. ✅ **Fast**: $O(n)$ for adjoint mode
3. ✅ **Automatic**: No hand-coding of derivatives
4. ✅ **Flexible**: Works for complex computations

**Limitations**:
1. ❌ **Requires differentiable code**: No `if` statements based on computed values
2. ❌ **Memory**: Backward pass requires storing intermediate values
3. ❌ **Learning curve**: Need to learn the AD framework

**When to Use AD**:
- ✅ **Portfolio Greeks**: Thousands of options
- ✅ **Model calibration**: Gradient-based optimization
- ✅ **Complex models**: Where hand-coding derivatives is error-prone
- ✅ **Production systems**: Where speed matters
- ❌ **One-off calculations**: Overkill for simple cases
- ❌ **Discontinuous payoffs**: Use likelihood ratio instead

**Real-World Example**: Calibration

You're calibrating a model with 10 parameters to 100 market prices. The objective function is:

$$f(\theta) = \sum_{i=1}^{100} (V_{\text{model}}^{(i)}(\theta) - V_{\text{market}}^{(i)})^2$$

**Gradient computation**:
- Finite difference: 2,000 model evaluations (20 per parameter)
- Adjoint AD: 100 forward passes + 1 backward = 101 evaluations
- **Speedup**: ~20x!

**🎯 Practical Tip**: Start with simple finite differences for prototyping. Once your code works, switch to JAX or another AD library for production. The speed gain is enormous for large-scale problems!

**Connection to Machine Learning**: The backpropagation algorithm used to train neural networks is exactly the adjoint method! When you train a neural network, you're computing gradients of a loss function with respect to millions of parameters - all using reverse-mode AD.

### 18.1.5: Greeks from PDE Grids (2 pages)

**Sources**: Duffy Part III (Option sensitivities), Seydel Ch 1.4.6

**The Problem**: You've just solved a PDE on a grid and got the complete option price surface $V(S, t)$. But you also need the Greeks for risk management. Do you have to run the PDE solver multiple times with bumped parameters? That seems wasteful when you already have all this information!

**The Intuition**: Your PDE grid already contains a wealth of information about how the option price varies with $S$ and $t$. The Greeks are just derivatives, and derivatives can be approximated using finite differences on the grid! It's like having a topographical map - you can read off the slopes directly from the contour lines.

**Why This Matters**: Computing Greeks from the PDE grid is essentially "free" - you already paid the computational cost to get $V(S, t)$. Extracting Greeks is just a matter of taking differences. No need to resolve the PDE!

**On-Grid Greeks** :

**Delta: $\Delta = \frac{\partial V}{\partial S}$**

At grid point $(S_i, t_j)$, use **central difference**:

$$\Delta_i \approx \frac{V_{i+1,j} - V_{i-1,j}}{S_{i+1} - S_{i-1}}$$

**Why central difference?**: It's second-order accurate: error is $O((\Delta S)^2)$

**Boundary treatment**:
- At $i = 0$ (lower boundary): Use forward difference
- At $i = N$ (upper boundary): Use backward difference

```python
def compute_delta_on_grid(V, S):
    """Compute delta at each grid point"""
    delta = np.zeros_like(V)
    
    # Interior points: central difference
    delta[1:-1] = (V[2:] - V[:-2]) / (S[2:] - S[:-2])
    
    # Boundary points: one-sided differences
    delta[0] = (V[1] - V[0]) / (S[1] - S[0])
    delta[-1] = (V[-1] - V[-2]) / (S[-1] - S[-2])
    
    return delta
```

**Gamma: $\Gamma = \frac{\partial^2 V}{\partial S^2}$**

Use **second central difference**:

$$\Gamma_i \approx \frac{V_{i+1,j} - 2V_{i,j} + V_{i-1,j}}{(\Delta S)^2}$$

**⚠️ Watch Out**: Gamma is very sensitive to grid spacing! Small errors in $V$ get amplified.

**Better approach for non-uniform grids**:

$$\Gamma_i \approx 2 \cdot \frac{\frac{V_{i+1} - V_i}{S_{i+1} - S_i} - \frac{V_i - V_{i-1}}{S_i - S_{i-1}}}{S_{i+1} - S_{i-1}}$$

```python
def compute_gamma_on_grid(V, S):
    """Compute gamma at each grid point (interior only)"""
    gamma = np.zeros_like(V)
    
    for i in range(1, len(V)-1):
        # First differences
        dV_right = (V[i+1] - V[i]) / (S[i+1] - S[i])
        dV_left = (V[i] - V[i-1]) / (S[i] - S[i-1])
        
        # Second difference
        gamma[i] = 2 * (dV_right - dV_left) / (S[i+1] - S[i-1])
    
    return gamma
```

**Theta: $\Theta = \frac{\partial V}{\partial t}$**

This one's interesting! If you use Crank-Nicolson, theta is built into the timestep:

$$\Theta \approx \frac{V_{i,j+1} - V_{i,j}}{\Delta t}$$

But wait - we solve *backward* in time, so actually:

$$\Theta \approx -\frac{V_{i,j} - V_{i,j-1}}{\Delta t}$$

**💡 Key Insight**: Crank-Nicolson gives you accurate theta "for free" as you time-step! Each timestep naturally computes $\Theta \Delta t$.

**Vega: $\nu = \frac{\partial V}{\partial \sigma}$**

**Problem**: Vega isn't on the grid! You need to solve the PDE twice (with $\sigma$ and $\sigma + h$), then difference.

**Or**: Use a **closed-form vega–gamma identity** that holds for European calls and puts under Black–Scholes. Starting from the BS formulas and using $S\\,\phi(d_1) = K e^{-rT}\\,\phi(d_2)$, one finds

$$\nu = S\sqrt{T}\\,\phi(d_1), \qquad \Gamma = \frac{\phi(d_1)}{S\\,\sigma\\,\sqrt{T}},$$

so

$$\nu = \sigma\\, S^2\\, T\\, \Gamma \qquad \text{(European call/put under BS)}.$$

**Caveat**: This identity is specific to European vanilla calls/puts under constant-coefficient Black–Scholes. It does **not** follow from the BS PDE alone, and it does **not** hold for general payoffs (digitals, barriers, path-dependent products), American options, or models with non-constant coefficients. For those, fall back to bumping $\sigma$ and re-solving the PDE.

**Smoothing Strategies**:

**Problem 1: Gamma Oscillations**

Near the strike, gamma can be large and grid values can oscillate (numerical noise gets amplified by second differencing).

**Solution 1: Non-uniform Grids**
Concentrate points near the strike using log-price grid:
```python
# Log-price grid concentrates points near strike K
x = np.linspace(np.log(S_min/K), np.log(S_max/K), N)
S = K * np.exp(x)
```

**Solution 2: Richardson Extrapolation**

Solve on two grids (coarse and fine), then extrapolate:

$$\Gamma_{\text{exact}} \approx \frac{4\Gamma_{\text{fine}} - \Gamma_{\text{coarse}}}{3}$$

This reduces error from $O(h^2)$ to $O(h^4)$!

**Problem 2: Digital Payoff**

For digital options, gamma is a Dirac delta at the strike - impossible to capture accurately on a discrete grid!

**Solution**: Smooth the payoff slightly:
```python
# Instead of hard jump: payoff = 1 if S > K else 0
# Use smooth transition:
def smooth_digital(S, K, epsilon=0.01*K):
    """Smoothed digital payoff"""
    return 0.5 * (1 + np.tanh((S - K) / epsilon))
```

**Validation of Greeks**:

**1. Greeks Identity (from Chapter 12)**:

$$\Theta + rS\Delta + \frac{1}{2}\sigma^2 S^2 \Gamma - rV = 0$$

Check this approximately holds on your grid:
```python
def validate_greeks_identity(V, S, delta, gamma, theta, r, sigma):
    """Check if Greeks satisfy PDE"""
    lhs = theta + r*S*delta + 0.5*sigma**2*S**2*gamma - r*V
    error = np.abs(lhs)
    print(f"Max PDE residual: {np.max(error):.2e}")
    # Should be small (< 1e-4 for good grids)
```

**2. Cross-Method Validation**:
Compare PDE Greeks vs:
- **Analytical formulas** (for Europeans)
- **Bump-and-revalue on tree** (for Americans)
- **Finite difference MC** (for path-dependent)

**Worked Example**: European Call Greeks on Grid

**Setup**: $S_0 = 100$, $K = 100$, $r = 5\\%$, $\sigma = 25\\%$, $T = 1$ year

**After solving PDE**, extract Greeks at $S_0$:

```python
# Find grid index closest to S0
i0 = np.argmin(np.abs(S - 100))

# Compute Greeks at S0
delta_pde = (V[i0+1] - V[i0-1]) / (S[i0+1] - S[i0-1])
gamma_pde = 2 * ((V[i0+1]-V[i0])/(S[i0+1]-S[i0]) - 
                 (V[i0]-V[i0-1])/(S[i0]-S[i0-1])) / (S[i0+1] - S[i0-1])

# Compare with analytical
from scipy.stats import norm
d1 = (np.log(100/100) + (0.05 + 0.5*0.25**2)*1) / (0.25*np.sqrt(1))
delta_analytical = norm.cdf(d1)
gamma_analytical = norm.pdf(d1) / (100 * 0.25 * np.sqrt(1))

print(f"Delta: PDE={delta_pde:.6f}, Analytical={delta_analytical:.6f}")
print(f"Gamma: PDE={gamma_pde:.6f}, Analytical={gamma_analytical:.6f}")
```

**Expected output** (for $S_0=K=100$, $r=5\\%$, $\sigma=25\\%$, $T=1$, the analytical Greeks are $\Delta=\Phi(0.325)\approx 0.6274$ and $\Gamma=\phi(0.325)/(100\cdot 0.25\cdot 1)\approx 0.01514$):
```
Delta: PDE=0.627350, Analytical=0.627356
Gamma: PDE=0.015136, Analytical=0.015139
```

**Error Analysis**: Errors should scale as $O((\Delta S)^2)$ for delta and gamma.

**Comparison: PDE Greeks vs Monte Carlo Greeks**:

| Greek | PDE Grid | Monte Carlo | Winner |
|-------|----------|-------------|--------|
| **Delta** | Free, accurate | Expensive (pathwise) | PDE ✓ |
| **Gamma** | Free, but noisy | Very noisy (2nd deriv) | PDE ✓ |
| **Theta** | Free (from time-stepping) | Hard to estimate | PDE ✓ |
| **Vega** | Requires re-solve | Pathwise works | Tie |

**🎯 Practical Tip**: If you're using PDEs for pricing anyway, always extract the Greeks from the grid - it's essentially free and often more accurate than Monte Carlo estimates!

**Connection to Binomial Trees**: Trees also give Greeks "for free" - delta is just the difference between up and down branches, gamma is the curvature. PDEs are the continuous limit of trees, so this is the same idea!

---

### 🎯 Interview Checkpoint — Section 18.1: Greeks Computation via Simulation

**Quick Questions** (2-3 minutes each):
1. **Recall**: What are the three methods for computing Greeks in Monte Carlo?
2. **Concept**: Why is finite-difference delta unreliable for discontinuous payoffs?
3. **Application**: When would you use pathwise vs likelihood ratio method?

**Whiteboard Challenge** (5-7 minutes):
- Derive the pathwise delta estimator for a call option: ∂C/∂S = e^(-rT)·𝟙(S_T>K)·∂S_T/∂S₀.
- Hint: Use chain rule on discounted payoff, show ∂S_T/∂S₀ = S_T/S₀ for GBM.

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

## Section 18.2: Transform Methods: FFT for Option Pricing (6-8 pages)

**Primary Sources**:
- Carr & Madan, "Option Valuation Using the Fast Fourier Transform" (1999 paper)
- Seydel Ch 7 (Fourier methods)

### 18.2.1: Fourier Transform Basics (2 pages)

**Sources**: Seydel Ch 7.4 (Fourier transform in option pricing)

**The Problem**: You need to price European options at 100 different strikes - say, every dollar from $K = 80$ to $K = 180$. With Monte Carlo, that's 100 separate simulations. With PDEs, you need a fine grid. Is there a way to price ALL strikes simultaneously in one shot?

**The Intuition**: Think about radio signals. Instead of transmitting information in the time domain (slow!), we use Fourier transforms to work in the frequency domain where calculations are faster. The same principle applies to option pricing! By transforming the problem to "Fourier space," we can use the Fast Fourier Transform (FFT) algorithm to price thousands of strikes in milliseconds.

**Why This Matters**: For trading desks that need to price options across many strikes and maturities (volatility surfaces), FFT methods can be 100-1000x faster than traditional methods. This is THE method for pricing options under jump-diffusion models (Chapter 19)!

**Fourier Transform Pricing** :

**Definition**: A method for pricing European options by working in the frequency domain using characteristic functions instead of probability densities. The characteristic function of a random variable $X$ is:

$$\phi_X(\omega) = \mathbb{E}[\exp(i\omega X)]$$

For log-stock price $X_T = \ln(S_T)$, this becomes:

$$\phi(\omega) = \mathbb{E}[\exp(i\omega \ln(S_T))]$$

**The Key Observation**: For many models (especially with jumps or stochastic volatility), we can write down $\phi(\omega)$ in closed form, even when the probability density $p(S_T)$ is complicated or unknown.

**Why This Is Powerful**: The characteristic function is the Fourier transform of the probability density:

$$\phi(\omega) = \int_{-\infty}^{\infty} e^{i\omega x} p(x) dx$$

By the inverse Fourier transform, we can recover quantities of interest without ever computing $p(x)$ explicitly!

**💡 Key Insight**: If you know $\phi(\omega)$, you can recover the option price via inverse Fourier transform - no need to know the density $p(S_T)$ explicitly! This is THE key that unlocks FFT pricing.

**Fourier Transform Pricing Setup**:

**Given**: Characteristic function $\phi(\omega) = \mathbb{E}[\exp(i\omega \ln(S_T))]$

**Goal**: Price European options across many strikes $K_1, K_2, \ldots, K_N$

**The Magic Formula**: The option price can be written as:

$$C(K) = e^{-rT} \int_0^{\infty} (S_T - K)^+ p(S_T) dS_T = \frac{e^{-rT}}{\pi} \int_0^{\infty} \text{Re}\left[\frac{e^{-i\omega \ln K} \phi(\omega - i)}{i\omega\phi(-i)}\right] d\omega$$

Don't worry about memorizing this formula - the point is that we can express the option price as an integral involving $\phi(\omega)$!

**The FFT Advantage**: 

Instead of computing this integral for each $K$ separately (slow!), we:
1. Discretize $\omega$ into $N$ points: $\omega_j = j \cdot \Delta \omega$
2. Evaluate $\phi(\omega_j)$ at each point (cheap - usually just exponentials!)
3. Apply FFT algorithm → Get prices for ALL $N$ strikes simultaneously!

**Computational Complexity**:
- **Direct integration per strike**: $O(N \times M)$ where $M$ is integration points
- **FFT for all strikes**: O(N log N)
- **Speedup**: Factor of $M / \log N$ - typically 100-1000x!

**When FFT Methods Work**:

✅ **Lévy Processes** (jump models - Chapter 19):
- **Merton jump-diffusion**: $\phi(\omega)$ involves $\exp(\lambda T (\cdot))$
- **Variance Gamma**: $\phi(\omega) = (1 - i\theta\nu\omega + \frac{1}{2}\sigma^2\nu\omega^2)^{-T/\nu}$
- **CGMY**: More complex but still closed-form

✅ **Affine Models** (stochastic volatility - Chapter 21):
- **Heston model**: $\phi(\omega)$ involves exponential-affine functions of $v_0$
- **CIR process**: $\phi(\omega)$ has closed form

✅ **Any model with closed-form $\phi$**:
- If you can write $\phi(\omega)$ explicitly, FFT works!

❌ **When FFT doesn't help**:
- Path-dependent options (Asians, lookbacks)
- American options (early exercise breaks the Fourier approach)
- Models without closed-form $\phi$ (some local vol models)

**Example: GBM Characteristic Function**:

For geometric Brownian motion:

$$S_T = S_0 \exp\left((r - \frac{1}{2}\sigma^2)T + \sigma\sqrt{T}Z\right)$$

where $Z \sim N(0,1)$.

The log-stock price is:

$$X_T = \ln(S_T) = \ln(S_0) + (r - \frac{1}{2}\sigma^2)T + \sigma\sqrt{T}Z$$

The characteristic function is:

$$\phi(\omega) = \mathbb{E}[\exp(i\omega X_T)] = \exp\left(i\omega\left(\ln(S_0) + (r - \frac{1}{2}\sigma^2)T\right) - \frac{1}{2}\sigma^2 T \omega^2\right)$$

**Why this is simple**: It's just an exponential! No integrals, no special functions - just plug and chug.

**Connection**: Feynman-Kac (Ch 16) + Fourier transform = FFT pricing

**The Pipeline**:
1. **Feynman-Kac (Ch 16)**: Tells us $V = e^{-rT}\mathbb{E}^{\mathbb{Q}}[\text{payoff}]$
2. **Characteristic function**: Encodes $\mathbb{E}^{\mathbb{Q}}[\cdot]$ in frequency domain
3. **FFT**: Computes the inverse transform efficiently

**Practical Workflow**:
```
Model parameters → φ(ω) formula → FFT grid setup → FFT algorithm → Option prices
     (given)         (derive)       (choose N)     (O(N log N))    (all strikes!)
```

**Comparison with Other Methods**:

| Method | Strikes | Speed | When to Use |
|--------|---------|-------|-------------|
| **Analytical (BS)** | One at a time | Instant | GBM only |
| **Monte Carlo** | One at a time | Slow | Any payoff |
| **PDE Grid** | All at once | Medium | 1D-2D only |
| **FFT** | All at once | Very fast | Models with φ(ω) |

**Practical note**: When a model has a tractable characteristic function, transform methods let you compute a whole strip of strikes in one go (one FFT run) rather than pricing each strike separately.

**Preview to Section 18.2.2**: The Carr-Madan method provides the specific formulas and implementation details for turning this intuition into code. We'll see exactly how to set up the FFT grid and extract option prices.

### 18.2.2: Carr-Madan FFT Method (4 pages)

**Sources**: Carr-Madan paper (primary), Seydel Ch 7.4

**The Challenge**: You can't just apply FFT directly to the call price as a function of log-strike $k = \ln K$. The Fourier transform needs the integrand to have enough decay; but a call price does **not** decay as $k\to-\infty$ (i.e., $K\to 0$): it tends to a positive constant. So $C(k)$ is not integrable/square-integrable on $\mathbb{R}$, and we need a trick.

**The Intuition**: If a function does not decay, its Fourier transform is ill-behaved numerically. Carr and Madan's key idea is to **damp** the call price by multiplying it by an exponential factor so the transformed object decays and becomes integrable.

**Why This Matters**: This damping trick is what makes FFT pricing practical. Without it, the mathematics simply doesn't work. Understanding how to choose the damping parameter $\alpha$ is crucial for accurate pricing.

**Carr-Madan FFT Method** :

**Definition**: An ingenious technique developed by Carr and Madan (1999) that applies FFT to price European options across many strikes simultaneously. The method uses **damping** to make the option price square-integrable, enabling Fourier transformation.

**The Challenge (restated)**: With $k=\ln K$, call prices tend to a positive constant as $k\to-\infty$ (deep ITM), so $C(k)$ is not integrable/square-integrable. Damping fixes this by forcing decay as $k\to-\infty$.

**Step 1: Apply Damping**

Define the damped call price:

$$c(k) = e^{\alpha k} C(k)$$

where $\alpha \gt 0$ is the **damping parameter** .

**Why This Works**: Multiplying by $e^{\alpha k}$ forces $c(k)$ to decay as $k\to-\infty$ (since $e^{\alpha k}\to 0$), which makes the Fourier transform well-behaved. The choice of $\alpha$ is constrained by moment/exponential-integrability conditions for the underlying model.

**💡 Key Insight**: The damping trick is what makes FFT pricing possible. Without it, the mathematics simply doesn't work.

---

> **💡 Interview Spotlight — Explain Carr-Madan FFT method for fast option pricing across strikes**
>
> **🎯 60-Second Answer**: **Carr-Madan FFT** prices European options across many strikes simultaneously in O(N log N) time using Fast Fourier Transform. **Key insight**: Damp the call price by e^(αk) (α>0, k=ln K) to create an integrable object for the Fourier transform. **Steps**: (1) Compute characteristic function φ(ω)=𝔼[e^(iωX)] where X=ln S_T, (2) Transform: ψ(ν)=∫e^(iνk)·e^(αk)C(k)dk = e^(-rT)φ(ν-(α+1)i)/[α²+α-ν²+i(2α+1)ν], (3) Invert the transform numerically, (4) Discretize + FFT → prices on a log-strike grid. **Use**: Volatility surface construction and models with tractable characteristic functions (affine/jump models).
>
> **📝 Whiteboard Derivation** (4 steps): 1. **Damping**: c(k)=e^(αk)C(k) for α>0; makes the transformed object integrable; 2. **Transform**: ψ(ν)=Fourier[c(k)] = e^(-rT)φ(ν-(α+1)i)/[α²+α-ν²+i(2α+1)ν]; 3. **Grid**: νⱼ=ηj for j=0..N-1, k_u=-b+λu; choose λ=2π/(ηN) for FFT; 4. **FFT**: C(k_u) ≈ e^(-αk_u)/π·Σe^(-iνⱼk_u)ψ(νⱼ)Δν → O(N log N) via FFT ✓
>
> **✓ Sanity Checks**: Prices should match Black-Scholes for GBM (φ known exactly); N=2^k (power of 2) for FFT; check: C(K) decreases in K, C→0 as K→∞, and put-call parity holds.
>
> **⚠️ Production Gotcha**: **Too little damping can produce unstable FFT prices** (oscillations, negative prices, or violations of monotonicity/convexity). Root cause: the damped object is not sufficiently integrable on the chosen grid, so truncation/aliasing errors dominate. **Fix**: Increase α, refine the grid (N, η), and validate against a benchmark (e.g., Black-Scholes under GBM) until prices and no-arbitrage shape checks are stable.

---

**Step 2: Fourier Transform**

The Fourier transform of $c(k)$ is:

$$\psi(\nu) = \int_{-\infty}^{\infty} e^{i\nu k} c(k) dk$$

**The Magic Formula**: For a call option, this evaluates to:

$$\psi(\nu) = \frac{e^{-rT} \phi(\nu - (\alpha+1)i)}{\alpha^2 + \alpha - \nu^2 + i(2\alpha+1)\nu}$$

where $\phi(\omega)$ is our characteristic function!

**💡 Key Insight**: We've expressed the Fourier transform of the option price in terms of the characteristic function of the log-stock price. This is the bridge that makes FFT pricing work!

**Step 3: Inverse Transform**

Recover the call price:

$$C(k) = \frac{e^{-\alpha k}}{\pi} \int_{0}^{\infty} e^{-i\nu k} \psi(\nu) d\nu$$

**Step 4: Discretize and Apply FFT**

Discretize the integral:

$$C(k_u) \approx \frac{e^{-\alpha k_u}}{\pi} \sum_{j=0}^{N-1} e^{-i\nu_j k_u} \psi(\nu_j) \Delta \nu$$

where:
- $\nu_j = \eta j$ (frequency grid with spacing $\eta$)
- $k_u = -b + \lambda u$ (log-strike grid with spacing $\lambda$)
- $N$ is a power of 2 (required for FFT)

**The FFT Magic**: Choose $\lambda = \frac{2\pi}{\eta N}$ so that the sum becomes a discrete Fourier transform, which FFT computes in O(N log N) time!

**Choosing the Damping Parameter $\alpha$** :

**The Constraint**: We need $\mathbb{E}[S_T^{\alpha+1}] \lt \infty$ (the $(\alpha+1)$-th moment must exist).

**For GBM**: All moments exist, so any $\alpha \gt 0$ works in principle.

**Practical Guidance**:
- Choose α to satisfy the model’s moment/exponential-integrability requirements (otherwise the transform is not well-defined).
- Then tune α empirically together with (N, η): validate against a benchmark and check no-arbitrage shape (monotonicity/convexity in strike).

**Complete Implementation**:

```python
import numpy as np
from scipy.fft import fft

def carr_madan_fft(S0, r, T, sigma, alpha=1.25, N=4096, eta=0.25):
    """
    Price European call options using Carr-Madan FFT method
    
    Parameters:
    -----------
    S0 : float, initial stock price
    r : float, risk-free rate
    T : float, time to maturity
    sigma : float, volatility
    alpha : float, damping parameter (default 1.25)
    N : int, number of FFT points (must be power of 2)
    eta : float, grid spacing in frequency domain
    
    Returns:
    --------
    strikes : array, strike prices
    call_prices : array, call option prices
    """
    
    # Step 1: Set up grids
    lambda_ = 2 * np.pi / (N * eta)  # Log-strike spacing
    b = N * lambda_ / 2  # Upper limit of log-strike domain
    
    # Frequency grid
    nu = np.arange(N) * eta
    
    # Step 2: Characteristic function for GBM
    def phi(omega):
        """Characteristic function of log(S_T)"""
        return np.exp(1j * omega * (np.log(S0) + (r - 0.5*sigma**2)*T) 
                     - 0.5 * sigma**2 * T * omega**2)
    
    # Step 3: Compute psi(nu) - the damped Fourier transform
    psi = np.zeros(N, dtype=complex)
    for j in range(N):
        omega = nu[j] - (alpha + 1) * 1j
        numerator = np.exp(-r*T) * phi(omega)
        denominator = alpha**2 + alpha - nu[j]**2 + 1j * (2*alpha + 1) * nu[j]
        psi[j] = numerator / denominator
    
    # Step 4: Apply Simpson's rule weights for better accuracy
    simpson_weights = np.ones(N)
    simpson_weights[0] = 1
    simpson_weights[-1] = 1
    simpson_weights[1:-1:2] = 4
    simpson_weights[2:-1:2] = 2
    simpson_weights *= eta / 3
    
    # Modified integrand for FFT
    integrand = np.exp(-1j * b * nu) * psi * simpson_weights
    
    # Step 5: Apply FFT
    fft_result = fft(integrand)
    
    # Step 6: Extract call prices
    # NOTE: phi() above is the characteristic function of ln(S_T) (it includes
    # ln(S_0)). With this convention the Carr-Madan log-strike is k = ln K
    # (absolute), not ln(K/S_0). The recovered strikes are therefore exp(k),
    # with no extra S_0 factor. (If you switch phi to be the char. fn. of
    # ln(S_T/S_0), then strikes = S_0 * exp(k).)
    log_strikes = -b + lambda_ * np.arange(N)
    strikes = np.exp(log_strikes)

    call_prices = np.real(np.exp(-alpha * log_strikes) * fft_result / np.pi)

    return strikes, call_prices

# Example: Price calls with strikes around K = S_0 = 100 (so log_strikes near 0
# corresponds to K near 1; we filter to a strike band around the spot).
S0, r, T, sigma = 100, 0.05, 1.0, 0.25
strikes, prices = carr_madan_fft(S0, r, T, sigma, N=2**12)

# Filter to desired strike range
mask = (strikes >= 80) & (strikes <= 120)
strikes_filtered = strikes[mask]
prices_filtered = prices[mask]

print(f"Priced {len(strikes_filtered)} options in one FFT call!")
for K, C in zip(strikes_filtered[::10], prices_filtered[::10]):  # Print every 10th
    print(f"K={K:.2f}: C={C:.4f}")
```

**Aliasing and Truncation Errors** :

**Aliasing**: The FFT assumes the function is periodic - values wrap around. If your strike grid doesn't capture the "tails" properly, errors leak from one side to the other.

**Solution**: Make $N$ large enough and $\eta$ small enough so that $\psi(\nu_N) \approx 0$ (function has decayed to zero at the boundaries).

**Truncation**: We're integrating only up to $\nu_{\max} = \eta N$, not to infinity.

**Solution**: Choose $\eta N \gt 100$ to ensure we've captured most of the integral.

**Practical Parameter Selection** :

**Choosing $N$**:
- Start with $N = 2^{12} = 4096$ (good for most cases)
- Increase if you need finer strike spacing or wider range
- Must be a power of 2 for FFT

**Choosing $\eta$**:
- Typical: $\eta = 0.25$ (balances accuracy and domain coverage)
- Smaller $\eta$ → wider frequency range, better tail capture
- Larger $\eta$ → finer strike spacing

**Choosing Strike Range**:
- Log-strike range: $[-b, b]$ where $b = N\lambda/2 = \frac{\pi}{\eta}$
- For $\eta = 0.25$: $b \approx 12.6$ → strikes from $e^{-12.6}S_0$ to $e^{12.6}S_0$
- This is enormous! You'll only use a subset near ATM

**Validation**:

```python
# Compare FFT prices with Black-Scholes formula
from scipy.stats import norm

def black_scholes_call(S, K, r, sigma, T):
    d1 = (np.log(S/K) + (r + 0.5*sigma**2)*T) / (sigma*np.sqrt(T))
    d2 = d1 - sigma*np.sqrt(T)
    return S * norm.cdf(d1) - K * np.exp(-r*T) * norm.cdf(d2)

# Check ATM options
K_atm = 100
C_fft = prices_filtered[np.argmin(np.abs(strikes_filtered - K_atm))]
C_bs = black_scholes_call(S0, K_atm, r, sigma, T)

print(f"FFT price: {C_fft:.6f}")
print(f"BS price:  {C_bs:.6f}")
print(f"Error:     {abs(C_fft - C_bs):.8f}")
# Should be < 1e-4
```

**Performance Comparison (Qualitative)**:
- **Black–Scholes (closed form)**: O(1) per strike (fastest when available).
- **FFT**: O(N log N) for a grid of N log-strikes; returns prices for many strikes in one run.
- **Monte Carlo**: O(N_paths) per payoff per strike; shines for high-dimensional/path-dependent payoffs.
- **PDE grid**: solves a PDE once per maturity and gives a whole price surface in S, but is limited by dimension and boundary complexity.

**When to Use FFT**:
- ✅ European options, many strikes
- ✅ Models with closed-form $\phi(\omega)$ (Heston, Merton jump-diffusion, VG)
- ✅ Volatility surface construction
- ❌ Path-dependent options (Asian, lookback)
- ❌ American options (early exercise)
- ❌ Exotic payoffs without characteristic function

**Connection to Chapter 19**: Many jump-diffusion models (Merton, Kou, VG) have explicit characteristic functions, making transform methods (Carr–Madan, COS, etc.) natural tools for pricing Europeans across strikes.

### 18.2.3: COS Method (Brief) (1 page)

**Alternative Fourier Approach** (Fang–Oosterlee, 2008):
- **Idea**: Expand the discounted payoff in a Fourier-cosine series on a truncated log-return interval $[a, b]$ chosen to cover the bulk of the risk-neutral density.
- **Advantage**: For European options under affine/Lévy models with smooth densities, achieves spectral (geometric) convergence in $N$ — often dramatically fewer terms than Carr–Madan FFT for the same accuracy, with no damping parameter to tune.
- **Schematic formula** (with $x_0=\ln(S_0/K)$, $u_k = k\pi/(b-a)$, and $\sum'$ denoting the sum whose $k=0$ term carries an extra factor of $\tfrac{1}{2}$):

$$C \approx K e^{-rT} \sum_{k=0}^{N-1}{}^{\prime} \text{Re}\left[ \phi(u_k)\\, e^{i u_k (x_0 - a)} \right] U_k,$$

where $\phi$ is the characteristic function of the log-return $\ln(S_T/S_0)$ (under $\mathbb{Q}$) and $\{U_k\}$ are the cosine coefficients of the call payoff in moneyness, computable in closed form for vanilla options.
- **Integration domain**: typically $[a, b] = [c_1 - L\sqrt{c_2 + \sqrt{c_4}},\\, c_1 + L\sqrt{c_2 + \sqrt{c_4}}]$ with $c_n$ the $n$-th cumulant of $\ln(S_T/S_0)$ and $L \approx 8\text{–}10$.

**When to Use**: Same problems as Carr–Madan (Europeans under tractable characteristic functions); often preferred in research and high-accuracy production code.

**Reference**: Fang and Oosterlee (2008), "A Novel Pricing Method for European Options Based on Fourier-Cosine Series Expansions."

### 18.2.4: Connection to Chapter 19 (Jumps) (1 page)

**Preview**: Jump models (Merton, Kou, VG) have tractable $\phi(\omega)$; FFT is **the** standard method.

**Why**: Jumps make PDEs harder (integro-differential); MC slow for rare jumps; FFT is fast and exact.

**Example**: Merton jump-diffusion characteristic function:

$$\phi(\omega) = \exp\left(i\omega(r-\frac{1}{2}\sigma^2)T - \frac{1}{2}\sigma^2\omega^2 T + \lambda T(e^{i\omega\mu_J - \frac{1}{2}\sigma_J^2\omega^2} - 1)\right)$$

**Cross-reference**: Full treatment in Ch 19; FFT setup here enables jump pricing there.

---

### 🎯 Interview Checkpoint — Section 18.2: Transform Methods and FFT

**Quick Questions** (2-3 minutes each):
1. **Recall**: Why can we use FFT for option pricing? What's the key mathematical insight?
2. **Concept**: What is a characteristic function and how does it relate to risk-neutral density?
3. **Application**: When is FFT superior to Monte Carlo for option pricing?

**Whiteboard Challenge** (5-7 minutes):
- Explain the Carr-Madan approach: how does damping parameter α stabilize the Fourier transform?
- Hint: Integrability requires exponential damping; α > 0 for calls, α < 0 for puts.

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

## Section 18.3: Calibration and Implied Volatility (4-6 pages)

**Primary Sources**:
- Seydel Ch 1.10 (Calibration), Exercise 1.19 (Implied vol)
- Brandimarte Ch 3 (Root finding, Newton-Raphson)
- Numerical Recipes Ch 9 (Root finding), Ch 10 (Optimization)

<a id="section-18-2-implied-volatility"></a>

### 18.3.1: Implied Volatility Inversion (3 pages)

**Sources**: Seydel Exercise 1.19, Brandimarte Ch 3.4 (Newton, Brent), Numerical Recipes Ch 9

**Implied Volatility Inversion** :

**Definition**: The process of finding the volatility parameter $\sigma_{\text{impl}}$ that, when input into the Black-Scholes formula, produces a given market price. Formally, solve for $\sigma$ in:

$$C_{\text{BS}}(S, K, r, \sigma, T) = C_{\text{mkt}}$$

**The Problem**: In many markets, vanilla options are *quoted* in implied volatility rather than premium. Given a market price $C_{\text{mkt}}$, how do you find the volatility $\sigma_{\text{impl}}$ that makes Black–Scholes reproduce that price?

**The Intuition**: Think of implied volatility as "inverting" the Black-Scholes formula. You know the output (market price) and want to find the input (volatility) that produces it. This is like working backwards through a function - we need a root-finding algorithm!

**Why It Matters**:
- **Trading**: Options are quoted in vol, not price ("I'll sell you the 100 strike for 25 vol")
- **Volatility surface**: Build the entire surface $\sigma(K, T)$ from market prices
- **Model calibration**: First step before fitting advanced models (Heston, SABR)
- **Risk management**: Greeks depend on implied vol, not realized vol

**The Mathematical Problem**:

Find $\sigma_{\text{impl}}$ such that:

$$C_{\text{BS}}(S, K, r, \sigma_{\text{impl}}, T) = C_{\text{mkt}}$$

This is a root-finding problem: Find $\sigma$ where $f(\sigma) = C_{\text{BS}}(\sigma) - C_{\text{mkt}} = 0$.

**Newton-Raphson Method for Implied Volatility** :

**Definition**: An iterative root-finding algorithm that uses the derivative (vega) to rapidly converge to implied volatility. Starting from initial guess $\sigma_0$, iterate:

$$\sigma_{n+1} = \sigma_n - \frac{f(\sigma_n)}{f'(\sigma_n)} = \sigma_n - \frac{C_{\text{BS}}(\sigma_n) - C_{\text{mkt}}}{\text{Vega}(\sigma_n)}$$

where $\text{Vega}(\sigma) = \frac{\partial C_{\text{BS}}}{\partial \sigma} = S\sqrt{T}\phi(d_1)$.

**Why Newton Works Well for IV (and where it can fail)**:
1. **Monotonicity**: Vega is positive for non-expired options, so $C_{\text{BS}}(\sigma)$ is strictly increasing in $\sigma$.
2. **Smoothness**: $C_{\text{BS}}(\sigma)$ is smooth, so Newton has fast local (quadratic) convergence when vega is not too small.
3. **Caveat**: For deep ITM/OTM options or short maturities, vega can be tiny and Newton can take bad steps; production solvers typically use bracketing and a fallback (bisection/Brent).

**Convergence**: Typically 3-5 iterations for $10^{-6}$ accuracy (quadratic convergence rate).

**💡 Try It**: Implement Newton-Raphson for a call option with $S=100$, $K=100$, $r=0.05$, $T=1$, and $C_{\text{mkt}}=10.45$ — the answer is $\sigma_{\text{impl}}\approx 0.20$. Start with $\sigma_0 = 0.30$ (intentionally too high) and watch it converge in 2–3 iterations.

---

> **💡 Interview Spotlight — Solve for implied volatility using Newton-Raphson**
>
> **🎯 60-Second Answer**: **Implied volatility** σ_impl solves C_BS(σ)=C_market (invert Black–Scholes). **Newton-Raphson**: Iterate σ_{n+1}=σ_n - [C_BS(σ_n)-C_mkt]/Vega(σ_n), where Vega=S√T·ϕ(d₁)=∂C/∂σ. **Convergence**: When vega is not tiny and the initial guess is reasonable, Newton often converges in a few iterations. **Robustness**: In production, use safeguards—bracket σ and fall back to bisection/Brent if Newton steps leave the bracket or vega is too small. **Initial guess**: Brenner–Subrahmanyam σ₀≈√(2π/T)·C/S (ATM approximation).
>
> **📝 Whiteboard Derivation** (S=K=100, r=5%, T=1, C_mkt = USD 10.45 → σ_impl ≈ 0.20): 1. Start: `σ₀ = 0.30` (intentionally too high); 2. Compute: `C_BS(0.30) ≈ USD 14.23`, `Vega(0.30) ≈ 37.95` so `σ₁ = 0.30 - (14.23 - 10.45) / 37.95 ≈ 0.2004`; 3. Iterate: `C_BS(0.2004) ≈ USD 10.46`, `Vega(0.2004) ≈ 37.51` so `σ₂ = 0.2004 - (10.46 - 10.45) / 37.51 ≈ 0.2002`; 4. Converge: `σ₃ ≈ 0.2000`, so `σ_impl ≈ 0.20` (20% vol) ✓
>
> **✓ Sanity Checks**: IV should be positive (σ>0); call/put IVs should agree for the same (K,T) (European case); check no-arbitrage bounds and put–call parity before inverting.
>
> **⚠️ Production Gotcha**: **No-arbitrage bounds violated**. If the observed option price is below intrinsic value (stale quote, bad mid, or data error), any IV solver will behave badly (often pushing toward σ→0 for calls/puts). **Fix**: Check no-arb bounds *before* solving IV (e.g., $C\ge\max(S-Ke^{-rT},0)$ for European calls); if violated, treat the quote as bad data. Also solve with a bracketed σ-range to avoid pathological steps.

---

**The Derivative (Vega)**:

$$\text{Vega} = \frac{\partial C}{\partial \sigma} = S\sqrt{T}\phi(d_1)$$

where $\phi$ is the standard normal PDF.

**Why vega is simple**: It doesn't involve $\frac{\partial d_1}{\partial \sigma}$ or $\frac{\partial d_2}{\partial \sigma}$ - those terms miraculously cancel out!

**Initial Guess**: Use the **Brenner-Subrahmanyam approximation** (ATM rule of thumb):

$$\sigma_0 \approx \sqrt{\frac{2\pi}{T}} \cdot \frac{C_{\text{mkt}}}{S}$$

This is a convenient starting point near-the-money; still use safeguards.

**Convergence**: Typically 3-5 iterations for $10^{-6}$ accuracy.

**Complete Implementation**:

```python
import numpy as np
from scipy.stats import norm

def black_scholes_call(S, K, r, sigma, T):
    """Black-Scholes call price"""
    d1 = (np.log(S/K) + (r + 0.5*sigma**2)*T) / (sigma*np.sqrt(T))
    d2 = d1 - sigma*np.sqrt(T)
    return S * norm.cdf(d1) - K * np.exp(-r*T) * norm.cdf(d2)

def vega(S, K, r, sigma, T):
    """Vega (derivative of price w.r.t. sigma)"""
    d1 = (np.log(S/K) + (r + 0.5*sigma**2)*T) / (sigma*np.sqrt(T))
    return S * np.sqrt(T) * norm.pdf(d1)

def implied_volatility_newton(C_market, S, K, r, T, tol=1e-6, max_iter=100):
    """
    Compute implied volatility using Newton-Raphson
    
    Parameters:
    -----------
    C_market : float, market price of call option
    S, K, r, T : float, Black-Scholes parameters
    tol : float, convergence tolerance
    max_iter : int, maximum iterations
    
    Returns:
    --------
    sigma_impl : float, implied volatility
    """
    
    # Step 1: Safeguards - check intrinsic value
    intrinsic = max(S - K*np.exp(-r*T), 0)
    if C_market < intrinsic:
        raise ValueError(f"Market price {C_market} below intrinsic value {intrinsic}")
    
    # Step 2: Initial guess (Brenner-Subrahmanyam)
    sigma = np.sqrt(2*np.pi/T) * (C_market / S)
    sigma = max(0.01, min(sigma, 3.0))  # Clamp to reasonable range
    
    # Step 3: Newton-Raphson iteration
    for iteration in range(max_iter):
        # Compute price and vega at current sigma
        C_bs = black_scholes_call(S, K, r, sigma, T)
        v = vega(S, K, r, sigma, T)
        
        # Check convergence
        diff = C_bs - C_market
        if abs(diff) < tol:
            return sigma
        
        # Check if vega is too small (near expiry or deep OTM/ITM)
        if v < 1e-10:
            raise ValueError("Vega too small, Newton-Raphson unstable")
        
        # Newton update
        sigma = sigma - diff / v
        
        # Keep sigma in reasonable bounds
        sigma = max(0.001, min(sigma, 3.0))
    
    raise ValueError(f"Failed to converge after {max_iter} iterations")

# Example usage
S, K, r, T = 100, 100, 0.05, 1.0
C_market = 10.45

sigma_impl = implied_volatility_newton(C_market, S, K, r, T)
print(f"Implied volatility: {sigma_impl:.4f} ({sigma_impl*100:.2f}%)")

# Verify
C_check = black_scholes_call(S, K, r, sigma_impl, T)
print(f"Market price: {C_market:.4f}")
print(f"BS price:     {C_check:.4f}")
print(f"Error:        {abs(C_check - C_market):.8f}")
```

**Brent's Method** :

**When Newton Fails**: Near expiry or for deep OTM options, vega can be tiny → Newton becomes unstable.

**The Solution**: Brent's method combines:
1. **Bisection**: Guaranteed convergence (but slow)
2. **Secant method**: Fast when close to root
3. **Inverse quadratic interpolation**: Even faster when very close

**Advantages**:
- ✅ Guaranteed convergence (requires bracketing)
- ✅ No derivative needed
- ✅ Robust to edge cases

**Disadvantages**:
- ❌ Slower than Newton when Newton works
- ❌ Requires initial bracket $[\sigma_{\min}, \sigma_{\max}]$

**Implementation**:
```python
from scipy.optimize import brentq

def implied_volatility_brent(C_market, S, K, r, T):
    """Compute implied volatility using Brent's method"""
    
    # Objective function (root when = 0)
    def objective(sigma):
        return black_scholes_call(S, K, r, sigma, T) - C_market
    
    # Find a bracket where objective changes sign
    sigma_min, sigma_max = 0.001, 3.0
    
    try:
        sigma_impl = brentq(objective, sigma_min, sigma_max, xtol=1e-6)
        return sigma_impl
    except ValueError:
        raise ValueError("Failed to find bracket for Brent's method")

# Use this as fallback when Newton fails
try:
    sigma = implied_volatility_newton(C_market, S, K, r, T)
except:
    sigma = implied_volatility_brent(C_market, S, K, r, T)
```

**Practical Safeguards**:

**1. Arbitrage Check**:
```python
# Call must be worth at least intrinsic value
intrinsic = max(S - K*np.exp(-r*T), 0)
if C_market < intrinsic - 1e-10:
    raise ValueError("Arbitrage violation: price below intrinsic")
```

**2. Bounds Check**:
```python
# Volatility must be in reasonable range
if sigma < 0.001 or sigma > 3.0:
    warnings.warn(f"Implied vol {sigma} outside normal range")
```

**3. Convergence Check**:
```python
# Verify the solution actually works
C_verify = black_scholes_call(S, K, r, sigma_impl, T)
if abs(C_verify - C_market) > 1e-4:
    raise ValueError(f"Solution not accurate: error = {abs(C_verify - C_market)}")
```

**Edge Cases to Handle**:

**Deep ITM**: $C \approx S - Ke^{-rT}$ (all intrinsic)
- Implied vol is ill-defined (price insensitive to vol)
- **Solution**: Return NaN or use a different model

**Near Expiry**: $T \to 0$, vega $\to 0$
- Newton-Raphson becomes unstable
- **Solution**: Use Brent's method or asymptotic formulas

**Wide Bid-Ask**: Market quote is $[9.80, 10.20]$
- Which price to use for implied vol?
- **Solution 1**: Use mid-price $(9.80 + 10.20)/2 = 10.00$
- **Solution 2**: Compute IV for both, report range

**Zero Intrinsic Value**: Far OTM option worth nearly zero
- Numerical precision issues
- **Solution**: Set minimum price threshold (e.g., \$0.01)

**Worked Example**: Building a Volatility Smile

```python
# Market data for SPY options, T=30 days
strikes = np.array([380, 390, 400, 410, 420])
market_prices = np.array([22.50, 14.20, 8.50, 4.30, 1.80])

S0, r, T = 400, 0.04, 30/365

# Compute implied vols
implied_vols = []
for K, C_mkt in zip(strikes, market_prices):
    try:
        sigma = implied_volatility_newton(C_mkt, S0, K, r, T)
        implied_vols.append(sigma)
    except:
        # Fallback to Brent
        sigma = implied_volatility_brent(C_mkt, S0, K, r, T)
        implied_vols.append(sigma)

# Display volatility smile
import matplotlib.pyplot as plt
plt.plot(strikes, np.array(implied_vols)*100, 'o-')
plt.xlabel('Strike')
plt.ylabel('Implied Volatility (%)')
plt.title('SPY Volatility Smile (30 days)')
plt.grid(True)
plt.show()

# Notice the "smile" shape - OTM puts and calls have higher implied vol!
```

**Performance Tips**:

1. **Vectorize**: Compute many IVs at once using NumPy
2. **Cache**: If computing Greeks, save the final $\sigma$ for each option
3. **Warm start**: When updating, use previous day's IV as initial guess

**🎯 Real-World Impact**: A market maker needs to convert between price and vol thousands of times per second. Efficient IV calculation is critical for high-frequency trading!

<a id="section-18-3-calibration-basics"></a>

### 18.3.2: Model Calibration to Market Data (2 pages)

**Sources**: Seydel Ch 1.10 (Calibration framework), Numerical Recipes Ch 10 (Optimization), Brandimarte Ch 3

**The Problem**: You've built a fancy model (Heston, Merton jump-diffusion, etc.) with 5-10 parameters. But which parameter values match the market? You need to find the "best fit" parameters that make your model prices match observed option prices as closely as possible.

**The Intuition**: Think of calibration like tuning a musical instrument. You have several knobs to turn (the parameters), and you want the output (model prices) to match the target (market prices) as closely as possible. This is an optimization problem!

**Why This Matters**: A mis-calibrated model is worse than useless - it gives you false confidence. Proper calibration is essential for pricing exotic options, computing Greeks, and risk management.

**The Goal** : Find model parameters $\theta = (\theta_1, \ldots, \theta_p)$ that minimize the difference between model and market prices.

**Objective Function** :

**Standard approach** (least squares in price space):

$$\min_{\theta} \sum_{i=1}^{N} w_i \left(C_{\text{mkt}}^{(i)} - C_{\text{model}}^{(i)}(\theta)\right)^2$$

where:
- $C_{\text{mkt}}^{(i)}$ is the $i$-th observed market price
- $C_{\text{model}}^{(i)}(\theta)$ is the corresponding model price
- $w_i$ are weights (discussed below)

**Better approach** (least squares in vol space):

$$\min_{\theta} \sum_{i=1}^{N} w_i \left(\sigma_{\text{mkt}}^{(i)} - \sigma_{\text{model}}^{(i)}(\theta)\right)^2$$

**Why vol space is better**: Implied vols are more stable and comparable across strikes than prices.

**Choosing Weights $w_i$**:

1. **Equal weights**: $w_i = 1$ (simple, but a 1¢ price move at an OTM 1¢ option counts the same as a 1¢ move on a USD 50 ATM option).
2. **Vega-weighting (price-to-vol conversion)**: $w_i = 1/\nu_i^2$. Since $dC \approx \nu\\, d\sigma$, weighted price-LS with $w_i=1/\nu_i^2$ is approximately equivalent to least squares in vol space — useful when you specifically want a vol-space objective while pricing in price-space.
3. **Inverse bid-ask**: $w_i = 1/\mathrm{spread}_i^2$ (deemphasize wide-quote / illiquid options).
4. **Volume weighting**: $w_i \propto \mathrm{volume}_i$ (focus on actively traded strikes).

**Practical choice**: Combine a price-to-vol scaling with a liquidity/quality weight, e.g., $w_i = 1/(\nu_i^2\\,\mathrm{spread}_i^2)$, then sanity-check that the weighting is not dominated by a handful of points.

**Optimization Methods**:

**1. Levenberg-Marquardt** (for smooth objectives):
- Combines Gauss-Newton (fast) with gradient descent (robust)
- Best for: 3-5 parameters, smooth objective
- Requires: Good initial guess
- **Implementation**: `scipy.optimize.least_squares`

**2. Global Optimizers** (for rough objectives):
- **Differential Evolution**: Population-based, no gradients needed
- **Particle Swarm**: Similar but faster convergence
- Best for: First-time calibration, many local minima
- **Implementation**: `scipy.optimize.differential_evolution`

**3. Gradient-Based** (for many parameters):
- Use adjoint method (Section 18.1.4) to compute gradients
- Best for: 10+ parameters, expensive model evaluation
- Fastest when gradients are available

**Practical Calibration Workflow**:

```python
from scipy.optimize import differential_evolution, least_squares
import numpy as np

def calibrate_model(market_data, initial_guess, bounds):
    """
    Calibrate model to market option prices
    
    Parameters:
    -----------
    market_data : list of (K, T, C_market, weight)
    initial_guess : array, initial parameter values
    bounds : list of (min, max) for each parameter
    
    Returns:
    --------
    theta_optimal : array, calibrated parameters
    """
    
    def objective(theta):
        """Weighted least squares objective"""
        total_error = 0
        for K, T, C_market, weight in market_data:
            # Price option with model (e.g., FFT for Heston)
            C_model = price_option_model(K, T, theta)
            error = (C_model - C_market)**2
            total_error += weight * error
        return total_error
    
    # Step 1: Global search to find basin
    result_global = differential_evolution(objective, bounds, maxiter=100)
    
    # Step 2: Local refinement
    result_local = least_squares(
        lambda theta: np.array([
            np.sqrt(weight) * (price_option_model(K, T, theta) - C_market)
            for K, T, C_market, weight in market_data
        ]),
        x0=result_global.x,
        bounds=([b[0] for b in bounds], [b[1] for b in bounds])
    )
    
    return result_local.x
```

**Example Usage**:

```python
# Example: Calibrate Heston model
# Parameters: v0, kappa, theta, sigma_v, rho
market_data = [
    # (Strike, Maturity, Market Price, Weight)
    (95, 0.25, 8.50, 1.0),
    (100, 0.25, 5.20, 1.0),
    # ... more options ...
]

bounds = [
    (0.01, 0.5),   # v0 (initial variance)
    (0.1, 5.0),    # kappa (mean reversion)
    (0.01, 0.5),   # theta (long-run variance)
    (0.1, 1.0),    # sigma_v (vol of vol)
    (-0.9, 0.9)    # rho (correlation)
]

initial_guess = [0.04, 2.0, 0.04, 0.3, -0.5]

theta_calibrated = calibrate_model(market_data, initial_guess, bounds)
print(f"Calibrated parameters: {theta_calibrated}")
```

---

> **💡 Interview Spotlight — Describe the model calibration workflow and objective function design**
>
> **🎯 60-Second Answer**: **Model calibration** finds parameters θ (e.g., Heston: κ, θ, ν₀, ρ, ξ) that minimize error between model and market prices. **Objective**: minimize Σᵢwᵢ(σ_mkt^(i)-σ_model^(i)(θ))² (least squares in vol space is often more scale-invariant than price space). **Weights**: choose wᵢ to reflect reliability/liquidity (common choices: vega weights, inverse bid–ask spread weights, or hybrids). **Workflow**: (1) Global search (e.g., differential evolution) to find a good basin; (2) local refinement (least-squares / LM) for speed and precision. **Constraints**: impose sensible bounds; decide whether to enforce conditions like Feller as hard constraints or soft penalties; and always check that the calibrated surface is free of obvious static arbitrage (monotonicity/convexity in strike, calendar monotonicity).
>
> **📝 Whiteboard Derivation** (4 steps for Heston calibration): 1. **Data**: N market options (Kᵢ, Tᵢ, σ_mkt^(i)); Heston parameters θ=(κ, θ_bar, ν₀, ρ, ξ). 2. **Objective**: f(θ)=Σᵢwᵢ·[σ_mkt^(i)-IV(C_model(Kᵢ,Tᵢ;θ))]². 3. **Optimize**: Global search → θ₀; local least-squares → θ*. 4. **Validate**: Check stability (small data perturbations don’t cause big θ jumps) and static arbitrage (butterflies/calendar) on the fitted surface. ✓
>
> **✓ Sanity Checks**: Calibrated vol surface should be smooth (no spikes); extrapolation should be reasonable (wings don’t blow up); stability: recalibrate with small perturbations to the input quotes and ensure θ does not jump; arbitrage checks: butterflies ≥0, calendar monotonicity holds (or violations are understood/penalized).
>
> **⚠️ Production Gotcha**: **Overfitting calibration to illiquid quotes makes parameters unstable**. If you calibrate to many strikes/maturities using equal weights and unreliable mids (wide spreads, stale quotes), the optimizer can chase noise. The result may “fit” ATM while producing erratic wings and unstable parameters—dangerous if you price/hedge exotics off the wings. **Fix**: (1) Weight by liquidity (e.g., inverse spread, vega-based weights), (2) focus on a liquid region, (3) regularize parameter moves (e.g., Tikhonov penalty toward a prior/day-1 parameters), and (4) validate out-of-sample (holdout set) and via stability tests.

---

**Constraints and Regularization**:

**No-Arbitrage Constraints**:
- $\sigma(K, T) \gt 0$ for all strikes
- **Calendar arbitrage**: $C(K, T_1) \leq C(K, T_2)$ for $T_1 \lt T_2$
- **Butterfly arbitrage**: Convexity in strike space

**Implementation**: Add penalties to objective:
```python
def objective_with_constraints(theta):
    base_error = objective(theta)
    
    # Penalty for negative variance
    penalty = 0
    if theta[0] < 0:  # v0 must be positive
        penalty += 1000 * theta[0]**2
    
    # Optional penalty for Feller condition violation (CIR variance): 2*kappa*theta >= sigma_v^2
    if 2*theta[1]*theta[2] < theta[3]**2:  # 2*kappa*theta >= sigma_v^2
        penalty += 1000
    
    return base_error + penalty
```

**Regularization** (prevent overfitting):

$$\min_{\theta} \sum_{i=1}^{N} w_i (C_{\text{mkt}}^{(i)} - C_{\text{model}}^{(i)})^2 + \lambda \\|\theta - \theta_{\text{prior}}\\|^2$$

where $\lambda$ controls how much we penalize deviations from prior beliefs.

**Validation**:

**1. In-Sample Fit**:
```python
# Compute RMSE and max error
errors = [C_model(K, T, theta) - C_market for K, T, C_market in data]
rmse = np.sqrt(np.mean(np.array(errors)**2))
max_error = np.max(np.abs(errors))

print(f"RMSE: {rmse:.4f}")
print(f"Max error: {max_error:.4f}")
# Good calibration: RMSE < 0.10, max_error < 0.50
```

**2. Out-of-Sample Test**:
```python
# Test on options not used in calibration
test_data = get_test_options()
test_errors = [C_model(K, T, theta) - C_market for K, T, C_market in test_data]
test_rmse = np.sqrt(np.mean(np.array(test_errors)**2))

if test_rmse > 2 * rmse:
    print("Warning: Overfitting detected!")
```

**3. Stability Test**:
```python
# Perturb market prices by bid-ask spread
perturbed_data = add_noise_to_prices(market_data, noise_level=0.01)
theta_perturbed = calibrate_model(perturbed_data, initial_guess, bounds)

parameter_change = np.max(np.abs(theta_perturbed - theta_calibrated) / theta_calibrated)
if parameter_change > 0.1:
    print("Warning: Calibration is unstable!")
```

**Arbitrage-Free Volatility Surface** :

After calibration, construct a smooth implied vol surface:
1. Calibrate model to market options
2. Generate dense grid of $(K, T)$ points
3. Price model options on this grid
4. Invert to implied vols
5. Interpolate with monotone convex splines

**Connection to Chapter 23**: This section provides the numerical mechanics. Chapter 23 covers the full calibration workflow including:
- Dealing with missing data
- Handling corporate actions (dividends, splits)
- Real-time updating
- Model risk assessment
- Production system architecture

**🎯 Practical Tip**: Always start with global optimization (differential evolution) to find the basin, then refine with local methods (Levenberg-Marquardt). This two-stage approach is much more robust than either alone!

### 18.3.3: Practical Tips (1 page)

**Numerical Stability**:
- Use log-price grids to avoid $S \to 0$ issues
- Scale parameters to $O(1)$ (e.g., $\tilde{\sigma} = \sigma/\sigma_{\text{ref}}$)
- Check condition numbers of Jacobian matrices

**Performance**:
- Vectorize in Python/MATLAB for MC and FFT
- Parallelize MC across paths (embarrassingly parallel)
- Cache expensive computations (e.g., characteristic functions)

**Debugging**:
- Cross-validate: PDE vs MC vs tree vs closed-form (where available)
- Test limits: $\sigma \to 0$ (deterministic), $T \to 0$ (intrinsic value)
- Check Greeks: Finite difference vs analytical should agree

**Reproducibility**:
- Set random seeds for MC
- Document versions of libraries (NumPy, SciPy, etc.)
- Store calibration results with timestamps

---

### 🎯 Interview Checkpoint — Section 18.3: Calibration and Implied Volatility

**Quick Questions** (2-3 minutes each):
1. **Recall**: What is implied volatility and how do you compute it?
2. **Concept**: Why do we use vega-weighted least squares for calibration?
3. **Application**: What are typical regularization techniques to prevent overfitting?

**Whiteboard Challenge** (5-7 minutes):
- Set up Newton-Raphson to solve C(σ) = C_market for implied volatility.
- Hint: Iteration σ_{n+1} = σ_n - (C(σ_n) - C_market)/vega(σ_n), use Black-Scholes vega.

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

## Section 18.4: Method Comparison and Validation (3-4 pages)

**Sources**: Seydel Ch 4.9 (Comparing algorithms, efficiency), Duffy (throughout for validation examples)

### 18.4.1: Cross-Method Validation Framework

**The Problem**: You've just implemented a new pricing method. How do you know it's correct? One wrong sign or missing factor of 2 can give you completely wrong answers. You need a systematic way to validate your implementation.

**The Gold Standard**: **Multiple independent methods should agree** (within expected numerical/statistical errors).

**The Intuition**: Think of it like checking your work in school. If you solve a math problem three different ways and get three different answers, at least one (probably all!) are wrong. Only when multiple independent approaches agree can you have confidence in the result.

**Why This Matters**: A bug in your pricing code can cost millions. Banks have lost fortunes due to pricing errors. Systematic validation isn't optional - it's essential!

**Validation Matrix**:
| Method | European Call | American Put | Barrier Option | Asian Option |
|--------|---------------|--------------|----------------|--------------|
| Closed-form | ✓ (benchmark) | ✗ | ✓ (some) | ✗ |
| Binomial tree | ✓ | ✓ | ✓ | ✗ |
| PDE (CN) | ✓ | ✓ | ✓ | ✗ |
| MC (standard) | ✓ | ✗ | ✓ | ✓ |
| MC (LSM) | ✗ | ✓ | ✗ | ✗ |
| FFT | ✓ | ✗ | ✗ | ✗ |

**Cross-Check Procedure**:

**Step 1**: Start with analytical formulas (when available)
```python
# European call - use Black-Scholes as benchmark
V_analytical = black_scholes_call(S, K, r, sigma, T)
```

**Step 2**: Price with binomial tree (large $n$)
```python
V_tree = binomial_tree_price(S, K, r, sigma, T, n=1000)
error_tree = abs(V_tree - V_analytical) / V_analytical
print(f"Tree error: {error_tree:.2%}")  # Should be < 0.1%
```

**Step 3**: Price with PDE (fine grid)
```python
V_pde = crank_nicolson_price(S, K, r, sigma, T, N_S=200, N_T=100)
error_pde = abs(V_pde - V_analytical) / V_analytical
print(f"PDE error: {error_pde:.2%}")  # Should be < 0.1%
```

**Step 4**: Price with Monte Carlo (large $N$, variance reduction)
```python
V_mc, std_error = monte_carlo_price(S, K, r, sigma, T, N=100000)
z_score = abs(V_mc - V_analytical) / std_error
print(f"MC z-score: {z_score:.2f}")  # Should be < 2 (95% confidence)
```

**Step 5**: Cross-compare
```python
# All methods should agree within tolerance
assert abs(V_tree - V_analytical) < 0.01 * V_analytical
assert abs(V_pde - V_analytical) < 0.01 * V_analytical
assert abs(V_mc - V_analytical) < 3 * std_error  # 99.7% confidence
```

**Tolerance Guidelines**:
- **European options**: $\frac{|V_{\text{numerical}} - V_{\text{BS}}|}{V_{\text{BS}}} \lt 0.1\\%$ (very tight!)
- **American options**: Tree vs PDE should agree < 0.5%
- **Path-dependent**: MC confidence interval should contain PDE/tree result
- **Exotics**: Methods should agree < 1% (looser due to complexity)

---

> **💡 Interview Spotlight — Describe cross-method validation for numerical pricing and Greeks**
>
> **🎯 60-Second Answer**: **Cross-method validation** checks pricing/Greeks by computing with multiple independent methods; agreement within tolerances implies correctness. **Workflow**: (1) **Analytical benchmark** (Black-Scholes for European options) as gold standard; (2) **Binomial tree** (n=1000 steps) → should match BS to 0.1%; (3) **PDE (Crank-Nicolson)** with fine grid (200×100) → should match BS to 0.1%; (4) **Monte Carlo** (100K paths + variance reduction) → should match within 3σ (99.7% confidence); (5) **Cross-compare**: If all 4 methods agree, high confidence. **Key**: Each method has different error sources (tree: discretization; PDE: truncation; MC: statistical) → independent bugs unlikely to cancel. **Failure mode**: If methods disagree >1%, implementation bug or insufficient convergence.
>
> **📝 Whiteboard Derivation** (4 steps for European call validation): 1. **Analytical**: `V_BS = S0 Phi(d1) - K e^{-rT} Phi(d2) = 10.4506` (S=100, K=100, r=5%, sigma=20%, T=1); 2. **Tree**: `V_tree(n=1000) = 10.4521` so error = `|10.4521 - 10.4506| / 10.4506 = 0.014%`; 3. **PDE**: `V_CN(200x100) = 10.4498` so error = 0.008%; 4. **MC**: `V_MC(100K) = 10.45 +/- 0.03` so `z = (10.45 - 10.4506)/0.03 = 0.02 < 2`; all agree -> validated
>
> **✓ Sanity Checks**: European: all methods should match BS <0.1%; American put: tree/PDE should agree <0.5% (no closed form); barrier: PDE/MC agree <1% (tree may have discretization issues near barrier); Greeks: finite diff Delta vs analytic (Black-Scholes) <1%; Gamma: more sensitive, <5% acceptable; Vega: <2%
>
> **⚠️ Production Gotcha**: **Validating only vanillas can hide bugs that appear on exotics**. A PDE pricer can match Black–Scholes on European calls yet still be wrong for barriers/Americans if the boundary condition or exercise/knock-out handling is buggy. **Fix**: (1) Build a validation matrix across payoff families (vanilla, American, barrier, Asian) and validate against *multiple* independent methods, (2) validate Greeks (they are more sensitive to subtle bugs), and (3) run regression tests so pricing changes are caught immediately.

---

**Complete Example**: European Put Validation

```python
def validate_european_put():
    """Comprehensive validation of European put pricing"""
    # Setup
    S, K, r, sigma, T = 100, 100, 0.05, 0.30, 1.0
    
    # Method 1: Analytical (benchmark)
    V_bs = black_scholes_put(S, K, r, sigma, T)
    print(f"Black-Scholes: {V_bs:.6f}")
    
    # Method 2: Binomial tree
    V_tree = binomial_tree_put(S, K, r, sigma, T, n=1000)
    err_tree = abs(V_tree - V_bs) / V_bs
    print(f"Tree (n=1000): {V_tree:.6f} (error: {err_tree:.2%})")
    
    # Method 3: PDE (Crank-Nicolson)
    V_pde = crank_nicolson_put(S, K, r, sigma, T, N_S=100, N_T=50)
    err_pde = abs(V_pde - V_bs) / V_bs
    print(f"PDE (100x50):  {V_pde:.6f} (error: {err_pde:.2%})")
    
    # Method 4: Monte Carlo
    V_mc, std_err = monte_carlo_put(S, K, r, sigma, T, N=100000)
    z_score = abs(V_mc - V_bs) / std_err
    print(f"MC (N=100k):   {V_mc:.6f} ± {1.96*std_err:.6f} (z={z_score:.2f})")
    
    # Validation checks
    assert err_tree < 0.001, "Tree error too large"
    assert err_pde < 0.001, "PDE error too large"
    assert z_score < 2.0, "MC result outside 95% confidence"
    
    print("✓ All methods agree within tolerance!")

# Expected output (S=K=100, r=5%, σ=30%, T=1 → BS put ≈ 9.354):
# Black-Scholes: 9.354
# Tree (n=1000): 9.351 (error: 0.03%)
# PDE (100x50):  9.353 (error: 0.01%)
# MC (N=100k):   9.357 ± 0.030 (z=0.10)
# ✓ All methods agree within tolerance!
```

### 18.4.2: Convergence Analysis

**The Problem**: Even if your method "works," is it converging at the right rate? A first-order method should reduce error by 2x when you double the grid; a second-order method should reduce error by 4x. If you're not seeing this, something's wrong!

**For Binomial Trees**:

Expected convergence: $O(1/\sqrt{n})$ for CRR
```python
def convergence_study_tree():
    n_values = [50, 100, 200, 400, 800, 1600]
    V_exact = black_scholes_call(S, K, r, sigma, T)
    
    errors = []
    for n in n_values:
        V_tree = binomial_tree(S, K, r, sigma, T, n)
        error = abs(V_tree - V_exact)
        errors.append(error)
    
    # Plot on log-log scale
    plt.loglog(n_values, errors, 'o-', label='CRR Tree')
    plt.loglog(n_values, [errors[0] * (n_values[0]/n)**0.5 for n in n_values], 
               '--', label='O(1/√n) reference')
    plt.xlabel('Number of steps n')
    plt.ylabel('Absolute error')
    plt.legend()
    plt.grid(True)
    plt.show()
    
    # Check convergence rate
    slope = np.polyfit(np.log(n_values), np.log(errors), 1)[0]
    print(f"Convergence rate: {-slope:.2f} (expect 0.5)")
```

**For PDE Methods**:

Expected convergence: $O((\Delta S)^2 + (\Delta t)^2)$ for Crank-Nicolson
```python
def convergence_study_pde():
    N_values = [25, 50, 100, 200, 400]
    V_exact = black_scholes_call(S, K, r, sigma, T)
    
    errors = []
    for N in N_values:
        V_pde = crank_nicolson(S, K, r, sigma, T, N_S=N, N_T=N//2)
        error = abs(V_pde - V_exact)
        errors.append(error)
    
    # Plot and check second-order convergence
    plt.loglog(N_values, errors, 'o-', label='Crank-Nicolson')
    plt.loglog(N_values, [errors[0] * (N_values[0]/N)**2 for N in N_values],
               '--', label='O(N^{-2}) reference')
    plt.xlabel('Grid points N')
    plt.ylabel('Absolute error')
    plt.legend()
    plt.show()
    
    # Check convergence rate
    slope = np.polyfit(np.log(N_values), np.log(errors), 1)[0]
    print(f"Convergence rate: {-slope:.2f} (expect 2.0)")
```

**For Monte Carlo**:

Expected convergence: $O(1/\sqrt{N})$ (Central Limit Theorem)
```python
def convergence_study_mc():
    N_values = [1000, 5000, 10000, 50000, 100000, 500000]
    V_exact = black_scholes_call(S, K, r, sigma, T)
    
    std_errors = []
    for N in N_values:
        # Run MC multiple times to estimate standard error
        prices = [monte_carlo(S, K, r, sigma, T, N)[0] for _ in range(20)]
        std_err = np.std(prices) / np.sqrt(20)
        std_errors.append(std_err)
    
    # Plot standard error vs 1/sqrt(N)
    plt.loglog(N_values, std_errors, 'o-', label='Monte Carlo')
    plt.loglog(N_values, [std_errors[0] * np.sqrt(N_values[0]/N) for N in N_values],
               '--', label='O(1/√N) reference')
    plt.xlabel('Number of samples N')
    plt.ylabel('Standard error')
    plt.legend()
    plt.show()
```

### 18.4.3: Sanity Checks (Built-In Validators)

**The Problem**: Even simple bugs can produce results that "look reasonable" but are totally wrong. You need automated checks that catch these errors immediately.

**No-Arbitrage Checks**:

```python
def check_no_arbitrage(S, K, r, T, C, P):
    """Validate option prices satisfy no-arbitrage conditions"""
    
    # Lower bounds
    call_lower = max(S - K*np.exp(-r*T), 0)
    put_lower = max(K*np.exp(-r*T) - S, 0)
    
    assert C >= call_lower - 1e-10, f"Call below lower bound: {C} < {call_lower}"
    assert P >= put_lower - 1e-10, f"Put below lower bound: {P} < {put_lower}"
    
    # Upper bounds
    assert C <= S, f"Call above upper bound: {C} > {S}"
    assert P <= K*np.exp(-r*T), f"Put above upper bound"
    
    # Put-call parity
    parity_lhs = C - P
    parity_rhs = S - K*np.exp(-r*T)
    assert abs(parity_lhs - parity_rhs) < 0.01, \
        f"Put-call parity violated: {parity_lhs:.4f} != {parity_rhs:.4f}"
    
    print("✓ No-arbitrage checks passed")
```

**Monotonicity Checks**:

```python
def check_monotonicity(price_function, S, K, r, sigma, T):
    """Verify option price is monotonic in spot price"""
    S_values = np.linspace(0.5*S, 1.5*S, 20)
    prices = [price_function(S_val, K, r, sigma, T) for S_val in S_values]
    
    # Check prices are increasing (for calls)
    diffs = np.diff(prices)
    assert all(diffs >= -1e-6), "Call price not monotonic in S!"
    
    # Check delta is in [0, 1]
    deltas = np.gradient(prices, S_values)
    assert all((deltas >= -1e-6) & (deltas <= 1 + 1e-6)), "Delta out of bounds!"
    
    print("✓ Monotonicity checks passed")
```

**Limiting Behavior**:

```python
def check_limits(price_function, S, K, r, sigma, T):
    """Test limiting cases"""
    
    # As sigma -> 0, call -> max(S - K*exp(-rT), 0)
    C_low_vol = price_function(S, K, r, 0.001, T)
    intrinsic = max(S - K*np.exp(-r*T), 0)
    assert abs(C_low_vol - intrinsic) < 0.01, "Low vol limit failed"
    
    # As T -> 0, call -> max(S - K, 0)
    C_short_T = price_function(S, K, r, sigma, 0.001)
    payoff = max(S - K, 0)
    assert abs(C_short_T - payoff) < 0.10, "Short maturity limit failed"
    
    # As S -> 0, call -> 0
    C_zero_S = price_function(0.01, K, r, sigma, T)
    assert C_zero_S < 0.01, "Zero stock price limit failed"
    
    print("✓ Limiting behavior checks passed")
```

**American-Specific Checks**:

```python
def check_american_put(V_am, V_eu, S, K):
    """Validate American put properties"""
    
    # American >= European
    assert V_am >= V_eu - 1e-6, "American < European!"
    
    # American >= intrinsic
    intrinsic = max(K - S, 0)
    assert V_am >= intrinsic - 1e-6, "American below intrinsic!"
    
    # Early exercise premium is reasonable
    premium = V_am - V_eu
    assert premium < K, "Early exercise premium too large!"
    
    print("✓ American option checks passed")
```

**Complete Validation Suite**:

```python
def validate_pricer(price_function, option_type='call'):
    """Comprehensive validation suite for option pricer"""
    
    print("="*60)
    print(f"Validating {option_type} pricer...")
    print("="*60)
    
    S, K, r, sigma, T = 100, 100, 0.05, 0.25, 1.0
    
    # Test 1: Compare with analytical
    V_test = price_function(S, K, r, sigma, T)
    V_analytical = black_scholes_call(S, K, r, sigma, T)
    error = abs(V_test - V_analytical) / V_analytical
    print(f"1. Analytical comparison: error = {error:.2%}")
    assert error < 0.01, "Error too large vs analytical"
    
    # Test 2: No-arbitrage checks
    print("2. No-arbitrage checks...")
    C = price_function(S, K, r, sigma, T)
    P = black_scholes_put(S, K, r, sigma, T)  # Assume put pricer exists
    check_no_arbitrage(S, K, r, T, C, P)
    
    # Test 3: Monotonicity
    print("3. Monotonicity checks...")
    check_monotonicity(price_function, S, K, r, sigma, T)
    
    # Test 4: Limiting behavior
    print("4. Limiting behavior...")
    check_limits(price_function, S, K, r, sigma, T)
    
    # Test 5: Convergence
    print("5. Convergence analysis...")
    # Run convergence study...
    
    print("="*60)
    print("✓✓✓ ALL VALIDATION TESTS PASSED ✓✓✓")
    print("="*60)

# Use this for every pricer you implement!
validate_pricer(my_new_pricer, option_type='call')
```

**🎯 Real-World Practice**: At investment banks, every new pricing model must pass a validation suite with hundreds of tests before it can be used in production. Failed validation = no deployment!

---

### 🎯 Interview Checkpoint — Section 18.4: Method Comparison and Validation

**Quick Questions** (2-3 minutes each):
1. **Recall**: What are the four validation methods for a new pricer?
2. **Concept**: Why is cross-method validation better than just comparing to market prices?
3. **Application**: How do you validate a Monte Carlo pricer for exotic options?

**Whiteboard Challenge** (5-7 minutes):
- Design a validation suite for a new Asian option pricer: What tests would you run?
- Hint: Analytical limits (continuous monitoring), benchmarks (discrete Asian), convergence tests (N_paths, N_steps).

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

## Section 18.5: Summary and Decision Framework (2 pages)

### Method Selection Guide

**Flowchart**:
```
START: Need to price an option
│
├─→ European vanilla?
│   YES → Use Black-Scholes (instant, exact)
│
├─→ American?
│   YES →
│     ├─→ Need Greeks? → Use PDE (PSOR/CN)
│     └─→ One-off price? → Use binomial tree (n=500)
│
├─→ Path-dependent?
│   YES →
│     ├─→ Low dimension (≤3)? → Use PDE if boundaries simple
│     └─→ High dimension (≥4)? → Use MC with QMC
│
├─→ Jump model?
│   YES → Use FFT (Carr-Madan)
│
└─→ Greeks needed?
    ├─→ Few parameters? → Finite difference bumping
    ├─→ Smooth payoff? → Pathwise derivatives
    ├─→ Discontinuous payoff? → Likelihood ratio
    └─→ Many parameters? → Adjoint method
```

### Performance Comparison (Rough Guidelines)

| Method | Europeans | Americans | Path-Dep | Greeks | Speed | Accuracy |
|--------|-----------|-----------|----------|--------|-------|----------|
| Closed-form | ✓✓✓ | ✗ | ✗ | ✓✓✓ | Instant | Exact |
| Binomial | ✓ | ✓✓✓ | ✓ | ✓ | Medium | Converges with steps; check convergence (can be oscillatory). |
| PDE (CN) | ✓✓ | ✓✓✓ | ✓✓ | ✓✓ | Fast | Converges with grid/time-step; regularity and boundaries matter. |
| MC | ✓✓ | ✗ | ✓✓✓ | ✓ | Slow | Standard error shrinks like O(1/√N); report error bars. |
| MC + VR | ✓✓✓ | ✗ | ✓✓✓ | ✓✓ | Medium | Same O(1/√N) rate, smaller variance constant. |
| QMC | ✓✓✓ | ✗ | ✓✓✓ | ✓ | Medium | Can improve over MC for smooth/low effective-dim problems; validate empirically. |
| FFT | ✓✓✓ | ✗ | ✗ | ✓ | Very Fast | Sensitive to damping/truncation/grid choices; validate vs benchmarks. |

---

> **💡 Interview Spotlight — Explain method selection for Greeks computation and when to use each technique**
>
> **🎯 60-Second Answer**: **Method selection** depends on payoff smoothness, problem size, and accuracy needs. **Finite difference bumping** is universal and simple, but subtracts two noisy prices and divides by h—so you typically need CRN and careful error monitoring. **Pathwise derivatives** are efficient for smooth payoffs because you differentiate along each path and average, but they can fail for discontinuities (digitals/barriers). **Likelihood Ratio Method (LRM)** is broadly applicable and handles discontinuities, but can have higher variance (especially for rare-event payoffs). **Adjoint / AAD** is the scaling solution when you need many sensitivities (portfolio Greeks), but requires careful implementation and testing. **Rule**: Start with the simplest method that is valid for the payoff, and always cross-validate.
>
> **📝 Whiteboard Derivation** (4 steps for method selection): 1. **Check payoff**: If g(S) is smooth → pathwise is usually a good first choice; if discontinuous (digital, barrier, indicator) → consider LRM or bumping with CRN (or smoothing/conditional MC). 2. **Pathwise**: Δ=e^(-rT)𝔼[g'(S_T)·∂S_T/∂S₀]; single simulation, fast. 3. **Bumping**: Δ≈[V(S₀+h)-V(S₀-h)]/(2h) with CRN; simple and robust, but potentially noisy. 4. **Test**: Compute Δ two ways and compare within error bars; if they disagree materially, investigate payoff smoothness and discretization. ✓
>
> **✓ Sanity Checks**: Pathwise vs bumping should agree (within error bars) for smooth payoffs; if LRM is used on rare-event payoffs, monitor variance carefully; cross-validate analytic Greeks (when available) against numerical estimates; remember Gamma is much more sensitive/noisy than Delta.
>
> **⚠️ Production Gotcha**: **Pathwise on digitals/barriers can fail silently**. If the payoff contains an indicator (digital payoff, barrier hit/no-hit), the usual pathwise derivative is not well-defined at the discontinuity. A naive implementation may return a plausible number with severe bias/variance—especially when few paths land near the discontinuity. **Fix**: (1) Route discontinuous payoffs to LRM / finite-difference bumping with CRN (or use smoothing/conditional MC), (2) compute Greeks with two independent methods and compare, and (3) add sanity checks (bounds, scaling, stability under resampling).

---

**Key Takeaways**:
1. **Start simple**: Use analytical formulas when available
2. **Cross-validate**: Never trust one method alone
3. **Variance reduction matters**: CRN and other VR techniques can materially reduce noise
4. **Choose by problem**: No single method is best for everything
5. **Test thoroughly**: Convergence, sanity checks, limiting cases

---

## Summary

This chapter provided you with the **essential tools for risk management and model calibration** in quantitative finance:

**✅ What You've Mastered**:

**1. Greeks Computation via Simulation**:
- **Finite Difference Bumping**: Simple, robust method with common random numbers for variance reduction
- **Pathwise Derivatives**: Single-simulation method for smooth payoffs (validate carefully near discontinuities)
- **Likelihood Ratio Method**: Works for discontinuous payoffs (digitals, barriers) where pathwise fails
- **Adjoint Methods**: Portfolio-level Greeks computation for thousands of parameters
- **PDE Grid Greeks**: Extract Greeks "for free" from existing PDE solutions

**2. Transform Methods - FFT for Option Pricing**:
- **Fourier Transform Basics**: Work in frequency domain using characteristic functions
- **Carr-Madan Method**: Price thousands of strikes simultaneously with FFT
- **Parameter Selection**: Choose damping parameters and grid spacing for accuracy
- **Model Applications**: Essential for jump-diffusion and stochastic volatility models

**3. Calibration and Implied Volatility**:
- **Implied Vol Inversion**: Newton-Raphson and Brent's method with safeguards
- **Model Calibration**: Fit complex models to market data with optimization
- **Validation Framework**: Cross-method comparison and convergence analysis
- **Arbitrage Constraints**: Ensure calibrated models are arbitrage-free

**🎯 Practical Impact**:
- **Greeks**: Compute sensitivities for risk management with the right bias/variance tradeoffs and strong validation
- **FFT**: Price a strip of strikes efficiently when the characteristic function is available (but validate damping/grid choices)
- **Calibration**: Fit models to market data with safeguards (weights, regularization, and stability checks)
- **Validation**: Catch errors before they cost money

**💡 The Big Picture**:
You now have the **risk management and calibration toolkit** for production systems:

- **Greeks Methods**: Your "risk measurement tools" for hedging and portfolio management
- **FFT Methods**: Your "speed drill" for fast European option pricing across strikes
- **Calibration Tools**: Your "model fitting kit" for matching theory to market reality

**🔗 What's Next**:
- **Chapter 19**: Poisson Processes, Jump-Diffusion, Risk (the modelling foundations that make FFT essential)
- **Chapter 20**: Jump-Diffusion Equity Derivatives (Merton/Kou pricing in practice)
- **Chapter 21**: Stochastic Volatility Models (Heston / SABR — where calibration is crucial)
- **Chapter 22**: Volatility Surface Engineering (SVI, arbitrage-free interpolation, surface dynamics)
- **Chapter 23**: Equity Model Calibration Playbooks (where all these tools come together end-to-end)

**Remember**: These are the tools that separate academic pricing from production risk management. Master these, and you can build robust, scalable trading systems!

---

<a id="quick-reference-card-chapter-18-greeks-transform-methods-calibration"></a>

## 📋 Quick Reference Card — Chapter 18: Greeks, Transform Methods & Calibration

### 🎯 Five Must-Knows

1. **Adjoint/Pathwise Greeks**: Compute all Greeks in one MC run using automatic differentiation  
   Pathwise: differentiate payoff; adjoint: backpropagate sensitivities → See [§18.1](#section-18-1-greeks-computation-via-simulation-8-10-pages)

2. **Characteristic Function**: $\phi_X(u) = \mathbb{E}[e^{iuX}]$; Fourier transform of density  
   For Heston/affine models, $\phi$ known analytically; enables FFT pricing → See [§18.2](#section-18-2-transform-methods-fft-for-option-pricing-6-8-pages)

3. **Carr-Madan Formula**: $C(K) = \frac{e^{-\alpha k}}{\pi} \int_0^\infty e^{-iuk}\\, \frac{e^{-rT}\\,\phi(u - i(\alpha+1))}{\alpha^2 + \alpha - u^2 + i(2\alpha+1)u}\\, du$  
   Prices all strikes simultaneously via FFT; O(N log N) complexity → See [§18.2.2](#section-18-2-2-carr-madan-fft-method-4-pages)

4. **Calibration**: Minimize $\sum_i w_i (C^{\text{market}}_i - C^{\text{model}}_i(\theta))^2$ over parameters $\theta$  
   Typically use Levenberg-Marquardt or global optimization → See [§18.3](#section-18-3-calibration-and-implied-volatility-4-6-pages)

5. **Vega Risk**: For stochastic vol models, vega becomes multidimensional (spot vol, vol-of-vol, etc.)  
   Greeks more complex than Black-Scholes; need full sensitivity matrix → See [§18.1](#section-18-1-greeks-computation-via-simulation-8-10-pages)

---

### ⚠️ Three Common Pitfalls

1. **Biased pathwise estimator**: Doesn't work for discontinuous payoffs (digitals, barriers)  
   → **Fix**: Use likelihood ratio method for discontinuous payoffs

2. **FFT wraparound error**: Need sufficient damping ($\alpha$) and grid size  
   → **Fix**: Choose $\alpha \in [1,2]$ and verify convergence by doubling grid

3. **Overfitting in calibration**: Model fits today's surface but unstable dynamics  
   → **Fix**: Regularize parameters, use economic priors, test out-of-sample

---

### 💡 Three Interview Questions

1. **Explain pathwise vs likelihood ratio Greeks.**  
   **Answer**: Pathwise differentiates payoff w.r.t. underlying (fast, low variance, requires smooth payoff). Likelihood ratio differentiates density (works for discontinuous, higher variance). Choose based on payoff smoothness.

2. **Why use Fourier methods for option pricing?**  
   **Answer**: For affine models (Heston, VG), characteristic function $\phi(u)$ is known analytically. Can price all strikes via one FFT (O(N log N)) instead of $N$ separate PDEs or MCs. Huge speedup for calibration.

3. **What's the main challenge in calibrating stochastic vol models?**  
   **Answer**: Non-convex objective with multiple local minima; parameters highly correlated (e.g., $\kappa$ vs $\theta$ in Heston). Need good initial guess, regularization, or global optimizer. Also: today's fit ≠ stable dynamics tomorrow.

---

### ✓ Two Production Checks

1. **Greek Sum Rule**: For a linear book of single-name options, $\Delta_{\text{total}} = \sum_i Q_i \Delta_i$ (and similarly for $\Gamma$, $\nu$, vanna, volga, …) — linearity in **position size** holds for every Greek of every option in the book.  
   Caveat: this is **not** the same as decomposing a basket/non-linear payoff into its components; the Greeks of a basket option are not the sum of the underlyings' option Greeks.

2. **Calibration Stability**: Perturb market prices by 1 vol point, re-calibrate  
   Parameters should move smoothly; large jumps indicate ill-conditioning

---

### 🔗 Related Chapters

- [Ch 12: Basic Greeks](ch12_option_greeks_hedging_strategies.md) — Delta, Gamma, Vega foundation
- [Ch 21: Stochastic Volatility](ch21_stochastic_volatility_models.md) — Models requiring advanced calibration
- [Ch 22: Volatility Surface Engineering](ch22_volatility_surface_engineering.md) — SVI calibration and arbitrage-free surfaces

---

**Print-Friendly**: This card designed for single-page printing or mobile reference.

---

## References

- Glasserman — *Monte Carlo Methods in Financial Engineering*: likelihood ratio vs pathwise Greeks, variance considerations, and practical Monte Carlo diagnostics.
- Oosterlee — *Mathematical Modeling and Computation in Finance*: transform methods (FFT/COS), numerical parameter choices, and calibration-oriented workflows.
- Hirsa — *Computational Methods in Finance*: FFT implementation considerations (damping/truncation/grid parameters) and calibration/engineering pitfalls.
- Duffy — *Finite Difference Methods in Financial Engineering*: PDE-grid Greeks (delta/gamma/theta) and stability/accuracy tradeoffs in discretizations.
- Carr & Madan (1999) — *Option Valuation Using the Fast Fourier Transform*, J. Computational Finance 2(4): the foundational FFT pricing paper, including the damping-parameter trick.
- Fang & Oosterlee (2008) — *A Novel Pricing Method for European Options Based on Fourier-Cosine Series Expansions*, SIAM J. Sci. Comput. 31(2): the COS method (used in §18.2.3).
- Sinclair — *Volatility Trading*: ATM option price approximation (Brenner–Subrahmanyam) and practical implied-vol intuition.

---

## Exercises

### Basic Level (Exercises 1-5)

**18.1** **Finite Difference Bumping - Basic Implementation**
*(Reference: Section 18.1.1 - Finite Difference Bumping)*

You are a junior quantitative analyst tasked with implementing Greeks computation for a European call option on Apple (AAPL). Your manager wants you to start with the most basic method before moving to advanced techniques.

**Market Setup**: AAPL trading at $S_0 = 150$, you're analyzing a call option with strike $K = 150$, risk-free rate $r = 4.5\\%$, implied volatility $\sigma = 28\\%$, time to expiration $T = 0.25$ years (3 months).

**Implementation Requirements**:
a) **Delta computation**: Implement centered finite difference with bump size $h = 0.01 \times S_0 = 1.50$
   - Compute $V(S_0 + h)$, $V(S_0)$, and $V(S_0 - h)$ using Black-Scholes formula
   - Calculate $\Delta_{FD} = \frac{V(S_0 + h) - V(S_0 - h)}{2h}$

b) **Gamma computation**: Use second-order finite difference
   - Calculate $\Gamma_{FD} = \frac{V(S_0 + h) - 2V(S_0) + V(S_0 - h)}{h^2}$

c) **Analytical validation**: Compare with exact Black-Scholes Greeks
   - Compute analytical delta: $\Delta_{BS} = \Phi(d_1)$ 
   - Compute analytical gamma: $\Gamma_{BS} = \frac{\phi(d_1)}{S_0\sigma\sqrt{T}}$
   - Report relative errors: $\epsilon_\Delta = |\Delta_{FD} - \Delta_{BS}|/\Delta_{BS}$

d) **Bump size analysis**: Test $h \in [0.001, 0.01, 0.1, 1.0] \times S_0$ and create error plot
   - Observe trade-off: small $h$ → roundoff error, large $h$ → truncation error
   - Find optimal $h$ that minimizes total error

**Expected Results** (S=K=150, r=4.5%, σ=28%, T=0.25 → $d_1 \approx 0.1505$): Delta ≈ 0.560, Gamma ≈ 0.0188, optimal $h \approx 0.01 \times S_0$
**Success Criteria**: Relative errors < 0.1% for optimal bump size
*Learning objective: Master numerical differentiation fundamentals and understand finite difference errors.*

---

**18.2** **Common Random Numbers for Variance Reduction**
*(Reference: Section 18.1.1 - Common Random Numbers)*

You're pricing a portfolio of Tesla (TSLA) options using Monte Carlo. Your risk manager needs daily delta estimates but complains about the "noisy" Greeks from your current implementation. Time to discover the power of common random numbers!

**Market Setup**: TSLA at $S_0 = 200$, European call with $K = 210$ (5% OTM), $r = 4.0\\%$, $\sigma = 45\\%$ (high vol stock), $T = 0.167$ years (2 months), $N = 50,000$ Monte Carlo paths.

**Implementation Requirements**:
a) **Standard Monte Carlo pricing**: Create function `monte_carlo_price(S0, K, r, sigma, T, N, seed=None)`
   - Generate paths: $S_T^{(i)} = S_0 \exp((r - \frac{1}{2}\sigma^2)T + \sigma\sqrt{T}Z^{(i)})$
   - Price: $\hat{V} = e^{-rT} \frac{1}{N} \sum_{i=1}^N \max(S_T^{(i)} - K, 0)$
   - Return price and standard error

b) **Delta without CRN**: Independent random numbers for each price
   ```python
   V_up = monte_carlo_price(S0 + h, K, r, sigma, T, N, seed=1001)
   V_down = monte_carlo_price(S0 - h, K, r, sigma, T, N, seed=1002)
   delta_independent = (V_up - V_down) / (2 * h)
   ```

c) **Delta with CRN**: Same random numbers for all prices
   ```python
   np.random.seed(42)
   Z = np.random.normal(0, 1, N)  # Common random numbers
   # Use same Z array for all three price calculations
   ```

d) **Variance comparison**: Run both methods 100 times with different seeds
   - Collect 100 delta estimates from each method
   - Compute sample standard deviation for each method
   - **Theoretical prediction**: CRN should reduce variance by 10-50x

e) **Correlation analysis**: 
   - Compute correlation between $V(S_0 + h)$ and $V(S_0 - h)$ with/without CRN
   - High correlation with CRN → variance cancellation in difference

**Expected Results** (S=200, K=210, r=4%, σ=45%, T=0.167 → $d_1 \approx -0.137$, BS Δ = $\Phi(d_1) \approx 0.446$):
- Delta ≈ 0.45, CRN standard error ≈ 0.002, Independent standard error ≈ 0.04
- Variance reduction factor: 20-40x improvement
- Correlation with CRN ≈ 0.95, without CRN ≈ 0.0

**Success Criteria**: Achieve >10x variance reduction with CRN
*Learning objective: Master the most important variance reduction technique for Greeks computation.*

---

**18.3** **Basic Implied Volatility Inversion**
*(Reference: Section 18.3.1 - Implied Volatility Inversion)*

You're building a volatility surface for Microsoft (MSFT) options. The market quotes options in price, but traders think in terms of "vol." You need a robust implied volatility calculator that can handle the full range of market conditions.

**Market Setup**: MSFT at $S_0 = 380$, risk-free rate $r = 4.8\\%$, 45 days to expiration ($T = 45/365 = 0.123$ years).

**Test Cases** (realistic market data):
- **Deep ITM**: $K = 340$, $C_{\text{market}} = 43.20$
- **ATM**: $K = 380$, $C_{\text{market}} = 12.85$  
- **OTM**: $K = 420$, $C_{\text{market}} = 2.15$
- **Far OTM**: $K = 460$, $C_{\text{market}} = 0.35$

**Implementation Requirements**:
a) **Newton-Raphson implementation**: Function `implied_vol_newton(C_market, S, K, r, T, tol=1e-6)`
   - Initial guess: Brenner-Subrahmanyam $\sigma_0 = \sqrt{\frac{2\pi}{T}} \cdot \frac{C_{\text{market}}}{S}$
   - Iteration: $\sigma_{n+1} = \sigma_n - \frac{C_{BS}(\sigma_n) - C_{\text{market}}}{\text{Vega}(\sigma_n)}$
   - Vega formula: $\nu = S\sqrt{T}\phi(d_1)$

b) **Robust error handling**:
   - Check intrinsic value: $C_{\text{market}} \geq \max(S - Ke^{-rT}, 0)$
   - Bounds: $\sigma \in [0.001, 3.0]$ (0.1% to 300% vol)
   - Maximum iterations: 50
   - Vega threshold: $\nu \gt 10^{-10}$ (avoid division by zero)

c) **Convergence analysis**:
   - Track iterations for each test case
   - Plot convergence path: $(\sigma_n, |C_{BS}(\sigma_n) - C_{\text{market}}|)$
   - Expected: 3-5 iterations to $10^{-6}$ accuracy

d) **Edge case testing**:
   - Near expiry: $T = 1/365$ (1 day to expiration)
   - High volatility: True $\sigma = 150\\%$ (crypto-level vol)
   - Deep ITM/OTM boundary cases

e) **Brent's method fallback**: Implement for cases where Newton fails
   - Use when vega too small or convergence issues
   - Bracket: $[\sigma_{\min}, \sigma_{\max}] = [0.01, 2.0]$

**Expected Results** (numerically inverting BS at the given prices yields a mild smile):
- Deep ITM ($K=340$): $\sigma_{\text{impl}} \approx 24.5\\%$ — most of the price is intrinsic; the small time value pins σ.
- ATM ($K=380$): $\sigma_{\text{impl}} \approx 22\\%$ (typical large-cap tech 45-day vol).
- OTM ($K=420$): $\sigma_{\text{impl}} \approx 23.5\\%$.
- Far OTM ($K=460$): $\sigma_{\text{impl}} \approx 26.5\\%$ — wing slightly elevated (mild smile).
- Convergence: 3–4 Newton iterations for all cases (vega is smooth and well-behaved here; for far OTM with very small premium, vega becomes tiny and a Brent fallback may help).

**Success Criteria**: 
- All test cases converge to $10^{-6}$ accuracy within 10 iterations
- Recovered vol within ±0.01% when round-trip tested
*Learning objective: Build production-quality implied volatility calculator with comprehensive error handling.*

---

**18.4** **Greeks Validation Against Analytical Formulas**
*(Reference: Section 18.4 - Method Comparison and Validation)*

You're developing a new options trading system. Before going live with real money, you must validate ALL Greeks calculations against known benchmarks. Your compliance team requires documented proof that numerical methods match analytical formulas within acceptable tolerances.

**Market Setup**: S&P 500 ETF (SPY) options with $S_0 = 450$, $r = 4.2\\%$, $\sigma = 18\\%$, $T = 0.5$ years.

**Test Matrix** (comprehensive moneyness coverage):
- **Deep ITM**: $K = 360$ ($S_0/K = 1.25$)
- **ITM**: $K = 405$ ($S_0/K = 1.11$) 
- **ATM**: $K = 450$ ($S_0/K = 1.00$)
- **OTM**: $K = 495$ ($S_0/K = 0.91$)
- **Deep OTM**: $K = 540$ ($S_0/K = 0.83$)

**Implementation Requirements**:
a) **Numerical Greeks via finite differences**: Function `compute_numerical_greeks(S, K, r, sigma, T, h_rel=0.01)`
   - Delta: $\Delta_{FD} = \frac{C(S+h) - C(S-h)}{2h}$ where $h = h_{\text{rel}} \times S$
   - Gamma: $\Gamma_{FD} = \frac{C(S+h) - 2C(S) + C(S-h)}{h^2}$
   - Vega: $\nu_{FD} = \frac{C(\sigma+h_{\sigma}) - C(\sigma-h_{\sigma})}{2h_{\sigma}}$ where $h_{\sigma} = 0.01$
   - Theta: $\Theta_{FD} = \frac{C(T-h_T) - C(T+h_T)}{2h_T}$ where $h_T = 1/365$
   - Rho: $\rho_{FD} = \frac{C(r+h_r) - C(r-h_r)}{2h_r}$ where $h_r = 0.001$

b) **Analytical Black-Scholes Greeks**: Implement exact formulas
   - $\Delta_{BS} = \Phi(d_1)$
   - $\Gamma_{BS} = \frac{\phi(d_1)}{S\sigma\sqrt{T}}$
   - $\nu_{BS} = S\sqrt{T}\phi(d_1)$
   - $\Theta_{BS} = -\frac{S\phi(d_1)\sigma}{2\sqrt{T}} - rKe^{-rT}\Phi(d_2)$
   - $\rho_{BS} = KTe^{-rT}\Phi(d_2)$

c) **Validation report**: Create comprehensive error analysis
   ```python
   def create_validation_report(test_cases):
       for case in test_cases:
           num_greeks = compute_numerical_greeks(case)
           ana_greeks = compute_analytical_greeks(case)
           
           for greek in ['delta', 'gamma', 'vega', 'theta', 'rho']:
               abs_error = abs(num_greeks[greek] - ana_greeks[greek])
               rel_error = abs_error / abs(ana_greeks[greek])
               print(f"{case['moneyness']:.2f} | {greek:5s} | {rel_error:.2%}")
   ```

d) **Error analysis by Greek type**:
   - **Hypothesis**: Gamma most sensitive (second derivative), Delta least sensitive
   - Plot relative error vs. moneyness for each Greek
   - Identify patterns: errors larger for OTM? Near expiry?

e) **Greeks identity validation**: Verify Black-Scholes PDE relationship
   - Check: $\Theta + rS\Delta + \frac{1}{2}\sigma^2 S^2 \Gamma - rV = 0$
   - This should hold exactly for analytical Greeks, approximately for numerical

**Expected Results** (relative errors for optimal bump sizes):
- Delta: < 0.01% (most stable)
- Gamma: < 0.1% (second derivative amplifies errors)
- Vega: < 0.05% (first derivative in $\sigma$)
- Theta: < 0.1% (time derivative)
- Rho: < 0.05% (least important in practice)

**Success Criteria**: 
- All relative errors < 0.1% for ATM options
- Greeks identity residual < $10^{-10}$ for analytical, < $10^{-6}$ for numerical
- Error patterns match theoretical expectations
*Learning objective: Build systematic validation framework and understand numerical error sources.*

---

**18.5** **Basic FFT Setup and Parameter Selection**
*(Reference: Section 18.2.2 - Carr-Madan FFT Method)*

You're building an FFT-based option pricing engine for an algorithmic trading firm. Before implementing the full Carr-Madan method, you need to understand how FFT grid parameters affect coverage and accuracy. Get the grid setup wrong, and your prices will be garbage!

**Market Setup**: Amazon (AMZN) at \$3200, need to price calls across strikes from \$2800 to \$3600 (±12.5% range).

**Grid Parameters to Test**:
- **Small grid**: $N = 2^{10} = 1024$, $\eta = 0.2$
- **Medium grid**: $N = 2^{12} = 4096$, $\eta = 0.25$  
- **Large grid**: $N = 2^{14} = 16384$, $\eta = 0.3$

**Implementation Requirements**:
a) **Grid relationships**: For each parameter set, compute and verify:
   - Log-strike spacing: $\lambda = \frac{2\pi}{N \eta}$
   - Domain half-width: $b = \frac{N\lambda}{2}$  
   - Strike range: $K \in [S_0 e^{-b}, S_0 e^{+b}]$
   - **Critical insight**: $\lambda$ and $\eta$ are inversely related via $N$

b) **Frequency grid setup**: $\nu_j = j \cdot \eta$ for $j = 0, 1, \ldots, N-1$
   - Analyze frequency range: $\nu \in [0, (N-1)\eta]$
   - Maximum frequency sets truncation error
   - Plot $\nu$ grid and identify "active" range where characteristic function is significant

c) **Log-strike grid setup**: $k_u = -b + \lambda \cdot u$ for $u = 0, 1, \ldots, N-1$
   - Convert to strike prices: $K_u = S_0 e^{k_u}$
   - Create DataFrame with columns: `u`, `k_u`, `K_u`, `K_u/S0` (moneyness)
   - **Key insight**: Only a subset of strikes will be "useful" for trading

d) **Practical strike filtering**:
   - Identify strikes in target range: $K \in [2800, 3600]$
   - Compute grid utilization: % of FFT points that produce useful strikes
   - **Trade-off analysis**: Large $N$ → more strikes but slower computation

e) **Visualization and analysis**:
   - Plot 1: Strike coverage vs. $S_0$ for each grid
   - Plot 2: Grid utilization (useful strikes / total points) vs. $N$
   - Plot 3: Log-strike spacing $\lambda$ vs. $(N, \eta)$ combinations
   - **Parameter sensitivity**: How does changing $\eta$ affect strike spacing?

**Expected Results** (using $\lambda = 2\pi/(N\eta)$ and $b = N\lambda/2 = \pi/\eta$, with $K_u = S_0 e^{k_u}$ and $S_0 = 3200$):
- **Small grid** ($N=2^{10}$, $\eta=0.2$): $b = \pi/0.2 \approx 15.71$, $\lambda \approx 0.0307$. Strike range $K \in [3200\\,e^{-15.71},\\, 3200\\,e^{15.71}] \approx [4.4\times 10^{-4},\\, 2.3\times 10^{10}]$ — astronomically wide; only a tiny fraction of $u$-indices land in $[2800, 3600]$ (utilization much less than 1%).
- **Medium grid** ($N=2^{12}$, $\eta=0.25$): $b \approx 12.57$, $\lambda \approx 0.00614$. Strike range $\approx [1.1\times 10^{-2},\\, 9.2\times 10^{8}]$. Utilization in target band still very small but more $u$-indices fall in $[2800, 3600]$ than the small grid.
- **Large grid** ($N=2^{14}$, $\eta=0.3$): $b \approx 10.47$, $\lambda \approx 0.00128$. Strike range $\approx [9.2\times 10^{-2},\\, 1.1\times 10^{8}]$. Even more $u$-indices in target band — finer strike spacing buys you usable points despite a narrower nominal range.

**Key Insights to Discover**:
- Larger $N$ gives wider coverage but lower utilization
- $\eta$ controls both frequency resolution AND strike spacing
- Need to balance: coverage (wide enough) vs. efficiency (not too wide)
- Most FFT points are "wasted" on strikes nobody trades

**Success Criteria**: 
- Correctly compute all grid relationships
- Target strikes (2800-3600) covered by at least one parameter set
- Identify optimal parameter choice for this specific use case
*Learning objective: Master FFT parameter selection trade-offs before implementing pricing algorithm.*

---

### Intermediate Level (Exercises 6-11)

**18.6** **Pathwise vs. Likelihood Ratio: Method Comparison**
*(Reference: Sections 18.1.2-18.1.3 - Pathwise and Likelihood Ratio Methods)*

You're the lead quant at a derivatives trading desk. Your team prices both vanilla options (smooth payoffs) and exotic digitals (discontinuous payoffs). You need to choose the RIGHT Greeks method for each product type - use the wrong method and your Greeks will be either wrong or incredibly noisy!

**Market Setup**: 
- **Vanilla**: NVIDIA (NVDA) European call, $S_0 = 875$, $K = 900$, $r = 4.5\\%$, $\sigma = 50\\%$, $T = 0.25$ years
- **Digital**: Same parameters, but digital call payoff $f(S_T) = I(S_T \gt K)$ (pays 1 if ITM, 0 otherwise)

**Monte Carlo Parameters**: $N = 100,000$ paths, multiple runs for variance estimation

**Implementation Requirements**:
a) **Pathwise delta for European call**: 
   ```python
   def pathwise_delta_european_call(S0, K, r, sigma, T, N):
       Z = np.random.normal(0, 1, N)
       ST = S0 * np.exp((r - 0.5*sigma**2)*T + sigma*np.sqrt(T)*Z)
       
       # Payoff derivative: indicator that we're ITM
       in_the_money = (ST > K).astype(float)
       
       # Path sensitivity: dST/dS0 = ST/S0
       path_sensitivity = ST / S0
       
       delta = np.exp(-r*T) * np.mean(in_the_money * path_sensitivity)
       return delta
   ```

b) **Likelihood ratio delta for European call**:
   - Score function: $L(S_0) = \frac{1}{\sigma^2 T S_0}[\ln(S_T/S_0) - (r-\frac{1}{2}\sigma^2)T]$
   - Estimator: $\hat{\Delta} = \frac{1}{N}\sum_{i=1}^N e^{-rT} f(S_T^{(i)}) \cdot L(S_0)$

c) **Likelihood ratio delta for digital call** (pathwise CAN'T handle this!):
   - Same LRM formula, but payoff $f(S_T) = I(S_T \gt K)$
   - This is where LRM shines - discontinuous payoffs are no problem

d) **Comprehensive variance comparison**:
   - Run each method 50 times with different random seeds
   - For each run, compute delta estimate
   - Calculate sample variance across runs: $\text{Var}[\hat{\Delta}] = \frac{1}{49}\sum_{i=1}^{50}(\hat{\Delta}_i - \bar{\Delta})^2$
   - **Theoretical prediction**: Pathwise variance ≪ LRM variance for smooth payoffs

e) **Pathwise failure demonstration**:
   - Try to implement pathwise delta for digital call
   - Show that $f'(S_T) = \delta(S_T - K)$ (Dirac delta - infinite at strike!)
   - **Numerical experiment**: Approximate with steep sigmoid and show instability
   - **Smoothing test**: Use $I(S_T \gt K) \approx \frac{1}{1 + e^{-(S_T-K)/\epsilon}}$ with small $\epsilon$

f) **Performance benchmarking**:
   - Time both methods (pathwise should be faster - no score function computation)
   - Measure computational cost per unit variance: $\text{Cost} \times \text{Variance}$
   - **Winner determination**: Method with lowest cost-adjusted variance

**Expected Results**:

**European Call** (S₀=875, K=900, r=4.5%, σ=50%, T=0.25 → $d_1 \approx 0.057$):
- Analytical delta: $\Delta_{BS} = \Phi(d_1) \approx 0.523$
- Pathwise and LRM estimates should both be statistically consistent with $\Delta_{BS}$ (within Monte Carlo error bars).
- You will typically observe lower variance from pathwise than from LRM for smooth payoffs, but the ratio depends on payoff/model/implementation—measure it.

**Digital Call**:
- Analytical delta: Complex formula involving $\phi(d_2)$
- Pathwise: Naive pathwise is not appropriate (discontinuity at the strike); smoothing/conditional MC may be needed.
- LRM: Applicable, but can be noisy; monitor variance and consider variance reduction for rare-event regimes.

**Method Selection Decision Tree**:
```
Is payoff smooth (differentiable)?
├─ YES → Start with Pathwise, validate vs bumping/LRM
└─ NO → Consider LRM or bumping with CRN; consider smoothing/conditional MC
```

**Success Criteria**:
- Pathwise demonstrably fails for digital call
- LRM applies to both cases (and often has higher variance than pathwise on smooth payoffs)
- Performance metrics documented for method selection

*Learning objective: Master the critical skill of choosing the right Greeks method based on payoff characteristics and understanding their trade-offs.*

---

**18.7** **Greeks from PDE Grid**

Solve the Black-Scholes PDE on a grid and extract Greeks using finite differences on the solution.

a) Implement Crank-Nicolson for a European call on a grid with 100 spatial points
b) Extract delta using central differences: $\Delta_i \approx (V_{i+1} - V_{i-1})/(S_{i+1} - S_{i-1})$
c) Extract gamma using second differences: $\Gamma_i \approx 2(dV_{\text{right}} - dV_{\text{left}})/(S_{i+1} - S_{i-1})$
d) Extract theta directly from the time-stepping: $\Theta_i \approx -(V_{i,j} - V_{i,j-1})/\Delta t$
e) Compare PDE-extracted Greeks with analytical values at $S_0$
f) Study how Greeks accuracy depends on grid spacing

*Learning objective: Learn to extract Greeks "for free" from PDE solutions.*

---

**18.8** **Carr-Madan FFT Implementation**
*(Reference: Section 18.2.2 - Carr-Madan FFT Method)*

You're building a high-frequency options market maker. Speed is everything - you need to reprice your entire book (1000+ options) in under 10 milliseconds when volatility moves. Individual Black-Scholes calls are too slow. Time to implement Carr-Madan FFT and price 100 strikes in one shot!

**Market Setup**: Bitcoin options (high vol environment)
- **Underlying**: $S_0 = 65,000$ USD/BTC
- **Parameters**: $r = 5.2\\%$, $\sigma = 85\\%$ (crypto volatility!), $T = 0.0833$ years (1 month)
- **Target strikes**: 50,000 to 80,000 (±23% range, 500 strikes)

**FFT Parameters**: $N = 2^{13} = 8192$, $\eta = 0.15$, test $\alpha \in \\{0.75, 1.25, 1.75\\}$

**Implementation Requirements**:
a) **GBM characteristic function**: 
   ```python
   def gbm_characteristic_function(omega, S0, r, sigma, T):
       """Characteristic function for log(S_T) under GBM"""
       return np.exp(1j * omega * (np.log(S0) + (r - 0.5*sigma**2)*T) 
                     - 0.5 * sigma**2 * T * omega**2)
   ```

b) **Damped Fourier transform implementation**:
   ```python
   def compute_psi(nu, alpha, S0, r, sigma, T):
       """Compute ψ(ν) = damped Fourier transform"""
       omega = nu - (alpha + 1) * 1j
       phi = gbm_characteristic_function(omega, S0, r, sigma, T)
       
       numerator = np.exp(-r*T) * phi
       denominator = alpha**2 + alpha - nu**2 + 1j*(2*alpha + 1)*nu
       
       return numerator / denominator
   ```

c) **Complete FFT pipeline**:
   - Set up grids: $\lambda = 2\pi/(N\eta)$, $b = N\lambda/2$
   - Compute $\psi(\nu_j)$ for all frequency points
   - Apply Simpson's rule quadrature weights
   - Execute FFT and extract real parts
   - Convert to strike prices and call values

d) **Validation against Black-Scholes**:
   - Select 10 test strikes evenly spaced in your target range
   - Compare FFT prices with analytical Black-Scholes
   - Compute relative errors: should be < 0.01% for optimal $\alpha$
   - **Debug tool**: Plot error vs. strike to identify systematic biases

e) **Damping parameter optimization**:
   - Test $\alpha \in [0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0]$
   - For each $\alpha$, compute max absolute error across all test strikes
   - **Critical insight**: Too small $\alpha$ → instability, too large $\alpha$ → inaccuracy
   - Find optimal $\alpha^*$ that minimizes maximum error

f) **Performance benchmarking**:
   ```python
   import time
   
   # Benchmark 1: Single Black-Scholes call (baseline)
   start = time.time()
   for K in test_strikes:
       price = black_scholes_call(S0, K, r, sigma, T)
   time_bs_loop = time.time() - start
   
   # Benchmark 2: FFT for all strikes simultaneously
   start = time.time()
   strikes_fft, prices_fft = carr_madan_fft(S0, r, sigma, T, alpha_opt)
   time_fft = time.time() - start
   
   speedup = time_bs_loop / time_fft
   ```

**Expected Results**:
- **Optimal damping**: $\alpha^* \approx 1.25$ (empirical sweet spot)
- **Accuracy**: Max error < 0.001% for optimal $\alpha$
- **Speed**: 50-200x faster than BS loop for 500+ strikes
- **Coverage**: FFT naturally produces strikes from ~USD 200 to ~USD 2,000,000 (mostly unused)

**Advanced Extensions**:
g) **Automatic parameter selection**:
   - Given target strike range and accuracy requirement
   - Automatically choose $N$, $\eta$, $\alpha$ to minimize computational cost
   - **Trade-off**: Larger $N$ → more accuracy but slower FFT

h) **Error analysis and diagnostics**:
   - **Aliasing detection**: Check if $\psi(\nu_{N-1})$ is sufficiently small
   - **Truncation analysis**: Plot $|\psi(\nu)|$ vs. $\nu$ to verify decay
   - **Strike range optimization**: Find minimal $N$ that covers target strikes

**Real-World Performance Targets**:
- Price 500 strikes in <1ms (achievable with optimized FFT)
- Accuracy competitive with Black-Scholes (<0.01% error)
- **Production insight**: This 1000x speedup enables real-time market making

**Success Criteria**:
- All test cases accurate to <0.01% vs. Black-Scholes
- Achieve >50x speedup vs. loop-based pricing
- Correctly identify optimal damping parameter
- Successfully price realistic strike range for crypto options

*Learning objective: Master the complete FFT pricing pipeline and understand the parameter optimization required for production use.*

---

**18.9** **Implied Volatility Surface Construction**

Build a complete implied volatility surface from market option prices.

a) Generate synthetic "market" option prices for strikes $K \in [80, 85, 90, \ldots, 120]$ and maturities $T \in [0.25, 0.5, 0.75, 1.0]$ years
b) Add realistic bid-ask spreads (1-3% of option price)
c) Compute implied volatility for each option using Newton-Raphson with proper error handling
d) Handle edge cases: very ITM/OTM options, near-expiry options
e) Create a volatility surface plot $\sigma(K, T)$ and observe the "smile" and "term structure"
f) Implement basic arbitrage checks: no negative volatilities, reasonable ranges

*Learning objective: Build the practical skill of converting market prices to volatility surfaces.*

---

**18.10** **Cross-Method Validation Framework**

Create a systematic validation framework comparing multiple pricing methods.

a) Implement pricing for European options using: Black-Scholes (analytical), binomial tree, PDE, and Monte Carlo
b) Create a validation function that compares all methods for given parameters
c) Test convergence: tree with increasing $n$, PDE with finer grids, MC with more paths
d) Implement automatic tolerance checking (methods should agree within 0.1% for Europeans)
e) Test edge cases: very short maturity, very high/low volatility, extreme moneyness
f) Generate a comprehensive validation report with error statistics

*Learning objective: Build the systematic approach needed for production-quality validation.*

---

**18.11** **Simple Model Calibration**

Calibrate the Black-Scholes model (estimate $\sigma$) to a set of market option prices.

a) Generate 5 "market" option prices with the same maturity but different strikes
b) Set up least-squares objective: minimize $\sum_i (C_{\text{market}}^i - C_{\text{BS}}^i(\sigma))^2$
c) Implement calibration using `scipy.optimize.minimize_scalar` (since only one parameter)
d) Test with and without vega weighting: $w_i = 1/\nu_i^2$ (price-to-vol conversion; see §18.3.2)
e) Add realistic bid-ask spreads and observe how it affects calibrated $\sigma$
f) Perform out-of-sample testing: calibrate on some options, validate on others

*Learning objective: Understand the basics of model calibration and objective function design.*

---

### Advanced Level (Exercises 12-17)

**18.12** **Advanced Greeks: Pathwise for Asian Options**

Implement pathwise derivatives for path-dependent options where analytical formulas don't exist.

a) Implement Monte Carlo pricing for arithmetic Asian call options with monthly averaging
b) Derive the pathwise delta formula: $\Delta = \mathbb{E}[e^{-rT} I(\bar{S} \gt K) \cdot \frac{1}{n}\sum_{i=1}^n \frac{S_{t_i}}{S_0}]$
c) Implement pathwise delta computation within the same simulation paths used for pricing
d) Compare pathwise Asian delta with finite difference bumping (variance and speed)
e) Extend to path-dependent options: lookback options (if time permits)
f) Quantify the variance reduction vs. finite differences (should be 10-50x)

*Learning objective: Apply pathwise derivatives to complex, path-dependent options.*

---

**18.13** **Likelihood Ratio for Discontinuous Payoffs**

Master likelihood ratio method for options with discontinuous payoffs.

a) Implement pricing and delta for digital call options using likelihood ratio
b) Implement pricing and delta for barrier options (knock-out call) using likelihood ratio
c) Compare LRM delta variance for: ATM, ITM, and OTM digital options
d) Implement variance reduction for LRM: control variates using the zero-mean property of the score function
e) Test smoothing techniques for pathwise method on digitals and compare with LRM
f) Analyze when LRM is the only viable method vs. when pathwise is preferred

*Learning objective: Master the most general Greeks method for challenging payoffs.*

---

**18.14** **Advanced FFT: Parameter Optimization and Accuracy**

Optimize FFT implementation for maximum accuracy and efficiency.

a) Implement automatic parameter selection for Carr-Madan FFT: choose $N$, $\eta$, and $α$
b) Study aliasing errors: implement wraparound detection and correction
c) Study truncation errors: implement adaptive integration domain selection
d) Compare Carr-Madan with COS method (implement basic COS for comparison)
e) Implement FFT for a non-GBM model: Merton jump-diffusion with closed-form characteristic function
f) Optimize for a specific use case: pricing 1000 options across 100 strikes with <1ms total time

*Learning objective: Master production-quality FFT implementation with automatic parameter tuning.*

---

**18.15** **Multi-Parameter Model Calibration**
*(Reference: Section 18.3.2 - Model Calibration to Market Data)*

You're the head of quantitative research at a major investment bank. The trading desk wants to move from Black-Scholes to Heston stochastic volatility for better volatility surface modeling. Your job: calibrate the 5-parameter Heston model to real market data and ensure it's stable enough for daily production use.

**Market Setup**: S&P 500 (SPX) options market data
- **Spot**: $S_0 = 4350$
- **Market data**: 40 liquid options across strikes and maturities
- **Strikes**: 90%-110% moneyness, **Maturities**: 1W, 2W, 1M, 2M, 3M

**Heston Model Parameters** (to calibrate):
- $v_0$: Initial variance (current implied vol squared)
- $\kappa$: Mean reversion speed [0.1, 10]
- $\theta$: Long-run variance level [0.01, 0.5]
- $\sigma_v$: Volatility of volatility [0.1, 2.0]
- $\rho$: Correlation between asset and vol [-0.95, 0.1]

**Implementation Requirements**:
a) **Generate realistic market data**:
   ```python
   # True Heston parameters (unknown to calibration)
   true_params = {
       'v0': 0.0625,      # 25% initial vol
       'kappa': 2.5,      # Reasonable mean reversion  
       'theta': 0.0625,   # 25% long-run vol
       'sigma_v': 0.4,    # 40% vol-of-vol
       'rho': -0.7        # Typical negative correlation
   }
   
   # Price options using FFT (Heston has closed-form characteristic function)
   # Add realistic market frictions:
   # - Bid-ask spreads: 1-3% of option price
   # - Random noise: ±0.5% price uncertainty
   # - Missing data: remove 10% of options randomly
   ```

b) **Robust objective function design** (note: the box constraints below should match the `bounds` you pass to the optimizer in part (c); Feller is treated as a soft penalty here, consistent with the §18.3.2 narrative):
   ```python
   FELLER_PENALTY_WEIGHT = 1e2   # tune; 0 = ignore Feller, very large = hard

   def calibration_objective(params, market_data):
       """Weighted least squares with soft Feller penalty + parameter regularizer."""
       v0, kappa, theta, sigma_v, rho = params

       # Box constraints (must match `bounds` passed to differential_evolution)
       if not (0.01 <= v0 <= 0.5 and 0.1 <= kappa <= 10 and 0.01 <= theta <= 0.5
               and 0.1 <= sigma_v <= 2.0 and -0.95 <= rho <= 0.1):
           return 1e6

       # Soft Feller penalty (CIR variance): 2κθ >= σ_v^2 is sufficient for strict
       # positivity. We penalize violations smoothly rather than rejecting hard,
       # because production calibrations sometimes find better fits in the
       # Feller-violating region.
       feller_gap = sigma_v**2 - 2 * kappa * theta   # > 0 ⇔ Feller violated
       feller_penalty = FELLER_PENALTY_WEIGHT * max(feller_gap, 0.0)**2

       # Price model options
       model_prices = heston_fft_pricer(params, market_data)

       # Weighted least squares; vega weighting w_i = 1/ν_i^2 makes the
       # price-space objective approximately equivalent to a vol-space objective.
       total_error = 0
       for market_price, model_price, vega in market_data:
           weight = 1.0 / max(vega, 0.01)**2
           total_error += weight * (model_price - market_price)**2

       # Regularization penalty (keep parameters "reasonable")
       prior_penalty = 0.1 * (
           (kappa - 2.0)**2
           + (sigma_v - 0.5)**2
           + (rho + 0.5)**2
       )

       return total_error + feller_penalty + prior_penalty
   ```

c) **Two-stage optimization strategy**:
   ```python
   from scipy.optimize import differential_evolution, minimize
   
   # Stage 1: Global search (handle multiple local minima)
   bounds = [(0.01, 0.5), (0.1, 10), (0.01, 0.5), (0.1, 2.0), (-0.95, 0.1)]
   
   result_global = differential_evolution(
       calibration_objective, 
       bounds, 
       args=(market_data,),
       maxiter=200,
       popsize=20,
       seed=42
   )
   
   # Stage 2: Local refinement (polish the solution)
   result_local = minimize(
       calibration_objective,
       x0=result_global.x,
       args=(market_data,),
       method='L-BFGS-B',
       bounds=bounds
   )
   
   calibrated_params = result_local.x
   ```

d) **Stability and uncertainty analysis**:
   ```python
   def stability_test(calibrated_params, market_data, n_perturbations=100):
       """Test parameter sensitivity to data perturbations"""
       param_variations = []
       
       for i in range(n_perturbations):
           # Perturb market data within bid-ask spreads
           noisy_data = add_noise(market_data, noise_level=0.02)
           
           # Re-calibrate with perturbed data
           perturbed_params = calibrate_heston(noisy_data)
           param_variations.append(perturbed_params)
       
       # Analyze parameter stability
       param_std = np.std(param_variations, axis=0)
       confidence_intervals = np.percentile(param_variations, [2.5, 97.5], axis=0)
       
       return param_std, confidence_intervals
   ```

e) **Model validation and diagnostics**:
   - **In-sample fit**: RMSE, maximum error, R-squared
   - **Out-of-sample**: Hold out 20% of options for testing
   - **Volatility surface smoothness**: Check for arbitrage violations
   - **Greeks stability**: Ensure calibrated model produces stable Greeks

f) **Production-quality error handling**:
   ```python
   def robust_heston_calibration(market_data):
       """Production wrapper with comprehensive error handling"""
       try:
           # Data validation
           validate_market_data(market_data)
           
           # Calibration
           params = calibrate_heston_core(market_data)
           
           # Model validation
           validation_results = validate_calibrated_model(params, market_data)
           
           if validation_results['max_error'] > 0.05:  # 5% threshold
               warnings.warn("Calibration quality poor - consider manual review")
               
           return {
               'parameters': params,
               'validation': validation_results,
               'timestamp': datetime.now(),
               'market_data_hash': hash_market_data(market_data)
           }
           
       except Exception as e:
           logger.error(f"Calibration failed: {e}")
           return fallback_parameters()  # Use previous day's parameters
   ```

**Expected Results**:
- **Parameter recovery**: Should recover true parameters within ±20% (realistic given market noise)
- **Fit quality**: RMSE < 2% of average option price
- **Stability**: Parameter std dev < 10% of parameter value
- **Speed**: Full calibration in <30 seconds (acceptable for daily recalibration)

**Real-World Challenges to Address**:
- **Multiple local minima**: Global optimization essential
- **Parameter correlation**: Some parameter combinations give similar prices
- **Market microstructure**: Bid-ask spreads, stale quotes, illiquid options
- **Model risk**: Heston itself is an approximation

**Success Criteria**:
- Recover true parameters within 20% in 80%+ of noisy scenarios
- Achieve stable calibration (parameter std dev < 10%)
- Generate arbitrage-free volatility surface
- Pass comprehensive validation suite
- Handle realistic data quality issues gracefully

*Learning objective: Master the complete workflow for production-quality multi-parameter model calibration including optimization, validation, and stability analysis.*

---

**18.16** **Portfolio Greeks and Risk Management**

Compute portfolio-level Greeks for risk management using advanced methods.

a) Create a portfolio of 50 options with different strikes, maturities, and option types (calls/puts)
b) Implement portfolio Greeks using finite difference bumping (baseline method)
c) Implement portfolio Greeks using pathwise derivatives (where applicable) + LRM (for digitals)
d) Implement automatic differentiation using JAX for portfolio Greeks
e) Compare computational cost: bumping vs. pathwise vs. AD for the full portfolio
f) Implement Greek aggregation: delta by underlying, vega by maturity bucket, etc.
g) Create a risk report: maximum 1-day loss under 1% stock move, 10% vol move

*Learning objective: Apply Greeks methods to realistic portfolio risk management scenarios.*

---

**18.17** **Comprehensive Method Comparison and Production System Design**

Design and implement a complete option pricing and risk management system.

a) **Architecture**: Design a system that can price and compute Greeks for 1000+ options using multiple methods
b) **Method Selection**: Implement automatic method selection based on option type and requirements
c) **Validation Layer**: Implement comprehensive cross-method validation with automated alerts
d) **Performance**: Benchmark all methods and create performance profiles
e) **Calibration Pipeline**: Implement end-to-end calibration from market data to calibrated parameters
f) **Error Handling**: Implement robust error handling and fallback methods
g) **Production Testing**: Run stress tests with extreme market conditions, missing data, etc.
h) **Reporting**: Generate comprehensive pricing and risk reports with confidence intervals

Specific requirements:
- Handle 1000 European options in <10 seconds (pricing + Greeks)
- Automatic validation with <0.1% tolerance for Europeans, <1% for exotics
- Robust calibration with constraint handling and stability tests
- Production-quality error handling and logging

*Learning objective: Integrate all chapter concepts into a production-quality system that could be used in a trading environment.*

---

## Solutions

### Solution File Organization

<a id="solution-file-organization"></a>
- **[Part A: Basic Level Exercises 18.1-18.5 →](../solutions/ch18_solutions_a.md)** (Finite Difference, CRN, IV inversion, Greeks validation, FFT setup)
- **[Part B: Intermediate Level Exercises 18.6-18.11 →](../solutions/ch18_solutions_b.md)** (Pathwise vs LRM, PDE Greeks, Carr-Madan FFT, IV surface, validation framework, calibration)
- **[Part C: Advanced Level Exercises 18.12-18.17 →](../solutions/ch18_solutions_c.md)** (Asian options, discontinuous payoffs, FFT optimization, Heston calibration, portfolio Greeks, production system)

---

## Additional Reference Books for Implementation

**Numerical Mathematics**:
- Numerical Recipes (general algorithms: Ch 2-3 linear algebra, Ch 9 root finding, Ch 10 optimization, Ch 19-20 PDEs)
- Nocedal & Wright "Numerical Optimization" (calibration algorithms)
- Strang "Linear Algebra and Learning from Data" (matrix methods for PDE)

**Finance-Specific**:
- Glasserman "Monte Carlo Methods" (Chapters 1-8, comprehensive MC coverage)
- Duffy "Finite Difference Methods" (Part II-VI, comprehensive FDM)
- Seydel "Tools for Computational Finance" (Chapters 1-7, practical algorithms)
- Brandimarte "Numerical Methods in Finance" (Chapters 3-5, broad overview)
- Carr & Madan (1999 paper) (FFT methods)

**Usage Priority**:
1. **Greeks (Sec 18.1)**: Glasserman Ch 7 (primary), Seydel Ch 3.7 (adjoints)
2. **FFT (Sec 18.2)**: Carr-Madan paper (primary), Seydel Ch 7 (context)
3. **Calibration (Sec 18.3)**: Seydel Ch 1.10 (framework), Numerical Recipes (algorithms)
4. **Validation (Sec 18.4)**: Cross-method comparison and convergence analysis

---
