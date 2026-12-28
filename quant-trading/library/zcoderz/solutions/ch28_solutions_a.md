# Chapter 28 Solutions: Portfolio Risk & Scenario Engine

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [← Back to Chapter 28](../chapters/ch28_portfolio_risk_and_scenario_engine.md) | [→ Solutions Part B (Exercises 11-15)](ch28_solutions_b.md) | [→ Solutions Part C (Exercises 16-20)](ch28_solutions_c.md)**

> **Scope note (important)**: Numerical values and thresholds in these solutions are **illustrative**. Where regulatory frameworks are mentioned (e.g., Basel / FRTB), it is for context; exact requirements and parameters are jurisdiction- and institution-specific.

## Quick Navigation

Jump to exercise:
- [Exercise 1: Choosing the VaR Method Under Constraints](#exercise-1)
- [Exercise 2: Lookback Windows and Exponential Weighting](#exercise-2)
- [Exercise 3: When Parametric Approximations Break](#exercise-3)
- [Exercise 4: Interpreting Method Differences](#exercise-4)
- [Exercise 5: ES vs VaR — What the Ratio Tells You](#exercise-5)
- [Exercise 6: Liquidity-Adjusted VaR (L-VaR)](#exercise-6)
- [Exercise 7: Liquidation Horizons and 10-Day VaR](#exercise-7)
- [Exercise 8: Multi-Horizon Scaling for Options](#exercise-8)
- [Exercise 9: Volatility Forecast Integration (GARCH)](#exercise-9)
- [Exercise 10: Vol Surface Dynamics — Sticky-Delta vs Sticky-Strike](#exercise-10)

For later exercises:
- [Part B (Exercises 11-15) →](ch28_solutions_b.md)
- [Part C (Exercises 16-20) →](ch28_solutions_c.md)

---

<a id="exercise-1"></a>
## Exercise 1: Choosing the VaR Method Under Constraints

**Scenario**: You're a quant on the SPX options desk. At 11:30am, your risk manager pops by: "VaR limit review meeting at noon—I need the number now." You have a 200-position portfolio (ATM straddles, put spreads, butterflies) with ~USD 50M notional. Your VaR system can run three methods:

- **Historical simulation**: 5 minutes (revalue 200 positions × 250 days = 50,000 pricings)
- **Parametric (Δ-Γ-V)**: 30 seconds (compute Greeks once, matrix math)
- **Monte Carlo**: 20 minutes (revalue 200 positions × 10,000 paths = 2M pricings)

**What do you deliver in 30 minutes for the noon meeting? What should go in tomorrow's official risk report?**

---


### Solution Part 1: For the Noon Meeting (Deliver Now)

**Choose: Parametric (Δ-Γ-V) VaR**

**Rationale**:
- **Speed**: 30 seconds << 30 minutes available
- **Sufficient accuracy**: Often good enough for an intraday “first number” (but can understate tail risk for highly convex books)
- **Actionable decomposition**: Greeks breakdown shows which positions drive risk
- **Real-time refresh**: Can rerun if manager asks "what if we cut the wing?"

**Calculation**:
```python
# Pseudo-code for 30-second parametric VaR (consistent units)
# Convention: Greeks in per-1% units (spot move and gamma in percent units; vega per vol pt)
# Delta: USD per 1% spot move; Gamma: USD per (1%)^2 spot move; Vega: USD per vol point
portfolio_delta = sum(pos.delta * pos.size for pos in positions)   # e.g., USD 2.5M per 1%
portfolio_gamma = sum(pos.gamma * pos.size for pos in positions)   # e.g., USD 80K per (1%)^2
portfolio_vega  = sum(pos.vega  * pos.size for pos in positions)   # e.g., USD 120K per vol point

# From GARCH
sigma_s = 1.2         # daily spot volatility in percent units (i.e., 1.2%)
sigma_sigma = 2.0     # daily vol-of-vol in vol points
z = 1.65              # 95% quantile

# 1-sigma P&L standard deviations by component
sd_delta = abs(portfolio_delta) * sigma_s              # 2.5e6 * 1.2 = USD 3.0M
sd_gamma = abs(0.5 * portfolio_gamma * (sigma_s ** 2)) # 0.5 * 80e3 * 1.44 ≈ USD 57.6K
sd_vega  = abs(portfolio_vega) * sigma_sigma           # 120e3 * 2.0 = USD 240K

# Aggregate assuming independence (cross-terms typically small at 1-day horizon)
portfolio_sd = sqrt(sd_delta**2 + sd_gamma**2 + sd_vega**2)   # ≈ USD 3.01M
parametric_var = z * portfolio_sd                              # 1.65 * 3.01M ≈ USD 5.0M
# Example result: ~USD 5.0M (illustrative; delta dominates)
```

**What you say in the meeting**: 
"Based on current Greeks and a vol forecast, 95% 1-day VaR is **~USD 5.0M** from a fast parametric approximation (runs in ~30 seconds). Treat this as an intraday estimate; the official number will come from full revaluation (historical/MC). The main drivers are delta/gamma/vega."

**Why not Historical or MC for the meeting**:
- Historical (5 min): Could work, but less actionable—doesn't tell you which positions to cut
- Monte Carlo (20 min): Too slow, might not finish before meeting

---

### Solution Part 2: For Tomorrow's Official Report

**Deliver: Triangulated VaR across all three methods**

Run all three methods overnight and compare:

| Method | Compute Time | Example Result | Strengths | Weaknesses |
|--------|-------------|---------------|-----------|------------|
| **Historical** | 5 min | USD 4.5M | Non-parametric; captures realized tail events; no distribution assumptions | Backward-looking; misses vol regime changes; slow to adapt |
| **Parametric** | 30 sec | USD 5.0M | Fast; Greeks decomposition; real-time refresh | Can underestimate tails; assumes normality; breaks for large gamma |
| **Monte Carlo** | 20 min | USD 5.6M | Full revaluation; captures non-linearities; accurate for exotic options | Slow; calibration-sensitive; convergence noise |

---

**Triangulation Process (Best Practice)**:

**Step 1: Run all three overnight**
- Schedule batch job to run at 11pm when markets closed
- Compute Historical (250 days), Parametric (current Greeks), MC (10K paths)
- Store results in risk database

**Step 2: Compare results** (next morning)

**If they broadly agree** (e.g., all in the same ballpark):
- ✅ **Good agreement** → models are consistent
- **Use Monte Carlo** as official number (most accurate)
- **Use Parametric** for intraday monitoring (speed)
- **Use Historical** for stress context ("worst day in last year was...")

**If they disagree materially** (e.g., Historical much lower than MC):
- ⚠️ **Model risk alert** → investigate assumptions
- **Check Historical**: Was the lookback window unusually calm (vol-index levels low on average; illustrative)?
  - If yes: Historical underestimates current risk
  - Consider extending window to 500 days or using exponential weighting
- **Check Monte Carlo**: Is vol surface calibration correct?
  - Verify SVI parameters, check for stale quotes
  - Compare implied vol vs realized vol
- **Check Parametric**: High gamma portfolio?
  - If yes: Parametric will underestimate (Taylor breaks)
  - Use MC for official number

**If Historical < Parametric < MC** (typical):
- Historical ≈ USD 4.5M: Recent regime was calm
- Parametric ≈ USD 5.0M: Uses current inputs; can understate tail risk for convex portfolios
- MC ≈ USD 5.6M: Full revaluation captures convexity
- **Interpretation**: Market regime has elevated vs recent history

**If Historical > MC** (rare, but happens):
- Recent history includes extreme stress days that are not reflected in current inputs
- Current vol surface implies lower risk than realized
- **Risk**: May be underestimating tail risk
- **Action**: Run stress scenarios, check correlation assumptions

---

**Why Triangulate? (Production Wisdom)**

**Each method has blind spots**:
- **Parametric** misses: Tail fat-tails, high gamma convexity, barrier discontinuities
- **Historical** misses: Current vol regime, unprecedented events, vol surface dynamics
- **Monte Carlo** misses: Poor calibration, convergence noise, path-dependent effects not modeled

**Triangulation catches model risk**:
- 10% gap = normal; 20% gap = investigate; 30% gap = red flag
- Disagreement reveals hidden assumptions
- Example: If Parametric says USD 2.0M but MC says USD 3.5M, your portfolio likely has exotic barriers or high gamma—Parametric is dangerously wrong

**Illustrative stress episode (numbers made up)**:
- Calm regime: Historical USD 2.5M, Parametric USD 2.8M, MC USD 3.2M (close agreement)
- Stress regime shift: Historical USD 2.8M, Parametric USD 4.5M, MC USD 6.2M (large gap)
- **Interpretation**: Historical lags (window dominated by calm days), parametric breaks when nonlinearity/surface dynamics dominate, MC reflects the full repricing tail.

---

**Official Report Format** (what you deliver tomorrow):

*Illustrative end-of-day risk report for the Exercise 1 200-position book (separate from the Exercise 18 backtest example).*

```
SPX Options Desk - Daily VaR Report
Date: YYYY-MM-DD
Portfolio: 200 positions, USD 50M notional

95% 1-Day VaR (Overnight Calculation):
  Monte Carlo (10K paths):     USD 5.60M  ← Official number
  Parametric (Δ-Γ-V):          USD 5.00M  (illustrative; fast layer)
  Historical (250d):           USD 4.50M  (recent regime calm)
  
Decomposition (from Parametric, variance shares):
  Delta risk:   68% variance share (USD 4.12M std-dev contribution)
  Gamma risk:   20% variance share (USD 2.24M std-dev contribution)
  Vega risk:    12% variance share (USD 1.73M std-dev contribution)

Risk vs Limit:  USD 5.60M / USD 7.50M (75% utilization) ✓

Model Risk Assessment:
  • 24% gap between Historical (USD 4.5M) and MC (USD 5.6M) → investigate
  • Historical lookback may underrepresent the current vol regime (e.g., implied vol elevated vs the lookback average; illustrative)
  • Recommend: Extend Historical window to 500d or use exponential weighting (λ=0.94)

Intraday Monitoring:
  • Use Parametric (USD 5.00M) for real-time refresh (30 sec)
  • Flag if Parametric exceeds USD 6.70M (1.2× official VaR)
  • Recompute MC if major position changes

Backtesting (last 250 days):
  • Expected breaches: 12.5 (5% × 250)
  • Actual breaches:   14 (5.6%)
  • Assessment: Within tolerance ✓
```

*Note*: Components combine in quadrature (under independence): $\sqrt{4.12^2 + 2.24^2 + 1.73^2} =$ USD 5.00M, matching the Parametric headline.

---

**Summary**:

**For the noon meeting** (30 minutes notice):
- Deliver **Parametric VaR = USD 5.0M** (30 seconds, good enough for intraday)
- Caveat: "Typically understates by ~10%, official number tomorrow ~USD 5.6M"

**For tomorrow's official report** (overnight batch):
- Deliver **Monte Carlo VaR = USD 5.6M** (20 minutes, most accurate)
- Show all three methods for context
- Investigate any gaps >20%
- Use Parametric for real-time monitoring throughout day

**Production best practice**: Always triangulate. Each method sees different risks. When they agree (±10%), you're confident. When they disagree (>20%), you've found model risk that needs investigation.

---

<a id="exercise-2"></a>
## Exercise 2: Lookback Windows and Exponential Weighting

**a) Fastest reaction to regime shift (implied vol index 15 → 28; illustrative)**:
- **Window C (250d, exponentially weighted λ=0.94)** wins
- Recent observations get weight ≈1.0; oldest get weight ≈0.94^249 ≈ 2×10^-7
- Exponential weighting concentrates risk on recent observations (faster adaptation than equal-weighted windows)
- Rule of thumb: with weights $w_k \\propto \\lambda^k$ (k=0 most recent), the weight mass in the last $m$ days is roughly $(1-\\lambda^m)$ when the history is long
- Choose λ via backtesting/stability trade-offs (smaller λ reacts faster; larger λ is smoother)

**b) Most stable across regimes**:
- **Window B (500 days, equal-weighted)** wins
- Longer history smoothes out temporary spikes
- Equal weighting avoids overweighting recent data
- Most robust across regime transitions
- Tradeoff: slower reaction time

**c) λ = 0.97 vs λ = 0.94 responsiveness**:
- λ = 0.97 → slower decay (longer memory): more stable, less reactive
- λ = 0.94 → faster decay (shorter memory): noisier, reacts faster
- Practical: choose λ via backtesting and consider a regime-aware switch using an explicit volatility/regime indicator (policy-dependent)

**d) Regime shift (calm → crisis)**:

**Setup**: The recent window is calm, then markets abruptly enter a crisis regime.

**Window A (250d equal-weighted)**:
- Still dominated by calm observations early on (only a handful of stress days in the window)
- **VaR ≈ USD 2.5M** (below true risk)
- **Interpretation**: Overweighted calm history; slow to recognize regime shift

**Window B (500d equal-weighted)**:
- Even longer memory than A (even slower to adapt)
- **VaR ≈ USD 2.2M** (most conservative/understated)
- **Interpretation**: Longest memory; most stable but slowest to react

**Window C (250d exp-weighted λ=0.94)**:
- Recent stress days get much higher weight; far-back calm days get tiny weight
- **VaR ≈ USD 3.8M** (closer to true risk)
- **Interpretation**: Adapts fastest (by design); responds to regime changes sooner than equal-weighted windows

**Key Insight**: Window C provides better risk estimate during regime transitions, while Window B is most stable across steady regimes.

**Production choice**:
- **Volatile/stress regimes**: smaller λ (faster reaction) can be appropriate
- **Steady regimes**: larger λ (more stable) can be appropriate
- **Hybrid approach**: switch λ based on a regime indicator (document the policy and backtest)

---

<a id="exercise-3"></a>
## Exercise 3: When Parametric Approximations Break

**The Core Question**: When can you trust delta-only VaR (linear approximation), and when do you need gamma/vega or full Monte Carlo revaluation?

**Financial Intuition**: Parametric VaR uses Taylor expansion to approximate options P&L:

$$
\Delta P \approx \underbrace{\Delta \cdot \Delta S}_{\text{linear}} + \underbrace{\frac{1}{2}\Gamma \cdot (\Delta S)^2}_{\text{quadratic}} + \underbrace{V \cdot \Delta \sigma}_{\text{vol risk}}
$$

Delta-only VaR keeps only the linear term. This works when the quadratic and vol terms are negligible compared to the linear term. But for ATM options or large moves, gamma and vega dominate—delta-only VaR can be off by 50%+.

---

### When Delta-Only VaR is Acceptable

**1. Near-Delta-Neutral Portfolios** (Low net delta, low gamma/vega)

**Example**: Market-neutral long-short equity strategy
- Long 100 SPX calls (delta +60 per contract = +USD 6M)
- Short 150 SPX calls at different strike (delta -40 per contract = -USD 6M)
- Net delta ≈ 0, gamma cancels partially

**Why delta-only works**:
- Net delta ≈ 0 → small linear term
- Gamma partially hedged → small quadratic term
- VaR driven by residual basis risk, not directional moves

**Test**:
```python
delta_pnl = 0.02e6 * 0.01   # USD 200 delta risk on 1% move
gamma_pnl = 50 * (0.01)**2  # USD 0.005 gamma risk
ratio = gamma_pnl / delta_pnl
# ratio ≈ 0.0025% < 10% ✓ → Delta-only VaR is fine
```

---

**2. Small Expected Moves** (±1σ, short horizons)

**Example**: Hedged options portfolio, intraday VaR (1-hour horizon)
- SPX daily vol = 1.2% (±USD 48 per point for S=4000)
- 1-hour vol ≈ 1.2% / √6.5 ≈ 0.5%

**Why delta-only works**:
- Taylor expansion is accurate for small |ΔS|
- Error in delta approximation ∝ (ΔS)², so ±1σ moves have ~1% error
- For 1-hour horizon, moves are even smaller

**Rule**: If expected move < 1σ, delta-only error < 5%

---

**3. Linear Instruments** (Futures, forwards, delta-one products)

**Example**: SPX futures, equity index ETFs
- Futures P&L = (F_t − F_0) × contract_size (where F is the futures price; equivalent to spot move × contract size when basis/carry is constant)
- No gamma, no vega → linear in spot

**Why delta-only works**:
- Delta-only is **exact** for linear instruments
- No need for higher-order terms

---

### When You MUST Include Gamma/Vega (or Use Monte Carlo)

**1. At-The-Money (ATM) Options** (High gamma and vega)

**Example**: Short ATM straddle (SPX 4000 strike, spot at 4000)
- Delta ≈ 0 (puts and calls offset)
- Gamma very high (convexity peaks at ATM)
- Vega very high (ATM options most sensitive to vol)

**Why delta-only fails**:
- Delta ≈ 0 → delta VaR ≈ 0
- But gamma and vega are huge!
- A 2% move loses ~USD 200K from gamma alone
- A 5 point vol spike loses ~USD 300K from vega

**Test**:
```python
# ATM short straddle: use consistent fractional units
# Choose magnitudes to match narrative (~USD 200K gamma on 2% move; ~USD 300K vega on +5 vol pts)
delta = 0.0                 # Delta hedged
gamma = -1.0e9              # $ per (fraction move)^2
vega  = -60e3               # $ per vol point

spot_move = 0.02            # 2% move
vol_spike = 5.0             # +5 vol points

delta_pnl = delta * spot_move                   # USD 0
gamma_pnl = 0.5 * gamma * (spot_move**2)        # ≈ -USD 200K
vega_pnl  = vega * vol_spike                    # ≈ -USD 300K

# Delta-only VaR = USD 0 (completely wrong!)
# True loss dominated by gamma + vega: ≈ USD 500K
```

**Lesson**: For ATM options, delta tells you nothing. Must include gamma/vega or use MC.

---

**2. Large Expected Moves** (>2σ, stressed scenarios)

**Example**: A crisis episode where the vol index spikes and daily moves become large (multi-σ days).

**Why delta-only fails**:
- Taylor expansion breaks down for large |ΔS|
- Quadratic term ½Γ(ΔS)² grows as |ΔS|²
- For 3σ move, gamma contribution is 9× larger than 1σ move
- Vanna/volga (cross/second-order Greeks) also matter

**Example calculation** (short OTM put, 95% strike):
```python
# Position: Short 100 SPX 95% puts, spot = 4000
# Convention: per-fractional-move units (consistent with ATM straddle block above)
delta = 1.2e6  # USD per fractional 1.0 move (i.e., USD 12K per 1%)
gamma = 80e3   # USD per (fractional 1.0)^2 (i.e., USD 8 per (1%)^2)

# Small move (1%, calm regime):
delta_pnl_1pct = 1.2e6 * 0.01  # ≈ USD 12K loss
gamma_pnl_1pct = 0.5 * 80e3 * (0.01)**2  # ≈ USD 4 (negligible)
# Gamma is negligible vs delta at 1% here

# Large move (5%, stressed regime):
delta_pnl_5pct = 1.2e6 * 0.05  # ≈ USD 60K loss (delta-only estimate)
gamma_pnl_5pct = 0.5 * 80e3 * (0.05)**2  # ≈ USD 100 (still negligible)
# Total ≈ -USD 60K (gamma still small for this short OTM put example)

# Separate gamma-heavy example (ATM straddle):
# delta ≈ 0, gamma large in fractional units → convexity dominates
gamma_atm = -500e6
gamma_pnl_atm_5pct = 0.5 * gamma_atm * (0.05)**2  # ≈ -USD 625K
```

**Rule of thumb**: For large moves / stressed regimes, use gamma/vega (or full revaluation via historical/MC). Avoid relying on delta-only approximations.

---

**3. Exotic/Path-Dependent Structures** (Barriers, digitals, Asians)

**Example**: Knock-out barrier options (e.g., down-and-out put with barrier at 95%)
- If spot hits 95%, option disappears (value → 0)
- Discontinuous payoff → Greeks undefined at barrier
- Delta/gamma/vega don't capture this discontinuity

**Why delta-only fails**:
- Taylor expansion assumes smoothness
- Barriers have discontinuous payoffs → infinite gamma at barrier
- Path-dependence (Asian options) can't be captured by point Greeks

**Must use Monte Carlo**: Simulate paths, revalue at each step, handle barriers correctly.

---

### Production Rule of Thumb

**The 10% Test**:

$$
\text{Non-linear ratio} = \frac{|\Gamma \cdot (\Delta S)^2| + |V \cdot \Delta \sigma|}{|\Delta \cdot \Delta S|}
$$

- **If ratio < 0.10 (10%)**: Delta-only VaR is acceptable (error <10%)
- **If ratio > 0.10**: Include gamma/vega or use Monte Carlo
- **If ratio > 0.50**: Must use Monte Carlo (parametric badly wrong)

**Example calculation**:

```python
import numpy as np

def test_parametric_vs_mc(delta, gamma, vega, spot_vol, vol_of_vol):
    """
    Test if delta-only VaR is sufficient or if we need gamma/vega/MC

    All Greeks and shocks share the per-1% convention from the Ex 1
    pseudocode block (lines 56-73), so the units cancel cleanly in
    the ratio.

    Parameters:
    -----------
    delta : float
        Portfolio delta ($M per 1% spot move)
    gamma : float
        Portfolio gamma ($M per (1%)^2 spot move)
    vega : float
        Portfolio vega ($M per 1 vol point)
    spot_vol : float
        Daily spot volatility in percent units (e.g., 1.2 for 1.2%)
    vol_of_vol : float
        Daily vol-of-vol in vol points (e.g., 2.0 for 2 vol points)

    Returns:
    --------
    Recommendation: "delta_only", "delta_gamma_vega", or "monte_carlo"
    """
    # Calculate P&L components for 1σ move (all in $M; units cancel in ratio)
    delta_pnl = abs(delta * spot_vol)          # $M per 1% × percent units = $M
    gamma_pnl = abs(0.5 * gamma * spot_vol**2) # $M per (1%)^2 × percent^2 = $M
    vega_pnl  = abs(vega * vol_of_vol)         # $M per vol pt × vol pts = $M
    
    # Compute non-linear ratio
    if delta_pnl < 1e-6:  # Near zero delta
        ratio = float('inf')  # Delta-only definitely wrong
    else:
        ratio = (gamma_pnl + vega_pnl) / delta_pnl
    
    # Decision rule
    if ratio < 0.10:
        method = "delta_only"
        accuracy = "±5% error"
    elif ratio < 0.50:
        method = "delta_gamma_vega"
        accuracy = "±10% error"
    else:
        method = "monte_carlo"
        accuracy = "±20% error without MC"
    
    return {
        'ratio': ratio,
        'method': method,
        'accuracy': accuracy,
        'delta_pnl': delta_pnl,
        'gamma_pnl': gamma_pnl,
        'vega_pnl': vega_pnl
    }

# Example 1: Linear-dominated book (large delta, tiny gamma/vega)
# delta_pnl = 10.0 * 1.2 = 12.0 ($M); gamma_pnl = 0; vega_pnl = 0.25 * 2 = 0.5 ($M)
# ratio = 0.5 / 12.0 ≈ 0.04
result1 = test_parametric_vs_mc(delta=10.0, gamma=0.0, vega=0.25,
                                spot_vol=1.2, vol_of_vol=2.0)
print("Example 1 (linear-dominated portfolio):", result1['method'])
# Output: "delta_only" (ratio ≈ 0.04)

# Example 2: Short ATM straddle (delta≈0, material gamma/vega)
# delta_pnl ≈ 0 → ratio → ∞ → must use MC
result2 = test_parametric_vs_mc(delta=0.0, gamma=0.5, vega=0.30,
                                spot_vol=1.2, vol_of_vol=2.0)
print("Example 2 (short ATM straddle):", result2['method'])
# Output: "monte_carlo" (ratio → ∞, delta ≈ 0)

# Example 3: Vanilla directional options book (material delta + meaningful gamma/vega)
# delta_pnl = 2.5 * 1.2 = 3.0 ($M)
# gamma_pnl = 0.5 * 0.5 * 1.44 = 0.36 ($M)
# vega_pnl  = 0.20 * 2.0 = 0.40 ($M)
# ratio = (0.36 + 0.40) / 3.0 ≈ 0.25
result3 = test_parametric_vs_mc(delta=2.5, gamma=0.5, vega=0.20,
                                spot_vol=1.2, vol_of_vol=2.0)
print("Example 3 (vanilla options):", result3['method'])
print(f"  Non-linear ratio: {result3['ratio']:.2f}")
print(f"  Delta P&L: ${result3['delta_pnl']:.2f}M")
print(f"  Gamma P&L: ${result3['gamma_pnl']:.2f}M")
print(f"  Vega P&L:  ${result3['vega_pnl']:.2f}M")
# Output: "delta_gamma_vega" (ratio ≈ 0.25)
```

---

### Production Implementation

**Most desks use a tiered approach**:

1. **Screen 1: Fast parametric (delta-only)**
   - Runs every 10 seconds
   - Shows real-time risk
   - Flags positions where gamma/vega > 10% of delta

2. **Screen 2: Full parametric (Δ-Γ-V)**
   - Runs every 1 minute
   - Includes gamma and vega
   - Used for intraday limits monitoring

3. **Screen 3: Monte Carlo**
   - Runs overnight (20 minutes)
   - Full revaluation, most accurate
   - Used for the “official” risk number (policy-dependent)

4. **Stress tests: Always Monte Carlo**
   - Runs weekly or on-demand
   - Large moves (>3σ) require MC
   - Captures barriers, discontinuities

**Alert thresholds**:
- If gamma/vega ratio > 0.20 → flag for daily review
- If gamma/vega ratio > 0.50 → mandatory MC verification
- If barriers within 5% → always use MC

---

**Summary**:

**Delta-only VaR works for**:
- Delta-neutral portfolios
- Small moves (<1σ)
- Linear instruments

**Must use gamma/vega or MC for**:
- ATM options (high gamma/vega)
- Large moves (>2σ, crisis regimes)
- Exotics (barriers, digitals, path-dependent)

**Rule of thumb**: If (gamma×ΔS² + vega×Δσ) / (delta×ΔS) > 10%, don't trust delta-only VaR. Use full parametric or Monte Carlo.

---

<a id="exercise-4"></a>
## Exercise 4: Interpreting Method Differences

*Standalone illustrative example with Historical USD 2.8M / Parametric USD 3.1M / MC USD 3.4M; separate from Exercise 1's numbers.*

**a) Why Parametric (USD 3.1M) > Historical (USD 2.8M)**:
- Parametric uses current vol (~20%); Historical uses average vol (~17%)
- Current regime is elevated; History averages calm + crises
- Historical misses rising regimes

**b) Why Monte Carlo (USD 3.4M) > Parametric (USD 3.1M)**:
- Monte Carlo includes non-linear effects (gamma, vol surface dynamics)
- Parametric normal distribution tails understate tail risk
- MC calibrates to current vol surface; parametric uses point estimates

**c) Which number for different uses**:
- **Intraday monitoring**: Parametric (USD 3.1M)
  - Refreshes every 10 seconds; fast sensitivity analysis
  - Useful for speed; investigate if it diverges materially from a full-reval number
- **End-of-day reporting**: Monte Carlo (USD 3.4M)
  - “Official” full-revaluation number for reporting (policy-dependent)
  - Better accuracy for management decisions
  - Full valuation integrity

**d) Model risk from the 21% gap (Historical USD 2.8M vs Monte Carlo USD 3.4M; (3.4 − 2.8)/2.8 ≈ 21%)**:
1. **Regime risk**: History may underrepresent current volatility
2. **Vol surface risk**: SVI dynamics not in Historical
3. **Tail dependency**: Correlation assumptions under stress
4. **Liquidity risk**: Models assume mid-price exit
5. **Model calibration**: GARCH, copulas, vol-of-vol settings

**Action Plan**:
1. **Investigate Historical window**: 
   - Check if the recent 250 days were unusually calm (vol-index levels low on average; illustrative)
   - Consider extending window to 500 days or using exponential weighting
   - Recalculate with different windows to test sensitivity

2. **Recalibrate if needed**:
   - Recalibrate vol surface model if MC seems high
   - Check for data issues (missing days, bad vol quotes)
   - Validate correlation assumptions

3. **Run 1-year backtests**:
   - Compare predicted VaR vs realized losses
   - Test all three methods over past 250 trading days
   - Calculate breach ratios and average magnitude of exceedances

4. **Document model risk**:
   - The 21% gap between Historical and MC indicates significant model uncertainty
   - Add conservative buffer or use higher of the two for limit-setting
   - Set up regular monitoring to track method convergence/divergence

---

<a id="exercise-5"></a>
## Exercise 5: ES vs VaR — What the Ratio Tells You

**a) ES/VaR = 1.24 interpretation**:
- In 95% of days, losses ≤ USD 5.0M (VaR)
- In the worst 5%, average loss is USD 6.2M (ES)
- Tail loss is ~24% higher than the VaR threshold
- Fat tails; losses in the tail are larger than a normal dist implies

**b) ES/VaR = 1.8 interpretation**:
- Heavy tails
- Tail losses ~80% above VaR
- Implies many small tail events; possible jump/barrier features
- Likely options book; consider EVT to fit tail

