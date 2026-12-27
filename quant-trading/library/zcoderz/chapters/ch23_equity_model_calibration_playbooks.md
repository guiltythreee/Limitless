# Chapter 23: Equity Model Calibration Playbooks

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 22](ch22_volatility_surface_engineering.md) | [Ch 24 →](ch24_timeseries_ml_volatility.md) | [💡 Solutions A](../solutions/ch23_solutions_a.md) · [Solutions B](../solutions/ch23_solutions_b.md)

**⏱️ Reading Time**: 4-6 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐⭐☆☆ (calibration workflow is intuitive)
- Mathematical: ⭐⭐⭐☆☆ (optimization theory, regularization)
- Implementation: ⭐⭐⭐⭐☆ (complex calibration pipelines with stability requirements)
- Production: ⭐⭐⭐⭐⭐ (end-to-end production system with robustness as primary concern)

**🎯 Career Relevance**: 
- **Quant Researcher**: Important - Model selection and validation methodology
- **Quant Trader**: Important - Understanding calibration stability and parameter behavior
- **Quant Developer**: Essential - Building robust calibration engines that work across regimes
- **Model Risk**: Essential - Validating calibration procedures and parameter stability

**Prerequisites**: 
- Ch 21: Stochastic Volatility Models (Heston, SABR)
- Ch 22: Volatility Surface Engineering (SVI, arbitrage constraints)

**After this chapter, you can claim on your CV**:
- "Developed end-to-end equity model calibration pipeline with stability diagnostics and regime testing"
- "Implemented regularized least-squares calibration with Tikhonov constraints ensuring parameter stability"

---

## Table of Contents

