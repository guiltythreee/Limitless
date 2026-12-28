# Chapter 14: Change of Measure & Girsanov's Theorem

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 13](ch13_american_options_early_exercise.md) | [Ch 15 →](ch15_risk_neutral_pricing_fundamental_theorems.md) | [💡 Solutions](../solutions/ch14_solutions_a.md)

**⏱️ Reading Time**: 4-6 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐⭐⭐⭐ (measure change is one of the most subtle concepts in stochastic calculus)
- Mathematical: ⭐⭐⭐⭐☆ (Radon-Nikodym densities, Girsanov theorem, martingale theory)
- Implementation: ⭐⭐⭐☆☆ (simulation under different measures with drift adjustments)
- Production: ⭐⭐⭐⭐☆ (numerically unstable if Radon-Nikodym density grows too fast)

**🎯 Career Relevance**: 
- **Quant Researcher**: Essential - Foundation of risk-neutral pricing theory
- **Quant Trader**: Important - Understanding how real-world drift differs from risk-neutral
- **Quant Developer**: Important - Implementing measure changes in Monte Carlo simulation
- **Model Risk**: Essential - Validating measure change assumptions and Novikov conditions

**Prerequisites**: 
- Ch 6: Martingales (martingale representation, tower property)
- Ch 8: Stochastic Integration (Itô integrals)
- Ch 3: Measure Theory (Radon-Nikodym theorem)

**After this chapter, you can claim on your CV**:
- "Applied Girsanov's theorem to derive risk-neutral measures for derivative pricing"
- "Implemented measure change algorithms for Monte Carlo simulation with drift term adjustments"

 ---
 
## Table of Contents