**c) Why some frameworks prefer ES over VaR**:
1. **Subadditivity**: ES is sub-additive (and coherent) for distributions with a well-defined conditional tail; for discontinuous loss distributions the standard ES can fail sub-additivity at the boundary, which the expectile-based variant fixes (see §28.1.9)
2. **Full tail**: ES captures tail shape vs only threshold
3. **Tail sensitivity**: ES > VaR at the same confidence level (because it averages the tail)
4. **Crisis relevance**: Tail focus; avoids tail blindness

**d) Two situations where ES provides better information**:
1. **Tail hedges**: Long deep OTM puts
   - VaR ignores tail P&L; ES captures tail protection
   - Insurance value vs premiums
2. **Concentration risk**: Few large downside bets
   - VaR may miss concentrated tail exposure; ES highlights it
   - Better for position sizing and limits

**Production insight**: ES/VaR > 1.5 → review tail model; consider EVT or regime models.

---

<a id="exercise-6"></a>
## Exercise 6: Liquidity-Adjusted VaR (L-VaR)

**Context**: Standard VaR often implicitly assumes liquidation at “model price.” In reality, you pay bid-ask spreads and market impact. L-VaR makes exit costs explicit. This matters most in stressed markets, when spreads widen and depth disappears.

**Given**: Portfolio VaR = USD 3.4M, notional = USD 50M (matching chapter §28.1.7 canonical example)