- [Fast Path (10 minutes)](#fast-path-10-minutes)
- [📋 Executive Summary](#executive-summary)
- [🎯 Learning Objectives](#learning-objectives)
- [📚 Prerequisites](#prerequisites)
- [📖 Section Overview](#section-overview)
  - [**Section 23.1: Calibration Objectives and Weighting Schemes** (7-8 pages)](#section-231-calibration-objectives-and-weighting-s)
  - [**Section 23.2: SVI Pre-Fit and Parameter Translation** (7-8 pages)](#section-232-svi-pre-fit-and-parameter-translation-)
  - [**Section 23.3: Heston Calibration Tactics and Implementation** (8-9 pages)](#section-233-heston-calibration-tactics-and-impleme)
  - [**Section 23.4: Multi-Day Stability and Parameter Drift Controls** (6-7 pages)](#section-234-multi-day-stability-and-parameter-drif)
  - [**Section 23.5: Bates Model Overlay and Complexity Management** (5-6 pages)](#section-235-bates-model-overlay-and-complexity-man)
  - [**Section 23.6: Multi-Asset Calibration Awareness** (3-4 pages)](#section-236-multi-asset-calibration-awareness-3-4-)
- [23.1 Calibration Objectives and Weighting Schemes](#section-23-1-calibration-objectives-and-weighting-schemes)
  - [23.1.1 The Calibration Problem Statement](#section-23-1-1-the-calibration-problem-statement)
  - [23.1.2 Vega-Weighted Objectives](#section-23-1-2-vega-weighted-objectives)
  - [23.1.3 Liquidity and Market Microstructure Adjustments](#section-23-1-3-liquidity-and-market-microstructure-adjustments)
  - [23.1.4 Regularization and Overfitting Prevention](#section-23-1-4-regularization-and-overfitting-prevention)
  - [23.1.5 Anchors, Discounting, and Forward-Moneyness](#section-23-1-5-anchors-discounting-and-forward-moneyness)
  - [23.1.6 Error Scaling, Floors, and Winsorization](#section-23-1-6-error-scaling-floors-and-winsorization)
- [23.2 SVI Pre-Fit and Parameter Translation](#section-23-2-svi-pre-fit-and-parameter-translation)
  - [23.2.1 Why SVI Pre-Fit? The Case for Two-Stage Calibration](#section-23-2-1-why-svi-pre-fit-the-case-for-two-stage-calibration)
  - [23.2.2 SVI Parameterization and Robust Fitting](#section-23-2-2-svi-parameterization-and-robust-fitting)
  - [23.2.3 SVI → Heston Parameter Translation Methods](#section-23-2-3-svi-heston-parameter-translation-methods)
  - [23.2.4 Practical Translation Recipes and Pseudocode](#section-23-2-4-practical-translation-recipes-and-pseudocode)
- [23.3 Heston Calibration Tactics and Implementation](#section-23-3-heston-calibration-tactics-and-implementation)
  - [23.3.1 Heston Model Parameterization Choices](#section-23-3-1-heston-model-parameterization-choices)
  - [23.3.2 Optimization Algorithms and Gradient Computation](#section-23-3-2-optimization-algorithms-and-gradient-computation)
  - [23.3.3 Constraint Handling and Feasibility](#section-23-3-3-constraint-handling-and-feasibility)
  - [23.3.4 Numerical Stability and the Log Branch Problem](#section-23-3-4-numerical-stability-and-the-log-branch-problem)
  - [23.3.5 FFT Pricing Integration and Convergence Diagnostics](#section-23-3-5-fft-pricing-integration-and-convergence-diagnostics)
  - [23.3.6 Implementation Architecture and Performance](#section-23-3-6-implementation-architecture-and-performance)
  - [23.3.7 Alternative Pricing Integrators](#section-23-3-7-alternative-pricing-integrators)
  - [23.3.8 Parameter Uncertainty and Sensitivity](#section-23-3-8-parameter-uncertainty-and-sensitivity)
- [23.4 Multi-Day Stability and Parameter Drift Controls](#section-23-4-multi-day-stability-and-parameter-drift-controls)
  - [23.4.1 Parameter Drift Analysis and Diagnostics](#section-23-4-1-parameter-drift-analysis-and-diagnostics)
  - [23.4.2 Warm Start Strategies and Regime Detection](#section-23-4-2-warm-start-strategies-and-regime-detection)
  - [23.4.3 Temporal Regularization and Parameter Smoothing](#section-23-4-3-temporal-regularization-and-parameter-smoothing)
  - [23.4.4 Stability Monitoring, Alerts, and Dashboard Design](#section-23-4-4-stability-monitoring-alerts-and-dashboard-design)
  - [23.4.5 Parameter Uncertainty Bands and Greeks Smoothing](#section-23-4-5-parameter-uncertainty-bands-and-greeks-smoothing)
  - [23.4.6 Fallback Behavior and Degradation Modes](#section-23-4-6-fallback-behavior-and-degradation-modes)
- [23.5 Bates Model Overlay and Complexity Management](#section-23-5-bates-model-overlay-and-complexity-management)
  - [23.5.1 Bates Model Specification and Pricing](#section-23-5-1-bates-model-specification-and-pricing)
  - [23.5.2 When to Add Jumps - Decision Framework](#section-23-5-2-when-to-add-jumps---decision-framework)
  - [23.5.3 Bates Calibration Tactics](#section-23-5-3-bates-calibration-tactics)
  - [23.5.4 Complexity Management and Stopping Rules](#section-23-5-4-complexity-management-and-stopping-rules)
  - [23.5.5 Governance and Change Control](#section-23-5-5-governance-and-change-control)
  - [23.5.6 Identification Risks and Anchors](#section-23-5-6-identification-risks-and-anchors)
- [23.6 Multi-Asset Calibration Awareness](#section-23-6-multi-asset-calibration-awareness)
  - [23.6.1 Equity-FX Correlation Calibration](#section-23-6-1-equity-fx-correlation-calibration)
  - [23.6.2 FX Volatility Surfaces - SABR vs SVI](#section-23-6-2-fx-volatility-surfaces---sabr-vs-svi)
  - [23.6.3 Multi-Asset Greeks and Portfolio Risk](#section-23-6-3-multi-asset-greeks-and-portfolio-risk)
  - [23.6.4 Interview-Ready Cross-Asset Knowledge](#section-23-6-4-interview-ready-cross-asset-knowledge)
- [🔧 Production Deliverables](#production-deliverables)
  - [**Calibration Report Template**](#calibration-report-template)
  - [**Stability Dashboard Specifications**](#stability-dashboard-specifications)
  - [**Code Templates and Utilities**](#code-templates-and-utilities)
  - [**Calibration Pipeline Pseudocode**](#calibration-pipeline-pseudocode)
  - [**Governance & Change Log Checklist**](#governance-change-log-checklist)
- [✅ Production Readiness Checklist](#production-readiness-checklist)
- [🎯 Key Concepts Summary](#key-concepts-summary)
- [📊 Financial Examples Summary](#financial-examples-summary)
- [🔗 Cross-References](#cross-references)
- [🎓 Pedagogical Notes](#pedagogical-notes)
  - [**Learning Progression**](#learning-progression)
  - [**Key Insights to Emphasize**](#key-insights-to-emphasize)
  - [**Common Pitfalls to Address**](#common-pitfalls-to-address)
  - [**Practical Skills Developed**](#practical-skills-developed)
  - [**Connection to Real Desk Workflows**](#connection-to-real-desk-workflows)
- [🎯 Exercises](#exercises)
  - [**Section 23.1: Calibration Objectives and Weighting Schemes**](#section-231-calibration-objectives-and-weighting-s)
  - [**Section 23.2: SVI Pre-Fit and Parameter Translation**](#section-232-svi-pre-fit-and-parameter-translation)
  - [**Section 23.3: Heston Calibration Tactics and Implementation**](#section-233-heston-calibration-tactics-and-impleme)
  - [**Section 23.4: Multi-Day Stability and Parameter Drift Controls**](#section-234-multi-day-stability-and-parameter-drif)
  - [**Section 23.5: Bates Model Overlay and Complexity Management**](#section-235-bates-model-overlay-and-complexity-man)
  - [**Section 23.6: Multi-Asset Calibration Awareness**](#section-236-multi-asset-calibration-awareness)
  - [**Comprehensive Exercises**](#comprehensive-exercises)
- [Solutions](#solutions)
- [References](#references)
- [Quick Reference Card](#quick-reference-card-chapter-23-equity-model-calibration-playbooks)

---

<a id="fast-path-10-minutes"></a>
## Fast Path (10 minutes)

- Use a **vega-weighted** (or liquidity-aware) objective so the optimizer focuses on the strikes/maturities that matter for hedging and that have reliable quotes.
- Use **regularization + bounds** to trade a tiny bit of fit for dramatically better **parameter stability** and more stable Greeks.
- Use **SVI as a pre-fit** when you need robust initialization (especially from a cold start); treat SVI→model translation as a heuristic initializer, not a theorem.
- Make numerical stability a first-class requirement: **log-branch handling** (Heston), stable CF evaluation, and defensible fallbacks.
- Production calibration is a system: **guards, versioning, fallbacks, monitoring**, and reproducibility metadata matter as much as RMSE.
- Upgrade model complexity (e.g., Bates) only with a **governed decision rule**: incremental benefit, out-of-sample validation, parameter stability, and operational cost.

---

## 📋 Executive Summary

This chapter delivers a production-grade, multi-stage equity calibration workflow: SVI pre-fit for robust initialization, Heston as the baseline model with stability controls, and Bates as an optional upgrade when justified. You will learn to design vega-weighted, regularized objectives, manage numerical pitfalls (Feller, log-branch), implement warm starts and temporal smoothing for stability, and operate with monitoring, fallbacks, and governance—all optimized for real trading desk needs.

---

## 🎯 Learning Objectives

By the end of this chapter, students will be able to:

1. **Execute multi-stage calibration workflows**: SVI → Heston → (optional) Bates with proper parameter translation
2. **Design robust objective functions**: Vega-weighted, liquidity-adjusted, with regularization to prevent overfitting
3. **Implement stability controls**: Multi-day parameter drift monitoring, warm starts, fallback strategies
4. **Generate production reports**: RMSE breakdowns, parameter stability metrics, out-of-sample validation
5. **Make complexity decisions**: When to add jumps (Bates), when to stop, how to validate incremental improvements
6. **Quantify parameter uncertainty**: Approximate confidence intervals via Jacobian/Hessian and report uncertainty bands
7. **Anchor and govern calibrations**: Use forwards/discounting and VIX/variance-swap anchors; document fallbacks and change control
8. **Understand multi-asset calibration**: Equity-FX correlation, cross-asset surface consistency, and when to use different models

---

## 📚 Prerequisites

- **Ch 11**: Black-Scholes formula and Greeks (for vega weighting)
- **Ch 12**: Greeks computation (for analytical vs numerical validation)
- **Ch 18**: Basic calibration methods (Newton-Raphson, Brent, FFT pricing)
- **Ch 20**: Jump-diffusion models (Kou, Bates awareness)
- **Ch 21**: Heston model, characteristic functions, FFT pricing
- **Ch 22**: SVI parameterization and surface construction

---

## 📖 Section Overview

### **Section 23.1: Calibration Objectives and Weighting Schemes** (7-8 pages)
Establish the foundation for robust calibration by defining what we're optimizing and why. The objective function is where theory meets practice—done right, it encodes market knowledge, liquidity constraints, and stability requirements.

### **Section 23.2: SVI Pre-Fit and Parameter Translation** (7-8 pages)
Use SVI as a robust starting point for Heston calibration. This multi-stage approach dramatically improves convergence reliability and parameter stability.

### **Section 23.3: Heston Calibration Tactics and Implementation** (8-9 pages)
Master the practical details of robust Heston calibration with production considerations. This section covers what textbooks often omit: the numerical tricks, failure modes, and engineering decisions that make calibration work reliably.

### **Section 23.4: Multi-Day Stability and Parameter Drift Controls** (6-7 pages)
Ensure calibration stability across time, which is crucial for production systems. Unstable parameters cause: inconsistent Greeks, hedging errors, P&L noise, and loss of trader confidence.

### **Section 23.5: Bates Model Overlay and Complexity Management** (5-6 pages)
Understand when and how to add jumps (Bates model) without overfitting. This section teaches the critical skill of model selection: knowing when to stop adding complexity.

### **Section 23.6: Multi-Asset Calibration Awareness** (3-4 pages)
Provide interview-ready awareness of cross-asset calibration without deep dives. This section ensures students can discuss multi-asset topics in interviews while maintaining focus on equity derivatives.

---

**Concept Map: Multi-Stage Equity Model Calibration Workflow**

This map shows the production-grade calibration pipeline: SVI → Heston → (optional) Bates, with stability controls at each stage.

```
                    START: MARKET DATA
                   (Option prices Cᵐᵏᵗ, IVs)
                              |
                              | Clean & filter
                              ↓
                ══════════════════════════════
                   DATA PREPROCESSING
                ══════════════════════════════
                              |
      - Remove stale quotes (bid-ask > threshold)
      - Filter illiquid strikes (open interest < min)
      - Convert to forward-moneyness: k = log(K/F)
      - Apply vega weights: w_i = BS_vega(K_i, T_i)
                              |
                              ↓
        ═══════════════════════════════════════
	              STAGE 1: SVI PRE-FIT (Per Maturity)
	        ═══════════════════════════════════════
	                              |
	              Goal: Arbitrage-free vol surface
	              Model: w(k) = a + b[ρ(k-m) + √((k-m)²+σ²)], per slice (we use w ≈ σ_impl²(k); IV = √w)
	                              |
	              Optimize: min Σ w_i [σ^SVI(k_i) - σ^mkt(k_i)]²
	                              |
	              Constraints (per slice): w_min = a + bσ√(1-ρ²) ≥ 0, b ≥ 0, |ρ| < 1
	                              Across maturities: enforce calendar monotonicity of w(k,T) in T
	                              |
                              ↓
              OUTPUT: SVI params (a,b,ρ,m,σ) per maturity
              [Fast, robust, arbitrage-free by construction]
                              |
                              ↓
        ═══════════════════════════════════════
              STAGE 2: PARAMETER TRANSLATION
        ═══════════════════════════════════════
                              |
          Extract Heston starting guess from SVI:
              |
      ATM variance → v₀, θ (variance level)
      Short-term skew → ρ (correlation, leverage effect)
      Term structure → κ (mean reversion speed)
      Vol convexity → σ_v (vol-of-vol)
              |
              ↓
        Translation heuristics (Gatheral, De Marco):
              v₀ ≈ σ²_ATM,short    (ATM IV short maturity)
              θ ≈ σ²_ATM,long      (ATM IV long maturity)
              ρ ≈ -0.7 to -0.9     (equity typical)
              κ, σ_v from term structure fit
              |
              ↓
        OUTPUT: Heston initial guess (v₀, θ, κ, σ_v, ρ)
              |
              ↓
        ═══════════════════════════════════════
          STAGE 3: HESTON CALIBRATION (Full Surface)
        ═══════════════════════════════════════
                              |
              Goal: Joint fit across all strikes & maturities
              Model: Heston characteristic function + FFT
                              |
              Objective: min Σ w_i [C^Heston(K_i,T_j;θ) - C^mkt(K_i,T_j)]²
                                   i,j
                              |
              + Regularization: λ·||θ - θ_prev||² (temporal smoothing)
                              |
              Constraints:    2κθ ≥ σ_v²         (Feller condition)
                              κ, θ, σ_v, v₀ > 0  (positivity)
                              ρ ∈ [-1, 1]        (correlation bounds)
                              |
              Optimizer: L-BFGS-B or Trust Region with bounds
              Pricer: FFT (Carr-Madan or COS) for speed (~10ms/call)
                              |
                              ↓
        OUTPUT: Heston parameters (v₀, θ, κ, σ_v, ρ)
              + Fit quality: RMSE, max error
              + Stability: ||θ - θ_prev||
              |
              ↓
        ═══════════════════════════════════════
              STAGE 4: STABILITY CHECKS
        ═══════════════════════════════════════
                              |
      1. Parameter drift: |θ_today - θ_yesterday| < tolerance
      2. Greeks stability: Δ, Γ, Vega continuous across days
      3. Out-of-sample: Test on held-out options
      4. Stress scenarios: Extreme moves (S ±20%, v ±50%)
                              |
              ┌───────────────┴───────────────┐
              |                               |
         PASS CHECKS?                    FAIL CHECKS?
              |                               |
              ↓                               ↓
       Use calibrated               Trigger alert → Review
       parameters                    |
              |                      ├─ Fallback: Use yesterday's params
              |                      ├─ Or: Tighter regularization
              |                      └─ Investigate: Market event? Data issue?
              |                               |
              └───────────────┬───────────────┘
                              |
                              ↓
        ═══════════════════════════════════════
          (OPTIONAL) STAGE 5: BATES OVERLAY
        ═══════════════════════════════════════
                              |
          Decision: Add jumps if Heston RMSE > threshold
                    AND short-dated OTM put residual > 5%
                              |
              ┌───────────────┴───────────────┐
              |                               |
        ADD JUMPS?                        STOP (Heston OK)
              |                               |
              ↓                               ↓
       Bates model:                    OUTPUT: Final Heston
       Heston + jump component               parameters
              |                               |
       Optimize: (λ, μ_J, σ_J)               ↓
       Keep Heston params fixed        PRODUCTION DEPLOYMENT
       (avoid overfitting)                   |
              |                         Store params + metadata
              ↓                         (timestamp, RMSE, stability)
       OUTPUT: Bates params                  |
              |                              ↓
              └──────────────────────────────┤
                                             |
                                             ↓
        ═══════════════════════════════════════
              PRODUCTION OUTPUT & MONITORING
        ═══════════════════════════════════════
                              |
      - Calibrated parameters (stored in DB)
      - Fit diagnostics (RMSE by maturity/strike)
      - Greeks reconciliation (vs finite difference)
      - Daily drift report (parameter stability)
      - Alert if: RMSE spike, Feller violated, large drift
```

**Key Insights from the Map**:

1. **Multi-Stage Pipeline (SVI → Heston → Bates)**:
   - Stage 1 (SVI): Fast, robust, arbitrage-free per maturity
   - Stage 2: Extract Heston starting guess (avoids local minima)
   - Stage 3 (Heston): Joint fit, production-grade
   - Stage 4: Stability validation (critical for production)
   - Stage 5 (Bates): Optional complexity, only if Heston residuals large

2. **Why SVI First?**:
   - Heston has 5 parameters, high-dimensional → hard to optimize
   - SVI fit per maturity → stable, fast, captures smile shape
   - Translation gives good Heston starting point → faster convergence

3. **Regularization is Critical**:
   - Temporal smoothing: λ·||θ - θ_prev||² penalizes parameter jumps
   - Prevents overfitting to noise
   - Ensures Greeks stability day-to-day

4. **Feller Condition Non-Negotiable**:
   - If 2κθ < σ_v²: variance can hit zero in simulation under naive Euler discretization
   - Enforce via *soft* penalty (λ_Feller ≈ 10 on max(0, σ_v² − 2κθ)²) — see §23.3.3; strict enforcement causes ~15% calibration failures during stressed regimes

5. **Production Gotchas**:
   - ⚠️ Vega weighting: ATM options dominate fit (high vega) → OTM may misfit
   - ⚠️ Liquidity filters: Don't calibrate to stale/wide quotes
   - ⚠️ Warm start: Use yesterday's parameters as starting guess (faster + more stable)
   - ⚠️ Fallback: If today's calibration fails checks → use previous day's params

6. **When to Stop (Complexity Management)**:
   - Heston RMSE < 0.5 vol pts → STOP (good enough)
   - Heston RMSE > 1 vol pt + short-dated OTM-put residuals → Consider Bates
   - Never add jumps just to reduce RMSE slightly (overfitting risk)

**Typical Production Timing** (matches the worked examples in §23.2.4 / §23.3 / §23.4):
- SVI pre-fit: ~0.4–0.5s for 6 maturities (multi-start, parallelized)
- Heston calibration: ~2–3s (FFT pricer ~10–25ms/call × 30–50 L-BFGS-B iterations)
- Stability checks + diagnostics: ~1s
- Total: ~3–5s per underlying (fast enough for pre-market and intraday recalibrations)

---

<a id="section-231-calibration-objectives-and-weighting-s"></a>
<a id="section-23-1-calibration-objectives-and-weighting-schemes"></a>
## 23.1 Calibration Objectives and Weighting Schemes

**Purpose**: Establish the foundation for robust calibration by defining what we're optimizing and why. The objective function is where theory meets practice—done right, it encodes market knowledge, liquidity constraints, and stability requirements.

**Key Insight**: No single "best" objective function exists. The right choice depends on: (1) what you're hedging, (2) data quality, (3) model limitations, (4) computational budget.

<a id="section-23-1-1-the-calibration-problem-statement"></a>
### 23.1.1 The Calibration Problem Statement

**The Standard Formulation**:
- **Market data**: Option prices C^mkt(K_i,T_j) for N_K strikes and N_T maturities
- **Model prices**: C^mdl(K_i,T_j; Θ) where Θ = parameter vector
  - Heston: Θ = (v₀, κ, θ, σ_v, ρ) ∈ ℝ⁵
  - Bates: Θ = (v₀, κ, θ, σ_v, ρ, λ, μ_J, σ_J) ∈ ℝ⁸
- **Objective**: min_Θ f(Θ) = Σᵢⱼ w(K_i,T_j) · [C^mkt(K_i,T_j) - C^mdl(K_i,T_j; Θ)]²

**Why This Formulation?**

<a id="section-23-2-fitting-to-implied-vols"></a>

- **Price space vs vol space**: Could calibrate to implied vols instead of prices
  - **Price space**: More natural for hedging, easier numerics, better for deep OTM
  - **Vol space**: More interpretable, but requires Black-Scholes inversion at each step
  - **Recommendation**: Use price space for production
- **Relative vs absolute errors**: Could use |error|/C^mkt instead of |error|²
  - **Relative**: Gives equal weight to all strikes regardless of price level
  - **Absolute**: Deep OTM options get less weight (often desirable)
  - **Hybrid**: Use relative for OTM, absolute for ATM (discussed below)

**The Critical Role of Weights w(K,T)**:
Without careful weighting, optimizer will:
- Over-fit high-dollar options (long-dated ATM)
- Ignore low-dollar options (short-dated OTM)
- Be sensitive to outliers and stale quotes

**Example - SPX Option Weighting Problem**: SPX options with 11 strikes × 6 maturities = 66 observations
- ATM 1Y option: \$150, OTM 1M option: \$0.50
- Equal weights → optimizer ignores short-dated options (300:1 dollar ratio)
- **Impact**: Short-dated skew mis-calibrated, vega hedging errors
- **Real consequence**: Trader's 1M option book mispriced by 0.3-0.5 vol pts

**Connection to Hedging Reality**:
- **Key insight**: Weight options by how much vega risk you actually trade
- If you mainly trade 1-3M options, weight those heavily
- If you mainly trade ATM, weight those heavily
- **Practical rule**: Match calibration weights to your portfolio's vega distribution

<a id="section-23-1-2-vega-weighted-objectives"></a>
<a id="section-23-2-prioritizing-atm"></a>
### 23.1.2 Vega-Weighted Objectives

**Motivation from Hedging**:
- **The vega principle**: Options with higher vega contribute more to P&L volatility
- When you delta-hedge, remaining P&L comes from: gamma·(dS)², vega·dσ, theta·dt
- For short-dated options, vega risk often dominates
- **Therefore**: Weight calibration errors by vega exposure

**Mathematical Formulation**:
```
w(K,T) = ν(K,T) / Σᵢⱼ ν(K_i,T_j)    (normalized vega weights)
```
where ν(K,T) = vega of option with strike K, maturity T

**Implementation Details**:
1. **Which vega to use?**
   - **Black-Scholes vega**: Fast, stable, doesn't depend on model parameters
   - **Model vega**: More consistent, but requires differentiation at each iteration
   - **Recommendation**: Use BS vega computed at market implied vol (one-time calculation)

2. **Vega computation**:
   - ν_BS(K,T) = S₀√T · φ(d₁) where φ = standard normal PDF
   - For SPX options: ν_BS peaks at ATM, decays for OTM/ITM
   - Typical range: 0.1 to 0.8 for standard strike range

3. **Normalization**:
   - Always normalize: Σᵢⱼ w(K_i,T_j) = 1
   - Ensures objective function scale doesn't change when adding/removing strikes
   - Critical for comparing RMSE across different days or underlyings

**Empirical Evidence**:
- **Test**: SPX options, 30 days, compare equal weights vs vega weights
- **Results**:
  - Equal weights: RMSE = 0.35 vol pts, parameter drift σ(κ) = 0.8
  - Vega weights: RMSE = 0.28 vol pts, parameter drift σ(κ) = 0.3
  - **Interpretation**: Vega weighting improves both fit quality and stability
- **Why?**: Vega weights naturally focus on liquid, tradable strikes where market prices are most reliable

**Alternative: Bid-Ask Spread Weighting**:
```
w(K,T) ∝ 1/spread(K,T)    (inverse spread weighting)
```
- **Logic**: Tight spreads indicate liquid options with reliable prices
- **Implementation**: w(K,T) = (1/spread) / Σ(1/spread)
- **Issue**: Can over-weight ATM even if you don't trade much ATM vega
- **Hybrid approach**: w(K,T) = ν(K,T) / spread(K,T) (vega per bid-ask dollar)
  - Balances hedging relevance (vega) with data quality (spreads)
  - Used by some equity vol desks for earnings periods

---

> **💡 Interview Spotlight — How do you design a robust calibration objective function?**
>
> **🎯 60-Second Answer**: A robust calibration objective balances **fit quality**, **parameter stability**, and **hedging relevance**. Start with vega-weighted least squares: J = Σ w_i·(σ^model - σ^market)²,
> where w_i = Vega_i / Σ Vega (prioritizes strikes you actually hedge).
> Add **regularization**: J_reg = J + λ·||θ - θ_prev||² (penalizes parameter drift; tune λ to balance responsiveness vs stability). Include **liquidity filters** (exclude stale/wide quotes) and consider **relative errors** for deep OTM strikes so the wings are not ignored. **Production gotcha**: Don’t just minimize RMSE—unstable parameters that jump daily break Greeks consistency and confuse traders.
>
> **📝 Whiteboard Derivation** (5 steps):
> 1. Start with unweighted least squares: J_0 = Σ_i (σ_i^model(K_i,T_i; θ) - σ_i^market)²
> 2. Add vega weights: J_vega = Σ_i Vega_i·(σ_i^model - σ_i^market)² (focus on hedged strikes)
> 3. Add regularization: J_reg = J_vega + λ·||θ - θ_yesterday||² (prevent parameter jumps)
> 4. Add penalty for constraint violations: J_total = J_reg + μ·Σ max(0, constraint_violation)²
> 5. Optimize: θ* = argmin_θ J_total subject to Feller (2κθ ≥ σ_v²), bounds (v_0, κ, θ, σ_v, ρ ∈ valid ranges)
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: What's a typical regularization weight λ?  
>   **A**: λ = 0.01-0.1 for daily calibration; higher (0.5-1.0) during low vol when parameters are more sensitive to noise
> - **Q**: Should you calibrate to prices or implied vols?  
>   **A**: Vols for interpretability and equal strike weighting; prices if you care about dollar P&L matching (rare)
> - **Q**: How do you handle earnings days (discrete jumps in data)?  
>   **A**: Temporarily disable regularization (set λ = 0) since true parameters shift; re-enable next day
>
> **✓ Sanity Checks** (Do This at the Board):
> - **Weight sum**: Σ w_i = 1.0 (normalized) so magnitude of J is interpretable across days
> - **RMSE by maturity**: Check RMSE(1M) vs RMSE(1Y) separately—should be < 0.3 vol pts for both
> - **Parameter stability**: Track σ(θ) over 30 days—if > 50% of mean, objective is too noisy
>
> **⚠️ Production Gotcha**: Vega weighting can backfire if your **book composition changes** but your objective weights stay fixed. If most of the live vega sits in a specific maturity/wing, a generic “ATM-heavy” weighting can yield a surface that looks fine on RMSE but produces wrong Greeks for the book. **Fix**: periodically refresh weights using the live risk system (e.g., book-vega weights), or run two calibrations in parallel (“market-weighted” for quoting new flow, and “book-weighted” for risk/Greeks) and reconcile differences under governance.

---

<a id="section-23-1-3-liquidity-and-market-microstructure-adjustments"></a>
### 23.1.3 Liquidity and Market Microstructure Adjustments

**Beyond Vega: Practical Data Considerations**

**Volume and Open Interest Filters**:
- **Problem**: Not all quoted options trade; some are stale or wide
- **Solution**: Filter by minimum volume/OI thresholds
  - SPX: Volume > 100, OI > 1000 (typical thresholds)
  - Single-name: Lower thresholds (Volume > 10, OI > 100)
- **Dynamic filtering**: Adjust thresholds based on overall market activity
  - High VIX days: More strikes are liquid, relax filters
  - Low VIX days: Fewer strikes trade, tighten filters
- **Example**: SPX on normal day → 45 liquid strikes; VIX spike day → 120 liquid strikes

**Time-of-Day Effects**:
- **Opening volatility** (9:30-10:00 AM ET):
  - Wide spreads, price discovery ongoing
  - **Recommendation**: Don't calibrate during first 30 minutes
- **Closing volatility** (3:30-4:00 PM ET):
  - Pin risk near expiration Friday
  - Spread widening as market makers reduce inventory
- **Optimal calibration windows**:
  - Morning: 10:30 AM - 12:00 PM (post-opening, pre-lunch)
  - Afternoon: 1:30 PM - 3:15 PM (post-lunch, pre-close)

**Strike Selection Strategies**:
- **Standard range**: 0.8S to 1.2S (±20% moneyness)
  - Covers 95% of normal return distribution
  - Captures skew shape without noisy wings
- **Extended range** (crisis mode): 0.5S to 1.5S
  - Used during market stress when OTM vol is elevated
  - Helps calibrate fat tails and extreme skew
- **Adaptive selection**:
  - Use implied volatility to define range: ATM ± 2σ√T
  - Automatically adjusts for vol regime
  - Example: VIX 15 → ±20% range; VIX 40 → ±35% range

**Maturity Selection**:
- **Avoid ultra-short** (< 1 week to expiration):
  - Gamma risk dominates, vega noise high
  - Microstructure effects distort prices
  - Exception: Week of earnings, expiration Friday (different treatment)
- **Avoid ultra-long** (> 2 years):
  - Sparse data, wide spreads
  - Dividend estimates less reliable
  - Forward curve assumptions matter more
- **Optimal range**: 1 week to 1 year (5-250 business days)
  - Sweet spot for equity vol: liquid, vega-rich, reliable
  - Typically 6-8 maturities available

**Cross-Sectional Consistency Checks**:
- **Put-call parity**: Check C - P = S - K·e^{-rT} (within bid-ask)
  - Violations indicate arbitrage or data errors
  - Filter out strikes where PCP violated by > 2× bid-ask spread
- **Calendar spread arbitrage**: Check C(T₁) ≤ C(T₂) for T₁ < T₂
  - Violations indicate stale quotes
  - Particularly important for time interpolation (Ch 22)

<a id="section-23-1-4-regularization-and-overfitting-prevention"></a>
### 23.1.4 Regularization and Overfitting Prevention

**The Overfitting Problem**:
- **Symptom**: Perfect in-sample fit (RMSE = 0.05 vol pts) but:
  - Parameters change wildly day-to-day (κ: 1.5 → 4.2 → 0.8)
  - Out-of-sample performance is poor
  - Greeks are unstable, hedging is unreliable
- **Cause**: Too many parameters, noisy data, unconstrained optimization
- **Solution**: Regularization + constraints + validation

**L2 (Ridge) Regularization**:
```
f_reg(Θ) = Σᵢⱼ w(K_i,T_j)·[C^mkt - C^mdl(Θ)]² + λ·||Θ - Θ_prior||²
```

- **Interpretation**: Penalize parameters far from prior/previous values
- **λ selection**: Typically 0.001 to 0.1
  - Too small: No effect on stability
  - Too large: Parameters frozen, poor fit
  - **Rule of thumb**: Choose λ so penalty term ≈ 10% of fit term
- **Prior choice**:
  - **Day 1**: Use "typical" values (v₀=0.04, κ=2, θ=0.04, σ=0.3, ρ=-0.7)
  - **Day 2+**: Use exponentially weighted moving average of past parameters
  - Θ_prior,t = 0.7·Θ_{t-1} + 0.3·Θ_{t-2}

**Entropy Regularization** (Alternative):
```
f_ent(Θ) = fit_term + λ·Σᵢ Θᵢ·log(Θᵢ/Θ_prior,i)
```
- **Interpretation**: Penalize relative parameter changes (KL divergence)
- **Advantage**: Scale-invariant (doesn't over-penalize small parameters)
- **Used by**: Some FX vol desks for SABR calibration

**Parameter Bounds (Hard Constraints)**:
- **Heston constraints**:
  - 0.001 ≤ v₀ ≤ 0.5 (initial variance: 3% to 70% vol)
  - 0.1 ≤ κ ≤ 10 (mean reversion: slow to fast)
  - 0.001 ≤ θ ≤ 0.5 (long-term variance: same as v₀)
  - 0.01 ≤ σ_v ≤ 2 (vol-of-vol: stable to explosive)
  - -0.99 ≤ ρ ≤ -0.3 (equity skew: strongly negative, but not -1)
- **Feller condition**: 2κθ ≥ σ_v² (prevents negative variance)
  - **Strict vs soft**: Strict enforcement can cause calibration failure
  - **Recommendation**: Use penalty method (discussed in 23.3.3)

**Cross-Validation for Model Selection**:
- **Procedure**:
  1. Randomly hold out 20% of strikes (stratified by maturity)
  2. Calibrate on remaining 80%
  3. Evaluate RMSE on held-out 20%
  4. Repeat 5 times (5-fold CV), average results
- **Use case**: Compare Heston vs Bates vs Heston with time-dependent parameters
- **Caution**: Time series structure means CV is imperfect
  - Option prices are correlated across strikes/maturities
  - Holding out random strikes isn't truly independent
  - **Better**: Hold out entire maturities (e.g., calibrate on 1M/3M/12M, test on 6M)

---

> **💡 Interview Spotlight — Why regularization in calibration and how to tune λ?**
>
> **🎯 60-Second Answer**: Regularization prevents parameter instability by penalizing large day-to-day changes: J_reg = J_fit + λ·||θ_today - θ_yesterday||². **Why needed**: Without regularization, small data noise (±0.1 vol pt) can cause parameter jumps (κ changes 2.0 → 3.5) even though fit improves by only 0.01 vol pts—unstable Greeks confuse traders. **Tuning λ**: Start with λ = 0.01-0.1. Too small (λ < 0.001) does nothing; too large (λ > 1.0) freezes parameters and degrades fit. **Rule of thumb**: Choose λ so regularization penalty ≈ 10% of fit term at optimum. **Regime adjustment**: Increase λ by 5-10× during low VIX (< 15) when noise dominates signal; decrease λ during earnings or events when real parameter shifts occur.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. Standard objective: J_fit = Σ_i w_i·(σ_i^model(θ) - σ_i^market)²
> 2. Add Tikhonov penalty: J_reg = J_fit + λ·Σ_j (θ_j - θ_j^prior)²
> 3. Tune λ via L-curve: Plot ||θ - θ_prior|| vs RMSE for λ ∈ [0.001, 1]; pick elbow point
> 4. Optimal λ: Regularization term ≈ 0.1·J_fit (10% contribution), balances stability and fit
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: What if you don't have yesterday's parameters (day 1)?  
>   **A**: Use "typical" parameters as prior: v₀=0.04, κ=2.0, θ=0.04, σ_v=0.3, ρ=-0.70 for equity
> - **Q**: Should you regularize all parameters equally?  
>   **A**: No—use weighted: λ_j = λ·(1/σ_j^historical) to normalize by parameter variance (ρ more stable than κ)
> - **Q**: How do you handle earnings days (true parameter shift)?  
>   **A**: Temporarily set λ = 0 (no regularization) for 1-2 days around event, then re-enable
>
> **✓ Sanity Checks** (Do This at the Board):
> - **Stability**: Track σ(θ)/mean(θ) over 30 days—should be < 30% for each parameter
> - **L-curve**: Plot should show clear elbow; if monotonic, either no noise (λ irrelevant) or too noisy (need more data)
> - **Fit degradation**: RMSE with regularization should be < 1.1× RMSE without (< 10% worse fit)
>
> **⚠️ Production Gotcha**: Regularization can mask real regime changes if λ is tuned for calm markets. In fast-moving regimes, parameters (especially correlation ρ and vol-of-vol σ_v) can genuinely shift; an overly “sticky” objective makes them lag, and your vanna/vomma can be materially wrong. **Fix**: make λ regime-aware (reduce it during large volatility moves), consider running a “stable” and a “reactive” calibration in parallel, and treat large divergence between them as a monitoring signal that requires investigation/governance.

---

<a id="section-23-1-5-anchors-discounting-and-forward-moneyness"></a>
### 23.1.5 Anchors, Discounting, and Forward-Moneyness

**Why Anchors Matter**:
Prevent drift in ATM level and term structure by tying calibration to independent anchors
- **Forward moneyness**: Work in k = log(K/F(T)) with discounting e^{-rT} to stabilize numerics
- **ATM/Variance anchor**: Match ATM vol level per maturity and/or match term variance to VIX/variance swap where available

**Implementation**:
- Use forwards F(T) from dividend/rate curves (or proxy forwards) and calibrate in forward measure
- Add soft penalties:
  - ATM anchor: λ_ATM · (σ_ATM^mdl(T) − σ_ATM^mkt(T))²
  - VIX/var anchor: λ_var · (Var_model(0,30d) − Var_target)²
- Recommended λ sizing: choose so anchor terms contribute ~5–10% of total objective at optimum

**Effects**:
- Stabilizes v₀ and θ across days; improves comparability of RMSE; reduces sensitivity to sparse wings

<a id="section-23-1-6-error-scaling-floors-and-winsorization"></a>
### 23.1.6 Error Scaling, Floors, and Winsorization

**Purpose**: Reduce undue influence of tiny-dollar options and data glitches while preserving hedging relevance.

**Tactics**:
- **Error floors**: Evaluate errors on max(C^mkt, ε_price) with ε_price = \$0.05–\$0.10
- **Vol floors**: For vol-space diagnostics, floor σ_IV at ε_vol = 1–2 vol pts to avoid division blow-ups
- **Winsorization**: Cap residuals at 3–5 vol pts inside the loss (pairs well with Huber)
- **Hybrid weighting default (production)**:
  - w(K,T) ∝ ν_BS(K,T; σ_mkt) / max(spread(K,T), ε_spread) with ε_spread = \$0.05
- Document chosen ε and keep them constant in monitoring to preserve comparability

**Financial Examples**: 
- **SPX vega-weighted calibration**: 11 strikes × 6 maturities, vega weights range 0.005 to 0.085
- **Equal vs vega weights**: RMSE 0.35 → 0.28 vol pts, stability σ(κ) = 0.8 → 0.3
- **Liquidity filtering**: SPX during VIX spike, 120 liquid strikes vs 45 on normal day
- **Regularization**: λ = 0.01 reduces parameter drift by 40%, RMSE increases by 0.02 vol pts
- **Cross-validation**: Heston RMSE_CV = 0.32 vs Bates RMSE_CV = 0.28 (20% improvement)

**Production Example - SPX 1M Options (March 15, 2025)**:

**Market Setup**:
- **Data**: 11 strikes (0.85S to 1.15S), 6 maturities (1M, 2M, 3M, 6M, 9M, 12M), mid quotes
- **Market conditions**: SPX = 5,150, VIX = 18.5 (normal regime), ATM IV = 21.8%
- **Liquidity filters**: Volume > 100, OI > 1,000 (45 liquid strikes pass)
- **Time window**: 11:30 AM ET (post-opening, optimal calibration window)

**Weighting Schemes Comparison**:
| Method | Weights (1M ATM → OTM) | RMSE | σ(κ) | Calib Time |
|--------|------------------------|------|------|------------|
| Equal | [0.015 uniform] | 0.35 vol pts | 0.85 | 3.2s |
| Vega | [0.005, 0.012, ..., 0.085, ..., 0.008] | 0.28 vol pts | 0.32 | 2.8s |
| Spread-adj | [0.003, 0.008, ..., 0.095, ..., 0.006] | 0.27 vol pts | 0.38 | 2.9s |

**Key Results**:
- **Vega weighting**: 20% RMSE improvement (0.35 → 0.28 vol pts)
- **Stability gain**: 62% reduction in parameter drift (σ(κ): 0.85 → 0.32)
- **Speed**: 12.5% faster (3.2s → 2.8s) due to better convergence
- **Production choice**: Vega weighting (best balance of fit, stability, speed)
- **30-day tracking**: σ(κ) = 0.32, σ(ρ) = 0.042, zero calibration failures

---

### 🎯 Interview Checkpoint — Section 23.1: Calibration Objectives and Weighting

**Quick Questions** (2-3 minutes each):
1. **Recall**: What are the three weighting schemes: equal, vega, inverse-bid-ask?
2. **Concept**: Why is vega weighting preferred for calibration?
3. **Application**: How do you balance fit quality vs parameter stability?

**Whiteboard Challenge** (5-7 minutes):
- Set up a vega-weighted least-squares objective for Heston calibration to N options.
- Hint: Minimize Σ w_i(C_i^model - C_i^market)² where w_i ∝ vega_i.

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

<a id="section-232-svi-pre-fit-and-parameter-translation-"></a>
<a id="section-232-svi-pre-fit-and-parameter-translation"></a>
<a id="section-23-2-svi-pre-fit-and-parameter-translation"></a>
<a id="section-23-2-surface-calibration"></a>
## 23.2 SVI Pre-Fit and Parameter Translation

**Purpose**: Use SVI as a robust starting point for Heston calibration. This multi-stage approach dramatically improves convergence reliability and parameter stability.

**Key Insight**: The SVI→Heston workflow embodies a fundamental principle: **start simple, then refine**. SVI captures the smile shape quickly and robustly; Heston adds dynamic consistency and Greeks quality.

<a id="section-23-2-1-why-svi-pre-fit-the-case-for-two-stage-calibration"></a>
### 23.2.1 Why SVI Pre-Fit? The Case for Two-Stage Calibration

**The Cold-Start Problem with Heston**:
- **Challenge**: Heston calibration is a 5D nonlinear optimization problem with expensive pricing calls.
- **Sensitivity to initial guess**:
  - poor starting points can converge to the wrong local minimum or push parameters to bounds,
  - even if the objective improves, the resulting parameters/Greeks can be unstable across days.

**SVI Advantages as Stage 1**:
1. **Speed**: evaluating SVI is cheap, and slice fits parallelize across maturities.

2. **Robustness**: SVI parameterization is naturally well-behaved
   - no model-specific feasibility constraints like Feller,
   - no characteristic-function log-branch complications,
   - tends to deliver a reasonable smile even from imperfect starts.

3. **Interpretability**: SVI parameters have clear geometric meaning
   - a = ATM variance level
   - b = smile curvature (wing steepness)
   - ρ = skew direction
   - m = ATM location (moneyness shift)
   - σ = smile smoothness
   - **Use case**: Quick diagnostics (Is today's smile unusually steep? Check b parameter)

**The Two-Stage Workflow**:
```
Stage 1 (SVI):    Market quotes → per-maturity smile fits
                  ↓
Stage 2 (Heston): SVI-based initializer → Heston refinement → diagnostics
```

**How to validate the value of the pre-fit**:
- compare cold-start, warm-start, and SVI-initialized runs on your own data;
- track (i) convergence/failure rate, (ii) time-to-accept, (iii) parameter drift day-over-day, and (iv) stability of Greeks.

**When to Skip SVI Pre-Fit**:
- **Intraday updates with warm start**: If you calibrated recently and have a trustworthy warm start (last-good parameters + regime checks), you may skip SVI.
- **Model validation**: When explicitly testing “Heston alone” convergence and identification, you may skip SVI.
- Even then, keep SVI as a fallback and as a diagnostic surface.

**Decision Tree for SVI Pre-Fit**:
```
┌─ Cold start / weak warm start? ──YES──> Use SVI→Heston
│
├─ Recently calibrated + stable regime? ──YES──> Use warm start (skip SVI)
│
├─ Regime break detected? ──YES──> Use SVI→Heston (reset)
│
└─ Model validation mode? ──YES──> Test Heston alone (skip SVI for testing)
```

---

> **💡 Interview Spotlight — Explain the SVI→Heston two-stage calibration workflow**
>
> **🎯 60-Second Answer**: Two-stage calibration uses **SVI (fast, robust)** to generate starting points for **Heston (slower, parameter-rich)**. **Stage 1**: Fit SVI to each maturity slice (5 parameters per slice; analytic formula). **Stage 2**: Translate the SVI fit into a reasonable Heston initial guess $(v₀, κ, θ, σ_v, ρ)$ using heuristics (moment matching / regression), then refine via Heston optimization. **Why it works**: a good initializer reduces local-minimum/pathology risk and improves stability. **Trade-off**: translation formulas are heuristics, so you must sanity-check the mapped parameters and validate the final Heston fit against the pre-fit surface (especially near ATM).
>
> **📝 Whiteboard Derivation** (5 steps):
> 1. **Stage 1 - SVI fit**: For each maturity T, fit w(k; θ_SVI) to market strikes, get {a, b, ρ, m, σ} per slice
> 2. **Translation**: Map SVI → Heston using rules: v₀ ≈ a + bσ√(1−ρ²) (smile-floor variance), ρ_H ≈ ρ_SVI, σ_v ≈ 2b√((1−ρ²)/T_typical), κ ≈ 2/T_typical (or calibrated from term structure), θ ≈ a (slice-average)
> 3. **Stage 2 - Heston refinement**: Use translated params as x₀, run L-BFGS-B with Heston CF pricing
> 4. **Convergence check**: objective improves, parameters remain feasible, and Greeks behave sensibly → accept
> 5. **Fallback**: if Heston fails diagnostics, fall back to the SVI surface (and log the failure for review)
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Can you skip SVI and use yesterday's Heston params as starting point?  
>   **A**: Sometimes — if you have a trustworthy warm start and stability diagnostics look healthy. Keep SVI as a fallback.
> - **Q**: What if SVI and Heston fits disagree significantly (RMSE difference > 0.2)?  
>   **A**: Investigate: it can mean Heston is unstable/overfitting, or the model family is missing a feature (e.g., jumps); consider a Bates upgrade if governance criteria are met.
> - **Q**: How do you translate SVI term structure to Heston's single κ, θ?  
>   **A**: Fit κ, θ to minimize Σ_T (w_Heston(0,T) - w_SVI(0,T))², matching ATM variance across maturities
>
> **✓ Sanity Checks** (Do This at the Board):
> - **Workflow**: can you clearly explain what Stage 1 produces and what Stage 2 consumes?
> - **Consistency**: do the mapped parameters look plausible (bounds/priors), and does the final Heston fit roughly match SVI near ATM?
>
> **⚠️ Production Gotcha**: SVI→Heston translation formulas are heuristics, not exact. In stress regimes, SVI wing parameters can change abruptly; naive mappings can produce implausible Heston starting points (very high σ_v, very low κ), leading to optimizer instability and poor Greeks. **Fix**: (1) sanity-check translated parameters (bounds + historical priors), (2) cap obviously extreme mapped values, (3) validate the final Heston fit against the pre-fit surface (ATM and near-ATM), and (4) fall back to SVI (or a hybrid “SVI wings + Heston ATM” surface) when Heston fails diagnostics.

---

<a id="section-23-2-2-svi-parameterization-and-robust-fitting"></a>
<a id="section-23-2-fitting-smile"></a>
### 23.2.2 SVI Parameterization and Robust Fitting

**Raw SVI Formula** (Gatheral 2004):
```
w(k) = a + b(ρ(k-m) + √((k-m)² + σ²))
```

where:
- w(k) = annualized implied variance σ²_impl(k) at log-moneyness k = log(K/F) (each slice is fit at a fixed maturity T; this is a per-slice parameterization, so IV is recovered as σ_impl = √w directly). Note: standard SVI literature (Gatheral) uses *total* variance w = σ²·T; here we adopt the per-slice annualized form so the same SVI tuple maps directly to IV without a separate T scaling. The concept map summarizes this as "w ≈ σ²(k) per slice"
- a ∈ ℝ: vertical level / lower asymptote of the smile (typically 0.01 to 0.5 for equities, expressed in annualized variance units)
- b ≥ 0: wing slope (0.05 to 0.5 for equities)
- ρ ∈ [-1, 1]: asymmetry/skew (-0.9 to -0.3 for equities)
- m ∈ ℝ: smile-shift (typically -0.05 to 0.05)
- σ > 0: smoothness (0.05 to 0.5)

**Geometric Interpretation**:
- **At k = m**: w(m) = a + bσ (smile valley near m)
- **Minimum**: w_min = a + bσ√(1-ρ²), attained at k\* = m − ρσ/√(1-ρ²)
- **Left wing** (k → -∞): w(k) ≈ a + b(1-ρ)(m-k) (linear slope b(1-ρ))
- **Right wing** (k → +∞): w(k) ≈ a + b(1+ρ)(k-m) (linear slope b(1+ρ))
- **Asymmetry**: Left slope / Right slope = (1-ρ)/(1+ρ)
  - ρ = -0.7 (equity skew): left wing ≈ 5.7× steeper than right wing (1.7/0.3)
  - ρ = 0 (symmetric): wings have equal slope

**Why Raw SVI Instead of Natural/JW?**
- **Natural SVI**: Reparameterizes to enforce no-arbitrage automatically
  - Advantage: Arbitrage-free by construction
  - Disadvantage: Less intuitive, harder to set bounds
  - **When to use**: Long-dated maturities (> 1Y) where calendar arbitrage is common
- **JW SVI**: Designed for entire surface fitting
  - Advantage: Time consistency built-in
  - Disadvantage: More parameters, slower optimization
  - **When to use**: Fitting all maturities jointly (not slice-by-slice)
- **Raw SVI**: Direct parameterization, fast, intuitive
  - **When to use**: Slice-by-slice fitting for Heston pre-calibration (our use case)

**Robust Fitting Strategy**:

1. **Multi-Start Optimization**:
   - **Why**: SVI loss landscape has local minima (especially for high skew)
   - **Procedure**: 
     - Generate 100 random starting points (Latin hypercube sampling)
     - Run L-BFGS-B from each starting point (5-10 iterations each)
     - Select best result (lowest objective function value)
  - **Cost**: ≈ 100 × 10 evals × 50 μs ≈ 50 ms per slice; 6 slices ≈ 0.3s (matches 0.4–0.5s example)

2. **Parameter Bounds**:
   ```
   0.001 ≤ a ≤ 0.5      (3% to 70% volatility)
   0.01 ≤ b ≤ 0.5       (moderate to steep wings)
   -0.99 ≤ ρ ≤ 0.99     (strong skew, but not singular)
   -0.2 ≤ m ≤ 0.2       (ATM shift within ±20%)
   0.01 ≤ σ ≤ 0.5       (smooth to moderately kinked)
   ```
   - **Rationale**: Prevents unphysical parameters while allowing wide search

3. **Robust Loss Function (Huber Loss)**:
   ```
   L_Huber(residual) = { ½ residual²         if |residual| ≤ δ
                        { δ(|residual| - ½δ)  if |residual| > δ
   ```
   where δ = 0.5 vol pts (tuned for options)
   - **Why**: Outliers (stale quotes, data errors) don't dominate fit
   - **Effect**: Large residuals contribute linearly, not quadratically
   - **Example**: SPX with 1 stale quote at 5 vol pts error
     - L2 loss: Optimizer distorts entire fit to reduce this one error
     - Huber loss: Optimizer fits other 10 strikes well, accepts 1 outlier

4. **Slice-by-Slice vs Joint Fitting**:
   - **Slice-by-slice** (recommended for Heston pre-fit):
     - Fit each maturity independently: 6 separate optimizations
     - Advantage: Faster, more robust (one bad maturity doesn't affect others)
     - Disadvantage: No calendar arbitrage enforcement
   - **Joint fitting** (for production surface, Ch 22):
     - Fit all maturities simultaneously with time regularization
     - Advantage: Calendar arbitrage-free by construction
     - Disadvantage: Slower, more complex

**SVI Fit Example - SPX 1M Options**:
- **Data**: 11 strikes from 0.85S to 1.15S, mid quotes
- **Result**: a = 0.042, b = 0.18, ρ = -0.65, m = 0.01, σ = 0.12
- **Interpretation**:
  - Minimum implied vol (at k\* = m − ρσ/√(1−ρ²)): √(a + bσ√(1-ρ²)) = √(0.042 + 0.18·0.12·0.76) = √0.0584 ≈ 24.2%
  - At-k=m vol: √(a + bσ) = √(0.042 + 0.0216) = √0.0636 ≈ 25.2%
  - Left wing slope: b(1-ρ) = 0.18·(1-(-0.65)) = 0.297 (steep downward skew)
  - Right wing slope: b(1+ρ) = 0.18·(1+(-0.65)) = 0.063 (mild upward slope)
  - Asymmetry ratio: 0.297/0.063 ≈ 4.7:1 (typical equity smile; matches (1-ρ)/(1+ρ) = 1.65/0.35)
- **Fit quality**: RMSE = 0.15 vol pts (excellent for SVI)
- **Time**: 0.45s (100 multi-starts, 6 maturities)

<a id="section-23-2-3-svi-heston-parameter-translation-methods"></a>
### 23.2.3 SVI → Heston Parameter Translation Methods

**The Translation Challenge**:
- **Problem**: SVI parameters (a, b, ρ, m, σ) have no direct mapping to Heston (v₀, κ, θ, σ_v, ρ_H)
- **Goal**: Find Heston parameters that produce similar smile shape
- **Non-uniqueness**: Multiple Heston parameterizations can match same SVI smile
  - Example: Fast mean reversion (κ=5) + low vol-of-vol (σ_v=0.2) ≈ Slow MR (κ=1) + high vov (σ_v=0.6)
- **Strategy**: Use heuristics + fast refinement

**Method 1: Analytic Moment Matching** (Fastest, ~90% accurate):

**Key insight**: Match smile-floor level and first-order smile properties

```
v₀ ≈ a + bσ√(1-ρ²)                    (smile-floor variance ≈ initial variance)
θ ≈ a                                  (long-term variance ~ smile-floor / ATM-level)
κ ≈ 2 / T_typical                      (mean reversion ~ typical maturity)
σ_v ≈ 2b√((1-ρ²)/T_typical)          (vol-of-vol from wing steepness)
ρ_H ≈ ρ                                (correlation ~ skew direction)
```

where T_typical = weighted average maturity (e.g., 0.25 for 3M focus). Note: a + bσ√(1-ρ²) is the SVI minimum variance over k; for slices where the smile floor sits near k = 0 (typical for forward-moneyness fits), it is a reasonable proxy for the variance "at the money".

**Derivation rationale**:
- **v₀, θ**: Heston initial-variance level ≈ √((v₀+θ)/2) ≈ √a (for moderate κ); using the SVI floor a as a proxy for θ keeps long-run vol comparable to the smile floor
- **κ**: Decorrelation time ~ 1/κ should match typical maturity
- **σ_v**: Heston ATM skew ≈ ρ_H σ_v / (2√v₀); matching the SVI skew slope gives σ_v as a function of b, ρ, T
- **ρ_H**: Both capture spot-vol correlation

**Example - SPX 1M SVI → Heston**:
- **SVI input**: a=0.042, b=0.18, ρ=-0.65, m=0.01, σ=0.12, T=0.083
- **Moment matching output**:
  - v₀ ≈ 0.042 + 0.18·0.12·√(1-(-0.65)²) = 0.042 + 0.18·0.12·0.76 ≈ 0.058 (≈ 24% vol)
  - θ ≈ 0.042 (≈ 20.5% long-term vol)
  - With T_typical = 0.25: κ ≈ 2/0.25 = 8 (fast MR, half-life ln(2)/8 ≈ 0.087 yr ≈ 32 calendar days)
  - With T_typical = 0.25: σ_v ≈ 2·0.18·√((1-(-0.65)²)/0.25) = 2·0.18·√0.5775/√0.25 ≈ 2·0.18·1.520 ≈ 0.55
  - ρ_H = -0.65 (strong negative correlation)
- **Quality check**: Generate Heston smile, compare to SVI
  - RMSE = 0.18 vol pts (acceptable starting point)
  - **Next step**: Refine with optimization

**Method 2: Smile Matching Optimization** (More accurate, 2× slower):

**Procedure**:
1. Start with moment-matched parameters from Method 1
2. Define mini-optimization problem:
   ```
   min_{v₀,κ,θ,σ_v,ρ_H} Σᵢ [σ_SVI(k_i) - σ_Heston(k_i; θ)]²
   ```
   where k_i = log-moneyness grid (e.g., -0.2 to +0.2 in 0.05 steps)
3. Run 20 L-BFGS-B iterations (not full convergence, just refinement)
4. Use result as Heston starting point

**Advantage**: Matches smile shape better (RMSE ~ 0.08 vol pts)
**Disadvantage**: Requires Heston CF evaluation (adds ~0.3s per maturity)
**When to use**: If moment matching fails (RMSE > 0.3 vol pts after full Heston calibration)

**Method 3: Hybrid Approach** (Recommended for production):

**Procedure**:
1. **Day 1** (cold start): Use Method 1 (moment matching) → full Heston calibration
2. **Day 2+** (warm start): 
   - If |SVI_today - SVI_yesterday| is small (RMSE < 0.1 vol pts):
     - Use previous day's Heston parameters directly
   - Else:
     - Use Method 1 with 0.7·θ_yesterday + 0.3·θ_moment as starting point

**Regime Detection**:
- **Stable regime** (VIX change < 2 pts, smile shape similar):
  - 100% warm start (previous day's parameters)
  - **Benefit**: Maximally smooth parameters, fastest calibration
- **Moderate shift** (2 ≤ ΔVIX < 5 pts):
  - Weighted average: 0.7·previous + 0.3·moment_matched
  - **Benefit**: Smooth transition, accommodates regime change
- **Regime break** (ΔVIX ≥ 5 pts, crisis event):
  - Pure moment matching from SVI (ignore previous parameters)
  - **Rationale**: Previous parameters may be in wrong basin of attraction

**Practical Example - 30 Days of SPX**:
- **Days 1-15** (VIX 15-18, stable): Warm start, parameters drift smoothly
  - σ(κ) = 0.15 (very stable)
  - Calibration time = 1.8s average
- **Day 16** (VIX spike to 28, crisis): SVI moment matching reset
  - κ jumps from 2.1 → 4.5 (faster mean reversion in crisis)
  - σ_v jumps from 0.3 → 0.6 (higher vol-of-vol)
  - **Correct behavior**: Parameters should shift to match new regime
- **Days 17-30** (VIX 25-30, elevated): Warm start within crisis regime
  - σ(κ) = 0.3 (moderate stability within regime)
  - Calibration time = 2.2s average

**Translation Quality Metrics**:
- **Good translation**: RMSE(σ_SVI, σ_Heston after full calib) < 0.15 vol pts
- **Acceptable translation**: RMSE < 0.25 vol pts
- **Poor translation**: RMSE > 0.25 vol pts → investigate
  - Possible causes: Model misspecification (need jumps?), data quality issues

<a id="section-23-2-4-practical-translation-recipes-and-pseudocode"></a>
### 23.2.4 Practical Translation Recipes and Pseudocode

**Cold vs Warm Starts**:
- **Day 1 (cold)**: Slice-by-slice SVI → per-slice moment match → aggregate to a single Heston θ_init by
  - v₀: vega-weighted average of slice v₀
  - θ: vega/time-weighted average of a
  - κ, σ_v, ρ: median across slices (robust to outliers)
- **Day 2+ (warm)**: Regime-adaptive blend of θ_{t-1} with SVI-derived θ_moment (see 23.2.3)

**Time Consistency Across Maturities**:
- Initialize a single Heston parameter set for all maturities to avoid contradictory per-slice inits
- Use forward moneyness k = log(K/F(T)) in both SVI and Heston steps to align frames

**Pseudocode**:
```python
def init_heston_from_svi(svi_slices, prev_theta=None, vix_anchor=None):
    # 1) Per-slice moment match
    per_slice = [moment_match(slice_params, T_slice) for slice_params, T_slice in svi_slices]

    # 2) Aggregate to single init
    vega_w = normalize([slice.vega_sum for slice in svi_slices])
    v0_init = sum(w * p.v0 for w, p in zip(vega_w, per_slice))
    theta_init = sum(w * p.theta for w, p in zip(vega_w, per_slice))
    kappa_init = median(p.kappa for p in per_slice)
    sigv_init = median(p.sigv for p in per_slice)
    rho_init = median(p.rho for p in per_slice)

    theta_init = apply_vix_anchor(theta_init, vix_anchor) if vix_anchor else theta_init

    theta0 = (v0_init, kappa_init, theta_init, sigv_init, rho_init)
    return regime_adaptive_blend(theta0, prev_theta)
```

**Edge Cases and Failure Modes**:
- **Short-tenor ill-conditioning**: If 1W slice has < 5 strikes or |ρ_SVI| > 0.9, drop from aggregation
  - **Symptom**: Translation RMSE > 0.5 vol pts for that maturity
  - **Action**: Use longer-dated slices only (3M+)
  
- **Dividend uncertainty**: For ex-dividend dates within calibration window
  - **Symptom**: Forward estimates vary >1% across sources
  - **Action**: Use proxy forwards from futures, calibrate in forward measure explicitly
  
- **Sparse wings**: If only 3-5 strikes available (illiquid single-name)
  - **Symptom**: SVI fit has high parameter uncertainty (wide confidence bands)
  - **Action**: Use tighter parameter bounds, increase regularization λ

**Validation**:
- Require translation RMSE < 0.25 vol pts on a standardized moneyness grid before launching full calibration

**Financial Examples**:
- **SPX 1M SVI fit**: a=0.042, b=0.18, ρ=-0.65, RMSE=0.15 vol pts, time=0.45s
- **Moment matching**: v₀=0.058, κ=8, θ=0.042, σ_v=0.55, ρ_H=-0.65
- **Translation quality**: 85% of calibrations achieve RMSE < 0.15 vol pts after Heston refinement
- **Regime detection**: VIX spike day → reset to moment matching, κ: 2.1 → 4.5

**Production Example - SVI→Heston Translation (March 15, 2025)**:

**SVI Pre-Fit Stage**:
- **Input**: SPX 1M options, 11 strikes, S₀ = 5,150, VIX = 18.5
- **SVI parameters**: a=0.038, b=0.18, ρ=-0.68, m=0.02, σ=0.15
- **SVI fit quality**: RMSE = 0.14 vol pts, time = 0.42s (100 multi-starts)
- **Fit interpretation**: minimum-IV per slice = √(0.038 + 0.18·0.15·√(1-(-0.68)²)) = √0.0578 ≈ 24.0%, left wing slope = 0.18·(1-(-0.68)) ≈ 0.302 (steep), asymmetry ratio (1-ρ)/(1+ρ) = 1.68/0.32 ≈ 5.25:1

**Moment Matching Translation**:
- **Method 1 output**: v₀≈0.058, κ=6.8, θ=0.038, σ_v≈0.49, ρ_H=-0.68
- **Derivation**: v₀ = a + bσ√(1-ρ²) = 0.038 + 0.18·0.15·√(1-(-0.68)²) ≈ 0.038 + 0.18·0.15·0.733 ≈ 0.058
- **Vol-of-vol**: σ_v ≈ 2b√((1-ρ²)/T_typical) with T_typical ≈ 0.294 (matches κ ≈ 2/T_typical = 6.8) gives 2·0.18·√(0.5376/0.294) ≈ 0.49
- **Translation check**: Generated Heston smile vs SVI, RMSE = 0.12 vol pts (excellent)
- **Time cost**: 0.05s (negligible, pure analytic formulas)

**Full Heston Calibration**:
- **Initialization**: Moment-matched parameters (above)
- **Optimizer**: L-BFGS-B, log-parameterization, Feller penalty λ=10
- **Convergence**: 42 iterations, gradient norm = 2.3e-7, 2.3s total time (matches the trajectory table in §23.3.8)
- **Final parameters**: v₀=0.044, κ=2.3, θ=0.041, σ_v=0.31, ρ=-0.69
- **Final RMSE**: 0.26 vol pts, Feller (2κθ − σ_v²) = 2·2.3·0.041 − 0.31² ≈ 0.093 > 0 ✓

**Parameter Evolution** (SVI → Moment Match → Final):
- v₀: 0.058 → 0.044 (~24% adjustment, converged to lower initial vol)
- κ: 6.8 → 2.3 (~66% adjustment, much slower mean reversion)
- σ_v: 0.49 → 0.31 (~37% adjustment, lower vol-of-vol)

**Success Metrics** (250-day backtest):
- **Success rate**: 96% (240/250 days converged successfully)
- **Average translation RMSE**: 0.13 vol pts (95% < 0.20 vol pts threshold)
- **Calibration failures**: 10 days (4 due to data quality, 6 due to regime breaks)

---

### 🎯 Interview Checkpoint — Section 23.2: SVI Pre-Fit and Parameter Translation

**Quick Questions** (2-3 minutes each):
1. **Recall**: Why use SVI→Heston two-stage calibration instead of direct Heston fit?
2. **Concept**: What mappings exist between SVI and Heston parameters?
3. **Application**: When does SVI pre-fit fail (i.e., when should you skip it)?

**Whiteboard Challenge** (5-7 minutes):
- Outline a two-stage calibration workflow: SVI fit → parameter translation → Heston refinement.
- Hint: Stage 1: fit SVI to options, extract (ATM vol, skew, smile); Stage 2: map to Heston initial guess, optimize.

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

<a id="section-233-heston-calibration-tactics-and-impleme"></a>
<a id="section-23-3-heston-calibration-tactics-and-implementation"></a>
<a id="section-23-3-heston-calibration"></a>
<a id="section-23-3-heston-calibration-playbook"></a>
## 23.3 Heston Calibration Tactics and Implementation

**Purpose**: Master the practical details of robust Heston calibration with production considerations. This section covers what textbooks often omit: the numerical tricks, failure modes, and engineering decisions that make calibration work reliably.

**Key Insight**: Heston calibration is 20% theory, 80% engineering. The characteristic function is mathematically elegant, but production systems require: branch-cut handling, constraint management, gradient computation choices, and failure recovery.

<a id="section-23-3-1-heston-model-parameterization-choices"></a>
### 23.3.1 Heston Model Parameterization Choices

**Standard vs Log Parameterization**:

**Standard Parameterization** (θ = (v₀, κ, θ, σ_v, ρ)):
- **Advantages**: Intuitive, direct interpretation
  - v₀ = initial variance (can plot as √v₀ = 20% vol)
  - κ = mean reversion speed (1/κ = characteristic time scale; half-life = ln 2 / κ)
- **Disadvantages**: Optimizer struggles with scale differences
  - v₀ ~ 0.04 (small), κ ~ 2 (medium), σ_v ~ 0.3 (medium)
  - L-BFGS-B with default settings often fails to converge
  - Hard bounds (v₀ > 0, κ > 0) create numerical issues near boundaries

**Log Parameterization** (θ̃ = (log v₀, log κ, log θ, log σ_v, atanh ρ)):
- **Advantages**: All parameters on similar scale, no hard bounds
  - log v₀ ~ -3.2, log κ ~ 0.7, log σ_v ~ -1.2 (all O(1))
  - atanh ρ maps [-1, 1] → [-∞, +∞] (easier for optimizers)
  - Box constraints in log-space are more natural
- **Disadvantages**: Extra jacobian terms (negligible computational cost)
- **Transformation formulas**:
  ```
  θ̃_1 = log v₀      →  v₀ = exp(θ̃_1)
  θ̃_5 = atanh ρ     →  ρ = tanh(θ̃_5) = (e^{2θ̃_5} - 1)/(e^{2θ̃_5} + 1)
  ```

**Empirical Comparison - 250 Days SPX**:
| Parameterization | Convergence Rate | Avg Iterations | Parameter Stability σ(κ) |
|------------------|------------------|----------------|--------------------------|
| Standard | 82% | 85 | 0.45 |
| **Log** | **95%** | **42** | **0.28** |

**Recommendation**: Always use log-parameterization internally, convert to standard for reporting

**Alternative: Variance Ratio Parameterization**:
- Replace (v₀, θ) with (θ, ω) where ω = v₀/θ (initial/long-term variance ratio)
- **Advantage**: Separates level (θ) from dynamics (ω)
- **When to use**: Multi-maturity calibration where you expect time-varying θ
- **Not commonly used** in practice (log is simpler, works well enough)

**The Feller Condition Trade-off**:
- **Mathematical requirement**: 2κθ ≥ σ_v² (ensures variance process stays positive)
- **Strict enforcement**: Can cause calibration failure (~15% of the time)
  - Market smiles sometimes imply parameters that violate Feller
  - Example: Crisis periods often have σ_v² > 2κθ (high vol-of-vol, slow MR)
- **Three approaches**:
  1. **Hard constraint**: Add inequality to optimization (causes failures)
  2. **Soft constraint (penalty)**: Add penalty λ·max(0, σ_v² - 2κθ)² (recommended)
  3. **Ignore**: Let calibration violate Feller, but monitor closely
- **Production decision**: Use penalty with λ = 10
  - Encourages Feller satisfaction without forcing it
  - **Empirical**: 95% of calibrations satisfy Feller with penalty, vs 85% without

<a id="section-23-3-2-optimization-algorithms-and-gradient-computation"></a>
### 23.3.2 Optimization Algorithms and Gradient Computation

**Algorithm Choices for Non-Linear Least Squares**:

**1. Levenberg-Marquardt (LM)**:
- **How it works**: Interpolates between Gauss-Newton (fast near minimum) and gradient descent (stable far from minimum)
- **Advantages**:
  - Excellent convergence for least-squares problems
  - Handles ill-conditioned Hessians well
  - Built-in trust-region for stability
- **Disadvantages**:
  - Requires Jacobian (5 × N_obs gradients per iteration)
  - Can be slow if gradient computation is expensive
- **When to use**: If you have fast analytic gradients (see below)
- **Typical performance**: 30-50 iterations, 2.5s total time

**2. L-BFGS-B (Limited-memory BFGS with Box constraints)**:
- **How it works**: Quasi-Newton method, approximates Hessian with limited memory
- **Advantages**:
  - Memory-efficient (stores only 5-10 recent gradient pairs)
  - Handles box constraints natively
  - Works well with numerical gradients (if needed)
- **Disadvantages**:
  - Can be sensitive to scaling (use log-parameterization!)
  - Convergence can be slow for highly non-linear problems
- **When to use**: Default choice for production (robust, well-tested)
- **Typical performance**: 40-60 iterations, 2.8s total time

**3. Differential Evolution (DE) + Local Refinement**:
- **How it works**: Global search (population-based) + local polish
- **Advantages**:
  - Robust to poor starting values
  - Can escape local minima
  - Parallelizes well (evaluate population in parallel)
- **Disadvantages**:
  - Slow: 100-200 function evaluations typical
  - Many tuning parameters (population size, mutation rate)
- **When to use**: Cold start with no SVI pre-fit (rare), or research/validation
- **Typical performance**: 150 iterations, 8.5s total time

**Recommended Hybrid Strategy**:
```
1. SVI pre-fit → moment matching (0.5s, provides θ_init)
2. L-BFGS-B from θ_init for 50 iterations (2.5s)
3. If RMSE > 0.5 vol pts (failure): Retry with DE + LM (10s, rare)
```
- **Success rate**: 95% with step 2 alone, 99% with fallback to step 3

**Gradient Computation Trade-offs**:

**Analytic Gradients** (via Algorithmic Differentiation):
- **Pros**: 
  - 2-3× faster than finite differences
  - No numerical error from step-size choice
- **Cons**: 
  - Implementation complexity (need to differentiate CF formula)
  - Requires AD library (JAX, PyTorch) or manual derivation
- **When to use**: High-frequency calibration (intraday), research systems
- **Typical speedup**: 2.8s → 1.9s per calibration

**Finite Differences** (forward or central):
- **Pros**:
  - Simple to implement (no special libraries)
  - Works for any model (just treat as black box)
- **Cons**:
  - 5-6 extra function evaluations per iteration (one per parameter)
  - Step-size h needs tuning (h ~ √ε ≈ 10⁻⁸ for central differences)
- **When to use**: Production systems where simplicity > speed
- **Recommendation**: Use central differences with h = 10⁻⁸

**Gradient Checking**:
- Always validate analytic gradients against finite differences during development
- Check at random points in parameter space (not just optimum)
- Typical tolerance: |∇_analytic - ∇_FD| / |∇_FD| < 10⁻⁴

---

> **💡 Interview Spotlight — When does Heston calibration fail and how do you fix it?**
>
> **🎯 60-Second Answer**: Heston fails when: (1) **Starting point is bad** → converges to wrong local minimum or doesn't converge (fix: use SVI→Heston translation), (2) **Feller violated** → optimizer pushes σ_v² > 2κθ causing negative variance paths (fix: soft penalty or hard projection), (3) **Log branch issues** → characteristic function evaluation returns NaN at large u (fix: use robust CF formulation with sinh/cosh), (4) **Data has jumps** → Heston can't fit short-dated wings steeply enough (fix: switch to Bates), (5) **Term structure incompatible** → single κ, θ can't match both short and long maturities (fix: time-dependent params or fit only liquid maturities). **Production red flags**: RMSE > 0.5 vol pts, κ < 0.2 or > 8, ρ > -0.3 (equity should be negative), σ_v > 1.5, convergence takes > 50 iterations.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. **Failure mode 1 - Feller**: If calibrated parameters give 2κθ = 2(1.5)(0.03) = 0.09 < σ_v² = 0.5² = 0.25, variance can hit zero
> 2. **Failure mode 2 - Log branch**: For large u (u > 50), CF formula has log(1 - ge^{-dτ}) → log(negative) if g > e^{dτ}
> 3. **Failure mode 3 - Local minima**: Bad x₀ (e.g., κ=0.5, θ=0.10) converges to wrong basin, RMSE stuck at 0.8 vol pts
> 4. **Recovery**: Restart with SVI-translated params, add Feller penalty λ·max(0, σ_v² - 2κθ)², use robust CF, check convergence diagnostics
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: What's the most common reason for calibration failure?  
>   **A**: Bad starting point (70% of failures)—using yesterday's params when regime shifted, or cold-starting without SVI
> - **Q**: Can you calibrate through Feller violations?  
>   **A**: Yes with soft penalty: J_total = J_fit + 1000·max(0, σ_v² - 2κθ)²; harder penalty (10K-100K) enforces strictly
> - **Q**: How do you detect that Heston is fundamentally inadequate (not just poor calibration)?  
>   **A**: If RMSE > 0.5 even after multi-start, SVI fits with RMSE < 0.25, and wings show jump-like kink → need Bates
>
> **✓ Sanity Checks** (Do This at the Board):
> - **Convergence**: Gradient norm < 10⁻⁶, improvement < 10⁻⁸ for 5 iterations → converged
> - **Feller**: 2κθ / σ_v² should be > 1 (ideally > 1.5 for safety)
> - **Parameter ranges**: v₀ ∈ [0.01, 0.3], κ ∈ [0.3, 8], θ ∈ [0.01, 0.3], σ_v ∈ [0.1, 1.2], ρ ∈ [-0.9, -0.3] for equity
>
> **⚠️ Production Gotcha**: Calibration can converge to unphysical parameters that fit well but break Greeks. **Example**: In April 2023, an SPX calibration converged to κ = 0.18 (very slow mean reversion), θ = 0.15 (high long-term vol), σ_v = 0.25. RMSE was excellent (0.24 vol pts), all constraints satisfied. But Greeks were nonsense—vega term structure inverted (short-dated vega > long-dated), vomma negative when it should be positive. **Root cause**: These parameters imply variance takes 1/κ = 5.5 years to mean-revert (vs realistic 6-12 months), so model interprets current vol spike as permanent, not mean-reverting. **Detection**: After calibration, check "implied mean-reversion time" τ_MR = 1/κ and "implied vol-of-vol" σ_v√θ. For SPX: τ_MR should be 0.2-1.5 years (κ ∈ [0.67, 5]), σ_v√θ should be 0.08-0.20. If outside these, reject calibration even if RMSE is good. **Fix 1**: Add "economics penalty"—if κ < 0.5 or κ > 6, add penalty 100·(κ - κ_target)² to push towards realistic range. **Fix 2**: Use "parameter plausibility bounds"—hard reject if κ < 0.3 or κ > 8, σ_v > 1.2, |ρ| > 0.95. **Fix 3**: Validate Greeks—compute vega(1M) and vega(1Y), check vega(1Y) > 0.7·vega(1M) (long vega should be positive and comparable to short). If not, flag parameter set. Desk added economic penalties and plausibility bounds, reducing "good fit but bad Greeks" failures from 12% of calibrations to < 2%.

---

<a id="section-23-3-3-constraint-handling-and-feasibility"></a>
### 23.3.3 Constraint Handling and Feasibility

**Box Constraints (Simple Bounds)**:
- **Implementation**: Use optimizer's built-in box constraints (L-BFGS-B, trust-constr)
- **Recommended bounds** (in log-space):
  ```
  -6 ≤ log v₀ ≤ -0.7    (v₀ ∈ [0.0025, 0.5],  5% to 70% vol)
  -2.3 ≤ log κ ≤ 2.3    (κ ∈ [0.1, 10],       slow to fast MR)
  -6 ≤ log θ ≤ -0.7     (θ ∈ [0.0025, 0.5],   same as v₀)
  -4.6 ≤ log σ_v ≤ 0.7  (σ_v ∈ [0.01, 2],     stable to explosive)
  -2.6 ≤ atanh ρ ≤ -0.31 (ρ ∈ [-0.99, -0.3],  equity skew range)
  ```
- **Rationale**: Allow wide range while preventing numerical overflow/underflow

**Feller Condition (Inequality Constraint)**:
- **Hard constraint**: 2κθ ≥ σ_v² + δ (with safety margin δ = 0.01)
  - Use `scipy.optimize.minimize` with `constraints={'type': 'ineq', 'fun': ...}`
  - **Issue**: Can cause calibration to fail or get stuck at boundary
- **Soft constraint (penalty method)**: 
  ```
  f_penalized(θ) = f_fit(θ) + λ_Feller · max(0, σ_v² - 2κθ + δ)²
  ```
  where λ_Feller = 10 (tuned empirically)
  - **Advantage**: Allows temporary violations during optimization
  - **Result**: 95% of final calibrations satisfy Feller, 5% violate by small amount (< 0.02)

**Monitoring Constraint Violations**:
- **Daily report**: Count calibrations where Feller violated
- **Alert threshold**: If > 20% of calibrations violate, investigate
  - Possible causes: Model misspecification, extreme market conditions, optimizer issues
- **Fallback**: If Feller violated, flag in database, use previous day's parameters for Greeks

<a id="section-23-3-4-numerical-stability-and-the-log-branch-problem"></a>
### 23.3.4 Numerical Stability and the Log Branch Problem

**The Heston Characteristic Function - Two Formulations**:

**Standard formulation (Albrecher / Gatheral)** — use this form for stability:
```
φ(u) = exp{C(u,τ) + D(u,τ)·v₀}
where (with β = κ - ρσ_v i u):
d = √(β² + σ_v² (i u + u²))                      (principal branch, Re(d) ≥ 0)
g = (β - d) / (β + d)
D(u,τ) = ((β - d) / σ_v²) · (1 - e^{-d τ}) / (1 - g e^{-d τ})
C(u,τ) = r·i·u·τ + (κθ/σ_v²) · [(β - d)·τ - 2 log((1 - g e^{-d τ})/(1 - g))]
```
This is the “little Heston trap”-safe form: the log argument (1 - g e^{-dτ})/(1 - g) does not cross the negative real axis for typical parameter ranges, so the principal branch of log suffices.

**The Log Branch Problem**:
- **Issue**: log(1 - g e^{-d τ}) has branch cut when |g e^{-d τ}| > 1
  - Occurs for certain combinations of (u, τ, parameters)
  - Symptoms: CF discontinuities, NaN values, wild oscillations
- **Solution**: Carefully choose which branch of √ and log to use
  - **Key insight**: d should have Re(d) > 0 always
  - Implementation: `d = sqrt(x)` where `sqrt` takes principal branch with Im(√x) ≥ 0

**Gatheral's "Heston Trap" - Avoiding the Problem**:
- **Alternative formulation**: Use different logarithm manipulation
  ```
  C(u,τ) = ... - 2 log((1 - g e^{-d τ})/(1-g))
         = ... - 2[log(1 - g e^{-d τ}) - log(1-g)]    (prone to branch cuts)
  
  Better:
  C(u,τ) = ... + 2 log((1-g)/(1 - g e^{-d τ}))        (avoids |arg| > π)
  ```
- **Result**: Numerically stable for all reasonable parameters

**Implementation Checklist for Heston CF**:
1. ✅ Use the (β - d) form above (β = κ - ρσ_v i u)
2. ✅ Ensure Re(d) ≥ 0 via principal branch of √
3. ✅ Use the (1 - g e^{-d τ})/(1 - g) log argument (avoids |arg| > π)
4. ✅ Check for NaN/Inf after every CF evaluation
5. ✅ Validate CF properties: φ(0) = 1, |φ(u)| ≤ 1

**Numerical Precision Considerations**:
- **Use complex64 vs complex128**: 
  - complex128 (double precision): Standard choice, stable
  - complex64 (single precision): 2× faster, but can lose accuracy
  - **Recommendation**: Use complex128 for production
- **Underflow/overflow protection**:
  - Guard small denominators: if |1 - g e^{-d τ}| < ε, add ε or use series expansion
  - Use expm1/log1p where applicable to improve accuracy for small arguments
  - Check for overflow in exponentials before computing; cap magnitudes safely

<a id="section-23-3-5-fft-pricing-integration-and-convergence-diagnostics"></a>
### 23.3.5 FFT Pricing Integration and Convergence Diagnostics

**Carr-Madan FFT Implementation**:
- **Input**: Calibrated parameters θ = (v₀, κ, θ, σ_v, ρ)
- **Procedure**:
  1. Define grid: k_grid = log(K/F) ∈ [-log(0.5), log(2)] with N = 2^{10} points
  2. Compute CF on u-grid (FFT requirement): u_j = j · Δu where Δu = 2π/(N Δk)
  3. Apply damping: ψ(u) = e^{-rτ} · φ(u - (α+1)i) / (α² + α - u² + i(2α+1)u)
     (when working purely in forward measure with k = log(K/F) and discounting handled outside, set r=0 here)
  4. FFT: prices = FFT[ψ(u_j)] · weights
  5. Interpolate to desired strikes K_i

**Damping Parameter α Selection**:
- **Theory**: α must satisfy ∫ e^{αk}·C(k) dk < ∞ (integrability)
- **Equity options**: α ∈ [0.5, 1.5] typically works
  - α too small: Numerical instability (integrand not damped enough)
  - α too large: Loss of accuracy (over-damping)
- **Adaptive rule**: α = 0.75 + 0.5·|ρ| (larger for high skew)
- **Validation**: Check that varying α ∈ [0.5, 1.5] changes prices by < 0.01%

**Convergence Diagnostics**:

**Objective Function Trajectory**:
- Plot RMSE vs iteration number
- **Good calibration**: Smooth exponential decay to < 0.3 vol pts
- **Warning signs**:
  - Plateaus at RMSE > 0.5 vol pts → wrong local minimum
  - Wild oscillations → step size too large, gradient errors
  - Slow progress (< 10⁻⁴ per iteration) → may need more iterations or different algorithm

**Parameter Monitoring During Optimization**:
- Plot (κ, σ_v) trajectory in parameter space
- **Good calibration**: Smooth path to final values
- **Warning signs**:
  - Parameters hitting bounds repeatedly → bounds too tight or wrong initialization
  - κ and σ_v highly correlated trajectory → identification issues (add regularization)

**Common Calibration Failure Modes and Diagnostics**:

| Symptom | Likely Cause | Diagnostic Check | Solution |
|---------|--------------|------------------|----------|
| RMSE plateaus at 0.8 vol pts | Wrong local minimum | Plot RMSE vs iteration | Multi-start or better init |
| Parameters hit bounds | Bounds too tight or bad data | Check bound violations count | Relax bounds or filter data |
| NaN in CF evaluation | Log branch or overflow | Check CF properties | Use β−d form (§23.3.4) |
| Oscillating parameters | Conflicting constraints | Plot parameter trajectory | Reduce Feller penalty |
| Slow convergence (>100 iter) | Poor scaling | Check gradient magnitudes | Use log-parameterization |

**Final Validation Checks**:
```python
def validate_calibration(theta, market_vols, model_vols, prev_theta=None):
    # Check 1: Fit quality
    rmse = np.sqrt(np.mean((market_vols - model_vols)**2))
    assert rmse < 0.5, f"Poor fit: RMSE = {rmse:.3f}"
    
    # Check 2: Feller condition
    v0, kappa, theta_v, sigma_v, rho = theta
    feller = 2*kappa*theta_v - sigma_v**2
    if feller < -0.05:
        warnings.warn(f"Feller violated: 2κθ - σ² = {feller:.4f}")
    
    # Check 3: Parameter stability (if prev_theta available)
    if prev_theta is not None:
        drift = np.abs(theta - prev_theta) / np.abs(prev_theta)
        if np.max(drift) > 0.5:
            warnings.warn(f"Large parameter jump: max drift = {np.max(drift):.2f}")
    
    # Check 4: Greeks sanity (spot check one option)
    delta = compute_delta(theta, S=100, K=100, T=0.25)
    assert 0.3 < delta < 0.7, f"ATM delta = {delta:.3f} (expect ~0.5)"
    
    return True
```

<a id="section-23-3-6-implementation-architecture-and-performance"></a>
### 23.3.6 Implementation Architecture and Performance

**Design for Throughput and Reliability**:
- **Vectorization**: Evaluate CF and prices for all strikes of a maturity in a single batch
- **Caching**: Memoize CF components (d, g, exponentials) per maturity and reuse across strikes/iterations
- **JIT/Numba**: JIT-compile hot loops (CF, FFT prep) for 2–3× speedup; keep pure-Python fallback
- **Parallelism**: Parallelize across maturities (6–8 tasks) rather than within a single slice; limit to CPU cores
- **Determinism**: Fix random seeds for multi-starts; log optimizer states, gradient norms, and constraint penalties
- **Precision policy**: default complex128; allow complex64 toggle only for stress tests

<a id="section-23-3-7-alternative-pricing-integrators"></a>
### 23.3.7 Alternative Pricing Integrators

**When FFT Isn't Ideal**:
- **Gauss–Laguerre quadrature** (direct integral for European calls): robust for isolated strikes, avoids FFT grid artifacts
- **COS method**: Spectral accuracy, fast convergence with few terms; good default when strikes are dense and ranges moderate

**Trade-offs**:
- FFT: best for full smile across many strikes; sensitive to α, Δk, N choices
- COS: fewer tuning knobs; excellent accuracy for smooth CFs; slightly more code to implement
- Quadrature: simple and robust per-strike; slower for full surfaces

<a id="section-23-3-8-parameter-uncertainty-and-sensitivity"></a>
### 23.3.8 Parameter Uncertainty and Sensitivity

**Approximate Confidence Intervals**:
- Use Gauss–Newton approximation: Cov(θ) ≈ σ² · (Jᵀ W J)^{-1} where J = ∂residuals/∂θ, W = diag(weights)
- Report ±1σ bands for each parameter and correlation matrix to highlight identifiability issues (e.g., κ vs σ_v)

**Sensitivity Diagnostics**:
- Profile RMSE along single-parameter lines around optimum
- Gradient norm by parameter to detect flat directions; increase regularization where needed
- Monitor condition number of Jᵀ W J; if ill-conditioned, tighten bounds or add priors

**Financial Examples**:
- **SPX 1M Heston**: v₀=0.045, κ=2.1, θ=0.042, σ_v=0.32, ρ=-0.68 (log-space optimization)
- **Convergence**: 42 iterations, RMSE trajectory: 1.2 → 0.65 → 0.35 → 0.28 vol pts
- **Feller**: 2·2.1·0.042 - 0.32² = 0.074 > 0 ✓ (satisfied)
- **Gradient comparison**: Analytic vs FD, max relative error = 3.2e-5 (excellent agreement)

**Production Example - Heston Calibration (March 15, 2025)**:

**Setup and Initialization**:
- **Input data**: SPX 1M options, 11 strikes × 6 maturities = 66 observations
- **Market conditions**: S₀ = 5,150, VIX = 18.5, ATM IV = 21.8%
- **Initial guess**: v₀=0.052, κ=6.8, θ=0.038, σ_v=0.48, ρ=-0.68 (from SVI moment matching)
- **Initial RMSE**: 0.42 vol pts (before optimization)

**Optimization Configuration**:
- **Algorithm**: L-BFGS-B with log-parameterization (θ̃ = log θ for positivity constraints)
- **Bounds (log-space)**: log v₀ ∈ [-6, -0.7], log κ ∈ [-2.3, 2.3], etc.
- **Feller penalty**: λ_Feller = 10, soft constraint
- **Gradient method**: Central finite differences, h = 1e-8
- **CF formulation**: Albrecher / Gatheral β−d form with the (1 - g e^{-dτ})/(1 - g) log branch (§23.3.4)
- **FFT parameters**: N = 1024, α = 0.85 (adaptive damping for ρ = -0.68)

**Convergence Trajectory** (Feller margin = 2κθ − σ_v² is positive throughout — the soft penalty stays inactive — but the *margin* tightens as κ drops from 6.8 toward its final 2.3):
| Iteration | RMSE (vol pts) | log κ | log σ_v | Feller margin (2κθ − σ_v²) | Gradient Norm |
|-----------|----------------|--------|---------|-----------------------------|---------------|
| 0 (init)  | 0.4200 | 1.92 | -0.73 | ≈ +0.286 | 8.5e-2 |
| 10        | 0.3500 | 1.45 | -0.95 | ≈ +0.18  | 3.2e-2 |
| 20        | 0.2950 | 0.95 | -1.08 | ≈ +0.09  | 9.5e-3 |
| 30        | 0.2700 | 0.83 | -1.17 | ≈ +0.09  | 2.1e-4 |
| 42 (final)| 0.2600 | 0.83 | -1.17 | ≈ +0.093 | 2.3e-7 |

**Final Parameters** (converted from log-space):
- v₀ = 0.044 (21% vol), κ = 2.3 (half-life = ln(2)/2.3 ≈ 110 days), θ = 0.041 (20% long-term vol)
- σ_v = 0.31 (moderate vol-of-vol), ρ = -0.69 (strong negative skew)
- **Feller check**: 2·2.3·0.041 - 0.31² = 0.189 - 0.096 = 0.093 > 0 ✓ (satisfied)

**Performance Metrics**:
- **Optimization time**: 2.3s (42 iterations, ~55ms per iteration)
- **Final RMSE**: 0.26 vol pts (38% improvement from initial guess)
- **RMSE by maturity**: 1M: 0.22, 3M: 0.25, 6M: 0.28, 12M: 0.31 vol pts
- **RMSE by moneyness**: OTM puts: 0.31, ATM: 0.18, OTM calls: 0.28 vol pts

**Greeks Validation** (ATM 3M option, S=K=5,150):
- **Delta**: 0.52 ✓ (expected ~0.50 for ATM call)
- **Gamma**: 0.018 ✓ (typical range 0.01-0.03 for SPX)
- **Vega**: 19.2 ✓ (per 1% vol change, typical range 15-25)
- **Theta**: -8.5 ✓ (negative for long call)
- **Greeks test**: All within expected ranges, no numerical artifacts

**Diagnostic Checks**:
- **CF validation**: φ(0) = 1 ✓, |φ(u)| ≤ 1 ✓ for all u
- **No NaN/Inf**: All CF evaluations clean (1,024 FFT points × 66 options)
- **Parameter stability**: Δ_rel vs previous day: κ: +8%, σ_v: -5% (within yellow thresholds)

---

### 🎯 Interview Checkpoint — Section 23.3: Heston Calibration Tactics

**Quick Questions** (2-3 minutes each):
1. **Recall**: What are the branch-cut issues in Heston characteristic function?
2. **Concept**: Why is the Feller condition (2κθ > σ_v²) important for calibration?
3. **Application**: What optimizer do you recommend for Heston calibration and why?

**Whiteboard Challenge** (5-7 minutes):
- Explain how to handle Feller condition violations during calibration.
- Hint: Soft penalty approach: add λ·max(0, σ_v²-2κθ)² to objective; or hard constraint: enforce 2κθ ≥ σ_v².

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

<a id="section-234-multi-day-stability-and-parameter-drif"></a>
<a id="section-23-4-multi-day-stability-and-parameter-drift-controls"></a>
## 23.4 Multi-Day Stability and Parameter Drift Controls

**Purpose**: Ensure calibration stability across time, which is crucial for production systems. Unstable parameters cause: inconsistent Greeks, hedging errors, P&L noise, and loss of trader confidence.

**Key Insight**: The best model is the one traders actually use. If parameters jump wildly, traders will override the model with manual adjustments—defeating the purpose of calibration. Stability is a feature, not a bug.

<a id="section-23-4-1-parameter-drift-analysis-and-diagnostics"></a>
### 23.4.1 Parameter Drift Analysis and Diagnostics

**The Stability Problem**:
- **Symptom**: Parameters change dramatically between days even when market is stable
  - Example: κ oscillates: 2.1 → 3.8 → 1.5 → 4.2 over 4 days (VIX range: 16-18)
  - **Impact**: Greeks change discontinuously, delta hedges become erratic
- **Root causes**:
  1. **Optimization artifacts**: Multiple local minima, slight data changes → different basin
  2. **Data quality**: One stale quote can shift entire calibration
  3. **Model misspecification**: Heston can't capture some smile features → parameters compensate differently each day
  4. **Genuine regime changes**: Sometimes parameters should change (crisis events)

**Stability Metrics**:

**1. Daily Parameter Changes** (absolute and relative):
```
Δ_abs(κ) = κ_t - κ_{t-1}
Δ_rel(κ) = |κ_t - κ_{t-1}| / κ_{t-1}
```
- **Thresholds** (for investigation):
  - Δ_rel > 30%: Yellow flag (monitor)
  - Δ_rel > 50%: Red flag (investigate)
  - Δ_rel > 100%: Critical (likely calibration failure or regime break)

**2. Rolling Parameter Volatility** (30-day window):
```
σ_rolling(κ) = std(κ_{t-29}, ..., κ_t)
```
- **Interpretation**: Higher σ_rolling → less stable calibration
- **Benchmarks** (SPX, normal market):
  - σ(κ) < 0.5: Good stability
  - 0.5 < σ(κ) < 1.0: Moderate stability
  - σ(κ) > 1.0: Poor stability (investigate causes)

**3. Parameter Rank Correlation** (cross-parameter stability):
- Check if parameter changes are correlated (e.g., κ↑ and σ_v↓ together)
- **High correlation** (|ρ| > 0.7) suggests identification issues
  - Example: κ and σ_v often trade off → need regularization or constraint

**Visualization for Monitoring**:
- **Time series plot**: All 5 parameters vs time with confidence bands
- **Phase plot**: (κ, σ_v) trajectory in 2D parameter space
- **Heatmap**: Daily relative changes across all parameters

**Example - SPX 30-Day Analysis**:
- **Days 1-25** (stable market, VIX 15-18):
  - σ(κ) = 0.25 (excellent)
  - σ(σ_v) = 0.045 (excellent)
  - Max single-day jump: Δ_rel(κ) = 12% (acceptable)
- **Day 26** (VIX spike to 28):
  - κ: 2.1 → 4.8 (+129%), σ_v: 0.28 → 0.55 (+96%)
  - **Diagnosis**: Legitimate regime change (crisis), not calibration artifact
  - **Action**: Accept parameter shift, reset warm start anchor

<a id="section-23-4-2-warm-start-strategies-and-regime-detection"></a>
### 23.4.2 Warm Start Strategies and Regime Detection

**Warm Start Philosophy**:
- **Core idea**: Yesterday's parameters are the best guess for today (in stable markets)
- **Benefit**: Faster convergence (40%), fewer iterations, smoother parameter paths
- **Risk**: Can get stuck in wrong local minimum if regime changes

**Strategy 1: Simple Warm Start**:
```
θ_init,t = θ_{t-1}  (use previous day's calibrated parameters)
```
- **Pros**: Simplest, maximally smooth parameters
- **Cons**: Slow to adapt to regime changes
- **When to use**: Stable markets (VIX change < 2 pts)

**Strategy 2: Exponentially Weighted Moving Average (EWMA)**:
```
θ_init,t = (1-λ)·θ_{t-1} + λ·θ_SVI,t
where λ = 0.2-0.3 (mixing parameter)
```
- **Pros**: Balances stability (prev day) with responsiveness (SVI)
- **Cons**: Requires tuning λ
- **When to use**: Moderate market dynamics (2 ≤ ΔVIX < 5 pts)

**Strategy 3: Regime-Adaptive Warm Start** (recommended for production):

**Algorithm**:
```
1. Calibrate SVI today: θ_SVI,t
2. Compute regime indicator: R_t = similarity(SVI_t, SVI_{t-1})
   Options:
   a) RMSE: R_t = ||σ_SVI,t - σ_SVI,t-1||
   b) VIX change: R_t = |VIX_t - VIX_{t-1}|
   c) Parameter distance: R_t = ||θ_{t-1} - θ_SVI,t|| (in normalized space)
3. Set mixing weight λ(R_t):
   λ = { 0.0      if R_t < threshold_low   (stable: 100% warm start)
       { 0.3      if threshold_low ≤ R_t < threshold_high  (moderate: 70-30 mix)
       { 1.0      if R_t ≥ threshold_high  (regime break: 100% SVI)
4. Initialize: θ_init,t = (1-λ)·θ_{t-1} + λ·θ_SVI,t
```

**Threshold Calibration** (for VIX-based regime detection):
- threshold_low = 2 VIX pts (stable)
- threshold_high = 5 VIX pts (regime break)
- **Tuning**: Backtest on historical data, optimize for parameter stability vs fit quality

**Empirical Results - SPX 250 Days (2024-2025)**:
| Strategy | Avg Calibration Time | σ(κ) | σ(ρ) | Avg RMSE |
|----------|----------------------|------|------|----------|
| Cold start (no warm start) | 4.2s | 1.15 | 0.12 | 0.26 vol pts |
| Simple warm start | 2.5s | 0.62 | 0.065 | 0.27 vol pts |
| EWMA (λ=0.25) | 2.7s | 0.38 | 0.048 | 0.275 vol pts |
| **Regime-adaptive** | **2.6s** | **0.32** | **0.042** | **0.28 vol pts** |

**Key insight**: Regime-adaptive gives best stability (σ(κ) = 0.32) with negligible RMSE cost (+0.02 vol pts)

**Cost-Benefit Analysis**:
- **Speed**: 38% faster than cold-start (4.2s → 2.6s)
- **Stability**: 72% reduction in parameter volatility (σ(κ): 1.15 → 0.32)
- **Robustness**: 95% success rate vs 70% cold-start
- **Trade-off**: Slight RMSE increase (0.26 → 0.28 vol pts, +7.7%) for massive stability gain

**Regime Detection Edge Cases**:
- **False positive** (detect regime change when there is none):
  - Symptoms: Parameters jump unnecessarily
  - Solution: Use longer lookback (3-day average) for regime indicator
- **False negative** (miss genuine regime change):
  - Symptoms: Poor fit (RMSE > 0.5 vol pts), parameters at bounds
  - Solution: Add fit quality check: if RMSE > threshold, force SVI reset

<a id="section-23-4-3-temporal-regularization-and-parameter-smoothing"></a>
### 23.4.3 Temporal Regularization and Parameter Smoothing

**Temporal Regularization (Soft Constraint)**:
```
f_temporal(θ) = Σᵢⱼ w_ij·[C^mkt(K_i,T_j) - C^mdl(K_i,T_j; θ)]² 
                + λ_time·||θ - θ_{t-1}||²
```

- **Interpretation**: Penalize parameter changes from previous day
- **Effect**: Smoother parameter paths, reduced day-to-day volatility
- **λ_time selection**: Typically 0.01 to 0.1
  - **Trade-off**: Stability vs responsiveness
  - **Rule of thumb**: Choose λ so penalty term ≈ 5-10% of fit term

**Comparison: Regularization vs Warm Start**:
- **Warm start**: Changes initialization only, doesn't constrain final result
- **Temporal regularization**: Explicitly penalizes parameter changes in objective function
- **Recommendation**: Use both (complementary)
  - Warm start for convergence speed
  - Regularization for stability enforcement

**Rolling Window Estimation** (Alternative):
```
Instead of calibrating to day t alone, calibrate to days t-N+1, ..., t jointly
```
- **Procedure**: Pool last N days of data (e.g., N=5), calibrate once
- **Advantage**: Parameters average out day-to-day noise
- **Disadvantage**: Slower to adapt, requires storing historical data
- **When to use**: Research, validation (not production—too slow)

**Kalman Filter for Parameter Evolution** (Advanced):
- **Model**: θ_t = θ_{t-1} + ω_t where ω_t ~ N(0, Q) (random walk)
- **Observation**: RMSE_t = h(θ_t) + noise
- **Result**: Optimal smoothing of parameters given noise model
- **Implementation complexity**: High (need to specify Q, tune)
- **When to use**: Research systems, low-frequency calibration (weekly)

**Example - SPX with Temporal Regularization**:
| Configuration | σ(κ) | σ(ρ) | Avg RMSE | Responsiveness (days to adapt to 5-pt VIX jump) |
|---------------|------|------|----------|--------------------------------------------------|
| No regularization | 0.85 | 0.095 | 0.26 vol pts | 1 day (immediate) |
| λ_time = 0.01 | 0.52 | 0.065 | 0.27 vol pts | 2 days |
| λ_time = 0.05 | 0.28 | 0.038 | 0.29 vol pts | 4 days |
| λ_time = 0.1 | 0.18 | 0.025 | 0.32 vol pts | 7 days (too slow) |

**Recommended setting**: λ_time = 0.02 (balances stability and responsiveness)

<a id="section-23-4-4-stability-monitoring-alerts-and-dashboard-design"></a>
### 23.4.4 Stability Monitoring, Alerts, and Dashboard Design

**Real-Time Monitoring Framework**:

**Tier 1: Calibration Success Monitoring**:
- **Metric**: Did calibration converge? Is RMSE < threshold?
- **Alert**: If calibration fails, send immediate alert
- **Fallback**: Use previous day's parameters (with staleness flag)
- **Escalation**: If 3 consecutive failures, page quant on-call

**Tier 2: Parameter Drift Monitoring**:
- **Metrics**: 
  - Single-day jumps: Δ_rel(θ_i) for each parameter
  - Rolling volatility: σ_rolling(θ_i) over 30 days
- **Alert thresholds**:
  - Yellow: Δ_rel > 30% for any parameter
  - Red: Δ_rel > 50% or σ_rolling > 1.5× historical average
- **Action**: Investigate (check data quality, regime change, optimizer issues)

**Tier 3: Fit Quality Monitoring**:
- **Metrics**:
  - Overall RMSE
  - RMSE by maturity (short-term vs long-term)
  - RMSE by strike region (OTM put, ATM, OTM call)
- **Alert thresholds**:
  - Yellow: RMSE > 0.4 vol pts
  - Red: RMSE > 0.6 vol pts or residuals show systematic pattern
- **Action**: Consider model upgrade (Heston → Bates) or data quality investigation

**Tier 4: Greeks Validation**:
- **Spot checks**: Compute delta, gamma, vega for ATM 3M option
- **Sanity ranges**:
  - Delta: 0.45-0.55 (ATM call)
  - Gamma: 0.01-0.03 (typical for SPX)
  - Vega: 15-25 (per 1% vol change)
- **Alert**: If Greeks outside ranges, flag calibration (possible numerical error)

**Dashboard Design Specifications**:

**Panel 1: Daily Summary**:
- Current parameters (v₀, κ, θ, σ_v, ρ) with 30-day history sparklines
- Traffic light status: Green (stable), Yellow (warning), Red (alert)
- Calibration time, convergence iterations, RMSE

**Panel 2: Stability Metrics**:
- Rolling parameter volatility (30-day window) for each parameter
- Day-over-day relative changes (bar chart)
- Parameter correlation heatmap (identify identification issues)

**Panel 3: Fit Quality**:
- RMSE time series (30 days)
- Residuals by strike/maturity (heatmap)
- Worst-fit options (table: which strikes have largest errors?)

**Panel 4: Model Diagnostics**:
- Feller condition status: 2κθ - σ_v² (should be > 0)
- Greeks sanity checks (table)
- Optimization diagnostics: iteration count, final gradient norm

**Alert Routing**:
- **Green**: No action (dashboard update only)
- **Yellow**: Email to quant team (non-urgent)
- **Red**: Slack/PagerDuty alert (urgent, requires investigation)
- **Critical**: Page on-call quant (3 consecutive failures, Greeks out of bounds)

<a id="section-23-4-5-parameter-uncertainty-bands-and-greeks-smoothing"></a>
### 23.4.5 Parameter Uncertainty Bands and Greeks Smoothing

**Uncertainty-Aware Monitoring**:
- Compute daily ±1σ bands from Cov(θ) (see 23.3.8) and display with parameter time series
- Raise yellow alerts only if changes exceed bands; reduces false positives during noisy periods

**Greeks Smoothing**:
- Smooth published Greeks with short EMA (½–1 day half-life) when parameter jitter is detected
- For risk, report both raw and smoothed Greeks; use raw for backtesting, smoothed for desk UI

<a id="section-23-4-6-fallback-behavior-and-degradation-modes"></a>
### 23.4.6 Fallback Behavior and Degradation Modes

**Tiered Fallbacks (in order)**:
1. Use previous day's parameters; mark output as stale; cap maximum staleness (N hours)
2. Relax bounds slightly and retry (single attempt); increase λ_time and λ_Feller
3. Switch to SVI-only Greeks for UI while keeping last valid Heston for risk
4. If still failing: disable intraday recalibration, escalate (red alert), and persist diagnostics

<a id="section-23-4-variance-floors"></a>

#### Variance floors (practical safeguard)

Even with careful calibration, your *simulation* stack can fail if the variance process gets too close to zero or becomes numerically negative due to discretization. A common production safeguard is to impose a **variance floor** (or use “full truncation” schemes) so downstream pricing/Greeks do not blow up. Treat this as a *numerical guardrail*, not a substitute for handling the underlying calibration issue (e.g., persistent Feller violations).

<a id="section-23-4-local-vol-calibration"></a>

#### Local volatility calibration as a fallback

When a stochastic-vol calibration is unstable or repeatedly fails, a practical fallback is a **local volatility (Dupire) model** calibrated to an arbitrage-checked surface. Local vol can fit today’s vanilla surface very well, making it useful for “degraded mode” pricing/Greeks—but its dynamics differ materially from stochastic vol, so document where it is safe to use (UI vs risk vs trading).

**Operational Requirements**:
- Every fallback emits an audit log entry (who/when/what/why)
- All degradations are visible on the dashboard with clear status badges

**Financial Examples**:
- **SPX 30-day stability**: σ(κ) = 0.32, σ(ρ) = 0.042 (regime-adaptive warm start)
- **Regime detection**: VIX 18 → 28 (+10 pts) → switch from warm start to SVI reset
- **Temporal regularization**: from the §23.4.3 table, λ=0.01 reduces σ(κ) from 0.85 to 0.52 (39% reduction in drift); the recommended λ=0.02 sits between the 0.01 and 0.05 rows, so σ(κ) lands around 0.45
- **Monitoring**: 250 days, 12 yellow alerts (RMSE spikes), 2 red alerts (VIX jumps), 0 critical

**Production Example - 30-Day Stability Monitoring (March 2025)**:

**Note**: This is a stylized example to show *what to monitor and how to report it*. Treat the numbers as illustrative; your thresholds and variability will depend on the underlying, the quote set, and the regime.

**Market Context**:
- **Period**: March 1-30, 2025 (20 trading days)
- **Market regime**: Stable (VIX range: 17.2-19.8, no major events)
- **Calibration strategy**: Regime-adaptive warm start + temporal regularization (λ=0.02)

**Daily Parameter Tracking** (selected days):
| Date | κ | θ | σ_v | ρ | RMSE | Δ_rel(κ) | Alert |
|------|---|---|-----|---|------|----------|-------|
| Mar 1 | 2.15 | 0.040 | 0.305 | -0.68 | 0.27 | - | Green |
| Mar 5 | 2.21 | 0.041 | 0.298 | -0.69 | 0.26 | 2.8% | Green |
| Mar 10 | 2.28 | 0.042 | 0.292 | -0.70 | 0.28 | 3.2% | Green |
| Mar 15 | 2.30 | 0.041 | 0.287 | -0.69 | 0.26 | 0.9% | Green |
| Mar 20 | 2.33 | 0.040 | 0.283 | -0.68 | 0.27 | 1.3% | Green |
| Mar 25 | 2.35 | 0.041 | 0.280 | -0.69 | 0.28 | 0.9% | Green |
| Mar 30 | 2.37 | 0.041 | 0.278 | -0.69 | 0.27 | 0.9% | Green |

**Stability Metrics Summary** (30-day window):
- **σ_rolling(κ)**: 0.28 (excellent, < 0.5 threshold)
- **σ_rolling(σ_v)**: 0.035 (excellent)
- **σ_rolling(ρ)**: 0.008 (excellent, very stable)
- **Max single-day jump**: Δ_rel(κ) = 3.2% on Mar 10 (well below 30% yellow threshold)
- **Parameter drift trend**: κ: 2.15 → 2.37 (+10.2% over 30 days, smooth trend)

**Regime Detection Performance**:
- **VIX changes**: Daily range 0.3-1.8 pts (all < 2 pt threshold for stable regime)
- **Warm start usage**: 100% warm start (no regime breaks detected)
- **SVI translation skipped**: 20/20 days (pure warm start, maximally smooth)

**Temporal Regularization Impact**:
- **λ_time**: 0.02 (fixed throughout period)
- **Avg penalty term**: 7.8% of fit term (within 5-10% target range)
- **Effect on stability**: Counterfactual analysis shows σ(κ) = 0.45 without regularization (61% higher)
- **Effect on fit**: Avg RMSE increase: +0.02 vol pts (acceptable trade-off)

**Alert Summary** (20 trading days):
- **Green**: 20 days (100%, all metrics within thresholds)
- **Yellow**: 0 days (no parameter jumps > 30%, no RMSE spikes > 0.4 vol pts)
- **Red**: 0 days (no critical issues)
- **Critical**: 0 days (no calibration failures)

**Calibration Performance**:
- **Avg time**: 2.1s (excellent, within 2-3s target)
- **Avg iterations**: 38 (efficient convergence)
- **Success rate**: 100% (20/20 days converged)
- **Feller violations**: 0 days (100% satisfaction with penalty method)

**Greeks Consistency** (ATM 3M option across days):
- **Delta range**: 0.50-0.53 (2.9% variation, excellent)
- **Gamma range**: 0.017-0.019 (10.5% variation, acceptable)
- **Vega range**: 18.5-20.1 (8.2% variation, excellent)
- **Interpretation**: Stable Greeks → reliable hedging signals

**Dashboard Status** (End of Period):
- **Panel 1 (Daily Summary)**: All green ✓
- **Panel 2 (Stability)**: Sparklines show smooth trends ✓
- **Panel 3 (Fit Quality)**: RMSE stable at 0.26-0.28 vol pts ✓
- **Panel 4 (Diagnostics)**: Feller satisfied, Greeks in range ✓

**Key Insights**:
- **Stability vs Responsiveness**: Regime-adaptive strategy achieved 100% smooth operation in stable regime
- **Regularization value**: 7.8% penalty term reduced σ(κ) drift by ~38% relative to the counterfactual (0.45 → 0.28; equivalently, without regularization σ(κ) would be ~61% higher) with minimal fit cost
- **Production readiness**: Zero alerts, zero failures → System performing as designed

---

<a id="section-235-bates-model-overlay-and-complexity-man"></a>
<a id="section-23-5-bates-model-overlay-and-complexity-management"></a>
## 23.5 Bates Model Overlay and Complexity Management

**Purpose**: Understand when and how to add jumps (Bates model) without overfitting. This section teaches the critical skill of model selection: knowing when to stop adding complexity.

**Key Insight**: More parameters ≠ better model. Bates adds 3 parameters (λ, μ_J, σ_J) to Heston's 5. The question is not "can Bates fit better?" (it always can), but "does it improve out-of-sample performance and Greeks stability?"

<a id="section-23-5-1-bates-model-specification-and-pricing"></a>
### 23.5.1 Bates Model Specification and Pricing

**Bates = Heston + Merton Jumps**:

**SDE for Stock Price** (in jump-component / sum form, which is the form used by the characteristic function below):
```
S_t = S_0 · exp{ ∫₀^t (r - λ k_J - v_s/2) ds + ∫₀^t √v_s dW_s^(1) }  ·  ∏_{i=1}^{N_t} e^{Y_i}
dv_t = κ(θ - v_t) dt + σ_v √v_t dW_t^(2)
dW_t^(1) dW_t^(2) = ρ dt
```
where:
- Jump arrivals: N_t is a Poisson process with intensity λ; jump sizes Y_i ~ N(μ_J, σ_J²) i.i.d.
- Jump compensation: k_J = 𝔼[e^Y - 1] = e^{μ_J + σ_J²/2} - 1 (risk-neutral drift adjustment so e^{-rt}S_t is a martingale)
- Equivalent SDE form: dS_t/S_{t-} = (r - λ k_J) dt + √v_t dW_t^(1) + ∫_ℝ (e^y - 1) Ñ(dt, dy), where Ñ is the compensated jump measure of Y
- Note: S_{t-} denotes the left limit of S at time t (pre-jump value)

**Parameters**:
- **Heston part**: (v₀, κ, θ, σ_v, ρ) - continuous volatility dynamics
- **Jump part**: 
  - λ: Jump intensity (jumps per year, typically 0.1 to 5 for equities)
  - μ_J: Mean log-jump size (typically -5% to +5%, negative for equity jumps)
  - σ_J: Jump size volatility (typically 2% to 10%)

**Characteristic Function**:
```
φ_Bates(u) = φ_Heston(u) · exp{ λτ [ φ_jump(u) - 1 - i u k_J ] }
           = φ_Heston(u) · exp{-i u λ τ k_J} · exp{ λτ [ φ_jump(u) - 1 ] }
where φ_jump(u) = e^{i u μ_J - ½ σ_J² u²}                        (lognormal-jump CF)
      k_J        = e^{μ_J + σ_J²/2} - 1                           (jump compensation)
```

The `-i u λ τ k_J` term is the drift-compensation needed because the chapter's φ_Heston (§23.3.4) carries drift `r·i u·τ`, not `(r - λ k_J)·i u·τ`. Equivalent forms: (a) keep φ_Heston as written and bolt the `-i u λ τ k_J` correction onto the Bates exponential, or (b) re-derive a "Bates Heston" CF where the drift in C(u,τ) is replaced by `(r - λ k_J)·i u·τ` and then multiply only by `exp{λτ[φ_jump - 1]}`.

- **Key insight**: Bates CF = (Heston CF with drift `r → r − λk_J`) × jump CF.
- **Implementation**: Reuse Heston CF code; either pass `r → r − λk_J` to the C(u,τ) drift slot, or multiply by `exp{-iuλτk_J}` after the Heston call.

**FFT Pricing with Bates**:
- Same Carr-Madan procedure as Heston
- Only difference: use φ_Bates instead of φ_Heston
- **Computational cost**: ~10% slower than Heston (negligible)

**Jump Parameter Interpretation**:
- **λ = 2 jumps/year**: On average, 1 jump every 6 months
- **μ_J = -3%**: Average jump is -3% (downward, typical for equities)
- **σ_J = 5%**: Jump sizes range from -13% to +7% (μ_J ± 2σ_J)
- **Combined**: Occasional large moves beyond what Heston can generate

**Example - SPX Short-Term Smile**:
- **Heston fit**: Captures ATM and moderate skew, struggles with OTM puts (< 0.9 strike)
- **Bates fit**: Better fit to OTM puts (left wing), same ATM/right wing
- **Calibrated parameters**: λ = 1.2/yr, μ_J = -2.5%, σ_J = 4.8%
- **Interpretation**: ~1 jump per year, average size -2.5%, creates steeper skew

<a id="section-23-5-2-when-to-add-jumps---decision-framework"></a>
### 23.5.2 When to Add Jumps - Decision Framework

**Indicators that Jumps May Help**:

**1. Short-Term Skew Steepness**:
- **Metric**: Skew = σ_IV(K=0.95S) - σ_IV(K=1.05S) for 1M options
- **Heston struggles when**: Skew > 8 vol pts (very steep)
- **Why**: Heston generates skew via spot-vol correlation (ρ), but limited by diffusion
- **Example**: SPX normally has 5-6 vol pt skew (Heston OK), crisis → 12+ vol pts (need jumps)

**2. Fat Tails in Returns**:
- **Statistical test**: Jarque-Bera test for normality
  - H₀: Returns are normal
  - If p-value < 0.01, reject H₀ → non-normal (possibly jumps)
- **Excess kurtosis**: Kurt(returns) - 3
  - Daily SPX returns: Kurt ≈ 6-8 (vs 3 for normal)
  - **Interpretation**: More mass in tails than Gaussian → jumps help

**3. Event-Driven Situations**:
- **Earnings announcements**: Known jump risk, λ_earnings ≈ 4/year (quarterly)
- **FOMC meetings**: Scheduled macro events
- **Crisis periods**: Market structure shifts (2020 COVID, 2008 Lehman)
- **Strategy**: Use Bates during event windows, Heston otherwise

**Decision Framework - AIC/BIC Model Comparison**:

**Akaike Information Criterion (AIC)**:
```
AIC = 2k - 2 log(L)
where k = number of parameters, L = likelihood
```
- **Interpretation**: Lower AIC = better model (penalizes complexity)
- **Rule**: Use Bates if AIC_Bates < AIC_Heston - 10 (meaningful improvement)

**Bayesian Information Criterion (BIC)**:
```
BIC = k log(n) - 2 log(L)
where n = number of observations
```
- **Interpretation**: Stricter penalty for complexity than AIC
- **Use**: If sample size is large (n > 50 options), BIC penalizes overfitting more

**Out-of-Sample Validation (Most Important)**:
```
1. Split data: Calibration set (80%) vs validation set (20%)
   - Stratify by maturity (hold out entire maturities, not random strikes)
2. Calibrate Heston on 80%, compute RMSE on 20%: RMSE_OOS,Heston
3. Calibrate Bates on 80%, compute RMSE on 20%: RMSE_OOS,Bates
4. Decision: Use Bates if RMSE_OOS,Bates < 0.9 · RMSE_OOS,Heston (10% improvement)
```

**Example - SPX Model Selection**:
| Model | Params | In-Sample RMSE | Out-of-Sample RMSE | AIC | BIC | Decision |
|-------|--------|----------------|---------------------|-----|-----|----------|
| Heston | 5 | 0.28 | 0.32 | 1285 | 1310 | Baseline |
| Bates | 8 | 0.22 | 0.28 | 1268 | 1305 | **Use** (12.5% OOS improvement) |
| Bates + time-varying κ | 10 | 0.19 | 0.31 | 1275 | 1322 | Reject (overfitting) |

**Key takeaway**: Bates improves out-of-sample fit by 12.5% → justified complexity

**When NOT to Add Jumps**:
- **In-sample overfitting**: AIC improves but out-of-sample degrades
- **Parameter instability**: Bates parameters jump wildly day-to-day (λ: 0.5 → 3.2 → 0.8)
- **Greeks degradation**: Bates produces unrealistic Greeks (e.g., negative gamma)
- **Computational constraints**: If calibration time > 10s, too slow for intraday use

<a id="section-23-5-3-bates-calibration-tactics"></a>
### 23.5.3 Bates Calibration Tactics

**Challenge: 8-Parameter Optimization**:
- **Heston alone**: 5D optimization, ~40 iterations, 2.5s
- **Bates cold start**: 8D optimization, ~120 iterations, 15s (too slow)
- **Solution**: Two-stage calibration

**Two-Stage Bates Calibration**:

**Stage 1: Calibrate Heston (ignore jumps)**:
```
1. Calibrate Heston using SVI→Heston workflow (Section 23.2-23.3)
2. Obtain θ_Heston = (v₀, κ, θ, σ_v, ρ)
3. Time: ~2.5s
```

**Stage 2: Add Jumps (fix some Heston parameters)**:
```
Option A (Full optimization): Optimize all 8 parameters starting from (θ_Heston, λ=0.5, μ_J=-0.02, σ_J=0.05)
  - Time: ~8s
  - Risk: Heston parameters may drift to accommodate jumps

Option B (Sequential - recommended): Fix (v₀, θ, ρ), optimize only (κ, σ_v, λ, μ_J, σ_J)
  - Rationale: v₀ determines ATM level (shouldn't change), θ is long-term (stable), ρ is skew (captured by ρ + jumps)
  - Time: ~4.5s (5D instead of 8D)
  - Stability: Better (fewer free parameters)

Option C (Jump-only): Fix all Heston parameters, optimize only (λ, μ_J, σ_J)
  - Time: ~3.2s (3D optimization)
  - Use case: Event-driven (earnings), temporary jump overlay
```

**Recommended production strategy**: Option B (sequential)

**Parameter Bounds for Jumps**:
```
0.05 ≤ λ ≤ 10      (reasonable jump frequency: 0.05 to 10 jumps/year)
-0.15 ≤ μ_J ≤ 0.05  (equity jumps are typically negative, but allow small positive)
0.01 ≤ σ_J ≤ 0.2    (realistic jump size volatility: 1% to 20%)
```
- **Rationale**: Prevent optimizer from using jumps to compensate for model misspecification

**Validation Checks for Bates**:
```python
def validate_bates(theta_bates):
    v0, kappa, theta_v, sigma_v, rho, lambda_j, mu_j, sigma_j = theta_bates
    
    # Check 1: Jump parameters are reasonable
    assert 0.05 <= lambda_j <= 10, f"λ = {lambda_j:.2f} out of range"
    assert -0.15 <= mu_j <= 0.05, f"μ_J = {mu_j:.3f} out of range"
    assert 0.01 <= sigma_j <= 0.2, f"σ_J = {sigma_j:.3f} out of range"
    
    # Check 2: Jump contribution is meaningful (not degenerate)
    jump_variance = lambda_j * (mu_j**2 + sigma_j**2)
    total_variance = v0 + jump_variance
    if jump_variance / total_variance < 0.05:
        warnings.warn(f"Jumps contribute only {100*jump_variance/total_variance:.1f}% of variance")
    
    # Check 3: Feller condition still satisfied
    feller = 2*kappa*theta_v - sigma_v**2
    assert feller > -0.05, f"Feller violated: {feller:.4f}"
    
    return True
```

**Example - SPX Bates Calibration**:
- **Stage 1 (Heston)**: v₀=0.042, κ=2.3, θ=0.040, σ_v=0.30, ρ=-0.68 (2.5s)
- **Stage 2 (Add jumps, Option B)**: Keep v₀, θ, ρ fixed, optimize rest
  - Final: κ=3.1 (↑), σ_v=0.22 (↓), λ=1.2, μ_J=-0.025, σ_J=0.048
  - Time: 4.2s total (Stage 1 + Stage 2)
  - **Interpretation**: Jumps capture some vol dynamics → lower σ_v, faster MR (κ↑)

<a id="section-23-5-4-complexity-management-and-stopping-rules"></a>
### 23.5.4 Complexity Management and Stopping Rules

**The Over-Parameterization Trap**:
- **Temptation**: Keep adding features until in-sample RMSE → 0
  - Bates → Bates with time-varying κ (or λ) → Bates with stochastic jumps → ...
- **Reality**: Each added parameter increases overfitting risk and calibration instability
- **Production principle**: Use simplest model that achieves acceptable performance

**Stopping Rules**:

**Rule 1: Out-of-Sample Performance**:
- If next-complex model doesn't improve OOS RMSE by > 10%, stop
- **Example**: Heston (OOS RMSE 0.32) → Bates (OOS RMSE 0.28, ~12% improvement, accept) → Bates+time-κ (OOS RMSE 0.31, ~10% *degradation*, reject — see the Model Comparison table later in this section)
  - **Decision**: Stop at Bates (next step degrades OOS, classic overfitting signature)

**Rule 2: Parameter Stability**:
- If next-complex model has 2× higher parameter volatility, stop
- **Example**: Bates σ(λ) = 0.4 over 30 days (acceptable) vs Bates+time-κ → σ(parameters) = 1.15 (unstable; see the Model Comparison table later in this section)
  - **Decision**: Stop at Bates (stability degradation)

**Rule 3: Calibration Reliability**:
- If next-complex model fails to converge > 10% of the time, stop
- **Example**: Bates 95% convergence rate vs Bates+stoch λ → 78% convergence
  - **Decision**: Stop at Bates (reliability degradation)

**Rule 4: Computational Budget**:
- If calibration time > 10s, too slow for intraday use (typical requirement: 3-5 calibrations/day)
- **Example**: Bates 4.5s (OK) vs Bates+rough vol → 45s (too slow)

**Practical Model Selection Hierarchy (Equity Options)**:
```
1. Heston (baseline): Use if RMSE < 0.4 vol pts, stable regime
2. Bates: Upgrade if short-term skew steep (> 8 vol pts) or crisis period
3. Heston with time-varying parameters: Research only (too unstable for production)
4. Rough volatility models: Research/cutting-edge (not production-ready as of 2025)
```

**Practical Model Selection Decision Tree**:
```
Start with Heston
     ↓
Is RMSE < 0.4 vol pts? ──YES──> STOP: Use Heston
     ↓ NO
     ↓
Is short-term skew > 8 vol pts? ──NO──> STOP: Investigate data/model issues
     ↓ YES
     ↓
Test Bates: OOS improvement > 10%? ──NO──> STOP: Use Heston
     ↓ YES
     ↓
Bates convergence rate > 90%? ──NO──> STOP: Use Heston (unreliable)
     ↓ YES
     ↓
Bates calibration time < 10s? ──NO──> STOP: Too slow for production
     ↓ YES
     ↓
DEPLOY: Use Bates with shadow monitoring
```

**Example - 250-Day SPX Analysis**:
| Model | Avg RMSE (in-sample) | Avg RMSE (OOS) | σ(parameters) | Convergence Rate | Avg Time | Production Ready? |
|-------|----------------------|----------------|---------------|------------------|----------|-------------------|
| Heston | 0.28 | 0.32 | 0.32 | 95% | 2.5s | ✅ Yes (baseline) |
| Bates | 0.22 | 0.28 | 0.48 | 92% | 4.5s | ✅ Yes (if needed) |
| Bates + time-κ | 0.19 | 0.31 | 1.15 | 78% | 12s | ❌ No (overfitting) |

**Key takeaway**: Bates is justified (12.5% OOS improvement), but more complexity degrades performance

**Documentation Requirements for Model Changes**:
- **Trigger**: What market condition necessitates upgrade?
- **Validation**: OOS testing results, stability analysis
- **Rollback plan**: If Bates fails, revert to Heston
- **Monitoring**: Track Bates-specific metrics (λ drift, jump contribution to variance)

<a id="section-23-5-5-governance-and-change-control"></a>
### 23.5.5 Governance and Change Control

**Operational Process**:
- Pre-defined triggers (short-term skew threshold, regime flags) initiate proposal
- Approval checklist: calibration reliability, OOS improvement ≥ 10%, stability impact, runtime budget
- Controlled rollout: shadow mode (Heston as primary, Bates in parallel) for 2–4 weeks with daily comparisons
- Rollback: single config flag; retain artifacts for post-mortem

<a id="section-23-5-6-identification-risks-and-anchors"></a>
### 23.5.6 Identification Risks and Anchors

**Avoiding Misattribution**:
- κ, σ_v, and λ can substitute for each other on short tenors; enforce anchors to keep roles distinct
  - Keep v₀/θ anchored (23.1.5) so jumps don't absorb ATM level
  - Constrain μ_J near 0 for equities except event windows; prefer skew via ρ and σ_v
- Monitor parameter correlations; if |corr(σ_v, λ)| > 0.7, tighten bounds or simplify model

**Financial Examples**:
- **SPX Bates**: λ=1.2/yr, μ_J=-2.5%, σ_J=4.8% (12.5% OOS improvement vs Heston)
- **Two-stage calibration**: Heston (2.5s) + jumps (1.7s) = 4.2s total
- **Jump contribution**: λ(μ_J² + σ_J²) = 1.2·(0.025² + 0.048²) ≈ 0.0035 (~7% of total variance for v₀ ≈ 0.045)
- **Complexity limit**: Bates+time-varying κ overfits (OOS RMSE: 0.28 → 0.31; see comparison table in §23.5.4)

**Production Example - Bates Calibration (March 15, 2025)**:

**Decision Triggers** (Why add jumps?):
- **Short-term skew**: 9.2 vol pts (1M, 95-105% strikes) → Exceeds 8 vol pt threshold ✓
- **Heston residuals**: Systematic under-pricing of OTM puts (avg residual: +0.42 vol pts)
- **Jarque-Bera test**: p-value = 0.003 → Reject normality, fat tails detected ✓
- **Market regime**: Post-FOMC meeting (event-driven jump risk elevated)

**Stage 1: Heston Baseline** (from Section 23.3):
- **Parameters**: v₀=0.044, κ=2.3, θ=0.041, σ_v=0.31, ρ=-0.69
- **In-sample RMSE**: 0.26 vol pts
- **Time**: 2.3s
- **Feller**: 2κθ − σ_v² = 2·2.3·0.041 − 0.31² ≈ 0.093 > 0 ✓

**Stage 2: Add Jumps (Sequential Optimization, Option B)**:
- **Fixed parameters**: v₀, θ, ρ (keep ATM level and skew baseline stable)
- **Optimized parameters**: κ, σ_v, λ, μ_J, σ_J (5D optimization)
- **Bounds**: λ ∈ [0.05, 10], μ_J ∈ [-0.15, 0.05], σ_J ∈ [0.01, 0.2]
- **Initial guess**: λ=0.5, μ_J=-0.02, σ_J=0.05 (conservative jumps)

**Optimization Results**:
| Iteration | RMSE (vol pts) | κ | σ_v | λ (jumps/yr) | μ_J | σ_J |
|-----------|----------------|-----|------|--------------|------|------|
| 0 (Heston) | 0.2600 | 2.3 | 0.31 | - | - | - |
| 10 | 0.2350 | 2.8 | 0.28 | 0.85 | -0.022 | 0.045 |
| 25 | 0.2150 | 3.1 | 0.25 | 1.08 | -0.027 | 0.051 |
| 35 (final) | 0.2100 | 3.1 | 0.24 | 1.10 | -0.028 | 0.052 |

**Final Bates Parameters**:
- **Heston part**: v₀=0.044 (fixed), κ=3.1 (↑35% vs Heston-only), θ=0.041 (fixed), σ_v=0.24 (↓23% vs Heston-only), ρ=-0.69 (fixed)
- **Jump part**: λ=1.1 jumps/yr (~1 jump every 11 months), μ_J=-2.8%, σ_J=5.2%
- **Interpretation**: Jumps absorb some vol dynamics → lower σ_v, faster mean reversion

**Jump Contribution Analysis**:
- **Jump variance**: λ(μ_J² + σ_J²) = 1.1·(0.028² + 0.052²) = 1.1·(0.000784 + 0.002704) = 0.0038
- **Total variance**: v₀ + jump_variance = 0.044 + 0.0038 = 0.0478
- **Jump fraction**: 0.0038/0.0478 = 8.0% (meaningful but not dominant) ✓
- **Jump interpretation**: Avg jump = -2.8%, typical range: -13.2% to +7.6% (μ_J ± 2σ_J)

**Model Comparison**:
| Model | Params | In-Sample RMSE | OOS RMSE | AIC | BIC | Time |
|-------|--------|----------------|----------|-----|-----|------|
| Heston | 5 | 0.26 vol pts | 0.29 vol pts | 1285 | 1310 | 2.3s |
| **Bates** | **8** | **0.21 vol pts** | **0.24 vol pts** | **1268** | **1305** | **4.1s** |
| Bates+time-κ | 10 | 0.18 vol pts | 0.27 vol pts | 1275 | 1322 | 12.5s |

**Out-of-Sample Validation** (hold-out 6M maturity):
- **Heston OOS RMSE**: 0.29 vol pts (baseline)
- **Bates OOS RMSE**: 0.24 vol pts
- **Improvement**: 17.2% → Passes 10% threshold ✓

**Model Selection Decision**:
- ✅ **Rule 1 (OOS)**: 17% improvement > 10% threshold → Use Bates
- ✅ **Rule 2 (Stability)**: σ(λ) = 0.42 over 30 days (acceptable, < 2× threshold)
- ✅ **Rule 3 (Reliability)**: 92% convergence rate > 90% threshold
- ✅ **Rule 4 (Speed)**: 4.1s < 10s budget
- ❌ **Bates+time-κ rejected**: OOS degrades (overfitting), too slow

**Stopping Rule Application**:
- **Decision**: Deploy Bates (all 4 stopping rules pass)
- **Governance**: Shadow mode for 2 weeks, daily Heston vs Bates comparison
- **Monitoring**: Track λ drift, jump contribution %, OOS RMSE weekly
- **Rollback trigger**: If OOS RMSE > Heston for 5 consecutive days

---

<a id="section-236-multi-asset-calibration-awareness-3-4-"></a>
<a id="section-236-multi-asset-calibration-awareness"></a>
<a id="section-23-6-multi-asset-calibration-awareness"></a>
## 23.6 Multi-Asset Calibration Awareness

**Purpose**: Provide interview-ready awareness of cross-asset calibration without deep dives. This section ensures students can discuss multi-asset topics in interviews while maintaining focus on equity derivatives.

**Key Insight**: While this book focuses on equity derivatives, quants need awareness of other asset classes for interviews and career advancement. This section provides the essential concepts without scope creep.

<a id="section-23-6-1-equity-fx-correlation-calibration"></a>
### 23.6.1 Equity-FX Correlation Calibration

**The Cross-Asset Challenge**:
- **Problem**: Equity and FX options are often traded together (quanto options, structured products)
- **Correlation risk**: Equity-FX correlation affects portfolio Greeks and hedging
- **Calibration complexity**: Two separate surfaces + correlation parameter

**Basic Framework** (under domestic risk-neutral measure):
```
dS_t/S_t = (r_d - q) dt + σ_S(t) dW_S(t)         (equity, q = continuous dividend yield)
dX_t/X_t = (r_d - r_f) dt + σ_X(t) dW_X(t)       (FX rate X = domestic per foreign)
dW_S(t) dW_X(t) = ρ(t) dt
```
where S = (domestic-currency) equity price, X = FX rate (units of domestic per unit foreign), ρ = instantaneous correlation. Only the FX leg picks up the foreign rate r_f; the equity leg's drift is the domestic riskless rate net of dividends.

**Correlation Calibration Methods**:
1. **Historical correlation**: Use rolling window of returns (simple, but backward-looking)
2. **Implied correlation**: Extract from quanto options or correlation swaps
3. **Cross-asset surface consistency**: Ensure both surfaces are arbitrage-free jointly

**Practical Considerations**:
- **Data requirements**: Need both equity and FX option surfaces
- **Computational cost**: 2× calibration time (equity + FX + correlation)
- **Stability**: Correlation often more volatile than individual vol surfaces
- **When to use**: Portfolio with significant cross-asset exposure

**Example - SPX-EURUSD Correlation**:
- **Historical**: 30-day rolling correlation ≈ -0.2 to -0.4 (risk-on flows: equity up → USD strong → EURUSD down)
- **Implied**: From quanto options, correlation ≈ -0.3
- **Calibration**: Use implied when available, fallback to historical

<a id="section-23-6-2-fx-volatility-surfaces---sabr-vs-svi"></a>
### 23.6.2 FX Volatility Surfaces - SABR vs SVI

**Why Different Models for FX?**:
- **FX smile symmetry**: Unlike equity skew, FX often has symmetric smile
- **SABR advantages**: Natural parameterization for symmetric smiles, better for FX
- **SVI advantages**: More flexible, better for asymmetric smiles (equity)

**SABR Model (FX Standard)**:
```
dF_t = σ_t F_t^β dW_t
dσ_t = ν σ_t dZ_t                  (ν is vol-of-vol)
dW_t dZ_t = ρ dt
σ_0 = α                            (initial / ATM-level vol)
```
where F = forward rate; β ≈ 1 for FX (lognormal), β ≈ 0 for rates. SABR's four parameters are α (level), β (backbone), ρ (skew), ν (vol-of-vol).

**SABR vs SVI for FX**:
- **SABR**: 4 parameters total, with β often pinned (so 3 free: α, ρ, ν); produces a moderately asymmetric smile but is most natural for the smile-shaped FX wings
- **SVI**: 5 parameters per slice (a, b, ρ, m, σ); strictly more flexible for steep / asymmetric equity skew
- **Choice**: Use SABR for pure FX, SVI for equity-FX hybrids

**Cross-Asset Integration**:
- **Equity**: SVI surface (asymmetric skew)
- **FX**: SABR surface (symmetric smile)  
- **Correlation**: Calibrate jointly using quanto options
- **Consistency**: Ensure no arbitrage across both surfaces

<a id="section-23-6-3-multi-asset-greeks-and-portfolio-risk"></a>
### 23.6.3 Multi-Asset Greeks and Portfolio Risk

**Cross-Asset Greeks**:
- **Delta**: ∂V/∂S (equity delta) + ∂V/∂X (FX delta)
- **Cross-gamma**: ∂²V/∂S∂X (correlation sensitivity)
- **Vega**: Separate vega for each asset class
- **Correlation vega**: ∂V/∂ρ (correlation sensitivity)

**Portfolio Risk Considerations**:
- **Correlation risk**: Often largest risk in multi-asset portfolios
- **Hedging complexity**: Need to hedge both assets + correlation
- **Model risk**: Correlation models less stable than vol models
- **Data requirements**: Need real-time correlation data

**Practical Implementation**:
- **Start simple**: Single-asset calibration first, add correlation later
- **Use liquid instruments**: Quanto options, correlation swaps for calibration
- **Monitor stability**: Correlation more volatile than individual vols
- **Fallback**: Use historical correlation if implied unavailable

<a id="section-23-6-4-interview-ready-cross-asset-knowledge"></a>
### 23.6.4 Interview-Ready Cross-Asset Knowledge

**Key Concepts to Know**:
- **Quanto options**: Options with different currency for underlying vs payout
- **Correlation swaps**: Instruments that pay based on realized correlation
- **SABR model**: Standard for FX vol surfaces (β=1)
- **Cross-asset Greeks**: How correlation affects portfolio sensitivity

**Common Interview Questions**:
- "How would you calibrate a model for equity-FX correlation?"
- "What's the difference between SABR and SVI, and when would you use each?"
- "How do you handle correlation risk in a multi-asset portfolio?"

**Sample Interview Responses**:

**Q: "How would you calibrate a model for equity-FX correlation?"**
**A**: "I'd use a three-step approach: (1) Calibrate equity surface (SVI/Heston) and FX surface (SABR) independently using liquid vanilla options. (2) Extract implied correlation from liquid quanto options if available, otherwise use 30-60 day historical realized correlation as a starting point. (3) Validate using cross-asset Greeks on a test portfolio—check that correlation vega is reasonable and hedging P&L makes sense. Key challenge: correlation is harder to estimate than individual vols, so I'd use wider confidence intervals and more frequent recalibration."

**Q: "What's the difference between SABR and SVI?"**
**A**: "SABR is a stochastic volatility model (like Heston) with β parameter that controls backbone shape—β=1 for lognormal (FX), β=0 for normal (rates). It has 4 parameters and naturally produces symmetric smiles. SVI is a parametric function (not a model) with 5 parameters designed to fit asymmetric equity skew. In practice: SABR for FX where smile is more symmetric, SVI for equities where we have steep negative skew. For quanto products mixing both, I might use SVI for equity leg, SABR for FX leg, and calibrate correlation separately."

**Q: "How do you handle correlation risk in a multi-asset portfolio?"**
**A**: "First, quantify it using cross-gamma (∂²V/∂S∂X) and correlation vega (∂V/∂ρ). Then hedge the largest risks: if correlation vega is significant (>10% of total vega), use quanto options or correlation swaps. Monitor correlation more frequently than individual vols because it's less stable. For portfolios with many correlations, use PCA to identify dominant factors. Always stress-test: correlation can flip sign in crises (e.g., equity-FX correlation in 2008)."

**Where to Learn More**:
- **FX derivatives**: Hull's "Options, Futures, and Other Derivatives" (currency options / quanto adjustments chapters; specific number varies by edition)
- **SABR model**: Hagan et al. "Managing Smile Risk" (2002)
- **Multi-asset**: Brigo & Mercurio "Interest Rate Models" (Ch 13-14)

**Financial Examples**:
- **SPX-EURUSD correlation**: Historical -0.3, implied -0.25 (from quanto options)
- **SABR for EURUSD**: β=1, α=0.15, ρ=-0.1, ν=0.8 (symmetric smile)
- **Cross-asset portfolio**: 70% equity delta, 30% FX delta, correlation vega = 15% of total vega

---

## 🔧 Production Deliverables

### **Calibration Report Template**
- **Executive Summary**: Model type (Heston vs Bates), RMSE breakdown, parameter values, stability score
- **Parameter Analysis**: 
  - Current values with 30-day history
  - Stability metrics (σ_rolling for each parameter)
  - Comparison to historical ranges
- **Fit Quality Analysis**: 
  - RMSE by maturity (1M, 3M, 6M, 12M)
  - RMSE by strike region (OTM put, ATM, OTM call)
  - Worst-fit options (table with residuals)
- **Validation Results**: 
  - Out-of-sample performance (if available)
  - Greeks validation (ATM delta/gamma/vega checks)
  - Feller condition status
- **Risk Alerts and Recommendations**:
  - Parameter drift warnings (yellow/red flags)
  - Model adequacy assessment (consider Bates upgrade?)
  - Data quality issues flagged

### **Stability Dashboard Specifications**
- **Real-time Metrics Panel**:
  - Calibration status (success/failure, convergence iterations, time)
  - Parameter drift indicators (today vs yesterday, % change)
  - Fit quality (RMSE, traffic light status)
  - Alert counters (yellow/red/critical)
  
- **Historical Analysis Panel**:
  - 30-day parameter time series with confidence bands
  - Rolling volatility trends (σ_rolling)
  - Parameter correlation heatmap
  - RMSE history (identify regime shifts)
  
- **Model Diagnostics Panel**:
  - Feller condition timeline (track violations)
  - Greeks sanity checks (delta/gamma/vega ranges)
  - Optimization diagnostics (iteration count, gradient norm)
  
- **Alert Management Panel**:
  - Active alerts with severity (yellow/red/critical)
  - Alert history (last 30 days)
  - Escalation status (who was notified, when)

### **Code Templates and Utilities**

**1. SVI Pre-fit Module**:
```python
# Robust SVI fitting with multi-start optimization
# - 100 random starts with Latin hypercube sampling
# - Huber loss for outlier resistance
# - Analytic gradients for speed
# Expected output: 0.15 vol pt RMSE, 0.45s for 6 maturities
```

**2. Heston Calibration Engine**:
```python
# Production-ready Heston calibration
# - Log-parameterization for numerical stability
# - L-BFGS-B with box constraints
# - Albrecher / Gatheral β−d form with stable log branch (§23.3.4)
# - Feller penalty (λ=10)
# - Validation checks (RMSE, Feller, Greeks)
# Expected output: 0.28 vol pt RMSE, 2.5s, 95% success rate
```

**3. SVI → Heston Parameter Translation**:
```python
# Three translation methods:
# - Method 1: Analytic moment matching (fastest)
# - Method 2: Smile matching optimization (most accurate)
# - Method 3: Hybrid with regime detection (recommended)
# Expected output: 0.15 vol pt RMSE after refinement
```

**4. Warm Start and Regime Detection**:
```python
# Regime-adaptive initialization
# - VIX-based regime indicator
# - EWMA mixing of previous params + SVI
# - Fallback to pure SVI on regime breaks
# Expected output: 40% faster convergence, σ(κ) = 0.32
```

**5. Stability Monitoring System**:
```python
# Parameter drift detection and alerting
# - Daily relative changes with thresholds (30%, 50%, 100%)
# - Rolling volatility tracking (30-day window)
# - Multi-tier alerts (yellow/red/critical)
# - Email/Slack/PagerDuty integration
```

**6. Bates Calibration Module** (optional):
```python
# Two-stage Bates calibration
# - Stage 1: Heston baseline
# - Stage 2: Add jumps (sequential optimization)
# - Out-of-sample validation
# - Model selection (AIC/BIC, stopping rules)
# Expected output: 0.22 vol pt RMSE, 4.5s, use if 10%+ OOS improvement
```

### **Calibration Pipeline Pseudocode**
```python
def calibrate_equity_model(market_data, prev_theta=None, anchors=None):
    data = clean_and_filter(market_data)  # spreads, PCP, volume/OI
    svi_slices = fit_svi_slices(data, loss='huber')
    theta_init = init_heston_from_svi(svi_slices, prev_theta, anchors.get('vix'))
    theta_heston = calibrate_heston(theta_init, data, anchors=anchors)
    if should_add_jumps(data, theta_heston):
        theta_bates = calibrate_bates(theta_heston, data)
        return choose_model(theta_heston, theta_bates, oos_split=0.2)
    return {'model': 'Heston', 'theta': theta_heston}
```

### **Governance & Change Log Checklist**
- Triggers documented (skew thresholds, regime flags)
- Approval recorded (owner, date, evidence of OOS improvement and stability)
- Rollout plan (shadow period, metrics to compare)
- Rollback mechanism tested; artifacts archived (params, logs, residuals)

---

## ✅ Production Readiness Checklist

**Before deploying a calibration system:**

- [ ] **Stability tested**: 250+ day backtest with parameter drift monitoring
- [ ] **Failure modes documented**: Known failure scenarios and fallback procedures
- [ ] **Alerting configured**: Yellow/red/critical thresholds set and tested
- [ ] **Performance validated**: Calibration time < 5s on production hardware
- [ ] **Greeks validated**: Spot-checked against known benchmarks (ATM delta ~0.5)
- [ ] **Out-of-sample tested**: Hold-out validation shows consistent performance
- [ ] **Regime detection tested**: VIX spike scenarios trigger appropriate responses
- [ ] **Dashboard operational**: Real-time monitoring with 30-day history visible
- [ ] **Rollback tested**: Can revert to previous version in < 5 minutes
- [ ] **Documentation complete**: Runbooks, parameter bounds rationale, escalation procedures
- [ ] **Change control approved**: Model risk committee sign-off with evidence package

---

## 🎯 Key Concepts Summary

**Section 23.1 - Calibration Objectives**: Problem formulation, price vs vol space, vega weighting, spread weighting, liquidity filtering, time-of-day effects, regularization (L2/entropy), cross-validation, anchors/forward-moneyness, error floors/winsorization

**Section 23.2 - SVI Pre-Fit**: Two-stage workflow, raw SVI formula, multi-start optimization, Huber loss, moment matching translation, smile matching, regime-adaptive hybrid, forward-moneyness alignment, aggregation heuristics

**Section 23.3 - Heston Calibration**: Log-parameterization, Levenberg-Marquardt vs L-BFGS-B, analytic gradients vs finite differences, box constraints, Feller penalty, Albrecher / Gatheral β−d form, log-branch handling, FFT integration, convergence diagnostics, implementation architecture, alternative integrators, parameter uncertainty

**Section 23.4 - Multi-Day Stability**: Daily drift metrics, rolling volatility, warm start strategies (simple/EWMA/regime-adaptive), regime detection, temporal regularization, Kalman filter, monitoring tiers, dashboard design, uncertainty bands, fallbacks/degradation

**Section 23.5 - Bates and Complexity**: Bates specification, characteristic function composition, two-stage calibration (sequential), AIC/BIC criteria, out-of-sample validation, jump parameter bounds, stopping rules (4 rules), complexity management hierarchy, governance/change control, identification risks

**Section 23.6 - Multi-Asset Awareness**: Equity-FX correlation calibration, SABR vs SVI for FX, cross-asset Greeks, portfolio risk considerations, quanto options, interview preparation

---

## 📊 Financial Examples Summary

**Core Example - SPX 1M Options**:
- **Dataset**: 11 strikes (0.85S to 1.15S), 6 maturities (1M to 12M)
- **Vega weighting**: Weights range 0.005 to 0.085 (normalized)
- **SVI fit**: a=0.042, b=0.18, ρ=-0.65, RMSE=0.15 vol pts, time=0.45s
- **Heston calibration**: v₀=0.045, κ=2.1, θ=0.042, σ_v=0.32, ρ=-0.68, RMSE=0.28 vol pts, time=2.5s
- **Bates calibration** (if warranted): λ=1.2, μ_J=-0.025, σ_J=0.048, RMSE=0.22 vol pts, time=4.2s

**Stability Analysis - 250 Trading Days**:
- **Regime-adaptive warm start**: σ(κ)=0.32, σ(ρ)=0.042, avg time=2.6s, 95% success
- **Regime break detection**: VIX spike day (18→28), parameters shift appropriately (κ: 2.1→4.8)
- **Temporal regularization**: from the §23.4.3 table, λ=0.01 reduces σ(κ) from 0.85 to 0.52 (39% reduction in drift); the recommended λ=0.02 sits between the 0.01 and 0.05 rows, so σ(κ) lands around 0.45
- **Monitoring**: 12 yellow alerts (RMSE spikes), 2 red alerts (VIX jumps), 0 critical

**Model Comparison**:
| Model | Params | In-Sample RMSE | OOS RMSE | σ(params) | Convergence | Time | Decision |
|-------|--------|----------------|----------|-----------|-------------|------|----------|
| Heston | 5 | 0.28 | 0.32 | 0.32 | 95% | 2.5s | ✅ Baseline |
| Bates | 8 | 0.22 | 0.28 | 0.48 | 92% | 4.5s | ✅ Use if needed |
| Bates+time-κ | 10 | 0.19 | 0.31 | 1.15 | 78% | 12s | ❌ Overfitting |

---

## 🔗 Cross-References

**Prerequisites**: 
- **Ch 11** (Black-Scholes formula and Greeks for vega weighting)
- **Ch 12** (Greeks computation and validation)
- **Ch 18** (Basic calibration methods: Newton-Raphson, Brent, least squares)
- **Ch 20** (Jump-diffusion models: Kou, Merton jumps, understanding of jump processes)
- **Ch 21** (Heston model: SDEs, characteristic function, FFT pricing, mean reversion intuition)
- **Ch 22** (SVI parameterization: raw/natural/JW, arbitrage constraints, surface construction)

**Used in**: 
- **Ch 24** (Time series validation: use calibrated parameters for volatility forecasting)
- **Ch 25** (Data QA: calibration residuals inform data quality issues)
- **Ch 26** (Hedging with calibrated models: Greeks from calibrated Heston, backtesting frameworks)
- **Ch 27** (Model monitoring: parameter drift detection, calibration failure tracking, governance)

**See Also**:
- **Ch 22** (SVI surface construction: provides foundation for SVI pre-fit workflow)
- **Ch 24** (Time series models: GARCH for volatility forecasting complements calibration)
- **Ch 25** (Data engineering: clean data pipeline essential for robust calibration)

**Related to**: 
- **Ch 17** (Numerical methods: finite differences, Monte Carlo as alternative to FFT)
- **Ch 19** (Jump processes: Poisson foundations for Bates model)

---

## 🎓 Pedagogical Notes

### **Learning Progression**
This chapter follows a deliberate progression from theory to production:
1. **Section 23.1**: Foundations (objective functions, weighting) - *Why* we calibrate this way
2. **Section 23.2**: SVI pre-fit - *How* to get good starting values
3. **Section 23.3**: Heston tactics - *How* to calibrate robustly (the meat of the chapter)
4. **Section 23.4**: Stability - *How* to maintain quality over time (production focus)
5. **Section 23.5**: Complexity - *When* to stop adding features (professional judgment)

### **Key Insights to Emphasize**

**Calibration is Engineering, Not Just Math**:
- Textbooks present calibration as "minimize objective function"
- Reality requires: numerical stability, failure recovery, monitoring, alerting
- **Teaching moment**: Show students the gap between academic and production code

**Stability Over Accuracy**:
- Better to have 0.30 vol pts RMSE every day than 0.20 RMSE that jumps to 0.60 half the time
- **Example**: Regime-adaptive warm start trades 0.02 vol pts RMSE for massive stability gain
- **Lesson**: Production systems value reliability over marginal improvements

**Know When to Stop**:
- More parameters ≠ better model
- Bates example: Stops at 8 parameters, doesn't add time-varying λ despite in-sample improvement
- **Critical skill**: Recognizing overfitting before it becomes a problem

**Multi-Day Thinking**:
- Single-day calibration is easy; maintaining stability over 250 days is hard
- **Paradigm shift**: Students must think about parameter *trajectories*, not just final values
- **Tool**: Rolling volatility σ(κ) is as important as RMSE

### **Common Pitfalls to Address**

**Pitfall 1: Ignoring Starting Values**:
- **Symptom**: "My Heston calibration fails 50% of the time"
- **Cause**: Random initialization, no SVI pre-fit
- **Fix**: Always use SVI→Heston workflow

**Pitfall 2: Over-fitting Without Validation**:
- **Symptom**: "My Bates model fits perfectly! RMSE=0.05 vol pts"
- **Cause**: In-sample fitting, no out-of-sample check
- **Fix**: Always validate on held-out data (20% test set)

**Pitfall 3: No Parameter Monitoring**:
- **Symptom**: "My model works great for 3 months, then suddenly fails"
- **Cause**: Parameter drift unnoticed, accumulates until catastrophic failure
- **Fix**: Implement stability dashboard from Day 1

**Pitfall 4: Log Branch Errors**:
- **Symptom**: "Heston prices are NaN for some strikes"
- **Cause**: Wrong branch of sqrt or log in characteristic function
- **Fix**: Use the β−d form from §23.3.4 (Albrecher / Gatheral), and validate CF properties (φ(0)=1, |φ(u)| ≤ 1)

**Pitfall 5: Treating Regime Changes as Failures**:
- **Symptom**: "My parameters jumped 100% on March 16, 2020 - calibration broke!"
- **Cause**: Legitimate regime change (COVID crash), not calibration error
- **Fix**: Regime detection logic distinguishes genuine shifts from artifacts

### **Practical Skills Developed**
By the end of this chapter, students will be able to:
1. ✅ Design robust objective functions with appropriate weighting
2. ✅ Implement full SVI→Heston→Bates calibration pipeline
3. ✅ Handle numerical issues (log branch, Feller condition, convergence failures)
4. ✅ Build stability monitoring and alerting systems
5. ✅ Make informed model selection decisions (when to add jumps, when to stop)
6. ✅ Write production-quality calibration code (error handling, validation, logging)
7. ✅ Debug calibration failures using systematic diagnostics

### **Connection to Real Desk Workflows**
This chapter mirrors what actually happens on equity derivatives desks:
- **Morning**: Run overnight calibration (SVI→Heston, 2.5s per underlying)
- **Intraday**: Monitor dashboards, investigate yellow/red alerts
- **Weekly**: Review parameter stability, adjust regularization if needed
- **Quarterly**: Validate out-of-sample, consider model upgrades (Heston→Bates)

**Interview Preparation**:
Students who master this chapter can answer:
- "How would you calibrate a stochastic volatility model in production?"
- "What happens if your calibration fails intraday?"
- "How do you decide when to use Bates instead of Heston?"
- "Explain the log branch problem in Heston and how to fix it"

---

## 🎯 Exercises

**Instructions for Students**: These exercises build intuition through realistic scenarios. Focus on understanding the reasoning behind each decision rather than just computing numbers. When asked "why," think about production consequences: hedging, stability, computational cost, and trader confidence.

**How to Use These Exercises**
- Skim the context; answer qualitatively first, then compute minimal numbers only where helpful.
- Prefer order-of-magnitude checks over exact arithmetic; avoid over-fitting calculations.
- After answering, use the quick self-check below to sanity-check your result.

**Quick Self-Check Keys** (ballpark ranges; exact values depend on rounding):
- 23.1.1: Vega weights ≈ w_ATM 0.75–0.80, w_OTM 0.20–0.25; ATM dominates under vega weights.
- 23.1.2: In price-space, higher-dollar options dominate; in vol-space, contributions are more balanced.
- 23.2.2: Feller value typically slightly positive in normal regimes; κ half-life on the order of weeks–months.
- 23.3.2: Small Feller violations (< 0.05) may be acceptable if RMSE/stability are good.
- 23.4.3: Reasonable λ_time lies around 0.01–0.02 (stability with responsiveness ≤ 3 days).
- 23.5.4: Meaningful jump contribution ≈ 5–15% of total variance for broad indices.

---

### **Section 23.1: Calibration Objectives and Weighting Schemes**

**Exercise 23.1.1: Understanding Vega Weighting Intuition**
*Difficulty: ⭐ Easy | Time: 15 minutes | Concepts: *

**Context**: You're building a calibration system for a vol trading desk that mainly trades short-dated ATM and near-ATM options.

Consider two SPX options with the same maturity (3 months):
- **Option A** (ATM): K = S₀ = 5,000, price = \$150, vega = 25
- **Option B** (OTM): K = 5,500, price = \$15, vega = 8

**Questions**:

a) **Compute normalized vega weights**. Show your calculation: w_A = ν_A/(ν_A + ν_B).

b) **Compare contributions to objective function**. Both options have a \$2 pricing error. Calculate the weighted squared error for each: w_i × (error)². Which dominates?

c) **Explain the hedging logic**. If your portfolio is short 100 contracts of Option A and 10 contracts of Option B, which misspecification hurts your P&L more? How does vega weighting address this?

d) **Extend the insight**. What would happen if you used equal weights instead? Calculate the equal-weight contributions and compare.

**Hint**: Think about which option contributes more to your portfolio's volatility exposure (vega risk).

**Learning outcome**: Match loss weighting to hedging relevance; justify why ATM vega risk should not be drowned by price levels.

---

**Exercise 23.1.2: Price vs Vol Space Calibration Trade-offs**
*Difficulty: ⭐ Easy | Time: 20 minutes | Concepts: *

**Context**: Your team is debating whether to calibrate in price space (minimize Σ(C^mkt - C^mdl)²) or vol space (minimize Σ(σ^mkt - σ^mdl)²).

You have three 1-month SPX options:

| Strike | S/K | Market Price | Model Price | Market IV | Model IV |
|--------|-----|--------------|-------------|-----------|----------|
| 4,750  | 1.05| \$180        | \$175       | 24.5%     | 24.0%    |
| 5,000  | 1.00| \$120        | \$115       | 22.0%     | 21.5%    |
| 5,250  | 0.95| \$70         | \$73        | 25.5%     | 26.0%    |

**Questions**:

a) **Calculate price-space errors**. For each option, compute (C^mkt - C^mdl)².

b) **Calculate vol-space errors**. For each option, compute (σ^mkt - σ^mdl)² in (vol pts)².

c) **Identify the problematic option**. In price space, which option dominates the error? In vol space, do all options contribute more equally?

d) **Production decision**. If you're hedging deep OTM puts (5% moneyness) where prices are \$0.50–\$2.00, which error space makes more sense? Why?

**Key Insight**: Price-space naturally weights by option dollar value; vol-space treats all strikes more equally. Neither is universally better—choice depends on your hedging needs.

**Hint**: If your portfolio is skew-heavy or uses wings for hedges, consider vol-space or vega-weighted price-space to avoid ATM domination.

---

**Exercise 23.1.3: Liquidity Filtering and Strike Selection**
*Difficulty: ⭐⭐ Medium | Time: 25 minutes | Concepts: *

**Context**: It's 11:00 AM ET. You're running the daily SPX calibration using 1-month options. Market maker quotes look clean, but you need to filter for liquidity.

**Option Data** (S₀ = 5,000, 1M maturity):

| Strike | Price | Bid-Ask Spread | Volume (today) | Open Interest | Moneyness |
|--------|-------|----------------|----------------|---------------|-----------|
| 4,500  | \$180 | \$0.50        | 500            | 2,000         | 0.90      |
| 4,750  | \$120 | \$0.75        | 200            | 1,500         | 0.95      |
| 5,000  | \$80  | \$0.25        | 1,000          | 5,000         | 1.00      |
| 5,250  | \$50  | \$1.00        | 50             | 800           | 1.05      |
| 5,500  | \$30  | \$2.00        | 10             | 200           | 1.10      |

**Liquidity Filters** (SPX-standard):
- Volume > 100, Open Interest > 1,000
- Bid-ask spread < \$1.00 (or < 2% of mid price for cheap options)

**Questions**:

a) **Apply filters sequentially**:
   - Which strikes pass the volume AND OI filter?
   - Of those, which also pass the spread filter?
   - List the final strike set.

b) **Analyze the survivors**. Do you have good coverage of the smile (OTM put, ATM, OTM call)? If you're missing a region, what would you do?

c) **Hybrid weighting decision**. You have 3 strikes: [4,750, 5,000, 5,250]. Compute vega-adjusted spread weights:
   - Assume vegas: [18, 25, 20]
   - Spreads: [\$0.75, \$0.25, \$1.00]
   - Formula: w_i ∝ ν_i / spread_i
   - Normalize to sum to 1.

d) **VIX regime adjustment**. If VIX spikes from 18 to 35 tomorrow, would you relax or tighten filters? Why?

**Key Insight**: Good filtering prevents bad data from corrupting your calibration, but overly strict filters leave too few strikes. Balance is critical.

---

**Exercise 23.1.4: Regularization—Stability vs Fit Quality**
*Difficulty: ⭐⭐ Medium | Time: 30 minutes | Concepts: *

**Context**: Your Heston calibration has been running for 30 days. Fit quality is excellent (RMSE = 0.26 vol pts), but κ oscillates wildly: [2.1, 3.8, 1.5, 4.2, 2.0, ...]. Traders complain that Greeks are inconsistent. You decide to add L2 regularization:

```
f_reg(θ) = Σᵢⱼ w_ij [C^mkt - C^mdl(θ)]² + λ||θ - θ_prior||²
```

**Today's data** (θ = [v₀, κ, θ, σ_v, ρ]):
- **Previous day's parameters**: θ_prev = (0.04, 2.0, 0.04, 0.3, -0.7)
- **Unregularized fit** (λ=0): θ_unreg = (0.06, 4.5, 0.05, 0.8, -0.9), fit term = 0.10
- **Candidate λ values**: 0.005, 0.01, 0.05

**Questions**:

a) **Calculate penalty terms for each parameter** with λ = 0.01:
   - Compute (θ_i,unreg - θ_i,prev)² for each i
   - Total penalty = λ × Σᵢ (θ_i,unreg - θ_i,prev)²
   - Which parameter contributes most to the penalty?

b) **Compute total objective**:
   - f_reg = fit_term + penalty_term
   - How much does regularization increase the objective?

c) **Interpret λ choices**:
   - If λ = 0.005: penalty ≈ 5% of fit term
   - If λ = 0.01: penalty ≈ 10% of fit term
   - If λ = 0.05: penalty ≈ 50% of fit term
   - Which λ would you choose? Consider: you want σ(κ) < 0.5 but RMSE < 0.35 vol pts.

d) **Production trade-off**. Your colleague argues λ = 0.05 gives σ(κ) = 0.25 (great stability!) but RMSE = 0.42 vol pts (poor fit). How would you respond? What matters more on a trading desk?

**Key Insight**: Regularization is not about achieving minimum RMSE—it's about parameter stability. A model with RMSE = 0.30 vol pts and σ(κ) = 0.3 is far more valuable than RMSE = 0.25 vol pts with σ(κ) = 1.2.

---

### **Section 23.2: SVI Pre-Fit and Parameter Translation**

**Exercise 23.2.1: Decoding the SVI Smile**
*Difficulty: ⭐ Easy | Time: 20 minutes | Concepts: , *

**Context**: Your SVI fit converged successfully. Now you need to interpret what the market is telling you about the smile shape.

**Given SVI parameters** for 1-month SPX (raw SVI formula):
- a = 0.04, b = 0.20, ρ = -0.70, m = 0.01, σ = 0.15

**Recall**: w(k) = a + b[ρ(k - m) + √((k - m)² + σ²)]

**Questions**:

a) **Calculate the smile-floor variance** (minimum of w over k):
   - w_min = a + bσ√(1 - ρ²), attained at k\* = m − ρσ/√(1−ρ²)
   - Convert to (annualized) IV at the floor: σ_min = √w_min
   - Sanity-check: also compute w(m) = a + bσ — for slices where the minimum sits near k = 0 the two are close, but they are not equal in general

b) **Compute wing slopes** (linear asymptotes as k → ±∞):
   - Left wing (k → -∞): slope = b(1 - ρ)
   - Right wing (k → +∞): slope = b(1 + ρ)
   - Which wing is steeper?

c) **Calculate asymmetry ratio**:
   - Ratio = (left slope) / (right slope)
   - Interpret: If ratio = 5:1, what does this say about OTM put vol vs OTM call vol?

d) **Market narrative**. Given ρ = -0.70 (strongly negative), explain in words what the market expects. Why is equity skew typically negative?

**Hint**: Equity markets exhibit negative skew (left wing steep) due to leverage effects and crashophobia.

---

**Exercise 23.2.2: SVI → Heston Translation—Moment Matching**
*Difficulty: ⭐⭐ Medium | Time: 30 minutes | Concepts: *

**Context**: You've fit SVI successfully (RMSE = 0.14 vol pts). Now you need to translate to Heston parameters for your Stage 2 calibration.

**Given SVI parameters** (1M SPX slice):
- a = 0.042, b = 0.18, ρ = -0.65, m = 0.01, σ = 0.12
- T_typical = 0.25 (vega-weighted avg maturity across your option set)

**Moment matching formulas** (from Section 23.2.3):
```
v₀ ≈ a + bσ√(1 - ρ²)           [initial variance]
θ ≈ a                           [long-term variance]
κ ≈ 2/T_typical                 [mean reversion speed]
σ_v ≈ 2b√((1 - ρ²)/T_typical)  [vol-of-vol]
ρ_H ≈ ρ                         [spot-vol correlation]
```

**Questions**:

a) **Compute all five Heston parameters**. Show your calculations step-by-step.

b) **Check the Feller condition**: 2κθ ≥ σ_v²
   - Compute the Feller value: 2κθ - σ_v²
   - Is it satisfied? By how much?
   - If violated slightly (< 0.02), would you proceed or reject?

c) **Sanity check the parameters**:
   - Convert v₀ and θ to annualized vols: √v₀, √θ
   - Are they in reasonable ranges (15-30%)?
   - Half-life of mean reversion: ln(2)/κ (in years). Does this make sense?

d) **Translation quality**. After generating a Heston smile with these parameters and comparing to SVI, you get RMSE = 0.18 vol pts. 
   - Is this acceptable for starting Heston calibration? (Threshold: < 0.25 vol pts)
   - If RMSE were 0.35 vol pts, what would you do differently?

**Key Insight**: Good translation RMSE (< 0.2 vol pts) means you're in the right basin of attraction for Heston optimization. Poor translation suggests parameter mismatch or model inadequacy.

**Self-check**: √v₀ and √θ should be ~18–26% for SPX-like underlyings; κ half-life typically weeks–few months.

---

**Exercise 23.2.3: Regime Detection and Adaptive Warm Starts**
*Difficulty: ⭐⭐ Medium | Time: 30 minutes | Concepts: *

**Context**: It's 9:00 AM. Your overnight calibration pipeline is choosing initialization for today's Heston calibration. The regime detection module needs to decide: use yesterday's parameters (warm start) or reset to SVI translation?

**Regime thresholds** (VIX-based):
- **Stable**: |ΔVIX| < 2 pts → λ_mix = 0.0 (100% warm start)
- **Moderate**: 2 ≤ |ΔVIX| < 5 pts → λ_mix = 0.3 (70% warm, 30% SVI)
- **Regime break**: |ΔVIX| ≥ 5 pts → λ_mix = 1.0 (100% SVI, ignore previous)

**Initialization formula**: θ_init = (1 - λ_mix)·θ_prev + λ_mix·θ_SVI

**Scenario Data**:
- **Yesterday**: VIX = 18.5, Heston params = (v₀=0.045, κ=2.1, θ=0.042, σ_v=0.30, ρ=-0.68)
- **Today**: VIX = 22.1, SVI-derived params = (v₀=0.055, κ=3.8, θ=0.048, σ_v=0.60, ρ=-0.75)

**Questions**:

a) **Classify the regime**:
   - Calculate ΔVIX = VIX_today - VIX_yesterday
   - Which regime are we in?
   - What's the appropriate λ_mix?

b) **Compute the initial guess for each parameter**:
   - Apply θ_init = (1 - λ_mix)·θ_prev + λ_mix·θ_SVI for each of the 5 parameters
   - Example for κ: κ_init = 0.7×2.1 + 0.3×3.8 = ?

c) **Explain the adaptive strategy**:
   - Why not use 100% warm start when VIX jumps +3.6 pts?
   - Why not use 100% SVI (ignore yesterday) for moderate shifts?
   - What's the risk of being too aggressive (always reset) vs too conservative (never reset)?

d) **Extreme scenario**. Suppose VIX jumped from 18.5 to 35 (ΔVIX = +16.5, major crisis):
   - What λ_mix would you use?
   - Why is yesterday's κ=2.1 probably in the wrong basin?
   - In crisis regimes, what typically happens to κ and σ_v? (Think: faster mean reversion, higher vol-of-vol)

**Key Insight**: Regime-adaptive blending balances stability (smooth parameters in calm markets) with responsiveness (adapt quickly in crises). Pure warm-start can get stuck in wrong minima during regime breaks.

---

### **Section 23.3: Heston Calibration Tactics and Implementation**

**Exercise 23.3.1: Log Parameterization—Why It Matters**
*Difficulty: ⭐ Easy | Time: 20 minutes | Concepts: *

**Context**: Your Heston calibration with standard parameterization converges slowly (85 iterations) and often hits parameter bounds. Your colleague suggests log-parameterization.

**Standard Heston parameters**: 
- θ = (v₀, κ, θ, σ_v, ρ) = (0.04, 2.0, 0.04, 0.3, -0.7)

**Transformations**:
- θ̃₁ = log(v₀), θ̃₂ = log(κ), θ̃₃ = log(θ), θ̃₄ = log(σ_v)
- θ̃₅ = atanh(ρ) where atanh(x) = 0.5·log((1+x)/(1-x))

**Questions**:

a) **Convert all parameters to log-space**:
   - Compute θ̃ = [log(0.04), log(2.0), log(0.04), log(0.3), atanh(-0.7)]
   - Notice: all transformed params are O(1), roughly similar scale

b) **Explain the optimizer advantage**:
   - Standard space: v₀ = 0.04 (tiny), κ = 2.0 (medium), scales differ by 50×
   - Log space: log(v₀) ≈ -3.2, log(κ) ≈ 0.7, difference is only ~4 units
   - Why does uniform scaling help L-BFGS-B converge faster?

c) **Box constraints in log-space** (from Section 23.3.3):
   - Standard space: 0.001 ≤ v₀ ≤ 0.5 becomes log-space: -6.9 ≤ θ̃₁ ≤ -0.7
   - Standard space: -0.99 ≤ ρ ≤ -0.3 becomes log-space: -2.6 ≤ θ̃₅ ≤ -0.31
   - Which is easier for an optimizer: enforcing v₀ > 0 or θ̃₁ ∈ [-6.9, -0.7]?

d) **Empirical result**. After switching to log-parameterization:
   - Iterations: 85 → 42 (51% reduction)
   - Parameter stability: σ(κ) improves from 0.45 → 0.28
   - What's the production value of faster, more stable calibration?

**Key Insight**: Log-parameterization is a simple trick with huge impact: faster convergence, better stability, fewer bound violations.

---

**Exercise 23.3.2: The Feller Condition—Strict vs Soft Enforcement**
*Difficulty: ⭐⭐ Medium | Time: 25 minutes | Concepts: *

**Context**: Your Heston calibration produces parameters that violate the Feller condition. You need to decide: reject the calibration or allow slight violations with a penalty?

**Feller condition**: 2κθ ≥ σ_v² (ensures variance process stays positive)

**Calibrated parameters**: v₀ = 0.05, κ = 1.5, θ = 0.06, σ_v = 0.45, ρ = -0.75

**Questions**:

a) **Check Feller satisfaction**:
   - Compute Feller value: F = 2κθ - σ_v²
   - F > 0 → satisfied; F < 0 → violated
   - What do you get?

b) **Interpret the violation**:
   - If F = -0.02 (small violation), how serious is this?
   - If F = -0.15 (large violation), what does this indicate about the market or model?
   - Recall: Crisis periods often have σ_v² > 2κθ (high vol-of-vol, slow mean reversion)

c) **Hard vs soft constraint** (from Section 23.3.3):
   
   **Option A (Hard constraint)**: Add inequality constraint to optimizer
   - Advantage: Guarantees Feller satisfaction
   - Disadvantage: Causes calibration failure ~15% of the time
   - When would you choose this?

   **Option B (Soft penalty)**: Add penalty term λ_Feller · max(0, σ_v² - 2κθ)²
   - With λ = 10, compute the penalty for your parameters
   - Result: 95% of calibrations satisfy Feller, 5% violate by small amount
   - When would you choose this?

d) **Production decision**. Your calibration has:
   - Feller violation: F = -0.03
   - Fit quality: RMSE = 0.28 vol pts (good)
   - Parameter stability: σ(κ) = 0.32 (acceptable)
   - Greeks sanity check: ATM delta = 0.51 ✓, gamma = 0.019 ✓
   
   Would you accept this calibration or flag it? What if F = -0.15?

**Key Insight**: Small Feller violations (<0.05) are often acceptable in production if fit quality and stability are good. Large violations suggest model misspecification or extreme market conditions.

**Pitfall**: Enforcing hard constraints near the boundary can trap the optimizer and increase failure rates; prefer a soft penalty unless policy requires strict adherence.

---

**Exercise 23.3.3: Optimization Algorithm Selection for Production**
*Difficulty: ⭐⭐ Medium | Time: 25 minutes | Concepts: , *

**Context**: You're designing a production calibration system. Different scenarios require different optimizer choices.

**Optimizer Options**:
- **LM** (Levenberg-Marquardt): Best for least-squares with analytic Jacobian, ~30-50 iterations
- **L-BFGS-B**: Best for box-constrained problems with numerical gradients, ~40-60 iterations
- **DE + Local** (Differential Evolution): Global search, slow but robust, ~150 iterations

**Scenarios**:

a) **Morning calibration (9:00 AM)**:
   - You have previous day's parameters (good warm start)
   - Using finite differences for gradients (no AD library)
   - Need to finish before markets open (speed matters)
   - Expected success rate target: >95%
   
   **Which optimizer and why**? Consider: convergence speed, warm start compatibility, gradient requirements.

b) **Research mode (new model variant)**:
   - Testing Heston with time-varying parameters (8D problem)
   - Poor starting values (cold start, no SVI pre-fit)
   - Don't care about speed, need robustness
   - Willing to wait 10-15 seconds for global search
   
   **Which optimizer and why**? What's the fallback if even DE fails?

c) **Intraday update (2:30 PM)**:
   - Previous calibration was 3 hours ago (good warm start)
   - You built analytic gradients using JAX (fast AD)
   - Need ultra-fast update (< 2s) for trader dashboard
   - VIX hasn't changed much (stable regime)
   
   **Which optimizer and why**? How many iterations would you budget?

d) **Hybrid strategy** (from Section 23.3.2):
   ```
   1. SVI pre-fit → moment matching (0.5s)
   2. L-BFGS-B from θ_init for 50 iterations (2.5s)
   3. If RMSE > 0.5 vol pts: Retry with DE + LM (10s, rare)
   ```
   What's the expected success rate of this pipeline? When does step 3 trigger?

**Key Insight**: There's no single "best" optimizer. Production systems use different algorithms for different scenarios: warm starts favor L-BFGS-B, cold starts need DE, speed-critical updates use LM with AD.

---

**Exercise 23.3.4: Diagnosing Convergence Issues**
*Difficulty: ⭐⭐ Medium | Time: 30 minutes | Concepts: *

**Context**: It's 10:30 AM. Your Heston calibration is running, but convergence looks suspicious. You're watching the RMSE trajectory in real-time.

**RMSE Trajectory** (vol pts):
| Iteration | RMSE | κ | σ_v | Notes |
|-----------|------|---|-----|-------|
| 0 (init)  | 0.85 | 2.1 | 0.30 | SVI-derived starting point |
| 10        | 0.62 | 2.8 | 0.35 | Good progress |
| 20        | 0.58 | 3.1 | 0.38 | Slowing down |
| 30        | 0.57 | 3.1 | 0.38 | Minimal change |
| 40        | 0.57 | 3.1 | 0.38 | Stalled |
| 50        | 0.57 | 3.1 | 0.38 | No improvement |

**Questions**:

a) **Diagnose the convergence pattern**:
   - First 10 iterations: RMSE drops 0.23 vol pts (good progress)
   - Iterations 10-20: RMSE drops 0.04 vol pts (slowing)
   - Iterations 20-50: RMSE drops 0.01 vol pts (stalled)
   - What does this trajectory suggest? (See Section 23.3.5)

b) **Check gradient norms** (diagnostic output):
   - Iteration 30: ||∇f|| = 8.2e-4 (gradient norm)
   - Iteration 40: ||∇f|| = 7.9e-4 (barely changing)
   - Convergence tolerance: ||∇f|| < 1e-6
   - Are you stuck in a local minimum or just need more iterations?

c) **Evaluate the final calibration**:
   - Final RMSE = 0.57 vol pts
   - Production threshold: RMSE < 0.40 vol pts (acceptable), < 0.50 vol pts (yellow warning)
   - Is this calibration acceptable for production use?
   - What actions would you take? (Flag, retry, fallback to previous day?)

d) **Three debugging strategies**:
   
   **Option 1**: Add more iterations (try 100 total)
   - Likely outcome: Small improvement to 0.55 vol pts, still above threshold
   
   **Option 2**: Reset with tighter Feller penalty (λ = 20 instead of 10)
   - Rationale: Maybe optimizer is fighting Feller constraint
   - Check: Is Feller violated? F = 2(3.1)(0.042) - 0.38² = ?
   
   **Option 3**: Restart from different initialization (perturb θ_init by ±10%)
   - Rationale: Might be in wrong basin of attraction
   - Risk: Even slower convergence or worse fit
   
   Which would you try first? What's your escalation plan?

**Key Insight**: Plateauing RMSE above production thresholds (>0.40 vol pts) indicates either wrong local minimum, poor data quality, or model misspecification. Don't waste iterations on a bad calibration—diagnose and reset.

---

### **Section 23.4: Multi-Day Stability and Parameter Drift Controls**

**Exercise 23.4.1: Quantifying Parameter Drift**
*Difficulty: ⭐ Easy | Time: 20 minutes | Concepts: *

**Context**: Your Heston model has been running for a week. You're reviewing parameter stability before presenting to the desk head.

**5 days of κ values**: [2.1, 2.3, 2.0, 2.4, 2.2]

**Alert thresholds** (from Section 23.4.1):
- Δ_rel > 30%: Yellow (investigate)
- Δ_rel > 50%: Red (immediate action)
- σ_rolling > 0.5: Yellow, σ_rolling > 1.0: Red

**Questions**:

a) **Calculate daily relative changes**:
   - Day 2: Δ_rel = |2.3 - 2.1| / 2.1 = ?
   - Day 3: Δ_rel = |2.0 - 2.3| / 2.3 = ?
   - Continue for days 4, 5
   - Which day(s) trigger yellow alerts (>30%)?

b) **Compute rolling volatility**: σ_rolling = std([2.1, 2.3, 2.0, 2.4, 2.2])
   - Use sample std formula or calculate by hand
   - Does this exceed the 0.5 threshold?

c) **Compare to a stable calibration**:
   - Stable sequence: [2.1, 2.15, 2.12, 2.18, 2.14]
   - Compute σ_rolling for this sequence
   - Which calibration is more production-ready?

d) **Root cause diagnosis**. If you see large day-to-day jumps:
   - Data quality issue? (stale quote on day 3?)
   - Optimizer issue? (different local minima?)
   - Regime change? (check VIX changes)
   - What would you investigate first?

**Key Insight**: σ_rolling(κ) is as important as RMSE for production readiness. A model with σ(κ) = 0.3 and RMSE = 0.30 beats σ(κ) = 1.2 with RMSE = 0.25.

---

**Exercise 23.4.2: Matching Warm Start Strategy to Market Regime**
*Difficulty: ⭐⭐ Medium | Time: 25 minutes | Concepts: *

**Context**: You're configuring your calibration pipeline's regime detection module. Different market conditions need different warm start aggressiveness.

**Warm start strategies** (from Section 23.4.2):
- **Simple**: θ_init,t = θ_{t-1} (100% previous day)
- **EWMA**: θ_init,t = 0.7·θ_{t-1} + 0.3·θ_SVI,t (blend previous + SVI)
- **Regime-adaptive**: Dynamically adjust blend based on VIX change

**Market scenarios**:

a) **Stable market (June 2024)**:
   - VIX: 16-18 for 20 consecutive days
   - Smile shape: Consistent skew, minimal changes
   - RMSE: 0.27-0.29 vol pts range
   
   **Recommendation**: Which strategy? What's the expected σ(κ)?
   **Rationale**: Why prioritize stability over responsiveness here?

b) **Moderate volatility (March 2024)**:
   - VIX: 18-25, oscillating with FOMC meetings
   - Smile shape: Some shifts, but no major distortions
   - RMSE: 0.28-0.35 vol pts range
   
   **Recommendation**: Which strategy? What EWMA weight λ?
   **Trade-off**: How do you balance stability vs adapting to genuine changes?

c) **Crisis period (March 2020 COVID)**:
   - VIX: 25-82 (!), massive daily swings
   - Smile shape: Steep skew, fat tails, frequent inversions
   - RMSE: 0.35-0.55 vol pts, high uncertainty
   
   **Recommendation**: Which strategy? How often should you reset to SVI?
   **Rationale**: Why is yesterday's κ=2.1 probably wrong when VIX→80?

d) **Production decision tree**: Design thresholds for regime-adaptive switching:
   ```
   If |ΔVIX| < threshold_low  → Use simple warm start
   If threshold_low ≤ |ΔVIX| < threshold_high → Use EWMA  
   If |ΔVIX| ≥ threshold_high → Reset to SVI
   ```
   What threshold values would you choose? (Hint: See Section 23.4.2)

**Key Insight**: In stable markets, maximize parameter smoothness (simple warm start). In volatile markets, adapt quickly even if it means less stability (regime-adaptive or SVI reset).

---

**Exercise 23.4.3: Tuning Temporal Regularization**
*Difficulty: ⭐⭐ Medium | Time: 30 minutes | Concepts: *

**Context**: You're testing temporal regularization (λ_time) to reduce parameter volatility. You ran a 30-day backtest with different λ values.

**Backtest results** (SPX, 30 days):

| λ_time | σ(κ) | σ(ρ) | Avg RMSE | Days to adapt to 5-pt VIX jump | Max calibration time |
|--------|------|------|----------|--------------------------------|----------------------|
| 0.0    | 0.85 | 0.095 | 0.26 vol pts | 1 day (immediate) | 2.3s |
| 0.01   | 0.52 | 0.065 | 0.27 vol pts | 2 days | 2.5s |
| 0.05   | 0.28 | 0.038 | 0.29 vol pts | 4 days | 2.6s |
| 0.1    | 0.18 | 0.025 | 0.32 vol pts | 7 days (too slow) | 2.7s |

**Questions**:

a) **Interpret the stability-fit trade-off**:
   - λ = 0: Best fit (0.26 vol pts) but worst stability (σ(κ)=0.85)
   - λ = 0.1: Best stability (σ(κ)=0.18) but worst fit (0.32 vol pts)
   - Which matters more on a trading desk? Why?

b) **Evaluate responsiveness**:
   - λ = 0.01: Adapts in 2 days (good)
   - λ = 0.1: Adapts in 7 days (too slow)
   - Why is slow adaptation dangerous during regime breaks?
   - What happens to your Greeks if parameters lag market by 5 days?

c) **Production choice with constraints**:
   - **Requirement 1**: σ(κ) < 0.5 (stability target)
   - **Requirement 2**: RMSE < 0.35 vol pts (fit quality target)
   - **Requirement 3**: Adapt to regime breaks within 3 days
   
   Which λ satisfies all three? What if you can only satisfy two?

d) **Monitoring your choice**: You choose λ = 0.02 (between 0.01 and 0.05). How would you verify it's working?
   - Daily: Check σ(κ) vs 0.5 threshold
   - Weekly: Compare RMSE distribution to target
   - After VIX spikes: Measure adaptation lag
   - What would trigger you to adjust λ?

**Key Insight**: Recommended λ_time ≈ 0.01-0.02 balances stability (σ(κ)<0.5) with fit quality (RMSE<0.35) and reasonable responsiveness (2-3 days). Too high freezes parameters; too low allows excessive drift.

**Self-check**: Your choice should keep σ(κ) < ~0.5 and adapt within ≤ 3 days to a 5-pt VIX jump.

---

**Exercise 23.4.4: Designing a Multi-Tier Alert System**
*Difficulty: ⭐⭐⭐ Medium-Hard | Time: 30 minutes | Concepts: *

**Context**: You're building a monitoring dashboard for production. You need clear, actionable alert thresholds that don't cry wolf but catch real problems.

**Alert design principles** (from Section 23.4.4):
- **Green**: Normal operation, dashboard update only
- **Yellow**: Worth investigating, email quant team
- **Red**: Immediate action needed, Slack alert
- **Critical**: Page on-call quant, potential trading halt

**Current calibration state** (example day):
- RMSE = 0.38 vol pts (was 0.28 yesterday)
- κ: 2.1 → 2.9 (+38% single-day jump)
- σ_rolling(κ) = 0.48 (30-day rolling volatility)
- Feller: 2κθ - σ_v² = 0.02 (marginally satisfied)
- Greeks: ATM delta = 0.49 ✓, gamma = 0.021 ✓
- VIX: 18.5 → 21.2 (+2.7 pts, moderate shift)

**Questions**:

a) **Design single-day drift thresholds**:
   ```
   Yellow: Δ_rel > ??%
   Red: Δ_rel > ??%
   Critical: Δ_rel > ??%
   ```
   - Consider: κ jumped 38%. Yellow or red?
   - What if κ jumped 85%? What if it jumped 150%?
   - Hint: See Section 23.4.1 thresholds

b) **Design rolling volatility thresholds**:
   ```
   Yellow: σ_rolling > ??
   Red: σ_rolling > ??
   ```
   - σ(κ) = 0.48 is close to the line. Yellow or green?
   - What if σ(κ) = 1.2? What does this indicate?

c) **Design fit quality thresholds**:
   ```
   Yellow: RMSE > ?? vol pts
   Red: RMSE > ?? vol pts
   ```
   - RMSE = 0.38 vol pts (was 0.28). Yellow alert?
   - What if RMSE = 0.55 vol pts? Red or critical?

d) **Escalation decision for current state**:
   - RMSE: 0.38 (elevated but not terrible)
   - Parameter drift: Δ_rel = 38% (high but VIX justified it)
   - Rolling volatility: 0.48 (acceptable)
   - Feller: Barely satisfied but OK
   - Greeks: Passing sanity checks
   
   **Overall alert level**: Green, yellow, or red? Why?
   **Action**: Dashboard only, email team, or page on-call?
   **Follow-up**: What would you investigate tomorrow?

**Sample Alert Thresholds** (for comparison):
- **Yellow**: Δ_rel > 30%, RMSE > 0.40, σ_rolling > 0.50
- **Red**: Δ_rel > 50%, RMSE > 0.60, σ_rolling > 1.0, Feller < -0.05
- **Critical**: 3 consecutive failures, Greeks out of range, Δ_rel > 100%

**Key Insight**: Alert thresholds must balance sensitivity (catch problems) with specificity (avoid false positives). Too many yellow alerts and the team ignores them; too few and you miss real issues.

---

### **Section 23.5: Bates Model Overlay and Complexity Management**

**Exercise 23.5.1: Interpreting Jump Parameters**
*Difficulty: ⭐ Easy | Time: 20 minutes | Concepts: *

**Context**: Your Bates calibration converged successfully. Now you need to explain to the desk what these jump parameters mean in plain English.

**Calibrated Bates parameters** (jump component):
- λ = 1.5 jumps/year
- μ_J = -0.03 (mean log-jump)
- σ_J = 0.05 (jump size volatility)

**Questions**:

a) **Interpret the frequency**: λ = 1.5/year
   - On average, how often do jumps occur? (1 jump every X months)
   - In a typical year, how many jumps would you expect?

b) **Interpret the average jump**: μ_J = -0.03
   - Average jump size: e^{μ_J} - 1 ≈ μ_J (for small μ_J)
   - This is approximately -3%. What does negative mean for equities?

c) **Compute the typical jump range**: μ_J ± 2σ_J
   - 95% of jumps fall in: [-0.03 - 2(0.05), -0.03 + 2(0.05)] = [-0.13, +0.07]
   - In percentage terms: [-13%, +7%]
   - Why is downside larger than upside for equity jumps?

d) **Compare to Heston alone**. Heston can generate:
   - Continuous paths with correlation ρ creating skew
   - But limited tail fatness (Gaussian innovations)
   
   Jumps add:
   - Occasional large moves beyond diffusion
   - Better fit to OTM puts (crash hedging demand)
   
   When would jumps be most valuable? (Earnings, crisis, normal times?)

**Key Insight**: Jumps capture rare large moves that Heston's diffusion process can't match. λ ≈ 1-2/year is typical for broad indices; single-name earnings would use λ ≈ 4/year.

---

**Exercise 23.5.2: Model Selection with Stopping Rules**
*Difficulty: ⭐⭐⭐ Medium-Hard | Time: 35 minutes | Concepts: , *

**Context**: Your Heston model has been working well (RMSE = 0.28 vol pts), but OTM puts are consistently underpriced. You test Bates and need to make a production decision.

**Model Comparison** (30-day backtest):

| Model | Params | In-Sample RMSE | OOS RMSE | AIC | BIC | Calib Time | σ(λ) | Convergence |
|-------|--------|----------------|----------|-----|-----|------------|------|-------------|
| Heston | 5 | 0.28 vol pts | 0.32 vol pts | 1285 | 1310 | 2.5s | - | 95% |
| Bates | 8 | 0.22 vol pts | 0.28 vol pts | 1268 | 1305 | 4.5s | 0.42 | 92% |

**Stopping Rules** (from Section 23.5.4):
1. **OOS improvement > 10%**: (0.32-0.28)/0.32 = 12.5% ✓
2. **Parameter stability**: σ(parameters) < 2× Heston → σ(λ)=0.42 is acceptable ✓
3. **Calibration reliability**: Convergence > 90% → 92% ✓
4. **Computational budget**: Time < 10s → 4.5s ✓

**Questions**:

a) **Evaluate each stopping rule**:
   - Rule 1 (OOS): Bates improves by 12.5%. Does this exceed 10% threshold?
   - Rule 2 (Stability): Is σ(λ)=0.42 concerning? (Compare to Heston's σ(κ)=0.32)
   - Rule 3 (Reliability): 92% convergence vs 95% Heston. Significant difference?
   - Rule 4 (Speed): 4.5s is 80% slower than Heston. Acceptable?

b) **Analyze information criteria**:
   - AIC: Lower is better. Bates (1268) vs Heston (1285). Improvement = 17 units
   - BIC: Stricter penalty for complexity. Bates (1305) vs Heston (1310). Improvement = 5 units
   - BIC penalizes complexity more—still favors Bates but less strongly
   - What does this tell you about overfitting risk?

c) **Make the production decision**:
   - Do all 4 stopping rules pass? (Yes/No for each)
   - Would you upgrade to Bates?
   - If yes: What's your rollout plan? (Shadow mode, gradual, immediate?)
   - If no: What would need to change for you to upgrade?

d) **Monitor post-deployment**. You deploy Bates. What metrics should you track?
   - Jump contribution: λ(μ_J² + σ_J²) as % of total variance
   - Parameter stability: σ(λ), σ(κ), σ(σ_v) over 30 days
   - Fit quality: RMSE breakdown by strike region (OTM puts especially)
   - Rollback triggers: What would make you revert to Heston?

**Key Insight**: Bates passes all 4 stopping rules → justified upgrade. But production deployment requires shadow mode testing (2-4 weeks) and continuous monitoring of jump parameter stability.

**Decision cue**: If OOS improves ≥ 10% and all four rules pass, recommend Bates with a shadow-mode rollout; otherwise stick with Heston and revisit triggers.

---

**Exercise 23.5.3: Recognizing Overfitting**
*Difficulty: ⭐⭐⭐ Medium-Hard | Time: 30 minutes | Concepts: *

**Context**: Your Bates model is working well. Your colleague proposes adding time-varying jump intensity λ(t) to capture "improved dynamics." You're skeptical—sounds like overfitting.

**Test Results** (60-day backtest):

| Model | Params | In-Sample RMSE | OOS RMSE | σ(params) | Convergence | Time | AIC | BIC |
|-------|--------|----------------|----------|-----------|-------------|------|-----|-----|
| Bates | 8 | 0.22 | 0.28 | 0.48 | 92% | 4.5s | 1268 | 1305 |
| Bates+time-λ | 10 | 0.19 | 0.31 | 1.15 | 78% | 12.5s | 1275 | 1322 |

**Questions**:

a) **In-sample vs out-of-sample divergence**:
   - In-sample: Bates+time-λ improves by 14% (0.22→0.19)
   - Out-of-sample: Bates+time-λ degrades by 11% (0.28→0.31)
   - What does this divergence indicate? (Hint: Classic overfitting signature)

b) **Apply the 4 stopping rules**:
   ```
   Rule 1 (OOS): Improve by >10%? 
     → OOS degrades (0.28→0.31). FAIL ✗
   
   Rule 2 (Stability): σ(params) < 2× baseline?
     → 1.15 vs 0.48 = 2.4× worse. FAIL ✗
   
   Rule 3 (Reliability): Convergence > 90%?
     → 78% < 90%. FAIL ✗
   
   Rule 4 (Speed): Time < 10s?
     → 12.5s > 10s. FAIL ✗
   ```
   How many rules does Bates+time-λ violate?

c) **Diagnose why this fails**:
   - **2 extra parameters** (λ₀, λ₁ for time-varying) with only 66 data points
   - **Identification problem**: λ(t), κ, σ_v all affect term structure → highly correlated
   - **Instability**: σ(params) = 1.15 means parameters change wildly day-to-day
   - **Slow optimization**: 12.5s is 2.8× slower → too slow for intraday

d) **Explain to your colleague**: They argue "but in-sample fit improved 14%!" How would you respond?
   - In-sample fit always improves with more parameters (by construction)
   - Out-of-sample is the only honest measure of model quality
   - Parameter instability means Greeks will be unreliable
   - Calibration failures (22% of the time) are unacceptable for production
   
   **Bottom line**: Complexity for complexity's sake is harmful. Stop at Bates.

**Key Insight**: The stopping rules protect you from overfitting. When a more complex model fails multiple rules (especially Rule 1: OOS performance), resist the temptation to deploy it—no matter how good in-sample fit looks.

---

**Exercise 23.5.4: Quantifying Jump Contribution**
*Difficulty: ⭐⭐ Medium | Time: 25 minutes | Concepts: , *

**Context**: Your Bates calibration converged. Before deploying, you need to verify that jumps contribute meaningfully—not just fitting noise.

**Calibrated parameters**:
- **Heston part**: v₀ = 0.04, κ = 2.3, θ = 0.041, σ_v = 0.31, ρ = -0.69
- **Jump part**: λ = 1.2, μ_J = -0.025, σ_J = 0.048

**Questions**:

a) **Calculate jump variance contribution**:
   - Formula: Var_jump = λ(μ_J² + σ_J²)
   - Compute: 1.2 × ((-0.025)² + (0.048)²) = ?
   - Units: annualized variance

b) **Calculate total instantaneous variance**:
   - Total = v₀ + Var_jump
   - Compute: 0.04 + Var_jump
   - Convert to vol: √Total (in %)

c) **Compute jump contribution percentage**:
   - Jump fraction = Var_jump / (v₀ + Var_jump) × 100%
   - **Meaningful threshold**: >5% (otherwise jumps are negligible)
   - **Typical range**: 5-15% for broad indices
   - Does your calibration exceed 5%?

d) **Decision framework** (from Section 23.5.3):
   ```
   If jump_fraction < 5%:  Jumps are negligible → stick with Heston
   If 5% ≤ jump_fraction < 20%: Meaningful contribution → use Bates if stopping rules pass
   If jump_fraction > 20%: Very jump-dominated → may need different model (Kou, NIG)
   ```
   Where does your calibration fall? What's your recommendation?

e) **Sanity check the jump parameters**:
   - λ = 1.2 → ~1 jump per year (reasonable for SPX)
   - μ_J = -2.5% → small negative bias (equity crashes)
   - σ_J = 4.8% → moderate jump size (typical range: 2-10%)
   - Jump range: [-12.1%, +7.1%] at ±2σ_J
   - Do these parameters tell a coherent market story?

**Key Insight**: Jumps must contribute meaningfully (>5% of variance) to justify the added complexity. Degenerate calibrations with λ→0 or σ_J→0 indicate the model is trying to tell you: "Heston is sufficient."

---

### **Section 23.6: Multi-Asset Calibration Awareness**

**Exercise 23.6.1: Cross-Asset Correlation Intuition (Interview Prep)**
*Difficulty: ⭐ Easy | Time: 18 minutes | Concepts: *

**Context**: You're interviewing for a quant role. The interviewer asks about your awareness of multi-asset calibration challenges.

**Scenario**: SPX-EURUSD correlation

**Questions**:

a) **Economic intuition for negative correlation**:
   - SPX (US equity) up → US economy strong → USD strong → EURUSD down
   - Historical range: ρ ≈ -0.2 to -0.4
   - Why does this relationship matter for multi-national portfolios?

b) **Quanto option pricing impact**:
   - Quanto call on SPX with EUR payout: payoff in EUR, not USD
   - If ρ_SPX,EURUSD > 0 (positive): SPX up → EURUSD up → EUR payout worth more in USD terms
   - If ρ < 0 (negative): SPX up → EURUSD down → natural hedge effect
   - Which correlation assumption makes the quanto more valuable?

c) **Historical vs implied correlation**:
   - **Historical**: ρ = -0.30 (30-day realized from returns)
   - **Implied**: ρ = -0.25 (backed out from quanto option prices)
   - For pricing new quanto options: Use implied (forward-looking, market's view)
   - For risk management/hedging: Use blend or shorter-window historical (more recent)
   - Why does implied often differ from historical?

d) **Interview answer template**: "I'd use implied correlation from liquid quanto options when available because it reflects market expectations. If implied isn't available or unreliable, I'd use 30-60 day realized correlation with regular updates. For exotic products, I'd also stress-test across a range of correlations (±20%) to quantify model risk."

**Key Insight**: Cross-asset correlation is harder to estimate than individual vol surfaces. Use implied when available, stress-test broadly, and monitor correlation stability more frequently than single-asset parameters.

---

**Exercise 23.6.2: SABR vs SVI—When to Use Each (Interview Prep)**
*Difficulty: ⭐⭐ Medium | Time: 22 minutes | Concepts: *

**Context**: Your interviewer asks: "Why do FX desks use SABR but equity desks use SVI?"

**Asset class characteristics**:

a) **EURUSD options (FX)**:
   - Smile shape: Symmetric (smile, not skew)
   - Parameters needed: α (ATM vol), β (backbone), ρ (skew), ν (vol-of-vol)
   - Why symmetric? FX has no natural drift direction (can go up or down equally)
   
   **Model choice**: SABR
   - **Why?**: β parameter naturally handles symmetric smiles
   - β = 1 (lognormal) for FX is standard
   - 4 parameters, fast calibration, industry standard

b) **SPX options (equity)**:
   - Smile shape: Asymmetric skew (steep left wing, mild right wing)
   - Parameters needed: a (ATM), b (wings), ρ (skew), m (shift), σ (smoothness)
   - Why skewed? Leverage effect, crashophobia, puts in demand
   
   **Model choice**: SVI
   - **Why?**: ρ parameter controls asymmetry directly
   - Raw SVI handles steep skew better than SABR
   - 5 parameters, very flexible

c) **Quanto SPX call with EUR payout** (multi-asset):
   - Need: SPX vol surface + EURUSD vol surface + correlation
   - **SPX leg**: Use SVI (asymmetric equity skew)
   - **EURUSD leg**: Use SABR (symmetric FX smile)
   - **Correlation**: Calibrate from quanto options or use historical
   - **Integration**: Ensure both surfaces are arbitrage-free and consistent

