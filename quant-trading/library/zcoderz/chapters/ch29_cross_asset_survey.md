# Chapter 29: Condensed Cross-Asset Survey (Awareness Only) {#chapter-29-condensed-cross-asset-survey-awareness-only}

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 28](ch28_portfolio_risk_and_scenario_engine.md) | [Ch 30 →](ch30_stochastic_calculus_probability_foundations_a.md) | [💡 Solutions](../solutions/ch29_solutions_a.md)

**⏱️ Reading Time**: 6-8 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐⭐☆☆ (breadth over depth, survey chapter)
- Mathematical: ⭐⭐⭐☆☆ (varied across different asset classes)
- Implementation: ⭐⭐⭐☆☆ (asset-specific methods differ from equities)
- Production: ⭐⭐⭐⭐☆ (cross-asset complexity and correlation dependencies)

**🎯 Career Relevance**: 
- **Quant Researcher**: Important - Broadening knowledge to multiple asset classes
- **Quant Trader**: Important - Understanding cross-asset correlations and risk
- **Quant Developer**: Important - Multi-asset system development and integration
- **Model Risk**: Important - Validating cross-asset models and dependencies

**Prerequisites**: 
- Multiple prior chapters (survey chapter synthesizes earlier concepts)

**After this chapter, you can claim on your CV**:
- "Implemented cross-asset pricing and risk system covering equities, FX, rates, credit, and commodities"
- "Developed correlation modeling framework for multi-asset portfolio analysis and risk aggregation"

---

---

## Learning Objectives

**Cross-Asset Foundations:**
- Provide interview-ready awareness without deep dives into rates, credit, FX, and other asset classes
- Understand key concepts for interviews and career advancement  
- Recognize when cross-asset knowledge is needed in equity derivatives work
- Know where to go for deeper study on each asset class
- Distinguish between equity derivatives and other asset class approaches
- Master Hull-White interest rate model calibration for practical use
- Understand inflation derivatives (TIPS, breakeven rates, inflation swaps) and their equity market impact

**Exotic Options & Volatility Products:**
- Gain awareness of exotic options and volatility products (variance swaps, VIX, autocallables, cliquets)
- Understand dividend swaps and their role in hedging dividend risk
- Learn correlation swaps and forward start options for volatility trading
- Recognize VIX ETP decay mechanics and contango roll yield
- Master exotic Greeks differences (discontinuities, path-dependence)

**Market Operations & Infrastructure:**
- Understand market microstructure and desk operations (prime brokerage, collateral, order books)
- Learn central clearing and CCP mechanics (default waterfall, multilateral netting)
- Master toxicity detection (VPIN) and adverse selection in market making
- Understand OTC vs exchange-traded derivatives trade-offs

**Regulatory Capital & Risk Management:**
- Learn why regulatory capital matters for desk economics (FRTB, SIMM, Basel III)
- Understand XVA components in detail (CVA, DVA, FVA, MVA, wrong-way risk)
- Master stress testing frameworks (CCAR/DFAST) and their impact on desk strategy
- Understand leverage ratio as backstop to risk-weighted capital
- Learn Basel evolution (Basel II → III/FRTB) and capital impact on products

**Advanced Topics:**
- Understand contango/backwardation dynamics and carbon markets for commodities
- Learn rough volatility awareness and implications for short-term options pricing
- Master dispersion trading mechanics and correlation risk

---

## Table of Contents