**Portfolio composition by liquidity tier**:
- Tier 1 (ATM, front month): 40% notional, 1% half-spread
- Tier 2 (±10% strikes, 1-3mo): 35% notional, 3% half-spread  
- Tier 3 (±20% strikes, 3-6mo): 20% notional, 6% half-spread
- Tier 4 (far OTM, exotics): 5% notional, 12% half-spread

**a) Normal-market liquidity cost and L-VaR**:

**Step 1**: Calculate weighted-average liquidity cost per USD 1 notional

For a USD 100 notional portfolio (for calculation purposes):
- Tier 1: 0.40 × USD 100 × 0.01 = USD 0.40
- Tier 2: 0.35 × USD 100 × 0.03 = USD 1.05
- Tier 3: 0.20 × USD 100 × 0.06 = USD 1.20
- Tier 4: 0.05 × USD 100 × 0.12 = USD 0.60

**Total liquidity cost** = USD 0.40 + USD 1.05 + USD 1.20 + USD 0.60 = **USD 3.25 per USD 100 notional**

**Weighted-average spread** = USD 3.25 / USD 100 = **3.25%**

**Step 2**: Apply to actual portfolio

Liquidity cost is paid on the *full* position size you unwind, not on the slice covering the loss. Following chapter §28.1.7: $LC = \sum_i HS_i \cdot |PV_i|$, i.e., the half-spread times position value summed across the book. Aggregating by tier with the weighted average above:

Portfolio notional = USD 50M (chapter §28.1.7):
- **Liquidity cost** $= 50\text{M} \times 0.0325 =$ **USD 1.625M**

**Normal-market L-VaR** = USD 3.4M + USD 1.625M ≈ **USD 5.03M** (~48% above standard VaR)

**Financial Intuition**: Even in normal markets, liquidity adds nearly half your standard VaR when measured honestly against the full unwind cost. This is *not* a second-order overlay — it's first-order whenever spreads are non-trivial. If you breach VaR limits and must exit quickly, you pay these spreads on top of market losses.

**b) Crisis spreads (3× multiplier)**:

In stress, bid-ask spreads can widen by multiples. Model this as a scenario multiplier on your normal-market liquidity haircuts (policy-dependent).

**Crisis spread multiplier**: 3× normal spreads

Crisis liquidity costs (per USD 100 notional):
- Tier 1: 0.40 × USD 100 × (3 × 0.01) = 0.40 × USD 100 × 0.03 = USD 1.20
- Tier 2: 0.35 × USD 100 × (3 × 0.03) = 0.35 × USD 100 × 0.09 = USD 3.15
- Tier 3: 0.20 × USD 100 × (3 × 0.06) = 0.20 × USD 100 × 0.18 = USD 3.60
- Tier 4: 0.05 × USD 100 × (3 × 0.12) = 0.05 × USD 100 × 0.36 = USD 1.80