d) **Interview answer**: "SABR is the FX standard because it naturally handles symmetric smiles with the β parameter—typically β=1 for lognormal FX. SVI is preferred for equities because its ρ parameter directly controls asymmetry, which is essential for steep negative skew. For quanto products, I'd use the appropriate model for each underlying (SVI for equity, SABR for FX) and calibrate correlation separately from liquid quanto options."

**Key Insight**: Model choice depends on smile shape. Symmetric → SABR (FX, rates). Asymmetric skew → SVI/Heston (equities). Don't force the wrong model just because it's familiar.

---

**Exercise 23.6.3: Multi-Asset Greeks and Risk Management**
*Difficulty: ⭐⭐ Medium | Time: 25 minutes | Concepts: *

**Context**: Your portfolio has both equity and FX options. You need to understand cross-asset Greeks for hedging.

**Product**: Quanto call option on SPX with EUR payout
- Payoff: max(S_T - K, 0) paid in EUR (not USD)
- Underlying: S = SPX (in USD), X = EURUSD exchange rate
- Value: V(S, X, σ_S, σ_X, ρ)

**Questions**:

a) **First-order Greeks**:
   - **Equity delta**: ∂V/∂S (sensitivity to SPX level)
   - **FX delta**: ∂V/∂X (sensitivity to EURUSD rate)
   - **Equity vega**: ∂V/∂σ_S (sensitivity to SPX vol)
   - **FX vega**: ∂V/∂σ_X (sensitivity to EURUSD vol)
   - **Correlation vega**: ∂V/∂ρ (sensitivity to SPX-EURUSD correlation)
   
   Which Greek is likely largest for an ATM quanto option?