- [Key Distinction](#key-distinction)
- [Chapter 29 Structure - Quick Reference Map](#chapter-29-structure---quick-reference-map)
- [29.1: Interest Rate Models (2-3 pages)](#section-29-1-interest-rate-models-2-3-pages)
  - [Why This Matters](#section-29-1-why-this-matters)
  - [Why Mean Reversion Matters](#why-mean-reversion-matters)
  - [Short-Rate Models](#short-rate-models)
  - [Hull-White Model (Extended Vasicek)](#hull-white-model-extended-vasicek)
  - [Affine Term Structure Models](#affine-term-structure-models)
  - [Standard Interest Rate Derivatives](#standard-interest-rate-derivatives)
  - [Libor Market Model (LMM) Overview](#libor-market-model-lmm-overview)
  - [Real Example: SOFR Curve Modeling](#real-example-sofr-curve-modeling)
  - [Visual Aids](#section-29-1-visual-aids)
  - [Where to Learn More](#section-29-1-where-to-learn-more)
- [29.2: Credit Risk and CVA (2-3 pages)](#section-29-2-credit-risk-and-cva-2-3-pages)
  - [Why This Matters](#section-29-2-why-this-matters)
  - [Structural Models vs Intensity-Based Models](#structural-models-vs-intensity-based-models)
  - [CDS Pricing Basics](#cds-pricing-basics)
  - [CVA Formula and Intuition](#cva-formula-and-intuition)
  - [XVA Glossary](#xva-glossary)
  - [Real Example: Interest Rate Swap CVA (Detailed Walkthrough)](#section-29-2-swap-cva-walkthrough)
  - [DVA (Debit Valuation Adjustment) - Detailed Treatment](#section-29-2-dva-detailed)
  - [FVA (Funding Valuation Adjustment) - Detailed Treatment](#section-29-2-fva-detailed)
  - [MVA (Margin Valuation Adjustment) - Detailed Treatment](#section-29-2-mva-detailed)
  - [Wrong-Way Risk](#wrong-way-risk)
  - [Visual Aids](#section-29-2-visual-aids)
  - [XVA Comparison Table](#xva-comparison-table)
  - [Where to Learn More](#section-29-2-where-to-learn-more)
- [29.3: FX Derivatives (3-4 pages)](#section-29-3-fx-derivatives-3-4-pages)
  - [Why This Matters](#section-29-3-why-this-matters)
  - [Smile Symmetry vs Equity Skew](#smile-symmetry-vs-equity-skew)
  - [Risk Reversals and Strangles](#risk-reversals-and-strangles)
  - [SABR in FX](#sabr-in-fx)
  - [Quanto Options Basics](#quanto-options-basics)
  - [Cross-Currency Basis](#cross-currency-basis)
  - [Real Example: EURUSD vs SPX Smile Comparison](#real-example-eurusd-vs-spx-smile-comparison)
  - [Visual Aids](#section-29-3-visual-aids)
  - [Where to Learn More](#section-29-3-where-to-learn-more)
- [29.4: Commodities and Equity Indices (2-3 pages)](#section-29-4-commodities-and-equity-indices-2-3-pages)
  - [Why This Matters](#section-29-4-why-this-matters)
  - [Seasonality Patterns](#seasonality-patterns)
  - [Convenience Yield Concept](#convenience-yield-concept)
  - [Carbon Markets and Emissions Trading](#carbon-markets-and-emissions-trading)
  - [Index vs Single-Name Volatility Differences](#index-vs-single-name-volatility-differences)
  - [Correlation Structures](#correlation-structures)
  - [Real Example: Oil-Equity Correlation Analysis](#real-example-oil-equity-correlation-analysis)
  - [Visual Aids](#section-29-4-visual-aids)
  - [Where to Learn More](#section-29-4-where-to-learn-more)
- [29.4b: Inflation Derivatives (2-3 pages)](#section-29-4-b-inflation-derivatives-2-3-pages)
  - [Why This Matters](#section-29-4b-why-this-matters)
  - [Real vs Nominal Rates](#real-vs-nominal-rates)
  - [TIPS (Treasury Inflation-Protected Securities)](#tips-treasury-inflation-protected-securities)
  - [Breakeven Inflation Rate](#breakeven-inflation-rate)
  - [Inflation Swaps](#inflation-swaps)
  - [Inflation-Equity Correlation](#inflation-equity-correlation)
  - [Real Example: 2022 Inflation Surge](#real-example-2022-inflation-surge)
  - [Visual Aids](#section-29-4b-visual-aids)
  - [Where to Learn More](#section-29-4b-where-to-learn-more)
- [29.5: Exotic Options & Volatility Products (3-4 pages)](#section-29-5-exotic-options-volatility-products-3-4-pages)
  - [Why This Matters](#section-29-5-why-this-matters)
  - [Path-Dependent Exotics](#path-dependent-exotics)
  - [Discontinuous Payoffs](#discontinuous-payoffs)
  - [Structured Products](#structured-products)
  - [Volatility as an Asset Class](#volatility-as-an-asset-class)
  - [Cliquet Options (Ratchet Options)](#cliquet-options-ratchet-options)
  - [Dividend Swaps](#dividend-swaps)
  - [Correlation Swaps](#correlation-swaps)
  - [Forward Start Options](#forward-start-options)
  - [VIX ETPs (Exchange-Traded Products)](#vix-etps-exchange-traded-products)
  - [Multi-Asset Exotics](#multi-asset-exotics)
  - [Exotic Options Greeks Comparison Table](#exotic-options-greeks-comparison-table)
  - [Real Examples](#real-examples)
  - [Visual Aids](#section-29-5-visual-aids)
  - [Where to Learn More](#section-29-5-where-to-learn-more)
- [29.6: Market Microstructure & Desk Operations (2-3 pages)](#section-29-6-market-microstructure-desk-operations-2-3-pages)
  - [Why This Matters](#section-29-6-why-this-matters)
  - [Order Book Mechanics](#order-book-mechanics)
  - [Prime Brokerage](#prime-brokerage)
  - [Collateral Management](#collateral-management)
  - [Trade Lifecycle](#trade-lifecycle)
  - [Central Clearing & CCPs (Central Counterparties)](#central-clearing-ccps-central-counterparties)
  - [OTC vs Exchange-Traded Derivatives Comparison](#otc-vs-exchange-traded-derivatives-comparison)
  - [Real Examples](#real-examples)
  - [Visual Aids](#section-29-6-visual-aids)
  - [Where to Learn More](#section-29-6-where-to-learn-more)
- [29.7: Regulatory Capital & Desk Economics (2-3 pages)](#section-29-7-regulatory-capital-desk-economics-2-3-pages)
  - [Why This Matters](#section-29-7-why-this-matters)
  - [Basel III Market Risk Framework](#basel-iii-market-risk-framework)
  - [FRTB (Fundamental Review of Trading Book)](#frtb-fundamental-review-of-trading-book)
  - [SA-CCR (Standardized Approach for Counterparty Credit Risk)](#sa-ccr-standardized-approach-for-counterparty-cred)
  - [SIMM (Standard Initial Margin Model)](#simm-standard-initial-margin-model)
  - [Stress Testing (CCAR/DFAST)](#stress-testing-ccardfast)
  - [Leverage Ratio](#leverage-ratio)
  - [Basel Regulatory Frameworks Comparison Table](#basel-regulatory-frameworks-comparison-table)
  - [Desk Economics and RAROC](#desk-economics-and-raroc)
  - [Connection to XVA Pricing](#connection-to-xva-pricing)
  - [Real Examples](#real-examples)
  - [Visual Aids](#section-29-7-visual-aids)
  - [Where to Learn More](#section-29-7-where-to-learn-more)
- [29.8: Rough Volatility and Advanced Topics (2-3 pages)](#section-29-8-rough-volatility-and-advanced-topics-2-3-pages)
  - [Why This Matters](#section-29-8-why-this-matters)
  - [Why Rough Volatility Matters](#why-rough-volatility-matters)
  - [Effect on Short-Term Skew](#effect-on-short-term-skew)
  - [Fractional Brownian Motion Basics](#fractional-brownian-motion-basics)
  - [Real Example: Short-Term Vol Surface Dynamics](#real-example-short-term-vol-surface-dynamics)
  - [Visual Aids](#section-29-8-visual-aids)
  - [Where to Learn More](#section-29-8-where-to-learn-more)
- [29.9: Where to Go Next (2-3 pages)](#section-29-9-where-to-go-next-2-3-pages)
  - [Rationale](#rationale)
  - [Canonical Books/Papers Per Topic](#canonical-bookspapers-per-topic)
  - [Career Path Guidance](#career-path-guidance)
  - [Interview Preparation Tips](#interview-preparation-tips)
  - [Advanced Study Recommendations](#advanced-study-recommendations)
  - [Key Insight](#key-insight)
- [Summary](#summary)
- [Exercises](#exercises)
- [Solutions](#solutions)
- [Document Enhancements (v3.0 - Major Expansion)](#document-enhancements-v30---major-expansion)

---


## Prerequisites

- **Ch 11**: Black-Scholes guarantee (baseline option pricing)
- **Ch 12**: Greeks framework (common across asset classes)
- **Ch 15**: Risk-neutral pricing (foundational theory)
- **Ch 21**: Stochastic volatility models (Heston, SABR connection)
- **Ch 22**: Volatility surface engineering (contrast with FX voltsurf symmetry)
- **Ch 24**: Time series methods (GARCH for correlation forecasting)

**Note**: This chapter provides **awareness-level** coverage only. No derivations; just definitions, intuition, pictures, and references for deeper study.

---

## Key Distinction

This chapter **does not** aim to teach full pricing models for rates, credit, or FX, nor deep implementations of exotic options or regulatory frameworks. Instead, it provides:
1. **Interview readiness**: Answer basic cross-asset, exotics, and market operations questions
2. **Awareness**: Recognize when to bring in cross-asset expertise or specialized knowledge
3. **Context**: Understand how equity derivatives differ from other asset classes, and what topics the book doesn't deeply cover
4. **Career guidance**: Know what to study for specific roles (rates, credit, exotics, market making, capital desks)
5. **Gap filling**: Acknowledge important topics (exotics, microstructure, regulatory capital) that trading desks encounter daily

**Scope**: Awareness only. For full treatment, see recommended references in Section 29.9.

---

## Chapter 29 Structure - Quick Reference Map

```
┌─────────────────────────────────────────────────────────────────┐
│          CHAPTER 29: CONDENSED CROSS-ASSET SURVEY              │
│                    (Awareness Only)                             │
└─────────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┴─────────────────────┐
        │                                           │
┌───────▼────────┐                          ┌──────▼──────┐
│  PART A (14p)  │                          │ PART B (15p)│
│  Cross-Asset   │                          │Market Reality│
│    Models      │                          │   & Gaps    │
└───────┬────────┘                          └──────┬──────┘
        │                                          │
   ┌────┴────┐                              ┌─────┴─────┐
   │         │                              │           │
┌──▼───┐ ┌──▼───┐                       ┌──▼──┐   ┌───▼───┐
│Rates │ │Credit│                       │Exotic│   │MicroStr│
│29.1  │ │29.2  │                       │29.5  │   │29.6   │
│Mean  │ │CVA/  │                       │Var   │   │Order  │
│Rev   │ │XVA   │                       │Swaps │   │Books  │
└──────┘ └──────┘                       └──────┘   └───────┘
   │         │                              │           │
┌──▼───┐ ┌──▼───┐                       ┌──▼──┐   ┌───▼───┐
│FX    │ │Commod│                       │Reg   │   │Rough  │
│29.3  │ │29.4  │                       │Cap   │   │Vol    │
│Quanto│ │Season│                       │29.7  │   │29.8   │
│Smile │ │Contango│                     │FRTB  │   │H≈0.1  │
└──────┘ └──────┘                       └──────┘   └───────┘
                                            │
                                        ┌───▼───┐
                                        │Career │
                                        │Guide  │
                                        │29.9   │
                                        │Books  │
                                        └───────┘

KEY SECTIONS FOR INTERVIEWS:
⭐ 29.2 (CVA/XVA) - Most asked
⭐ 29.5 (Variance Swaps, Exotics) - Volatility trading roles
⭐ 29.7 (FRTB, RAROC) - Capital/risk roles
⭐ 29.6 (Microstructure) - Market making roles
```

---

# Part A: Cross-Asset Models (12-14 pages)

## 29.1: Interest Rate Models (2-3 pages) {#section-29-1-interest-rate-models-2-3-pages}

### Why This Matters {#section-29-1-why-this-matters}

Interest rates are fundamental to all derivatives pricing. Every discount factor, every forward rate, every Black-Scholes calculation depends on interest rates. However, **interest rate models differ fundamentally from equity models**: interest rates mean-revert, while equity prices drift upward. This single difference drives all modeling choices in fixed income markets.

**Career Relevance**: If you're interviewing for a rates quant role, you need to understand why mean reversion matters. Even for equity quants, understanding rates models helps with:
- Pricing equity derivatives with stochastic rates (quanto products, Section 29.3)
- Understanding term structure models that appear in multi-asset frameworks
- Recognizing when interest rate risk affects equity portfolio hedging (Ch 26)

### Why Mean Reversion Matters

Equity models (Ch 10–11) use geometric Brownian motion: $dS = \mu S \cdot dt + \sigma S \cdot dW$. Drift $\mu$ can be positive, so prices grow exponentially over time. There's **no anchor** — equities can wander arbitrarily far from any level.

Interest rates have an anchor. They mean-revert to a long-term level $\theta$ for three reinforcing reasons:
1. **Monetary policy** (the dominant force on a 1–2 year horizon): central banks set short rates and adjust policy when realised rates wander too far from targets. If rates are too high, the central bank cuts; too low, it hikes.
2. **Economic equilibrium** (the long-horizon force): real interest rates can't sustainably stay below GDP growth (savings would be confiscated by inflation) or above it (no productive investment would clear). So nominal rates anchor near a "neutral rate" plus expected inflation.
3. **No-arbitrage in the term structure**: the yield curve already prices in mean reversion via the expectations hypothesis. If it didn't, today's 30-year forward rate would explode under any reasonable short-rate dynamics.

**Mathematical intuition**: in $dr = \kappa(\theta - r) \cdot dt + \sigma \cdot dW$, the deterministic part $\kappa(\theta - r) \cdot dt$ is a **restoring force** — when $r$ is above $\theta$, the drift pulls it down; when below, the drift pulls it up. The strength is set by $\kappa$. The **half-life** of a deviation is $\ln 2 / \kappa$ — i.e. with $\kappa = 0.05$/year, half of any deviation from $\theta$ decays in about 14 years; with $\kappa = 0.5$/year, it decays in about 1.4 years.

**Why this matters for pricing**: long-dated rates options are *much* less variable than equity options of the same tenor would suggest — the mean reversion compresses the variance of $r_T$ relative to $\sigma\sqrt{T}$. This is why long-dated swaption vols are far below the naive integrated-vol levels you'd get from a non-mean-reverting model.

**Key Insight**: equities drift; rates revert. This single fact drives every fixed-income modelling choice — and it's why you need a different model toolbox once you cross the rates / equity boundary.

### Short-Rate Models

The simplest approach models the instantaneous short rate r(t). Two classic models:

#### Vasicek Model (Gaussian)

The Vasicek model (1977) is:

```
dr(t) = κ(θ - r(t))dt + σdW(t)
```

**Key characteristics**:
- **Mean reversion**: κ > 0 pulls r(t) toward long-term level θ
- **Gaussian**: The diffusion term σdW is additive, so rates can go negative (this happened in reality post-2008: EUR rates, JPY rates)
- **Closed-form bond prices**: Bond prices P(t,T) have analytical formulas (affine structure)
- **Tractability**: Easy to calibrate and simulate

**Limitations**: Negative rates are possible (though this can be realistic in some currencies).

#### CIR Model (Square-Root Process)

The Cox-Ingersoll-Ross (1985) model is:

```
dr(t) = κ(θ - r(t))dt + σ√r(t)dW(t)
```

**Key characteristics**:
- **Mean reversion**: Same structure as Vasicek
- **Square-root diffusion**: The σ√r(t)dW term ensures rates stay positive if the **Feller condition** 2κθ ≥ σ² holds
- **Closed-form bond prices**: Also affine, but formulas involve modified Bessel functions
- **Realistic**: Can't go negative (good for USD, historically)

**Comparison**: Use CIR when you need positive rates (USD). Use Vasicek when negative rates are possible (EUR, JPY). For modern markets with negative rates, extensions like Hull-White (time-dependent θ) are common.

### Hull-White Model (Extended Vasicek)

**Why Hull-White Matters**: Vasicek and CIR cannot fit the current term structure exactly (they have only 3 parameters: κ, θ, σ). **Hull-White extends Vasicek** to fit today's yield curve perfectly by making θ time-dependent.

**Formula**:
```
dr(t) = [θ(t) - κr(t)]dt + σdW(t)
```

where θ(t) is a **time-dependent function** chosen to match the current forward rate curve.

**Key Features**:
1. **Fits current curve**: Can price bonds consistently with observed yields
2. **Mean reversion**: Still has mean reversion (κ parameter)
3. **Tractable**: Closed-form formulas for bonds, caps, floors, swaptions
4. **Gaussian**: Rates can go negative (realistic post-2008)

**When to Use**:
- **Vasicek**: Academic, understanding intuition
- **Hull-White**: Practical calibration, pricing interest rate derivatives that must fit market quotes

#### Calibrating Hull-White to Market Data

**Calibration Target**: Match observed cap/swaption prices.

**Detailed Example: Calibrating to 3 Swaptions**

**Market Data** (ATM swaption prices, all struck at forward rates, prices per \$100M notional):

| Expiry | Tenor | Swaption Vol (Black) | Market Price |
|--------|-------|---------------------|--------------|
| 1Y | 5Y | 80 bps | \$450K |
| 2Y | 5Y | 75 bps | \$520K |
| 5Y | 5Y | 70 bps | \$680K |

**Step 1: Initial Parameter Guesses**

Start with reasonable values:
- Mean reversion: κ = 0.05 (5% per year, moderate mean reversion)
- Volatility: σ = 0.01 (100 basis points annualized)

**Step 2: Price Swaptions with Hull-White**

Use Hull-White closed-form swaption formula (Jamshidian decomposition, beyond our awareness scope but available in libraries).

**Initial model prices** (with κ=0.05, σ=0.01):
- 1Y×5Y: \$420K (model) vs $450K (market) → **Underpriced by $30K**
- 2Y×5Y: \$495K (model) vs $520K (market) → **Underpriced by $25K**
- 5Y×5Y: \$655K (model) vs $680K (market) → **Underpriced by $25K**

**Error metric**: RMSE = √[(30² + 25² + 25²)/3] ≈ \$27K

**Step 3: Optimize Parameters**

Adjust κ and σ to minimize RMSE. Use optimization algorithm (Levenberg-Marquardt, Nelder-Mead, etc.).

**Iteration 1**: Try κ=0.03 (slower mean reversion), σ=0.011 (higher vol)
- Model prices: \$445K, $515K, $675K
- RMSE: \$7K (better!)

**Iteration 2**: Try κ=0.028, σ=0.0108
- Model prices: \$450K, $520K, $680K
- RMSE: \$0.5K (**Nearly perfect!**)

**Final calibrated parameters**:
- κ = 0.028 (mean reversion speed)
- σ = 0.0108 (volatility)

**Validation**: Price a 3Y×5Y swaption (not in calibration set):
- Market price: \$600K
- Model price: \$598K
- Error: \$2K (0.3%, acceptable)

**Key Insight**: Hull-White with 2 parameters (κ, σ) can fit 3+ market instruments reasonably well. For better fit, you'd calibrate to 10-20 swaptions across different expiries/tenors.

#### Piecewise Constant Volatility (Extension)

For even better fit, extend Hull-White with **piecewise constant σ(t)**:

```
σ(t) = σ₁  for t ∈ [0, T₁]
       σ₂  for t ∈ [T₁, T₂]
       σ₃  for t ∈ [T₂, T₃]
       ...
```

**Example**: 3-piece volatility structure:
- Short-term (0-2Y): σ₁ = 120 bps (high vol near expiry)
- Medium-term (2Y-5Y): σ₂ = 90 bps
- Long-term (5Y+): σ₃ = 70 bps (lower vol for long-dated)

This allows fitting the **term structure of volatility** (short-dated options trade at different vol than long-dated).

**Calibration complexity**: With 3 vol parameters + 1 κ, you can fit 10-15 market instruments with RMSE <1%.

#### Hull-White vs Black Model for Caps/Floors

**Black model** (market standard):
- Prices each caplet independently using Black-Scholes-style formula
- Cannot ensure consistency across strikes/tenors
- Simple, widely used

**Hull-White model**:
- Prices entire cap strip consistently
- Ensures no-arbitrage across maturities
- More complex, but theoretically correct

**When to use which**:
- **Quoting/trading**: Black model (market standard)
- **Hedging/risk management**: Hull-White (consistent framework)
- **Exotic products**: Hull-White (path-dependent products need consistent model)

#### Practical Calibration Workflow

**1. Data Collection** (from broker quotes, Bloomberg):
- ATM swaption volatilities (10-20 points across expiry/tenor grid)
- Cap/floor volatilities (optional, additional calibration targets)
- Current yield curve (for θ(t) function)

**2. Initial Parameter Guesses**:
- κ: 0.03-0.05 (typical range for USD, EUR, GBP)
- σ: Match ATM vol level (e.g., if ATM swaption vol is 80 bps, start with σ≈0.008)

**3. Optimization**:
```python
# Pseudocode
def calibration_error(params):
    kappa, sigma = params
    model_prices = hw_swaption_prices(kappa, sigma, market_swaptions)
    return sum((model_price - market_price)^2 for each swaption)

optimal_params = scipy.optimize.minimize(calibration_error, initial_guess)
```

**4. Validation**:
- Price out-of-sample instruments (swaptions not in calibration set)
- Check that model prices are within bid-ask spread
- Ensure parameters are stable (don't change dramatically day-to-day)

**5. Production Use**:
- Recalibrate daily (or intraday for active desks)
- Monitor calibration quality (RMSE, parameter stability)
- Alert if calibration fails (optimization doesn't converge, parameters jump)

#### Real Example: USD Hull-White Calibration (2023 Data)

**Market environment**:
- Fed funds rate: 5.25%
- 10-year Treasury yield: 4.5%
- Swaption volatilities: Elevated (post-COVID, post-inflation surge)

**Calibrated parameters**:
- κ = 0.045 (mean reversion speed, higher than historical due to Fed tightening)
- σ = 0.012 (120 basis points, higher vol environment)

**Calibration quality** (20 swaptions):
- RMSE: $3.2K per $100M notional (0.003%, excellent)
- Max error: \$8K (0.008%, within bid-ask spread)
- Parameter stability: κ varied 0.040-0.050 over 6 months (stable)

**Application**: Price a Bermudan swaption (callable swap):
- Market quote (when available): $1.2M per $100M notional
- Hull-White model: \$1.18M
- Error: 1.7% (acceptable for exotic product)

**Key Lesson**: Hull-White calibration to 10-20 liquid instruments (ATM swaptions) provides sufficient accuracy for pricing exotic interest rate products.

### Affine Term Structure Models

Both Vasicek and CIR are **affine term structure models**. This means bond prices have the form:

```
P(t,T) = exp(A(t,T) - B(t,T)r(t))
```

where A(t,T) and B(t,T) are deterministic functions of time. The "affine" name comes from the fact that log bond prices are affine (linear plus constant) in the short rate.

**Why this matters**: Affine models are tractable—you can price caps, floors, and swaptions analytically (see below). Non-affine models require numerical methods.

### Standard Interest Rate Derivatives

#### Caps and Floors

A **cap** is a portfolio of **caplets**. Each caplet is like a call option on the floating rate. At each payment date, if the floating rate exceeds the strike K, the caplet pays (rate - K) × notional × accrual.

A **floor** is the opposite: a portfolio of **floorlets** (put options on rates).

**Pricing**: Market convention uses the **Black model** (Black, 1976), which is analogous to Black-Scholes but for forward rates. FX markets also use Black-Scholes-style formulas for options on forwards.

**Market size**: Caps/floors are liquid products. A 5-year cap on 3-month SOFR with strikes at current forward rates might cost 0.5-1% of notional.

#### Swaptions

A **swaption** is an option to enter into an interest rate swap. At expiry, if the swap rate is favorable, the holder exercises:
- **Payer swaption**: Right to pay fixed rate (exercises if swap rate > strike)
- **Receiver swaption**: Right to receive fixed rate (exercises if swap rate < strike)

**Pricing**: Also uses Black model. Market quotes swaptions by their **Black implied volatility** (similar to equity options quoting implied vol).

#### Market Conventions

Interest rate markets have specific conventions:
- **Day count**: Actual/360, 30/360, Actual/365
- **Payment frequency**: Quarterly, semi-annual
- **Fixed vs floating leg**: Swaps exchange fixed payments for floating (SOFR, Libor replacement)

These conventions matter for pricing but are beyond our awareness-level scope. For interviews, know they exist.

### Libor Market Model (LMM) Overview

The **Libor Market Model** (Brace-Gatarek-Musiela, 1997) models forward Libor rates directly, rather than the short rate. Each forward rate L(t, T_i, T_{i+1}) follows:

```
dL_i(t) = μ_i(t)dt + σ_i(t)L_i(t)dW_i(t)
```

**Key insight**: LMM prices are consistent with market quotes for caps/floors/swaptions because you calibrate to those quotes directly.

**Comparison to HJM**: Heath-Jarrow-Morton models the entire forward rate curve f(t,T). LMM discretizes this into a set of forward Libor rates. LMM is more practical; HJM is more theoretically elegant.

**Why it matters**: LMM is the industry standard for pricing exotic interest rate products (Bermudan swaptions, callable bonds). If you're interviewing for rates quant roles, you'll need deeper knowledge than this overview provides.

### Real Example: SOFR Curve Modeling

The Secured Overnight Financing Rate (SOFR) replaced Libor as the USD benchmark. Historical SOFR data (2018-2023) shows:
- Mean reversion speed κ ≈ 2 (rates revert with half-life ≈ 0.35 years)
- Long-term level θ ≈ 0.025 (2.5%)
- Volatility σ ≈ 0.01 (100 basis points annualized)

A Vasicek model with these parameters can generate realistic SOFR paths for stress testing or Monte Carlo pricing.

**Calibration**: Fit to historical SOFR data using maximum likelihood or moment matching. For production, you'd also fit to caps/floors market quotes.

### Visual Aids {#section-29-1-visual-aids}

**Diagram 1: Mean-Reverting Path vs Geometric Brownian Motion**

```
Interest Rate (Mean-Reverting):
Rate (%)
  4% |        ╱╲    ╱╲
     |       ╱  ╲  ╱  ╲
θ=2.5|------╱----╲╱----╲---╱----- θ (long-term level)
     |    ╱            ╲╱
  1% |   ╱
     └────────────────────────────> Time
     0      1Y      2Y      3Y

Equity Price (Geometric Brownian Motion):
Price
\$150 |                      ╱
     |                    ╱
\$100 |           ╱-------
     |         ╱ (continuous drift upward)
\$50  |   ----╱
     └────────────────────────────> Time
     0      1Y      2Y      3Y
```
**Key Difference**: Interest rates revert to θ (monetary policy anchor). Equity prices drift without bound.

---

**Diagram 2: Caplet Payoff Structure**

```
Payoff (USD)
     |              ╱
     |            ╱
     |          ╱ (45° line)
     |        ╱
     |      ╱
     |    ╱
     |  ╱
  0  |╱______________|_________> Floating Rate (\%)
     0    Strike K     
     
Payoff = max(Floating_Rate - K, 0) × Notional × Accrual

Example: \$100M notional, K=3\%, Accrual=0.25 (quarterly)
- If Floating_Rate = 2.5\%: Payoff = 0 (out-of-money)
- If Floating_Rate = 3.5\%: Payoff = 0.5\% × $100M × 0.25 = $125K
- If Floating_Rate = 4.0\%: Payoff = 1.0\% × $100M × 0.25 = $250K
```

### Where to Learn More {#section-29-1-where-to-learn-more}

For comprehensive coverage:
- **Brigo & Mercurio (2006)**: Interest Rate Models – Theory and Practice – Industry standard, covers LMM, HJM, calibration.
- **Hull (2017)**: Options, Futures and Other Derivatives Ch 30-32 – Introductory treatment.
- **Rebonato (2002)**: Modern Pricing of Interest-Rate Derivatives – Practitioner perspective.

**Interview tip**: If asked "Why do interest rates mean-revert?", answer: "Central bank policy and economic equilibrium create a restoring force. Unlike equity prices which can drift, rates are anchored by monetary policy targets."

---

## 29.2: Credit Risk and CVA (2-3 pages) {#section-29-2-credit-risk-and-cva-2-3-pages}

### Why This Matters {#section-29-2-why-this-matters}

Post-2008, counterparty credit risk became central to derivatives pricing. The failures of AIG (massive CDS exposure) and Lehman (counterparty defaults) showed that **derivatives counterparties can default, and this has a cost**.

**CVA (Credit Valuation Adjustment)** is now a standard pricing component. For uncollateralized 5–10Y swaps with investment‑grade counterparties, CVA is typically on the order of 0.01–0.20\% of notional (≈1–20 bps), and can be higher for riskier names or option‑like exposures.

**Career Relevance**: 
- **Credit/CVA quant**: Deep expertise in credit models, CVA/XVA calculations
- **Equity quant**: May encounter counterparty risk in OTC equity options, equity swaps
- **Risk management**: CVA is a key risk metric, connects to regulatory capital (Section 29.7)

### Structural Models vs Intensity-Based Models

There are two main approaches to modeling default:

#### Structural Models (Merton 1974)

**Key idea**: Default occurs when a company's assets fall below its liabilities. This is the same framework as Chapter 19's structural credit risk.

**Merton model**: Firm value V(t) follows geometric Brownian motion. Default happens at maturity T if V(T) < debt D. The probability of default is like a put option on V(T) with strike D.

**Distance to default**: A measure of how far assets are from liabilities (in standard deviations). Lower distance → higher credit spread.

**When to use**: Good for default prediction, fundamental analysis. Less common for derivatives pricing because it's harder to calibrate to CDS spreads.

#### Intensity-Based Models (Reduced-Form)

**Key idea**: Default is an exogenous event (like a Poisson process). The **hazard rate** λ(t) is the instantaneous probability of default.

**Survival probability**: P(τ > t) = exp(-∫₀ᵗ λ(s)ds), where τ is the default time.

**Why it works**: You can calibrate λ(t) directly to CDS spreads. This makes it practical for derivatives pricing.

**When to use**: Standard for CDS pricing, CVA calculations, XVA frameworks.

**Connection to Ch 19**: Chapter 19 introduced intensity models for operational risk. The same Poisson framework applies to credit default.

### CDS Pricing Basics

A **Credit Default Swap (CDS)** is insurance on default. The protection buyer pays a periodic premium (CDS spread) and receives a payment if the reference entity defaults.

**Par spread**: The CDS spread that makes the NPV = 0. Market quotes CDS by their par spread.

**Approximate relationship**: CDS spread ≈ λ × LGD, where:
- λ is the hazard rate (default intensity)
- LGD is Loss Given Default (typically 60\% for senior debt, 40\% for subordinated)

**Example**: If 5-year CDS trades at 200 bps (2\%), and LGD = 60\%, then λ ≈ 200/60 = 3.33\% per year. This means the 5-year default probability is approximately 1 - exp(-0.0333 × 5) ≈ 15.3\%.

**Note**: This is simplified. Full CDS pricing accounts for the term structure of λ(t) and recovery timing.

### CVA Formula and Intuition

**CVA (Credit Valuation Adjustment)** is the price of the option that the counterparty has to default on you when the trade is in your favour.

Read it that way and the structure of the formula falls out: you only care about the future states where you are *owed* money (the option is in the money), you weight each of those states by the chance the counterparty defaults around then ($\Delta\mathrm{PD}$), and you scale by what you actually lose given default (LGD).

A practical unilateral CVA discretization is:

```
CVA ≈ LGD × Σ_t DF(t) × ΔPD(t) × EPE(t)
```

where:
- **LGD** = loss given default ($1 - $ recovery rate, typically 60\%) — pulled outside the sum because it's constant for a given counterparty.
- **DF(t)** = discount factor to time $t$.
- **ΔPD(t)** = incremental default probability over the period ending at $t$.
- **EPE(t)** = Expected Positive Exposure at $t$ — the average of the *positive* part of the (discounted) MTM across simulated paths at $t$. The "positive part" is the option-on-default.

**Three takeaways from the formula**:
1. CVA is **non-negative** for an unhedged book — you can only lose from their default, never gain.
2. CVA scales with **time** (longer trades have more default opportunities and bigger EPE) and **vol** (higher vol → larger EPE because exposure is the max of the MTM with zero, which is a call on the trade's MTM).
3. CVA scales **linearly with LGD** but **non-linearly with PD** — doubling the counterparty's CDS spread roughly doubles CVA only when defaults are rare; for already-distressed counterparties the ΔPD distribution shifts noticeably.

**Unilateral vs bilateral**: unilateral CVA (we worry about them defaulting) is standard. Bilateral CVA adds DVA (Debit Valuation Adjustment, benefit from our own default — controversial, not always used; see below).

### XVA Glossary

Post-2008, banks recognized multiple valuation adjustments:

1. **CVA (Credit Valuation Adjustment)**: Cost of counterparty credit risk (discussed above)

2. **DVA (Debit Valuation Adjustment)**: Benefit from our own default risk. If we default, we don't pay what we owe. This is controversial—can we value our own default as a benefit? Accounting standards have evolved on this.

3. **FVA (Funding Valuation Adjustment)**: Cost of funding uncollateralized positions. If we can't post/receive collateral, we need to fund margin calls, which costs money (funding spread over risk-free rate).

4. **KVA (Capital Valuation Adjustment)**: Cost of regulatory capital (Section 29.7). Capital is expensive (10-15\% cost of equity), so capital-intensive trades need to compensate.

**Relationship**: Total XVA = CVA + FVA + KVA + other adjustments (MVA for initial margin, ColVA for collateral). All are priced into client trades.

**Industry practice**: Most banks compute XVA centrally and charge it to trading desks. XVA desks manage the aggregate portfolio risk.

### Real Example: Interest Rate Swap CVA (Detailed Walkthrough) {#section-29-2-swap-cva-walkthrough}

Consider a 5-year interest rate swap where we are the fixed-rate receiver:
- Notional: \$100M
- Counterparty: Investment-grade company (CDS spread = 100 bps)
- Swap: Receive fixed 3\%, pay floating SOFR
- LGD: 60\% (typical for senior unsecured debt)
- Recovery rate: 40\%

**Step 1: Build EPE Profile**

The Expected Positive Exposure (EPE) is the expected value of the swap **when we're owed money** (mark-to-market > 0). We need to simulate interest rate paths and calculate when the swap has positive value to us.

**Intuition**: Early in the swap, rates haven't moved much, so EPE is low. Mid-life (year 2-3), rates could have moved significantly, creating large positive or negative values. Near maturity, there's less time remaining, so exposure decays.

**Simplified EPE profile** (from Monte Carlo simulation):
- Year 0: \$0 (swap at par)
- Year 1: \$0.8M
- Year 2: \$1.5M
- Year 3: \$2.0M (peak exposure)
- Year 4: \$1.2M
- Year 5: \$0.3M (swap matures soon)

**Step 2: Calculate Hazard Rate**

From CDS spread to hazard rate:
```
CDS spread ≈ λ × LGD
100 bps = λ × 60\%
λ ≈ 100 bps / 60\% = 167 bps = 1.67\% per year
```

This means the probability of default in any given year is approximately 1.67\% (continuous intensity).

**Step 3: Calculate Default Probabilities**

Survival probability to year t: P(survive to t) = exp(-λ × t)

Default probability in year t: P(default in year t) = P(survive to t-1) - P(survive to t)

| Year | Survival Prob | Default Prob | EPE (USD M) | Discounted EPE |
|------|---------------|--------------|----------|----------------|
| 1    | 98.34%        | 1.66%        | 0.8      | 0.8 / 1.03     |
| 2    | 96.71%        | 1.63%        | 1.5      | 1.5 / 1.03²    |
| 3    | 95.10%        | 1.61%        | 2.0      | 2.0 / 1.03³    |
| 4    | 93.51%        | 1.59%        | 1.2      | 1.2 / 1.03⁴    |
| 5    | 91.94%        | 1.57%        | 0.3      | 0.3 / 1.03⁵    |

**Step 4: Calculate CVA**

```
CVA = LGD × Σ [ DF(t) × ΔPD(t) × EPE(t) ]
```

Detailed calculation:
```
Year 1: 0.60 × (0.8 / 1.03¹) × 0.0166 = 0.60 × 0.777 × 0.0166 = \$7.7K
Year 2: 0.60 × (1.5 / 1.03²) × 0.0163 = 0.60 × 1.414 × 0.0163 = \$13.8K
Year 3: 0.60 × (2.0 / 1.03³) × 0.0161 = 0.60 × 1.830 × 0.0161 = \$17.7K
Year 4: 0.60 × (1.2 / 1.03⁴) × 0.0159 = 0.60 × 1.066 × 0.0159 = \$10.2K
Year 5: 0.60 × (0.3 / 1.03⁵) × 0.0157 = 0.60 × 0.259 × 0.0157 = \$2.4K

Total CVA = 7.7 + 13.8 + 17.7 + 10.2 + 2.4 = $51.8K ≈ $52K
```

**As percentage of notional**: CVA ≈ $52K / $100M ≈ **0.052% (≈ 5.2 bps)**

This is within a typical range of roughly 0.01–0.20% (≈1–20 bps) for uncollateralized 5–10Y swaps with investment‑grade counterparties, higher for riskier names or option‑like exposures.

**Step 5: Impact on Pricing**

Without CVA adjustment:
- Swap NPV at inception: \$0 (par swap)
- Fair value: \$0

With CVA adjustment:
- Swap NPV at inception: \$0 - $52K = -$52K
- **We should pay \$52K less upfront OR charge higher fixed rate**

To charge CVA as a spread:
```
CVA spread ≈ CVA / (PV of annuity)
PV annuity ≈ 4.58 (5-year annuity at 3% discount)
CVA spread ≈ $52K / ($100M × 4.58) = 0.011% = 1.1 bps
```

So we should **receive 3.011% fixed instead of 3%** to compensate for CVA.

**Key Insight**: For a high-quality counterparty (100 bps CDS), CVA is "only" ≈0.05% (~5 bps) of notional, but it's still \$52K on a \$100M trade. For a weaker counterparty (500 bps CDS), CVA could be 2-5× higher. This is why CVA/XVA desks exist — to centrally manage and price this risk.

### DVA (Debit Valuation Adjustment) - Detailed Treatment {#section-29-2-dva-detailed}

**Definition**: DVA is the **benefit** from our own default risk. If we default, we don't have to pay what we owe to the counterparty. This creates a "negative cost" (i.e., a benefit).

**Formula**: Similar to CVA, but from the counterparty's perspective:

```
DVA = E[DF × LGD_own × ENE]
```

where:
- **LGD_own**: Our loss given default (our recovery rate)
- **ENE**: Expected Negative Exposure (how much we owe them if we default)

**The Controversy**: Should banks value their own default as a benefit?

**Arguments FOR DVA**:
1. **Accounting symmetry**: If we charge CVA (cost of their default), we should recognize DVA (benefit of our default)
2. **Economic reality**: In competitive markets, our credit spread affects pricing. If we're risky, we should pay less upfront (counterparty demands compensation)
3. **Hedging perspective**: We can hedge our own credit risk (buy CDS on ourselves), so DVA has economic value

**Arguments AGAINST DVA**:
1. **Moral hazard**: Valuing our own default incentivizes risky behavior ("we profit if we fail")
2. **Realizability**: Can we actually "realize" this benefit? Only if we default, which destroys the business
3. **Perverse incentives**: During 2008 crisis, some banks reported DVA gains as their credit spread widened (profit from becoming riskier!)

**Accounting Treatment Evolution**:
- **Pre-2008**: Most banks ignored DVA
- **2008-2015**: IFRS 13, ASC 820 required DVA recognition (fair value accounting)
- **Post-2015**: Regulatory capital adjustments exclude DVA gains from Tier 1 capital (can't use DVA to meet capital requirements)
- **Current practice**: DVA is recognized in financial statements but filtered out of regulatory capital and often bonus calculations

**Detailed Example: DVA Calculation**

Consider the same 5-year interest rate swap from the CVA example, but now calculate DVA:

**Setup**:
- Notional: \$100M
- Swap: Pay fixed 3%, receive floating SOFR
- Our CDS spread: 150 bps (we are slightly riskier than the counterparty)
- LGD_own: 60%
- Recovery rate: 40%

**Step 1: Build ENE Profile**

Expected Negative Exposure (ENE) is when the swap has negative value to us (we owe money). This is the mirror of EPE.

**Simplified ENE profile**:
- Year 0: \$0
- Year 1: \$0.7M
- Year 2: \$1.3M
- Year 3: \$1.8M (peak)
- Year 4: \$1.1M
- Year 5: \$0.2M

**Step 2: Our Hazard Rate**
```
Our CDS spread = 150 bps
λ_own = 150 bps / 60% = 250 bps = 2.5% per year
```

**Step 3: Calculate DVA**

```
DVA = LGD_own × Σ [ DF(t) × PD_own(t) × ENE(t) ]

Year 1: 0.60 × (0.7 / 1.03¹) × 0.025 = \$10.2K
Year 2: 0.60 × (1.3 / 1.03²) × 0.025 = \$18.9K
Year 3: 0.60 × (1.8 / 1.03³) × 0.025 = \$25.0K
Year 4: 0.60 × (1.1 / 1.03⁴) × 0.025 = \$14.6K
Year 5: 0.60 × (0.2 / 1.03⁵) × 0.025 = \$2.5K

Total DVA = 10.2 + 18.9 + 25.0 + 14.6 + 2.5 = $71.2K ≈ $71K
```

**Step 4: Bilateral CVA**

```
Unilateral CVA (their default): -\$52K (cost to us)
DVA (our default): +\$71K (benefit to us)
Bilateral CVA = -\$52K + $71K = +$19K
```

**Interpretation**: We're slightly riskier than the counterparty (150 bps vs 100 bps), so our DVA (+\$71K) exceeds their CVA (-$52K). **Net effect: We should receive $19K upfront** to compensate for the bilateral credit risk.

**The Paradox**: As our credit quality worsens (CDS spread widens), DVA increases. During 2008 crisis:
- Bank CDS spreads widened from 100 bps → 500 bps
- DVA gains appeared in P&L (billions for major banks)
- Public outcry: "Banks profit from their own demise?"
- Regulatory response: Exclude DVA from regulatory capital

**Current Practice**: Most banks:
1. Calculate bilateral CVA (including DVA) for accounting
2. Exclude DVA from regulatory capital
3. Exclude DVA from trader compensation (no bonus for becoming riskier!)
4. Focus on CVA hedging, not DVA "monetization"

### FVA (Funding Valuation Adjustment) - Detailed Treatment {#section-29-2-fva-detailed}

**Definition**: FVA is the cost of funding uncollateralized positions. Even if there's no default, funding costs money.

**Why FVA Matters**: Post-2008, the risk-free rate doesn't exist. Banks fund at SOFR + spread. For uncollateralized trades, this creates a cost.

**Formula**: 
```
FVA = E[DF × (Funding_Spread) × Exposure]
```

where Funding_Spread is the cost of borrowing above risk-free rate.

**Key Distinction from CVA**:
- **CVA**: Cost of counterparty default (probabilistic, depends on LGD × PD)
- **FVA**: Cost of funding the exposure (deterministic given funding curve, no default required)

**When FVA Dominates**:
1. **High-quality counterparties**: CVA spread is small (≈0.5–3 bps), while FVA spread can be ≈1–10 bps
2. **Long-dated trades**: Funding costs accumulate with maturity
3. **Uncollateralized trades**: Without a CSA, funding cost applies to positive exposure

**Detailed Example: FVA Calculation**

**Setup**: Same 5-year interest rate swap:
- Notional: \$100M
- Swap: Receive fixed 3%, pay floating SOFR
- Counterparty: High quality (AAA, CVA ≈ \$20K, very low)
- **Uncollateralized**: No CSA, no collateral posted
- Funding spread: 80 bps (cost to borrow above SOFR)

**Step 1: Funding Exposure Profile**

For uncollateralized trades, we approximate funding exposure by the **expected positive exposure (EPE)**. If funding benefits on negative exposures are modeled, they are captured separately as an FBA (Funding Benefit Adjustment).

**Average exposure** (simplified):
- Year 1: \$0.8M
- Year 2: \$1.5M
- Year 3: \$2.0M (peak)
- Year 4: \$1.2M
- Year 5: \$0.3M

**Step 2: Calculate FVA**

```
FVA = Σ [ DF(t) × Funding_Spread × Exposure(t) ]

Year 1: (0.8 / 1.03¹) × 0.80% = \$6.2K
Year 2: (1.5 / 1.03²) × 0.80% = \$11.3K
Year 3: (2.0 / 1.03³) × 0.80% = \$14.6K
Year 4: (1.2 / 1.03⁴) × 0.80% = \$8.5K
Year 5: (0.3 / 1.03⁵) × 0.80% = \$2.1K

Total FVA = 6.2 + 11.3 + 14.6 + 8.5 + 2.1 = $42.7K ≈ $43K
```

**As percentage of notional**: FVA ≈ $43K / $100M ≈ **0.043% ≈ 4.3 bps**

An equivalent approximation aggregates discounted exposures:

```
FVA = ∫ DF(t) × Funding_Spread × EPE(t) dt

With continuous compounding and averaging:
FVA ≈ Funding_Spread × Σ[DF(t) × EPE(t)]

For our swap:
Σ[DF(t) × EPE(t)] ≈ $1.4M × 4.58 (5-year annuity factor) = $6.4M·years

FVA = 0.80% × $6.4M = $51K
```

**Comparison**:
- CVA: \$20K (high-quality counterparty)
- FVA: \$51K
- **FVA > CVA** for high-quality counterparties!

**Step 3: Impact on Pricing**

Without adjustments:
- Fair swap rate: 3.000%

With CVA + FVA:
- Total adjustment: \$20K + $51K = $71K
- Spread adjustment: $71K / ($100M × 4.58) = 0.0155% ≈ **1.55 bps**
- **Fair swap rate: 3.0155%** (we should receive 1.55 bps more)

**Key Insight**: Even for AAA counterparties, FVA matters. For lower-quality counterparties, both CVA and FVA are significant.

**Collateralized vs Uncollateralized**:
- **Collateralized (CSA with daily margining)**: FVA ≈ 0 (collateral funds the exposure)
- **Uncollateralized**: FVA = full funding cost as calculated above
- **Threshold CSA**: FVA applies only above threshold

### MVA (Margin Valuation Adjustment) - Detailed Treatment {#section-29-2-mva-detailed}

**Definition**: MVA is the cost of posting **initial margin** for uncleared bilateral derivatives (post-Dodd-Frank/EMIR regulation).

**Why MVA Matters**: After 2008, regulators required initial margin for OTC derivatives between financial entities. This margin is costly:
1. Must be posted upfront (uses capital)
2. Must be segregated (can't be rehypothecated)
3. Earns low returns (only cash/Treasuries in segregated accounts)

**Formula**:
```
MVA = Funding_Spread × Average_IM × Tenor_Annuity_Factor
```

where the **funding spread** is the cost of funding the IM *above* the rate that segregated cash collateral earns (typically near OIS/SOFR). SIMM_Margin is calculated per Section 29.7.

**Detailed Example: MVA Calculation**

**Setup**: 5-year uncleared equity total return swap (SIMM applies). Note: SIMM for an equity TRS is materially lower than for an options book of the same notional, because the TRS has roughly linear delta exposure and very little vega/curvature, where §29.7's options-book example sits.
- Notional: \$100M
- SIMM initial margin: \$8M (≈8\% of notional — typical for an equity TRS; an options-heavy book would be 10–15\% per §29.7)
- Bank's unsecured funding rate: 4\% (SOFR 3\% + 100 bps spread)
- Rate earned on segregated cash IM: ≈ SOFR (3\%)
- **Funding spread used for MVA**: 4\% − 3\% = **100 bps**
- Tenor: 5 years

**Step 1: Annual MVA Cost**

```
Annual MVA = SIMM_Margin × Funding_Spread
           = $8M × 1%
           = $80K per year
```

**Step 2: Present Value of MVA**

```
MVA = Σ [DF(t) × Annual_MVA]
    = $80K × 4.58 (5-year annuity factor at 3%)
    ≈ $367K
```

**As percentage of notional**: MVA ≈ \$367K / \$100M ≈ **0.37%**

(If the bank funds wholesale at +400 bps over the rate earned on segregated IM — common for weaker credits or stressed conditions — the same calculation gives MVA ≈ 1.47\%, which is the figure quoted in the older XVA literature and used in the waterfall diagram below.)

**Comparison of XVA Components** (for our 5-year \$100M trade, **stressed-funding scenario** — 400 bps spread of unsecured funding over the rate earned on segregated IM):
- CVA: \$52K (0.05\%)
- DVA: +\$71K (0.07\%, benefit)
- FVA: \$51K (0.05\%)
- **MVA: \$1,470K (1.47\%) ← Dominates** (under +400 bps funding spread). At +100 bps spread (more typical in calm conditions), MVA collapses to ≈\$367K / 0.37\%.
- **Net XVA (excl. KVA), stressed-funding case**: −\$52K − \$51K − \$1,470K + \$71K ≈ **−\$1,502K (−1.5\%)**

**Key Insight**: MVA is the most volatile XVA component because it scales linearly with the bank's wholesale funding spread above the IM-collateral rate. In calm markets MVA is ≈30–50 bps; in stressed funding conditions it can become the single largest XVA charge.

**Why MVA is Large**:
1. SIMM margin is substantial (8-15% of notional)
2. Margin is funded for entire life of trade
3. Margin earns low return (opportunity cost)

**Mitigation Strategies**:
1. **Central clearing**: CCP margin may be lower than bilateral SIMM
2. **CSA negotiation**: Reduce SIMM through better collateral terms
3. **Portfolio netting**: SIMM benefits from netting across trades with same counterparty
4. **Cleared vs bilateral**: For some products, clearing is cheaper (lower margin, no MVA)

### Wrong-Way Risk

**Definition**: wrong-way risk (WWR) is when the **exposure and the counterparty's default probability are positively correlated** — i.e. when the trade is most in your favour, the counterparty is most likely to fail to pay you.

**Why "wrong way"?** Standard CVA implicitly assumes exposure $E(t)$ and default time $\tau$ are independent. Under that assumption, $\mathbb{E}[E(\tau)\mathbf{1}_{\tau \le T}] = \mathbb{E}[E(\tau)] \cdot \mathbb{P}(\tau \le T)$, and the formula at the top of this section follows. WWR breaks the independence:

$$\mathbb{E}[E(\tau) \mathbf{1}_{\tau \le T}] \gt \mathbb{E}[E(\tau)] \cdot \mathbb{P}(\tau \le T)$$

— the realised exposure-at-default is *larger* than the average exposure, because the default is concentrated in the states where you're owed the most. The naive CVA *underestimates* the actual loss, often by 50–300\% in textbook WWR setups (Greek bank selling Greek-sovereign CDS, or AIG-on-MBS in 2008).

The mirror case is **right-way risk** (exposure and default *negatively* correlated): a commodity producer hedging short futures with a bank — when oil rallies, the producer's CDS spread tightens (its assets are worth more) and your exposure to the producer rises. The two effects offset, naive CVA *overstates* the loss, and you get a small CVA discount.

Operationally, you can layer WWR onto a CVA engine by sampling default times conditionally on each path's exposure (an α-multiplier or a structural-model copula); regulators require banks to identify specific WWR positions and surcharge their capital (typically 2–3× CVA capital for those trades).

**Types of WWR**:

**1. Specific Wrong-Way Risk**: Direct legal/economic link between exposure and counterparty credit
- Example: Buying protection (CDS) on sovereign debt from a bank in that sovereign (Greek bank selling CDS on Greek government)
- Example: Receiving equity upside from issuer itself (total return swap on Apple stock, where Apple is counterparty)

**2. General Wrong-Way Risk**: Statistical correlation, no direct link
- Example: Commodity swap with commodity producer (if oil prices rise, exposure to producer increases, but oil producer also becomes stronger → Actually this is right-way risk!)
- Example: FX forward with emerging market bank (if EM currency weakens, exposure increases, AND bank credit worsens → Wrong-way risk)

**Detailed Example: Sovereign CDS Wrong-Way Risk**

**Setup**: 
- Trade: Buy 5-year CDS protection on Greek government bonds
- Counterparty: Greek bank
- Notional: €100M
- CDS spread: 500 bps (Greece is risky)
- Bank CDS spread: 300 bps (bank is also risky, but less than sovereign)

**The Problem**: If Greece defaults:
1. CDS should pay out: (1 - Recovery) × €100M ≈ €60M (assuming 40% recovery)
2. BUT Greek bank is likely insolvent if Greece defaults (banks hold lots of sovereign debt)
3. Bank defaults → CDS protection is worthless

**CVA Calculation Without WWR** (independence assumption):

```
CVA ≈ Σ DF(t) × LGD × ΔPD(t) × EPE(t)
    ≈ (300 bps / 60%) × EPE_avg   # using λ ≈ spread/LGD as a shortcut
    ≈ 5% × \$20M (average EPE for CDS over horizon)
    ≈ \$1M (≈1% of notional, rough)
```

**CVA Calculation With WWR** (perfect correlation):

If Greece defaults, bank defaults with high probability (say 90%):

```
P(Both default) = P(Greece defaults) × P(Bank defaults | Greece defaults)
                = 5% per year × 90%
                = 4.5% per year

This is much higher than independent probability:
P(Bank defaults alone) = 3% per year

WWR multiplier = 4.5% / 3% = 1.5×

CVA_with_WWR = CVA_without_WWR × WWR_multiplier
             = $1M × 1.5 = $1.5M (1.5% of notional)
```

**Impact**: Wrong-way risk increases CVA by 50% in this example. For perfect correlation, it could be 2-3× higher.

**Regulatory Treatment**:
- Basel III requires banks to identify and surcharge WWR positions
- Specific WWR: Capital multiplier of 2-3× for CVA capital
- General WWR: Must model correlation between exposure and credit spread

**Real-World Examples**:

**1. 2008 AIG Crisis** (massive WWR):
- AIG sold CDS protection on mortgage-backed securities
- When mortgages defaulted, AIG's exposure increased
- Simultaneously, AIG's credit quality collapsed (credit spreads widened)
- Perfect wrong-way risk: Maximum exposure when most likely to default
- Result: AIG required \$182B government bailout

**2. Greek Crisis (2010-2012)**:
- Greek banks held Greek government bonds
- Greek banks sold CDS protection on Greek bonds
- When Greece defaulted (2012 restructuring), banks were insolvent
- CDS buyers had worthless protection

**3. Lehman Brothers (2008)**:
- Many derivatives counterparties had exposure to Lehman
- As financial crisis intensified, exposure to Lehman increased (MTM moved against Lehman)
- Simultaneously, Lehman's credit quality deteriorated
- When Lehman filed bankruptcy, massive CVA losses realized

**Mitigation**:
1. **Avoid specific WWR**: Don't buy protection from related entities
2. **Collateralization**: CSA with low thresholds reduces WWR impact (daily margining limits exposure)
3. **Central clearing**: CCP removes bilateral counterparty risk
4. **Diversification**: Spread exposure across multiple counterparties

**Key Insight**: Wrong-way risk is the most dangerous form of counterparty risk. It concentrates losses exactly when you can least afford them. CVA models that ignore WWR underestimate risk by 50-300%.

### Visual Aids {#section-29-2-visual-aids}

**Diagram 1: CDS Cash Flow Structure**

```
Protection Buyer (pays premium)
     ↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓ (200 bps quarterly)
────────────────────────────────────────> Time
  Q1  Q2  Q3  Q4  Q5 ... Q20 (5 years)
                     ↑
                  DEFAULT!
                     
Protection Seller pays:
(1 - Recovery) × Notional = 60% × $100M = $60M

No Default: Buyer pays premiums for 5 years, receives nothing
Default in Year 3: Buyer paid premiums for 3 years, receives \$60M
```

---

**Diagram 2: Expected Positive Exposure (EPE) Profile**

```
EPE (USD M)
  2.0 |           •              ← Peak exposure (Year 3)
      |         •   •
  1.5 |       •       •
      |     •           •
  1.0 |   •               •
      | •                   •
  0.5 |                       •
      |                         •
  0.0 |•─────────────────────────•─> Time (years)
      0   1   2   3   4   5

Why this shape?
- Year 0-1: Swap just started, rates haven't moved much
- Year 2-3: Maximum uncertainty, highest potential exposure
- Year 4-5: Swap near maturity, less time for rates to move
```

---

**Diagram 3: XVA Waterfall (5-Year \$100M Swap)**

```
NPV (USD K)
   0 ├──────────┐
     │  Base    │
     │   NPV    │
 -52 ├──────────┤
     │   CVA    │ -\$52K (counterparty default cost)
-103 ├──────────┤
     │   FVA    │ -\$51K (funding cost)
-1573├──────────┤
     │   MVA    │ -\$1,470K (margin posting cost)
-1643├──────────┤
     │   KVA    │ -\$70K (capital cost)
-1643├──────────┘ XVA-Adjusted NPV = -\$1,643K

Total XVA charge: 1.64% of notional
MVA dominates (≈90% of total XVA)
```

---

**Diagram 4: Wrong-Way Risk Correlation Types**

```
Exposure to Counterparty (USD M)

 50 |                        ╱  ← WRONG-WAY RISK
    |                      ╱     (exposure ↑ when credit ↓)
 40 |                    ╱       Example: Greek bank selling
    |                  ╱         CDS on Greek government
 30 |                ╱
    |              ╱
 20 |            ╱         
    |          ╱
 10 |        ╱    
    |──────────────────────────────> Credit Spread (bps)
    0  100  200  300  400  500


 50 |────────────────────  ← GENERAL RISK
    |                        (no correlation)
 30 |                        Example: US bank with
    |                        unrelated corporates
 10 |
    |──────────────────────────────> Credit Spread (bps)
    0  100  200  300  400  500


 50 |╲                      ← RIGHT-WAY RISK
 40 | ╲                       (exposure ↓ when credit ↓)
 30 |  ╲                      Example: Commodity producer,
 20 |   ╲                     oil price ↑ → credit better
 10 |    ╲                    AND exposure ↑
    |     ╲
    |──────╲─────────────────────> Credit Spread (bps)
    0  100  200  300  400  500
```

### XVA Comparison Table

| Component | Definition | Formula | Typical Size | When Largest | Mitigation |
|-----------|------------|---------|--------------|--------------|------------|
| **CVA** | Cost of counterparty default | LGD × PD × EPE | 0.05-2\% | Weak counterparties, long-dated, uncollateralized | CSA, collateral, diversification |
| **DVA** | Benefit from own default | LGD_own × PD_own × ENE | 0.05-2\% (benefit) | When we're risky, we owe money | Excluded from regulatory capital |
| **FVA** | Cost of funding exposure | Funding_Spread × Exposure | 0.05-0.1\% | High-quality counterparties, uncollateralized | CSA with collateral posting |
| **MVA** | Cost of posting initial margin | Funding_Cost × SIMM_Margin | 1-2\% | Bilateral OTC derivatives (post-2020) | Central clearing, portfolio netting |
| **KVA** | Cost of regulatory capital | Capital_Cost × RWA | 0.5-3\% | Capital-intensive products (exotics, FRTB) | Trade profitability, RAROC analysis |
| **ColVA** | Cost of collateral upgrade | Spread × Collateral_Value | 0.01-0.05\% | When posting Treasuries vs cash | Negotiate CSA terms |

**Key Insights**:
- **MVA dominates** for bilateral OTC derivatives (1-2\%)
- **CVA/FVA** are significant for uncollateralized trades (0.1-0.3\% combined)
- **KVA** matters for capital-intensive products (Section 29.7)
- **Total XVA** can be 1.5-4\% of notional, significantly affecting trade economics

### Where to Learn More {#section-29-2-where-to-learn-more}

For deeper study:
- **Gregory (2015)**: The xVA Challenge – Counterparty Credit Risk, Funding, Collateral, and Capital – Comprehensive practitioner guide, covers all XVA components.
- **Schönbucher (2003)**: Credit Derivatives Pricing Models – Theoretical foundations.
- **Pykhtin & Zhu (2007)**: A Guide to Modeling Counterparty Credit Risk – Regulatory perspective.

**Interview tip**: If asked "What is CVA?", answer: "Credit Valuation Adjustment, the cost of counterparty default risk. Practical formula: CVA ≈ Σ DF × LGD × ΔPD × EPE. For a 5‑year uncollateralized swap with an investment‑grade counterparty, CVA is typically ≈1–20 bps of notional. It's priced into trades and managed by XVA desks."

---

## 29.3: FX Derivatives (3-4 pages) {#section-29-3-fx-derivatives-3-4-pages}

### Why This Matters {#section-29-3-why-this-matters}

FX options are similar to equity options in structure, but with **crucial differences**: FX smiles are often symmetric (unlike equity's negative skew), and FX markets use different models (SABR with β=0 for some currencies). FX also introduces **quanto products**—options on foreign assets paid in domestic currency, which add correlation risk.

**Career Relevance**:
- **FX quant**: Deep expertise in FX-specific models, quanto pricing, cross-currency basis
- **Equity quant**: May encounter FX-linked equity products (quanto equity options, Section 29.5)
- **Multi-asset quant**: FX is one of the major asset classes, need awareness of differences

### Smile Symmetry vs Equity Skew

#### Equity Skew (Negative Skew)

Equity volatility smiles have **negative skew**: lower strikes have higher implied volatility. This reflects:
- **Crash-o-phobia**: Investors fear large downside moves (puts are expensive)
- **Put-call imbalance**: More demand for downside protection
- **Leverage effect**: When prices fall, leverage increases, volatility rises

**SPX example**: 25-delta risk reversal ≈ -5\% (call vol - put vol = -5\%, meaning puts trade at 5\% higher vol than calls).

#### FX Symmetry

FX volatility smiles are often roughly **symmetric**: both wings are elevated, but with little directional bias. The deep reason is **inversion symmetry**: a EUR/USD call is mathematically a USD/EUR put on the inverse rate, so any persistent directional skew in EUR/USD would show up as the *opposite* skew in USD/EUR — and the market can't be inconsistent with itself across the same pair. So whatever asymmetry exists in FX comes from genuine asymmetry between *the two currencies' tails*, not from a "crash-o-phobia" that points in one direction.

Practically:
- **G10 majors** (EUR/USD, USD/JPY, GBP/USD): smile is close to symmetric in calm regimes, with the risk reversal moving with macro flow (e.g. risk-off → JPY-call skew steepens as yen acts as a safe haven).
- **EM crosses** (USD/TRY, USD/ZAR, USD/MXN): markedly asymmetric — the EM currency's left tail (a sudden devaluation) is much fatter than its right tail. Risk reversals can be 2–5 vol points in favour of EM-puts.
- **Equity (SPX, NDX)**: dominated by left-tail "crash-o-phobia" → persistent negative risk reversal, structurally asymmetric.

**EURUSD example**: 25-delta risk reversal ≈ 0 (symmetric smile). Both 25-delta call and put trade at similar implied vols.

### Risk Reversals and Strangles

These are FX market quoting conventions:

**Risk reversal**: Buy OTM call, sell OTM put (or vice versa). Measures smile asymmetry.
- **25-delta risk reversal = call vol - put vol**
- SPX: 25Δ RR ≈ -5\% (negative, puts expensive)
- EURUSD: 25Δ RR ≈ 0\% (symmetric)

**Strangle**: Buy OTM call + OTM put. Measures smile level (wings).
- **25-delta strangle = (call vol + put vol) / 2 - ATM vol**
- Higher strangle = fatter tails (more wing risk)

**Market quoting**: FX traders quote "25Δ RR = 0.5\%" meaning the call trades 0.5\% vol above the put.

**Connection to Ch 22**: SVI parameterization (Chapter 22) captures risk reversal through the ρ parameter. Negative ρ → negative skew (equity). ρ ≈ 0 → symmetric (FX).

### SABR in FX

The SABR model (Section 21.3) is dF = σF^β dZ₁, dσ = νσ dZ₂. The β parameter controls the distribution:

- **β = 1 (lognormal)**: Standard for equity, most currencies
- **β = 0 (normal/Bachelier)**: Used for some FX pairs, especially when rates can go negative

**Why normal (β=0) for FX?**:
- Some currencies have negative interest rates (EUR, JPY, CHF)
- Lognormal models struggle with negative forwards
- Normal model handles this naturally

**Equity comparison**: Equity almost always uses β = 1 (lognormal). FX is more flexible.

**Calibration**: FX desks calibrate SABR to risk reversals and strangles. The β parameter is often fixed (0 or 1) based on currency pair, then α, ρ, ν are fitted.

### Quanto Options Basics

A **quanto option** is an option on a foreign asset, but the payoff is in domestic currency.

**Example**: Option on Nikkei (Japanese index), payoff in USD. If Nikkei rises, you get paid in USD, but the exchange rate (USD/JPY) may have moved.

**Key issue**: Correlation between asset and FX rate creates additional risk.

#### Quanto Drift Adjustment (Detailed Derivation)

**Setup**: Consider a call option on a foreign asset (e.g., Nikkei index) with payoff in domestic currency (USD).

**Standard foreign option**: Payoff = max(S_T - K, 0) × X_T, where X_T is the FX rate (USD/JPY)
**Quanto option**: Payoff = max(S_T - K, 0) × X_0 (fixed at initial FX rate).
(Here, define FX as USD/JPY = number of JPY per 1 USD; with this convention, Nikkei and USD/JPY are typically positively correlated.)

The quanto feature **removes FX risk** but introduces **correlation risk**.

**Derivation Intuition** (awareness-level, no full proof):

Under domestic risk-neutral measure Q^d:
- Foreign asset: dS/S = (r_d - r_f)dt + σ_S dW_S
- FX rate: dX/X = (r_d - r_f)dt + σ_X dW_X
- Correlation: dW_S · dW_X = ρ dt

**Key insight**: When we change measure from foreign to domestic (Girsanov theorem, Ch 14), the quanto payoff introduces a **cross-correlation term** because the payoff depends on S but is paid in domestic currency (not foreign).

**Quanto drift adjustment**:
```
dS/S = (r_d - r_f - ρ σ_S σ_X)dt + σ_S dW̃_S  [under domestic measure]
```

The extra term **ρ σ_S σ_X** is the quanto adjustment.

**Intuition**:
- If ρ > 0: Asset and domestic currency move together → Quanto call is CHEAPER (negative adjustment)
- If ρ < 0: Asset rises when domestic currency weakens → Quanto call is MORE expensive (positive adjustment)
- If ρ = 0: No adjustment (asset and FX are independent)

**Why this matters**: The forward price in the quanto world is adjusted:
```
F_quanto = S_0 × exp[(r_d - r_f - ρ σ_S σ_X) × T]

vs standard foreign forward (domestic value of foreign forward):
F_foreign = S_0 × exp[(r_d - r_f) × T]
```

**Detailed Example: Nikkei Quanto Call**

**Contract specifications**:
- Underlying: Nikkei 225 index (Japanese stocks)
- Strike: 30,000
- Tenor: 1 year
- Payoff currency: USD (quanto feature)
- Current spot: Nikkei = 28,000, USD/JPY = 150

**Market parameters**:
- Nikkei volatility: σ_S = 20\% per year
- USD/JPY volatility: σ_X = 10\% per year
- Correlation: ρ = +0.30 (typical positive correlation between Nikkei and USD/JPY; yen tends to weaken when Nikkei rises)
- Domestic rate (USD): r_d = 4\%
- Foreign rate (JPY): r_f = 0.5\%

**Step 1: Calculate Quanto Adjustment**
```
Quanto adjustment = -ρ × σ_S × σ_X
                  = -(+0.30) × 20\% × 10\%
                  = -0.30 × 0.02
                  = -0.006 = -0.6\% per year
```

**Step 2: Adjusted Forward Price**

**Standard foreign forward** (payoff in JPY, convert to USD at maturity):
```
F_foreign = 28,000 × exp[(4\% - 0.5\%) × 1]
         = 28,000 × exp(3.5\%)
         = 28,000 × 1.0356
         = 28,997
```

**Quanto forward** (payoff in USD at fixed FX rate):
```
F_quanto = 28,000 × exp[(4\% - 0.5\% - 0.6\%) × 1]
        = 28,000 × exp(2.9\%)
        = 28,000 × 1.0294
        = 28,823
```

**Difference**: F_quanto is **174 points lower** than F_foreign (about 0.6\% lower, matching the quanto adjustment).

**Step 3: Option Pricing**

Using Black-Scholes with adjusted forward:

**Quanto call price**:
```
C_quanto = e^(-r_d × T) × [F_quanto × N(d1) - K × N(d2)]

where:
d1 = [ln(F_quanto/K) + 0.5 × σ_S² × T] / (σ_S × √T)
   = [ln(28,823/30,000) + 0.5 × 0.04 × 1] / (0.20 × 1)
   = [-0.04 + 0.02] / 0.20
   = -0.10

d2 = d1 - σ_S × √T = -0.10 - 0.20 = -0.30

N(d1) = N(-0.10) ≈ 0.460
N(d2) = N(-0.30) ≈ 0.382

C_quanto = e^(-0.04) × [28,823 × 0.460 - 30,000 × 0.382]
        = 0.961 × [13,258 - 11,460]
        = 0.961 × 1,798
        = \$1,728 per contract
```

**Standard foreign call** (for comparison, using F_foreign = 28,997):
```
d1 = [ln(28,997/30,000) + 0.5 × 0.04] / 0.20
   = [-0.0340 + 0.02] / 0.20
   = -0.0701
d2 = d1 - 0.20 = -0.2701

N(d1) ≈ 0.4720,  N(d2) ≈ 0.3936

C_foreign = e^(-0.04) × [28,997 × 0.4720 - 30,000 × 0.3936]
         = 0.9608 × [13,686.5 - 11,808.0]
         = 0.9608 × 1,878.5
         ≈ $1,805 per contract
```

**Impact**: Quanto call is roughly **\$77 cheaper** (about 4.3\% cheaper) than the non-quanto analog, due to positive correlation (ρ \> 0) reducing the quanto forward via the adjustment −ρσ_Sσ_X. If ρ were negative, the quanto forward would be higher and the quanto call more expensive than the non-quanto analog.

**Practical Implications**:

1. **Correlation risk**: If realized correlation differs from the assumed ρ, the quanto hedge is imperfect
2. **Correlation hedging**: Dealers hedge quanto options by dynamically trading FX forwards/options
3. **Quanto premium/discount**: 
   - Positive ρ → Quanto cheaper than the non-quanto analog (discount)
   - Negative ρ → Quanto more expensive than the non-quanto analog (premium)
   - Typical adjustment magnitude for Nikkei quanto: 50-100 bps annually (sign depends on ρ)

**Common Quanto Products**:
- Nikkei quanto options (with USD/JPY quote, ρ typically +0.3 to +0.6)
- FTSE quanto options (GBP/USD, ρ ≈ -0.1 to -0.2)
- Gold quanto options (metal priced in USD, payoff in EUR, ρ ≈ +0.2)

### Cross-Currency Basis

**Cross-currency basis** is the spread between funding costs in different currencies. In theory, covered interest parity says forward rates should equal spot rates adjusted for interest rate differentials. In practice, basis exists because:

1. **Regulatory constraints**: Post-2008, banks face capital requirements that differ by currency
2. **Funding costs**: USD funding may be cheaper/more expensive than EUR funding
3. **Liquidity**: Some currencies have deeper/liquid markets

**Impact**: Affects FX forward pricing, quanto pricing. Basis is typically small (a few basis points) but can widen during stress (2018 USD funding squeeze, 2020 pandemic).

**Example**: EUR/USD 1-year forward basis might be +5 bps, meaning the forward trades 5 bps away from covered interest parity.

### Real Example: EURUSD vs SPX Smile Comparison

**EURUSD smile** (symmetric):
- ATM vol: 7\%
- 25Δ call vol: 8.5\%
- 25Δ put vol: 8.5\%
- 25Δ risk reversal: 0\% (symmetric)
- 25Δ strangle: 1.5\% (wings elevated)

**SPX smile** (negative skew):
- ATM vol: 20\%
- 25Δ call vol: 19\%
- 25Δ put vol: 24\%
- 25Δ risk reversal: -5\% (negative skew, puts expensive)
- 25Δ strangle: 1.5\% (similar wing level, but asymmetric)

**Key difference**: FX is symmetric (no directional bias). Equity is skewed (crash protection premium).

### Visual Aids {#section-29-3-visual-aids}

**Diagram 1: SPX vs EURUSD Volatility Smile Comparison**

```
Implied Volatility (\%)

SPX (Equity - Negative Skew):
30\% |  •                          ← 25Δ Put (24\%)
    |    •
25\% |      •
    |        •
20\% |          •                  ← ATM (20\%)
    |            •
19\% |              •              ← 25Δ Call (19\%)
    |                •
    └──────────────────────────────> Moneyness (Strike/Spot)
    0.75   0.85   0.95   1.05   1.15

Risk Reversal = Call Vol - Put Vol = 19\% - 24\% = -5\% (negative skew)


EURUSD (FX - Symmetric):
 9\% |  •                      •   ← Both 25Δ options (8.5\%)
    |    •                  •
    |      •              •
 7\% |        •   ATM    •         ← ATM (7\%)
    |          •  (7\%) •
    |            •   •
    └──────────────────────────────> Moneyness
    0.85   0.90   0.95   1.00   1.05   1.10   1.15

Risk Reversal = Call Vol - Put Vol ≈ 0\% (symmetric smile)
```

---

**Diagram 2: Quanto vs Regular Option Payoff**

```
Payoff (USD)

Regular Call (payoff in JPY, converted at spot FX):
  \$60K |              ╱╱
       |            ╱╱  (payoff varies with FX rate)
  \$40K |          ╱╱
       |        ╱╱
  \$20K |      ╱╱
       |    ╱╱
   \$0  |──╱╱──────────────────> Nikkei Level
       28K  30K  32K  34K

Quanto Call (payoff in USD at fixed FX rate):
  \$60K |              ╱
       |            ╱
  \$40K |          ╱    (no FX risk, but cheaper due to
       |        ╱      positive ρ = +0.3 between Nikkei and USD/JPY)
  \$20K |      ╱
       |    ╱
   \$0  |──╱─────────────────────> Nikkei Level
       28K  30K  32K  34K

Quanto is ≈ \$77 cheaper (≈4.3\% discount). Intuition: a non-quanto USD investor benefits from yen-strengthening when Nikkei rallies in JPY, but with USD/JPY = JPY-per-USD and ρ = +0.3 the yen tends to *weaken* on a Nikkei rally — eroding the USD payoff. The quanto removes this FX coupling, but it also removes the option to benefit when ρ would have been negative, so under positive ρ the quanto is the cheaper instrument.
```

---

**Diagram 3: Risk Reversal Construction & Interpretation**

```
Strategy: Buy 25Δ Call, Sell 25Δ Put

Individual Payoffs:
           Long Call              Short Put
              ╱                      ╲
            ╱                         ╲
          ╱                            ╲
        ╱                               ╲───
      ╱                                     
────────────────────────────────────────────> Spot
  OTM Put     ATM        OTM Call

Net Position (Risk Reversal):
- Gains if spot rises (long call dominates)
- Loses if spot falls (short put exposure)
- P&L = [25Δ Call premium - 25Δ Put premium] × Vega

Market Interpretation:
- RR = 0\%   → Symmetric smile (FX typical)
- RR = -5\%  → Negative skew, puts expensive (SPX)
- RR = +2\%  → Positive skew, calls expensive (rare)
```

### Where to Learn More {#section-29-3-where-to-learn-more}

For FX expertise:
- **Wystup (2006)**: FX Options and Structured Products – Practitioner bible, covers quanto, barriers, digitals.
- **Clark (2011)**: Foreign Exchange Option Pricing – A Practitioner's Guide – Theoretical foundations.

**Interview tip**: If asked "Why are FX smiles symmetric?", answer: "FX is relative—EUR/USD = 1/(USD/EUR). There's no inherent direction, unlike equity which has crash risk. FX reflects two-sided currency risk, so both wings are priced similarly."

---

## 29.4: Commodities and Equity Indices (2-3 pages) {#section-29-4-commodities-and-equity-indices-2-3-pages}

### Why This Matters {#section-29-4-why-this-matters}

Commodities have unique features (seasonality, storage costs, convenience yield) that don't appear in equity models. Understanding these helps with:
- Pricing commodity derivatives
- Understanding commodity-equity correlation (portfolio risk, Section 28)
- Recognizing when standard equity models fail for commodities

**Index options** (SPX, NDX) differ from single-name options due to **diversification effects**. The correlation structure matters for portfolio risk.

**Career Relevance**:
- **Commodities quant**: Seasonality models, convenience yield, storage costs
- **Equity quant**: Index vol vs single-name vol (dispersion trading, Section 29.5)
- **Multi-asset quant**: Commodity-equity correlation, dynamic correlation models

### Seasonality Patterns

Commodities exhibit **seasonal volatility patterns**:

**Natural gas**: Higher volatility in winter (heating demand). Winter months (Nov-Feb) see 30-40\% vol vs summer 15-20\%.

**Agricultural commodities**: Harvest cycles create seasonality. Corn volatility peaks during planting (spring) and harvest (fall).

**Oil**: Summer driving season increases demand and volatility.

**Modeling**: Add seasonal component to volatility:

```
σ(t) = σ_base + σ_seasonal × f(t)
```

where f(t) is a seasonal function (sine wave or step function).

**Connection to Ch 21**: Stochastic volatility models (Heston) can be extended with seasonal components. This is beyond our awareness scope.

### Convenience Yield Concept

**Convenience yield** is the benefit from holding physical commodity (avoiding stockouts). It's analogous to dividend yield for stocks, but more complex:

- **Positive convenience yield**: When inventory is tight, holding physical commodity is valuable (can satisfy immediate demand).
- **Storage cost**: A physical cost paid by anyone holding inventory (warehousing, insurance, deterioration).

**Impact on forward pricing** (cost-of-carry):

```
F(t,T) = S(t) × exp((r + u − y)·(T − t))
```

where:
- $F(t,T)$: forward price
- $S(t)$: spot price
- $r$: risk-free funding rate
- $u$: storage cost (rate, ≥ 0)
- $y$: convenience yield (rate, ≥ 0)

A useful **net carry** $y_{\mathrm{net}} \equiv y - u$ collapses storage and convenience yield into a single number, so the formula simplifies to $F = S \cdot e^{(r - y_{\mathrm{net}}) T}$. With this convention, $y_{\mathrm{net}} \lt 0$ when storage cost dominates (oil in glut), and $y_{\mathrm{net}} \gt 0$ when scarcity/demand dominates (wheat at planting season).

**Real example**: Oil forward curve can be in:
- **Backwardation**: F(t,T) < S(t), meaning y > r (high convenience yield, tight inventory)
- **Contango**: F(t,T) > S(t), meaning y < r (low/negative convenience yield, ample inventory)

**Connection to equity**: Equity forwards: F = S × exp((r - q)T), where q is dividend yield. Convenience yield plays a similar role but can be negative.

#### Detailed Contango and Backwardation Analysis

**Contango** (normal market):forward > spot

Forward prices exceed spot price. The forward curve slopes upward. This is **normal** for most commodities most of the time because:
1. **Storage costs**: Holding physical commodity costs money (warehousing, insurance, financing)
2. **Low convenience yield**: Ample inventory, no urgency to hold physical
3. **Carry relationship**: F = S × exp((r + storage_cost - convenience_yield) × T)

**Backwardation** (tight market): Forward < Spot

Forward prices are below spot price. The forward curve slopes downward. This indicates:
1. **High convenience yield**: Tight inventory, valuable to hold physical now (avoid stockouts)
2. **Supply disruption**: Production issues, geopolitical events
3. **Seasonal demand**: Winter heating demand (natural gas), summer driving (gasoline)

**Detailed Example: WTI Crude Oil Forward Curve**

**Scenario 1: Contango (Normal Market, 2015-2019)**

**Market Situation**:
- Ample global supply (US shale boom)
- Low geopolitical risk
- Storage tanks full (Cushing, OK inventories at capacity)

**Forward Curve** (prices in USD/barrel):
- Spot: \$50
- 1-month: \$50.50 (+1%)
- 3-month: \$51.50 (+3%)
- 6-month: \$53.00 (+6%)
- 12-month: \$55.00 (+10%)
- **Shape**: Upward sloping (contango)

**Implied net carry** $y_{\mathrm{net}} = y - u$ (convenience yield minus storage cost):
```
F = S × exp((r − y_net) × T)
$55 = $50 × exp((0.02 − y_net) × 1)
exp(0.02 − y_net) = 1.10
0.02 − y_net = ln(1.10) ≈ 0.0953
y_net = 0.02 − 0.0953 ≈ −0.075 = −7.5% per year
```

**Negative net carry!** Storage costs and financing dominate any benefit from holding physical oil. (You can decompose this further into, say, a storage cost of about 8% and a convenience yield of about 0.5%, but only the net $y_{\mathrm{net}}$ is identified by a forward curve alone.)

**Trading Strategy**: **roll yield is negative** for long futures positions in contango. The drag bites the *futures roller*, not a spot holder of physical oil.
- Buy the 1-month future at \$50.50 (today's spot is \$50; 1-month future is at +1\%).
- Hold for one month. As expiry approaches, the future converges to spot.
- If spot stays flat at \$50, your long-future position settles into a \$50 spot position — losing \$0.50 (≈1\%) just from the roll convergence.
- Repeat 12 times per year: simple monthly roll cost ≈ 1\% × 12 = ≈ 12\% per year (continuously compounded somewhat less).

This is why commodity index ETFs (USO for oil) underperform during contango — they lose money rolling futures, even when spot is flat.

**Scenario 2: Backwardation (Tight Market, 2008 Pre-Crisis)**

**Market Situation**:
- Strong global demand (China growth, pre-recession)
- OPEC supply constraints
- Low inventories (refineries running at capacity)
- Geopolitical risk (Middle East tensions)

**Forward Curve** (prices in USD/barrel):
- Spot: \$147 (peak July 2008)
- 1-month: \$145 (-1.4\%)
- 3-month: \$142 (-3.4\%)
- 6-month: \$138 (-6.1\%)
- 12-month: \$130 (-11.6\%)
- **Shape**: Downward sloping (backwardation)

**Implied net carry** (using the 12-month forward):
```
F = S × exp((r − y_net) × T)
$130 = $147 × exp((0.04 − y_net) × 1)
exp(0.04 − y_net) = 0.884
0.04 − y_net = ln(0.884) ≈ −0.123
y_net = 0.04 + 0.123 ≈ +0.163 = +16.3% per year
```

**Strongly positive net carry!** Holding physical oil is extremely valuable (refineries need it NOW, can't wait for future delivery), and convenience yield dominates storage and financing costs.

**Trading Strategy**: **roll yield is positive** for long futures positions in backwardation.
- Buy the 1-month future at \$145 (curve says spot \$147 today, 1M futures \$145).
- Hold for one month. As expiry approaches, the future converges toward spot.
- If spot is unchanged at \$147, your long-future position settles into a \$147 spot position — a +\$2 gain per barrel from the roll alone.
- A holder of physical oil also earns the convenience yield (sell at premium spot, vs locking in a forward at a discount).

**Real-World Impact**: Airlines, refineries, utilities face **shortage risk** in backwardation → Must buy physical or near-term futures at premium prices.

**Contango vs Backwardation Summary**:

| Feature | Contango | Backwardation |
|---------|----------|---------------|
| **Forward vs Spot** | Forward > Spot | Forward < Spot |
| **Curve Shape** | Upward sloping | Downward sloping |
| **Net carry $y_{\mathrm{net}}$** | $y_{\mathrm{net}} \lt r$ (often negative) | $y_{\mathrm{net}} \gt r$ |
| **Inventory** | Ample | Tight |
| **Market Condition** | Oversupply, weak demand | Strong demand, supply constraints |
| **Roll Yield (Long)** | Negative (lose money) | Positive (gain money) |
| **Frequency** | 70-80\% of time | 20-30\% of time |
| **Example** | 2015-2019 oil (shale boom) | 2008 oil (pre-crisis), 2021 natural gas (winter) |

#### Calendar Spread Trading

**Definition**: Trade the **price difference (spread)** between a near-term and a far-term future.

**Spread definition (contango example)**: Spread = Near - Far. In contango, Spread < 0.

**Positions**:
- **Long the spread (long near, short far)**: Profits if contango NARROWS (spread becomes less negative or turns positive).
- **Short the spread (short near, long far)**: Profits if contango WIDENS (spread becomes more negative).

**Example: Oil Calendar Spread (WTI)**

Initial (June 2015):
- Near (Dec-2015) = \$53
- Far (Dec-2016) = \$57
- Spread = \$53 - $57 = -$4 (contango)

Case A: Curve flattens (contango narrows)
- Near = \$50, Far = $51 → New spread = -$1
- P&L for long-spread (long near, short far): (+\$3 on near) + (+$6 on short far) = +$9 per pair

Case B: Curve steepens (contango widens)
- Near = \$45, Far = $52 → New spread = -$7
- P&L for long-spread: (-\$8 on near) + (+$5 on short far) = -$3 per pair (profit for short-spread)

### Carbon Markets and Emissions Trading

**Why Carbon Markets Matter**: Climate change regulations are creating new commodity markets. Carbon allowances trade like commodities, with similar contango/backwardation dynamics.

**Definition**: Emissions trading systems (ETS) cap total emissions and allow companies to trade **carbon allowances** (permits to emit CO₂).

**Major Carbon Markets**:
1. **EU ETS (European Union Emissions Trading System)**: Largest, covers power plants, factories
2. **California Cap-and-Trade**: US state-level system
3. **RGGI (Regional Greenhouse Gas Initiative)**: Northeast US states
4. **China National ETS**: Launched 2021, world's largest by emissions covered

#### EU Carbon Allowance (EUA) Market

**Contract**: 1 EUA = right to emit 1 ton of CO₂

**Historical Prices**:
- 2013-2017: €5-8 per ton (oversupply, weak enforcement)
- 2018-2020: €15-25 (supply tightening)
- 2021: €50-80 (aggressive EU climate targets, "Fit for 55")
- 2023: €80-100 (highest ever, tight supply)

**Forward Curve** (typical):
- Spot: €90
- Dec 2024: €92 (+2.2\%)
- Dec 2025: €95 (+5.6\%)
- Dec 2026: €98 (+8.9\%)
- **Shape**: Upward sloping (contango)

**Why contango?**:
- **Banking**: Companies can save allowances for future years (no expiry)
- **Expectation of higher prices**: EU is reducing cap by 2.2\% per year
- **Financing cost**: Carry cost similar to other commodities

**Carbon vs Oil Comparison**:

| Feature | Oil | Carbon Allowances |
|---------|-----|-------------------|
| **Physical** | Yes (tangible commodity) | No (regulatory permit) |
| **Storage cost** | High (tanks, insurance) | None (electronic registry) |
| **Convenience yield** | Refining/consumption demand | Compliance demand (avoid penalties) |
| **Supply** | Production (OPEC, shale) | Regulatory cap (government sets) |
| **Demand** | Economic growth | Economic activity + weather (heating/cooling) |
| **Seasonality** | Driving season (summer) | Winter (heating) + Summer (cooling) |
| **Forward curve** | Often contango | Usually contango (banking) |

**Carbon Trading Strategies**:

**1. Seasonal spread**: Buy winter contracts, sell summer
- Winter demand higher (heating)
- Profit if winter-summer spread widens

**2. Long-term positioning**: Buy spot, hold for years
- Bet on EU climate policy tightening (lower cap)
- 2015-2023: €5 → €90 (+1700\%!)

**3. Clean spark spread**: Power plant optimization
- **Spark spread** = Power price - (Gas price × heat rate) - (Carbon price × emissions rate)
- Trade power, gas, and carbon together to lock in profit margin

**Key Lesson**: Carbon markets are growing rapidly. Multiple market-research outfits forecast global carbon trading volume in the high-hundreds-of-billions to low-trillions of USD annually by the end of the 2020s, depending on the policy scenario assumed. The numbers are uncertain — they depend on whether and how aggressively the EU, US, and China tighten caps — but the direction is clear, and multi-asset quants increasingly need carbon-curve fluency.

### Index vs Single-Name Volatility Differences

#### Diversification Effect

**Key fact**: Index volatility is **lower** than the weighted average of single-name volatilities because of diversification (correlation < 1).

**Mathematical relationship**: for an index with weights $w_i$ and single-name vols $\sigma_i$:

$$
\sigma^{2}_{\text{index}} = \sum_{i,j} w_i w_j \sigma_i \sigma_j \rho_{ij}
$$

If all $\rho_{ij} = 1$, then $\sigma_{\text{index}} = \sum_i w_i \sigma_i$ (weighted average). Correlations below 1 reduce index vol.

**Rule of thumb — average realised pairwise correlation** (assuming a single average $\rho$ across all $i \ne j$):

$$
\rho_{\text{avg}} = \frac{\sigma^{2}_{\text{index}} - \sum_{i} w_i^{2} \sigma_i^{2}}{\sum_{i \ne j} w_i w_j \sigma_i \sigma_j}
$$

Equivalently, the denominator equals $\bigl(\sum_i w_i \sigma_i\bigr)^{2} - \sum_i w_i^{2}\sigma_i^{2}$, which is easier to compute from observed vols.

**Real example**: SPX index:
- Index implied vol: 18\%
- Average single-name implied vol: 22\%
- Implied correlation: ≈ 0.65 (from options market)

**Practical impact**: Index options are cheaper than a basket of single-name options (correlation benefit). This creates **dispersion trading** opportunities (Section 29.5).

#### Implied Correlation

Just as we extract implied volatility from option prices, we can extract **implied correlation** from index and single-name options:

1. Observe index option prices → implied vol (e.g., 18\%)
2. Observe single-name option prices → implied vols (e.g., average 22\%)
3. Back out implied correlation that reconciles index vol with single-name vols

**Correlation smile**: Implied correlation varies by strike/maturity (similar to volatility smile). Higher strikes (OTM puts) imply higher correlation (crash correlation).

### Correlation Structures

#### Single-Name Correlations

**Sector effects**: Tech stocks are correlated (AAPL, MSFT, GOOGL). Energy stocks are correlated (XOM, CVX).

**Regional effects**: European stocks move together. Asian stocks move together.

**Dynamic correlation**: Correlations change over time. During crises (2008, 2020), correlations spike (all assets move together).

**Connection to Ch 24**: GARCH-DCC models capture dynamic correlation.

#### Sequence: Commodity-Equity Correlation

**Oil vs equity**:
- **Normal times**: ρ ≈ 0.3 (positive, oil rises with growth)
- **Crisis (2020)**: ρ ≈ -0.6 (negative, oil crashes while equity also crashes initially, then diverges)

**Gold vs equity**:
- **Normal times**: ρ ≈ -0.2 (negative, gold as safe haven)
- **Crisis**: ρ becomes more negative (gold rallies when equity crashes)

**Impact on portfolio hedging**: During crises, commodity-equity correlation breaks down. Diversification fails. This is why stress testing (Section 28) matters.

### Real Example: Oil-Equity Correlation Analysis

**Normal regime (2015-2019)**:
- WTI oil vs SPX correlation: ρ ≈ 0.3
- Oil volatility: 30\%
- SPX volatility: 15\%
- Portfolio with 50/50 oil/equity has vol ≈ 18\% (diversification benefit)

**Crisis regime (March 2020)**:
- WTI oil vs SPX correlation: ρ ≈ -0.6 (initially both crash, then oil continues down while equity recovers)
- Oil volatility: 80\% (spike)
- SPX volatility: 60\% (spike)
- Same portfolio has vol ≈ 50\% (correlation breakdown, diversification fails)

**Lesson**: Dynamic correlation models are essential for portfolio risk. Static correlation assumptions fail during stress.

### Visual Aids {#section-29-4-visual-aids}

*[Diagram 1: Seasonal volatility pattern]*
- X-axis: Month (Jan-Dec)
- Y-axis: Natural gas volatility (\%)
- Shows winter peak (Nov-Feb, 30-40\%) vs summer low (15-20\%)

*[Diagram 2: Index vs single-name vol relationship]*
- X-axis: Correlation
- Y-axis: Index volatility (\%)
- Shows how index vol decreases as correlation decreases
- Marked: ρ=1 (weighted avg), ρ=0.65 (observed), ρ=0 (diversification max)

*[Diagram 3: Correlation heatmap]*
- Matrix showing correlations between sectors (tech, energy, financials)
- Darker = higher correlation
- Shows sector clustering

### Where to Learn More {#section-29-4-where-to-learn-more}

For commodities:
- **Geman (2005)**: Commodities and Commodity Derivatives – Comprehensive coverage of seasonality, convenience yield, storage costs.

**Interview tip**: If asked "Why is index vol lower than single-name vol?", answer: "Diversification effect. Index vol = weighted average of single-name vols, reduced by correlations < 1. SPX vol ≈ 18\% vs average single-name ≈ 22\%, implying correlation ≈ 0.65. This creates dispersion trading opportunities."

---

## 29.4b: Inflation Derivatives (2-3 pages) {#section-29-4-b-inflation-derivatives-2-3-pages}

### Why This Matters {#section-29-4b-why-this-matters}

Inflation risk affects all asset classes but is rarely covered in equity derivatives books. Understanding inflation products helps with:
- Portfolio management (real vs nominal returns)
- Understanding breakeven inflation rates (interview question)
- Cross-asset correlation (inflation, rates, equities)
- Structured products with inflation-linked payoffs

**Career Relevance**:
- **Rates quant**: Inflation swaps, TIPS pricing
- **Multi-asset quant**: Inflation-equity correlation, portfolio risk
- **Structured products**: Inflation-linked notes

### Real vs Nominal Rates

**Nominal rate**: Rate quoted in dollars (e.g., 10-year Treasury yields 4\%)

**Real rate**: Nominal rate minus expected inflation
```
Real_Rate = Nominal_Rate - Expected_Inflation
```

**Why it matters**: Investors care about **real returns** (purchasing power), not nominal returns.

**Example**:
- Nominal return: +6\%
- Inflation: +4\%
- **Real return: +2\%** (your purchasing power only grew 2\%)

### TIPS (Treasury Inflation-Protected Securities)

**Definition**: U.S. Treasury bonds where **principal adjusts with CPI** (Consumer Price Index). Coupon rate is fixed, but coupon payments grow with inflation (since they're a percentage of inflation-adjusted principal).

**Detailed Example: 10-Year TIPS**

**Issue date (Year 0)**:
- Face value: \$1,000
- Coupon rate: 2\% (fixed)
- CPI: 100 (base level)

**Year 1**:
- Inflation: +3\%
- New CPI: 103
- **Adjusted principal**: $1,000 × (103/100) = $1,030
- **Coupon payment**: 2\% × \$1,030 = $20.60 (not $20!)

**Year 2**:
- Inflation: +2.5\%
- New CPI: 105.575
- **Adjusted principal**: $1,000 × (105.575/100) = $1,055.75
- **Coupon payment**: 2\% × $1,055.75 = $21.12

**Year 10 (maturity)**:
- Cumulative inflation: +25\% (CPI = 125)
- **Final principal**: $1,000 × (125/100) = $1,250
- **Final coupon**: 2\% × $1,250 = $25
- **Maturity payment**: \$1,250 (principal) + $25 (final coupon) = $1,275

**Comparison to Nominal Treasury**:

| Feature | Nominal 10Y Treasury | 10Y TIPS |
|---------|---------------------|---------|
| **Face value** | \$1,000 (fixed) | \$1,000 (base), \$1,250 (adjusted) |
| **Coupon** | 4\% of \$1,000 = \$40/year | 2\% of adjusted principal = \$20.60 in year 1, growing |
| **Inflation protection** | No | Yes |
| **Yield** | 4\% nominal | 2\% real |
| **At maturity** | \$1,000 | \$1,250 (if 25\% cumulative inflation) |

**Key Insight**: TIPS coupon rate (2\%) is **real yield**. Nominal Treasury yield (4\%) is **nominal yield**. The difference (2\%) is **breakeven inflation**.

### Breakeven Inflation Rate

**Definition**: The inflation rate at which an investor is indifferent between nominal Treasuries and TIPS.

**Formula**:
```
Breakeven_Inflation = Nominal_Yield - TIPS_Real_Yield
```

**Example**:
- 10-year nominal Treasury yield: 4.0\%
- 10-year TIPS real yield: 1.8\%
- **Breakeven inflation = 4.0\% - 1.8\% = 2.2\%**

**Interpretation**: Market expects 2.2\% average annual inflation over 10 years. If realized inflation:
- **> 2.2\%**: TIPS outperforms nominal Treasury
- **< 2.2\%**: Nominal Treasury outperforms TIPS
- **= 2.2\%**: Both have same total return

**Historical Breakeven Inflation (U.S. 10-year)**:
- 2010-2019: 2.0-2.3\% (stable)
- March 2020: 0.5\% (deflation fears)
- 2021-2022: 2.8-3.0\% (inflation surge)
- 2023: 2.3\% (normalization)

**Why Breakeven Matters for Equity Quants**:
- High inflation → Central banks raise rates → Discount rates up → Equity valuations down
- Breakeven inflation is **forward-looking** market expectation
- Correlation between breakeven inflation spikes and equity volatility spikes

### Inflation Swaps

**Definition**: Swap that exchanges **fixed inflation rate** for **realized inflation** over a period.

**Structure (Zero-Coupon Inflation Swap)**:

**10-year inflation swap**:
- **Fixed leg**: Pays agreed inflation rate (e.g., 2.5\% compounded annually)
- **Floating leg**: Pays realized CPI inflation
- **Notional**: \$10M
- **Settlement**: At maturity (zero-coupon)

**Payoff at maturity**:
```
Payoff = Notional × [(CPI_final / CPI_initial)^(1/T) - 1 - Fixed_Rate]
```

**Detailed Example: 10-Year Zero-Coupon Inflation Swap**

**Setup** (at inception):
- Notional: USD 10M
- Fixed rate: 2.5\% annually
- CPI at inception: 100
- Tenor: 10 years

**Scenario 1: Slightly Above-Strike Inflation**
- CPI at maturity (Year 10): 128 (cumulative +28\%)
- Realized annual inflation: $(128/100)^{1/10} - 1 \approx 2.51$%
- Difference from fixed: 2.51\% − 2.50\% = 0.01\%
- Payoff: USD 10M × 0.0001 = USD 1,000

(Small profit to the floating receiver — realized inflation barely beat the fixed strike.)

**Scenario 2: Low Inflation**
- CPI at maturity: 122 (cumulative +22\%)
- Annualized inflation: $1.22^{1/10} - 1 \approx 2.02$%
- Difference: 2.02\% − 2.50\% = −0.48\%
- Payoff: USD 10M × (−0.0048) ≈ −USD 48,000

(Loss to floating receiver, gain to fixed payer.)

**Year-on-Year (YoY) Inflation Swap**:

Unlike zero-coupon, YoY swaps pay annually:

**Each year**:
```
Annual_Payoff = Notional × (YoY_Inflation - Fixed_Rate)
```

**Example** (3-year YoY inflation swap, fixed rate 2.5\%):

| Year | CPI | YoY Inflation | Fixed Rate | Payoff |
|------|-----|---------------|------------|--------|
| 0 | 100 | - | - | - |
| 1 | 103 | 3.0\% | 2.5\% | $10M × 0.5% = $50K |
| 2 | 105 | 1.9\% | 2.5\% | $10M × (-0.6%) = -$60K |
| 3 | 108 | 2.9\% | 2.5\% | $10M × 0.4% = $40K |
| **Total** | | | | **\$30K** |

**Pricing Inflation Swaps**:

Fair fixed rate = Expected average inflation = Breakeven inflation (from TIPS)

In practice:
```
Fixed_Rate_fair = Breakeven_Inflation + Inflation_Risk_Premium
```

**Inflation risk premium**: Compensation for inflation uncertainty (typically +10-30 bps).

**Market Applications**:

**1. Inflation hedging** (pension funds, liability-driven investing):
- Pension liabilities grow with inflation
- Receive floating leg of inflation swap → Hedge inflation risk

**2. Inflation arbitrage** (relative value trading):
- If inflation swap fixed rate > breakeven inflation (TIPS): Arbitrage opportunity
- Buy TIPS, pay fixed on inflation swap
- Profit if spread is too wide

**3. Inflation forecasting** (economic views):
- If you think inflation will exceed market expectations: Receive floating leg
- If you think inflation will undershoot: Pay floating (receive fixed)

### Inflation-Equity Correlation

**Historical Patterns**:

**Low inflation regime (2010-2019)**:
- Inflation-equity correlation: ≈ 0 (uncorrelated)
- Low, stable inflation → Benign for equities

**High inflation regime (2021-2022)**:
- Inflation-equity correlation: ≈ -0.4 (negative)
- High inflation → Fed tightens → Equities fall

**Deflation regime (2008-2009, 2020)**:
- Inflation-equity correlation: ≈ +0.6 (positive)
- Deflation fears → Both equities and inflation expectations fall together

**Key Insight**: Correlation is **regime-dependent**. In high inflation, equities and inflation move inversely. In deflation, they move together.

**Impact on Portfolio Risk**:

For a 60/40 equity/bond portfolio:
- **Low inflation**: Bonds and equities negatively correlated → Diversification works
- **High inflation**: Bonds fall (rates up), equities fall (discount rates up) → Diversification fails
- **Solution**: Add inflation-linked bonds (TIPS) or inflation swaps to hedge

### Real Example: 2022 Inflation Surge

**2022 Environment**:
- Inflation: Peaked at 9.1\% (June 2022), highest since 1981
- Fed response: Raised rates from 0\% → 4.5\% (fastest hiking cycle in 40 years)
- Equities: SPX fell 18\% (discount rates up, earnings fears)
- Bonds: 10-year Treasury fell 20\% (yields from 1.5\% → 4.0\%)
- **Traditional 60/40 portfolio: Down 16\%** (worst year since 2008)

**Portfolios with inflation protection**:
- TIPS: Lost only 12\% (inflation indexation helped)
- Inflation swaps (receive floating): Gained from 2.5\% → 9\% inflation surprise
- **60/30/10 (equity/bonds/inflation)**: Down 12\% vs 16\% (diversification helped)

**Key Lesson**: Inflation hedges (TIPS, inflation swaps) are essential for portfolio diversification in high-inflation regimes.

### Visual Aids {#section-29-4b-visual-aids}

*[Diagram 1: TIPS principal adjustment]*
- X-axis: Time (years 0-10)
- Y-axis: Principal value (USD)
- Shows principal growing from USD 1,000 → USD 1,250 with CPI
- Comparison to nominal bond (flat \$1,000)

*[Diagram 2: Breakeven inflation term structure]*
- X-axis: Maturity (2Y, 5Y, 10Y, 30Y)
- Y-axis: Breakeven inflation (%)
- Shows typical upward-sloping curve (2% at 2Y, 2.5% at 30Y)
- Marked: 2020 COVID spike (0.5% → 2.5%)

*[Diagram 3: Inflation swap payoff]*
- X-axis: Realized inflation (%)
- Y-axis: Payoff (USD M)
- Linear payoff: Notional × (Realized - Fixed)
- Marked: Fixed rate = 2.5\%

*[Diagram 4: Inflation-equity correlation regimes]*
- Three panels: Low inflation (ρ≈0), High inflation (ρ<0), Deflation (ρ>0)
- Shows scatter plots of inflation vs equity returns

### Where to Learn More {#section-29-4b-where-to-learn-more}

For inflation derivatives:
- **Deacon, Derry & Mirfendereski (2004)**: Inflation-Indexed Securities – Bonds, Swaps and Other Derivatives – Comprehensive coverage of TIPS, inflation swaps.
- **Kerkhof (2005)**: Inflation Derivatives Explained – Markets, Products, and Pricing – Practitioner guide.

**Interview tip**: If asked "What is breakeven inflation?", answer: "The inflation rate at which TIPS and nominal Treasuries have equal returns, calculated as Nominal_Yield - TIPS_Real_Yield. Example: If 10Y Treasury yields 4\% and 10Y TIPS yields 1.8\%, breakeven inflation is 2.2\%. This is the market's expected average inflation over 10 years."

---

# Part B: Market Reality & Gaps (13-15 pages)

## 29.5: Exotic Options & Volatility Products (3-4 pages) {#section-29-5-exotic-options-volatility-products-3-4-pages}

### Why This Matters {#section-29-5-why-this-matters}

**Exotic options represent 30-40\% of flow business** on equity derivatives desks, yet they're barely covered in this book (only barriers in Ch 17). Students need awareness of common structures for:
1. **Interviews**: "What's a variance swap?" is a common question
2. **Recognizing gaps**: Know when exotic expertise is needed vs vanilla options
3. **Career planning**: Exotic options quant roles require Ch 17-18 (numerical methods) + Ch 20-21 (models) + deeper study

**Career Relevance**:
- **Exotic options quant**: Pricing, hedging, risk management for path-dependent and structured products
- **Volatility trading desk**: Variance swaps, VIX products, dispersion trading
- **Structured products desk**: Autocallables, reverse convertibles for retail/institutional clients

### Path-Dependent Exotics

#### Asian Options

**Definition**: Payoff depends on the **average** of the asset price over a period, not just the terminal price.

**Arithmetic Asian**: Payoff = max(Avg(S_t) - K, 0), where Avg(S_t) is the arithmetic mean.

**Geometric Asian**: Payoff = max(Geometric_Mean(S_t) - K, 0). Geometric mean has closed-form solutions (lognormal property), arithmetic requires numerical methods.

**Why they exist**: Executive compensation (reduce manipulation of single-day stock price), commodity hedging (average price over delivery period).

**Greeks differences**: Less gamma than vanilla (averaging smooths out price movements). Lower vega (average reduces volatility sensitivity).

#### Lookback Options

**Definition**: Payoff depends on the **maximum or minimum** price over the option life.

**Floating strike**: Payoff = max(S_T - Min(S_t), 0) (call with strike = minimum price, always in-the-money).

**Fixed strike**: Payoff = max(Max(S_t) - K, 0) (call with payoff based on maximum price).

**Greeks**: High vega (sensitive to volatility, which affects max/min). Delta can be complex (depends on whether current price is near max/min).

**Application**: Investors who want to capture best entry/exit point.

#### Barrier Options

**Review from Ch 17**: Knock-in/knock-out barriers. Options that activate or deactivate when spot touches a barrier.

**Greeks**: **Delta discontinuities** at the barrier. As spot approaches barrier, delta jumps (knock-out becomes worthless suddenly). This makes hedging challenging.

**Discrete vs continuous monitoring**: Continuous monitoring (theoretical) vs daily/weekly observation (realistic). Discrete monitoring reduces probability of barrier breach.

**Rebates**: Some barriers pay a rebate if barrier is hit (compensates for lost optionality).

### Discontinuous Payoffs

#### Digital/Binary Options

**Definition**: Payoff is a fixed amount if condition is met, zero otherwise.

**Cash-or-nothing**: Pays USD 100 if $S_T \gt K$, USD 0 otherwise.

**Asset-or-nothing**: Pays $S_T$ if $S_T \gt K$, USD 0 otherwise (asset-or-nothing call = vanilla call - cash-or-nothing call × $K$).

**Delta spike**: Near expiry, delta spikes to infinity at the strike (if spot is just below K, tiny move up makes option worth $100; if just above K, tiny move down makes it worth $0). **Hedging breaks down** near expiry.

**Common in FX**: FX markets trade many digitals (one-touch, no-touch). Equity digitals are less common but exist.

#### One-Touch Options

**Definition**: Pays fixed amount if spot **ever touches** barrier during option life, zero otherwise.

**Common in FX**: Retail FX products, structured notes.

**Hedging**: Similar to barrier options, delta discontinuities when spot approaches barrier.

### Structured Products

**Economic intuition**: Structured products are **portfolios of vanilla options packaged for retail/institutional clients**. The "structure" is marketing; the economics is vanilla.

#### Autocallables (Detailed Mechanics)

**Definition**: Notes that **automatically redeem early** if underlying hits a trigger level. These are the most popular structured products in retail and private wealth markets.

**Detailed Example: 5-Year SPX Autocallable Note**

**Structure specifications**:
- Underlying: SPX (S&P 500 index)
- Initial level: S_0 = 4000
- Tenor: 5 years
- Issue price: 100\% of principal (\$1,000 per note)
- Observation: Quarterly (20 observation dates total)

**Autocall feature**:
- **Trigger level**: 105\% of initial = 4200
- **Observation dates**: End of each quarter
- **Autocall mechanism**: If SPX ≥ 4200 at any quarterly observation, note automatically redeems at 100\% + accrued coupon

**Coupon feature**:
- **Coupon rate**: 8\% per annum (2\% quarterly)
- **Memory coupon**: If autocall doesn't trigger, coupon accumulates
- **Example**: If autocall triggers at month 12 (4th observation), investor receives 100\% + 8\% = \$1,080

**Principal protection**:
- **Barrier**: 70\% of initial = 2800
- **At maturity** (year 5, if no autocall):
  - If SPX ≥ 2800: Return 100\% + accumulated coupons (5 years × 8\% = 40\%) = \$1,400
  - If SPX < 2800: Return SPX_T / S_0 × 100\% (exposed to downside below 70\%)

**Payoff Scenarios** (detailed walkthrough):

**Scenario 1: Early Autocall (Best case for issuer)**
- Quarter 2 (month 6): SPX = 4250 (above 4200 trigger)
- Investor receives: 100\% + 2 quarters × 2\% = 100\% + 4\% = \$1,040
- Investor return: 4\% in 6 months = 8.3\% annualized
- Note terminates

**Scenario 2: Late Autocall (Middle case)**
- Quarters 1-7: SPX below 4200 (no autocall)
- Quarter 8 (month 24, year 2): SPX = 4300 (autocall triggers)
- Investor receives: 100\% + 8 quarters × 2\% = 100\% + 16\% = \$1,160
- Investor return: 16\% in 2 years = 7.7\% annualized
- Note terminates

**Scenario 3: No Autocall, Maturity Above Barrier (Investor wins big)**
- All 20 quarters: SPX below 4200 (no autocall)
- Maturity (year 5): SPX = 3500 (above 2800 barrier)
- Investor receives: 100\% + 20 quarters × 2\% = 100\% + 40\% = \$1,400
- Investor return: 40\% in 5 years = 6.96\% annualized
- Note terminates

**Scenario 4: No Autocall, Maturity Below Barrier (Investor loses)**
- All 20 quarters: SPX below 4200 (no autocall)
- Maturity (year 5): SPX = 2400 (below 2800 barrier)
- Investor receives: 2400 / 4000 × 100\% = 60\% of principal = \$600
- Investor return: -40\% loss over 5 years
- **This is the risk**: Principal is at risk if SPX falls more than 30\%

**Economic Decomposition** (How dealers build this):

An autocallable is equivalent to:

1. **Long zero-coupon bond**: Provides principal return
2. **Short call spread**: Sell upside above 105\% (finances coupon)
3. **Short down-and-in put**: If SPX breaches 70\% barrier, investor is short a put (this creates principal risk)
4. **Discrete observation adjustment**: Quarterly observation reduces option value vs continuous (cheaper for dealer)

**Approximate hedging portfolio**:
```
Autocallable ≈ 
  + Zero-coupon bond (present value ≈ 70-80\%)
  - Call spread (105\%-150\% strikes, sell to finance coupon)
  - Down-and-in put (strike 100\%, barrier 70\%)
```

**Pricing Intuition**:

An 8\% coupon on a "principal-protected" structure looks like free money. It isn't — and breaking down where the money actually comes from is the most useful way to understand autocallables:

1. **Short volatility, short skew**: the investor sells two embedded options to the dealer — (a) the upside above 105% (whose value goes up with vol/skew of the right tail, modest) and (b) the downside below the 70% barrier (whose value is *much* larger because of the steep SPX put skew). The dealer buys these, hedges them, and turns the difference between hedging cost and option premium into the coupon.
2. **Carry from the zero-coupon-bond leg**: ≈ 3% of the coupon comes simply from the risk-free yield over 5 years (the structure embeds a zero-coupon bond paying par at maturity).
3. **Discrete-observation cheapness**: the dealer prices the autocall trigger as a discretely-monitored barrier (quarterly), which is materially cheaper than a continuously-monitored barrier — that gap is captured as P&L.

**The investor's view**: you're being paid to (a) cap your equity upside and (b) sit at the bottom of an OTM put. This is a sensible trade *if you have a strong view that markets will be range-bound* (the autocall triggers early, you collect coupons, the OTM put never matters) — but it is a **bad trade if you think the market could crash 30%+** during the life of the structure.

**Fair value check**:
- Risk-free rate: 3\% (5-year)
- Investor foregoes upside above 105\% → Worth ~2-3\% per year
- Investor accepts principal risk below 70\% → Dealer pays ~3-4\% per year
- Total coupon: 3\% risk-free + 2.5\% short calls + 3.5\% short put ≈ 9\% → **8\% coupon is fair**

**Why Retail Loves Autocallables**:

1. **High coupon** (8\% vs 3\% risk-free)
2. **Early redemption** (get money back quickly if market rises)
3. **Memory coupon** (don't lose coupons if market is sideways)
4. **"Principal protection"** (misleading name—only protected down to 70\%)

**Why Dealers Love Autocallables**:

1. **High margins** (structured products desks earn 2-3\% spread)
2. **Retail flow** (sticky investors, not price-sensitive)
3. **Exotic premium** (can charge for discrete observations, memory features)
4. **Volatility monetization** (harvest skew premium)

**Risks for Investors**:

1. **Capped upside**: If SPX rallies to 5000 (+25\%), you only get 8\% coupon (opportunity cost)
2. **Downside risk**: If SPX crashes below 2800 (-30\%), you lose principal 1:1
3. **Liquidity risk**: Cannot sell easily (secondary market is illiquid, dealers offer 5-10\% bid-ask spread)
4. **Credit risk**: If dealer (bank) defaults, you're an unsecured creditor

**Historical Performance**:

- **Bull market (2015-2019)**: Autocallables performed well (early redemptions, high coupons)
- **March 2020 crash**: Many autocallables breached 70\% barrier, investors lost 30-40\% of principal
- **2020-2021 recovery**: Autocallables that survived recovered, but investors already locked in losses

**Key Insight**: Autocallables are **short volatility** trades disguised as "principal-protected" notes. Investors are selling expensive put options (SPX skew) to finance high coupons. This works in calm markets but fails catastrophically in crashes.

#### Reverse Convertibles

**Definition**: Notes with equity downside exposure in exchange for enhanced yield.

**Structure**: Receive enhanced coupon (e.g., 10\% vs 2\% risk-free), but if underlying falls below strike, receive shares instead of principal.

**Economics**: Short put option embedded (investor sells put, receives premium as enhanced coupon).

#### Principal-Protected Notes

**Definition**: Zero-coupon bond + call option. Principal is protected (bond portion), upside from call option.

**Participation rate**: If SPX rises 20\%, note might pay 15\% (75\% participation rate, due to option cost).

### Volatility as an Asset Class

Volatility can be traded directly, not just through options.

#### Variance Swaps (Detailed Mechanics)

**Definition**: Payoff = Notional × (σ²_realized − K_var), where:
- σ²_realized: realized variance over the period (sum of squared log-returns, annualised)
- K_var: variance strike (fair value = model-free implied variance from the option strip; see Carr–Madan above)

**Why traders care: the comparison to a delta-hedged option.** A delta-hedged at-the-money call earns gamma-theta P&L of approximately

$$\text{daily PnL} \approx \tfrac{1}{2} \cdot \Gamma S^{2} \cdot \bigl(\sigma^{2}_{\mathrm{realized}} - \sigma^{2}_{\mathrm{implied}}\bigr)_{\text{daily}}$$

i.e. the option pays you the difference between realised and implied variance — but only **weighted by gamma**, which itself depends on where spot is relative to the strike. As spot drifts away from the strike, gamma drops, and your "vol bet" decays into a position you didn't intend. A variance swap pays the same difference between realised and implied variance, but **without the gamma weighting** — it's the clean, model-free version of the trade you tried to put on with the delta-hedged option.

**Key features**:
- **No spot delta**: realised variance is path-symmetric in $\Delta S$ (squaring kills the sign), so the variance swap's value at inception has zero delta.
- **Constant vega in variance units**: P&L is linear in $\sigma^{2}_{\mathrm{realized}}$, so vega in variance-units is exactly $N_{\mathrm{var}}$ — no vega decay as spot moves, no vega-of-vol effect at first order.
- **Static replication**: the fair strike is exactly recoverable from a portfolio of vanilla options (the Carr–Madan strip), which means you can hedge a variance swap *statically* once you have the strip — no continuous re-hedging required for the vega exposure.

**Fair Strike Determination**

The fair strike $K_{\mathrm{var}}$ is determined by replicating the variance swap using a portfolio of options. The replication formula (Carr–Madan) splits at the forward price $F$:

$$
K_{\mathrm{var}} = \frac{2}{T}\left[\int_{0}^{F}\frac{P(K)}{K^{2}} dK + \int_{F}^{\infty}\frac{C(K)}{K^{2}} dK\right]
$$

where $P(K)$ and $C(K)$ are undiscounted (or discounted, depending on convention) put and call prices at strike $K$. The takeaway: **variance swap strike = weighted sum of OTM option prices**, with $1/K^{2}$ weighting that emphasises OTM strikes.

**Intuition**: OTM options are sensitive to volatility. A portfolio of all strikes captures pure volatility exposure without delta. In practice, you can't buy options at infinite strikes, so you use discrete strikes and interpolate.

**Market practice**: Dealers quote variance swaps in **variance points** (= vol² × 10000). So 20\% vol = 400 variance points.

**Detailed Example: 1-Year SPX Variance Swap**

**Contract specifications**:
- Underlying: SPX (S&P 500 index)
- Tenor: 1 year (252 trading days)
- **Variance notional** $N_{\mathrm{var}}$: \$100K per variance point (we'll convert to a vega-equivalent figure below)
- Fair strike: $K_{\mathrm{var}} = 400$ variance points (20\% implied vol; recall 1 var pt = $\sigma^{2} \times 10{,}000$)

**Realized variance calculation**:
```
σ²_realized(points) = (252 / 251) × Σ [log(S_i / S_{i-1})]² × 10,000
```

This is the **discrete realized variance** from daily log returns. The factor 252/251 is a bias correction.

**Scenario Analysis**:

| Scenario | Realized Vol | Realized Var | P&L |
|----------|--------------|--------------|-----|
| Low vol | 15\% | 225 | $100K × (225-400) = -$17.5M |
| Fair | 20\% | 400 | $100K × (400-400) = $0 |
| High vol | 25\% | 625 | $100K × (625-400) = +$22.5M |
| Crisis | 35\% | 1225 | $100K × (1225-400) = +$82.5M |

**Note the asymmetry**: Realized variance can spike much higher than implied (2008: SPX realized vol peaked at 80\% = 6400 variance points), but can't go below zero. This creates **positive skew** in variance swap P&L.

**Vega Notional vs Variance Notional**

These two units are easy to confuse:
- **Variance notional** $N_{\mathrm{var}}$: dollars paid per **variance point** (units: \$ per $\sigma^{2}$ × 10,000).
- **Vega notional** $N_{\mathrm{vega}}$: dollars paid per **vol point** (units: \$ per 1 percentage-point change in $\sigma$).

The conversion comes from $d(\sigma^{2}) = 2\sigma \cdot d\sigma$, so a 1 vol-pt move ($d\sigma = 1$%) corresponds to roughly $2\sigma$ × (1%) of variance, or in variance-point units $2\sqrt{K_{\mathrm{var}}}$ variance points (since $\sqrt{K_{\mathrm{var}}}$ is the strike in vol points). Hence:

$$N_{\mathrm{vega}} \approx N_{\mathrm{var}} \times 2 \times \sqrt{K_{\mathrm{var}}}$$

For our example:
```
N_var  = $100K per variance point
N_vega ≈ $100K × 2 × √400 = $100K × 2 × 20 = $4M per vol point
```

**Reading**: a 1 vol-pt move (20\% → 21\%) generates roughly \$4M P&L on this trade — large, because a single vol point near the 20\% level corresponds to ~40 variance points and the variance notional is \$100K per variance point.

**Why Variance Swaps Are Useful**

1. **Pure vol exposure**: No need to hedge delta continuously
2. **No gamma risk**: Unlike delta-hedged straddle (gamma changes, requires rehedging)
3. **No vega decay**: Vega is constant (unlike options where vega changes with spot/time)
4. **Clean P&L**: P&L = realized variance - strike, nothing else

**Connection to options**: You can synthesize a variance swap by buying a "variance strip" (weighted portfolio of calls/puts), but this is operationally complex. Variance swaps are cleaner.

**Application**: Volatility trading desks use variance swaps to:
- Express vol views (long variance if you think vol will rise)
- Hedge vega risk (more efficient than delta-hedged options)
- Arbitrage implied vs realized vol (if you think implied vol is too low/high)
- Isolate correlation trading (see dispersion below)

#### Volatility Swaps

**Definition**: Payoff = Notional × (σ_realized − K_vol), where $K_{\mathrm{vol}}$ is the volatility strike (so the payoff is linear in $\sigma$, not $\sigma^{2}$).

**Convexity adjustment**: Because $\mathbb{E}[\sqrt{X}] \le \sqrt{\mathbb{E}[X]}$ (Jensen's inequality), the fair vol strike is **below** the square root of the fair variance strike:

$$
K_{\mathrm{vol}} \approx \sqrt{K_{\mathrm{var}}} - \frac{\mathrm{Var}(\sigma^{2}_{\mathrm{realized}})}{8 \cdot K_{\mathrm{var}}^{3/2}}
$$

The size of the gap depends on **vol-of-vol** (uncertainty in realised variance). The variance swap can be statically replicated using an option strip (Carr–Madan, above); the vol swap **cannot** — it requires a model for vol-of-vol, so it is harder to hedge robustly. That is the practical reason variance swaps are far more liquid than vol swaps.

#### VIX Futures

**Definition**: Futures on the VIX index (CBOE Volatility Index, 30-day implied vol of SPX options).

**Term structure**: VIX futures trade at different prices for different expiries.

- **Contango**: Front month < second month (normal state, VIX futures curve upward-sloping)
- **Backwardation**: Front month > second month (stress state, near-term vol elevated)

**Roll yield**: In contango, rolling futures costs money. Annual roll cost can be **5-10\%** in normal markets.

**Real example**:
- VIX front month: 20
- VIX second month: 22
- Monthly roll cost: (22 − 20) / 20 = 10\%
- Simple annualization (×12): ≈ 120\% (illustrative only; realized decay depends on compounding, path, and rebalancing mechanics)

**Calendar spread trades**: Traders sell front month, buy back month to capture roll yield (if contango persists).

#### VIX Options

**Definition**: Options on VIX futures (not spot VIX, which isn't directly tradable).

**Key features**:
- **Non-lognormal**: VIX can't go negative (unlike stock prices), so lognormal models don't apply
- **0 floor**: VIX has natural floor at 0
- **Forward vol exposure**: VIX options provide forward volatility exposure (volatility of volatility)

**Settlement**: Cash-settled based on VIX calculation at expiry (special opening quotation, SOQ).

#### Dispersion Trading (Detailed P&L Analysis)

**Definition**: Trade the difference between index volatility and single-name volatility. This is a **correlation bet**: you profit when realized correlation is lower than implied correlation.

**Strategy Construction**: 
1. Sell index variance swap (or straddle, delta-hedged)
2. Buy weighted basket of single-name variance swaps (or straddles)
3. Choose weights to be **vega-neutral** initially

**Economic Intuition**: 

Index volatility is compressed by correlation (diversification effect). Single-name volatilities reflect idiosyncratic risk. When correlation is low, single-name vols are high relative to index vol. When correlation spikes (crisis), single-name vols converge to index vol, and dispersion trade loses.

**Mathematical Relationship**:

For an index with $N$ stocks and weights $w_i$:

$$\sigma^{2}_{\text{index}} = \sum_{i,j} w_i w_j \sigma_i \sigma_j \rho_{ij}$$

Assume a single average pairwise correlation $\rho$ for all $i \ne j$. Let $A = \sum_i w_i^{2}\sigma_i^{2}$ (sum of squared weighted vols) and $B = \bigl(\sum_i w_i \sigma_i\bigr)^{2}$. Then:

$$\sigma^{2}_{\text{index}} = A + \rho (B - A) = (1-\rho) A + \rho B$$

For equal weights $w_i = 1/N$, $A \to 0$ as $N \to \infty$, so $\sigma_{\text{index}} \to \sqrt{\rho} \cdot \bar\sigma$ where $\bar\sigma = \sum_i w_i \sigma_i$ — the familiar "index vol $\approx \sqrt{\rho}$ times average single-name vol" rule of thumb for diversified indices.

**Dispersion trade P&L** (simplified):
```
P&L ≈ Vega × (Implied_Dispersion − Realized_Dispersion)
where Dispersion := Avg_SingleName_Vol² − Index_Vol²
```

**Detailed Example: SPX Dispersion Trade**

**Trade setup** (at initiation):
- Sell 1-year SPX variance swap: Strike 400 points (20\% vol), variance notional \$100K per variance point
- Buy basket of 10 single-name variance swaps (equal weights):
  - AAPL: Strike 484 (22\% vol), weight 10\%
  - MSFT: Strike 484 (22\% vol), weight 10\%
  - GOOGL: Strike 529 (23\% vol), weight 10\%
  - AMZN: Strike 576 (24\% vol), weight 10\%
  - NVDA: Strike 900 (30\% vol), weight 10\%
  - TSLA: Strike 1024 (32\% vol), weight 10\%
  - META: Strike 484 (22\% vol), weight 10\%
  - JPM: Strike 361 (19\% vol), weight 10\%
  - JNJ: Strike 256 (16\% vol), weight 10\%
  - XOM: Strike 400 (20\% vol), weight 10\%
- Weighted average single-name variance strike: 530 points (23\% vol)
- **Implied dispersion**: 530 - 400 = 130 variance points

**Vega-neutral sizing**:
- Short SPX: \$100K per variance point
- Long each single-name: $10K per variance point (10% weight × $100K)

**Scenario 1: Low Correlation Regime (Profit)**

Realized correlation = 0.50 (vs implied 0.65)
- SPX realized variance: 324 points (18\% vol, lower than 20\% strike)
- Avg single-name realized variance: 529 points (23\% vol, same as strike)

**P&L calculation** (sign convention: "short variance" pays out when realized < strike, "long variance" pays out when realized > strike):
```
SPX leg (short, variance notional $100K/var pt):
  −$100K × (324 − 400) = +$7.6M
Single-name leg (long, variance notional $100K/var pt aggregated across the basket):
  +$100K × (529 − 530) = −$0.1M
Net P&L = +$7.6M − $0.1M = +$7.5M (Profit)
```

**Realized dispersion**: 529 - 324 = 205 variance points > 130 implied → Profit

**Scenario 2: High Correlation Regime (Loss)**

Realized correlation = 0.85 (vs implied 0.65) - Crisis scenario
- SPX realized variance: 625 points (25\% vol, higher than 20\% strike)
- Avg single-name realized variance: 676 points (26\% vol, higher than 23\% strike)

**P&L calculation** (same sign convention as Scenario 1):
```
SPX leg (short variance):  −$100K × (625 − 400) = −$22.5M
Single-name leg (long):    +$100K × (676 − 530) = +$14.6M
Net P&L = −$22.5M + $14.6M = −$7.9M (Loss)
```

**Realized dispersion**: 676 - 625 = 51 variance points < 130 implied → Loss

**Key Insight**: Dispersion trading is **short correlation**. You profit when:
- Correlation drops (stocks move independently, dispersion widens)
- Markets are calm (low correlation regimes)

You lose when:
- Correlation spikes (crisis, all stocks move together)
- Markets crash (correlation → 1)

**Historical Performance**:
- Normal markets (2015-2019): Dispersion trades profitable (realized correlation 0.50-0.60 < implied 0.65-0.70)
- Crisis (March 2020): Massive losses (realized correlation spiked to 0.90+, dispersion collapsed)

**Risk Management**:
- Set correlation stop-loss (e.g., close if correlation > 0.80)
- Size appropriately (dispersion is a "picking up pennies in front of steamroller" trade)
- Diversify across tenors (3M, 6M, 1Y) to avoid single event risk

**Connection to Section 29.4**: Dispersion trading directly exploits the index vs single-name vol relationship. The implied correlation (≈0.65 for SPX) is embedded in option prices, and dispersion trades bet on realized correlation differing from this.

### Cliquet Options (Ratchet Options)

**Definition**: Options that **lock in gains periodically** and reset the strike. Also called "ratchet options" or "ladder options."

**Mechanism**: At each reset date (e.g., quarterly), if the underlying has gained, the gain is locked in and the strike resets to current spot. Future returns are calculated from the new strike.

**Why They Exist**: Popular in equity-linked structured notes marketed to retail investors. Appeal: "You keep your gains even if the market crashes later."

**Detailed Example: 3-Year Quarterly Cliquet on SPX**

**Structure**:
- Underlying: SPX, initial level S_0 = 4000
- Tenor: 3 years (12 quarterly resets)
- At each quarter: Lock in return = max(S_t / S_{t-1} - 1, 0)
- Floor: 0\% (negative quarters contribute 0)
- Cap (local): 5\% per quarter (gains above 5\% are capped)
- Payoff: Sum of all quarterly returns (capped and floored)

**Scenario Analysis**:

**Quarter-by-quarter walkthrough**:

| Quarter | SPX Level | Return | Floored/Capped Return | Cumulative |
|---------|-----------|--------|----------------------|------------|
| Q0 | 4000 | - | - | 0\% |
| Q1 | 4200 | +5.0\% | +5.0\% (capped) | +5.0\% |
| Q2 | 4150 | -1.2\% | 0\% (floored) | +5.0\% |
| Q3 | 4400 | +6.0\% | +5.0\% (capped) | +10.0\% |
| Q4 | 4300 | -2.3\% | 0\% (floored) | +10.0\% |
| Q5 | 4450 | +3.5\% | +3.5\% | +13.5\% |
| Q6 | 4600 | +3.4\% | +3.4\% | +16.9\% |
| Q7 | 4550 | -1.1\% | 0\% (floored) | +16.9\% |
| Q8 | 4700 | +3.3\% | +3.3\% | +20.2\% |
| Q9 | 4650 | -1.1\% | 0\% (floored) | +20.2\% |
| Q10 | 4800 | +3.2\% | +3.2\% | +23.4\% |
| Q11 | 4750 | -1.0\% | 0\% (floored) | +23.4\% |
| Q12 | 4900 | +3.2\% | +3.2\% | +26.6\% |

**Final payoff (gross)**: 26.6\% on this particular path (sum of 12 floored-and-capped quarterly returns).

**Path-payoff comparison** (gross of premium):
- **Buy-and-hold SPX (price return only)**: (4900 − 4000) / 4000 = +22.5\%
- **Cliquet (gross payoff)**: +26.6\%

The cliquet's gross payoff *on this path* exceeds buy-and-hold because negative quarters contribute 0 (floor) while up-quarters are captured (up to the 5\% cap). But this is not a fair comparison: the cliquet **investor pays a premium upfront** of roughly 28–35\% of notional (see "Market Pricing" below), so the net payoff on this path is negative. On a flat or down-trending path the cliquet pays close to 0 against the same upfront premium — that is where the dealer makes money on average.

**Economic Decomposition**:

A cliquet is equivalent to:
```
Cliquet = Σ [Call spread on each period return]

Each quarter:
  Long call at 0\% strike (captures upside)
  Short call at 5\% strike (cap)
```

**Pricing Complexity**:
- **Path-dependent**: Each reset depends on previous level
- **Forward volatility**: Need to model vol term structure (Q1 vol, Q2 vol, ...)
- **Correlation**: If resets are not independent, need to model correlation between periods
- **Greeks**: 
  - **High vega**: Cliquet is long volatility (benefits from high vol in each period)
  - **Negative gamma**: As spot rises, delta decreases (hedging becomes complex)
  - **Forward skew risk**: Sensitive to vol smile at future dates

**Market Pricing** (typical for 3-year quarterly cliquet):
- Cost: 28-35\% of notional (expensive!)
- Why so expensive? You're buying 12 call spreads, compounding returns, with downside protection
- Retail markup: Dealers charge 3-5\% on top (structured products premium)

**Risks for Investors**:
1. **High cost vs payoff**: 28–35\% upfront cost vs ≈26.6\% gross cliquet payoff on the worked path → ≈3–8\% net underperformance even on a good path. On a flat/down path the cliquet pays close to 0 against the same upfront premium.
2. **Caps limit upside**: in strong rally quarters (\> 5\%), the per-quarter cap means you miss the excess gains.
3. **Illiquidity**: cannot exit early (no real secondary market).

**Why Dealers Love Cliquets**:
- High margins (3-5\% spread)
- Volatility monetization (long gamma at each reset)
- Retail flow (sticky money)

**Key Insight**: Cliquets are **long volatility** + **short correlation** between periods. They perform well in choppy markets (many small moves up/down) but underperform in smooth trending markets.

### Dividend Swaps

**Definition**: Swap that pays the **realized dividends** on an index over a period, in exchange for a fixed dividend amount agreed upfront.

**Why They Exist**: Separate dividend risk from equity price risk. Useful for:
- Investors who want pure dividend exposure (pension funds, dividend-focused strategies)
- Hedging dividend risk in equity options (dividends affect option prices, Ch 11)
- Arbitrage between implied dividends (from options) and expected realized dividends

**Contract Structure**:

**Dividend swap on SPX**:
- Underlying: SPX index
- Notional: \$10M
- Tenor: 1 year
- **Floating leg**: Pays realized dividends on SPX over the year
- **Fixed leg**: Pays agreed strike (e.g., 60 points annually)

**Payoff at maturity**:
```
Payoff = Notional × (Realized_Dividends - Dividend_Strike) / Index_Level
```

**Detailed Example: 1-Year SPX Dividend Swap**

**Setup**:
- SPX level: 4000
- Notional: \$10M
- Dividend strike: 60 points (1.5\% yield)
- Realized dividends over year: 65 points

**Payoff calculation**:
```
Dividend difference = 65 - 60 = 5 points
Payoff = \$10M × (5 / 4000) = $10M × 0.125% = $12,500
```

**Interpretation**: Realized dividends (65 points) exceeded the strike (60 points), so the floating leg payer (dividend receiver) gains \$12,500.

**Pricing Dividend Swaps**:

The fair dividend strike is the **implied dividend** from put-call parity:

```
Call - Put = PV(Forward - Strike)

where Forward includes dividends:
Forward = Spot × e^(rT) - PV(Dividends)

Rearranging:
PV(Dividends) = Spot × e^(rT) - Forward_Price
```

From market prices of calls and puts, you can back out implied dividends.

**Example** (recovering the implied dividend from put-call parity):
- SPX spot: 4000
- Strike: 4000 (ATM)
- 1-year ATM call: \$200
- 1-year ATM put: \$180
- Risk-free rate: r = 3\%

European put-call parity with continuous dividend yield $q$:
```
C − P = S × e^(−qT) − K × e^(−rT)
$20 = 4000 × e^(−q) − 4000 × e^(−0.03)
$20 / 4000 = e^(−q) − 0.9704
e^(−q) = 0.9754
q = −ln(0.9754) ≈ 2.49% per year
```

Convert to dividend points on the index:
```
Implied annual dividend ≈ q × Spot ≈ 2.49% × 4000 ≈ 100 points/year
```

**Sanity check via the implied forward**:
```
F = S × e^((r − q)T) = 4000 × e^(0.03 − 0.0249) ≈ 4020.6
S − F × e^(−rT) = 4000 − 4020.6 × 0.9704 ≈ 98.4 points (PV of dividends paid over the year)
```

So in this market the fair dividend strike is ≈ 100 points. The 60-point strike used at the top of the example corresponds to a different (lower-yield) environment — e.g. ~1.5\% dividend yield — chosen to keep the realized-vs-strike comparison simple.

**Market Characteristics**:

**Historical SPX Dividend Patterns**:
- **2010-2019**: Dividends grew steadily (4\% per year)
- **2020 (COVID)**: Many companies cut dividends (realized < implied)
- **2021-2023**: Dividends recovered, buybacks surged

**Implied vs Realized Dividends**:
- **Implied** (from options): Market's expectation, includes risk premium
- **Realized**: Actual dividends paid
- **Spread**: Implied typically 5-15\% higher than realized (dividend risk premium)

**Why Dividends Can Surprise**:
1. **Discretionary cuts**: Companies can cut dividends during crises (2020)
2. **Special dividends**: One-time large dividends (hard to forecast)
3. **Buybacks**: Share buybacks reduce index divisor, effectively increase per-share dividends
4. **Corporate actions**: Mergers, spinoffs affect dividend payments

**Application: Hedging Dividend Risk in Options**

From Chapter 11, we know call prices are sensitive to dividends:
```
∂C/∂q > 0 (higher dividend yield → lower call price)
```

For a dealer short SPX calls:
- If realized dividends < expected: Calls become more valuable → Loss
- **Hedge**: Buy dividend swap (receive realized dividends)
- If dividends fall short, dividend swap compensates

**Key Insight**: Dividend swaps provide **pure dividend exposure** without equity price risk. They're essential for managing dividend risk in equity derivatives portfolios.

### Correlation Swaps

**Definition**: Swap that pays the **realized correlation** of a basket of stocks, in exchange for a fixed correlation strike.

**Payoff**:
```
Payoff = Vega_Notional × (Realized_Correlation - Correlation_Strike)
```

**Why They Exist**: Pure correlation bet, cleaner than dispersion trading (Section 29.5 already covers dispersion). Correlation swaps isolate correlation risk without the complexity of managing individual variance swaps.

**Detailed Example: 1-Year Correlation Swap on 10-Stock Basket**

**Setup**:
- Basket: 10 large-cap stocks (AAPL, MSFT, GOOGL, AMZN, NVDA, TSLA, META, JPM, JNJ, XOM)
- Tenor: 1 year
- Correlation strike: 0.65 (implied from options market)
- Vega notional: \$1M per 1\% correlation

**Realized Correlation Calculation**:

At maturity, calculate realized pairwise correlations:
```
ρ_ij = Cov(Stock_i, Stock_j) / (σ_i × σ_j)

For N stocks, average pairwise correlation:
ρ_avg = (2 / (N × (N-1))) × Σ_{i<j} ρ_ij

For 10 stocks: 45 pairs
ρ_avg = (2 / 90) × Σ_{45 pairs} ρ_ij
```

**Scenario 1: Low Correlation Regime**
- Realized correlation: 0.55
- Difference: 0.55 - 0.65 = -0.10 = -10\%
- Payoff: $1M × (-10%) = -$100K (loss if you're long correlation)

**Scenario 2: High Correlation Regime (Crisis)**
- Realized correlation: 0.85
- Difference: 0.85 - 0.65 = +0.20 = +20\%
- Payoff: $1M × (+20%) = +$200K (profit if you're long correlation)

**Comparison to Dispersion Trading** (Section 29.5):

| Feature | Dispersion Trading | Correlation Swap |
|---------|-------------------|------------------|
| **Payoff** | (Single-name variance) - (Index variance) | Realized correlation - Strike |
| **Greeks** | Complex (delta, vega from many options) | Simple (pure correlation exposure) |
| **Hedging** | Requires continuous rehedging | No rehedging needed |
| **Market** | Liquid (options-based) | Less liquid (OTC only) |
| **Use case** | Volatility trading desks | Pure correlation bets |

**Key Insight**: Correlation swaps are cleaner correlation exposure than dispersion trading, but less liquid. Most desks prefer dispersion trading because it uses exchange-traded options.

### Forward Start Options

**Definition**: Options that **start at a future date**, not today. The strike is set at the start date (typically at-the-money).

**Why They Exist**:
1. **Employee compensation**: Stock option grants that vest in the future
2. **Structured products**: Multi-period cliquets use forward start options
3. **Volatility views**: Bet on future volatility without current delta exposure

**Contract Structure**:

**1-year forward start call on SPX**:
- Today (t=0): Contract is agreed
- Start date (t=1 year): Strike is set = SPX(t=1 year)
- Expiry (t=2 years): Payoff = max(SPX(t=2) - Strike, 0)

**Key Feature**: The strike is **at-the-money forward** at the start date, regardless of where SPX is in 1 year.

**Detailed Example: Forward Start Call**

**Setup**:
- Today: SPX = 4000
- Forward start date: 1 year from today
- Option expiry: 1 year after start (2 years from today)
- Strike: Will be set ATM at start date

**Scenario Analysis**:

**Scenario 1: SPX rises to 5000 at start date**
- Strike set at 5000 (ATM forward at t=1 year)
- 1 year later (t=2 years), SPX = 5200
- Payoff: max(5200 - 5000, 0) = 200 points

**Scenario 2: SPX falls to 3500 at start date**
- Strike set at 3500 (ATM forward at t=1 year)
- 1 year later (t=2 years), SPX = 3700
- Payoff: max(3700 - 3500, 0) = 200 points

**Key Insight**: Forward start options have **no delta** today (payoff doesn't depend on current spot level). They are **pure forward volatility** bets.

**Pricing Forward Start Options**:

Let $T_1$ be the strike-setting date and $T_2 \gt T_1$ the expiry. The forward-start call pays $\max(S_{T_2} - S_{T_1}, 0)$. By scaling — at $T_1$ the option is an ATM call expiring in $T_2 - T_1$ — its time-0 value reduces to:

$$
C_{\text{FS}}(0) = S_0 \cdot e^{-q T_1} \cdot \mathrm{BS}_{\text{call}}\bigl(S=1,\ K=1,\ \tau = T_2 - T_1,\ \sigma_{\text{fwd}},\ r,\ q\bigr)
$$

The price depends only on the **forward implied vol** $\sigma_{\text{fwd}}$ from $T_1$ to $T_2$ (and the dividend yield over $[0, T_1]$, which scales the payoff via $e^{-q T_1}$). It does **not** depend on the current spot's distribution at $T_1$ — that information is already absorbed into $\sigma_{\text{fwd}}$ through the term-structure of implied volatility.

**Volatility Surface Implications**:

Forward start options are sensitive to the **volatility smile at future dates**. If the smile steepens or flattens over time, forward start option prices change.

**Greeks**:
- **Delta = 0** (at inception, no dependence on current spot)
- **Vega > 0** (long forward volatility)
- **Vanna ≠ 0** (delta emerges as spot moves)

**Application: Employee Stock Options**

Many companies grant stock options that vest over time. These are essentially forward start options:
- Grant date: Today
- Vesting date: 1-4 years from today (staggered)
- Strike: Set at grant date (typically current stock price)
- Expiry: 10 years from grant

The company has forward volatility exposure for each vesting tranche.

**Key Insight**: Forward start options are **pure forward volatility** trades. They're crucial for pricing cliquets (which are portfolios of forward start options) and understanding employee compensation.

### VIX ETPs (Exchange-Traded Products)

**Definition**: Exchange-traded products that provide VIX exposure. Most track **VIX futures**, not spot VIX (which isn't directly tradable).

**Why They Exist**: Retail and institutional investors want volatility exposure without trading futures. VIX ETPs are accessible (trade like stocks) but have significant hidden costs.

**Structure**:

**VXX (Short-Term VIX Futures ETN)**:
- Tracks: Daily roll of 1-month and 2-month VIX futures
- Rebalances: Daily, to maintain constant 30-day exposure
- **Not a buy-and-hold investment**: Designed for short-term tactical exposure

**SVXY (Short VIX Futures ETN)**:
- Tracks: **Inverse** (-0.5x) of short-term VIX futures
- Bets on: VIX declining
- **Extremely risky**: Can lose 50\%+ in a single day (February 2018 Volmageddon)

**The Decay Problem: Contango Roll Yield**

**Key Issue**: VIX futures trade in **contango** ~80–85\% of the time (front month < second month). When you roll futures, you lose money.

**Detailed Example: VXX Roll Yield Decay**

**Setup**: VIX futures term structure (contango):
- Front month (30 days): 18
- Second month (60 days): 20
- VXX holds 50/50 blend initially

**Day 1**:
- VXX holds: 50\% front month (18) + 50\% second month (20) = 19 average

**Day 2**: VXX must roll out of front month into second month:
- Sell front month at 18 (old)
- Buy second month at 20 (new)
- **Loss on the rolled slice**: 2 points / 18 ≈ **11\%** (but only on the ~1/30th of the position that is rolled that day)

**Daily roll**: VXX rolls approximately 1/30th of holdings each day:
- Daily drag ≈ (20 - 18) / 18 × (1/30) ≈ 0.37\% per day
- Monthly drag ≈ 0.37\% × 21 trading days ≈ **~7.8\% per month** (when contango persists)
- Annualized effect (compounded): (1 - 0.078)^{12} - 1 ≈ **-62\%**; historically, persistent contango has produced annual drags of roughly **50-80\%** depending on the curve.

**Historical Performance**:

**VXX Total Return (2009-2023)**:
- **Cumulative return**: -99.8\% (essentially worthless)
- **Peak losses**: Down 80-95\% in multi-year periods
- **Only profitable**: During crises (2011, 2015, 2018, 2020)

**Why VXX Exists If It Always Loses Money**:

1. **Short-term hedging**: During market stress, VXX can gain 100-300\% in days/weeks
2. **Tactical trades**: Professional traders use VXX for short-term vol spikes
3. **Inverse products**: SVXY (short VIX) gains from contango decay (but catastrophic risk)

**February 2018 "Volmageddon"**:

**What happened**:
- VIX was at historic lows (10-12) for months
- Traders were massively short VIX (long SVXY, short VXX)
- February 5, 2018: Market dropped 4\%, VIX spiked from 17 → 37 (intraday high 50)
- **VXX**: Gained 100\% in one day
- **SVXY**: Lost 85\% in one day (inverse product)
- **XIV (2x inverse VIX ETN)**: Lost 95\%, closed permanently next day

**Mechanics of the blow-up**:
1. Market dropped → VIX futures spiked
2. VIX ETPs had to buy VIX futures to maintain exposure (VXX) or cover shorts (SVXY)
3. Massive buying pressure pushed VIX futures higher
4. Self-reinforcing loop: More buying → Higher VIX → More buying
5. VIX closed at 37 (up 115\% from 17 intraday)

**Key Lessons**:

1. **VIX ETPs are NOT long-term holds**: Contango decay will destroy value
2. **Short VIX products are catastrophically risky**: Can lose 80-95\% in one day
3. **Hidden costs**: Daily roll costs are not transparent, investors don't realize the drag
4. **Crisis hedging only**: VXX is useful only for short-term tactical hedges during stress

**Performance Summary** (Annual Returns):

| Year | VXX Return | SPX Return | Notes |
|------|------------|------------|-------|
| 2011 | -60\% | +2\% | European debt crisis (brief VIX spike) |
| 2012 | -70\% | +16\% | Calm year, contango killed VXX |
| 2015 | -68\% | +1\% | China scare (brief spike) |
| 2017 | -82\% | +22\% | Historic low volatility |
| 2018 | -85\% | -4\% | Volmageddon, but year-end still down |
| 2020 | -35\% | +18\% | COVID spike saved VXX temporarily |
| 2021 | -62\% | +29\% | Back to contango grind |
| 2022 | -55\% | -18\% | Even in down year, VXX lost money! |

**Key Insight**: VXX loses money in **8 out of 10 years**, including some years when SPX is down. The contango roll yield is so powerful that even market stress doesn't save VXX over annual periods. **Never hold VXX for more than a few weeks.**

### Multi-Asset Exotics

#### Rainbow Options

**Definition**: Payoff depends on multiple underlyings.

**Best-of**: Payoff = max(S₁_T, S₂_T, ..., S_n_T) - K (best performing asset)

**Worst-of**: Payoff = max(K - min(S₁_T, S₂_T, ..., S_n_T), 0) (worst performing asset)

**Correlation dependency**: Lower correlation → best-of more valuable (higher chance one asset performs well), worst-of less valuable.

#### Basket Options

**Definition**: Payoff on weighted average of multiple underlyings.

**Example**: Payoff = max(w₁S₁_T + w₂S₂_T + ... + w_nS_n_T - K, 0)

**Cheaper than sum**: Basket option < Σ individual options (diversification benefit, correlation < 1).

**Connection to Ch 28**: Multi-asset correlation modeling is essential for pricing.

### Exotic Options Greeks Comparison Table

Understanding how Greeks differ between vanilla and exotic options is crucial for hedging and risk management:

| Option Type | Delta | Gamma | Vega | Theta | Key Risk |
|-------------|-------|-------|------|-------|----------|
| **Vanilla Call** | 0 to 1, smooth | Peaks ATM | Peaks ATM | Negative | Standard |
| **Asian Option** | Lower than vanilla | **Lower** (averaging smooths) | **Lower** (less vol sensitivity) | Less negative | Path smoothing |
| **Lookback** | Complex (depends on max/min) | **High** near extremes | **Very high** (sensitive to realized vol) | Very negative | Realized volatility |
| **Barrier (KO)** | **Discontinuous** at barrier | **Infinite** at barrier | High near barrier | Complex | Delta jump at barrier |
| **Digital** | **Spike** at strike near expiry | **Infinite** at strike | High near expiry | Complex | Hedging breaks down |
| **Cliquet** | Resets periodically | **Negative** (short gamma at resets) | **High** (long volatility) | Very negative | Forward vol skew |
| **Variance Swap** | **Zero** (pure vol) | Zero | **Constant** (linear vega) | Zero | Realized variance |
| **Autocallable** | Complex (path-dependent) | Negative (short calls/puts) | Negative (short vol) | Positive (time decay helps) | Early redemption risk |

**Key Insights**:
- **Path-dependent options** (Asian, lookback) have smoother Greeks than vanilla
- **Barrier/digital options** have **discontinuous Greeks** (delta jumps, gamma spikes)
- **Variance swaps** have **constant vega** (no gamma, no delta)
- **Structured products** (autocallables, cliquets) have complex Greeks that change with spot/time

**Hedging Implications**:
- Barriers require **frequent rehedging** near barrier (delta discontinuity)
- Digitals are **nearly unhedgeable** near expiry at strike (delta spike)
- Asian options are **cheaper to hedge** (lower gamma)
- Variance swaps are **easy to hedge** (constant vega, no delta)

### Real Examples

**SPX variance swap**:
- Tenor: 1 year
- Fair strike: K_var = 400 variance points (20\% vol)
- **Variance notional**: \$100K per variance point
- P&L = (variance notional) × (realized_var − K_var)
- If realized variance = 500 (≈ 22.4\% vol), P&L = \$100K × (500 − 400) = **\$10M** (a 2.4 vol-pt overshoot generates a large dollar P&L because variance is quadratic in vol)

**Autocallable note**:
- Underlying: SPX
- Tenor: 5 years
- Trigger: 105\% of initial (quarterly observation)
- Coupon: 8\% annual, memory coupon
- Principal protection: 70\%
- Economics: Long vanilla options, short barrier, short digital

### Visual Aids {#section-29-5-visual-aids}

**Diagram 1: Vanilla vs Asian Call Payoff Comparison**

```
Payoff (USD K)
  100 |                    ╱╱  ← Vanilla Call
      |                  ╱╱     (steep, high gamma)
   75 |                ╱╱
      |              ╱╱
   50 |            ╱╱    
      |          ╱╱   ╱  ← Asian Call
   25 |        ╱╱   ╱     (smoother, lower gamma)
      |      ╱╱   ╱       Average reduces volatility
    0 |────╱╱──╱──────────────> Terminal Price S_T
      3600  3800  4000  4200  4400

Key Difference:
- Vanilla: Max(S_T - K, 0) → Sharp kink at strike
- Asian: Max(Avg(S) - K, 0) → Smoother (averaging reduces extremes)
```

---

**Diagram 2: Knock-Out Barrier Option Delta Discontinuity**

```
Delta
  0.5 |          ╱╲        Normal call delta
      |        ╱    ╲      (smooth)
  0.4 |      ╱        ╲
      |    ╱            ╲
  0.3 |  ╱                ╲
      |╱                    ╲
  0.0 |█████████████████████████████████> Spot Price
      2800  3200  3600  4000  4400
           Barrier=3000    Strike=4000

When Spot crosses barrier (3000):
- Delta jumps from 0.3 → 0 (option knocked out)
- Creates hedging nightmare (discontinuous hedge)
```

---

**Diagram 3: Digital Option Delta Spike at Expiry**

```
Delta
  +∞  |        |          Near expiry, delta → ∞
      |        |          at strike K
 +50  |        |╲        
      |        | ╲
   0  |───────/   \─────────────────────> Spot Price
      |      /  K  \              
      |     /       \
 -50  |    /         \
      3900  3950  4000  4050  4100
                K=4000

Digital pays $1 if S_T > K, $0 otherwise
- Delta is Dirac delta function at K
- Hedging requires frequent rebalancing near K
- Even small spot moves → massive delta changes
```

---

**Diagram 4: Variance Swap P&L (Linear in Variance)**

```
P&L (USD M)
+80  |                           ╱  Crisis scenario
     |                         ╱     (realized var = 1225)
+20  |                       ╱
     |                     ╱
  0  |───────────────────●─────────────> Realized Variance
     |                 ╱ K=400 (fair strike)
-20  |               ╱    
     |             ╱       Low vol (realized var = 225)
     └────────────────────────────────
     200   400   600   800  1000  1200

P&L = \$100K × (Realized_Var - 400)
- Fair strike K=400 (20\% vol)
- Payoff is LINEAR in variance (not vol!)
- Positive skew: Can gain more than lose (variance unbounded above, floored at 0)
```

---

**Diagram 5: VIX Futures Term Structure**

```
VIX Futures Price

CONTANGO (Normal, 80\% of time):
 25  |                      •  M6
     |                  •  M5
 23  |              •  M4
     |          •  M3
 21  |      •  M2
 20  | •  M1
     └────────────────────────────> Maturity
     M1  M2  M3  M4  M5  M6

Roll cost: -5\% to -10\% monthly
(VXX decay mechanism)


BACKWARDATION (Crisis, 20\% of time):
 40  | •  M1  ← March 2020
 35  |    •  M2
 30  |       •  M3
     |          •  M4
 25  |             •  M5
     |                •  M6
     └────────────────────────────> Maturity
     M1  M2  M3  M4  M5  M6

Roll gain: +5\% to +15\% monthly
(Rare, crisis only)
```

---

**Diagram 6: Dispersion Trade Construction**

```
SELL: Index Straddle (SPX)
         ╱╲               Implied Vol = 18\%
       ╱    ╲             Vega = \$100K
     ╱        ╲
───────────────────
  3600  4000  4400

BUY: Basket of 10 Single-Name Straddles
AAPL  MSFT  GOOGL AMZN  NVDA (x10 names)
 ╱╲    ╱╲     ╱╲    ╱╲    ╱╲  
───    ───    ───   ───   ───

Avg Implied Vol = 23\%
Total Vega = \$100K (matched)

P&L Drivers:
- Profit if: Realized correlation < Implied correlation (stocks move independently)
- Loss if: Realized correlation > Implied correlation (crisis, all move together)
- Dispersion = Avg_SingleName_Vol - Index_Vol = 23\% - 18\% = 5\%
```

### Where to Learn More {#section-29-5-where-to-learn-more}

**This section is awareness-only. For pricing implementations:**
- **Taleb (1997)**: Dynamic Hedging – Managing Vanilla and Exotic Options – Practitioner bible, covers path-dependent options, Greeks, hedging.
- **Wystup (2006)**: FX Options and Structured Products – Barrier options, digitals (FX focus, but principles apply).
- **Carr & Madan (1999)**: Option Valuation Using the Fast Fourier Transform – FFT methods for exotic pricing (connection to Ch 18).
- **Bossu (2014)**: Advanced Equity Derivatives – Volatility and Correlation – Equity exotics, structured products.

**Volatility products:**
- **Carr & Lee (2009)**: Volatility Derivatives – Variance swaps, volatility swaps, forward variance.
- **Gatheral (2006)**: The Volatility Surface – A Practitioner's Guide Ch 9 – VIX options, variance swaps.
- **Demeterfi et al. (1999)**: More Than You Ever Wanted to Know About Volatility Swaps – Foundational paper.

**Interview tip**: If asked "What's a variance swap?", answer: "A derivative that pays realized variance minus a strike, giving pure volatility exposure with no delta risk. Fair strike equals model‑free implied variance from options (Carr–Madan). Example: 1‑year SPX variance swap, strike 400 variance points (20\% vol), variance notional \$100K per variance point — equivalent to a vega notional of about \$4M per vol point."

---

## 29.6: Market Microstructure & Desk Operations (2-3 pages) {#section-29-6-market-microstructure-desk-operations-2-3-pages}

### Why This Matters {#section-29-6-why-this-matters}

This book focuses on **pricing theory** (Ch 11-21) but doesn't cover **operational reality**. Understanding market microstructure, prime brokerage, and collateral management explains the gap between theory and practice:

1. **Theory assumes**: Continuous trading, no bid-ask spreads, no borrowing costs, perfect collateral
2. **Reality**: Discrete trading, bid-ask spreads (transaction costs, Ch 26), borrowing fees, collateral constraints

**Career Relevance**:
- **Market making desk**: Order books, bid-ask spreads, inventory risk, toxicity detection
- **Prime brokerage**: Margin requirements, financing, securities lending
- **Operations/Finance**: Trade lifecycle, settlement, reconciliation
- **Risk management**: Collateral management, margin calls

### Order Book Mechanics

#### LOB Structure (Limit Order Book)

**Limit orders**: Orders to buy/sell at specific price (or better). Sit in the book until filled or cancelled.

**Market orders**: Orders to buy/sell immediately at best available price. Execute against limit orders.

**Depth**: How many contracts available at each price level. Deep markets = more liquidity.

**Resilience**: After a large trade, how quickly does the book rebuild? Resilient markets recover quickly.

#### Market Maker Quotes

**Two-sided quotes**: Market makers provide bid (price to buy) and ask (price to sell) simultaneously.

**Bid-ask spread**: Ask - Bid. Market maker's compensation for providing liquidity.

**Inventory management**: If market maker is long inventory, they may skew quotes (lower bid, higher ask) to discourage more buying, encourage selling.

**Quote skewing**: Market makers adjust quotes based on their position to manage inventory risk.

#### Bid-Ask Spread Determinants

**Inventory risk**: γ × position². If you hold inventory, you face price risk. Spread compensates for this.

**Adverse selection**: Informed traders (who know future price movements) trade against you. You lose money. Spread compensates for this "toxic flow."

**Competition**: More market makers → tighter spreads.

**Volatility**: Higher vol → wider spreads (more risk).

**Real example - SPX options bid-ask**:
- **ATM**: 0.5-1 vol point spread = $50-$100 per contract
- **25-delta**: 1-2 vol points
- **Deep OTM**: 2-5 vol points (less liquid, wider spreads)

#### Toxicity Detection (Detailed Mechanics)

**Informed flow vs noise traders**: Informed traders have information about future prices (earnings leaks, macro news, technical signals). Noise traders are uninformed (retail flows, index rebalancing, hedging flows). Market makers make money from noise traders, lose money to informed traders.

**Adverse Selection Problem**:

When a market maker provides liquidity, they face **adverse selection risk**: the counterparty may know something the market maker doesn't. If adverse selection is high, the market maker loses money on average.

**Example**: Market maker quotes SPX options at 20\% vol (bid) / 21\% vol (ask). An informed trader knows earnings will be released in 5 minutes and buys at 21\% vol. After earnings, vol spikes to 30\%. Market maker loses.

**VPIN (Volume-Synchronized Probability of Informed Trading)**

VPIN measures the **toxicity** of order flow. Higher VPIN = more informed traders = more toxic flow.

**VPIN Calculation** (simplified):

1. **Volume bucketing**: Group trades into fixed-volume buckets (e.g., every \$1M traded = 1 bucket)
2. **Buy-sell classification**: For each bucket, estimate buy volume (V_buy) vs sell volume (V_sell) using tick rule (trade at ask = buy, trade at bid = sell)
3. **Order imbalance**: For bucket i, imbalance = |V_buy - V_sell| / (V_buy + V_sell)
4. **VPIN**: Average order imbalance over last N buckets

```
VPIN = (1/N) × Σᵢ |V_buy,i - V_sell,i| / (V_buy,i + V_sell,i)
```

**Interpretation**:
- VPIN near 0: Balanced flow (noise traders, uninformed)
- VPIN near 0.5: One-sided flow, half of volume is directional (moderate toxicity)
- VPIN near 1: Extremely one-sided (all buyers or all sellers, high toxicity)

**Empirical thresholds**:
- VPIN < 0.3: Safe to quote tight spreads
- VPIN 0.3-0.5: Moderate toxicity, widen spreads by 20-50\%
- VPIN > 0.5: High toxicity, widen spreads significantly or pull quotes

**Real Example: SPX Options Market Making**

**Normal flow** (low VPIN ≈ 0.25):
- Bid-ask spread: 0.5 vol points (20.0\% bid / 20.5\% ask)
- Order flow: Mix of buyers and sellers, balanced
- Market maker happy to provide liquidity

**Informed flow detected** (high VPIN ≈ 0.65):
- Event: Fed announcement in 10 minutes, unusual buying activity
- VPIN calculation: Last 10 volume buckets show 65\% buy volume, 35\% sell volume
- VPIN = 0.65 → High toxicity
- **Market maker response**: 
  - Widen spread to 2 vol points (20.0\% bid / 22.0\% ask) or
  - Reduce quote size (from 100 contracts to 10 contracts) or
  - Pull quotes entirely until after Fed announcement

**Other Toxicity Indicators**:
1. **Order size**: Large orders may be informed (institutional), small orders may be noise (retail)
2. **Time of day**: Pre-market hours, around earnings = high toxicity; mid-day = low toxicity
3. **Order cancellation rate**: High cancellation rate may indicate algo traders (informed)
4. **Price impact**: If your quote moves the market significantly, you're facing informed flow

**Adverse Selection Cost**:

Market makers can estimate adverse selection cost empirically:
```
Adverse_Selection_Cost = Average P&L per trade (when counterparty is informed)
```

For SPX options:
- ATM options: Adverse selection cost ≈ 0.2-0.3 vol points (40-50\% of 0.5 vol spread)
- OTM options: Adverse selection cost ≈ 0.5-1 vol points (25-50\% of 2 vol spread)

This means **half the bid-ask spread** compensates for adverse selection, the other half compensates for inventory risk.

**Connection to Ch 26**: Transaction costs (Section 26.1) are endogenous—they depend on order flow, time of day, market conditions. During high VPIN periods, transaction costs can double or triple. This is why execution algorithms (Almgren-Chriss, Section 26.3) try to execute during low-toxicity periods.

### Prime Brokerage

**Prime brokerage** provides services to hedge funds and institutional traders: execution, clearing, custody, financing, securities lending.

#### Margin Requirements

**Initial margin**: Upfront collateral required to open positions (typically 15-20\% of notional for options portfolios).

**Maintenance margin**: Minimum collateral level. If account value falls below maintenance margin, you get a **margin call** (must top up collateral).

**Margin calls**: When breached, you must deposit additional collateral within hours/days, or positions are liquidated.

**Portfolio margining**: **SPAN (Standard Portfolio Analysis of Risk)** calculates margin at portfolio level, recognizing offsetting positions (long/short, calls/puts). More efficient than position-level margining.

**Real example**: SPX options portfolio:
- Notional: \$2M
- SPAN initial margin: 15-20\% = $300K-$400K
- If portfolio loses $100K, maintenance margin may be $250K (if account falls below this, margin call)

#### Financing Rates

**SOFR + spread**: Borrowing costs = SOFR + credit spread (depends on creditworthiness, collateral quality).

**Repo markets**: Short-term secured lending. If you post Treasuries as collateral, financing is cheap (SOFR + 10 bps). If you post equities, more expensive (SOFR + 100 bps).

**Impact**: Funding costs are real P&L impact (mentioned in Ch 26.1). For uncollateralized trades, FVA (Funding Valuation Adjustment, Section 29.2) accounts for this.

#### Securities Lending

**Borrow fees**: To short a stock, you borrow it from a lender. You pay a borrow fee (annualized percentage).

**Hard-to-borrow**: Stocks with limited supply (low float, high short interest) have high borrow fees (5-10\% annualized).

**Real example - TSLA**:
- Hard-to-borrow status
- Borrow fee: 5-10\% annualized
- For \$1M short position: Annual cost = $50K-$100K
- This is a real drag on short-selling strategies

**Dividend pass-through**: If you short a stock before ex-dividend, you must pay the dividend to the lender.

#### Leverage Constraints

**Reg T**: Retail margin requirement (50\% initial margin for stocks). Can't lever more than 2:1.

**Institutional leverage**: Varies by counterparty. Prime brokers set limits based on:
- Creditworthiness
- Portfolio risk (VaR)
- Regulatory constraints

### Collateral Management

#### CSA Agreements (Credit Support Annex)

**Definition**: Part of ISDA master agreement, specifies collateral terms.

**Eligible assets**: What can be posted as collateral (Treasuries, cash, equities with haircuts).

**Haircuts**: Collateral is discounted (e.g., equities have 15\% haircut, meaning $100 of equities = $85 of collateral value).

**Thresholds**: If exposure < threshold, no collateral required. Above threshold, collateral must be posted.

#### Initial Margin vs Variation Margin

**Initial margin**: For uncleared bilateral derivatives (post-Dodd-Frank/EMIR), initial margin must be posted upfront WHETHER YOU'RE OWED MONEY OR NOT. This is **two-way** (both parties post).

**SIMM model**: Initial margin is calculated using **SIMM (Standard Initial Margin Model)**—see Section 29.7.

**Variation margin**: Daily mark-to-market settlement. If your position gained $10K, you receive $10K cash (collateral). If it lost $10K, you pay $10K.

**Netting benefits**: Under ISDA master agreement, all trades with same counterparty are netted. This reduces collateral requirements (portfolio-level offset).

**Connection to Ch 29.2**: CVA and collateral are linked. If you have a CSA with low thresholds, CVA is low (collateral protects you). No CSA → high CVA.

### Trade Lifecycle

#### Booking

**Trade capture**: Trade is entered into systems (real-time P&L updates).

**Position updates**: Positions are updated across systems (risk, finance, operations).

**Real-time P&L**: Desk sees P&L as market moves.

#### Confirmation

**Bilateral agreement**: Trade details confirmed between parties.

**Electronic confirmation**: DTCC, MarkitSERV provide electronic confirmation platforms (reduces errors, speeds up process).

**Legal documentation**: ISDA master agreement, CSA, trade confirmations.

#### Settlement

**Equities**: **T+1** (trade date + 1 day). Moving to **T+0** (same-day settlement) for some markets.

**Options**: **Same-day** settlement (cash-settled) or T+1 (physical delivery).

**Cash vs physical**: SPX options are cash-settled (no delivery of 500 stocks). Some equity options are physically settled (deliver shares).

**Corporate actions**: Splits, dividends, spinoffs affect settlement (Ch 25 connection).

#### Reconciliation

**Break investigation**: Price/quantity mismatches between systems or counterparties.

**Aging reports**: Tracks unresolved breaks by age (1 day, 1 week, 1 month). Old breaks are red flags.

**Root cause**: Data errors, timing differences, corporate actions, system bugs.

### Central Clearing & CCPs (Central Counterparties)

**Definition**: A Central Counterparty (CCP) is an entity that sits between buyers and sellers in derivatives trades, becoming **the buyer to every seller and the seller to every buyer**.

**Why CCPs Matter**: Post-2008, regulators mandated central clearing for standard OTC derivatives to reduce systemic risk. Understanding CCP mechanics is essential for understanding post-crisis market structure.

**Career Relevance**:
- **Operations**: CCP interfaces, margin management
- **Risk management**: CCP default risk, concentration risk
- **Structuring**: Choice between bilateral vs cleared trades

#### Bilateral vs Central Clearing

**Bilateral (Pre-2008 Dominant Model)**:

Bank A ↔ Bank B (direct counterparty risk)
Bank A ↔ Bank C (direct counterparty risk)
Bank B ↔ Bank C (direct counterparty risk)

**Total exposures**: 3 bilateral relationships, each with counterparty risk

**Central Clearing (Post-2008 Mandate)**:

Bank A ↔ CCP ↔ Bank B
Bank A ↔ CCP ↔ Bank C
Bank B ↔ CCP ↔ Bank C

**Total exposures**: Everyone faces CCP, not each other

**Key Difference**: CCP becomes **single point of failure** (but heavily capitalized and regulated) instead of distributed bilateral risk.

#### Why CCPs Reduce Systemic Risk

**1. Multilateral Netting**:

**Without CCP** (gross exposures):
- Bank A owes Bank B: \$100M
- Bank B owes Bank C: \$80M
- Bank C owes Bank A: \$90M
- **Total gross exposure**: \$270M

**With CCP** (net exposures):
- Each bank's net position with CCP is calculated
- Bank A net: +\$100M - $90M = +$10M (receives from CCP)
- Bank B net: +\$80M - $100M = -$20M (pays to CCP)
- Bank C net: +\$90M - $80M = +$10M (receives from CCP)
- **Total net exposure**: \$20M (92\% reduction!)

**2. Collateralization**:

All CCP members must post initial margin AND variation margin daily. This reduces uncollateralized exposure to near zero.

**3. Default Management**:

If a member defaults, CCP has:
- Default member's initial margin (first loss)
- CCP's default fund contributions from all members (second loss)
- CCP's own capital (third loss)
- Mutualization across surviving members (last resort)

**Comparison**:
- **Bilateral**: If Bank B defaults, only Bank A and Bank C lose money
- **CCP**: If Bank B defaults, losses are absorbed by B's margin, then default fund, then mutualized across all members

#### CCP Margin Requirements

**Initial Margin (IM)**:

Calculated using **SPAN** (Standard Portfolio Analysis of Risk) or equivalent:
- Portfolio-level VaR/ES (99\% confidence, 2-5 day liquidation period)
- Stressed scenarios
- Anti-procyclical measures (margin doesn't spike too much during stress)

**Typical IM**: 15-25\% of notional for options, 2-5\% for futures

**Variation Margin (VM)**:

Daily mark-to-market settlement. If your positions gained $10K today, you receive $10K cash. If they lost $10K, you pay $10K.

**Comparison to Bilateral SIMM**:

| Feature | CCP Margin (SPAN) | Bilateral Margin (SIMM) |
|---------|-------------------|-------------------------|
| **IM Level** | 15-25\% of notional | 8-15\% of notional |
| **VM** | Daily | Daily |
| **Netting** | Multilateral | Bilateral (per counterparty) |
| **Model** | SPAN (scenario-based) | SIMM (sensitivity-based) |
| **Approval** | CCP determines | ISDA standard, negotiable |
| **Cost** | Lower (multilateral netting) | Higher (bilateral, less netting) |

**Key Insight**: Per-instrument CCP IM (SPAN) can be comparable to or higher than SIMM, but at the portfolio level CCP margin is often LOWER due to multilateral netting and broader offsets. This is why the economics example later shows lower MVA when cleared.

#### CCP Default Waterfall

If a clearing member defaults, CCP uses resources in this order:

**1. Defaulting member's initial margin** (~$500M-$5B per large member)
- First line of defense
- Sized to cover 99\% VaR of member's portfolio

**2. Defaulting member's default fund contribution** (~$100M-$1B)
- Additional buffer beyond IM
- Sized based on member's risk contribution

**3. CCP's own capital allocated to default fund** (~$500M-$2B for major CCPs)
- "Skin in the game" to ensure CCP manages risk prudently

**4. Non-defaulting members' default fund contributions** (mutualized, ~$5B-$20B total)
- Shared loss across surviving members
- Creates incentive for members to monitor CCP risk management

**5. CCP's remaining capital** (~$1B-$5B)
- Last line of defense before CCP itself fails

**6. Recovery and resolution** (if all above exhausted)
- Tear-up of contracts (forced close-out)
- Variation margin gains haircutting (VM winners don't get full payment)
- Assessment powers (demand additional contributions from members)

**Total default fund size** (major CCPs):
- **LCH (rates, SwapClear)**: ~\$50B
- **CME (futures, options)**: ~\$10B
- **ICE Clear Credit (CDS)**: ~\$5B

**Real Example: No CCP Default Event (Yet)**:

Importantly, **no major CCP has defaulted** since the 2008 crisis, despite numerous clearing member defaults:
- 2011: MF Global default (futures CCP absorbed loss via member IM + default fund)
- 2018: Nasdaq Clearing (Nordic commodities) handled member default smoothly
- 2020: COVID stress: No CCP defaults, system worked

**Key Lesson**: CCPs have successfully contained member defaults without systemic spillovers. The waterfall structure works.

---

**Visual: CCP Default Waterfall (Loss Absorption Order)**

```
MEMBER DEFAULT EVENT → CCP Activates Default Waterfall

┌──────────────────────────────────────────────────────┐
│ 1. DEFAULTING MEMBER'S INITIAL MARGIN ($500M-$5B)  │
│    ↓ First line of defense                          │
│    "Your own margin covers your own default"         │
└──────────────────────────────────────────────────────┘
                      ↓ If insufficient
┌──────────────────────────────────────────────────────┐
│ 2. DEFAULTING MEMBER'S DEFAULT FUND ($100M-$1B)    │
│    ↓ Additional buffer                               │
│    "You contributed to the mutual insurance pool"    │
└──────────────────────────────────────────────────────┘
                      ↓ If insufficient
┌──────────────────────────────────────────────────────┐
│ 3. CCP'S SKIN IN THE GAME ($500M-$2B)              │
│    ↓ CCP's own capital at risk                      │
│    "We have skin in the game to manage risk well"   │
└──────────────────────────────────────────────────────┘
                      ↓ If insufficient
┌──────────────────────────────────────────────────────┐
│ 4. NON-DEFAULTING MEMBERS' DEFAULT FUND ($5B-$20B) │
│    ↓ MUTUALIZED LOSSES across all survivors         │
│    "We all share extreme tail risk"                  │
│    ⚠️ This is where systemic concerns arise          │
└──────────────────────────────────────────────────────┘
                      ↓ If insufficient
┌──────────────────────────────────────────────────────┐
│ 5. CCP'S REMAINING CAPITAL ($1B-$5B)               │
│    ↓ Last defense before CCP failure                │
└──────────────────────────────────────────────────────┘
                      ↓ If STILL insufficient
┌──────────────────────────────────────────────────────┐
│ 6. RECOVERY & RESOLUTION (Nuclear Options)          │
│    • Tear-up contracts (forced close-out)           │
│    • Haircut VM gains (winners don't get full pay)  │
│    • Assess members (demand more contributions)     │
│    ⚠️⚠️ Market freeze likely, systemic event         │
└──────────────────────────────────────────────────────┘

Total Waterfall Size (LCH SwapClear): ~\$50B
Total Waterfall Size (CME): ~\$10B

Historical Performance: NO MAJOR CCP DEFAULTS since 2008
- MF Global (2011): ✓ Absorbed via steps 1-2
- Nasdaq Clearing (2018): ✓ Absorbed via step 1
- COVID stress (2020): ✓ No CCP reached step 3
```

---

#### Mandatory Clearing Post-Dodd-Frank/EMIR

**US (Dodd-Frank, 2010)**:
- **Mandatory clearing**: Interest rate swaps (USD, EUR, GBP, JPY), CDS indices (CDX, iTraxx)
- **Exemptions**: End-users (corporates hedging commercial risk), small institutions
- **Effective**: 2013-2016 (phased by entity type)

**EU (EMIR, 2012)**:
- **Mandatory clearing**: Same as US (interest rate swaps, CDS indices)
- **Trade reporting**: All OTC derivatives must be reported to trade repositories
- **Effective**: 2013-2016

**Coverage**: As of 2023, ~70\% of interest rate swap notional is centrally cleared (up from <20\% pre-2008).

#### Bilateral vs Cleared Trade Economics

**Example: 5-Year Interest Rate Swap, \$100M Notional** (5-year annuity factor at 3\% ≈ 4.58, so each 1\% of upfront XVA cost ≈ 22 bps of running spread).

**Bilateral (uncollateralized, stressed-funding scenario from §29.2)**:
- CVA: −\$52K (−0.05\%)
- FVA: −\$51K (−0.05\%)
- MVA: −\$1,470K (−1.47\%; SIMM initial margin × 400 bps funding spread)
- **Total XVA**: −\$1,573K (−1.57\%)
- **Annualised spread**: 1.57\% / 4.58 ≈ **+34 bps**, so all-in fair rate ≈ **3.34\%**.

**Bilateral (collateralized, CSA with daily VM)**:
- CVA: −\$5K (very low, daily collateral)
- FVA: ≈ \$0 (collateral eliminates the funding cost on the variation-margin leg)
- MVA: −\$1,470K (still need SIMM IM)
- **Total XVA**: −\$1,475K (−1.48\%)
- **Annualised spread**: 1.48\% / 4.58 ≈ **+32 bps**, so all-in fair rate ≈ **3.32\%**.

**Centrally Cleared**:
- CVA: ≈ \$0 (CCP is AAA-equivalent counterparty)
- FVA: ≈ \$0 (variation margin posted daily)
- MVA: ≈ −\$800K (−0.80\%; CCP margin lower than bilateral SIMM due to multilateral netting)
- **Total XVA**: −\$800K (−0.80\%)
- **Annualised spread**: 0.80\% / 4.58 ≈ **+17 bps**, so all-in fair rate ≈ **3.17\%**.

**Economic Comparison**:

| Model | XVA Cost (PV, % notional) | Annualised spread | Notes |
|-------|---------------------------|-------------------|-------|
| **Bilateral (no CSA)** | −1.57\% | +34 bps | Expensive (CVA, FVA, MVA all bite) |
| **Bilateral (CSA)** | −1.48\% | +32 bps | MVA dominates; CSA only helps slightly |
| **Centrally Cleared** | −0.80\% | +17 bps | **Cheapest** (no CVA/FVA, lower margin) |

**Key Insight**: Central clearing is economically cheaper (lower XVA) AND safer (systemic risk reduction). This is why regulators mandated it.

#### CCP Concentration Risk

**The Flip Side**: While CCPs reduce bilateral counterparty risk, they **concentrate risk** in the CCP itself.

**If a major CCP fails**:
- Entire markets could freeze (no one can clear trades)
- Losses mutualized across all members
- Potential systemic cascade

**Regulatory Response**:
- CCPs are designated **systemically important** (too big to fail)
- Stress testing (quarterly, must survive worst 2 member defaults)
- Recovery and resolution planning (living wills)
- Higher capital requirements than banks

**Current Concerns**:
- Only ~10 major CCPs globally (high concentration)
- LCH SwapClear clears >90\% of EUR/USD interest rate swaps (monopoly)
- CCP interconnectedness (banks are members of multiple CCPs)

**Key Insight**: CCPs are safer than pre-2008 bilateral markets, but they're not risk-free. They've created new systemic concentration points.

### OTC vs Exchange-Traded Derivatives Comparison

Understanding the trade-offs between over-the-counter (OTC) and exchange-traded derivatives:

| Feature | OTC (Bilateral/Cleared) | Exchange-Traded | Key Difference |
|---------|------------------------|-----------------|----------------|
| **Customization** | Fully customizable (strike, size, expiry) | Standardized contracts only | OTC: Bespoke, Exchange: Liquid |
| **Counterparty Risk** | Bilateral: High (CVA), Cleared: Low (CCP) | CCP (very low) | Bilateral OTC riskiest |
| **Margin** | Bilateral: SIMM (8-15\%), Cleared: SPAN (15-25\%) | SPAN (15-25\%) | Bilateral cheaper margin, but has CVA/FVA |
| **Pricing** | Dealer quotes (bid-ask spread) | Order book (transparent) | OTC: Opaque, Exchange: Transparent |
| **Liquidity** | Varies (some very liquid, some illiquid) | High for standard products | Exchange more liquid for vanilla |
| **Settlement** | T+1 or bilateral agreement | T+0 or T+1 (standardized) | Exchange faster settlement |
| **Regulation** | Dodd-Frank/EMIR (mandatory clearing for some) | Highly regulated (CFTC, SEC) | Both heavily regulated post-2008 |
| **Capital** | FRTB + SA-CCR + SIMM/MVA (expensive) | FRTB (market risk only, lower) | OTC more capital-intensive |
| **Credit Risk** | Bilateral: CVA/DVA/FVA, Cleared: Minimal | Minimal (CCP) | Bilateral has XVA costs |
| **Flexibility** | High (any payoff structure) | Low (standard calls/puts/futures) | OTC for exotic structures |
| **Cost** | Bilateral: XVA (1-2\%), Cleared: Cheaper | Low (tight bid-ask, ~0.1\%) | Exchange cheapest |
| **Reporting** | Trade repositories (mandatory) | Automatic (exchange reports) | Both have reporting requirements |

**When to Use OTC**:
- **Exotic payoffs**: Barrier options, Asian options, autocallables (not available on exchanges)
- **Custom size/expiry**: Non-standard notional, expiry dates
- **Bespoke hedging**: Tailored to specific risk exposure

**When to Use Exchange**:
- **Vanilla products**: Standard calls/puts, futures (most liquid)
- **Price discovery**: Transparent order book, tighter bid-ask spreads
- **Regulatory capital**: Lower capital requirements (no CVA/FVA)
- **Operational simplicity**: Standardized settlement, no bilateral negotiations

**Hybrid: OTC Cleared**:
- **Mandatory for**: Interest rate swaps (USD, EUR, GBP, JPY), CDS indices
- **Benefits**: Standardized products, but CCP mitigates counterparty risk
- **Cost**: Lower than bilateral (no CVA), higher than exchange (CCP margin)

**Example: SPX Option Comparison**:

| Feature | OTC (Bilateral) | OTC (Cleared) | Exchange (CBOE) |
|---------|----------------|---------------|-----------------|
| **Strike flexibility** | Any strike | Standard strikes | Standard strikes |
| **Size** | Any notional | Standard notional | 100 shares/contract |
| **Counterparty risk** | High (need CVA) | Low (CCP) | Very low (OCC clearing) |
| **Bid-ask spread** | 1-2 vol points | 0.5-1 vol points | 0.5 vol points |
| **Margin** | SIMM (12\%) | SPAN (20\%) | SPAN (20\%) |
| **XVA cost** | 1-2\% (CVA+FVA+MVA) | 0.8\% (MVA only) | ~0\% (no bilateral XVA) |
| **All-in cost** | Highest (2-3\%) | Medium (1-1.5\%) | Lowest (0.5-1\%) |

**Key Insight**: Exchange-traded derivatives are cheaper and more transparent, but OTC derivatives offer flexibility for exotic payoffs and custom hedging. Post-2008, the gap has narrowed (mandatory clearing, SIMM), but OTC still dominates for structured products.

### Real Examples

**SPX options bid-ask spreads**:
- ATM (3900 strike): Bid 20.5\% vol, Ask 21\% vol → Spread = 0.5 vol points = \$50/contract
- 25-delta put (3500 strike): Bid 24\% vol, Ask 26\% vol → Spread = 2 vol points = \$200/contract
- Deep OTM (3000 strike): Bid 30\% vol, Ask 35\% vol → Spread = 5 vol points = \$500/contract

**Prime brokerage margin**:
- SPX options portfolio: \$2M notional
- SPAN initial margin: 15\% = \$300K
- If portfolio loses $60K, account value = $240K
- If maintenance margin = $250K, **margin call** (must deposit $10K or reduce positions)

**Hard-to-borrow TSLA**:
- Short position: \$1M notional
- Borrow fee: 7\% annualized
- Annual cost: \$70K
- Monthly cost: \$5.8K (real drag on short-selling strategies)

### Visual Aids {#section-29-6-visual-aids}

**Diagram 1: Order Book Snapshot (SPX Options)**

```
                ASK SIDE (Offers to SELL)
        ┌───────────────────────────────┐
        │ 21.0\% vol  │  75 contracts    │  \$146.00
        │ 20.8\% vol  │ 100 contracts    │  \$145.75
        │ 20.5\% vol  │ 150 contracts    │  \$145.50  ← Best Ask
        ├────────────────────────────────┤
                  SPREAD = \$0.50
        ├────────────────────────────────┤
        │ 20.0\% vol  │ 120 contracts    │  \$145.00  ← Best Bid
        │ 19.8\% vol  │  80 contracts    │  \$144.75
        │ 19.5\% vol  │  60 contracts    │  \$144.50
        └───────────────────────────────┘
                BID SIDE (Offers to BUY)

Market Maker Quote: Bid $145.00 / Ask $145.50
- If you buy: Pay \$145.50 (lift the offer)
- If you sell: Receive \$145.00 (hit the bid)
- Market maker earns \$0.50 spread per contract
```

---

**Diagram 2: Bid-Ask Spread by Moneyness**

```
Bid-Ask Spread (vol points)
  5.0 |                         •   ← Deep OTM (5 vol points)
      |                       •
  4.0 |                     •
      |                   •
  3.0 |                 •
      |               •
  2.0 |            •              ← 25Δ OTM (2 vol points)
      |         •
  1.0 |      •                   ← 10Δ OTM (1 vol point)
      |    •
  0.5 |  •                       ← ATM (0.5 vol points, tightest)
      └───────────────────────────────────> Delta (Moneyness)
      5Δ  10Δ  25Δ  50Δ (ATM)

Why wider at wings?
- Lower liquidity (fewer traders)
- Higher inventory risk (harder to hedge)
- Adverse selection (informed traders target specific strikes)
```

---

**Diagram 3: Margin Call Waterfall**

```
Account Value
  \$350K ├─────────────────┐
        │   Comfortable   │
  \$300K ├─────────────────┤ ← Initial Margin (requirement)
        │    Working      │
        │    Capital      │
  \$250K ├─────────────────┤ ← Maintenance Margin (trigger)
        │                 │
        │  ⚠️  MARGIN     │
  \$240K │     CALL!       │ ← Current value (below maintenance)
        │                 │
        │ Must deposit    │
  $200K │ $10K or close   │
        │ positions       │
        └─────────────────┘
              ↓
        LIQUIDATION if not met

Time Pressure:
- Margin call issued: 1-2 hours to respond
- If not met: Broker force-liquidates positions
- Liquidation often at unfavorable prices (fire sale)
```

---

**Diagram 4: Trade Lifecycle Flowchart**

```
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│ BOOKING  │ -> │ CONFIRM  │ -> │SETTLEMENT│ -> │RECONCILE │
│  (T+0)   │    │  (T+0)   │    │  (T+1)   │    │(ongoing) │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
     ↓               ↓               ↓               ↓
  Trade         Bilateral       Cash/Asset      Break
  captured      agreement       exchange        investigation
  in system     (electronic)    (clearing)      (mismatch
                                                 resolution)

Real-Time Example (SPX Option Trade):
- 10:30 AM: Trade executed, booked immediately (T+0)
- 10:31 AM: Electronic confirmation (DTCC MarkitSERV)
- End of day: Settlement (cash-settled, no physical delivery)
- Next day: Reconciliation (check P&L, positions match)
```

---

**Diagram 5: Collateral Flow (Bilateral OTC Derivative)**

```
INITIAL MARGIN (Upfront, Two-Way):
   Party A                        Party B
     │                              │
     │ \$8M (SIMM calculation) ──────>│
     │<────── \$8M (SIMM calculation)│
     │                              │
     Both parties post IM
     (segregated, not rehypothecated)


VARIATION MARGIN (Daily MTM, One-Way Net):
   Party A                        Party B
     │                              │
   Day 1: Trade gains \$100K
     │<────── \$100K cash ───────────│
     │                              │
   Day 2: Trade loses \$50K
     │────────> \$50K cash ──────────>│
     │                              │

Netting Benefit:
- Without netting: Post VM on each trade separately
- With netting (ISDA Master): Net all trades with same counterparty
- Example: 10 trades, 5 gain $1M, 5 lose $900K
  - Gross: Post \$5M (all gains/losses separately)
  - Net: Post \$100K (net exposure only)
  - Netting saves \$4.9M in collateral requirements!
```

### Where to Learn More {#section-29-6-where-to-learn-more}

**This section is awareness-only. For deeper study:**
- **Harris (2003)**: Trading and Exchanges – Market Microstructure for Practitioners – Comprehensive coverage of order book mechanics, market making, microstructure.
- **Hasbrouck (2007)**: Empirical Market Microstructure – Econometric methods, toxicity detection, VPIN.
- **Foucault, Pagano & Röell (2013)**: Market Liquidity – Theory, Evidence, and Policy – Theoretical foundations.

**Interview tip**: If asked "Why are bid-ask spreads wider for OTM options?", answer: "Lower liquidity (fewer market makers), higher inventory risk (harder to hedge), and higher adverse selection risk (informed traders may target OTM strikes). ATM options are most liquid, so spreads are tight (0.5-1 vol points)."

---

## 29.7: Regulatory Capital & Desk Economics (2-3 pages) {#section-29-7-regulatory-capital-desk-economics-2-3-pages}

### Why This Matters {#section-29-7-why-this-matters}

Regulatory capital directly impacts desk profitability and product pricing. Post-2008, Basel III and FRTB have transformed how desks allocate capital and price trades. Understanding these constraints is essential for career readiness.

**Career Relevance**:
- **Capital desk/Finance**: RAROC calculation, capital allocation, FRTB implementation
- **Risk management**: Regulatory capital, stress testing, capital limits
- **Trading desks**: Capital constraints affect product pricing, trade profitability
- **Quant**: Understanding why some trades are unprofitable despite positive revenue

### Basel III Market Risk Framework

#### Risk-Weighted Assets (RWA)

**Definition**: Measure of risk exposure, calculated from VaR/ES (Expected Shortfall).

**Formula**: RWA = Risk_Measure × Multiplier

**Capital requirement**: Banks must hold **8\% Tier 1 capital** against RWA.

**Economic intuition**: For every $100 of RWA, bank must hold $8 of equity capital. Capital is expensive (cost of equity ~10-15\%), so high RWA → high capital cost → affects product pricing.

**Why capital matters**: 
- Capital is expensive (equity investors require ~10-15\% return)
- Limits position sizes (can't take infinite risk)
- Affects trade profitability (capital cost must be covered by revenue)

### FRTB (Fundamental Review of Trading Book)

**Status**: Replacing Basel 2.5, effective 2025+ (phased rollout).

#### Expected Shortfall (ES) vs VaR

**Basel 2.5**: Used 99\% VaR (Value at Risk).

**FRTB**: Uses **97.5\% ES (Expected Shortfall)** instead.

**Why ES?**: ES captures tail risk better. VaR asks "What's the 99\% worst case?" ES asks "What's the average loss in the worst 1\% of cases?" ES is more sensitive to tail events.

**Multiplier**: Typically 3× (stressed ES). This is a regulatory multiplier applied to internal risk measure.

#### Standardized Approach (SA) vs Internal Models Approach (IMA)

**SA (Standardized Approach)**: Rules-based, no model approval needed.
- Delta/vega/curvature sensitivities
- Add-on factors by risk class (equity, FX, rates, credit)
- Simpler but often produces higher capital

**IMA (Internal Models Approach)**: Bank's own models, requires regulatory approval.
- Must pass **P&L attribution test**: Must explain daily P&L with risk factors
- Desk-level approval (each desk must qualify)
- More capital-efficient if model is approved, but approval is difficult

**P&L Attribution Test (Detailed)**

The P&L attribution test checks whether the bank's risk model can **explain actual P&L** using the model's risk factors. This ensures the model captures all material risks.

**Test mechanics**:
1. Calculate **Hypothetical P&L (HPL)**: P&L from revaluing positions using end-of-day prices (no intraday trading)
2. Calculate **Risk-Theoretical P&L (RTPL)**: P&L predicted by risk model using sensitivities (Greeks × market moves)
3. Calculate **Unexplained P&L**: |HPL - RTPL|
4. **Pass criterion**: Unexplained P&L < threshold (typically 10\% of |HPL|)

**Formula**:
```
RTPL = Σᵢ (Sensitivity_i × ΔRisk_Factor_i)

For options desk:
RTPL = Delta × ΔS + Gamma × (ΔS)² / 2 + Vega × Δσ + Theta × Δt + Rho × Δr

Unexplained P&L = |HPL - RTPL|
```

**Worked Example: Equity Options Desk**

**Position-level dollar Greeks** (P&L per unit move in the risk factor):
- **\$Delta**: +\$5,000 per +1 SPX index point
- **\$Gamma**: +\$15 per (1 SPX index point)² (curvature in spot)
- **\$Vega**: +\$8,000 per +1 volatility point (per percentage-point of σ)
- **\$Theta**: −\$200 per calendar day

**Today's market moves**:
- SPX: 4000 → 4040 (ΔS = +40 index points, +1\%)
- Implied vol: 20.0\% → 19.5\% (Δσ = −0.5 vol points)
- Time: Δt = +1 day

**Risk-Theoretical P&L (RTPL)** — first- and second-order Greek expansion:
```
Delta:  $5,000  × (+40)        = +$200,000
Gamma:  ½ × $15 × (40)²        = +$12,000
Vega:   $8,000  × (−0.5)       = −$4,000
Theta:  −$200   × 1            = −$200

RTPL = +$200,000 + $12,000 − $4,000 − $200 ≈ +$207,800
```

**Hypothetical P&L (HPL)** — full revaluation of the book at end-of-day prices:
```
HPL = +$215,000
```

**Unexplained P&L**:
```
|HPL − RTPL| = |$215,000 − $207,800| = $7,200
Ratio        = $7,200 / |$215,000| ≈ 3.4%
```

This **passes** the P&L attribution test (threshold is typically 10\% of \|HPL\|): the desk's first/second-order Greeks reproduce the book's actual P&L within tolerance.

**Failing case (illustrative)**: if implied vol had moved by 2 vol points and the book carried material vol-of-vol exposure (volga), the linear vega alone would under-explain HPL by 15–30\%, breaching the 10\% threshold. Typical culprits when RTPL drifts from HPL:

1. **Missing risk factors**: smile/skew dynamics (vanna), vol-of-vol (volga), cross-gamma.
2. **Stale Greeks**: sensitivities computed on yesterday's surface miss today's reshape.
3. **Discretization error**: a single end-of-day Greek expansion cannot capture intraday path effects in convex positions.
4. **Linearization in σ**: vega alone misses Δσ²-order terms (volga), which matter when vol moves more than ~0.5 pts.

**Consequence of failing P&L attribution**: the desk loses IMA approval for that book and falls back to the Standardized Approach (SA), which typically produces 2–4× higher capital.

**Choice in practice**: most banks use SA for some books, IMA for others. Vanilla-options desks may default to SA (capital is moderate, no test risk); exotics desks fight to keep IMA because SA capital on exotics is punitive — but the P&L attribution test must continue to pass quarter after quarter, which forces the desk to keep its risk model in step with the actual surface dynamics.

#### Non-Modellable Risk Factors (NMRF)

**Definition**: Risk factors without sufficient market data (e.g., exotic options with no liquid quotes).

**Capital penalty**: NMRF get stressed scenario capital add-on (can be 2-4× normal capital).

**Incentive**: Encourages banks to trade liquid products, reduces model risk.

#### Capital Impact

**FRTB can increase capital requirements 2-4× vs Basel 2.5** for complex products (exotics, illiquid instruments).

**Why**: ES is more conservative than VaR, multipliers are higher, NMRF penalties.

**Impact on desks**: Some trades become unprofitable (see RAROC example below).

### SA-CCR (Standardized Approach for Counterparty Credit Risk)

**Status**: Replacing Current Exposure Method (CEM), effective 2022+.

**Purpose**: Calculate **Exposure at Default (EAD)** for derivatives (potential future exposure).

**Formula**: EAD = Replacement_Cost + Add_On

**Replacement cost**: Current mark-to-market (if positive, we're owed money).

**Add-on factors**: By asset class, maturity-dependent:
- **Equity**: 32\% add-on
- **FX**: 4\% add-on
- **Rates**: 0.5-3\% add-on (depends on maturity)
- **Credit**: 6\% add-on

**Netting benefits**: Portfolio-level offset for master agreements (ISDA) reduces EAD.

**Connection to Ch 29.2**: SA-CCR drives CVA capital requirements. Higher EAD → higher CVA capital → higher KVA.

### SIMM (Standard Initial Margin Model)

**Purpose**: Calculate initial margin for **uncleared bilateral derivatives** (post-Dodd-Frank/EMIR). After the 2008 crisis, regulators required initial margin to be posted for OTC derivatives that aren't centrally cleared.

**Approach**: Sensitivity-based (delta, vega, curvature risk), aggregated with correlation matrices.

**Margin period of risk**: 10 days (assumption for liquidation time under stress).

**ISDA SIMM**: Industry-standard model, recalibrated annually based on historical stress periods.

**SIMM Calculation (Detailed Example)**

SIMM calculates margin based on **risk sensitivities** rather than scenarios. The formula aggregates delta, vega, and curvature risks:

```
SIMM = √(IM_delta² + IM_vega² + IM_curvature² + IM_baseCorr² + ...)
```

where each component uses risk-class specific correlations and risk weights.

**Worked Example: SPX Options Portfolio (sized for desk-level SIMM)**

We size the portfolio so the resulting SIMM lands in the typical 8–15\% range for a \$100M notional equity-derivatives book:

| Aggregate sensitivity | Value | Interpretation |
|---|---|---|
| Delta-equivalent notional | \$40M | net dollar delta across the book |
| Vega (per 1 vol pt) | \$5M | dominant driver for option books |
| Curvature (stress-shock change in value) | \$10M | gamma + vega convexity at the SIMM shocks |
| IR-delta (cross-risk) | \$0.5M | small for an equity book |

**Step 1: Apply SIMM Risk Weights**

SIMM scales each sensitivity by an asset-class risk weight that already encodes the 10-day stress horizon. (For some sensitivities — vega in particular — SIMM v2.x scales additionally by the level of vol so that the vega charge has the right units; ISDA's published methodology has the precise formulas.) Using representative risk weights for SPX-style equity:

```
IM_delta     = (delta-equiv notional) × RW_delta      = $40M × 28%        ≈ $11.2M
IM_vega      = (vega per 1 vol pt) × σ × RW_vega      = $5M × 0.20 × 55%  ≈ $0.55M
IM_curvature = (curvature shock value) × RW_curvature = $10M × 10%        ≈ $1.0M
IM_IR        = (IR-delta cross-risk)                                       ≈ $0.5M
```

**Step 2: Aggregate Across Risk Classes**

SIMM combines components with conservative **asset-class correlations** (typically 0.0–0.5 between delta, vega, curvature for equity):

```
SIMM ≈ √(IM_delta² + IM_vega² + IM_curv² + 2·ρ·IM_delta·IM_vega + …)
     ≈ √(11.2² + 0.55² + 1.0² + 2·0.27·11.2·0.55)   (in $M)
     ≈ √(125.4 + 0.3 + 1.0 + 3.3)
     ≈ √130 ≈ $11.4M
```

**Result**: SIMM ≈ \$11–13M, i.e. **11–13\% of the \$100M notional**, with delta the dominant contributor for this delta-heavy book. For a vega-heavy or curvature-heavy book (e.g. short-dated OTM strangles) the same aggregator produces a similar magnitude with the dominant component shifting.

**Key Drivers**:
1. **Delta** dominates for delta-heavy books; **vega** dominates for vega-heavy books.
2. **Curvature** matters for highly-convex positions (short OTM options).
3. **Correlation benefits** are limited — SIMM uses conservative cross-risk-class correlations.

**Comparison to SPAN** (Section 29.6):
- SPAN (futures/options exchange margin): ~15-20\% of notional
- SIMM (uncleared OTC derivatives): ~8-15\% of notional
- SIMM is comparable to SPAN, sometimes slightly lower due to portfolio netting

**Annual Recalibration**:

ISDA recalibrates SIMM risk weights annually based on:
- Historical volatility (last 3 years)
- Stress periods (2008, 2020)
- Cross-asset correlations

**2020 recalibration** (post-COVID):
- Equity risk weights increased (28\% → 32\%)
- Vega risk weights increased (55\% → 60\%)
- Result: SIMM margin increased 15-20\% for equity portfolios

**Connection to Ch 29.6**: SIMM determines initial margin for collateral management. Both counterparties post SIMM-calculated initial margin to each other (two-way posting), segregated at a third-party custodian.

### Stress Testing (CCAR/DFAST)

**Why Stress Testing Matters**: Beyond risk-based capital (FRTB, SA-CCR), regulators mandate **stress testing** to ensure banks can survive severe economic downturns. Stress test results constrain capital distributions (dividends, buybacks) and affect strategic planning.

**Career Relevance**:
- **Risk management**: Stress scenario design, loss forecasting
- **Capital planning**: How stress test results affect desk budgets
- **Strategic**: Which businesses pass/fail stress tests (affects resource allocation)

#### US Stress Testing Framework

**CCAR (Comprehensive Capital Analysis and Review)**:
- **Who**: Large US banks (\$100B+ assets)
- **Frequency**: Annual
- **Purpose**: Assess capital adequacy under stress
- **Outcome**: Determines maximum dividends/buybacks allowed

**DFAST (Dodd-Frank Act Stress Test)**:
- **Who**: Banks \$100B+ assets (overlaps with CCAR)
- **Frequency**: Annual
- **Purpose**: Quantitative stress test (loss estimation)
- **Outcome**: Public disclosure of stressed losses

**CCAR = DFAST + qualitative assessment** (governance, risk management processes)

#### Stress Scenarios

**Supervisory Scenarios** (Fed-designed, all banks use same scenarios):

**1. Baseline Scenario**: Current economic trajectory
- GDP growth: +2\%
- Unemployment: 4\%
- SPX: +8\% per year
- **Purpose**: Sanity check, not binding

**2. Adverse Scenario**: Mild recession
- GDP growth: -1\%
- Unemployment: 6\%
- SPX: -20\%
- **Purpose**: Moderate stress

**3. Severely Adverse Scenario**: Severe recession (2008-style)
- GDP growth: -4\%
- Unemployment: 10\%
- SPX: -50\%
- BBB credit spreads: +550 bps
- Real estate prices: -30\%
- VIX: Spikes to 60+
- **Purpose**: Binding constraint, determines capital distribution limits

**Example 2023 Severely Adverse Scenario**:
- GDP falls 3.5\% (cumulative)
- Unemployment rises from 3.5\% → 10\% (peak)
- SPX falls from 4,000 → 2,000 (-50\%)
- Commercial real estate prices: -40\%
- **Global recession** + financial market stress

#### PPNR (Pre-Provision Net Revenue) vs Trading Losses

**PPNR**: Net interest income + fees - operating expenses (before credit losses)
- **Resilient in stress**: Banks still earn interest spreads, fees
- **Example**: Typical PPNR in severely adverse = 60-80\% of baseline

**Trading Losses**: Mark-to-market losses on trading book
- **Volatile in stress**: Options desks, credit trading can have massive losses
- **Example**: 2008-equivalent scenario → Trading book losses = 20-30\% of pre-stress value

**Credit Losses**: Loan defaults, credit mark-to-market
- **Dominate stress losses**: Typically 2-3× trading losses
- **Example**: Commercial real estate loans, corporate loans default at 8-15\% in severely adverse

#### Stressed Capital Buffer (SCB)

**Definition**: Additional capital buffer calculated from CCAR stress test results.

**Formula**:
```
SCB = max(
    Stressed Losses - 2 years of PPNR + Dividends,
    2.5\% of RWA (floor)
)
```

**Interpretation**: SCB is the **capital needed** to survive the severely adverse scenario while maintaining minimum capital ratios.

**Total Capital Requirement**:
```
Total Requirement = CET1 Minimum (4.5\%) + Capital Conservation Buffer (2.5\%) + GSIB (0-2.5\%) + SCB (2-4\%)

Typical large bank: 4.5\% + 2.5\% + 1.5\% + 3\% = 11.5\% CET1 ratio required
```

**Real Example: Bank Stress Test Results (2023)**

**Hypothetical Bank**:
- Pre-stress CET1: \$150B (12\% of RWA)
- RWA: \$1,250B

**Severely Adverse Scenario Losses** (2-year cumulative):
- Credit losses: -\$80B
- Trading losses: -\$25B
- Operational risk losses: -\$10B
- **Total losses**: -\$115B

**PPNR** (2-year cumulative):
- Net interest income: +\$50B
- Fees: +\$20B
- Operating expenses: -\$40B
- **Total PPNR**: +\$30B

**Net Impact on Capital**:
```
Starting CET1: \$150B
- Losses: -\$115B
+ PPNR: +\$30B
- Dividends (assumed): -\$10B
= Ending CET1: \$55B

Ending CET1 ratio = $55B / $1,250B = 4.4\%
```

**Did the bank pass?**
- Minimum CET1 in stress: 4.5\%
- Bank's stressed ratio: 4.4\%
- **FAIL** (below minimum)

**Consequence**:
- Must reduce dividends/buybacks
- May need to raise capital (\$1.25B shortfall)
- Desk budgets may be cut (reduce RWA)

**Trading Desk Impact**:

If a desk's portfolio loses \$10B in the stress scenario:
- Desk may face **RWA limits** (can't grow positions)
- Desk may face **capital charges** (cost of capital for stress losses)
- Some products may be **discontinued** (too capital-intensive under stress)

**Example**: Structured credit desk loses \$5B in severely adverse scenario:
- Desk RAROC calculation now includes **stress loss penalty**
- Some structured products become unprofitable (capital cost too high)
- Desk shifts to less capital-intensive products

#### Bank vs Trading Book in Stress

**Banking Book** (loans, held-to-maturity investments):
- **Stress losses**: Credit defaults (loan loss provisions)
- **Largest losses**: Commercial real estate, corporate loans, credit cards
- **Typical stress loss rate**: 5-10\% of loan portfolio

**Trading Book** (mark-to-market positions):
- **Stress losses**: Market moves (delta, vega, spread risk)
- **Largest losses**: Credit trading, structured products, emerging markets
- **Typical stress loss rate**: 20-30\% of position value

**Key Difference**: Banking book losses are **realized slowly** (defaults over 2 years). Trading book losses are **immediate** (mark-to-market on day 1 of stress).

#### Stress Testing's Impact on Desk Strategy

**Pre-2008**: Desks optimized for **return** (RAROC, P&L)

**Post-CCAR**: Desks also optimize for **stress resilience**:
1. **Diversification**: Avoid concentration in stress-sensitive sectors (e.g., real estate)
2. **Hedging**: Add tail-risk hedges that pay off in stress scenarios (e.g., OTM puts)
3. **Product mix**: Shift away from products with large stress losses (e.g., short volatility strategies)
4. **Capital efficiency**: Prefer products with lower stress losses per unit of RWA

**Real Example**: Equity derivatives desk strategy shift (post-CCAR):
- **Before**: Sell SPX index options (collect premium, earn carry)
- **Stress scenario**: Desk loses \$2B when SPX falls 50\% (short gamma, short vega)
- **After**: Reduce short option positions, add long OTM put hedges (costs premium but reduces stress loss to \$500M)
- **Trade-off**: Lower P&L in normal times, but passes stress test

### Leverage Ratio

**Definition**: Non-risk-weighted capital requirement. Ensures banks have minimum equity relative to **total assets** (not risk-weighted).

**Formula**:
```
Leverage Ratio = Tier 1 Capital / Total Leverage Exposure

where Total Leverage Exposure = 
    On-balance-sheet assets 
    + Derivatives exposure (add-on)
    + Off-balance-sheet commitments (e.g., unfunded loan commitments)
```

**Minimum Requirement**: 3\% (US), 3\% (Basel III standard)
**GSIB Surcharge**: +2\% for systemically important banks (SIBs) → 5\% total

**Why Leverage Ratio Matters**: It's a **backstop** to risk-weighted capital. It prevents banks from gaming RWA models (e.g., claiming everything is low-risk to minimize capital).

#### Leverage Ratio vs Risk-Based Capital

**Risk-Based Capital (RWA, FRTB)**:
- Gives credit for diversification, hedging, low-risk assets
- Can be optimized (banks can reduce RWA through better hedging)
- **Complex**: Hundreds of pages of regulation

**Leverage Ratio**:
- No credit for hedging (gross exposure matters)
- Cannot be optimized (total assets are what they are)
- **Simple**: One-line formula

**When Leverage Ratio Binds**:
- **Low-risk businesses**: Treasury trading, repo, low-margin businesses with large balance sheets
- **Not capital-intensive by RWA**: But large notional positions
- **Example**: Repo desk has $500B repo positions (low credit risk, 2% RWA), but counts full $500B for leverage ratio

**Example: Which Constraint Binds?**

**Bank Capital**:
- Tier 1 capital: \$50B
- RWA: \$500B
- Total leverage exposure: \$1,200B

**Risk-based capital ratio**: $50B / $500B = 10\% (well above 8.5\% minimum, OK)
**Leverage ratio**: $50B / $1,200B = 4.17\% (above 3\% minimum for most banks, but close to 5\% GSIB minimum)

**If leverage ratio is close to binding (4.17\% near 5\%)**:
- Bank must **reduce balance sheet** (shrink total assets) OR raise more capital
- Cannot reduce RWA alone (doesn't help leverage ratio)

**Desk Impact**:
- **High-leverage desks** (repo, prime brokerage, low-margin derivatives): Face balance sheet limits
- **Capital-intensive desks** (structured products, exotic options): Less affected (RWA constraint binds first)

#### Real Example: Leverage Ratio Constraint (US Banks, 2018-2020)

**Background**: US banks had high leverage ratios (due to Fed balance sheet, QE creating reserves). When repo markets spiked (September 2019), banks couldn't intermediate as much due to leverage ratio constraints.

**September 2019 Repo Spike**:
- Overnight repo rate: Spiked from 2\% → 10\% (intraday)
- **Cause**: Banks hit leverage ratio limits, couldn't absorb excess repo demand
- **Fed response**: Injected reserves to relieve pressure

**Key Lesson**: Leverage ratio is a **real constraint**, not theoretical. It affects market functioning (repo markets, Treasury trading).

#### Stress Testing vs Leverage Ratio vs FRTB: Which Binds?

**Typical hierarchy** (which constraint is closest to binding):

**Large, diversified bank**:
1. **CCAR stress test** (most binding, especially if trading book has large stress losses)
2. **FRTB market risk capital** (second, for trading-heavy banks)
3. **Leverage ratio** (third, unless balance sheet is huge)

**Treasury/repo-focused bank**:
1. **Leverage ratio** (most binding, large balance sheet, low RWA)
2. **CCAR stress test** (second)
3. **FRTB** (least binding, low market risk)

**Exotic derivatives desk**:
1. **FRTB** (most binding, high market risk capital)
2. **CCAR stress test** (second, if products have large stress losses)
3. **Leverage ratio** (least binding, derivatives have small leverage exposure)

**Key Insight**: Different businesses face different binding constraints. Capital management requires understanding which constraint binds for each desk.

### Basel Regulatory Frameworks Comparison Table

Understanding the evolution of regulatory capital requirements:

| Framework | Risk Measure | Multiplier | Scope | Typical Capital | Status | Key Feature |
|-----------|--------------|------------|-------|-----------------|--------|-------------|
| **Basel II** | 99\% VaR, 10-day | 3-4× | Market risk | Low (exploited by banks) | Superseded | Weak, gamed by banks |
| **Basel 2.5** | 99\% VaR, 10-day + IRC | 3-4× | Market risk + default | Medium (2-3× Basel II) | Superseded 2023 | Added stressed VaR, IRC |
| **Basel III (FRTB)** | 97.5\% ES, 10-day | 3-5× | Market risk | High (2-4× Basel 2.5) | Effective 2025+ | Expected shortfall, NMRF |
| **SA-CCR** | Add-on factors by asset class | N/A | Counterparty risk (EAD) | Asset-dependent | Effective 2022+ | Replaces CEM, higher capital |
| **SIMM** | Sensitivity-based, 10-day | N/A | Bilateral OTC margin | 8-15\% of notional | Effective 2020+ | Initial margin for uncleared |
| **Leverage Ratio** | Total assets (no risk weights) | N/A | Balance sheet | 3-5\% of assets | Effective 2018+ | Backstop, can't be gamed |
| **CCAR/DFAST** | Stressed losses (2-year) | N/A | Firm-wide | Scenario-dependent | Annual (US only) | Stress testing, limits dividends |

**Key Evolution**:
1. **Basel II → Basel 2.5** (post-2008): Added stressed VaR, incremental risk charge (IRC) for credit migration
2. **Basel 2.5 → Basel III/FRTB** (2016-2025): VaR → ES (captures tail risk better), added NMRF penalties
3. **Bilateral → Central Clearing** (2013-2016): Dodd-Frank/EMIR mandated clearing for standard OTC derivatives
4. **Unilateral margin → Bilateral SIMM** (2020+): Both parties post initial margin for uncleared derivatives

**Capital Impact** (example: \$100M notional equity derivatives portfolio):
- Basel II: ~\$1M capital (1\%, easy)
- Basel 2.5: ~\$2M capital (2\%, moderate)
- Basel III/FRTB: ~\$4M capital (4\%, punitive)
- SIMM (bilateral OTC): ~\$12M **posted margin** (12\% of notional; this is segregated collateral, not held capital — its cost shows up as MVA, not RWA)
- Centrally cleared (CCP SPAN): ~\$15–20M posted margin per single trade, but with **multilateral netting** the per-trade economic cost is lower than bilateral SIMM, which is why §29.6 computes the cleared all-in cost as the cheapest of the three.

**Key insight on margin vs capital**: SIMM and SPAN are *posted margin* (collateral, not capital). They affect funding cost (MVA), not RWA. The four Basel/FRTB rows above are *held capital* — equity that sits idle backing the position. Both bite, but they bite through different P&L lines.

**Key Insight**: Capital requirements have increased 4-5× from Basel II → Basel III/FRTB. This fundamentally changed desk economics, making many exotic products unprofitable.

### Desk Economics and RAROC

#### RAROC Formula

**RAROC = Return / Capital**

- **Return**: Revenue - Costs (trading revenue minus operational costs)
- **Capital**: Regulatory capital (from FRTB/SA-CCR)

**Hurdle rate**: Typically **10-15\%** (cost of equity). If RAROC < hurdle, trade is unprofitable.

#### Capital Allocation

**Component VaR** (Ch 28): Capital allocated to desks based on risk contribution.

**Marginal VaR**: Additional capital for new trade.

**Desk allocations**: Each desk gets capital budget. Trades compete for capital.

#### Trade Profitability

**Formula**: P&L = Revenue - Costs - Capital_Cost

**Capital cost**: Capital × Cost_of_Equity (12\% typical)

**Why some trades are unprofitable**: High capital consumption (exotics, illiquid products) vs low revenue.

**Real example - Unprofitable exotic**:
- Revenue: \$100K
- Capital: \$5M (FRTB capital for exotic option)
- Capital cost: $5M × 12% = $600K
- **Net P&L: \$100K - $600K = -$500K** (loss!)

**Solution**: Kill the trade, or charge higher premium to cover capital cost.

### Connection to XVA Pricing

**CVA** (Ch 29.2): Cost of counterparty credit risk.

**FVA**: Cost of funding uncollateralized positions.

**KVA**: Cost of regulatory capital → Driven by FRTB/SA-CCR.

**All XVA components are priced into client trades**. If capital is high, KVA is high, so premium must be higher.

### Real Examples

**FRTB capital calculation**:
- Options portfolio VaR: \$10M (99\% VaR, 10-day)
- FRTB stressed ES: \$15M (97.5\% ES, stressed period)
- Multiplier: 3×
- RWA: $15M × 3 = $45M
- Capital requirement: $45M × 8% = $3.6M

**Simplified example** (from outline):
- VaR: \$10M
- Multiplier: 3×
- RWA: \$30M
- Capital: \$2.4M (8\%)
- Annual return: \$1M
- **RAROC = $1M / $2.4M = 42\%** (exceeds 15\% hurdle) ✓ **Profitable**

**Unprofitable exotic**:
- Revenue: \$100K
- Capital: \$5M (high FRTB capital for exotic)
- Capital cost: $5M × 12% = $600K
- **RAROC = $100K / $5M = 2\%** (below 15\% hurdle) ✗ **Unprofitable**

**Solution**: Charge higher premium (\$700K+) or don't do the trade.

### Visual Aids {#section-29-7-visual-aids}

**Diagram 1: FRTB RWA Calculation Flow**

```
Step 1: Risk Measurement (Daily VaR/ES)
┌──────────────────────────────────────┐
│ Calculate Expected Shortfall (ES)    │
│ ES = 97.5\% (average of worst 2.5\%)  │
│ Example: ES = \$15M                   │
└──────────────┬───────────────────────┘
               ↓
Step 2: Stressed ES (Historical Stress Period)
┌──────────────────────────────────────┐
│ Recalculate ES using 2008 crisis    │
│ parameters (stressed vol, corr)     │
│ Example: Stressed ES = \$18M         │
└──────────────┬───────────────────────┘
               ↓
Step 3: Multiplier (P&L Attribution + Floor)
┌──────────────────────────────────────┐
│ Base multiplier: 3× (can increase   │
│ to 5× if backtesting fails)         │
│ Example: Multiplier = 3×            │
└──────────────┬───────────────────────┘
               ↓
Step 4: Risk-Weighted Assets (RWA)
┌──────────────────────────────────────┐
│ RWA = max(ES, Stressed_ES) × Mult   │
│ RWA = $18M × 3 = $54M               │
└──────────────┬───────────────────────┘
               ↓
Step 5: Capital Requirement
┌──────────────────────────────────────┐
│ Capital = RWA × 8\% (Tier 1 req)     │
│ Capital = $54M × 8% = $4.3M         │
└──────────────────────────────────────┘

Annual Capital Cost = $4.3M × 12% CoE = $516K/year
```

---

**Diagram 2: FRTB Standardized Approach (SA) vs Internal Models Approach (IMA)**

```
┌─────────────────────────────────┬─────────────────────────────────┐
│  STANDARDIZED APPROACH (SA)     │  INTERNAL MODELS APPROACH (IMA) │
├─────────────────────────────────┼─────────────────────────────────┤
│ Rules-based (BIS formulas)      │ Bank's own models (VaR/ES)      │
│ No model approval needed        │ Requires regulatory approval    │
│ ✓ Simple to implement           │ ✗ Complex (model validation)    │
│ ✗ Higher capital (30-50\%)       │ ✓ Lower capital if approved     │
│ ✓ Fast (no backtesting)         │ ✗ P&L attribution test required │
│ Uses sensitivity-based approach │ Uses full revaluation           │
│                                 │                                 │
│ Example:                        │ Example:                        │
│ SPX options portfolio           │ Same portfolio                  │
│ SA capital: $6M                 │ IMA capital: $4M (33\% savings)  │
└─────────────────────────────────┴─────────────────────────────────┘

Reality Check:
- SA capital is 30-50\% higher than IMA
- BUT IMA approval is hard (P&L attribution, backtesting, NMRF penalties)
- Many banks use SA for simplicity despite higher capital
```

---

**Diagram 3: SA-CCR Add-On Factors by Asset Class**

```
Supervisory Factor (\%)
  32\% |████████████████████████████████  ← Equity (most expensive!)
      |
  6\%  |██████                            ← Credit (CDS, bonds)
      |
  4\%  |████                              ← FX (currency derivatives)
      |
 0.5\% |▌                                 ← Rates (USD, EUR, GBP)
  1\%  |█                                 ← Rates (Other)
  3\%  |███                               ← Rates (Long-dated >5Y)
      └─────────────────────────────────> Asset Class
      Rates   FX   Credit  Equity

Why Equity is Expensive:
- Higher volatility (20-30\% vs 1-10\% for rates/FX)
- Jump risk (equities can gap 10-20\% in crashes)
- Correlation breakdown (crisis → all correlations → 1)

Impact on \$100M Notional Equity Derivative:
- EAD = Notional × Add-On = $100M × 32% = $32M
- RWA = EAD × 100\% = \$32M (assuming 100\% RW for bank counterparty)
- Capital = $32M × 8% = $2.56M (2.56\% of notional!)
```

---

**Diagram 4: RAROC Calculation Waterfall (Profitable Trade)**

```
Revenue & Cost Waterfall

  $1,000K ├──────────┐ Gross Revenue
          │          │
   $800K  ├──────────┤ ─$200K Operating Costs (traders, systems, ops)
          │  Net     │
          │  Revenue │
          │  $800K   │
   $512K  ├──────────┤ ─$288K Capital Cost ($2.4M × 12% CoE)
          │  Profit  │
          │  After   │
          │  Capital │
          │  $512K   │
          └──────────┘

RAROC = Net Revenue / Capital
      = $800K / $2.4M
      ≈ 33%

(Equivalently, on a Profit-After-Capital basis:
   $512K / $2.4M ≈ 21%)

✓ Both measures exceed the 15% hurdle → PROFITABLE.
Decision: execute trade.
```

---

**Diagram 5: Exotic Option Economics (Unprofitable Example)**

```
Trade Economics Breakdown (USD K)

     Unprofitable Exotic Option Trade
     
┌────────────────────────────────────┐
│ Revenue:  \$100K (2% of total)      │ ← Tiny revenue
├────────────────────────────────────┤
│                                    │
│ Capital:  \$5,000K (83%)           │ ← Dominates!
│                                    │
│ (FRTB capital for exotic is high  │
│  due to complex Greeks, NMRF)     │
│                                    │
├────────────────────────────────────┤
│ Capital Cost: $600K (10\%)         │ ← 12\% × $5M
│ (Annual cost of holding capital)   │
├────────────────────────────────────┤
│ Operating Costs: \$50K (0.8%)      │
└────────────────────────────────────┘

P&L = Revenue - Capital Cost - Op Costs
    = \$100K - $600K - $50K
    = -\$550K ✗ LOSS!

RAROC = $100K / $5M = 2% (vs 15% hurdle)

Solution:
- Charge \$700K+ premium (7× higher!) OR
- Don't do the trade (capital too expensive)
```

### Where to Learn More {#section-29-7-where-to-learn-more}

**This section is awareness-only. For deeper study:**
- **BIS (2019)**: Basel III: Finalising post-crisis reforms – Official regulatory framework.
- **BIS (2016)**: Minimum capital requirements for market risk (FRTB) – BCBS 352 – FRTB details.
- **BIS (2014)**: The standardised approach for measuring counterparty credit risk exposures (SA-CCR) – SA-CCR methodology.
- **ISDA (2023)**: SIMM Methodology – Standard Initial Margin Model.
- **Gregory (2015)**: The xVA Challenge Ch 14-15 – KVA, capital allocation.

**Interview tip**: If asked "Why is capital important?", answer: "Capital is expensive (10-15% cost of equity). Regulatory capital (FRTB, SA-CCR) must be held against risk. If a trade consumes \$5M capital but only generates $100K revenue, capital cost ($600K at 12%) makes it unprofitable. RAROC = Return/Capital must exceed hurdle (15%) for trade to be profitable."

---

## 29.8: Rough Volatility and Advanced Topics (2-3 pages) {#section-29-8-rough-volatility-and-advanced-topics-2-3-pages}

### Why This Matters {#section-29-8-why-this-matters}

**Rough volatility** is cutting-edge research (2014-2018) that challenges traditional stochastic volatility models. Awareness helps students:
1. Understand recent literature and interview questions
2. Recognize when traditional models (Heston, SABR) may fail
3. Appreciate the difference between theoretical models and empirical reality

**Career Relevance**:
- **Advanced quant roles**: Research in rough volatility, short-term options pricing
- **Volatility trading**: Understanding why short-term skew is steeper than models predict
- **Model validation**: Recognizing model limitations

### Why Rough Volatility Matters

#### Empirical Finding

**Traditional assumption**: volatility follows a smooth (Brownian) driving process. In Heston, $dv = \kappa(\theta - v) \cdot dt + \xi\sqrt{v} \cdot dW^v$, where $W^v$ is standard Brownian motion — i.e. has independent increments, with **Hurst exponent $H = 0.5$**. Sample paths look smooth on intermediate time-scales.

**Empirical reality**: log-realised-variance scales as $\Delta t^{2H}$ over short windows, and on equity index data the regression yields $H \approx 0.1$ — far below 0.5. The variance process is **rougher** than any Brownian-driven smooth model predicts.

**What this means in plain English**: short-window changes in vol are unusually large *relative to* longer-window changes — vol exhibits *anti-persistence*, mean-reverting more violently than Brownian-driven models allow. A move up gets undone almost immediately; a model with $H = 0.5$ would let it linger.

#### Why Traditional Models Underprice the Short-Dated Skew

A Brownian-driven stochastic-vol model (Heston, SABR) generates implied-vol skew that flattens out as expiry $\to 0$ at a rate proportional to $1/\sqrt{T}$. Empirically the SPX skew **steepens** as $T \to 0$ — the 1-week ATM-to-25Δ skew is markedly steeper than the 1-month skew.

A rough-vol model with $H \approx 0.1$ generates skew that flattens at $T^{H - 1/2} = T^{-0.4}$ — i.e. the skew **diverges** as $T \to 0$, exactly matching the empirical pattern. This is the headline empirical advantage of rough vol: it explains the short-dated skew quantitatively where Heston/SABR can only fit it by torturing parameters.

### Effect on Short-Term Skew

**Short-term skew**: For weekly/monthly options, the volatility skew is steeper than traditional models predict.

**Rough vol models**: Fit short-term skew better because they capture the rough volatility dynamics.

**Traditional models**: Produce too-flat short-term skew.

**Practical impact**: Better pricing of weekly/monthly options (0DTE options, weekly expiries).

**Real example**: SPX 1-week options:
- Heston model RMSE: 3.8% (poor fit to market)
- Rough vol model RMSE: 2.1% (better fit)

### Fractional Brownian Motion Basics

**Fractional Brownian motion**: W^H(t) with Hurst parameter H ∈ (0,1).

**H = 0.5**: Standard Brownian motion (independent increments, smooth in limit).

**H < 0.5**: **Rough** (anti-persistent). Volatility mean-reverts faster, more jagged paths.

**H > 0.5**: **Smooth** (persistent, long memory). Volatility has trends.

**Rough vol**: Use **H ≈ 0.1** (very rough). This matches empirical data.

**Intuition**: Rough vol has more frequent small changes, fewer large changes. It "bounces around" more.

**Mathematical note**: Rough vol SDEs use fractional integrals (advanced math, fractional calculus). This is beyond our awareness scope.

### Real Example: Short-Term Vol Surface Dynamics

**SPX 1-week options**:
- Market data: Steep skew (OTM puts trade at much higher vol than ATM)
- Heston model: Fits poorly, RMSE = 3.8% (skew too flat)
- Rough vol model: Better fit, RMSE = 2.1%

**Interpretation**: Rough vol models capture short-term dynamics that Heston misses. This matters for:
- Weekly options pricing
- Short-term hedging
- Market-making in 0DTE options

### Visual Aids {#section-29-8-visual-aids}

**Diagram 1: Rough vs Smooth Volatility Path Comparison**

```
Realized Volatility (%)

ROUGH VOL PATH (H = 0.1, Empirical Reality):
30% |  •  •         •  •    ← Jagged, frequent small moves
    |   ••  •  •  •  •• •      (mean-reverts aggressively)
25% |  •  •••  ••••  •  ••
    | •             •     •  
20% |•                      •
    └────────────────────────────> Time (days)
    0    5    10   15   20   25

SMOOTH VOL PATH (H = 0.5, Heston Model):
30% |        
    |       ╱╲              ← Smooth, gentle curves
25% |      ╱  ╲             (traditional models assume this)
    |     ╱    ╲
20% |────╱      ╲──────
    └────────────────────────────> Time (days)
    0    5    10   15   20   25

Key Difference: Real volatility is "rough" (many small jumps), not smooth (gentle curves)
```

---

**Diagram 2: Hurst Parameter H - Path Characteristics**

```
H = 0.1 (ROUGH, Anti-Persistent):
    •  •••  •• • •••  •  ← Jagged, mean-reverts fast
   •••    ••    •  ••  •    "Bounces around" a lot
  •                   ••
────────────────────────────────
"If vol goes up, it tends to come back down immediately"


H = 0.5 (STANDARD BROWNIAN MOTION):
      ╱╲      ╱╲          ← Smooth, no memory
    ╱    ╲  ╱    ╲          Traditional Heston, SABR
  ╱        ╱       ╲
────────────────────────────────
"Random walk, no predictability"


H = 0.9 (SMOOTH, Persistent):
                    ╱────── ← Trending, long memory
          ╱────────╱         (Rare in financial markets)
    ─────╱
────────────────────────────────
"If vol goes up, it tends to stay up"

Empirical Finding: Realized equity vol has H ≈ 0.1 (rough, not smooth!)
```

---

**Diagram 3: Short-Term Skew - Model Comparison**

```
Implied Volatility (%)

1-Week SPX Options (Weekly Expiry):

35% |  •  Market Data (steep skew)
    |    •
30% |      • Rough Vol Model
    |        •  (RMSE = 2.1%, good fit)
25% |          •
    |            •
20% |              •  ATM
    |                •────── Heston Model
18% |                  ──────  (RMSE = 3.8%, too flat)
    |                     ────
    └────────────────────────────────> Strike (% of Spot)
    70%  80%  90%  100%  110%  120%

Why Rough Vol Fits Better:
- Captures rapid mean-reversion in short-term vol
- Explains why short-dated skew is steeper than long-dated
- Heston assumes H=0.5 (smooth), misses short-term dynamics

Practical Impact:
- Weekly options pricing (0DTE, Friday expiries)
- Short-term hedging adjustments
- Market making in short-dated options
```

### Where to Learn More {#section-29-8-where-to-learn-more}

**This section is awareness-only. No deep mathematical treatment.**

For cutting-edge research:
- **Gatheral, Jaisson & Rosenbaum (2018)**: Volatility is rough – Foundational empirical paper.
- **Bayer, Friz & Gatheral (2016)**: Pricing Under Rough Volatility – Survey of rough vol pricing.
- **El Euch & Rosenbaum (2019)**: The Characteristic Function of Rough Heston Models – Pricing methods.

**Interview tip**: If asked "What is rough volatility?", answer: "Empirical finding that realized volatility paths have Hurst exponent H ≈ 0.1 (rough), not H = 0.5 (smooth) as traditional models assume. Rough vol models fit short-term skew better than Heston. This is cutting-edge research with practical impact on weekly/monthly options pricing."

---

## 29.9: Where to Go Next (2-3 pages) {#section-29-9-where-to-go-next-2-3-pages}

### Rationale

This chapter provides **awareness**. For mastery, students need:
1. **Canonical references**: Know which books/papers to read for each topic
2. **Career path guidance**: Which chapters + which books for which roles
3. **Interview preparation**: What questions to expect, how to answer
4. **Study recommendations**: MFE programs, PhD, self-study, certifications

### Canonical Books/Papers Per Topic

#### Interest Rates
- **Brigo & Mercurio (2006)**: Interest Rate Models – Theory and Practice – Comprehensive, industry standard, covers LMM, HJM, calibration.
- **Hull (2017)**: Options, Futures and Other Derivatives Ch 30-32 – Introductory treatment, good starting point.
- **Rebonato (2002)**: Modern Pricing of Interest-Rate Derivatives – Practitioner perspective, less theoretical.

#### Credit/CVA
- **Schönbucher (2003)**: Credit Derivatives Pricing Models – Theoretical foundations, intensity models, CDS pricing.
- **Gregory (2015)**: The xVA Challenge – Counterparty Credit Risk, Funding, Collateral, and Capital – Practitioner guide, covers CVA, DVA, FVA, KVA comprehensively.
- **Pykhtin & Zhu (2007)**: A Guide to Modeling Counterparty Credit Risk – Regulatory perspective, SA-CCR connection.

#### FX
- **Wystup (2006)**: FX Options and Structured Products – Practitioner bible, covers quanto, barriers, digitals, risk reversals.
- **Clark (2011)**: Foreign Exchange Option Pricing – A Practitioner's Guide – Theoretical foundations, SABR in FX.

#### Commodities
- **Geman (2005)**: Commodities and Commodity Derivatives – Comprehensive coverage of seasonality, convenience yield, storage costs.

#### Exotic Options ⭐ NEW
- **Taleb (1997)**: Dynamic Hedging – Managing Vanilla and Exotic Options – Practitioner bible, path-dependent options, Greeks, hedging strategies.
- **Wystup (2006)**: FX Options and Structured Products – Barrier options, digitals (FX focus, principles apply).
- **Carr & Madan (1999)**: Option Valuation Using the Fast Fourier Transform – FFT methods (connection to Ch 18).
- **Bossu (2014)**: Advanced Equity Derivatives – Volatility and Correlation – Equity exotics, structured products.

#### Volatility Products ⭐ NEW
- **Carr & Lee (2009)**: Volatility Derivatives – Variance swaps, volatility swaps, forward variance.
- **Gatheral (2006)**: The Volatility Surface – A Practitioner's Guide Ch 9 – VIX options, variance swaps, connection to Ch 21-22.
- **Demeterfi et al. (1999)**: More Than You Ever Wanted to Know About Volatility Swaps – Foundational paper.

#### Market Microstructure ⭐ NEW
- **Harris (2003)**: Trading and Exchanges – Market Microstructure for Practitioners – Comprehensive coverage of order book mechanics, market making, bid-ask spreads.
- **Hasbrouck (2007)**: Empirical Market Microstructure – Econometric methods, toxicity detection, VPIN.
- **Foucault, Pagano & Röell (2013)**: Market Liquidity – Theory, Evidence, and Policy – Theoretical foundations.

#### Regulatory Capital ⭐ NEW
- **BIS (2019)**: Basel III: Finalising post-crisis reforms – Official regulatory framework.
- **BIS (2016)**: Minimum capital requirements for market risk (FRTB) – BCBS 352 – FRTB details.
- **BIS (2014)**: The standardised approach for measuring counterparty credit risk exposures (SA-CCR) – SA-CCR methodology.
- **ISDA (2023)**: SIMM Methodology – Standard Initial Margin Model.
- **Gregory (2015)**: The xVA Challenge Ch 14-15 – KVA, capital allocation.

#### Rough Volatility
- **Gatheral, Jaisson & Rosenbaum (2018)**: Volatility is rough – Foundational empirical paper.
- **Bayer, Friz & Gatheral (2016)**: Pricing Under Rough Volatility – Survey.
- **El Euch & Rosenbaum (2019)**: The Characteristic Function of Rough Heston Models – Pricing methods.

### Career Path Guidance

#### Rates Quant
- **Deep rates knowledge**: LMM, HJM, swaptions, calibration
- **Chapters**: Ch 29.1 is starting point
- **Books**: Brigo & Mercurio (comprehensive), Hull (introductory)
- **Skills**: Term structure modeling, calibration, numerical methods for exotic rates products

#### Credit/CVA Quant
- **Deep credit models**: Structural (Merton), intensity models, CVA/XVA calculations
- **Chapters**: Ch 19 (structural credit), Ch 29.2 (CVA/XVA awareness), Ch 29.7 (regulatory capital, KVA)
- **Books**: Gregory (xVA), Schönbucher (credit models)
- **Skills**: CDS pricing, CVA calculation, XVA framework, regulatory capital

#### FX Quant
- **FX-specific models**: SABR β=0 (normal), quanto pricing, cross-currency basis
- **Chapters**: Ch 21 (SABR), Ch 29.3 (FX awareness), Ch 29.5 (FX exotics)
- **Books**: Wystup (FX options), Clark (FX pricing)
- **Skills**: Quanto adjustment, basis modeling, FX volatility surfaces

#### Equity Quant (This Book's Focus)
- **Core chapters**: Ch 20-21 (jump-diffusion, stochastic vol), Ch 22-23 (volatility surfaces, calibration), Ch 25-26 (data, hedging)
- **Books**: This book is the foundation. Then Gatheral (volatility), Taleb (exotics if needed)
- **Skills**: Vol surface construction, model calibration, hedging, data engineering

#### Exotic Options Quant ⭐ NEW
- **Chapters**: Ch 17-18 (numerical methods, FFT), Ch 20-21 (stochastic vol models), Ch 29.5 (awareness)
- **Books**: Taleb (Dynamic Hedging - mastery), Wystup (FX exotics), Bossu (equity exotics)
- **Skills**: Path-dependent pricing, exotic Greeks, barrier/discrete monitoring, structured products

#### Volatility Trading Desk ⭐ NEW
- **Chapters**: Ch 21 (stochastic vol), Ch 22 (surfaces), Ch 24 (forecasting), Ch 29.5 (variance swaps, VIX)
- **Books**: Gatheral (volatility surface), Carr & Lee (volatility derivatives)
- **Skills**: Variance swaps, VIX products, dispersion trading, vol forecasting

#### Market Making Desk ⭐ NEW
- **Chapters**: Ch 12 (Greeks), Ch 26 (hedging), Ch 29.6 (microstructure)
- **Books**: Harris (Trading and Exchanges - order books)
- **Skills**: Order book mechanics, bid-ask spreads, inventory risk, toxicity detection

#### Capital Desk / Finance ⭐ NEW
- **Chapters**: Ch 27 (validation), Ch 28 (portfolio risk, VaR/ES), Ch 29.7 (regulatory capital)
- **Books**: Gregory (xVA Challenge - KVA, capital), BIS documents (FRTB, SA-CCR)
- **Skills**: RAROC calculation, capital allocation, FRTB implementation, SIMM

#### Multi-Asset Quant
- **Cross-asset correlation**: Portfolio risk (Ch 28), needs awareness of all asset classes
- **Chapters**: Ch 28 (portfolio risk), Ch 29 (all sections - awareness)
- **Books**: Depends on asset class focus
- **Skills**: Correlation modeling, multi-asset derivatives, portfolio optimization

### Interview Preparation Tips

**Quick-Reference Interview Answer Guide**

```
┌──────────────────────────────────────────────────────────────────────┐
│ TOPIC          │ BASIC ANSWER (30 seconds)                          │
├──────────────────────────────────────────────────────────────────────┤
│ CVA            │ "Credit Valuation Adjustment, cost of counterparty│
│                │  default. CVA ≈ Σ DF × LGD × ΔPD × EPE. For a 5Y  │
│                │  IG swap, CVA ≈ 1–20 bps of notional. Priced by   │
│                │  XVA desks."                                      │
├──────────────────────────────────────────────────────────────────────┤
│ Variance Swap  │ "Derivative paying (realized_variance - strike) × │
│                │  notional. Pure vol exposure without delta risk.  │
│                │  Fair strike = implied variance from options. Used│
│                │  for vol trading and hedging vega."                │
├──────────────────────────────────────────────────────────────────────┤
│ FRTB           │ "Fundamental Review of Trading Book. Basel III    │
│                │  reform using ES(97.5%) instead of VaR(99%).      │
│                │  Increased capital 2-4× vs Basel 2.5. Effective   │
│                │  2025+. IMA requires P&L attribution test."        │
├──────────────────────────────────────────────────────────────────────┤
│ Quanto Option  │ "Option on foreign asset, payoff in domestic     │
│                │  currency at fixed FX rate. Drift adjustment:     │
│                │  ρ×σ_asset×σ_FX. With USD/JPY quote, positive ρ   │
│                │  makes quanto cheaper than the foreign option."   │
├──────────────────────────────────────────────────────────────────────┤
│ RAROC          │ "Risk-Adjusted Return on Capital = Return/Capital.│
│                │  Hurdle rate 10-15%. If trade consumes \$5M capital│
│                │  but generates $100K revenue, capital cost $600K, │
│                │  RAROC=2% → unprofitable. Must exceed hurdle."    │
├──────────────────────────────────────────────────────────────────────┤
│ Bid-Ask Spread │ "Compensation for inventory risk + adverse       │
│                │  selection. ATM: 0.5-1 vol point (tight), OTM:   │
│                │  2-5 vol points (wider). Wider when lower        │
│                │  liquidity, harder to hedge, higher toxicity."    │
├──────────────────────────────────────────────────────────────────────┤
│ Rough Vol      │ "Empirical finding: realized vol has Hurst H≈0.1 │
│                │  (rough), not H=0.5 (smooth). Rough vol models   │
│                │  fit short-term skew better than Heston. Matters │
│                │  for weekly/monthly options (0DTE)."              │
├──────────────────────────────────────────────────────────────────────┤
│ Dispersion     │ "Trade index vol vs single-name vol. Short SPX  │
│ Trading        │  straddle, long basket of single-name straddles. │
│                │  Profit when realized correlation < implied. Lose│
│                │  in crisis when correlation spikes."              │
├──────────────────────────────────────────────────────────────────────┤
│ Wrong-Way Risk │ "Exposure and default probability positively     │
│                │  correlated. Example: Greek bank selling CDS on  │
│                │  Greek government. CVA underestimated by 50-300% │
│                │  if WWR ignored. Mitigation: avoid specific WWR."│
└──────────────────────────────────────────────────────────────────────┘
```

#### Basic Awareness
Know definitions (can answer "What is X?" with 2-3 sentences):
- **Interest rates**: Cap/floor, swaption, mean reversion
- **Credit**: CDS, CVA formula (≈ Σ DF × LGD × ΔPD × EPE), XVA glossary
- **FX**: Quanto, risk reversal, SABR β parameter
- **Commodities**: Convenience yield, seasonality
- **Exotics**: Variance swap, autocallable, Asian/lookback/barrier
- **Microstructure**: Bid-ask spread, prime brokerage, SPAN margin
- **Capital**: FRTB, SIMM, RAROC formula

#### Intermediate
Understand **why models differ**:
- Mean reversion for rates (monetary policy)
- Symmetry for FX (relative two-currency quote, no inherent direction)
- Roughness for short-term vol (empirical data)
- Explain exotic Greeks differences (delta discontinuities, path-dependence)

#### Advanced
Be ready to discuss:
- **Rough volatility**: Hurst exponent, why it matters for short-term options
- **XVA trade-offs**: CVA vs FVA vs KVA, when each dominates
- **Exotic pricing methods**: FFT vs Monte Carlo vs PDE for different payoffs
- **Capital constraints**: Why some trades are unprofitable despite positive revenue
- **Dispersion trading**: Index vol vs single-name vol, correlation risk

#### Practical Awareness
Understand operational reality:
- **Order books**: How market makers quote, inventory risk
- **Prime brokerage**: Margin requirements, borrow fees, securities lending
- **Collateral management**: CSA, initial margin (SIMM), variation margin
- **RAROC**: Return/Capital, hurdle rates, trade profitability analysis

#### Red Flags
**Don't claim expertise if you only have awareness**:
- ❌ "I'm an expert in FRTB" (if you only read this chapter)
- ✅ "I have awareness of FRTB and can explain why ES(97.5%) is used instead of VaR(99%)"
- Be honest about depth vs breadth

### Advanced Study Recommendations

#### Master's Programs
- **MFE programs**: Cover rates/credit/exotics in depth, often have volatility trading courses
- **Programs**: Baruch, Berkeley, Carnegie Mellon, Columbia, NYU, Princeton
- **Focus**: Mathematical finance, quantitative methods, derivatives pricing

#### PhD
- **Research areas**: Rough volatility, XVA, multi-asset correlation, market microstructure econometrics
- **Journals**: Mathematical Finance, Journal of Financial Economics, Review of Financial Studies
- **Skills**: Advanced stochastic calculus, numerical methods, empirical methods

#### Self-Study Path
Recommended sequence:
1. **Hull (basics)**: Options, Futures, and Other Derivatives – Foundation
2. **Taleb (exotics)**: Dynamic Hedging – Path-dependent options, hedging
3. **Gatheral (volatility)**: The Volatility Surface – Vol models, bounding
4. **Gregory (XVA)**: The xVA Challenge – Counterparty risk, capital
5. **Harris (microstructure)**: Trading and Exchanges – Market structure

#### Practical Experience
- **Desk rotations**: If possible, rotate across desks (rates, credit, FX, exotics)
- **Shadow traders**: During market stress (e.g., March 2020), shadow traders to see how theory breaks down
- **Internships**: Prime brokers, market makers, hedge funds

#### Certifications
- **CQF (Certificate in Quantitative Finance)**: Covers cross-asset derivatives, numerical methods
- **FRM (Financial Risk Manager)**: Covers regulatory capital, VaR, stress testing

### Key Insight

**This chapter provides awareness, not mastery. For mastery, study specialized texts and gain practical experience.**

**The book teaches vanilla equity derivatives (Ch 1-28). This chapter shows what else exists** so you're not blindsided in interviews or on the desk. Specifically:

**What this chapter covers (awareness-level)**:
- Cross-asset models: Interest rates, credit/CVA, FX, commodities (key concepts only)
- Exotic options & volatility products: Types, characteristics, why they matter
- Market microstructure: Order books, prime brokerage, collateral (operational reality)
- Regulatory capital: FRTB, SIMM, RAROC (why capital matters for desk profitability)
- Rough volatility: Cutting-edge research awareness

**What this chapter does NOT cover (requires deeper study)**:
- Full pricing implementations for exotic options
- Detailed calibration procedures for cross-asset models
- Complete regulatory frameworks (only high-level awareness)
- Deep microstructure econometric models
- Full derivations of Vasicek/CIR bond prices, SABR formulas, CVA calculations

**Know which references to consult for each topic** (Section 29.9). Don't try to master everything—focus on your career path. This chapter is your roadmap to knowing what exists and where to learn more.

---

## References

- Hull (2017), *Options, Futures, and Other Derivatives* — broad derivatives overview across asset classes.
- Brigo & Mercurio (2006), *Interest Rate Models: Theory and Practice* — rates models, term structure, and calibration.
- Schönbucher (2003), *Credit Derivatives Pricing Models* — intensity models, CDS, and credit modeling foundations.
- Gregory (2015), *The xVA Challenge* — CVA/FVA/MVA/KVA framing, collateral/funding, and desk realities.
- Wystup (2006), *FX Options and Structured Products* — FX smile conventions and structured-product mechanics.
- Harris (2003), *Trading and Exchanges* — market microstructure and how trading venues work.

## 📋 Quick Reference Card — Chapter 29: Cross-Asset Survey {#quick-ref-29}

### 🎯 Five Must-Knows

1. **Hull-White Interest Rate Model**: $dr_t = (\theta(t) - a r_t) dt + \sigma dW_t$, where $\theta(t)$ calibrated to yield curve  
   Mean-reverting rates; tractable bond pricing; used for CVA/FVA adjustments in equity derivatives → See [Ch 29 Introduction](#chapter-29-condensed-cross-asset-survey-awareness-only)

2. **CVA (Credit Valuation Adjustment)**: $\mathrm{CVA} = (1 - R)\int_0^T \mathrm{PD}(t) \cdot \mathbb{E}[\mathrm{EE}(t)] dt$  
   Expected loss from counterparty default; EE = expected exposure = $\max(\text{portfolio value}, 0)$ → See [Ch 29 Introduction](#chapter-29-condensed-cross-asset-survey-awareness-only)

3. **FX Quanto Options**: Option on foreign stock, pays in domestic currency; requires correlation $\rho_{S, FX}$  
   Pricing adjustment: drift $\mu \to \mu - \rho \sigma_S \sigma_{FX}$; essential for cross-listed stocks → See [Ch 29 Introduction](#chapter-29-condensed-cross-asset-survey-awareness-only)

4. **Variance Swaps**: Pays realized variance $\sigma_{\text{realized}}^2$ vs fixed strike $K_{\text{var}}$; vega-weighted replication via options  
   Pure vol exposure (no spot delta); popular for trading forward vol vs implied vol → See [Ch 29 Introduction](#chapter-29-condensed-cross-asset-survey-awareness-only)

5. **Correlation Swaps**: Pays realized correlation $\rho_{\text{realized}}$ between two assets vs fixed strike  
   Dispersion trades profit from correlation breakdown; critical for index options vs single-name options → See [Ch 29 Introduction](#chapter-29-condensed-cross-asset-survey-awareness-only)

---

### ⚠️ Three Common Pitfalls

1. **Ignoring quanto adjustments**: Pricing foreign stock option in USD without drift correction  
   → **Fix**: Add drift adjustment $\mu \to \mu - \rho \sigma_S \sigma_{FX}$; calibrate $\rho$ from historical data or correlation surface

2. **Misunderstanding CVA sign**: Thinking CVA is an asset (it's a liability for most desks)  
   → **Fix**: CVA reduces asset value (cost of counterparty risk); DVA (debit valuation adjustment) increases liability value

3. **Confusing variance swaps and volatility swaps**: They're not interchangeable ($\mathbb{E}[\sigma^2] \neq \mathbb{E}[\sigma]^2$)  
   → **Fix**: Variance swap linear in $\sigma^2$ (easier to hedge); vol swap requires convexity adjustment

---

### 💡 Three Interview Questions

1. **Why do interest rates matter for equity derivatives pricing, even if you're only trading single-stock options?**  
   **Answer**: Rates affect: (a) **Discounting** (PV of strike payment $Ke^{-rT}$), (b) **Carry** (forward price $F = S e^{(r-q)T}$), (c) **Funding costs** (XVA adjustments), (d) **Correlation effects** (rates-equity correlation in quanto products). For long-dated options ($T \gt 2$ years), rate uncertainty becomes material. For cross-asset books, rates drive CVA/FVA calculations. Even pure equity desks need Hull-White for funding adjustments.

2. **Explain the intuition behind CVA. How would you hedge it?**  
   **Answer**: CVA = expected loss if counterparty defaults. For a bank with positive exposure to a hedge fund, CVA measures the expected unrecovered value if the fund goes bankrupt. Hedge CVA by: (a) **CDS** on the counterparty (direct credit hedge), (b) **Delta hedge** (reduces exposure magnitude EE), (c) **Netting** (reduce gross exposure), (d) **Collateral** (ISDA CSA with daily margin posting). CVA is path-dependent (depends on future exposure profile), so it's a dynamic Greek requiring continuous monitoring.

3. **What's a quanto option and when do you need to price one?**  
   **Answer**: Quanto = option on foreign asset, pays in domestic currency without FX conversion. Example: option on Nikkei index, pays in USD (not JPY). Pricing requires drift adjustment: $\mu \to \mu - \rho \sigma_S \sigma_{FX}$ where $\rho$ = correlation between stock and FX. Intuition: if stock rallies when JPY weakens, USD investor loses on FX conversion—quanto removes this risk, so stock appears to drift slower in USD measure. Needed for: cross-listed ADRs, international index derivatives, structured products.

---

### ✓ Two Production Checks

1. **FX Correlation Calibration**: For quanto products, verify $\rho_{S, FX} \in [-0.8, +0.8]$; outside this range suspect data error  
   Recalibrate daily from spot & FX option surfaces; alert if $|\Delta\rho| \gt 0.2$ day-over-day

2. **CVA Exposure Profile**: For counterparty exposure, check $EE(t) \ge 0$ and $PFE_{95}(t) \le 3 \times EE(t)$  
   If PFE (potential future exposure) wildly exceeds EE, suspect Monte Carlo variance or wrong-way risk

---

### 🔗 Related Chapters

- [Ch 12: Greeks & Hedging](ch12_option_greeks_hedging_strategies.md) — Greeks concepts extended to cross-asset products
- [Ch 21: Stochastic Volatility](ch21_stochastic_volatility_models.md) — Heston model extended to multi-asset
- [Ch 28: Portfolio Risk](ch28_portfolio_risk_and_scenario_engine.md) — Cross-asset correlation in portfolio VaR

---

## Summary

Chapter 29 provides a comprehensive primer overview:

- **Part A: Cross-Asset Models (12-14 pages)**: Interest rates (mean reversion), credit/CVA (counterparty risk), FX (symmetry, quanto), commodities (seasonality, convenience yield)

- **Part B: Market Reality & Gaps (13-15 pages)**: Exotic options (path-dependent, variance swaps, VIX), market microstructure (order books, prime brokerage, collateral), regulatory capital (FRTB, SIMM, RAROC), rough volatility (cutting-edge research)

**Total**: 28-32 pages of awareness-level content, interview-ready, career-oriented.

**Next steps**: See Section 29.9 for canonical references and career guidance. For mastery, consult specialized texts. For implementation, this book's earlier chapters (Ch 17-18 for numerical methods, Ch 20-21 for models) provide the foundation.

---

## Exercises

This chapter is an awareness survey, so there are no formal exercises in the repo. If you want to self-test, try:

1. Pick one asset class and explain: the key risk factors, the canonical products, and the biggest modeling/hedging “gotchas”.
2. For an OTC derivative, list the XVA components that matter (CVA/DVA/FVA/MVA/…) and the data you would need to estimate them.
3. Explain how correlation affects dispersion trades and index vs single-name implied volatility.

## Solutions

- [Chapter 29 Solutions, Part A](../solutions/ch29_solutions_a.md)

---

## Document Enhancements (v3.0 - Major Expansion)

This substantially expanded version adds ~2000 lines of new content, nearly doubling the chapter size from v2.0:

**Major New Sections** (v3.0):
- **Section 29.1 (Hull-White Model)**: Full calibration workflow with swaption example, piecewise volatility, practical implementation (+175 lines)
- **Section 29.4b (Inflation Derivatives)**: NEW section covering TIPS, breakeven inflation, inflation swaps, 2022 inflation surge example (+270 lines)
- **Section 29.4 (Commodities Expansion)**: Detailed contango/backwardation analysis with oil forward curves, carbon markets (EU ETS), calendar spreads (+230 lines)
- **Section 29.6 (Central Clearing & CCPs)**: NEW subsection on CCP mechanics, default waterfall, bilateral vs cleared economics, mandatory clearing (+210 lines)
- **Section 29.7 (Stress Testing & Leverage Ratio)**: CCAR/DFAST framework, stressed capital buffer, leverage ratio mechanics, 2023 bank example (+270 lines)

**Enhanced XVA Coverage** (v3.0):
- **Section 29.2 (DVA, FVA, MVA, Wrong-Way Risk)**: Detailed treatment with calculations, 2008 AIG/Lehman/Greek crisis examples, XVA comparison table (+360 lines)
- DVA controversy and accounting treatment evolution (pre/post-2008)
- FVA calculation showing it can exceed CVA for high-quality counterparties
- MVA dominance (1.47% vs CVA 0.05%) for bilateral OTC derivatives
- Wrong-way risk examples with 50-300% CVA underestimation

**Exotic Options Expansion** (v3.0):
- **Section 29.5**: Added cliquets (ratchet options) with 12-quarter walkthrough, dividend swaps with put-call parity pricing, correlation swaps, forward start options (employee compensation), VIX ETPs with Volmageddon case study (+440 lines)
- Exotic Greeks comparison table (discontinuities, path-dependence, hedging implications)
- VXX historical performance showing -99.8% cumulative return (2009-2023)
- February 2018 Volmageddon detailed mechanics (SVXY -85% in one day)

**Comparison Tables Added** (v3.0):
- **XVA Components Table**: CVA vs DVA vs FVA vs MVA vs KVA (when each dominates, typical sizes)
- **Exotic Greeks Table**: Vanilla vs Asian vs Lookback vs Barrier vs Digital vs Variance Swaps
- **Basel Evolution Table**: Basel II → 2.5 → III/FRTB, capital impact (1% → 4%), status timeline
- **OTC vs Exchange Table**: Customization, counterparty risk, margin, liquidity, cost trade-offs
- **Contango vs Backwardation Table**: Features, market conditions, roll yield, frequency

**Enhanced Sections from v2.0** (retained and improved):
- **Section 29.2 (CVA)**: Step-by-step CVA calculation with EPE profile ($52K CVA on $100M swap)
- **Section 29.3 (FX Quanto)**: Full quanto drift derivation with Nikkei example (≈\$77 price difference at ρ = +0.3)
- **Section 29.5 (Variance Swaps)**: Crisis payoff scenarios (\$82.5M profit in 35% vol)
- **Section 29.5 (Dispersion Trading)**: 10-stock basket P&L walkthrough (\$7.5M profit in low-corr regime)
- **Section 29.5 (Autocallables)**: 4-scenario payoff analysis, 8% coupon justification
- **Section 29.6 (VPIN Toxicity)**: Empirical thresholds, spread widening mechanics
- **Section 29.7 (FRTB P&L Attribution)**: Test failure example (157% unexplained P&L)
- **Section 29.7 (SIMM Calculation)**: Risk weights, $8-15M margin for $100M notional

**Key Improvements in v3.0**:
- Added 30+ detailed numerical examples across all sections
- Included 5 major comparison tables for interview readiness
- Expanded operational reality coverage (CCPs, stress testing, leverage ratio)
- Added emerging topics (carbon markets, inflation derivatives)
- Integrated 2008 crisis, 2018 Volmageddon, 2022 inflation surge case studies
- Enhanced cross-references to earlier book chapters

**Content Statistics**:
- **v1.0 (original)**: ~2500 lines, 28-32 pages, awareness-level
- **v2.0 (enhanced)**: ~2500 lines, 30-35 pages, detailed examples added
- **v3.0 (major expansion)**: ~4500 lines, 55-65 pages, comprehensive coverage with operational reality

**Total Content**: 55-65 pages of awareness-level coverage with deep interview-ready detail, operational insights, and career-relevant examples

---

**Document Version**: 3.0 (Major Expansion)
**Last Updated**: October 31, 2025  
**Status**: ✅ Content Complete - Substantially Expanded with Operational Reality, Regulatory Capital, and Exotic Products Coverage

---

**📋 [← Back to Chapter Outline](CHAPTER_OUTLINE.md) | [← Chapter 28](ch28_portfolio_risk_and_scenario_engine.md) | [Chapter 30 →](CHAPTER_OUTLINE.md#chapter-30-stochastic-calculus-probability-foundat)**
