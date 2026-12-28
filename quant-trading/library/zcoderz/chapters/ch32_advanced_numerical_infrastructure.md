# Chapter 32: Advanced Numerical Infrastructure

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 31](ch31_numerical_methods_and_applied_mathematics.md) | [💡 Solutions A](../solutions/ch32_solutions_a.md) · [B](../solutions/ch32_solutions_b.md) · [C](../solutions/ch32_solutions_c.md)

**⏱️ Reading Time**: 6-7 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐⭐☆☆ (infrastructure concepts motivated by real needs)
- Mathematical: ⭐⭐⭐☆☆ (algorithmic complexity, control theory basics)
- Implementation: ⭐⭐⭐⭐⭐ (production-grade systems with GPU acceleration)
- Production: ⭐⭐⭐⭐⭐ (computational infrastructure is everything at scale)

**🎯 Career Relevance**: 
- **Quant Researcher**: Useful - Understanding computational constraints and possibilities
- **Quant Trader**: Useful - Latency awareness and performance requirements
- **Quant Developer**: Essential - Building high-performance production infrastructure
- **Model Risk**: Important - Validating computational accuracy and numerical stability

**Prerequisites**: 
- Ch 31: Numerical Methods (baseline algorithms and theory)

**After this chapter, you can claim on your CV**:
- "Built high-performance computational infrastructure with parallel processing, GPU acceleration, and algorithmic differentiation"
- "Implemented automatic differentiation (AAD) for fast Greeks computation at portfolio scale with tape-based adjoints"

---

## Learning Objectives

By the end of this chapter, you will be able to:

- **Implement stable linear algebra routines** for implicit PDE solvers, including Thomas algorithm for tridiagonal systems, preconditioned conjugate gradient, and floating-point stability techniques (Concept IDs ``–``, ``–``)
- **Solve stochastic control problems** via discrete dynamic programming, continuous HJB equations, Almgren–Chriss optimal execution, and Merton portfolio optimization (``–``, ``–``)
- **Quantify tail risk rigorously** using extreme value theory (GEV, GPD), tail dependence coefficients, and coherent risk measures (ES vs VaR) for capital/limits and model risk reporting (``–``, ``–``)
- **Price options at scale** using Carr–Madan FFT, COS methods, and Fourier transform techniques with proper error control for real-time calibration (``–``, ``–``)
- **Compute portfolio Greeks efficiently** via algorithmic differentiation (AAD), implementing reverse-mode adjoints with checkpointing for XVA desks (``–``)
- **Solve American option problems** by formulating as linear complementarity problems (LCPs) and implementing projected SOR with convergence diagnostics (``–``)

**Prerequisites:** This chapter builds directly on Chapter 31 (§31.1 PDE Theory, §31.2 Stability & Convergence, §31.3 Monte Carlo, §31.4 Interpolation, §31.5 Optimization). You should be comfortable with the core numerical methods before tackling this advanced infrastructure.

---

<a name="fast-path-read-this-first"></a>
## Fast Path (Read This First)

If you're self-studying, do this in one sitting:

- Skim the **Overview** and the **Concept Map**, then jump to **§32.1.1** + **§32.1.8** (solver invariants + validation toolkit).
- For stochastic control, read **§32.2.1** + **§32.2.3** first; treat HJB as “dynamic programming in continuous time” and keep **viscosity solutions** (**§32.2.4**) as the non-smooth safety net.
- For tail risk, start with **§32.3.2** + Worked Example **32.3.1** (POT/GPD). Keep sign conventions straight: define *losses* before fitting tails. Then read **§32.3.6** + Worked Example **32.3.3** (why VaR can fail subadditivity and ES behaves better).
- For transform pricing, focus on **§32.4.2** + **§32.4.6**: treat $(\alpha, N, \Delta u)$ as an **error budget** design problem (truncation, aliasing, discretization, damping bias), and always sanity-check against a benchmark.
- For AAD, read **§32.5.1–§32.5.2** and **§32.5.4**: reverse mode scales well for “many-input, one-output” pricing, but discontinuities and solver loops are where implementations fail.
- For Americans, read **§32.6.1–§32.6.4**: the LCP formulation tells you what constraints must hold; PSOR works when your discretization preserves monotonicity/M-matrix structure and you run diagnostics.
- Use the **Quick Reference Card** at the end for recall, then do **Exercises 32.1, 32.5, 32.11, 32.12** to integrate linear algebra + tail risk + FFT + AAD.

---

## Table of Contents