b) **Cross-gamma**: ∂²V/∂S∂X
   - Measures how equity delta changes when FX moves
   - If ρ < 0: SPX up → EURUSD down → cross-gamma captures this interaction
   - Why does this matter for delta hedging?
   - Hint: Pure SPX delta hedge ignores FX risk

c) **Correlation risk scenario**:
   - Today: ρ = -0.30, your model prices quanto call at \$15
   - Tomorrow: ρ changes to -0.10 (less negative)
   - Impact: Quanto becomes more valuable (less natural hedge)
   - If ∂V/∂ρ = +30 (correlation vega), new price ≈ \$15 + 30×(0.20) = \$21
   - Why is correlation risk often larger than single-asset vega?

d) **Hedging strategy**:
   - **Naive**: Hedge with SPX futures only (ignores FX risk)
   - **Better**: Hedge with SPX futures + EURUSD forwards (covers deltas)
   - **Best**: Add correlation hedges (trade correlation swaps if available)
   - Why is multi-asset hedging more complex than single-asset?

**Key Insight**: Multi-asset portfolios have correlation risk that single-asset models miss. Cross-gamma and correlation vega can dominate P&L during regime changes. Always hedge both underlyings and stress-test correlation assumptions.

---

### **Comprehensive Exercises**

**Exercise 23.C.1: Design an End-to-End Production Calibration System**
*Difficulty: ⭐⭐⭐⭐ Hard | Time: 50 minutes | Synthesis: All concepts*