**Total crisis liquidity cost** = USD 1.20 + USD 3.15 + USD 3.60 + USD 1.80 = **USD 9.75 per USD 100 notional**

**Weighted-average crisis spread** = USD 9.75 / USD 100 = **9.75%**

**Applied to portfolio (full unwind cost)**:
- Liquidity cost crisis = USD 50M × 0.0975 = **USD 4.875M**

**Crisis L-VaR** = USD 3.4M + USD 4.875M ≈ **USD 8.28M** (~144% above standard VaR; ~65% above normal-market L-VaR of USD 5.03M)

**Key insight**: Liquidity dominates in stress. Even if market VaR is unchanged, L-VaR can rise materially when spreads triple, because exit costs themselves become the larger component.

**c) Plain-language explanation (non-quant)**:

**Standard VaR**: "If the market moves against me tomorrow, I expect to lose no more than USD 3.4M with 95% confidence."

**Liquidity cost**: "Even if the market doesn't move, I'll pay USD 1.625M (normal) to USD 4.875M (crisis) in bid-ask spreads to unwind the full USD 50M book."

**L-VaR**: "My total risk exposure is USD 5.03M (normal) to USD 8.28M (crisis), combining market moves and the full-unwind exit cost."

**Real-world analogy**: Think of selling a house worth USD 500K:
- **VaR** = Market risk: If housing market drops 10%, you lose USD 50K in value
- **Liquidity cost** = Transaction cost: Real estate agent fees, closing costs ≈ 5-6% on the full USD 500K = USD 25-30K
- **L-VaR** = Total exposure: USD 50K market loss + USD 30K full-sale exit cost = USD 80K total

