# Chapter 22: Volatility Surface Engineering (SVI) for Production

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 21](ch21_stochastic_volatility_models.md) | [Ch 23 →](ch23_equity_model_calibration_playbooks.md) | [💡 Solutions A](../solutions/ch22_solutions_a.md) · [Solutions B](../solutions/ch22_solutions_b.md)

**⏱️ Reading Time**: 3-5 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐⭐☆☆ (arbitrage constraints need care)
- Mathematical: ⭐⭐☆☆☆ (mostly applied, not heavy proofs)
- Implementation: ⭐⭐⭐⭐☆ (complex production code)
- Production: ⭐⭐⭐⭐⭐ (mission-critical system with many edge cases)

**🎯 Career Relevance**: 
- **Quant Researcher**: Important - Need to understand surface arbitrage for exotic pricing
- **Quant Trader**: Essential - Daily vol surface construction and Greeks management
- **Quant Developer**: Essential - Will build and maintain surface construction systems
- **Model Risk**: Important - Validate arbitrage-free surfaces and monitor surface quality

**Prerequisites**: 
- Ch 11: Black-Scholes formula (inverting prices to implied vols)
- Ch 12: Greeks (especially vega for hedging)
- Ch 21: Stochastic volatility and surface concepts

**After this chapter, you can claim on your CV**:
- "Built arbitrage-free volatility surfaces using SVI parameterization with butterfly and calendar spread constraints"
- "Implemented production volatility surface system with intraday refresh, guards, and monitoring dashboards"

---

## Table of Contents