**Context**: You're the lead quant building a calibration system for an equity derivatives desk. Design the complete workflow from data ingestion to production monitoring.

**System Requirements**:
- **Underlyings**: SPX, NDX, and 10 single-name stocks
- **Frequency**: Daily overnight + 2 intraday updates
- **Speed**: < 5s per underlying
- **Reliability**: > 95% success rate
- **Stability**: σ(κ) < 0.5 for all underlyings

**Design Tasks**:

a) **Data Preparation Pipeline** (10 min):
   - **Step 1: Data ingestion**: Where do you get option quotes? (exchange feeds, vendor data)
   - **Step 2: Cleaning**: What checks? (PCP violations, calendar arbitrage, stale quotes)
   - **Step 3: Filtering**: What liquidity filters? (volume, OI, spreads—specify thresholds)
   - **Step 4: Time-of-day rules**: When NOT to calibrate? (9:30-10:00 AM, 3:45-4:00 PM)
   - **Fallback**: If filtering removes too many strikes (< 5 remaining), what do you do?

b) **Model Selection Strategy** (10 min):
   - **Heston baseline**: When is Heston sufficient? (RMSE < 0.40, skew < 8 vol pts)
   - **Bates upgrade triggers**: What indicators? (OTM put residuals, Jarque-Bera test, VIX regime)
   - **Decision frequency**: How often re-evaluate? (Weekly review, or event-driven)
   - **Per-underlying vs global**: Same model for all underlyings, or customize?
   - **Single-name considerations**: Earnings events need special handling (higher λ)