In stressed conditions, positions showing small mark-to-market profits can become losses when you try to unwind—because spreads and impact eat through gains.

**Python Implementation**:

```python
import numpy as np

def compute_liquidity_adjusted_var(standard_var, portfolio_notional, 
                                   tier_weights, tier_spreads, 
                                   crisis_multiplier=1.0):
    """
    Compute Liquidity-Adjusted VaR (L-VaR)
    
    Parameters:
    -----------
    standard_var : float
        Standard VaR (e.g., USD 3.4M)
    portfolio_notional : float
        Total portfolio notional (e.g., USD 50M)
    tier_weights : array
        Weight of notional in each liquidity tier [0.40, 0.35, 0.20, 0.05]
    tier_spreads : array
        Half-spread for each tier [0.01, 0.03, 0.06, 0.12]
    crisis_multiplier : float
        Spread multiplier for crisis (e.g., 3.0)
    
    Returns:
    --------
    l_var : float
        Liquidity-adjusted VaR
    liquidity_cost : float
        Liquidity cost component (HS × notional, summed across tiers per §28.1.7)
    """
    # Step 1: Calculate weighted-average spread
    tier_spreads_adj = np.array(tier_spreads) * crisis_multiplier
    weighted_spread = np.sum(np.array(tier_weights) * tier_spreads_adj)
    
    # Step 2: Apply to full notional (chapter §28.1.7 convention: LC = HS · |PV|)
    # Liquidity cost is paid on every contract you unwind, not on a slice equal to VaR.
    liquidity_cost = portfolio_notional * weighted_spread
    
    # Step 3: Compute L-VaR
    l_var = standard_var + liquidity_cost
    
    return l_var, liquidity_cost

# Example usage:
standard_var = 3.4e6  # USD 3.4M
portfolio_notional = 50e6  # USD 50M (matches chapter §28.1.7 canonical example)
tier_weights = [0.40, 0.35, 0.20, 0.05]
tier_spreads = [0.01, 0.03, 0.06, 0.12]

# Normal market
l_var_normal, liq_cost_normal = compute_liquidity_adjusted_var(
    standard_var, portfolio_notional, tier_weights, tier_spreads, 
    crisis_multiplier=1.0
)
print(f"Normal L-VaR: ${l_var_normal/1e6:.2f}M (liquidity cost: ${liq_cost_normal/1e6:.2f}M)")
# Output: Normal L-VaR: USD 5.03M (liquidity cost: USD 1.625M)

# Crisis market
l_var_crisis, liq_cost_crisis = compute_liquidity_adjusted_var(
    standard_var, portfolio_notional, tier_weights, tier_spreads, 
    crisis_multiplier=3.0
)
print(f"Crisis L-VaR: ${l_var_crisis/1e6:.2f}M (liquidity cost: ${liq_cost_crisis/1e6:.2f}M)")
# Output: Crisis L-VaR: USD 8.28M (liquidity cost: USD 4.875M)
```

**Production insight**: L-VaR can be slightly higher than standard VaR in calm markets and materially higher in stress. Always show both numbers (and the assumptions behind the liquidity haircuts) so traders understand both market risk and exit costs.

---

<a id="exercise-7"></a>
## Exercise 7: Liquidation Horizons and 10-Day VaR

**When to shift from 1-day to 10-day VaR**:

**Shift to 10-day VaR when**:
1. **Liquidation time >1 day**: For positions that need 10+ days to exit
2. **Governance requires multi-day horizons**: limits/capital/risk appetite may be defined at a multi-day horizon (policy-dependent)
3. **Stress testing**: assess extended scenario risk
4. **Capital allocation / planning**: multi-day views help avoid hidden horizon mismatch

**Counterarguments**:
- Daily decisions prefer 1-day
- 10-day understates near-term risk vs rapid deleveraging
- Balance 1-day limit versus 10-day tolerance

**Practical**:
- Tier 1/2: 1-day (liquid), Tier 3: 5-day, Tier 4: 10-day
- Hybrid: diversified portfolios use shorter; concentrated/illiquid use longer

**Including deterministic theta in VaR**:

**NO - Do not include theta in VaR** (production view)
- VaR targets stochastic risk; theta is deterministic carry
- Mixing makes rolling windows inconsistent
- If included, theta shifts the P&L distribution; the sign depends on whether you are long or short options
- Separating risk and carry clarifies hedging

Following §28.1.8: `VaR_with_carry = max(0, VaR_stochastic − Θ·h)`. For long-option books Θ < 0 → VaR rises by |Θ|·h; for short-option books Θ > 0 → VaR falls, which is why some firms report stochastic-only VaR to avoid implicit credit for time decay.

**Alternative view**:
- YES if “expected loss” is required (VaR + carry)
- Adjusts risk by carry; less pure
- Use “VaR with carry” as an add-on report

**Conclusion**: 
- For risk: exclude deterministic theta; use 10-day VaR with only stochastic components
- For capital/planning: show carry separately
- Some teams report both “stochastic-only VaR” and “VaR + carry” depending on governance needs

---

<a id="exercise-8"></a>
## Exercise 8: Multi-Horizon Scaling for Options

