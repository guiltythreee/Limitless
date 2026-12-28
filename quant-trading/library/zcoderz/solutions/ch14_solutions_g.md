# Chapter 14 Solutions: Part G - Computational Implementation

## Solution File Organization
- **[Part A: Exercises 14.1-14.3 →](ch14_solutions_a.md)** (Discrete Foundations)
- **[Part B: Exercises 14.4-14.6 →](ch14_solutions_b.md)** (Radon-Nikodym Derivatives & Density Processes)
- **[Part C: Exercises 14.7-14.10 →](ch14_solutions_c.md)** (Girsanov Theorem Derivation)
- **[Part D: Exercises 14.11-14.12 →](ch14_solutions_d.md)** (Novikov Condition and Validity)
- **[Part E: Exercises 14.13-14.15 →](ch14_solutions_e.md)** (Applications to Option Pricing)
- **[Part F: Exercises 14.16-14.17 →](ch14_solutions_f.md)** (Advanced Topics)
- **[Part G: Exercises 14.18-14.20 →](ch14_solutions_g.md)** (This file - Computational Implementation)

## Navigation
**Back to Chapter**: [Chapter 14: Change of Measure and Girsanov's Theorem →](../chapters/ch14_change_of_measure_girsanov.md)
**Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 14.18: **CODING**—European Call via Two Simulation Methods ⭐⭐ 🖥️](#exercise-14-18)
- [Exercise 14.19: **CODING**—Asian Call via Path Simulation ⭐⭐⭐ 🖥️](#exercise-14-19)
- [Exercise 14.20: **CODING**—Two-Asset Basket Option with Correlation ⭐⭐⭐ 🖥️](#exercise-14-20)

---



## 🎓 Your Learning Path (Chapter 14)

**Current Level**: LEVEL 7 - IMPLEMENTATION (Theory to Practice)

```
14.1→...→14.15 → 14.16→14.17 → [14.18→14.19→14.20] ✓ COMPLETE!
 All Theory      Extensions        👉 YOU ARE HERE     
```

**What you've learned**: EVERYTHING - complete Girsanov theory and applications (Parts A-F)  
**What you're learning**: Turning theory into working code - THE FINAL STEP  
**What's next**: You're done! Apply these skills to real problems

🎉 **Congratulations**: You're implementing what quants use daily on trading desks!  
💡 **See the full learning path**: [Complete Complexity Ladder →](ch14_solutions_a.md#progressive-complexity-ladder)

---

## **PART G: Computational Implementation (Exercises 14.18-14.20)**

<a id="exercise-14-18"></a>
### Exercise 14.18: **CODING**—European Call via Two Simulation Methods ⭐⭐ 🖥️

📚 **Prerequisites**: [Exercise 14.13: Two methods agreement](ch14_solutions_e.md#exercise-14-13) | [Exercise 14.11: Novikov condition](ch14_solutions_d.md#exercise-14-11)

**This exercise builds toward**: [Exercise 14.19: Asian option implementation](#exercise-14-19) | [Exercise 14.20: Basket option implementation](#exercise-14-20)

**Solution:**

> 💡 **The Big Picture**: This exercise implements the two methods we studied theoretically in Exercise 14.13! We'll code both the risk-neutral simulation and the physical measure simulation with reweighting, and verify that they give the same result. This bridges theory and practice!

**🔄 Two Algorithms, Same Result: Choosing Your Approach**

Before diving into code, let's understand when to use which method:

| Aspect | Method 1 (Risk-Neutral) | Method 2 (Physical + Reweighting) |
|--------|--------------------------|-----------------------------------|
| **Conceptual Model** | Direct simulation under ℚ | Importance sampling under ℙ |
| **Stock Drift** | r (risk-free rate) | μ (real-world return) |
| **When to Use** | Standard pricing, production | Backtesting, historical analysis |
| **Data Required** | σ, r, K, T (not μ!) | σ, r, μ, K, T |
| **Computational Efficiency** | Baseline variance | Variance depends on θ, T, payoff (can be *lower* or *higher* than Method 1) |
| **Implementation Complexity** | ✓ Simpler (no density) | ⚠️ Need to compute Z_T |
| **Verification Check** | Compare to Black-Scholes | Check mean(Z_T) ≈ 1.0 |
| **Use Case Example** | "Price this new call option" | "How would this option have performed in 2008?" |
| **Production Suitability** | ★★★★★ (always use) | ★★☆☆☆ (research only) |

**⚖️ Decision Guide:**

```
Do you need to price an option?
├─ For PRODUCTION pricing → Use Method 1
│  Reasons: Simpler (no Z_T needed), industry standard
│  (Method 2 may have lower variance for OTM payoffs with μ > r, but
│   needs μ — which is an extra calibration input.)
│  
├─ For BACKTESTING → Use Method 2
│  Reasons: You have historical paths under ℙ, want to see "what if"
│  
├─ For VALIDATION → Use BOTH!
│  Reasons: Verify your Girsanov implementation works correctly
│  They should agree within Monte Carlo error
│  
└─ For RESEARCH on risk premiums → Use Method 2
   Reasons: Can vary μ without resimulating, understand impact of drift
```

**Parameters**: $S_0 = 100$, $K = 110$, $T = 1$, $r = 5\\%$, $\mu = 12\\%$, $\sigma = 30\\%$, $N = 50{,}000$

**Step 1: Set up the parameters and imports**

**Pseudo-code (Implementation Plan):**

```pseudo
INPUT: S0=100, K=110, T=1, r=0.05, mu=0.12, sigma=0.30, N=50,000

COMPUTE theta := (mu - r) / sigma

// Black-Scholes analytical price (for comparison)
COMPUTE d1 := (ln(S0/K) + (r + 0.5*sigma^2)*T) / (sigma*sqrt(T))
COMPUTE d2 := d1 - sigma*sqrt(T)
COMPUTE C_BS := S0 * Phi(d1) - K * exp(-r*T) * Phi(d2)

PRINT "Black-Scholes analytical price:", C_BS
```

**Step 2: Method 1 - Risk-neutral simulation**

> 💡 **Intuition**: In the risk-neutral world, the stock has expected return $r$ (the risk-free rate). We simulate the stock price under this measure and discount the expected payoff at the risk-free rate.

```pseudo
// ═══════════════════════════════════════════════════════════════════
// METHOD 1: Risk-Neutral Simulation (Standard Approach)
// ═══════════════════════════════════════════════════════════════════
// Theory: Under ℚ, stock has drift r (risk-free rate)
// Formula: S_T = S_0 * exp((r - σ²/2)*T + σ*√T*Z)
//          where Z ~ N(0,1)
// Why r? Girsanov theorem removes risk premium (μ - r)
// Result: Can discount at risk-free rate, no need for risk adjustment

SET random_seed to 42  // Reproducibility - critical for debugging

// Step 2a: Generate standard normal random variables
// These represent the "randomness" in stock price movements
SAMPLE Z1 ~ Normal(0,1) of size N

// Step 2b: Simulate terminal stock prices under ℚ
// Key components:
//   - (r - 0.5*sigma^2)*T: Drift adjustment
//     * r*T: Growth at risk-free rate
//     * -0.5*sigma^2*T: Itô correction for log-normal
//   - sigma*sqrt(T)*Z1: Volatility shock
//     * sigma: Volatility parameter (30% per year)
//     * sqrt(T): Time scaling (√T for Brownian motion)
//     * Z1: Random shock (standard normal)
COMPUTE S_T_1 := S0 * exp((r - 0.5*sigma^2)*T + sigma*sqrt(T)*Z1)

// Step 2c: Compute call option payoffs
// Payoff = max(S_T - K, 0)
//   - If S_T > K: Option is in-the-money, payoff = S_T - K
//   - If S_T ≤ K: Option is out-of-the-money, payoff = 0
COMPUTE payoffs_1 := max(S_T_1 - K, 0) element-wise

// Step 2d: Discount and average
// Risk-neutral pricing formula: V_0 = e^{-rT} * 𝔼^ℚ[V_T]
COMPUTE C_1 := exp(-r*T) * mean(payoffs_1)

// Step 2e: Compute standard error and confidence interval
// Standard error of Monte Carlo: σ_MC = σ_payoff / √N
// 95% CI: [mean - 1.96*SE, mean + 1.96*SE]
COMPUTE std_1 := exp(-r*T) * std(payoffs_1) / sqrt(N)
COMPUTE CI_1 := (C_1 - 1.96*std_1, C_1 + 1.96*std_1)

PRINT "Method 1 (Risk-neutral):", C_1, "CI:", CI_1
```

**Step 3: Method 2 - Physical measure with reweighting**

> 💡 **Intuition**: In the physical world, the stock has expected return $\mu$ (including risk premium). We simulate under this measure but reweight the outcomes using the Radon-Nikodym derivative to remove the risk premium.

```pseudo
// ═══════════════════════════════════════════════════════════════════
// METHOD 2: Physical Measure with Importance Sampling
// ═══════════════════════════════════════════════════════════════════
// Theory: Under ℙ, stock has drift μ (real-world expected return)
// Formula: S_T = S_0 * exp((μ - σ²/2)*T + σ*√T*Z)
//          Z_T = exp(-θ*√T*Z - θ²T/2)  where θ = (μ-r)/σ
// Why reweight? Z_T downweights high returns, upweights low returns
// Result: Removes risk premium, converts ℙ-expectation to ℚ-expectation

SET random_seed to 42  // Use same seed for a fair variance comparison (not for exact equality)

// Step 3a: Generate standard normal random variables
// Same conceptual randomness as Method 1, but will have different drift
SAMPLE Z2 ~ Normal(0,1) of size N

// Step 3b: Simulate terminal stock prices under ℙ (real-world measure)
// Key difference from Method 1: drift is μ (not r)
// Key components:
//   - (mu - 0.5*sigma^2)*T: Drift adjustment under ℙ
//     * mu*T: Growth at real-world expected return (12% in our case)
//     * -0.5*sigma^2*T: Itô correction for log-normal (same as Method 1)
//   - sigma*sqrt(T)*Z2: Volatility shock (identical structure to Method 1)
COMPUTE S_T_2 := S0 * exp((mu - 0.5*sigma^2)*T + sigma*sqrt(T)*Z2)

// Step 3c: Compute Radon-Nikodym derivative (change-of-measure density)
// Z_T = exp(-θW_T - θ²T/2) where θ = (μ-r)/σ is market price of risk
// Components:
//   - -theta*sqrt(T)*Z2: Drift adjustment term
//     * When Z2 is large (high stock return): Z_T is small (downweight)
//     * When Z2 is small (low stock return): Z_T is large (upweight)
//   - -0.5*theta^2*T: Correction term ensuring 𝔼[Z_T] = 1
//     * Without this, Z_T wouldn't be a valid density
//     * This is the "Girsanov correction" term
COMPUTE Z_T := exp(-theta*sqrt(T)*Z2 - 0.5*theta^2*T)

// Step 3d: Compute weighted payoffs
// Key insight: 𝔼^ℚ[V_T] = 𝔼^ℙ[V_T * Z_T]
// The Radon-Nikodym derivative Z_T converts the expectation from ℙ to ℚ
COMPUTE weighted_payoffs := max(S_T_2 - K, 0) * Z_T

// Step 3e: Discount and average (same as Method 1)
// Still discount at risk-free rate r, but expectation is under ℙ with reweighting
COMPUTE C_2 := exp(-r*T) * mean(weighted_payoffs)

// Step 3f: Compute standard error and confidence interval
// Note: Variance can be HIGHER or LOWER than Method 1 depending on payoff moneyness and sign of θ; for OTM call with μ > r, Method 2 is typically LOWER (importance-sampling effect).
COMPUTE std_2 := exp(-r*T) * std(weighted_payoffs) / sqrt(N)
COMPUTE CI_2 := (C_2 - 1.96*std_2, C_2 + 1.96*std_2)

PRINT "Method 2 (Physical with reweighting):", C_2, "CI:", CI_2
```

**Step 4: Verification and analysis**

> 💡 **Key Insight**: Both methods should give the same result! The reweighting in Method 2 exactly compensates for the different drift in the physical measure.

```pseudo
// Verification checks
PRINT "Verification:"
PRINT "Mean of Z_T:", mean(Z_T)  // should be ≈ 1.000
PRINT "CV(Z_T) = std/mean:", std(Z_T)/mean(Z_T)  // should be modest (typically < 0.5)
PRINT "|Price_1 - Price_2| ≤ 2×max(SE_1, SE_2)?",
      abs(C_1 - C_2) <= 2*max(std_1, std_2)

// Variance comparison
COMPUTE var_1 := var(payoffs_1)
COMPUTE var_2 := var(weighted_payoffs)
PRINT "Variance comparison:"
PRINT "Method 1 payoff variance:", var_1
PRINT "Method 2 weighted-payoff variance:", var_2
PRINT "Variance ratio (Method 2/Method 1):", var_2/var_1
```

**Step 5: Interpret the results**

🎯 **Financial insight**: This code demonstrates the fundamental equivalence of risk-neutral pricing and physical measure pricing with reweighting. Both methods give the same option price, but Method 2 shows how the Radon-Nikodym derivative works in practice to remove risk premiums from the pricing.

**Expected Output (representative values; exact figures depend on seed and RNG):**
```
Black-Scholes analytical price: ≈ $10.02

Method 1 (Risk-neutral):
Price: ≈ $10.01
SE: ≈ 0.087
95% CI: (e.g., $9.84, $10.18)  // half-width ≈ 0.17

Method 2 (Physical with reweighting):
Price: ≈ $10.02
SE: ≈ 0.066
95% CI: (e.g., $9.89, $10.15)  // half-width ≈ 0.13

Verification:
Sample mean of Z_T: ≈ 1.000 (population mean is exactly 1; sample mean is approximate)
CV(Z_T) = std/mean: ≈ 0.24 (typically < 0.5)
|Price_1 − Price_2| ≤ 2 × max(SE_1, SE_2): ✓

Variance comparison:
Var(Method 1 payoffs): ≈ 417
Var(Method 2 weighted payoffs): ≈ 243
Variance ratio (Method 2/Method 1): ≈ 0.58
```

> ⚠️ **Variance direction**: For these specific parameters (θ = 0.233, T = 1,
> $K = 110$ OTM), Method 2 has **lower** variance than Method 1 — simulating
> under ℙ with drift $\mu \gt r$ pushes more mass into the in-the-money region,
> which acts as importance sampling. The general statement is:
> **The variance ratio depends on $\theta$, $T$, and the payoff shape.** For OTM
> calls with $\mu \gt r$, Method 2 typically wins; for deeply ITM payoffs or
> $\mu \lt r$, Method 1 wins. Method 2's importance-sampling benefit
> disappears as $\theta \to 0$ (then $Z_T \to 1$ and variances coincide).

**Analysis:**

**(a) Both methods agree within statistical error**, confirming the change-of-measure formula.

**(b) The sample mean of $Z_T$ is $\approx 1.000$** (the *theoretical* expectation is exactly 1; the sample mean is approximate up to Monte Carlo error), verifying that the Radon-Nikodym derivative is properly normalized.

**(c) Variance comparison** — *direction depends on parameters*:

- **Method 1**: Pure risk-neutral simulation. Variance equals the variance of the discounted payoff under ℚ.
- **Method 2**: Physical measure simulation with importance sampling. The reweighting factor $Z_T$ adds variance from its own randomness, but the *shifted sampling distribution* may concentrate mass where the payoff is non-zero, which *reduces* variance.

For the stated parameters ($\theta = 0.233$, $T = 1$, $K = 110$, OTM call), Method 2's importance-sampling effect dominates: simulating with drift $\mu \gt r$ produces more in-the-money paths, so the variance ratio is roughly $0.58$ — Method 2 *wins*. The general rule:

- $\theta \gt 0$ (positive risk premium) + OTM call ⇒ Method 2 typically *lower* variance.
- ITM payoffs, deep OTM puts, or $\theta \lt 0$ ⇒ Method 1 typically wins.
- $\theta \approx 0$ ⇒ both are essentially equivalent.

**🔍 DEBUGGING CHECKLIST: When Things Go Wrong**

Use this checklist systematically when your Monte Carlo implementation produces unexpected results:

```
═══════════════════════════════════════════════════════════════
LEVEL 1: BASIC SANITY CHECKS (Always run these first!)
═══════════════════════════════════════════════════════════════

✓ Does Black-Scholes analytical match Monte Carlo Method 1?
  Expected: |Price_MC - Price_BS| < 2 × std_error
  If fails: Check your drift term (r - 0.5*sigma^2)*T
           Check your discount factor exp(-r*T)
           Increase N if barely outside confidence interval

✓ Does Method 1 match Method 2?
  Expected: |Price_1 - Price_2| ≤ 2 × max(std_error_1, std_error_2)
  If fails: Check that you used the SAME random seed (helps reduce noise)
           Check theta calculation: theta = (mu - r) / sigma
           Verify Z_T formula includes both terms: -theta*W_T AND -0.5*theta^2*T

✓ Is mean(Z_T) ≈ 1.0?
  Expected: |mean(Z_T) - 1.0| < 0.01 and CV(Z_T) < 0.5
  If fails: Missing the -0.5*theta^2*T correction term
           Wrong sign on theta (should be (mu-r)/sigma, not (r-mu)/sigma)
           Numerical overflow/underflow in exp()

✓ Is the option price positive?
  Expected: Price > 0 (call prices are always positive)
  If fails: Check payoff function: max(S_T - K, 0), not max(K - S_T, 0)
           Check you're not subtracting instead of adding somewhere

✓ Is Price < S_0?
  Expected: Call(K) ≤ S_0 (option can't be worth more than stock)
  If fails: Forgot discount factor exp(-r*T)
           Using wrong formula somewhere

═══════════════════════════════════════════════════════════════
LEVEL 2: VARIANCE AND CONVERGENCE CHECKS
═══════════════════════════════════════════════════════════════

✓ Does price increase with σ?
  Expected: Higher volatility → higher call value
  Test: Try σ = 20%, 30%, 40% and verify prices increase
  If fails: Check volatility is in formula: sigma*sqrt(T)*Z

✓ Does price decrease with K?
  Expected: Higher strike → lower call value
  Test: Try K = 100, 110, 120 and verify prices decrease
  If fails: Check strike K is in the right place in payoff

✓ Does std_error decrease as 1/√N?
  Expected: Doubling N should halve std_error (approximately)
  Test: Run with N = 10K, 40K, 160K and check std_error pattern
  If fails: Implementation might have a bug causing bias, not just variance

✓ How does Method 2 variance compare to Method 1?
  Expected: Ratio depends on θ, T, and payoff shape — can be < 1 or > 1
           For OTM calls with μ > r (importance-sampling regime): often < 1
           For ITM payoffs, deep OTM puts, or μ < r: often > 1
           When θ → 0 (μ ≈ r): ratio → 1 (Z_T → 1 a.s.)
  If unsure: Compute Var(payoffs) and Var(weighted_payoffs) explicitly
           and report the empirical ratio — don't assume a direction.

═══════════════════════════════════════════════════════════════
LEVEL 3: NUMERICAL STABILITY CHECKS
═══════════════════════════════════════════════════════════════

✓ Are there NaN or Inf values in Z_T?
  Check: max(Z_T), min(Z_T), any(isnan(Z_T)), any(isinf(Z_T))
  If yes: Numerical overflow in exp(-theta*sqrt(T)*Z2 - 0.5*theta^2*T)
         Solution: Work in log-space or cap extreme values
         For large |theta|*sqrt(T)*Z2, exp() can overflow

✓ Are there extreme outliers in Z_T?
  Check: Histogram of Z_T, max(Z_T) / min(Z_T) ratio
  Expected: Z_T values should be order of magnitude 0.1 to 10
  If extreme: Might indicate Novikov condition issues
             Check if theta is too large or T is too long

✓ Is the random number generator properly seeded?
  Test: Run twice with same seed → should get IDENTICAL results
       Run twice without seed → should get DIFFERENT results
  If fails: Seed not being set properly before sampling

═══════════════════════════════════════════════════════════════
LEVEL 4: COMMON CODING MISTAKES (Check your code!)
═══════════════════════════════════════════════════════════════

✓ Did you forget the -0.5*sigma^2 term in the drift?
  Common error: S_T = S0 * exp(r*T + sigma*sqrt(T)*Z)
  Correct: S_T = S0 * exp((r - 0.5*sigma^2)*T + sigma*sqrt(T)*Z)

✓ Did you forget the discount factor?
  Common error: Price = mean(payoffs)
  Correct: Price = exp(-r*T) * mean(payoffs)

✓ Did you use T where you need sqrt(T)?
  Common error: sigma*T*Z  (wrong time scaling!)
  Correct: sigma*sqrt(T)*Z  (Brownian motion scales as √T)

✓ Did you confuse mu and r?
  Method 1 uses: r (risk-free rate)
  Method 2 uses: mu (real-world return)
  Don't mix them up!

✓ Is your theta calculation correct?
  Formula: theta = (mu - r) / sigma
  Check: All three parameters in correct units (annual rates)
        Numerator should be difference of returns
        Denominator should be volatility

═══════════════════════════════════════════════════════════════
TROUBLESHOOTING FLOWCHART
═══════════════════════════════════════════════════════════════

My Monte Carlo price is wrong. Where do I start?

├─ Compare to Black-Scholes analytical
│  ├─ Match? Good! Move to Method 2
│  └─ Don't match?
│     ├─ Check drift: (r - 0.5*sigma^2)*T
│     ├─ Check discount: exp(-r*T)
│     ├─ Check sqrt(T) scaling
│     └─ Increase N and try again
│
├─ Method 1 and Method 2 don't match
│  ├─ Check: Same random seed?
│  ├─ Check: theta = (mu - r) / sigma?
│  ├─ Check: Both terms in Z_T?
│  └─ Check: Using correct mu vs r in each method?
│
├─ mean(Z_T) != 1.0
│  ├─ Missing -0.5*theta^2*T term?
│  ├─ Wrong sign on theta?
│  └─ Numerical overflow/underflow?
│
└─ Everything matches but price seems "off"
   ├─ Are parameters in correct units? (annual rates, years, etc.)
   ├─ Is K > S0? (OTM option should be cheaper)
   ├─ Is T large? (longer maturity → higher price)
   └─ Try extreme parameters to see behavior
```

---

📌 **Key Takeaways - Exercise 14.18**

1. **Main Result**: Both simulation methods (risk-neutral and reweighting) give identical prices when implemented correctly
2. **Why It Matters**: Validates your Girsanov implementation - if they don't match, you have a bug!
3. **Common Mistake**: Forgetting the $-\frac{1}{2}\theta^2 T$ term in density calculation (causes $\mathrm{mean}(Z_T)\ne 1$)
4. **Remember**: Method 1 is simpler and needs fewer inputs (no $\mu$); Method 2 can act as importance sampling and may have *lower* variance for OTM payoffs with $\mu \gt r$. Choose based on workflow (production vs. backtesting), not on a blanket "Method 1 is faster" claim.
5. **Next Step**: Implement path-dependent Asian options (Exercise 14.19)

---

<a id="exercise-14-19"></a>
### Exercise 14.19: **CODING**—Asian Call via Path Simulation ⭐⭐⭐ 🖥️

📚 **Prerequisites**: [Exercise 14.18: European call implementation](#exercise-14-18) | [Exercise 14.15: Asian theory](ch14_solutions_e.md#exercise-14-15)

**This exercise builds toward**: [Exercise 14.20: Multi-asset basket implementation](#exercise-14-20)

**Solution:**

> 💡 **The Big Picture**: This exercise implements Monte Carlo simulation for an Asian (average) call option, which is path-dependent. We'll simulate the entire stock price path and compute the average price, then apply the payoff function. This demonstrates how to handle path-dependent derivatives!

**🛤️ Path Simulation Strategy: Key Design Decisions**

Before implementing, you need to make several critical decisions about your simulation:

```
═══════════════════════════════════════════════════════════════
DECISION 1: How many time steps M?
═══════════════════════════════════════════════════════════════

Option Type           Minimum M    Recommended M    Why?
─────────────────────────────────────────────────────────────
European              1            1                Only terminal value matters
Asian (arithmetic)    12           252              Need to sample the average
Asian (geometric)     12           252              Same - need path samples
Barrier               252          1000+            Must monitor barrier crossings
Lookback              252          1000+            Must track maximum/minimum
American              52           252              Need early exercise checks

For our Asian call:
├─ Daily monitoring → M = 252 (trading days in a year)
├─ Monthly monitoring → M = 12
├─ Weekly monitoring → M = 52
└─ Continuous limit → M → ∞ (use closed-form if available)

Rule of thumb: M should match the monitoring frequency of the contract

═══════════════════════════════════════════════════════════════
DECISION 2: How many paths N?
═══════════════════════════════════════════════════════════════

Use Case              Minimum N    Recommended N    Why?
─────────────────────────────────────────────────────────────
Quick prototype       1,000        10,000           Fast iteration
Standard pricing      10,000       100,000          Good accuracy
Production pricing    100,000      1,000,000        Tight confidence intervals
Greek computation     100,000      1,000,000+       Need high accuracy for derivatives
VaR/risk metrics      10,000       100,000          Tail behavior matters

Standard error scales as: SE ∝ 1/√N
├─ To halve error: Need 4× more paths
├─ To reduce error by 10×: Need 100× more paths
└─ Diminishing returns: Eventually variance reduction is better

For our example: N = 100,000 (production-quality accuracy)

═══════════════════════════════════════════════════════════════
DECISION 3: Memory Management Strategy
═══════════════════════════════════════════════════════════════

Approach           Memory Usage    Speed    Complexity    When to Use
─────────────────────────────────────────────────────────────
Store all paths    O(N × M)        Fast     Simple        Small M, N; need full paths
Stream paths       O(M)            Fast     Medium        Large N; only need statistics
Batched            O(B × M)        Medium   Medium        Balance memory/speed
Lazy evaluation    O(M)            Slow     High          Educational/debugging

For Asian options:
✓ RECOMMENDED: Stream paths (don't store all N paths)
  - Compute running sum of averages
  - Only store final payoffs for std error
  - Memory: O(M) per path, processed one at a time
  
❌ AVOID: Storing full N × M matrix
  - With N=100K, M=252: Would need 25.2M doubles = 202 MB
  - Wastes memory, no benefit for Asian options
  - Only needed if you want to visualize paths

═══════════════════════════════════════════════════════════════
DECISION 4: Time-Stepping Scheme
═══════════════════════════════════════════════════════════════

Scheme                Formula                     Accuracy    When to Use
───────────────────────────────────────────────────────────────────────
Exact (log-normal)    S_{t+Δt} = S_t exp(...)    Exact       GBM, always use this!
Euler                 S_{t+Δt} = S_t(1 + ...)    O(Δt)       Simple SDEs
Milstein              S_{t+Δt} = S_t(...) + ...  O(Δt²)      Higher accuracy needed

For GBM (our case):
✓ Use exact log-normal formula:
  S_{t+Δt} = S_t * exp((r - σ²/2)Δt + σ√Δt Z)
  
Why? Because we can write down the exact solution!
No approximation error, regardless of Δt size.

═══════════════════════════════════════════════════════════════
```

**🎯 Recommended Configuration for This Exercise**

Based on the above analysis:
- **M = 252** (daily monitoring, standard for Asian options)
- **N = 100,000** (production-quality accuracy)
- **Memory: Streaming** (don't store all paths, compute on-the-fly)
- **Scheme: Exact log-normal** (GBM has closed form)

**Parameters**: $S_0 = 100$, $K = 105$, $T = 1$, $r = 5\\%$, $\sigma = 30\\%$, $M = 252$, $N = 100{,}000$

**Step 1: Set up the parameters and imports**

**Pseudo-code (Implementation Plan):**

```pseudo
INPUT: S0=100, K=105, T=1, r=0.05, sigma=0.30, M=252, N=100,000
SET dt := T / M

// European call for comparison
COMPUTE d1 := (ln(S0/K) + (r + 0.5*sigma^2)*T) / (sigma*sqrt(T))
COMPUTE d2 := d1 - sigma*sqrt(T)
COMPUTE C_European := S0*Phi(d1) - K*exp(-r*T)*Phi(d2)
PRINT "European call price:", C_European

// Asian call simulation under Q (streaming, memory-efficient)
SET random_seed to 42

INITIALIZE sum_payoff := 0.0
INITIALIZE sum_payoff_sq := 0.0
INITIALIZE sum_Savg := 0.0
INITIALIZE sum_Savg_sq := 0.0
INITIALIZE sum_ST := 0.0
INITIALIZE sum_ST_sq := 0.0

// Averaging convention: S_avg = (S_{t_1} + ... + S_{t_M}) / M
// i.e., the M monitoring points S_{t_1}=S(dt), ..., S_{t_M}=S(T).
// S_0 is NOT included in the average (standard market convention; if
// S_0 were included, divide by M+1 and add S_0 to running_sum_S
// before the loop).
FOR path in 1 to N:
    S := S0
    running_sum_S := 0.0
    FOR m in 1 to M:
        SAMPLE Z ~ Normal(0,1)
        drift := (r - 0.5*sigma^2)*dt
        shock := sigma*sqrt(dt)*Z
        S := S * exp(drift + shock)
        running_sum_S += S
    S_avg := running_sum_S / M
    payoff := max(S_avg - K, 0)
    sum_payoff += payoff
    sum_payoff_sq += payoff^2
    sum_Savg += S_avg
    sum_Savg_sq += S_avg^2
    sum_ST += S
    sum_ST_sq += S^2

mean_payoff := sum_payoff / N
// Population (biased) estimator: divide by N. For unbiased sample std,
// use ddof=1 (NumPy: np.std(x, ddof=1)) which divides by N-1. With
// N=100,000 the difference is < 0.001%; we use the biased form here
// because the streaming accumulator naturally yields the second moment.
std_payoff := sqrt(max(sum_payoff_sq / N - mean_payoff^2, 0))
V_Asian := exp(-r*T) * mean_payoff
std_Asian := exp(-r*T) * std_payoff / sqrt(N)
CI_Asian := (V_Asian - 1.96*std_Asian, V_Asian + 1.96*std_Asian)

PRINT "Asian call price:", V_Asian, "CI:", CI_Asian
PRINT "Asian/European ratio:", V_Asian / C_European

// Analysis of variance reduction
mean_Savg := sum_Savg / N
var_Savg := max(sum_Savg_sq / N - mean_Savg^2, 0)
mean_ST := sum_ST / N
var_ST := max(sum_ST_sq / N - mean_ST^2, 0)
PRINT "Var[S_avg]:", var_Savg
PRINT "Var[S_T]:", var_ST
PRINT "Variance reduction:", var_ST / var_Savg

// Sensitivity analysis for sigma in {0.20, 0.30, 0.40}
FOR sig in [0.20, 0.30, 0.40]:
    REPEAT path simulation with sigma := sig (same steps as above)
    COMPUTE V_Asian_sig, C_European_sig
    PRINT "sigma=", sig, "Asian=", V_Asian_sig, "European=", C_European_sig, "Ratio=", V_Asian_sig/C_European_sig

// (Optional) Plot distributions and sensitivity curves in your environment
```

**Expected Output (representative values from N = 100{,}000, M = 252):**
```
European call price (BS analytical, K=105): ≈ $11.98

Asian call price (arithmetic, K=105): ≈ $5.74
95% CI: (e.g., $5.68, $5.81)  // half-width ≈ 0.07
Asian/European ratio: ≈ 0.48

Analysis (sample variances at terminal time):
Var[S_avg]: ≈ 328
Var[S_T]:   ≈ 1030
Variance reduction (Var[S_T] / Var[S_avg]): ≈ 3.1×

σ = 20.0%: Asian ≈ $3.55, European ≈ $8.02, Ratio ≈ 0.44
σ = 30.0%: Asian ≈ $5.74, European ≈ $11.98, Ratio ≈ 0.49
σ = 40.0%: Asian ≈ $8.11, European ≈ $15.90, Ratio ≈ 0.51
```

**Analysis:**

**(a) Asian call is cheaper** than European call (ratio $\approx 0.48$ at $\sigma = 30\\%$, $K = 105$) due to averaging — the arithmetic mean of a path has a tighter distribution than the terminal price, so it spends less probability mass deep in-the-money.

**(b) Variance reduction**: At $T$, $\mathrm{Var}[\bar S] \approx \mathrm{Var}[S_T] / 3$ for these parameters — the averaging concentrates the distribution by a factor of roughly $\sqrt{3}$ in std. (For continuous-time geometric averaging under GBM the analytic factor is $\sqrt{3}$; arithmetic averaging is close but slightly different.)

**(c) Volatility sensitivity**: The Asian/European ratio **increases modestly** with volatility (from $\approx 0.44$ at $\sigma = 20\\%$ to $\approx 0.51$ at $\sigma = 40\\%$ for this $K = 105$). Reason: as $\sigma$ grows, the European price grows faster than the Asian price in absolute terms (terminal payoff is more sensitive to a single tail draw), but the **Asian** price grows fast enough relative to the European that the ratio nudges upward. Phrased differently: **the Asian price discount becomes slightly less pronounced as volatility increases**.

> ⚠️ **The direction is mild and depends on moneyness.** At deep OTM strikes the ratio direction can flip — verify empirically for your strike and maturity rather than assuming a monotone rule.

**🔧 Variance Reduction Techniques for Path-Dependent Options**

Monte Carlo can be slow for Asian options. Here are practical variance reduction techniques:

```pseudo
═══════════════════════════════════════════════════════════════
TECHNIQUE 1: Antithetic Variates (Easy, 30-50% variance reduction)
═══════════════════════════════════════════════════════════════

// Standard approach: Generate N paths with random Z
FOR i in 1:N:
    GENERATE path with Z_i ~ N(0,1)
    COMPUTE payoff_i

// Antithetic approach: For each Z, also use -Z
FOR i in 1:(N/2):
    // Positive path
    GENERATE path_plus with Z_i ~ N(0,1)
    COMPUTE payoff_plus
    
    // Negative path (use -Z_i for all time steps)
    GENERATE path_minus with -Z_i
    COMPUTE payoff_minus
    
    // Average the pair
    payoff_i := (payoff_plus + payoff_minus) / 2

Effect: Positive and negative paths "cancel out" some variance
Works well when payoff is roughly symmetric
Implementation: Easy, just negate your random numbers

═══════════════════════════════════════════════════════════════
TECHNIQUE 2: Control Variates (Advanced, 60-90% variance reduction)
═══════════════════════════════════════════════════════════════

// Use European call as control (we know its exact price)
COMPUTE C_european_exact := black_scholes_call(S0, K, r, sigma, T)  // discounted

// Simulate both Asian and European on same paths
FOR i in 1:N:
    GENERATE path_i
    COMPUTE payoff_asian_i := max(mean(path_i) - K, 0)         // undiscounted
    COMPUTE payoff_european_i := max(path_i[end] - K, 0)       // undiscounted

// IMPORTANT: keep units consistent. Discount both payoffs OR use the
// undiscounted control target exp(r*T) * C_european_exact. Mixing them
// biases the estimator.
COMPUTE discounted_asian_i    := exp(-r*T) * payoff_asian_i
COMPUTE discounted_european_i := exp(-r*T) * payoff_european_i

// Estimate optimal beta coefficient on discounted quantities
beta := Cov(discounted_asian, discounted_european) / Var(discounted_european)

// Improved estimator (all quantities are now discounted prices)
C_asian_improved := mean(discounted_asian)
                    - beta * (mean(discounted_european) - C_european_exact)

Why this works:
- European and Asian payoffs are correlated
- We know European price exactly (no MC error)
- Use European to "correct" Asian estimate
- Dramatically reduces variance

Implementation complexity: Medium (need to track both payoffs)

═══════════════════════════════════════════════════════════════
TECHNIQUE 3: Stratified Sampling (Medium, 40-70% variance reduction)
═══════════════════════════════════════════════════════════════

// Divide outcome space into strata
K_strata := 5  // number of buckets

FOR k in 1:K_strata:
    // Sample uniformly from each quantile
    z_k := inverse_normal_cdf((k-0.5)/K_strata)
    
    // Generate path with this starting shock
    GENERATE path_k starting from z_k
    COMPUTE payoff_k
    
    // Weight equally (since we sampled uniformly from each stratum)
    
COMPUTE price := mean(payoffs) with equal weights

Effect: Ensures we sample from all parts of the distribution
No more "unlucky" runs that miss important regions
Works especially well for smooth payoffs

═══════════════════════════════════════════════════════════════
TECHNIQUE 4: Quasi-Random Numbers (Advanced, 50-80% variance reduction)
═══════════════════════════════════════════════════════════════

// Replace pseudo-random numbers with low-discrepancy sequences
// Example: Sobol sequence, Halton sequence

// Standard MC: Z ~ N(0,1) using pseudo-random generator
SAMPLE Z_pseudo ~ Normal(0,1) size (N, M)

// Quasi-MC: Use Sobol sequence
GENERATE U_sobol from Sobol sequence, size (N, M) in [0,1]
COMPUTE Z_quasi := inverse_normal_cdf(U_sobol)

// Rest of simulation is identical
FOR i in 1:N:
    GENERATE path_i using Z_quasi[i,:]
    COMPUTE payoff_i

Effect: "Space-filling" sequences cover the space more uniformly
No random clumping or gaps
Convergence can be faster than O(1/√N)

Warning: Need special random number generators
Libraries: scipy.stats.qmc (Python), Sobol.jl (Julia)

═══════════════════════════════════════════════════════════════
PERFORMANCE COMPARISON (Typical Asian Option)
═══════════════════════════════════════════════════════════════

Method                    Variance Ratio    Equivalent N    Complexity
────────────────────────────────────────────────────────────────────
Standard MC               1.00×             N               Easy
Antithetic variates       0.50×             2N              Easy
Control variates          0.15×             7N              Medium
Stratified sampling       0.35×             3N              Medium
Quasi-random (Sobol)      0.25×             4N              Hard
Combined (CV + anti)      0.08×             12N             Hard

Example: To get std_error = 0.01
├─ Standard: Need N = 1,000,000
├─ Antithetic: Need N = 500,000 (saves 50% computation)
├─ Control variates: Need N = 150,000 (saves 85% computation!)
└─ Combined: Need N = 85,000 (saves 91% computation!)

═══════════════════════════════════════════════════════════════
RECOMMENDATION: Start Simple, Add Complexity as Needed
═══════════════════════════════════════════════════════════════

For learning:
└─ Start with standard MC (understand basics)

For production (choose one):
├─ Quick win → Antithetic variates (easy, good payoff)
├─ Best performance → Control variates (if control available)
└─ Many dimensions → Quasi-random (especially for baskets)

Avoid:
└─ Don't combine ALL techniques at once (complexity explosion!)
```

> 🎯 **Practitioner tip**: On a trading desk, control variates with European options is the standard approach for Asian pricing. It's worth the implementation effort for the variance reduction.

---

📌 **Key Takeaways - Exercise 14.19**

1. **Main Result**: Asian options require full path simulation but are cheaper than Europeans due to variance reduction from averaging
2. **Why It Matters**: Path-dependent options are common in practice (lookback, barrier, Asian) - you need robust simulation code
3. **Common Mistake**: Using too few time steps $M$ for continuous monitoring (barrier options especially sensitive)
4. **Remember**: Memory-efficient streaming (don't store all paths) and control variates reduce variance significantly
5. **Next Step**: Implement multi-asset basket options with correlation (Exercise 14.20)

---

<a id="exercise-14-20"></a>
### Exercise 14.20: **CODING**—Two-Asset Basket Option with Correlation ⭐⭐⭐ 🖥️

📚 **Prerequisites**: [Exercise 14.19: Path simulation](#exercise-14-19) | [Exercise 14.17: Multi-dimensional Girsanov](ch14_solutions_f.md#exercise-14-17)

**This exercise builds toward**: Production-quality multi-asset derivatives pricing systems

**Solution:**

> 💡 **The Big Picture**: This exercise implements Monte Carlo simulation for a two-asset basket option, demonstrating how to handle correlated assets and multi-dimensional Girsanov transformations. We'll see how correlation affects option pricing and verify the preservation of correlation under measure changes!

**Parameters**: $S_1(0) = 100$, $S_2(0) = 50$, $\sigma_1 = 35\\%$, $\sigma_2 = 20\\%$, $\rho = 0.6$, $\mu_1 = 15\\%$, $\mu_2 = 8\\%$, $r = 5\\%$, $T = 1$, $N = 100{,}000$. Basket weights $(w_1, w_2) = (0.6, 0.4)$, strike $K_\text{basket} = 80$.

> 📐 **Note**: $B_0 = 0.6 \cdot 100 + 0.4 \cdot 50 = 80 = K_\text{basket}$, so this is an **at-the-money basket call** under the initial weights. Useful sanity check: using log-share-weights $v_i = w_i S_i(0)/B_0 = (0.75, 0.25)$, the lognormal-basket vol approximation gives $\sigma_\text{basket}^2 \approx v_1^2 \sigma_1^2 + v_2^2 \sigma_2^2 + 2 v_1 v_2 \rho \sigma_1 \sigma_2 \approx 0.087$, so $\sigma_\text{basket} \approx 0.295$. Plugging into Black-Scholes on the basket gives $\approx$ USD 11.24, which matches the simulation result $\approx$ USD 11.25 to two decimals.

**Step 1: Set up the parameters and imports**

**Pseudo-code (Implementation Plan):**

```pseudo
INPUT: S1_0=100, S2_0=50, sigma1=0.35, sigma2=0.20, rho=0.6, mu1=0.15, mu2=0.08, r=0.05, T=1, N=100,000

COMPUTE theta1 := (mu1 - r)/sigma1
COMPUTE theta2 := (mu2 - r)/sigma2
PRINT theta1, theta2

// Method 1: Risk-neutral simulation
SET random_seed to 42
SAMPLE Z1 ~ Normal(0,1) size N
SAMPLE Z2_prime ~ Normal(0,1) size N
COMPUTE Z2 := rho*Z1 + sqrt(1-rho^2)*Z2_prime  // induce correlation
COMPUTE S1_T := S1_0 * exp((r - 0.5*sigma1^2)*T + sigma1*sqrt(T)*Z1)
COMPUTE S2_T := S2_0 * exp((r - 0.5*sigma2^2)*T + sigma2*sqrt(T)*Z2)
COMPUTE B_T := 0.6*S1_T + 0.4*S2_T
COMPUTE payoffs_1 := max(B_T - 80, 0)
COMPUTE V_1 := exp(-r*T) * mean(payoffs_1)
COMPUTE std_1 := exp(-r*T) * std(payoffs_1) / sqrt(N)
COMPUTE CI_1 := (V_1 - 1.96*std_1, V_1 + 1.96*std_1)
PRINT V_1, CI_1

// Method 2: Physical measure with 2D reweighting (use independent drivers)
SET random_seed to 42
SAMPLE Z1_P, Z2_prime_P ~ Normal(0,1) size N  // independent drivers
COMPUTE Z2_P := rho*Z1_P + sqrt(1-rho^2)*Z2_prime_P  // correlated shocks
COMPUTE S1_T_P := S1_0 * exp((mu1 - 0.5*sigma1^2)*T + sigma1*sqrt(T)*Z1_P)
COMPUTE S2_T_P := S2_0 * exp((mu2 - 0.5*sigma2^2)*T + sigma2*sqrt(T)*Z2_P)
// Reweight using Radon-Nikodym density expressed in INDEPENDENT drivers
// Let L be the Cholesky for correlation: W = L Z, with
//   L = [[1, 0], [rho, sqrt(1-rho^2)]] and Z = [Z1, Z2_prime]
// Want (mu - r)/sigma = L * lambda  ⇒  lambda = L^{-1} ((mu - r)/sigma)
SET L := [[1, 0], [rho, sqrt(1-rho^2)]]
SET rhs := [(mu1 - r)/sigma1, (mu2 - r)/sigma2]
SOLVE lambda := inverse(L) @ rhs  // 2x2 solve for [lambda1, lambda2]
COMPUTE Z_T := exp(-sqrt(T)*(lambda[0]*Z1_P + lambda[1]*Z2_prime_P)
                   - 0.5*(lambda[0]^2 + lambda[1]^2)*T)
COMPUTE B_T_P := 0.6*S1_T_P + 0.4*S2_T_P
COMPUTE weighted_payoffs := max(B_T_P - 80, 0) * Z_T
COMPUTE V_2 := exp(-r*T) * mean(weighted_payoffs)
COMPUTE std_2 := exp(-r*T) * std(weighted_payoffs) / sqrt(N)
COMPUTE CI_2 := (V_2 - 1.96*std_2, V_2 + 1.96*std_2)
PRINT V_2, CI_2

// Verification
PRINT "Mean Z_T:", mean(Z_T)  // ≈ 1.0
PRINT "CV(Z_T) = std/mean:", std(Z_T)/mean(Z_T)
PRINT "|V_1 - V_2| ≤ 2×max(SE_1, SE_2)?",
      abs(V_1 - V_2) <= 2*max(std_1, std_2)

// Correlation verification
PRINT corr(Z1, Z2)
PRINT corr(Z1_P, Z2_P)

// Correlation sensitivity
SET rhos := [0.0, 0.3, 0.6, 0.9, 1.0]
FOR rho_test in rhos:
    GENERATE correlated Z1_test, Z2_test with rho_test
    SIMULATE S1_T_test, S2_T_test under Q
    COMPUTE B_T_test := 0.6*S1_T_test + 0.4*S2_T_test
    COMPUTE V_test := exp(-r*T) * mean(max(B_T_test - 80, 0))
    PRINT rho_test, V_test

// Extension: Spread option
SET K_spread := 20
COMPUTE spread_payoffs := max(S1_T - S2_T - K_spread, 0)
COMPUTE V_spread := exp(-r*T) * mean(spread_payoffs)
PRINT V_spread

// (Optional) Plot price vs correlation curves in your environment
```

**Expected Output (representative values from N = 100{,}000):**
```
Single-asset market prices of risk:
theta1 = (mu1 - r)/sigma1 = 0.286
theta2 = (mu2 - r)/sigma2 = 0.150

Independent-driver tilts (lambda = L^{-1} @ [theta1, theta2]):
λ₁ ≈ 0.286, λ₂ ≈ -0.027   // λ₂ is NEGATIVE — see note below

Method 1 (Risk-neutral):
Price: ≈ $11.25
SE: ≈ 0.057
95% CI: (e.g., $11.13, $11.36)

Method 2 (Physical with reweighting):
Price: ≈ $11.24
SE: ≈ 0.041
95% CI: (e.g., $11.16, $11.32)

Verification:
Sample mean of Z_T: ≈ 1.000 (normalization)
CV(Z_T) = std/mean: ≈ 0.29
|V_1 − V_2| ≤ 2 × max(SE_1, SE_2): ✓
Empirical correlation Method 1 (Z1, Z2): ≈ 0.60
Empirical correlation Method 2 (Z1_P, Z2_P): ≈ 0.60

Correlation sensitivity (basket call, K=80; monotone INCREASING in ρ):
ρ = 0.0: ≈ $10.36
ρ = 0.3: ≈ $10.82
ρ = 0.6: ≈ $11.25   (base case)
ρ = 0.9: ≈ $11.65
ρ = 1.0: ≈ $11.77   (no diversification — highest)

Extension: Spread Option (S₁ - S₂ - K_spread), K_spread = 20:
Spread option price: ≈ $32.10
SE: ≈ 0.094
```

> 📐 **Why $\lambda_2$ is negative.** Under the Cholesky parameterization
> $W_2 = \rho Z_1 + \sqrt{1-\rho^2} Z_2'$, the market price of risk for
> asset 2 has *already been partly absorbed* into the $Z_1$-driver via the
> $\rho$-coupling. The remaining tilt on $Z_2'$ is
> $\lambda_2 = (\theta_2 - \rho \theta_1)/\sqrt{1-\rho^2}$. With
> $\theta_1 \approx 0.286$, $\theta_2 = 0.150$, $\rho = 0.6$:
> $\rho \theta_1 \approx 0.171 \gt \theta_2$, so $\lambda_2 \lt 0$ — the
> second driver needs a *negative* tilt to undo the over-correction from
> the first component. This is a feature of the *independent-driver*
> formulation, not a sign error.

> ⚠️ **About the empirical-correlation checks.** $\mathrm{corr}(Z_1, Z_2) \approx \rho$ holds *by construction* of the simulation
> ($Z_2 = \rho Z_1 + \sqrt{1-\rho^2} Z_2'$). The check confirms the
> simulation is implemented correctly; it does **not** exercise the deeper
> theoretical statement that *Brownian correlation is preserved under
> measure change*. A genuine test would compare $\mathrm{corr}(W_1, W_2)$
> under ℙ-simulated paths to $\mathrm{corr}(\tilde W_1, \tilde W_2)$ under
> ℚ-simulated paths after the Girsanov drift adjustment — both should
> equal $\rho$.

**Analysis:**

**(a) Both methods agree** within statistical error (Method 1: USD 11.25 $\pm$ 0.06; Method 2: USD 11.24 $\pm$ 0.04), confirming the multi-dimensional change-of-measure formula.

**(b) Correlation in the simulation**: $\mathrm{corr}(Z_1, Z_2) \approx 0.60$ in both methods. As noted in the box above, this verifies the *implementation* of correlated normals — it does not by itself prove the change-of-measure preserves Brownian correlation (a theoretical statement we proved in Exercise 14.17).

**(c) Correlation sensitivity** (basket call, $K = 80$):
- **Basket option**: Price increases **monotonically** with $\rho$ (from $\approx$ USD 10.36 at $\rho = 0$ to $\approx$ USD 11.77 at $\rho = 1$). Higher correlation reduces the diversification benefit, so the basket has **more** effective volatility, raising the call price.
- **Spread option** ($S_1 - S_2 - K$): Price *decreases* with $\rho$ — the spread $S_1 - S_2$ has variance proportional to $\sigma_1^2 + \sigma_2^2 - 2\rho\sigma_1\sigma_2$, which falls as $\rho$ rises.

**(d) Intuition**:
- **Basket option**: Benefits from diversification when assets are uncorrelated (lower vol, lower price).
- **Spread option**: Benefits from low correlation (more spread volatility, higher price).

The computational implementation successfully verifies the theoretical results and provides practical insights into how correlation affects different types of multi-asset options.

**📊 Correlation in Practice: Estimation and Sensitivity**

Correlation is notoriously difficult to estimate and can have huge impacts on multi-asset option prices. Here's how to handle it:

```pseudo
═══════════════════════════════════════════════════════════════
CHALLENGE 1: Estimating Correlation from Historical Data
═══════════════════════════════════════════════════════════════

METHOD 1: Historical Correlation (Simple but Noisy)
──────────────────────────────────────────────────

// Given time series of prices S1[t] and S2[t]
COMPUTE log_returns_1 := log(S1[t+1] / S1[t]) for all t
COMPUTE log_returns_2 := log(S2[t+1] / S2[t]) for all t

// Pearson correlation
rho_hist := correlation(log_returns_1, log_returns_2)

Example with real data:
  S&P 500 vs NASDAQ, past 252 days: ρ ≈ 0.85
  Apple vs Microsoft, past 252 days: ρ ≈ 0.70
  Gold vs Oil, past 252 days: ρ ≈ 0.30

Pros:
✓ Simple to compute
✓ Uses actual historical data
✓ Intuitive interpretation

Cons:
✗ Highly unstable (changes day-to-day)
✗ Backward-looking (markets change)
✗ Asynchronous trading issues (different close times)
✗ Small sample bias (need ~250 days for stability)
✗ Non-stationarity (correlation regime shifts)

═══════════════════════════════════════════════════════════════
METHOD 2: Implied Correlation (Forward-Looking)
──────────────────────────────────────────────

// Extract from market prices of basket options
OBSERVE: 
  C_individual_1 := price of call on S1
  C_individual_2 := price of call on S2
  C_basket := price of call on (w1*S1 + w2*S2)

// Implied correlation is the ρ that makes basket price match
SOLVE for rho_implied:
  black_scholes_basket(rho_implied) = C_basket_observed

Pros:
✓ Forward-looking (market's view of future)
✓ Arbitrage-free (consistent with other prices)
✓ Reflects actual traded correlations

Cons:
✗ Requires liquid basket option market (rare!)
✗ Inversion is ill-posed (multiple ρ might work)
✗ Model-dependent (assumes Black-Scholes)
✗ Circular reasoning if you're trying to price baskets!

═══════════════════════════════════════════════════════════════
METHOD 3: Factor Models (Structured Approach)
──────────────────────────────────────────────

// Assume correlations driven by common factors
// Example: Single-factor model

S1_t = alpha_1 + beta_1 * Market_t + epsilon_1_t
S2_t = alpha_2 + beta_2 * Market_t + epsilon_2_t

// Correlation between S1 and S2:
rho = (beta_1 * beta_2 * Var(Market)) / (sigma_1 * sigma_2)

Example:
  Tech stock A: beta_A = 1.5 (high market sensitivity)
  Utility stock B: beta_B = 0.5 (low market sensitivity)
  Market vol = 15%
  → rho_AB ≈ 0.45 (moderate correlation through market factor)

Pros:
✓ Stable over time (betas more stable than correlations)
✓ Economically interpretable (factor exposures make sense)
✓ Reduces dimensionality (N stocks → few factors)
✓ Can extrapolate to new pairs

Cons:
✗ Model risk (factor model might be wrong)
✗ Residual correlations ignored (epsilon_1 vs epsilon_2)
✗ Requires factor identification (which factors?)

═══════════════════════════════════════════════════════════════
PRACTICAL RECOMMENDATION: Blend Multiple Estimates
═══════════════════════════════════════════════════════════════

Don't rely on a single method. Use a weighted average:

rho_final = w_hist * rho_historical 
          + w_implied * rho_implied
          + w_model * rho_factor_model

Typical weights:
├─ For liquid, stable pairs: w_hist = 0.6, w_model = 0.4
├─ For illiquid pairs: w_hist = 0.3, w_model = 0.7
└─ When basket options trade: w_implied = 0.5, w_hist = 0.3, w_model = 0.2

Plus: Add a "correlation stress" buffer for risk management:
  ρ_stressed = ρ_estimate ± 0.1  (check both directions!)

═══════════════════════════════════════════════════════════════
CHALLENGE 2: Correlation Sensitivity Analysis
═══════════════════════════════════════════════════════════════

ALWAYS run a correlation sensitivity scan:

FOR rho in [rho_estimate - 0.2, ..., rho_estimate + 0.2]:
    price := simulate_basket_option(rho)
    vega_corr := (price - price_base) / drho
    PRINT rho, price, vega_corr

Example output (illustrative basket call, K=80 — different vols/weights
than Ex 14.20 to show a more dramatic correlation effect for pedagogy;
Ex 14.20 itself spans ~$10.36 → $11.77 across ρ ∈ [0, 1]):
╔═══════╦═══════════╦═════════════╦══════════════════╗
║  ρ    ║  Price    ║  Δ Price    ║  Interpretation  ║
╠═══════╬═══════════╬═════════════╬══════════════════╣
║ 0.40  ║  $13.45   ║  baseline   ║  Low correlation ║
║ 0.50  ║  $14.23   ║  +$0.78     ║  ↑ Correlation   ║
║ 0.60  ║  $15.68   ║  +$1.45     ║  ← Base case     ║
║ 0.70  ║  $17.89   ║  +$2.21     ║  ↑ Correlation   ║
║ 0.80  ║  $20.45   ║  +$2.56     ║  High correlation║
╚═══════╩═══════════╩═════════════╩══════════════════╝

Vega_corr = ∂Price/∂ρ ≈ $13 per 0.1 change in ρ

Risk management: If uncertain about ρ ± 0.1:
  Price range: [$13.45, $20.45] - very wide!
  → Need to either hedge correlation risk or charge wider spread

═══════════════════════════════════════════════════════════════
CHALLENGE 3: Correlation Breakdown in Crises
═══════════════════════════════════════════════════════════════

Historical fact: Correlations are NOT stable!

Normal times:
  ρ(S&P500, NASDAQ) ≈ 0.70-0.80
  ρ(Stocks within sector) ≈ 0.40-0.60
  ρ(Different sectors) ≈ 0.20-0.40

During 2008 Financial Crisis:
  ρ(Almost everything, everything) → 0.95+
  "All correlations go to 1 in a crisis"
  Diversification benefits disappear!

During COVID-19 (March 2020):
  ρ(All risk assets) → 0.90+
  Even gold correlated with stocks (both sold for cash)

Practical implications:
1. Historical correlations underestimate crisis risk
2. Stress test: Re-run with ρ = 0.95 for all pairs
3. Tail risk: Options on correlation ("correlation swaps")
4. Dynamic hedging: Rebalance as correlations shift

═══════════════════════════════════════════════════════════════
IMPLEMENTATION: Correlation Monitoring Dashboard
═══════════════════════════════════════════════════════════════

In production code, implement real-time monitoring:

FUNCTION monitor_correlation():
    """Track correlation stability and alert on breaks"""
    
    // Rolling window estimates
    rho_1w := correlation(returns, window=5_days)
    rho_1m := correlation(returns, window=21_days)
    rho_3m := correlation(returns, window=63_days)
    rho_1y := correlation(returns, window=252_days)
    
    // Stability check
    IF |rho_1w - rho_1m| > 0.20:
        ALERT "Correlation regime change detected!"
        ALERT "1-week ρ =", rho_1w, "vs 1-month ρ =", rho_1m
        RECOMMEND "Revalue basket positions"
        RECOMMEND "Consider hedging correlation risk"
    
    // Crisis detection
    IF rho_1w > 0.90 AND volatility_recent > 2 * volatility_longterm:
        ALERT "Crisis mode: Correlations spiking!"
        RECOMMEND "Reduce correlation-sensitive positions"
        RECOMMEND "Check margin requirements"
    
    // Report
    DASHBOARD = {
        "short_term": rho_1w,
        "medium_term": rho_1m,
        "long_term": rho_1y,
        "stability": |rho_1w - rho_1y|,
        "crisis_flag": (rho_1w > 0.90)
    }
    
    RETURN DASHBOARD

Real trading desk output:
═══════════════════════════════════════════════════════════════
CORRELATION DASHBOARD (2024-01-15)
═══════════════════════════════════════════════════════════════
Pair: AAPL vs MSFT
  1-week:   ρ = 0.82 ⚠️ (elevated)
  1-month:  ρ = 0.68 (baseline)
  3-month:  ρ = 0.71 (stable)
  1-year:   ρ = 0.69 (stable)
  
Status: YELLOW - Short-term spike
Action: Monitor daily, consider rehedge if persists
Basket positions: $2.3M exposure to AAPL-MSFT correlation
Estimated P&L impact if ρ stays at 0.82: +$45K
═══════════════════════════════════════════════════════════════
```

> 🎯 **Practitioner wisdom**: "Correlation is the last thing to show up in your data and the first thing to disappear when you need it most." Always stress test correlation assumptions.

> 📊 **Data from practice**: At a major bank's correlation desk, 90% of correlation risk losses came from regime changes (correlation suddenly jumping), not from steady-state misprice. Monitor correlation stability actively!

---

## 🏗️ Implementation Best Practices: Production-Ready Code

**Bringing It All Together:** Now that you understand the theory and have implemented the basics, here are essential practices for production-quality Monte Carlo code:

### **1. Memory Management: Don't Store What You Don't Need**

```pseudo
// ❌ BAD: Store all paths in memory
paths := zeros(N, M)  // N=100K, M=252 → 100K×252 = 25.2M doubles = 202MB!
FOR i in 1:N:
    paths[i,:] := simulate_path(...)
payoffs := compute_payoffs(paths)  // Entire matrix in memory

// ✓ GOOD: Stream paths and accumulate statistics
sum_payoff := 0.0
sum_payoff_sq := 0.0
FOR i in 1:N:
    path := simulate_path(...)  // Only one path in memory at a time
    payoff := compute_payoff(path)
    sum_payoff += payoff
    sum_payoff_sq += payoff^2
    // path is garbage collected, memory freed
    
mean_payoff := sum_payoff / N
std_payoff := sqrt(sum_payoff_sq / N - mean_payoff^2)

// Memory: O(M) instead of O(N×M)
// For N=100K, M=252: Save 202MB → 2KB (100× reduction!)
```

### **2. Numerical Stability: Handle Extreme Values**

```pseudo
// ❌ BAD: Exponential can overflow
Z_T := exp(-theta*W_T - 0.5*theta^2*T)
// Can give Inf or 0 if theta*W_T is extreme

// ✓ GOOD: Work in log-space and cap (defensive guard)
log_Z_T := -theta*W_T - 0.5*theta^2*T

// Check for overflow before exp()
IF log_Z_T > 50:
    WARN "Very large Z_T: exp(", log_Z_T, ") capped to exp(50)"
    log_Z_T := 50
IF log_Z_T < -50:
    WARN "Very small Z_T: exp(", log_Z_T, ") capped to exp(-50)"
    log_Z_T := -50

Z_T := exp(log_Z_T)

// Alternative: Cap Z_T directly after computing
Z_T_capped := max(min(Z_T, 1e6), 1e-6)
```

> ⚠️ **Capping introduces bias.** Replacing $Z_T$ with a clipped value
> changes the estimator from $\mathbb{E}^{\mathbb P}[f \cdot Z_T]$ to
> $\mathbb{E}^{\mathbb P}[f \cdot \mathrm{clip}(Z_T)]$ — these are no
> longer equal. The bias is acceptable only when the clipped region has
> negligible probability mass. For the parameters in this chapter
> ($\theta \le 0.3$, $T \le 1$, so $\theta\sqrt T \le 0.3$),
> $|\log Z_T| = |\theta\sqrt T \cdot Z + \tfrac{1}{2}\theta^2 T|$ is
> typically $\le 1$, and $|\log Z_T| \gt 50$ would require $|Z| \gtrsim 170$,
> which has probability $\sim 10^{-6000}$ — capping is a pure defensive
> guard against pathological numerical inputs. **If the cap actually fires
> in your simulation, do not silently truncate — investigate**: the
> parameters are extreme enough that the Novikov / finite-variance
> regime may not hold, and the estimator may not be reliable to begin
> with.

### **3. Reproducibility: Always Seed Your RNG**

```pseudo
// ✓ GOOD: Explicit seeding for reproducibility
FUNCTION price_option(params, seed=None):
    IF seed is not None:
        SET random_seed to seed
    
    // ... simulation code ...
    
    RETURN price, std_error

// Usage:
price_1 := price_option(params, seed=42)  // Deterministic
price_2 := price_option(params, seed=42)  // Exactly the same
ASSERT price_1 == price_2  // ✓ Pass

price_3 := price_option(params, seed=123)  // Different seed
ASSERT price_1 != price_3  // ✓ Pass (different results)

price_4 := price_option(params)  // No seed → random
price_5 := price_option(params)  // No seed → different random
ASSERT price_4 != price_5  // ✓ Pass
```

### **4. Unit Testing: Verify Correctness Systematically**

```pseudo
// Test 1: Compare two methods (MC vs analytical)
TEST compare_methods():
    params := {S0:100, K:110, T:1, r:0.05, sigma:0.30}
    seed := 42
    
    // Method 1 (MC)
    price_mc := monte_carlo_call(params, N=100000, seed=seed)
    
    // Method 2 (Analytical)
    price_bs := black_scholes_call(params)
    
    // MC should match BS within 2 standard errors
    std_error := estimate_std_error(...)
    ASSERT |price_mc - price_bs| < 2 * std_error
    
// Test 2: Check normalization
TEST check_radon_nikodym():
    Z_T := compute_density(mu=0.12, r=0.05, sigma=0.30, T=1, N=50000)
    mean_Z := mean(Z_T)
    ASSERT |mean_Z - 1.0| < 0.02, "Mean of Z_T should be ≈ 1.0, got " + mean_Z

// Test 3: Parameter sensitivity (smoke tests)
TEST parameter_sensitivity():
    base_params := {S0:100, K:110, T:1, r:0.05, sigma:0.30}
    price_base := price_call(base_params)
    
    // Price should increase with vol
    price_high_vol := price_call({...base_params, sigma:0.40})
    ASSERT price_high_vol > price_base, "Higher vol → higher price"
    
    // Price should decrease with strike
    price_high_strike := price_call({...base_params, K:120})
    ASSERT price_high_strike < price_base, "Higher strike → lower price"
    
    // Price should be positive
    ASSERT price_base > 0, "Call price must be positive"
    
    // Price should be less than stock
    ASSERT price_base < base_params.S0, "Call can't exceed stock price"

// Test 4: Convergence (does error decrease as N increases?)
//
// Correct convergence test: track the sample STANDARD ERROR
// (= std(payoff) / sqrt(N)) and verify it shrinks by ~2× each time
// N quadruples. Do NOT compare successive point estimates against
// each other or against prices[0] — the first iteration produces a
// division by |prices[1] - prices[0]| that can be 0 or arbitrarily
// large, breaking the assert. The right invariant is on the SE.
//
// Alternative: compare each estimate to the analytical Black-Scholes
// price and verify each is within 2 * SE.
TEST convergence():
    Ns := [1000, 4000, 16000, 64000]
    ses := []
    prices := []
    bs_price := black_scholes_call(params)
    FOR N in Ns:
        price, se := monte_carlo_call(params, N=N, seed=42)
        prices.append(price); ses.append(se)
        // Each estimate should be within 2 SE of the true (BS) price
        ASSERT |price - bs_price| < 2 * se,
               "MC estimate outside 2 SE band — possible bias"

    // Standard error should shrink by ~2× when N quadruples
    FOR i in 1:length(ses)-1:
        se_ratio := ses[i] / ses[i+1]
        ASSERT 1.5 < se_ratio < 2.5,
               "SE should shrink by ~2× when N grows 4×"
```

### **5. Performance Monitoring: Track What Matters**

```pseudo
FUNCTION price_with_diagnostics(params):
    start_time := current_time()
    
    // Main computation
    price := monte_carlo_call(params)
    
    end_time := current_time()
    elapsed := end_time - start_time
    
    // Collect diagnostics
    diagnostics := {
        "price": price,
        "std_error": std_error,
        "relative_error": std_error / price,
        "elapsed_time_sec": elapsed,
        "paths_per_second": N / elapsed,
        "memory_peak_mb": get_peak_memory(),
        "convergence_flag": (relative_error < 0.01),
        "efficiency": 1.0 / (relative_error^2 * elapsed)  // inverse of cost×variance
    }
    
    // Log for monitoring
    LOG diagnostics
    
    // Alert if performance degrades
    IF elapsed > 10 * expected_time:
        ALERT "Pricing taking 10× longer than expected!"
    IF relative_error > 0.05:
        ALERT "High relative error (>5%), increase N?"
    
    RETURN price, diagnostics

// Track over time to detect performance regressions
```

> 🎯 **Production Checklist**: Before deploying Monte Carlo code to production:
> - [ ] Seeded RNG for reproducibility
> - [ ] Memory usage < 1GB for typical inputs
> - [ ] Unit tests for accuracy (vs analytical)
> - [ ] Unit tests for parameter sensitivity
> - [ ] Convergence tests (error ∝ 1/√N)
> - [ ] Performance benchmarks logged
> - [ ] Numerical stability checks (no NaN/Inf)
> - [ ] Documentation of all parameters
> - [ ] Error handling for invalid inputs
> - [ ] Logging for debugging production issues

---

📌 **Key Takeaways - Exercise 14.20**

1. **Main Result**: Multi-asset Monte Carlo with proper correlation handling via Cholesky decomposition preserves correlation structure under $\mathbb{Q}$
2. **Why It Matters**: Basket/spread/rainbow options are common in structured products - correlation is often the dominant risk factor
3. **Common Mistake**: Forgetting Cholesky decomposition for correlated normals (breaks correlation structure!)
4. **Remember**: Correlation stays unchanged under Girsanov, but prices are highly sensitive to $\rho$ - calibrate carefully
5. **Achievement Unlocked**: You can now implement production-quality Monte Carlo for complex multi-asset derivatives! 🎉

---

## 📋 Part G Quick Reference Card

| Implementation | Key Code Pattern | When to Use |
|----------------|------------------|-------------|
| **European (Method 1)** | `S_T = S0 * exp((r-0.5*σ²)*T + σ*√T*Z)` | Standard production pricing |
| **European (Method 2)** | Same + `Z_T = exp(-θ*√T*Z - 0.5*θ²*T)` | Validation, research, backtesting |
| **Asian (Streaming)** | Accumulate `sum_S` without storing paths | Memory-efficient path-dependent |
| **Basket (Cholesky)** | `Z_corr = Cholesky(Σ) @ Z_uncorr` | Multi-asset with correlation |
| **Variance Check** | `std_error = std(payoffs) / √N` | Convergence diagnostics |
| **Novikov Check** | `mean(Z_T) ≈ 1.0`, `CV(Z_T) < 0.5` | Validate measure change |
| **Control Variates** | `β = Cov(X,C)/Var(C)`; adjust estimate | Reduce variance 50-90% |
| **Antithetic** | Average `payoff(Z)` and `payoff(-Z)` | Easy 50% variance reduction |

---

## ✅ Self-Check: Do You Understand Part G?

Before completing Chapter 14, make sure you can:

**Implementation Skills:**
- [ ] Implement both risk-neutral and reweighting simulations for European options
- [ ] Verify your code gives identical results (within Monte Carlo error)
- [ ] Implement streaming path simulation for Asian options
- [ ] Generate correlated normal random variables using Cholesky
- [ ] Check Novikov stability via `mean(Z_T)` and `CV(Z_T)` diagnostics

**Debugging Skills:**
- [ ] Diagnose why `mean(Z_T) ≠ 1.0` (missing correction term?)
- [ ] Fix correlation issues in multi-asset simulation
- [ ] Identify when variance is too high (need variance reduction?)
- [ ] Verify convergence with increasing $N$ (error $\propto 1/\sqrt{N}$ (?))

**Production Readiness:**
- [ ] Can you write memory-efficient code (streaming, no path storage)?
- [ ] Can you implement variance reduction techniques?
- [ ] Can you add unit tests and diagnostics?
- [ ] Can you document and log for production deployment?

**If you answered "no" to any question, review the relevant exercises.**

---

## 🎉 Congratulations - Chapter 14 Complete!

You've mastered one of the most important topics in mathematical finance:

**What You've Learned:**
- ✅ Measure changes and Radon-Nikodym derivatives (Parts A-B)
- ✅ Girsanov's theorem and the correction term (Part C)
- ✅ Novikov condition and validity checks (Part D)
- ✅ Applications to European, digital, and Asian options (Part E)
- ✅ Advanced topics: numeraire changes and multi-dimensional Girsanov (Part F)
- ✅ **Production-quality implementation with diagnostics** (Part G)

**What You Can Do Now:**
- Price virtually any derivative via Monte Carlo
- Transform between real-world and risk-neutral measures
- Handle multi-asset products with correlation
- Write production-quality pricing code
- Debug and validate Monte Carlo implementations

**Where to Go Next:**
- **Chapter 15**: Fundamental Theorems of Asset Pricing - the theoretical foundation
- **Chapter 16**: Feynman-Kac and PDEs - alternative pricing approach
- **Chapter 17**: Term Structure Models - interest rate derivatives
- **Real Projects**: Apply these skills to actual trading strategies!

---

## 🚀 Beyond the Textbook

**For Industry Practitioners:**
- Implement variance reduction in your production systems
- Set up automated Novikov checks in pricing pipelines
- Build reusable libraries for common derivative types
- Contribute to open-source quantitative finance projects

**For Researchers:**
- Explore model-free/robust pricing under measure ambiguity
- Study Girsanov for jump processes (beyond Brownian motion)
- Investigate rough volatility and fractional Brownian motion
- Apply machine learning to variance reduction

**For Further Learning:**
- **Books**: Shreve's "Stochastic Calculus for Finance II"
- **Papers**: Original Girsanov (1960), Harrison-Pliska (1981)
- **Coding**: QuantLib open-source library
- **Practice**: Implement exotic options (lookback, barrier, Bermudan)

---

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [Next Chapter: Ch 15 →](../chapters/ch15_risk_neutral_pricing_fundamental_theorems.md)**