c) **Calibration Workflow** (10 min):
   ```
   1. Load previous day's parameters θ_{t-1}
   2. Check regime: |ΔVIX|, smile similarity
   3. SVI pre-fit (0.5s):
      - Slice-by-slice, multi-start (100 initial guesses)
      - Huber loss for robustness
   4. Parameter translation:
      - If regime stable: Warm start from θ_{t-1}
      - If regime moderate: EWMA blend
      - If regime break: SVI moment matching
   5. Heston calibration (2.5s):
      - Log-parameterization
      - L-BFGS-B, 50 iterations
      - Feller penalty λ=10
      - Temporal regularization λ=0.02
   6. Validation:
      - Check RMSE < 0.40 vol pts
      - Check Feller condition
      - Check Greeks sanity (delta ≈ 0.5 for ATM)
   7. If Bates needed:
      - Two-stage: fix (v₀, θ, ρ), optimize rest
      - Validate jump contribution > 5%
   ```
   What would you modify for intraday updates?

d) **Stability Monitoring Dashboard** (10 min):
   - **Panel 1 (Real-time)**:
     - Current parameters with sparklines (30-day history)
     - RMSE traffic light (green < 0.35, yellow < 0.50, red > 0.50)
     - Calibration status (success/failure, time, iterations)
   
   - **Panel 2 (Stability metrics)**:
     - Daily Δ_rel for each parameter (bar chart)
     - Rolling σ(κ), σ(ρ) with thresholds (line chart)
     - Parameter correlation heatmap (identify identification issues)
   
   - **Panel 3 (Fit quality)**:
     - RMSE by maturity (1M, 3M, 6M, 12M)
     - Residuals by strike region (OTM put, ATM, OTM call)
     - Worst-fit options table
   
   - **Panel 4 (Alerts)**:
     - Active alerts (yellow/red/critical) with context
     - Alert history (last 30 days)
     - Escalation log (who notified, when, resolution)
   
   What alert thresholds would you set?