- [Fast Path (10 minutes)](#fast-path-10-minutes)
- [Chapter Overview](#chapter-overview)
  - [Who this is for / What you'll build](#who-this-is-for-what-youll-build)
  - [Notation (used throughout)](#notation-used-throughout)
  - [Volatility surface, smile, skew: definitions](#volatility-surface-smile-skew-definitions)
- [Chapter Roadmap](#chapter-roadmap)
- [22.1: Market Conventions and Quoting](#section-22-1-market-conventions-and-quoting)
  - [22.1.1: Strike vs Moneyness Conventions](#section-22-1-1-strike-vs-moneyness-conventions)
  - [22.1.2: Delta-Based Quoting (FX, Some Equity)](#section-22-1-2-delta-based-quoting-fx-some-equity)
  - [22.1.3: Premium vs Vol Quoting](#section-22-1-3-premium-vs-vol-quoting)
  - [22.1.4: Dividends and Forward Adjustments](#section-22-1-4-dividends-and-forward-adjustments)
- [22.2: SVI Parameterizations (Raw, Natural, JW)](#section-22-2-svi-parameterizations-raw-natural-jw)
  - [22.2.1: Raw SVI Parameterization](#section-22-2-1-raw-svi-parameterization)
  - [22.2.2: Natural SVI Parameterization](#section-22-2-2-natural-svi-parameterization)
  - [22.2.3: SVI-JW (Jump-Wing) Parameterization](#section-22-2-3-svi-jw-jump-wing-parameterization)
  - [22.2.4: Fitting Strategy and Optimization](#section-22-2-4-fitting-strategy-and-optimization)
- [22.3: No-Arbitrage Constraints and Repair](#section-22-3-no-arbitrage-constraints-and-repair)
  - [22.3.1: Butterfly Arbitrage (Static, Strike Space)](#section-22-3-1-butterfly-arbitrage-static-strike-space)
  - [22.3.2: Calendar Arbitrage (Time-Strike Space)](#section-22-3-2-calendar-arbitrage-time-strike-space)
  - [22.3.3: Roger Lee Bounds (Extreme Strikes)](#section-22-3-3-roger-lee-bounds-extreme-strikes)
  - [22.3.4: Arbitrage Detection Checklist](#section-22-3-4-arbitrage-detection-checklist)
  - [22.3.5: Surface Repair Algorithms](#section-22-3-5-surface-repair-algorithms)
- [22.4: Cross-Sectional Fit → Surface Interpolation](#section-22-4-cross-sectional-fit-surface-interpolation)
  - [22.4.1: Within-Slice Interpolation (Strike Direction)](#section-22-4-1-within-slice-interpolation-strike-direction)
  - [22.4.2: Wing Extrapolation (Far OTM)](#section-22-4-2-wing-extrapolation-far-otm)
  - [22.4.3: Time Interpolation (Building (K,T) Surface)](#section-22-4-3-time-interpolation-building-kt-surface)
  - [22.4.4: Full 2D Surface Smoothing](#section-22-4-4-full-2d-surface-smoothing)
- [22.5: Sticky-Delta vs Sticky-Strike](#section-22-5-sticky-delta-vs-sticky-strike)
  - [22.5.1: Theoretical Background](#section-22-5-1-theoretical-background)
  - [22.5.2: Implementation for Scenario Analysis](#section-22-5-2-implementation-for-scenario-analysis)
  - [22.5.3: Empirical Diagnosis](#section-22-5-3-empirical-diagnosis)
- [22.6: Intraday Surface Updates, Guards, and Fallbacks](#section-22-6-intraday-surface-updates-guards-and-fallbacks)
  - [22.6.1: Intraday Refresh Workflow](#section-22-6-1-intraday-refresh-workflow)
  - [22.6.2: Guards and Alerts](#section-22-6-2-guards-and-alerts)
  - [22.6.3: Fallback Scenarios](#section-22-6-3-fallback-scenarios)
  - [22.6.4: Quality Dashboard](#section-22-6-4-quality-dashboard)
- [Production Checklist: Daily Surface Build](#production-checklist-daily-surface-build)
  - [Data Quality & Preparation](#data-quality-preparation)
  - [SVI Fitting](#svi-fitting)
  - [Arbitrage Checks](#arbitrage-checks)
  - [Surface Interpolation](#surface-interpolation)
  - [Sticky Dynamics](#sticky-dynamics)
  - [Production Workflow](#production-workflow)
  - [Validation & Monitoring](#validation-monitoring)
  - [Documentation](#documentation)
- [Summary](#summary)
  - [What You've Learned](#what-youve-learned)
  - [Key Production Numbers (From Real Examples)](#key-production-numbers-from-real-examples)
  - [The Production Mindset](#the-production-mindset)
  - [What You Can Do Now](#what-you-can-do-now)
  - [Next Steps](#next-steps)
- [Quick Reference Card](#quick-reference-card-chapter-22-volatility-surface-engineering-svi)
- [References](#references)
- [Exercises](#exercises)
  - [Section 22.1: Market Conventions (Basic → Intermediate)](#section-22-1-market-conventions-basic-intermediate)
  - [Section 22.2: SVI Parameterizations (Intermediate → Advanced)](#section-22-2-svi-parameterizations-intermediate-advanced)
  - [Section 22.3: Arbitrage Constraints (Intermediate → Advanced)](#section-22-3-arbitrage-constraints-intermediate-advanced)
  - [Section 22.4: Surface Interpolation (Intermediate → Advanced)](#section-22-4-surface-interpolation-intermediate-advanced)
  - [Section 22.5: Sticky Dynamics (Advanced)](#section-22-5-sticky-dynamics-advanced)
- [Solutions](#solutions)

---


## Fast Path (10 minutes)

- **Represent the surface in the right coordinates**: prefer total variance $w(k,T)=\sigma_{BS}^2(k,T) T$ as a function of log-moneyness `k = log(K/F)` and maturity $T$.
- **Fit per maturity slice, then enforce time consistency**: calibrate SVI parameters slice-by-slice (or jointly), then enforce calendar monotonicity of $w(k,T)$ across expiries.
- **Treat arbitrage checks as hard QA gates**: butterfly (density non-negative), calendar (variance non-decreasing in $T$), and wing growth (Lee bounds) are not “nice-to-have”.
- **Interpolation is where most production bugs hide**: strike interpolation is usually safer than time interpolation; always re-check arbitrage after interpolation/extrapolation.
- **Greeks matter as much as RMSE**: a surface can “fit” prices but still produce unstable or biased delta/vega in the ATM region.
- **Plan for intraday reality**: noisy quotes, stale data, missing slices, and vendor outages happen—build guards, fallbacks, and versioning from day one.
- **Sticky rules are scenario assumptions**: sticky-strike vs sticky-delta is not a theorem; it’s an explicit modeling choice that materially changes VaR and hedging.

---

## Chapter Overview

Every morning, trading desks face the same critical challenge: building a clean, arbitrage-free implied volatility surface from messy market data. Even small static-arbitrage violations can translate into material P&L drift once you compute Greeks or trade size, and a poorly constructed surface leads to unstable hedges and model risk.

This chapter provides a production-ready playbook for volatility surface engineering using the SVI (Stochastic Volatility Inspired) parameterization. We'll show you how to transform raw market quotes into robust, mathematically sound surfaces that can handle real-world data messiness while maintaining arbitrage-free properties.

**Why This Matters**: In production, surface construction isn't just mathematics—it's a mission-critical system that must work reliably under pressure. When the market moves 5% in 10 minutes during earnings season, your surface must remain stable and arbitrage-free. When data feeds go down, you need fallback strategies. When parameters jump suspiciously, you need guards to catch it.

---

### Who this is for / What you'll build
- Practitioners who need a reliable, arbitrage-free implied volatility surface during live markets.
- You will build an SVI-based surface with explicit no-arbitrage checks, intraday guards, and versioning/rollback suitable for production deployment.

### Notation (used throughout)
- Forward: F = S·exp((r−q)T)
- Log-moneyness: k = log(K/F)
- Total implied variance: w(k,T) = σ²_BS(k,T)·T
- Raw SVI parameters: a (level), b (slope), ρ (skew), m (shift), σ (curvature)

### Volatility surface, smile, skew: definitions

<a id="section-22-2-implied-vol-surface"></a>

The **implied volatility surface** is the market’s way of quoting a whole grid of option prices in a normalized form. You can think of it as:
- $\sigma_{impl}(K,T)$ (implied vol by strike and maturity), or
- $w(k,T)=\sigma_{impl}^2(k,T) T$ (total variance by log-moneyness and maturity),
depending on what’s more convenient for interpolation and arbitrage checks.

<a id="section-22-2-volatility-smile-skew"></a>
<a id="section-22-3-volatility-smile"></a>

Fix a maturity $T$. The **smile** is the cross-section $K\mapsto\sigma_{impl}(K,T)$ (or `k -> w(k,T)`). In equities it is usually *asymmetric*, which traders often call **skew**.

<a id="section-22-2-volatility-skew"></a>

**Skew** roughly means “OTM puts trade at higher implied vol than OTM calls” (a steeper left wing than right wing), reflecting downside tail risk and spot–vol coupling.

<a id="section-22-3-explaining-smile"></a>

Why does a smile exist at all? Common explanations (you don’t need to commit to exactly one to engineer a surface):
- **Stochastic volatility / leverage effect** (equities: vol tends to rise when spot falls).
- **Jumps / crash risk** (fat tails increase OTM option values).
- **Discrete dividends / carry effects** (shift forwards and reshape short-dated smiles).
- **Supply/demand and hedging flows** (persistent demand for downside protection).

## Chapter Roadmap

```
[Market Data] → [22.1: Conventions & Quoting]
                  ↓
              [Strike/Delta/Premium conversion]
                  ↓
              [22.2: SVI Parameterizations] ← [Raw/Natural/JW forms]
                  ↓
              [Fit to market quotes]
                  ↓
              [22.3: Arbitrage Constraints] → [Butterfly/Calendar/Lee]
                  ↓                            ↓
              [Violations?] → YES → [Repair algorithms] → [22.3.5]
                  ↓ NO
              [22.4: Surface Interpolation]
                  ↓
              [Strike interpolation + Time interpolation]
                  ↓
              [22.5: Sticky Dynamics] → [Strike/Delta/β estimation]
                  ↓
              [Scenario analysis ready]
                  ↓
              [22.6: Production Workflow]
                  ↓
              [Intraday refresh + Guards + Fallbacks]
                  ↓
              [Published Surface] → [QA Dashboard] → [Monitoring]
```

**Flow Summary**: 
1. **Input**: Raw market quotes (strikes, deltas, premiums) from exchanges
2. **Normalize** (22.1): Convert to consistent log-moneyness framework
3. **Fit** (22.2): Calibrate SVI parameters (5 params per slice)
4. **Validate** (22.3): Check and repair arbitrage violations
5. **Interpolate** (22.4): Build continuous (K,T) surface
6. **Dynamics** (22.5): Apply sticky rules for scenario analysis
7. **Deploy** (22.6): Production workflow with guards and monitoring
8. **Output**: Arbitrage-free surface ready for Greeks, pricing, and risk

---

**Concept Map: SVI Vol Surface & Arbitrage Constraints**

This map shows how to build arbitrage-free implied volatility surfaces using SVI parameterization with enforced no-arbitrage conditions.

```
                    MARKET DATA (Messy & Incomplete)
               (Option prices → Implied vols by strike/maturity)
                              |
                              ↓
              ══════════════════════════════════════════
                    DATA CLEANING & FILTERING
              ══════════════════════════════════════════
                              |
      - Remove stale quotes (time since last update)
      - Filter wide bid-ask spreads (configurable; % of mid or vol points)
      - Exclude illiquid strikes (open interest / volume; configurable)
      - Check put-call parity violations
                              |
                              ↓
              ══════════════════════════════════════════
                    SVI PARAMETERIZATION
               (Per Maturity Slice: Total variance w)
              ══════════════════════════════════════════
                              |
      Raw SVI:  w(k) = a + b{ρ(k-m) + √[(k-m)²+σ²]}
                              |
      where: k = log(K/F) (log-moneyness)
             w = σ²_impl · T (total implied variance)
                              |
      Parameters: (a, b, ρ, m, σ) — 5 per maturity
                              |
              ┌───────────────┴───────────────┐
              |                               |
        ECONOMIC MEANING:           GEOMETRIC MEANING:
              |                               |
      a: ATM variance level         m: ATM location (skew center)
      b: Overall smile amplitude    σ: Smile width parameter
      ρ: Skew (correlation)         Shape: U or skewed smile
              |                               |
              └───────────────┬───────────────┘
                              |
                              ↓
              ══════════════════════════════════════════
                    ARBITRAGE CONSTRAINTS
              ══════════════════════════════════════════
                              |
      ┌───────────────────────┼───────────────────────┐
      |                       |                       |
      ↓                       ↓                       ↓
  STATIC NO-ARB          CALENDAR ARB            BUTTERFLY ARB
  (Per Maturity)         (Across Maturities)     (Within Maturity)
      |                       |                       |
      ↓                       ↓                       ↓
  a + bσ√(1-ρ²) ≥ 0     w(k,T₁) ≤ w(k,T₂)      g(k) ≥ 0
  (Variance ≥ 0)         for T₁ < T₂             (Density ≥ 0)
      |                  (No time travel)         |
      ↓                       |                   ↓
  b(1+|ρ|) ≤ 2              ↓                g(k) := (1 - k·∂w/∂k
  (Lee tail bound)   ∂w/∂T ≥ 0 everywhere        /(2w))² - ¼(∂w/∂k)²
      |              (Positive calendar)          · (1/w + ¼) + ½·∂²w/∂k² ≥ 0
      |                       |                   |
      └───────────────────────┼───────────────────┘
                              |
                              ↓
              ══════════════════════════════════════════
                    CALIBRATION WORKFLOW
              ══════════════════════════════════════════
                              |
      For each maturity T_j:
        1. Fit Raw SVI to market IVs (min squared error)
        2. Check static constraints (a, b bounds)
        3. If violated → Repair (project to feasible set)
        4. Check butterfly arbitrage (g(k) ≥ 0 dense grid)
        5. If violated → Repair (smooth or adjust params)
                              |
      Across maturities:
        6. Check calendar arbitrage (w monotone in T)
        7. If violated → Adjust (increase later T, or smooth)
                              |
                              ↓
        OUTPUT: Arbitrage-free SVI params (a,b,ρ,m,σ) per T
                              |
                              ↓
              ══════════════════════════════════════════
                    SURFACE INTERPOLATION
              ══════════════════════════════════════════
                              |
      Between maturities: Interpolate SVI parameters
        - Linear in (a, b, ρ, m, σ)? → Simple but risky
        - Or: Linear in total variance w(k,T) → Safer
                              |
      Outside quoted strikes: Extrapolation
        - Use SVI wings: w(k) ~ a + b|k-m| for large |k|
        - Ensures no arbitrage at tails
                              |
                              ↓
              PRODUCTION SURFACE: σ²(k,T) for all k,T
                              |
                              ↓
              ══════════════════════════════════════════
                    INTRADAY MONITORING
              ══════════════════════════════════════════
                              |
      On a fixed cadence (or event-driven):
        - Recalibrate SVI from live quotes
        - Check parameter stability (relative to recent history)
        - If a large jump → alert and investigate (data vs market move)
        - Greeks stability: Δ, Γ, Vega should be continuous
                              |
      Fallback strategies:
        - If calibration fails → Use previous surface
        - If market stale → Freeze surface (don't update)
        - If extreme move → Widen arbitrage tolerances temporarily
                              |
                              ↓
              ══════════════════════════════════════════
                    STICKY DYNAMICS
                (How does surface move with spot?)
              ══════════════════════════════════════════
                              |
      ┌─────────────────────┴─────────────────────┐
      |                                           |
  STICKY-STRIKE                          STICKY-DELTA
  (Fixed strike K)                       (Fixed moneyness K/S)
      |                                           |
  IV(K,T) unchanged                     IV(Δ,T) unchanged
  when S moves                          when S moves
      |                                           |
  Example:                              Example:
  K=\$100 put keeps                      90% put (Δ=-0.1) keeps
  same IV if S: 100→105                 same IV if S: 100→105
      |                                 (now K=\$105)
      ↓                                           ↓
  Used for:                             Used for:
  - Short-dated options                 - Long-dated options
  - Near-term events                    - Structural skew
      |                                           |
      └─────────────────────┬─────────────────────┘
                            |
              Reality: Interpolation between both!
              Sticky-strike for T < 1 month
              Sticky-delta for T > 6 months
              Blend in between
```

**Key Insights**:

1. **Why SVI?** (vs other parameterizations):
   - 5 parameters per maturity (parsimonious)
   - Explicitly arbitrage-free if constraints enforced
   - Popular practitioner choice (see Gatheral 2004 and later work)
   - Robust to data noise

2. **The Three No-Arbitrage Conditions**:
   ```
   Static:     Ensures variance > 0 and bounded wings
   Calendar:   w(k,T) increasing in T (can't time-travel)
   Butterfly:  Density ≥ 0 (no negative probabilities)
   ```

3. **Calibration vs Arbitrage Trade-off**:
   - Pure least-squares fit → May violate arbitrage
   - Pure arbitrage-free → May misfit market badly
   - Solution: Regularized objective with hard constraints

4. **Production Gotchas**:
   - ⚠️ Check arbitrage on DENSE grid (not just market strikes)
   - ⚠️ Extrapolation matters: OTM wings affect risk
   - ⚠️ Parameter jumps → Greeks discontinuity → hedging P&L noise
   - ⚠️ Sticky dynamics: Need both strike & delta rules

5. **When SVI Fails** (Know the Limits):
   - Extreme events: IV skew may not be smooth
   - Earnings/dividends: Discrete jumps in term structure
   - Illiquid underlyings: Wide quotes → poor fit
   - Solution: Add manual overrides, use local vol as fallback

6. **Operational constraint**:
   - Surface construction is a pipeline (data → fit → QA → publish). Whatever you build must reliably meet your refresh cadence, and it must fail safely (fallback/versioning) when data or optimization goes bad.

**Interview Angles**:
- "How do you ensure vol surface is arbitrage-free?" → SVI with enforced constraints
- "What's a butterfly arbitrage?" → Negative risk-neutral density (∂²C/∂K² < 0), equivalently g(k) < 0 in implied-vol coordinates
- "Sticky-strike vs sticky-delta?" → Short-dated vs long-dated behavior

---

<a id="section-22-1-market-conventions-and-quoting"></a>
<a id="section-22-1-market-conventions"></a>

## 22.1: Market Conventions and Quoting

**Figure 22.1**: SPX Implied Volatility Surface (Motivation)
```
[3D Surface Plot]
- X-axis: Strike (K) from 0.8 to 1.2 moneyness
- Y-axis: Time to expiry (T) from 1W to 1Y
- Z-axis: Implied volatility (σ) from 15% to 35%
- Shows: Volatility smile (skew to downside), term structure (increasing with T)
- Highlights: Surface smoothness requirements, arbitrage-free regions
```
*This chapter teaches you how to build and maintain this surface every day in production.*

<a id="section-22-1-1-strike-vs-moneyness-conventions"></a>

### 22.1.1: Strike vs Moneyness Conventions

**Problem**: Market quotes strikes differently across asset classes. We need a unified framework for surface construction.

**Why do surfaces need to be arbitrage-free?** Because static arbitrage violations create mechanical “free lunch” trades. Even small violations can become materially costly once you scale notionals or compute/hedge Greeks, so production systems treat them as hard rejects.

**Intuition**: Moneyness normalizes across spot levels, making surfaces comparable as markets move. Log-moneyness is the natural coordinate system for volatility models because it's translation-invariant.

**Mathematics**:

- **Absolute strike**: K (dollars, basis points, etc.)
- **Moneyness**: m = K/S or m = K/F (forward)  
- **Log-moneyness**: k = log(K/F) where F = S·exp((r-q)T)
- **Delta as strike proxy**: ∆ = N(d₁) for calls, -N(-d₁) for puts

**Example**: SPX 5500 strike vs 100% moneyness vs 0 log-moneyness vs 50∆
- Current spot: S = 5500
- Forward (1M, r=5%, q=1.5%): F = 5500·exp((0.05-0.015)·(1/12)) = 5516
- Moneyness: m = 5500/5516 = 0.997
- Log-moneyness: k = log(5500/5516) = -0.003
- Delta (σ=20%): ∆ = N(d₁) ≈ 0.50

**Finance**: Why log-moneyness is translation-invariant (useful for surface fitting)
- As spot moves from S₀ to S₁, log-moneyness shifts by log(S₁/S₀)
- Surface shape preserved under spot moves
- Natural for stochastic volatility models

**Pitfalls**: 
- Forward calculation requires correct dividend treatment
- Delta depends on vol (circular for quoting)
- Different markets use different conventions (equity vs FX vs rates)

**Cross-Refs**: Ch 11 (Black-Scholes d₁/d₂), Ch 21 (volatility surface)


<a id="section-22-1-2-delta-based-quoting-fx-some-equity"></a>

### 22.1.2: Delta-Based Quoting (FX, Some Equity)

**Conventions**: 
- FX: 25∆ risk reversal, 25∆ butterfly
- Equity: 25∆ puts, 50∆ (ATM), 25∆ calls

**Mathematics**:
- **Premium-adjusted delta** (spot or forward)
- **Solving for strike from delta**: iterative (vol depends on strike, strike on vol)
- **Newton-Raphson for K given ∆**:

```
K_{n+1} = K_n - (∆(K_n) - ∆_target) / (∂∆/∂K|_{K_n})
```

For the **simple/unadjusted** Black–Scholes call delta $\Delta = N(d_1)$, the derivative is:
```
∂∆/∂K = - φ(d₁) / (K·σ·√T)
```
This derivative is negative in $K$ and stabilizes Newton updates. For the **premium-adjusted** (FX-quanto) call delta $\Delta_{pa} = (K/F) N(d_2)$, the derivative is different — pick the formula matching your market's quoting convention before iterating.

**Detailed Example**: EUR/USD 1M 25∆ put strike calculation

**Given**:
- Spot: S = 1.1000 (USD per EUR — standard EUR/USD quote)
- Time to expiry: T = 1/12 year (1 month)
- USD interest rate: r_USD = 5% (domestic / quote-currency rate)
- EUR interest rate: r_EUR = 3% (foreign / base-currency rate)
- Implied volatility (initial guess): σ = 10%
- Target delta: ∆_target = -0.25 (put, negative by convention)

**Step 1: Calculate forward**
```
F = S·exp((r_USD - r_EUR)·T)
  = 1.1000·exp((0.05 - 0.03)·(1/12))
  = 1.1000·exp(0.02/12)
  = 1.1000·exp(0.001667)
  = 1.1000·1.001668
  = 1.1018
```
(Higher USD rate ⇒ EUR forward trades at a premium to spot in USD-per-EUR terms.)

**Step 2: Solve for strike K at target delta**
- Define the put delta in the premium-adjusted forward convention as $\Delta_{pa}^{put} = -(K/F) N(-d_2)$ and solve for K such that ∆_put(K) = -0.25 using a robust root finder.
- With the inputs above and σ = 10% as the quote for the 25∆ put, the numerical solve yields:
  - **K ≈ 1.0806** (converged to 1e-6 against F ≈ 1.1018)
  - **Check**: $\Delta_{pa}(K=1.0806) \approx -0.2500$ ✓

💡 **Implementation Note**: In production, prefer a bracketing solver (e.g., Brent) over naked Newton for stability, especially under wide smiles, tiny vega, or poor initial guesses.

**Pitfalls**: 
- Premium-adjusted vs simple delta
- Spot delta vs forward delta
- Iterative convergence issues with wide smiles


<a id="section-22-1-3-premium-vs-vol-quoting"></a>

### 22.1.3: Premium vs Vol Quoting

**Why do traders quote in vol rather than price?** Because implied volatility is more stable and comparable across strikes and maturities. A \$2 option price means nothing without knowing the strike and spot level, but 25% vol immediately tells you something about market expectations.

**Premium quoting**: Bid/ask in dollars or percent
**Vol quoting**: Bid/ask in implied vol (%)

**Conversion**: Black-Scholes formula inverts premium → vol using numerical methods (Newton-Raphson, Brent's method)

**Mathematics**:
- Given option price C and parameters (S, K, T, r), solve for σ:
  ```
  C(σ) = BS(S, K, T, r, σ)
  ```
- Newton-Raphson iteration:
  ```
  σ_{n+1} = σ_n - (BS(σ_n) - C_mkt) / Vega(σ_n)
  ```
- Convergence depends on vega and the initial guess; add robust stopping criteria and fall back to bracketing if Newton stalls

**Example**: SPY 1M 100 strike (ATM) put quoted at \$2.50 / \$2.75
- Spot: \$100, Strike: \$100, T=30d, r=5%, q=1.5%
- Bid premium: \$2.50 → σ_bid ≈ 23.2%
- Ask premium: \$2.75 → σ_ask ≈ 25.4%
- Premium spread: \$0.25 (≈ 9.5% relative)
- Vol spread: ≈ 2.2 vol points (≈ 9.0% relative)
- **Key insight**: at-the-money premium and vol spreads are roughly comparable in *relative* terms because vega is large at ATM; the vol-space relative spread becomes meaningfully *wider* than premium-space relative spread for OTM options where vega falls off fast.

**Finance**: Why vol quoting is preferred
- Vol is scale-invariant (works across spot levels)
- Vol surfaces are smoother than price surfaces
- Vol space is more intuitive for traders ("25 vol" is universally understood)
- Standardizes comparison across underlyings

**Pitfalls**: 
- Bid/ask spreads wider in vol space for OTM options (vega effect)
- Numerical inversion can fail for deep OTM/ITM (use robust methods)
- Multiple solutions possible for extreme parameters (check convergence)

<a id="section-22-1-4-dividends-and-forward-adjustments"></a>

### 22.1.4: Dividends and Forward Adjustments

**Discrete dividends**: Stock drops by dividend amount
**Continuous yield**: Forward F = S·exp((r-q)T)
**Realized vs expected dividends**: Market quotes forward, not spot

**Example**: AAPL with quarterly dividends; SPY with continuous yield
- AAPL: Discrete dividends on ex-div dates
- SPY: Continuous yield q ≈ 1.5% (dividend yield)
- Forward calculation must account for timing

**Pitfalls**: 
- Corporate actions (splits, special dividends)
- Dividend forecast errors
- Ex-div dates and time decay


---

### 🎯 Interview Checkpoint — Section 22.1: Market Conventions and Quoting

**Quick Questions** (2-3 minutes each):
1. **Recall**: What is log-moneyness k and why do we use it instead of strike K?
2. **Concept**: Explain delta conventions: premium-adjusted vs unadjusted, spot vs forward delta.
3. **Application**: How do you convert from delta quote to strike for equity options?

**Whiteboard Challenge** (5-7 minutes):
- Given 25-delta put quoted at 18% vol for SPX (S=4500, F=4520, T=0.25), solve for strike K.
- Hint: Use Black-Scholes delta formula, solve iteratively (or Newton-Raphson).

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

<a id="section-22-2-svi-parameterizations-raw-natural-jw"></a>

## 22.2: SVI Parameterizations (Raw, Natural, JW)

<a id="section-22-2-1-raw-svi-parameterization"></a>

### 22.2.1: Raw SVI Parameterization

**Problem**: Need functional form for σ²_BS(k) that fits market smiles with just 5 parameters per slice.

**How do we handle missing slices?** We'll see that SVI provides a robust framework for interpolation and extrapolation, but we need careful arbitrage checks to ensure the resulting surface remains valid.

**Intuition**: Linear + square-root captures smile shape efficiently. The SVI formula combines a linear term (for skew) with a square-root term (for curvature) to match observed volatility patterns.

**Mathematics**:

<a id="section-22-5-svi-parameterization"></a>

**SVI formula** (Gatheral 2004, equation 3.20):
```
w(k) = a + b{ρ(k-m) + √[(k-m)² + σ²]}
```
where w(k) = σ²_BS(k)·T is total implied variance


**Parameters**:
- a: overall level (ATM variance for m=0, ρ=0)
- b: slope (controls skew amplitude)  
- ρ ∈ (-1,1): skew direction (negative for equity)
- m: minimum location (ATM shift)
- σ > 0: smile curvature (controls wings)

**Properties**:
- Continuous and smooth for all k
- Linear tails with wing-specific slopes: left/put wing slope s₋ = b(1-ρ), right/call wing slope s₊ = b(1+ρ)
- ATM: w(0) = a + b(−ρ·m + √(m² + σ²))
- Skew: ∂w/∂k|_{k=0} = b[ρ − m/√(m² + σ²)] (≈ bρ when |m| ≪ σ)

**Analytic gradients** (for fast fitting):
```
∂w/∂a = 1
∂w/∂b = ρ(k-m) + √((k-m)² + σ²)
∂w/∂ρ = b·(k-m)
∂w/∂m = b·[-ρ - (k-m)/√((k-m)² + σ²)]
∂w/∂σ = b·[σ/√((k-m)² + σ²)]
```
Use chain rule to obtain ∂σ/∂θ if minimizing in implied vol space.


**Example (toy)**: 1Y slice calibration
- Data: ~10–12 strikes around ATM (e.g., 90%–110% moneyness)
- Fit: a=0.042, b=0.18, ρ=-0.65, m=0.05, σ=0.15
- Diagnostics: residuals are within bid/ask for the liquid region; butterfly scan on a dense k-grid passes; record the “trusted strike range” used for the fit (so consumers know what was actually anchored to quotes).

**Figure 22.2**: Raw SVI Fit to SPX 1Y Slice (with the toy parameters above)
```
[2D Plot: Implied Vol vs Log-Moneyness]
- Market quotes: 11 blue dots (with error bars = bid-ask spread)
- SVI fit: smooth red curve through the points
- X-axis: k = log(K/F) from -0.30 to +0.30 (wide enough to display the smile minimum and the linear tails)
- Y-axis: σ_BS (implied vol)
- Annotations (computed directly from the toy params a=0.042, b=0.18, ρ=-0.65, m=0.05, σ=0.15):
  - ATM total variance w(0) ≈ 0.076 (so σ_ATM = √(w(0)/T) ≈ 27.6% at T=1Y)
  - Smile minimum at k* ≈ 0.178 with w_min ≈ 0.0625 (so σ at minimum ≈ 25%); well outside the liquid quote band [-0.15, +0.15]
  - Linear-tail asymptotics beyond the liquid quote band; left/put wing slope b(1-ρ) ≈ 0.297, right/call wing slope b(1+ρ) ≈ 0.063
```

💡 **Key Intuition**: Why linear tails? Large moves are rare, smile extrapolation matters for exotics. SVI's linear tail behavior matches market intuition: extreme strikes have predictable volatility behavior, crucial for pricing barrier options and digitals.

**Finance**: Why linear tails? Large moves are rare, smile extrapolation matters for exotics

**Pitfalls**:
- Parameter uniqueness: multiple local minima
- Stability: small data changes → large parameter changes  
- Calendar arbitrage: unconstrained fit can violate ∂w/∂T ≥ 0


---

> **💡 Interview Spotlight — What is SVI and why use it in production?**
>
> **🎯 60-Second Answer**: **SVI (Stochastic Volatility Inspired)** is a 5‑parameter parametric smile for **total variance** $w(k,T)=\sigma_{BS}^2(k,T) T$ as a function of log‑moneyness `k = log(K/F)`. For each expiry it gives a smooth curve with linear wings, which makes it practical for production: fit a small number of parameters, then apply hard no‑arbitrage QA gates (butterfly/calendar/wing growth) before publishing.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. Coordinates: `k = log(K/F)` and $w(k)=\sigma_{BS}^2(k) T$.
> 2. Raw SVI (per expiry): $w(k)=a+b [\rho(k-m)+\sqrt{(k-m)^2+\sigma^2}]$.
> 3. Wing slopes (SVI asymptotics):
>    - as $k\to+\infty$: $w(k)\sim b(1+\rho) k$
>    - as $k\to-\infty$: $w(k)\sim b(1-\rho) |k|$
>    (Lee bounds constrain these slopes.)
> 4. Minimum: $k^\star=m-\rho\sigma/\sqrt{1-\rho^2}$ and $w_{\min}=a+b\sigma\sqrt{1-\rho^2}$ (useful to enforce $w\ge 0$).
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Why not just use cubic splines?  
>   **A**: Splines oscillate in wings and can violate arbitrage; SVI has controlled tails and explicit arb-free constraints
> - **Q**: How do you handle multiple expiries?  
>   **A**: Fit SVI per slice, then check calendar arbitrage (w₂ ≥ w₁ for all k)
> - **Q**: What's the biggest failure mode?  
>   **A**: Calendar arbitrage violations (3M vs 6M slices cross) if you fit independently—need sequential fitting
>
> **✓ Sanity Checks** (do this at the board):
> - Basic constraints: $b\ge 0$, $|\rho|\lt 1$, $\sigma\gt 0$.
> - Wing growth (derive from Lee + SVI asymptotics): enforce $b(1+\rho)\le 2$ and $b(1-\rho)\le 2$.
> - Non-negativity: require $w_{\min}=a+b\sigma\sqrt{1-\rho^2}\ge 0$.
>
> **⚠️ Production Gotcha**: SVI objectives can have local minima. Use warm starts + a small multi‑start set, and monitor parameter stability across days.

---

<a id="section-22-2-2-natural-svi-parameterization"></a>

### 22.2.2: Natural SVI Parameterization

**Problem**: Raw SVI parameters not directly interpretable for calibration.

**Mathematics**:

**Reparameterization** (Gatheral & Jacquier 2014):
```
w(k) = ∆ + ω/2{1 + ζρ(k-μ) + √[(ζ(k-μ)+ρ)² + (1-ρ²)]}
```

- ∆: ATM total variance
- ω: overall vol-of-vol (controls total curvature)
- ζ: slope (directly controls skew)
- ρ: correlation (negative for equity)
- μ: ATM shift

**Advantages**:
- More stable calibration (parameters better separated)
- Direct interpretation via stochastic-vol analogy
- Better for initialization (guess from ∆, skew)

**Conversion**: Natural ↔ Raw via explicit formulas

**Example**: Same SPX data, natural parameters: ∆=0.042, ω=0.25, ζ=0.35, ρ=-0.70, μ=0.05

**Pitfalls**: Still need constraints for arbitrage-free surface


---

> **💡 Interview Spotlight — How do you interpret SVI parameters in production?**
>
> **🎯 60-Second Answer**: In raw SVI, **a** sets the variance level, **b** scales the wings, **ρ** tilts the smile (skew direction), **m** shifts the center, and **σ** controls curvature around the minimum. In production, you care less about “typical values” and more about whether the fit is stable and whether it passes hard no‑arbitrage checks.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. Start with raw SVI formula: w(k) = a + b[ρ(k-m) + √((k-m)² + σ²)]
> 2. Identify parameter roles: a = vertical level, b = amplitude, ρ = skew, m = center shift, σ = wing smoothness
> 3. Compute wing slopes: left/put wing $s_- = b(1-\rho)$, right/call wing $s_+ = b(1+\rho)$. Lee bounds imply $s_-\le 2$ and $s_+\le 2$.
> 4. Check minimum: k* = m - ρσ/√(1-ρ²), verify w(k*) = a + bσ√(1-ρ²) ≥ 0
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: What if the optimizer returns $b\lt 0$ or $|\rho|\ge 1$?  
>   **A**: Treat it as a constraint violation / bad fit; tighten constraints, re‑initialize, or drop suspect quotes.
> - **Q**: How do you set parameter bounds in the optimizer?  
>   **A**: Use broad box bounds to keep the search stable, then enforce the real economics via constraints (wing slopes, $w_{\min}\ge 0$, and butterfly/calendar checks).
>
> **✓ Sanity Checks** (do this at the board):
> - Verify $w_{\min}\ge 0$ and wing slopes $s_-\le 2, s_+\le 2$.
> - Don’t stop at parameter‑level checks: also sample the fitted smile on a grid and run butterfly/calendar scans.
>
> **⚠️ Production Gotcha**: Extrapolation is model risk. Raw SVI has linear wings, so extrapolating far beyond the liquid strike range can create large differences in exotic prices/Greeks. Always (i) tag the “trusted strike range” used in calibration, (ii) stress the wings with alternative extrapolations, and (iii) consider a dedicated wing model or constraints when you truly need far‑OTM behavior.

---

<a id="section-22-2-3-svi-jw-jump-wing-parameterization"></a>

### 22.2.3: SVI-JW (Jump-Wing) Parameterization

**Problem**: Need explicit no-arbitrage conditions on parameters.

**Mathematics**:

**JW form** (Gatheral & Jacquier 2014): JW reparameterizes the raw SVI slice using five trader-friendly quantities at maturity $T$:
- $v_t = w(0)/T = \sigma_{BS}^2(0,T)$: the ATM implied variance.
- $\psi_t$: ATM skew (the slope of the smile at $k=0$ in implied-vol-vs-$k$ space).
- $p_t$: left (put-wing) slope of total variance, $p_t = b(1-\rho)$.
- $c_t$: right (call-wing) slope of total variance, $c_t = b(1+\rho)$.
- $\tilde v_t$: minimum total variance per unit time (sometimes written $v_{\min,t} = w_{\min}/T$).

These give direct economic meaning to each parameter: $v$ levels the ATM, $\psi$ tilts the smile, $p,c$ control the two wings, and $\tilde v$ pins down the minimum (and so the no-arbitrage positivity constraint). Implementations differ in exact symbols (some sources use other letters); in production we emphasize enforcing the induced constraints on tail slopes and positivity rather than memorizing one specific symbol set.

with **explicit no-arbitrage constraints**:
- Wing-slope (Lee tail bound): b_t(1 + |ρ_t|) ≤ 2 (a necessary tail condition; full butterfly arbitrage still requires $g(k) \ge 0$ on a dense k-grid — see §22.3.1)
- Slice positivity at the smile minimum k*:
  ```
  w_min = a_t + b_t·σ_t·√(1-ρ_t²) ≥ 0
  k* = m_t - ρ_t·σ_t/√(1-ρ_t²)
  ```
  (raw form; equivalent conditions exist in JW variables)
- Calendar (between slices t₁ < t₂):
  - ∂w/∂T ≥ 0 for all k
  - Requires constraints on (v, b, ω, ζ, ρ) across time

**Advantages**:
- Explicit arbitrage conditions (easier to enforce)
- Natural parameterization for term structure
- Jump-wing intuition (short-term behavior)

**Implementation**:
- Fit slice-by-slice with JW constraints
- Enforce calendar constraints via sequential fit
- Use box constraints in optimizer

**Example (toy)**: full surface (multiple expiries)
- Slice-by-slice fit with JW-style constraints, then a sequential calendar pass, yields a surface that passes both within-slice and across-slice checks.

**Pitfalls**:
- More complex than raw SVI
- Constraints can make fit tight (higher RMSE)
- Need careful initialization for global optimum


<a id="section-22-2-4-fitting-strategy-and-optimization"></a>
<a id="section-22-5-svi-calibration"></a>

### 22.2.4: Fitting Strategy and Optimization

**Objective function**:

**Weighted least squares**:
```
J(θ) = Σ_i w_i [σ_model(k_i; θ) - σ_mkt,i]²
```
- Weights: w_i = 1/(bid-ask spread)² or vega-based
- Minimize in vol space (not price) for interpretability

**Robust losses** (production): Huber or Tukey biweight to downweight outliers

**Regularization**:
- Penalize large parameters: J_reg = J + λ||θ||²
- Penalize parameter changes: J_reg = J + λ||θ - θ_prev||²

**Constraints**:
- Box constraints: b > 0, -1 < ρ < 1, σ > 0 (raw)
- JW no-arbitrage: b(1 + |ρ|) ≤ 2

**Optimizer choices**:
- Levenberg-Marquardt (local, gradient-based)
- Differential Evolution (global, derivative-free)
- Sequential Quadratic Programming (for constraints)

**Multi-start strategy**:
- Use previous day's parameters as warm start
- Add a few perturbations / alternative initializations
- Pick the best candidate by objective *and* QA gates
- Anchor strategy: fix ATM point (w_ATM, slope) from liquid quotes, fit remaining parameters around anchor to stabilize

**Example (toy)**: what multi-start is protecting you from
- Warm-start converges quickly when yesterday’s surface is a good initializer.
- A few alternative starts can land in different local minima (different parameters with similar fit, or visibly worse fit).
- Choose the candidate that (i) fits the liquid region within bid/ask, (ii) passes butterfly/calendar/wing-growth checks, and (iii) produces stable Greeks around ATM.
- If the warm-start fails hard, fall back to randomized or ATM-anchored initializations.

💡 **Production Tip**: Always run multi-start calibration (or warm-start with fallbacks). Single starts can get stuck in local minima and produce unstable fits; the extra compute is usually worth the robustness.

**Pitfalls**:
- Local minima: don’t trust a single start; check sensitivity to initialization.
- Overfitting: avoid “chasing noise” in illiquid strikes; weight by liquidity and use robust losses.
- Stability: monitor day-to-day parameter drift, but allow genuine regime shifts; use relative-to-recent thresholds rather than hard-coded constants.
- Warm-starts can fail: always have a fallback initializer set.


---

> **💡 Interview Spotlight — When does SVI calibration fail?**
>
> **🎯 60-Second Answer**: SVI calibration fails when (1) the smile shape isn’t well captured by a 5‑parameter curve (kinks/double‑humps), (2) the input quotes are illiquid/noisy (optimizer fits noise), (3) optimization lands in a bad local minimum, or (4) independently fitted slices violate calendar monotonicity. Production fixes are: robust quote filtering/weighting, multi‑start + warm‑start with fallbacks, and hard no‑arbitrage QA gates before interpolation/publishing.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. **Model shape mismatch**: sharp kinks / multi-modal smiles can’t be represented well by raw SVI.
> 2. **Data-driven instability**: sparse/illiquid quotes + wide bid/ask → parameters jump because the optimizer is fitting noise.
> 3. **Optimization failure**: different initializations land in different minima → inconsistent parameters/Greeks.
> 4. **Across-expiry inconsistency**: independent slice fitting can create $w(k,T_2)\lt w(k,T_1)$ at some $k$ → calendar arbitrage (often triggered by one stale/outlier quote).
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: What do you do if SVI can't fit the smile?  
>   **A**: Use SVI-JW with tighter constraints, or switch to local vol (Dupire) for complex smiles
> - **Q**: How many strikes do you need for reliable fit?  
>   **A**: You need enough *liquid* strikes to identify five parameters. If you only have a handful, treat the fit as under-determined: anchor to ATM, regularize, reduce degrees of freedom, or widen the trusted range only with explicit model-risk flags.
> - **Q**: How do you detect local minima?  
>   **A**: Compare objective/residual structure across several starts; if you get materially different solutions, you have a local-minima/stability problem.
>
> **✓ Sanity Checks** (Do This at the Board):
> - Fit quality relative to bid/ask (don’t overfit illiquid points).
> - Parameter stability relative to recent history (but allow genuine market moves).
> - Residual shape (systematic residual patterns usually mean model mismatch or bad quoting conventions).
>
> <a id="section-22-2-vega-across-surface"></a>
>
> **⚠️ Production Gotcha**: A slice can pass butterfly/calendar/wing checks and still give **bad Greeks** if the near‑ATM curvature is slightly off. Always sanity‑check ATM‑region vega/gamma via finite differences on observed quotes/spreads (and check stability under small quote perturbations). Don’t trust RMSE alone.

---

### 🎯 Interview Checkpoint — Section 22.2: SVI Parameterizations

**Quick Questions** (2-3 minutes each):
1. **Recall**: Write the Raw SVI formula: w(k) = a + b[ρ(k-m) + √((k-m)²+σ²)].
2. **Concept**: What do the parameters a, b, ρ, m, σ control in the smile shape?
3. **Application**: Why is JW parameterization preferred for calibration over Raw SVI?

**Whiteboard Challenge** (5-7 minutes):
- Explain how to translate SVI parameters to ensure no butterfly arbitrage.
- Hint: Use tail slopes s₋=b(1-ρ), s₊=b(1+ρ) with Lee-type upper bounds (and check butterfly via g(k) ≥ 0).

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

<a id="section-22-3-no-arbitrage-constraints-and-repair"></a>
<a id="section-22-4-arbitrage-constraints"></a>

## 22.3: No-Arbitrage Constraints and Repair

<a id="section-22-3-1-butterfly-arbitrage-static-strike-space"></a>
<a id="section-22-4-smile-arbitrage"></a>

### 22.3.1: Butterfly Arbitrage (Static, Strike Space)

**Problem**: Negative butterfly spread → negative risk-neutral density

**Intuition**: Density must be non-negative everywhere; ∂²C/∂K² ≥ 0

**Mathematics**:

**Butterfly constraint**:
```
∂²C/∂K² = exp(-rT) · p(K,T) ≥ 0 for all K
```
where p(K,T) is risk-neutral density

**In implied vol space** (Gatheral–Jacquier condition):
Let w(k) = σ²_BS(k)·T. Define
```
g(k) = (1 - k w'(k)/(2 w(k)))^2 - (w'(k))^2/4 · (1/w(k) + 1/4) + w''(k)/2.
```
Absence of butterfly arbitrage requires g(k) ≥ 0 for all k in the slice.


<a id="section-22-3-dupire-formula"></a>

#### Dupire local volatility (a useful diagnostic)

If you have a sufficiently smooth call price surface $C(K,T)$ (after discounting/dividend conventions are handled consistently), the **Dupire local volatility** recovers an *effective* instantaneous volatility:

$$
\sigma_{loc}^2(K,T)
= 2 \frac{\partial_T C + q C + K(r-q) \partial_K C}{K^2 \partial_{KK} C}.
$$

Two practical takeaways for surface engineering:
- The denominator involves $\partial_{KK}C$, so butterfly violations (negative density) immediately break local vol.
- Numerically, local vol is **very sensitive** to interpolation/smoothing because it differentiates the surface; treat it as a diagnostic (and a downstream consumer) rather than a replacement for robust no-arbitrage checks.

**Simplified check** (necessary but not sufficient):
```
∂²w/∂k² ≥ 0
```
(actual condition involves first and second derivatives; use g(k) ≥ 0)

**SVI butterfly**: For raw SVI,
```
∂²w/∂k² = b·σ² / ([(k-m)² + σ²]^{3/2}) ≥ 0 when b ≥ 0
```
This convexity of w(k) is helpful but not sufficient to guarantee no butterfly arbitrage in price space. You must still check g(k) ≥ 0 (or enforce SVI-JW no-arbitrage constraints).

**Slice positivity at minimum**: ensure w_min ≥ 0 via
```
w_min = a + b·σ·√(1-ρ²) ≥ 0
k* = m - ρ·σ/√(1-ρ²)
```
where k* is the location of the smile minimum. This ensures the total variance never becomes negative, which would violate the martingale property.

**Slice Positivity Check - Detailed Example**:

**Example**: SPX 1Y slice check
- **Fitted parameters**: a=0.042, b=0.18, ρ=-0.65, σ=0.15, m=0.05
- **Minimum total variance** calculation:
  ```
  w_min = a + b·σ·√(1-ρ²)
        = 0.042 + 0.18·0.15·√(1-0.65²)
        = 0.042 + 0.18·0.15·√(1-0.4225)
        = 0.042 + 0.18·0.15·√0.5775
        = 0.042 + 0.18·0.15·0.7599
        = 0.042 + 0.0205
        = 0.0625 ≥ 0 ✓
  ```
- **Minimum location** k*:
  ```
  k* = m - ρ·σ/√(1-ρ²)
     = 0.05 - (-0.65)·0.15/√(1-0.65²)
     = 0.05 - (-0.65)·0.15/0.7599
     = 0.05 + 0.1283
     = 0.178
  ```
- **Interpretation**: 
  - Minimum variance occurs at log-moneyness k* = 0.178 (about 119% forward moneyness, i.e., K/F ≈ 1.195; in spot moneyness this is K/S ≈ 1.24)
  - Even at the minimum, total variance is positive (w_min = 0.0625)
  - This ensures no negative implied volatilities anywhere on the smile
  - For SPX with S=5500 (1Y, r-q ≈ 3.5%), the forward is F = 5500·exp(0.035) ≈ 5696, and k\*=0.178 (with k = log(K/F), the chapter convention) corresponds to strike K = F·exp(0.178) ≈ 6803

**Why does w_min matter?** Because if w_min < 0, the implied variance becomes negative at some strike, which violates the definition of variance and creates arbitrage. The slice positivity constraint ensures this never happens.


**Example**: Check SPX fitted surface
- Compute g(k) on a dense k-grid (and optionally ∂²w/∂k² as a quick convexity pre-filter)
- Flag: min g(k) ≥ 0 (within tolerance) → pass
- Counter-example: manually set b < 0 → convexity fails in the wings (obvious red flag)

**Figure 22.3**: Butterfly Arbitrage Violation Example
```
[2D Plot: Second Derivative vs Log-Moneyness]
- Top panel: Good fit (∂²w/∂k² ≥ 0 everywhere)
  - Green curve always above zero line
  - b=0.18, all points pass
- Bottom panel: Bad fit (∂²w/∂k² < 0 in wings)
  - Red curve dips below zero at k < -0.2 and k > 0.3
  - b=-0.05 (negative!), creates arbitrage
- X-axis: k from -0.3 to +0.3
- Y-axis: ∂²w/∂k² from -0.5 to +2.0
- Annotation: "Negative curvature → Negative density → Arbitrage!"
```

⚠️ **Mistake**: Don't fit slices independently—check calendar arbitrage afterward. This is the #1 source of production issues.

**Finance**: Butterfly spreads (buy 1 low strike, sell 2 ATM, buy 1 high) must have non-negative value

**Pitfalls**:
- Simplified check can miss subtle violations
- Numerical differentiation errors (use analytic SVI derivatives)
- Grid resolution matters for dense checks


---

> **💡 Interview Spotlight — Explain butterfly arbitrage in one minute**
>
> **🎯 60-Second Answer**: A **butterfly spread** (long K-ε call, short 2K call, long K+ε call) has payoff concentrated near strike K—it's a bet on local probability density. If this spread costs **negative** money, you have arbitrage: free money today, non-negative payoff later. The no-arb condition is **∂²C/∂K² ≥ 0** (call price convex in strike), equivalent to risk-neutral density p(K) ≥ 0. For SVI, check g(k) ≥ 0 where 
> g(k) = (1 - k w'(k)/(2 w(k)))^2 - (w'(k))^2/4 · (1/w(k) + 1/4) + w''(k)/2.
> In practice, violations can show up due to bad quotes, poor interpolation, or unstable fitting.
>
> **📝 Whiteboard Derivation** (3 steps):
> 1. Butterfly payoff: Π_T = max(ST-K+ε,0) - 2·max(ST-K,0) + max(ST-K-ε,0) ≥ 0
> 2. Today's cost: Π_0 = C(K-ε) - 2C(K) + C(K+ε). No-arb requires Π_0 ≥ 0
> 3. Take limit ε→0: ∂²C/∂K² ≥ 0. Breeden-Litzenberger: ∂²C/∂K² = e^(-rT)·p(K) → density must be ≥ 0
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: How do you detect butterfly arb in fitted surface?  
>   **A**: Compute g(k) ≥ 0 on a dense k-grid and flag meaningful negative values (∂²w/∂k² < 0 is a quick red flag, but not sufficient)
> - **Q**: What if your SVI fit violates butterfly?  
>   **A**: Reject/refit with constraints (SVI-JW/SSVI), or add a penalty on negative g(k) during calibration; treat tiny violations within bid/ask noise as tolerance, not “free arbitrage”
> - **Q**: Does calendar arbitrage also matter?  
>   **A**: Yes! Even arb-free slices can violate ∂w/∂T ≥ 0 across time—check both
>
> **✓ Sanity Checks** (Do This at the Board):
> - Units: ∂²C/∂K² has units [1/price] → density integrates to 1
> - Limits: ATM vs wings—violations more common in wings (sparse quotes)
> - Grid resolution: Check on a dense k-grid per slice, not just market strikes
>
> **⚠️ Production Gotcha**: Even if your model is “arbitrage‑free” on paper, **numerical errors** (finite differences, interpolation) and **bid/ask noise** can create small apparent violations. Treat “material” violations as those that are large relative to bid/ask and persist across updates; otherwise, don’t over-react to tiny negatives that disappear under small smoothing/regularization.

---

<a id="section-22-3-2-calendar-arbitrage-time-strike-space"></a>

### 22.3.2: Calendar Arbitrage (Time-Strike Space)

**Problem**: Negative calendar spread → arbitrage in time

**Intuition**: Longer options must cost more (more time value, volatility)

**Mathematics**:

**Calendar constraint**:
```
∂C/∂T ≥ 0 for all K, T
```

**In total variance space**:
```
∂w/∂T ≥ 0 for all k, T
```
where w(k, T) = σ²_BS(k, T)·T

**Slice-to-slice check**:
For adjacent slices T₁ < T₂, require:
```
w(k, T₂) ≥ w(k, T₁) for all k
```

**Interpolation implications**:
If using linear interpolation in T, check at dense k-grid

**Example (toy)**: multiple expiry slices
- Fit each slice independently → calendar violations can appear (often in the wings where quotes are sparse/noisy).
- Check: evaluate $w(k,T_2)-w(k,T_1)$ on a dense k-grid for each adjacent pair.
- If violations appear: inspect/remove suspect quotes and refit, or add a calendar penalty / do a sequential calendar repair.
- **Production impact**: Calendar violations propagate to downstream pricing/Greeks (and can show up as inconsistent hedges) because the surface is used everywhere. Treat them as QA failures, not “minor cosmetics.”

**Repair strategy**:

**Method 1**: Constrained optimization
- Fit all slices simultaneously with ∂w/∂T ≥ 0 constraint
- Use SQP or penalty method

**Method 2**: Sequential fitting with projection
- Fit T₁ first (no constraint)
- Fit T₂ with constraint w₂(k) ≥ w₁(k)
- Continue for T₃, T₄, ...

**Method 3**: Post-processing smoothing
- Monotonize w(T) for each k via isotonic regression
- Preserves slice fits while enforcing calendar

**Example (toy)**: sequential repair trade-off
- After enforcing $w(k,T_2)\ge w(k,T_1)$ across expiries, the fit to individual quotes may degrade slightly, but calendar violations are eliminated.
- In production, prefer “slightly worse fit but arbitrage-free and stable” over “tight fit with arbitrage”.

**Figure 22.4**: Calendar Arbitrage Check (w vs T for Fixed k)
```
[2D Plot: Total Variance vs Time]
- Multiple curves (one for each k value)
- k=-0.1 (OTM put): Blue curve
- k=0 (ATM): Green curve  
- k=+0.1 (OTM call): Orange curve
- Top panel (GOOD): All curves increasing monotonically
  - w(3M) < w(6M) < w(1Y) for all k
  - Calendar arbitrage-free ✓
- Bottom panel (BAD): Violations in wings
  - k=-0.1 curve: w(6M) < w(3M) at k=-0.1 (red circle)
  - Indicates calendar spread arbitrage
- X-axis: T from 0 to 1 year
- Y-axis: w(k,T) from 0 to 0.20
- Annotation: "Sequential repair fixes violations"
```

**Pitfalls**:
- Repair can degrade fit quality (trade-off)
- Need to decide: trust market or enforce arbitrage?
- Wide bid-ask spreads can cause apparent violations


---

> **💡 Interview Spotlight — How do you detect and fix calendar arbitrage in production?**
>
> **🎯 60-Second Answer**: Calendar arbitrage is a **maturity monotonicity** failure: for the same strike (or log‑moneyness), longer‑dated options should not be cheaper than shorter‑dated ones. In total-variance coordinates, enforce $w(k,T_2)\ge w(k,T_1)$ for all $k$ whenever $T_2\gt T_1$. Detect it by checking this monotonicity on a dense k-grid (and re-check after interpolation). Fix it by refitting with a calendar constraint/penalty, or by projecting $w(\cdot,T)$ onto a monotone-in-$T$ set (e.g., isotonic regression in $T$ for each fixed $k$). The trade-off is usually “slightly worse fit, but arbitrage-free and stable.”
>
> **📝 Whiteboard Derivation** (5 steps):
> 1. Calendar spread payoff: Buy T₂ call, sell T₁ call (T₂ > T₁), same strike K
> 2. At T₁: If S_T₁ > K, short call exercises → you're short stock + long T₂ call (still has time value)
> 3. No-arbitrage requires: C(K,T₂) ≥ C(K,T₁) always (longer option worth more)
> 4. Convert to variance: w(k,T) = σ²_BS(k,T)·T → requires ∂w/∂T ≥ 0
> 5. **Repair algorithm**: If $w(k_i,T_2)\lt w(k_i,T_1)$, minimally increase $w(k_i,T_2)$ (or refit with a penalty/constraint) so the inequality holds.
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Where do calendar violations typically occur?  
>   **A**: Where data is sparse/noisy (far wings, illiquid expiries), and after interpolation if you don’t enforce monotonicity.
> - **Q**: Can you fix calendar violations without refitting?  
>   **A**: Yes—project $w(k,\cdot)$ onto a monotone sequence in $T$ for each fixed $k$, but you must re-check butterfly and smoothness/Greeks afterwards.
> - **Q**: How do you set tolerances?  
>   **A**: Use a numerical tolerance (finite-difference/interpolation noise) and an economic tolerance relative to bid/ask. Don’t “repair away” noise if it just moves you from one artifact to another.
>
> **✓ Sanity Checks** (Do This at the Board):
> - Check calendar on a dense k-grid (violations can hide between quoted strikes).
> - Re-run calendar checks after any time interpolation or repair.
> - If violations are confined to extreme wings, question the wing extrapolation assumptions and tag the trusted range explicitly.
>
> **⚠️ Production Gotcha**: Calendar violations can **cascade** if you repair them by repeatedly “bumping the later slice” without inspecting the cause. Often the root cause is a single stale/outlier quote (especially in the wings). Prefer: (1) identify the outlier slice/quote (plot $w(T)$ for fixed $k$), (2) remove/robustify those points and refit, and (3) use a global regularization/joint-fit approach rather than repeated local bumps.

---

<a id="section-22-3-3-roger-lee-bounds-extreme-strikes"></a>

### 22.3.3: Roger Lee Bounds (Extreme Strikes)

**Problem**: Implied vol wings must decay properly (no arbitrage at infinity)

**Intuition**: Tails of risk-neutral distribution constrained by martingale property

**Mathematics**:

**Roger Lee moment formula** (Lee 2004):
```
limsup_{k→∞} σ²_BS(k,T)·T / k ≤ 2
limsup_{k→-∞} σ²_BS(k,T)·T / |k| ≤ 2
```
under standard no‑arbitrage moment conditions (in particular when the risk‑neutral stock price is a martingale with finite first moment).

**More precise statement (how moments determine wing slopes)**:

Let $w(k,T)=\sigma_{BS}^2(k,T) T$ be total implied variance as a function of `k = log(K/F)`, and define the (right/left) wing slopes.

$$
\alpha^\star := \limsup_{k\to+\infty} \frac{w(k,T)}{k}, \qquad \beta^\star := \limsup_{k\to-\infty} \frac{w(k,T)}{|k|}.
$$

Define the maximal finite moments (under the risk-neutral measure).

$$
p^\star := \sup\\{p: \mathbb{E}[S_T^{1+p}] \lt \infty\\}, \qquad q^\star := \sup\\{q: \mathbb{E}[S_T^{-q}] \lt \infty\\}.
$$

Then $\alpha^\star,\beta^\star\in[0,2]$ and Lee relates them via the function

$$
g(x)=2-4(\sqrt{x^2+x}-x).
$$

so that $\alpha^\star=g(p^\star)$ and $\beta^\star=g(q^\star)$.

**Practical check**:
```
σ²_BS(k,T)·T / |k| ≤ 2 in the far wings (beyond the liquid quote range)
```
(treat this as a necessary tail constraint; you still need a butterfly check like g(k) ≥ 0)

**SVI tail behavior**:
For raw SVI, the wing slopes are s₋ = b(1-ρ) (left/put wing) and s₊ = b(1+ρ) (right/call wing).
So limsup w/|k| equals s₋ as k → −∞ and s₊ as k → +∞.
**Lee-type constraint** (practical safety bound): enforce s₋ ≤ 2 and s₊ ≤ 2.

**Example (toy)**: 1M slice
- Fitted: b=0.18, ρ=-0.65
- Check: b(1 + |ρ|) = 0.18·1.65 = 0.297 < 2 ✓
- Counter-example: b=2.5, ρ=-0.8 → 4.5 > 2 ✗ (arbitrage)

**Finance**: Far OTM options cannot be too expensive (call spreads worth bounded amount)

**Pitfalls**:
- Market data often extrapolated incorrectly in wings
- SVI can satisfy Lee bounds but still have local violations
- Need to check both wings separately


---

> **💡 Interview Spotlight — Explain Roger Lee bounds intuition and why they matter**
>
> **🎯 60-Second Answer**: Roger Lee’s moment formula ties **wing growth** of total implied variance $w(k,T)=\sigma_{BS}^2(k,T) T$ (as a function of log‑moneyness `k = log(K/F)`) to the **existence of moments** of $S_T$ under the risk‑neutral measure. The key practical takeaway is simple: the wing slopes $\limsup w(k,T)/|k|$ live in $[0,2]$, and enforcing a **Lee‑type upper bound** on your extrapolation (or on SVI wing slopes) is a hard sanity gate for “far OTM” behavior.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. Work in `k = log(K/F)` and $w(k,T)=\sigma_{BS}^2(k,T) T$.
> 2. Define right/left wing slopes $\alpha^\star=\limsup_{k\to+\infty} w(k,T)/k$ and $\beta^\star=\limsup_{k\to-\infty} w(k,T)/|k|$.
> 3. Define $p^\star=\sup\\{p: \mathbb{E}[S_T^{1+p}]\lt\infty\\}$ and $q^\star=\sup\\{q: \mathbb{E}[S_T^{-q}]\lt\infty\\}$.
> 4. Lee shows $\alpha^\star=g(p^\star)$ and $\beta^\star=g(q^\star)$ for $g(x)=2-4(\sqrt{x^2+x}-x)$, hence $\alpha^\star,\beta^\star\in[0,2]$. More finite moments $\Rightarrow$ smaller wing slopes.
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: What if market quotes violate Lee bounds?  
>   **A**: First verify it isn’t a quoting/conversion issue (forward/dividend conventions, stale points, bad wings). If it persists, treat it as an extrapolation/model‑risk problem: restrict the “trusted strike range”, and change the wing model/constraints.
> - **Q**: Does passing Lee bounds guarantee no butterfly arbitrage?  
>   **A**: No. Lee is a tail constraint. You still need a within‑slice butterfly check (e.g., $g(k)\ge 0$ on a dense grid).
> - **Q**: How does this translate to raw SVI?  
>   **A**: Raw SVI has linear wings with slopes $s_- = b(1-\rho)$ and $s_+ = b(1+\rho)$. A common safety gate is enforcing $s_-\le 2$ and $s_+\le 2$.
>
> **✓ Sanity Checks** (Do This at the Board):
> - Compute $s_-=b(1-\rho)$ and $s_+=b(1+\rho)$ and verify both are ≤ 2.
> - Remember: even if the wings pass, the slice can still fail butterfly (check $g(k)\ge 0$).
>
> **⚠️ Production Gotcha**: Lee bounds can look fine while you still have butterfly arbitrage (and vice versa). Don’t rely on parameter‑level checks alone: always sample the fitted slice on a dense grid and run $g(k)\ge 0$ checks, and treat tiny negative values as “numerical until proven otherwise” by comparing against bid/ask noise and stability across updates.

---

<a id="section-22-3-4-arbitrage-detection-checklist"></a>

### 22.3.4: Arbitrage Detection Checklist

**Practical workflow**:

1. **Butterfly check**: compute $g(k)$ on a dense k-grid per slice; flag if $g(k)$ is materially negative (use $\partial_{kk}w\ge 0$ only as a quick necessary pre-filter).
2. **Calendar check**: ensure $w(k,T)$ is non-decreasing in $T$ for each fixed $k$ (check adjacent expiries and re-check after any interpolation).
3. **Wing-growth check (Lee-type)**: enforce a tail upper bound in both wings. For raw SVI, compute $s_- = b(1-\rho)$ and $s_+ = b(1+\rho)$ and require $s_-\le 2$ and $s_+\le 2$.
4. **Vertical spread check**: verify call monotonicity in strike: $C(K_1)\ge C(K_2)$ for $K_1\lt K_2$.
5. **Smoothness / Greeks sanity**: look for oscillations or spikes in $\partial_k \sigma$ and finite-difference Greeks around ATM and near the edge of the “trusted strike range”.

**Thresholds**:
- Use a numerical tolerance (floating-point + finite-difference noise) and an “economic” tolerance (relative to bid/ask). Tiny violations can be artifacts; persistent or large violations need repair.

**Example**: QA report pattern
- If a calendar violation appears in one expiry pair at far OTM strikes, first inspect the input quotes (staleness/wide spreads) and refit before “bumping” later slices.
- If a slice fails butterfly in a concentrated region, check whether the violation is within bid/ask noise; otherwise repair the slice (penalty/projection) or re-fit with tighter constraints.

**Pitfalls**:
- False positives from numerical precision
- Need to prioritize: butterfly > calendar > Lee (in terms of severity)


<a id="section-22-3-5-surface-repair-algorithms"></a>

### 22.3.5: Surface Repair Algorithms

**Penalty method**:
- Add penalty to objective:
  ```
  J_pen = J + λ_butt·Σ max(0, -∂²w/∂k²)² + λ_cal·Σ max(0, w₁ - w₂)²
  ```
- Tune λ to balance fit vs arbitrage

**Projection method**:
- Fit unconstrained
- Project onto arbitrage-free set (e.g., monotonize calendar)
- Iterate if needed

**Example (toy)**: repair trade-offs you should expect
- **Unconstrained**: best fit to quotes, but may contain butterfly/calendar violations.
- **Penalty**: slightly worse fit, fewer violations (tunable via λ).
- **Projection**: forces violations to zero (by construction), usually at the cost of a worse fit to the original quotes.

**Pitfalls**:
- Repair can overfit to constraints
- May need to exclude illiquid strikes


---

### 🎯 Interview Checkpoint — Section 22.3: No-Arbitrage Constraints

**Quick Questions** (2-3 minutes each):
1. **Recall**: What are the three main no-arbitrage conditions: butterfly, calendar, call spread?
2. **Concept**: Why does negative density (∂²C/∂K² < 0) imply arbitrage?
3. **Application**: How do you detect calendar arbitrage between two maturity slices?

**Whiteboard Challenge** (5-7 minutes):
- Given two slices T₁=1M, T₂=2M, what condition on implied vols prevents calendar arbitrage?
- Hint: Total variance w(k,T) = σ²(k,T)·T must be increasing in T for all k.

**Self-Check**: Can you answer all questions confidently? If not, review this section before moving on.

---

<a id="section-22-4-cross-sectional-fit-surface-interpolation"></a>

## 22.4: Cross-Sectional Fit → Surface Interpolation

<a id="section-22-4-1-within-slice-interpolation-strike-direction"></a>

### 22.4.1: Within-Slice Interpolation (Strike Direction)

**Problem**: Market quotes discrete strikes; need continuous σ(k) for Greeks, exotics

**Why not just use splines?** Because splines can introduce arbitrage violations. SVI gives us a parametric form that's guaranteed to be smooth and can be constrained to be arbitrage-free.

**Methods**:
- **SVI itself**: Use fitted SVI formula directly (smooth by construction)
- **Cubic splines**: Interpolate residuals (σ_mkt - σ_SVI) to capture local mis-fits
- **Monotonic splines** (Stineman): Preserve smile shape, no oscillations
- **Shape-preserving (PCHIP)**: Similar to monotonic but smoother

**Mathematics**:
- **SVI**: w(k) = a + b{ρ(k-m) + √[(k-m)² + σ²]} (already smooth)
- **Residual spline**: σ_final(k) = σ_SVI(k) + spline(k; residuals_i)
- **Constraints**: Ensure ∂²w/∂k² ≥ 0 after spline

**Example (toy)**: 1M slice with ~10 liquid strikes
- SVI fit captures overall shape and gives stable Greeks.
- A flexible spline on residuals can reduce pointwise errors but may oscillate in the wings.
- A monotone/shape-preserving interpolator reduces oscillations but may sacrifice some fit quality.
- **Recommendation**: default to the simplest method that passes arbitrage + Greeks sanity checks; use residual splines as a controlled “extra” when you can validate stability.

**Finance**: Greeks need smooth surface; oscillations cause hedging errors

**Pitfalls**:
- Splines can introduce arbitrage if not constrained
- Residual splines need careful handling at boundaries
- Over-smoothing loses market information


<a id="section-22-4-2-wing-extrapolation-far-otm"></a>

### 22.4.2: Wing Extrapolation (Far OTM)

**Problem**: Market quotes sparse/absent in far wings; exotics need tail behavior

**Methods**:
- **SVI extrapolation**: Use SVI formula beyond last liquid strike (linear tails)
- **Constant extrapolation**: Fix σ(k) = σ(k_last) for k > k_last (conservative)
- **Flat density**: Choose σ(k) such that risk-neutral density decays properly
- **FX mapping (RR/BF)**: Convert 25∆ risk reversals and butterflies to wing vols; use as anchors for SVI slice in FX

**FX RR/BF to Wing Vols**:

**Why does FX use this convention?** Because FX options are quoted in delta space (not strike space) due to constantly changing spot rates. The risk reversal captures directional skew, while the butterfly captures the smile curvature.

**Mathematics**:
- **Risk Reversal**: RR = σ_25∆_call - σ_25∆_put (directional skew)
- **Butterfly**: BF = (σ_25∆_call + σ_25∆_put)/2 - σ_ATM (smile curvature)
- **Wing vols** (inverse formulas): 
  - σ_25∆_call = σ_ATM + BF + RR/2
  - σ_25∆_put = σ_ATM + BF - RR/2
- **SVI initialization**: Use wing vols as anchors for SVI slice fitting

**Complete Workflow**:
1. **Market quotes**: ATM vol, 25∆ RR, 25∆ BF (quoted directly)
2. **Convert to wing vols**: Use formulas above
3. **Solve for strikes**: Iteratively find K_25∆_call and K_25∆_put from delta definition
4. **Build 3-point smile**: (K_put, σ_put), (K_ATM, σ_ATM), (K_call, σ_call)
5. **Fit SVI**: Calibrate to 3-point smile (well-conditioned problem)
6. **Validate**: Check Lee tail bound b(1+|ρ|) ≤ 2

**Example**: EUR/USD 1M quotes
- **Market**: ATM: 10.0\%, 25∆ RR: -1.8\%, 25∆ BF: 0.6\%
- **Wing vols**: 
  - σ_25∆_call = 10.0 + 0.6 + (-1.8)/2 = 10.0 + 0.6 - 0.9 = 9.7\%
  - σ_25∆_put = 10.0 + 0.6 - (-1.8)/2 = 10.0 + 0.6 + 0.9 = 11.5\%
- **Spot**: 1.1000 (USD per EUR), T=1M, r_USD=5\% (domestic), r_EUR=3\% (foreign)
- **Forward**: F = 1.1000·exp((0.05-0.03)·(1/12)) ≈ 1.1018
- **ATM strike**: K_ATM ≈ 1.1018 (ATMF — "at the money forward", K = F). Note: ATMF, ATM-DNS (delta-neutral straddle), and 50∆-forward are *different* conventions and pick slightly different strikes for skewed smiles; FX desks pick one explicitly per pair.
- **Wing strikes** (premium-adjusted forward delta, iterative solve):
  - K_25∆_call ≈ 1.1229 (σ=9.7\%, ∆_pa=+0.25)
  - K_25∆_put ≈ 1.0775 (σ=11.5\%, ∆_pa=-0.25)
- **SVI fit**: Initialize a per-slice SVI fit with the 3 quoted points (K_put, K_ATM, K_call) and verify (i) the smile reproduces the quotes within bid/ask, (ii) the slice positivity $w_{\min} \ge 0$, and (iii) the Lee tail bound $b(1+|\rho|) \le 2$. Fitted parameters depend on the smile units (variance vs vol, k = log(K/F) vs log(K/S)) — match your library's convention before reading any specific parameter values.

💡 **FX Insight**: RR < 0 means σ_put > σ_call (put wing richer than call wing); BF > 0 means wings are richer than ATM (smile curvature).

**Finance**: Why FX quotes this way
- Delta-based quotes stable under spot moves (no strike fixing issues)
- RR/BF natural for FX traders (directional + volatility exposure)
- Liquid instruments (10∆, 25∆) standardized across markets
- Simplifies hedging (delta-neutral strategies easier to communicate)

**Pitfalls**:
- Premium-adjusted delta (not simple delta) - affects strike calculation
- Spot vs forward delta conventions vary by currency pair
- Interpolation between 3 points loses precision (add 10∆ strikes if available)
- Straddle vs strangle conventions (ATM can be 50∆ or forward)


**Mathematics**:
- SVI tails: left slope s₋ = b(1-ρ), right slope s₊ = b(1+ρ); for |k| large, w(k) grows linearly with slope s± depending on the wing
- Implies: σ_BS(k) ~ √(s±·|k|/T) as k → ±∞
- Check: Lee bounds require s₋ ≤ 2 and s₊ ≤ 2

**Example (toy)**: wing extrapolation is model risk
- If your last liquid strike is at $k_{last}$, any value you assign for $|k|\gt|k_{last}|$ is an extrapolation assumption.
- Different plausible wing rules (SVI linear wings, constant‑vol wings, capped slopes, etc.) can materially change exotic prices/Greeks. Treat the wings as “low confidence” unless you have liquid quotes anchoring them, and stress alternative extrapolations.

🔗 **Connection**: Uses Ch 11 Black-Scholes, Ch 18 Calibration, Ch 21 Surface concepts

**Finance**: Barriers, digitals sensitive to wings; need stable extrapolation

**Pitfalls**:
- SVI can be too steep if bad fit
- Constant extrapolation can underestimate risk
- Model risk high in wings (low confidence)


<a id="section-22-4-3-time-interpolation-building-kt-surface"></a>

### 22.4.3: Time Interpolation (Building (K,T) Surface)

**Problem**: Discrete expiries in market; need continuous surface for arbitrary T

**Methods**:

**Linear interpolation in total variance**:
```
w(k, T) = w(k, T₁) + (T - T₁)/(T₂ - T₁)·[w(k, T₂) - w(k, T₁)]
```
for T₁ < T < T₂
- Pros: Guarantees calendar arbitrage-free (∂w/∂T ≥ 0 if slices ordered)
- Cons: Can have kinks at slice boundaries

**Cubic spline in T** (for each k):
```
w(k, T) = spline_T(w(k, T₁), w(k, T₂), ..., w(k, T_n))
```
- Pros: Smooth across T
- Cons: Can violate ∂w/∂T ≥ 0 if not constrained (use monotonic spline)

**Stineman monotonic** (Gatheral recommendation):
- Monotone-preserving, smooth
- No overshoots

**SVI parameter interpolation**:
- Interpolate (a, b, ρ, m, σ) in T
- Reconstruct w(k, T) from interpolated parameters
- Pros: Smooth, parameters have economic meaning
- Cons: Can still violate calendar if parameters non-monotonic

**Arbitrage-free time interpolation template** (Andreasen–Huge style idea, simplified):

**Goal**: interpolate between expiries while keeping $w(k,T)$ **non-decreasing in $T$** for each fixed $k$ (calendar), and keeping Greeks reasonably smooth.

**Key idea**: enforce monotonicity in a representation where it is easy to check—total variance on a k-grid—then validate downstream properties.

1. **Choose a k-grid** covering the trusted strike range (and a bit beyond if you must extrapolate).
2. **Compute $w(k,T_i)$** at each quoted expiry $T_i$ from your per-slice model.
3. **Interpolate in time** per fixed $k$ using a monotone method:
   - linear interpolation in $T$ for $w(k,T)$ (calendar-safe if endpoints are ordered), or
   - a monotone spline, or
   - a projection step (isotonic regression in $T$ for each $k$) applied after an unconstrained interpolator.
4. **If you interpolate parameters instead** (e.g., SVI parameters), treat it as a heuristic and add extra diagnostics:
   - check monotonicity of $w_{ATM}(T)$,
   - and check monotonicity of the raw-SVI wing slopes $s_\pm(T)=b(T)(1\pm\rho(T))$ as functions of $T$,
   - then validate $w(k,T)$ on the k-grid anyway.
5. **Validate**: run calendar checks across expiries on a dense k-grid, then re-check butterfly and wing-growth constraints.

**Example (toy)**:
- Fit three expiries independently and discover $w(k,T_2)\lt w(k,T_1)$ at some wing $k$.
- Before “bumping later slices,” inspect suspect quotes (staleness/wide spreads). If it’s not a data issue, project $w(k,\cdot)$ to be monotone in $T$ for that $k$ (and nearby $k$) and refit/reconstruct the slice so the calendar inequality holds smoothly.

**Finance**: Expirations off standard dates (European custom tenors), Greeks for arbitrary T

**Pitfalls**:
- Time interpolation is more fragile than strike interpolation (calendar arbitrage is easy to introduce).
- Always re-check calendar after interpolation/repair, and don’t forget butterfly and Greek stability checks.
- Make the “trusted strike range” explicit; outside it, you are in model-risk territory.


<a id="section-22-4-4-full-2d-surface-smoothing"></a>

### 22.4.4: Full 2D Surface Smoothing

**Problem**: Want globally smooth (K,T) surface with consistent calibration

**Methods**:
- **Tensor-product splines**: Fit bivariate spline to all (k, T, w) points
- **Radial basis functions (RBF)**: Smooth interpolator, harder to control arbitrage
- **Slice-first, then time**: Fit SVI per slice → interpolate in T (recommended)

**Example**: SPX full surface
- Slice-first (SVI + Stineman): Production standard
- Tensor spline: Research, not used (arbitrage issues)

**Pitfalls**:
- 2D methods hard to constrain for arbitrage
- Slice-first approach easier to validate


---

<a id="section-22-5-sticky-delta-vs-sticky-strike"></a>
<a id="section-22-2-smile-skew-dynamics"></a>
<a id="section-22-5-local-vs-stochastic-vol"></a>
<a id="section-22-5-stochastic-vs-local-vol"></a>

## 22.5: Sticky-Delta vs Sticky-Strike

<a id="section-22-5-1-theoretical-background"></a>

### 22.5.1: Theoretical Background

**Problem**: When spot moves, how does the implied vol surface move?

**Why does this matter for risk management?** Because your VaR calculations depend critically on how you assume the surface moves with spot. Get it wrong, and you're either over-hedging (costing money) or under-hedging (taking risk).

**Notation note for this section**: throughout §22.5 we use spot-based log-moneyness $k = \log(K/S)$ for the sticky-rule formulas, instead of the forward-based $k = \log(K/F)$ used elsewhere in the chapter. The two differ by $-(r-q)T$, which is small for short tenors but not zero — be explicit about which one your code uses, and convert consistently between sections.

**Two paradigms**:
- **Sticky-strike (local vol)**:
  - σ_BS(K, T) fixed for each absolute strike K
  - Surface stays fixed in K-space
  - Implication: moneyness changes → vega risk as spot moves
- **Sticky-delta (stochastic vol)**:
  - σ_BS(∆, T) fixed for each delta ∆
  - Surface moves with spot (log-moneyness k = log(K/S) shifts)
  - Implication: smile follows spot → less vega risk

**Mathematics**:
- **Sticky-strike**: $\sigma(K, T; S) = \sigma(K, T; S_0)$ for all $S$ (the function of $K$ is invariant under spot moves).
- **Sticky-delta**: $\sigma$ as a function of moneyness $k = \log(K/S)$ is invariant under spot moves: $\sigma_{S'}(k, T) = \sigma_{S_0}(k, T)$ for all $S'$ (equivalently, $\sigma$ at a fixed delta is preserved).
- **Empirical test** (single-regressor form, avoids the collinearity ΔS ↔ Δk for fixed K):
  - Pick a fixed strike $K$ (or fixed moneyness $k$) and regress its implied-vol changes on $\Delta\log S$:
    ```
    Δσ_BS = α + γ · Δlog(S) + ε
    ```
  - At fixed $K$: γ ≈ 0 → sticky-strike-like; γ ≈ -∂σ/∂k|_{k=log(K/S)} → sticky-delta-like (because σ at fixed K must absorb all of Δk = -Δlog S along the local skew slope).
  - At fixed $k$: γ ≈ 0 → sticky-delta-like; large $|γ|$ → sticky-strike-like.
- **Sticky-β interpolation**: for a fixed strike $K$ at new spot $S'$, look up implied vol on the original $\sigma_{orig}(k)$ curve at moneyness
  ```
  k' = k - β·log(S'/S),    where k = log(K/S).
  ```
  β=0 reproduces sticky-strike (k'=k, lookup at the original moneyness ⇒ σ_new(K)=σ_orig(K)); β=1 reproduces sticky-delta (k'=log(K/S'), lookup at the new moneyness ⇒ σ as a function of k is preserved). The induced fixed-K vol move is $\Delta\sigma(K) \approx \beta\cdot(-\partial\sigma/\partial k)\cdot\Delta\log S$, so $\beta \approx \gamma / (-\partial\sigma/\partial k)$ where γ is the fixed-K regression slope.

**Sticky-β Implementation**:

**Why use sticky-β?** Because neither pure sticky-strike nor pure sticky-delta perfectly matches market behavior. Real markets exhibit a continuum of sticky behaviors that changes over time and depends on market conditions.

**Mathematics**:
- **Interpolation formula** (lookup moneyness on the original σ(k) for fixed K under new spot S'):
  ```
  k'(S') = k - β·log(S'/S),    where k = log(K/S)
  ```
  with β ∈ [0,1] the "stickiness parameter":
  - β=0 → pure sticky-strike: lookup k' = k, so σ_new(K) = σ_orig(K) (σ at fixed K is preserved).
  - β=1 → pure sticky-delta: lookup k' = log(K/S'), so σ as a function of k is preserved (σ at fixed moneyness is preserved).
  - β∈(0,1) → hybrid, interpolating between the two; β outside [0,1] is *defensible* as a regime indicator but should be flagged.

**Estimation Procedure**:
1. **Collect data**: A time series of (S_t, surface quotes) over a window long enough to estimate a stable relationship.
2. **Pick a focal strike $K_{fix}$ and tenor $T$**, then track $\sigma_t \equiv \sigma(K_{fix}, T)$ over time.
3. **Compute changes**: $\Delta\sigma_t = \sigma_t - \sigma_{t-1}$ and $\Delta\log S_t = \log(S_t/S_{t-1})$.
4. **Run a single-regressor regression** (avoids the collinearity that would arise with both $\Delta S$ and $\Delta k$):
   ```
   Δσ_t = α + γ · Δlog(S_t) + ε_t
   ```
5. **Translate γ to β**: under the sticky-β rule $k' = k - \beta\log(S'/S)$, a Taylor expansion of $\sigma_{new}(K) = \sigma_{orig}(k')$ about $k$ gives $\Delta\sigma(K_{fix}) \approx -\beta \cdot \partial\sigma/\partial k \cdot \Delta\log S = \beta \cdot (-\partial\sigma/\partial k) \cdot \Delta\log S$. Equating to the fitted $\gamma\cdot\Delta\log S$ gives $\beta \approx \gamma / (-\partial\sigma/\partial k)$. Read $\partial\sigma/\partial k$ from the local skew slope of the fitted smile (sign convention: for an equity downward-skew smile, $\partial\sigma/\partial k \lt 0$, so $-\partial\sigma/\partial k \gt 0$).
6. **Standard errors**: Use robust/HAC standard errors (serial correlation in vol moves is common).
7. **Validation**: Check stability across subsamples and out-of-sample; if estimates are unstable or explanatory power is weak, report β as a range rather than a point estimate.

**Example (toy)**: β estimation from a daily regression
- Suppose the fixed-K regression returns $\gamma \approx -0.6$ (i.e., $\Delta\sigma$ at fixed $K$ moves -0.6 vol points per unit $\Delta\log S$ — the equity *leverage-effect* direction: σ rises on spot drops, falls on spot rises), and the local skew slope is $-\partial\sigma/\partial k \approx 1.6$ (vol points per unit $k$, positive for a downward-skewed equity smile).
- Then $\beta \approx \gamma / (-\partial\sigma/\partial k) = -0.6 / 1.6 \approx -0.375$, which lies **below 0** — neither pure sticky-strike (β=0) nor pure sticky-delta (β=1) captures this regime. The surface is moving in the *opposite* direction from sticky-delta at fixed K (sticky-delta would predict σ at fixed K to *fall* on spot drops; the data shows σ *rising*). This empirical leverage signal should be reported as "negative β" with explicit uncertainty bands rather than clipped to [0,1].
- Reminder: β is not universal; it depends on tenor, moneyness, and regime, and the same regression on a different focal $K_{fix}$ can yield a different value. The numbers chosen here ($\gamma = -0.6$, $-\partial\sigma/\partial k = 1.6$) are deliberately a strong leverage-effect regime that *doesn't* fit either pure rule; many typical equity datasets give $\gamma$ values that produce $\beta \in [0,1]$, consistent with the empirical "closer to sticky-delta" finding in §22.5.3 — see that section for the diagnostic comparison.

**Scenario Application**:
```python
def sticky_beta_shift(surface_k_T, S0, S_new, beta):
    """
    Apply the sticky-β rule to shift a surface from spot S0 to S_new.

    Convention (β=0 ↔ sticky-strike, β=1 ↔ sticky-delta):
        Each (k, σ) point on the original surface (with k = log(K_orig/S0))
        gets re-assigned to a new strike K_new = K_orig · (S_new/S0)**β.
        β=0  ⇒ K_new = K_orig            (σ pinned at the original strike: sticky-strike)
        β=1  ⇒ K_new = S_new · exp(k)    (σ pinned at the original moneyness: sticky-delta)

    Args:
        surface_k_T: dict {(k, T): sigma} in log-moneyness space (k = log(K_orig/S0))
        S0: original spot
        S_new: new spot (scenario)
        beta: stickiness parameter (typically in [0,1]; values outside that
            range can be valid regime / leverage-effect signals — see §22.5.1
            and the toy example with β ≈ -0.375 above)

    Returns:
        dict {(K_new, T): sigma} in strike space for the new spot.
    """
    spot_ratio_pow = (S_new / S0) ** beta
    surface_K_T = {}
    for (k, T), sig in surface_k_T.items():
        K_orig = S0 * exp(k)
        K_new = K_orig * spot_ratio_pow
        surface_K_T[(K_new, T)] = sig
    return surface_K_T
```

**Risk sensitivity (toy)**:
- Under the same spot shock, repricing under sticky‑strike vs sticky‑delta can produce materially different P&L and risk metrics (VaR/ES), especially for portfolios concentrated in skew/vega.
- Sticky‑β provides a controlled interpolation between the two extremes.

💡 **Production Insight**: Treat β as a scenario-model parameter: estimate it when data supports it, monitor stability, and communicate risk sensitivity across a reasonable β range rather than claiming a single “true” value.

**Pitfalls**:
- β can look unstable when spot moves are small or quotes are noisy (regression becomes noise-dominated).
- Quoting convention changes, calendar effects, or regime shifts can break a previously stable β estimate.
- Outliers can dominate; consider robust regression / winsorization and inspect residuals.
- Out-of-sample validation and stability checks across tenor/moneyness are essential.


---

> **💡 Interview Spotlight — Sticky-delta vs sticky-strike: which one for VaR?**
>
> **🎯 60-Second Answer**: **Sticky‑strike** assumes $\sigma(K,T)$ is fixed in absolute strike space (surface doesn’t move with spot). **Sticky‑delta** assumes $\sigma(\Delta,T)$ (or `sigma(k,T)`) is fixed, so the surface shifts as spot moves. For VaR/stress testing, this choice can materially change P&L because it changes the implied‑vol move you apply under a spot shock. Treat it as an explicit scenario assumption: report sensitivity across sticky‑strike, sticky‑delta, and an intermediate **sticky‑β** rule when you can justify β from data.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. Sticky-strike: σ(K,T) unchanged as spot moves → moneyness k = log(K/S) shifts
> 2. Sticky-delta: σ(k,T) unchanged as spot moves → strike K shifts to maintain delta
> 3. VaR calculation: shock S → S' → reprice options with shifted surface → measure P&L
> 4. Sticky-β: k'(S') = k - β·log(S'/S) where β=0 (strike), β=1 (delta), β∈(0,1) (reality)
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Which is more realistic?  
>   **A**: It depends on the asset, tenor/moneyness, and regime. If it matters for risk, estimate it (and monitor) rather than assuming a fixed rule.
> - **Q**: How do you estimate β in production?  
>   **A**: Regress changes in quoted vols/variance on spot moves and log‑moneyness moves (or use an equivalent specification), then validate stability out-of-sample and across nearby tenors/moneyness points.
> - **Q**: Does β change over time?  
>   **A**: Yes. Treat it as a monitored parameter; when estimates become unstable, fall back to a stress range.
>
> **✓ Sanity Checks** (Do This at the Board):
> - Beta range: the sticky-β interpolation $k' = k - \beta\log(S'/S)$ is *designed* for $\beta \in [0,1]$, but estimation does not enforce it; if your estimate lands outside this range, treat it as a regime/data signal and revisit the regression/specification rather than clipping silently.
> - Coordinate sanity: be explicit whether you are holding fixed $K$, fixed moneyness (`k = log(K/S)` in this section, or `log(K/F)` if you choose forward-based), or a market delta definition.
> - Separation of concerns: sticky rules are for scenario/risk; pricing uses today’s surface.
>
> **⚠️ Production Gotcha**: Don’t apply sticky shifts to **pricing**. Options are priced off today’s observed surface $\sigma(K,T)$. Sticky rules are for **scenario analysis** (VaR, stress tests) to model how the surface might move with spot; keep those paths separate in code and reporting.

---

**Intuition**:
- Local vol: Volatility inherent to each strike level
- Stochastic vol: Volatility follows underlying's state (high vol when spot low for equities)

**Example (toy)**: what changes under each rule
- Under sticky‑strike, the implied vol assigned to a fixed strike $K$ stays the same when spot moves.
- Under sticky‑delta (or sticky‑k), the implied vol assigned to a fixed moneyness/delta level stays the same; a fixed strike $K$ moves to a different `k = log(K/S)` point on the surface as spot changes.
- The practical outcome is that “the same option” (fixed $K,T$) can experience a different implied‑vol move under the two scenario rules.

**Figure 22.5**: Sticky-Delta vs Sticky-Strike (Spot Shock Comparison)
```
[Dual Panel 2D Plot: Implied Vol vs Strike]
- Left panel: BEFORE spot move (S=5500)
  - Volatility smile: σ from 18\% (K=6000) to 25\% (K=5000)
  - ATM at K=5500 (σ=20\%); k(K=5000) = log(5000/5500) ≈ -0.0953
- Right panel: AFTER 5\% down move (S'=5225)
  - Sticky-strike (red dashed): Surface fixed in K-space
    - K=5000 put still 25\% vol (σ at fixed K is unchanged)
    - The moneyness coordinate of K=5000 has shifted to log(5000/5225) ≈ -0.044 (closer to ATM), but the sticky-strike rule explicitly says σ at this fixed K is unchanged regardless
  - Sticky-delta (blue solid): σ(k) shape preserved; the 25\%-vol point at k=-0.0953 moves to K' = 5225·exp(-0.0953) ≈ 4750
    - K=5000 put now reads σ at k_new=-0.044 from the unchanged σ(k) shape ≈ 22-23\% (closer to ATM along the equity skew)
  - Sticky-β (β=0.6, green dotted): Intermediate behavior (illustrative)
- X-axis: Strike K from 4500 to 5800
- Y-axis: σ from 15\% to 27\%
- Annotations: risk metrics can differ materially across sticky rules
```

**Finance**: Hedging implications — sticky assumptions change how implied vol moves under spot shocks, so vanna/vega exposures can look very different under different scenario rules.


<a id="section-22-5-2-implementation-for-scenario-analysis"></a>

### 22.5.2: Implementation for Scenario Analysis

**Problem**: Risk systems need to shift surfaces for spot shocks (stress tests, VaR)

**What happens when the market crashes?** Your surface must remain stable and arbitrage-free even under extreme stress. We'll show you how to implement both sticky rules and choose the right one for your asset class.

**Sticky-strike implementation**:

**Algorithm**:
1. Store surface as σ(K, T) table
2. For scenario S' ≠ S₀, use same σ(K, T) values
3. Reprice options at new spot with unchanged surface

**Code sketch**:
```python
def sticky_strike_shift(surface_K_T, S0, S_new):
    # surface_K_T: dict {(K, T): sigma}
    return surface_K_T  # no change
```

**Sticky-delta implementation**:

**Algorithm**:
1. Store surface as σ(k, T) where k = log(K/S₀)
2. For scenario S', compute K' = S'·exp(k) for each k
3. Use σ(k, T) at new strikes K'(k)

**Code sketch**:
```python
def sticky_delta_shift(surface_k_T, S0, S_new):
    # surface_k_T: dict {(k, T): sigma}
    # Convert to K' space
    surface_K_T = {(S_new * exp(k), T): sig 
                   for (k, T), sig in surface_k_T.items()}
    return surface_K_T
```

**Example**: SPX 5\% down shock
- Current spot: 5500
- Shocked spot: 5225 (after a 5\% down move)
- Option: 5000 strike put with current σ(K=5000) = 25\% (so log-moneyness $k_{old} = \log(5000/5500) = -0.0953$)
- Sticky-strike: σ(K=5000) unchanged at 25\% (surface fixed in absolute strike)
- Sticky-delta: the σ(k) shape is preserved. The point that originally had σ=25\% (at $k_{old}=-0.0953$) now corresponds to strike K' = 5225·exp(-0.0953) ≈ 4750. For the **fixed strike** K=5000 at the new spot, the new moneyness is $k_{new} = \log(5000/5225) = -0.0440$, so σ(K=5000) at the new spot equals the original surface's σ at $k = -0.0440$ — *less* than 25\% because $k_{new}$ is closer to ATM along the (downward-sloping) equity skew.
- **VaR impact**: a put-heavy book under this shock can see materially different P&L between the two rules — sticky-strike keeps the put's high vol; sticky-delta lets a fixed strike "roll toward ATM" and pick up a lower vol. The sign and size of the VaR difference depend on the portfolio's strike concentration and the size of the spot shock.
- **Production choice**: equity desks often default to sticky-delta because empirically σ(k) is more stable under spot moves than σ(K) (see §22.5.3); document the choice as an explicit scenario assumption.

🎯 **Application**: Production desks refresh surfaces on a regular cadence with guards. The choice between sticky-delta and sticky-strike can move VaR materially (commonly tens of percent) for vega-heavy or skew-concentrated books — treat it as a documented scenario assumption, not a free parameter.

**Finance**: VaR can differ materially across sticky rules; the magnitude depends on portfolio composition (vega/skew exposure), tenor, and the size of the spot shock

**Pitfalls**:
- Neither rule is perfect (market does something in between)
- Need to calibrate dynamically (see Ch 23 for monitoring)
- Extreme moves: sticky rules break down


<a id="section-22-5-3-empirical-diagnosis"></a>

### 22.5.3: Empirical Diagnosis

**Method**: Analyze historical surface changes vs spot moves

**Data**: Daily SPX surface snapshots (3 months)

**Analysis**:
- For each day pair (t, t+1), compute ΔS, Δσ(K), Δσ(k)
- Regression: Δσ(K) ~ ΔS and Δσ(k) ~ ΔS
- R²: sticky-strike has Δσ(K) uncorrelated with ΔS; sticky-delta has Δσ(k) uncorrelated

**Results** (typical):
- Equity: R²(Δσ vs ΔS | fixed K) ≈ 0.4 (moderate correlation)
- Equity: R²(Δσ vs ΔS | fixed k) ≈ 0.1 (weak correlation)
- **Conclusion**: Equities closer to sticky-delta (but not perfect)

**FX comparison**: More symmetric, less clear sticky pattern
**Rates**: Depends on product (swaptions often sticky-strike for short tenors)

**Pitfalls**:
- Small sample size → noisy estimates
- Need to filter for realized vol changes (confounding factor)


**Section Summary**: 
Understanding sticky dynamics is critical for risk management. The choice between sticky-strike, sticky-delta, or a hybrid sticky-β can **materially** change VaR and hedging results. In production:
- Treat the sticky rule as an explicit scenario assumption (document it, don’t bury it).
- Use sticky-β when you can estimate it from data and monitor it over time (it is regime-dependent).
- Prefer simple, stable rules when data is sparse (and make the conservatism explicit in risk sign-off).

The empirical diagnosis approach (regression on historical data) provides a data-driven way to calibrate your sticky assumptions rather than relying on theoretical models alone.

---

<a id="section-22-6-intraday-surface-updates-guards-and-fallbacks"></a>

## 22.6: Intraday Surface Updates, Guards, and Fallbacks

<a id="section-22-6-1-intraday-refresh-workflow"></a>

### 22.6.1: Intraday Refresh Workflow

**Operational requirements (define explicitly)**:
- Refresh cadence: periodic or event-driven (based on quote updates and downstream needs)
- Latency budget: “fast enough for the consumers” (measure p95/p99, not just averages)
- Reliability: fail closed (publish only surfaces that pass QA); always keep a last-good fallback; publish atomically

**Workflow**:

1. **Data pull**: Fetch mid quotes from exchange/vendor feed
2. **Validation**: Filter stale quotes, wide spreads, outliers
3. **Fit**: Run SVI calibration (warm start with previous params)
4. **QA**: Check arbitrage, RMSE, parameter jumps
5. **Publish**: Update surface in database/cache
6. **Fallback**: If QA fails, use previous surface + alert
7. **Versioning**: Stamp surface with run_id/timestamp; support rollback

**Example (toy)**: a healthy update cycle
- Pull quotes → validate/filter → fit per slice → run QA gates → publish atomically.
- If any critical gate fails, publish the last-good surface and alert; don’t publish a “half-surface”.

**Versioning and Rollback**:
- **Surface versioning**: Each surface stamped with (run_id, timestamp, version_hash)
- **Rollback capability**: Keep a small history of last-good surfaces for rapid rollback
- **Version validation**: Check surface integrity before publishing (arbitrage-free, parameter bounds)
- **Rollback triggers**: Critical guard violations (fit-quality blow-ups, parameter instability, arbitrage failures)
- **Recovery objective**: Rapid rollback with a clear audit trail (what changed, why, and when)

**Example**: Rollback scenario
- A candidate surface fails a critical guard → automatic rollback to last-good → alert + investigation (data issue vs real regime move).

**Pitfalls**:
- Network delays: need retry logic
- Parallel fitting: race conditions if not careful
- Publish timing: don't publish partial surface (atomic update)


<a id="section-22-6-2-guards-and-alerts"></a>

### 22.6.2: Guards and Alerts

**RMSE spike guard**:
- **Threshold**: configurable; typically defined relative to recent history and bid/ask (don’t hard-code a single number across all underlyings/tenors)
- **Action**: reject the candidate surface and fall back; investigate whether the issue is (i) bad/stale quotes, (ii) model mismatch, or (iii) optimization failure

**Parameter jump guard**:
- **Threshold**: configurable; compare parameter moves to recent history (and confirm with raw quotes)
- **Action**: if the move is not supported by incoming quotes or violates stability/Greeks sanity checks, reject and refit; if it is supported, publish with a “regime move” flag and widen monitoring

**Arbitrage violation guard**:
- **Threshold**: any *material* butterfly/calendar/wing-growth violation
- **Action**: reject and either refit with tighter constraints (or run a repair step) before publishing

**Staleness guard**:
- **Threshold**: no quote updates for a configured interval (per venue/asset/tenor)
- **Action**: mark stale; freeze the last-good surface and surface the staleness state to downstream consumers

**Implementation**:
- Each guard = boolean check + severity level (warning/error/critical)
- Critical → block publish; Warning → log but publish
- **ATM anchor drift guard**: ensure the published surface remains anchored to the most liquid points (typically ATM). If the fitted surface “detaches” from observed ATM quotes beyond tolerance, reject and refit.

**ATM Anchor Drift Guard Details**:
- Compare the surface-implied ATM point to observed ATM quotes (or a robust ATM proxy) for each expiry.
- Treat drift as a symptom (bad data, bad forward/dividend convention, optimizer failure) and fix the root cause rather than “patching” the surface.


<a id="section-22-6-3-fallback-scenarios"></a>

### 22.6.3: Fallback Scenarios

**Scenario 1: Calibration failure** (optimizer doesn't converge)
- **Fallback**: Use previous surface
- **Alert**: Log + notify on-call
- **Recovery**: Refit with different initialization/optimizer settings; re-check input quotes

**Scenario 2: Missing slice** (e.g., 3M expiry has no quotes)
- **Fallback**: Interpolate from adjacent slices (2M, 6M)
- **Alert**: Publish with a “missing slice / interpolated” flag
- **Method**: Interpolate in total variance with a monotonicity check; validate calendar after interpolation

**Scenario 3: Extreme parameter values** (e.g., $b \gt 1.0$ in SVI)
- **Fallback**: Constrain fit with tighter bounds, refit
- **Alert**: Review data for bad quotes
- **Cause**: Often driven by bad/stale wing quotes, a forward/dividend mismatch, or a local minimum
- **Resolution**: Drop/robustify suspect points, refit, and re-run arb checks

**Scenario 4: Data vendor outage**
- **Fallback**: Switch to a backup data source or freeze last-good surface (with staleness flags)
- **Alert**: Critical (page on-call)
- **Recovery**: Restore primary feed and reconcile any gaps

**Monitoring**:
- Dashboard shows: last update time, guard status, and fallback frequency
- Escalate when fallbacks become frequent (it’s usually a data/system issue, not “random bad luck”)


<a id="section-22-6-4-quality-dashboard"></a>

### 22.6.4: Quality Dashboard

**Metrics to display**:
- **Fit quality**: RMSE/weighted residuals per slice over time
- **Arbitrage status**: butterfly/calendar/wing-growth checks (with severity + localization)
- **Parameter stability**: (a, b, ρ, m, σ) trajectories per expiry
- **Residuals heatmap**: (k, T) grid of σ_model − σ_market (or w_model − w_market)
- **Operational health**: update cadence/latency, staleness state, fallback/rollback frequency

**Design principle**: make alerts actionable. Every alert should link to:
- the raw quotes used,
- the last-good vs candidate surface diff (in both σ and key Greeks),
- and the guard(s) that failed (with localized k/T where possible).

**Pitfalls**:
- Too much data → information overload
- Need actionable alerts, not just logs


---

> **💡 Interview Spotlight — What are the critical QA checks for intraday surface updates?**
>
> **🎯 60-Second Answer**: Intraday surface updates need **QA gates** so bad surfaces don’t go live. Critical checks are: (1) input quote sanity (staleness, wide spreads, outliers, parity), (2) fit quality relative to bid/ask and recent history, (3) parameter stability (large unexplained jumps), (4) arbitrage scans (butterfly/calendar/wing-growth), (5) anchor consistency (especially ATM), and (6) operational health (atomic publish + last-good fallback + audit trail).
>
> **📝 Whiteboard Derivation** (5 steps):
> 1. **Data validation pipeline**: Quote arrival → timestamp check → bid-ask filter → outlier removal → forward calculation
> 2. **Fit with monitoring**: multi-start/warm-start fit → track residuals/fit quality per slice
> 3. **Parameter guards**: compare candidate parameters to recent history (and to what the raw quotes imply)
> 4. **Arbitrage gates**: run butterfly/calendar/wing checks on a dense grid → any material failure blocks publish
> 5. **Publish decision**: if all gates pass, publish atomically with a version tag; otherwise publish last-good with flags and alert
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: How do you distinguish data errors from real market moves?  
>   **A**: Check whether the move is broad-based across quotes and across independent data sources. Data errors are often isolated (one expiry/strike) and inconsistent with nearby quotes/parity; real moves are coherent.
> - **Q**: Do you change thresholds during market stress?  
>   **A**: Yes—use regime-aware thresholds (relative to recent volatility of the metrics) so you don’t freeze on a stale surface during genuine regime shifts.
>
> **✓ Sanity Checks** (Do This at the Board):
> - Ensure QA runs fast enough for your update cadence, but don’t sacrifice correctness: fail closed with fallback.
> - Check that your guard metrics are stable to small quote perturbations (otherwise you’re alerting on noise).
>
> **⚠️ Production Gotcha**: If thresholds are tuned only for calm periods, you can reject genuine market moves and get stuck on a stale surface. Make guards regime-aware, add confirmation logic, and have a human-in-the-loop path for extreme moves (publish with flags + rapid review) rather than silently freezing.

---

## Production Checklist: Daily Surface Build

Before deploying a volatility surface system, verify you can answer "yes" to these questions:

### Data Quality & Preparation
- [ ] Do you filter stale quotes (per a defined staleness policy)?
- [ ] Do you exclude wide bid-ask spreads (per a defined liquidity policy)?
- [ ] Do you handle missing slices (interpolation fallback)?
- [ ] Do you correctly calculate forwards (dividends, interest rates)?
- [ ] Do you have backup data vendor (vendor outage fallback)?

### SVI Fitting
- [ ] Do you use multi-start optimization (and have warm-start + fallback initializers)?
- [ ] Do you use analytic gradients when available (and verify them)?
- [ ] Do you weight by liquidity (1/(bid-ask)² or vega-based)?
- [ ] Do you regularize parameter drift (and prevent overfitting to noisy quotes)?
- [ ] Do you set fit-quality thresholds relative to bid/ask and recent history (not one-size-fits-all numbers)?
- [ ] Do you converge reliably for all slices you intend to publish?

### Arbitrage Checks
- [ ] Do you check butterfly on a dense k-grid (g(k) ≥ 0, not just convexity of w)?
- [ ] Do you check calendar between all slice pairs (w₂ ≥ w₁)?
- [ ] Do you check Lee bounds for all slices ($b(1+|\rho|) \le 2$)?
- [ ] Do you check slice positivity (w_min ≥ 0)?
- [ ] Do you have repair algorithms (penalty, projection, or sequential)?
- [ ] Do your checks run fast enough for your update cadence?

### Surface Interpolation
- [ ] Do you use SVI for within-slice interpolation (smooth)?
- [ ] Do you handle wing extrapolation (SVI tails or constant)?
- [ ] Do you use calendar-aware time interpolation (monotone in total variance, with validation)?
- [ ] Do you validate interpolated surface (calendar check on dense grid)?
- [ ] For FX: Do you convert RR/BF to wing vols correctly?

### Sticky Dynamics
- [ ] Do you implement both sticky-strike and sticky-delta?
- [ ] Do you estimate sticky-β from data when it is stable (and report sensitivity when it isn’t)?
- [ ] Do you validate sticky assumptions out-of-sample and monitor stability over time?

### Production Workflow
- [ ] Do you meet your end-to-end latency and reliability requirements (measured, not assumed)?
- [ ] Do you have fit-quality guards (relative to recent history and bid/ask)?
- [ ] Do you have parameter stability guards (relative to recent history and quote consistency)?
- [ ] Do you have arbitrage violation guard (hard reject)?
- [ ] Do you have staleness guards (per staleness policy)?
- [ ] Do you have ATM anchor drift guard (prevents detachment)?
- [ ] Do you implement versioning (run_id, timestamp)?
- [ ] Do you support rollback (fast, atomic, audited)?
- [ ] Do you have fallback scenarios (calibration failure, missing slice, vendor outage)?
- [ ] Do you have QA dashboard (RMSE, arbitrage, parameters, residuals)?
- [ ] Do you log all failures and alerts?
- [ ] Do you track uptime/availability (and have a runbook when it degrades)?

### Validation & Monitoring
- [ ] Do you backtest VaR accuracy (realized vs predicted)?
- [ ] Do you monitor parameter drift (with regime-aware thresholds)?
- [ ] Do you track RMSE over time (detect regime changes)?
- [ ] Do you validate Greeks (finite difference vs analytic)?
- [ ] Do you compare to alternative vendors (consistency check)?
- [ ] Do you review fallback frequency (and investigate spikes)?

### Documentation
- [ ] Do you document all thresholds (RMSE, parameter jumps, etc.)?
- [ ] Do you document fallback procedures?
- [ ] Do you document sticky-β methodology?
- [ ] Do you have runbook for common failures?
- [ ] Do you have escalation procedures (who to page)?

---

## Summary

This chapter provides a complete production playbook for volatility surface engineering using SVI parameterization. We've covered:

### What You've Learned

**1. Market Conventions & Data Handling**
- Convert between absolute strike, moneyness, log-moneyness, and delta (Section 22.1.1)
- Solve for strikes from delta iteratively using Newton-Raphson (Section 22.1.2)
- Invert premium quotes to implied volatility (Section 22.1.3)
- Handle dividends and forward adjustments correctly (Section 22.1.4)
- Clean and normalize market quotes into a consistent coordinate system suitable for fitting and downstream pricing/Greeks

**2. SVI Parameterizations**
- Fit raw SVI (5 parameters: a, b, ρ, m, σ) to market smiles and interpret the parameters (Section 22.2.1)
- Understand natural SVI for more stable calibration (Section 22.2.2)
- Use JW parameterization with explicit no-arbitrage constraints (Section 22.2.3)
- Implement weighted least squares with multi-start optimization (Section 22.2.4)
- Build a robust fitting workflow (weighting, robust losses, multi-start, constraints) that produces stable Greeks

**3. Arbitrage Constraints & Repair**
- Detect butterfly violations using the $g(k)\ge 0$ condition (Section 22.3.1)
- Detect calendar violations: w(T₂) ≥ w(T₁) for all k (Section 22.3.2)
- Verify Roger Lee bounds: $b(1+|\rho|) \le 2$ for all slices (Section 22.3.3)
- Repair surfaces using penalty or projection methods (Section 22.3.5)
- Treat arbitrage checks as QA gates, and apply repair methods when data/fit creates violations

**4. Surface Interpolation**
- Interpolate within slice using SVI (smooth by construction) or splines (Section 22.4.1)
- Extrapolate to wings using SVI linear tails or constant vols (Section 22.4.2)
- Convert FX RR/BF quotes (25∆ RR, BF) to 3-point smile and fit SVI (Section 22.4.2)
- Interpolate in time using linear-in-variance (arbitrage-free) or Stineman (smooth) (Section 22.4.3)
- Build a full (K,T) surface from discrete market quotes while re-checking arbitrage and Greek stability after interpolation

**5. Sticky Dynamics**
- Implement sticky-strike (volatility fixed in K-space) for local vol scenarios (Section 22.5.1)
- Implement sticky-delta (volatility fixed in k-space) for stochastic vol scenarios (Section 22.5.2)
- Estimate sticky-β from historical data using regression (Section 22.5.1)
- Apply sticky-β rule for realistic VaR scenarios (Section 22.5.2)
- Quantify how sticky assumptions change scenario P&L/risk, and communicate sensitivity when β is uncertain

**6. Production Workflow**
- Build an intraday refresh pipeline: data → fit → QA → publish with fallback/versioning (Section 22.6.1)
- Implement guards: fit-quality, parameter stability, arbitrage checks, staleness, anchor drift (Section 22.6.2)
- Handle fallbacks: calibration failure, missing slice, vendor outage (Section 22.6.3)
- Design QA dashboard: RMSE, arbitrage status, parameter stability, residuals heatmap (Section 22.6.4)
- Implement versioning and rollback for surface recovery (Section 22.6.1)
- Run a monitoring loop that surfaces actionable failures rather than raw noise

### Key Production Numbers (From Real Examples)

This chapter intentionally does **not** prescribe universal numeric thresholds. Treat the table below as a *template* for what to measure and document (and tune per asset/liquidity/system):

| Metric | What it measures | Where used |
|--------|------------------|------------|
| Fit quality (e.g., RMSE/weighted residual) | How closely you match quotes (relative to bid/ask) | Fit gate + monitoring |
| Arbitrage status | Butterfly/calendar/wing-growth pass/fail (with localization) | QA gate |
| Parameter stability | Sensitivity of parameters to small quote moves / time | Guard + monitoring |
| Update cadence/latency | Whether the pipeline meets consumer needs | Operational SLOs |
| Fallback/rollback frequency | How often you publish last-good | Reliability monitoring |

### The Production Mindset

The key insight is that **surface construction is not just a mathematical exercise—it's a mission-critical production system** that must:
- Handle messy real-world data (stale quotes, wide spreads, missing slices)
- Maintain arbitrage-free properties (butterfly, calendar, Lee bounds)
- Run reliably under pressure (earnings days, market crashes, vendor outages)
- Provide stability and transparency (guards, fallbacks, dashboards)
- Be explicit about operational constraints (cadence, latency budget, failure modes) and design the system to fail safely

The SVI parameterization provides an excellent balance of:
- **Flexibility**: Fits equity, FX, and rates smiles with 5 parameters
- **Interpretability**: Parameters (a, b, ρ, m, σ) have intuitive meaning
- **Speed**: Analytic gradients can enable faster fitting (but always measure; don’t assume)
- **Arbitrage control**: Explicit constraints (JW) or easy checks (Lee bounds)

### What You Can Do Now

You are now equipped to:
1. ✅ Build arbitrage-free SVI surfaces from raw market quotes (any asset class)
2. ✅ Handle data quality issues (filtering, outlier detection, fallbacks)
3. ✅ Implement production-grade calibration (multi-start, constraints, regularization)
4. ✅ Validate surfaces (arbitrage checks, parameter guards, residuals analysis)
5. ✅ Shift surfaces for scenarios (sticky-delta, sticky-strike, sticky-β)
6. ✅ Deploy reliable intraday workflows (refresh, QA, monitoring, rollback)

### Next Steps

**Chapter 23: Equity Model Calibration Playbooks** will build on this foundation to create end-to-end calibration workflows:
- Use SVI as pre-fit to initialize Heston parameters
- Enforce multi-stage constraints (SVI bounds → Heston bounds → Bates bounds)
- Monitor parameter drift and surface stability across days
- Report calibration quality with standardized metrics
- Handle regime changes (large volatility-of-volatility moves and event-driven dislocations)

The SVI surfaces you've learned to build here become the starting point for more sophisticated stochastic volatility models, but the production principles (guards, fallbacks, versioning) carry through to all model calibration tasks.

---

<a id="quick-reference-card-chapter-22-volatility-surface-engineering-svi"></a>

## 📋 Quick Reference Card — Chapter 22: Volatility Surface Engineering (SVI & Arbitrage-Free Surfaces)

### 🎯 Five Must-Knows

1. **SVI Parametrization**: $w(k) = a + b\left(\rho(k-m) + \sqrt{(k-m)^2 + \sigma^2}\right)$  
   where $w = \sigma_{BS}^2 T$ (total implied variance), $k = \ln(K/F)$ (log-moneyness) → See [§22.2.1](#section-22-2-1-raw-svi-parameterization)

2. **Butterfly Arbitrage**: Absence of butterfly arbitrage requires $g(k)\ge 0$ for all k (negative $g$ implies negative density)  
   Check: $g(k) = \left(1 - \frac{k w'(k)}{2w}\right)^2 - \frac{(w'(k))^2}{4} \left(\frac{1}{w} + \frac{1}{4}\right) + \frac{w''(k)}{2} \geq 0$ (with $w'' \lt 0$ as a quick red flag, but not a full test) → See [§22.3.1](#section-22-3-1-butterfly-arbitrage-static-strike-space)

3. **Calendar Arbitrage**: Total variance must increase with maturity: $\frac{\partial w}{\partial T} \geq 0$  
   Interpolation can create violations; use monotone-in-$T$ interpolation/projection in total variance and re-check after interpolation → See [§22.3.2](#section-22-3-2-calendar-arbitrage-time-strike-space)

4. **SVI Parameters**: $a$ (ATM level), $b$ (angle/skew), $\rho$ (orientation), $m$ (translation), $\sigma$ (smoothness)  
   Natural constraints: $a + b\sigma\sqrt{1-\rho^2} \geq 0$, $b \geq 0$ → See [§22.2.1](#section-22-2-1-raw-svi-parameterization)

5. **Sticky Dynamics**: Sticky-strike (σ fixed in K) vs sticky-delta (σ fixed in Δ) for VaR scenarios  
   Estimate sticky-β from data: reality is hybrid between pure rules → See [§22.5](#section-22-5-sticky-delta-vs-sticky-strike)

---

### ⚠️ Three Common Pitfalls

1. **Fitting SVI without arbitrage constraints**: Unconstrained fit can create negative densities  
   → **Fix**: Impose butterfly/calendar constraints during optimization

2. **Unconstrained time interpolation**: Can create calendar arbitrage between maturities  
   → **Fix**: Unconstrained time interpolation (especially in implied vol, or with unconstrained splines) can create calendar arbitrage; prefer monotone methods in total variance and validate on a k-grid

3. **Ignoring wings**: Wing extrapolation is model risk  
   → **Fix**: Tag a trusted strike range, stress alternative wing rules, and enforce Lee-type wing-growth bounds

---

### 💡 Three Interview Questions

1. **What is SVI and why is it used?**  
   **Answer**: SVI (Stochastic Volatility Inspired) parametrizes implied variance slice $w(k)$ with 5 params. Benefits: (1) analytical, (2) fits smile shapes well, (3) few parameters, (4) can enforce no-arbitrage. Used for interpolation/extrapolation and fast repricing. See [§22.2](#section-22-2-svi-parameterizations-raw-natural-jw)

2. **Explain butterfly arbitrage condition.**  
   **Answer**: Butterfly arbitrage corresponds to negative risk-neutral density. In implied-vol coordinates, use the $g(k)\ge 0$ condition on a dense grid; $\partial_{kk}w \lt 0$ is only a quick necessary red flag, not a full certificate. See [§22.3.1](#section-22-3-1-butterfly-arbitrage-static-strike-space)

3. **How do you ensure an arbitrage-free volatility surface?**  
   **Answer**: Use three checks: (1) within-slice butterfly (e.g., $g(k)\ge 0$), (2) across-slice calendar monotonicity ($w(k,T)$ non-decreasing in $T$), and (3) tail/wing-growth constraints (Lee-type bounds). Enforce via constrained optimization and/or repair, then validate after interpolation. See [§22.3](#section-22-3-no-arbitrage-constraints-and-repair)

---

### ✓ Two Production Checks

1. **Butterfly Check**: For calibrated surface, verify $g(k) \geq 0$ for all strikes  
   Sample on a dense k-grid; negative $g$ beyond numerical/bid-ask tolerance means arb

2. **Calendar Check**: For adjacent maturities $T_1 \lt T_2$, verify $w(k, T_2) \geq w(k, T_1)$ for all $k$  
   Violations allow static arbitrage (buy calendar spread for negative cost)

---

### 🔗 Related Chapters

- [Ch 21: Stochastic Volatility](ch21_stochastic_volatility_models.md) — Heston generates SVI-like smiles endogenously
- [Ch 18: Calibration](ch18_greeks_transform_methods_calibration.md) — Fitting procedures for SVI parameters
- [Ch 23: Model Calibration Playbooks](ch23_equity_model_calibration_playbooks.md) — End-to-end calibration workflows

---

**Print-Friendly**: This card designed for single-page printing or mobile reference.

---

## References

- Gatheral, *The Volatility Surface: A Practitioner's Guide* — SVI parameterization and wing/term-structure intuition.
- Gatheral & Jacquier, *Arbitrage-Free SVI Volatility Surfaces* (2014) — arbitrage-free constraints (g(k), calendar) and SVI variants (JW/SSVI).
- Lee, *The Moment Formula for Implied Volatility at Extreme Strikes* (2004) — wing growth bounds (Lee moment formula).
- Dupire, *Pricing with a Smile* (1994) — local volatility formula from option prices.
- Rebonato, *Volatility and Correlation* — sticky/floating smiles and practical surface dynamics.
- Derman, *The Volatility Smile* — delta/strike conventions and delta-based quoting intuition.

## Exercises

<a id="section-22-1-market-conventions-basic-intermediate"></a>

### Section 22.1: Market Conventions (Basic → Intermediate)

**EX22.1: Understanding Moneyness Concepts** ⭐ (Conceptual)

You're building a volatility surface for SPX options with spot S = 5500.
- (a) For strike K = 5400, explain intuitively why this option is "in the money" for a call.
- (b) Calculate simple moneyness m = K/S. What does $m \lt 1$ tell you?
- (c) Given T = 1M, r = 5\%, q = 1.5\%, calculate the forward F and log-moneyness k = log(K/F).
- (d) **Key insight**: If spot moves to S' = 5600, show how both m and k change. Which coordinate makes the smile shape more stable?

**EX22.2: Why Log-Moneyness?** ⭐⭐ (Conceptual)

The chapter claims log-moneyness is "translation-invariant" for volatility surfaces.
- (a) Explain what "translation-invariant" means in this context.
- (b) If you store a surface as σ(k, T) and spot moves from S₀ to S₁, how does the surface shift in k-space?
- (c) Compare this to storing as σ(K, T). What's the difference in practice?
- (d) **Production insight**: Why is this property crucial for sticky-delta implementations?

**EX22.3: FX Delta Conventions** ⭐⭐ (Numerical - Light)

EUR/USD is quoted at spot S = 1.1000, with T = 1M, r_EUR = 3\%, r_USD = 5\%.
- (a) Calculate the forward F = S·exp((r_USD - r_EUR)·T) (USD is the quote/domestic currency for EUR/USD).
- (b) For a 25∆ put, explain why you can't directly compute the strike K without knowing σ.
- (c) **Market convention**: FX traders quote in delta-space. Why is this more stable than strike-space?
- (d) If the 25∆ put is quoted at σ = 10\%, what's the intuitive meaning of "25 delta" to a trader?

**EX22.4: Premium vs Volatility Quoting Trade-offs** ⭐⭐⭐ (Conceptual)

An SPY put option (K = 100, S = 100, T = 30d) is quoted at bid/ask premiums of \$2.50/\$2.75.
- (a) Explain why converting to vol space might make the spread wider (in relative terms).
- (b) The chapter mentions vega decreases for OTM options. How does this affect bid-ask spreads in vol space?
- (c) **Trader perspective**: Why do traders prefer to think in terms of "20 vol" rather than "\$2.50"?
- (d) **Pitfall**: When might premium quoting be more appropriate than vol quoting?

---

<a id="section-22-2-svi-parameterizations-intermediate-advanced"></a>

### Section 22.2: SVI Parameterizations (Intermediate → Advanced)

**EX22.5: SVI Parameter Intuition** ⭐⭐ (Numerical - Light)

Given raw SVI parameters: a = 0.042, b = 0.18, ρ = -0.65, m = 0.05, σ = 0.15.
- (a) Calculate the ATM total variance: w(0) = a + b(−ρ·m + √(m² + σ²)).
- (b) Calculate wing slopes: s₋ = b(1-ρ) and s₊ = b(1+ρ).
- (c) **Interpretation**: Which parameter (a, b, ρ, m, σ) primarily controls the equity skew? Explain.
- (d) **Market behavior**: Why is ρ typically negative for equity markets but closer to zero for FX?

**EX22.6: Multi-Start Optimization Rationale** ⭐⭐⭐ (Conceptual)

The chapter emphasizes multi-start optimization for SVI fitting.
- (a) Explain why SVI calibration has multiple local minima.
- (b) Suppose one start converges to a visibly worse fit than another (different parameters, worse residual structure). Why might this happen?
- (c) **Production trade-off**: Is multi-start worth it? Discuss the compute vs stability trade-off and what you’d monitor to justify the cost.
- (d) **Warm start strategy**: Why use yesterday's parameters as one initialization? What can go wrong?

**EX22.7: Natural SVI Advantages** ⭐⭐⭐ (Conceptual)

Compare raw SVI (a, b, ρ, m, σ) vs natural SVI (Δ, ω, ζ, ρ, μ).
- (a) Why are natural parameters "better separated" for optimization?
- (b) The natural form has Δ = ATM total variance directly. Why is this helpful for initialization?
- (c) **Stochastic vol analogy**: How do the natural parameters relate to Heston model parameters?
- (d) **When to use each**: The chapter says raw is simpler. When would you prefer natural SVI?

**EX22.8: JW Constraints and Fit Quality** ⭐⭐⭐⭐ (Advanced Conceptual)

The JW parameterization enforces b(1 + |ρ|) ≤ 2 explicitly during fitting (Lee tail bound; production gates often use a strict `<` with a safety margin).
- (a) Explain what this constraint prevents (relate to Roger Lee bounds).
- (b) Constraining the fit can worsen the objective (poorer match to quotes). When is that acceptable? When is it not?
- (c) **Production dilemma**: You're deciding between (i) unconstrained fit with post-hoc checks vs (ii) JW constrained fit. List pros/cons.
- (d) **Critical question**: The chapter says "constraints can make fit tight." When would you reject a constrained fit?

---

<a id="section-22-3-arbitrage-constraints-intermediate-advanced"></a>

### Section 22.3: Arbitrage Constraints (Intermediate → Advanced)

**EX22.9: Butterfly Arbitrage Economic Meaning** ⭐⭐ (Conceptual)

The butterfly constraint is ∂²C/∂K² = exp(-rT)·p(K, T) ≥ 0.
- (a) What does p(K, T) represent? Why must it be non-negative?
- (b) Consider a butterfly: buy 1 put at K−Δ, sell 2 puts at K, buy 1 put at K+Δ. Explain qualitatively why this payoff is non-negative for all K at expiry.
- (c) If ∂²C/∂K² < 0 somewhere, how could an arbitrageur exploit this?
- (d) **Simplified check**: Why is ∂²w/∂k² ≥ 0 necessary but not sufficient? (Hint: g(k) function)

**EX22.10: Calendar Arbitrage Detection** ⭐⭐⭐ (Conceptual + Light Numerical)

You fit two SPX slices: 1M (T₁ = 0.083) and 3M (T₂ = 0.25) independently.
- (a) At k = -0.1, you find w(k, T₁) = 0.008 and w(k, T₂) = 0.007. Is this a violation? Why?
- (b) **Economic interpretation**: What does this violation mean for calendar spread pricing?
- (c) Why is a dense k-grid necessary (instead of checking only at quoted strikes)?
- (d) **Production impact**: Explain why calendar violations are dangerous for downstream pricing/Greeks and for hedging stability (even if they look “small” on a screen).

**EX22.11: Roger Lee Bounds Validation** ⭐⭐⭐ (Numerical - Light)

For a fitted SPX slice with b = 0.18, ρ = -0.65:
- (a) Calculate the left wing slope: s₋ = b(1-ρ) and right wing slope: s₊ = b(1+ρ).
- (b) Roger Lee bounds require s₋, s₊ ≤ 2 (for the martingale property of $S_T$). Are these satisfied?
- (c) **Extreme case**: If you had b = 2.5, ρ = -0.8, show this violates Lee bounds.
- (d) **Economic consequence**: What happens to far OTM option prices if Lee bounds are violated?

**EX22.12: Surface Repair Trade-offs** ⭐⭐⭐⭐ (Advanced Conceptual)

Compare three toy repair outputs (one slice):
- Unconstrained: RMSE = 0.28, 5\% violations
- Penalty (λ = 10): RMSE = 0.34, 0.1\% violations  
- Projection: RMSE = 0.36, 0\% violations

- (a) **Fit vs arbitrage trade-off**: Which method would you choose and why?
- (b) The penalty method has a tuning parameter λ. How do you select λ in practice?
- (c) **Production decision**: When would you prefer projection over penalty?
- (d) **Market trust**: The chapter asks "trust market or enforce arbitrage?" How do you decide?

---

<a id="section-22-4-surface-interpolation-intermediate-advanced"></a>

### Section 22.4: Surface Interpolation (Intermediate → Advanced)

**EX22.13: SVI vs Spline Interpolation** ⭐⭐⭐ (Conceptual)

You have 11 liquid strikes for SPX 1M; need continuous σ(k) for Greeks.
- (a) Why does the chapter recommend "SVI alone for production"?
- (b) A flexible spline can achieve lower pointwise error than a 5‑parameter SVI fit. Why not always use splines?
- (c) **Residual splines**: Explain the approach σ_final(k) = σ_SVI(k) + spline(residuals).
- (d) **Greeks consideration**: Why do "oscillations cause hedging errors"?

**EX22.14: Wing Extrapolation Model Risk** ⭐⭐⭐ (Conceptual)

SPX 1M last liquid strike at k = 0.3; need σ(k = 0.5) for a barrier option.
- (a) SVI gives σ(0.5) = 32\%, constant gives σ(0.5) = 28\%. The price difference is 2\%. Is this significant?
- (b) **Model risk**: You have low confidence in wings. How do you communicate this to traders?
- (c) Compare SVI linear tails vs constant extrapolation. When is each appropriate?
- (d) **Production choice**: The chapter says "SVI for liquid, constant for illiquid." Define "illiquid."

**EX22.15: FX RR/BF Market Convention** ⭐⭐⭐ (Numerical - Light + Conceptual)

EUR/USD 1M quotes: ATM = 10\%, 25∆ RR = -1.8\%, 25∆ BF = 0.6\%.
- (a) Calculate wing vols: σ_call = ATM + BF + RR/2, σ_put = ATM + BF - RR/2.
- (b) **Economic interpretation**: RR = -1.8\% means puts > calls. What does the market expect?
- (c) **SVI initialization**: You have 3 points (put, ATM, call). Why is this well-conditioned for SVI fitting?
- (d) **Advantage over strikes**: Why does FX prefer RR/BF over quoting strike-volatility pairs?

**EX22.16: Andreasen-Huge Time Interpolation** ⭐⭐⭐⭐ (Advanced Conceptual)

You fit 3 SPX slices (1M, 3M, 6M) and detect calendar violations.
- (a) **Key insight**: Why must $w(k,T)$ be non-decreasing in $T$ for each fixed $k$? What does that imply for $w_{ATM}(T)$ and (for linear-wing models) the wing slopes?
- (b) Suppose a fitted wing slope decreases with maturity. Why can that create calendar issues in the far wings?
- (c) Propose a repair: refit with a calendar penalty/constraint vs projecting $w(k,\cdot)$ to be monotone in $T$ for each $k$. What are the pros/cons?
- (d) **Validation**: What would you check after time interpolation to ensure you didn’t introduce new butterfly or Greek instability issues?

---

<a id="section-22-5-sticky-dynamics-advanced"></a>

### Section 22.5: Sticky Dynamics (Advanced)

**EX22.17: Sticky Rules Hedging Implications** ⭐⭐⭐ (Conceptual)

SPX spot moves 5\% down from S = 5500 to S' = 5225. You hold a 5000 strike put.
- (a) **Sticky-strike**: Surface fixed in K-space. What's σ(K = 5000) before and after?
- (b) **Sticky-delta**: Surface in k-space. Calculate new k for K = 5000, new strike K' for old k.
- (c) **Vega risk**: Which rule exposes you to more vega risk? Explain.
- (d) **Market reality**: Some markets behave closer to sticky-delta than sticky-strike (and this can change by regime). Give plausible mechanisms and describe how you would test/estimate this from data.

**EX22.18: Sticky-β Regression Methodology** ⭐⭐⭐⭐ (Advanced Conceptual)

For a fixed strike $K_{fix}$, you run the single-regressor regression Δσ_t = α + γ · Δlog(S_t) + ε_t on historical data.
- (a) **Identifiability**: Define $k_t = \log(K_{fix}/S_t)$ for fixed $K_{fix}$. Why is the two-regressor form $\Delta\sigma = \alpha + \beta_S \Delta S + \beta_k \Delta k + \varepsilon$ numerically singular / highly multicollinear? Show that $\Delta k$ is a deterministic function of $\Delta\log S_t$, so $\Delta k \approx -\Delta S_t / S_{t-1}$ for small moves.
- (b) **β from γ**: Using the sticky-β rule $k' = k - \beta\log(S'/S)$ (with k = log(K/S)), Taylor-expand $\sigma_{new}(K) = \sigma_{orig}(k')$ around $k$ to derive $\Delta\sigma(K_{fix}) \approx \beta\cdot(-\partial\sigma/\partial k)\cdot\Delta\log S$. Then express $\beta$ in terms of $\gamma$ and the local skew slope.
- (c) **Numerical example**: Suppose the regression gives $\gamma \approx -0.6$ (Δσ at fixed K moves -0.6 vol-points per unit Δlog S — the equity leverage-effect direction: σ rises on spot drops) and the local skew slope is $-\partial\sigma/\partial k \approx 1.6$. Compute β. Comment on whether the result lies in [0,1] and what to do if it doesn't.
- (d) **Validation**: When would you reject the estimate (unstable γ across subsamples, low R², or the skew slope estimate itself unstable)? How would you monitor regime changes in β without overreacting to noise?

**EX22.19: VaR Under Different Sticky Rules** ⭐⭐⭐⭐ (Advanced Conceptual)

A put-heavy equity portfolio under a large down shock:
- Sticky-strike (β = 0)
- Sticky-β (β ≈ 0.5, an illustrative interior estimate)
- Sticky-delta (β = 1)

- (a) **Risk difference**: Why can sticky-delta produce larger losses than sticky-strike for put-heavy portfolios?
- (b) **Conservatism**: Which rule is more conservative and in what sense?
- (c) **Backtesting**: If backtests suggest an intermediate β matches realized P&L better, how would you operationalize that (and communicate uncertainty)?
- (d) **Production decision**: How do you choose a β range for risk reporting?

**EX22.20: Production Workflow Design** ⭐⭐⭐⭐⭐ (Advanced Conceptual + Integration)

Design an intraday surface refresh system.
- (a) **Workflow steps**: Sketch the pipeline data pull → validation → fit → QA → publish. Which steps are most likely to bottleneck, and how would you measure them?
- (b) **Guards**: You implement fit-quality, parameter stability, arbitrage, staleness, and ATM anchor drift guards. Prioritize them by severity and explain why.
- (c) **Fallback scenario**: A calibration run fails QA. What do you publish, and what do you alert/log?
- (d) **Versioning**: Why keep a short history of last-good surfaces for rollback? What’s the trade-off?
- (e) **Integration**: How do the concepts from all previous exercises (22.1-22.19) fit into this production system?

---

**Cross-References**: 
- Prerequisites: Ch 11 (Black-Scholes), Ch 12 (Greeks), Ch 18 (Calibration), Ch 21 (Volatility surface)
- Used in: Ch 23 (Calibration playbooks), Ch 25 (Data engineering), Ch 26 (Hedging), Ch 27 (Monitoring)

## Solutions

- [Solutions Part A](../solutions/ch22_solutions_a.md)
- [Solutions Part B](../solutions/ch22_solutions_b.md)