**Context**: Many governance frameworks use multi-day horizons (often 10 days). Naive scaling (VaR\_{10d} = VaR\_{1d} × √10) is a linear-i.i.d approximation and can be unreliable for options.

**Given**: 
- 1-day VaR = USD 4.0M
- **Variance** composition by risk factor (per chapter):
  - Delta: 68% of variance → $\sqrt{0.68}\times 4 \approx$ **USD 3.30M**
  - Gamma: 20% of variance → $\sqrt{0.20}\times 4 \approx$ **USD 1.79M**
  - Vega:  12% of variance → $\sqrt{0.12}\times 4 \approx$ **USD 1.39M**
- Quadrature check: $\sqrt{3.30^2 + 1.79^2 + 1.39^2} \approx \sqrt{16.0} \approx$ USD 4.0M ✓

**a) Naive √10 scaling**:

Assumes all risk factors scale like Brownian motion (variance grows linearly with time):

$$
\mathrm{VaR}_{10d}^{\mathrm{naive}} = \mathrm{VaR}_{1d} \times \sqrt{10}
$$

**Calculation**:
- 10-day VaR = USD 4.0M × √10 = USD 4.0M × 3.162 = **USD 12.65M**

**Why this is wrong for options**: Options have non-linear P&L (gamma) and vol mean-reversion (vega), so √10 scaling overcounts or undercounts depending on portfolio composition.

---

**b) Options-adjusted approach (chapter §28.1.8 prescription)**:

Scale each component by its appropriate horizon law and recombine in quadrature:
- **Delta** scales like $\sqrt{h}$ (i.i.d. assumption).
- **Gamma** scales like $\sqrt{h}$ as a **placeholder heuristic** (chapter §28.1.8: actual horizon scaling for the gamma/convexity term is model- and rehedging-dependent; validate vs path simulation).
- **Vega** scales like $\sqrt{h} \cdot \rho^{h/2}$ with vol-persistence $\rho = 0.9$ (mean-reverting vol dampens the long-horizon vega risk).

With $h = 10$ (so $\sqrt{h} \approx 3.162$ and $\rho^{h/2} = 0.9^5 \approx 0.590$):

$$
\mathrm{VaR}_{\Delta,10d} = 3.30 \cdot \sqrt{10} \approx \text{USD } 10.43\text{M}
$$

$$
\mathrm{VaR}_{\Gamma,10d} = 1.79 \cdot \sqrt{10} \approx \text{USD } 5.66\text{M}
$$

$$
\mathrm{VaR}_{V,10d} = 1.39 \cdot \sqrt{10} \cdot 0.9^5 \approx \text{USD } 2.59\text{M}
$$

Aggregate in quadrature (assuming independent components):

$$
\mathrm{VaR}_{10d}^{\mathrm{adj}} = \sqrt{10.43^2 + 5.66^2 + 2.59^2} \approx \sqrt{147.5} \approx \text{USD } 12.15\text{M}
$$

**Gap vs naive**: $(12.65 - 12.15) / 12.65 \approx 4$ percent. The vega-persistence factor is the main driver of the gap; the gamma component (scaled at $\sqrt{h}$ here) does not contribute to the gap by itself in this prescription.

If you need to go further than this analytic shortcut, the production answer is to compute the 10-day risk measure directly:

1. Simulate 10-day paths for spot and vol (with mean reversion / stochastic vol).
2. Revalue the portfolio at the horizon (and decide whether carry/theta is included).
3. Compute the 10-day loss distribution and take the 95% quantile.

---

**c) Why does (b) usually come out below (a)? Under what assumption do they coincide?**

**(b) is usually smaller than (a)** because vega persistence $\rho \lt 1$ shrinks the vega component by $\rho^{h/2}$, while delta and gamma scale identically under $\sqrt{h}$ in both approaches. The vega term is the only one that gets dampened in (b), so the adjusted total falls below the naive total by exactly the vega gap.

**They coincide when $\rho = 1$** (no vol mean-reversion) — in that limit $\rho^{h/2} = 1$ and the vega term scales as plain $\sqrt{h}$, matching (a) component-by-component. They also coincide when the vega share is zero (pure delta/gamma book).

**Additional context — when to trust each**:

"Adjusted vs naive" can go either direction in general. It depends on portfolio convexity (gamma), vol dynamics/mean reversion (vega), carry/theta conventions, and whether rehedging is modeled.

**When results are close to $\sqrt{h}$**:
- Approximately linear portfolios (delta-dominated)
- i.i.d.-like risk-factor assumptions over the horizon
- Carry/theta excluded (or negligible)
- Persistence $\rho$ near 1 (slow vol mean-reversion)

**When $\sqrt{h}$ is unreliable**:
- High gamma books, path-dependent payoffs, barrier proximity
- Material vega + strongly mean-reverting volatility ($\rho$ well below 1)
- Illiquidity and horizon mismatch (liquidation takes multiple days)

**Implementation sketch (recommended)**: compute horizon VaR directly via path simulation + revaluation.

```python
def var_at_horizon(portfolio, market, horizon_days, n_sims, model):
    # 1) simulate risk factors for horizon_days (spot/vol/rates/corr per model)
    # 2) revalue portfolio at horizon (and apply your carry/theta convention)
    # 3) compute loss distribution and return quantile
    return var_horizon
```

---

<a id="exercise-9"></a>
## Exercise 9: Volatility Forecast Integration (GARCH)

**a) Multi-step GARCH forecasts vs √10 scaling**:

**Naive √10 scaling**:
- Uses today’s vol; assumes constant forward
- Overstates long-horizon risk

**Multi-step GARCH**:
- Forecasts mean-reverting vol across horizons
- Lower, more accurate long-horizon risk

**Example**:
- Today: 1-day vol $\sigma_0 = 1.5$ percent, long-run mean vol $\theta \approx 1.0$ percent (so long-run variance $\theta^2 \approx 1.0$ percent squared), 40-day half-life $\Rightarrow$ persistence $(\alpha+\beta) \approx 0.5^{1/40} \approx 0.983$.
- **Conditional 1-day-ahead forecasts** (mean-reverting toward $\theta$ from above): $\sigma_{t+1} \approx 1.49$, $\sigma_{t+10} \approx 1.43$, $\sigma_{t+40} \approx 1.28$ (units: percent). *These are forecasts of single-day vol at each future date — not cumulative.* Since $\sigma_0 \gt \theta$, the conditional vol mean-reverts to $\theta$ **from above** and stays strictly above $\theta = 1.0$ percent at every horizon.
- **10-day cumulative vol** (the load-bearing quantity for VaR scaling):

$$
\sigma_{[0,10]} = \sqrt{\sum_{k=1}^{10} \sigma^2_{t+k}}, \quad \sigma^2_{t+k} \approx \theta^2 + (\alpha+\beta)^k (\sigma_0^2 - \theta^2)
$$