e) **Failure Handling and Fallbacks** (10 min):
   - **Tier 1 failure** (optimization doesn't converge):
     - Retry with tighter Feller penalty (λ=20)
     - If still fails: Use previous day's parameters (mark as stale)
   
   - **Tier 2 failure** (RMSE > 0.60 vol pts):
     - Check data quality (PCP violations, stale quotes)
     - If data OK: Flag for manual review, use SVI-only Greeks temporarily
   
   - **Tier 3 failure** (3 consecutive days fail):
     - Page on-call quant (critical alert)
     - Consider model upgrade (Heston → Bates)
     - Manual intervention required
   
   - **Fallback strategy**:
     - Age limit on stale parameters: Max 8 hours
     - After 8 hours: Switch to SVI-only surface
     - Email desk head: "SPX calibration degraded mode"
   
   What would trigger a trading halt (stop quoting)?

**Deliverable**: Write a 1-page system design document covering all 5 components.

**Key Insight**: Production calibration is a system, not just an algorithm. Data quality, monitoring, and fallbacks are as important as the optimization itself.

**Scoring rubric (self-assess)**
- Excellent: Covers all 5 components with concrete thresholds, alerting, regime logic, SVI→Heston→Bates pipeline, and explicit fallbacks.
- Good: Most components addressed with reasonable thresholds; minor gaps in fallbacks or monitoring details.
- Needs work: Focuses on algorithms only; lacks thresholds, alerting, or fallback design.

---

**Exercise 23.C.2: Interview Scenario—Handling Intraday Calibration Failure**
*Difficulty: ⭐⭐⭐ Hard | Time: 35 minutes | Synthesis: Debugging + Production thinking*

**Context**: You're a quant on the equity derivatives desk. It's 2:00 PM. Traders are actively quoting. Your real-time calibration system fails.

**Failure Details**:
- **Underlying**: SPX
- **Last successful calibration**: 11:00 AM (3 hours ago)
- **Current attempt**: Heston fails after 80 iterations, RMSE plateaued at 0.72 vol pts
- **Market context**: VIX jumped from 18 → 24 in last hour (FOMC announcement)
- **Trader impact**: Greeks are stale, bid-ask spreads widening, desk losing edge

**Time-Boxed Response** (act fast, you have 10 minutes to restore service):

a) **Immediate triage** (2 min):
   - Check system logs: What error? (Convergence failure? NaN in CF? Bounds violated?)
   - Check market data: Any stale quotes? PCP violations? Missing strikes?
   - Check regime: VIX +6 pts → major shift, warm start likely wrong basin
   - **Decision**: Fallback to previous params or force SVI reset?