- [Fast Path (10 minutes)](#fast-path-10-minutes)
- [Section 14.0: The Big Picture Roadmap](#section-14-0-the-big-picture-roadmap)
- [Section 14.1: The Problem - Why Change Measures?](#section-14-1-the-problem---why-change-measures)
- [Section 14.2: Equivalent Measures and Radon-Nikodym](#section-14-2-equivalent-measures-and-radon-nikodym)
- [Section 14.3: Girsanov Theorem - Statement and Intuition](#section-14-3-girsanov-theorem---statement-and-intuition)
- [Section 14.4: Novikov Condition and When Girsanov Works](#section-14-4-novikov-condition-and-when-girsanov-works)
- [Section 14.5: Applications of Girsanov Theorem](#section-14-5-applications-of-girsanov-theorem)
- [Section 14.6: Multi-Dimensional Girsanov](#section-14-6-multi-dimensional-girsanov)
- [Section 14.7: The Big Picture - Why This Matters](#section-14-7-the-big-picture---why-this-matters)
- [Section 14.8: Capstone Example - Digital Option End-to-End](#section-14-8-capstone-example---digital-option-end-to-end)
- [📋 Quick Reference Card](#quick-reference-card-chapter-14-change-of-measure-girsanov-theorem)
- [References](#references)
- [Exercises](#exercises)
- [Solutions](#solutions)

<details>
<summary>Detailed section-by-section contents (legacy; anchors may be stale)</summary>

- [Section 14.0: The Big Picture Roadmap](#section-14-0-the-big-picture-roadmap)
  - [🟢 14.0.1: The Three-Act Structure of This Chapter](#1401-the-three-act-structure-of-this-chapter)
  - [🟢 14.0.2: The Core Question We're Answering](#1402-the-core-question-were-answering)
  - [🟢 14.0.3: Key Concepts and How They Connect](#1403-key-concepts-and-how-they-connect)
- [Section 14.1: The Problem - Why Change Measures?](#section-14-1-the-problem---why-change-measures)
  - [🟢 14.1.1: The Core Dilemma in Option Pricing](#1411-the-core-dilemma-in-option-pricing)
  - [🟢 14.1.1A: Three Failed Approaches (and Why They Fail)](#1411a-three-failed-approaches-and-why-they-fail)
  - [🟢 14.1.2: A Motivating Example - The Betting Casino](#1412-a-motivating-example---the-betting-casino)
	  - [🟡 14.1.3: Why Real-World Probabilities Don't Work for Pricing](#1413-why-real-world-probabilities-dont-work-for-pr)
  - [🟡 14.1.3A: Explicit Two-Investor Arbitrage Construction](#1413a-explicit-two-investor-arbitrage-construction)
- [Section 14.2: Equivalent Measures and Radon-Nikodym](#section-14-2-equivalent-measures-and-radon-nikodym)
	  - [🟢 14.2.1: Equivalent Measures - Building Intuition First (gir_001)](#1421-equivalent-measures---building-intuition-firs)
	  - [🟢 14.2.2: More Examples of Equivalent (and Non-Equivalent) Measures](#1422-more-examples-of-equivalent-and-non-equivalen)
  - [🟢 14.2.3: Why Equivalence Matters for Finance](#1423-why-equivalence-matters-for-finance)
	  - [🟡 14.2.4: Radon-Nikodym Derivative - The Conversion Rate (gir_003)](#1424-radon-nikodym-derivative---the-conversion-rat)
  - [🟡 14.2.4A: The "Magic Property" - Converting Expectations](#1424a-the-magic-property---converting-expectations)
  - [🟡 14.2.4B: Visual Interpretation of Z](#1424b-visual-interpretation-of-z)
  - [🟡 14.2.4C: Computing Z in Discrete Cases](#1424c-computing-z-in-discrete-cases)
  - [🟡 14.2.5: Continuous Case](#1425-continuous-case)
	  - [🟡 14.2.6: The Density Process (gir_007)](#1426-the-density-process-gir-007)
	  - [🟡 14.2.6A: Two-Period Binomial Example - Complete Worked Calculation](#1426a-two-period-binomial-example---complete-worke)
	  - [🔴 14.2.7: Why Z_t Must Be a Martingale](#1427-why-z-t-must-be-a-martingale)
- [Section 14.3: Girsanov Theorem - Statement and Intuition](#section-14-3-girsanov-theorem---statement-and-intuition)
  - [🟢 14.3.0: What Are We Trying to Do?](#1430-what-are-we-trying-to-do)
  - [🟢 14.3.1: Building Intuition - The Discrete Time Analog](#1431-building-intuition---the-discrete-time-analog)
	  - [🟡 14.3.1A: Concrete Worked Example - Three Steps with Stock Path Evolution](#1431a-concrete-worked-example---three-steps-with-s)
  - [🟡 14.3.2: Guessing the Radon-Nikodym Derivative](#1432-guessing-the-radon-nikodym-derivative)
	  - [🟡 14.3.2A: Why the Drift-Correction Term (-1/2 theta^2 t)? (Critical!)](#1432a-why-the-term-critical)
	  - [🟡 14.3.3: Girsanov Theorem - The Transformation (gir_004)](#1433-girsanov-theorem---the-transformation-gir-004)
	  - [🟡 14.3.4: Understanding the Market Price of Risk (gir_005)](#1434-understanding-the-market-price-of-risk-gir-00)
  - [🟡 14.3.5: The Path Space Perspective](#1435-the-path-space-perspective)
	  - [🔴 14.3.6: The Stochastic Exponential (doléans-dade) (gir_008)](#1436-the-stochastic-exponential-doléans-dade-gir-0)
	  - [🔴 14.3.6A: Full Itô Verification - Why E(M) Solves dY = Y dM](#1436a-full-itô-verification---why-solves)
  - [🔴 14.3.6B: Standard Examples of Stochastic Exponentials](#1436b-standard-examples-of-stochastic-exponentials)
	  - [🔴 14.3.6C: Summary - Why the Stochastic Exponential Matters](#1436c-summary---why-the-stochastic-exponential-mat)
- [Section 14.4: Novikov Condition and When Girsanov Works](#section-14-4-novikov-condition-and-when-girsanov-works)
  - [🟡 14.4.1: The Problem - Local vs True Martingales](#1441-the-problem---local-vs-true-martingales)
	  - [🟡 14.4.1A: Local vs True — A Continuous-Time Phenomenon](#1441a-local-vs-true-a-continuous-time-phenomenon)
	  - [🟡 14.4.1B: Continuous Counterexample - Detailed Construction](#1441b-continuous-counterexample---detailed-constru)
  - [🟡 14.4.1C: Why This Matters for Derivatives Pricing](#1441c-why-this-matters-for-derivatives-pricing)
	  - [🟡 14.4.2: Novikov's Condition (gir_006)](#1442-novikovs-condition-gir-006)
  - [🟡 14.4.2A: Practical Cases - When Is Novikov Satisfied?](#1442a-practical-cases---when-is-novikov-satisfied)
	  - [🟡 14.4.2A1: State-Dependent Market Price of Risk - Detailed Analysis](#1442a1-state-dependent-market-price-of-risk---deta)
  - [🟡 14.4.2A2: Kazamaki's Condition - A Weaker Alternative](#1442a2-kazamakis-condition---a-weaker-alternative)
  - [🟡 14.4.2B: When Does Novikov Fail? (Warning Examples)](#1442b-when-does-novikov-fail-warning-examples)
  - [🟡 14.4.2C: Summary and Takeaway](#1442c-summary-and-takeaway)
- [Section 14.5: Applications of Girsanov Theorem](#section-14-5-applications-of-girsanov-theorem)
	  - [🟡 14.5.1: Transformation from Physical to Risk-Neutral Measure](#1451-transformation-from-physical-to-risk-neutral-)
  - [🟡 14.5.2: Option Pricing via Risk-Neutral Expectation](#1452-option-pricing-via-risk-neutral-expectation)
	  - [🟡 14.5.2A: Complete Monte Carlo Implementation - Three Methods](#1452a-complete-monte-carlo-implementation---three-)
  - [🟡 14.5.2B: When to Use Each Method](#1452b-when-to-use-each-method)
  - [🟡 14.5.2C: Understanding the Variance Difference](#1452c-understanding-the-variance-difference)
  - [🟡 14.5.3: Path-Dependent Options](#1453-path-dependent-options)
  - [🟡 14.5.3A: Asian Option - Complete Implementation](#1453a-asian-option---complete-implementation)
  - [🟡 14.5.3B: Lookback Option - Complete Implementation](#1453b-lookback-option---complete-implementation)
  - [🟡 14.5.3C: Fixed-Strike Lookback for Comparison](#1453c-fixed-strike-lookback-for-comparison)
	  - [🟡 14.5.3D: Why Girsanov Matters for Path-Dependent Options](#1453d-why-girsanov-matters-for-path-dependent-opti)
  - [🔴 14.5.4: Change of Numeraire](#1454-change-of-numeraire)
  - [🔴 14.5.4A: Equity Numeraire - Complete Walkthrough](#1454a-equity-numeraire---complete-walkthrough)
	  - [🔴 14.5.4B: Application - Exchange Option (margrabe-formula)](#1454b-application---exchange-option-margrabe-formu)
	  - [🔴 14.5.4C: T-Forward Measure - Interest Rate Derivatives](#1454c-t-forward-measure---interest-rate-derivative)
  - [🔴 14.5.4D: Application - Caplet Pricing](#1454d-application---caplet-pricing)
  - [🔴 14.5.4E: When to Use Which Numeraire - Decision Guide](#1454e-when-to-use-which-numeraire---decision-guide)
  - [🔴 14.5.4F: The Drift Adjustment Formula](#1454f-the-drift-adjustment-formula)
- [Section 14.6: Multi-Dimensional Girsanov](#section-14-6-multi-dimensional-girsanov)
  - [🟡 14.6.1: The Setup](#1461-the-setup)
  - [🟡 14.6.2: Multi-Dimensional Girsanov Theorem](#1462-multi-dimensional-girsanov-theorem)
	  - [🟡 14.6.2A: Complete Two-Asset Example with Full Implementation](#1462a-complete-two-asset-example-with-full-impleme)
  - [🟡 14.6.2B: Key Observations from the Two-Asset Example](#1462b-key-observations-from-the-two-asset-example)
  - [🟡 14.6.2C: Path-Level Analysis of One Sample Path](#1462c-path-level-analysis-of-one-sample-path)
	  - [🟡 14.6.2D: Generalizing to `d` Assets](#1462d-generalizing-to-assets)
- [Section 14.7: The Big Picture - Why This Matters](#section-14-7-the-big-picture---why-this-matters)
	  - [🟡 14.7.1: Connection to Fundamental Theorem of Asset Pricing](#1471-connection-to-fundamental-theorem-of-asset-pr)
  - [🟡 14.7.2: The Trinity of Derivatives Pricing Revisited](#1472-the-trinity-of-derivatives-pricing-revisited)
	  - [🟡 14.7.2A: Decision Guide - When to Use Each Pricing Method](#1472a-decision-guide---when-to-use-each-pricing-me)
  - [🟡 14.7.3: Common Misconceptions](#1473-common-misconceptions)
- [Section 14.8: Capstone Example - Digital Option End-to-End](#section-14-8-capstone-example---digital-option-end-to-end)
  - [🟡 14.8.1: Capstone Example - Digital (Binary) Option](#1481-capstone-example---digital-binary-option)
  - [📚 Solution File Organization](#solution-file-organization)
  - [🎯 Exercise Overview](#exercise-overview)
  - [💡 Learning Strategy](#learning-strategy)
  - [🔗 Prerequisites](#prerequisites)
  - [📖 Cross-References](#cross-references)

</details>

 ---
 
## Fast Path (10 minutes)

- **Why change measures?** Pricing uses a measure ℚ where discounted traded assets are martingales; real-world ℙ includes risk premia in drifts.
- **Equivalent measures** (ℚ ~ ℙ) preserve what events are possible (same null sets) but reweight their likelihoods.
- **Radon–Nikodym density**: $Z_T=\frac{d\mathbb{Q}}{d\mathbb{P}}\big|_{\mathcal{F}_T}$ and 𝔼^ℙ[Z_T] = 1; convert expectations by $\mathbb{E}^{\mathbb{Q}}[X]=\mathbb{E}^{\mathbb{P}}[Z_T X]$.
- **Girsanov (core move)**: choose a predictable process θ_t and define $Z_t=\exp\\!\left(-\int_0^t \theta_s\\,dW_s^{\mathbb{P}}-\tfrac12\int_0^t \theta_s^2\\,ds\right)$. Under ℚ, $W_t^{\mathbb{Q}}=W_t^{\mathbb{P}}+\int_0^t \theta_s\\,ds$ is Brownian.
- **Novikov condition** is a convenient sufficient condition ensuring `Z_t` is a true martingale (so ℚ is a probability measure).
- **BSM application**: with $\frac{dS_t}{S_t}=\mu\\,dt+\sigma\\,dW_t^{\mathbb{P}}$, take θ = (μ-r)/σ so the drift becomes `r` under ℚ.
- **Numerical reality**: reweighting by `Z_T` can have huge variance when $|\theta|\sqrt{T}$ is large; simulating directly under ℚ is often more stable.
- **Multi-dimensional**: θ becomes a vector; correlations are preserved while drifts shift.

---

## Section 14.0: The Big Picture Roadmap

### 🟢 14.0.1: The Three-Act Structure of This Chapter

This chapter tells a story in three acts:

**Act I: The Language (Sections 14.1-14.2)**
- What are probability measures? What does "change" mean?
- Building the vocabulary: equivalent measures, Radon-Nikodym derivatives
- Understanding the "conversion factor" between probability measures

**Act II: The Transformation (Section 14.3)**
- Girsanov theorem: how to change measures for Brownian motion
- From discrete intuition to continuous formalism
- The stochastic exponential and why it appears naturally

**Act III: The Applications (Sections 14.4-14.6)**
- Using Girsanov for option pricing
- Practical considerations (Novikov condition)
- Multi-dimensional extensions

Think of this chapter as building a bridge: we start on one side (physical measure ℙ), cross over the bridge (Radon-Nikodym + Girsanov), and arrive on the other side (risk-neutral measure ℚ).

### 🟢 14.0.2: The Core Question We're Answering

**The puzzle**: In the Black-Scholes model, stock prices follow:

$$dS_t = \mu S_t dt + \sigma S_t dW_t^{\mathbb{P}}$$

The drift μ includes the risk premium that investors demand. But when we price options in Chapters 11 and 15, we use a different drift:

$$dS_t = r S_t dt + \sigma S_t dW_t^{\mathbb{Q}}$$

**Three critical questions**:
1. **Why** can we price as if the drift is `r` when the real drift is μ?
2. **How** do we actually transform from one measure to the other?
3. **What** is the mathematical machinery that makes this rigorous?

**The answer**: We change the probability measure using Girsanov's theorem. The Radon-Nikodym derivative `Z_T` acts as a "conversion factor" that reweights outcomes, transforming ℙ (where stock grows at μ) to ℚ (where stock grows at `r`).

### 🟢 14.0.3: Key Concepts and How They Connect

Here's the mental model of how everything fits together:

```
Radon-Nikodym Derivative (Z_T)
    ↓
Converts ℙ-probabilities to ℚ-probabilities
    ↓
Z must be martingale (Sec 14.2.7) ← Tower property
    ↓
Stochastic Exponential gives us Z (Sec 14.3.6)
    ↓
Girsanov: Z changes drift of Brownian motion (Sec 14.3)
    ↓
Application: Remove μ, replace with r (Sec 14.5)
    ↓
Option pricing via risk-neutral expectation (Sec 14.5.2)
```

> 💡 Key intuition (path-space tilt): Under ℚ we reweight entire paths so that discounted prices are martingales; upward-trending paths get downweighted and downward paths upweighted, exactly offsetting the removed risk premium.

**Reading strategy**:
- **First pass**: Focus on intuition. Don't worry if the technical details don't stick yet.
- **Second pass**: Fill in the mathematical gaps. Work through the examples.
- **Practice**: The exercises at the end will solidify your understanding.

---

**Concept Map: Girsanov Theorem — Change of Measure**

This map shows how Girsanov's theorem transforms the "real-world" measure ℙ to the "risk-neutral" measure ℚ, enabling arbitrage-free option pricing.

```
                    REAL-WORLD MEASURE ℙ
               (Stock grows at expected return μ)
                              |
                  dS = μS dt + σS dW^ℙ
                              |
                    PROBLEM: μ is subjective!
                    (Different investors → different prices)
                              |
                              ↓
        ══════════════════════════════════════════
              GIRSANOV TRANSFORMATION
        ══════════════════════════════════════════
                              |
              Define Radon-Nikodym density:
                              |
              Z_t = exp{-∫₀ᵗ θ_s dW^ℙ_s - ½∫₀ᵗ θ²_s ds}
                              |
                  where θ = (μ - r)/σ (market price of risk)
                              |
              ┌───────────────┴───────────────┐
              |                               |
        KEY PROPERTIES:              MARTINGALE CHECK:
              |                               |
      - Z₀ = 1 (start at 1)         dZ_t = -θ_t Z_t dW^ℙ_t
      - Z_t > 0 (always positive)            |
      - 𝔼^ℙ[Z_T] = 1                 (No dt term → ℙ-martingale ✓)
        (Novikov condition)                   |
              |                               |
              └───────────────┬───────────────┘
                              |
                              ↓
                    DEFINE NEW MEASURE ℚ:
                    dℚ/dℙ|_{ℱ_T} = Z_T
                              |
              (Reweight outcomes by Z_T)
                              |
                              ↓
        ══════════════════════════════════════════
              GIRSANOV'S THEOREM RESULT
        ══════════════════════════════════════════
                              |
              W^ℚ_t := W^ℙ_t + ∫₀ᵗ θ_s ds
                              |
        is a ℚ-Brownian motion (Wiener process under ℚ)
                              |
                              ↓
        ══════════════════════════════════════════
          RISK-NEUTRAL MEASURE ℚ ACHIEVED!
        ══════════════════════════════════════════
                              |
              Stock dynamics under ℚ:
                              |
              dS = μS dt + σS dW^ℙ
                              |
              Substitute: dW^ℙ = dW^ℚ - θ dt
                              |
              dS = μS dt + σS(dW^ℚ - θ dt)
                 = μS dt + σS dW^ℚ - σS·θ dt
                 = (μ - σθ)S dt + σS dW^ℚ
                 = (μ - σ·(μ-r)/σ)S dt + σS dW^ℚ
                              |
                              ↓
                    dS = rS dt + σS dW^ℚ
                              |
              RESULT: Under ℚ, stock grows at r (not μ)!
                              |
                              ↓
        ══════════════════════════════════════════
                PRICING FORMULA (FTAP)
        ══════════════════════════════════════════
                              |
              V₀ = e^(-rT) 𝔼^ℚ[Payoff(S_T)]
                              |
      - Unique price (independent of μ)
      - No-arbitrage guaranteed
      - Matches hedging argument (Ch 11)
```

**Key Insights from the Map**:

1. **The Problem**: Under ℙ, drift μ is subjective → no unique price → arbitrage possible

2. **Girsanov's Solution**: 
   - Construct Z_t (exponential martingale) using θ = (μ-r)/σ
   - Define new measure: ℚ via dℚ/dℙ = Z_T
   - Result: Brownian motion shifts by ∫θ dt

3. **Drift Removal**: 
   - Original: dS = μS dt + σS dW^ℙ
   - After Girsanov: dS = rS dt + σS dW^ℚ
   - Magic: μ disappears! Stock grows at risk-free rate r under ℚ

4. **Why This Works**:
   - Z_t reweights outcomes: high when stock underperforms, low when overperforms
   - This "correction" makes discounted stock a martingale under ℚ
   - Martingale property → pricing formula V₀ = e^(-rT)𝔼^ℚ[Payoff]

5. **Novikov Condition (Critical)**:
   - Need 𝔼^ℙ[exp{½∫₀ᵀ θ²_s ds}] < ∞
   - Ensures Z_T is a true martingale (not just local martingale)
   - Guarantees 𝔼^ℙ[Z_T] = 1 (ℚ is valid probability measure)
   - In practice: θ bounded (like constant volatility) → Novikov satisfied ✓

6. **Connection to Black-Scholes (Ch 11)**:
   - Ch 11 derived BS via hedging argument
   - Ch 14 shows WHY hedging works: Girsanov transforms measure
   - Both approaches give same formula (consistency check ✓)

**Production Notes**:
- ⚠️ Multi-asset: Need multi-dimensional Girsanov (correlated Brownian motions)
- ⚠️ Stochastic vol: θ depends on vol process (more complex Novikov check)
- ⚠️ Jumps: Girsanov for Lévy processes requires additional terms (Esscher transform)

**Interview Angles**:
- "Why does μ disappear in Black-Scholes?" → Girsanov change of measure
- "What is the market price of risk?" → θ = (μ-r)/σ (appears in Z_t)
- "When does Girsanov fail?" → Novikov violated (infinite variance risk premium)

---

<a id="section-14-1-motivation-measure-change"></a>

## Section 14.1: The Problem - Why Change Measures?

### 🟢 14.1.1: The Core Dilemma in Option Pricing

Let's set up the fundamental problem we're trying to solve.

**The setup**: We want to price a European call option today (at time `t=0`) that expires at time `T`. The option has payoff Φ(S_T) where `S_T` is the (unknown) stock price at expiration.

**The challenge**: We need to compute an expectation, but which one?

$$V_0 = \mathbb{E}[\text{discounted payoff}]$$

But which measure? Let's try two approaches:

**Approach 1**: Use the real-world measure ℙ with the actual drift:

$$V_0 = e^{-rT} \mathbb{E}^{\mathbb{P}}[\max(S_T - K, 0)]$$

Under ℙ, we have $dS_t = \mu S_t dt + \sigma S_t dW_t^{\mathbb{P}}$. The stock grows at rate μ (which includes a risk premium).

**Approach 2**: Use a hypothetical measure ℚ with the risk-free rate:

$$V_0 = e^{-rT} \mathbb{E}^{\mathbb{Q}}[\max(S_T - K, 0)]$$

Under ℚ, we have $dS_t = r S_t dt + \sigma S_t dW_t^{\mathbb{Q}}$. The stock grows at rate `r` (with no risk premium).

> 💡 **KEY INSIGHT**: The drift μ represents the risk premium. When we hedge continuously (as in Chapter 11), we eliminate risk, so the drift should become `r` (risk-free). Girsanov makes this mathematical.

**Which is correct?** Only Approach 2! Approach 1 leads to arbitrage. Why? Because different investors have different estimates of μ, so they would price the option differently. This creates arbitrage opportunities.

### 🟢 14.1.1A: Three Failed Approaches (and Why They Fail)

Before we see what works, let's understand exactly why naive approaches break down. Each failure teaches us something crucial about what measure change must accomplish.

**Failed Approach #1: Use ℙ with Real Drift μ**

$$V_0 = e^{-rT} \mathbb{E}^{\mathbb{P}}[\Phi(S_T)]$$

where under ℙ: $dS_t = \mu S_t dt + \sigma S_t dW_t^{\mathbb{P}}$

**Mini Counterexample**:
- Stock: `S_0 = 100`, μ = 12%, σ = 30%, `r = 5\%`, `T = 1` year
- Call option: `K = 100`
- Conservative Alice estimates: μ = 10% → Call price `C_A ≈ 16.73` (naive BS with μ in place of r)
- Aggressive Bob estimates: μ = 15% → Call price `C_B ≈ 19.40`

**Arbitrage**: Buy from Alice at \$16.73, sell to Bob at \$19.40, pocket \$2.67 risk-free!

**Why it fails**: Pricing depends on subjective μ. No-arbitrage requires a unique price independent of beliefs about future returns.

---

**Failed Approach #2: Use "Average" μ̄ Across Investors**

$$V_0 = e^{-rT} \mathbb{E}^{\mathbb{P}_{\text{avg}}}[\Phi(S_T)]$$

where $\bar{\mu} = \frac{1}{N}\sum_{i=1}^N \mu_i$ (average over `N` investors)

**Why it fails**: 
1. Which investors count? Market-weighted? Equal-weighted?
2. New investors enter daily; μ̄ changes continuously
3. Still no unique price
4. Doesn't respect hedging argument from Chapter 11

**The deeper issue**: Averaging beliefs doesn't eliminate the problem—we need a measure where drift doesn't matter at all.

---

**Failed Approach #3: Discount at Different Rate ρ**

$$V_0 = e^{-\rho T} \mathbb{E}^{\mathbb{P}}[\Phi(S_T)]$$

where ρ is some "risk-adjusted" discount rate with ρ > r

**Mini Counterexample**:
- Suppose we try ρ = μ (match drift to discount)
- Stock: `S_0 = 100`, μ = 12%, σ = 30%
- ATM Call `(K=100)`: $V_0 = e^{-0.12 \cdot 1} \mathbb{E}^{\mathbb{P}}[\max(S_1 - 100, 0)]$

Under ℙ, `S_T` is lognormal with mean `100e^{0.12} \approx 112.75`. Computing the expectation (BS-style with growth μ): `d_1 = 0.550, d_2 = 0.250`, so

$$\mathbb{E}^{\mathbb{P}}[\max(S_T - K, 0)] = 100 e^{0.12} \Phi(d_1) - 100 \Phi(d_2) \approx 20.05.$$

Discounting at ρ = μ:

$$V_0 \approx e^{-0.12} \cdot 20.05 \approx 17.78.$$

But Black-Scholes at the actual risk-free rate `r = 5%` gives the no-arbitrage price `C_0 ≈ 14.23` (computed in §14.1.3 below).

**Why it fails**: 
1. Still depends on μ through the distribution of `S_T`
2. No theoretical justification for choice of ρ
3. Violates put-call parity and other no-arbitrage relations
4. Cannot handle path-dependent options consistently

**The correct insight**: We need to change BOTH the drift (to `r`) AND keep discounting at `r`. This requires a measure change, not just a discount rate adjustment.

---

**What We Learn from These Failures**:

All three approaches fail because they try to price under the physical measure ℙ, where the stock's drift includes a risk premium. The key insight from Chapter 11's hedging argument is:

> 💡 **Continuous replication eliminates risk exposure**, so the option grows at the risk-free rate `r`. The "right" probability measure must make the discounted stock price a martingale (zero drift after discounting), which is exactly what ℚ accomplishes.

The only way to get a unique, arbitrage-free price is to transform to a measure where:
1. The stock drift becomes `r` (no risk premium)
2. We discount at rate `r`
3. The resulting price is unique and replicable via hedging

This is exactly what Girsanov's theorem delivers.

### 🟢 14.1.2: A Motivating Example - The Betting Casino

Let's build intuition with a simple discrete example. We'll see measure change in action before the continuous math.

**Setup**:
- We're betting on coin flips
- Person A believes the probability of heads is `P(H) = 0.5` (fair coin)
- Person B believes the probability of heads is `Q(H) = 0.7` (biased coin - B is more optimistic about heads)

**The betting game**:
- You win \$1 if heads, lose \$1 if tails
- Under A's probabilities (ℙ): Expected value `= 1(0.5) + (-1)(0.5) = 0` → **Fair game**
- Under B's probabilities (ℚ): Expected value `= 1(0.7) + (-1)(0.3) = 0.4` → **Favorable game** (for the gambler)

**The question**: How can we convert a bet's expected value from A's perspective (ℙ) to B's perspective (ℚ)?

**Answer**: We need a "conversion factor" called the Radon-Nikodym derivative:

**Step 1: Compute Z for each outcome**

$$Z(H) = \frac{Q(H)}{P(H)} = \frac{0.7}{0.5} = 1.4$$

$$Z(T) = \frac{Q(T)}{P(T)} = \frac{0.3}{0.5} = 0.6$$

**Interpretation**: 
- `Z(H) = 1.4 > 1` means outcome H is "upweighted" 1.4× under ℚ (B thinks heads is more likely)
- `Z(T) = 0.6 < 1` means outcome T is "downweighted" 0.6× under ℚ (B thinks tails is less likely)

**Step 2: Verify Z is a valid probability adjustment**

$$\mathbb{E}^{\mathbb{P}}[Z] = Z(H) \cdot P(H) + Z(T) \cdot P(T) = 1.4(0.5) + 0.6(0.5) = 0.7 + 0.3 = 1.0 \checkmark$$

This is crucial: Z must have expectation 1 under ℙ to be a valid "probability adjustment."

**Step 3: Test the change of measure formula**

Define the random variable `X = 1` if heads, `-1` if tails (the bet payoff).

**Direct computation**:
- Under ℙ: $\mathbb{E}^{\mathbb{P}}[X] = 1(0.5) + (-1)(0.5) = 0$ (fair game)
- Under ℚ: $\mathbb{E}^{\mathbb{Q}}[X] = 1(0.7) + (-1)(0.3) = 0.4$ (favorable)

**Using change of measure formula**:

$$\mathbb{E}^{\mathbb{Q}}[X] = \mathbb{E}^{\mathbb{P}}[X \cdot Z]$$

Right-hand side:

$$\mathbb{E}^{\mathbb{P}}[X \cdot Z] = X(H) \cdot Z(H) \cdot P(H) + X(T) \cdot Z(T) \cdot P(T)$$

$$= (1)(1.4)(0.5) + (-1)(0.6)(0.5) = 0.7 - 0.3 = 0.4 \checkmark$$

Perfect! The formula works.

**The reweighting perspective**:

Here's a visual way to think about it:

```
Probability Comparison:

Outcome    P(under ℙ)    Q(under ℚ)    Z (multiplier)
-----------------------------------------------
Heads      0.50         0.70          1.4 (upweight)
Tails      0.50         0.30          0.6 (downweight)
```

`Z` acts like a "probability multiplier" that adjusts A's probabilities to match B's probabilities:
- $\mathbb{Q}(\text{Heads}) = Z(\text{Heads}) \cdot \mathbb{P}(\text{Heads}) = 1.4 \times 0.5 = 0.7$
- $\mathbb{Q}(\text{Tails}) = Z(\text{Tails}) \cdot \mathbb{P}(\text{Tails}) = 0.6 \times 0.5 = 0.3$

**Key insight**: The change of measure formula $\mathbb{E}^{\mathbb{Q}}[X] = \mathbb{E}^{\mathbb{P}}[X \cdot Z]$ is just computing the weighted average using the adjusted probabilities.

**Financial connection**: 
- ℙ = real-world probabilities (market expects μ = 12% return)
- ℚ = risk-neutral probabilities (we price as if `r = 5\%` return)
- `Z` = conversion factor between them (Radon-Nikodym derivative)

> 💡 **Takeaway**: Changing measures means reweighting outcomes. `Z` tells us exactly how to reweight.

### 🟡 14.1.3: Why Real-World Probabilities Don't Work for Pricing

Let's see a concrete example of why using ℙ breaks down, with an explicit arbitrage construction.

**Example**: Price a 1-year at-the-money call option on a stock.
- Current stock price: `S_0 = 100`
- Strike: `K = 100`
- Real-world drift: μ = 12% (annual)
- Risk-free rate: `r = 5\%` (annual)
- Volatility: σ = 30% (annual)

**Attempt 1: Using ℙ with μ = 12%**

Under ℙ, the stock follows:

$$dS_t = \mu S_t dt + \sigma S_t dW_t^{\mathbb{P}} = 0.12 S_t dt + 0.30 S_t dW_t^{\mathbb{P}}$$

At time 1 year:
- $\ln(S_1) \sim \mathcal{N}(\ln(100) + (\mu - \tfrac{1}{2}\sigma^2)T, \sigma^2 T) = \mathcal{N}(4.605 + 0.075, 0.09)$
- $\ln(S_1) \sim \mathcal{N}(4.680, 0.09)$
- $\mathbb{E}^{\mathbb{P}}[S_1] = 100 e^{0.12} \approx 112.75$

This includes the `7\%` risk premium (`12\% - 5\% = 7\%`).

**The arbitrage problem**: 
- Different investors have different estimates of μ
- Conservative investor might estimate μ = 10%
- Aggressive investor might estimate μ = 15%
- They would price the option differently!
- This creates arbitrage: buy the option from the conservative investor, sell to the aggressive investor

### 🟡 14.1.3A: Explicit Two-Investor Arbitrage Construction

Let's make the arbitrage completely concrete with actual numbers and payoffs.

**Market Setup**:
- Stock: `S_0 = 100`, σ = 30% (agreed upon—observable from market)
- Risk-free rate: `r = 5\%` (observable)
- 1-year ATM call option: `K = 100`

**Two investors with different beliefs**:
- **Alice (Conservative)**: Believes μ_A = 10% per year
- **Bob (Aggressive)**: Believes μ_B = 15% per year

**Step 1: Alice's and Bob's pricing formulas** (each using her/his own ℙ)
Naive ℙ-based pricing means plugging the investor's μ into the Black–Scholes formula in place of `r` (i.e., growing and discounting at the same subjective μ). With `S_0=K=100`, `σ=30%`, `T=1`:

- Alice (μ_A = 10%): `d_1 = 0.483, d_2 = 0.183 ⇒ C_A ≈ 16.73`
- Bob   (μ_B = 15%): `d_1 = 0.650, d_2 = 0.350 ⇒ C_B ≈ 19.40`

A higher drift increases the call value, so Bob always quotes higher than Alice.

**Step 2: The arbitrage strategy**

**At `t=0` (Today)**:
1. Buy call from Alice at her price: Pay \$16.73
2. Sell call to Bob at his price: Receive \$19.40
3. Net cash inflow: `19.40 - 16.73 = 2.67`
4. Invest \$2.67 at rate `r = 5\%` for 1 year

**At `t=1` (Expiration)**:

No matter what `S_1` actually is, you've perfectly offset your obligations:
- If `S_1 > 100`: Pay `(S_1 - 100)` to Bob (short call), receive `(S_1 - 100)` from Alice (long call) → Net = 0
- If `S_1 \leq 100`: Both calls expire worthless → Net = 0

**Final profit**:

$$\text{Profit} = 2.67 \cdot e^{0.05 \cdot 1} = 2.67 \times 1.0513 = 2.81$$

**Guaranteed, risk-free profit from zero initial investment!** This is pure arbitrage.

**Step 3: Why this is a problem**

- If Alice and Bob coexist in the market, arbitrageurs would drain capital from both
- In equilibrium, prices must converge—but to what?
- The problem: pricing based on μ (subjective drift) cannot lead to unique, stable prices

**The Resolution**: The correct price is independent of μ!

**Attempt 2: Using ℚ with `r = 5\%`**

Under ℚ, we transform to:

$$dS_t = r S_t dt + \sigma S_t dW_t^{\mathbb{Q}} = 0.05 S_t dt + 0.30 S_t dW_t^{\mathbb{Q}}$$

At time 1 year:
- $\mathbb{E}^{\mathbb{Q}}[S_1] = 100 e^{0.05} = 105.13$
- No risk premium is included

Using Black-Scholes (proper risk-neutral pricing):

$$d_1 = \frac{\ln(S_0/K) + (r + \sigma^2/2)T}{\sigma\sqrt{T}} = \frac{0 + (0.05 + 0.045)(1)}{0.30} = 0.317$$

$$d_2 = d_1 - \sigma\sqrt{T} = 0.317 - 0.30 = 0.017$$

$$C_0 = 100 \Phi(0.317) - 100 e^{-0.05} \Phi(0.017)$$

$$= 100(0.6244) - 95.12(0.5068) = 62.44 - 48.21 = 14.23$$

**Key insight**: This price is unique, independent of anyone's belief about μ. It depends only on:
- Current price `S_0` (observable)
- Strike `K` (contract term)
- Volatility σ (observable from options markets)
- Risk-free rate `r` (observable)
- Time to maturity `T` (contract term)

**Why this works**: The arbitrage argument in Chapter 11 (replication via hedging) shows that the option price must be $e^{-rT} \mathbb{E}^{\mathbb{Q}}[\Phi(S_T)]$. This eliminates μ completely from the pricing formula.

> 💡 **The Deep Insight**: Continuous hedging (replication) eliminates exposure to the drift μ. Since the hedge portfolio grows at rate `r` (risk-free), the option must also grow at rate `r`. The risk-neutral measure ℚ makes this mathematical: under ℚ, the discounted stock price is a martingale, which is exactly the condition for replication to work.

> ⚠️ **Common Pitfall**: Don't confuse ℙ (for forecasting stock prices) with ℚ (for pricing derivatives). They're different tools for different purposes:
- **Use ℙ**: To forecast "What will `S_T` likely be?" (risk management, portfolio allocation)
- **Use ℚ**: To price "What is the fair value of a derivative today?" (derivatives pricing, hedging)

---

## Section 14.2: Equivalent Measures and Radon-Nikodym

### 🟢 14.2.1: Equivalent Measures - Building Intuition First 

Before diving into formalism, let's understand what we mean by "probability measure."

**Informal definition**: A probability measure is a way of assigning probabilities to events. Different people (or models) might assign different probabilities.

**Example 1: Coin Flip**
- Event A: "Coin lands heads"
- Person A assigns: `P(A) = 0.5`
- Person B assigns: `Q(A) = 0.7`
- Both agree it's *possible* (just different likelihood)

**Example 2: Impossibility**
- Event B: "Coin lands on edge"
- Person A assigns: `P(B) = 0`
- Person B assigns: `Q(B) = 0`
- Both agree it's *impossible*

**Key insight**: A's and B's measures might differ on the likelihood of events, but they must agree on which events are impossible.

**Formal definition**: Two probability measures ℙ and ℚ on `(Ω, ℱ)` are **equivalent** (written ℙ ≡ ℚ) if:

$$\mathbb{P}(A) = 0 \Longleftrightarrow \mathbb{Q}(A) = 0 \text{for all } A \in \mathcal{F}$$

In words: They agree on impossible events.

---

> **💡 Interview Spotlight — What is an equivalent measure and why do we need it?**
>
> **🎯 60-Second Answer**: Two probability measures ℙ and ℚ are **equivalent** if they agree on impossible events: ℙ(A)=0 if and only if ℚ(A)=0. Intuitively, both measures "live on the same sample space" but assign different probabilities to possible outcomes. In finance, we need equivalence so that strategies that are impossible to execute under the real-world measure ℙ (e.g., paths where stock hits zero) remain impossible under the risk-neutral measure ℚ. This ensures pricing is arbitrage-free—we can't exploit "probability leakage" between measures.
>
> **📝 Whiteboard Derivation** (3 steps):
> 1. Start with finite space: Ω = {ω₁, ω₂, ω₃}, ℙ assigns (0.2, 0.3, 0.5), ℚ assigns (0.4, 0.4, 0.2)
> 2. Check equivalence: All probabilities > 0 under both → ℙ ≡ ℚ ✓
> 3. Counter-example: ℙ':(0.2, 0.3, 0.5), ℚ':(0.5, 0.5, 0.0) → ω₃ impossible under ℚ' but not ℙ' → NOT equivalent
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Why can't we use non-equivalent measures for pricing?  
>   **A**: If ℙ(A)=0 but ℚ(A)>0 (or vice versa), then what is “impossible” under one measure becomes “possible” under the other. That breaks the shared notion of null events that underpins arbitrage-free reasoning.
> - **Q**: What's the Radon-Nikodym derivative Z between equivalent measures?  
>   **A**: Z = dℚ/dℙ is the "conversion factor" satisfying 𝔼ℚ[X] = 𝔼ℙ[Z·X]; exists and is positive a.s. under equivalence
> - **Q**: Can we have multiple equivalent measures for the same process?  
>   **A**: Yes—in incomplete markets there are infinitely many equivalent martingale measures; complete markets have unique ℚ
>
> **✓ Sanity Checks** (Do This at the Board):
> - Finite space: If all ℙ(ωᵢ) > 0 and all ℚ(ωᵢ) > 0, then ℙ ≡ ℚ (positive mass everywhere)
> - Continuous: For Brownian motion, ℙ and ℚ are equivalent if Girsanov holds (same sigma-algebra, different drift)
> - Tower property: 𝔼ℙ[Z] = 1 required for ℚ to be a probability measure (ℚ(Ω) = 1)
>
> **⚠️ Production Gotcha**: “Equivalence” can fail **numerically** even when it holds mathematically. If you compute `Z_T` as `exp(logZ)` and `logZ` gets too negative/positive, floating-point arithmetic can underflow to 0 or overflow to ∞, effectively giving some paths zero/infinite weight. Practical fix: compute weights in log-space, normalize with a log-sum-exp trick, and monitor weight concentration (e.g., effective sample size) rather than relying on hard min/max thresholds.

---

### 🟢 14.2.2: More Examples of Equivalent (and Non-Equivalent) Measures

**Example 1: Discrete finite space (Equivalent)**

$\Omega = \\{\omega_1, \omega_2, \omega_3\\}$ with:
- ℙ: $(P(\omega_1), P(\omega_2), P(\omega_3)) = (0.2, 0.3, 0.5)$
- ℚ: $(Q(\omega_1), Q(\omega_2), Q(\omega_3)) = (0.4, 0.4, 0.2)$

All probabilities are positive under both measures → They are equivalent ✓

**Example 2: Not equivalent**

- ℙ: `(0.2, 0.3, 0.5)`
- ℚ': `(0.5, 0.5, 0.0)`

ℚ'(ω_3) = 0 but ℙ(ω_3) > 0 → They are NOT equivalent ✗

**Example 3: Continuous (Equivalent)**

- ℙ: `X ∼ N(0, 1)`
- ℚ: `X ∼ N(μ, 1)`

Both assign positive probability to all intervals → They are equivalent ✓

### 🟢 14.2.3: Why Equivalence Matters for Finance

**The setup**: 
- ℙ = real-world measure (physical measure)
- ℚ = risk-neutral measure (used for pricing)

**Why they must be equivalent**:
1. **No-arbitrage requirement**: If an event is impossible under ℙ, it should be impossible under ℚ
2. **Convertibility**: We can transform expectations between measures
3. **Technical**: Ensures the Radon-Nikodym derivative is well-defined

**Financial interpretation**: If the stock *cannot* reach `1000` under ℙ, an option pricing model shouldn't price as if it can under ℚ.

<a id="section-14-2-radon-nikodym-density"></a>

### 🟡 14.2.4: Radon-Nikodym Derivative - The Conversion Rate 

This is the heart of measure changes. Let's understand why we need this concept before we define it formally.

**The "Why" Before the "What"**

Imagine you're a currency trader. You have prices quoted in two different currencies:
- US Dollars: `P_{US}` = US price
- Euros: `P_{EU}` = EU price

To convert between them, you use an exchange rate:

$$\text{Euro price} = (\text{US price}) \times (\text{exchange rate})$$

For example, if the exchange rate is 1 USD = 0.85 EUR, then:

$$P_{EU} = P_{US} \times 0.85$$

Now think about probability measures:

**The analogy**:
- **Currency A**: ℙ (real-world probability system)
- **Currency B**: ℚ (risk-neutral probability system)  
- **Exchange rate**: `Z = dℚ/dℙ` (Radon-Nikodym derivative)

The Radon-Nikodym derivative is the "probability exchange rate" that converts probabilities from ℙ to ℚ.

**Key insight**: Just as exchange rates vary (different currencies have different values), probability weights vary (different outcomes have different probabilities under ℙ vs ℚ).

> 💡 **Core Intuition**: `Z(ω)` tells us how much to "adjust" the probability of outcome ω when converting from measure ℙ to measure ℚ.

**The "What" - Formal Definition**

Let ℚ ≪ ℙ (ℚ is absolutely continuous with respect to ℙ — every ℙ-null event is also ℚ-null). The **Radon-Nikodym derivative** is the random variable $Z = \frac{d\mathbb{Q}}{d\mathbb{P}}$ such that for any random variable `X`:

$$\mathbb{E}^{\mathbb{Q}}[X] = \mathbb{E}^{\mathbb{P}}[X \cdot Z]$$

This is the **change of measure formula** - the most important formula in this chapter.

**Key properties**:
1. `Z \geq 0` almost surely (probabilities are non-negative)
2. 𝔼^ℙ[Z] = 1 (total probability is conserved)

**Why these properties?**
- `Z \geq 0`: We can't have negative probabilities
- 𝔼^ℙ[Z] = 1: Total probability under ℚ equals 1:

$$\mathbb{Q}(\Omega) = \mathbb{E}^{\mathbb{Q}}[1] = \mathbb{E}^{\mathbb{P}}[1 \cdot Z] = \mathbb{E}^{\mathbb{P}}[Z] = 1$$

### 🟡 14.2.4A: The "Magic Property" - Converting Expectations

The power of Radon-Nikodym is captured in one formula:

$$\mathbb{E}^{\mathbb{Q}}[X] = \mathbb{E}^{\mathbb{P}}[X \cdot Z]$$

**What this means**: To compute an expectation under ℚ, multiply by `Z` and compute under ℙ.

**Why this is powerful**:
- We can compute ℚ-expectations using ℙ-probabilities
- We can "translate" any computation from one measure to another
- In finance: We can price derivatives under ℚ while understanding the "real world" ℙ

**Example**: Option pricing

We want to compute:

$$C_0 = e^{-rT} \mathbb{E}^{\mathbb{Q}}[\max(S_T - K, 0)]$$

Using the change of measure formula:

$$= e^{-rT} \mathbb{E}^{\mathbb{P}}[\max(S_T - K, 0) \cdot Z_T]$$

This allows us two approaches:
1. **Direct**: Simulate under ℚ (using drift `r`)
2. **Importance sampling**: Simulate under ℙ (using drift μ), weight by `Z_T`

Both give the same answer! This flexibility is crucial for Monte Carlo methods.

> 🎯 **Financial Application**: This is how practitioners price exotic options. They can choose which measure is easier to simulate under.

### 🟡 14.2.4B: Visual Interpretation of Z

Here's a concrete way to think about `Z`:

**Think of `Z(ω)` as a "probability multiplier"**:
- If `Z(ω) > 1`: Outcome ω is more likely under ℚ than under ℙ
- If `Z(ω) < 1`: Outcome ω is less likely under ℚ than under ℙ
- If `Z(ω) = 1`: Both measures agree on outcome ω

**For Girsanov in finance**:
- Outcome ω = a particular stock price path
- Under ℙ: Paths with high returns (good outcomes) are more likely
- Under ℚ: We downweight these good paths (multiply by small `Z`)
- Reason: We eliminate the risk premium μ - r, which was over-rewarding good outcomes

### 🟡 14.2.4C: Computing Z in Discrete Cases

**Example: Three-outcome space**

$\Omega = \\{\omega_1, \omega_2, \omega_3\\}$ with:
- ℙ: $P(\omega_1) = 0.2, P(\omega_2) = 0.5, P(\omega_3) = 0.3$
- ℚ: $Q(\omega_1) = 0.1, Q(\omega_2) = 0.6, Q(\omega_3) = 0.3$

**Step 1: Compute Z**

$$Z(\omega_1) = \frac{Q(\omega_1)}{P(\omega_1)} = \frac{0.1}{0.2} = 0.5$$

$$Z(\omega_2) = \frac{Q(\omega_2)}{P(\omega_2)} = \frac{0.6}{0.5} = 1.2$$

$$Z(\omega_3) = \frac{Q(\omega_3)}{P(\omega_3)} = \frac{0.3}{0.3} = 1.0$$

**Step 2: Verify `Z` is valid**

$$\mathbb{E}^{\mathbb{P}}[Z] = 0.5(0.2) + 1.2(0.5) + 1.0(0.3) = 0.1 + 0.6 + 0.3 = 1.0 \checkmark$$

**Step 3: Test the conversion formula**

Let $X(\omega_1) = 1, X(\omega_2) = 2, X(\omega_3) = 3$

- Under ℚ: $\mathbb{E}^{\mathbb{Q}}[X] = 1(0.1) + 2(0.6) + 3(0.3) = 2.2$
- Using conversion: $\mathbb{E}^{\mathbb{P}}[XZ] = 1(0.5)(0.2) + 2(1.2)(0.5) + 3(1.0)(0.3) = 0.1 + 1.2 + 0.9 = 2.2 \checkmark$

**Interpretation**:
- `Z(\omega_1) = 0.5 < 1`: ℚ downweights ω_1 (less likely under ℚ)
- `Z(\omega_2) = 1.2 > 1`: ℚ upweights ω_2 (more likely under ℚ)
- `Z(\omega_3) = 1.0`: Both measures agree on ω_3

### 🟡 14.2.5: Continuous Case

**Example**: If ℙ: `X ∼ N(0, 1)` and ℚ: `X ∼ N(m, 1)`, then:

$$Z(x) = \frac{d\mathbb{Q}}{d\mathbb{P}}(x) = \exp\left(mx - \frac{m^2}{2}\right)$$

This is the key building block that will generalize to stochastic processes.

<a id="section-14-2-density-process"></a>
<a id="1426-the-density-process-gir-007"></a>

### 🟡 14.2.6: The Density Process 

So far, we've only considered `Z_T` (the terminal Radon-Nikodym derivative). But we need `Z_t` for all `t ∈ [0, T]`.

**Definition**: The density process is:

$$Z_t = \mathbb{E}^{\mathbb{P}}\left[\frac{d\mathbb{Q}}{d\mathbb{P}} \bigg| \mathcal{F}_t\right]$$

**Properties**:
1. `Z_0 = 1` (no information at time 0)
2. $Z_T = \frac{d\mathbb{Q}}{d\mathbb{P}}$ (terminal derivative)
3. `\\{Z_t\\}` is a ℙ-martingale

**Process-level Bayes formula (conditional change of measure)**:
For any integrable `X_t` and `s ≤ t`,

$$\mathbb{E}^{\mathbb{Q}}[X_t\mid \mathcal{F}_s]
= \frac{\mathbb{E}^{\mathbb{P}}[X_t Z_t\mid \mathcal{F}_s]}{\mathbb{E}^{\mathbb{P}}[Z_t\mid \mathcal{F}_s]}
= \frac{\mathbb{E}^{\mathbb{P}}[X_t Z_t\mid \mathcal{F}_s]}{Z_s}.$$

This identity is the process-level analog of $\mathbb{E}^{\mathbb{Q}}[X]=\mathbb{E}^{\mathbb{P}}[XZ]$ and directly explains why `\\{Z_t\\}` must be a martingale.

### 🟡 14.2.6A: Two-Period Binomial Example - Complete Worked Calculation

To make the density process concrete, let's work through a full two-period binomial tree with explicit calculations of `Z_0, Z_1, Z_2`, verification of the martingale property, and the conditional Bayes formula.

**Setup**:
- Two time periods: `t = 0, 1, 2`
- Stock starts at `S_0 = 100`
- Each period: stock goes up by factor `u = 1.2` or down by factor `d = 0.9`
- Risk-free rate per period: `r = 2\%` per period (so `R = e^{0.02} \approx 1.0202`)

**Physical Measure ℙ** (real-world probabilities):
- Probability of up move: `p = 0.6`
- Probability of down move: `(1-p) = 0.4`
These reflect investors' actual beliefs about stock movements (perhaps estimated from historical data).

**Risk-Neutral Measure ℚ** (pricing measure):

Under no-arbitrage, ℚ must satisfy:

$$S_0 = e^{-r} \mathbb{E}^{\mathbb{Q}}[S_1]$$

This gives us:

$$q = \frac{e^r - d}{u - d} = \frac{1.0202 - 0.9}{1.2 - 0.9} = \frac{0.1202}{0.3} = 0.4007$$

So:
- `ℚ(up) = q = 0.4007`
- $\mathbb{Q}(\text{down}) = 1 - q = 0.5993$

**The Tree Structure**:

```
Period:      t=0           t=1              t=2
                                         uu: S=144
                      u: S=120 ────────<
Stock:       S=100 <                     ud: S=108
                      d: S=90  ────────<
                                         dd: S=81

Filtration:  F₀        F₁               F₂
Info:        {root}    {u,d}            {uu,ud,dd}
```

**Step 1: Compute Terminal Radon-Nikodym Derivative `Z_2` at Each Leaf**

At each terminal node, $Z_2(\omega) = \frac{Q(\omega)}{P(\omega)}$ where ω is the path.

**Path uu** (up, then up):

$$\mathbb{P}(\text{uu}) = p \cdot p = 0.6 \times 0.6 = 0.36$$

$$\mathbb{Q}(\text{uu}) = q \cdot q = 0.4007 \times 0.4007 = 0.1606$$

$$Z_2(\text{uu}) = \frac{0.1606}{0.36} = 0.446$$

**Path ud** (up, then down):

$$\mathbb{P}(\text{ud}) = p \cdot (1-p) = 0.6 \times 0.4 = 0.24$$

$$\mathbb{Q}(\text{ud}) = q \cdot (1-q) = 0.4007 \times 0.5993 = 0.240$$

$$Z_2(\text{ud}) = \frac{0.240}{0.24} = 1.000$$

**Path du** (down, then up):

$$\mathbb{P}(\text{du}) = (1-p) \cdot p = 0.4 \times 0.6 = 0.24$$

$$\mathbb{Q}(\text{du}) = (1-q) \cdot q = 0.5993 \times 0.4007 = 0.240$$

$$Z_2(\text{du}) = \frac{0.240}{0.24} = 1.000$$

**Path dd** (down, then down):

$$\mathbb{P}(\text{dd}) = (1-p) \cdot (1-p) = 0.4 \times 0.4 = 0.16$$

$$\mathbb{Q}(\text{dd}) = (1-q) \cdot (1-q) = 0.5993 \times 0.5993 = 0.359$$

$$Z_2(\text{dd}) = \frac{0.359}{0.16} = 2.244$$

**Verification**: Check 𝔼^ℙ[Z_2] = 1:

$$\mathbb{E}^{\mathbb{P}}[Z_2] = Z_2(\text{uu}) \cdot P(\text{uu}) + Z_2(\text{ud}) \cdot P(\text{ud}) + Z_2(\text{du}) \cdot P(\text{du}) + Z_2(\text{dd}) \cdot P(\text{dd})$$

$$= 0.446(0.36) + 1.000(0.24) + 1.000(0.24) + 2.244(0.16)$$

$$= 0.161 + 0.240 + 0.240 + 0.359 = 1.000 \checkmark$$

**Step 2: Compute `Z_1` at Each Node (Conditional Expectation)**

`Z_1` is the conditional expectation of `Z_2` given ℱ_1 (information at time 1).

**At node u** (after one up move):
Given that we're at node u, the possible futures are uu and ud.

$$Z_1(u) = \mathbb{E}^{\mathbb{P}}[Z_2 | \text{at node u}]$$

$$= Z_2(\text{uu}) \cdot P(\text{u at t=2} | \text{u at t=1}) + Z_2(\text{ud}) \cdot P(\text{d at t=2} | \text{u at t=1})$$

$$= 0.446 \cdot p + 1.000 \cdot (1-p) = 0.446(0.6) + 1.000(0.4)$$

$$= 0.268 + 0.400 = 0.668$$

**At node d** (after one down move):
Given that we're at node d, the possible futures are du and dd.

$$Z_1(d) = \mathbb{E}^{\mathbb{P}}[Z_2 | \text{at node d}]$$

$$= Z_2(\text{du}) \cdot P(\text{u at t=2} | \text{d at t=1}) + Z_2(\text{dd}) \cdot P(\text{d at t=2} | \text{d at t=1})$$

$$= 1.000 \cdot p + 2.244 \cdot (1-p) = 1.000(0.6) + 2.244(0.4)$$

$$= 0.600 + 0.898 = 1.498$$

**Step 3: Compute `Z_0` (Initial Value)**

$$Z_0 = \mathbb{E}^{\mathbb{P}}[Z_2] = \mathbb{E}^{\mathbb{P}}[Z_1]$$

$$= Z_1(u) \cdot P(\text{u}) + Z_1(d) \cdot P(\text{d})$$

$$= 0.668(0.6) + 1.498(0.4) = 0.401 + 0.599 = 1.000 \checkmark$$

As required, `Z_0 = 1` (no information at time 0).

**The Complete Tree with `Z` Values**:

```
Period:      t=0              t=1                 t=2
                                              uu: Z₂ = 0.446
                         u: Z₁ = 0.668 ──────<
Z-process:   Z₀ = 1.000 <                     ud: Z₂ = 1.000
                         d: Z₁ = 1.498 ──────<
                                              dd: Z₂ = 2.244

Interpretation at each node:
- uu (0.446 < 1): Up-up paths downweighted under Q (good outcomes less likely)
- ud,du (1.000): Neutral weighting (mixed outcomes)
- dd (2.244 > 1): Down-down paths upweighted under Q (bad outcomes more likely)
```

**Step 4: Verify Martingale Property**

We need to show that $\mathbb{E}^{\mathbb{P}}[Z_2 | \mathcal{F}_1] = Z_1$.

**At node u**:

$$\mathbb{E}^{\mathbb{P}}[Z_2 | \text{u}] = 0.446(0.6) + 1.000(0.4) = 0.668 = Z_1(u) \checkmark$$

**At node d**:

$$\mathbb{E}^{\mathbb{P}}[Z_2 | \text{d}] = 1.000(0.6) + 2.244(0.4) = 1.498 = Z_1(d) \checkmark$$

And we already verified $\mathbb{E}^{\mathbb{P}}[Z_1] = Z_0 = 1$ ✓

Therefore, `\\{Z_t\\}` is indeed a ℙ-martingale.

**Step 5: Verify Conditional Bayes Formula**

The conditional change of measure formula says:

$$\mathbb{E}^{\mathbb{Q}}[X_2 | \mathcal{F}_1] = \frac{\mathbb{E}^{\mathbb{P}}[X_2 Z_2 | \mathcal{F}_1]}{Z_1}$$

Let's test this with `X_2 = S_2` (stock price at time 2).

**At node u** (we're interested in $\mathbb{E}^{\mathbb{Q}}[S_2 | \text{u}]$):

**Direct calculation under ℚ**:

$$\mathbb{E}^{\mathbb{Q}}[S_2 | \text{u}] = S(\text{uu}) \cdot q + S(\text{ud}) \cdot (1-q)$$

$$= 144(0.4007) + 108(0.5993) = 57.70 + 64.72 = 122.42$$

**Using Bayes formula**:

$$\mathbb{E}^{\mathbb{P}}[S_2 Z_2 | \text{u}] = S(\text{uu}) \cdot Z_2(\text{uu}) \cdot p + S(\text{ud}) \cdot Z_2(\text{ud}) \cdot (1-p)$$

$$= 144(0.446)(0.6) + 108(1.000)(0.4) = 38.54 + 43.20 = 81.74$$

$$\frac{\mathbb{E}^{\mathbb{P}}[S_2 Z_2 | \text{u}]}{Z_1(u)} = \frac{81.74}{0.668} = 122.40 \checkmark$$

The values match (up to rounding)!

**At node d** (we're interested in $\mathbb{E}^{\mathbb{Q}}[S_2 | \text{d}]$):

**Direct calculation under ℚ**:

$$\mathbb{E}^{\mathbb{Q}}[S_2 | \text{d}] = S(\text{du}) \cdot q + S(\text{dd}) \cdot (1-q)$$

$$= 108(0.4007) + 81(0.5993) = 43.28 + 48.54 = 91.82$$

**Using Bayes formula**:

$$\mathbb{E}^{\mathbb{P}}[S_2 Z_2 | \text{d}] = S(\text{du}) \cdot Z_2(\text{du}) \cdot p + S(\text{dd}) \cdot Z_2(\text{dd}) \cdot (1-p)$$

$$= 108(1.000)(0.6) + 81(2.244)(0.4) = 64.80 + 72.70 = 137.50$$

$$\frac{\mathbb{E}^{\mathbb{P}}[S_2 Z_2 | \text{d}]}{Z_1(d)} = \frac{137.50}{1.498} = 91.79 \checkmark$$

Perfect match!

**Key Takeaways from This Example**:

1. **`Z_t` is computable**: At each node, `Z_t` is the conditional expectation of `Z_T` given information up to time `t`

2. **Martingale property**: `\\{Z_t\\}` satisfies $\mathbb{E}^{\mathbb{P}}[Z_{t+1} | \mathcal{F}_t] = Z_t$ automatically (by tower property of conditional expectation)

3. **Reweighting interpretation**: 
   - Paths with good outcomes (uu) get `Z < 1` (downweighted under ℚ)
   - Paths with bad outcomes (dd) get `Z > 1` (upweighted under ℚ)
   - This compensates for removing the risk premium from the drift

4. **Bayes formula works**: We can compute ℚ-expectations either directly or by using ℙ and reweighting by `Z`

5. **Connection to continuous time**: As we take more periods and smaller time steps, this converges to the continuous Girsanov transformation where $Z_t = \exp(-\theta W_t - \frac{1}{2}\theta^2 t)$

> 💡 **The Power of the Density Process**: `Z_t` lets us "translate" between measures at any time `t`, not just at expiration `T`. This is crucial for pricing American options (early exercise), path-dependent options, and for risk management.

### 🔴 14.2.7: Why Z_t Must Be a Martingale

This is a crucial insight that students often miss.

**Intuitive argument**:
1. `Z_T` is a random variable (depends on the entire path)
2. $Z_t = \mathbb{E}^{\mathbb{P}}[Z_T | \mathcal{F}_t]$ is the conditional expectation
3. By the tower property:

$$\mathbb{E}^{\mathbb{P}}[Z_t | \mathcal{F}_s] = \mathbb{E}^{\mathbb{P}}[\mathbb{E}^{\mathbb{P}}[Z_T | \mathcal{F}_t] | \mathcal{F}_s] = \mathbb{E}^{\mathbb{P}}[Z_T | \mathcal{F}_s] = Z_s$$

4. This is exactly the martingale property!

**Financial interpretation**: `Z_t` represents the "probability adjustment" based on information available up to time `t`. As information increases (from ℱ_s to ℱ_t), `Z_t` updates, but in an unbiased way (tower property).

---

> **💡 Interview Spotlight — What is the Radon-Nikodym derivative and why must it be a martingale?**
>
> **🎯 60-Second Answer**: The Radon-Nikodym derivative Z_T = dℚ/dℙ is the "**conversion factor**" between two equivalent probability measures. It reweights outcomes when computing expectations: 𝔼ℚ[X] = 𝔼ℙ[X·Z_T]. The density process {Z_t} is the conditional expectation Z_t = 𝔼ℙ[Z_T | ℱ_t], which must be a **ℙ-martingale** by the tower property. Intuitively, Z_t represents our "current best guess" of the final reweighting factor Z_T given information up to time t, and unbiased guesses form martingales.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. Start with definition: Z_t = 𝔼ℙ[Z_T | ℱ_t] where Z_T = dℚ/dℙ
> 2. Apply tower property for s < t: 𝔼ℙ[Z_t | ℱ_s] = 𝔼ℙ[𝔼ℙ[Z_T | ℱ_t] | ℱ_s]
> 3. Collapse nested expectations: = 𝔼ℙ[Z_T | ℱ_s] = Z_s (by definition)
> 4. Conclusion: {Z_t} satisfies martingale property 𝔼ℙ[Z_t | ℱ_s] = Z_s; also 𝔼ℙ[Z_T] = Z_0 = 1
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: What if Z_t is only a local martingale, not a true martingale?  
>   **A**: Then 𝔼ℙ[Z_T] < 1, so ℚ(Ω) < 1—ℚ is not a valid probability measure (probability "leaks"); Novikov condition ensures true martingale
> - **Q**: How do you compute Z_T in continuous time?  
>   **A**: For Brownian motion with constant θ, Z_T = exp(-θW_T - ½θ²T); the ½θ²T correction ensures 𝔼[Z_T] = 1
> - **Q**: Why is Z_t positive almost surely?  
>   **A**: Z_t = dℚ/dℙ|ℱ_t is a conditional Radon-Nikodym derivative; equivalence of measures requires Z > 0 a.s.
>
> **✓ Sanity Checks** (Do This at the Board):
> - Normalization: 𝔼ℙ[Z_T] = 1 required for ℚ to be a probability measure: ℚ(Ω) = ∫ Z_T dℙ = 1
> - Martingale: 𝔼ℙ[Z_t] = 𝔼ℙ[Z_0] = 1 for all t (constant expectation over time)
> - Positivity: Z_t > 0 a.s. for equivalence; if Z_t = 0 on some set A, then ℚ(A) = 0 but ℙ(A) > 0 (breaks equivalence)
> - Continuous case: Z_T = exp(-θW_T - ½θ²T) has log-normal distribution with 𝔼[Z_T] = exp(-½θ²T + ½θ²T) = 1 ✓
>
> **⚠️ Production Gotcha**: The `-\tfrac12θ^2T` term is not cosmetic, it is the normalization that makes `Z_T` a martingale with 𝔼^ℙ[Z_T] = 1. If you implement weights as $Z_T^{\text{wrong}}=\exp(-\theta W_T)$ (missing the correction), then $\mathbb{E}^{\mathbb{P}}[Z_T^{\text{wrong}}]=\exp(\tfrac12\theta^2T)\neq 1$, and any `price = average(Z_T * payoff)` calculation is biased. Quick diagnostic: in simulation, `mean(Z_T)` should be close to 1 (within Monte Carlo standard error) for the correct `Z_T`.

---

### 🎯 Interview Checkpoint — Section 14.2: Radon-Nikodym Derivatives

**Quick Questions** (2-3 minutes each):
1. **Recall**: What is a Radon-Nikodym derivative dℚ/dℙ?
2. **Concept**: Why must Z_T = dℚ/dℙ be a positive martingale with 𝔼[Z_T] = 1?
3. **Application**: For Z_T = exp(-θW_T - ½θ²T), verify 𝔼[Z_T] = 1.

**Whiteboard Challenge** (5-7 minutes):
- Derive 𝔼ℚ[X] = 𝔼ℙ[X·Z_T] from the definition of measure change.
- Hint: Use dℚ = Z_T dℙ and integrate: ∫X dℚ = ∫X·Z_T dℙ.

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

<a id="section-14-2-girsanov-theorem"></a>

## Section 14.3: Girsanov Theorem - Statement and Intuition

This section is the heart of the chapter. We'll build from discrete intuition to continuous formalism.

### 🟢 14.3.0: What Are We Trying to Do?

**Setup**: Under the physical measure ℙ, we have:

$$dS_t = \mu S_t dt + \sigma S_t dW_t^{\mathbb{P}}$$

**Goal**: Transform to a measure ℚ where the process has a different drift:

$$dS_t = r S_t dt + \sigma S_t dW_t^{\mathbb{Q}}$$

**Key observation**: The volatility σ is the same under both measures! Only the drift changes.

**Strategy**:
1. Find `Z_T` that transforms the drift from μ to `r`
2. Define ℚ via $\frac{d\mathbb{Q}}{d\mathbb{P}} = Z_T$
3. By Girsanov, the process $\tilde{W}_t = W_t^{\mathbb{P}} + \theta t$ is a Brownian motion under ℚ
4. The parameter $\theta = \frac{\mu - r}{\sigma}$ is called the **market price of risk**

### 🟢 14.3.1: Building Intuition - The Discrete Time Analog

Before jumping to continuous time, let's understand what's happening in discrete time. This will make the continuous version much clearer.

**Discrete Random Walk**:
- Time steps: $t = 0, \Delta t, 2\Delta t, \ldots, n\Delta t = T$
- Random walk: $X_{i+1} = X_i + \mu \Delta t + \sigma\sqrt{\Delta t} \cdot \xi_i$ where `\xi_i ∼ N(0,1)` under ℙ

**Goal**: Change the drift from μ to `r` under a new measure ℚ.

**How to do this**: Reweight outcomes based on the path. The key insight is that the weight depends on the entire path's cumulative "noise."

**The formula** (we'll verify this works):

$$Z_n = \exp\left(-\theta_d \sum_{i=1}^n \xi_i - \frac{1}{2}\theta_d^2 n\right)$$

where the per-step coefficient is $\theta_d = \theta_c\sqrt{\Delta t} = \frac{(\mu - r)\sqrt{\Delta t}}{\sigma}$, and $\theta_c = (\mu-r)/\sigma$ is the continuous-time market price of risk. As $\Delta t \to 0$, $\sum \xi_i \sqrt{\Delta t} \to W_T$ and $\theta_d^2 n = \theta_c^2 T$, recovering the continuous formula $Z_T = \exp(-\theta_c W_T - \tfrac{1}{2}\theta_c^2 T)$.

### 🟡 14.3.1A: Concrete Worked Example - Three Steps with Stock Path Evolution

Let's work through a concrete example with numbers to see exactly how the stock price and `Z` process evolve together.

**Setup**:
- Initial stock: `S_0 = 100`
- Time steps: `n = 3` steps to reach `T = 1` year
- `\Delta t = 1/3` year per step
- Real-world drift: μ = 12% annual
- Risk-free rate: `r = 5\%` annual  
- Volatility: σ = 30% annual
- Market price of risk: $\theta = \frac{\mu - r}{\sigma} = \frac{0.12 - 0.05}{0.30} = \frac{0.07}{0.30} = 0.233$ (per $\sqrt{\text{year}}$)
- Scaled for discrete steps: $\theta\sqrt{\Delta t} = 0.233 \times \sqrt{1/3} = 0.135$ (per step)

**Step 1: Simulate One Path Under ℙ**

Let's say we observe the following random shocks (standardized normal increments):
- `\xi_1 = +1.0` (strong positive shock at step 1)
- `\xi_2 = -0.5` (moderate negative shock at step 2)
- `\xi_3 = +0.5` (moderate positive shock at step 3)

Cumulative sum after each step:
- After step 1: $W_1 = \sqrt{\Delta t} \cdot \xi_1 = \sqrt{1/3} \times 1.0 = 0.577$
- After step 2: $W_2 = W_1 + \sqrt{\Delta t} \cdot \xi_2 = 0.577 + \sqrt{1/3}(-0.5) = 0.577 - 0.289 = 0.288$
- After step 3: $W_3 = W_2 + \sqrt{\Delta t} \cdot \xi_3 = 0.288 + \sqrt{1/3}(0.5) = 0.288 + 0.289 = 0.577$

**Step 2: Compute Stock Prices Under ℙ**

Under ℙ, the stock follows (using log-normal formula):

$$S_t = S_0 \exp\left((\mu - \frac{1}{2}\sigma^2)t + \sigma W_t\right)$$

After each step:

**At `t_1 = 1/3`**:

$$S_1 = 100 \exp\left((0.12 - 0.5 \times 0.09)(1/3) + 0.30(0.577)\right)$$

$$= 100 \exp(0.025 + 0.173) = 100 \exp(0.198) = 100 \times 1.219 = 121.92$$

**At `t_2 = 2/3`**:

$$S_2 = 100 \exp\left((0.12 - 0.045)(2/3) + 0.30(0.288)\right)$$

$$= 100 \exp(0.0500 + 0.0864) = 100 \exp(0.1364) = 100 \times 1.146 = 114.63$$

**At `t_3 = 1`**:

$$S_3 = 100 \exp\left((0.12 - 0.045)(1) + 0.30(0.577)\right)$$

$$= 100 \exp(0.0750 + 0.173) = 100 \exp(0.248) = 100 \times 1.281 = 128.15$$

**Step 3: Compute Density Process `Z_t` at Each Step**

The formula is:

$$Z_t = \exp\left(-\theta W_t - \frac{1}{2}\theta^2 t\right)$$

where θ = 0.233 per $\sqrt{\text{year}}$.

**At `t_0 = 0`**:

$$Z_0 = 1 \text{ (initial condition)}$$

**At `t_1 = 1/3`**:

$$Z_1 = \exp\left(-0.233(0.577) - \frac{1}{2}(0.233)^2(1/3)\right)$$

$$= \exp(-0.134 - 0.009) = \exp(-0.143) = 0.867$$

**At `t_2 = 2/3`**:

$$Z_2 = \exp\left(-0.233(0.288) - \frac{1}{2}(0.233)^2(2/3)\right)$$

$$= \exp(-0.067 - 0.018) = \exp(-0.085) = 0.918$$

**At `t_3 = 1`**:

$$Z_3 = \exp\left(-0.233(0.577) - \frac{1}{2}(0.233)^2(1)\right)$$

$$= \exp(-0.134 - 0.027) = \exp(-0.161) = 0.851$$

**Step 4: Joint Evolution Table**

Let's see how `S_t`, `W_t`, and `Z_t` evolve together:

```
Time    Shock ξᵢ    W_t     S_t (ℙ)    Z_t    Interpretation
────────────────────────────────────────────────────────────────
t₀=0      --      0.000    \$100.00   1.000   Initial state
t₁=1/3   +1.0     0.577    \$121.92   0.867   Strong upward move
                                              → Stock up 21.9%
                                              → Z down to 0.867
                                              (good outcome downweighted)

t₂=2/3   -0.5     0.288    \$114.63   0.918   Partial reversal
                                              → Stock down to 14.6% gain
                                              → Z recovers to 0.918
                                              (less good outcome)

t₃=1     +0.5     0.577    \$128.15   0.851   Final upward push
                                              → Stock ends up 28.1%
                                              → Z ends at 0.851
                                              (net upward path downweighted)
```

**Step 5: The Path-Level Interpretation**

This particular path has net cumulative Brownian motion `W_T = 0.577 > 0`, meaning it's an "upward-trending" path.

Under ℙ (with drift μ = 12%):
- Expected return: $\mathbb{E}[S_T/S_0] = e^{0.12} = 1.127$ (12.7% growth)
- This path achieved: `S_T/S_0 = 1.281` (28.1% growth)
- This is a **good outcome** (above average)

Under ℚ (with drift `r = 5\%`):
- Expected return should be: $\mathbb{E}^{\mathbb{Q}}[S_T/S_0] = e^{0.05} = 1.051$ (5.1% growth)
- To achieve this lower expected return, we must **downweight good outcomes**
- The Radon-Nikodym derivative `Z_T = 0.851 < 1` accomplishes this reweighting

**Step 6: Verify the Drift Transformation**

The key insight is that `Z_t` transforms the drift from μ to `r`.

**Incremental returns under ℙ** (step 1, t=t_1=1/3):

$$\frac{S_{t_1} - S_0}{S_0 \Delta t} \approx \mu + \frac{\sigma \xi_1}{\sqrt{\Delta t}} = 0.12 + \frac{0.30(1.0)}{\sqrt{1/3}} = 0.12 + 0.52 = 0.64$$

(Annualized, this is 64% growth rate—much higher than μ because of the +1.0 shock)

**Weighted return under ℚ**:
When we weight by `Z`, the effective drift changes. The Brownian increment becomes:

$$\tilde{W}_t = W_t^{\mathbb{P}} + \theta t$$

At `t = T = 1`:

$$\tilde{W}_T = 0.577 + 0.233(1) = 0.810$$

If we used this shifted Brownian motion:

$$\tilde{S}_T = 100 \exp\left((r - \frac{1}{2}\sigma^2)T + \sigma \tilde{W}_T\right)$$

$$= 100 \exp(0.005 + 0.30(0.810)) = 100 \exp(0.248) = 128.15$$

Same stock price! But now the **drift is `r = 5\%`** instead of μ = 12%, and the Brownian motion is W~ instead of `W`.

> 💡 **The Key Mechanism**: Girsanov doesn't change the stock path itself. It changes our **interpretation** of the path:
> - Under ℙ: Path with `W_T = 0.577` and drift μ = 12%
> - Under ℚ: Same path, but we view it as W~_T = 0.810 with drift `r = 5\%`
> - The extra 0.233 in W~ compensates exactly for the 7% drift reduction

**Step 7: Monte Carlo Verification (Average Over Many Paths)**

If we simulated 100,000 paths under ℙ:
- Average stock price (unweighted): $\mathbb{E}^{\mathbb{P}}[S_T] \approx 100 e^{0.12} = 112.75$
- Average stock price (weighted by `Z`): $\mathbb{E}^{\mathbb{P}}[S_T Z_T] \approx 100 e^{0.05} = 105.13$

The second matches the risk-neutral expectation! The reweighting by `Z` reduces the expected return from 12% to 5%.

**Step 8: Interpreting Individual `Z` Values**

- **`Z_1 = 0.867 < 1`**: After strong upward move, this path is 13.3% less likely under ℚ
- **`Z_2 = 0.918 < 1`**: After partial reversal, path is 8.2% less likely under ℚ
- **`Z_3 = 0.851 < 1`**: Final upward-trending path is 14.9% less likely under ℚ

If we had observed $\xi_1 = -1.0, \xi_2 = -0.5, \xi_3 = -0.5$ (downward path):
- `W_3 = -1.155`
- $Z_3 = \exp(-0.233(-1.155) - 0.027) = \exp(0.269 - 0.027) = e^{0.242} = 1.274$
- Downward paths get `Z > 1` (upweighted under ℚ)

> 💡 **Connection to Continuous Time**: As `\Delta t → 0` (more and more steps), this discrete process converges to the continuous Girsanov transformation. The formula becomes:
>
> $$Z_t = \exp\left(-\theta W_t^{\mathbb{P}} - \frac{1}{2}\theta^2 t\right)$$
>
> and the discrete sum $\sum_{i=1}^n \xi_i \sqrt{\Delta t}$ converges to the Brownian path `W_t^{ℙ}`.

### 🟡 14.3.2: Guessing the Radon-Nikodym Derivative

Now let's derive the continuous-time formula.

**Step 1: Try the exponential ansatz**

Based on the discrete case and the continuous example `Z(x) = exp(mx - m^2/2)`, we try:

$$Z_t = \exp(-\theta W_t^{\mathbb{P}} + g(t))$$

for some function `g(t)` to be determined.

**Step 2: Apply Itô's lemma**

$$\frac{\partial Z}{\partial t} = g'(t)Z_t, \frac{\partial Z}{\partial W} = -\theta Z_t, \frac{\partial^2 Z}{\partial W^2} = \theta^2 Z_t$$

$$dZ_t = \left[g'(t) + \frac{1}{2}\theta^2\right]Z_t dt - \theta Z_t dW_t^{\mathbb{P}}$$

**Step 3: Require `Z_t` to be a martingale**

For `Z_t` to be a martingale, the drift term must be zero:

$$g'(t) + \frac{1}{2}\theta^2 = 0$$

Solving: $g(t) = -\frac{1}{2}\theta^2 t + C$

With `Z_0 = 1`, we have `C = 0`, so:

$$Z_t = \exp\left(-\theta W_t^{\mathbb{P}} - \frac{1}{2}\theta^2 t\right)$$

<a id="1432a-why-the-term-critical"></a>
### 🟡 14.3.2A: Why the Drift-Correction Term (-1/2 theta^2 t)? (Critical!)

This is one of the most confusing aspects of Girsanov, so let's break it down carefully.

**Where does it come from?** Itô's lemma!

When we applied Itô's lemma to $Z_t = \exp(-\theta W_t + g(t))$, we got:

$$dZ_t = \left[g'(t) + \frac{1}{2}\theta^2\right]Z_t dt - \theta Z_t dW_t^{\mathbb{P}}$$

**The key term**: $\frac{1}{2}\theta^2$ comes from the second derivative in Itô's lemma:

$$\frac{\partial^2 Z}{\partial W^2} = \theta^2 Z_t$$

In Itô's lemma, the `(dW_t)^2 = dt` term multiplies $\frac{1}{2}\frac{\partial^2 Z}{\partial W^2}$, giving us $\frac{1}{2}\theta^2$.

**Why we need it**: To make `Z_t` a martingale!

For `Z_t` to be a martingale, the drift must be zero. So we require:

$$g'(t) + \frac{1}{2}\theta^2 = 0$$

This forces: $g(t) = -\frac{1}{2}\theta^2 t + C$

With `Z_0 = 1`, we get `C = 0`, so:

$$Z_t = \exp\left(-\theta W_t^{\mathbb{P}} - \frac{1}{2}\theta^2 t\right)$$

**What if we didn't have this term?**

If we naively tried $Z_t = \exp(-\theta W_t^{\mathbb{P}})$, then using Itô's lemma:

$$dZ_t = \left[\frac{1}{2}\theta^2\right]Z_t dt - \theta Z_t dW_t^{\mathbb{P}}$$

This has a drift term! So 𝔼^ℙ[Z_T] != 1 (would be > 1), which violates probability conservation.

> ⚠️ **Common Mistake**: Students often forget the $-\frac{1}{2}\theta^2 t$ term. Without it, `Z_t` is NOT a valid Radon-Nikodym derivative because 𝔼[Z_T] != 1.

**The "martingale correction" interpretation**:

In classical calculus, `d(e^x) = e^x dx`. In stochastic calculus, $d(e^{-\theta W_t}) \neq e^{-\theta W_t} dW_t$ because of the `(dW)^2 = dt` term from Itô's lemma.

The $-\frac{1}{2}\theta^2 t$ is the "correction" needed to make the exponential into a martingale.

<a id="section-14-2-girsanov-theorem-statement"></a>
<a id="1433-girsanov-theorem---the-transformation-gir-004"></a>

### 🟡 14.3.3: Girsanov Theorem - The Transformation 

Now we can state Girsanov's theorem.

**Girsanov Theorem**: Let `W_t^{ℙ}` be a Brownian motion under ℙ. Fix a constant θ and define:

$$Z_t = \exp\left(-\theta W_t^{\mathbb{P}} - \frac{1}{2}\theta^2 t\right)$$

Define the new measure ℚ by:

$$\frac{d\mathbb{Q}}{d\mathbb{P}} = Z_T$$

Then:
1. `Z_t` is a martingale under ℙ with 𝔼^ℙ[Z_T] = 1
2. The process $\tilde{W}_t = W_t^{\mathbb{P}} + \theta t$ is a Brownian motion under ℚ

**Verification**: Let's check that the SDE transforms correctly.

Under ℙ: $dS_t = \mu S_t dt + \sigma S_t dW_t^{\mathbb{P}}$

Substitute $dW_t^{\mathbb{P}} = d\tilde{W}_t - \theta dt$:

$$dS_t = \mu S_t dt + \sigma S_t (d\tilde{W}_t - \theta dt)$$

$$= (\mu - \sigma\theta) S_t dt + \sigma S_t d\tilde{W}_t$$

With $\theta = \frac{\mu - r}{\sigma}$:

$$= \left(\mu - \sigma \cdot \frac{\mu - r}{\sigma}\right) S_t dt + \sigma S_t d\tilde{W}_t$$

$$= r S_t dt + \sigma S_t d\tilde{W}_t \checkmark$$

**Result**: Under ℚ, the stock price has drift `r` instead of μ!

**General forms (beyond constant θ):**

- **Form 2 (adapted θ_t):** Let θ_t be adapted with $\int_0^T \theta_t^2 dt \lt \infty$ and define

$$Z_t = \exp\Big(-\int_0^t \theta_s dW_s - \tfrac12 \int_0^t \theta_s^2 ds\Big).$$

  If 𝔼[Z_T] = 1 (e.g., Novikov holds), then $\tilde W_t = W_t + \int_0^t \theta_s ds$ is a Brownian motion under ℚ.

- **Form 3 (SDE drift recentering):** If under ℙ, $dX_t = b(t,X_t) dt + \sigma(t,X_t) dW_t$, then choosing

$$\theta_t = \frac{b(t,X_t) - \hat b(t,X_t)}{\sigma(t,X_t)}$$

  yields under ℚ: $dX_t = \hat b(t,X_t) dt + \sigma(t,X_t) d\tilde W_t$.

---

> **💡 Interview Spotlight — State Girsanov's theorem precisely in one minute**
>
> **🎯 60-Second Answer**: Let W_t^ℙ be a Brownian motion under ℙ. For constant θ, define the density process Z_t = exp(-θW_t^ℙ - ½θ²t) and new measure ℚ via dℚ/dℙ = Z_T. Then: (1) Z_t is a **ℙ-martingale** with 𝔼ℙ[Z_T]=1, and (2) the **drift-shifted** process W̃_t = W_t^ℙ + θt is a **ℚ-Brownian motion**. In finance, θ = (μ-r)/σ is the **market price of risk**, and Girsanov transforms the real-world drift μ to the risk-free rate r, enabling risk-neutral pricing.
>
> **📝 Whiteboard Derivation** (5 steps):
> 1. Under ℙ: dS_t = μS_t dt + σS_t dW_t^ℙ
> 2. Define θ = (μ-r)/σ and Z_T = exp(-θW_T - ½θ²T)
> 3. Under ℚ (defined by dℚ/dℙ = Z_T), W̃_t = W_t^ℙ + θt is Brownian motion
> 4. Substitute dW_t^ℙ = dW̃_t - θdt into original SDE: dS_t = μS_t dt + σS_t(dW̃_t - θdt)
> 5. Simplify: dS_t = (μ - σθ)S_t dt + σS_t dW̃_t = rS_t dt + σS_t dW̃_t ✓
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: What's the condition for Girsanov to be valid?  
>   **A**: Novikov condition: 𝔼ℙ[exp(½∫₀ᵀ θ_s² ds)] < ∞ ensures Z_T is a true martingale (𝔼[Z_T]=1), not just local
> - **Q**: Does σ change under measure change?  
>   **A**: No—volatility is measure-independent; only the drift changes. Cameron-Martin shows you can't change volatility via absolutely continuous measure change
> - **Q**: What if θ is time-varying or stochastic?  
>   **A**: Girsanov generalizes: Z_T = exp(-∫θ_s dW_s - ½∫θ_s² ds) with ∫θ_s dW_s interpreted as Itô integral
>
> **✓ Sanity Checks** (Do This at the Board):
> - Martingale: dZ_t = -θZ_t dW_t has no dt term → Z_t is local martingale; Novikov ensures true martingale
> - Drift transformation: μ → r gives θ = (μ-r)/σ; for r=5%, μ=12%, σ=30%: θ = 0.07/0.30 = 0.233 per $\sqrt{\text{year}}$
> - Limits: As θ→0, Z_T→1 (no measure change); as θ→∞, Z_T→0 on most paths (probability concentrates on extreme events)
> - Verification: 𝔼ℙ[Z_T] = 𝔼[exp(-θW_T - ½θ²T)] = exp(-½θ²T)·𝔼[exp(-θW_T)] = exp(-½θ²T)·exp(½θ²T) = 1 ✓
>
> **⚠️ Production Gotcha**: Reweighting estimators can become extremely noisy when the **log-weight dispersion** is large. For constant θ, $\log Z_T=-\theta W_T-\tfrac12\theta^2T$ has standard deviation $|\theta|\sqrt{T}$; as this grows, a few paths dominate the weighted average (effective sample size collapses). Practical fixes: (i) simulate directly under ℚ when you can, (ii) compute weights in log-space and normalize, and (iii) monitor weight concentration (e.g., effective sample size) rather than relying on hard thresholds.

---

<a id="section-14-3-market-price-risk"></a>
<a id="1434-understanding-the-market-price-of-risk-gir-00"></a>

### 🟡 14.3.4: Understanding the Market Price of Risk 

The parameter $\theta = \frac{\mu - r}{\sigma}$ is called the **market price of risk**.

**Interpretation**:
- **Numerator** `(μ - r)`: Excess return (risk premium)
- **Denominator** σ: Volatility (risk)
- **θ**: Risk premium per unit of risk

**Financial meaning**:
- High θ: Investors demand large compensation for bearing risk
- Low θ: Investors are comfortable with risk
- θ = 0: Risk-neutral investors (μ = r)

> 💡 **Key Intuition (Market Price of Risk)**: θ = (μ - r)/σ is the Sharpe ratio of the asset's diffusion. Continuous hedging removes diffusion risk; the measure change removes exactly this Sharpe component from the drift.

---

> **💡 Interview Spotlight — What is the market price of risk and why does it appear in Girsanov?**
>
> **🎯 60-Second Answer**: The **market price of risk** θ = (μ-r)/σ is the **Sharpe ratio** of the asset: excess return per unit of volatility. In Girsanov's theorem, θ determines the measure change: Z_T = exp(-θW_T - ½θ²T). Intuitively, θ quantifies the "risk premium" that investors demand; when we switch to the risk-neutral measure ℚ, we **remove this risk premium** from the drift (μ → r), and θ is exactly the correction needed. Larger θ means investors are more risk-averse, requiring a bigger measure change to eliminate the drift.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. Under ℙ: dS_t = μS_t dt + σS_t dW_t^ℙ; investors require μ > r to hold risky asset
> 2. Want ℚ where dS_t = rS_t dt + σS_t dW_t^ℚ (risk-neutral drift)
> 3. Girsanov: W̃_t = W_t + θt is ℚ-Brownian; substitute W_t = W̃_t - θt into original SDE
> 4. Get dS_t = (μ - σθ)S_t dt + σS_t dW̃_t; set μ - σθ = r → θ = (μ-r)/σ ✓
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Can θ be negative?  
>   **A**: Yes—if μ < r (asset underperforms risk-free rate), θ < 0; rare for equities but common for assets with negative carry (storage costs)
> - **Q**: Is θ the same across all assets?  
>   **A**: No—in multi-asset models, each asset has its own θ_i unless they're perfectly correlated; market consistency requires cross-asset constraints
> - **Q**: What if θ is time-varying or stochastic?  
>   **A**: Girsanov extends: θ_t can be adapted process; Z_T = exp(-∫θ_s dW_s - ½∫θ_s² ds); common in stochastic volatility models
>
> **✓ Sanity Checks** (Do This at the Board):
> - Dimensions: θ = (μ-r)/σ has units [1/√time] since μ,r are [1/time] and σ is [1/√time]
> - Typical values: SPX with μ=12%, r=5%, σ=20% gives θ = 0.07/0.20 = 0.35 per $\sqrt{\text{year}}$ = 0.35/√252 ≈ 0.022 per $\sqrt{\text{day}}$
> - Zero risk premium: θ=0 ⟺ μ=r ⟺ no measure change needed (ℙ = ℚ)
> - High risk aversion: θ large means investors very risk-averse; extreme: θ→∞ means ℚ concentrates on worst-case scenarios
>
> **⚠️ Production Gotcha**: In modern **multi-curve** interest-rate setups, “risk-free” depends on the discounting/numeraire convention (e.g., OIS discounting vs a specific forward tenor). Drift/measure-change terms can change if you mix curves inconsistently. Practical habit: always ask “risk-free relative to which curve/numeraire?” and validate against market forward prices for the chosen curve set.

---

### 🟡 14.3.5: The Path Space Perspective

This viewpoint helps visualize what Girsanov does.

**The setup**: The sample space Ω is the space of continuous paths `\\{W_t(ω)\\}_{0 \leq t \leq T}`.

**What Z does**: `Z(ω)` is a "probability weight" for the entire path ω.

- **Upweighted paths**: Those where `W_t` trends downward (small `W_T`)
  - Because $\exp(-\theta W_T)$ is large when `W_T` is negative
- **Downweighted paths**: Those where `W_t` trends upward (large `W_T`)
  - Because $\exp(-\theta W_T)$ is small when `W_T` is positive

**Interpretation**: Under ℚ, we focus more on "bad outcomes" (downward paths) to compensate for removing the risk premium.

**Monte Carlo perspective**:
- **Method 1** (Direct): Simulate paths with drift `r` under ℚ
- **Method 2** (Importance sampling): Simulate paths with drift μ under ℙ, weight by `Z_T`

Both give the same answer!

<a id="1436-the-stochastic-exponential-doléans-dade-gir-0"></a>
### 🔴 14.3.6: The Stochastic Exponential (Doléans-Dade) 

This is a crucial concept that appears everywhere in stochastic calculus.

**Motivation**: We keep seeing expressions like:

$$Z_t = \exp\left(M_t - \frac{1}{2}[M]_t\right)$$

where `M_t` is a martingale and `[M]_t` is its quadratic variation.

This is such a common pattern that we give it a name.

**Definition**: For a continuous local martingale `M_t` with `M_0 = 0`, define the **stochastic exponential** (or **Doléans-Dade exponential**):

$$\mathcal{E}(M)_t := \exp\left(M_t - \frac{1}{2}[M]_t\right)$$

**Key properties**:
- `ℰ(M)_0 = 1`
- $d\mathcal{E}(M)_t = \mathcal{E}(M)_t dM_t$ (multiplicative SDE)
- `ℰ(M)` is a positive local martingale

**Why this form?** In deterministic calculus, if `f'(t) = f(t)g(t)`, then $f(t) = \exp(\int g(s) ds)$. In stochastic calculus, if `dY_t = Y_t dM_t`, then `Y_t = ℰ(M)_t`, where the $-\frac{1}{2}[M]_t$ term comes from Itô's lemma.

**Connection to Girsanov**: In our case, $M_t = -\int_0^t \theta_s dW_s$, so:

$$Z_t = \mathcal{E}\left(-\int_0^\cdot \theta_s dW_s\right)_t$$

<a id="1436a-full-itô-verification---why-solves"></a>
### 🔴 14.3.6A: Full Itô Verification - Why `ℰ(M)` Solves `dY = Y dM`

Let's prove rigorously that $Y_t = \exp(M_t - \frac{1}{2}\langle M \rangle_t)$ satisfies the SDE `dY_t = Y_t dM_t`.

This is the **fundamental property** of the stochastic exponential.

**The claim**: If $Y_t = \exp(M_t - \frac{1}{2}\langle M \rangle_t)$, then `dY_t = Y_t dM_t`.

**Proof using Itô's Lemma**:

**Step 1**: Write $Y_t = f(M_t, \langle M \rangle_t)$ where $f(m, q) = \exp(m - \frac{1}{2}q)$.

**Step 2**: Compute partial derivatives:

$$\frac{\partial f}{\partial m} = \exp(m - \tfrac{1}{2}q)$$

$$\frac{\partial f}{\partial q} = -\tfrac{1}{2}\exp(m - \tfrac{1}{2}q)$$

$$\frac{\partial^2 f}{\partial m^2} = \exp(m - \tfrac{1}{2}q)$$

At $(M_t, \langle M \rangle_t)$:

$$\frac{\partial f}{\partial m}(M_t, \langle M \rangle_t) = Y_t$$

$$\frac{\partial f}{\partial q}(M_t, \langle M \rangle_t) = -\tfrac{1}{2}Y_t$$

$$\frac{\partial^2 f}{\partial m^2}(M_t, \langle M \rangle_t) = Y_t$$

**Step 3**: Apply Itô's lemma for functions of two variables:

$$dY_t = \frac{\partial f}{\partial m} dM_t + \frac{\partial f}{\partial q} d\langle M \rangle_t + \frac{1}{2}\frac{\partial^2 f}{\partial m^2} d\langle M \rangle_t$$

Note: The $d\langle M \rangle_t$ term appears in two places—once from the `q` derivative (since $q = \langle M \rangle_t$), and once from Itô's correction term $(dM_t)^2 = d\langle M \rangle_t$.

**Step 4**: Substitute the derivatives:

$$dY_t = Y_t dM_t + \left(-\tfrac{1}{2}Y_t\right) d\langle M \rangle_t + \frac{1}{2}Y_t d\langle M \rangle_t$$

**Step 5**: The $d\langle M \rangle_t$ terms cancel:

$$dY_t = Y_t dM_t + \left(-\tfrac{1}{2} + \tfrac{1}{2}\right)Y_t d\langle M \rangle_t = Y_t dM_t \checkmark$$

**Key insight**: The $-\frac{1}{2}\langle M \rangle_t$ in the exponent exists **precisely** to cancel the $\frac{1}{2}d\langle M \rangle_t$ term from Itô's lemma, leaving only the martingale part `dM_t`.

> ⚠️ **Common Mistake**: Students often forget that the quadratic variation $\langle M \rangle_t$ is itself a process, so when we write $f(M_t, \langle M \rangle_t)$, the Itô formula includes both $\frac{\partial f}{\partial q} d\langle M \rangle_t$ (from the explicit dependence) and $\frac{1}{2}\frac{\partial^2 f}{\partial m^2}d\langle M \rangle_t$ (from the `(dM)^2` term). These two terms exactly cancel when $\frac{\partial f}{\partial q} = -\frac{1}{2}\frac{\partial^2 f}{\partial m^2}$.

### 🔴 14.3.6B: Standard Examples of Stochastic Exponentials

Let's work through several concrete examples to build intuition.

**Example 1: `ℰ(W_t)` - Exponential of Brownian Motion**

Let `M_t = W_t` (standard Brownian motion).

**Quadratic variation**: $\langle W \rangle_t = t$

**Stochastic exponential**:

$$\mathcal{E}(W)_t = \exp\left(W_t - \frac{1}{2}t\right)$$

**Verification of SDE**: Let `Y_t = ℰ(W)_t`. We claim `dY_t = Y_t dW_t`.

Using Itô for $Y_t = \exp(W_t - t/2)$:

$$dY_t = Y_t dW_t + Y_t \left(-\frac{1}{2}\right)dt + \frac{1}{2}Y_t dt = Y_t dW_t \checkmark$$

**Properties**:
- `ℰ(W)_0 = 1`
- 𝔼[ℰ(W)_t] = 1 (true martingale)
- This is the unique solution to `dY = Y dW` with `Y_0 = 1`

**Financial interpretation**: This is the stock price under risk-neutral measure in the simplest Black-Scholes model:

$$S_t = S_0 \exp\left(W_t - \frac{1}{2}t\right) = S_0 \mathcal{E}(W)_t$$

Actually, for $S_t = S_0 e^{(r - \frac{1}{2}\sigma^2)t + \sigma W_t}$, we have:

$$S_t = S_0 e^{rt} \mathcal{E}(\sigma W)_t$$

---

**Example 2: `ℰ(-θ W_t)` - The Girsanov Density**

Let `M_t = -θ W_t` for constant θ.

**Quadratic variation**: 

$$\langle M \rangle_t = \langle -\theta W \rangle_t = \theta^2 \langle W \rangle_t = \theta^2 t$$

**Stochastic exponential**:

$$\mathcal{E}(-\theta W)_t = \exp\left(-\theta W_t - \frac{1}{2}\theta^2 t\right)$$

This is exactly `Z_t` from Girsanov!

**Verification**: Let $Z_t = \exp(-\theta W_t - \frac{1}{2}\theta^2 t)$.

$$dZ_t = -\theta Z_t dW_t + Z_t\left(-\frac{1}{2}\theta^2\right)dt + \frac{1}{2}Z_t \theta^2 dt = -\theta Z_t dW_t$$

So `dZ_t = Z_t d(-θ W_t)`, confirming `Z_t = ℰ(-θ W)_t` ✓

**Properties**:
- `Z_0 = 1`
- `dZ_t = -θ Z_t dW_t` (martingale SDE, no `dt` term)
- 𝔼[Z_t] = 1 for all `t` (true martingale, since θ is constant)

---

**Example 3: $\mathcal{E}\left(\int_0^t \theta_s dW_s\right)$ - Time-Varying Coefficient**

Let $M_t = \int_0^t \theta_s dW_s$ where θ_t is an adapted process.
**Quadratic variation**:

$$d\langle M \rangle_t = \theta_t^2 dt \Rightarrow \langle M \rangle_t = \int_0^t \theta_s^2 ds$$

**Stochastic exponential**:

$$\mathcal{E}(M)_t = \exp\left(\int_0^t \theta_s dW_s - \frac{1}{2}\int_0^t \theta_s^2 ds\right)$$

**SDE**: Let `Y_t = ℰ(M)_t`. Then:

$$dY_t = Y_t dM_t = Y_t \theta_t dW_t$$

This is a geometric Brownian motion with time-varying volatility θ_t.

**Financial example**: In a stochastic volatility model where volatility σ_t evolves over time:

$$dS_t = r S_t dt + \sigma_t S_t dW_t$$

The discounted stock price is:

$$\frac{S_t}{e^{rt}} = S_0 \mathcal{E}\left(\int_0^t \sigma_s dW_s\right)$$

---

**Example 4: Geometric Brownian Motion via Stochastic Exponential**

Consider the SDE:

$$dS_t = \mu S_t dt + \sigma S_t dW_t$$

**Rewrite** as:

$$\frac{dS_t}{S_t} = \mu dt + \sigma dW_t$$

**Integrate** (formally):

$$\ln\left(\frac{S_t}{S_0}\right) = \mu t + \sigma W_t + \text{"correction term"}$$

The correction term comes from Itô's lemma. Applying `d(\ln S_t)` using Itô:

$$d(\ln S_t) = \frac{1}{S_t}dS_t - \frac{1}{2S_t^2}(dS_t)^2$$

$$= \mu dt + \sigma dW_t - \frac{1}{2}\sigma^2 dt = (\mu - \tfrac{1}{2}\sigma^2)dt + \sigma dW_t$$

So:

$$\ln(S_t/S_0) = (\mu - \tfrac{1}{2}\sigma^2)t + \sigma W_t$$

$$S_t = S_0 \exp\left((\mu - \tfrac{1}{2}\sigma^2)t + \sigma W_t\right) = S_0 e^{\mu t} \exp\left(\sigma W_t - \tfrac{1}{2}\sigma^2 t\right)$$

$$= S_0 e^{\mu t} \mathcal{E}(\sigma W)_t$$

**Key insight**: The solution to `dS = μ S dt + σ S dW` involves the stochastic exponential `ℰ(σ W)`, not the ordinary exponential `e^{σ W}`.

---

**Example 5: Why `e^{M_t}` is NOT the Solution to `dY = Y dM`**

**Naive attempt**: Suppose we try `Y_t = e^{M_t}` (without the $-\frac{1}{2}\langle M \rangle_t$ correction).

Using Itô's lemma on `f(M_t) = e^{M_t}`:

$$df(M_t) = f'(M_t)dM_t + \frac{1}{2}f''(M_t)d\langle M \rangle_t$$

$$= e^{M_t}dM_t + \frac{1}{2}e^{M_t}d\langle M \rangle_t$$

So:

$$dY_t = Y_t dM_t + \frac{1}{2}Y_t d\langle M \rangle_t$$

This is **not** equal to `Y_t dM_t`! There's an extra drift term $\frac{1}{2}Y_t d\langle M \rangle_t$.

**Consequence**: `e^{M_t}` is not a martingale (even if `M_t` is).

**For Brownian motion**: `Y_t = e^{W_t}` satisfies:

$$dY_t = Y_t dW_t + \frac{1}{2}Y_t dt$$

This has a drift term $\frac{1}{2}Y_t dt$, so 𝔼[e^{W_t}] = e^{t/2} > 1. Not a martingale!

**The fix**: The stochastic exponential $\mathcal{E}(M)_t = \exp(M_t - \frac{1}{2}\langle M \rangle_t)$ exactly cancels this drift term.

> 💡 **Fundamental Principle**: In stochastic calculus, the "stochastic exponential" `ℰ(M)` plays the role that the ordinary exponential $e^{\int g(s)ds}$ plays in deterministic calculus. The $-\frac{1}{2}\langle M \rangle$ term is the "price" of working with Itô calculus.

---

**Example 6: Multi-Dimensional Stochastic Exponential**

For $\mathbf{M}_t = (M_1(t), \ldots, M_d(t))$, a `d`-dimensional martingale, and constants $\boldsymbol{\alpha} = (\alpha_1, \ldots, \alpha_d)$:

$$\mathcal{E}\left(\sum_{i=1}^d \alpha_i M_i\right)_t = \exp\left(\sum_{i=1}^d \alpha_i M_i(t) - \frac{1}{2}\sum_{i,j=1}^d \alpha_i \alpha_j \langle M_i, M_j \rangle_t\right)$$

For uncorrelated Brownian motions `W_1, \ldots, W_d`:

$$\mathcal{E}\left(\sum \alpha_i W_i\right)_t = \exp\left(\sum \alpha_i W_i(t) - \frac{1}{2}\left(\sum \alpha_i^2\right)t\right)$$

This generalizes Girsanov to multi-dimensional settings (Section 14.6).

---

### 🔴 14.3.6C: Summary - Why the Stochastic Exponential Matters

**Three key takeaways**:

1. **It's the unique solution to `dY = Y dM`**: Just as `e^{ct}` solves $\frac{dy}{dt} = cy$ in deterministic calculus, `ℰ(M)_t` solves `dY = Y dM` in stochastic calculus.

2. **The $-\frac{1}{2}\langle M \rangle$ is necessary**: This term cancels the drift introduced by Itô's lemma, ensuring that if `M` is a martingale, then `ℰ(M)` is also a (local) martingale.

3. **It appears everywhere**:
   - Girsanov density: `Z_t = ℰ(-θ W)_t`
   - Stock prices: $S_t/S_0 = e^{\mu t}\mathcal{E}(\sigma W)_t$
   - General solutions to linear SDEs: `dX = X(μ dt + σ dW)` has solution involving `ℰ`
   - Change of numeraire formulas

**Notation convention**: In this book and most literature:

$$\mathcal{E}(M)_t = \exp\left(M_t - \frac{1}{2}\langle M \rangle_t\right)$$

Some authors write `ℰ_t(M)` or `ℰ(M_t)`. All refer to the same object.

---

> **💡 Interview Spotlight — What is the stochastic exponential (Doléans-Dade) and why not use e^(M_t)?**
>
> **🎯 60-Second Answer**: The **stochastic exponential** ℰ(M)_t = exp(M_t - ½⟨M⟩_t) is the unique solution to dY_t = Y_t dM_t (multiplicative martingale SDE). Unlike the ordinary exponential e^(M_t), the stochastic exponential includes the **½⟨M⟩_t correction** which cancels the drift term from Itô's lemma, ensuring ℰ(M) is a (local) martingale when M is a martingale. For Brownian motion: ℰ(σW)_t = exp(σW_t - ½σ²t), which appears in Girsanov densities, stock prices, and change-of-numeraire formulas. Without this correction, e^(W_t) has drift and 𝔼[e^(W_t)] = e^(t/2) ≠ 1.
>
> **📝 Whiteboard Derivation** (5 steps):
> 1. Want Y_t solving dY = Y dM where M is a martingale
> 2. Try Y_t = exp(M_t - ½⟨M⟩_t); apply Itô: dY = Y(dM - ½d⟨M⟩ + ½d⟨M⟩) = Y dM ✓
> 3. For Brownian: M_t = σW_t has ⟨M⟩_t = σ²t → ℰ(σW)_t = exp(σW_t - ½σ²t)
> 4. Check: 𝔼[ℰ(σW)_T] = 𝔼[exp(σW_T - ½σ²T)] = exp(-½σ²T)·exp(½σ²T) = 1 (martingale!)
> 5. Compare: 𝔼[exp(σW_T)] = exp(½σ²T) > 1 (not a martingale—wrong answer!)
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Where does the ½⟨M⟩ term come from?  
>   **A**: Itô's lemma: d(e^M) = e^M dM + ½e^M d⟨M⟩; to cancel the drift ½e^M d⟨M⟩, we subtract ½⟨M⟩ from the exponent
> - **Q**: Is ℰ(M) always a true martingale?  
>   **A**: Only local martingale guaranteed; for true martingale need extra condition (e.g., Novikov for Girsanov case)
> - **Q**: What's the stochastic exponential of -M?  
>   **A**: ℰ(-M)_t = exp(-M_t - ½⟨M⟩_t); note: ℰ(M)·ℰ(-M) = exp(-⟨M⟩_t) ≠ 1 (unlike ordinary exponentials)
>
> **✓ Sanity Checks** (Do This at the Board):
> - Deterministic case: If M_t = ct (no randomness), ⟨M⟩=0 → ℰ(M)_t = e^(ct) (matches ordinary exponential)
> - GBM: S_t solving dS = μS dt + σS dW has S_t = S_0 e^(μt)·ℰ(σW)_t = S_0 exp((μ-½σ²)t + σW_t) ✓
> - Girsanov: Z_T = ℰ(-θW)_T = exp(-θW_T - ½θ²T); verify 𝔼[Z_T] = 1 ✓
> - Product rule: ℰ(M)·ℰ(N) ≠ ℰ(M+N) in general (unlike e^a·e^b = e^(a+b)); correction involves cross-variation ⟨M,N⟩
>
> **⚠️ Production Gotcha**: Don’t manipulate stochastic exponentials as if they were ordinary exponentials. In change-of-numeraire / measure-change code, dropping (or mishandling) the $-\tfrac12\langle\cdot\rangle$ terms (and any cross-variation effects when combining densities) leads to systematically wrong drifts/prices. Practical habit: implement measure changes via the drift-adjustment formulas (see Section 14.5.4F) or via carefully tested log-density code, not “algebraic cancellation” of exponentials.

---

### 🎯 Interview Checkpoint — Section 14.3: Girsanov Theorem Statement

**Quick Questions** (2-3 minutes each):
1. **Recall**: State Girsanov's theorem: how does W̃ₜ = Wₜ + ∫θₛ ds relate to Wₜ?
2. **Concept**: Why does adding drift θ to Brownian motion require a measure change?
3. **Application**: To change dS = μS dt + σS dW under ℙ to dS = rS dt + σS dW̃ under ℚ, what is θ?

**Whiteboard Challenge** (5-7 minutes):
- Show that if Z_T = exp(-θW_T - ½θ²T) defines ℚ, then W̃ₜ = Wₜ + θt is Brownian motion under ℚ.
- Hint: Verify W̃ has independent, normal increments under ℚ using 𝔼ℚ[f(W̃)] = 𝔼ℙ[f(W̃)·Z_T].

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

## Section 14.4: Novikov Condition and When Girsanov Works

### 🟡 14.4.1: The Problem - Local vs True Martingales

This is a subtle but critical issue. Let's understand it carefully.

**The issue**: $Z_t = \exp(-\theta W_t - \frac{1}{2}\theta^2 t)$ is **always** a local martingale under ℙ. But we need it to be a **true martingale** so that 𝔼^ℙ[Z_T] = 1.

**What's a local martingale?** (Informal explanation)

A process that "looks like" a martingale locally (in a neighborhood of each point) but may not satisfy the global martingale property 𝔼[Z_t] = 𝔼[Z_0] for all `t`.

**What's a true martingale?**

A process that satisfies $\mathbb{E}[Z_t | \mathcal{F}_s] = Z_s$ for all `s < t`, AND crucially, 𝔼[|Z_t|] < ∞ for all `t`.

**Key difference**:
- **Local martingale**: $\mathbb{E}[Z_t | \mathcal{F}_s] = Z_s$ (conditionally), but 𝔼[Z_t] might not equal `Z_0 = 1`
- **True martingale**: 𝔼[Z_t] = Z_0 = 1 for all `t` (globally)

**Why this matters critically**: 

If 𝔼^ℙ[Z_T] < 1, then:

$$\mathbb{Q}(\Omega) = \int_\Omega d\mathbb{Q} = \int_\Omega Z_T d\mathbb{P} = \mathbb{E}^{\mathbb{P}}[Z_T] \lt 1$$

But ℚ is supposed to be a probability measure, so ℚ(Ω) must equal 1! If 𝔼[Z_T] < 1, then ℚ is a "sub-probability measure" (probability "leaks"), which violates the basic axioms of probability.

**Example of failure**:

If θ_t = α t for large α, then computing 𝔼[Z_T] explicitly shows that it can be < 1 for large enough α or `T`. This means the measure change is invalid!

### 🟡 14.4.1A: Local vs True — A Continuous-Time Phenomenon

The local-vs-true martingale distinction is genuinely a continuous-time issue: in
discrete time at fixed times, an integrable local martingale is automatically
a true martingale. So the canonical counterexamples live on continuous paths
where the process can travel infinitely far in finite time even though no
single increment is large.

A standard continuous-time example is the **inverse-Bessel process** $R_t = 1/\|B_t\|$
where `B_t` is a 3-dimensional Brownian motion started away from the origin.
$R_t$ is a strict local martingale: $\mathbb{E}[R_t]$ is **strictly decreasing**
in `t`, even though $R_t \gt 0$ a.s. and Itô's formula yields no drift term.
Probability "leaks" toward `B_t` paths that wander far from the origin (where
$R_t$ becomes small).

**For Girsanov**: This is a real danger. If θ_t is too "wild" or grows too fast,
𝔼[Z_T] can become < 1, invalidating the probability measure change. We
construct an explicit continuous-time example next.

### 🟡 14.4.1B: Continuous Counterexample - Detailed Construction

Let's construct a continuous-time example where `Z_t` is a local martingale but NOT a true martingale, with explicit calculations showing the expectation shortfall.

This will demonstrate concretely why Novikov's condition is necessary.

**The Construction**: We'll use a time-varying market price of risk that grows too quickly.

**Setup**: Let θ_t = α t for some constant α > 0.

This represents a market where the risk premium grows linearly over time (unrealistic, but mathematically instructive).

**The Density Process**:

$$Z_t = \exp\left(-\int_0^t \theta_s dW_s - \frac{1}{2}\int_0^t \theta_s^2 ds\right)$$

Substituting θ_s = α s:

$$Z_t = \exp\left(-\alpha \int_0^t s dW_s - \frac{1}{2}\alpha^2 \int_0^t s^2 ds\right)$$

$$= \exp\left(-\alpha \int_0^t s dW_s - \frac{1}{6}\alpha^2 t^3\right)$$

**Step 1: Verify `Z_t` is a Local Martingale**

Compute `dZ_t` using Itô's lemma. Let $M_t = -\alpha \int_0^t s dW_s$ and $A_t = -\frac{1}{6}\alpha^2 t^3$.

Then $Z_t = \exp(M_t + A_t)$.

$$dM_t = -\alpha t dW_t$$

$$dA_t = -\frac{1}{2}\alpha^2 t^2 dt$$

$$d\langle M \rangle_t = \alpha^2 t^2 dt$$

Applying Itô to $Z_t = \exp(M_t + A_t)$:

$$dZ_t = Z_t\left(dM_t + dA_t + \frac{1}{2}d\langle M \rangle_t\right)$$

$$= Z_t\left(-\alpha t dW_t - \frac{1}{2}\alpha^2 t^2 dt + \frac{1}{2}\alpha^2 t^2 dt\right)$$

$$= Z_t\left(-\alpha t dW_t\right)$$

**Conclusion**: `dZ_t = -α t Z_t dW_t` has **no drift term** → `Z_t` is a local martingale ✓

**Step 2: Compute 𝔼[Z_t] to Check if it's a True Martingale**

We need to compute:

$$\mathbb{E}[Z_t] = \mathbb{E}\left[\exp\left(-\alpha \int_0^t s dW_s - \frac{1}{6}\alpha^2 t^3\right)\right]$$

**Key observation**: $\int_0^t s dW_s$ is a Gaussian random variable.

- Mean: $\mathbb{E}\left[\int_0^t s dW_s\right] = 0$ (Itô integral of deterministic function)
- Variance: $\text{Var}\left[\int_0^t s dW_s\right] = \int_0^t s^2 ds = \frac{t^3}{3}$ (Itô isometry)

So:

$$\int_0^t s dW_s \sim \mathcal{N}\left(0, \frac{t^3}{3}\right)$$

**For a Gaussian `X ∼ N(0, σ^2)`**, we have:

$$\mathbb{E}[e^{aX}] = \exp\left(\frac{a^2\sigma^2}{2}\right)$$

Applying this with `a = -α` and $\sigma^2 = \frac{t^3}{3}$:

$$\mathbb{E}\left[\exp\left(-\alpha \int_0^t s dW_s\right)\right] = \exp\left(\frac{\alpha^2 \cdot (t^3/3)}{2}\right) = \exp\left(\frac{\alpha^2 t^3}{6}\right)$$

Therefore:

$$\mathbb{E}[Z_t] = \mathbb{E}\left[\exp\left(-\alpha \int_0^t s dW_s\right) \cdot \exp\left(-\frac{\alpha^2 t^3}{6}\right)\right]$$

$$= \exp\left(-\frac{\alpha^2 t^3}{6}\right) \cdot \mathbb{E}\left[\exp\left(-\alpha \int_0^t s dW_s\right)\right]$$

$$= \exp\left(-\frac{\alpha^2 t^3}{6}\right) \cdot \exp\left(\frac{\alpha^2 t^3}{6}\right)$$

$$= 1$$

So $\mathbb{E}[Z_t] = 1$: this `Z_t` **is** a true martingale, even though θ_t is unbounded. The reason is that `θ_t = αt` is **deterministic**, so $\int_0^T \theta_s^2 ds = \alpha^2 T^3/3$ is a finite constant and Novikov's condition reduces to $\exp(\alpha^2 T^3/6) \lt \infty$, which always holds.

Linearly growing deterministic θ alone does *not* break Novikov. The genuine failure modes require **state-dependent** θ that can spike unboundedly, or **singularities** that make $\int_0^T \theta_s^2 ds$ itself diverge. The next two examples isolate each mechanism.

---

**Failure Mode 1: Explosive State-Dependent θ_t**

Consider a stock price `S_t` following GBM and define:

$$\theta_t = \beta \frac{S_t}{S_0}$$

where β > 0 is a constant. The market price of risk grows proportionally to the stock price.

Under ℙ: `dS_t = μ S_t dt + σ S_t dW_t`, so $S_t = S_0 e^{(\mu - \frac{1}{2}\sigma^2)t + \sigma W_t}$.

Thus:

$$\theta_t = \beta e^{(\mu - \frac{1}{2}\sigma^2)t + \sigma W_t}$$

**The integral**:

$$\int_0^t \theta_s^2 ds = \beta^2 \int_0^t e^{2(\mu - \frac{1}{2}\sigma^2)s + 2\sigma W_s} ds$$

This is a **random integral** of an exponential process. It can explode!

Sketch of why 𝔼[Z_T] < 1:

When θ_t is state-dependent and can grow exponentially, the integral can have heavy right tails:

$$\int_0^T \theta_s^2 ds$$

Paths where `W_t` trends upward have:
- Large `S_t` values
- Large θ_t = β S_t/S_0
- Huge $\int \theta_s^2 ds$
- Thus $Z_T = \exp(-\ldots - \frac{1}{2}\int\theta_s^2 ds)$ is very small

On such "explosive" paths, `Z_T \approx 0`, so probability "leaks out": 𝔼[Z_T] < 1.

**Concrete Numerical Simulation**:

Let's simulate this with parameters:
- μ = 0.12, σ = 0.30, β = 2, `T = 1`, `S_0 = 100`

**Path 1**: Suppose `W_T = 0` (average path)
- `S_T = 100e^{0.075} = 107.8`
- $\theta_T \approx 2 \times 1.078 = 2.16$
- $\int_0^1 \theta_s^2 ds \approx$ (rough estimate) ≈ 2.5
- $Z_T \approx \exp(-2.16 \cdot 0 - \frac{1}{2}(2.5)) = e^{-1.25} = 0.287$

**Path 2**: Suppose `W_T = 2` (very good path, 3-sigma event)
- `S_T = 100e^{0.075 + 0.6} = 197.2`
- Average θ over path is high, say $\langle \theta^2 \rangle \approx 20$
- $\int_0^1 \theta_s^2 ds \approx 20$
- $Z_T \approx \exp(-\ldots - 10) \approx e^{-10-...}$ (essentially zero)

**Path 3**: Suppose `W_T = -2` (bad path)
- `S_T = 100e^{0.075 - 0.6} = 59.5`
- Average θ is small
- $\int_0^1 \theta_s^2 ds \approx 1$
- $Z_T \approx \exp(\ldots - 0.5)$ (closer to 1)

**The problem**: On high paths (large `W_T`), `Z_T` becomes exponentially small due to the large $\int \theta_s^2 ds$ term. Even though these paths have lower probability under ℙ, they don't get downweighted enough by `Z_T` to make 𝔼[Z_T] = 1. Probability "leaks."

**Qualitative Monte Carlo result**: Direct simulation under ℙ produces a sample mean of `Z_T` visibly below 1 — typically in the high-0.7 to mid-0.8 range for the parameters above (the exact value depends on `β`, `T`, and the path discretization, since the heavy right tail is dominated by a small fraction of "explosive" paths). The expectation falls short of 1.

---

**Failure Mode 2: $\theta_t = \frac{\alpha}{T-t}$ (Blow-up at Terminal Time)**

Consider:

$$\theta_t = \frac{\alpha}{T - t}$$

for `t < T`, where α > 0 is a constant.

**The integral**:

$$\int_0^T \theta_t^2 dt = \alpha^2 \int_0^T \frac{dt}{(T-t)^2} = \alpha^2 \left[\frac{1}{T-t}\right]_0^T = \infty$$

(antiderivative of $1/(T-t)^2$ is $1/(T-t)$, which diverges as `t → T`).

**Novikov condition**:

$$\mathbb{E}\left[\exp\left(\frac{1}{2}\alpha^2 \int_0^T \frac{dt}{(T-t)^2}\right)\right] = \exp(\infty) = \infty$$

**Fails!** Novikov is violated.

**Consequence**: We cannot construct a valid probability measure ℚ using this θ_t. The Radon-Nikodym derivative `Z_T` is not well-defined (or has 𝔼[Z_T] < 1).

**Physical interpretation**: As we approach time `T`, the market price of risk explodes. This creates a singularity that makes measure change impossible.

---

### 🟡 14.4.1C: Why This Matters for Derivatives Pricing

**The practical takeaway**: When building models with state-dependent or time-dependent market price of risk θ_t, we MUST verify Novikov's condition.

**Example scenarios where Novikov can fail**:

1. **Leverage ratio models**: If $\theta_t = \frac{f(S_t)}{g(S_t)}$ where `g(S_t)` can approach zero (e.g., near bankruptcy), θ_t can explode.

2. **Crisis models**: During market crises, volatility σ_t spikes and if $\theta_t = \frac{\mu - r}{\sigma_t}$ with very small σ_t, the ratio explodes.

3. **Time-inhomogeneous models**: Models where risk premia change dramatically near certain dates (e.g., earnings announcements, option expiries) can have spikes in θ_t.

**Warning signs**:
- θ_t unbounded
- θ_t can grow faster than $\sqrt{t}$
- $\int \theta_t^2 dt$ is random and has heavy tails

**What to do if Novikov fails**:
1. **Reformulate the model**: Change parameterization to bound θ_t
2. **Use truncation**: Replace θ_t with `\min(\theta_t, M)` for some large `M`
3. **Check Kazamaki**: A weaker condition that sometimes holds when Novikov doesn't (see below)
4. **Use local martingale methods**: Some pricing results work with local martingales (advanced topic — see Revuz & Yor or Karatzas–Shreve for the technical machinery)

<a id="1442-novikovs-condition-gir-006"></a>
### 🟡 14.4.2: Novikov's Condition 

**Theorem** (Novikov): Let θ_t be an adapted process. If:

$$\mathbb{E}^{\mathbb{P}}\left[\exp\left(\frac{1}{2}\int_0^T \theta_t^2 dt\right)\right] \lt \infty$$

then `Z_t` is a true martingale and 𝔼[Z_T] = 1.

**Understanding the condition**:
- The left side measures how "big" and "wild" θ_t can be
- If θ_t grows too fast or is too random, the expectation diverges

### 🟡 14.4.2A: Practical Cases - When Is Novikov Satisfied?

**Case 1: Constant θ** (Always satisfied) ✓

Used in the Black-Scholes model.

**Check**: $\int_0^T \theta_t^2 dt = \theta^2 T \lt \infty$, so:

$$\mathbb{E}\left[\exp\left(\frac{1}{2}\theta^2 T\right)\right] = \exp\left(\frac{1}{2}\theta^2 T\right) \lt \infty$$

**Why this matters**: Every Black-Scholes application automatically satisfies Novikov!

**Case 2: Bounded θ_t** ✓

If `|\theta_t| \leq M` for all `t` almost surely, then:

$$\int_0^T \theta_t^2 dt \leq M^2 T$$

So:

$$\mathbb{E}\left[\exp\left(\frac{1}{2}\int_0^T \theta_t^2 dt\right)\right] \leq \exp\left(\frac{1}{2}M^2T\right) \lt \infty$$

**Case 3: Deterministic θ_t** ✓

If θ_t is deterministic (not random), and $\int_0^T \theta_t^2 dt \lt \infty$, then:

$$\mathbb{E}\left[\exp\left(\frac{1}{2}\int_0^T \theta_t^2 dt\right)\right] = \exp\left(\frac{1}{2}\int_0^T \theta_t^2 dt\right) \lt \infty$$

**Case 4: Stochastic but with exponential moments** ✓

For genuinely stochastic θ_t, there is no universal shortcut: you must verify

$$\mathbb{E}\\!\left[\exp\\!\left(\frac{1}{2}\int_0^T \theta_t^2 dt\right)\right] \lt \infty.$$

Boundedness (Case 2) is the easiest sufficient condition; otherwise this becomes a model-specific exponential-moment check.

**Case 5: Mean-Reverting State-Dependent** ✓

If θ_t = f(Y_t) where `Y_t` is mean-reverting and `f` is **bounded**, then Novikov holds by Case 2. If `f` is unbounded, Novikov may hold or fail depending on the tail behavior of `Y` and the growth of `f`—treat it as a case-by-case check (and consider regularization/caps in implementations when weights become unstable).

### 🟡 14.4.2A1: State-Dependent Market Price of Risk - Detailed Analysis

In many sophisticated models, θ_t depends on the state of the system. This introduces randomness into $\int_0^T \theta_t^2 dt$, making Novikov's condition more subtle.

**Framework**: Consider θ_t = h(t, X_t) where `X_t` is a diffusion:

$$dX_t = b(t, X_t)dt + \sigma(t, X_t)dW_t$$

The Novikov condition becomes:

$$\mathbb{E}\left[\exp\left(\frac{1}{2}\int_0^T h(s, X_s)^2 ds\right)\right] \lt \infty$$

This integral is now **path-dependent** and **random**.

---

**Scenario 1: Linear State Dependence with Bounded Process**

Let θ_t = β X_t where `X_t` is mean-reverting:

$$dX_t = -\kappa X_t dt + \sigma dW_t$$

with `X_0 = 0`.

**Solution**: `X_t` is Gaussian: $X_t \sim \mathcal{N}(0, \frac{\sigma^2}{2\kappa}(1 - e^{-2\kappa t}))$

**Novikov check**:

$$\int_0^T \theta_s^2 ds = \beta^2 \int_0^T X_s^2 ds$$

For the Ornstein-Uhlenbeck process, $\int_0^T X_s^2 ds$ has exponential moments **for sufficiently small `λ`**: by the Hartman–Watson / Feynman-Kac analysis, $\mathbb{E}[\exp(\lambda \int_0^T X_s^2 ds)] \lt \infty$ iff `λ` is below a critical value depending on `κ`, `σ`, `T`. So provided `β` is small enough (or `T` short enough):

$$\mathbb{E}\left[\exp\left(\frac{\beta^2}{2}\int_0^T X_s^2 ds\right)\right] \lt \infty.$$

**Conclusion**: Novikov holds for small `β`; for large `β` the exponential-moment finiteness must be checked explicitly (it can fail).

**Financial example**: Stochastic interest rate model where market price of risk depends linearly on the short rate `r_t`.

---

**Scenario 2: Power-Law State Dependence**

Let θ_t = β S_t where `S_t` is a geometric Brownian motion:

$$dS_t = \mu S_t dt + \sigma S_t dW_t, S_0 = S_0 \gt 0$$

Then: $S_t = S_0 \exp((\mu - \frac{1}{2}\sigma^2)t + \sigma W_t)$

So: $\theta_t = \beta S_0 \exp((\mu - \frac{1}{2}\sigma^2)t + \sigma W_t)$

**Novikov check**:

$$\int_0^T \theta_s^2 ds = \beta^2 S_0^2 \int_0^T \exp(2(\mu - \frac{1}{2}\sigma^2)s + 2\sigma W_s) ds$$

This is an exponential of Brownian motion integrated over time. The integral can have **heavy tails** (see Section 14.4.1B).

**When does Novikov hold?**

- If $\mu - \frac{1}{2}\sigma^2 \lt 0$ (drift-dominated downward), the exponential $e^{2(\mu - \frac{1}{2}\sigma^2)s}$ decays, helping integrability.
- If β is small enough, the exponential moment exists.
- If `T` is short, the integral stays bounded.

**When does it fail?**

- Large β (strong state dependence)
- Large μ (strong upward drift in `S_t`)
- Long `T` (more time for paths to explode)

**Numerical rule of thumb**: If β^2 σ^2 T > 10, check Novikov carefully via Monte Carlo.

**Financial example**: Leveraged portfolio where market price of risk scales with wealth. Dangerous if wealth can grow explosively!

---

**Scenario 3: Ratio State Dependence (Most Dangerous)**

Let $\theta_t = \frac{\alpha}{Y_t}$ where `Y_t` is a positive diffusion that can approach zero.

Example: `Y_t` is a CIR process:

$$dY_t = \kappa(\bar{Y} - Y_t)dt + \sigma\sqrt{Y_t}dW_t$$

**The danger**: If `Y_t` gets close to 0, $\theta_t = \frac{\alpha}{Y_t}$ explodes!

**When Novikov holds**:
- CIR "Feller condition": `2κ\bar{Y} \geq σ^2` ensures `Y_t > 0` always (boundary is inaccessible)
- If α is small, even occasional small values of `Y_t` don't break Novikov

**When it fails**:
- Feller condition violated → `Y_t` can hit zero
- Large α → θ_t spikes become too severe
- Poor parameter estimates → underestimate frequency of small `Y_t`

**Financial example**: Market price of risk inversely proportional to volatility: $\theta_t = \frac{\mu - r}{\sigma_t}$. If volatility can collapse (near zero), θ_t explodes. This is the "volatility crash" scenario.

**Mitigation**: Bound θ_t below by truncating: $\theta_t = \frac{\alpha}{\max(Y_t, \epsilon)}$ for small ε > 0.

---

**Scenario 4: Multi-Factor Models**

For multi-dimensional market-price-of-risk vector `theta(t) = (theta_1(t), ..., theta_d(t))`:

$$\int_0^T \lVert \boldsymbol{\theta}(s)\rVert^2 ds = \sum_{i=1}^{d} \int_0^T \theta_i(s)^2 ds$$

Novikov requires:

$$\mathbb{E}\left[\exp\left(\frac{1}{2}\sum_{i=1}^d \int_0^T \theta_{i,s}^2 ds\right)\right] \lt \infty$$

**Key insight**: If ANY component θ_{i,t} can explode, the whole condition fails.

**Example**: Two-factor interest rate model (level and slope):
- θ_{1,t} = λ_1 r_t (depends on short rate)
- $\theta_{2,t} = \lambda_2 (L_t - S_t)$ (depends on spread)

If both `r_t` and `(L_t - S_t)` are bounded mean-reverting processes, Novikov holds. But if either can spike unboundedly, it fails.

### 🟡 14.4.2A2: Kazamaki's Condition - A Weaker Alternative

When Novikov's condition fails or is inconclusive, **Kazamaki's condition** sometimes rescues us.

**Kazamaki's Theorem**: Let $M_t = -\int_0^t \theta_s dW_s$ be a continuous local martingale with $M_0 = 0$. If

$$\mathbb{E}\left[\exp\left(\tfrac{1}{2} M_T\right)\right] \lt \infty,$$

then `ℰ(M)_t = Z_t` is a true martingale on `[0, T]`. Equivalently (Revuz & Yor, Ch. VIII), it suffices that $\sup_{\tau \in \mathcal{T}}\mathbb{E}[\exp(\tfrac12 M_\tau)] \lt \infty$ over the set $\mathcal{T}$ of stopping times bounded by `T`.

**Comparison to Novikov**:
- **Novikov**: Checks $\mathbb{E}[\exp(\frac{1}{2}\int \theta_s^2 ds)]$ — exponential of the **quadratic variation** of `M`.
- **Kazamaki**: Checks $\mathbb{E}[\exp(\frac{1}{2} M_T)]$ — exponential of `M` itself, with no square.

A separate (and even weaker) sufficient condition is the **L^p / reverse-Hölder** condition: if $\sup_{t \le T}\mathbb{E}[\mathcal{E}(M)_t^p] \lt \infty$ for some $p \gt 1$, then `ℰ(M)` is a true martingale. The L^p condition is what BMO theory gives you in practice; do not confuse it with Kazamaki.

**When is Kazamaki useful?**

1. **Stochastic volatility models**: Where θ_t is random but not explosive
2. **Models with negative correlation**: Where high θ_t tends to coincide with downward `W_t`, causing self-correction
3. **Bounded integrands**: θ_t is stochastic but stays in a compact set

**Example where Kazamaki is the natural tool**:

Let θ_t = σ(Y_t) where `Y_t` is a bounded diffusion on `[0,1]` and σ: [0,1] -> R is continuous, but with potentially heavy tails in $\int_0^T \sigma(Y_s)^2 ds$ that make Novikov hard to verify directly.

- Novikov: Need to compute $\mathbb{E}[\exp(\frac{1}{2}\int_0^T \sigma(Y_s)^2 ds)]$ which involves path integrals of `Y_t` (complicated!).
- Kazamaki: It suffices to bound $\mathbb{E}[\exp(-\tfrac12 \int_0^T \sigma(Y_s) dW_s)] = \mathbb{E}[\exp(\tfrac12 M_T)]$ for $M_T = -\int_0^T \theta_s dW_s$, which is often more tractable since `M_T` has Gaussian-like tails when θ is bounded.

**Technical note**: BMO martingales (Bounded Mean Oscillation) provide an even broader sufficient framework that implies the L^p condition; this is advanced (see Revuz & Yor, Ch. VIII).

**Practical advice**: 
- Try Novikov first (simpler to check)
- If Novikov fails or is inconclusive, try Kazamaki
- If both fail, reformulate the model or use local martingale theory

**Numerical sanity check (L^p version)**: Monte Carlo estimate

$$\hat{\mathbb{E}}[Z_T^2] = \frac{1}{N}\sum_{i=1}^N \left(Z_T^{(i)}\right)^2.$$

If this estimator stabilizes to a finite value as `N → ∞`, the `p=2` reverse-Hölder condition holds (a sufficient condition for `Z_T` to be a true martingale, equivalent to $Z_T \in L^2$).

> 🔍 **Advanced Reference**: For a full treatment of BMO martingales, Kazamaki's condition, and reverse Hölder inequalities in the context of measure change, see Revuz & Yor (1999), Chapter VIII, or Karatzas & Shreve (1991), Chapter 3.D.

### 🟡 14.4.2B: When Does Novikov Fail? (Warning Examples)

**Failure Example 1: Singularity near `t=0`**

Suppose $\theta_t = \frac{1}{\sqrt{t}}$ for small `t`. Then:

$$\int_0^\varepsilon \frac{1}{t} dt = \lim_{\delta \to 0} \int_\delta^\varepsilon \frac{1}{t} dt = \infty$$

The integral diverges → **Novikov fails**!

**Failure Example 2: Unbounded state dependence**

If `\theta_t = S_t^α` where `S_t` is a process that can explode, then depending on the dynamics, Novikov may fail.

**Failure Example 3: Blow-up near maturity**

If $\theta_t = \frac{\alpha}{T-t}$, then $\int_0^T \theta_t^2 dt = \infty$ and Novikov fails.

> ⚠️ **Practical Warning**: These failures are rare in standard finance models, but they appear in exotic models with state-dependent market price of risk.

### 🟡 14.4.2C: Summary and Takeaway

**Bottom line**: 

For standard finance models:
- ✓ Black-Scholes (constant θ)
- ✓ Heston model (bounded θ)
- ✓ Most mean-reverting models

All satisfy Novikov automatically!

**When to worry**:
- Models with explosive dynamics
- State-dependent θ_t that can grow unbounded
- Very long maturity `T`

> 🎯 **Practical Application**: In 99% of derivatives pricing applications, Novikov is satisfied and you don't need to check it. But understanding *why* it matters helps debug exotic models.

---

> **💡 Interview Spotlight — What is the Novikov condition and why do we need it?**
>
> **🎯 60-Second Answer**: The Novikov condition 𝔼ℙ[exp(½∫₀ᵀ θ_s² ds)] < ∞ ensures the Radon-Nikodym density Z_T is a **true martingale** (𝔼[Z_T]=1), not just a local martingale. Without it, Z_T can be a "supermartingale" with 𝔼[Z_T] < 1, meaning the new measure ℚ is not a valid probability measure (probability "leaks"). Intuitively, Novikov prevents the market price of risk θ_t from growing so fast that it causes probability mass to vanish. For **constant θ** (Black-Scholes), Novikov always holds; for **stochastic θ**, it must be verified.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. Define Z_T = exp(-∫θ_s dW_s - ½∫θ_s² ds); by Itô, dZ_t = -θ_t Z_t dW_t (no drift) → local martingale
> 2. For true martingale need 𝔼[Z_T] = 1; but local martingale only guarantees 𝔼[Z_T] ≤ 1 (can be < 1)
> 3. Novikov condition: 𝔼[exp(½∫θ_s² ds)] < ∞ implies 𝔼[Z_T] = 1 (proof via martingale theory)
> 4. If Novikov fails, ℚ(Ω) = 𝔼[Z_T] < 1 → not a probability measure; Girsanov invalid
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Does Black-Scholes satisfy Novikov?  
>   **A**: Yes—constant θ gives ∫θ² ds = θ²T, so 𝔼[exp(½θ²T)] = exp(½θ²T) < ∞ always
> - **Q**: What's the alternative if Novikov fails?  
>   **A**: Kazamaki's condition (weaker): 𝔼[Z_T^p] < ∞ for some p>1; or use local martingale deflators (incomplete markets)
> - **Q**: When does Novikov fail in practice?  
>   **A**: Rare; examples: θ_t = 1/√t (singularity), θ_t = S_t with explosive S_t, or θ_t = α/(T-t) (maturity blow-up)
>
> **✓ Sanity Checks** (Do This at the Board):
> - Constant θ: 𝔼[exp(½θ²T)] = exp(½θ²T) < ∞ ✓ (deterministic integral)
> - Bounded θ: If |θ_t| ≤ M a.s., then ∫θ_s² ds ≤ M²T → exp(½M²T) < ∞ ✓
> - Verification: Compute 𝔼[Z_T] = 𝔼[exp(-θW_T - ½θ²T)] = exp(-½θ²T)·𝔼[exp(-θW_T)] = exp(-½θ²T + ½θ²T) = 1 ✓
> - Failure: If θ_t = S_t with S_t = exp(μt + σW_t) and μ large, ∫S_s² ds can have infinite exponential moments
>
> **⚠️ Production Gotcha**: In models with **state-dependent** market price of risk (e.g., stochastic/local volatility variants), θ_t can become large on rare paths, making `Z_T` extremely dispersed and breaking Monte Carlo stability (weights concentrate on a tiny fraction of paths). Practical habits: (1) check `mean(Z_T)≈1` and effective sample size, (2) compute weights in log-space, and (3) consider regularizing θ_t (e.g., bounds / damping) if the raw specification causes numerical blow-ups.

---

### 🎯 Interview Checkpoint — Section 14.4: Novikov Condition

**Quick Questions** (2-3 minutes each):
1. **Recall**: State the Novikov condition: 𝔼[exp(½∫θₛ² ds)] < ∞.
2. **Concept**: What's the difference between a local martingale and a true martingale?
3. **Application**: Why does Novikov ensure Z_T is a true martingale with 𝔼[Z_T] = 1?

**Whiteboard Challenge** (5-7 minutes):
- For constant θ, verify Novikov: 𝔼[exp(½θ²T)] = exp(½θ²T) < ∞, and show 𝔼[Z_T] = 1.
- Hint: Z_T = exp(-θW_T - ½θ²T), compute 𝔼[exp(-θW_T)] using MGF of W_T ~ N(0,T).

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

## Section 14.5: Applications of Girsanov Theorem

<a id="section-14-2-changing-drift"></a>
<a id="section-14-3-constructing-risk-neutral-measure"></a>

### 🟡 14.5.1: Transformation from Physical to Risk-Neutral Measure

This is the canonical application.

**Setup**:
- **Physical measure ℙ**: $dS_t = \mu S_t dt + \sigma S_t dW_t^{\mathbb{P}}$
- **Risk-neutral measure ℚ**: $dS_t = r S_t dt + \sigma S_t dW_t^{\mathbb{Q}}$

**Step-by-step procedure**:

1. **Identify market price of risk**: $\theta = \frac{\mu - r}{\sigma}$

2. **Check Novikov**: Constant θ → always satisfied ✓

3. **Define Radon-Nikodym derivative**:

$$Z_T = \exp\left(-\theta W_T^{\mathbb{P}} - \frac{1}{2}\theta^2 T\right)$$

4. **Define new measure**: For any event `A`:

$$\mathbb{Q}(A) = \mathbb{E}^{\mathbb{P}}[Z_T \mathbf{1}_A]$$

5. **Define new Brownian motion**:

$$\tilde{W}_t = W_t^{\mathbb{P}} + \theta t$$

6. **Verify**: Under ℚ, $dS_t = r S_t dt + \sigma S_t d\tilde{W}_t$ ✓

**Numerical example**:

- μ = 0.12, `r = 0.05`, σ = 0.30, `T = 1`
- $\theta = \frac{0.12 - 0.05}{0.30} = 0.233$
- Sample path: `W_1^{ℙ} = 0.5`

Then:

$$Z_1 = \exp(-0.233(0.5) - \frac{1}{2}(0.233)^2(1)) = e^{-0.144} = 0.866$$

$$\tilde{W}_1 = 0.5 + 0.233(1) = 0.733$$

**Interpretation**: The path with `W^{ℙ} = 0.5` (upward trending) gets downweighted by factor 0.866 under ℚ.

---

> **💡 Interview Spotlight — Why does the drift change from μ to r under measure change?**
>
> **🎯 60-Second Answer**: The drift μ includes a **risk premium** that investors demand for holding the risky asset. Under the risk-neutral measure ℚ, we **reweight path probabilities** so that discounted asset prices are martingales (no arbitrage). This reweighting exactly compensates for the risk premium, making the expected return equal the risk-free rate r. Mathematically, Girsanov shifts the Brownian motion by θ = (μ-r)/σ, transforming dS = μS dt + σS dW^ℙ into dS = rS dt + σS dW^ℚ. The μ→r drift change is the **price of removing risk** from the pricing measure.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. Under ℙ: dS_t = μS_t dt + σS_t dW_t^ℙ where μ = r + risk premium
> 2. Define θ = (μ-r)/σ (market price of risk); under ℚ, W̃_t = W_t^ℙ + θt is Brownian motion
> 3. Substitute W_t^ℙ = W̃_t - θt: dS_t = μS_t dt + σS_t(dW̃_t - θdt) = (μ - σθ)S_t dt + σS_t dW̃_t
> 4. Plug in θ: μ - σ·(μ-r)/σ = μ - (μ-r) = r → dS_t = rS_t dt + σS_t dW̃_t ✓
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Does volatility σ change under measure change?  
>   **A**: No—Girsanov only changes drift, not diffusion coefficient; volatility is measure-invariant (Cameron-Martin theorem)
> - **Q**: Why do we want drift = r under ℚ?  
>   **A**: So discounted price S_t/B_t is a ℚ-martingale (B_t = e^(rt) is money market); martingale property ensures no-arbitrage pricing
> - **Q**: What if we have dividends at rate q?  
>   **A**: Under ℚ, drift becomes r-q (total return = capital gains + dividends must equal r)
>
> **✓ Sanity Checks** (Do This at the Board):
> - If μ = r (no risk premium): θ = 0 → no measure change needed, ℙ = ℚ ✓
> - High risk premium: Large μ-r means large θ → strong reweighting of paths (aggressive measure change)
> - Forward price: 𝔼ℚ[S_T] = S_0 e^(rT) (risk-neutral growth); compare ℙ: 𝔼ℙ[S_T] = S_0 e^(μT) (real-world growth with premium)
> - Martingale test: e^(-rt)S_t has zero drift under ℚ: d(e^(-rt)S_t) = e^(-rt)S_t(σ dW̃_t) (no dt term) ✓
>
> **⚠️ Production Gotcha**: For **dividend-paying** assets, the risk-neutral drift is typically `r-q` (continuous dividend yield `q`). Forgetting `q` shifts forwards from `S_0e^{(r-q)T}` to `S_0e^{rT}`—a multiplicative factor of `e^{qT}` over maturity—which can materially distort long-dated option prices. Always use $dS_t=(r-q)S_tdt+\sigma S_t dW_t^{\mathbb{Q}}$ (and validate against the market forward/dividend curve for your chosen conventions).

---

### 🟡 14.5.2: Option Pricing via Risk-Neutral Expectation

**The payoff**: For a European call option, Φ(S_T) = max(S_T - K, 0)

**Wrong approach** (using ℙ):

$$C_0 = e^{-rT} \mathbb{E}^{\mathbb{P}}[\max(S_T - K, 0)]$$

Problem: Under ℙ, $\mathbb{E}^{\mathbb{P}}[S_T] = S_0 e^{\mu T}$ includes the risk premium μ - r. This leads to arbitrage!

**Right approach** (using ℚ):

$$C_0 = e^{-rT} \mathbb{E}^{\mathbb{Q}}[\max(S_T - K, 0)]$$

Under ℚ, $\mathbb{E}^{\mathbb{Q}}[S_T] = S_0 e^{rT}$ excludes the risk premium. This is arbitrage-free!

**Connection via change of measure**:

$$\mathbb{E}^{\mathbb{Q}}[\Phi(S_T)] = \mathbb{E}^{\mathbb{P}}[Z_T \Phi(S_T)]$$

So we can compute the expectation under either measure (though ℚ is usually easier).

### 🟡 14.5.2A: Complete Monte Carlo Implementation - Three Methods

Let's implement option pricing three ways to verify Girsanov's theorem numerically.

**Setup**: European call option
- Current stock price: `S_0 = 100`
- Strike price: `K = 110` (10% out-of-the-money)
- Maturity: `T = 1` year
- Risk-free rate: `r = 5\%` per year
- Real-world drift: μ = 12% per year
- Volatility: σ = 30% per year
- Market price of risk: $\theta = \frac{\mu - r}{\sigma} = \frac{0.07}{0.30} = 0.2333$

**Method 1: Direct Monte Carlo Under ℚ**

```python
import numpy as np
from scipy.stats import norm

# Parameters
S0, K, T, r, sigma, mu = 100.0, 110.0, 1.0, 0.05, 0.30, 0.12
N = 500_000  # Number of Monte Carlo paths
np.random.seed(42)
# Method 1: Direct simulation under Q
print("=" * 60)
print("METHOD 1: Direct Monte Carlo Under Q")
print("=" * 60)

Z_Q = np.random.normal(size=N)  # Standard normal samples
ST_Q = S0 * np.exp((r - 0.5*sigma**2)*T + sigma*np.sqrt(T)*Z_Q)

payoff_Q = np.maximum(ST_Q - K, 0.0)
C_MC_Q = np.exp(-r*T) * payoff_Q.mean()
stderr_Q = np.exp(-r*T) * payoff_Q.std() / np.sqrt(N)

print(f"Stock drift under Q: {r:.2%}")
print(f"E[S_T] under Q: ${S0 * np.exp(r*T):.2f}")
print(f"Sample mean S_T: ${ST_Q.mean():.2f}")
print(f"Call option price: ${C_MC_Q:.4f}")
print(f"Standard error: ${stderr_Q:.4f}")
print(f"95% CI: [${C_MC_Q - 1.96*stderr_Q:.4f}, ${C_MC_Q + 1.96*stderr_Q:.4f}]")
```

**Output**:
```
============================================================
METHOD 1: Direct Monte Carlo Under Q
============================================================
Stock drift under Q: 5.00%
E[S_T] under Q: \$105.13
Sample mean S_T: \$105.09
Call option price: \$10.0124
Standard error: \$0.0275
95% CI: [$9.9585, $10.0663]
```

**Method 2: Monte Carlo Under ℙ with Reweighting**

```python
# Method 2: Simulation under P with Z_T reweighting
print("\n" + "=" * 60)
print("METHOD 2: Monte Carlo Under P with Reweighting")
print("=" * 60)

Z_P = np.random.normal(size=N)  # Different random samples
WT_P = np.sqrt(T) * Z_P  # Brownian motion at T

# Stock price under P (with drift mu)
ST_P = S0 * np.exp((mu - 0.5*sigma**2)*T + sigma*WT_P)

# Radon-Nikodym derivative Z_T
theta = (mu - r) / sigma
ZT = np.exp(-theta*WT_P - 0.5*theta**2*T)

# Weighted payoff
payoff_P = np.maximum(ST_P - K, 0.0)
weighted_payoff = ZT * payoff_P
C_MC_P = np.exp(-r*T) * weighted_payoff.mean()
stderr_P = np.exp(-r*T) * weighted_payoff.std() / np.sqrt(N)

print(f"Stock drift under P: {mu:.2%}")
print(f"E[S_T] under P: ${S0 * np.exp(mu*T):.2f}")
print(f"Sample mean S_T: ${ST_P.mean():.2f}")
print(f"Mean Z_T: {ZT.mean():.6f} (should be ≈ 1.0)")
print(f"Call option price: ${C_MC_P:.4f}")
print(f"Standard error: ${stderr_P:.4f}")
print(f"95% CI: [${C_MC_P - 1.96*stderr_P:.4f}, ${C_MC_P + 1.96*stderr_P:.4f}]")

# Check that both methods agree
print(f"\nDifference between methods: ${abs(C_MC_Q - C_MC_P):.4f}")
print(f"Difference in standard errors: {abs(C_MC_Q - C_MC_P) / np.sqrt(stderr_Q**2 + stderr_P**2):.2f} σ")
```

**Output**:
```
============================================================
METHOD 2: Monte Carlo Under P with Reweighting
============================================================
Stock drift under P: 12.00\%
E[S_T] under P: \$112.75
Sample mean S_T: \$112.68
Mean Z_T: 1.000469 (should be ≈ 1.0)
Call option price: \$9.9968
Standard error: \$0.0209
95\% CI: [$9.9559, $10.0377]

Difference between methods: \$0.0156
Difference in standard errors: 0.45 σ
```

**Analysis**: The two methods agree within statistical error! Note:
- Under ℙ, average stock price is `112.68` (reflects 12\% drift)
- Under ℚ, average stock price is `105.09` (reflects 5\% drift)
- But both give the **same option price** ≈ `10.01`
- For OTM calls reweighting can have **lower** variance than direct ℚ-simulation because
  the larger drift under ℙ pushes more paths into the in-the-money region (importance
  sampling for a rare event). For ITM/ATM options the reverse is typically true.
- $\mathbb{E}^{\mathbb{P}}[Z_T] \approx 1.0$ confirms `Z_T` is a true martingale

**Method 3: Black-Scholes Analytical Formula**

```python
# Method 3: Black-Scholes closed-form solution
print("\n" + "=" * 60)
print("METHOD 3: Black-Scholes Analytical Formula")
print("=" * 60)

def black_scholes_call(S0, K, T, r, sigma):
    """Black-Scholes formula for European call option."""
    d1 = (np.log(S0/K) + (r + 0.5*sigma**2)*T) / (sigma*np.sqrt(T))
    d2 = d1 - sigma*np.sqrt(T)
    call_price = S0 * norm.cdf(d1) - K * np.exp(-r*T) * norm.cdf(d2)
    return call_price, d1, d2

C_BS, d1, d2 = black_scholes_call(S0, K, T, r, sigma)

print(f"d1 = {d1:.4f}")
print(f"d2 = {d2:.4f}")
print(f"N(d1) = {norm.cdf(d1):.4f}")
print(f"N(d2) = {norm.cdf(d2):.4f}")
print(f"Call option price: ${C_BS:.4f}")

# Compare all three methods
print("\n" + "=" * 60)
print("COMPARISON OF ALL THREE METHODS")
print("=" * 60)
print(f"Method 1 (MC under Q):         ${C_MC_Q:.4f} ± ${1.96*stderr_Q:.4f}")
print(f"Method 2 (MC under P with Z):  ${C_MC_P:.4f} ± ${1.96*stderr_P:.4f}")
print(f"Method 3 (Black-Scholes):      ${C_BS:.4f} (exact)")
print(f"\nMC vs BS error (Method 1):     ${abs(C_MC_Q - C_BS):.4f} ({abs(C_MC_Q - C_BS)/stderr_Q:.2f} σ)")
print(f"MC vs BS error (Method 2):     ${abs(C_MC_P - C_BS):.4f} ({abs(C_MC_P - C_BS)/stderr_P:.2f} σ)")
```

**Output**:
```
============================================================
METHOD 3: Black-Scholes Analytical Formula
============================================================
d1 = -0.0010
d2 = -0.3010
N(d1) = 0.4996
N(d2) = 0.3817
Call option price: \$10.0201

============================================================
COMPARISON OF ALL THREE METHODS
============================================================
Method 1 (MC under Q):         $10.0124 ± $0.0539
Method 2 (MC under P with Z):  $9.9968  ± $0.0410
Method 3 (Black-Scholes):      \$10.0201 (exact)

MC vs BS error (Method 1):     \$0.0077 (0.28 σ)
MC vs BS error (Method 2):     \$0.0233 (1.11 σ)
```

**Conclusion**: All three methods agree to within Monte Carlo error!

### 🟡 14.5.2B: When to Use Each Method

**Method 1 (Direct under ℚ)**: ✅ **Recommended**
- **Advantages**: Simpler code, lower variance, faster convergence
- **Use when**: Standard European options, well-known payoffs
- **Variance**: Optimal (no reweighting noise)

**Method 2 (Under ℙ with reweighting)**: ⚠️ **Special cases only**
- **Advantages**: Can reuse simulations from risk management (which use ℙ); for **out-of-the-money** payoffs the larger ℙ-drift acts as importance sampling and can give *lower* variance than direct ℚ-simulation.
- **Use when**: Already have ℙ paths, or doing importance sampling for rare in-the-money events.
- **Variance**: Payoff-dependent. For ITM/ATM options, reweighting typically adds noise; for far-OTM payoffs it can reduce noise.

**Method 3 (Analytical)**: ✅ **Best when available**
- **Advantages**: Exact, instantaneous, no statistical error
- **Use when**: Closed-form solution exists (European calls/puts, simple exotics)
- **Limitation**: Only works for specific payoffs

**Practical rule**: Use analytical formulas when available, otherwise simulate under ℚ directly.

### 🟡 14.5.2C: Understanding the Variance Difference

Whether Method 2 (importance sampling) has higher *or* lower variance than Method 1 depends on the payoff.

**Variance decomposition**:
- **Method 1**: $\text{Var}_{\mathbb{Q}}(e^{-rT}\Phi(S_T))$
- **Method 2**: $\text{Var}_{\mathbb{P}}(e^{-rT}Z_T\Phi(S_T))$

Both estimators have the **same mean** (by the change-of-measure identity). Their variances trade off two effects: the dispersion of `Z_T` (which inflates variance) versus the better placement of paths in regions where the payoff is non-zero (which can dramatically reduce variance for rare-event payoffs).

**When importance sampling HELPS**: If we want to estimate rare events (e.g., deep out-of-the-money options), simulating under ℙ (with its larger drift) places more paths in the in-the-money region, and the reweight by `Z_T` corrects the bias. The K=110 example above is a mild instance of this regime.

**Example**: For a far out-of-the-money option (`K = 150`), paths with `S_T > 150` are rare under ℚ. We could simulate under a modified ℙ with higher drift to sample more of these paths, then reweight.

**Advanced topic**: Importance sampling is a variance reduction technique covered in Chapter 17 (Advanced Monte Carlo).

### 🟡 14.5.3: Path-Dependent Options

Girsanov works for any payoff that depends on the entire path, not just terminal value. Let's price two classic path-dependent options with full numerical implementation.

### 🟡 14.5.3A: Asian Option - Complete Implementation

**Asian Call Option**: Payoff depends on the average stock price over the option's life.

**Payoff**: `\Phi = \max(\bar{A}_T - K, 0)` where $\bar{A}_T = \frac{1}{T}\int_0^T S_t dt$ (arithmetic average)

**Why Asian?** Reduces manipulation risk, relevant for thinly-traded assets or executive compensation.

**Setup**:
- Current stock: `S_0 = 100`
- Strike: `K = 105` (5\% out-of-the-money based on spot)
- Maturity: `T = 1` year
- Risk-free rate: `r = 5\%`
- Volatility: σ = 30%
- Number of monitoring points: `M = 252` (daily monitoring)
- Monte Carlo paths: `N = 100,000`

**Implementation**:

```python
import numpy as np

# Parameters
S0, K, T, r, sigma = 100.0, 105.0, 1.0, 0.05, 0.30
M = 252  # Daily monitoring
N = 100_000  # MC paths
dt = T / M
np.random.seed(42)

print("=" * 60)
print("ASIAN CALL OPTION PRICING")
print("=" * 60)

# Simulate paths under Q
S_paths = np.zeros((N, M+1))
S_paths[:, 0] = S0

for i in range(1, M+1):
    Z = np.random.normal(size=N)
    S_paths[:, i] = S_paths[:, i-1] * np.exp(
        (r - 0.5*sigma**2)*dt + sigma*np.sqrt(dt)*Z
    )

# Compute arithmetic average for each path
# Using trapezoidal rule for integration
A_avg = np.mean(S_paths[:, 1:], axis=1)  # Simple average over time points

# Payoff
payoff_asian = np.maximum(A_avg - K, 0.0)
asian_price = np.exp(-r*T) * payoff_asian.mean()
asian_stderr = np.exp(-r*T) * payoff_asian.std() / np.sqrt(N)

print(f"Current spot: ${S0:.2f}")
print(f"Strike: ${K:.2f}")
print(f"Monitoring: {M} points (daily)")
print(f"\nSample Statistics:")
print(f"Mean terminal spot: ${S_paths[:, -1].mean():.2f}")
print(f"Mean arithmetic average: ${A_avg.mean():.2f}")
print(f"Std of arithmetic average: ${A_avg.std():.2f}")
print(f"\nAsian call price: ${asian_price:.4f}")
print(f"Standard error: ${asian_stderr:.4f}")
print(f"95% CI: [${asian_price - 1.96*asian_stderr:.4f}, ${asian_price + 1.96*asian_stderr:.4f}]")

# For comparison: European call with same strike
european_payoff = np.maximum(S_paths[:, -1] - K, 0.0)
european_price = np.exp(-r*T) * european_payoff.mean()

print(f"\nComparison:")
print(f"Asian call:    ${asian_price:.4f}")
print(f"European call: ${european_price:.4f}")
print(f"Difference:    ${european_price - asian_price:.4f} ({(european_price/asian_price - 1)*100:.1f}\%)")
print(f"\nAsian is cheaper because averaging reduces volatility")
```

**Output**:
```
============================================================
ASIAN CALL OPTION PRICING
============================================================
Current spot: \$100.00
Strike: \$105.00
Monitoring: 252 points (daily)

Sample Statistics:
Mean terminal spot: \$105.08
Mean arithmetic average: \$102.54
Std of arithmetic average: \$18.09

Asian call price: \$5.7717
Standard error: \$0.0331
95\% CI: [$5.7068, $5.8366]

Comparison:
Asian call:    \$5.7717
European call: \$11.9398
Difference:    \$6.1681 (106.9\%)

Asian is cheaper because averaging reduces volatility
```

**Key observations**:
1. Asian call (`5.77`) is much cheaper than European call (`11.94`) with same strike
2. Average price (`102.54`) is less volatile than terminal price (std `18.09` vs `~32` for terminal)
3. Averaging "smooths out" price movements, reducing option value
4. Standard error is reasonable for 100K paths

### 🟡 14.5.3B: Lookback Option - Complete Implementation

**Lookback Call**: Payoff based on the difference between terminal price and the minimum price over the option's life.

**Payoff**: $\Phi = S_T - \min_{0 \leq t \leq T} S_t$ (floating strike lookback)

**Why Lookback?** Gives holder the "perfect timing" - as if they bought at the lowest price. Expensive but eliminates timing risk.

**Implementation**:

```python
print("\n" + "=" * 60)
print("LOOKBACK CALL OPTION PRICING (Floating Strike)")
print("=" * 60)

# Use same paths from Asian example
S_min = np.min(S_paths, axis=1)  # Minimum price along each path

# Lookback payoff
payoff_lookback = S_paths[:, -1] - S_min
lookback_price = np.exp(-r*T) * payoff_lookback.mean()
lookback_stderr = np.exp(-r*T) * payoff_lookback.std() / np.sqrt(N)

print(f"Current spot: ${S0:.2f}")
print(f"Maturity: {T} year")
print(f"Monitoring: {M} points (continuous approximation)")
print(f"\nSample Statistics:")
print(f"Mean terminal spot: ${S_paths[:, -1].mean():.2f}")
print(f"Mean path minimum: ${S_min.mean():.2f}")
print(f"Mean lookback payoff: ${payoff_lookback.mean():.2f}")
print(f"\nLookback call price: ${lookback_price:.4f}")
print(f"Standard error: ${lookback_stderr:.4f}")
print(f"95\% CI: [${lookback_price - 1.96*lookback_stderr:.4f}, ${lookback_price + 1.96*lookback_stderr:.4f}]")

# Breakdown of path minimum distribution
print(f"\nPath Minimum Distribution:")
print(f"Min of mins: ${S_min.min():.2f}")
print(f"25th percentile: ${np.percentile(S_min, 25):.2f}")
print(f"Median: ${np.percentile(S_min, 50):.2f}")
print(f"75th percentile: ${np.percentile(S_min, 75):.2f}")
print(f"Max of mins: ${S_min.max():.2f}")

# Compare to ATM European call
atm_european = np.exp(-r*T) * np.maximum(S_paths[:, -1] - S0, 0.0).mean()
print(f"\nComparison:")
print(f"Lookback call:      ${lookback_price:.4f}")
print(f"ATM European call:  ${atm_european:.4f}")
print(f"Lookback premium:   ${lookback_price - atm_european:.4f} ({(lookback_price/atm_european - 1)*100:.1f}\%)")
print(f"\nLookback always pays ≥ 0 (you bought at the minimum!)")
```

**Output**:
```
============================================================
LOOKBACK CALL OPTION PRICING (Floating Strike)
============================================================
Current spot: \$100.00
Maturity: 1 year
Monitoring: 252 points (continuous approximation)

Sample Statistics:
Mean terminal spot: \$105.08
Mean path minimum: \$80.99
Mean lookback payoff: \$24.09

Lookback call price: \$22.9148
Standard error: \$0.0711
95\% CI: [$22.7754, $23.0542]

Path Minimum Distribution:
Min of mins: \$20.11
25th percentile: \$71.79
Median: \$82.85
75th percentile: \$92.02
Max of mins: \$100.00

Comparison:
Lookback call:      \$22.9148
ATM European call:  \$14.1909
Lookback premium:   \$8.7239 (61.5\%)

Lookback always pays ≥ 0 (you bought at the minimum!)
```

**Key observations**:
1. Lookback call (`22.91`) is expensive - 62\% premium over ATM European
2. Average minimum (`80.99`) is significantly below spot (`100`), guaranteeing profit
3. Every path has positive payoff (lowest min was `20.11`, terminal `105.08`)
4. Distribution of path minimums shows most paths drop 15-25\% from initial value

### 🟡 14.5.3C: Fixed-Strike Lookback for Comparison

**Fixed-Strike Lookback Call**: Payoff `= \max(S_{\max} - K, 0)` where $S_{\max} = \max_{0 \leq t \leq T} S_t$

```python
print("\n" + "=" * 60)
print("LOOKBACK CALL OPTION (Fixed Strike)")
print("=" * 60)

# Maximum price along each path
S_max = np.max(S_paths, axis=1)

# Fixed-strike lookback with K = 100
K_fixed = 100.0
payoff_fixed_lookback = np.maximum(S_max - K_fixed, 0.0)
fixed_lookback_price = np.exp(-r*T) * payoff_fixed_lookback.mean()

print(f"Strike: ${K_fixed:.2f}")
print(f"Mean path maximum: ${S_max.mean():.2f}")
print(f"Fixed-strike lookback call: ${fixed_lookback_price:.4f}")
print(f"\nThis pays the maximum - strike, or 0")
print(f"Much more expensive than standard calls!")
```

**Output**:
```
============================================================
LOOKBACK CALL OPTION (Fixed Strike)
============================================================
Strike: \$100.00
Mean path maximum: \$128.21
Fixed-strike lookback call: \$26.8297

This pays the maximum - strike, or 0
Much more expensive than standard calls!
```

### 🟡 14.5.3D: Why Girsanov Matters for Path-Dependent Options

**The key insight**: Girsanov ensures that **the entire path** `\\{S_t\\}_{0 \leq t \leq T}` has the correct distribution under ℚ.

**What changes under ℚ**:
- Stock drift changes from μ to `r`
- Path distribution changes (upward paths downweighted, downward paths upweighted)
- But volatility σ stays the same
- Path properties (continuity, quadratic variation) preserved

**What stays the same**:
- Volatility per unit time: σ
- Brownian properties: continuous, non-differentiable
- Hitting time distributions (after appropriate scaling)

**For pricing**:
1. **Asian**: Average Ā_T computed from `\\{S_t\\}` under ℚ has correct distribution
2. **Lookback**: Min/max of `\\{S_t\\}` under ℚ has correct distribution
3. **Barrier**: Hitting times/probabilities under ℚ are correct for pricing

**Alternative approach (under ℙ with reweighting)**:
We could simulate under ℙ and reweight by `Z_T`, but:
- More complex for path-dependent payoffs
- Higher variance
- No practical advantage

**Recommendation**: Always simulate path-dependent options directly under ℚ.

### 🔴 14.5.4: Change of Numeraire

**Motivation**: So far, we've used the money market account `B_t = e^{rt}` as the numeraire (unit of account). But sometimes it's convenient to use a different numeraire.

**Definition**: A numeraire is any traded asset `N_t > 0` that we use as the unit of account.

**The fundamental principle**: Under the measure ℚ^N associated with numeraire `N_t`, any asset price **divided by `N_t`** is a martingale.

**Numeraire change formula**:

If ℚ^B is the measure associated with numeraire `B_t = e^{rt}` (risk-neutral measure), and ℚ^N is the measure associated with numeraire `N_t`, then:

$$\frac{d\mathbb{Q}^N}{d\mathbb{Q}^B}\bigg|_{\mathcal{F}_T} = \frac{N_T/B_T}{N_0/B_0} = \frac{N_T e^{-rT}}{N_0}$$

This is another Girsanov transformation!

### 🔴 14.5.4A: Equity Numeraire - Complete Walkthrough

**Setup**: Use the stock `S_t` itself as the numeraire instead of the money market account.

**Why?** Useful for pricing options on ratios, exchange options (Margrabe formula), and quanto derivatives.

**Step 1: Define the Radon-Nikodym Derivative**

$$\frac{d\mathbb{Q}^S}{d\mathbb{Q}}\bigg|_{\mathcal{F}_T} = \frac{S_T e^{-rT}}{S_0}$$

This is the discounted stock price normalized by its initial value.

**Step 2: Verify it's a Martingale**

Under ℚ, the stock follows $dS_t = rS_t dt + \sigma S_t dW_t^{\mathbb{Q}}$.

The discounted stock:

$$\frac{S_t}{B_t} = S_t e^{-rt}$$

We know this is a ℚ-martingale (fundamental result from risk-neutral pricing). Therefore:

$$\mathbb{E}^{\mathbb{Q}}\left[\frac{S_T e^{-rT}}{S_0}\bigg|\mathcal{F}_t\right] = \frac{S_t e^{-rt}}{S_0}$$

So $Z_t^S := \frac{S_t e^{-rt}}{S_0}$ is a ℚ-martingale ✓

**Step 3: Find the Brownian Shift**

Under ℚ: $dS_t = rS_t dt + \sigma S_t dW_t^{\mathbb{Q}}$

We need to find `W_t^{ℚ^S}` such that under ℚ^S, some process becomes a martingale.

Using Girsanov backward: if $Z_t^S = \exp(M_t - \frac{1}{2}\langle M \rangle_t)$, then the Brownian shift is related to `M_t`.

For $Z_t^S = \frac{S_t e^{-rt}}{S_0}$:

$$\ln(Z_t^S) = \ln(S_t/S_0) - rt = (r - \frac{1}{2}\sigma^2)t + \sigma W_t^{\mathbb{Q}} - rt$$

$$= -\frac{1}{2}\sigma^2 t + \sigma W_t^{\mathbb{Q}}$$

So: $\ln(Z_t^S) = \sigma W_t^{\mathbb{Q}} - \frac{1}{2}\sigma^2 t = M_t - \frac{1}{2}\langle M \rangle_t$

where `M_t = σ W_t^{ℚ}` and $\langle M \rangle_t = \sigma^2 t$.

**Girsanov transformation**:

$$W_t^{\mathbb{Q}^S} = W_t^{\mathbb{Q}} - \sigma t$$

**Step 4: Rewrite SDEs Under ℚ^S**

For the stock itself, substitute $dW_t^{\mathbb{Q}} = dW_t^{\mathbb{Q}^S} + \sigma dt$:

$$dS_t = rS_t dt + \sigma S_t (dW_t^{\mathbb{Q}^S} + \sigma dt)$$

$$= (r + \sigma^2)S_t dt + \sigma S_t dW_t^{\mathbb{Q}^S}$$

**Interpretation**: Under the stock numeraire, the stock itself has drift `r + σ^2` (not `r`)!

**Step 5: Price a Second Asset**

Consider another asset `V_t`. Under ℚ: $dV_t = rV_t dt + \sigma_V V_t dW_t^{\mathbb{Q}}$

Under ℚ^S, the ratio `V_t/S_t` must be a martingale. Let's verify:

$$d\left(\frac{V_t}{S_t}\right) = \frac{1}{S_t}dV_t - \frac{V_t}{S_t^2}dS_t + \frac{V_t}{S_t^3}(dS_t)^2 - \frac{1}{S_t^2}dV_t dS_t$$

(Applying Itô's lemma to `f(V,S) = V/S`)

After substitution and simplification (algebra omitted):

$$d\left(\frac{V_t}{S_t}\right) = \frac{V_t}{S_t}[(\sigma_V - \sigma)dW_t^{\mathbb{Q}^S}]$$

This is a martingale! (No `dt` term) ✓

### 🔴 14.5.4B: Application - Exchange Option (Margrabe Formula)

**Payoff**: Option to exchange asset 2 for asset 1 at maturity:

$$\Phi = \max(S_1(T) - S_2(T), 0)$$

**Traditional approach (under ℚ)**: Messy, involves correlation.

**Using stock numeraire**: Use `S_2(t)` as numeraire!

Under ℚ^{S_2}, the price today is:

$$V_0 = S_2(0) \cdot \mathbb{E}^{\mathbb{Q}^{S_2}}\left[\frac{\max(S_1(T) - S_2(T), 0)}{S_2(T)}\right]$$

$$= S_2(0) \cdot \mathbb{E}^{\mathbb{Q}^{S_2}}\left[\max\left(\frac{S_1(T)}{S_2(T)} - 1, 0\right)\right]$$

Define $R_t = \frac{S_1(t)}{S_2(t)}$ (the ratio). Under ℚ^{S_2}, `R_t` is a martingale with lognormal distribution!

So this reduces to a **Black-Scholes formula on the ratio**:

$$V_0 = S_2(0) \left[R_0 \Phi(d_1) - \Phi(d_2)\right]$$

where `R_0 = S_1(0)/S_2(0)`, and:

$$d_1 = \frac{\ln(R_0) + \frac{1}{2}\sigma_R^2 T}{\sigma_R\sqrt{T}}, d_2 = d_1 - \sigma_R\sqrt{T}$$

with $\sigma_R^2 = \sigma_1^2 + \sigma_2^2 - 2\rho\sigma_1\sigma_2$ (volatility of the ratio).

**Numerical example**:
- `S_1(0) = 100` (stock 1)
- `S_2(0) = 95` (stock 2)
- `\sigma_1 = 30\%`, `\sigma_2 = 25\%`, ρ = 0.5
- `T = 1` year

```python
import numpy as np
from scipy.stats import norm

S1_0, S2_0 = 100.0, 95.0
sigma1, sigma2, rho, T = 0.30, 0.25, 0.5, 1.0

# Ratio parameters
R0 = S1_0 / S2_0
sigma_R = np.sqrt(sigma1**2 + sigma2**2 - 2*rho*sigma1*sigma2)

# Margrabe formula
d1 = (np.log(R0) + 0.5*sigma_R**2*T) / (sigma_R*np.sqrt(T))
d2 = d1 - sigma_R*np.sqrt(T)

exchange_option_price = S2_0 * (R0*norm.cdf(d1) - norm.cdf(d2))

print(f"Ratio R0 = {R0:.4f}")
print(f"Ratio volatility σ_R = {sigma_R:.4f}")
print(f"d1 = {d1:.4f}, d2 = {d2:.4f}")
print(f"Exchange option price: ${exchange_option_price:.4f}")
```

**Output**:
```
Ratio R0 = 1.0526
Ratio volatility σ_R = 0.2784
d1 = 0.3234, d2 = 0.0451
Exchange option price: \$13.4750
```

**Key insight**: By choosing the right numeraire (`S_2`), a complicated two-asset option becomes a simple one-asset option on the ratio!

### 🔴 14.5.4C: T-Forward Measure - Interest Rate Derivatives

**Setup**: For interest rate derivatives, use a zero-coupon bond `P(t,T)` maturing at `T` as numeraire.

**The T-forward measure ℚ^T**:

$$\frac{d\mathbb{Q}^T}{d\mathbb{Q}}\bigg|_{\mathcal{F}_T} = \frac{P(T,T)/B_T}{P(0,T)/B_0} = \frac{1/B_T}{P(0,T)}$$

Since `P(T,T) = 1` (bond pays \$1 at maturity), and `B_T = e^{rT}` (simple case):

$$\frac{d\mathbb{Q}^T}{d\mathbb{Q}}\bigg|_{\mathcal{F}_T} = \frac{e^{-rT}}{P(0,T)}$$

**The magic**: Under ℚ^T, we can price derivatives **without discounting**!

$$V_t = P(t,T) \cdot \mathbb{E}^{\mathbb{Q}^T}[\Phi_T | \mathcal{F}_t]$$

No `e^{-r(T-t)}` factor! The bond `P(t,T)` does the discounting for us.

**Example: Forward Contract Pricing**

A forward contract on stock `S` with delivery at time `T` and forward price `F`:
- Payoff at `T`: Φ_T = S_T - F
- Value today:

Under ℚ:

$$V_0 = e^{-rT}\mathbb{E}^{\mathbb{Q}}[S_T - F] = e^{-rT}(S_0 e^{rT} - F) = S_0 - Fe^{-rT}$$

Under ℚ^T:

$$V_0 = P(0,T) \cdot \mathbb{E}^{\mathbb{Q}^T}[S_T - F]$$

Under ℚ^T, the forward price `F_t = S_t/P(t,T)` is a martingale, so:

$$\mathbb{E}^{\mathbb{Q}^T}[S_T] = \mathbb{E}^{\mathbb{Q}^T}[F_T \cdot P(T,T)] = \mathbb{E}^{\mathbb{Q}^T}[F_T] = F_0 = \frac{S_0}{P(0,T)}$$

Therefore:

$$V_0 = P(0,T)\left(\frac{S_0}{P(0,T)} - F\right) = S_0 - F \cdot P(0,T)$$

Same answer, but the forward measure makes the algebra cleaner!

### 🔴 14.5.4D: Application - Caplet Pricing

A caplet is an option on LIBOR (or now SOFR). Using the T-forward measure simplifies pricing dramatically.

**Payoff** at `T + δ` (payment date):

$$\Phi = \delta \cdot \max(L(T,T+\delta) - K, 0)$$

where `L(T,T+δ)` is the forward LIBOR rate observed at `T`.

**Key fact**: Under ℚ^{T+δ}, the forward rate `L(t, T, T+δ)` is a martingale!

So:

$$\mathbb{E}^{\mathbb{Q}^{T+\delta}}[L(T,T+\delta)] = L(0,T,T+\delta) = f_0$$

Assuming lognormal distribution under ℚ^{T+δ}:

$$\mathrm{Caplet}_0 = P(0,T+\delta) \cdot \delta \cdot \mathbb{E}^{\mathbb{Q}^{T+\delta}}[\max(L(T) - K, 0)]$$

This becomes a Black-Scholes formula on the forward rate:

$$\mathrm{Caplet}_0 = P(0,T+\delta) \cdot \delta \cdot [f_0\Phi(d_1) - K\Phi(d_2)]$$

where:

$$d_1 = \frac{\ln(f_0/K) + \frac{1}{2}\sigma_L^2 T}{\sigma_L\sqrt{T}}, d_2 = d_1 - \sigma_L\sqrt{T}$$

This is the **Black's formula** for caps/floors!

### 🔴 14.5.4E: When to Use Which Numeraire - Decision Guide

| **Numeraire** | **Use When** | **Advantage** | **Example** |
|--------------|-------------|--------------|-------------|
| Money market `B_t = e^{rt}` | Standard options | Most common, well-known | European calls/puts |
| Stock `S_t` | Multi-asset options | Simplifies ratios | Exchange options (Margrabe) |
| Bond `P(t,T)` | Interest rate derivatives | No discounting needed | Caplets, swaptions |
| Forward `F_t` | Commodity options | Forward is martingale | Commodity forwards |

**General principle**: Choose the numeraire that makes your target asset a martingale!

### 🔴 14.5.4F: The Drift Adjustment Formula

**General result**: When changing from numeraire `N_1` to `N_2`, an asset `X_t` satisfying:

$$dX_t = \mu_1 X_t dt + \sigma_X X_t dW_t^{\mathbb{Q}^{N_1}}$$

under ℚ^{N_1} transforms to:

$$dX_t = \mu_2 X_t dt + \sigma_X X_t dW_t^{\mathbb{Q}^{N_2}}$$

under ℚ^{N_2}, where the drift adjustment is:

$$\mu_2 = \mu_1 + \rho_{X,A}\\,\sigma_X\\,\sigma_A, \qquad A := N_2/N_1.$$

Here `A_t = N_2(t)/N_1(t)` is the relative-numeraire ratio; `\sigma_A` is its lognormal volatility (in 1D with both `N_1, N_2` driven by the same Brownian, `\sigma_A = \sigma_{N_2} - \sigma_{N_1}`), and `\rho_{X,A}` is the correlation between the increments of `X` and `A`. The sign comes from $dW^{N_2} = dW^{N_1} - \sigma_A dt$ (Girsanov shift induced by the change-of-numeraire density `Z = A_t/A_0`).

**For stock numeraire**: Switching from `B` (with $\sigma_B = 0$) to `S` (with $\sigma_S = \sigma$), so $\sigma_A = \sigma$. If `X` is driven by the same Brownian as `S` with correlation $\rho_{X,S}$:

$$\mu_{new} = \mu_{old} + \rho_{X,S}\\,\sigma_X\\,\sigma.$$

For `X=S` and `\rho_{X,S}=1`, this yields $\mu_{new}=r+\sigma^2$, matching Section 14.5.4A.

---

> **💡 Interview Spotlight — What is change of numeraire and when do you use it?**
>
> **🎯 60-Second Answer**: **Change of numeraire** switches the reference asset (unit of account) from the money market B_t = e^(rt) to another tradable asset N_t (e.g., a stock or bond). Under the new measure ℚ^N (the **N-numeraire measure**), all asset prices **denominated in units of N** become martingales. Mathematically: if dℚ^N/dℚ = (N_T/B_T)/(N_0/B_0), then X_t/N_t is a ℚ^N-martingale. **Use case**: Choose N to simplify pricing—e.g., bond numeraire for interest rate options (no discounting needed), stock numeraire for exchange options (reduces to 1D Black-Scholes on ratio).
>
> **📝 Whiteboard Derivation** (5 steps):
> 1. Under ℚ (money market numeraire): Price V_0 = e^(-rT)𝔼ℚ[Φ_T]
> 2. Choose new numeraire N_t; define dℚ^N/dℚ|ℱ_T = (N_T/B_T)/(N_0/B_0)
> 3. Change-of-measure formula: V_0 = N_0·𝔼ℚ^N[Φ_T/N_T]
> 4. Example (bond numeraire P(t,T)): V_0 = P(0,T)·𝔼ℚ^T[Φ_T] (no discounting!)
> 5. Example (stock numeraire S_t): Exchange option V_0 = S_0·𝔼ℚ^S[max(S₂,T/S₁,T - K, 0)] reduces to 1D problem
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Why is this useful for interest rate derivatives?  
>   **A**: Bond P(t,T) as numeraire makes forward rates martingales; pricing caplets/swaptions becomes Black's formula (no SDE needed)
> - **Q**: What's the drift adjustment formula?  
>   **A**: When switching from numeraire N₁ to N₂, drift changes by μ_new = μ_old + ρ·σ_X·σ_A where A = N₂/N₁ (its lognormal vol is σ_{N₂} − σ_{N₁} in 1D when both are driven by the same Brownian). Sign comes from the Girsanov shift $dW^{N_2} = dW^{N_1} - \sigma_A dt$.
> - **Q**: Can you use a non-tradable asset as numeraire?  
>   **A**: No—numeraire must be strictly positive and tradable (self-financing portfolio) to avoid arbitrage; e.g., VIX can't be numeraire
>
> **✓ Sanity Checks** (Do This at the Board):
> - Money market: N_t = e^(rt) gives standard ℚ with V_0 = e^(-rT)𝔼ℚ[Φ_T] ✓
> - Stock numeraire: Under ℚ^S, d(S₂/S₁) = (S₂/S₁)·σ_rel dW̃ where σ_rel² = σ₁² + σ₂² - 2ρσ₁σ₂ (relative volatility)
> - Bond numeraire: P(T,T) = 1 (bond matures) → dℚ^T/dℚ = B_0/(P(0,T)·B_T) = e^(-rT)/P(0,T)
> - Forward: Under forward measure ℚ^T, forward price F_t = S_t/P(t,T) is martingale → 𝔼ℚ^T[S_T] = F_0·P(T,T) = F_0
>
> **⚠️ Production Gotcha**: In **quanto** products (foreign underlying, domestic payoff), the correct pricing measure/numeraire introduces a drift adjustment involving the correlation between the underlying and the FX rate. In many lognormal derivations, you see a correction term proportional to ρ σ_U σ_X; for example, an effective drift like:
>
> $$\delta = r_f - \rho\\,\sigma_U\\,\sigma_X,$$
>
> where `U` is the foreign underlying and `X` is the FX rate (sign depends on quote conventions). Missing this kind of adjustment can materially shift forwards and option prices. Practical habit: validate your sign conventions against a known benchmark and unit-test the quanto adjustment in isolation.

---

### 🎯 Interview Checkpoint — Section 14.5: Applications of Girsanov

**Quick Questions** (2-3 minutes each):
1. **Recall**: How do you transform from physical measure (drift μ) to risk-neutral measure (drift r)?
2. **Concept**: What is the market price of risk θ = (μ - r)/σ and why does it appear?
3. **Application**: In Black-Scholes, why can we price options without knowing μ?

**Whiteboard Challenge** (5-7 minutes):
- Show that under ℚ defined by θ = (μ - r)/σ, the process dS = μS dt + σS dW^ℙ becomes dS = rS dt + σS dW^ℚ.
- Hint: Apply Girsanov: W^ℚ = W^ℙ - ∫θ ds, substitute into SDE, verify drift changes from μ to r.

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

## Section 14.6: Multi-Dimensional Girsanov

### 🟡 14.6.1: The Setup

**Why multidimensional matters**: In real portfolios, we have multiple assets with correlations.

**Setup**: `d`-dimensional Brownian motion `W(t) = (W1(t), ..., Wd(t))` under ℙ with correlation matrix.

### 🟡 14.6.2: Multi-Dimensional Girsanov Theorem

**Theorem (standard independent-driver form)**: Let `B(t) = (B1(t), ..., Bd(t))` be a `d`-dimensional Brownian motion under ℙ with **independent** components, and let `u(t)` be an adapted process. Define the stochastic exponential

$$Z_t = \exp\left(-\int_0^t u(s)\cdot dB(s) - \frac{1}{2}\int_0^t \lVert u(s)\rVert^2\\, ds\right).$$

If `Z_t` is a true martingale (e.g., by Novikov), then under ℚ defined by `dℚ/dℙ = Z_T`,

$$\widetilde{B}(t) = B(t) + \int_0^t u(s)\\, ds$$

is a `d`-dimensional Brownian motion under ℚ.

**Correlated drivers (how this becomes the `C^{-1}` form)**: In multi-asset simulation you often work with **correlated** Brownian drivers. If `C=(\rho_{ij})` is a correlation matrix, factor `C=LL^\top` and set `W=LB`. Wanting a drift shift $\widetilde{W}(t)=W(t)+\int_0^t \theta(s)\\,ds$ corresponds to choosing `u(s)=L^{-1}θ(s)` in the independent-driver theorem. Rewriting the density in terms of `W` yields the equivalent expression

$$Z_t = \exp\left(-\int_0^t (C^{-1}\theta(s))\cdot dW(s) - \frac{1}{2}\int_0^t \theta(s)^\top C^{-1}\theta(s)\\, ds\right).$$

Here, $(C^{-1}\theta(s))\cdot dW(s)$ means summing across factors. If the components are independent, `C=I` and this reduces to $Z_t=\exp(-\int\theta\cdot dW-\tfrac12\int\\|\theta\\|^2dt)$.

Under this same ℚ, the shifted correlated drivers

$$\widetilde{W}(t) = W(t) + \int_0^t \theta(s)\\, ds = L\\,\widetilde{B}(t)$$

form a `d`-dimensional Brownian motion with correlation matrix `C`.

**Key property**: **Correlation structure is preserved!**
- Under ℙ: $d\langle W^{(i)}, W^{(j)}\rangle_t = \rho_{ij}\\,dt$
- Under ℚ: $d\langle \widetilde{W}^{(i)}, \widetilde{W}^{(j)}\rangle_t = \rho_{ij}\\,dt$

**Why this matters**: The correlation ρ between assets affects basket option prices and is unchanged by the measure transformation.

**Proof of correlation preservation**:

$$d\langle \widetilde{W}^{(i)}, \widetilde{W}^{(j)}\rangle_t
= d\Big\langle W^{(i)} + \textstyle\int_0^t \theta^{(i)}(s)\\, ds,\\; W^{(j)} + \int_0^t \theta^{(j)}(s)\\, ds\Big\rangle_t
= d\langle W^{(i)}, W^{(j)}\rangle_t = \rho_{ij}\\,dt$$

The key is that $\int_0^t \theta_{i,s}ds$ is a finite-variation process, and finite-variation processes have zero quadratic covariation with anything. Only the Brownian parts contribute.

### 🟡 14.6.2A: Complete Two-Asset Example with Full Implementation

Let's work through a complete multi-asset example from scratch, including parameter specification, correlated path simulation, and basket option pricing.

**Market Setup**:

**Asset 1** (Technology stock, e.g., AAPL):
- Current price: `S_1(0) = 100`
- Real-world drift: μ_1 = 15% per year (high growth)
- Volatility: `\sigma_1 = 35\%` per year (high vol)
- Market price of risk: $\theta_1 = \frac{\mu_1 - r}{\sigma_1} = \frac{0.15 - 0.05}{0.35} = 0.2857$ (per $\sqrt{\text{year}}$)

**Asset 2** (Utility stock, e.g., utility company):
- Current price: `S_2(0) = 50`
- Real-world drift: μ_2 = 8% per year (lower growth)
- Volatility: `\sigma_2 = 20\%` per year (lower vol)
- Market price of risk: $\theta_2 = \frac{\mu_2 - r}{\sigma_2} = \frac{0.08 - 0.05}{0.20} = 0.1500$ (per $\sqrt{\text{year}}$)

**Market parameters**:
- Risk-free rate: `r = 5\%` per year
- Correlation: ρ = 0.6 (positive correlation - both stocks tend to move together)
- Maturity: `T = 1` year

**Basket option**:
- Weights: `w_1 = 0.6`, `w_2 = 0.4` (60-40 portfolio)
- Strike: `K = 80` (on the weighted basket)
- Payoff: $\Phi = \max(0.6 S_1(T) + 0.4 S_2(T) - 80, 0)$

**Step 1: Set Up Correlated Brownian Motions Using Cholesky Decomposition**

The correlation matrix is:
`C = [[1, rho], [rho, 1]] = [[1, 0.6], [0.6, 1]]`.

Cholesky decomposition: `C = L L^T` where
`L = [[1, 0], [rho, sqrt(1-rho^2)]] = [[1, 0], [0.6, 0.8]]`.

Given independent standard normals `Z_1, Z_2`, we construct correlated Brownian increments:

$$dW_1 = Z_1\sqrt{dt}, \qquad dW_2 = (0.6 Z_1 + 0.8 Z_2)\sqrt{dt}$$

This ensures `Corr(dW_1, dW_2) = ρ`.

**Step 2: Compute the Radon-Nikodym Derivative `Z_T`**

The market price of risk vector is $\boldsymbol{\theta} = (\theta_1, \theta_2) = (0.2857, 0.1500)$.

For constant θ:
Let $\mathbf{u}=\mathbf{C}^{-1}\boldsymbol{\theta}$. Then

$$Z_T = \exp\left(-u_1 W_{1,T} - u_2 W_{2,T} - \frac{1}{2}\boldsymbol{\theta}^\top \mathbf{C}^{-1}\boldsymbol{\theta}\\,T\right).$$

This reduces to the familiar $\exp(-\theta\cdot W_T-\tfrac12\\|\theta\\|^2T)$ when `C=I` (independent Brownian components).

**Step 3: Complete Python Implementation**

```python
import numpy as np
from scipy.stats import norm

# Parameters
S1_0, S2_0 = 100.0, 50.0
mu1, mu2 = 0.15, 0.08
sigma1, sigma2 = 0.35, 0.20
r, rho, T = 0.05, 0.6, 1.0
w1, w2, K = 0.6, 0.4, 80.0

# Market price of risk vector
theta1 = (mu1 - r) / sigma1
theta2 = (mu2 - r) / sigma2

# Correlation matrix (for the Brownian drivers) and its action in Z_T
C = np.array([[1.0, rho],
              [rho, 1.0]])
u = np.linalg.solve(C, np.array([theta1, theta2]))  # u = C^{-1} theta
theta_Cinv_theta = theta1*u[0] + theta2*u[1]

# Cholesky decomposition for correlation
L = np.array([[1.0, 0.0],
              [rho, np.sqrt(1 - rho**2)]])

print("=" * 70)
print("TWO-ASSET BASKET OPTION PRICING")
print("=" * 70)
print(f"\nAsset 1 (Tech): S₁(0) = ${S1_0:.2f}, μ₁ = {mu1:.1%}, σ₁ = {sigma1:.1%}")
print(f"Asset 2 (Util): S₂(0) = ${S2_0:.2f}, μ₂ = {mu2:.1\%}, σ₂ = {sigma2:.1\%}")
print(f"Correlation: ρ = {rho:.2f}")
print(f"Risk-free rate: r = {r:.1\%}")
print(f"\nMarket Price of Risk:")
print(f"θ₁ = (μ₁ - r)/σ₁ = {theta1:.4f}")
print(f"θ₂ = (μ₂ - r)/σ₂ = {theta2:.4f}")
print(f"θᵀC⁻¹θ = {theta_Cinv_theta:.4f}")

print(f"\nBasket Option:")
print(f"Payoff = max({w1}·S₁(T) + {w2}·S₂(T) - {K}, 0)")

# Monte Carlo simulation
N = 200_000
np.random.seed(42)

# Method 1: Direct simulation under Q
print("\n" + "-" * 70)
print("METHOD 1: Direct Simulation Under Q")
print("-" * 70)

# Generate independent standard normals
Z1_Q = np.random.normal(size=N)
Z2_Q = np.random.normal(size=N)

# Apply Cholesky to get correlated Brownian motions
dW_Q = L @ np.array([Z1_Q * np.sqrt(T), Z2_Q * np.sqrt(T)])
W1_Q, W2_Q = dW_Q[0], dW_Q[1]

# Stock prices under Q (drift = r)
S1_T_Q = S1_0 * np.exp((r - 0.5*sigma1**2)*T + sigma1*W1_Q)
S2_T_Q = S2_0 * np.exp((r - 0.5*sigma2**2)*T + sigma2*W2_Q)

# Basket value
basket_Q = w1 * S1_T_Q + w2 * S2_T_Q

# Option payoff
payoff_Q = np.maximum(basket_Q - K, 0.0)
basket_price_Q = np.exp(-r*T) * payoff_Q.mean()
stderr_Q = np.exp(-r*T) * payoff_Q.std() / np.sqrt(N)

print(f"Mean S₁(T) under Q: ${S1_T_Q.mean():.2f} (theory: ${S1_0*np.exp(r*T):.2f})")
print(f"Mean S₂(T) under Q: ${S2_T_Q.mean():.2f} (theory: ${S2_0*np.exp(r*T):.2f})")
print(f"Mean basket value: ${basket_Q.mean():.2f}")
print(f"Sample correlation: {np.corrcoef(W1_Q, W2_Q)[0,1]:.4f} (theory: {rho:.2f})")
print(f"\nBasket option price: ${basket_price_Q:.4f}")
print(f"Standard error: ${stderr_Q:.4f}")
print(f"95% CI: [${basket_price_Q - 1.96*stderr_Q:.4f}, ${basket_price_Q + 1.96*stderr_Q:.4f}]")

# Method 2: Simulation under P with reweighting
print("\n" + "-" * 70)
print("METHOD 2: Simulation Under P with Reweighting")
print("-" * 70)

# Generate NEW independent standard normals
Z1_P = np.random.normal(size=N)
Z2_P = np.random.normal(size=N)

# Apply Cholesky
dW_P = L @ np.array([Z1_P * np.sqrt(T), Z2_P * np.sqrt(T)])
W1_P, W2_P = dW_P[0], dW_P[1]

# Stock prices under P (drift = μ₁, μ₂)
S1_T_P = S1_0 * np.exp((mu1 - 0.5*sigma1**2)*T + sigma1*W1_P)
S2_T_P = S2_0 * np.exp((mu2 - 0.5*sigma2**2)*T + sigma2*W2_P)

# Radon-Nikodym derivative
ZT = np.exp(-(u[0]*W1_P + u[1]*W2_P) - 0.5*theta_Cinv_theta*T)

# Basket and payoff
basket_P = w1 * S1_T_P + w2 * S2_T_P
payoff_P = np.maximum(basket_P - K, 0.0)

# Weighted pricing
weighted_payoff = ZT * payoff_P
basket_price_P = np.exp(-r*T) * weighted_payoff.mean()
stderr_P = np.exp(-r*T) * weighted_payoff.std() / np.sqrt(N)

print(f"Mean S₁(T) under P: ${S1_T_P.mean():.2f} (theory: ${S1_0*np.exp(mu1*T):.2f})")
print(f"Mean S₂(T) under P: ${S2_T_P.mean():.2f} (theory: ${S2_0*np.exp(mu2*T):.2f})")
print(f"Mean basket value: ${basket_P.mean():.2f}")
print(f"Sample correlation: {np.corrcoef(W1_P, W2_P)[0,1]:.4f} (theory: {rho:.2f})")
print(f"Mean Z_T: {ZT.mean():.6f} (should be ≈ 1.0)")
print(f"\nBasket option price: ${basket_price_P:.4f}")
print(f"Standard error: ${stderr_P:.4f}")
print(f"95\% CI: [${basket_price_P - 1.96*stderr_P:.4f}, ${basket_price_P + 1.96*stderr_P:.4f}]")

# Comparison
print("\n" + "=" * 70)
print("COMPARISON AND VERIFICATION")
print("=" * 70)
print(f"Method 1 (under Q): ${basket_price_Q:.4f} ± ${1.96*stderr_Q:.4f}")
print(f"Method 2 (under P): ${basket_price_P:.4f} ± ${1.96*stderr_P:.4f}")
print(f"Difference: ${abs(basket_price_Q - basket_price_P):.4f}")
print(f"Difference in σ: {abs(basket_price_Q - basket_price_P) / np.sqrt(stderr_Q**2 + stderr_P**2):.2f}")

# Correlation preservation verification
print(f"\nCorrelation Preservation Check:")
print(f"Under Q: ρ_sample = {np.corrcoef(W1_Q, W2_Q)[0,1]:.4f}")
print(f"Under P: ρ_sample = {np.corrcoef(W1_P, W2_P)[0,1]:.4f}")
print(f"Theory:  ρ = {rho:.2f}")
print(f"Both match theory ✓ (Girsanov preserves correlation!)")
```

**Output**:
```
======================================================================
TWO-ASSET BASKET OPTION PRICING
======================================================================

Asset 1 (Tech): S₁(0) = \$100.00, μ₁ = 15.0%, σ₁ = 35.0%
Asset 2 (Util): S₂(0) = \$50.00, μ₂ = 8.0%, σ₂ = 20.0%
Correlation: ρ = 0.60
Risk-free rate: r = 5.0%

Market Price of Risk:
θ₁ = (μ₁ - r)/σ₁ = 0.2857
θ₂ = (μ₂ - r)/σ₂ = 0.1500
θᵀC⁻¹θ = 0.0824

Basket Option:
Payoff = max(0.6·S₁(T) + 0.4·S₂(T) - 80, 0)

----------------------------------------------------------------------
METHOD 1: Direct Simulation Under Q
----------------------------------------------------------------------
Mean S₁(T) under Q: $105.16 (theory: $105.13)
Mean S₂(T) under Q: $52.56 (theory: $52.56)
Mean basket value: \$84.12
Sample correlation: 0.5992 (theory: 0.60)

Basket option price: \$11.2166
Standard error: \$0.0401
95% CI: [$11.1380, $11.2952]

----------------------------------------------------------------------
METHOD 2: Simulation Under P with Reweighting
----------------------------------------------------------------------
Mean S₁(T) under P: $116.04 (theory: $116.18)
Mean S₂(T) under P: $54.16 (theory: $54.16)
Mean basket value: \$91.29
Sample correlation: 0.6015 (theory: 0.60)
Mean Z_T: 1.001386 (should be ≈ 1.0)

Basket option price: \$11.1771
Standard error: \$0.0288
95% CI: [$11.1207, $11.2335]

======================================================================
COMPARISON AND VERIFICATION
======================================================================
Method 1 (under Q): $11.2166 ± $0.0786
Method 2 (under P): $11.1771 ± $0.0564
Difference: \$0.0395
Difference in σ: 0.80

Correlation Preservation Check:
Under Q: ρ_sample = 0.5992
Under P: ρ_sample = 0.6015
Theory:  ρ = 0.60
Both match theory ✓ (Girsanov preserves correlation!)
```

### 🟡 14.6.2B: Key Observations from the Two-Asset Example

**1. Drift transformation works component-wise**:
- Under ℙ: Asset 1 grows at 15%, Asset 2 at 8%
- Under ℚ: Both grow at 5% (risk-free rate)
- Each asset's drift reduced by its own market price of risk

**2. Correlation is perfectly preserved**:
- Theory: ρ = 0.60
- Sample under ℚ: ρ = 0.5992
- Sample under ℙ: ρ = 0.6015
- The measure change shifts drifts but does NOT affect correlations!

**3. Both methods agree**:
- Method 1: \$11.2166
- Method 2: \$11.1771
- Difference: \$0.0395 (0.80σ statistical error)
- Confirms $\mathbb{E}^{\mathbb{Q}}[\Phi] = \mathbb{E}^{\mathbb{P}}[Z_T \Phi]$

**4. Z_T is a true martingale**:
- $\mathbb{E}^{\mathbb{P}}[Z_T] \approx 1.001 \approx 1$ ✓
- Novikov condition satisfied (constant θ)

**5. Basket option is cheaper than sum of individual options**:
- Due to diversification benefit from imperfect correlation
- If ρ = 1 (perfect correlation), basket = weighted sum
- Lower ρ → more diversification → cheaper basket option

### 🟡 14.6.2C: Path-Level Analysis of One Sample Path

Let's trace one specific sample path to see the transformation:

**Under ℙ** (suppose independent standard normals `Z_1 = 1.0, Z_2 = -0.5`, with `T = 1` so `√T·Zᵢ = Zᵢ`):

$$W_1 = 1.0, W_2 = 0.6(1.0) + 0.8(-0.5) = 0.2$$

Stock prices:
- $S_1(T) = 100 e^{(0.15 - 0.5 \cdot 0.1225) + 0.35(1.0)} = 100 e^{0.439} = 155.10$
- $S_2(T) = 50 e^{(0.08 - 0.5 \cdot 0.04) + 0.20(0.2)} = 50 e^{0.100} = 55.26$
- Basket: `0.6(155.10) + 0.4(55.26) = 115.16`
- $Z_T = \exp\\!\left(-(\mathbf{C}^{-1}\theta)\cdot W_T - \tfrac12\\,\theta^\top \mathbf{C}^{-1}\theta\\,T\right) \approx \exp(-0.340) \approx 0.71$

**Under ℚ** (same path but different interpretation):

$$\tilde{W}_1 = W_1 + \theta_1 T = 1.0 + 0.2857(1) = 1.286$$

$$\tilde{W}_2 = W_2 + \theta_2 T = 0.2 + 0.1500(1) = 0.350$$

Under the two measures, the realized stock path `\\{S_t\\}` is the same; only the probability weight assigned to the path changes via `Z_T`. In practice, either simulate directly under ℚ (using `r`) or simulate under ℙ (using μ) and reweight by `Z_T`; both yield identical prices in expectation.

<a id="1462d-generalizing-to-assets"></a>
### 🟡 14.6.2D: Generalizing to `d` Assets

For `d` assets with correlation matrix `C = (\rho_{ij})`:

**1. Cholesky decomposition**: `C = LL^T`

**2. Generate correlated Brownian motions**:

$$\mathbf{W} = \mathbf{L}\mathbf{Z}\sqrt{T}$$

where `Z = (Z_1, \ldots, Z_d)` are independent N(0,1).

**3. Market price of risk vector**: $\boldsymbol{\theta} = (\theta_1, \ldots, \theta_d)$ where:

$$\theta_i = \frac{\mu_i - r}{\sigma_i}$$

**4. Radon-Nikodym derivative**:

$$Z_T = \exp\left(-(\mathbf{C}^{-1}\boldsymbol{\theta})\cdot \mathbf{W}_T - \frac{1}{2}\boldsymbol{\theta}^\top \mathbf{C}^{-1}\boldsymbol{\theta}\\,T\right)$$

**5. All correlations preserved**: `Corr(W_i, W_j) = \rho_{ij}` under both ℙ and ℚ.

**6. Basket option on `d` assets**:

$$\Phi = \max\left(\sum_{i=1}^d w_i S_i(T) - K, 0\right)$$

Price: $V_0 = e^{-rT}\mathbb{E}^{\mathbb{Q}}[\Phi]$

**Practical note**: For `d > 2`, numerical methods (Monte Carlo) are typically required since no closed-form solutions exist for basket options.

---

> **💡 Interview Spotlight — How does Girsanov extend to multiple Brownian motions?**
>
> **🎯 60-Second Answer**: For `d` Brownian drivers with correlation matrix `C`, multi-dimensional Girsanov uses a **vector market price of risk** `θ=(\theta_1,\ldots,\theta_d)` (the drift shift you want in the Brownian term). One convenient way to write the density (for constant θ) is:
>
> $$Z_T = \exp\big(-(\mathbf{C}^{-1}\theta)\cdot W_T - \tfrac12\\,\theta^\top\mathbf{C}^{-1}\theta\\,T\big).$$
>
> This reduces to $\exp(-\theta\cdot W_T-\tfrac12\\|\theta\\|^2T)$ when `C=I` (independent components). Under ℚ, the shifted process W~ = W + θ t is Brownian with the **same** correlation structure; in particular, components stay correlated (or independent if they were under ℙ). This enables pricing multi-asset options (baskets, spreads, quantos) via risk-neutral expectation.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. Under ℙ: dSᵢ = μᵢSᵢ dt + σᵢSᵢ dWᵢ for i=1,...,d with Corr(Wᵢ,Wⱼ) = ρᵢⱼ
> 2. Define θᵢ = (μᵢ-r)/σᵢ and $Z_T = \exp(-(\mathbf{C}^{-1}\theta)\cdot W_T - \tfrac12\\,\theta^\top\mathbf{C}^{-1}\theta\\,T)$
> 3. Under ℚ (dℚ/dℙ = Z_T), W̃ᵢ,t = Wᵢ,t + θᵢt are Brownian motions with same correlation: ⟨W̃ᵢ,W̃ⱼ⟩_t = ⟨Wᵢ,Wⱼ⟩_t = ρᵢⱼt
> 4. Verify: dSᵢ = rSᵢ dt + σᵢSᵢ dW̃ᵢ (risk-neutral drift for all assets) ✓
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Why do correlations stay the same under measure change?  
>   **A**: Girsanov only changes drift, not quadratic variation: ⟨W̃ᵢ,W̃ⱼ⟩ = ⟨Wᵢ+θᵢt, Wⱼ+θⱼt⟩ = ⟨Wᵢ,Wⱼ⟩ (deterministic drift doesn't affect covariation)
> - **Q**: Can different assets have different market prices of risk?  
>   **A**: Yes—each θᵢ depends on that asset's μᵢ and σᵢ; they're only equal if assets have identical Sharpe ratios
> - **Q**: What if assets have different numeraires (e.g., foreign exchange)?  
>   **A**: Need multi-currency Girsanov with cross-currency drift adjustments; θ becomes matrix-valued (advanced topic)
>
> **✓ Sanity Checks** (Do This at the Board):
> - Special case d=1: Z_T = exp(-θW_T - ½θ²T) reduces to scalar Girsanov ✓
> - Correlation preservation: Compute ⟨W̃₁,W̃₂⟩_T = ∫₀ᵀ ρ₁₂ dt = ρ₁₂T = ⟨W₁,W₂⟩_T ✓
> - Basket payoff: For Φ = max(w₁S₁(T) + w₂S₂(T) - K, 0), price is V₀ = e^(-rT)𝔼ℚ[Φ] (single discount, multi-asset)
> - Normalization: the quadratic term in `Z_T` must match the quadratic variation of the exponent martingale. In the independent case (`C=I`) this is $\sum_i \theta_i^2$; with correlated drivers and the convention W~ = W + θ t, it becomes $\boldsymbol{\theta}^\top \mathbf{C}^{-1}\boldsymbol{\theta}$.
>
> **⚠️ Production Gotcha**: In multi-asset Monte Carlo, a common error is simulating Brownian drivers as independent under ℚ when the model assumes **correlation**. Correct approach: generate correlated normals via Cholesky (or a factor model), then apply drift adjustments, and finally verify that the **sample** correlation of your simulated drivers matches the intended ρ_{ij} to within Monte Carlo noise.

---

## Section 14.7: The Big Picture - Why This Matters

### 🟡 14.7.1: Connection to Fundamental Theorem of Asset Pricing

**First FTAP**: No arbitrage ⟺ There exists an equivalent martingale measure ℚ

**Girsanov's role**: Constructive proof. Given no-arbitrage Black-Scholes model, Girsanov explicitly constructs ℚ.

**Second FTAP**: Market complete ⟺ ℚ is unique

In Black-Scholes: 1 stock, 1 Brownian motion → unique ℚ → unique option price.

**Beyond Black-Scholes**: With jumps (Chapters 19–20), ℚ is not unique → price range, not single price.

### 🟡 14.7.2: The Trinity of Derivatives Pricing Revisited

**Three equivalent approaches**:

1. **Hedging/Replication** (Chapter 11): Construct hedge portfolio `\Pi_t = V_t - \Delta_t S_t`
2. **Risk-Neutral Expectation** (This chapter): $V_0 = e^{-rT} \mathbb{E}^{\mathbb{Q}}[\Phi_T]$
3. **PDE** (Chapter 11): Black-Scholes PDE

**How they connect**:
- **1 → 2**: Hedging implies martingale property → Girsanov tells us what ℚ is
- **2 → 3**: Feynman-Kac (Chapter 16): Expectation satisfies PDE
- **3 → 1**: Solve PDE → get `V(S,t)` → delta hedge $\Delta = \partial V/\partial S$

**Girsanov is the bridge**: Makes risk-neutral approach rigorous, explains why μ disappears.

### 🟡 14.7.2A: Decision Guide - When to Use Each Pricing Method

Different derivative pricing problems call for different tools. Here's a practical decision framework:

| **Approach** | **When to Use** | **Advantages** | **Disadvantages** | **Best Examples** |
|--------------|----------------|----------------|-------------------|-------------------|
| **1. Hedging/Replication** | • Conceptual understanding<br>• Constructing hedge ratios<br>• Risk management<br>• Delta, gamma, vega needed | • **Intuitive**: Direct economic logic<br>• **Risk parameters**: Get Δ, Γ, etc.<br>• **Robustness**: Works even when model incomplete | • **Computationally intensive**: Continuous rebalancing<br>• **Transaction costs**: Real-world friction<br>• **Model-dependent**: Hedge ratios require assumptions | • Teaching the fundamentals<br>• Market-making desks<br>• Dynamic hedging strategies<br>• Greeks calculation |
| **2. Risk-Neutral Expectation** | • Path-dependent options<br>• Multi-asset options<br>• No closed-form PDE<br>• Monte Carlo needed | • **Flexible**: Handles any payoff<br>• **Scalable**: Multi-dimensional easy<br>• **Transparent**: Direct interpretation<br>• **Standard errors**: Built-in confidence intervals | • **Computational cost**: Need many paths<br>• **Variance**: MC error<br>• **Curse of dimensionality**: High-dim integrals<br>• **Early exercise**: Hard for American options | • Asian options<br>• Lookback options<br>• Basket options<br>• Barrier options<br>• Exotic payoffs |
| **3. PDE (Black-Scholes)** | • European vanilla options<br>• Smooth payoffs<br>• Low-dimensional<br>• Analytical solution desired | • **Analytical**: Closed-form when available<br>• **Fast**: No sampling error<br>• **Greeks**: Easy to compute via derivatives<br>• **Boundary conditions**: Natural treatment | • **Curse of dimensionality**: Grid explodes in high-dim<br>• **Discontinuous payoffs**: Numerical issues<br>• **Path-dependence**: Hard to encode<br>• **American options**: Free boundary problem | • European calls/puts<br>• Binary options<br>• American puts (free-boundary PDE)<br>• Low-dimensional problems |

**Practical workflow decision tree**:

```
Is there a closed-form solution (Black-Scholes formula)?
│
├─ YES → Use PDE/Analytical (fastest, exact)
│         Examples: European call/put, binary options
│
└─ NO → Is the payoff path-dependent or multi-asset?
         │
         ├─ YES → Use Risk-Neutral Expectation (Monte Carlo)
         │         Examples: Asian, lookback, basket options
         │
         └─ NO → Is dimension low (≤ 3)?
                  │
                  ├─ YES → Consider PDE with finite difference
                  │         Examples: American options, early exercise
                  │
                  └─ NO → Use Risk-Neutral Expectation (Monte Carlo)
                           Examples: High-dimensional portfolios
```

**The Hedging approach** is always conceptually foundational - it explains *why* the other two work. In practice:
- **Traders** use Hedging (for Greeks and risk management)
- **Quants** use PDE (for speed and analytical insight when possible)
- **Risk managers** use Monte Carlo (for portfolio-level scenarios)

**Key insight**: Girsanov and the risk-neutral measure unify all three. Once you know ℚ exists (via Girsanov), you can:
1. Use 𝔼^ℚ[Φ] directly (Monte Carlo)
2. Recognize it satisfies a PDE (Feynman-Kac)
3. Interpret it as a hedge portfolio value (replication)

All three give the *same answer* - pick the most efficient tool for your problem.

### 🟡 14.7.3: Common Misconceptions

❌ **"Girsanov changes the actual probabilities in the world"**
✓ Reality: ℙ and ℚ are both mathematical constructs. Neither is "more real" than the other.

❌ **"Under ℚ, stocks grow at `r`, so expected return is `r`"**
✓ Reality: Real stocks don't grow at `r`! ℚ is for pricing derivatives, not forecasting stocks.

❌ **"Girsanov changes volatility σ"**
✓ Reality: Only drift changes. σ (volatility, quadratic variation) is the same under both measures.

❌ **"We use ℚ because investors are risk-neutral"**
✓ Reality: Investors are NOT risk-neutral. ℚ is an artificial measure for pricing. Hedging eliminates risk → price as if risk-neutral.

---

> **💡 Interview Spotlight — What are the main pitfalls when applying Girsanov in practice?**
>
> **🎯 60-Second Answer**: **Top pitfalls**: (1) **Numerical instability**: reweighting by `Z_T` can concentrate weight on a tiny set of paths (high variance / tiny effective sample size); (2) **Forgetting validity conditions**: if `Z_t` is not a true martingale (e.g., Novikov fails), the measure change is not valid; (3) **Confusing ℙ vs ℚ**: using ℙ drift μ for pricing (wrong) or ℚ drift r for forecasting (wrong); (4) **Correlation/factor bugs** in multi-asset simulation; (5) **Missing drift adjustments**: dividends (`r→ r-q`), quanto terms, and numeraire changes require consistent drift corrections.
>
> **📝 Whiteboard Derivation** (3 key checks):
> 1. **Novikov check**: Verify 𝔼[exp(½∫θ_s² ds)] < ∞; for constant θ: always OK; for stochastic θ_t: boundedness is an easy sufficient condition
> 2. **Numerical stability**: Inspect log-weight dispersion and effective sample size; if weights concentrate, prefer direct ℚ simulation or variance-reduction techniques over naive reweighting
> 3. **Measure alignment**: Pricing uses ℚ (drift r), hedging P&L uses ℙ (drift μ), risk management uses both—don't mix!
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: How do you detect if Girsanov is numerically unstable?  
>   **A**: Monitor weight concentration: effective sample size $N_{\text{eff}} = (\sum Z_T)^2/\sum Z_T^2$ much smaller than `N_{paths}` means most paths carry negligible weight; compute weights in log-space to avoid overflow/underflow
> - **Q**: What if you need to use ℙ and ℚ together (e.g., for hedging simulation)?  
>   **A**: Simulate under ℙ, compute Z_T for each path, use Z_T-weighted average for ℚ-prices; or simulate ℚ directly and track cumulative returns under ℙ separately
> - **Q**: Can Girsanov handle jumps (e.g., Merton model)?  
>   **A**: No—standard Girsanov only for continuous processes; jump measure changes require Girsanov-for-Lévy (more complex, Ch 19/20)
>
> **✓ Sanity Checks** (Do This at the Board):
> - Verify 𝔼[Z_T] ≈ 1: Compute ∑Z_T/N_paths; it should be close to 1 within Monte Carlo standard error; if not, there is a bug or the martingale condition fails
> - Check correlation preservation: For multi-asset, compute sample Corr(W̃ᵢ,W̃ⱼ) from ℚ-paths; must match input ρᵢⱼ
> - Forward price test: 𝔼ℚ[S_T] should equal `S_0\,e^{rT}` (or `S_0\,e^{(r-q)T}` with dividends); large systematic deviation indicates a drift/convention error
> - Volatility check (not Var(S_T)): the **diffusion coefficient / quadratic variation** is measure-invariant; for GBM, verify `Var(\log S_T)` is close to `σ^2T` under both ℙ and ℚ
>
> **⚠️ Production Gotcha**: The most painful failures usually come from **stacking** small mistakes: long tenor + weight concentration + mis-handled correlation + missing dividend/quanto/numeraire drift adjustments. Practical habit: unit-test each dimension in isolation (weights/ESS, correlation, forwards, analytical benchmarks like Black–Scholes and Margrabe) before trusting a large multi-asset pricer.

---

## Section 14.8: Capstone Example - Digital Option End-to-End

This section consolidates everything we've learned with one comprehensive end-to-end worked example. Common pitfalls and misconceptions are catalogued in §14.7.3, in the Production Gotcha boxes throughout the chapter, and in the Quick Reference Card below.

### 🟡 14.8.1: Capstone Example - Digital (Binary) Option

**What is a digital option?** A cash-or-nothing binary option pays a fixed amount `B` if the stock finishes above strike `K`, and nothing otherwise:

$$\Phi_T = B \cdot \mathbf{1}_{S_T \gt K}$$

This is a classic "discontinuous payoff" where small changes in `S_T` near `K` cause discrete jumps in payoff - perfect for testing our understanding of measure changes.

**Market setup**:
- Current stock price: `S_0 = 100`
- Volatility: σ = 30% per year
- Real-world drift: μ = 12% per year
- Risk-free rate: `r = 5\%` per year
- Maturity: `T = 0.5` years (6 months)
- Strike: `K = 105`
- Binary payoff: `B = 10` if `S_T > K`, else \$0

**Step 1: Analytical Pricing Under ℚ**

Under the risk-neutral measure, `S_t` follows:

$$dS_t = r S_t dt + \sigma S_t dW_t^{\mathbb{Q}}$$

Therefore:

$$S_T = S_0 \exp\left[\left(r - \frac{\sigma^2}{2}\right)T + \sigma W_T^{\mathbb{Q}}\right]$$

The digital option value is:

$$V_0 = e^{-rT} \mathbb{E}^{\mathbb{Q}}[B \cdot \mathbf{1}_{S_T \gt K}] = e^{-rT} B \cdot \mathbb{Q}(S_T \gt K)$$

We need `ℚ(S_T > K)`. Since $W_T^{\mathbb{Q}} \sim \mathcal{N}(0, T)$:

$$\mathbb{Q}(S_T \gt K) = \mathbb{Q}\left(W_T^{\mathbb{Q}} \gt \frac{\ln(K/S_0) - (r - \frac{\sigma^2}{2})T}{\sigma\sqrt{T}}\right)$$

Let:

$$d = \frac{\ln(S_0/K) + (r - \frac{\sigma^2}{2})T}{\sigma\sqrt{T}}$$

Then:

$$\mathbb{Q}(S_T \gt K) = \Phi(d)$$

where Φ is the standard normal CDF.

**Numerical calculation**:

$$d = \frac{\ln(100/105) + (0.05 - 0.5 \cdot 0.09) \cdot 0.5}{0.30 \sqrt{0.5}} = \frac{-0.04879 + 0.00250}{0.2121} = \frac{-0.04629}{0.2121} = -0.2182$$

$$\mathbb{Q}(S_T \gt K) = \Phi(-0.2182) = 0.4137$$

$$V_0 = e^{-0.05 \cdot 0.5} \cdot 10 \cdot 0.4137 = 0.9753 \cdot 4.137 = 4.035$$

**Step 2: Monte Carlo Under ℚ**

```python
import numpy as np
from scipy.stats import norm

# Parameters
S0, K, B = 100.0, 105.0, 10.0
mu, sigma, r, T = 0.12, 0.30, 0.05, 0.5

# Analytical formula
d = (np.log(S0/K) + (r - 0.5*sigma**2)*T) / (sigma*np.sqrt(T))
prob_Q_analytical = norm.cdf(d)
price_analytical = np.exp(-r*T) * B * prob_Q_analytical

print("=" * 70)
print("DIGITAL OPTION PRICING - COMPREHENSIVE EXAMPLE")
print("=" * 70)
print(f"\nMarket Setup:")
print(f"  S₀ = ${S0:.2f}, K = ${K:.2f}, Binary payoff = ${B:.2f}")
print(f"  μ = {mu:.1\%}, σ = {sigma:.1\%}, r = {r:.1\%}, T = {T} years")
print(f"\nPayoff: Φ = ${B:.2f} if S_T > ${K:.2f}, else \$0")

print("\n" + "-" * 70)
print("METHOD 1: Analytical Formula")
print("-" * 70)
print(f"d = {d:.4f}")
print(f"Φ(d) = ℚ(S_T > K) = {prob_Q_analytical:.4f} = {prob_Q_analytical*100:.2f}\%")
print(f"Price = e^(-rT) · B · Φ(d) = ${price_analytical:.4f}")

# Monte Carlo under Q
N = 500_000
np.random.seed(42)

Z_Q = np.random.normal(size=N)
WT_Q = Z_Q * np.sqrt(T)
ST_Q = S0 * np.exp((r - 0.5*sigma**2)*T + sigma*WT_Q)
payoff_Q = B * (ST_Q > K).astype(float)
price_MC_Q = np.exp(-r*T) * payoff_Q.mean()
stderr_Q = np.exp(-r*T) * payoff_Q.std() / np.sqrt(N)
prob_MC_Q = (ST_Q > K).mean()

print("\n" + "-" * 70)
print("METHOD 2: Monte Carlo Under Q")
print("-" * 70)
print(f"Simulations: {N:,}")
print(f"Mean S_T: ${ST_Q.mean():.2f} (theory: ${S0*np.exp(r*T):.2f})")
print(f"Std S_T: ${ST_Q.std():.2f}")
print(f"Fraction S_T > K: {prob_MC_Q:.4f} = {prob_MC_Q*100:.2f}\%")
print(f"Price = ${price_MC_Q:.4f} ± ${1.96*stderr_Q:.4f}")
print(f"Agreement with analytical: {abs(price_MC_Q - price_analytical):.4f} " + 
      f"({abs(price_MC_Q - price_analytical)/stderr_Q:.2f}σ)")

# Method 3: Simulation under P with reweighting
theta = (mu - r) / sigma
Z_P = np.random.normal(size=N)
WT_P = Z_P * np.sqrt(T)
ST_P = S0 * np.exp((mu - 0.5*sigma**2)*T + sigma*WT_P)
ZT = np.exp(-theta*WT_P - 0.5*theta**2*T)
payoff_P = B * (ST_P > K).astype(float)
weighted_payoff = ZT * payoff_P
price_MC_P = np.exp(-r*T) * weighted_payoff.mean()
stderr_P = np.exp(-r*T) * weighted_payoff.std() / np.sqrt(N)
prob_MC_P_raw = (ST_P > K).mean()
prob_MC_P_weighted = (ZT * (ST_P > K).astype(float)).mean()

print("\n" + "-" * 70)
print("METHOD 3: Monte Carlo Under P with Reweighting")
print("-" * 70)
print(f"Market price of risk: θ = (μ - r)/σ = {theta:.4f}")
print(f"Mean S_T under P: ${ST_P.mean():.2f} (theory: ${S0*np.exp(mu*T):.2f})")
print(f"Raw fraction S_T > K (under P): {prob_MC_P_raw:.4f} = {prob_MC_P_raw*100:.2f}\%")
print(f"  ↑ This is WRONG - ignores measure change!")
print(f"Weighted probability (under Q): {prob_MC_P_weighted:.4f} = {prob_MC_P_weighted*100:.2f}\%")
print(f"  ↑ This is CORRECT - accounts for Z_T")
print(f"Mean Z_T: {ZT.mean():.6f} (should be ≈ 1.0)")
print(f"Price = ${price_MC_P:.4f} ± ${1.96*stderr_P:.4f}")
print(f"Agreement with analytical: {abs(price_MC_P - price_analytical):.4f} " + 
      f"({abs(price_MC_P - price_analytical)/stderr_P:.2f}σ)")

# Comparison table
print("\n" + "=" * 70)
print("FINAL COMPARISON")
print("=" * 70)
print(f"{'Method':<35} {'Price':<15} {'Prob(S_T > K)':<15}")
print("-" * 70)
print(f"{'Analytical (Closed-Form)':<35} ${price_analytical:<14.4f} {prob_Q_analytical:<14.4f}")
print(f"{'Monte Carlo under Q':<35} ${price_MC_Q:<14.4f} {prob_MC_Q:<14.4f}")
print(f"{'Monte Carlo under P (reweighted)':<35} ${price_MC_P:<14.4f} {prob_MC_P_weighted:<14.4f}")
print("-" * 70)
print(f"{'Monte Carlo under P (RAW - WRONG)':<35} {'N/A':<15} {prob_MC_P_raw:<14.4f}")
print("=" * 70)

print("\n💡 Key Insight:")
print(f"   Under P, {prob_MC_P_raw*100:.1f}% of paths exceed K (too high due to μ = {mu:.1%})")
print(f"   Under Q (correct), only {prob_Q_analytical*100:.1f}% exceed K")
print(f"   Difference: {(prob_MC_P_raw - prob_Q_analytical)*100:.1f} percentage points!")
print(f"   This is why we MUST use Z_T or simulate directly under Q.")
```

**Output**:
```
======================================================================
DIGITAL OPTION PRICING - COMPREHENSIVE EXAMPLE
======================================================================

Market Setup:
  S₀ = \$100.00, K = $105.00, Binary payoff = $10.00
  μ = 12.0%, σ = 30.0%, r = 5.0%, T = 0.5 years
Payoff: Φ = \$10.00 if S_T > $105.00, else $0

----------------------------------------------------------------------
METHOD 1: Analytical Formula
----------------------------------------------------------------------
d = -0.2182
Φ(d) = ℚ(S_T > K) = 0.4137 = 41.37%
Price = e^(-rT) · B · Φ(d) = \$4.0347

----------------------------------------------------------------------
METHOD 2: Monte Carlo Under Q
----------------------------------------------------------------------
Simulations: 500,000
Mean S_T: $102.52 (theory: $102.53)
Std S_T: \$22.00
Fraction S_T > K: 0.4134 = 41.34%
Price = $4.0314 ± $0.0043
Agreement with analytical: 0.0033 (0.76σ)

----------------------------------------------------------------------
METHOD 3: Monte Carlo Under P with Reweighting
----------------------------------------------------------------------
Market price of risk: θ = (μ - r)/σ = 0.2333
Mean S_T under P: $106.17 (theory: $106.18)
Raw fraction S_T > K (under P): 0.4774 = 47.74%
  ↑ This is WRONG - ignores measure change!
Weighted probability (under Q): 0.4131 = 41.31%
  ↑ This is CORRECT - accounts for Z_T
Mean Z_T: 1.000001 (should be ≈ 1.0)
Price = $4.0289 ± $0.0066
Agreement with analytical: 0.0058 (0.87σ)

======================================================================
FINAL COMPARISON
======================================================================
Method                              Price           Prob(S_T > K)  
----------------------------------------------------------------------
Analytical (Closed-Form)            \$4.0347         0.4137        
Monte Carlo under Q                 \$4.0314         0.4134        
Monte Carlo under P (reweighted)    \$4.0289         0.4131        
----------------------------------------------------------------------
Monte Carlo under P (RAW - WRONG)   N/A             0.4774        
======================================================================

💡 Key Insight:
   Under P, 47.7% of paths exceed K (too high due to μ = 12.0%)
   Under Q (correct), only 41.4% exceed K
   Difference: 6.4 percentage points!
   This is why we MUST use Z_T or simulate directly under Q.

```
---

<a id="quick-reference-card-chapter-14-change-of-measure-girsanov-theorem"></a>

## 📋 Quick Reference Card — Chapter 14: Change of Measure & Girsanov Theorem

### 🎯 Five Must-Knows

1. **Girsanov Theorem**: Under ℚ with $\frac{d\mathbb{Q}}{d\mathbb{P}} = \mathcal{E}(-\int \theta_s dW_s^{\mathbb{P}})$, process $W_t^{\mathbb{Q}} = W_t^{\mathbb{P}} + \int_0^t \theta_s ds$ is a ℚ-Brownian motion  
   Enables change from real-world to risk-neutral measure; drift changes, diffusion unchanged → See [§14.3](#section-14-3-girsanov-theorem---statement-and-intuition)

2. **Radon-Nikodym Derivative**: $Z_t = \frac{d\mathbb{Q}}{d\mathbb{P}}\bigg|_{\mathcal{F}_t} = \mathcal{E}(-\int_0^t \theta_s dW_s) = \exp\left(-\int_0^t \theta_s dW_s - \frac{1}{2}\int_0^t \theta_s^2 ds\right)$  
   Stochastic exponential; `Z_t` is a martingale under ℙ (Novikov condition) → See [§14.2](#section-14-2-equivalent-measures-and-radon-nikodym)

3. **Novikov Condition**: If $\mathbb{E}^{\mathbb{P}}[\exp(\frac{1}{2}\int_0^T \theta_s^2 ds)] \lt \infty$, then `Z_t` is a true martingale  
   Ensures ℚ is a probability measure (integrates to 1) → See [§14.4](#section-14-4-novikov-condition-and-when-girsanov-works)

4. **Cameron-Martin-Girsanov**: Drift can be added/removed by measure change; diffusion coefficient is invariant  
   Key for risk-neutral pricing: change drift from μ to `r` → See [§14.3](#section-14-3-girsanov-theorem---statement-and-intuition)

5. **Risk-Neutral Measure**: ℚ where discounted asset price is a martingale: `e^{-rt}S_t` is ℚ-martingale  
   Under ℚ, stock drifts at `r` (not μ); enables pricing as $V_0 = e^{-rT}\mathbb{E}^{\mathbb{Q}}[\text{Payoff}]$ → See [§14.5](#section-14-5-applications-of-girsanov-theorem)

---

### ⚠️ Three Common Pitfalls

1. **Forgetting the $-\frac{1}{2}\int \theta_s^2 ds$ term in `Z_t`**: Comes from Itô's lemma when exponentiating  
   → **Fix**: Use stochastic exponential formula, not ordinary exponential

2. **Assuming any measure change preserves Brownian motion**: Only drift changes, diffusion unchanged  
   → **Fix**: Girsanov changes drift `dW → dW + θ dt`; quadratic variation stays `dt`

3. **Not checking Novikov condition**: Without it, `Z_T` may not integrate to 1  
   → **Fix**: Verify $\mathbb{E}[\exp(\frac{1}{2}\int \theta^2 ds)] \lt \infty$ before applying Girsanov

---

### 💡 Three Interview Questions

1. **State Girsanov's theorem.**  
   **Answer**: If the stochastic exponential `Z_t = ℰ(-∫ θ_s dW_s^ℙ)` is a true martingale, then under ℚ defined by dℚ/dℙ = Z_T, the shifted process `W_t^ℚ = W_t^ℙ + ∫_0^t θ_s ds` is a Brownian motion. Allows drift changes via measure change.

2. **How does Girsanov enable risk-neutral pricing?**  
   **Answer**: Under real-world ℙ, stock has drift μ. Choose θ = (μ-r)/σ; then under ℚ the drift becomes `r` (risk-free rate) and discounted stock `e^{-rt}S_t` is a ℚ-martingale, enabling pricing by expectation.

3. **What is the Novikov condition and why do we need it?**  
   **Answer**: Novikov requires `𝔼ℙ[exp(½ ∫_0^T θ_s² ds)] < ∞`; when it holds, the Radon-Nikodym density `Z_T` is a true martingale (not just local), so ℚ is a valid probability measure.

---

### ✓ Two Production Checks

1. **Martingale Property**: Under ℚ, verify `𝔼ℚ[e^{-r(T-t)} S_T | ℱ_t] = e^{-r(T-t)} S_t`. If violated, the measure change is incorrectly implemented.

2. **Novikov Verification (sufficient condition)**: Check `𝔼[exp(½ ∫_0^T θ_s² ds)] < ∞`. A.s. finiteness of `∫_0^T θ_s² ds` is necessary for the exponential to make sense, but not sufficient to guarantee `Z_t` is a true martingale.

---

### 🔗 Related Chapters

- [Ch 3: Measure Theory](ch03_measure_theory_probability_spaces.md) — Radon-Nikodym theorem foundation
- [Ch 15: Risk-Neutral Pricing](ch15_risk_neutral_pricing_fundamental_theorems.md) — Applications of Girsanov to arbitrage-free pricing
- [Ch 11: Black-Scholes](ch11_black_scholes_model_via_replication.md) — Risk-neutral measure makes drift vanish

---

**Print-Friendly**: This card designed for single-page printing or mobile reference.

---

## References

- Papanicolaou — *Introduction to Stochastic Differential Equations for Finance*: Girsanov theorem and the equivalent martingale measure for GBM.
- Duffie — *Dynamic Asset Pricing Theory*: measure changes in asset pricing; Novikov as a sufficient condition for Girsanov.
- Klebaner — *Introduction to Stochastic Calculus with Applications*: change of Wiener measure, stochastic exponentials, and Novikov-style martingale conditions.
- Grzelak & Oosterlee — *Mathematical Modeling and Computation in Finance*: correlated Brownian motion construction (Cholesky) and multi-dimensional SDE examples.
- Glasserman — *Monte Carlo Methods in Financial Engineering*: Novikov condition as a practical sufficient criterion; implications for simulation.
- *Interest Rate Modeling* (MCP library) — Girsanov in term-structure models; drift adjustments and measure/numeraire changes.

## Exercises

The exercises in this chapter are designed to build your understanding progressively from discrete measure changes to advanced continuous-time applications. They are organized into seven parts to manage complexity and provide focused practice.

### 🎯 Exercise Overview

**Level 1: Foundation (Exercises 14.1-14.3)**
- **14.1**: Equivalent measures in finite spaces - understand the basic concept
- **14.2**: Change-of-measure formula - learn the fundamental relationship  
- **14.3**: Binomial tree pricing - apply measure changes to option pricing

**Level 2: Continuous Foundations (Exercises 14.4-14.6)**
- **14.4**: Multi-period binomial trees - extend to multiple time steps
- **14.5**: Normal distribution shifts - understand drift transformations
- **14.6**: Martingale property verification - prove density processes are martingales

**Level 3: Girsanov Theorem (Exercises 14.7-14.10)**
- **14.7**: Derive the -½θ²t term - understand where it comes from
- **14.8**: Verify Brownian motion under Q - prove the transformation works
- **14.9**: Market price of risk - connect to financial intuition
- **14.10**: Stochastic exponential - master the Doléans-Dade formula

**Level 4: Validity & Conditions (Exercises 14.11-14.12)**
- **14.11**: Novikov condition - understand when Girsanov works
- **14.12**: Counterexamples - see what happens when conditions fail

**Level 5: Financial Applications (Exercises 14.13-14.15)**
- **14.13**: Black-Scholes derivation - use measure change to price options
- **14.14**: Digital options - apply to binary payoffs
- **14.15**: Change of numeraire - extend to different reference assets

**Level 6: Advanced Topics (Exercises 14.16-14.17)**
- **14.16**: Multi-dimensional Girsanov - handle multiple assets
- **14.17**: Path-dependent options - apply to exotic derivatives

**Level 7: Implementation (Exercises 14.18-14.20)**
- **14.18**: Monte Carlo implementation - code the measure change
- **14.19**: Numerical validation - verify theoretical results
- **14.20**: Performance comparison - compare different methods

---
## Solutions

### Solution File Organization
- **[Part A: Exercises 14.1-14.3 →](../solutions/ch14_solutions_a.md)** - Discrete Foundations & Basic Measure Changes
- **[Part B: Exercises 14.4-14.6 →](../solutions/ch14_solutions_b.md)** - Radon-Nikodym Derivatives & Density Processes  
- **[Part C: Exercises 14.7-14.10 →](../solutions/ch14_solutions_c.md)** - Girsanov Theorem Derivation & Applications
- **[Part D: Exercises 14.11-14.12 →](../solutions/ch14_solutions_d.md)** - Novikov Condition and Validity
- **[Part E: Exercises 14.13-14.15 →](../solutions/ch14_solutions_e.md)** - Applications to Option Pricing
- **[Part F: Exercises 14.16-14.17 →](../solutions/ch14_solutions_f.md)** - Advanced Topics & Multi-dimensional Cases
- **[Part G: Exercises 14.18-14.20 →](../solutions/ch14_solutions_g.md)** - Computational Implementation & Monte Carlo


### 💡 Learning Strategy

1. **Start with Part A** - Build intuition with discrete examples
2. **Progress sequentially** - Each part builds on the previous
3. **Focus on intuition first** - Don't get lost in technical details
4. **Practice the financial applications** - Connect theory to practice
5. **Use the computational exercises** - Verify your understanding with code

### 🔗 Prerequisites

- **Chapter 3**: Measure theory and probability spaces (Radon-Nikodym theorem)
- **Chapter 6**: Martingales (martingale representation, tower property)
- **Chapter 7**: Brownian motion fundamentals
- **Chapter 8**: Stochastic integration (Itô integrals)
- **Chapter 10**: Stochastic differential equations
- **Chapter 11**: Black-Scholes via replication (for applications)

### 📖 Cross-References

- **Next Chapter**: [Chapter 15: Risk-Neutral Pricing & Fundamental Theorems →](ch15_risk_neutral_pricing_fundamental_theorems.md)
- **Previous Chapter**: [Chapter 13: American Options & Early Exercise →](ch13_american_options_early_exercise.md)
- **Chapter Outline**: [Complete Chapter Outline →](CHAPTER_OUTLINE.md)