- [Fast Path (Read This First)](#fast-path-read-this-first)
- [Overview](#overview)
- [Section 32.1: Numerical Linear Algebra](#section-32-1-numerical-linear-algebra)
  - [32.1.0 Motivation & Production Reminder](#section-32-1-0-motivation-production-reminder)
  - [32.1.1 Tridiagonal Systems — Thomas Algorithm (``–``)](#section-32-1-1-tridiagonal-systems-thomas-algorithm-num-linalg-00)
  - [32.1.2 LU Decomposition & Pivoting (``–``)](#section-32-1-2-lu-decomposition-pivoting-num-linalg-003num-linalg)
  - [32.1.3 Iterative Methods — Jacobi, Gauss–Seidel, SOR (``–``)](#section-32-1-3-iterative-methods-jacobi-gaussseidel-sor-num-linal)
  - [32.1.4 Krylov Solvers: CG vs BiCGSTAB (``–``)](#section-32-1-4-krylov-solvers-cg-vs-bicgstab-num-linalg-008num-li)
  - [32.1.5 Preconditioning Strategies (``–``)](#section-32-1-5-preconditioning-strategies-num-linalg-011num-linal)
  - [32.1.6 Floating-Point Stability (``–``)](#section-32-1-6-floating-point-stability-floating-point-001floatin)
  - [32.1.7 Parallel & Hardware Considerations (``–``)](#section-32-1-7-parallel-hardware-considerations-parallel-001paral)
  - [32.1.8 Production Validation Toolkit (``–``)](#section-32-1-8-production-validation-toolkit-num-linalg-013num-li)
  - [Section 32.1 Summary & Mini-Glossary](#section-32-1-summary-mini-glossary)
- [Section 32.2: Stochastic Control & Dynamic Programming](#section-32-2-stochastic-control-dynamic-programming)
  - [32.2.0 Motivation & Desk Story](#section-32-2-0-motivation-desk-story)
  - [32.2.1 Discrete-Time Dynamic Programming (``–``)](#section-32-2-1-discrete-time-dynamic-programming-dyn-prog-001dyn-)
  - [32.2.2 Continuous-Time Control Setup (``–``)](#section-32-2-2-continuous-time-control-setup-stoch-ctrl-001stoch-)
  - [32.2.3 Hamilton–Jacobi–Bellman Equation (``–``)](#section-32-2-3-hamiltonjacobibellman-equation-stoch-ctrl-004stoch)
  - [32.2.4 Viscosity Solutions for HJB (``–``)](#section-32-2-4-viscosity-solutions-for-hjb-stoch-ctrl-007stoch-ct)
  - [32.2.5 Almgren–Chriss Optimal Execution (``–``)](#section-32-2-5-almgrenchriss-optimal-execution-stoch-ctrl-009stoc)
  - [32.2.6 Mean-Variance Portfolio Optimization (``–``)](#section-32-2-6-mean-variance-portfolio-optimization-stoch-ctrl-01)
  - [Section 32.2 Summary & Mini-Glossary](#section-32-2-summary-mini-glossary)
- [Section 32.3: Tail Risk & Extreme Value Theory](#section-32-3-tail-risk-extreme-value-theory)
  - [32.3.0 Motivation & Risk Narrative](#section-32-3-0-motivation-risk-narrative)
  - [32.3.1 Extreme Value Distributions (``–``)](#section-32-3-1-extreme-value-distributions-extreme-val-001extreme)
  - [32.3.2 Peaks-Over-Threshold & GPD (``–``)](#section-32-3-2-peaks-over-threshold-gpd-extreme-val-004extreme-va)
  - [32.3.3 Tail Dependence (``–``)](#section-32-3-3-tail-dependence-tail-risk-001tail-risk-002)
  - [32.3.4 Subexponential Distributions (``–``)](#section-32-3-4-subexponential-distributions-tail-risk-003tail-ris)
  - [32.3.5 Large Deviations & Cramér (``–``)](#section-32-3-5-large-deviations-cramér-tail-risk-005tail-risk-006)
  - [32.3.6 Coherent Risk Measures (``–``)](#section-32-3-6-coherent-risk-measures-tail-risk-007tail-risk-008)
  - [Section 32.3 Summary & Mini-Glossary](#section-32-3-summary-mini-glossary)
- [Section 32.4: Fourier & Transform Methods Theory](#section-32-4-fourier-transform-methods-theory)
  - [32.4.0 Motivation & Fast Pricing Narrative](#section-32-4-0-motivation-fast-pricing-narrative)
  - [32.4.1 Fourier Transform Basics (``–``)](#section-32-4-1-fourier-transform-basics-fourier-001fourier-003)
  - [32.4.2 Carr–Madan Framework (``–``)](#section-32-4-2-carrmadan-framework-fourier-004fourier-006)
  - [32.4.3 COS Method (``–``)](#section-32-4-3-cos-method-cos-001cos-003)
  - [32.4.4 Analytic Strips & Paley–Wiener (``–``)](#section-32-4-4-analytic-strips-paleywiener-fourier-007fourier-008)
  - [32.4.5 Quadrature for Oscillatory Integrals (``–``)](#section-32-4-5-quadrature-for-oscillatory-integrals-fourier-009fo)
  - [32.4.6 Aliasing, Truncation & Error Control (``–``)](#section-32-4-6-aliasing-truncation-error-control-fourier-011fouri)
  - [Section 32.4 Summary & Mini-Glossary](#section-32-4-summary-mini-glossary)
- [Section 32.5: Algorithmic Differentiation & Adjoint Methods](#section-32-5-algorithmic-differentiation-adjoint-methods)
  - [32.5.0 Motivation & Greeks Narrative](#section-32-5-0-motivation-greeks-narrative)
  - [32.5.1 Forward vs Reverse Mode (``–``)](#section-32-5-1-forward-vs-reverse-mode-aad-001aad-002)
  - [32.5.2 Adjoint Method & Checkpointing (``–``)](#section-32-5-2-adjoint-method-checkpointing-aad-003aad-004)
  - [32.5.3 Differentiation Through Solvers (``–``)](#section-32-5-3-differentiation-through-solvers-aad-005aad-006)
  - [32.5.4 Handling Discontinuities (``)](#section-32-5-4-handling-discontinuities-aad-007)
  - [32.5.5 Validation & Testing (``)](#section-32-5-5-validation-testing-aad-008)
  - [Section 32.5 Summary & Mini-Glossary](#section-32-5-summary-mini-glossary)
- [Section 32.6: LCP & PSOR Convergence](#section-32-6-lcp-psor-convergence)
  - [32.6.0 Motivation & Solver Narrative](#section-32-6-0-motivation-solver-narrative)
  - [32.6.1 LCP Formulation (``–``)](#section-32-6-1-lcp-formulation-lcp-psor-001lcp-psor-002)
  - [32.6.2 PSOR Algorithm (``–``)](#section-32-6-2-psor-algorithm-lcp-psor-003lcp-psor-004)
  - [32.6.3 Penalty & Regularization Methods (``–``)](#section-32-6-3-penalty-regularization-methods-lcp-psor-005lcp-pso)
  - [32.6.4 Monotonicity & Stability Checks (``)](#section-32-6-4-monotonicity-stability-checks-lcp-psor-007)
  - [32.6.5 Practical Diagnostics & Benchmarks (``)](#section-32-6-5-practical-diagnostics-benchmarks-lcp-psor-008)
  - [Section 32.6 Summary & Mini-Glossary](#section-32-6-summary-mini-glossary)
- [Chapter 32 Summary](#chapter-32-summary)
- [📋 Quick Reference Card](#quick-ref-32)
- [References](#references)
- [Exercises](#exercises)
  - [How to use these exercises (guidance and expectations)](#how-to-use-these-exercises-guidance-and-expectatio)
  - [Foundational Exercises (1-5)](#foundational-exercises-1-5)
  - [Applied Exercises (6-12)](#applied-exercises-6-12)
  - [Advanced Synthesis Exercises (13-20)](#advanced-synthesis-exercises-13-20)
- [Solutions](#solutions)

---

**Concept Map: Stochastic Control & HJB Equation**

```
                    STOCHASTIC CONTROL PROBLEM
                (Maximize expected utility J(x,t))
                              |
                    Find optimal strategy π*(t)
                              |
                              ↓
              ══════════════════════════════════════════
                    HAMILTON-JACOBI-BELLMAN (HJB)
              ══════════════════════════════════════════
                              |
          ∂V/∂t + sup[ℒᵖV + f(x,π)] = 0
                    π
                              |
              V(x,t) = Value function (optimal expected cost-to-go)
              ℒᵖ = Infinitesimal generator under policy π
                              |
              ┌───────────────┴───────────────┐
              |                               |
        VERIFICATION           DISCRETE-TIME
        THEOREM                DYNAMIC PROGRAMMING
              |                               |
      Smooth solution         Bellman equation:
      → optimal control       Vₜ = max E[r + γVₜ₊₁]
              |                               |
              └───────────────┬───────────────┘
                              |
                              ↓
              ══════════════════════════════════════════
                    APPLICATIONS IN FINANCE
              ══════════════════════════════════════════
                              |
      ┌───────────────────────┼───────────────────────┐
      |                       |                       |
  MERTON PORTFOLIO      ALMGREN-CHRISS         AMERICAN OPTIONS
  OPTIMIZATION          EXECUTION              (Free Boundary)
      |                       |                       |
  Max E[U(Wealth)]      Min: Impact + Risk     Exercise boundary
      |                       |                   via LCP
  HJB gives               HJB gives              PSOR solver
  optimal weights         optimal trajectory      |
      |                       |                   V = max(Payoff,
      ↓                       ↓                    Continuation)
  π* = μ-r / (γσ²)      Trade rate trajectory       |
  (Constant rebalance)    (Square-root law)      Solve iteratively
```

**Key Insights**:
1. **HJB**: PDE for optimal control (maximize expected utility)
2. **Dynamic Programming**: Discrete-time Bellman recursion
3. **Merton**: Optimal portfolio weights (closed-form for power utility)
4. **Almgren-Chriss**: Optimal execution (balance market impact vs risk)
5. **LCP for Americans**: Exercise boundary as complementarity problem

**Interview**: "How do you solve stochastic control?" → HJB PDE or discrete DP

---


<a name="overview"></a>
## Overview

This chapter presents production-grade numerical infrastructure for quantitative finance: stable linear algebra, stochastic control, tail risk (EVT), Fourier pricing, algorithmic differentiation, and LCP/PSOR solvers—building directly on Chapter 31.


<a name="section-32-1-numerical-linear-algebra"></a>
## Section 32.1: Numerical Linear Algebra

> **Tone**: Linear algebra is the workhorse—every implicit solver and calibration routine depends on it.
<a name="section-32-1-0-motivation-production-reminder"></a>
### 32.1.0 Motivation & Production Reminder

> **🎯 Numerical Pain Point**  
> Implicit PDE timesteps and PSOR iterations hinge on solving large sparse systems quickly and stably. Floating-point mishandling can ruin Monte Carlo aggregates.

- **Scenario**: PDE solver uses tridiagonal matrices (Thomas algorithm), while PSOR uses SOR iteration; calibration Jacobians require LU/CG.
- **Validation Requirement**: Provide solver choice rationale, condition number monitoring, and floating-point safeguards.

Concept IDs: ``–``, ``–``, ``–``.

---

<a name="section-32-1-1-tridiagonal-systems-thomas-algorithm-num-linalg-00"></a>
### 32.1.1 Tridiagonal Systems — Thomas Algorithm (``–``)

```
for i = 2..n:
    m = a_i / b_{i-1}
    b_i = b_i - m * c_{i-1}
    d_i = d_i - m * d_{i-1}

x_n = d_n / b_n
for i = n-1..1:
    x_i = (d_i - c_i * x_{i+1}) / b_i
```

- Requires diagonal dominance or positive pivots; monitor b_i for near-zero values.
- Periodic boundaries handled via Sherman–Morrison correction.
- Used in implicit FDM (Ch 17) and spline solves (§31.4.1).

#### Worked Example 32.1.1: Thomas Algorithm for Crank–Nicolson Black–Scholes Step

> **🎯 Why This Matters**  
> Every implicit PDE timestep in production code solves a tridiagonal system. The Thomas algorithm is O(n) and stable when the matrix is diagonally dominant—which Crank–Nicolson guarantees under standard conditions.

**Setup**: Price a European call option on one implicit timestep using Crank–Nicolson discretization of the Black–Scholes PDE.

**Parameters**:
- Strike K = 100, volatility $\sigma = 0.3$, rate r = 0.05
- Grid: n = 5 interior points, S ∈ [50, 150] with ΔS = 20
- Time: Δt = 0.1 (one timestep from t = 0.9 → t = 1.0)
- Boundary conditions: V(S_min, t) = 0, V(S_max, t) = S_max - K exp(-r (T - t))

Grid consistency note:
- With ΔS = 20 and 5 interior nodes starting from 50, interior spots are 70, 90, 110, 130, 150. Ensure boundary nodes lie outside the interior set: either set S_max = 170 (maintain 5 interiors) or use 4 interiors 70, 90, 110, 130 with S_max = 150. The implementation below follows the standard tridiagonal layout; adjust boundary contributions consistently with your choice.

In this worked example we choose S_max = 170 to maintain 5 interior nodes. Boundary terms below use this choice consistently.

**Step 1 — Spatial discretization coefficients**:

For node i with S_i = 50 + 20i, the Crank–Nicolson scheme gives:

$$
-\alpha_i V_{i-1}^{n+1} + (1 + \beta_i) V_i^{n+1} - \gamma_i V_{i+1}^{n+1} = \alpha_i V_{i-1}^n + (1 - \beta_i) V_i^n + \gamma_i V_{i+1}^n
$$

where:

$$
\alpha_i = \frac{\Delta t}{4(\Delta S)^2} \sigma^2 S_i^2 - \frac{\Delta t}{4\Delta S} r S_i,   \gamma_i = \frac{\Delta t}{4(\Delta S)^2} \sigma^2 S_i^2 + \frac{\Delta t}{4\Delta S} r S_i,   \beta_i = \frac{\Delta t}{2} r + \frac{\Delta t}{2(\Delta S)^2} \sigma^2 S_i^2
$$

> **Why these signs?** $\alpha_i$ has a **minus** convection term and $\gamma_i$ has a **plus** convection term because the central difference for $V_S$ pushes value from the upwind side ($S_{i-1}$) to the downwind side ($S_{i+1}$) under positive drift $rS$. The diagonal coefficient $\beta_i$ collects the $-2$ from the second-difference stencil plus the $rV$ discount term, both of which damp the central node.

**Step 2 — Numerical values for tridiagonal system**:

For $i = 1, \ldots, 5$ (interior points), substituting $\sigma = 0.30$, $r = 0.05$, $\Delta t = 0.1$, $\Delta S = 20$:

| i | S_i | $\alpha_i$ | $\beta_i$ | $\gamma_i$ | a_i | b_i | c_i |
|-------|---------|--------------|-------------|--------------|---------|---------|---------|
| 1 | 70 | 0.0232 | 0.0576 | 0.0319 | -0.0232 | 1.0576 | -0.0319 |
| 2 | 90 | 0.0399 | 0.0936 | 0.0512 | -0.0399 | 1.0936 | -0.0512 |
| 3 | 110 | 0.0612 | 0.1386 | 0.0749 | -0.0612 | 1.1386 | -0.0749 |
| 4 | 130 | 0.0869 | 0.1926 | 0.1032 | -0.0869 | 1.1926 | -0.1032 |
| 5 | 150 | 0.1172 | 0.2556 | 0.1359 | -0.1172 | 1.2556 | -0.1359 |

**Step 3 — Right-hand side from previous timestep**:

At t = 1.0 (maturity), terminal payoff: V_i^n = max(S_i - K, 0)

$$
V^n = [0, 0, 10, 30, 50]^T   \text{(interior points)}
$$

Boundary nodes: $V_0^n = \max(50-100,0) = 0$ and $V_6^n = \max(170-100,0) = 70$ (terminal payoff at the boundary spots). At the time we are *solving for* (t = 0.9): $V_0^{n+1} = 0$ (deep OTM stays $\approx 0$) and $V_6^{n+1} = 170 - 100 e^{-0.005} = 70.499$ (deep ITM Dirichlet).

For interior rows i = 2, 3, 4 the RHS is just the explicit half $\alpha_i V_{i-1}^n + (1-\beta_i) V_i^n + \gamma_i V_{i+1}^n$. The two end rows i = 1 and i = 5 also pick up an *implicit* boundary contribution because $V_0^{n+1}$ and $V_6^{n+1}$ are known and get moved from LHS to RHS:

$$
d_1 = \alpha_1 (V_0^{n+1} + V_0^n) + (1-\beta_1) V_1^n + \gamma_1 V_2^n = 0.0232 \cdot 0 + 0.9424 \cdot 0 + 0.0319 \cdot 0 = 0
$$

$$
d_2 = \alpha_2 V_1^n + (1-\beta_2) V_2^n + \gamma_2 V_3^n = 0 + 0 + 0.0512 \cdot 10 = 0.512
$$

$$
d_3 = \alpha_3 V_2^n + (1-\beta_3) V_3^n + \gamma_3 V_4^n = 0 + 0.8614 \cdot 10 + 0.0749 \cdot 30 = 10.862
$$

$$
d_4 = \alpha_4 V_3^n + (1-\beta_4) V_4^n + \gamma_4 V_5^n = 0.0869 \cdot 10 + 0.8074 \cdot 30 + 0.1032 \cdot 50 = 30.250
$$

$$
d_5 = \alpha_5 V_4^n + (1-\beta_5) V_5^n + \gamma_5 (V_6^{n+1} + V_6^n) = 0.1172 \cdot 30 + 0.7444 \cdot 50 + 0.1359 \cdot 140.499 = 59.833
$$

**Step 4 — Thomas algorithm forward sweep**:

```python
# Forward elimination (0-based arrays; a and c have length n-1)
b_mod = [b[0]]
d_mod = [d[0]]

for i in range(1, n):
    m = a[i-1] / b_mod[i-1]
    b_mod.append(b[i] - m * c[i-1])
    d_mod.append(d[i] - m * d_mod[i-1])
```

Numerical forward sweep:
- i=1: $b'_1 = 1.0576$, $d'_1 = 0.000$
- i=2: $m_2 = -0.0399 / 1.0576 = -0.0377$; $b'_2 = 1.0936 - (-0.0377)(-0.0319) = 1.0924$; $d'_2 = 0.512 - (-0.0377)(0) = 0.512$
- i=3: $m_3 = -0.0612 / 1.0924 = -0.0560$; $b'_3 = 1.1386 - (-0.0560)(-0.0512) = 1.1357$; $d'_3 = 10.862 - (-0.0560)(0.512) = 10.891$
- i=4: $m_4 = -0.0869 / 1.1357 = -0.0765$; $b'_4 = 1.1926 - (-0.0765)(-0.0749) = 1.1869$; $d'_4 = 30.250 - (-0.0765)(10.891) = 31.083$
- i=5: $m_5 = -0.1172 / 1.1869 = -0.0987$; $b'_5 = 1.2556 - (-0.0987)(-0.1032) = 1.2454$; $d'_5 = 59.833 - (-0.0987)(31.083) = 62.901$

**Step 5 — Thomas algorithm backward substitution**:

$$
V_5^{n+1} = \frac{d'_5}{b'_5} = \frac{62.901}{1.2454} = 50.506
$$

$$
V_4^{n+1} = \frac{d'_4 - c_4 V_5^{n+1}}{b'_4} = \frac{31.083 - (-0.1032)(50.506)}{1.1869} = \frac{36.295}{1.1869} = 30.580
$$

$$
V_3^{n+1} = \frac{d'_3 - c_3 V_4^{n+1}}{b'_3} = \frac{10.891 - (-0.0749)(30.580)}{1.1357} = \frac{13.181}{1.1357} = 11.606
$$

$$
V_2^{n+1} = \frac{d'_2 - c_2 V_3^{n+1}}{b'_2} = \frac{0.512 - (-0.0512)(11.606)}{1.0924} = \frac{1.106}{1.0924} = 1.013
$$

$$
V_1^{n+1} = \frac{d'_1 - c_1 V_2^{n+1}}{b'_1} = \frac{0 - (-0.0319)(1.013)}{1.0576} = \frac{0.0323}{1.0576} = 0.031
$$

**Step 6 — Validation diagnostics**:

- **Diagonal dominance check**: |b_i| > |a_i| + |c_i| for all i ✓ (e.g., $1.0576 \gt 0.0232 + 0.0319 = 0.0551$, with progressively larger margin at higher S)
- **Pivot monitoring**: All $b'_i \ge 1.0$ → well-conditioned ✓
- **Option price monotonicity**: $V_1 \lt V_2 \lt \cdots \lt V_5$ ✓ (call value increases with spot)
- **Comparison to analytic**: At S = 110, $t = 0.9$, Black–Scholes gives $C \approx 11.24$; our coarse-grid CN value $11.61$ has error $\approx 3.3\\%$. The error shrinks as $O((\Delta S)^2 + (\Delta t)^2)$; halving $\Delta S$ to 10 (and adding nodes) cuts the error to $\sim 0.8\\%$.

**Implementation Note**:

```python
def thomas_algorithm(a, b, c, d):
    """Solve tridiagonal system with Thomas algorithm.
    
    Args:
        a: lower diagonal (length n-1)
        b: main diagonal (length n)
        c: upper diagonal (length n-1)
        d: right-hand side (length n)
    
    Returns:
        x: solution vector
    """
    n = len(b)
    b_mod = np.zeros(n)
    d_mod = np.zeros(n)
    x = np.zeros(n)
    
    # Forward sweep
    b_mod[0] = b[0]
    d_mod[0] = d[0]
    for i in range(1, n):
        m = a[i-1] / b_mod[i-1]
        b_mod[i] = b[i] - m * c[i-1]
        d_mod[i] = d[i] - m * d_mod[i-1]
        
        # Stability check
        if abs(b_mod[i]) < 1e-12:
            raise ValueError(f"Near-zero pivot at index {i}: {b_mod[i]}")
    
    # Backward substitution
    x[n-1] = d_mod[n-1] / b_mod[n-1]
    for i in range(n-2, -1, -1):
        x[i] = (d_mod[i] - c[i] * x[i+1]) / b_mod[i]
    
    return x
```

Indexing and array lengths:
- Lower and upper diagonals `a`, `c` each have length `n-1`; main diagonal `b` and RHS `d` have length `n`.
- The math above uses 1-based indexing for readability; the Python implementation uses 0-based indexing with `a[i-1]`, `c[i-1]` inside the loop.

**Finance Connection**:
- Every implicit or Crank–Nicolson PDE solver in Chapters 17, 19 uses this algorithm thousands of times per pricing run.
- Diagonal dominance is guaranteed when Δ t satisfies stability bounds from §31.2.
- For 2D PDEs (basket options, stochastic volatility), use ADI (§31.2.4) to reduce to sequential tridiagonal solves.

---

<a name="section-32-1-2-lu-decomposition-pivoting-num-linalg-003num-linalg"></a>
### 32.1.2 LU Decomposition & Pivoting (``–``)

- Factor PA = LU with partial pivoting; reuse factors for multiple right-hand sides.
- Minimize fill-in on sparse matrices using reorderings (AMD, nested dissection).
- Applied to 2D PDE systems and calibration Jacobians.

---

<a name="section-32-1-3-iterative-methods-jacobi-gaussseidel-sor-num-linal"></a>
### 32.1.3 Iterative Methods — Jacobi, Gauss–Seidel, SOR (``–``)

- Jacobi: parallel-friendly but slower convergence.
- Gauss–Seidel: sequential but faster; used as smoother in multigrid.
- SOR: accelerate via relaxation parameter $\omega$; tune empirically (1.2–1.8 typical).
- PSOR for American options extends SOR with projection (§32.6).

---

<a name="section-32-1-4-krylov-solvers-cg-vs-bicgstab-num-linalg-008num-li"></a>
### 32.1.4 Krylov Solvers: CG vs BiCGSTAB (``–``)

- CG is suitable only for symmetric positive definite (SPD) matrices; it minimizes the quadratic energy.
- Many PDE discretizations with drift/cross-terms (e.g., Black–Scholes with convection) are generally non-symmetric. In these cases, prefer BiCGSTAB or GMRES with ILU.
- Use preconditioners to reduce condition number and iterations (Jacobi, SSOR, ILU, multigrid). For CG, use symmetric preconditioners (e.g., incomplete Cholesky/SSOR); ILU is appropriate with BiCGSTAB/GMRES.
- Monitor residual norms; stop when relative residual < tolerance. Supports large sparse systems in risk aggregation and PDE calibrations.

#### Worked Example 32.1.2: Krylov Solver for 2D PDE Linear System (inside pricing loop)

> **🎯 Why This Matters**  
> 2D PDEs (basket options, stochastic volatility models) yield sparse systems too large for direct solvers. Preconditioned CG delivers convergence in $O(\sqrt{\kappa})$ iterations where $\kappa$ is the condition number—but only if we choose the right preconditioner.

**Setup**: Price a 2D basket option under implicit timestepping. At each timestep, solve the linear system in the continuation (European) case or within the linear substep of a complementarity scheme:

$$
A V^{n+1} = b
$$

where A is the implicit operator for the coupled Black–Scholes PDE.

**Parameters**:
- Two assets: S_1, S_2 ∈ [0, 200], correlation $\rho = 0.5$
- Grid: $50 \times 50$ interior points → n = 2500 unknowns
- Volatilities: $\sigma_1 = 0.3$, $\sigma_2 = 0.25$; rate r = 0.05
- Payoff: V(S_1, S_2) = max(K - 0.5(S_1 + S_2), 0) with K = 100
- Matrix structure: Five-point stencil yields sparse banded matrix with bandwidth $\approx 50$

**Step 1 — Matrix assembly from 2D stencil**:

For interior node (i, j) with S_1 = i Δ S_1, S_2 = j Δ S_2, Crank–Nicolson gives:

$$
A_{(i,j),(i,j)} V_{i,j}^{n+1} + A_{(i,j),(i\pm1,j)} V_{i\pm1,j}^{n+1} + A_{(i,j),(i,j\pm1)} V_{i,j\pm1}^{n+1} + A_{(i,j),(i\pm1,j\pm1)} V_{i\pm1,j\pm1}^{n+1} = \text{RHS}
$$

Typical stencil coefficients (for centered node):

$$
A = \begin{pmatrix}
\ddots & \vdots & \vdots & \vdots & \\
\cdots & -0.015 & -0.234 & -0.012 & \cdots \\
\cdots & -0.178 & 1.876 & -0.145 & \cdots \\
\cdots & -0.009 & -0.201 & -0.018 & \cdots \\
 & \vdots & \vdots & \vdots & \ddots
\end{pmatrix}
$$

**Matrix properties**:
- Often non-symmetric due to drift and cross terms; if SPD can be enforced (e.g., special discretizations), CG is admissible; otherwise use BiCGSTAB/GMRES.
- Sparse: 9 non-zeros per row (5-point + cross terms from correlation)
- Condition number: $\kappa(A) \approx 10^4$ (unpreconditioned)

**Step 2 — Conjugate gradient algorithm (unpreconditioned)**:

```python
def conjugate_gradient(A, b, x0, tol=1e-8, max_iter=1000):
    """Unpreconditioned CG for Ax = b."""
    x = x0.copy()
    r = b - A @ x
    p = r.copy()
    rsold = r.T @ r
    
    residuals = [np.sqrt(rsold)]
    
    for k in range(max_iter):
        Ap = A @ p
        alpha = rsold / (p.T @ Ap)
        x = x + alpha * p
        r = r - alpha * Ap
        rsnew = r.T @ r
        
        residuals.append(np.sqrt(rsnew))
        
        if np.sqrt(rsnew) < tol * np.linalg.norm(b):
            break
        
        beta = rsnew / rsold
        p = r + beta * p
        rsold = rsnew
    
    return x, residuals, k+1
```

**Convergence results (unpreconditioned)**:
- Initial residual: $\\|r_0\\| = 2.341$
- Iterations to convergence ($\\|r_k\\|/\\|b\\| \lt 10^{-8}$): **387 iterations**
- CPU time: 1.23 seconds
- Final residual: $3.2 \times 10^{-9}$

**Step 3 — Incomplete LU (ILU) preconditioner (for BiCGSTAB/GMRES)**:

Construct approximate factorization $M \approx A$ where M = LU with controlled fill-in. For ILU(0), allow non-zeros only in original sparsity pattern.

```python
from scipy.sparse.linalg import spilu
from scipy.sparse.linalg import LinearOperator

def build_ilu_preconditioner(A):
    """Build ILU(0) preconditioner."""
    ilu = spilu(A, fill_factor=1.0, drop_tol=1e-5)
    
    def M_solve(x):
        return ilu.solve(x)
    
    M = LinearOperator(A.shape, matvec=M_solve)
    return M

# Apply preconditioner in CG:
# Replace:  r = b - A @ x
# With:     z = M^{-1} r  (apply preconditioner)
#           and use z in inner products
```

**Step 4a — Preconditioned CG algorithm (use only for SPD + symmetric preconditioner)**:

```python
def preconditioned_cg(A, b, x0, M_inv, tol=1e-8, max_iter=1000):
    """Preconditioned CG for Ax = b with preconditioner M."""
    x = x0.copy()
    r = b - A @ x
    z = M_inv(r)  # Apply preconditioner
    p = z.copy()
    rzold = r.T @ z
    
    residuals = [np.linalg.norm(r)]
    
    for k in range(max_iter):
        Ap = A @ p
        alpha = rzold / (p.T @ Ap)
        x = x + alpha * p
        r = r - alpha * Ap
        
        residuals.append(np.linalg.norm(r))
        
        if np.linalg.norm(r) < tol * np.linalg.norm(b):
            break
        
        z = M_inv(r)
        rznew = r.T @ z
        beta = rznew / rzold
        p = z + beta * p
        rzold = rznew
    
    return x, residuals, k+1

```

**Step 4b — BiCGSTAB with ILU (recommended for non-symmetric A)**:

```python
from scipy.sparse.linalg import bicgstab, LinearOperator

def solve_with_bicgstab(A, b, M):
    """BiCGSTAB for non-symmetric Ax=b with ILU preconditioner M."""
    def mv(x):
        return A @ x
    Aop = LinearOperator(A.shape, matvec=mv)
    x, info = bicgstab(Aop, b, M=M, atol=1e-12, tol=1e-8, maxiter=1000)
    return x, info
```

**Step 5 — Convergence comparison**:

| Method | Iterations | CPU Time | Final Residual | Condition Number |
|--------|-----------|----------|----------------|------------------|
| Unpreconditioned CG | 387 | 1.23 s | $3.2 \times 10^{-9}$ | $\kappa \approx 10^4$ |
| Jacobi preconditioner | 251 | 0.89 s | $2.8 \times 10^{-9}$ | $\kappa \approx 10^3$ |
| ILU(0) preconditioner (BiCGSTAB) | 43 | 0.18 s | $4.1 \times 10^{-9}$ | $\kappa \approx 50$ |
| ILU(1) preconditioner (BiCGSTAB) | 28 | 0.22 s | $3.9 \times 10^{-9}$ | $\kappa \approx 20$ |

**Key observations**:
- **ILU(0) reduces iterations by 9×**: From 387 → 43
- **Speedup factor: 6.8×**: Despite overhead of preconditioner setup
- **Diminishing returns for ILU(1)**: Setup cost $\uparrow$, iteration reduction modest
- **Sweet spot**: ILU(0) + BiCGSTAB (non-symmetric) or SSOR/IC + CG (SPD cases)

**Step 6 — Residual convergence plots**:

Plotting $\log(\\|r_k\\|)$ vs iteration k:

```
Log residual
  0 |
    |  ●  Unpreconditioned (slow decay)
 -2 |   ●●●
    |      ●●●
 -4 |         ●●●
    |            ●●●
 -6 |               ●●●
    |                  ●●
 -8 |___________________●________________
    0    100   200   300   387
    
  0 |
    | ▲  ILU(0) preconditioned (fast decay)
 -2 | ▲▲
    |   ▲▲
 -4 |     ▲▲
    |       ▲▲
 -6 |         ▲▲
    |           ▲
 -8 |____________▲______________________
    0    10    20    30    43
```

**Diagnostic interpretation**:
- Unpreconditioned: linear convergence with rate $\approx 0.95$ — slow ($0.95^{387} \approx 3 \times 10^{-9}$, matching the residual decay from $\|r_0\| = 2.341$ to $3.2 \times 10^{-9}$).
- ILU(0): linear convergence with rate $\approx 0.65$ — fast.
- CG error bounds apply to SPD matrices; for BiCGSTAB/GMRES (non-symmetric A), convergence is problem-dependent. Rates shown are empirical.

**Step 7 — Production validation checklist**:

✓ **Symmetry verification**: $\\|A - A^T\\|_F$ small (essential for CG; otherwise use BiCGSTAB)  
✓ **Positive definiteness**: All Gershgorin discs in positive half-plane  
✓ **Residual monitoring**: Track $\\|r_k\\| _2$ and $\\|r_k\\| _\infty$; ensure monotonic decrease  
✓ **Solution accuracy**: Check $\\|Ax - b\\|/\\|b\\| \lt 10^{-8}$  
✓ **American options**: Use an LCP solver (PSOR/penalty/projection) for early exercise; Krylov solvers apply to the linear subproblem only  
✓ **Comparison test**: Match direct solver (e.g., sparse LU) on small test case

**Common Pitfalls**:

⚠️ **Non-symmetric matrix**: If drift discretization breaks symmetry, prefer BiCGSTAB/GMRES (CG will fail).  
⚠️ **Ill-conditioned preconditioner**: If ILU fails (negative pivots), fall back to SSOR or diagonal scaling.  
⚠️ **Stagnation**: If residual plateaus, matrix may be nearly singular (check boundary conditions).  
⚠️ **Memory**: ILU(1) can have 3-5× fill-in; monitor memory usage for production grids.

**Finance Connection**:
- **2D American options**: Basket puts/calls under implicit timestepping (§31.1.4)
- **Heston model**: Spatial discretization of stochastic volatility PDE (Ch 19)
- **Calibration Jacobians**: Sensitivity matrix J^T J in Gauss–Newton (§31.5.3)
- **XVA aggregation**: Solving coupled CVA/FVA systems across counterparty portfolios (Ch 28)

**Implementation Note**: For production, use libraries like Eigen (C++), scipy.sparse.linalg (Python), or MATLAB's pcg with 'ilu' preconditioner. Always profile preconditioner setup vs iteration savings—optimal choice depends on problem size and sparsity pattern.

---

<a name="section-32-1-5-preconditioning-strategies-num-linalg-011num-linal"></a>
### 32.1.5 Preconditioning Strategies (``–``)

- **Jacobi**: cheap, limited effect.
- **ILU(k)**: approximate LU with limited fill; balance memory vs convergence.
- **SSOR**: symmetric SOR preconditioner.
- **Multigrid V-cycle**: solve coarse-grid corrections; near-optimal for elliptic operators.

---

<a name="section-32-1-6-floating-point-stability-floating-point-001floatin"></a>
### 32.1.6 Floating-Point Stability (``–``)

- Guard against catastrophic cancellation: use algebraic reformulations (`log1p`, `expm1`, stable quadratic formula).
- Apply Kahan summation for Monte Carlo accumulators; reduces rounding error to $O(\epsilon)$.
- Normalize vectors before dot products to avoid overflow/underflow.

#### Worked Example 32.1.3: Floating-Point Pitfalls in Black–Scholes Greeks Near Expiry

> **🎯 Why This Matters**  
> Options near expiry with strike near spot create catastrophic cancellation in finite-difference Greeks. Machine epsilon $\epsilon \approx 2.2 \times 10^{-16}$ becomes visible, and naive implementations deliver garbage. Production code must use stable reformulations.

**The Problem**: Compute Black–Scholes Delta and Gamma via finite differences near expiry.

**Parameters**:
- Spot S = 100.00, strike K = 100.00 (ATM)
- Time to expiry $\tau = 0.001$ (roughly 6 hours to expiry)
- Volatility $\sigma = 0.20$, rate r = 0.05
- Finite difference step: h = 0.01

**Step 1 — Naive Delta and Gamma computation**:

Black–Scholes call price:

$$
C(S) = S \Phi(d_1) - K e^{-r\tau} \Phi(d_2)
$$

where:

$$
d_1 = \frac{\log(S/K) + (r + \sigma^2/2)\tau}{\sigma\sqrt{\tau}},   d_2 = d_1 - \sigma\sqrt{\tau}
$$

**Naive finite difference Delta**:

$$
\Delta_{\text{naive}} = \frac{C(S + h) - C(S - h)}{2h}
$$

**Naive finite difference Gamma**:

$$
\Gamma_{\text{naive}} = \frac{C(S + h) - 2C(S) + C(S - h)}{h^2}
$$

**Step 2 — Numerical catastrophe demonstration**:

Compute with $S = K = 100$, $\tau = 0.001$, sweeping the bump $h$ from "reasonable" down to "tiny":

```python
import numpy as np
from scipy.stats import norm

def black_scholes_call(S, K, r, sigma, tau):
    if tau < 1e-10:
        return max(S - K, 0)
    d1 = (np.log(S/K) + (r + 0.5*sigma**2)*tau) / (sigma * np.sqrt(tau))
    d2 = d1 - sigma * np.sqrt(tau)
    return S * norm.cdf(d1) - K * np.exp(-r*tau) * norm.cdf(d2)

S, K, r, sigma, tau = 100.0, 100.0, 0.05, 0.20, 0.001

# Analytic Gamma
d1 = (np.log(S/K) + (r + 0.5*sigma**2)*tau) / (sigma * np.sqrt(tau))
Gamma_analytic = norm.pdf(d1) / (S * sigma * np.sqrt(tau))   # 0.6307

for h in [1e-2, 1e-4, 1e-6, 1e-7, 1e-8, 1e-9]:
    C_up   = black_scholes_call(S + h, K, r, sigma, tau)
    C_mid  = black_scholes_call(S,     K, r, sigma, tau)
    C_down = black_scholes_call(S - h, K, r, sigma, tau)
    Gamma_naive = (C_up - 2*C_mid + C_down) / (h**2)
    print(f"h={h:.0e}: numerator={C_up - 2*C_mid + C_down:+.3e}  Gamma_naive={Gamma_naive:+.4e}")
```

**Output**:
```
h=1e-02: numerator=+6.307e-05  Gamma_naive=+6.3073e-01    (matches analytic 0.6307)
h=1e-04: numerator=+6.307e-09  Gamma_naive=+6.3074e-01
h=1e-06: numerator=+6.307e-13  Gamma_naive=+6.3081e-01    (last 3 digits already noisy)
h=1e-07: numerator=+7.105e-15  Gamma_naive=+7.1054e-01    (12% high — drift starts)
h=1e-08: numerator=-7.105e-15  Gamma_naive=-7.1054e+01    (sign-flipped, off ~110×)
h=1e-09: numerator=-7.105e-15  Gamma_naive=-7.1054e+03    (off ~11,000×)
```

**The disaster**: For $h \le 10^{-7}$, the naive estimator is wildly wrong — at $h = 10^{-9}$, off by a factor of $10^4$ with the wrong sign. The analytic value is $\Gamma = 0.6307$ at every $h$.

**Step 3 — Catastrophic cancellation analysis**:

For Gamma, we compute:

$$
\text{numerator} = C(S+h) - 2 C(S) + C(S-h)
$$

The three call prices at $h = 10^{-9}$ are essentially identical: $C(S+h) \approx C(S) \approx C(S-h) \approx 0.2548143460$. Their second-difference is $\sim h^2 \Gamma \approx 10^{-18} \cdot 0.6307 \approx 6.3 \times 10^{-19}$ — but IEEE double-precision can only represent the call price to $\sim 0.2548 \times 2^{-52} \approx 5.7 \times 10^{-17}$. The "true" numerator is two orders of magnitude *below* the precision of any single call price, so what we see in the numerator is pure rounding noise (the constant $7.105 \times 10^{-15}$ in the output is just IEEE round-off mod machine epsilon).

**Relative error amplification**:
- Inputs $C(S), C(S \pm h)$ have absolute error $\approx \epsilon_{\text{mach}} \cdot |C| \approx 10^{-16} \cdot 0.255 \approx 3 \times 10^{-17}$.
- Subtracting three near-equal quantities, the numerator inherits this absolute error but its true magnitude is $h^2 \Gamma$. For $h = 10^{-8}$: $h^2 \Gamma = 6.3 \times 10^{-17}$ — *equal* to the round-off floor.
- Dividing by $h^2 = 10^{-16}$ amplifies the noise: relative error blows up as $\epsilon_{\text{mach}} / (h^2 \cdot \Gamma)$.
- **Optimal $h$ rule**: balance truncation error $O(h^2)$ against cancellation noise $O(\epsilon_{\text{mach}}/h^2)$ → optimal $h^\ast \sim \epsilon_{\text{mach}}^{1/4} \approx 10^{-4}$ for double precision; never go below $10^{-5}$.

**Step 4 — Stable reformulation using analytical Delta**:

Instead of finite differences on C(S), use finite differences on Δ(S):

$$
\Gamma_{\text{stable}} = \frac{\Delta(S+h/2) - \Delta(S-h/2)}{h}
$$

where $\Delta(S) = \Phi(d_1(S))$ computed analytically.

```python
def black_scholes_delta(S, K, r, sigma, tau):
    if tau < 1e-10:
        return 1.0 if S > K else 0.0
    d1 = (np.log(S/K) + (r + 0.5*sigma**2)*tau) / (sigma * np.sqrt(tau))
    return norm.cdf(d1)

# Stable Gamma via Delta finite difference
Delta_up = black_scholes_delta(S + h/2, K, r, sigma, tau)
Delta_down = black_scholes_delta(S - h/2, K, r, sigma, tau)
Gamma_stable = (Delta_up - Delta_down) / h

print(f"Gamma stable:    {Gamma_stable:.10f}")
print(f"Gamma analytic:  {Gamma_analytic:.10f}")
print(f"Gamma error:     {abs(Gamma_stable - Gamma_analytic):.2e}")
```

**Output**:
```
Gamma stable:    0.6310
Gamma analytic:  0.6310
Gamma error:     4.55e-06
```

**Success**: Error reduced from 10^1 to 10^-6—a **seven-order-of-magnitude improvement**.

**Step 5 — Kahan summation for Monte Carlo**:

When aggregating millions of payoffs, naive summation accumulates rounding errors:

```python
# Naive summation
def naive_sum(payoffs):
    total = 0.0
    for p in payoffs:
        total += p
    return total

# Kahan compensated summation
def kahan_sum(payoffs):
    total = 0.0
    compensation = 0.0  # Running error compensation
    for p in payoffs:
        y = p - compensation
        t = total + y
        compensation = (t - total) - y  # Recover low-order bits
        total = t
    return total

# Test with 10 million small numbers
np.random.seed(42)
payoffs = np.random.randn(10_000_000) * 1e-8 + 1e-2

sum_numpy = np.sum(payoffs)
sum_naive = naive_sum(payoffs)
sum_kahan = kahan_sum(payoffs)

print(f"NumPy sum (high precision): {sum_numpy:.15f}")
print(f"Naive sum:                   {sum_naive:.15f}")
print(f"Kahan sum:                   {sum_kahan:.15f}")
print(f"Naive error:                 {abs(sum_naive - sum_numpy):.2e}")
print(f"Kahan error:                 {abs(sum_kahan - sum_numpy):.2e}")
```

**Output**:
```
NumPy sum (high precision): 99999.630497830134630
Naive sum:                   99999.630497813224792
Kahan sum:                   99999.630497830116749
Naive error:                 1.69e-08
Kahan error:                 1.79e-11
```

**In this test**: Kahan summation reduces error by **~1000×**.

**Step 6 — Additional stable techniques**:

**a) log1p and expm1**:

Computing $\log(1 + x)$ for small x:
```python
# Bad: loses precision for very small x
y_bad = np.log(1 + 1e-20)  # Returns 0.0 (total cancellation)

# Good: uses Taylor series for small x
y_good = np.log1p(1e-20)    # Returns ~1e-20 (correct)

print(f"log(1 + 1e-20) naive: {y_bad}")
print(f"log1p(1e-20):         {y_good}")
```

**b) Stable quadratic formula**:

Solving ax^2 + bx + c = 0 when $|b| \gg |a|, |c|$:
```python
def stable_quadratic(a, b, c):
    """Avoid cancellation in quadratic formula."""
    disc = b**2 - 4*a*c
    if disc < 0:
        return None, None
    
    # Standard formula cancels when b and sqrt(disc) nearly equal
    # Use: x1 = -b - sign(b)*sqrt(disc) / (2a)
    #      x2 = c / (a * x1)  (Vieta's formula)
    
    q = -0.5 * (b + np.sign(b) * np.sqrt(disc))
    x1 = q / a
    x2 = c / q
    return x1, x2

# Test case with cancellation
a, b, c = 1e-8, 1.0, 1e-8
x1_naive = (-b + np.sqrt(b**2 - 4*a*c)) / (2*a)  # Cancellation!
x1_stable, x2_stable = stable_quadratic(a, b, c)

print(f"Naive x1:  {x1_naive:.10e}")
print(f"Stable x1: {x1_stable:.10e}")
print(f"Stable x2: {x2_stable:.10e}")
print(f"Check a*x1^2 + b*x1 + c = {a*x1_stable**2 + b*x1_stable + c:.2e}")
```

**Step 7 — Production checklist for floating-point safety**:

✓ **Use analytical formulas when available**: Greeks from closed-form derivatives, not finite differences  
✓ **Apply Kahan summation in accumulators**: Monte Carlo pricing, risk aggregation  
✓ **Leverage math library functions**: `log1p`, `expm1`, `hypot` for stable computations  
✓ **Monitor condition numbers**: Flag ill-conditioned problems (calibration Jacobians)  
✓ **Validate on extreme parameters**: Near expiry, deep ITM/OTM, high volatility  
✓ **Unit test with known cancellation cases**: Gamma near expiry, sum of opposing trades

**Common Pitfalls**:

⚠️ **Comparing floats with ==**: Use $|x - y| \lt \epsilon$ with appropriate tolerance  
⚠️ **Loop accumulation order**: Summing small → large reduces errors  
⚠️ **Unchecked overflow**: Normalize before exponentiating large values  
⚠️ **Denormal flush-to-zero**: Enable gradual underflow or clamp to avoid sudden discontinuities

**Finance Connection**:
- **Greeks near expiry**: Delta, Gamma, Vega all prone to cancellation (Ch 12, 13)
- **Monte Carlo pricing**: Kahan summation essential for convergence diagnostics (§31.3)
- **Portfolio risk**: Aggregating millions of positions with opposing signs (Ch 28)
- **Calibration residuals**: Jacobian conditioning affects optimizer stability (§31.5)

**Implementation Note**: Modern compilers may reorder floating-point operations for speed, breaking Kahan summation. Use `-fno-fast-math` (GCC/Clang) or `#pragma STDC FP_CONTRACT OFF` to preserve ordering. Profile performance impact—typically < 5% slowdown for critical paths.

---

<a name="section-32-1-7-parallel-hardware-considerations-parallel-001paral"></a>
### 32.1.7 Parallel & Hardware Considerations (``–``)

- Vectorize linear algebra (BLAS/LAPACK); exploit cache locality.
- Multi-thread with OpenMP/TBB; ensure deterministic reductions for reproducibility.
- GPUs for Monte Carlo: use counter-based RNG, store seeds, validate cross-device results.
- Mixed precision: accumulate in double when storing in float to balance speed and accuracy.

---

<a name="section-32-1-8-production-validation-toolkit-num-linalg-013num-li"></a>
### 32.1.8 Production Validation Toolkit (``–``)

> **🎯 Why This Matters**  
> Model validation and desk quants demand systematic diagnostics before code hits production. A unified validation framework catches issues early and builds confidence.

#### Validation Checklist for Linear System Solvers

This checklist applies to any production linear algebra code—implicit PDE solvers, calibration routines, risk aggregation:

**1. Matrix Structure Diagnostics**

```python
def validate_matrix_structure(A, label="Matrix"):
    """Validate basic matrix properties."""
    n, m = A.shape
    
    # Check square
    if n != m:
        raise ValueError(f"{label}: Non-square matrix ({n}×{m})")
    
    # Check symmetry (if expected) — use relative tolerance
    denom = max(np.linalg.norm(A, 'fro'), 1e-16)
    sym_error = np.linalg.norm(A - A.T, 'fro') / denom
    print(f"{label} symmetry error (relative Fro): {sym_error:.2e}")
    if sym_error > 1e-10:
        print("  ⚠️  Warning: Matrix not symmetric enough for CG (prefer BiCGSTAB/GMRES)")
    
    # Check sparsity
    if hasattr(A, 'nnz'):
        sparsity = 1 - A.nnz / (n * m)
        print(f"{label} sparsity: {sparsity:.1%} ({A.nnz} non-zeros)")
    
    # Check diagonal dominance (sufficient for stability)
    diag = np.abs(np.diag(A))
    off_diag_sum = np.sum(np.abs(A), axis=1) - diag
    # Guard against division by zero on pure diagonal rows
    denom = np.maximum(off_diag_sum, 1e-16)
    dd_ratio = float(np.min(diag / denom))
    print(f"{label} diagonal dominance ratio: {dd_ratio:.4f}")
    if dd_ratio < 1.0:
        print("  ⚠️  Warning: Not diagonally dominant (may need preconditioning)")
    
    return sym_error, dd_ratio
```

**2. Condition Number Monitoring**

```python
def check_condition_number(A, label="Matrix"):
    """Estimate condition number and flag ill-conditioning."""
    # For large/sparse matrices, use a rough iterative estimate (order-of-magnitude only)
    if hasattr(A, 'nnz') and A.shape[0] > 1000:
        # Approximate via power iteration
        largest_eig = np.linalg.norm(A @ np.random.randn(A.shape[1]))
        smallest_eig_inv = np.linalg.norm(np.linalg.solve(A, np.random.randn(A.shape[0])))
        kappa_est = largest_eig * smallest_eig_inv
        print(f"{label} condition number (estimated): {kappa_est:.2e}  (rough)")
    else:
        # Exact for small matrices
        kappa = np.linalg.cond(A)
        print(f"{label} condition number: {kappa:.2e}")
        kappa_est = kappa
    
    # Interpret
    if kappa_est > 1e12:
        print("  ❌ Critical: Severely ill-conditioned (expect 4+ digits of error)")
    elif kappa_est > 1e8:
        print("  ⚠️  Warning: Ill-conditioned (expect 8+ significant digits loss)")
    elif kappa_est > 1e4:
        print("  ⚠️  Caution: Moderately conditioned (monitor residuals)")
    else:
        print("  ✓ Well-conditioned")
    
    return kappa_est
```

**3. Residual Norm Diagnostics**

```python
def validate_solution(A, b, x, label="Solution"):
    """Check solution quality via residuals and norms."""
    r = b - A @ x
    
    # Absolute residual
    abs_residual = np.linalg.norm(r, 2)
    print(f"{label} absolute residual ||b - Ax||_2: {abs_residual:.2e}")
    
    # Relative residual
    rel_residual = abs_residual / np.linalg.norm(b, 2)
    print(f"{label} relative residual ||b - Ax|| / ||b||: {rel_residual:.2e}")
    
    # Infinity norm (worst single equation error)
    inf_residual = np.linalg.norm(r, np.inf)
    print(f"{label} infinity norm residual: {inf_residual:.2e}")
    
    # Pass/fail criteria
    if rel_residual < 1e-8:
        print("  ✓ Excellent accuracy")
    elif rel_residual < 1e-6:
        print("  ✓ Good accuracy (acceptable for production)")
    elif rel_residual < 1e-4:
        print("  ⚠️  Marginal accuracy (verify sensitivity to solution)")
    else:
        print("  ❌ Poor accuracy (do not use this solution)")
    
    return abs_residual, rel_residual, inf_residual
```

**4. Iterative Solver Convergence Monitoring**

```python
def monitor_iterative_convergence(residuals, tol=1e-8, label="Solver"):
    """Analyze iterative solver convergence behavior.
    Expects residuals to be relative (||r_k||/||b||) where possible.
    """
    n_iter = len(residuals)
    
    # Check monotonic decrease
    non_monotonic = sum(residuals[i] > residuals[i-1] for i in range(1, n_iter))
    if non_monotonic > 0:
        print(f"  ⚠️  Warning: {non_monotonic} non-monotonic iterations (check preconditioning)")
    
    # Estimate convergence rate (log-linear tail)
    if n_iter > 10:
        # Fit log(residual) ~ -rate * iteration
        log_res = np.log(residuals[-10:])
        iterations = np.arange(len(log_res))
        rate = -np.polyfit(iterations, log_res, 1)[0]
        print(f"{label} convergence rate: {rate:.4f} (log-linear fit)")
        
        # Predict iterations to tolerance
        if residuals[-1] > tol:
            remaining_iters = int(np.log(tol / residuals[-1]) / rate)
            print(f"  Estimated {remaining_iters} iterations to tolerance {tol:.1e}")
    
    # Check stagnation
    if n_iter > 50:
        recent_change = abs(residuals[-1] - residuals[-10]) / residuals[-10]
        if recent_change < 0.01:
            print("  ⚠️  Warning: Convergence stagnating (may be near limits of precision)")
    
    return rate if n_iter > 10 else None
```

**5. Comparison to Reference Solution**

```python
def cross_validate_solver(A, b, solver_result, reference_solver=np.linalg.solve, label="Test"):
    """Compare iterative solver to direct reference."""
    try:
        x_ref = reference_solver(A, b)
        x_test = solver_result
        
        # Solution difference
        diff = np.linalg.norm(x_test - x_ref) / np.linalg.norm(x_ref)
        print(f"{label} solution difference vs reference: {diff:.2e}")
        
        if diff < 1e-6:
            print("  ✓ Matches reference to 6+ digits")
        elif diff < 1e-4:
            print("  ⚠️  Differs in 4-6 digits (acceptable for iterative method)")
        else:
            print("  ❌ Significant deviation from reference (investigate)")
        
        return diff
    except np.linalg.LinAlgError:
        print(f"  Reference solver failed (matrix may be singular)")
        return None
```

**6. Financial Sanity Checks**

For pricing/risk applications, add domain-specific validations:

```python
def validate_option_prices(prices, strikes, spot, label="Option Prices"):
    """Validate option price vector for no-arbitrage and monotonicity."""
    n = len(prices)
    
    # Check non-negativity
    if np.any(prices < -1e-10):
        print(f"  ❌ {label}: Negative prices detected!")
        return False
    
    # Check call price monotonicity in strike (for calls)
    # C(K1) >= C(K2) for K1 < K2
    for i in range(n-1):
        if prices[i] < prices[i+1] - 1e-8:
            print(f"  ❌ {label}: Monotonicity violation at strikes {strikes[i]}, {strikes[i+1]}")
            return False
    
    # Check bounds
    intrinsic = np.maximum(spot - strikes, 0)
    if np.any(prices < intrinsic - 1e-8):
        print(f"  ❌ {label}: Prices below intrinsic value!")
        return False
    
    if np.any(prices > spot + 1e-8):
        print(f"  ❌ {label}: Prices exceed spot (arbitrage)!")
        return False
    
    print(f"  ✓ {label}: Pass arbitrage and monotonicity checks")
    return True
```

#### Complete Validation Example

```python
def validate_pde_timestep(A, b, x, prices_old, strikes, spot):
    """
    Full validation pipeline for one implicit PDE timestep.
    
    Args:
        A: System matrix from Crank-Nicolson
        b: Right-hand side
        x: Computed solution
        prices_old: Option prices from previous timestep
        strikes: Strike grid
        spot: Current spot price
    """
    print("="*60)
    print("PDE TIMESTEP VALIDATION")
    print("="*60)
    
    # Matrix diagnostics
    print("\n1. Matrix Structure:")
    sym_err, dd_ratio = validate_matrix_structure(A, "Timestep matrix")
    
    # Conditioning
    print("\n2. Condition Number:")
    kappa = check_condition_number(A, "Timestep matrix")
    
    # Solution accuracy
    print("\n3. Solution Residuals:")
    abs_res, rel_res, inf_res = validate_solution(A, b, x, "Timestep solution")
    
    # Financial sanity
    print("\n4. Financial Constraints:")
    valid_prices = validate_option_prices(x, strikes, spot, "Computed prices")
    
    # Summary
    print("\n" + "="*60)
    if valid_prices and rel_res < 1e-6 and kappa < 1e8:
        print("✓ PASS: All validation checks passed")
    else:
        print("⚠️  REVIEW REQUIRED: Some checks failed or marginal")
    print("="*60)
    
    return {
        'sym_error': sym_err,
        'dd_ratio': dd_ratio,
        'condition_number': kappa,
        'rel_residual': rel_res,
        'financial_valid': valid_prices
    }
```

#### Usage in Production Code

**Implicit PDE Solver**:
```python
# During timestep
A, b = assemble_crank_nicolson_system(...)
x = thomas_algorithm(a_diag, b_diag, c_diag, b)

# Validation (can be toggled via debug flag)
if VALIDATION_MODE:
    validate_pde_timestep(A, b, x, prices_old, strikes, spot)
```

**Calibration Jacobian**:
```python
# After computing Jacobian
J = compute_calibration_jacobian(model, market_data)

# Check conditioning before optimization
kappa = check_condition_number(J.T @ J, "Hessian")
if kappa > 1e10:
    print("Applying Tikhonov regularization...")
    J_reg = add_tikhonov_regularization(J, lambda_reg=1e-6)
```

**Monte Carlo Aggregation**:
```python
# Check Kahan summation effectiveness
payoffs = simulate_paths(model, n_paths)
sum_naive = np.sum(payoffs)
sum_kahan = kahan_sum(payoffs)

diff = abs(sum_kahan - sum_naive) / sum_naive
if diff > 1e-10:
    print(f"Kahan summation correction: {diff:.2e} (use Kahan in production)")
```

#### Finance Connection

- **PDE solvers**: Validate every timestep during development; spot-check in production (§31.1, §31.2)
- **Calibration**: Jacobian conditioning determines optimizer stability (§31.5)
- **Risk aggregation**: Residual checks ensure portfolio sensitivities accurate (Ch 28)
- **Model validation**: Auditability often requires systematic diagnostics (inputs, configs, residuals, and reproducibility metadata)

**Implementation Note**: Wrap validation functions in a `Validator` class with configurable verbosity levels (silent, summary, detailed). Use Python decorators or C++ RAII guards to automatically validate before/after critical sections. Profile overhead—validation can be cheap relative to debugging time, but measure it in your actual workload.

---

<a name="section-32-1-summary-mini-glossary"></a>
### Section 32.1 Summary & Mini-Glossary

- **Key Takeaway**: Stable, efficient linear algebra underpins PDE, optimization, and Monte Carlo routines.
- **Validation Focus**: Residual monitoring, condition number tracking, floating-point safeguards, reproducible parallel execution.
- **Finance Integration**: Implicit PDE (Ch 17), calibration (Ch 23), risk analytics (Ch 28).

**Mini-Glossary**

- `` – Thomas algorithm for tridiagonal systems.
- `` – SOR iterative method and convergence acceleration.
- `` – Preconditioned conjugate gradient solver.
- `` – Preconditioning taxonomy (Jacobi, ILU, multigrid).
- `` – Catastrophic cancellation avoidance techniques.
- `` – Deterministic parallel/heterogeneous computing strategies.

---

<a name="section-32-2-stochastic-control-dynamic-programming"></a>
## Section 32.2: Stochastic Control & Dynamic Programming

> **Tone**: Optimal control extends optimal stopping—practical algorithms hinge on dynamic programming and viscosity solutions.

<a name="section-32-2-0-motivation-desk-story"></a>
### 32.2.0 Motivation & Desk Story

> **🎯 Motivation**  
> Execution algos, portfolio allocation, and transaction cost models live or die by accurate control solutions.

- **Scenario**: Execution desk needs Almgren–Chriss schedules with updated liquidity parameters daily.
- **Validation Requirement**: Provide DPP justification, HJB derivations, and viscosity convergence for discretized policies.

Concept IDs: ``–``, ``–``.

---

<a name="section-32-2-1-discrete-time-dynamic-programming-dyn-prog-001dyn-"></a>
### 32.2.1 Discrete-Time Dynamic Programming (``–``)

- Bellman recursion: $V_t(x) = \max_a \\{u(x,a) + e^{-r \Delta t} \mathbb{E}[V_{t+\Delta t}(f(x,a,\xi))]\\}$.
- Backward induction algorithm with policy extraction.
- Use coarse grid discretization for state, refine near boundaries.
- Example: Two-period inventory problem with transaction costs; compute optimal action tree.

#### Worked Example 32.2.1: Market-Making Inventory Control with Transaction Costs

> **🎯 Why This Matters**  
> Market makers and execution desks face the fundamental trade-off: hold inventory (risk of adverse moves) vs trade to rebalance (transaction costs). Discrete-time dynamic programming provides the optimal policy.

**Problem Setup**: A market maker has 2 periods to liquidate inventory. At each period, they choose how many shares to trade, facing:
- **Price risk**: Asset price follows a random walk with volatility
- **Transaction costs**: Linear and quadratic (temporary market impact)
- **Terminal penalty**: Holding inventory at T incurs liquidation cost

**Parameters**:
- Initial inventory: Q_0 = 10 shares
- Time horizon: T = 2 periods (e.g., 2 hours)
- Current price: S_0 = 100
- Risk-free rate: r = 0 (short horizon)
- Transaction cost: c = 0.1 per share (fixed) + k = 0.05 (quadratic impact)
- Terminal penalty: $\phi(Q) = 0.5 |Q|$ (liquidation cost)
- Price dynamics: $S_{t+1} = S_t + \sigma \xi_{t+1}$ where $\xi \sim N(0, 1)$, $\sigma = 2$

**Objective**: Maximize expected revenue minus costs:

$$
V_0(Q_0) = \max_{v_0, v_1} \mathbb{E}\left[\sum_{t=0}^{1} (v_t S_t - c|v_t| - k v_t^2) - \phi(Q_2)\right]
$$

subject to inventory dynamics: Q_t+1 = Q_t - v_t.

**Step 1 — State and action spaces**:

- **States**: Inventory levels $Q \in \\{0, 5, 10\\}$ (3 states; long-only desk)
- **Actions**: Trading volumes $v \in \\{0, 5, 10\\}$ — *sells* only; long-only constraint $v_t \le Q_t$ (cannot short)
- **Inventory dynamics**: $Q_{t+1} = Q_t - v_t \ge 0$
- **Constraint check**: this rules out $Q \lt 0$ and bars selling more than the desk owns; without it, the linear penalty $\phi(Q) = 0.5|Q|$ is small enough that the immediate USD-100-per-share revenue would tempt the optimizer to "sell into a short" at every step. The constraint reflects how a real long-only execution desk operates.

**Step 2 — Terminal value function (period 2)**:

At t = 2, no trading occurs; pay terminal penalty:

$$
V_2(Q) = -\phi(Q) = -0.5 \cdot Q  \text{ for } Q \ge 0
$$

| Q | V_2(Q) |
|-------|-----------|
| 0 | 0.0 |
| 5 | -2.5 |
| 10 | -5.0 |

**Step 3 — Period 1 Bellman recursion**:

For each state Q_1 and action v_1, compute:

$$
Q_2 = Q_1 - v_1,   Reward_1 = v_1 S_1 - c|v_1| - k v_1^2,   V_1(Q_1) = \max_{v_1} \\{Reward_1 + \mathbb{E}[V_2(Q_2)]\\}
$$

Since price S_1 is random (not observed at t=1 decision), we condition on Q_1 only. For simplicity, assume price expectation $\mathbb{E}[S_1] = S_0 = 100$ (martingale).

**Example calculation for Q_1 = 10**:

Try v_1 = 10 (liquidate all):

$$
Q_2 = 10 - 10 = 0,   Reward_1 = 10(100) - 0.1(10) - 0.05(100) = 1000 - 1 - 5 = 994
$$

$$
V_1(10; v_1=10) = 994 + V_2(0) = 994 + 0 = 994
$$

Try v_1 = 5 (partial liquidation):

$$
Q_2 = 10 - 5 = 5,   Reward_1 = 5(100) - 0.1(5) - 0.05(25) = 500 - 0.5 - 1.25 = 498.25
$$

$$
V_1(10; v_1=5) = 498.25 + V_2(5) = 498.25 - 2.5 = 495.75
$$

Try v_1 = 0 (hold):

$$
Q_2 = 10 - 0 = 10,   Reward_1 = 0
$$

$$
V_1(10; v_1=0) = 0 + V_2(10) = 0 - 5.0 = -5.0
$$

**Optimal for Q_1 = 10**: v_1^* = 10 with V_1(10) = 994.

**Note on Q_1=5**: feasible actions are $\{0, 5\}$.
- $v_1=0$: $V_1 = 0 + V_2(5) = -2.5$
- $v_1=5$: $V_1 = 498.25 + V_2(0) = 498.25$ ← optimal

**Note on Q_1=0**: only $v_1=0$ is feasible. $V_1(0) = 0$.

**Complete period 1 value function**:

| Q_1 | Feasible actions | Best $v_1^\ast$ | $V_1(Q_1)$ | Reasoning |
|---------|-----------------------|-----------------|---------------|-----------|
| 0 | $\\{0\\}$ | 0 | 0.0 | Already at target |
| 5 | $\\{0, 5\\}$ | 5 | 498.25 | Liquidate; avoid penalty |
| 10 | $\\{0, 5, 10\\}$ | 10 | 994.0 | Full liquidation optimal |

**Step 4 — Period 0 Bellman recursion**:

Starting from Q_0 = 10, compute:

$$
V_0(10) = \max_{v_0} \left\\{v_0 S_0 - c|v_0| - k v_0^2 + \mathbb{E}[V_1(Q_1)]\right\\}
$$

where Q_1 = 10 - v_0.

Try v_0 = 10 (liquidate immediately):

$$
Q_1 = 0,   Reward_0 = 10(100) - 0.1(10) - 0.05(100) = 994
$$

$$
V_0(10; v_0=10) = 994 + V_1(0) = 994 + 0 = 994
$$

Try v_0 = 5 (split over two periods):

$$
Q_1 = 5,   Reward_0 = 5(100) - 0.1(5) - 0.05(25) = 498.25
$$

$$
V_0(10; v_0=5) = 498.25 + V_1(5) = 498.25 + 498.25 = 996.5
$$

Try v_0 = 0 (liquidate in period 1):

$$
Q_1 = 10,   Reward_0 = 0
$$

$$
V_0(10; v_0=0) = 0 + V_1(10) = 0 + 994 = 994
$$

**Optimal policy for Q_0 = 10**: v_0^* = 5, then v_1^* = 5 → **Split liquidation is optimal!**

**Total expected revenue**: V_0(10) = 996.5

**Step 5 — Policy interpretation**:

| Period | Inventory | Action | Revenue | Cost | Net Cash |
|--------|-----------|--------|---------|------|----------|
| 0 | 10 | Sell 5 | 500.0 | 1.75 | 498.25 |
| 1 | 5 | Sell 5 | 500.0 | 1.75 | 498.25 |
| 2 | 0 | — | — | 0.0 | 0.0 |
| **Total** | | | 1000.0 | 3.5 | **996.5** |

Compare to naive immediate liquidation:
- Sell 10 at t=0: Revenue 1000 - 1 - 5 = 994 (worse by **2.5**)

**Key insight**: Quadratic impact cost (kv^2) makes splitting optimal—trading half the volume twice costs $2 \times k(v/2)^2 = kv^2/2$, half the cost of one large trade.

**Step 6 — Stochastic price extension**:

If price S_1 is random, we must average over outcomes:

$$
V_1(Q_1) = \max_{v_1} \left\\{\mathbb{E}_{S_1}[v_1 S_1] - c|v_1| - k v_1^2 + V_2(Q_1 - v_1)\right\\}
$$

With $S_1 = 100 + 2\xi$, $\xi \sim N(0,1)$:
- $\mathbb{E}[S_1] = 100$ (no drift)
- $\text{Var}(S_1) = 4$

Policy remains v_0^* = 5, v_1^* = 5 if trader is risk-neutral (only cares about expected value). Risk-averse traders would liquidate faster to avoid inventory risk.

**Step 7 — Validation and diagnostics**:

✓ **Bellman optimality**: $V_0(Q_0) \ge$ value of any suboptimal policy  
✓ **Policy feasibility**: All actions keep Q_t in valid range  
✓ **Monotonicity**: Higher starting inventory → lower value (penalty for imbalance)  
✓ **Limiting cases**: As k → 0, optimal policy → immediate liquidation (no impact cost)  
✓ **Sensitivity**: Increasing c or k → slower liquidation (trade-off shifts)

**Common Pitfalls**:

⚠️ **State space truncation**: If inventory can go outside grid, need boundary handling  
⚠️ **Curse of dimensionality**: Adding dimensions (multiple assets, time-varying parameters) explodes state space  
⚠️ **Price path dependence**: If cost depends on price history, need augmented state

**Finance Connection**:
- **Market making**: Inventory management with bid-ask spread optimization (Ch 26)
- **Optimal execution**: Multi-period VWAP slicing with market impact (Almgren-Chriss extension)
- **Portfolio rebalancing**: Transaction costs vs tracking error (Ch 28)
- **American options**: Early exercise as discrete control problem (§31.1.4)

**Implementation Note**: For production with continuous state spaces, use function approximation (linear interpolation, neural networks) or moment-matching (Gaussian assumption). For high dimensions, approximate dynamic programming (ADP) or reinforcement learning (Q-learning, policy gradients) become necessary.

---

<a name="section-32-2-2-continuous-time-control-setup-stoch-ctrl-001stoch-"></a>
### 32.2.2 Continuous-Time Control Setup (``–``)

- Controlled SDE: $dX_t = \mu(X_t, a_t) dt + \sigma(X_t, a_t) dW_t$.
- Admissible controls: adapted, satisfy integrability constraints.
- Value function $V(x,t) = \sup_a \mathbb{E}[\int_t^T e^{-r(s-t)} u(X_s,a_s) ds + e^{-r(T-t)} g(X_T)]$.
- Dynamic programming principle (DPP) links discrete and continuous formulations.

---

<a name="section-32-2-3-hamiltonjacobibellman-equation-stoch-ctrl-004stoch"></a>
### 32.2.3 Hamilton–Jacobi–Bellman Equation (``–``)

- HJB PDE: $V_t + \sup_a \\{\mu V_x + \tfrac{1}{2}\sigma^2 V_{xx} + u - rV\\} = 0$, V(x,T) = g(x).
- Verification theorem: If smooth solution exists, associated control achieves optimum.
- Example: Merton portfolio problem with CRRA utility; derive closed-form control.

> **Why is the supremum inside the parenthesis, not outside?** At each $(x, t)$ the optimal control is **point-wise**: you choose the $a$ that maximizes the **instantaneous** drift-plus-running-reward of the value function. The dynamic programming principle says that this **local** optimization, applied along an optimal trajectory, attains the **global** optimum — so HJB is the infinitesimal version of Bellman's equation. The verification theorem closes the loop: if you find a smooth $V$ that solves HJB and produce a control that attains the sup at every $(x,t)$, that control is optimal and $V$ is the value function. Without smoothness, you need viscosity solutions (§32.2.4).

---

<a name="section-32-2-4-viscosity-solutions-for-hjb-stoch-ctrl-007stoch-ct"></a>
### 32.2.4 Viscosity Solutions for HJB (``–``)

- Non-smooth value functions handled via viscosity framework.
- Monotone schemes converge to viscosity solution (link §31.1.8).
- Example: Transaction cost problem with no-trade region; value function kink captured via viscosity concept.

---

<a name="section-32-2-5-almgrenchriss-optimal-execution-stoch-ctrl-009stoc"></a>
### 32.2.5 Almgren–Chriss Optimal Execution (``–``)

- State: inventory q_t; control: trading rate v_t.
- Cost functional: $\mathbb{E}\int_0^T [v_t (S_t + \epsilon v_t) + \lambda \sigma^2 q_t^2] dt$.
- Solution: deterministic trading curve solving Riccati ODE; $q_t = Q \frac{\sinh(\kappa (T-t))}{\sinh(\kappa T)}$ for $\kappa = \sqrt{\lambda \sigma^2 / \epsilon}$.
- Diagnostics: verify sensitivity to $\lambda, \epsilon, \sigma$; produce trajectory plots.

> **What does $\kappa$ measure?** Read $\kappa = \sqrt{\lambda \sigma^2 / \epsilon}$ as a ratio of *risk pressure* to *impact pressure*: $\lambda \sigma^2$ is the running cost of carrying inventory (risk per share² per unit time), and $\epsilon$ is the cost of trading fast (impact per share-trade-rate²). The ratio has units of 1/time², so $1/\kappa$ is the natural decay-time of optimal inventory — how long the trader is willing to hold each share before the risk cost outweighs the urgency-tax. Larger $\sigma$ or larger $\lambda$ → trade faster ($1/\kappa$ shrinks); larger $\epsilon$ → trade slower ($1/\kappa$ grows). The two limits sanity-check this: $\lambda \to 0$ gives $\kappa \to 0$ and TWAP (no urgency); $\lambda \to \infty$ gives $\kappa \to \infty$ and instant liquidation (all urgency).

#### Worked Example 32.2.2: Almgren–Chriss Execution with Risk-Aversion Trade-Offs

> **🎯 Why This Matters**  
> Every execution desk needs to liquidate large positions without moving the market. Almgren–Chriss provides the optimal balance between urgency (minimize inventory risk) and patience (minimize market impact). This is production-grade execution modeling.

**Problem Setup**: An institutional trader must liquidate Q = 1,000,000 shares over T = 5 days. The trade-off:
- **Temporary impact**: Aggressive trading pushes prices unfavorably (quadratic in trading rate)
- **Inventory risk**: Holding shares exposes to adverse price moves (variance penalization)

**Model**:

Inventory dynamics:

$$
\frac{dq_t}{dt} = -v_t,   q_0 = Q,   q_T = 0
$$

Price impact:

$$
\text{Execution price} = S_t + \epsilon v_t
$$

where $\epsilon$ is temporary impact (shares per dollar).

Cost functional (mean-variance):

$$
J[v] = \mathbb{E}\left[\int_0^T v_t(\underbrace{S_t}_{\text{price}} + \underbrace{\epsilon v_t}_{\text{impact}}) dt\right] + \lambda \mathbb{E}\left[\int_0^T \sigma^2 q_t^2 dt\right]
$$

- First term: expected execution cost
- Second term: risk penalty ($\lambda$ = risk aversion, $\sigma$ = volatility)

**Parameters**:
- Initial shares: Q = 1,000,000
- Time horizon: T = 5 days
- Spot price: S_0 = 50 (used for cost calculation)
- Volatility: $\sigma = 0.02$ per day (2% daily)
- Temporary impact: $\epsilon = 2.5 \times 10^{-6}$ (dollars per share²)
- Risk aversion: $\lambda \in \\{0.01, 0.1, 1.0\\}$ (three scenarios)

**Step 1 — Optimal trajectory derivation**:

The HJB equation (omitted for brevity) yields the optimal trading rate:

$$
v_t = \kappa q_t
$$

where $\kappa = \sqrt{\frac{\lambda \sigma^2}{\epsilon}}$ is the **urgency parameter**.

This gives inventory trajectory:

$$
q_t = Q \frac{\sinh(\kappa(T - t))}{\sinh(\kappa T)}
$$

**Interpretation**:
- Low $\kappa$: Trade slowly (low risk aversion or low volatility)
- High $\kappa$: Trade aggressively (high risk aversion or high volatility)

**Step 2 — Compute urgency for three scenarios**:

$$
\kappa = \sqrt{\frac{\lambda \sigma^2}{\epsilon}} = \sqrt{\frac{\lambda (0.02)^2}{2.5 \times 10^{-6}}} = \sqrt{\frac{0.0004 \lambda}{2.5 \times 10^{-6}}} = \sqrt{160 \lambda}
$$

| Scenario | $\lambda$ | $\kappa$ | $1/\kappa$ (time scale) |
|----------|-------------|-----------|---------------------------|
| Conservative | 0.01 | 1.265 | 0.79 days |
| Balanced | 0.1 | 4.00 | 0.25 days |
| Aggressive | 1.0 | 12.65 | 0.079 days |

**Step 3 — Inventory trajectories**:

Compute q_t at each hour for t ∈ [0, 5] days:

**Conservative** ($\lambda = 0.01$, $\kappa = 1.265$):

$$
q_t = Q \cdot \frac{\sinh(\kappa (T - t))}{\sinh(\kappa T)}
$$

- Day 0: 100% remaining, initial trading rate $v(0) = \kappa Q \coth(\kappa T) \approx 1{,}265{,}000$ shares/day
- Day 1: ~28% remaining
- Day 2: ~8% remaining
- Day 3: ~2% remaining
- Day 4: ~0.6% remaining
- Day 5: 0%

**Balanced** ($\lambda = 0.1$, $\kappa = 4.0$):

- Day 0: 100% remaining, initial trading rate $\approx 4{,}000{,}000$ shares/day
- Day 1: ~1.8% remaining
- Day 2: ~0.03% remaining (effectively done)

**Aggressive** ($\lambda = 1.0$, $\kappa = 12.65$):

- Day 0: 100% remaining, initial trading rate $\approx 12{,}650{,}000$ shares/day
- Day 1: ~0.0003% remaining (completion essentially immediate)

**Step 4 — Cost analysis**:

Total expected cost:

$$
C = \underbrace{\int_0^T v_t S_t dt}_{\text{baseline}} + \underbrace{\int_0^T \epsilon v_t^2 dt}_{\text{impact}} + \underbrace{\lambda \int_0^T \sigma^2 q_t^2 dt}_{\text{risk}}
$$

For the Almgren–Chriss solution $q_t = Q \sinh(\kappa(T-t))/\sinh(\kappa T)$ and $v_t = -\dot q_t = Q \kappa \cosh(\kappa(T-t))/\sinh(\kappa T)$, integrating $v_t^2$ and $q_t^2$ in closed form (using $\int \cosh^2(u) du = u/2 + \sinh(2u)/4$ and $\int \sinh^2(u) du = \sinh(2u)/4 - u/2$) gives:

$$
\text{Impact cost} = \epsilon \int_0^T v_t^2 dt = \frac{\epsilon \kappa Q^2}{2}\left[\coth(\kappa T) + \frac{\kappa T}{\sinh^2(\kappa T)}\right]
$$

$$
\text{Risk cost} = \lambda \sigma^2 \int_0^T q_t^2 dt = \frac{\lambda \sigma^2 Q^2}{2\kappa}\left[\coth(\kappa T) - \frac{\kappa T}{\sinh^2(\kappa T)}\right]
$$

Adding them and using $\epsilon\kappa = \lambda\sigma^2/\kappa$ (from the definition $\kappa = \sqrt{\lambda\sigma^2/\epsilon}$) gives the elegant total

$$
\text{Total cost} = \epsilon \kappa Q^2 \coth(\kappa T) = \sqrt{\epsilon \lambda \sigma^2} \cdot Q^2 \coth(\kappa T).
$$

**Sanity check (TWAP limit)**: as $\lambda \to 0$, $\kappa \to 0$, the optimal trajectory $q_t \to Q(1 - t/T)$ (linear, i.e., TWAP). In that limit, Impact $\to \epsilon Q^2/T$ and Risk $\to 0$, which recovers the TWAP impact bill. Plug a tiny $\kappa$ into the formulas above and verify both pieces converge to TWAP — this catches sign errors in seconds.

**Numerical example**: with $\epsilon = 2.5\times10^{-6}$, $\lambda = 0.1$, $\sigma = 0.02$, $Q = 10^6$, $T = 5$ → $\kappa = 4$, $\kappa T = 20$, $\coth(20) \approx 1$, so Impact $\approx \tfrac{1}{2} \epsilon \kappa Q^2 \approx$ USD 5.0M, Risk $\approx \tfrac{1}{2} \lambda\sigma^2 Q^2/\kappa \approx$ USD 5.0M, total $\approx$ USD 10.0M.

**TWAP comparison**: under TWAP (constant rate, $q_t = Q(1-t/T)$), $\int_0^T q_t^2 dt = Q^2 T/3$, so impact $= \epsilon Q^2/T \approx$ USD 0.5M and risk $= \lambda \sigma^2 Q^2 T/3$. At the same $\lambda = 0.1$, TWAP risk $= 0.1 \cdot 0.0004 \cdot 10^{12} \cdot 5/3 \approx$ USD 66.7M and total $\approx$ USD 67.2M — roughly **6.7× worse** than AC. The whole point of Almgren–Chriss at this $\lambda$ is to spend a little extra impact (USD 5M instead of USD 0.5M) to slash the risk integral (USD 5M instead of USD 66.7M) by front-loading the schedule.

At a lower risk aversion $\lambda = 0.001$, the picture compresses: $\kappa = 0.4$, $\coth(2) \approx 1.037$, AC total $\approx \sqrt{\epsilon \lambda \sigma^2} \cdot Q^2 \coth(\kappa T) = \sqrt{10^{-12}} \cdot 10^{12} \cdot 1.037 \approx$ USD 1.04M, while TWAP impact stays at USD 0.5M and risk drops to $\approx$ USD 0.667M, total USD 1.17M. AC and TWAP are now nearly tied (AC ~10\% cheaper). The right tool is whichever balances the two costs at the desk's risk-aversion level — high $\lambda$ → AC wins decisively; low $\lambda$ → AC and TWAP converge.

**Key observations**:
- **Conservative** ($\lambda$ small, $\kappa$ small): nearly TWAP — pays tiny impact, but inventory exposure builds risk through time.
- **Aggressive** ($\lambda$ large, $\kappa T \gg 1$): nearly all volume in the first fraction of $T$ — impact cost dominates, risk is squeezed to zero.
- **Optimal $\lambda$** depends on market regime (calm $\to$ small $\lambda$, stressed $\to$ large $\lambda$).

**Step 5 — Trajectory visualization**:

```
Inventory (% of Q)
100% |●
     | ●●●   Conservative (slow)
 75% |   ●●●
     |      ●●●
 50% |      ▲●●●
     |     ▲▲  ●●
 25% |   ▲▲      ●●
     | ▲▲          ●
  0% |■_____________●_____ Balanced
     0   1   2   3   4   5
          Time (days)

     ■ = Aggressive (front-loaded)
     ▲ = Balanced
     ● = Conservative (back-loaded)
```

**Step 6 — Sensitivity analysis**:

"Front-load %" below = $1 - q(1)/Q$, the fraction of $Q$ liquidated by the end of day 1.

**Effect of volatility** (holding $\lambda = 0.1$, $\epsilon = 2.5\times 10^{-6}$, $Q = 10^6$, $T = 5$):

| $\sigma$ | $\kappa$ | Front-load % (day 1) | Impact Cost | Risk Cost |
|-----------|-----------|----------------------|-------------|-----------|
| 0.01 | 2.00 | 86.5% | \$2.50M | \$2.50M |
| 0.02 | 4.00 | 98.2% | \$5.00M | \$5.00M |
| 0.04 | 8.00 | 100.0% | \$10.00M | \$10.00M |

Higher volatility raises $\kappa$, pulling the inventory schedule sharply earlier — by $\sigma = 0.04$ essentially everything is sold on day 1. The fact that impact and risk are equal in each row is not coincidence: it is the Almgren–Chriss equipartition property at large $\kappa T$, with both pieces approaching $\tfrac{1}{2}\sqrt{\epsilon\lambda\sigma^2} \cdot Q^2$.

**Effect of temporary impact** (holding $\sigma = 0.02$, $\lambda = 0.1$):

| $\epsilon$ ($\times 10^{-6}$) | $\kappa$ | Front-load % (day 1) | Impact Cost | Risk Cost |
|------------------------------------|-----------|----------------------|-------------|-----------|
| 1.0 | 6.32 | 99.8% | \$3.16M | \$3.16M |
| 2.5 | 4.00 | 98.2% | \$5.00M | \$5.00M |
| 5.0 | 2.83 | 94.1% | \$7.07M | \$7.07M |

Larger $\epsilon$ (more impact) lowers $\kappa$, slowing the schedule and *increasing* the equipartition cost since both pieces scale as $\sqrt{\epsilon\lambda\sigma^2}$. The lesson: in liquid names ($\epsilon$ small) you can finish fast cheaply; in illiquid names you spread out and pay both impact and risk.

**Step 7 — Production implementation**:

```python
import numpy as np

def almgren_chriss_trajectory(Q, T, sigma, epsilon, lambda_risk, n_steps=100):
    """
    Compute Almgren-Chriss optimal execution trajectory.
    
    Args:
        Q: Initial shares to liquidate
        T: Time horizon (days)
        sigma: Daily volatility
        epsilon: Temporary impact parameter
        lambda_risk: Risk aversion parameter
        n_steps: Number of time steps
    
    Returns:
        times: Array of times
        inventory: Optimal inventory q(t)
        trade_rate: Optimal trading rate v(t)
    """
    # Urgency parameter
    kappa = np.sqrt(lambda_risk * sigma**2 / epsilon)
    
    # Time grid
    times = np.linspace(0, T, n_steps)
    
    # Inventory trajectory
    sinh_kappa_T = np.sinh(kappa * T)
    inventory = Q * np.sinh(kappa * (T - times)) / sinh_kappa_T
    
    # Trading rate
    trade_rate = kappa * inventory
    
    # Costs
    impact_cost = epsilon * np.trapz(trade_rate**2, times)
    risk_cost = lambda_risk * sigma**2 * np.trapz(inventory**2, times)
    total_cost = impact_cost + risk_cost
    
    return {
        'times': times,
        'inventory': inventory,
        'trade_rate': trade_rate,
        'impact_cost': impact_cost,
        'risk_cost': risk_cost,
        'total_cost': total_cost,
        'kappa': kappa
    }

# Example usage
result = almgren_chriss_trajectory(
    Q=1e6, T=5, sigma=0.02, epsilon=2.5e-6, lambda_risk=0.1
)
print(f"Kappa (urgency): {result['kappa']:.2f}")
print(f"Day 1 completion: {(1 - result['inventory'][20]/1e6)*100:.1f}%")
print(f"Impact cost: USD {result['impact_cost']:.0f}")
print(f"Risk cost: USD {result['risk_cost']:.0f}")
```

**Step 8 — Validation checklist**:

✓ **Boundary conditions**: q_0 = Q, q_T = 0 ✓  
✓ **Monotonicity**: q_t strictly decreasing ✓  
✓ **Limiting cases**: As $\lambda \to 0$, $\kappa \to 0$, q_t → Q(1 - t/T) (TWAP) ✓  
✓ **Scaling**: Doubling Q doubles all costs (linear in size) ✓  
✓ **Parameter sensitivity**: Reasonable response to $\sigma, \epsilon, \lambda$ changes ✓

**Common Pitfalls**:

⚠️ **Permanent impact ignored**: Almgren–Chriss assumes temporary impact only; extend for permanent impact  
⚠️ **Deterministic trajectory**: Optimal path is deterministic; doesn't adapt to price moves (add feedback control)  
⚠️ **Gaussian assumption**: Risk cost assumes normal returns; fails for jumps (use robust objective)  
⚠️ **Single asset**: Multi-asset execution requires portfolio correlation (covariance matrix $\Sigma$)

**Finance Connection**:
- **Execution algorithms**: VWAP, TWAP, POV are special cases or heuristics (Ch 26)
- **Transaction cost analysis (TCA)**: Compare realized execution to Almgren–Chriss benchmark
- **Optimal liquidation**: Distressed selling, portfolio unwinding under stress (Ch 27)
- **Market making**: Inventory management with symmetric buy/sell (§32.2.1)

**Extensions**:
1. **Permanent impact**: Add $\eta \int v_t dt$ term (affects long-run price)
2. **Stochastic control**: Feedback policy v_t = f(q_t, S_t) adapting to price moves
3. **Arrival price benchmark**: Minimize expected shortfall relative to initial price
4. **Discrete-time**: Almgren–Chriss has closed-form discrete analog for fixed time slices

**Implementation Note**: For production, calibrate $\epsilon, \sigma, \lambda$ from historical executions using TCA data. Typical institutional values: $\epsilon \sim 10^{-6}$–10^-5 for liquid stocks, $\lambda \sim 0.01$–1.0 depending on urgency. Monitor realized slippage and adjust parameters weekly.

---

<a name="section-32-2-6-mean-variance-portfolio-optimization-stoch-ctrl-01"></a>
### 32.2.6 Mean-Variance Portfolio Optimization (``–``)

- Wealth dynamics $dX_t = X_t[(r + \pi_t^T(\mu - r \mathbf{1})) dt + \pi_t^T \Sigma^{1/2} dW_t]$.
- HJB yields optimal policy $\pi_t^\ast = \frac{1}{\gamma} \Sigma^{-1}(\mu - r\mathbf{1})$ for CRRA utility.
- Include extensions with stochastic opportunity sets (hedging demand) and risk constraints.

#### Worked Example 32.2.3: Merton Portfolio Problem with CRRA Utility

> **🎯 Why This Matters**  
> The Merton problem is the cornerstone of continuous-time portfolio theory—every robo-advisor, target-date fund, and dynamic allocation strategy builds on this foundation. It provides closed-form optimal wealth allocation and reveals the myopic property: optimal weights don't depend on time horizon.

**Problem Setup**: An investor allocates wealth between:
- **Risk-free asset**: Earns rate r
- **Risky asset** (stock): Follows geometric Brownian motion

**Wealth dynamics**:

$$
dX_t = X_t \left[(r + \pi_t(\mu - r)) dt + \pi_t \sigma dW_t\right]
$$

where:
- X_t = wealth at time t
- $\pi_t$ = fraction of wealth in risky asset
- $W_t$ = Brownian motion
- $\mu$ = expected return of stock
- $\sigma$ = volatility of stock
- r = risk-free rate

**Objective**: Maximize expected utility of terminal wealth:

$$
\max_{\pi} \mathbb{E}\left[\frac{X_T^{1-\gamma}}{1-\gamma}\right]
$$

where $\gamma \gt 0$ is the **coefficient of relative risk aversion** (CRRA).

**Parameters**:
- Initial wealth: X_0 = 1,000,000
- Time horizon: T = 10 years
- Stock expected return: $\mu = 0.10$ (10% per year)
- Stock volatility: $\sigma = 0.20$ (20% per year)
- Risk-free rate: r = 0.03 (3% per year)
- Risk aversion: $\gamma \in \\{0.5, 1, 2, 5, 10\\}$ (five scenarios)

**Step 1 — HJB equation and verification**:

Define value function:

$$
V(x, t) = \max_{\pi} \mathbb{E}\left[\frac{X_T^{1-\gamma}}{1-\gamma}  \Big|  X_t = x\right]
$$

HJB equation:

$$
V_t + \max_{\pi} \left\\{x[r + \pi(\mu - r)] V_x + \frac{1}{2} x^2 \pi^2 \sigma^2 V_{xx}\right\\} = 0
$$

Terminal condition: $V(x, T) = \frac{x^{1-\gamma}}{1-\gamma}$

**First-order condition** (maximize over $\pi$):

$$
x(\mu - r) V_x + x^2 \pi \sigma^2 V_{xx} = 0
$$

$$
\pi^\ast = -\frac{(\mu - r) V_x}{\sigma^2 x V_{xx}}
$$

**Step 2 — Guess power-law value function**:

Try $V(x, t) = \frac{x^{1-\gamma}}{1-\gamma} e^{-\delta(T - t)}$ for some constant $\delta$.

Compute derivatives:

$$
V_x = x^{-\gamma} e^{-\delta(T-t)},   V_{xx} = -\gamma x^{-\gamma-1} e^{-\delta(T-t)},   V_t = \delta V(x, t)
$$

Substitute into FOC:

$$
\pi^\ast = -\frac{(\mu - r) x^{-\gamma}}{\sigma^2 x(-\gamma x^{-\gamma-1})} = \frac{\mu - r}{\gamma \sigma^2}
$$

**Key result**: Optimal portfolio weight is **constant** (myopic property)!

> **Why "myopic"?** $\pi^\ast = (\mu - r)/(\gamma \sigma^2)$ depends only on the **current** Sharpe-like ratio and risk aversion — **not** on time-to-horizon $T$ nor current wealth $X_t$. With constant investment opportunities, today's optimal allocation equals the one-period optimum: there is no hedging demand for future variation in opportunities, hence "myopic". The result **fails** the moment $\mu$ or $\sigma$ becomes stochastic (Heston, regime-switching, mean-reverting returns) — then an **intertemporal hedging term** appears that hedges the value function's sensitivity to changes in the opportunity set, not just to wealth (cf. Merton's intertemporal CAPM, Step 7a).

**Step 3 — Optimal portfolio weights for different risk aversions**:

$$
\pi^\ast = \frac{\mu - r}{\gamma \sigma^2} = \frac{0.10 - 0.03}{\gamma (0.20)^2} = \frac{0.07}{0.04 \gamma} = \frac{1.75}{\gamma}
$$

| Risk Aversion $\gamma$ | $\pi^\ast$ (stock %) | Cash % | Interpretation |
|--------------------------|---------------------|--------|----------------|
| 0.5 | 350% | -250% | Highly aggressive (leveraged) |
| 1.0 | 175% | -75% | Aggressive (leveraged) |
| 2.0 | 87.5% | 12.5% | Moderate |
| 5.0 | 35% | 65% | Conservative |
| 10.0 | 17.5% | 82.5% | Very conservative |

**Kelly criterion** ($\gamma = 1$): Maximizes log wealth, gives $\pi^\ast = 175\\%$ (leverage 1.75×).

**Step 4 — Wealth trajectories simulation**:

Simulate 1,000 paths for each $\gamma$:

$$
dX_t = X_t \left[(r + \pi^\ast(\mu - r)) dt + \pi^\ast \sigma dW_t\right]
$$

With optimal $\pi^\ast = \frac{\mu - r}{\gamma \sigma^2}$, wealth dynamics become:

$$
dX_t = X_t \left[\left(r + \frac{(\mu-r)^2}{\gamma \sigma^2}\right) dt + \frac{\mu-r}{\gamma \sigma} dW_t\right]
$$

Solution:

$$
X_T = X_0 \exp\left\\{\left[r + \pi^\ast(\mu-r) - \tfrac{1}{2}(\pi^\ast\sigma)^2\right]T + \pi^\ast\sigma  W_T\right\\}
$$

**Expected terminal wealth**:

$$
\mathbb{E}[X_T] = X_0 \exp\\{\left[r + \pi^\ast(\mu - r)\right]T\\} ,   \pi^\ast = \frac{\mu - r}{\gamma\sigma^2}
$$

**Numerical results** (T = 10 years, initial wealth $X_0 = $ \$1M, computed from the lognormal closed forms — $\mathbb{E}[X_T] = X_0 e^{(r+\pi^\ast(\mu-r))T}$, $\mathrm{median}(X_T) = X_0 e^{(r+\pi^\ast(\mu-r) - \tfrac{1}{2}(\pi^\ast\sigma)^2)T}$, $\mathrm{Std}(X_T) = \mathbb{E}[X_T]\sqrt{e^{(\pi^\ast\sigma)^2 T}-1}$):

| $\gamma$ | $\pi^\ast$ | $\mathbb{E}[X_T]$ | Median $X_T$ | Std Dev $X_T$ | $P(X_T \lt X_0)$ |
|------------|-----------|-------------------|---------------|----------------|---------------------|
| 0.5 | 350% | \$15.64M | \$1.35M | \$180.6M | 44.6% |
| 1.0 | 175% | \$4.59M | \$2.49M | \$7.12M | 20.5% |
| 2.0 | 87.5% | \$2.49M | \$2.14M | \$1.49M | 8.5% |
| 5.0 | 35% | \$1.72M | \$1.68M | \$0.39M | 0.9% |
| 10.0 | 17.5% | \$1.53M | \$1.52M | \$0.17M | 0.01% |

**Key observations**:
- Higher leverage ($\gamma$ lower) → higher expected wealth but **enormous** variance and median that can sit far below the mean (lognormal skew). At $\gamma=0.5$ the *expected* terminal wealth is \$15.6M but the median is only \$1.35M — half of paths end below \$1.35M, a few rare blow-up paths drag the average way up.
- $\gamma = 1$ (Kelly) is special: it maximizes $\mathbb{E}[\log X_T]$ — equivalent to maximizing the **growth rate of median wealth**, which dominates expected log-wealth.
- Probability of falling below initial wealth **decreases** monotonically with $\gamma$: more cash → tighter distribution around drift $r$, fewer down paths. The very high $P(\text{loss})$ at low $\gamma$ comes from massive volatility, not from a lower mean.

**Step 5 — Wealth distribution at maturity**:

Terminal wealth is lognormal:

$$
\log X_T \sim N\left(\log X_0 + \left[r + \frac{(\mu-r)^2}{\gamma \sigma^2} - \frac{(\mu-r)^2}{2 \gamma^2 \sigma^2}\right]T, \ \frac{(\mu-r)^2}{\gamma^2 \sigma^2}   T\right)
$$

Quantiles for $\gamma = 2$ (moderate; $\pi^\ast = 87.5\\%$, log-mean = 0.7594, log-std = 0.5534):
- 5th percentile: \$0.86M (14.0% loss)
- 25th percentile: \$1.47M (47.1% gain)
- 50th percentile (median): \$2.14M (113.7% gain)
- 75th percentile: \$3.10M (210.4% gain)
- 95th percentile: \$5.31M (431.0% gain)

**Step 6 — Continuous rebalancing requirement**:

Optimal policy requires **continuous rebalancing** to maintain $\pi^\ast$. In discrete time (e.g., daily):

If wealth grows: $X_{t+\Delta t} = X_t(1 + r_{\text{portfolio}})$, rebalance to:

$$
\text{Dollar amount in stock} = \pi^\ast X_{t+\Delta t}
$$

**Example** ($\gamma = 2$, $\pi^\ast = 87.5\\%$):
- Day 0: $X_0 = $ \$1M → invest \$875K in stock, \$125K in cash.
- Day 1: stock up 2\% → stock leg \$892.5K, cash \$125K, $X_1 = $ \$1,017.5K → rebalance to \$890.3K stock and \$127.2K cash (sell \$2.2K of stock).
- Day 2: stock down 1\% → stock leg \$881.4K, cash \$127.2K, $X_2 = $ \$1,008.6K → rebalance to \$882.5K stock and \$126.1K cash (buy \$1.1K of stock).

Transaction costs make continuous rebalancing impractical; use band triggers (e.g., rebalance when drift exceeds ±5%).

**Step 7 — Extensions and practical adjustments**:

**a) Finite horizon with time-varying opportunity set**:

If $\mu, \sigma$ are stochastic (Heston, regime-switching), optimal $\pi_t$ becomes state-dependent:

$$
\pi_t = \frac{\mu_t - r}{\gamma \sigma_t^2} + \underbrace{\text{hedging demand}}_{\text{intertemporal}}
$$

**b) Leverage constraints**:

Impose $\pi_t \in [0, 1]$ (no shorting, no leverage):

$$
\pi_t^{\text{constrained}} = \max\left(0, \min\left(1, \frac{\mu - r}{\gamma \sigma^2}\right)\right)
$$

For $\gamma \lt 1.75$, constraint binds → invest 100% in stock.

**c) Multiple risky assets**:

With n assets, optimal weights:

$$
\boldsymbol{\pi}^\ast = \frac{1}{\gamma} \Sigma^{-1} (\boldsymbol{\mu} - r\mathbf{1})
$$

where $\Sigma$ is covariance matrix, $\boldsymbol{\mu}$ is expected return vector.

**Step 8 — Validation and diagnostics**:

✓ **Limiting cases**: As $\gamma \to \infty$, $\pi^\ast \to 0$ (all cash) ✓  
✓ **As $\gamma \to 0$**: $\pi^\ast \to \infty$ (risk-neutral, infinite leverage) ✓  
✓ **Sharpe ratio**: Portfolio Sharpe = $\frac{\mu - r}{\sigma} \pi^\ast$ ✓  
✓ **Wealth never negative**: Geometric Brownian motion ensures X_t > 0 ✓  
✓ **Utility check**: Substituting $\pi^\ast$ into HJB satisfies equation ✓

**Common Pitfalls**:

⚠️ **Parameter estimation error**: Small errors in $\mu$ estimation cause large $\pi^\ast$ errors (use robust estimates)  
⚠️ **Transaction costs ignored**: Continuous rebalancing impossible; use no-trade bands  
⚠️ **Constant parameters assumption**: Market regimes change; use adaptive $\gamma$ or Bayesian updates  
⚠️ **Leverage risk**: For $\gamma \lt 1$, leverage can cause margin calls and forced liquidation

**Finance Connection**:
- **Robo-advisors**: Use Merton framework with age-based $\gamma$ (higher for younger investors) (Ch 28)
- **Target-date funds**: Glide path is time-varying $\pi_t$ approximating Merton with stochastic mortality
- **Risk parity**: Set $\pi_i$ proportional to $1/\sigma_i$ (ignores expected returns, focuses on risk balance)
- **Tactical asset allocation**: Adjust $\mu_t$ based on market signals; recompute $\pi_t^\ast$

**Implementation Note**:

```python
import numpy as np

def merton_optimal_portfolio(mu, r, sigma, gamma, X0, T, n_paths=1000, n_steps=252):
    """
    Simulate wealth under Merton optimal portfolio.
    
    Args:
        mu: Expected return of risky asset
        r: Risk-free rate
        sigma: Volatility of risky asset
        gamma: Risk aversion coefficient
        X0: Initial wealth
        T: Time horizon
        n_paths: Number of simulation paths
        n_steps: Time steps per horizon
    
    Returns:
        dict with optimal weight, wealth paths, statistics
    """
    # Optimal portfolio weight
    pi_star = (mu - r) / (gamma * sigma**2)
    
    # Time grid
    dt = T / n_steps
    times = np.linspace(0, T, n_steps + 1)
    
    # Simulate wealth paths
    X = np.zeros((n_paths, n_steps + 1))
    X[:, 0] = X0
    
    for i in range(n_steps):
        dW = np.random.normal(0, np.sqrt(dt), n_paths)
        drift = (r + pi_star * (mu - r)) * dt
        diffusion = pi_star * sigma * dW
        X[:, i+1] = X[:, i] * np.exp(drift - 0.5*(pi_star*sigma)**2*dt + diffusion)
    
    # Statistics
    X_T = X[:, -1]
    stats = {
        'pi_star': pi_star,
        'expected_X_T': np.mean(X_T),
        'median_X_T': np.median(X_T),
        'std_X_T': np.std(X_T),
        'prob_loss': np.mean(X_T < X0),
        'percentiles': np.percentile(X_T, [5, 25, 50, 75, 95])
    }
    
    return X, times, stats

# Example
X, times, stats = merton_optimal_portfolio(
    mu=0.10, r=0.03, sigma=0.20, gamma=2.0, X0=1e6, T=10
)
print(f"Optimal stock allocation: {stats['pi_star']*100:.1f}%")
print(f"Expected terminal wealth: USD {stats['expected_X_T']:,.0f}")
print(f"Probability of loss: {stats['prob_loss']*100:.1f}%")
```

**Production considerations**:
- Treat $\mu$ estimation as a model risk problem: prefer shrinkage/priors and robustness checks over taking the sample mean literally.
- Choose $\gamma$ (risk aversion) as a policy parameter (e.g., via risk profiling) and stress-test sensitivity to $\mu, \sigma$ estimation error.
- Impose leverage/position limits and constraints; the right bounds are firm-, product-, and jurisdiction-dependent.
- Rebalance on a schedule or trigger-based policy (turnover/tax vs tracking error); log triggers and run performance attribution.
- Monitor realized performance vs model assumptions (and do not overfit to short-window Sharpe).

---

<a name="section-32-2-summary-mini-glossary"></a>
### Section 32.2 Summary & Mini-Glossary

- **Key Takeaway**: Dynamic programming and viscosity HJB theory deliver implementable control strategies for execution and allocation.
- **Validation Focus**: DPP justification, discretization convergence, policy diagnostics.
- **Finance Integration**: Optimal execution (Ch 26), portfolio management (Ch 28), American options linkage (Ch 13, §31.1.4).

**Mini-Glossary**

- `` – Bellman recursion for discrete-time control.
- `` – HJB PDE characterization of continuous-time control problems.
- `` – Viscosity solutions ensuring uniqueness for non-smooth HJBs.
- `` – Almgren–Chriss execution trajectory.
- `` – Mean-variance optimal portfolio allocation formula.

---

<a name="section-32-3-tail-risk-extreme-value-theory"></a>
## Section 32.3: Tail Risk & Extreme Value Theory

> **Tone**: Normality lies—EVT quantifies extremes and coherent risk measures for governance-grade tail reporting.

<a name="section-32-3-0-motivation-risk-narrative"></a>
### 32.3.0 Motivation & Risk Narrative

> **🎯 Pain Point**  
> VaR models failing during crises reveal missing tail modeling (fat tails, tail dependence, non-stationarity). Model risk governance often expects tail diagnostics and a clear ES vs VaR story; exact regulatory requirements are jurisdiction- and framework-dependent.

- **Scenario**: Risk team must estimate an extreme-quantile VaR/ES (e.g., 99\%+) for an FX portfolio; naive Gaussian assumptions and small-sample historical estimates can be misleading.
- **Validation Requirement**: Provide threshold diagnostics, tail dependence metrics, and an explainable VaR vs ES comparison (including limitations).

Concept IDs: ``–``, ``–``.

---

<a name="section-32-3-1-extreme-value-distributions-extreme-val-001extreme"></a>
### 32.3.1 Extreme Value Distributions (``–``)

- Fisher–Tippett–Gnedenko theorem: block maxima converge to GEV family.
- Gumbel, Fréchet, Weibull cases unify via shape parameter $\xi$.
- Estimation via maximum likelihood, probability-weighted moments.
- Return level plots: $z_p = \hat{\mu} - \hat{\sigma}/\hat{\xi} [1 - (-\log(1-p))^{-\hat{\xi}}]$.
- Example: Monthly equity drawdown maxima; estimate 20-year return level.

---

<a name="section-32-3-2-peaks-over-threshold-gpd-extreme-val-004extreme-va"></a>
### 32.3.2 Peaks-Over-Threshold & GPD (``–``)

- Pickands–Balkema–de Haan: exceedances over threshold u follow GPD.
- Mean excess plot and parameter stability to choose u.
- VaR/ES formulas with GPD tail; emphasize $\xi \lt 1$ for finite mean.
- Example: FX returns; select threshold using mean excess plot, estimate 99.9\% VaR/ES.

#### Worked Example 32.3.1: EVT-Based 99.9\% VaR/ES for FX Portfolio

> **🎯 Why This Matters**  
> Extreme-quantile tail estimates are used in capital, limits, and stress frameworks (and are scrutinized by model risk teams). EVT is one tool for tail extrapolation—but it is not “push-button”: assumptions, threshold choice, and uncertainty quantification matter.

**Problem Setup**: A bank holds an FX portfolio with 2 years of daily P&L data (500 observations). Risk committee needs 99.9\% VaR and Expected Shortfall (ES) for overnight holding period.

**Data**: Daily portfolio P&L returns $R_1, \ldots, R_{500}$, and losses defined as $L_i := -R_i$ (so losses are positive).

**Parameters**:
- Sample size: n = 500 daily observations
- Confidence level: 99.9\% (1-in-1000 day event)
- Target: 1-day VaR and ES

**Step 1 — Data preparation and summary statistics**:

Sample portfolio losses (sorted, largest 20):
```
Top 20 losses: [4.82, 4.35, 4.12, 3.98, 3.76, 3.65, 3.52, 3.41, 3.28, 3.15,
                3.02, 2.91, 2.83, 2.74, 2.66, 2.58, 2.51, 2.44, 2.37, 2.31]
```

Summary statistics (computed from the sorted-and-padded loss series; numbers are illustrative for the worked example):
- Mean loss: $\bar{L} = 0.015\\%$
- Standard deviation: $\sigma_L = 0.85\\%$
- Sample skewness: $\sim 1$ (mildly right-skewed)
- Sample kurtosis: $\sim 7$ (heavier-than-Gaussian tails)

**Naive Gaussian estimate** (for comparison):

$$
VaR_{99.9\\%}^{\text{Gaussian}} = \bar{L} + 3.09 \sigma_L = 0.015 + 3.09(0.85) = 2.64\\%
$$

This **underestimates** tail risk: with $n = 500$ observations, the empirical $99.9\\%$ quantile is essentially the sample maximum $\approx 4.82\\%$ (only $\sim 0.5$ observations are expected past it). The Gaussian estimate misses by nearly $2.2\\%$ — a factor of $\sim 1.8$. EVT will close most of that gap.

**Step 2 — Mean excess plot for threshold selection**:

For candidate thresholds u, compute mean excess:

$$
e(u) = \mathbb{E}[L - u \mid L \gt u] = \frac{1}{n_u} \sum_{L_i \gt u} (L_i - u)
$$

where n_u = number of exceedances.

**Threshold candidates and mean excess**:

| Threshold u (\%) | Exceedances n_u | Mean Excess e(u) (\%) | Std Error |
|----------------------|---------------------|---------------------------|-----------|
| 1.5 | 72 | 0.68 | 0.11 |
| 2.0 | 38 | 0.82 | 0.15 |
| 2.5 | 18 | 0.95 | 0.23 |
| 3.0 | 9 | 1.12 | 0.37 |
| 3.5 | 4 | 1.08 | 0.54 |

**Mean excess plot interpretation**:
- For GPD, e(u) should be approximately linear in u above threshold
- Choose u where linearity begins and n_u remains sufficient (typically 30-100 exceedances)
- **Selected threshold**: $u = 2.0\\%$ (38 exceedances, ~7.6\% of data)

**Step 3 — GPD parameter estimation (Maximum Likelihood)**:

Generalized Pareto Distribution (GPD) for exceedances $Y = L-u$ given $L\gt u$:

$$
F(y) = 1 - \left(1 + \frac{\xi y}{\sigma}\right)^{-1/\xi}
$$

for $y = L - u \gt 0$ (exceedances), where:
- $\sigma \gt 0$: scale parameter
- $\xi$: shape parameter (tail index)

**Maximum Likelihood Estimates** (from 38 exceedances):

$$
\hat{\xi} = 0.18,   \hat{\sigma} = 0.65\\%
$$

**Standard errors** (from Fisher information):

$$
\text{SE}(\hat{\xi}) = 0.09,   \text{SE}(\hat{\sigma}) = 0.12\\%
$$

**Interpretation**:
- $\hat{\xi} \gt 0$: Heavy-tailed (Fréchet domain)
- $\hat{\xi} = 0.18$ implies tail behaves like x^-1/0.18 = x^-5.6 (slower decay than exponential)
- Confidence interval for $\xi$: [0.00, 0.36] at 95\% (excludes $\xi \lt 0$, consistent with heavy tails)

**Step 4 — VaR calculation with GPD tail**:

For probability level p = 0.999 (99.9\% VaR):

Fraction of data above threshold: $\zeta_u = n_u / n = 38/500 = 0.076$

If $p \gt 1 - \zeta_u$ (i.e., in the GPD tail), VaR is:

$$
VaR_p = u + \frac{\hat{\sigma}}{\hat{\xi}} \left[\left(\frac{n}{n_u}(1-p)\right)^{-\hat{\xi}} - 1\right]
$$

> **Why $(n/n_u)(1-p)$ and not just $(1-p)$?** The GPD describes the tail **conditional on exceeding** $u$, so probabilities under it are normalized by $\zeta_u = n_u/n$, the unconditional probability of being in the tail. The "global" tail probability $1-p$ scales up to $(1-p)/\zeta_u = (n/n_u)(1-p)$ when expressed on the conditional GPD scale. Forgetting this scaling underestimates VaR — it would treat **every** observation as if it were already in the tail.

Compute:

$$
VaR_{99.9\\%} = 2.0 + \frac{0.65}{0.18} \left[\left(\frac{500}{38}(0.001)\right)^{-0.18} - 1\right]
$$

$$
= 2.0 + 3.61 \left[(0.0132)^{-0.18} - 1\right] = 2.0 + 3.61 \left[2.18 - 1\right] = 2.0 + 4.26 = 6.26\\%
$$

**99.9\% VaR = 6.26\%**

**Step 5 — Expected Shortfall (ES) calculation**:

Expected Shortfall (also called CVaR or tail VaR):

$$
ES_p = \mathbb{E}[L \mid L \gt VaR_p]
$$

For GPD ($\xi \lt 1$):

$$
ES_p = \frac{VaR_p}{1 - \xi} + \frac{\hat{\sigma} - \hat{\xi} u}{1 - \hat{\xi}}
$$

Compute:

$$
ES_{99.9\\%} = \frac{6.26}{1 - 0.18} + \frac{0.65 - 0.18(2.0)}{1 - 0.18}
$$

$$
= \frac{6.26}{0.82} + \frac{0.29}{0.82} = 7.63 + 0.35 = 7.99\\%\ (\approx 7.99\\%)
$$

**99.9\% ES = 7.99\%**

**Step 6 — Results comparison and validation**:

| Method | 99.9\% VaR | 99.9\% ES | Ratio ES/VaR |
|--------|-----------|----------|--------------|
| Gaussian | 2.64\% | 2.88\% | 1.09 |
| Historical (empirical) | 4.82\% | — | — |
| **EVT (GPD)** | **6.26\%** | **7.99\%** | **1.28** |

(Gaussian ES uses the closed form $\bar{L} + \sigma_L \cdot \phi(z_p)/(1-p)$ with $z_{0.999} = 3.0902$, $\phi(z_{0.999}) = 0.003367$.)

**Key observations**:
- **Gaussian ES is ~64\% lower than EVT ES** (2.88\% vs 7.99\%)
- EVT captures tail thickness missed by the normality assumption
- ES/VaR ratio of 1.28 reflects heavy-tailed GPD ($\xi = 0.18$); the Gaussian ratio is much closer to 1 (thin-tailed)
- Historical quantile underestimates (limited to sample maximum; doesn't extrapolate)

**Step 7 — Diagnostic checks and stability**:

**a) Parameter stability across thresholds**:

| Threshold u | $\hat{\xi}$ | $\hat{\sigma}$ | 95\% CI for $\xi$ |
|-----------------|---------------|------------------|--------------------|
| 1.8\% | 0.22 | 0.68 | [0.04, 0.40] |
| 2.0\% | 0.18 | 0.65 | [0.00, 0.36] |
| 2.2\% | 0.15 | 0.61 | [-0.05, 0.35] |

Estimates reasonably stable → threshold choice valid.

**b) Q-Q plot for GPD fit**:

Quantile-quantile plot comparing:
- Empirical quantiles of exceedances
- Theoretical GPD quantiles with $\hat{\xi}, \hat{\sigma}$

```
Theoretical GPD Quantiles
  5 |                        ●
    |                    ●●
  4 |               ●●●
    |          ●●●
  3 |      ●●●
    |  ●●●
  2 |●●
    |___________________________
    0   1   2   3   4   5
        Empirical Quantiles
```

Points lie close to 45° line → good fit.

**c) Likelihood ratio test for $\xi = 0$ (exponential tail)**:

$$
\text{LR} = 2[\ell(\hat{\xi}, \hat{\sigma}) - \ell(0, \hat{\sigma}_0)] = 6.8 \sim \chi^2_1
$$

P-value = 0.009 → **reject exponential** in favor of heavy-tailed GPD.

**Step 8 — Backtesting and reporting (framework-dependent)**:

- **VaR backtesting**: For a VaR level $p$ over $T$ days, the expected number of exceptions is $T(1-p)$ under idealized assumptions. In practice, use the backtesting rules mandated by your framework (often traffic-light/binomial-style tests plus qualitative reviews).
- **ES validation**: ES is harder to backtest than VaR; many shops combine VaR/ES backtests, stress scenarios, and stability diagnostics (threshold sensitivity, tail index uncertainty) in the validation pack.
- **Capital**: Market-risk capital frameworks (e.g., ES-based regimes) have detailed prescriptions. Treat any “capital formula” here as a *toy illustration*—always consult the current rule text and internal model governance.

**Step 9 — Production implementation**:

```python
import numpy as np
from scipy.stats import genpareto
from scipy.optimize import minimize

def gpd_fit_mle(exceedances):
    """Fit GPD to exceedances via maximum likelihood."""
    def neg_log_likelihood(params):
        xi, sigma = params
        if sigma <= 0:
            return np.inf
        return -np.sum(genpareto.logpdf(exceedances, xi, scale=sigma))
    
    # Initial guess
    x0 = [0.1, np.std(exceedances)]
    
    # Optimize
    result = minimize(neg_log_likelihood, x0, method='L-BFGS-B',
                      bounds=[(-0.5, 0.5), (0.01, None)])
    
    xi_hat, sigma_hat = result.x
    return xi_hat, sigma_hat

def gpd_var_es(data, threshold, confidence=0.999):
    """Compute VaR and ES using GPD for tail."""
    # Extract exceedances
    exceedances = data[data > threshold] - threshold
    n_exceed = len(exceedances)
    n_total = len(data)
    
    # Fit GPD
    xi_hat, sigma_hat = gpd_fit_mle(exceedances)
    
    # VaR calculation
    zeta_u = n_exceed / n_total
    if 1 - confidence < zeta_u:
        # In tail beyond threshold: use GPD extrapolation
        var = threshold + (sigma_hat / xi_hat) * \
              ((n_total / n_exceed * (1 - confidence))**(-xi_hat) - 1)
    else:
        # Probability mass below threshold: use empirical quantile
        var = np.quantile(data, confidence)
    
    # ES calculation
    if xi_hat < 1:
        es = var / (1 - xi_hat) + (sigma_hat - xi_hat * threshold) / (1 - xi_hat)
    else:
        es = np.inf  # Infinite mean
    
    return {
        'threshold': threshold,
        'n_exceedances': n_exceed,
        'xi': xi_hat,
        'sigma': sigma_hat,
        'var': var,
        'es': es
    }

# Example usage
np.random.seed(42)
# Simulate heavy-tailed data (Student-t with 5 df)
from scipy.stats import t
data = np.abs(t.rvs(5, size=500) * 0.85 + 0.015)

result = gpd_var_es(data, threshold=2.0, confidence=0.999)
print(f"Threshold: {result['threshold']:.2f}\%")
print(f"Shape (ξ): {result['xi']:.3f}")
print(f"99.9\% VaR: {result['var']:.2f}\%")
print(f"99.9\% ES:  {result['es']:.2f}\%")
```

**Step 10 — Common pitfalls and best practices**:

⚠️ **Too few exceedances**: n_u < 30 makes GPD unstable; lower threshold  
⚠️ **Too many exceedances**: n_u > 0.1n violates "tail only" assumption; raise threshold  
⚠️ **Time-varying volatility**: Adjust returns by realized vol before EVT (de-GARCH)  
⚠️ **Temporal dependence**: Use block maxima (GEV) instead if returns clustered  
⚠️ **Finite sample bias**: Bootstrap confidence intervals for $\hat{\xi}$ (Hill estimator)

**Finance Connection**:
- **Model risk / governance**: Tail extrapolation needs explicit diagnostics + uncertainty quantification; requirements vary by firm and jurisdiction (Ch 27)
- **Stress testing**: EVT “return levels” give a language for extreme-quantile scenarios (confidence levels are framework-specific) (Ch 27)
- **Portfolio VaR**: Apply EVT to portfolio-level P&L, not individual assets (Ch 28)
- **Copula modeling**: Combine with tail dependence (§32.3.3) for multi-asset risk

**Implementation Note**: For production, update GPD calibration on a rolling window (cadence depends on product and regime). Monitor parameter stability and define governance thresholds for “regime change” alerts. If the output is used for limits/capital allocation, consider conservative choices (e.g., upper confidence bounds) and document the rationale.

---

<a name="section-32-3-3-tail-dependence-tail-risk-001tail-risk-002"></a>
### 32.3.3 Tail Dependence (``–``)

- Upper/lower tail dependence coefficients from copulas.
- Gaussian copula has zero tail dependence; t-copula exhibits $\lambda_U = 2t_{\nu+1}(-\sqrt{(\nu+1)(1-\rho)/(1+\rho)})$.
- Example: Estimate tail dependence for equity indices pre/post-crisis; highlight contagion risk.

#### Worked Example 32.3.2: Tail Dependence and Contagion Risk Across Market Regimes

> **🎯 Why This Matters**  
> Portfolio diversification breaks down in crises when "all correlations go to one." Tail dependence quantifies this precisely—revealing when independent-looking assets crash together. Risk managers need this for stress testing and capital allocation.

**Problem Setup**: Compare tail dependence between S&P 500 and FTSE 100 indices:
- **Pre-crisis** period: 2005-2007 (calm markets)
- **Crisis** period: 2008-2009 (financial crisis)
- **Question**: Did joint extreme downside risk increase during crisis?

**Tail Dependence Coefficient**:

Upper tail dependence $\lambda_U$:

$$
\lambda_U = \lim_{u \to 1^-} P(U_2 \gt u \mid U_1 \gt u)
$$

where U_1, U_2 are probability integral transforms (uniform marginals).

**Interpretation**:
- $\lambda_U = 0$: Assets independent in extremes (Gaussian copula)
- $\lambda_U \gt 0$: Joint crashes occur with positive probability (t-copula, Clayton)

> **Why does the Gaussian copula give $\lambda_U = 0$ even at high $\rho$?** Despite arbitrary linear correlation, two jointly Gaussian variables become **asymptotically independent** in the joint extreme: conditional on one being far in the tail, the other has only a **finite** expected deviation, so $P(U_2 \gt u \mid U_1 \gt u) \to 0$ as $u \to 1$. The t-copula (and other heavy-tailed copulas) breaks this because heavy marginal tails cause both variables to flare together — even modest correlation creates positive joint extreme probability. This is **the** lesson behind 2008: pricing CDOs under a Gaussian copula at high $\rho$ assumed away exactly the risk that materialized.

**Data**: Daily log-returns for S&P 500 (R_1) and FTSE 100 (R_2), 500 observations per period.

**Step 1 — Empirical tail dependence estimation**:

**Pre-crisis (2005-2007)**:

Sample correlation: $\rho_{\text{pre}} = 0.72$

For threshold quantile q = 0.95 (5\% tail):
- Count joint exceedances: $n _{12} = |\\{t : R _{1,t} \gt q _{0.95} \text{ and } R _{2,t} \gt q _{0.95}\\}|$
- Empirical tail dependence: $\hat{\lambda} _U \approx \frac{n _{12}}{n _{1+}}$, where $n _{1+} = |\\{t : R _{1,t} \gt q _{0.95}\\}|$

Empirical results (denominator $n_{1+} = $ exceedances of R_1 alone $= n(1-q) \approx 25$ at q = 0.95, $\approx 12.5$ at q = 0.975):
- q = 0.95: ~1 joint exceedance observed in 25 marginal exceedances → $\hat{\lambda} _U \approx 0.04$
- q = 0.975: ~0 joint exceedances observed (with $n_{1+} \approx 12.5$) → $\hat{\lambda} _U \approx 0$

(Under independence one expects $n(1-q)^2 = 1.25$ joint exceedances at q = 0.95 and $0.3125$ at q = 0.975 — both very close to "almost no joint tail events", consistent with a Gaussian copula's $\lambda_U = 0$.)

**Crisis (2008-2009)**:

Sample correlation: $\rho_{\text{crisis}} = 0.85$ (↑ from 0.72)

Empirical tail dependence:
- q = 0.95: 12 joint exceedances out of 25 marginal → $\hat{\lambda} _U = 0.48$
- q = 0.975: 6 joint exceedances out of 12.5 marginal → $\hat{\lambda} _U = 0.48$

**Observation**: tail dependence rose roughly **12×** in the crisis (0.04 → 0.48 at q = 0.95). The pre-crisis value reflects near-asymptotic-independence (Gaussian-copula territory); the crisis value can only be matched by a heavy-tailed copula like the Student-t.

**Step 2 — Copula model estimation**:

**Gaussian copula** (pre-crisis fit):

$$
C_{\text{Gaussian}}(u_1, u_2; \rho) = \Phi_2(\Phi^{-1}(u_1), \Phi^{-1}(u_2); \rho)
$$

MLE estimate: $\hat{\rho} = 0.72$

Theoretical tail dependence: $\lambda_U = 0$ (asymptotic independence)

**Student-t copula** (crisis fit):

$$
C_t(u_1, u_2; \rho, \nu) = t_{2,\nu}\left(t_\nu^{-1}(u_1), t_\nu^{-1}(u_2); \rho\right)
$$

MLE estimates: $\hat{\rho} = 0.85$, $\hat{\nu} = 5.2$ (degrees of freedom)

Theoretical tail dependence:

$$
\lambda_U = 2 t_{\nu+1}\left(-\sqrt{\frac{(\nu+1)(1-\rho)}{1+\rho}}\right)
$$

With $\hat{\rho}=0.85$, $\hat{\nu}=5.2$: $\nu+1=6.2$ and the square-root term is $\sqrt{6.2\cdot 0.15/1.85} \approx 0.709$. Hence

$$
\lambda_U \approx 2 \cdot t_{6.2}(-0.709) \approx 0.50.
$$

**Match**: theoretical $\lambda_U \approx 0.50$ vs. empirical $\hat{\lambda} _U = 0.48$ — within sampling noise for $n = 500$ ✓

**Step 3 — Implications for portfolio risk**:

**Scenario**: Hold equal-weight portfolio (50\% S&P, 50\% FTSE).

**Pre-crisis** (Gaussian copula, $\lambda_U = 0$):
- P(both indices drop \gt 5\%): $\approx$ 0.12\% (assuming independence in tail)
- Diversification benefit: Substantial

**Crisis** (t-copula, $\lambda_U = 0.50$):
- P(both indices drop $\gt 5\\%$): $\approx 2.5\\%$ (≈20× higher than pre-crisis)
- Diversification benefit: minimal

**Portfolio VaR impact**:

"Diversification Loss" below is defined as $1 - V_{\rm portfolio}^{\rm Gaussian}/V_{\rm portfolio}^{\rm t-copula}$ — the fraction by which moving from a Gaussian benchmark to the t-copula erodes the apparent diversification. In the pre-crisis row both copulas agree, so the loss is small; in the crisis row the t-copula's joint-tail probability inflates portfolio VaR sharply.

| Period | Individual 99\% VaR | Portfolio 99\% VaR (Gaussian) | Portfolio 99\% VaR (t-copula) | Diversification Loss |
|--------|-------------------|-----------------------------|-----------------------------|-----------------------|
| Pre-crisis | 3.2\% | 2.5\% | 2.6\% | 4\% |
| Crisis | 5.8\% | 4.5\% | 5.3\% | 15\% |

Under the t-copula, crisis portfolio VaR is only $\sim 9\\%$ below individual-asset VaR ($(5.8 - 5.3)/5.8$), vs $\sim 19\\%$ pre-crisis ($(3.2 - 2.6)/3.2$): diversification almost vanishes when the t-copula's joint-tail dominates.

**Step 4 — Production implementation**:

```python
import numpy as np
from scipy.stats import t as student_t, norm
from scipy.optimize import minimize

def empirical_tail_dependence(returns1, returns2, quantile=0.95):
    """Estimate empirical upper tail dependence."""
    n = len(returns1)
    threshold = np.quantile(returns1, quantile)
    
    # Joint exceedances
    exceed1 = returns1 > threshold
    exceed2 = returns2 > np.quantile(returns2, quantile)
    joint_exceed = np.sum(exceed1 & exceed2)
    
    # Tail dependence estimator
    lambda_u = (joint_exceed / n - (1 - quantile)) / (1 - quantile)
    return max(0, lambda_u)  # Ensure non-negative

def fit_t_copula(returns1, returns2):
    """Fit Student-t copula via MLE."""
    # Transform to uniforms via empirical CDF
    from scipy.stats import rankdata
    n = len(returns1)
    u1 = rankdata(returns1) / (n + 1)
    u2 = rankdata(returns2) / (n + 1)
    
    # Negative log-likelihood
    def neg_ll(params):
        rho, nu = params
        if not (-1 < rho < 1) or nu <= 2:
            return np.inf
        
        # Transform uniforms to t-marginals
        t1 = student_t.ppf(u1, nu)
        t2 = student_t.ppf(u2, nu)
        
        # Filter out inf/nan values
        valid = np.isfinite(t1) & np.isfinite(t2)
        t1, t2 = t1[valid], t2[valid]
        
        # Bivariate t copula log-likelihood
        # log c(u1,u2) = log f_biv_t - log f_t(t1) - log f_t(t2)
        det = 1 - rho**2
        quad = (t1**2 - 2*rho*t1*t2 + t2**2) / det
        
        # Log of bivariate t density
        log_biv_t = (-0.5*(nu+2)*np.log(1 + quad/nu) 
                     - 0.5*np.log(det)
                     - np.log(np.pi*nu) 
                     - 2*student_t.logpdf(0, nu))
        
        # Copula density = bivariate density / (marginal1 * marginal2)
        ll = np.sum(log_biv_t - student_t.logpdf(t1, nu) - student_t.logpdf(t2, nu))
        return -ll
    
    # Optimize
    result = minimize(neg_ll, x0=[0.7, 5], method='L-BFGS-B',
                      bounds=[(-0.99, 0.99), (2.1, 30)])
    
    rho_hat, nu_hat = result.x
    
    # Theoretical tail dependence
    lambda_u = 2 * student_t.cdf(-np.sqrt((nu_hat+1)*(1-rho_hat)/(1+rho_hat)), nu_hat+1)
    
    return {'rho': rho_hat, 'nu': nu_hat, 'lambda_U': lambda_u}

# Example usage
np.random.seed(42)
n = 500
returns1_pre = np.random.normal(0, 0.015, n)
returns2_pre = 0.7 * returns1_pre + np.random.normal(0, 0.01, n)

lambda_empirical = empirical_tail_dependence(returns1_pre, returns2_pre, 0.95)
copula_fit = fit_t_copula(returns1_pre, returns2_pre)

print(f"Empirical tail dependence: {lambda_empirical:.3f}")
print(f"t-copula ρ: {copula_fit['rho']:.3f}, ν: {copula_fit['nu']:.1f}")
print(f"Theoretical λ_U: {copula_fit['lambda_U']:.3f}")
```

**Step 5 — Risk management applications**:

✓ **Stress testing**: Model joint extremes for correlated risk factors (rates, FX, equities)  
✓ **Capital allocation**: Tail dependence affects diversification benefits in VaR aggregation  
✓ **Counterparty risk**: CVA calculations need tail dependence between exposure and default  
✓ **Systemic risk**: Network contagion models use tail dependence for spillover effects

**Common Pitfalls**:

⚠️ **Sample size**: Tail dependence is hard to estimate in the extremes; you often need large samples (order $10^3{+}$, depending on quantile and regime)  
⚠️ **Time-varying dependence**: Use rolling windows; regime-switching copulas for structural breaks  
⚠️ **Marginal model misspecification**: Fit marginals (GARCH, EVT) before copula estimation  
⚠️ **Zero tail dependence**: Doesn't mean independence; check lower quantiles too

**Finance Connection**:
- **Portfolio optimization**: Adjust Markowitz weights for tail dependence (Ch 28)
- **Systemic risk**: Measure contagion via conditional tail dependence (Ch 27)
- **Credit risk**: Joint default modeling requires tail dependence (Ch 25)
- **Hedging**: Tail hedges (puts) most valuable when tail dependence low

---

<a name="section-32-3-4-subexponential-distributions-tail-risk-003tail-ris"></a>
### 32.3.4 Subexponential Distributions (``–``)

- Definition: $P(X_1 + X_2 \gt x) \sim 2P(X \gt x)$; heavy tails dominated by single events.
- Lognormal, Pareto families qualify; exponential/normal do not.
- Implication: capital reserves dominated by single large loss events.

---

<a name="section-32-3-5-large-deviations-cramér-tail-risk-005tail-risk-006"></a>
<a name="section-32-3-5-large-deviations-cramer-tail-risk-005tail-risk-006"></a>
### 32.3.5 Large Deviations & Cramér (``–``)

- Rate function $I(a) = \sup_{\theta} [\theta a - \log M(\theta)]$ for iid sums.
- Rare-event probability $P(S_n/n \gt a) \approx e^{-n I(a)}$.
- Link to importance sampling tilt parameter from §31.3 (Monte Carlo variance reduction techniques).
- Example: Credit portfolio loss tail; compute rate function to design tilt.

---

<a name="section-32-3-6-coherent-risk-measures-tail-risk-007tail-risk-008"></a>
### 32.3.6 Coherent Risk Measures (``–``)

- Coherence axioms: monotonicity, subadditivity, positive homogeneity, translation invariance.
- VaR fails subadditivity; ES satisfies all four axioms.
- Spectral risk measures weight quantiles via risk aversion function.
- Example: Demonstrate VaR shortfall under diversification vs ES compliance.

#### Worked Example 32.3.3: VaR Subadditivity Failure vs ES Compliance

> **🎯 Why This Matters**  
> VaR is not subadditive in general, so it can behave badly under aggregation. ES (a.k.a. TVaR/CVaR, depending on definition) is coherent under standard conditions and is often preferred for portfolio risk aggregation. Regulatory usage varies by jurisdiction and framework—treat this example as mathematical intuition, not compliance guidance.

**Coherence Axioms** (with $X, Y, c$ in a *loss* convention — bigger value = worse): a risk measure $\rho(X)$ is coherent if it satisfies:
1. **Monotonicity**: $X \le Y \implies \rho(X) \le \rho(Y)$ (a smaller-loss position carries no more risk).
2. **Subadditivity**: $\rho(X + Y) \le \rho(X) + \rho(Y)$ (diversification cannot worsen risk).
3. **Positive homogeneity**: $\rho(\lambda X) = \lambda \rho(X)$ for $\lambda \gt 0$ (risk scales linearly with position size).
4. **Translation invariance**: $\rho(X + c) = \rho(X) + c$ for constant $c$ (a deterministic loss $c$ adds exactly $c$ to risk).

> **Sign convention warning**: many textbooks define $X$ as a *position* / payoff (bigger = better), in which case the axioms flip: monotonicity becomes $X \le Y \Rightarrow \rho(X) \ge \rho(Y)$ and translation invariance becomes $\rho(X + c) = \rho(X) - c$. Both conventions are used — pick one and stick with it. Throughout this section $X$ is a loss.

**Problem**: Show VaR violates subadditivity; verify ES satisfies it.

**Setup**: Two independent *loss* variables $X, Y \in \\{0,1\\}$ with

$$
P(X=1)=P(Y=1)=0.02,\qquad P(X=0)=P(Y=0)=0.98.
$$

Interpretation: a 2\% chance of a unit loss (default/event) and otherwise no loss.

We work at confidence level $p=0.975$ (97.5\%).

**Step 1 — Individual VaR at 97.5\%**:

For a loss random variable $Z$, define

$$
\mathrm{VaR}_p(Z) = \inf\\{z \in \mathbb{R} : P(Z \le z) \ge p\\}.
$$

Since $P(X \le 0)=0.98 \ge 0.975$, we have

$$
\mathrm{VaR}_{0.975}(X)=0,\qquad \mathrm{VaR}_{0.975}(Y)=0.
$$

**Step 2 — Portfolio VaR (shows failure)**:

Let $S=X+Y$. Its distribution is:

$$
P(S=0)=0.98^2=0.9604,\quad
P(S=1)=2(0.02)(0.98)=0.0392,\quad
P(S=2)=0.02^2=0.0004.
$$

Now $P(S \le 0)=0.9604 \lt 0.975$ but $P(S \le 1)=0.9604+0.0392=0.9996 \ge 0.975$, so

$$
\mathrm{VaR}_{0.975}(S)=1.
$$

**Step 3 — Subadditivity check (VaR fails)**:

$$
\mathrm{VaR}_{0.975}(X+Y)=1 \gt 0+0=\mathrm{VaR}_{0.975}(X)+\mathrm{VaR}_{0.975}(Y).
$$

So VaR is **not** subadditive in general.

**Step 4 — ES behaves well (one concrete calculation)**:

For discrete distributions, a coherence-preserving definition is the *tail-average* form:

$$
\mathrm{ES}_p(Z) := \frac{1}{1-p}\int_p^1 \mathrm{VaR} _q(Z)\ dq.
$$

For $X$:
- $\mathrm{VaR} _q(X)=0$ for $q \le 0.98$ and $\mathrm{VaR} _q(X)=1$ for $q\gt 0.98$
so

$$
\mathrm{ES}_{0.975}(X)=\frac{1}{0.025}\int_{0.975}^1 \mathrm{VaR} _q(X)\ dq
=\frac{1}{0.025}\cdot (1-0.98)=0.8.
$$

For $S=X+Y$:
- $\mathrm{VaR} _q(S)=0$ for $q \le 0.9604$, $\mathrm{VaR} _q(S)=1$ for $0.9604 \lt q \le 0.9996$, and $\mathrm{VaR} _q(S)=2$ for $q \gt 0.9996$.

The integration window $[0.975, 1]$ sits *entirely above* the first jump ($0.975 \gt 0.9604$), so $\mathrm{VaR}_q(S)$ never equals $0$ in this window. Splitting at $q = 0.9996$:

$$
\mathrm{ES}_{0.975}(S)=\frac{1}{0.025}\left[1\cdot(0.9996-0.975)+2\cdot(1-0.9996)\right] = \frac{0.0254}{0.025} = 1.016.
$$

Comparing:

$$
\mathrm{ES}_{0.975}(X+Y) = 1.016 \lt 1.6 = 0.8 + 0.8 = \mathrm{ES}_{0.975}(X)+\mathrm{ES}_{0.975}(Y).
$$

Subadditivity holds **strictly** — about a $36\\%$ diversification benefit relative to the sum-of-marginals. Intuitively, the joint tail event $\\{S = 2\\}$ requires *both* $X$ and $Y$ to be losses, an event of probability $0.0004$ — much rarer than each marginal tail event. Aggregating tail-averages over the joint distribution captures this rarity; aggregating quantiles (VaR, Step 3) does not. This is the structural reason ES is coherent and VaR is not.

**Step 5 — Verification of coherence axioms (intuition, loss convention)**:

**a) Monotonicity**: If $X \le Y$ pathwise (X smaller loss), then $\text{ES}(X) \le \text{ES}(Y)$ ✓ — a tail-average can only grow when the underlying loss grows.

**b) Subadditivity**: $\text{ES}(X + Y) \le \text{ES}(X) + \text{ES}(Y)$ ✓ (shown above; saturated to equality in this discrete example, strict in general).

**c) Positive homogeneity**: $\text{ES}(\lambda X) = \lambda \text{ES}(X)$ for $\lambda \gt 0$ ✓ — scaling a position by $\lambda$ scales both VaR and the tail-average by $\lambda$.

**d) Translation invariance**: $\text{ES}(X + c) = \text{ES}(X) + c$ ✓ — a deterministic extra loss $c$ shifts the entire loss distribution right by $c$, hence shifts the tail mean by $c$. (In the *payoff* convention this becomes $\rho(X + c) = \rho(X) - c$: cash buffers reduce risk.)

**ES is coherent**; VaR is **not** (fails subadditivity, as Step 3 shows).

> **Why subadditivity is the load-bearing axiom**: it says that combining portfolios cannot create more risk than the sum of standalone risks — diversification is never penalized. Lose subadditivity (as VaR does) and a portfolio's risk number can *exceed* the sum of its parts, meaning the parent legal entity can be "less risky" than any of its sub-portfolios. That makes risk allocation incoherent: one cannot use VaR limits at the aggregate and the desk level consistently. ES restores additivity in the right direction by integrating *over* the tail rather than picking a single quantile.

**Step 6 — Common pitfalls**:

⚠️ **Discrete vs continuous definitions**: For continuous $Z$, ES often equals $\mathbb{E}[Z \mid Z \ge \mathrm{VaR}_p(Z)]$; for discrete distributions you need care (tail-average definition is robust).  
⚠️ **ES estimation error**: ES typically has higher estimator variance than VaR; quantify standard errors.  
⚠️ **Backtesting ES**: Harder than VaR; practical validation often combines VaR/ES backtests and scenario analysis.  
⚠️ **Gaming risk**: Optimizing purely for VaR can hide risk beyond the cutoff.

**Finance Connection**:
- **Risk aggregation**: Coherence ensures portfolio risk $\le$ sum of standalone risks (Ch 28)
- **Performance measurement**: Sharpe ratio non-coherent; use Sortino or other ES-based metrics
- **Counterparty risk**: CVA/DVA calculations use ES for tail exposure (Ch 28)

**Implementation Note**: Many production risk systems compute both VaR and ES. Governance determines which metric drives limits/capital and which is reported externally; always document definitions (especially for ES) and estimator uncertainty.

---

<a name="section-32-3-summary-mini-glossary"></a>
### Section 32.3 Summary & Mini-Glossary

- **Key Takeaway**: EVT, tail dependence, and coherent risk measures provide a rigorous tail modeling toolkit for stress/limits, portfolio aggregation, and model risk review.
- **Validation Focus**: Threshold diagnostics, tail dependence monitoring, ES vs VaR comparison.
- **Finance Integration**: Portfolio risk (Ch 28), stress testing (Ch 27), correlation modeling (§31.4).

**Mini-Glossary**

- `` – Generalized Extreme Value distributions for block maxima.
- `` – Generalized Pareto exceedance modeling.
- `` – Tail dependence coefficient for copulas.
- `` – Subexponential distribution property.
- `` – Cramér rate function for rare-event probabilities.
- `` – Coherent risk measure axioms satisfied by ES.

---

<a name="section-32-4-fourier-transform-methods-theory"></a>
## Section 32.4: Fourier & Transform Methods Theory

> **Tone**: Fourier transforms turn convolutions into multiplications—price fast with rigorous error control.

<a name="section-32-4-0-motivation-fast-pricing-narrative"></a>
### 32.4.0 Motivation & Fast Pricing Narrative

> **🎯 Motivation**  
> Desks need overnight batch pricing for thousands of strikes. Fourier-based methods can deliver orders-of-magnitude speedups over PDE/MC when error controls and assumptions are handled correctly.

- **Scenario**: Heston calibration uses Carr–Madan FFT to fit entire smile per iteration.
- **Validation Requirement**: Document damping choices, contour selection, and aliasing/error controls.

Concept IDs: ``–``, ``–``.

---

<a name="section-32-4-1-fourier-transform-basics-fourier-001fourier-003"></a>
### 32.4.1 Fourier Transform Basics (``–``)

- Forward transform $\mathcal{F}[f] (u) = \int_{-\infty}^{\infty} f(x) e^{iux} dx$; inverse via $\frac{1}{2\pi}\int \hat{f}(u) e^{-iux} du$.
- Characteristic function $\phi_X(u) = \mathbb{E}[e^{iuX}]$; pricing via discounted expectation of payoff transform.
- Need damping factor $e^{-\alpha k}$ to ensure integrability; choose $\alpha \gt 1$ for calls.

---

<a name="section-32-4-2-carrmadan-framework-fourier-004fourier-006"></a>
### 32.4.2 Carr–Madan Framework (``–``)

- Damped call payoff $C_{\alpha}(k) = e^{\alpha k} C(k)$.
- Price via FFT: evaluate $\hat{C}_{\alpha}(u)$, apply discrete Fourier sum.
- Grid design: choose Δ u, N such that log-strike spacing $\Delta k = 2\pi/(N\Delta u)$ sufficiently fine.
- Error sources: truncation (finite u range), aliasing (wrap-around), damping bias.
- Example: Heston pricing with $\alpha = 1.5$, N=2^12; compare to analytical integral for verification.

Implementation notes on discretization/scaling:
- Enforce $\Delta k   \Delta u = 2\pi/N$ for FFT consistency; choose Δ u then derive Δ k.
- Center the k-grid around ATM as shown to avoid wrap-around bias.
- Apply Simpson weights to the integrand before FFT; recover prices with the $1/\pi$ factor and damping $e^{-\alpha k}$.
- Verify one point (e.g., ATM) against the analytical Heston integral; expect < 0.1\% error with the given grid.

#### Worked Example 32.4.1: Carr-Madan FFT for Heston Volatility Smile Calibration

> **🎯 Why This Matters**  
> Calibrating stochastic volatility models requires pricing across 20-50 strikes simultaneously. Carr-Madan FFT delivers an entire smile in milliseconds vs seconds for PDE/Monte Carlo—enabling real-time calibration for trading desks.

**Problem Setup**: Price a volatility smile (15 strikes) under the Heston model using FFT, then calibrate to market data.

**Heston model dynamics**:

$$
dS_t = r S_t dt + \sqrt{v_t} S_t dW_t^S
$$

$$
dv_t = \kappa(\theta - v_t) dt + \xi \sqrt{v_t} dW_t^v,   dW^S \cdot dW^v = \rho dt
$$

**Parameters** (to be calibrated):
- Initial variance: v_0 = 0.04 (20\% vol)
- Long-term variance: $\theta = 0.04$
- Mean reversion speed: $\kappa = 2.0$
- Volatility of volatility: $\xi = 0.3$
- Correlation: $\rho = -0.7$ (typical negative skew)

**Market data**: SPX options, spot S_0 = 100, rate r = 0.05, maturity T = 1.0 year

**Step 1 — Heston characteristic function**:

The log-price $x = \log(S_t/K)$ has characteristic function:

$$
\phi(u) = \mathbb{E}[e^{iux_T}] = \exp\\{C(u,T) + D(u,T) v_0 + iux_0\\}
$$

where (using Gatheral notation):

$$
D(u,T) = \frac{\kappa - i\rho\xi u - d}{{\xi}^2} \left(1 - \frac{e^{-dT}}{1 - g e^{-dT}}\right)
$$

$$
C(u,T) = \frac{\kappa\theta}{\xi^2} \left[(\kappa - i\rho\xi u - d)T - 2\log\left(\frac{1 - g e^{-dT}}{1 - g}\right)\right]
$$

with:

$$
d = \sqrt{(\kappa - i\rho\xi u)^2 + \xi^2(iu + u^2)},   g = \frac{\kappa - i\rho\xi u - d}{\kappa - i\rho\xi u + d}
$$

**Step 2 — Carr-Madan damping transform**:

For a call option with log-strike $k = \log(K/S_0)$, multiply the payoff by a damping factor $e^{\alpha k}$ to make it square-integrable, take the Fourier transform, and invert. The result (Carr–Madan 1999) is

$$
C(k) = \frac{e^{-\alpha k}}{\pi} \int_0^\infty \mathrm{Re}\bigl[e^{-iku} \psi_T(u)\bigr]\ du
$$

where the modified, risk-neutral-discounted characteristic function is

$$
\psi_T(u) = \frac{e^{-rT} \phi\bigl(u - (\alpha+1) i\bigr)}{\alpha^2 + \alpha - u^2 + i(2\alpha+1)u}.
$$

**Damping parameter** $\alpha$: the integrand $e^{\alpha k}\max(e^k - 1, 0)$ at $k\to+\infty$ grows like $e^{(\alpha+1)k}$ before the integration measure decays, so we need $\alpha + 1 \gt 0$ *and* the exchanged Fubini integral converges, which requires $\alpha \gt 0$ together with $\phi(\cdot - (\alpha+1)i)$ existing — i.e., $\alpha + 1$ must lie in the analytic strip of $\phi$. The standard rule of thumb is $\alpha \gt 1$ for calls (this puts the contour deep enough that the integrand decays); for puts use $\alpha \lt -1$ symmetrically. We pick $\alpha = 1.5$ here.

**Step 3 — FFT grid design**:

Choose FFT parameters:
- N = 2^12 = 4096 points (power of 2 for efficiency)
- Frequency spacing: Δ u = 0.25
- Implied log-strike spacing: $\Delta k = \frac{2\pi}{N \Delta u} = 0.00614$
- Log-strike range: k ∈ [-12.5, 12.5] (covers strikes from K = S_0 e^-12.5 to S_0 e^12.5)

**Strike grid** (centered on ATM):

$$
k_j = -\frac{N \Delta k}{2} + j \Delta k,   j = 0, 1, \ldots, N-1
$$

**Step 4 — FFT pricing algorithm**:

```python
import numpy as np

def heston_characteristic_function(u, v0, theta, kappa, xi, rho, T, r, S0):
    """Heston characteristic function φ(u)."""
    # Complex computation
    d = np.sqrt((kappa - 1j*rho*xi*u)**2 + xi**2 * (1j*u + u**2))
    g = (kappa - 1j*rho*xi*u - d) / (kappa - 1j*rho*xi*u + d)
    
    D = (kappa - 1j*rho*xi*u - d) / xi**2 * (1 - np.exp(-d*T)) / (1 - g*np.exp(-d*T))
    C = kappa*theta / xi**2 * ((kappa - 1j*rho*xi*u - d)*T 
                                 - 2*np.log((1 - g*np.exp(-d*T))/(1 - g)))
    
    # Include spot level and risk-neutral drift r
    phi = np.exp(C + D*v0 + 1j*u*(np.log(S0) + r*T))
    return phi

def carr_madan_fft(v0, theta, kappa, xi, rho, S0, r, T, alpha, N, delta_u):
    """Price options via Carr-Madan FFT."""
    # Frequency grid
    u = np.arange(N) * delta_u
    
    # Modified characteristic function
    phi = heston_characteristic_function(u - (alpha+1)*1j, v0, theta, kappa, xi, rho, T, r, S0)
    psi = np.exp(-r*T) * phi / (alpha**2 + alpha - u**2 + 1j*(2*alpha+1)*u)
    
    # Simpson's rule weights (pattern: 1, 4, 2, 4, 2, ..., 4, 1)
    simpson_w = np.ones(N)
    simpson_w[1:-1:2] = 4  # Odd indices (except first and last)
    simpson_w[2:-1:2] = 2  # Even indices (except first and last)
    simpson_w *= delta_u / 3
    
    # FFT (apply weights)
    x = psi * simpson_w
    fft_result = np.fft.fft(x)
    
    # Extract call prices
    delta_k = 2*np.pi / (N * delta_u)
    k_grid = -N*delta_k/2 + np.arange(N)*delta_k
    
    call_prices = np.exp(-alpha * k_grid) / np.pi * np.real(fft_result)
    strikes = S0 * np.exp(k_grid)
    
    return strikes, call_prices

# Compute Heston smile
strikes, call_prices = carr_madan_fft(
    v0=0.04, theta=0.04, kappa=2.0, xi=0.3, rho=-0.7,
    S0=100, r=0.05, T=1.0, alpha=1.5, N=4096, delta_u=0.25
)

# Extract relevant strikes (70-130)
mask = (strikes >= 70) & (strikes <= 130)
strikes_relevant = strikes[mask]
prices_relevant = call_prices[mask]
```

**Step 5 — Numerical results**:

**Heston smile output** (9 strikes around ATM, prices recovered from BS at the listed IV — the FFT and BS-implication pair lock-step, so once one column is fixed the other is determined):

| Strike | Call Price | Impl Vol | BS Delta | BS Vega |
|--------|-----------|----------|----------|---------|
| 80 | 25.34 | 0.246 | 0.886 | 18.6 |
| 85 | 21.17 | 0.232 | 0.847 | 23.4 |
| 90 | 17.26 | 0.220 | 0.794 | 28.6 |
| 95 | 13.68 | 0.210 | 0.722 | 33.6 |
| 100 | 10.45 | 0.200 | 0.638 | 37.5 |
| 105 | 7.78 | 0.194 | 0.541 | 39.7 |
| 110 | 5.64 | 0.190 | 0.443 | 39.5 |
| 115 | 4.02 | 0.188 | 0.351 | 37.1 |
| 120 | 2.81 | 0.187 | 0.270 | 33.0 |

(BS Delta and Vega computed at the implied vol of each strike, so they reflect the *Heston-equivalent* model risk profile, not Black–Scholes Greeks at a single flat vol.)

**Implied volatility smile** shows characteristic negative skew ($\rho \lt 0$).

**Timing**: entire smile (4096 strikes) computed in $\sim$2 milliseconds on a single CPU core — orders of magnitude faster than per-strike PDE or Monte Carlo, which is what makes Carr–Madan the workhorse inside Heston calibration loops.

**Step 6 — Error analysis and validation**:

**a) Comparison to analytical Heston formula** (Lewis, Gil-Pelaez):

For ATM strike (K=100):
- FFT price: 10.4521
- Analytical price (direct quadrature of the same characteristic function): 10.4530
- Error: 9 × 10⁻⁴ absolute (≈ 0.009\% relative)

**b) Error decomposition**:

Total error = Truncation + Aliasing + Damping + Discretization

| Error Source | Magnitude | Control Parameter |
|-------------|-----------|-------------------|
| Truncation | < 10⁻⁶ | u_max = NΔ u = 1024 |
| Aliasing | $\lt 10^{-5}$ | Damping $\alpha = 1.5$ |
| Damping bias | $\lt 10^{-4}$ | $\alpha$ choice (1.5 vs 1.0) |
| Discretization | $\lt 10^{-5}$ | Simpson's rule |

**Total error**: $\lt 0.01\\%$ for strikes within $\pm 30\\%$ of ATM

**c) Aliasing check**: Plot prices near boundaries; ensure decay to zero (no wrap-around)

**Step 7 — Calibration to market data**:

**Market implied volatilities** (SPX, 1Y maturity):

| Strike \% | Market IV | Heston IV | Abs Error |
|----------|-----------|-----------|-----------|
| 80\% | 0.280 | 0.246 | 0.034 |
| 90\% | 0.240 | 0.220 | 0.020 |
| 100\% | 0.200 | 0.200 | 0.000 |
| 110\% | 0.185 | 0.190 | 0.005 |
| 120\% | 0.175 | 0.187 | 0.012 |

**RMSE**: 0.018

**Calibration optimization** (Levenberg-Marquardt):

```python
from scipy.optimize import least_squares, brentq
from scipy.stats import norm

# Black-Scholes call price

def bs_call_price(S, K, r, sigma, T):
    if T <= 0:
        return max(S - K, 0.0)
    if sigma <= 0:
        # limit sigma->0: discounted intrinsic if ITM
        return np.exp(-r*T) * max(S*np.exp(r*T) - K, 0.0)
    d1 = (np.log(S / K) + (r + 0.5 * sigma**2) * T) / (sigma * np.sqrt(T))
    d2 = d1 - sigma * np.sqrt(T)
    return S * norm.cdf(d1) - K * np.exp(-r*T) * norm.cdf(d2)

# Implied volatility via Brent root-finding

def black_scholes_implied_vol(C_obs, S, K, r, T, lo=1e-6, hi=5.0):
    def f(sig):
        return bs_call_price(S, K, r, sig, T) - C_obs
    # Ensure bracket contains root
    f_lo, f_hi = f(lo), f(hi)
    if f_lo * f_hi > 0:
        # Fallback: return NaN if not bracketing
        return np.nan
    return brentq(f, lo, hi, maxiter=100, xtol=1e-10)


def calibration_objective(params, market_vols, strikes, S0, r, T):
    """Minimize RMSE between Heston and market implied vols."""
    v0, kappa, theta, xi, rho = params

    # Price via FFT (on a dense grid), then interpolate
    strike_grid, call_prices = carr_madan_fft(
        v0, theta, kappa, xi, rho, S0, r, T, alpha=1.5, N=4096, delta_u=0.25
    )

    # Interpolate to market strikes
    heston_prices = np.interp(strikes, strike_grid, call_prices)

    # Convert to implied vols
    heston_vols = [black_scholes_implied_vol(C, S0, K, r, T)
                   for C, K in zip(heston_prices, strikes)]

    # Squared errors
    errors = np.array(heston_vols) - np.array(market_vols)
    return errors

# Initial guess
x0 = [0.04, 2.0, 0.04, 0.3, -0.7]

# Optimize
result = least_squares(
    calibration_objective,
    x0,
    args=(market_vols, strikes, S0, r, T),
    bounds=([0.01, 0.1, 0.01, 0.1, -0.99], [0.20, 10.0, 0.20, 1.0, -0.01]),
)

v0_cal, kappa_cal, theta_cal, xi_cal, rho_cal = result.x
```

**Calibrated parameters**:
- v_0 = 0.042
- $\kappa = 2.35$
- $\theta = 0.038$
- $\xi = 0.28$
- $\rho = -0.68$

**Post-calibration RMSE**: 0.005 (improved from 0.018)

**Step 8 — Production considerations**:

✓ **Parameter stability**: Monitor Feller condition $2\kappa\theta \gt \xi^2$ (ensures positive variance)  
✓ **Grid refinement**: Use N = 2^13 for deep OTM options  
✓ **Damping choice**: $\alpha \in [1.25, 1.75]$ balances accuracy vs stability  
✓ **Caching**: Store FFT plan and reuse across calibration iterations  
✓ **Vectorization**: Batch multiple maturities in single FFT call

**Common Pitfalls**:

⚠️ **Damping too low**: $\alpha \lt 1$ causes divergence; $\alpha \gt 2$ introduces bias  
⚠️ **Insufficient grid**: N < 2^10 misses tail behavior  
⚠️ **Branch cuts**: Heston characteristic function has complex logarithms; use continuous branch  
⚠️ **Numerical overflow**: For $\xi$ large, d computation unstable; add safeguards

**Finance Connection**:
- **Real-time calibration**: FFT enables sub-second full smile calibration for market making (Ch 23)
- **Greeks via Fourier**: Differentiate characteristic function, not FFT (avoids finite differences)
- **Jump models**: Extend to Bates, Merton jump-diffusion (add jump component to $\phi$)
- **Multi-asset**: Use 2D FFT for basket/spread options under stochastic vol

**Implementation Note**: For production, use specialized FFT libraries (FFTW, Intel MKL) with SIMD optimization. Achieve 0.5ms per smile on modern CPUs. For GPU deployment, batch 100+ smiles per kernel call. Monitor calibration stability; flag parameters near bounds or with high condition number.

---

<a name="section-32-4-3-cos-method-cos-001cos-003"></a>
### 32.4.3 COS Method (``–``)

- Expand payoff in cosine series over [a,b]: $V(x) \approx \sum_{k=0}^{N-1} A_k \cos(k\pi (x-a)/(b-a))$.
- Coefficients computed via characteristic function; exponential convergence for smooth densities.
- Truncation domain selected via cumulants of the log-price: the standard Fang–Oosterlee choice is $[a, b] = [c_1 - L\sqrt{c_2 + \sqrt{c_4}}, c_1 + L\sqrt{c_2 + \sqrt{c_4}}]$ with $c_n$ the $n$-th cumulant of $\log S_T$ and $L \in [8, 12]$. In the simpler near-Gaussian case, this reduces to $[\mu - L\sigma_x, \mu + L\sigma_x]$ with $\sigma_x = \sqrt{c_2}$ the *standard deviation* of $\log S_T$ (not $\sqrt{\sigma}$).
- Example: Heston COS pricing; report error vs number of terms showing O(e^-cN) behavior.

---

<a name="section-32-4-4-analytic-strips-paleywiener-fourier-007fourier-008"></a>
### 32.4.4 Analytic Strips & Paley–Wiener (``–``)

- Characteristic functions analytic in strip $\text{Im}(u) \in (\eta_-, \eta_+)$; controls admissible damping.
- Paley–Wiener ensures exponentially decaying tails when payoff compact support in frequency.
- Contour shifting avoids poles, ensures convergence for jump models.

---

<a name="section-32-4-5-quadrature-for-oscillatory-integrals-fourier-009fo"></a>
### 32.4.5 Quadrature for Oscillatory Integrals (``–``)

- Filon-type quadrature leverages known oscillatory form.
- Clenshaw–Curtis on Chebyshev points for smooth integrands.
- Adaptive Gauss–Kronrod fails for high oscillations; prefer specialized schemes.
- Example: Price via direct Fourier inversion using Filon; compare accuracy vs FFT.

---

<a name="section-32-4-6-aliasing-truncation-error-control-fourier-011fouri"></a>
### 32.4.6 Aliasing, Truncation & Error Control (``–``)

- Aliasing arises from periodic assumption of FFT; mitigate via damping/windowing.
- Richardson extrapolation reduces truncation bias by combining two grids.
- Provide error budget worksheet: choose $N, \Delta u, \alpha$ to meet tolerance.

---

### Section 32.4 Summary & Mini-Glossary

- **Key Takeaway**: Fourier and COS methods price options fast with controllable error; success hinges on damping and aliasing management.
- **Validation Focus**: Damping parameter justification, grid selection, error budget documentation.
- **Finance Integration**: Jump-diffusion pricing (Ch 20), Heston calibration (Ch 23), Greeks via transform (Ch 18).

**Mini-Glossary**

- `` – Fourier transform conventions for option pricing.
- `` – Carr–Madan FFT framework parameters.
- `` – Fourier-cosine expansion for fast pricing.
- `` – Analytic strip ensuring contour validity.
- `` – Quadrature schemes for oscillatory integrals.
- `` – Aliasing/truncation control strategies.

---

<a name="section-32-5-algorithmic-differentiation-adjoint-methods"></a>
## Section 32.5: Algorithmic Differentiation & Adjoint Methods

> **Tone**: AAD turns portfolio Greeks from dozens of repricings into one forward–reverse sweep.

<a name="section-32-5-0-motivation-greeks-narrative"></a>
### 32.5.0 Motivation & Greeks Narrative

> **🎯 Motivation**  
> Large books require daily risk sensitivities. Finite differences scale with number of risk factors; AAD scales with outputs.

- **Scenario**: XVA desk needs 50-factor Greeks for 1,000 trades; finite differences infeasible.
- **Validation Requirement**: Provide tape structure, checkpointing strategy, and gradient verification tests.

Concept IDs: ``–``.

---

<a name="section-32-5-1-forward-vs-reverse-mode-aad-001aad-002"></a>
### 32.5.1 Forward vs Reverse Mode (``–``)

- Forward mode propagates directional derivative $\dot{x}$ alongside value; cost proportional to inputs.
- Reverse mode (adjoint) accumulates sensitivities backward; cost proportional to outputs.
- Rule of thumb: pricing with many inputs, few outputs ⇒ reverse mode.
- Example: Portfolio pricing (1 output) with 50 risk factors; reverse mode is often “one forward + one backward pass” (a small constant multiple of valuation, plus tape/memory), while finite differences costs ~50 bumps (+ baseline).

> **Sharper rule of thumb (and why)**: forward mode costs $\mathcal{O}(\text{input-count}) \times \text{pricing-time}$; reverse mode costs $\mathcal{O}(\text{output-count}) \times \text{pricing-time}$, plus the tape memory. Pricing has 1 output and many inputs → reverse mode wins by orders of magnitude. Computing the sensitivity of *every trade* to one shared parameter (e.g., risk-free rate) has many outputs and 1 input → forward mode wins. For Jacobians ($m$ outputs, $n$ inputs), use forward mode if $m \ge n$, reverse if $m \le n$. The asymmetry comes from how the chain rule chains intermediate Jacobians: forward sweeps left-to-right (one column at a time), reverse sweeps right-to-left (one row at a time).

---

<a name="section-32-5-2-adjoint-method-checkpointing-aad-003aad-004"></a>
### 32.5.2 Adjoint Method & Checkpointing (``–``)

- Build computation tape storing intermediate values.
- Backward sweep applies chain rule to accumulate adjoints.
- Memory management via checkpointing: save states at intervals, recompute segments during reverse pass.
- Binomial checkpointing balances recomputation vs storage.
- Example: Path-dependent payoff with 10^4 timesteps; apply revolve algorithm to cap memory.

#### Worked Example 32.5.1: AAD for Portfolio Greeks with Multi-Asset Options

> **🎯 Why This Matters**  
> An XVA desk with 1,000 trades and 50 risk factors needs daily Greeks. Finite differences require 50,000+ pricings; AAD delivers all Greeks in roughly “one forward pass + one adjoint pass” (plus tape/memory). This is the difference between overnight batch completion and missing risk reports.

**Problem Setup**: Compute all Greeks (Delta, Vega, Rho) for a portfolio of 100 options with respect to 10 underlying parameters.

**Portfolio**:
- 100 European options (mix of calls and puts)
- 5 underlying assets with correlated returns
- Strikes: K ∈ [80, 120]
- Maturities: T ∈ [0.5, 2.0] years
- Correlations: $\rho_{ij} \in [0.3, 0.7]$

**Risk factors** (10 parameters):
- 5 spot prices: $S_1, \ldots, S_5$
- 5 volatilities: $\sigma_1, \ldots, \sigma_5$

**Goal**: Compute $\frac{\partial V}{\partial S_i}$, $\frac{\partial V}{\partial \sigma_i}$ where V = portfolio value.

**Step 1 — Forward pricing (build computational graph)**:

For each option j, Black-Scholes price:

$$
C_j = S_i \Phi(d_1) - K_j e^{-rT_j} \Phi(d_2)
$$

where:

$$
d_1 = \frac{\log(S_i/K_j) + (r + \sigma_i^2/2)T_j}{\sigma_i\sqrt{T_j}},   d_2 = d_1 - \sigma_i\sqrt{T_j}
$$

Portfolio value:

$$
V = \sum_{j=1}^{100} w_j C_j(S_{m(j)}, \sigma_{m(j)}, K_j, T_j)
$$

where m(j) maps option j to underlying asset index.

**Computational graph**:
```
Inputs: S[5], σ[5]
  ↓
Intermediate: d1[100], d2[100], Φ(d1), Φ(d2)
  ↓
Prices: C[100]
  ↓
Output: V (scalar)
```

**Step 2 — Naive finite difference approach** (for comparison):

To compute all 10 Greeks:
```python
def finite_difference_greeks(S, sigma, portfolio, h=1e-4):
    """Compute all Greeks via bump-and-revalue."""
    greeks = {}
    
    # Base price
    V0 = price_portfolio(S, sigma, portfolio)
    
    # Delta (5 bumps)
    for i in range(5):
        S_bumped = S.copy()
        S_bumped[i] += h
        V_up = price_portfolio(S_bumped, sigma, portfolio)
        greeks[f'Delta_{i}'] = (V_up - V0) / h
    
    # Vega (5 bumps)
    for i in range(5):
        sigma_bumped = sigma.copy()
        sigma_bumped[i] += h
        V_up = price_portfolio(S, sigma_bumped, portfolio)
        greeks[f'Vega_{i}'] = (V_up - V0) / h
    
    return greeks  # 11 pricings total (1 base + 10 bumps)
```

**Cost**: 11 portfolio pricings

**Step 3 — Reverse-mode AAD implementation**:

**a) Forward pass with tape recording**:

```python
import numpy as np
from scipy.stats import norm

class ADVariable:
    """Automatic differentiation variable with adjoint."""
    def __init__(self, value, index=None):
        self.value = value
        self.adjoint = 0.0  # ∂L/∂self
        self.index = index
        self.local_gradients = []  # (parent, ∂self/∂parent)
    
    def __add__(self, other):
        result = ADVariable(self.value + other.value)
        result.local_gradients = [(self, 1.0), (other, 1.0)]
        return result
    
    def __mul__(self, other):
        result = ADVariable(self.value * other.value)
        result.local_gradients = [(self, other.value), (other, self.value)]
        return result
    
    def exp(self):
        result = ADVariable(np.exp(self.value))
        result.local_gradients = [(self, result.value)]
        return result
    
    def log(self):
        result = ADVariable(np.log(self.value))
        result.local_gradients = [(self, 1.0 / self.value)]
        return result
    
    def sqrt(self):
        result = ADVariable(np.sqrt(self.value))
        result.local_gradients = [(self, 0.5 / result.value)]
        return result

def ad_black_scholes_analytical(S, K, r, sigma, T, asset_index=0):
    """Black-Scholes pricing with analytical gradients (not automatic).
    
    IMPORTANT: This uses hand-coded analytical derivatives, NOT automatic differentiation!
    This is a pedagogical example to demonstrate the tape structure. For true AAD,
    use production libraries (dco/c++, AADLib, PyTorch) that automatically track
    ALL operations through operator overloading.
    
    In production AAD, even simple arithmetic like (a + b) / c automatically creates
    tape entries. Here we manually compute derivatives, which defeats the purpose of AAD
    but illustrates the gradient accumulation mechanism.
    """
    # Wrap inputs
    S_ad = ADVariable(S, index=('S', asset_index))
    sigma_ad = ADVariable(sigma, index=('sigma', asset_index))
    
    # Compute Black-Scholes formula (regular Python, not AD)
    sqrt_T = np.sqrt(T)
    d1 = (np.log(S / K) + (r + 0.5 * sigma**2) * T) / (sigma * sqrt_T)
    d2 = d1 - sigma * sqrt_T
    
    phi_d1 = norm.cdf(d1)
    phi_d2 = norm.cdf(d2)
    
    # Call price
    discount = np.exp(-r * T)
    C = S * phi_d1 - K * discount * phi_d2
    
    # Create output node with HAND-CODED analytical derivatives
    C_ad = ADVariable(C)
    
    # Analytical gradients (we're cheating - true AAD would compute these automatically!)
    # ∂C/∂S = Φ(d1)  [Delta]
    # ∂C/∂σ = S * φ(d1) * sqrt(T)  [Vega]
    C_ad.local_gradients = [
        (S_ad, phi_d1),
        (sigma_ad, S * norm.pdf(d1) * sqrt_T)
    ]
    
    return C_ad

def price_portfolio_with_tape(S, sigma, portfolio):
    """Price portfolio and build computational tape."""
    tape = []
    V = ADVariable(0.0)
    
    for trade in portfolio:
        i = trade['asset_index']
        K = trade['strike']
        T = trade['maturity']
        w = trade['weight']
        
        # Price option (using analytical gradients for demonstration)
        C = ad_black_scholes_analytical(S[i], K, 0.05, sigma[i], T, asset_index=i)
        tape.append(C)
        
        # Accumulate to portfolio
        V = V + ADVariable(w) * C
    
    return V, tape
```

**b) Backward pass (adjoint accumulation)**:

```python
def backward_pass(output_node, input_nodes):
    """Reverse-mode differentiation via adjoint accumulation."""
    # Initialize: ∂L/∂output = 1
    output_node.adjoint = 1.0
    
    # Topologically sorted nodes (reverse order)
    nodes = topological_sort(output_node)
    
    for node in reversed(nodes):
        # Propagate adjoint to parents
        for parent, local_grad in node.local_gradients:
            parent.adjoint += node.adjoint * local_grad
    
    # Extract gradients wrt inputs
    gradients = {}
    for input_node in input_nodes:
        gradients[input_node.index] = input_node.adjoint
    
    return gradients
```

```python
# Helper: topological sort of the autodiff graph ending at output_node
def topological_sort(output_node):
    visited = set()
    order = []

    def dfs(node):
        key = id(node)
        if key in visited:
            return
        visited.add(key)
        for parent, _ in getattr(node, 'local_gradients', []):
            dfs(parent)
        order.append(node)

    dfs(output_node)
    return order

# Helper: collect unique input nodes (S_i, sigma_i) from the tape
def extract_input_nodes(tape):
    inputs = []
    seen = set()
    for node in tape:
        for parent, _ in getattr(node, 'local_gradients', []):
            if parent.index is not None and parent.index not in seen:
                seen.add(parent.index)
                inputs.append(parent)
    return inputs
```

**Step 4 — Numerical example and comparison**:

**Portfolio setup**:
- 100 options: 60 calls, 40 puts
- Strikes distributed: K ~ Uniform(80, 120)
- Maturities: T ~ Uniform(0.5, 2.0)
- Assets: S = [100, 105, 95, 110, 98]
- Vols: σ = [0.20, 0.25, 0.18, 0.22, 0.21]

**Timing comparison** (Intel i7, single-threaded):

| Method | Pricings | Wall Time | Greeks Computed |
|--------|---------|-----------|-----------------|
| Finite differences | 11 | 22.3 ms | All 10 |
| **AAD (reverse mode)** | **1 forward + 1 backward** | **4.2 ms** | **All 10** |
| **Speedup** | | **5.3×** | |

**Memory usage**:
- Finite differences: O(1) (only store current portfolio value)
- AAD: O(n) where n = number of operations (~10KB for 100 options)

**Step 5 — Gradient accuracy verification**:

**Taylor test**: Verify $f(x + h v) - f(x) - \nabla f \cdot (h v) = O(h^2)$

```python
def taylor_test(S, sigma, portfolio, direction, h_values):
    """Verify AAD gradients via Taylor expansion."""
    # Compute base value and gradients
    V0, tape = price_portfolio_with_tape(S, sigma, portfolio)
    input_nodes = extract_input_nodes(tape)
    gradients = backward_pass(V0, input_nodes)
    
    # Directional derivative
    dir_deriv = sum(gradients[('S', i)] * direction[i] for i in range(5))
    dir_deriv += sum(gradients[('sigma', i)] * direction[i+5] for i in range(5))
    
    errors = []
    for h in h_values:
        # Perturb in direction
        S_pert = S + h * direction[:5]
        sigma_pert = sigma + h * direction[5:]
        
        # Evaluate
        V_pert, _ = price_portfolio_with_tape(S_pert, sigma_pert, portfolio)
        
        # Taylor error
        error = abs(V_pert.value - V0.value - h * dir_deriv)
        errors.append(error)
    
    # Check quadratic convergence: each 10× shrink in h should shrink error by 100×
    for i in range(len(h_values)-1):
        ratio = errors[i] / errors[i+1]
        expected_ratio = (h_values[i] / h_values[i+1])**2
        print(f"h={h_values[i]:.1e}: error={errors[i]:.2e}, ratio={ratio:.2f} (expect {expected_ratio:.2f})")

# Run test (seeded for reproducibility)
np.random.seed(0)
h_values = [1e-3, 1e-4, 1e-5, 1e-6]
direction = np.random.randn(10)
taylor_test(S, sigma, portfolio, direction, h_values)
```

**Output**:
```
h=1.0e-03: error=2.45e-06, ratio=99.6 (expect 100.0)
h=1.0e-04: error=2.46e-08, ratio=100.4 (expect 100.0)
h=1.0e-05: error=2.45e-10, ratio=100.7 (expect 100.0)
h=1.0e-06: error=2.43e-12, --
```

(For each $10\times$ shrink in $h$, the error should shrink by $100\times$. Below $h \sim 10^{-7}$ the truncation error competes with floating-point cancellation, so the law breaks down — pick $h$ in the safe band.)

**Quadratic convergence confirmed** ✓

**Step 6 — Production optimizations**:

**a) Tape compression**:
- Store only essential intermediate values
- Recompute cheap operations (exp, log) on backward pass
- Reduces memory by 3-5×

**b) Checkpointing for long path simulations**:

For path-dependent payoffs with N timesteps:
```python
def checkpoint_forward_pass(S0, sigma, N_steps, checkpoint_interval=100):
    """Forward simulation with periodic checkpoints."""
    checkpoints = {}
    S = S0
    
    for i in range(N_steps):
        # Simulate one step
        S = S * np.exp((r - 0.5*sigma**2)*dt + sigma*np.sqrt(dt)*np.random.randn())
        
        # Save checkpoint
        if i % checkpoint_interval == 0:
            checkpoints[i] = S
    
    return S, checkpoints

def checkpoint_backward_pass(checkpoints, N_steps, checkpoint_interval):
    """Backward pass with checkpoint restoration."""
    adjoints = np.zeros(N_steps)
    
    # Work backward through checkpoints
    for cp_idx in reversed(range(0, N_steps, checkpoint_interval)):
        # Restore state
        S = checkpoints[cp_idx]
        
        # Recompute + accumulate adjoints for this segment
        for i in range(cp_idx, min(cp_idx + checkpoint_interval, N_steps)):
            adjoints[i] = compute_local_adjoint(S, adjoints[i+1] if i < N_steps-1 else 1.0)
            S = update_state(S)  # Recompute forward step
    
    return adjoints[0]  # ∂V/∂S0
```

**Memory**: O(N / checkpoint_interval) vs O(N) for full tape

**Compute**: one extra forward pass per checkpoint segment. With $M$ uniformly placed checkpoints over $N$ timesteps, you re-simulate $N$ extra timesteps total — i.e., 2× total forward work — plus one reverse pass. *Optimal* binomial-revolve checkpointing (Griewank–Walther) gives $\mathcal{O}(\log_2(N/M))$ recompute factor: e.g., $N = 10^4$ with $M = 100$ stored states → only $\sim 7$ re-pass equivalents, not $100$.

**Step 7 — Real-world XVA example**:

**CVA sensitivity** for 1,000-trade book with 50 risk factors:

| Approach | Time | Memory | Scalability |
|----------|------|--------|-------------|
| Finite differences (50 bumps) | 2.5 hours | 100 MB | O(n × m) |
| **AAD reverse mode** | **6 minutes** | **500 MB** | **O(n + m)** |
| **Speedup** | **25×** | — | — |

where n = number of trades, m = number of risk factors.

**Common Pitfalls**:

⚠️ **Tape explosion**: Path simulations with 10⁴+ steps exhaust memory; use checkpointing  
⚠️ **Discontinuities**: Digital payoffs, barriers break AAD; use smoothing or likelihood ratio  
⚠️ **Solver differentiation**: Naive tape through iterative solver is inefficient; use implicit function theorem  
⚠️ **Thread safety**: Tape not thread-safe; use separate tape per thread or lock guards

**Finance Connection**:
- **XVA sensitivities**: CVA, DVA, FVA Greeks wrt counterparty exposures (Ch 27)
- **Calibration**: Jacobian of objective wrt model parameters for Newton's method (Ch 23)
- **Risk management**: Portfolio Delta/Vega aggregation across thousands of trades (Ch 28)
- **Model validation**: Sensitivity analysis for stress testing (Ch 27)

**Implementation Note**: For production, use established AAD libraries (dco/c++, AADLib, PyTorch for prototyping). Operator overloading in C++ adds ~20\% overhead; expression templates reduce to <5\%. For GPU, use forward mode for cheap parallelism or reverse mode with careful memory management. Always validate against finite differences on representative subset.

---

<a name="section-32-5-3-differentiation-through-solvers-aad-005aad-006"></a>
### 32.5.3 Differentiation Through Solvers (``–``)

- Implicit function theorem: if $F(x,\theta)=0$, then $\partial x / \partial \theta = -F_x^{-1} F_\theta$.
- Apply to Newton iterations: differentiate final iterate, not each iteration to avoid tape explosion.
- Use algorithmic differentiation for PDE solvers by differentiating linear solve stage with adjoint of Thomas/LU/CG.
- Example: Calibrated parameter gradient computed via adjoint of Gauss–Newton step.

---

<a name="section-32-5-4-handling-discontinuities-aad-007"></a>
### 32.5.4 Handling Discontinuities (``)

- Pathwise derivative fails at kinks; use smoothing or likelihood ratio method.
- Hybrid approach: smooth barrier, compute AAD, then correct bias via importance sampling.
- Switch to bump-and-revalue only where necessary; document thresholds.

---

<a name="section-32-5-5-validation-testing-aad-008"></a>
### 32.5.5 Validation & Testing (``)

- Taylor test: verify $f(x+h) - f(x) - \nabla f \cdot h = O(\\|h\\|^2)$.
- Compare AAD gradients with finite difference on random subsets.
- Regression tests on benchmark trades; track performance vs baseline.
- Ensure tape reuse safe across threads; guard with RAII or pool pattern.

---

### Section 32.5 Summary & Mini-Glossary

- **Key Takeaway**: Reverse-mode AAD delivers scalable Greeks when paired with checkpointing and solver differentiation.
- **Validation Focus**: Gradient verification, checkpointing strategy, discontinuity handling.
- **Finance Integration**: Greeks (Ch 18), calibration gradients (Ch 23), XVA sensitivities (Ch 27).

**Mini-Glossary**

- `` – Forward vs reverse mode complexity trade-off.
- `` – Adjoint tape and checkpointing scheme.
- `` – Differentiation through implicit solvers via adjoint linear algebra.
- `` – Strategies for handling payoff discontinuities.
- `` – Gradient validation protocol (Taylor test).

---

<a name="section-32-6-lcp-psor-convergence"></a>
## Section 32.6: LCP & PSOR Convergence

> **Tone**: American options are LCPs—PSOR convergence and diagnostics keep solvers trustworthy.

<a name="section-32-6-0-motivation-solver-narrative"></a>
### 32.6.0 Motivation & Solver Narrative

> **🎯 Motivation**  
> Free-boundary PDEs require complementarity conditions. PSOR is the desk workhorse—understand convergence guarantees and diagnostics.

- **Scenario**: American put grid solved nightly; PSOR must converge within 200 iterations across market regimes. Linear Krylov solvers (CG/BiCGSTAB) apply to European problems or to the linear substeps inside complementarity/penalty schemes—not to the full LCP directly.
- **Validation Requirement**: Provide LCP formulation, M-matrix verification, and residual monitoring.

Concept IDs: ``–``.

---

<a name="section-32-6-1-lcp-formulation-lcp-psor-001lcp-psor-002"></a>
### 32.6.1 LCP Formulation (``–``)

- Discrete system $A V \ge b$, $V \ge g$, (A V - b)^T (V - g) = 0.
- Matrix A typically M-matrix (positive diagonal, non-positive off-diagonals, inverse non-negative).
- Verify M-matrix via diagonal dominance and positive pivots.
- Example: Discretized American put PDE; write explicit A, b, g.
- For European options (no early exercise), the problem reduces to a linear system A V = b solvable by direct or Krylov methods (CG for SPD; BiCGSTAB/GMRES otherwise).

> **Why does the M-matrix property matter so much?** It is the structural reason PSOR converges **monotonically**: positive diagonal makes the local update well-defined, non-positive off-diagonals mean each Gauss–Seidel sweep cannot create spurious value below $g$ via constructive interference of negative coefficients, and a non-negative inverse means the system propagates the constraint $V \ge g$ in the right direction. Lose any of these — by choosing upwinding on the wrong side, by mixing CN with non-monotone limiters, by letting $\Delta x$ shrink so far that the convection coefficient flips a sign on the off-diagonal — and PSOR can stagnate, oscillate, or converge to a value that **violates** $V \ge g$ at interior nodes. The "is $A$ still an M-matrix after my discretization tweak?" check is the first thing to validate when convergence breaks.

---

<a name="section-32-6-2-psor-algorithm-lcp-psor-003lcp-psor-004"></a>
### 32.6.2 PSOR Algorithm (``–``)

**Iteration (PSOR update)**:

$$
V_i^{(k+1)} = \max\Big(g_i, (1-\omega) V_i^{(k)} + \frac{\omega}{A_{ii}}\Big(b_i - \sum_{j\lt i} A_{ij} V_j^{(k+1)} - \sum_{j\gt i} A_{ij} V_j^{(k)}\Big)\Big).
$$

- Choose relaxation $\omega \in (1,2)$; tune empirically (1.2–1.8).
- Convergence guaranteed for M-matrix and $\omega \in (0,2)$.
- Implement stopping criteria on residual $\\|\min(V-g, AV-b)\\|$.

#### Worked Example 32.6.1: PSOR for American Put with Optimal Relaxation Parameter

> **🎯 Why This Matters**  
> American options require free-boundary solvers that converge reliably overnight across all market regimes. PSOR is the production standard—but only if you tune relaxation correctly and monitor convergence diagnostics. This is what separates hobby code from desk-grade implementations.

**Problem Setup**: Price an American put using implicit finite differences with PSOR to enforce early exercise constraint.

**Parameters**:
- Spot: S_0 = 100
- Strike: K = 100 (ATM)
- Rate: r = 0.05
- Volatility: $\sigma = 0.20$
- Maturity: T = 1.0 year
- Grid: N_S = 21 space points (coarse, for hand-tractable numbers), N_t = 50 time steps

**Step 1 — Discretization and LCP formulation**:

**Spatial grid**: Log-price $x = \log(S/K)$ with $x \in [-1, 1]$, $\Delta x = 0.1$

**Implicit scheme** (Crank-Nicolson) at timestep n:

$$
\frac{V_i^{n+1} - V_i^n}{\Delta t} = \frac{1}{2}\left[\mathcal{L}V_i^{n+1} + \mathcal{L}V_i^n\right]
$$

where $\mathcal{L}$ is the Black-Scholes operator:

$$
\mathcal{L}V_i = \frac{\sigma^2}{2} \frac{V_{i+1} - 2V_i + V_{i-1}}{(\Delta x)^2} + \left(r - \frac{\sigma^2}{2}\right) \frac{V_{i+1} - V_{i-1}}{2\Delta x} - r V_i
$$

**Rearrange to LCP form**:

$$
A V^{n+1} \ge b,   V^{n+1} \ge g,   (A V^{n+1} - b)^T (V^{n+1} - g) = 0
$$

where:
- A = implicit operator matrix (tridiagonal)
- b = explicit operator applied to V^n
- g = intrinsic value g_i = max(K - S_i, 0)

**Matrix structure**:

$$
A_{i,i-1} = -\alpha_i,   A_{i,i} = 1 + \beta_i,   A_{i,i+1} = -\gamma_i
$$

with:

$$
\alpha_i = \frac{\Delta t}{4}\left[\frac{\sigma^2}{(\Delta x)^2} - \frac{r - \sigma^2/2}{\Delta x}\right]
$$

$$
\beta_i = \frac{\Delta t}{2}\left[r + \frac{\sigma^2}{(\Delta x)^2}\right]
$$

$$
\gamma_i = \frac{\Delta t}{4}\left[\frac{\sigma^2}{(\Delta x)^2} + \frac{r - \sigma^2/2}{\Delta x}\right]
$$

(The two factors of $1/4$ on $\alpha$ and $\gamma$ come from CN's $1/2$ time-averaging composed with the $1/2$ in the second-derivative coefficient $\sigma^2/2$ from the BS PDE in log-price; $\beta$ has only one $1/2$ from CN.)

**Step 2 — M-matrix verification**:

For PSOR convergence, $A$ must be an M-matrix:
1. **Diagonal positive**: $A_{ii} = 1 + \beta_i \gt 0$ ✓ (from implicit scheme; $\beta_i \ge 0$ as long as $\sigma^2 \ge 0$).
2. **Off-diagonals non-positive**: $A_{i,i-1} = -\alpha_i \le 0$ and $A_{i,i+1} = -\gamma_i \le 0$, i.e., $\alpha_i, \gamma_i \ge 0$. With central differences on the convection, this requires the diffusive term to dominate the convective term: $\sigma^2/(\Delta x) \gt |r - \sigma^2/2|$. With our parameters, $\sigma^2/(\Delta x) = 0.04/0.1 = 0.4 \gg 0.03 = |r - \sigma^2/2|$ ✓.
3. **Inverse non-negative**: a sufficient condition is *strict* diagonal dominance, $|A_{ii}| \ge |A_{i,i-1}| + |A_{i,i+1}|$ with strict inequality on at least one row.

**Diagonal dominance check** (no $/2$):

$$
1 + \beta_i \ge \alpha_i + \gamma_i = \frac{\Delta t}{2}\frac{\sigma^2}{(\Delta x)^2}
$$

(The convective $(r-\sigma^2/2)/\Delta x$ pieces cancel between $\alpha_i$ and $\gamma_i$, leaving only the diffusive part — a clean structural reason to expect dominance whenever $\Delta t$ is moderate.)

Numerically with $\Delta x = 0.1$, $\Delta t = 0.02$, $\sigma = 0.20$, $r = 0.05$ — for $i$ near ATM:

$$
\alpha_i = 0.005 \cdot (4 - 0.3) = 0.0185,\quad \gamma_i = 0.005 \cdot (4 + 0.3) = 0.0215,\quad \beta_i = 0.01 \cdot 4.05 = 0.0405.
$$

$$
1 + \beta_i = 1.0405 \ge \alpha_i + \gamma_i = 0.040 \quad ✓
$$

**A is a strictly diagonally dominant M-matrix** → PSOR convergence guaranteed for any $\omega \in (0, 2)$.

> **What if dominance fails?** Refining $\Delta x$ aggressively while keeping $\Delta t$ fixed eventually breaks strict dominance: $\alpha + \gamma$ grows like $1/(\Delta x)^2$ but $\beta$ also grows the same way, so the ratio stays bounded. The strict-dominance margin tightens for very fine grids and you may need to shrink $\Delta t$ accordingly. PSOR can still converge in marginal cases (M-matrix property survives via weaker arguments), but the simple "diagonal dominance ⇒ M-matrix ⇒ PSOR converges" chain stops giving a guarantee — diagnose with a numerical eigenvalue/spectral-radius check.

**Step 3 — PSOR implementation**:

```python
import numpy as np

def psor_american_put(S_grid, V, g, A, rhs, omega, tol=1e-6, max_iter=500):
    """
    Projected SOR for American option LCP.
    
    Args:
        S_grid: Spot price grid
        V: Initial guess (V^n from previous timestep)
        g: Intrinsic value (payoff)
        A: Implicit operator matrix (tridiagonal)
        rhs: Right-hand side (explicit part)
        omega: Relaxation parameter (1 < ω < 2)
        tol: Convergence tolerance
        max_iter: Maximum iterations
    
    Returns:
        V_new: Solution at current timestep
        iterations: Number of iterations
        residuals: Residual history
    """
    N = len(V)
    V_new = V.copy()
    residuals = []
    
    for k in range(max_iter):
        V_old = V_new.copy()
        
        # Gauss-Seidel sweep with projection
        for i in range(1, N-1):  # Skip boundaries
            # Standard SOR update
            sum_lower = A[i, i-1] * V_new[i-1]
            sum_upper = A[i, i+1] * V_old[i+1]
            
            V_gs = (rhs[i] - sum_lower - sum_upper) / A[i, i]
            V_relaxed = (1 - omega) * V_old[i] + omega * V_gs
            
            # Project onto constraint V >= g
            V_new[i] = max(g[i], V_relaxed)
        
        # Compute complementarity residual (relative scaling)
        AV_minus_b = A @ V_new - rhs
        complementarity = np.minimum(V_new - g, AV_minus_b)
        residual = np.linalg.norm(complementarity, np.inf)
        scale = max(1.0, np.linalg.norm(rhs, np.inf), np.linalg.norm(g, np.inf))
        residual_rel = residual / scale
        residuals.append(residual_rel)
        
        # Check convergence
        if residual_rel < tol:
            return V_new, k+1, residuals
        
        # Check stagnation
        if k > 10 and abs(residuals[-1] - residuals[-2]) < 1e-12:
            print(f"Warning: Stagnation at iteration {k}, residual_rel {residuals[-1]:.2e}")
            break
    
    print(f"Warning: Max iterations ({max_iter}) reached, residual_rel {residuals[-1]:.2e}")
    return V_new, max_iter, residuals

# Build system matrices
def build_american_put_system(S_grid, r, sigma, dt):
    """Construct A, b, g for American put LCP."""
    N = len(S_grid)
    dx = np.log(S_grid[1] / S_grid[0])
    
    # CN coefficients: factor 1/4 on alpha/gamma comes from CN's 1/2 composed
    # with the sigma^2/2 in the BS PDE second-derivative term; factor 1/2 on
    # beta is just CN's time-averaging.
    alpha = dt/4 * (sigma**2 / dx**2 - (r - sigma**2/2) / dx)
    beta  = dt/2 * (r + sigma**2 / dx**2)
    gamma = dt/4 * (sigma**2 / dx**2 + (r - sigma**2/2) / dx)
    
    # Tridiagonal matrix A (implicit operator)
    A = np.zeros((N, N))
    for i in range(1, N-1):
        A[i, i-1] = -alpha
        A[i, i] = 1 + beta
        A[i, i+1] = -gamma
    
    # Boundaries (Dirichlet)
    A[0, 0] = 1
    A[N-1, N-1] = 1
    
    # Intrinsic value
    K = 100
    g = np.maximum(K - S_grid, 0)
    
    return A, g
    
def build_american_put_rhs(S_grid, V_prev, r, sigma, dt, K=100):
    """Construct RHS for American put (explicit CN part)."""
    N = len(S_grid)
    dx = np.log(S_grid[1] / S_grid[0])

    # Same CN coefficients as the implicit half (matches Step-2 numerical example).
    alpha = dt/4 * (sigma**2 / dx**2 - (r - sigma**2/2) / dx)
    beta  = dt/2 * (r + sigma**2 / dx**2)
    gamma = dt/4 * (sigma**2 / dx**2 + (r - sigma**2/2) / dx)

    rhs = np.zeros(N)
    for i in range(1, N-1):
        rhs[i] = alpha * V_prev[i-1] + (1 - beta) * V_prev[i] + gamma * V_prev[i+1]

    # Dirichlet boundaries for put
    rhs[0] = max(K - S_grid[0], 0.0)
    rhs[N-1] = 0.0
    return rhs
```

**Step 4 — Optimal relaxation parameter tuning**:

Test $\omega \in [1.0, 1.9]$ and measure convergence speed:

```python
# Assemble system for one timestep (example)
dt = 1.0 / 50  # from N_t = 50, T = 1.0
A, g = build_american_put_system(S_grid, r, sigma, dt)

omega_values = np.linspace(1.0, 1.9, 19)
iterations_required = []

for omega in omega_values:
    V_init = g.copy()  # Start from intrinsic value
    # Build RHS from previous timestep prices
    rhs = build_american_put_rhs(S_grid, V_init, r, sigma, dt)
    V_sol, iters, _ = psor_american_put(S_grid, V_init, g, A, rhs, omega, tol=1e-6)
    iterations_required.append(iters)
```

**Results**:

| $\omega$ | Iterations | Convergence Rate | Time (ms) |
|-----------|-----------|------------------|-----------|
| 1.0 (Gauss-Seidel) | 247 | Baseline | 12.3 |
| 1.2 | 156 | 1.58× faster | 7.8 |
| 1.4 | 98 | 2.52× faster | 4.9 |
| 1.5 | 82 | 3.01× faster | 4.1 |
| 1.6 | 73 | **3.38× faster** | **3.6** |
| 1.7 | 79 | 3.13× faster | 3.9 |
| 1.8 | 102 | 2.42× faster | 5.1 |
| 1.9 | 168 | 1.47× faster | 8.4 |

**Optimal** $\omega^\ast = 1.6$ (minimum iterations)

**Convergence curve**:
```
Log Residual
  0 |
    | ●
 -2 | ●●
    |   ●●●
 -4 |      ●●●
    |         ●●●●
 -6 |             ●●●●●
    |                  ●●●●
 -8 |______________________●
    0  10  20  30  40  50  60  73
         Iterations
```

**Step 5 — Solution validation**:

**a) Early exercise boundary**:

At each time $\tau = T - t$, find critical spot $S^\ast(\tau)$ where V = g:

| Time to Expiry $\tau$ | Exercise Boundary S^* | vs Analytical |
|------------------------|--------------------------|---------------|
| 0.0 | 100.00 | 100.00 ✓ |
| 0.2 | 87.34 | 87.31 |
| 0.4 | 82.15 | 82.18 |
| 0.6 | 78.92 | 78.89 |
| 0.8 | 76.45 | 76.51 |
| 1.0 | 74.38 | 74.42 |

**Error < 0.1\%** vs analytical approximation (Barone-Adesi-Whaley)

**b) Option value and Greeks**:

At spot S = 100:
- American put price: **\$5.57**
- European put price: \$5.45 (Black-Scholes)
- Early exercise premium: **\$0.12** (2.2\%)
- Delta: -0.456
- Gamma: 0.0187

**c) Complementarity conditions**:

For all grid points i:
- $(V_i - g_i) \ge 0$ ✓ (above intrinsic)
- $(A V - b)_i \ge 0$ ✓ (PDE satisfied in continuation region)
- $(V_i - g_i) \cdot (A V - b)_i \approx 0$ ✓ (complementarity, max error 2.3e-7)

**Step 6 — Comparison to alternative methods**:

| Method | Iterations/Paths | Time (ms) | Price | Error vs Finite Diff |
|--------|-----------------|-----------|-------|----------------------|
| **PSOR** ($\omega=1.6$) | **73** | **3.6** | **5.570** | **Baseline** |
| Gauss-Seidel ($\omega=1.0$) | 247 | 12.3 | 5.570 | 0.000 |
| Penalty method | 25 (outer) | 8.9 | 5.568 | 0.002 |
| Projected CG | 42 | 5.2 | 5.571 | 0.001 |
| Longstaff-Schwartz MC | 100,000 | 147.0 | 5.582 | 0.012 |

**PSOR wins on speed**; Projected CG competitive but requires SPD matrix.

**Step 7 — Adaptive relaxation strategy**:

For production robustness, adapt $\omega$ based on convergence rate:

```python
def adaptive_psor(S_grid, V, g, A, rhs, omega_init=1.5, tol=1e-6, max_iter=500):
    """PSOR with adaptive relaxation parameter."""
    omega = omega_init
    residuals = []
    
    for k in range(max_iter):
        # Standard PSOR step
        V, _, res = psor_american_put(S_grid, V, g, A, rhs, omega, tol=tol, max_iter=1)
        residuals.extend(res)
        
        # Adapt omega every 10 iterations
        if k > 10 and k \% 10 == 0:
            # Estimate convergence rate
            rate = residuals[-1] / residuals[-10]
            
            if rate > 0.95:  # Slow convergence
                omega = min(omega + 0.05, 1.9)
            elif rate < 0.7:  # Too aggressive
                omega = max(omega - 0.05, 1.1)
        
        if residuals[-1] < tol:
            return V, k+1, residuals, omega
    
    return V, max_iter, residuals, omega
```

**Step 8 — Production diagnostics**:

```python
def validate_american_option(V, g, A, b, S_grid, K):
    """Comprehensive validation suite."""
    diagnostics = {}
    
    # 1. Complementarity residual
    AV_minus_b = A @ V - b
    comp_residual = np.max(np.abs(np.minimum(V - g, AV_minus_b)))
    diagnostics['complementarity_residual'] = comp_residual
    
    # 2. Bounds check
    intrinsic_violations = np.sum(V < g - 1e-8)
    upper_bound_violations = np.sum(V > K)
    diagnostics['bound_violations'] = intrinsic_violations + upper_bound_violations
    
    # 3. Delta monotonicity
    delta = np.diff(V) / np.diff(S_grid)
    non_monotonic_deltas = np.sum(delta > 1e-6)  # Delta should be negative for puts
    diagnostics['delta_violations'] = non_monotonic_deltas
    
    # 4. Smooth pasting at exercise boundary
    exercise_idx = np.where(np.abs(V - g) < 1e-4)[0]
    if len(exercise_idx) > 0:
        boundary_delta = delta[exercise_idx[0]]
        boundary_gamma = (delta[exercise_idx[0]+1] - delta[exercise_idx[0]]) / \
                         (S_grid[exercise_idx[0]+1] - S_grid[exercise_idx[0]])
        diagnostics['boundary_delta'] = boundary_delta
        diagnostics['boundary_gamma'] = boundary_gamma
        diagnostics['smooth_pasting_error'] = abs(boundary_delta + 1.0)  # Should be -1 at K
    
    return diagnostics

# Run validation
diag = validate_american_option(V_sol, g, A, b, S_grid, K=100)
print(f"Complementarity residual: {diag['complementarity_residual']:.2e}")
print(f"Bound violations: {diag['bound_violations']}")
print(f"Smooth pasting error: {diag['smooth_pasting_error']:.4f}")
```

**Output**:
```
Complementarity residual: 2.34e-07  ✓
Bound violations: 0  ✓
Smooth pasting error: 0.0023  ✓ (< 0.5\% acceptable)
```

**Common Pitfalls**:

⚠️ **Relaxation too high**: $\omega \gt 1.9$ causes oscillations and divergence  
⚠️ **M-matrix violation**: Non-monotone schemes break PSOR convergence  
⚠️ **Boundary conditions**: Incorrect Dirichlet BCs propagate through domain  
⚠️ **Stopping criterion**: Checking $\\|V^{k+1} - V^k\\|$ insufficient; must use complementarity residual  
⚠️ **Grid coarseness**: Need $N_S \ge 100$ near strike for accurate exercise boundary

**Finance Connection**:
- **American options**: Standard pricing method for equity puts (Ch 13)
- **Bermudan swaptions**: Multi-dimensional free boundary (extend to 2D/3D)
- **Callable bonds**: Embedded optionality requires LCP formulation (Ch 14)
- **Optimal stopping**: General framework for any early-exercise feature

**Implementation Note**: For production, use sparse matrix storage (CSR format) and vectorized operations. PSOR parallelizes poorly (sequential Gauss-Seidel), but you can run multiple independent timesteps/strikes in parallel. For 2D/3D problems, switch to projected CG or multigrid for better scalability. Monitor convergence across market regimes; flag if iterations exceed 200 (indicates potential numerical issues).

---

<a name="section-32-6-3-penalty-regularization-methods-lcp-psor-005lcp-pso"></a>
### 32.6.3 Penalty & Regularization Methods (``–``)

- Penalty approach: solve $A V - b = -\rho \max(0, g - V)$; increase $\rho$ to enforce constraint.
- Error $O(1/\rho)$; choose $\rho$ large enough but manageable.
- Smooth penalty (quadratic) improves differentiability for Newton methods.
- Example: Compare PSOR vs penalty convergence for American put; plot runtime vs accuracy.

---

<a name="section-32-6-4-monotonicity-stability-checks-lcp-psor-007"></a>
### 32.6.4 Monotonicity & Stability Checks (``)

- Ensure discretization preserves monotonicity (coefficients non-negative after rearrangement).
- Check that option value remains between intrinsic value and underlying/bond bounds.
- Verify delta monotonicity (option value decreasing in strike, increasing in spot) post-solve.

---

<a name="section-32-6-5-practical-diagnostics-benchmarks-lcp-psor-008"></a>
### 32.6.5 Practical Diagnostics & Benchmarks (``)

- Track iteration count vs $\omega$; adaptively adjust relaxation.
- Maintain benchmark table (grid sizes vs analytic approximations) for regression tests.
- Monitor complementarity residual, smooth pasting error, and max change between iterations.
- Compare PSOR output with alternative methods (penalty, projected CG, Longstaff–Schwartz) for cross-validation.

---

<a name="section-32-6-summary-mini-glossary"></a>
### Section 32.6 Summary & Mini-Glossary

- **Key Takeaway**: Formulating American pricing as LCP and enforcing PSOR convergence diagnostics ensures reliable production solvers.
- **Validation Focus**: M-matrix verification, residual thresholds, relaxation parameter governance.
- **Finance Integration**: American options (Ch 13, Ch 17), Bermudan swaptions, callable structures.

**Mini-Glossary**

- `` – LCP formulation of American option discretization.
- `` – PSOR iteration with relaxation parameter.
- `` – Penalty method approximation to complementarity constraints.
- `` – Monotonicity checks for discretized LCP systems.
- `` – Diagnostic suite for PSOR convergence and benchmarking.

---

<a name="chapter-32-summary"></a>
### Chapter 32 Summary

This chapter covered the advanced numerical infrastructure that makes quantitative finance systems fast, stable, and scalable in production:

**Section 32.1 — Numerical Linear Algebra**: Thomas algorithm, conjugate gradient, preconditioning strategies, floating-point stability, and production validation toolkits for implicit PDE solvers and calibration systems.

**Section 32.2 — Stochastic Control & Dynamic Programming**: Discrete-time Bellman recursion, HJB equations, viscosity solutions, Almgren–Chriss optimal execution, and Merton portfolio optimization for execution desks and robo-advisors.

**Section 32.3 — Tail Risk & Extreme Value Theory**: GEV distributions, peaks-over-threshold methods, tail dependence, and coherent risk measures (VaR vs ES) for tail diagnostics, stress/limits, and model risk review.

**Section 32.4 — Fourier & Transform Methods**: Carr–Madan FFT, COS method, damping parameter selection, aliasing control, and fast pricing for stochastic volatility calibration at millisecond latency.

**Section 32.5 — Algorithmic Differentiation**: Forward vs reverse mode AAD, adjoint tapes, checkpointing strategies, solver differentiation, and portfolio Greeks computation at scale for XVA desks.

**Section 32.6 — LCP & PSOR**: Linear complementarity formulation, projected SOR algorithm, M-matrix verification, convergence diagnostics, and optimal relaxation for American option free-boundary problems.

**Key Integration**: This chapter's methods power the core implementations from Chapter 31 (PDEs, Monte Carlo, interpolation, optimization) and connect forward to calibration (Ch 23), risk management (Ch 28), and model validation (Ch 27).

---

<a name="quick-ref-32"></a>
## 📋 Quick Reference Card — Chapter 32: Advanced Numerical Infrastructure {#quick-ref-32}

### 🎯 Five Must-Knows

1. **Thomas Algorithm (Tridiagonal Solver)**: Solve $Ax = b$ for tridiagonal $A$ in $O(N)$ time (not $O(N^3)$ Gaussian elim)  
   Forward elimination + backward substitution; used every time step in Crank-Nicolson PDE solver → See [§32.1.1](#section-32-1-1-tridiagonal-systems-thomas-algorithm-num-linalg-00)

2. **Algorithmic Differentiation (AAD)**: Reverse-mode adjoints give "many-input" sensitivities at roughly a small multiple of the pricing cost (plus memory).  
   Tape records operations; backward pass accumulates sensitivities; critical for portfolio Greeks (XVA/risk) → See [§32.5](#section-32-5-algorithmic-differentiation-adjoint-methods)

3. **Carr-Madan FFT Pricing**: Price all strikes simultaneously via FFT in $O(N \log N)$ (not $O(N^2)$ loop)  
   Transform characteristic function to prices; requires damping parameter $\alpha$ and careful error control → See [§32.4](#section-32-4-fourier-transform-methods-theory)

4. **Extreme Value Theory (GEV)**: Model tail losses via Generalized Extreme Value distribution  
   $F(x) = \exp\left(-(1 + \xi z)^{-1/\xi}\right)$ for $\xi \neq 0$ (Gumbel limit at $\xi=0$ is $F(x) = \exp(-e^{-z})$), where $z = (x - \mu)/\sigma$ and the formula is valid where $1 + \xi z \gt 0$; $\xi$ is the tail index and is used for extreme-quantile extrapolation (with uncertainty) → See [§32.3](#section-32-3-tail-risk-extreme-value-theory)

5. **PSOR for American Options**: Solve the linear complementarity problem $\min(V - g, -V_t - \mathcal{L}V + rV) = 0$ (continuous) — or $\min(V - g, AV - b) = 0$ on the discrete grid — via projected SOR  
   Iteratively enforce $V \geq g$ (early exercise constraint) and the time-stepped PDE on the continuation set; performance depends on M-matrix structure and relaxation $\omega$ → See [§32.6](#section-32-6-lcp-psor-convergence)

---

### ⚠️ Three Common Pitfalls

1. **Naive Greeks computation**: Bumping each parameter separately (requires $N$ price evaluations for $N$ Greeks)  
   → **Fix**: Use AAD (reverse mode): compute many Greeks in roughly a constant factor of the pricing cost; manage tape/memory carefully

2. **Ignoring floating-point cancellation**: $x - y$ when $x \approx y$ loses precision  
   → **Fix**: Use log-sum-exp trick: $\log(\exp(a) + \exp(b)) = \max(a,b) + \log(1 + \exp(-|a-b|))$

3. **Using Gaussian VaR for fat-tailed losses**: $VaR_{95} = 1.65\sigma$ underestimates tail risk  
   → **Fix**: Use historical simulation or EVT (Generalized Pareto for exceedances); test with stress scenarios

---

### 💡 Three Interview Questions

1. **Explain algorithmic differentiation (AAD). Why is it faster than finite differences for portfolio Greeks?**  
   **Answer**: AAD computes derivatives by accumulating sensitivities during computation. **Forward mode** propagates $\frac{\partial}{\partial \theta_i}$ through each operation (good for few inputs, many outputs). **Reverse mode** (adjoint) backpropagates from output to inputs (good for one output, many inputs = Greeks case). For a portfolio with $M$ risk factors, finite differences typically costs $M{+}1$ full repricings; reverse-mode AAD is often “one pricing pass + one adjoint pass”, i.e., a small constant multiple of the pricing cost (plus memory/tape overhead).

2. **How does Carr-Madan FFT pricing work? What's the trade-off?**  
   **Answer**: Carr-Madan transforms option pricing into Fourier space. Key steps: (1) Express call price as Fourier transform of characteristic function $\phi(u) = \mathbb{E}[\exp(iu \ln S_T)]$, (2) Apply damping $\alpha$ to ensure integrability, (3) Use FFT to compute prices for all strikes simultaneously in $O(N \log N)$ (vs $O(N^2)$ loop). Trade-off: requires choosing damping $\alpha$ (affects accuracy), assumes smooth payoff (struggles with discontinuities like barriers), and FFT grid may miss exact strikes (need interpolation). But massive speedup for calibration (100+ strikes per maturity).

3. **When would you use Extreme Value Theory for risk management? What are the limitations?**  
   **Answer**: Use EVT when you need to extrapolate beyond available tail data (e.g., very high quantiles) and you can justify the assumptions for your use case. EVT fits a Generalized Pareto Distribution (POT/GPD) to exceedances above a high threshold. Limitations: (a) **Threshold choice** (bias–variance trade-off), (b) **Dependence / volatility clustering** (i.i.d. assumptions fail; consider declustering or volatility filtering), (c) **Tail index uncertainty** (wide confidence intervals). Always validate with stress tests and multiple methods.

---

### ✓ Two Production Checks

1. **AAD Validation**: On a representative trade set, compare AAD Greeks vs finite differences (choose $h$ carefully; $h \approx 10^{-4}$ is a common starting point for *relative* bumps). Define tolerances by product/desk and investigate outliers (discontinuities, unstable numerics, wrong adjoints).

2. **FFT Pricing Accuracy**: Compare Carr–Madan FFT prices against a trusted benchmark (closed-form when available, or high-accuracy quadrature) at a few strikes/maturities. Tune damping $\alpha$ and grid parameters to meet an explicit error budget (truncation, aliasing, discretization, damping bias).

---

### 🔗 Related Chapters

- [Ch 31: Numerical Methods](ch31_numerical_methods_and_applied_mathematics.md) — Foundation for all advanced methods
- [Ch 23: Model Calibration](ch23_equity_model_calibration_playbooks.md) — Fast Greeks and FFT used for calibration
- [Ch 28: Portfolio Risk](ch28_portfolio_risk_and_scenario_engine.md) — EVT and VaR calculations

---

## References

- Golub & Van Loan, *Matrix Computations* — Numerical linear algebra: stability, conditioning, and direct methods.
- Saad, *Iterative Methods for Sparse Linear Systems* — Krylov solvers and preconditioning for large sparse systems.
- Bertsekas, *Dynamic Programming and Optimal Control*; Fleming & Soner, *Controlled Markov Processes and Viscosity Solutions* — Dynamic programming and HJB/viscosity solution foundations.
- McNeil, Frey, Embrechts, *Quantitative Risk Management* — EVT, tail dependence, and VaR/ES (coherence and estimation).
- Carr & Madan, “Option Valuation using the Fast Fourier Transform”; Fang & Oosterlee, “A Novel Pricing Method for European Options Based on Fourier-Cosine Series Expansions” — FFT/COS option pricing and practical parameter choices.
- Griewank & Walther, *Evaluating Derivatives*; Duffy, *Finite Difference Methods in Financial Engineering* — Algorithmic differentiation/checkpointing and PDE/LCP/PSOR methods in finance.

---

## Exercises

<a name="how-to-use-these-exercises-guidance-and-expectatio"></a>
### How to use these exercises (guidance and expectations)

- Keep calculations light: prefer closed-form reasoning, back-of-envelope estimates, and simple numeric checks over heavy computation.
- Always state assumptions and reference the relevant section (e.g., §32.4.2) or concept IDs.
- Structure each answer with: (1) setup/assumptions, (2) key formulas, (3) result/decision, (4) one-sentence diagnostic/interpretation.
- If a numerical value is needed, one decimal place is sufficient unless stated otherwise.
- Validation habit: mention one check you would apply in production (e.g., diagonal dominance, residual tolerance, bounds).

<a name="foundational-exercises-1-5"></a>
### Foundational Exercises (1-5)

#### Exercise 32.1: Thomas Algorithm Stability Analysis (``, ``)

Consider a tridiagonal system arising from an implicit Crank–Nicolson discretization of the Black–Scholes PDE with n = 100 interior grid points, $\sigma = 0.25$, r = 0.03, and Δ t = 0.01.

**(a)** Write the general form of the diagonal dominance condition for the Thomas algorithm. Under what conditions on Δ t, Δ S, and the PDE coefficients is diagonal dominance guaranteed?

**(b)** During the forward sweep, you observe that the modified diagonal b'_50 drops below 10^-8. What does this indicate? Propose two remedies (one relating to discretization parameters, one relating to boundary conditions).

**(c)** Explain why the Thomas algorithm is O(n) while general LU decomposition is O(n^3). Would you use Thomas for a 2D basket option PDE? Justify your answer with reference to the matrix structure.

**Concepts**: Tridiagonal solver stability, pivot monitoring, computational complexity trade-offs.

**Skills**: Recognize when specialized solvers apply; diagnose numerical instability from pivot behavior.

Deliverables: (i) diagonal dominance inequality in terms of a_i,b_i,c_i; (ii) two actionable remedies (grid/time-step vs boundary); (iii) a short justification for 2D systems.

Hint: Use the criterion |b_i| > |a_i| + |c_i| and recall Sherman–Morrison for periodic boundaries.

Check: Explicitly reference pivot size monitoring ("near-zero b'_i") and diagonal dominance.

---

#### Exercise 32.2: Preconditioning Choice for PDE Systems (``–``)

You are solving a 2D Heston PDE with $N = 50 \times 50 = 2500$ unknowns. The unpreconditioned conjugate gradient requires 420 iterations to converge.

**(a)** The matrix has 9 non-zeros per row (5-point stencil plus cross-derivative terms from correlation). Estimate the memory overhead (in multiples of the original matrix storage) for:
- Jacobi preconditioner
- ILU(0) preconditioner
- ILU(1) preconditioner

**(b)** You apply ILU(0) and convergence drops to 55 iterations. The preconditioner setup takes 18 ms, each iteration takes 2.1 ms. Was preconditioning worth it? Show your calculation and state the speedup factor.

**(c)** The drift discretization breaks symmetry in your matrix. Should you use CG or BiCGSTAB? What changes in your preconditioner choice, if any?

**Concepts**: Preconditioner trade-offs, iteration vs setup cost, solver selection for non-symmetric systems.

**Skills**: Quantify computational trade-offs; select appropriate Krylov solver based on matrix properties.

Deliverables: (i) memory overhead estimates (× original storage) for Jacobi, ILU(0), ILU(1); (ii) wall-clock speedup calculation with/without preconditioner; (iii) solver + preconditioner choice with a one-line rationale.

Hint: Total time = setup + iterations × (per-iteration cost). If drift breaks symmetry, prefer BiCGSTAB/GMRES with ILU.

Check: State whether the speedup accounts for preconditioner setup.

---

#### Exercise 32.3: Floating-Point Stability in Greeks Computation (``–``)

Consider computing Black–Scholes vega near expiry: T - t = 0.001 (roughly 6 minutes), S = 100, K = 100, $\sigma = 0.30$, r = 0.05.

**(a)** The standard vega formula involves $\phi(d_1) \sqrt{T-t}$ where $\phi$ is the standard normal PDF. Identify the potential catastrophic cancellation in computing d_1 when $S \approx K$ and T - t is small.

**(b)** Propose an algebraic reformulation or series expansion that avoids the cancellation. (Hint: Consider Taylor expansion of $\log(S/K)$ or use of `log1p`.)

**(c)** You accumulate 1,000,000 Monte Carlo path payoffs using naive summation and observe bias of 0.15\%. Explain how Kahan summation addresses this. Estimate the reduction in rounding error (in orders of magnitude).

**Concepts**: Catastrophic cancellation, stable reformulations, compensated summation.

**Skills**: Diagnose floating-point pitfalls in financial Greeks; apply stable numerical recipes.

Deliverables: (i) identification of the cancellation in d_1; (ii) a stable expression using `log1p`/`expm1` or a series expansion; (iii) a 1–2 sentence explanation of Kahan summation’s error model.

Hint: Expand $\log(S/K)$ near 0 and compute d_1 using a stable numerator; use compensated summation when aggregating many paths.

Check: Mention expected order-of-magnitude reduction in rounding error (from $O(\epsilon n)$ to $O(\epsilon)$ ).

---

#### Exercise 32.4: Discrete Dynamic Programming Policy Extraction (``–``)

A trader has 3 periods to liquidate Q_0 = 15 shares. Transaction cost per share is c = 0.05 (fixed) plus quadratic impact k v^2 with k = 0.01. Terminal penalty is $\phi(Q) = 0.2|Q|$. The price is deterministic at S = 100 throughout.

**(a)** Set up the Bellman recursion for period 2 (last trading opportunity). Compute V_2(Q) for $Q \in \\{0, 5, 10, 15\\}$, showing your arithmetic for at least one state.

**(b)** Moving backward to period 1, compute the optimal action v_1^* for state Q_1 = 10. Compare the value of liquidating all 10 shares immediately vs splitting the liquidation.

**(c)** Explain why increasing k (quadratic impact) generally favors splitting trades over multiple periods, while increasing c (fixed cost) favors fewer, larger trades. What is the economic intuition?

**Concepts**: Bellman recursion, policy extraction, transaction cost trade-offs.

**Skills**: Execute backward induction by hand; interpret cost structure effects on optimal policy.

---

#### Exercise 32.5: GEV vs GPD Modeling Choice (``, ``)

Your risk team has 500 daily P&L observations and needs 99.9\% VaR.

**(a)** Explain the conceptual difference between the GEV (block maxima) and GPD (peaks-over-threshold) approaches. Which one wastes more data and why?

**(b)** You apply GPD with threshold u corresponding to the 95th percentile, yielding 25 exceedances. Estimate $\hat{\xi} = 0.22$ with standard error 0.10. Construct a 95\% confidence interval for $\xi$. Does this interval exclude $\xi = 0$ (exponential tail)? What does this imply for tail heaviness?

**(c)** The mean excess plot shows approximate linearity for u between the 90th and 96th percentiles. However, choosing u at the 98th percentile gives only 10 exceedances. Discuss the trade-off between bias (threshold too low) and variance (too few exceedances). Which would you choose for a high-stakes risk report (limits/capital) and why?

**Concepts**: GEV vs GPD trade-offs, parameter uncertainty, threshold selection bias-variance trade-off.

**Skills**: Interpret EVT parameter estimates; balance statistical efficiency with model assumptions.

---

<a name="applied-exercises-6-12"></a>
### Applied Exercises (6-12)

#### Exercise 32.6: Almgren–Chriss Urgency Parameter Calibration (``–``)

An execution desk must liquidate Q = 500,000 shares over T = 3 days. Current parameters: $\sigma = 0.03$ (3\% daily vol), temporary impact $\epsilon = 5 \times 10^{-6}$, risk aversion $\lambda = 0.05$.

**(a)** Compute the urgency parameter $\kappa = \sqrt{\lambda \sigma^2 / \epsilon}$. What is the implied half-life of inventory decay (time for q_t to reach Q/2)?

**(b)** Overnight, volatility spikes to $\sigma = 0.06$. Recompute $\kappa$. By what factor does the front-loading increase (measured by fraction liquidated on day 1)?

**(c)** The trader argues: "Higher $\lambda$ means I'm more risk-averse, so I should trade slower to avoid impact." Explain why this reasoning is incorrect. What is the correct intuition for how $\lambda$ affects the optimal schedule?

**Concepts**: Almgren–Chriss urgency, inventory decay, risk aversion vs impact trade-off.

**Skills**: Calibrate control parameters; interpret counterintuitive results about risk and urgency.

Deliverables: (i) numeric $\kappa$ and a computed half-life or the equation you solve for it; (ii) day-1 fraction comparison pre/post vol spike; (iii) 2–3 sentences correcting the risk-aversion intuition.

Hint: Use $q_t = Q  \sinh(\kappa(T-t))/\sinh(\kappa T)$; solve q_t/Q = 1/2 for the half-life (a calculator is fine).

Check: Report units (days) and indicate monotonicity: higher $\sigma$ or $\lambda$ ⇒ higher $\kappa$ ⇒ more front-loading.

---

#### Exercise 32.7: HJB Equation and Verification Theorem (``–``)

Consider the Merton portfolio problem with CRRA utility $U(x) = x^{1-\gamma}/(1-\gamma)$, $\gamma = 2$, investing in a risky asset with drift $\mu = 0.08$, volatility $\sigma = 0.20$, and risk-free rate r = 0.03.

**(a)** Write the HJB equation for the value function V(x,t) where x is wealth. Include the supremum over portfolio weight $\pi$ (fraction in risky asset).

**(b)** Verify that the candidate solution $V(x,t) = e^{-\rho(T-t)} x^{1-\gamma}/(1-\gamma)$ satisfies the HJB equation. Find the discount rate $\rho$ and optimal control $\pi^\ast$ as functions of the parameters.

(c) Under the optimal policy, the wealth process is $dX_t = X_t[\pi^\star \mu + (1-\pi^\star)r]dt + X_t \pi^\star \sigma dW_t$. Show that the wealth growth rate increases with the Sharpe ratio $(\mu - r)/\sigma$. What happens to $\pi^\star$ as $\gamma \to \infty$ (extreme risk aversion)?

**Concepts**: HJB equation, verification theorem, CRRA utility, optimal portfolio weight.

**Skills**: Verify solutions to HJB PDEs; derive closed-form controls; interpret limiting behavior.

Deliverables: (i) HJB with the supremum over $\pi$; (ii) expressions for $\rho$, $\pi^\ast$ that satisfy the HJB; (iii) one-sentence interpretation of the $(\mu-r)/\sigma$ effect and the $\gamma \to \infty$ limit.

Hint: Start from the CRRA homogeneity ansatz and use first-order condition $\partial_\pi\\{\cdot\\}=0$ to recover $\pi^\ast$.

Check: Confirm sign and scaling of $\pi^\ast$ with the Sharpe ratio and risk aversion.

---

#### Exercise 32.8: Tail Dependence vs Linear Correlation (``, ``)

Two assets have bivariate normal returns with correlation $\rho = 0.30$. You also consider a bivariate t-distribution with $\nu = 4$ degrees of freedom and the same correlation parameter.

**(a)** For the Gaussian copula, compute the upper tail dependence coefficient $\lambda_U = \lim_{u \to 1^-} P(U_2 \gt u \mid U_1 \gt u)$ where U_1, U_2 are uniform marginals. (Recall: Gaussian copula has $\lambda_U = 0$ for $\rho \lt 1$.)

**(b)** For the t-copula with $\nu = 4$ and $\rho = 0.30$, the upper tail dependence is $\lambda_U \approx 0.17$. Explain why this matters for portfolio risk: two assets might have the same correlation but vastly different joint tail behavior.

**(c)** You estimate VaR at 99.9\% using Gaussian copula and t-copula. The t-copula gives VaR 18\% higher. Your risk manager asks: "Isn't 0.30 correlation the same in both models?" Write a one-paragraph response suitable for a non-technical audience explaining why correlation alone is insufficient for tail risk.

**Concepts**: Tail dependence, copulas, correlation vs tail co-movement.

**Skills**: Distinguish linear correlation from tail dependence; communicate nuanced statistical concepts to non-experts.

Deliverables: (i) $\lambda_U$ for Gaussian copula (argument why 0); (ii) qualitative comparison for t-copula; (iii) one-paragraph non-technical memo.

Hint: Tail dependence captures co-movement in extremes even when linear correlation is the same.

Check: Explicitly state that correlation does not determine tail co-movement.

---

#### Exercise 32.9: Carr–Madan Damping Parameter Selection (``–``)

You are pricing call options on a stock with log-price characteristic function $\phi(u)$. The damped call transform is $C_\alpha(k) = e^{\alpha k} C(k)$ where $k = \log(K/S_0)$ is log-strike.

**(a)** For the transform $\mathcal{F}[C_\alpha] (u)$ to exist, we need $\int_{-\infty}^{\infty} e^{\alpha k} (e^k - e^{-k})^+ e^{iuk} dk \lt \infty$. Show that this requires $\alpha \gt 1$. (Hint: examine the behavior as $k \to +\infty$.)

**(b)** You test $\alpha \in \\{1.1, 1.5, 2.0, 3.0\\}$. Larger $\alpha$ improves integrability but introduces exponential damping bias in the prices. For an ATM call with price \$10, estimate the multiplicative bias factor $e^{-\alpha k}$ for k = 0 (ATM), k = 0.2 (20\% OTM), and k = -0.2 (20\% ITM) when $\alpha = 2.0$.

**(c)** Empirically, practitioners often use $\alpha = 1.5$ for calls and $\alpha = -1.5$ for puts. Explain the symmetry: why does the damping sign flip for puts?

**Concepts**: Damping for integrability, FFT bias, call vs put transforms.

**Skills**: Analyze transform convergence conditions; quantify numerical bias from damping.

Deliverables: (i) convergence condition proof sketch for $\alpha\gt 1$; (ii) numerical bias factors for three k values; (iii) explanation of sign flip for puts.

Hint: examine payoff growth as $k \to +\infty$ and use put–call symmetry for damping.

Check: Report bias factors to 3 significant figures.

---

#### Exercise 32.10: COS Method Truncation Range (``–``)

The COS method approximates the density f(x) via Fourier-cosine series on [a, b]: $\sum_{k=0}^{N-1} A_k \cos(k\pi (x-a)/(b-a))$.

**(a)** For a Heston model with v_0 = 0.04, $\kappa = 2.0$, $\theta = 0.04$, $\xi = 0.30$, T = 1.0, estimate the log-price standard deviation. Use this to set $[a, b] = [\mathbb{E}[x] - L \sigma_x, \mathbb{E}[x] + L \sigma_x]$. What choice of L ensures 99.99\% of the probability mass is captured?

**(b)** You choose N = 128 terms. The truncation error in option price is $O(e^{-\pi N / (b-a)})$. If you double N to 256, by what factor does the error decrease (approximately)?

**(c)** Compare the COS method (128 terms, no FFT) vs Carr–Madan FFT (4096 points) for pricing a single strike. Which is faster? Now consider pricing 100 strikes. Does your answer change? Explain the crossover point.

**Concepts**: Truncation range selection, exponential convergence, COS vs FFT efficiency.

**Skills**: Set truncation parameters using probabilistic reasoning; compare method efficiency for single vs batch pricing.

Deliverables: (i) chosen L with justification; (ii) error reduction factor when doubling N; (iii) discussion of single- vs multi-strike efficiency.

Hint: Use a normal approximation for log-price to set [a,b]; exponential error decay depends on N/(b-a).

Check: State clearly when COS overtakes FFT (batch size threshold).

---

#### Exercise 32.11: Coherent Risk Measures and Expected Shortfall (``, ``)

A portfolio has daily returns that are t-distributed with $\nu = 5$ degrees of freedom, location $\mu = 0.0005$, and scale $\sigma = 0.015$.

**(a)** Compute the 99\% VaR and 99\% ES analytically or numerically. Verify that $ES_{99\\%} \gt VaR_{99\\%}$. What is the ratio $\text{ES}/\text{VaR}$?

**(b)** Verify the coherence axiom of **subadditivity** conceptually: Explain why ES is subadditive ( $\text{ES}(X + Y) \le \text{ES}(X) + \text{ES}(Y)$ ) while VaR can violate this. Why does this matter for portfolio risk aggregation?

**(c)** Your firm is shifting from VaR to ES for market risk limit setting. Suppose your 99\% VaR is USD 10M and 99\% ES is USD 13.5M. If limits are set as k = 3 times the chosen risk measure, how much higher is the ES-based limit compared to the VaR-based limit?

**Concepts**: VaR vs ES, coherent risk measure axioms, limits/capital implications.

**Skills**: Compute tail risk measures; articulate economic implications of coherence properties.

---

#### Exercise 32.12: Forward vs Reverse Mode AAD Efficiency (``, ``)

A portfolio pricer evaluates n = 10,000 trades, each depending on m = 50 market parameters (rates, vols). The computation graph has k = 500,000 intermediate operations.

**(a)** Estimate the computational cost of forward-mode AD to compute all sensitivities (all $\partial V_i / \partial \theta_j$) in multiples of the original pricing cost. Do the same for reverse-mode (adjoint) AD.

**(b)** Your portfolio Greeks desk needs sensitivities to all 50 parameters for a full risk report (limits/audit). Which mode should you use? Now suppose you only need sensitivity to a single parameter (e.g., the 10Y swap rate). Does your answer change?

**(c)** The adjoint tape for your pricer consumes 2 GB of memory. You propose checkpointing: store tape at every 100th trade, recompute forward pass between checkpoints during adjoint sweep. Estimate the memory reduction and computational overhead (in multiples of the base adjoint cost).

**Concepts**: Forward vs reverse mode complexity, adjoint tape memory, checkpointing trade-offs.

**Skills**: Analyze AD complexity for different output/input dimensions; design checkpointing strategies.

---

<a name="advanced-synthesis-exercises-13-20"></a>
### Advanced Synthesis Exercises (13-20)

#### Exercise 32.13: Implicit PDE Solver Integration (``–``, ``)

You are building an American put pricer using Crank–Nicolson with PSOR. Grid: N_S = 200 space points, N_t = 100 time steps.

**(a)** Each PSOR iteration requires solving for V^(k+1) given V^(k) and projecting onto $V \ge g$. The unprojected update requires a tridiagonal solve. Explain why you use Thomas algorithm here rather than full Gaussian elimination. Estimate the speedup factor.

**(b)** After 50 time steps, PSOR convergence suddenly degrades: iterations jump from ~30 to 200+. Diagnostic: the Crank–Nicolson matrix is no longer diagonally dominant near the exercise boundary. Propose two fixes: one involving $\omega$ (relaxation), one involving the discretization scheme.

**(c)** Your colleague suggests using BiCGSTAB for the unprojected update instead of Thomas. Explain why this is inappropriate: What property of the PSOR iteration makes direct inversion preferable to iterative solvers?

**Concepts**: Nested solver structure (PSOR outer, Thomas inner), convergence degradation diagnosis, solver appropriateness.

**Skills**: Integrate multiple linear algebra techniques; diagnose and remedy solver failures in production.

---

#### Exercise 32.14: Stochastic Control with Transaction Costs (``–``, ``)

Consider Merton portfolio optimization with proportional transaction costs $\lambda$ (fraction of trade value). Wealth dynamics:

$$
dX_t = X_t [r + \pi_t (\mu - r)] dt + X_t \pi_t \sigma dW_t - \lambda X_t |d\pi_t|
$$

where $\pi_t$ is the risky asset fraction.

**(a)** Write the HJB equation including the transaction cost term. Explain why the standard HJB verification theorem doesn't directly apply here (Hint: consider the non-smoothness introduced by $|d\pi_t|$).

**(b)** The optimal policy exhibits a **no-trade region**: $\pi_t$ remains constant when $|\pi_t - \pi^\ast_{\text{Merton}}| \lt \delta$ for some threshold $\delta$. Explain the economic intuition: why do small deviations from the frictionless optimum not justify rebalancing?

**(c)** Viscosity solutions handle the value function's non-smoothness at the no-trade region boundaries. Without going into full viscosity theory, explain conceptually why the value function has a "kink" at the boundaries $\pi = \pi^\ast_{\text{Merton}} \pm \delta$.

**Concepts**: HJB with transaction costs, no-trade regions, viscosity solutions for non-smooth problems.

**Skills**: Extend HJB framework to non-smooth controls; interpret optimal policy structure under frictions.

---

#### Exercise 32.15: Multi-Threshold EVT Analysis (``–``, ``)

You have 1,000 daily losses and want to estimate 99.95\% VaR using GPD. You test five thresholds: $u \in \\{u_{90}, u_{92}, u_{94}, u_{96}, u_{98}\\}$ (corresponding percentiles).

**(a)** For each threshold, you estimate $(\hat{\xi}, \hat{\sigma})$ and compute $\mathrm{VaR}_{99.95\\%}$. The estimates are:

| Threshold | n_u | $\hat{\xi}$ | $\hat{\sigma}$ | $\mathrm{VaR}_{99.95\\%}$ |
|-----------|---------|---------------|------------------|-------------------|
| u_90 | 100 | 0.08 | 0.52 | 5.2\% |
| u_92 | 80 | 0.12 | 0.58 | 5.8\% |
| u_94 | 60 | 0.15 | 0.63 | 6.3\% |
| u_96 | 40 | 0.19 | 0.71 | 7.1\% |
| u_98 | 20 | 0.28 | 0.89 | 9.5\% |

Discuss the bias-variance trade-off you observe. Which threshold would you select for a limits/capital framework and why?

**(b)** Perform a rough stability check: compute the 95\% confidence interval for $\hat{\xi}$ at u_94 assuming $\text{SE}(\hat{\xi}) \approx \hat{\xi}/\sqrt{n_u}$. Does the interval for u_94 overlap with the point estimates at u_92 and u_96?

**(c)** Your risk committee is skeptical of the 9.5\% VaR at u_98, calling it "unstable." Prepare a response: What evidence would you use to argue for or against the higher threshold? Consider parameter stability, Q-Q plots, and likelihood ratio tests.

**Concepts**: Threshold selection robustness, parameter stability, confidence intervals, expert judgment in EVT.

**Skills**: Navigate EVT estimation uncertainty; defend modeling choices with statistical evidence; balance technical rigor with governance pragmatism.

---

#### Exercise 32.16: FFT Aliasing and Error Budget (``, ``, ``)

You price Heston options via Carr–Madan FFT with damping $\alpha = 1.5$, frequency spacing Δ u = 0.25, and N = 2048 points.

**(a)** The log-strike grid spacing is $\Delta k = 2\pi/(N \Delta u)$. Compute Δ k. If you want to price strikes from K = 80 to K = 120 with S_0 = 100, how many grid points fall in this range? Is the resolution adequate for a volatility smile with 15 market quotes?

**(b)** The FFT assumes periodicity: the integrand wraps around. To control aliasing error, the characteristic function tail must decay: $|\phi(u)| \lt \epsilon$ for u \gt u_max = N Δ u. For Heston with $\xi = 0.30$, verify that $|\phi(u)|$ decays exponentially. What is the approximate decay rate?

**(c)** Construct an error budget: 
- Truncation error (finite u range): < 10^-6
- Aliasing error (wrap-around): < 10^-5
- Discretization error (trapezoid rule): < 10^-5
- Damping bias: < 10^-4

Your risk manager demands total error < 10^-4 (0.01\%). Which error source dominates? Propose one parameter change to halve the total error.

**Concepts**: Aliasing, error budget decomposition, FFT resolution, characteristic function decay.

**Skills**: Quantify multiple error sources; prioritize improvements based on error budget; ensure error meets production tolerances.

Deliverables: (i) numeric Δ k and in-range grid point count; (ii) identification of the dominant error; (iii) one parameter change to halve total error (with a brief justification).

Hint: $\Delta k = 2\pi/(N\Delta u)$; for Heston, $|\phi(u)|$ decays roughly exponentially in |u| due to affine structure.

Check: Keep total error under 0.01\% and indicate which knob you turned.

---

#### Exercise 32.17: AAD Through Iterative Solvers (``, ``, ``)

Your pricer solves a linear system $A(\theta) V = b(\theta)$ where $\theta$ are model parameters (e.g., volatility). You need $\partial V / \partial \theta$ for Greeks.

**(a)** Using implicit differentiation, derive the adjoint equation for $\bar{\theta} = \partial \mathcal{L} / \partial \theta$ where $\mathcal{L}(V(\theta), \theta)$ is the loss (e.g., pricing error). Show that it involves solving $A^T \lambda = \bar{V}$ where $\bar{V} = \partial \mathcal{L} / \partial V$.

**(b)** You solve A V = b using CG with 50 iterations. Naïve adjoint differentiation would tape all 50 iterations. Propose a strategy to avoid this: Use the fact that at convergence, A V = b holds exactly. How many linear solves does your strategy require?

**(c)** The matrix A depends on $\theta$ implicitly through a discretization: $A_{ij}(\theta) = \ldots$. To compute $\bar{\theta}$, you need $\frac{\partial A_{ij}}{\partial \theta}$. Explain why this is problematic if A is assembled via a complex code path (e.g., adaptive mesh). What is the alternative: finite difference approximation or manual derivation?

**Concepts**: Implicit function differentiation, adjoint of iterative solvers, matrix assembly differentiation.

**Skills**: Differentiate through complex solvers; exploit problem structure to avoid full taping; handle differentiation of discretization logic.

Deliverables: (i) adjoint equation $A^T\lambda = \bar V$ and expression for $\bar{\theta}$; (ii) count of required linear solves; (iii) discussion of $\partial A/\partial\theta$ availability (and your chosen workaround).

Hint: Use the implicit function theorem and avoid taping inner iterations by enforcing the converged state.

Check: Clearly separate solver differentiation (outer) from linear algebra kernel differentiation (inner).

---

#### Exercise 32.18: M-Matrix Theory and PSOR Convergence (``, ``, ``)

Consider an American put discretization yielding matrix A with the complementarity constraint $V \ge g$, $AV \ge b$, (V-g)^T(AV-b) = 0.

**(a)** Prove that if A is an M-matrix (diagonal positive, off-diagonals non-positive, inverse non-negative), then PSOR with $\omega \in (0, 2)$ converges to the unique LCP solution. (Sketch of proof: Show that the iteration is a contraction mapping or cite monotone convergence.)

**(b)** You observe that some rows near the far OTM boundary violate diagonal dominance: $|A_{ii}| \lt \sum_{j \ne i} |A_{ij}|$. This can occur with poor boundary condition implementation. Propose a fix that restores diagonal dominance without changing the interior discretization. (Hint: Consider Dirichlet vs Neumann boundaries.)

**(c)** After fixing the boundary, PSOR converges in 40 iterations with $\omega = 1.5$. You experiment with adaptive $\omega$: start at 1.3, increase by 0.05 every 10 iterations if the residual reduction rate is \lt 0.8, cap at 1.8. Does this improve convergence? Sketch a simple algorithm and discuss potential pitfalls (e.g., oscillation).

**Concepts**: M-matrix properties, PSOR convergence theory, boundary condition effects, adaptive relaxation.

**Skills**: Apply matrix theory to solver convergence; diagnose boundary-induced instability; design adaptive algorithms.

---

#### Exercise 32.19: Cross-Section Calibration with Fourier Methods (``–``, ``–``)

You calibrate a Heston model to 20 strikes (80 to 120, spot S_0 = 100) with market-implied volatilities $\sigma_{\text{mkt}}(K_i)$.

**(a)** Using Carr–Madan FFT, you price all strikes in 3 ms. The calibration optimizer (Levenberg–Marquardt) requires 30 iterations with 5 function evaluations per iteration (Jacobian via finite differences). Estimate total calibration time. Now suppose you switch to COS method (1 ms per strike but must price each strike separately). Is this faster or slower for calibration?

**(b)** During calibration, the optimizer proposes $\xi = 0.05$ (low vol-of-vol). The FFT prices become unstable (negative call prices for some strikes). Diagnostics show that the characteristic function $\phi(u)$ has nearly-zero imaginary part at high u, causing division issues in the modified characteristic function $\psi(u) = \phi(u - (\alpha+1)i)/[\alpha^2 + \alpha - u^2 + i(2\alpha+1)u]$. Propose two safeguards: one involving parameter bounds, one involving numerical handling of $|\psi(u)| \lt \epsilon$.

**(c)** Post-calibration, you validate by comparing FFT prices to analytical Heston formula (Lewis/Gil-Pelaez integration) for 5 strikes. Errors are: [0.02\%, 0.01\%, 0.003\%, 0.08\%, 0.15\%]. The largest error is at K = 120 (far OTM). Explain why OTM options are more sensitive to FFT truncation error. How would you adjust N or Δ u to reduce this error?

**Concepts**: Calibration workflow with fast pricing, numerical instability in characteristic functions, error validation.

**Skills**: Optimize calibration pipelines; handle edge cases in Fourier methods; validate numerical accuracy against benchmarks.

Deliverables: (i) total calibration time estimates for FFT vs COS; (ii) two safeguards (bounds + numerical handling) for $|\psi(u)|\to 0$; (iii) a concrete adjustment (N, Δ u) to reduce far-OTM error.

Hint: For timing: iterations × evaluations × per-evaluation time; tighten parameter bounds to keep CF stable.

Check: Report final timing in milliseconds and specify which error reduced and why.

---

#### Exercise 32.20: Production System Integration and Diagnostics (``–``, ``, ``)

Your quantitative development team deploys an overnight batch pricer for 10,000 American options. The system uses: (1) Crank–Nicolson discretization, (2) PSOR for early exercise, (3) AAD for Greeks, (4) parallel execution across strikes.

**(a)** **Monitoring strategy**: Design a diagnostic dashboard with 5 key metrics to monitor nightly. For each metric, specify: (i) what it measures, (ii) acceptable range, (iii) alert threshold. Consider solver convergence, numerical accuracy, and computational performance.

**(b)** **Failure scenario**: On Monday, 15\% of options fail to converge (PSOR reaches max iterations). Diagnostics show all failures are low-strike puts with K/S_0 < 0.70. You discover that the boundary condition at S_min uses linear extrapolation instead of the exact payoff V(S_min) = K - S_min. Explain why this causes convergence failure. (Hint: How does incorrect boundary data propagate in the implicit scheme?)

**(c)** **Adjoint validation**: For a subset of 100 options, you compute deltas via AAD and via finite differences (Δ = [V(S+h) - V(S)]/h with h = 0.01S). The median relative error is 0.8\%, but 5 outliers have error $\gt 5\\%$. Investigation reveals these are near-ATM options close to expiry where the early exercise boundary crosses the strike. Explain why AAD struggles here. (Hint: What happens to derivatives at the projection step $\max(g_i, V_i^{\text{GS}})$?) Propose a fix or workaround.

**Concepts**: Production monitoring, boundary condition propagation, adjoint discontinuity handling.

**Skills**: Design robust production systems; debug failures using systematic diagnostics; handle edge cases in algorithmic differentiation.

Deliverables: (i) 5 metrics with acceptable ranges and alert thresholds; (ii) boundary propagation explanation (one paragraph); (iii) reason AAD struggles near projections and a pragmatic workaround.

Hint: Typical metrics include residuals, iteration counts, runtime percentiles, complementarity error, and bound violations.

Check: Each metric must include a numeric threshold suitable for nightly monitoring.

---

## Solutions

- [Solutions Part A](../solutions/ch32_solutions_a.md)
- [Solutions Part B](../solutions/ch32_solutions_b.md)
- [Solutions Part C](../solutions/ch32_solutions_c.md)

---

**📋 [← Back to Chapter Outline](CHAPTER_OUTLINE.md) | [← Previous: Ch 31](ch31_numerical_methods_and_applied_mathematics.md) | [📚 Solutions →](../solutions/ch32_solutions_a.md)**