b) **Short-term fix** (3 min):
   - **Option 1**: Use 11:00 AM parameters (3 hours stale)
     - Pros: Stable Greeks, fast (immediate)
     - Cons: Mispriced by ~0.3-0.5 vol pts given VIX move
     - Trader impact: Slightly worse quotes but can keep quoting
   
   - **Option 2**: Force SVI-only calibration (skip Heston)
     - Pros: SVI converges fast (99.5% success), captures new smile
     - Cons: Greeks less reliable (no dynamics), vega hedging harder
     - Trader impact: Better pricing, but hedge ratios uncertain
   
   - **Option 3**: Reset to SVI moment matching, retry Heston with tighter regularization
     - Pros: Best of both worlds if it works
     - Cons: Takes 3-4 minutes, might still fail
     - Trader impact: 3-4 min outage (desk stops quoting)
   
   **What do you choose and why**?

c) **Root cause diagnosis** (3 min):
   - **Hypothesis 1**: VIX spike caused regime break, warm start in wrong basin
     - Check: Was λ_mix = 0 (pure warm start)? Should have been λ=1.0 (SVI reset)
     - Fix: Tune regime thresholds (reduce threshold_high from 5 to 4 VIX pts)
   
   - **Hypothesis 2**: Data quality issue (stale quote or PCP violation)
     - Check: Run data validation on current snapshot
     - Fix: Tighten filters or add real-time PCP checks
   
   - **Hypothesis 3**: Optimizer hitting Feller constraint repeatedly
     - Check: Is 2κθ - σ_v² << 0 in logs?
     - Fix: Increase Feller penalty from λ=10 to λ=20
   
   Which hypothesis would you investigate first?

d) **Long-term prevention** (2 min):
   - **System improvement 1**: Better regime detection
     - Add FOMC calendar awareness (pre-flag event days)
     - Use shorter VIX lookback (5-min changes vs daily)
   
   - **System improvement 2**: Faster fallbacks
     - Pre-compute SVI backup every 30 minutes (ready to deploy instantly)
     - Keep last 3 successful Heston calibrations in cache
   
   - **System improvement 3**: Proactive monitoring
     - Alert on VIX moves > 3 pts intraday (yellow flag)
     - Alert on plateau detection (RMSE flat for 20 iterations → early abort)
   
   - **Process improvement**: Weekly calibration postmortem
     - Review all failures from past week
     - Adjust thresholds based on failure patterns
   
   What would you propose to your manager?

**Interview Scoring Rubric**:
- **Excellent**: Fast triage, correct short-term fix, insightful root cause, concrete prevention plan
- **Good**: Reasonable fix, partially correct diagnosis, some prevention ideas
- **Poor**: Slow response, panic, no clear action plan

**Key Insight**: Production failures require calm, systematic debugging: (1) Triage and restore service immediately, (2) Diagnose root cause afterward, (3) Implement prevention for next time. Speed matters—traders can't wait 30 minutes for you to debug.

---

**Exercise 23.C.3: Model Upgrade Decision—Heston → Bates**
*Difficulty: ⭐⭐⭐⭐ Hard | Time: 45 minutes | Synthesis: All sections*

**Context**: You're presenting to the desk head. Your Heston model has been production-stable for 6 months, but you're seeing signs it may need an upgrade.

**Observable signals** (last 30 days):
- Short-term (1M) skew: Steepened from 6 → 9 vol pts
- OTM put (95% strike) residuals: Consistently +0.4 vol pts (underpriced)
- VIX regime: More frequent spikes (3 spikes > 5 pts vs 1 in prior 6 months)
- Heston RMSE: Increased from 0.28 → 0.36 vol pts
- Trader complaints: "Model is systematically underpricing crash hedges"

**Your Task**: Build evidence-based case for (or against) upgrading to Bates.

a) **Gather statistical evidence** (15 min):

   **Test 1: Fat tail analysis**
   - Jarque-Bera test on daily SPX returns (last 60 days)
   - Null hypothesis: Returns are normal
   - If p-value < 0.01 → reject normality → fat tails present
   - Compute excess kurtosis: Kurt - 3
   - SPX typically has Kurt ≈ 6-8 (vs 3 for normal)
   - **Interpretation**: Do jumps explain the fat tails?

   **Test 2: Heston residual analysis**
   - Plot residuals by strike region (OTM put, ATM, OTM call)
   - **Pattern**: Systematic +0.4 vol pts on OTM puts → Heston can't fit left wing
   - **Cause**: Steep skew (9 vol pts) beyond what ρ alone can generate
   - **Bates solution**: Jumps create additional left-wing steepness

   **Test 3: AIC/BIC model comparison**
   - Calibrate both models on 30-day sample
   - Compute AIC = 2k - 2log(L), BIC = k·log(n) - 2log(L)
   - Lower values indicate better model (penalizing complexity)
   - **Expected**: Bates AIC/BIC lower if jumps are justified

   **Test 4: Out-of-sample validation** (most important)
   - Hold out 20% of strikes (entire maturities)
   - Calibrate on 80%, test on 20%
   - Heston OOS RMSE = 0.38, Bates OOS RMSE = 0.32
   - Improvement = (0.38-0.32)/0.38 = 15.8%
   - **Threshold**: Need > 10% improvement to justify complexity ✓

   What evidence would you present to the desk head?

b) **Risk-benefit analysis** (10 min):

   **Benefits of Bates**:
   - Better fit to OTM puts: RMSE 0.36 → 0.28 (22% improvement)
   - More accurate crash hedge pricing (fix trader complaints)
   - Captures fat tails better (jumps vs diffusion)
   - OOS validation shows 15.8% improvement ✓

   **Costs/Risks of Bates**:
   - 3 additional parameters: Identification risk (λ, κ, σ_v correlated)
   - 80% slower: 2.5s → 4.5s calibration (still < 10s budget ✓)
   - Parameter stability: σ(λ) = 0.42 vs σ(κ) = 0.32 (acceptable)
   - Convergence: 92% vs 95% for Heston (slightly lower but > 90% ✓)

   **Production readiness checklist** (from Section 23.5.4):
   - ✓ OOS improvement > 10%: 15.8%
   - ✓ Parameter stability acceptable: σ(λ) = 0.42
   - ✓ Convergence > 90%: 92%
   - ✓ Calibration time < 10s: 4.5s
   
   **All 4 rules pass** → Upgrade is justified

c) **Rollout plan** (10 min):

   **Phase 1: Shadow mode** (2 weeks)
   - Run Bates in parallel with Heston (don't use for trading yet)
   - Compare daily: RMSE, parameter stability, Greeks differences
   - Monitor: Jump parameter evolution, Feller satisfaction, convergence rate
   - **Exit criteria**: 90%+ convergence, σ(λ) < 0.5, no major Greek discontinuities

   **Phase 2: Pilot deployment** (1 week)
   - Switch SPX to Bates (highest liquidity, easiest to monitor)
   - Keep other underlyings on Heston (gradual rollout)
   - Monitor trader feedback: Are quotes better? Any hedge breaks?
   - **Rollback trigger**: If RMSE > Heston for 3 consecutive days

   **Phase 3: Full deployment** (2 weeks)
   - Extend to NDX, then high-volume single-names
   - Keep low-volume names on Heston (not worth complexity)
   - Update documentation, runbooks, alert thresholds
   - Train desk on interpreting jump parameters

   **Phase 4: Ongoing monitoring** (indefinite)
   - Weekly review: Jump contribution %, parameter stability
   - Monthly: OOS validation, compare to Heston baseline
   - Quarterly: Full backtest, consider further improvements

   **Total timeline**: 5-6 weeks from decision to full deployment

d) **Presentation to desk head** (10 min):

   **Slide 1: Problem statement**
   - "Heston is underpricing OTM puts by 0.4 vol pts"
   - "Short-term skew (9 vol pts) exceeds what diffusion can capture"
   - "Traders losing edge on crash hedges"

   **Slide 2: Evidence**
   - Jarque-Bera: p < 0.01 → fat tails present
   - OOS validation: Bates improves 15.8%
   - AIC/BIC: Both favor Bates

   **Slide 3: Risk assessment**
   - All 4 stopping rules pass ✓
   - Slower (4.5s) but within budget
   - Slightly lower convergence (92% vs 95%) but acceptable

   **Slide 4: Rollout plan**
   - 2-week shadow mode (validate safely)
   - 1-week SPX pilot (test with highest liquidity)
   - 2-week full rollout (extend to all names)
   - Rollback plan ready (single config flip)

   **Slide 5: Expected impact**
   - Improved OTM put pricing → better quotes
   - More accurate Greeks → better hedging
   - Higher trader confidence → capture more flow

   **Recommendation**: Approve Bates upgrade with staged rollout

   How would you handle objections? ("Sounds risky..." "What if it fails?")

**Key Insight**: Model upgrades require evidence-based decision-making: statistical tests, OOS validation, risk assessment, and careful rollout. The 4 stopping rules protect against premature complexity. Shadow mode de-risks deployment. Always have a rollback plan.

---

## Solutions

- [Solutions Part A](../solutions/ch23_solutions_a.md)
- [Solutions Part B](../solutions/ch23_solutions_b.md)

---

## References

- Gatheral, *The Volatility Surface: A Practitioner's Guide* — SVI, smiles, and calibration intuition.
- Gatheral & Jacquier, *Arbitrage-Free SVI Volatility Surfaces* (2014) — SVI variants and no-arbitrage constraints.
- Heston, “A Closed-Form Solution for Options with Stochastic Volatility…” (1993) — baseline stochastic volatility model.
- Kahl & Jäckel (2006) and Lord & Kahl (2010) — stable Heston characteristic function evaluation and log-branch handling.
- Carr & Madan (1999) — FFT-based pricing from characteristic functions.
- Bates (1996) — stochastic volatility with jumps (Bates model) and calibration motivation.

---

<a id="quick-reference-card-chapter-23-equity-model-calibration-playbooks"></a>

## 📋 Quick Reference Card — Chapter 23: Equity Model Calibration Playbooks

### 🎯 Five Must-Knows

1. **Vega-Weighted Objective**: $\min_\theta \sum_i w_i \left(\sigma_i^{\text{mkt}} - \sigma_i^{\text{model}}(\theta)\right)^2$, where $w_i = V_i / \sum_j V_j$ (with $V_i$ denoting option vega)  
   Weights by market sensitivity; ensures ATM options (largest vega) dominate fit → See [§23.1.2](#section-23-1-2-vega-weighted-objectives)

2. **SVI Parameterization**: $w(k) = a + b[\rho(k - m) + \sqrt{(k - m)^2 + \sigma^2}]$, where $w(k)$ is the per-slice variance representation (we use $w(k) \approx \sigma_{impl}^2(k)$ so $\sigma_{impl} = \sqrt{w}$; standard SVI uses $w = \sigma^2 T$)  
   Five parameters $(a, b, \rho, m, \sigma)$ fit a smile slice; pre-fit SVI provides robust Heston initialization → See [§23.2](#section-232-svi-pre-fit-and-parameter-translation-)

3. **Heston Calibration Tactics**: Fit characteristic function $\phi_T(u) = \mathbb{E}[\exp(iu \ln S_T)]$ to option prices via FFT  
   Default optimizer is L-BFGS-B in log-space (LM with analytic Jacobian or DE+LM as a global-search fallback); key challenge: correlation $\rho$ and vol-of-vol $\sigma_v$ are often weakly identified → See [§23.3](#section-233-heston-calibration-tactics-and-impleme)

4. **Parameter Stability**: Track $\max_i |\theta_i(t) - \theta_i(t-1)| / \theta_i(t-1) \lt 30\\%$ day-over-day (yellow flag)  
   Enforce Tikhonov regularization $\lambda \lVert \theta - \theta_{\text{prior}} \rVert^2$; reject unstable calibrations → See [§23.4](#section-234-multi-day-stability-and-parameter-drif)

5. **Bates Model Complexity**: Heston + jump component $J \sim N(\mu_J, \sigma_J^2)$ with intensity $\lambda$  
   Upgrade only if the incremental benefit is material (e.g., wings/short-dated fit), OOS validation supports it, and parameters remain stable → See [§23.5](#section-235-bates-model-overlay-and-complexity-man)

---

### ⚠️ Three Common Pitfalls

1. **Over-weighting OTM options**: Equal weights give noise equal say as signal  
   → **Fix**: Use vega-weighting or liquidity filters; exclude strikes with bid-ask > 20%

2. **Ignoring parameter drift**: Calibrated parameters jump 50% day-over-day due to overfitting  
   → **Fix**: Add Tikhonov regularization $\lambda \lVert \theta - \theta_{t-1} \rVert^2$; flag drift > 30% (yellow) / > 50% (red); see §23.4.1 thresholds

3. **Premature model complexity**: Adding jumps to Heston without justification  
   → **Fix**: Require 4 stopping rules (§23.5.4): AIC improvement, OOS validation, parameter stability, production cost/benefit

---

### 💡 Three Interview Questions

1. **How would you diagnose and fix an unstable Heston calibration where ρ and σ_v jump wildly day-over-day?**  
   **Answer**: Diagnose by checking parameter confidence intervals (likely overlapping) and the optimizer’s correlation structure (ρ–σ_v trade-offs are common). Fix by: (a) anchoring one parameter (e.g., fix ρ to a prior band), (b) adding Tikhonov regularization to penalize drift, (c) using a strike/maturity set that improves identification, or (d) reducing model complexity (e.g., use a surface/local-vol fallback if Heston won’t stabilize).

2. **Why does the Heston model often fail to fit the equity skew as well as SABR? How do you handle this in production?**  
   **Answer**: Heston has symmetric vol-of-vol dynamics; equity skew is often more asymmetric (steep downside). Fixes: (a) use Bates (add left-tail jump), (b) use time-dependent parameters $\theta(t)$, (c) hybrid approach (Heston for exotics, SABR for vanilla if better fit), or (d) accept ~5-10% worse fit as cost of diffusion-only model.

3. **When would you reject a calibration result even if the objective function value improved?**  
   **Answer**: Reject if: (a) parameter drift > 30-50% from prior day without market regime change (yellow / red thresholds in §23.4.1), (b) parameters hit bounds (e.g., $\sigma_v$ at max), (c) confidence intervals overlap zero (non-identified), (d) OOS validation deteriorates despite in-sample improvement (overfitting), or (e) Greeks behave unrealistically (negative gamma, non-monotonic vol term structure).

---

### ✓ Two Production Checks

1. **Calibration Convergence**: Optimizer should converge in 30-60 iterations with final gradient norm < 1e-6 (>100 iterations is a red flag — see §23.3.2 typical-performance numbers and the §23.3.8 trajectory)  
   If no convergence: suspect poor initialization, ill-conditioned problem, or conflicting constraints

2. **Parameter Bounds Validation**: All Heston parameters should be interior to bounds (not at limits)  
   If $\sigma_v$ or $\kappa$ hit bounds: model is over-parameterized for available data; consider fixing parameters

---

### 🔗 Related Chapters

- [Ch 21: Stochastic Volatility Models](ch21_stochastic_volatility_models.md) — Heston, SABR theory underlying calibration
- [Ch 22: Volatility Surface Engineering](ch22_volatility_surface_engineering.md) — SVI parameterization provides calibration target
- [Ch 31: Numerical Methods](ch31_numerical_methods_and_applied_mathematics.md) — Optimization theory and regularization techniques

---

**Document Version**: 4.0 (Math/notation/arithmetic correctness pass; SVI ATM-vs-min, Heston CF in β−d form, Bates SDE notation, SABR ν, Feller arithmetic, equity-FX drift, ξ→σ_v harmonization)  
**Last Updated**: May 3, 2026  
**Status**: ✅ Ready for implementation  
**Target Audience**: MFE/PhD students preparing for quantitative finance roles  
**Estimated Completion Time**: 30-35 pages, 8-10 weeks of study  
**Key Addition**: Section 23.6 provides interview-ready multi-asset awareness while maintaining equity focus