Plugging in: $\sigma_{[0,10]}^2 \approx 10 \cdot \theta^2 + (\sigma_0^2 - \theta^2) \cdot \sum_{k=1}^{10} 0.983^k \approx 10 \cdot 1.0 + 1.25 \cdot 9.11 \approx 21.4$ (units: percent squared). So $\sigma_{[0,10]} \approx \sqrt{21.4} \approx 4.63$ percent, vs naive $\sqrt{10}\cdot 1.5 \approx 4.74$ percent.

**Conceptual difference**:
- √10: No information about reversions; treats vol as constant.
- GARCH: Sums conditional forecasts; mean reversion gives a *slightly* lower cumulative vol because elevated vol decays toward the mean over the horizon.

**Impact on VaR** (scales proportional to vol):
- Naive √10: 10-day VaR ≈ USD 12.65M
- GARCH: 10-day VaR ≈ USD 12.65M × (4.63 / 4.74) ≈ USD 12.35M (~2-3% lower)

**Common pitfall**: Confusing the day-10 *conditional* vol forecast (~1.2%) with the *cumulative* 10-day vol (~4.6%). Cumulative vol must always exceed the largest single-day vol along the path — a 10-day cumulative vol below the 1-day vol is impossible.

**b) Conservative limit: upper or lower CI?**
- **Upper bound** is more conservative
- Builds in uncertainty; typical U = E + 2×SE
- Example: central vol forecast 1.2%, upper-bound 1.5%; 10-day VaR using upper-bound vol = 4.0 × (1.5/1.2) × √10 ≈ USD 15.8M (~25% higher than central VaR of ~12.65M).

**When to use**:
- Risk limits: upper bound
- Capital: upper bound
- Hedge costs: lower bound

**Production**: Use central GARCH for backtests and monitoring; upper for limits/capital.

---

<a id="exercise-10"></a>
## Exercise 10: Vol Surface Dynamics — Sticky-Delta vs Sticky-Strike

**Scenario**: SPX -3%, vol +10 points, short OTM puts

**Which is more conservative (higher VaR)?**

**Sticky-Strike assumption** (more conservative for short OTM puts):
- Vol at each strike stays constant under spot moves, then the +10 vol shift adds *on top* of that strike-vol level.
- Example: 90 strike has vol 25% pre-shock → stays 25% under spot move → becomes 35% after +10 vol shift.
- Under -3% spot the short put loses (puts gain intrinsic + time value as spot drops); the +10 vol shift adds a further loss equal to (position vega) × 10.

**Sticky-Delta assumption** (less conservative):
- Vol at each moneyness stays constant. As spot drops -3%, the 90 strike's moneyness rises from 90% to 92.8%, so under sticky-delta its vol slides down the skew (e.g., to ~23%) — *then* the +10 shift applies on top → vol becomes ~33%.
- Under -3% spot the short put loses, but less than sticky-strike because skew-softening shaves some vol off the strike-level vol. The +10 vol shift adds a slightly smaller vega loss because the underlying vol level is now ~2 points lower.

**P&L mechanism (short OTM puts, e.g., 90% strike)**:

**Initial**:
- Spot = 100, Strike = 90, Moneyness = 90%
- Put vol = 25%, Price = USD 2.50 (example), position vega ≈ -USD 0.15 per +1 vol pt (short put ⇒ negative vega)

**After -3% spot AND +10 vol pts** (full scenario):
- Spot = 97, Strike = 90, Moneyness = 92.8%

The combined shock decomposes as:

$$
\mathrm{PnL}_{\mathrm{total}} = \underbrace{\Delta S_{\mathrm{pnl}}}_{\text{spot}} + \underbrace{\Delta\sigma_{\mathrm{pnl}}}_{\text{+10 vol shift}} + \underbrace{\tfrac{1}{2}\Gamma_{\mathrm{pnl}}}_{\text{convexity}} + \text{(cross-Greeks: vanna/volga)}
$$

**Sticky-Strike (vol at strike 90 stays 25% + 10 = 35%)**:
- ΔS_pnl ≈ -USD 0.80 per option (short put loses on spot drop)
- Δσ_pnl ≈ -USD 1.50 per option (+10 vol × vega 0.15)
- **Total ≈ -USD 2.30 per option**; vega term dominates.

**Sticky-Delta (vol at 92.8% moneyness slides to 23% + 10 = 33%)**:
- ΔS_pnl ≈ -USD 0.60 per option (smaller spot loss; skew-softening relieves some vol on the strike)
- Δσ_pnl ≈ -USD 1.40 per option (+10 vol × effective vega ~0.14; vega scales roughly with √(vol·T), so a ~2 vol-pt level slide from 25% to 23% trims vega by ~4%, from 0.15 to ~0.14)
- **Total ≈ -USD 2.00 per option**; vega term still dominates.

*(Numbers above incorporate the +10 vol shift via approximate vega. Exact option-pricing recomputation would require a full vol-surface model; we keep the dollar magnitudes illustrative. The load-bearing point is that sticky-strike loss > sticky-delta loss for a short-OTM-put book, and that **vega — not delta — drives the loss** once a meaningful vol shock is on the table.)*

**Analysis**:
- Sticky-strike: vol stays high at the strike → bigger vega loss on the +10 shift → larger total loss.
- More conservative; used for limit setting.
- Sticky-delta: skew softening pre-trims the vol level → smaller vega loss → less conservative; more realistic in calm regimes.

**When to use**:
- **Regulatory/limits**: Sticky-strike
- **Crisis**: Sticky-delta
- **Sensitivity**: Test both and use the worse outcome

---

## Summary of Key Insights from Exercises 1-10

**Method selection**:
- Parametric for speed; Monte Carlo for accuracy
- Triangulate for validation

**Historical simulation**:
- Exponential weighting adapts faster
- Longer windows are more stable; shorter are more responsive

**Parametric limitations**:
- Linear portfolios: delta-only often sufficient
- Options: gamma/vega or MC required

**Method differences**:
- Historical < Parametric < MC common; interpret gaps as model risk

**ES vs VaR**:
- ES/VaR ratio reflects tail severity
- FRTB ES for capital

**Liquidity adjustment**:
- L-VaR = VaR + liquidity cost
- Crisis spreads ~3× normal

**Time horizons**:
- Options-adjusted scaling < naive √10
- GARCH mean reversion reduces long-horizon VaR

**Vol surface dynamics**:
- Sticky-strike conservative; sticky-delta realistic
- Test both for stress limits

---

**End of Solutions for Exercises 1-10**

**📚 [→ Solutions Part B (Exercises 11-15)](ch28_solutions_b.md) | [→ Solutions Part C (Exercises 16-20)](ch28_solutions_c.md)**

**📋 [← Back to Chapter 28](../chapters/ch28_portfolio_risk_and_scenario_engine.md) | [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md)**
