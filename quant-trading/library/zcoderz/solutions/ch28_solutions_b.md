# Chapter 28 Solutions - Part B: Scenarios, Attribution, Validation & Regulation (Exercises 11-15)

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [← Back to Chapter 28](../chapters/ch28_portfolio_risk_and_scenario_engine.md) | [← Part A (Exercises 1-10)](ch28_solutions_a.md) | [→ Part C (Exercises 16-20)](ch28_solutions_c.md)**

> **Scope note (important)**: Numerical values, “typical” levels, and any regulatory-framework mentions in these solutions are **illustrative**. Use them to learn the workflow; verify parameters, horizons, and validation criteria against your institution’s spec (and current rules) before applying in production.

## Navigation
**Back to Chapter**: [Chapter 28: Portfolio Risk & Scenario Engine →](../chapters/ch28_portfolio_risk_and_scenario_engine.md)  
**Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)  
**Part A**: [Solutions (Exercises 1-10) →](ch28_solutions_a.md)  
**Part C**: [Advanced Solutions (Exercises 16-20) →](ch28_solutions_c.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 11: Spot Scenario Grid with Asymmetry](#exercise-11)
- [Exercise 12: Vol Level and Term Structure Shocks](#exercise-12)
- [Exercise 13: Skew Stress — Put Spread Sensitivity](#exercise-13)
- [Exercise 14: Copulas and Tail Dependence](#exercise-14)
- [Exercise 15: Correlation Breakdown](#exercise-15)

---


## 🎯 Learning Path Overview

These solutions cover advanced risk management topics that separate production-grade systems from academic exercises:

1. **Scenario Design** (Exercises 11-13): Build realistic stress scenarios for spot, vol, and skew
2. **Dependence Modeling** (Exercises 14-15): Understand copulas and correlation breakdown

**Note**: Exercises 16-20 (Risk Attribution, Model Validation, and Regulatory Compliance) are covered in [Part C](ch28_solutions_c.md).

Each solution includes:
- **💡 Intuitive Explanation**: Why this matters and how it works
- **🔧 Step-by-Step Solution**: Complete mathematical and conceptual walkthrough
- **📊 Real-World Context**: Concrete financial applications
- **📚 Cross-References**: Links to relevant chapter sections
- **⚠️ Common Pitfalls**: Mistakes to avoid

---

## Scenarios and Dependence (Exercises 11-15)

<a id="exercise-11"></a>
### Exercise 11: Spot Scenario Grid with Asymmetry

**💡 The Problem**: You're designing stress scenarios for an SPX options portfolio. A symmetric grid (equal up/down moves) misses the reality of equity markets: crashes happen faster than rallies.

**📚 Cross-References**: Section 28.2 (Scenario Library Design), Section 28.2.1 (Spot Shock Scenarios)

**Solution**

#### Step 1: Construct the 10-Scenario Grid

For SPX centered at 4000, we design:

**Downside Scenarios** (6 scenarios):
- **-3σ**: -2.82% → SPX 3887 (extreme daily move)
- **-2σ**: -1.88% → SPX 3925 (bad day)
- **-1σ**: -0.94% → SPX 3962 (normal bad day)
- **-5%**: -5.0% → SPX 3800 (large down-day stress; illustrative)
- **-10%**: -10.0% → SPX 3600 (severe crash-day stress; illustrative)
- **-20%**: -20.0% → SPX 3200 (extreme stress; illustrative)

**Base Case** (1 scenario):
- **0%**: 0% → SPX 4000 (unchanged, theta decay)

**Upside Scenarios** (3 scenarios):
- **+1σ**: +0.94% → SPX 4038 (normal good day)
- **+2σ**: +1.88% → SPX 4075 (strong rally)
- **+3σ**: +2.82% → SPX 4113 (extreme rally)

**Assumptions**:
- Annual volatility: 15% (illustrative)
- Daily volatility: 15% / √252 ≈ 0.94%
- 1σ move = 0.94%, 2σ = 1.88%, 3σ = 2.82%

**Complete Grid**:

| Scenario | SPX Move | New SPX Level | Type |
|----------|----------|---------------|------|
| -20%     | -20.0%   | 3200          | Extreme stress |
| -10%     | -10.0%   | 3600          | Crisis |
| -5%      | -5.0%    | 3800          | Crash |
| -3σ      | -2.82%   | 3887          | Extreme down |
| -2σ      | -1.88%   | 3925          | Bad day |
| -1σ      | -0.94%   | 3962          | Normal down |
| 0%       | 0%       | 4000          | Base |
| +1σ      | +0.94%   | 4038          | Normal up |
| +2σ      | +1.88%   | 4075          | Strong rally |
| +3σ      | +2.82%   | 4113          | Extreme up |

#### Step 2: Why Asymmetry is Appropriate

**1. Equity Market Skew**
- **Empirical pattern**: Equity returns often exhibit negative skewness—large downside moves are more abrupt than large upside moves
- **Options pricing reflects this**: OTM puts trade at higher implied vol than OTM calls (vol skew)

**2. Risk Management Focus**
- **Options traders worry more about downside**: 
  - Short puts (premium collection) have unlimited downside
  - Long puts (portfolio insurance) gain value in crashes
  - Implied vol often rises when spot falls (negative spot–vol relationship), amplifying losses for short-vol books
- **Upside risk is limited**: Your worst case is missing profits, not catastrophic loss

**3. Governance / Policy Context**
- In many institutions, stress testing is an explicit governance requirement (internal and/or regulatory).
- Asymmetric grids are a practical way to ensure you stress the downside tail that dominates option risk.

**4. Historical Evidence (qualitative)**
- Equity indices have experienced multi-sigma down moves and multi-week drawdowns.
- The precise magnitudes depend on the market and sampling convention; the design takeaway is to include scenarios beyond ±3σ on the downside.

**5. Portfolio Impact Asymmetry**
- **Downside scenarios**: Gamma hurts (short gamma), vega helps (long vega typically)
- **Upside scenarios**: Limited gamma risk, vega decay
- More downside scenarios help identify gamma/vega interactions

#### Production Implementation

```python
import numpy as np

def construct_asymmetric_scenario_grid(spot_current=4000, annual_vol=0.15):
    """
    Construct 10-scenario grid with asymmetry for equity options stress testing.
    
    Asymmetric design (6 down, 3 up) reflects equity market reality:
    - Crashes happen faster than rallies (negative skew)
    - Risk management focuses on downside protection
    - Governance processes emphasize adverse scenarios
    
    Args:
        spot_current: Current spot level (e.g., SPX 4000)
        annual_vol: Annual volatility (e.g., 15% for SPX)
    
    Returns:
        Dictionary of scenarios with move percentages and new spot levels
        
    """
    # Convert annual vol to daily: σ_daily = σ_annual / √252
    # Assumption: 252 trading days per year
    daily_vol = annual_vol / np.sqrt(252)  # ≈ 0.0094 for 15% annual
    
    scenarios = {
        # Downside scenarios (6 total) - emphasize tail risk
        # Extreme stress scenarios (illustrative magnitudes)
        '-20%': {
            'move_pct': -20.0, 
            'spx_level': spot_current * 0.80,
            'note': 'Extreme stress (illustrative)'
        },
        '-10%': {
            'move_pct': -10.0, 
            'spx_level': spot_current * 0.90,
            'note': 'Severe crash-day stress (illustrative)'
        },
        '-5%': {
            'move_pct': -5.0, 
            'spx_level': spot_current * 0.95,
            'note': 'Large down-day stress (illustrative)'
        },
        # Statistical moves based on daily volatility
        '-3σ': {
            'move_pct': -3 * daily_vol * 100, 
            'spx_level': spot_current * (1 - 3*daily_vol),
            'note': 'Extreme daily move (~3σ, ~0.13% one-sided under Normal)'
        },
        '-2σ': {
            'move_pct': -2 * daily_vol * 100, 
            'spx_level': spot_current * (1 - 2*daily_vol),
            'note': 'Bad day (~2σ, ~2.3% one-sided under Normal)'
        },
        '-1σ': {
            'move_pct': -1 * daily_vol * 100, 
            'spx_level': spot_current * (1 - 1*daily_vol),
            'note': 'Normal bad day (~1σ, ~16% one-sided under Normal)'
        },
        
        # Base case: no movement (theta decay dominates)
        '0%': {
            'move_pct': 0.0, 
            'spx_level': spot_current,
            'note': 'Unchanged (tests pure theta decay)'
        },
        
        # Upside scenarios (3 total) - limited, reflects market asymmetry
        '+1σ': {
            'move_pct': +1 * daily_vol * 100, 
            'spx_level': spot_current * (1 + 1*daily_vol),
            'note': 'Normal rally (~1σ, ~16% one-sided under Normal)'
        },
        '+2σ': {
            'move_pct': +2 * daily_vol * 100, 
            'spx_level': spot_current * (1 + 2*daily_vol),
            'note': 'Strong rally (~2σ, ~2.3% one-sided under Normal)'
        },
        '+3σ': {
            'move_pct': +3 * daily_vol * 100, 
            'spx_level': spot_current * (1 + 3*daily_vol),
            'note': 'Extreme rally (~3σ, ~0.13% one-sided under Normal)'
        },
    }
    
    return scenarios

# Usage example
grid = construct_asymmetric_scenario_grid(spot_current=4000, annual_vol=0.15)

print("Asymmetric Scenario Grid (SPX @ 4000, σ=15% annual):")
print("=" * 70)
for name, scenario in grid.items():
    print(f"{name:6s}: SPX {scenario['spx_level']:7.0f} "
          f"({scenario['move_pct']:+6.2f}%)  - {scenario['note']}")
```

**Output**:
```
Asymmetric Scenario Grid (SPX @ 4000, σ=15% annual):
======================================================================
-20%  : SPX    3200 (-20.00%)  - Extreme stress (illustrative)
-10%  : SPX    3600 (-10.00%)  - Severe crash-day stress (illustrative)
-5%   : SPX    3800 ( -5.00%)  - Large down-day stress (illustrative)
-3σ   : SPX    3887 ( -2.82%)  - Extreme daily move (~3σ, ~0.13% one-sided under Normal)
-2σ   : SPX    3925 ( -1.88%)  - Bad day (~2σ, ~2.3% one-sided under Normal)
-1σ   : SPX    3962 ( -0.94%)  - Normal bad day (~1σ, ~16% one-sided under Normal)
0%    : SPX    4000 ( +0.00%)  - Unchanged (tests pure theta decay)
+1σ   : SPX    4038 ( +0.94%)  - Normal rally (~1σ, ~16% one-sided under Normal)
+2σ   : SPX    4075 ( +1.88%)  - Strong rally (~2σ, ~2.3% one-sided under Normal)
+3σ   : SPX    4113 ( +2.82%)  - Extreme rally (~3σ, ~0.13% one-sided under Normal)
```

**Key Takeaways**:
- **Asymmetric grids (6 down, 3 up)** match equity market reality—crashes happen faster than rallies
- **More downside scenarios** help identify gamma/vega risk interactions in tail events
- **Extreme scenarios (-10%, -20%)** test crisis resilience beyond statistical assumptions
- **Governance**: Stress testing often requires explicit adverse scenarios; verify your institution’s spec
- **Financial intuition**: Options traders worry more about downside—short puts have unlimited risk, long puts are portfolio insurance

---

<a id="exercise-12"></a>
### Exercise 12: Vol Level and Term Structure Shocks

**💡 The Problem**: Volatility doesn't move uniformly. During crises, short-dated vol spikes more than long-dated (term structure flattening). During recovery, long-dated vol rises while short-dated normalizes (steepening). A long vega short-dated book reacts differently to each scenario.

**📚 Cross-References**: Section 28.2.2 (Volatility Level Scenarios) — see "Term Structure Shifts" sub-section

**Solution**

#### Step 1: Construct Three Vol Scenarios

**Scenario A: Parallel +10** (All tenors rise equally)
- 30d vol: base + 10 points
- 90d vol: base + 10 points  
- 180d vol: base + 10 points
- **Interpretation**: Market-wide fear increase (all maturities equally affected)

**Scenario B: Crisis Flattening** (Front spikes, back rises modestly)
- 30d vol: base + 30 points
- 90d vol: base + 20 points
- 180d vol: base + 12 points
- **Interpretation**: Immediate crisis (short-term panic, long-term less affected)

**Scenario C: Recovery Steepening** (Back rises, front stable)
- 30d vol: base + 5 points (minimal change)
- 90d vol: base + 12 points
- 180d vol: base + 18 points
- **Interpretation**: Recovery phase (near-term calm, long-term uncertainty remains)

**Example with Base Vols**:
- Base 30d: 20%
- Base 90d: 22%
- Base 180d: 24%

**Scenario Grid**:

| Scenario | 30d Vol | 90d Vol | 180d Vol | Term Structure Change |
|----------|---------|---------|----------|----------------------|
| Base     | 20%     | 22%     | 24%      | Steep (+4pts spread) |
| A: Parallel +10 | 30% | 32% | 34% | Steep (+4pts, maintained) |
| B: Crisis Flatten | 50% | 42% | 36% | Inverted (-14pts) |
| C: Recovery Steepen | 25% | 34% | 42% | Very steep (+17pts) |

#### Step 2: P&L Impact Ranking for Short-Dated Long Vega Book

**Book Characteristics**:
- **Long vega**: Portfolio gains when vol rises
- **Short-dated**: Mostly 0-30d options (high vega sensitivity to front-month vol)

**P&L Calculation Logic**:
- P&L ≈ Σ (vega_position × Δvol)
- Short-dated book: 70% vega in 30d bucket, 20% in 90d, 10% in 180d

**Ranking (Best → Worst P&L)**:

**1. Scenario B: Crisis Flattening** (BEST P&L)
- 30d: +30 points × 70% vega = **+21.0 units**
- 90d: +20 points × 20% vega = +4.0 units
- 180d: +12 points × 10% vega = +1.2 units
- **Total P&L impact: +26.2 units** (highest)
- **Why best**: Front-month vol spikes +30pts (where 70% of vega is concentrated)

**2. Scenario A: Parallel +10** (MIDDLE)
- 30d: +10 points × 70% vega = +7.0 units
- 90d: +10 points × 20% vega = +2.0 units
- 180d: +10 points × 10% vega = +1.0 units
- **Total P&L impact: +10.0 units** (moderate)
- **Why middle**: Uniform +10pts across all tenors (book benefits evenly)

**3. Scenario C: Recovery Steepening** (WORST P&L)
- 30d: +5 points × 70% vega = **+3.5 units** (low impact on front)
- 90d: +12 points × 20% vega = +2.4 units
- 180d: +18 points × 10% vega = +1.8 units
- **Total P&L impact: +7.7 units** (lowest)
- **Why worst**: Front-month vol barely moves (+5pts), but that's where 70% of vega is

#### Step 3: Explanation of Drivers

**Key Insight**: Short-dated long vega books are **front-month vol plays**.

**Scenario B (Best)**:
- **Driver**: Front-month vol spike (+30pts) directly impacts where vega is concentrated
- **Real-world (qualitative)**: In acute crises, front-end implied vol can spike dramatically
- **Portfolio behavior**: Short-dated options become expensive (high IV), long vega book gains value

**Scenario A (Middle)**:
- **Driver**: Uniform vol increase benefits all tenors equally
- **Real-world (qualitative)**: In slower regime shifts, vol can drift upward across the curve
- **Portfolio behavior**: All options gain value, but impact diluted across tenors

**Scenario C (Worst)**:
- **Driver**: Back-month vol rises, but front-month stays low (where vega is)
- **Real-world (qualitative)**: In recoveries, front-end vol can normalize faster than long-dated uncertainty
- **Portfolio behavior**: Front options don't benefit much, back options do (but portfolio has little back-month vega)

#### Production Code

```python
def compute_vol_scenario_impact(portfolio_vega_weights, vol_scenario):
    """
    Compute P&L impact of volatility term structure scenarios on portfolio.
    
    Key insight: Portfolio P&L = Σ(vega_i × Δσ_i) across tenors
    - Short-dated books: front-month vol moves dominate
    - Long-dated books: back-month vol moves matter more
    
    Args:
        portfolio_vega_weights: Dict of vega weights by tenor (must sum to 1.0)
            Example: {'30d': 0.70, '90d': 0.20, '180d': 0.10}
            Interpretation: 70% of vega sensitivity is in 30-day options
        
        vol_scenario: Dict of vol shocks by tenor (in vol points, not %)
            Example: {'30d': +30, '90d': +20, '180d': +12}
            Interpretation: 30d vol rises by 30 points (e.g., 20% → 50%)
    
    Returns:
        Total P&L impact (in vega-adjusted units)
        Positive = profit for long vega, loss for short vega
        
    """
    total_impact = 0.0
    impact_breakdown = {}  # Track contribution by tenor for diagnostics
    
    for tenor, vega_weight in portfolio_vega_weights.items():
        # Get vol shock for this tenor (default to 0 if not specified)
        vol_shock = vol_scenario.get(tenor, 0)
        
        # P&L contribution = vega weight × vol shock
        # Interpretation: If 70% of vega is in 30d and 30d vol rises by 30pts,
        # contribution = 0.70 × 30 = 21 units
        impact = vega_weight * vol_shock
        impact_breakdown[tenor] = impact
        total_impact += impact
    
    return total_impact, impact_breakdown

# Example: Short-dated long vega book (illustrative front-month concentration)
# Vega distribution: heavily concentrated in near-term expiries
vega_weights = {
    '30d': 0.70,   # 70% of vega exposure in front month (short-dated options)
    '90d': 0.20,   # 20% in quarterly expiry
    '180d': 0.10   # 10% in longer-dated hedges
}

# Three vol scenarios with different term structure impacts
scenarios = {
    'A: Parallel +10': {
        '30d': 10, '90d': 10, '180d': 10,
        'description': 'Market-wide fear increase (all maturities affected equally)'
    },
    'B: Crisis Flatten': {
        '30d': 30, '90d': 20, '180d': 12,
        'description': 'Acute stress (front-end vol spike)'
    },
    'C: Recovery Steepen': {
        '30d': 5, '90d': 12, '180d': 18,
        'description': 'Recovery phase (near-term calm, long-term uncertainty)'
    },
}

print("Vol Scenario Impact Analysis (Short-Dated Long Vega Book)")
print("=" * 80)
print(f"Portfolio Vega Weights: 30d={vega_weights['30d']:.0%}, "
      f"90d={vega_weights['90d']:.0%}, 180d={vega_weights['180d']:.0%}")
print("=" * 80)

# Analyze each scenario
results = []
for name, scenario in scenarios.items():
    # Remove description from scenario dict for calculation
    scenario_shocks = {k: v for k, v in scenario.items() if k != 'description'}
    
    # Compute impact
    total_impact, breakdown = compute_vol_scenario_impact(vega_weights, scenario_shocks)
    
    # Store for ranking
    results.append((name, total_impact, breakdown, scenario['description']))
    
    # Display detailed breakdown
    print(f"\n{name}")
    print(f"  {scenario['description']}")
    print(f"  Vol Shocks: 30d={scenario_shocks['30d']:+}pts, "
          f"90d={scenario_shocks['90d']:+}pts, 180d={scenario_shocks['180d']:+}pts")
    print(f"  P&L Breakdown:")
    for tenor, impact in breakdown.items():
        print(f"    {tenor:>4s}: {impact:+6.2f} units (vega_wt={vega_weights[tenor]:.0%} "
              f"× shock={scenario_shocks[tenor]:+}pts)")
    print(f"  TOTAL P&L: {total_impact:+.2f} units")

# Rank scenarios by P&L (best to worst for long vega)
print("\n" + "=" * 80)
print("RANKING (Best → Worst for Long Vega Book):")
print("=" * 80)
results.sort(key=lambda x: x[1], reverse=True)
for rank, (name, impact, _, description) in enumerate(results, 1):
    print(f"{rank}. {name:20s}: {impact:+6.2f} units  - {description}")
```

**Output**:
```
Vol Scenario Impact Analysis (Short-Dated Long Vega Book)
================================================================================
Portfolio Vega Weights: 30d=70%, 90d=20%, 180d=10%
================================================================================

A: Parallel +10
  Market-wide fear increase (all maturities affected equally)
  Vol Shocks: 30d=+10pts, 90d=+10pts, 180d=+10pts
  P&L Breakdown:
     30d:  +7.00 units (vega_wt=70% × shock=+10pts)
     90d:  +2.00 units (vega_wt=20% × shock=+10pts)
    180d:  +1.00 units (vega_wt=10% × shock=+10pts)
  TOTAL P&L: +10.00 units

B: Crisis Flatten
  Acute stress (front-end vol spike)
  Vol Shocks: 30d=+30pts, 90d=+20pts, 180d=+12pts
  P&L Breakdown:
     30d: +21.00 units (vega_wt=70% × shock=+30pts)
     90d:  +4.00 units (vega_wt=20% × shock=+20pts)
    180d:  +1.20 units (vega_wt=10% × shock=+12pts)
  TOTAL P&L: +26.20 units

C: Recovery Steepen
  Recovery phase (near-term calm, long-term uncertainty)
  Vol Shocks: 30d=+5pts, 90d=+12pts, 180d=+18pts
  P&L Breakdown:
     30d:  +3.50 units (vega_wt=70% × shock=+5pts)
     90d:  +2.40 units (vega_wt=20% × shock=+12pts)
    180d:  +1.80 units (vega_wt=10% × shock=+18pts)
  TOTAL P&L: +7.70 units

================================================================================
RANKING (Best → Worst for Long Vega Book):
================================================================================
1. B: Crisis Flatten   : +26.20 units  - Acute stress (front-end vol spike)
2. A: Parallel +10     : +10.00 units  - Market-wide fear increase (all maturities affected equally)
3. C: Recovery Steepen :  +7.70 units  - Recovery phase (near-term calm, long-term uncertainty)
```

**Key Takeaways**:
- **Short-dated long vega books** are front-month volatility plays—P&L driven by where vega is concentrated
- **Crisis flattening (Scenario B)** is best: front-month vol spike (+30pts) directly impacts 70% of vega exposure
- **Recovery steepening (Scenario C)** is worst: back-month rises but front stays low (where portfolio has little exposure)
- **Financial intuition (qualitative)**: In acute crises, front-month implied vol can move dramatically, making front-end vega disproportionately important
- **Term structure shape** matters as much as absolute vol level for portfolio P&L
- **Production insight**: Monitor vega distribution by tenor to understand which scenarios hurt/help your book

---

<a id="exercise-13"></a>
### Exercise 13: Skew Stress — Put Spread Sensitivity

**💡 The Problem**: Skew trades (put spreads) are explicitly betting on skew changes. When skew steepens (OTM puts become expensive), long put spreads gain value. Understanding skew scenarios helps manage these trades.

**📚 Cross-References**: Section 28.2.3 (Volatility Skew Scenarios) — including "Wing Widening" sub-section

**Solution**

#### Step 1: Base Case and Three Skew Scenarios

**Base Case**:
- ATM vol (SPX 4000): 20%
- 90% put vol (SPX 3600): 25%
- **Skew = 25% - 20% = +5 vol points** (normal market)

**Three Scenarios (all with ATM = 25%)**:

**Scenario A: Skew = +2** (Skew collapses/flattens)
- ATM vol: 25%
- 90% put vol: 27% (25% + 2)
- **Interpretation**: Market calm, fear premium erodes

**Scenario B: Skew = +10** (Skew steepens moderately)
- ATM vol: 25%
- 90% put vol: 35% (25% + 10)
- **Interpretation**: Elevated fear, OTM puts expensive

**Scenario C: Skew = +20** (Skew explodes)
- ATM vol: 25%
- 90% put vol: 45% (25% + 20)
- **Interpretation**: Crisis/panic, massive crash protection premium

#### Step 2: Position: Long 90/95 Put Spread

**Position Details**:
- Long 90% put (SPX 3600 strike) — lower strike (more OTM)
- Short 95% put (SPX 3800 strike) — higher strike (less OTM)

*Terminology note*: This "long 90/95 put spread" is **long the wing, short the body** — the opposite of the standard debit put spread. It is sometimes called a *long-skew put spread* or *skew steepener* (see chapter §28.2.3). The P&L driver here is the spread between OTM-put vol and the body vol, not the absolute level.

**Why This Position Benefits from Skew Steepening**:
- Long leg (90% put) becomes MORE expensive when skew steepens
- Short leg (95% put) becomes more expensive too, but less so (closer to ATM)
- **Net effect**: Spread widens → Position gains value

#### Step 3: P&L Ranking (Best → Worst)

**P&L Logic**:
- Put spread P&L ≈ (IV_long_leg - IV_short_leg) × vega_notional
- Base: 90% put 25%, 95% put 22.5% → IV_diff = 2.5 pts
- When skew changes, long leg moves more than short leg

Caveat: We treat the two legs as having equal vega (a "vol-points spread" approximation). Strictly, the 95% put has higher vega than the 90% put, so any pure ATM-level rise hurts the position; the ranking below isolates the *skew-change* contribution only.

**Scenario C: Skew = +20** (BEST P&L)
- 90% put vol: 45%
- 95% put vol: 35%
- IV difference: 45% - 35% = **10 pts** (vs base 2.5)
- **P&L impact: +7.5 vol pts** (spread widens significantly)
- **Real-world (qualitative)**: In crises, OTM puts can reprice much more than ATM (skew steepening)

**Scenario B: Skew = +10** (MIDDLE)
- 90% put vol: 35%
- 95% put vol: 30%
- IV difference: 35% - 30% = **5 pts** (vs base 2.5)
- **P&L impact: +2.5 vol pts** (moderate gain)
- **Real-world (qualitative)**: In stressed markets, skew often steepens versus calm regimes

**Scenario A: Skew = +2** (WORST P&L)
- 90% put vol: 27%
- 95% put vol: 26%
- IV difference: 27% - 26% = **1 pt** (vs base 2.5)
- **P&L impact: -1.5 vol pts** (spread narrows)
- **Real-world (qualitative)**: In calm markets, skew can compress and put spreads lose value

#### Step 4: Explanation of Drivers

**Key Driver**: **Skew steepening widens put spread value**

**Why Skew Steepening Helps**:
1. **OTM puts (90% strike)**: More sensitive to skew changes (further from ATM)
2. **Less OTM puts (95% strike)**: Less sensitive (closer to ATM)
3. **Spread = Long - Short**: When skew steepens, long leg gains more than short leg

**Mathematical Intuition**:
- Vol skew curve: steeper = higher OTM put vol relative to ATM
- Long put spread = betting skew will steepen (spread widens)
- Skew collapse = betting skew will flatten (spread narrows)

**Real-World Context (qualitative)**:
- Calm regimes often feature compressed skew.
- Stress regimes often feature steepened skew (OTM puts repriced for crash protection).

#### Production Code

```python
def compute_put_spread_pnl_skew_change(atm_vol_base, skew_base, atm_vol_new, skew_new,
                                      long_strike_pct, short_strike_pct):
    """
    Compute P&L impact of skew change on long put spread.
    
    Skew Model: Linear interpolation from ATM (100%) down the strike axis
    - σ(K) = σ_ATM + skew × (100% - K%) / 10%
    - Example: If skew = +5 and K = 90%, then σ(90%) = σ_ATM + 5 × (100%-90%)/10% = σ_ATM + 5
    
    Args:
        atm_vol_base: Base ATM vol (e.g., 20%)
        skew_base: Base skew in vol points per 10% OTM (e.g., +5 means 90% put trades at ATM+5)
        atm_vol_new: New ATM vol (e.g., 25%)
        skew_new: New skew in vol points per 10% OTM (e.g., +20)
        long_strike_pct: Long strike moneyness (e.g., 0.90 for 90% put = 10% OTM)
        short_strike_pct: Short strike moneyness (e.g., 0.95 for 95% put = 5% OTM)
    
    Returns:
        Dict with P&L impact and detailed breakdown
        
    """
    # Calculate OTM percentage (how far from ATM)
    # ATM = 100%, so 90% put is 10% OTM, 95% put is 5% OTM
    long_otm_pct = 100 * (1.0 - long_strike_pct)    # 90% strike → 10% OTM
    short_otm_pct = 100 * (1.0 - short_strike_pct)  # 95% strike → 5% OTM
    
    # Base scenario: calculate implied vols using linear skew model
    # σ(K) = σ_ATM + skew × (OTM% / 10%)
    # Example: 90% put with skew=5 → σ = 20% + 5 × (10%/10%) = 25%
    long_vol_base = atm_vol_base + skew_base * (long_otm_pct / 10.0)
    short_vol_base = atm_vol_base + skew_base * (short_otm_pct / 10.0)
    spread_base = long_vol_base - short_vol_base
    
    # New scenario: apply new ATM vol and new skew
    long_vol_new = atm_vol_new + skew_new * (long_otm_pct / 10.0)
    short_vol_new = atm_vol_new + skew_new * (short_otm_pct / 10.0)
    spread_new = long_vol_new - short_vol_new
    
    # P&L = change in spread width (in vol points)
    # For long put spread: profit when spread widens (long leg IV rises more)
    pnl = spread_new - spread_base
    
    return {
        'pnl': pnl,
        'spread_base': spread_base,
        'spread_new': spread_new,
        'long_vol_base': long_vol_base,
        'long_vol_new': long_vol_new,
        'short_vol_base': short_vol_base,
        'short_vol_new': short_vol_new,
    }

# Example: Long 90/95 put spread (betting on skew steepening)
print("Put Spread Skew Sensitivity Analysis")
print("=" * 80)
print("Position: Long 90% put / Short 95% put (long put spread)")
print("=" * 80)

# Compare all three scenarios from exercise
scenarios_comparison = [
    ('Scenario A: Skew +2 (Collapse)', 25, 2),
    ('Scenario B: Skew +10 (Moderate)', 25, 10),
    ('Scenario C: Skew +20 (Explosion)', 25, 20),
]

results_all = []
for name, atm_new, skew_new in scenarios_comparison:
    res = compute_put_spread_pnl_skew_change(
        atm_vol_base=20, skew_base=5,
        atm_vol_new=atm_new, skew_new=skew_new,
        long_strike_pct=0.90, short_strike_pct=0.95
    )
    results_all.append((name, res))
    print(f"\n{name}")
    print(f"  90% put vol: {res['long_vol_base']:.1f}% → {res['long_vol_new']:.1f}%")
    print(f"  95% put vol: {res['short_vol_base']:.1f}% → {res['short_vol_new']:.1f}%")
    print(f"  Spread: {res['spread_base']:.1f} pts → {res['spread_new']:.1f} pts")
    print(f"  P&L: {res['pnl']:+.1f} vol points")

# Rank by P&L
print("\n" + "=" * 80)
print("RANKING (Best → Worst for Long Put Spread):")
print("=" * 80)
results_all.sort(key=lambda x: x[1]['pnl'], reverse=True)
for rank, (name, res) in enumerate(results_all, 1):
    print(f"{rank}. {name:35s}: {res['pnl']:+6.1f} vol pts")
```

**Key Takeaways**:
- Long put spreads gain when skew steepens (spread widens)
- Ranking: Skew +20 (best) > +10 (middle) > +2 (worst)
- Driver: OTM puts (long leg) move more than less-OTM puts (short leg) when skew changes
- Real-world (qualitative): Skew steepening is associated with downside fear; skew compression is associated with calmer regimes

---

<a id="exercise-14"></a>
### Exercise 14: Copulas and Tail Dependence

**💡 The Problem**: Linear correlation between spot returns and an implied-vol proxy (e.g., index-vol changes) captures average co-movement but can miss **tail clustering**—large spot drops and large vol increases can co-occur more often than a Gaussian model implies. Copulas model dependence separately from the marginals.

**📚 Cross-References**: Section 28.2.10 (Dependence Modeling with Copulas)

**Solution**

#### Part (a): Which Shows Stronger Lower-Tail Dependence?

**Answer**: The **Student‑t copula** has **non-zero tail dependence**; the **Gaussian copula** has **zero asymptotic tail dependence** (unless |ρ| = 1).

- **Gaussian copula**: λ_L = 0  
- **Student‑t copula**: λ_L > 0 for ρ > -1; it increases as ν decreases and as ρ increases (toward +1). For negative ρ between -1 and 0 the formula still applies, but λ_L is small and decreases toward 0 as ρ → -1.

#### Part (b): Which is More Appropriate for Crisis Stress Testing?

**Answer (practical)**: A tail-dependent copula (e.g., **Student‑t**, or a lower-tail Archimedean copula) is often a better starting point for *stress* work because stress testing is explicitly about joint extremes. But you should treat the dependence-family choice as **model risk** and report sensitivity (Gaussian vs t vs an asymmetric copula) rather than betting everything on one family.

#### Part (c): Joint Probability Comparison

**Question**: How does P(spot < -3σ AND vol-change > +3σ) compare between Gaussian and Student‑t copulas?

**Answer (qualitative)**: For the same linear correlation, a Student‑t copula assigns a **higher** joint extreme probability than a Gaussian copula. The uplift depends on ν and |ρ|.

**Opposite-tail trick**: If corr(spot, vol) is negative, define `Y = -vol_change`. Then the event `(spot < -3σ, vol_change > +3σ)` becomes `(spot < -3σ, Y < -3σ)` under corr ≈ |ρ|. This makes it easy to reuse standard lower-tail formulas.

#### Mathematical Formulas for Tail Dependence

**Lower-Tail Dependence Coefficient** (λ_L):
```
λ_L = lim_{u→0⁺} P(U₂ ≤ u | U₁ ≤ u)
```
Interpretation: Probability that one variable is in its lower tail given the other is also in its lower tail.

**For Gaussian Copula**:
```
λ_L = 0  (asymptotic tail independence for all ρ < 1)
```

**For Student-t Copula with ν degrees of freedom and correlation ρ**:
```
λ_L = 2 × t_{ν+1}(-√[(ν+1)(1-ρ)/(1+ρ)])

where t_{ν+1} is the CDF of Student-t distribution with ν+1 degrees of freedom
```

#### Code Example

```python
import numpy as np
from scipy.stats import multivariate_normal, multivariate_t, t as student_t  # Requires scipy >= 1.13 (multivariate_t.cdf was added in Apr 2024).

def compute_tail_dependence_coefficient(rho, nu):
    """
    Compute lower-tail dependence coefficient for Student-t copula.

    Formula: λ_L = 2 × t_{ν+1}(-√[(ν+1)(1-ρ)/(1+ρ)])

    Args:
        rho: Correlation coefficient. The formula is **monotone in ρ**, not |ρ|:
             λ_L → 1 as ρ → +1, λ_L → 0 as ρ → -1. If you want lower-tail dep
             for an *inverse* relationship (X ↓ with Y ↑), apply the
             opposite-tail trick at the *caller* by flipping Y → -Y and passing
             the resulting (non-negative) correlation here.
        nu: Degrees of freedom for Student-t copula

    Returns:
        Lower-tail dependence coefficient (0 to 1)

    """
    # Compute argument for Student-t CDF (use rho directly — the formula
    # is monotone in rho, not |rho|).
    arg = -np.sqrt((nu + 1) * (1 - rho) / (1 + rho))

    # Lower-tail dependence coefficient
    lambda_L = 2 * student_t.cdf(arg, df=nu + 1)

    return lambda_L


def compare_copula_tail_probabilities(rho=-0.7, nu=5, threshold=-3):
    """
    Compare joint tail probabilities between Gaussian and Student-t copulas.
    
    Key insight: Student-t copula exhibits tail dependence (extreme events cluster),
    while Gaussian copula has zero tail dependence (extreme events are independent).
    
    Args:
        rho: Correlation coefficient (e.g., -0.7 for spot vs vol proxy; illustrative)
        nu: Degrees of freedom for Student-t (lower = fatter tails, typical 3-7)
        threshold: Tail threshold in standard deviations (e.g., -3 for 99.9% quantile)
    
    Returns:
        Dict with joint tail probabilities and comparison metrics
        
    """
    # Transform opposite-tail event (X < -a, Y > +a) into lower-lower by flipping Y → Y' = -Y
    # Use |rho| for the correlation of (X, -Y)
    rho_abs = abs(rho)

    # Gaussian copula (bivariate normal distribution)
    mean_gauss = np.array([0, 0])
    cov_gauss = np.array([[1, rho_abs], [rho_abs, 1]])
    prob_gauss = multivariate_normal.cdf([threshold, threshold], mean=mean_gauss, cov=cov_gauss)
    
    # Student-t copula (bivariate t-distribution)
    # NOTE: scipy's multivariate_t uses shape matrix (correlation), not covariance
    # The shape matrix for t-copula is simply the correlation matrix
    mean_t = np.array([0, 0])
    shape_t = np.array([[1, rho_abs], [rho_abs, 1]])  # Correlation of (X, -Y)
    prob_t = multivariate_t.cdf([threshold, threshold], loc=mean_t, shape=shape_t, df=nu)
    
    # Compute tail dependence coefficient. We pass rho_abs because the
    # opposite-tail trick above already flipped Y → -Y, so the operative
    # correlation for the joint (X, -Y) tail event is |rho|.
    lambda_L = compute_tail_dependence_coefficient(rho_abs, nu)
    
    # Compute ratio (how much higher is Student-t probability?)
    ratio = prob_t / prob_gauss if prob_gauss > 0 else np.inf
    
    return {
        'gaussian_prob': prob_gauss,
        'student_t_prob': prob_t,
        'ratio': ratio,
        'uplift_pct': 100 * (ratio - 1),
        'tail_dependence_coef': lambda_L,
    }


# Main analysis (illustrative)
result = compare_copula_tail_probabilities(rho=-0.7, nu=5, threshold=-3)
print("Copula tail comparison (illustrative)")
print(f"Gaussian P(joint tail)  : {result['gaussian_prob']:.6f}")
print(f"Student-t P(joint tail) : {result['student_t_prob']:.6f}")
print(f"Ratio (t / Gaussian)    : {result['ratio']:.2f}×")
print(f"t-copula tail dep (λ_L) : {result['tail_dependence_coef']:.3f}")
```

**Key Takeaways**:
- **Gaussian copula** has **zero** asymptotic tail dependence (for |ρ| < 1); **Student‑t** has **non-zero** tail dependence.
- For the same linear correlation, **Student‑t** typically assigns a **higher joint tail probability** than Gaussian.
- Treat dependence-family choice as **model risk**: report sensitivity across families rather than hiding it.

---

<a id="exercise-15"></a>
### Exercise 15: Correlation Breakdown

**💡 The Problem**: Diversification disappears in crises. When correlations jump from 0.7 to 0.95, portfolio VaR increases dramatically, and diversification benefit is lost. Understanding correlation breakdown is critical for limit-setting and stress testing.

**📚 Cross-References**: Section 28.2.4 (Correlation Shock Scenarios), Section 28.3.8 (Incremental & Marginal VaR)

**Solution**

#### Part (a): Compute Portfolio VaR Under Both Correlations

**Given**:
- Sub-book 1 VaR (standalone): VaR₁ = USD 2.0M
- Sub-book 2 VaR (standalone): VaR₂ = USD 2.0M
- Correlation (normal): ρ_normal = 0.7
- Correlation (crisis): ρ_crisis = 0.95

**Portfolio VaR Formula** (for two-asset portfolio):
```
VaR_portfolio = √(VaR₁² + VaR₂² + 2×ρ×VaR₁×VaR₂)
```

**Normal Market (ρ = 0.7)**:
```
VaR_normal = √(2.0² + 2.0² + 2×0.7×2.0×2.0)
	          = √(4 + 4 + 5.6)
	          = √13.6
	          = USD 3.69M
```

**Crisis Market (ρ = 0.95)**:
```
VaR_crisis = √(2.0² + 2.0² + 2×0.95×2.0×2.0)
	           = √(4 + 4 + 7.6)
	           = √15.6
	           = USD 3.95M
```

**Summary**:
- Normal VaR: **USD 3.69M**
- Crisis VaR: **USD 3.95M**
- **Increase: +USD 0.26M (+7.1%)**

**Verification** (sanity check):
- If ρ = 1.0 (perfect correlation): VaR = √(4 + 4 + 8) = √16 = USD 4.0M
- If ρ = 0 (independent): VaR = √(4 + 4) = √8 = USD 2.83M
- Our answers (USD 3.69M for ρ=0.7, USD 3.95M for ρ=0.95) are between these extremes ✓

#### Part (b): Quantify Lost Diversification in Dollars

**Diversification Benefit**:
- **Standalone sum**: VaR₁ + VaR₂ = USD 2.0M + USD 2.0M = **USD 4.0M**
- **Portfolio VaR (normal)**: USD 3.69M
- **Diversification benefit (normal)**: USD 4.0M - USD 3.69M = **USD 0.31M** (7.8% benefit) (Percent computed as benefit / standalone sum; some desks report benefit / portfolio VaR, which would give 0.31/3.69 ≈ 8.4% here.)

**Lost Diversification in Crisis**:
- **Portfolio VaR (crisis)**: USD 3.95M
- **Diversification benefit (crisis)**: USD 4.0M - USD 3.95M = **USD 0.05M** (1.3% benefit)
- **Lost diversification**: USD 0.31M - USD 0.05M = **USD 0.26M**

**Alternative Calculation**:
- Crisis VaR - Normal VaR = USD 3.95M - USD 3.69M = **USD 0.26M** (same answer)

**Interpretation**:
- In normal markets: Diversification saves USD 0.31M (portfolio VaR is 7.8% lower than sum)
- In crisis: Diversification saves only USD 0.05M (portfolio VaR is 1.3% lower than sum)
- **Correlation breakdown costs USD 0.26M in lost diversification**

#### Part (c): Why Correlations → 1.0 in Crises, and Implications for Limit-Setting

**Why Correlations Increase in Crises**:

**1. Flight to Quality / Liquidity**:
- In crises, all risky assets sell off together
- Investors flee to safe havens (Treasuries, cash)
- **Result**: Correlations spike (everything moves together)

**2. Leverage Unwinding**:
- Hedge funds/leveraged players face margin calls
- Forced selling across all positions simultaneously
- **Result**: Correlated selling pressure running all assets

**3. Information Cascade**:
- Market participants react to same news (crisis signals)
- Herd behavior amplifies co-movement
- **Result**: High correlation in extreme moves

**4. Common Risk Factors**:
- Volatility spikes affect all risky assets
- Liquidity dries up across markets
- **Result**: Systemic risk drives correlations up

**5. Empirical Evidence**:
- In stressed markets, correlations across risky assets often increase and diversification shrinks.
- The exact magnitude varies by asset class, horizon, and market structure; the design takeaway is: don’t assume diversification survives stress.

**Implications for Limit-Setting**:

**1. Stress-Correlation Limits Circuit Breaker**:
- Calibrate limits against a stress correlation scenario (not only calm-regime correlations).
- **Example (illustrative)**: If a stress correlation pushes portfolio VaR above the limit, cap normal-regime VaR below the limit to leave room for correlation breakdown.

**2. Concentration Limits**:
- Diversification disappears in crises (correlations → 1.0)
- **Implication**: Can't rely on diversification for risk management
- **Action**: Hard limits on single-position/single-book size (don't assume diversification)

**3. Dynamic Limits (Regime-Aware)**:
- Use a regime indicator (e.g., vol level, liquidity, dispersion, or a correlation model) to tighten limits when the market enters a stressed regime.
- Keep the trigger thresholds policy-driven and periodically reviewed.

**4. Stress Testing Requirements**:
- In many governance settings, risk is evaluated under stressed scenarios (including stressed correlations).
- **Action**: Run stress scenarios that explicitly include correlation breakdown.

**5. Capital Buffers**:
- Correlation breakdown can materially increase VaR/ES relative to calm-regime estimates.
- **Action**: Include an explicit correlation-stress add-on (policy-dependent) and monitor sensitivity.

#### Production Example: Automated Limit-Setting with Correlation Stress

```python
import numpy as np

def compute_portfolio_var(var1, var2, correlation):
    """
    Compute portfolio VaR for two sub-books using correlation.
    
    Formula: VaR_portfolio = √(VaR₁² + VaR₂² + 2×ρ×VaR₁×VaR₂)
    
    Args:
        var1: VaR of sub-book 1 (in $M)
        var2: VaR of sub-book 2 (in $M)
        correlation: Correlation coefficient between sub-books (-1 to +1)
    
    Returns:
        Portfolio VaR (in $M)
        
    """
    portfolio_var = np.sqrt(var1**2 + var2**2 + 2 * correlation * var1 * var2)
    return portfolio_var


def compute_diversification_benefit(var1, var2, correlation):
    """
    Compute diversification benefit from portfolio construction.
    
    Benefit = Sum of standalone VaRs - Portfolio VaR
    
    Args:
        var1, var2: Standalone VaRs of sub-books (in $M)
        correlation: Correlation coefficient
    
    Returns:
        Diversification benefit (in $M) - how much portfolio VaR is reduced
    """
    standalone_sum = var1 + var2
    portfolio_var = compute_portfolio_var(var1, var2, correlation)
    benefit = standalone_sum - portfolio_var
    return benefit


def automate_limits_with_correlation_stress(var1, var2, rho_normal, rho_crisis, target_limit=5.0):
    """
    Set risk limits accounting for correlation breakdown in crises.
    
    Key insight: Correlations often rise in stress, reducing diversification.
    If you want stress-time VaR to stay under a limit, calibrate using stress correlations (policy-dependent).
    
    Args:
        var1, var2: Standalone VaRs of sub-books (in $M)
        rho_normal: Normal market correlation (e.g., 0.7; illustrative)
        rho_crisis: Stress correlation (e.g., 0.95; illustrative)
        target_limit: Maximum allowed portfolio VaR (in $M)
    
    Returns:
        Dict with analysis and recommended action
        
    NOTE: This is a toy sketch for intuition; real limit frameworks are institution- and product-specific.
    """
    # Compute portfolio VaR under both scenarios
    var_normal = compute_portfolio_var(var1, var2, rho_normal)
    var_crisis = compute_portfolio_var(var1, var2, rho_crisis)
    
    # Compute diversification benefits
    div_benefit_normal = compute_diversification_benefit(var1, var2, rho_normal)
    div_benefit_crisis = compute_diversification_benefit(var1, var2, rho_crisis)
    lost_diversification = div_benefit_normal - div_benefit_crisis
    
    # Check if crisis VaR exceeds target limit
    if var_crisis > target_limit:
        # Need to reduce position sizes to keep crisis VaR at target
        # Scale factor: how much to reduce each sub-book's VaR
        scale_factor = target_limit / var_crisis
        var1_max = var1 * scale_factor
        var2_max = var2 * scale_factor
        var_normal_adjusted = var_normal * scale_factor
        
        action = f'REDUCE positions: Scale down to {scale_factor:.1%} of current size'
    else:
        var1_max = var1
        var2_max = var2
        var_normal_adjusted = var_normal
        action = 'Within limits - no action required'
    
    return {
        'var_normal': var_normal,
        'var_crisis': var_crisis,
        'var_increase': var_crisis - var_normal,
        'var_increase_pct': 100 * (var_crisis - var_normal) / var_normal,
        'div_benefit_normal': div_benefit_normal,
        'div_benefit_crisis': div_benefit_crisis,
        'lost_diversification': lost_diversification,
        'target_limit': target_limit,
        'within_limit': var_crisis <= target_limit,
        'action': action,
        'var1_max': var1_max,
        'var2_max': var2_max,
    }


# Example: Two sub-books with correlation breakdown risk
print("Correlation Breakdown Limit-Setting Analysis")
print("=" * 80)

var1 = 2.0  # Sub-book 1 standalone VaR: $2.0M
var2 = 2.0  # Sub-book 2 standalone VaR: $2.0M
rho_normal = 0.70   # Normal market correlation
rho_crisis = 0.95   # Crisis correlation (diversification vanishes)
target_limit = 4.0  # Maximum allowed portfolio VaR

print(f"Sub-book 1 VaR: ${var1:.2f}M")
print(f"Sub-book 2 VaR: ${var2:.2f}M")
print(f"Standalone sum: ${var1 + var2:.2f}M")
print(f"\nCorrelation scenarios:")
print(f"  Normal market: ρ = {rho_normal:.2f}")
print(f"  Crisis market: ρ = {rho_crisis:.2f}")
print(f"\nTarget VaR limit: ${target_limit:.2f}M")
print("=" * 80)

# Run analysis
result = automate_limits_with_correlation_stress(var1, var2, rho_normal, rho_crisis, target_limit)

print(f"\nPortfolio VaR Analysis:")
print(f"  Normal market (ρ={rho_normal:.2f}): ${result['var_normal']:.2f}M")
print(f"  Crisis market (ρ={rho_crisis:.2f}): ${result['var_crisis']:.2f}M")
print(f"  VaR increase: ${result['var_increase']:.2f}M ({result['var_increase_pct']:.1f}%)")

print(f"\nDiversification Benefit:")
print(f"  Normal market: ${result['div_benefit_normal']:.2f}M ({result['div_benefit_normal']/(var1+var2)*100:.1f}% reduction)")
print(f"  Crisis market: ${result['div_benefit_crisis']:.2f}M ({result['div_benefit_crisis']/(var1+var2)*100:.1f}% reduction)")
print(f"  Lost diversification: ${result['lost_diversification']:.2f}M")

print(f"\nLimit Check:")
if result['within_limit']:
    print(f"  ✓ Crisis VaR (${result['var_crisis']:.2f}M) is within limit (${result['target_limit']:.2f}M)")
else:
    print(f"  ✗ Crisis VaR (${result['var_crisis']:.2f}M) EXCEEDS limit (${result['target_limit']:.2f}M)")
    print(f"  → Recommended: Reduce each sub-book VaR to ${result['var1_max']:.2f}M")
# Note: under this target, crisis VaR uses ~99% of the limit — illustrating why stress correlations should drive the calibration in the first place.

print(f"\nAction Required: {result['action']}")

# Show impact of different correlation levels
print("\n" + "=" * 80)
print("Sensitivity Analysis: Portfolio VaR vs Correlation")
print("=" * 80)
correlations = [0.0, 0.3, 0.5, 0.7, 0.85, 0.95, 1.0]
print(f"{'Correlation':>12s} | {'Portfolio VaR':>14s} | {'Div Benefit':>12s} | {'% of Limit':>11s}")
print("-" * 60)
for rho in correlations:
    pf_var = compute_portfolio_var(var1, var2, rho)
    div_ben = compute_diversification_benefit(var1, var2, rho)
    pct_limit = 100 * pf_var / target_limit
    marker = " ⚠️ BREACH" if pf_var > target_limit else ""
    print(f"{rho:>12.2f} | ${pf_var:>13.2f}M | ${div_ben:>11.2f}M | {pct_limit:>10.1f}%{marker}")
```

**Output**:
```
Correlation Breakdown Limit-Setting Analysis
================================================================================
Sub-book 1 VaR: $2.00M
Sub-book 2 VaR: $2.00M
Standalone sum: $4.00M

Correlation scenarios:
  Normal market: ρ = 0.70
  Crisis market: ρ = 0.95

Target VaR limit: $4.00M
================================================================================

Portfolio VaR Analysis:
  Normal market (ρ=0.70): $3.69M
  Crisis market (ρ=0.95): $3.95M
  VaR increase: $0.26M (7.1%)

Diversification Benefit:
  Normal market: $0.31M (7.8% reduction)
  Crisis market: $0.05M (1.3% reduction)
  Lost diversification: $0.26M

Limit Check:
  ✓ Crisis VaR ($3.95M) is within limit ($4.00M)

Action Required: Within limits - no action required

================================================================================
Sensitivity Analysis: Portfolio VaR vs Correlation
================================================================================
 Correlation |  Portfolio VaR |  Div Benefit | % of Limit
------------------------------------------------------------
        0.00 |       $2.83M |      $1.17M |       70.7%
        0.30 |       $3.22M |      $0.78M |       80.6%
        0.50 |       $3.46M |      $0.54M |       86.6%
        0.70 |       $3.69M |      $0.31M |       92.2%
        0.85 |       $3.85M |      $0.15M |       96.2%
        0.95 |       $3.95M |      $0.05M |       98.7%
        1.00 |       $4.00M |      $0.00M |      100.0%
```

**Key Takeaways**:
- **Crisis VaR (USD 3.95M) > Normal VaR (USD 3.69M)** due to correlation increase (0.7 → 0.95)—7% VaR increase
- **Lost diversification: USD 0.26M** (representing 84% loss of diversification benefit from USD 0.31M to USD 0.05M)
- In stress, correlations often increase and diversification benefits shrink; treat correlation regime risk explicitly.
- **Limit-setting best practices**: 
  - Calibrate with stress correlations/scenarios, not only calm-regime correlations
  - Add concentration constraints (don’t rely on diversification in tail events)
  - Use a regime indicator (e.g., vol level, dispersion, liquidity) to trigger stricter limits—thresholds are policy-dependent

---

## Attribution, Validation, and Regulation (Exercises 16-20)

**Note**: Solutions for Exercises 16-20 are available in **[Part C: Advanced Solutions →](ch28_solutions_c.md)**

**📚 Topics Covered**:
- **Exercise 16**: Component vs Marginal vs Incremental VaR
- **Exercise 17**: Risk Budgeting and Diversification  
- **Exercise 18**: VaR Backtesting — What Fails and Why
- **Exercise 19**: EVT for Tail Risk
- **Exercise 20**: FRTB ES, Liquidity Horizons, PLA, and Modellability

Continue reading in **[Part C →](ch28_solutions_c.md)**

---

**End of Part B Solutions (Exercises 11-15)**

**📚 [← Part A (Exercises 1-10)](ch28_solutions_a.md) | [→ Part C (Exercises 16-20)](ch28_solutions_c.md)**

**📋 [← Back to Chapter 28](../chapters/ch28_portfolio_risk_and_scenario_engine.md) | [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md)**
