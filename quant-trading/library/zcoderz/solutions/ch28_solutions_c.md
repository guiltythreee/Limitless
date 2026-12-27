# Chapter 28 Solutions - Part C: Attribution, Validation & Regulation (Exercises 16-20)

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [← Back to Chapter 28](../chapters/ch28_portfolio_risk_and_scenario_engine.md) | [← Part A (Exercises 1-10)](ch28_solutions_a.md) | [← Part B (Exercises 11-15)](ch28_solutions_b.md)**

> **Scope note (important)**: Numerical values, thresholds, and any regulatory-framework mentions in these solutions are **illustrative**. Use them to learn the workflow; verify the exact horizons, mappings, and pass/fail criteria against your institution’s spec (and current rules) before applying in production.

## Navigation
**Back to Chapter**: [Chapter 28: Portfolio Risk & Scenario Engine →](../chapters/ch28_portfolio_risk_and_scenario_engine.md)  
**Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)  
**Part A**: [Solutions (Exercises 1-10) →](ch28_solutions_a.md)  
**Part B**: [Solutions (Exercises 11-15) →](ch28_solutions_b.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 16: Component vs Marginal vs Incremental VaR](#exercise-16)
- [Exercise 17: Risk Budgeting and Diversification](#exercise-17)
- [Exercise 18: VaR Backtesting — What Fails and Why](#exercise-18)
- [Exercise 19: EVT for Tail Risk](#exercise-19)
- [Exercise 20: FRTB ES, Liquidity Horizons, PLA, and Modellability](#exercise-20)

---


## 🎯 Learning Path Overview

These solutions cover advanced risk attribution and governance topics commonly encountered in production risk management:

1. **Risk Attribution** (Exercises 16-17): Component/Marginal/Incremental VaR and risk budgeting
2. **Backtesting & Validation** (Exercise 18): VaR backtesting and model remediation
3. **Tail Risk** (Exercise 19): EVT for extreme quantiles
4. **Policy / Regulatory Context** (Exercise 20): FRTB-style concepts (ES, liquidity horizons, PLA-style diagnostics, modellability)

Each solution includes:
- **💡 Intuitive Explanation**: Why this matters and how it works
- **🔧 Step-by-Step Solution**: Complete mathematical and conceptual walkthrough
- **📊 Real-World Context**: Concrete financial applications
- **📚 Cross-References**: Links to relevant chapter sections
- **⚠️ Common Pitfalls**: Mistakes to avoid

---

## Attribution, Validation, and Regulation (Exercises 16-20)

<a id="exercise-16"></a>
### Exercise 16: Component vs Marginal vs Incremental VaR

**💡 The Problem**: These three VaR decomposition measures answer different questions. Component VaR tells you "how much does this position contribute?" Marginal VaR tells you "if I increase it by USD 1, how much does VaR change?" Incremental VaR tells you "if I remove it completely, how much does VaR drop?" Understanding the relationships is critical for position management.

**📚 Cross-References**: Section 28.3.8 (Component/Marginal/Incremental VaR), Section 28.3.8 (Euler allocation property)

---

**Solution**

**Given**:
- Portfolio VaR = USD 5.0M
- Position X value = USD 10M
- Component VaR (X) = USD 0.8M
- Marginal VaR (X) = 0.08

**Verification**:

```python
# Mathematical relationship check: Component VaR = Position Value × Marginal VaR
# This is the Euler allocation property - components sum to total VaR

component_var = 0.8e6  # USD 0.8M (given Component VaR for position X)
position_value = 10e6  # USD 10M (position size)
marginal_var = 0.08    # 0.08 (given Marginal VaR = ∂VaR/∂w)

# Verify the relationship: Component VaR = w × (∂VaR/∂w)
component_var_expected = position_value * marginal_var  # USD 10M × 0.08 = USD 0.8M

print(f"Component VaR (given):    ${component_var/1e6:.1f}M")
print(f"Value × Marginal:         ${component_var_expected/1e6:.1f}M")
print(f"Match: {component_var_expected == component_var} ✓")
```

**Result**: USD 0.8M = USD 10M × 0.08 = USD 0.8M ✓

**✓ Verified**: Component VaR equals value times Marginal VaR.

**Why This Relationship Holds** (Euler Allocation):
- **Marginal VaR** = ∂VaR/∂w_i = rate of change of portfolio VaR per dollar of position i
  - Units: USD-of-VaR per USD-of-position (dimensionless ratio) (e.g., 0.08 means each USD 1 increase adds USD 0.08 to VaR)
  - Interpretation: sensitivity of portfolio VaR to position size
- **Component VaR** = w_i × (∂VaR/∂w_i) = position size × marginal contribution
  - Units: dollars (e.g., USD 0.8M)
  - Interpretation: total contribution of position i to portfolio VaR
- **Euler Property**: ΣComponent_VaR_i = Portfolio_VaR (components add up exactly)
  - This additive decomposition follows from Euler's theorem on positively homogeneous-degree-1 functions and applies to any such risk measure (VaR, ES, and standard-deviation-based risk).

#### Part (b): Why is Incremental < Component?

**Given**:
- Component VaR (X) = USD 0.8M
- Incremental VaR (removal) = USD 0.65M
- **Observation**: Incremental (USD 0.65M) < Component (USD 0.8M)

**Explanation**: **Non-linear diversification/correlation effects and size-dependent marginal risk**

**1. Component VaR is a Linear (First-Order) Approximation**:
- Component VaR uses marginal contribution: ∂VaR/∂w_i evaluated at current weights
- This assumes VaR changes **linearly** with position size (first-order Taylor approximation)
- **Reality**: Marginal VaR often **depends on size**; as the position shrinks, the marginal risk per dollar typically falls due to changing diversification/correlation effects
- **Implication**: Using the current marginal risk to extrapolate a large change can **overstate** the actual VaR reduction from removing the full position

**2. Incremental VaR is the Actual Change**:
- Incremental VaR = VaR(full portfolio) - VaR(portfolio without X)
- This captures the **exact, non-linear** change in VaR
- Accounts for all correlation effects, gamma/convexity, and portfolio rebalancing
- **Key**: When you remove position X, the remaining positions may be better diversified than Component VaR predicts

**3. Why Incremental < Component** (Three Key Drivers):

**Reason 1: Size-dependent marginal risk (often increasing with size)**:
- As position size grows, its **per-dollar marginal VaR** can rise (less diversification at larger sizes)
- When you remove the whole position, the marginal risk per dollar typically **declines** as size decreases
- **Result**: The average marginal over the removal path is below the current marginal → actual reduction is **less** than `w × current marginal`
- **Financial intuition**: Linearizing at the current size overstates the discrete removal effect

**Reason 2: Size-Dependent Correlation Effects**. The position's diversification benefit depends on its size. When you fully remove a position, the *remaining* book's internal correlations rebalance — positions that were partially offset by X may now move more tightly together, partially clawing back the diversification credit X was providing. This compounding effect, like Reason 1, makes the actual removal impact smaller than the linear (marginal × size) extrapolation.

**Reason 3: Non-Linear Greeks (Options Portfolios)**:
- Position X contributes gamma (convexity) to the portfolio
- Component VaR uses a **linear (delta-only)** approximation
- Removing X changes the portfolio’s gamma/vega balance and hedges → non-linear risk effects
- **Example**: If X provides some tail hedging or diversification, removing it can **reduce VaR less** than the linear (component) estimate suggests
- **Result**: Actual risk reduction differs from the linear estimate and can be smaller

**Mathematical Intuition** (Why the Gap Exists):
- **Component VaR**: `w × (∂VaR/∂w)|_{current}` (uses the endpoint marginal)
- **Incremental VaR**: `∫₀^w (∂VaR/∂w') dw'` (actual discrete change)
- If `(∂VaR/∂w')` is **smaller** at lower sizes (common due to diversification), then the integral is **less** than `w × current marginal`
- **Implication**: Incremental < Component (as in USD 0.65M vs USD 0.8M)

**Real-World Example**:
```
Portfolio: 500 positions, VaR = USD 5.0M
Position X: USD 10M SPX straddle (high gamma)

Component VaR (X) = USD 0.8M (linear estimate)
Incremental VaR (removing X) = USD 0.65M (actual)

Difference: USD 0.15M (19% lower)
Reason: X provided some hedging/diversification; removing it reduced VaR **less** than the linear estimate
```

#### Part (c): Estimate VaR Change from Increasing X by USD 2M

**Given**:
- Marginal VaR (X) = 0.08
- Increase in position size: ΔX = USD 2M

**Estimation** (using Marginal VaR):
```
ΔVaR ≈ Marginal VaR × ΔPosition Size
ΔVaR ≈ 0.08 × USD 2M
ΔVaR ≈ USD 0.16M
```

**New VaR Estimate**:
```
VaR_new ≈ VaR_old + ΔVaR
VaR_new ≈ USD 5.0M + USD 0.16M
VaR_new ≈ USD 5.16M
```

**Limitations of This Estimate**:
- **Assumes linearity**: Marginal VaR is computed at current position size (USD 10M)
- **For small changes** (USD 2M = 20% increase): Linear approximation is reasonable
- **For large changes** (>50%): Non-linear effects matter, use Incremental VaR instead

**More Accurate Method** (for large changes):
- Recompute VaR with new position size (USD 12M)
- Or use: VaR(with USD 12M) - VaR(with USD 10M) = Incremental VaR change

#### Part (d): Does Trimming X by 25% Meet USD 200K VaR Cut Target?

**Given**:
- Target VaR reduction: USD 200K
- Trimming X by 25%: ΔX = -USD 2.5M (25% of USD 10M)

**Estimate Using Marginal VaR**:
```
ΔVaR ≈ Marginal VaR × ΔPosition Size
ΔVaR ≈ 0.08 × (-USD 2.5M)
ΔVaR ≈ -USD 0.20M = -USD 200K
```

**✓ Estimate**: Trimming X by 25% would reduce VaR by approximately USD 200K.

**However**, **Important Caveats**:

**1. Non-Linearity**:
- Trimming by 25% is a moderate change (not marginal)
- Actual VaR reduction might be less than USD 200K (if Marginal VaR decreases as position shrinks)
- **Action**: Recompute VaR with new position size to verify

**2. Correlation Effects**:
- Removing part of X changes portfolio composition
- Correlations in remaining portfolio might shift
- **Result**: Actual reduction might differ from linear estimate

**3. Production Recommendation**:
- **Small cuts** (<10%): Use Marginal VaR estimate ✓
- **Moderate cuts** (10-30%): Use Marginal VaR as rough guide, verify with actual VaR computation
- **Large cuts** (>30%): Compute Incremental VaR (actual VaR change)

**Verification Approach**:

```python
def verify_var_reduction_trimming(portfolio, position, trim_pct=0.25, target_reduction=0.2e6):
    """
    Verify if trimming a position meets target VaR reduction.
    
    Compares linear estimate (using Marginal VaR) vs exact calculation.
    This illustrates the difference between Component VaR (linear) and Incremental VaR (exact).
    
    Args:
        portfolio: Portfolio object containing all positions
        position: Position identifier to trim (e.g., 'position_X')
        trim_pct: Fraction to trim (e.g., 0.25 = 25%)
        target_reduction: Target VaR reduction in dollars (e.g., USD 200K = 0.2e6)
    
    Returns:
        dict with keys:
            - var_reduction_estimate: Linear estimate using Marginal VaR
            - var_reduction_actual: Exact VaR change (Incremental VaR)
            - target_reduction: Target reduction requested
            - estimation_error_pct: (actual - estimate) / estimate
            - target_met: Boolean if actual reduction meets 90% of target
            - trim_adequate: Boolean recommendation
    """
    import numpy as np
    
    # Step 1: Get base portfolio VaR (before trimming)
    var_base = compute_var(portfolio)  # e.g., USD 5.0M
    
    # Step 2: Linear estimate using Marginal VaR (Component VaR approach)
    # Marginal VaR = ∂VaR/∂w (dimensionless sensitivity)
    marginal_var = get_marginal_var(portfolio, position)  # e.g., 0.08
    position_value = get_position_value(position)         # e.g., USD 10M
    trim_amount = position_value * trim_pct               # e.g., USD 10M × 0.25 = USD 2.5M
    
    # Linear approximation: ΔVaR ≈ Marginal_VaR × Δw
    var_reduction_estimate = marginal_var * trim_amount   # e.g., 0.08 × USD 2.5M = USD 200K
    
    # Step 3: Compute actual VaR reduction (Incremental VaR approach)
    # This captures non-linear effects, correlation changes, and diversification
    portfolio_trimmed = portfolio.copy()
    trim_position_in_portfolio(portfolio_trimmed, position, trim_pct)
    var_trimmed = compute_var(portfolio_trimmed)  # Recompute VaR with reduced position
    
    # Incremental VaR = actual discrete change
    var_reduction_actual = var_base - var_trimmed
    
    # Step 4: Compare estimate vs actual
    estimation_error_pct = (var_reduction_actual - var_reduction_estimate) / var_reduction_estimate
    
    # Step 5: Check if target met (allow 10% tolerance for non-linearity)
    target_met = var_reduction_actual >= target_reduction * 0.9
    
    return {
        'var_reduction_estimate': var_reduction_estimate,
        'var_reduction_actual': var_reduction_actual,
        'target_reduction': target_reduction,
        'estimation_error_pct': estimation_error_pct,
        'target_met': target_met,
        'trim_adequate': target_met,
        'recommendation': 'Trim adequate' if target_met else 'Need larger trim or different position'
    }

# Example usage
result = verify_var_reduction_trimming(portfolio, position_X, trim_pct=0.25, target_reduction=0.2e6)
print(f"Estimated reduction: ${result['var_reduction_estimate']/1e3:.0f}K")
print(f"Actual reduction:    ${result['var_reduction_actual']/1e3:.0f}K")
print(f"Target met: {result['target_met']}")
```

**Answer Summary**:
- **Linear estimate**: Trimming X by 25% reduces VaR by ~USD 200K ✓
- **Reality check**: May be slightly less due to non-linearity (~USD 180-200K range)
- **Recommendation**: Use as initial estimate, verify with actual VaR recomputation

**Key Takeaways**:
- **Component VaR = Value × Marginal VaR** (Euler allocation property)
- **Incremental < Component** due to non-linear correlation effects
- **Marginal VaR estimates** work for small changes; use Incremental VaR for large changes
- **Production**: Verify estimates with actual VaR recomputation for moderate/large position changes

---

<a id="exercise-17"></a>
### Exercise 17: Risk Budgeting and Diversification

**💡 The Problem**: Allocating USD 40M VaR budget across four desks requires balancing risk-adjusted returns (RAROC) with diversification constraints. Naive pro-rata ignores performance. Pure RAROC ignores concentration risk. The solution combines both.

**📚 Cross-References**: Section 28.3.9 (Risk Budgeting & Capital Allocation), Section 28.3.9 (RAROC allocation methods)

---

**Solution**

#### Part (a): Compare Pro-Rata vs RAROC Allocations

**Setup** (from chapter examples):
- Total VaR budget: USD 40M
- Four desks: Equity, Vol Arb, Credit, FX
- Historical usage and Sharpe ratios (from chapter):

| Desk | Historical Usage | Sharpe Ratio | Current VaR |
|------|------------------|--------------|-------------|
| Equity | 35% | 1.2 | USD 14M |
| Vol Arb | 20% | 1.8 | USD 8M |
| Credit | 30% | 0.9 | USD 12M |
| FX | 15% | 1.1 | USD 6M |
| **Total** | **100%** | — | **USD 40M** |

**Method 1: Pro-Rata Allocation**

**Logic**: Allocate based on historical usage percentages:

```python
def pro_rata_allocation(historical_usage, total_budget):
    """
    Pro-rata allocation based on historical usage percentages.
    
    Logic: Each desk gets the same relative share as their historical usage.
    This is simple and transparent but ignores performance (Sharpe ratio).
    
    Example: If Equity historically used 35% of VaR, they get 35% of new budget.
    
    Args:
        historical_usage: Dict mapping desk names to usage percentages (0-1)
                         e.g., {'Equity': 0.35, 'Vol_Arb': 0.20, ...}
        total_budget: Total VaR budget in dollars (e.g., USD 40M = 40e6)
    
    Returns:
        Dict with allocations per desk in dollars
        e.g., {'Equity': 14.0e6, 'Vol_Arb': 8.0e6, ...}
    """
    allocations = {}
    for desk, usage_pct in historical_usage.items():
        # Simply multiply historical percentage by new total budget
        allocations[desk] = usage_pct * total_budget
    
    return allocations

# Example: Pro-rata for USD 40M budget
historical_usage = {
    'Equity': 0.35,
    'Vol_Arb': 0.20,
    'Credit': 0.30,
    'FX': 0.15
}

pro_rata = pro_rata_allocation(historical_usage, 40e6)
print("Pro-Rata Allocations:")
for desk, allocation in pro_rata.items():
    print(f"  {desk}: ${allocation/1e6:.1f}M ({historical_usage[desk]*100:.0f}%)")
```

**Calculation**:
- Equity: 35% × USD 40M = **USD 14.0M** (no change)
- Vol Arb: 20% × USD 40M = **USD 8.0M** (no change)
- Credit: 30% × USD 40M = **USD 12.0M** (no change)
- FX: 15% × USD 40M = **USD 6.0M** (no change)
- **Total**: USD 40.0M ✓

**Characteristics**:
- **Transparent**: Everyone gets same relative share
- **Ignores performance**: Credit (Sharpe 0.9) gets same treatment as Vol Arb (Sharpe 1.8)
- **Political**: Low friction ("everyone gets proportional cut")

**Method 2: RAROC Allocation**

**Logic**: Weight by Sharpe × Historical Usage, then normalize:

```python
def raroc_allocation(sharpe_ratios, historical_usage, total_budget):
    """
    RAROC (Risk-Adjusted Return On Capital) allocation method.
    
    Logic: Weight by performance × historical usage, then normalize.
    This rewards high-Sharpe desks but maintains some connection to historical usage.
    
    Formula: 
        Score_i = Sharpe_i × HistoricalUsage_i
        Allocation_i = (Score_i / Σ Score_j) × TotalBudget
    
    Financial intuition: 
    - High Sharpe ratio → more capital (better risk-adjusted returns)
    - Historical usage acts as a baseline/capacity constraint
    - Result: Vol Arb (high Sharpe) gets more, Credit (low Sharpe) gets less
    
    Args:
        sharpe_ratios: Dict mapping desk names to Sharpe ratios
                      e.g., {'Equity': 1.2, 'Vol_Arb': 1.8, ...}
        historical_usage: Dict mapping desk names to usage percentages (0-1)
        total_budget: Total VaR budget in dollars (e.g., USD 40M = 40e6)
    
    Returns:
        Tuple of (allocations_dict, scores_dict)
        - allocations: Dict with VaR allocations per desk in dollars
        - scores: Dict with intermediate scores (Sharpe × Usage)
    """
    # Step 1: Compute scores: Sharpe × Historical Usage
    # Higher Sharpe → higher score → more allocation
    scores = {}
    for desk in sharpe_ratios:
        scores[desk] = sharpe_ratios[desk] * historical_usage[desk]
    
    # Step 2: Normalize scores to sum to total budget
    # Each desk gets proportional share based on their score
    total_score = sum(scores.values())
    allocations = {}
    for desk, score in scores.items():
        allocations[desk] = (score / total_score) * total_budget
    
    return allocations, scores

# Example: RAROC for USD 40M budget
sharpe_ratios = {
    'Equity': 1.2,
    'Vol_Arb': 1.8,
    'Credit': 0.9,
    'FX': 1.1
}

raroc, scores = raroc_allocation(sharpe_ratios, historical_usage, 40e6)
print("RAROC Allocations:")
for desk in sharpe_ratios:
    print(f"  {desk}: Score={scores[desk]:.3f}, Allocation=${raroc[desk]/1e6:.1f}M")
```

**Calculation**:

**Scores**:
- Equity: 1.2 × 0.35 = **0.420**
- Vol Arb: 1.8 × 0.20 = **0.360**
- Credit: 0.9 × 0.30 = **0.270**
- FX: 1.1 × 0.15 = **0.165**
- **Sum**: 1.215

**Allocations** (normalize to USD 40M):
- Equity: (0.420 / 1.215) × USD 40M = **USD 13.8M** (-1.23%)
- Vol Arb: (0.360 / 1.215) × USD 40M = **USD 11.9M** (+48.1%!)
- Credit: (0.270 / 1.215) × USD 40M = **USD 8.9M** (-25.9%)
- FX: (0.165 / 1.215) × USD 40M = **USD 5.4M** (-9.5%)
- **Total**: USD 40.0M ✓

**Comparison Table**:

| Desk | Pro-Rata | RAROC | Change | Comment |
|------|----------|-------|--------|-------|
| Equity | USD 14.0M | USD 13.8M | -1.23% | Minimal change |
| Vol Arb | USD 8.0M | USD 11.9M | **+48.1%** | **Huge increase** (best Sharpe) |
| Credit | USD 12.0M | USD 8.9M | **-25.9%** | **Big cut** (worst Sharpe) |
| FX | USD 6.0M | USD 5.4M | -9.5% | Moderate cut |

**Key Observations**:
1. **Vol Arb gets massive increase** (+USD 3.9M, +48.1%) due to high Sharpe (1.8)
2. **Credit gets big cut** (-USD 3.1M, -25.9%) due to low Sharpe (0.9)
3. **Equity and FX** relatively stable (good Sharpe, moderate changes)

#### Part (b): Why Cap Vol Arb Below RAROC-Implied Share?

**RAROC Allocation**: Vol Arb gets USD 11.9M (29.6% of budget)

**Reasons to Cap Vol Arb** (e.g., cap at USD 10M = 25%):

**1. Capacity Constraints**:
- Vol Arb strategies have **limited market capacity**
- Vol Arb opportunities (e.g., dispersion trades, vol arbitrage) are finite
- **Risk**: Giving USD 11.9M might force desk to take suboptimal trades to fill capacity

**2. Model Risk**:
- Vol Arb relies heavily on **volatility forecasting models**
- Model errors can cause large losses during sharp volatility regime shifts
- **Risk**: High Sharpe might be model-dependent, not robust

**3. Regime Dependency**:
- Vol Arb can perform well in **high-vol regimes**
- Can perform poorly in **low-vol regimes**
- **Risk**: Sharpe might be inflated by recent high-vol period (look-ahead bias)

**4. Concentration Risk**:
- Vol Arb USD 11.9M = 29.6% of firm risk (high concentration)
- If Vol Arb blows up, firm loses 30% of capital
- **Risk**: Diversification benefit lost (too much capital in one strategy)

**5. Liquidity Risk**:
- Vol Arb trades (e.g., index-vol futures, vol swaps) can be **illiquid in crises**
- Exit costs high during vol spikes (exactly when you need to exit)
- **Risk**: Can't reduce risk quickly when needed

**6. Correlation Breakdown**:
- Vol Arb correlations with other desks might be **low in calm markets** (diversification)
- But correlations **spike in crises** (everything moves together)
- **Risk**: Diversification disappears exactly when needed

**Production Example**:
```
Desk: Vol Arb
RAROC allocation: USD 11.9M (29.6%)
Capped allocation: USD 10.0M (25%)

Reason: Cap at 25% to:
- Maintain diversification (no desk >30%)
- Account for model risk (vol forecasting uncertainty)
- Preserve capacity for other strategies
```

#### Part (c): One Diversification Constraint

**Recommended Constraint**: **Maximum Single-Desk Concentration Limit**

**Constraint**:
```
VaR_desk_i ≤ 30% × Total_VaR_Budget
```

**For USD 40M budget**: No desk can exceed USD 12M (30% limit)

**Why This Constraint**:

**1. Diversification Principle**:
- **"Don't put all eggs in one basket"**
- Even if one desk has high Sharpe, concentration risk is dangerous
- **Example**: If Vol Arb gets 50% of budget and blows up, firm loses half its capital

**2. Correlation Breakdown**:
- In crises, correlations spike (as seen in Exercise 15)
- Diversification disappears when you need it most
- **Action**: Limit concentration so no single desk can wipe out firm

**3. Governance / Policy Expectations**:
- In many risk governance settings, concentration limits are expected (internal and/or regulatory).
- **Action**: Concentration limits reduce single-point-of-failure risk and make tail behavior more predictable.

**4. Model Risk Mitigation**:
- High-Sharpe desks might have model risk (look-ahead bias, overfitting)
- **Action**: Limit allocation to any single strategy (even if high Sharpe)

**5. Operational Risk**:
- Single desk with too much capital = key person risk, operational failures
- **Action**: Diversify across multiple desks/strategies

**Alternative Constraints** (other valid answers):

**Option 2: Minimum Diversification Ratio**:
```
Portfolio_VaR ≤ 0.85 × Σ(Standalone_VaR_desk)
```
- Ensures at least 15% diversification benefit
- Prevents over-concentration
- (Note: this sum-of-standalones cap is a coverage-ratio constraint, not the Choueifaty–Coignard "diversification ratio" DR = (Σ_i w_i σ_i) / σ_p used in the volatility-targeting literature.)

**Option 3: Correlation-Based Limits**:
```
If correlation(desk_i, desk_j) > 0.7, then VaR_i + VaR_j ≤ 40% of budget
```
- Limits highly correlated desk combinations (avoid "double-counting" similar risks)
- Ensures diversification across uncorrelated strategies
- **Example**: If Equity and Vol Arb both trade SPX (high correlation), cap their combined allocation

**Production Implementation**:

```python
def allocate_risk_budget_with_constraints(sharpe_ratios, historical_usage, 
                                          total_budget, max_concentration=0.30):
    """
    Allocate VaR budget using RAROC method with concentration constraints.
    
    Key constraints:
    - No desk can exceed max_concentration × total_budget
    - Total allocations must sum to total_budget
    - Remaining budget redistributed to uncapped desks
    
    Args:
        sharpe_ratios: Dict mapping desk names to Sharpe ratios
        historical_usage: Dict mapping desk names to usage percentages
        total_budget: Total VaR budget (e.g., USD 40M)
        max_concentration: Max fraction of total budget per desk (default 30%)
    
    Returns:
        Dict with final allocations per desk
    """
    # Step 1: Compute RAROC scores
    scores = {}
    for desk in sharpe_ratios:
        scores[desk] = sharpe_ratios[desk] * historical_usage[desk]
    total_score = sum(scores.values())
    
    # Step 2: Initial RAROC allocation
    allocation = {}
    for desk in scores:
        allocation[desk] = (scores[desk] / total_score) * total_budget
    
    # Step 3: Apply concentration constraint
    max_var_per_desk = max_concentration * total_budget
    excess_sum = 0
    
    for desk in allocation:
        if allocation[desk] > max_var_per_desk:
            excess_sum += (allocation[desk] - max_var_per_desk)
            allocation[desk] = max_var_per_desk
            print(f"Capped {desk} at ${max_var_per_desk/1e6:.1f}M (30% concentration limit)")
    
    # Step 4: Redistribute excess to uncapped desks
    if excess_sum > 0:
        uncapped_desks = {desk: val for desk, val in allocation.items() 
                         if val < max_var_per_desk}
        uncapped_total_score = sum(scores[d] for d in uncapped_desks)
        
        for desk in uncapped_desks:
            redistribution = excess_sum * (scores[desk] / uncapped_total_score)
            allocation[desk] += redistribution
            print(f"Redistributed ${redistribution/1e6:.2f}M to {desk}")
    
    # Verify sum equals total budget
    total_check = sum(allocation.values())
    assert abs(total_check - total_budget) < 1e-6, f"Allocation sum mismatch: {total_check} vs {total_budget}"
    
    return allocation

# Example usage
final_allocation = allocate_risk_budget_with_constraints(
    sharpe_ratios, historical_usage, 40e6, max_concentration=0.30
)
print("\nFinal Allocation with Constraints:")
for desk, alloc in final_allocation.items():
    print(f"  {desk}: ${alloc/1e6:.2f}M ({alloc/40e6*100:.1f}%)")
```

**Key Takeaways**:
- **Pro-Rata**: Simple, ignores performance (Credit gets same as Vol Arb)
- **RAROC**: Performance-weighted (Vol Arb +48.1%, Credit -25.9%)
- **Cap Vol Arb**: Due to capacity, model risk, regime dependency, concentration risk
- **Diversification constraint**: Max 30% per desk to maintain diversification and reduce concentration risk

---

<a id="exercise-18"></a>
### Exercise 18: VaR Backtesting — What Fails and Why

**💡 The Problem**: Your VaR model predicted 12.5 breaches over 250 days, but you observed 18 breaches clustered in three weeks. This signals model failure. Understanding which tests fail and why guides remediation.

**📚 Cross-References**: Section 28.4 (VaR Backtesting & Remediation), Section 28.4.2 (Kupiec/Christoffersen tests)

---

**Solution**

#### Part (a): Breach Ratio and Interpretation

**Given**:
- VaR confidence level: 95%
- Test period: 250 days (trading days)
- Expected breaches: 12.5 (5% of 250 days)
- Observed breaches: 18
- **Clustering**: Breaches occurred in three weeks (15 trading days)

**Breach Ratio**:

```python
def compute_breach_ratio(observed_breaches, expected_breaches):
    """
    Compute VaR breach ratio: observed / expected breaches.
    
    For a well-calibrated VaR model at 95% confidence:
    - Expected: 5% of days should breach VaR (1 in 20 days)
    - If ratio ≈ 1.0: Model is well-calibrated ✓
    - If ratio > 1.0: Model understates risk (VaR too low, too many breaches) ✗
    - If ratio < 1.0: Model overstates risk (VaR too high, too few breaches) ⚠
    
    Financial intuition:
    - Ratio > 1.3 (30% excess): Serious understatement, likely needs recalibration
    - Ratio 1.1-1.3: Borderline, investigate clustering or regime shifts
    - Ratio 0.8-1.2: Acceptable range (within statistical noise)
    
    Args:
        observed_breaches: Number of actual VaR breaches (e.g., 18)
        expected_breaches: Expected breaches = test_days × (1 - confidence)
                          e.g., 250 days × 0.05 = 12.5
    
    Returns:
        dict with breach statistics and interpretation
    """
    ratio = observed_breaches / expected_breaches
    excess_pct = 100 * (ratio - 1.0)
    
    # Interpret severity of breach ratio
    if ratio > 1.3:
        severity = 'SEVERE - likely model failure'
    elif ratio > 1.1:
        severity = 'MODERATE - investigate clustering'
    elif ratio >= 0.8:
        severity = 'ACCEPTABLE - within noise'
    else:
        severity = 'Conservative model (overstates risk)'
    
    return {
        'breach_ratio': ratio,
        'observed_breaches': observed_breaches,
        'expected_breaches': expected_breaches,
        'excess_pct': excess_pct,
        'interpretation': 'understated risk' if ratio > 1.0 else 'overstated risk',
        'severity': severity
    }

# Example
result = compute_breach_ratio(18, 12.5)
print(f"Observed: {result['observed_breaches']}")
print(f"Expected: {result['expected_breaches']}")
print(f"Breach Ratio: {result['breach_ratio']:.2f} ({result['excess_pct']:.0f}% excess)")
print(f"Interpretation: Model {result['interpretation']}")
```

**Result**: Breach Ratio = 18 / 12.5 = **1.44** (44% excess breaches)

**Interpretation**:
- **44% more breaches than expected** → Model is **understating risk**
- **Clustering in three weeks** → Model missed a **regime shift** or **volatility spike**
- **Implication**: VaR model needs recalibration (volatility underestimated during crisis period)

**Real-World Context**:
- **Expected**: 5% of days should breach VaR (1 in 20 days)
- **Observed**: 7.2% of days breached (18/250 = 7.2%)
- **Gap**: +2.2 percentage points (model understates risk by ~44%)

#### Part (b): Would Kupiec (Unconditional Coverage) Likely Pass?

**Answer: Kupiec test is BORDERLINE — might pass but breach rate is elevated.**

**Kupiec Test (Unconditional Coverage)**:

**Hypothesis**:
- H₀: True breach rate = 5% (model is correct)
- H₁: True breach rate ≠ 5% (model is wrong)

**Test Statistic**:

```python
from scipy.stats import chi2
import numpy as np

def kupiec_test(T, x, p, alpha=0.05):
    """
    Kupiec unconditional coverage test (likelihood ratio test).
    
    Tests if observed breach rate matches expected VaR confidence level.
    
    Null hypothesis H0: π = p (VaR model is correctly calibrated)
    Alternative H1: π ≠ p (VaR model is mis-calibrated)
    
    Where:
    - π = x/T = observed breach rate
    - p = expected breach rate (e.g., 0.05 for 95% VaR)
    
    Method: Likelihood Ratio Test
    - Compares likelihood under H0 (π = p) vs unrestricted (π = x/T)
    - Test statistic LR_UC ~ χ²(1) under H0
    
    
    Args:
        T: Total number of observations (e.g., 250 trading days)
        x: Number of observed breaches (e.g., 18)
        p: Expected breach rate (e.g., 0.05 for 95% VaR)
        alpha: Significance level for test (default 0.05 = 5%)
    
    Returns:
        dict with:
            - test_statistic: LR_UC statistic
            - critical_value: χ²(1) critical value at alpha
            - p_value: Probability of observing LR_UC this large under H0
            - observed_rate: Actual breach rate x/T
            - expected_rate: Expected rate p
            - reject_null: Boolean, True if we reject H0 (model fails)
            - conclusion: 'FAIL' or 'PASS'
    """
    # Step 1: Compute observed breach rate
    pi_obs = x / T  # e.g., 18/250 = 0.072 = 7.2%
    
    # Step 2: Likelihood ratio test statistic
    # LR_UC = -2 × ln[L(H0) / L(H1)]
    # 
    # Likelihood under H0 (π = p):
    #   L(p) = (1-p)^(T-x) × p^x
    # 
    # Likelihood under H1 (π = π_obs):
    #   L(π_obs) = (1-π_obs)^(T-x) × π_obs^x
    
    # Handle edge cases to avoid log(0)
    if pi_obs == 0:
        pi_obs = 1e-10  # Numerical stability
    if pi_obs == 1:
        pi_obs = 1 - 1e-10
    
    # Compute likelihoods (in log space for numerical stability)
    log_L_restricted = (T - x) * np.log(1 - p) + x * np.log(p)
    log_L_unrestricted = (T - x) * np.log(1 - pi_obs) + x * np.log(pi_obs)
    
    # LR statistic: -2 × log likelihood ratio
    LR_uc = -2 * (log_L_restricted - log_L_unrestricted)
    
    # Step 3: Critical value from χ²(1) distribution
    critical_value = chi2.ppf(1 - alpha, df=1)  # e.g., 3.84 for α=0.05
    
    # Step 4: Compute p-value (probability of observing LR_UC this large)
    p_value = 1 - chi2.cdf(LR_uc, df=1)
    
    # Step 5: Test decision
    reject_null = (p_value < alpha) or (LR_uc > critical_value)
    
    return {
        'test_statistic': LR_uc,
        'critical_value': critical_value,
        'p_value': p_value,
        'observed_rate': pi_obs,
        'expected_rate': p,
        'excess_breaches_pct': (pi_obs - p) / p * 100,  # e.g., +44%
        'reject_null': reject_null,
        'conclusion': 'FAIL (reject H0)' if reject_null else 'PASS'
    }

# Example: 18 breaches out of 250, expected 5%
result = kupiec_test(T=250, x=18, p=0.05)
print(f"Kupiec Test Results:")
print(f"  Observed breach rate: {result['observed_rate']:.1%}")
print(f"  Expected breach rate: {result['expected_rate']:.1%}")
print(f"  Test statistic: {result['test_statistic']:.2f}")
print(f"  Critical value: {result['critical_value']:.2f}")
print(f"  p-value: {result['p_value']:.3f}")
print(f"  Conclusion: {result['conclusion']}")
```

**Calculation**:
- T = 250 (total days)
- x = 18 (observed breaches)
- p = 0.05 (expected breach rate)
- π = 18/250 = 0.072 (observed breach rate)
- LR_uc ≈ **2.26** (test statistic)
- Critical value (χ²(1), 5%): **3.84**

**Result**: LR_uc ≈ 2.26 < 3.84 → **Might pass** (close call)

**However**, with **18 breaches vs 12.5 expected**, the test is **borderline**:
- **p-value**: Approximately 0.10-0.15 (not significant at 5%, but close)
- **Interpretation**: Test might pass, but **breach rate is elevated** (44% excess)

**Why It Might Pass**:
- **Sample size effect**: 250 days is moderate (not huge)
- **Statistical noise**: 18 vs 12.5 might be within confidence interval
- **5% significance level**: Requires strong evidence to reject

**Production Interpretation**:
- **Even if test passes**, 44% excess breaches is **concerning**
- **Action**: Investigate why breaches are high (don't just rely on test)

#### Part (c): Would Christoffersen (Independence) Likely Pass?

**Answer: No, Christoffersen independence test would likely FAIL.**

**Christoffersen Test (Conditional Coverage = Unconditional + Independence)**:

**Hypothesis**:
- H₀: Breaches are independent (no clustering)
- H₁: Breaches are clustered (dependent)

**Key Issue**: **18 breaches clustered in three weeks** (15 trading days)

**Test Logic**:
Sudden clustering in three weeks suggests:
- **Breach today** increases probability of **breach tomorrow** (dependence)
- Model missed a **volatility regime shift** (e.g., implied-vol spike)
- **Result**: Breaches are **not independent** (they cluster)

**Expected Independence**:
- If breaches were independent: 18 breaches spread randomly over 250 days
- Expected: ~1 breach per 14 days (250/18)
- **Observed**: 18 breaches in 15 days (massive clustering)

**Test Statistic** (simplified):
- Measures if breach probability depends on previous day's breach
- **Clustering signal**: P(breach_today | breach_yesterday) >> P(breach_today)

**Likely Result**:
- **LR_independence** statistic would be **large** (strong clustering signal)
- **p-value**: < 0.05 (highly significant)
- **Conclusion**: **REJECT independence** → Breaches are clustered

**Why Independence Fails**:
1. **Regime shift**: Volatility spiked in those three weeks (model missed it)
2. **Model lag**: VaR model uses rolling window (lagged response to vol spike)
3. **Volatility clustering**: Stress episodes cluster (multiple bad days close together)

#### Part (d): Two Remediation Steps if Tests Fail

**Remediation Step 1: Recalibrate Volatility Model**

**Approach**:
- **Identify issue**: VaR model underestimated volatility during crisis period
- **Action**: Recalibrate volatility forecast (e.g., GARCH, EWMA)
- **Methods**:
  1. **Decrease decay factor** (if using EWMA): λ = 0.94 → 0.90 (faster response)
  2. **Adjust GARCH parameters**: Increase persistence or shock sensitivity
  3. **Regime-switching model**: Use different vol parameters for crisis vs normal
  4. **Stress VaR adjustment**: Higher multiplier for persistent stressed periods

**Example**:
```python
# Before: EWMA with λ = 0.94 (standard RiskMetrics)
vol_forecast = ewma_vol(returns, lambda_=0.94)

# After: Faster response (lower λ) to capture vol spikes faster
vol_forecast = ewma_vol(returns, lambda_=0.90)

# Or: Regime-switching / conservative overlay (illustrative)
vol_index = get_implied_vol_index()  # choose a proxy for your market (e.g., an index-vol measure)
vol_threshold = 25                  # illustrative threshold; calibrate to your own history
regime_uplift = 1.3                 # illustrative uplift; policy-dependent
if vol_index > vol_threshold:
    vol_forecast = vol_forecast * regime_uplift
```

**Remediation Step 2: Add Volatility Regime Detection**

**Approach**:
- **Identify issue**: Model didn't detect vol regime shift (missed clustering)
- **Action**: Add regime detection and adjust VaR dynamically
- **Methods**:
  1. **Vol-index-based adjustment**: If a vol proxy exceeds a threshold, increase VaR conservatively (policy-dependent)
  2. **Recent volatility spike**: If recent vol > 2× long-term vol, increase VaR
  3. **Breach clustering alert**: If 3+ breaches in 10 days, auto-increase VaR by 20%
  4. **Stress VaR overlay**: Use higher of normal VaR or stress VaR during crises

**Example**:
```python
# Dynamic VaR adjustment based on regime
normal_var = compute_var(portfolio)

if detect_vol_regime_shift():
    # Crisis regime: use stress VaR
    stress_var = compute_stress_var(portfolio, stressed_window)
    var_used = max(normal_var, stress_var)  # conservative overlay (illustrative)
else:
    var_used = normal_var

# Or: vol-index-based adjustment (illustrative)
vol_index = get_implied_vol_index()
vol_threshold = 25     # illustrative
uplift_factor = 1.2    # illustrative
if vol_index > vol_threshold:
    var_used = normal_var * uplift_factor
```

**Alternative Remediation Steps** (other valid answers):

**Option 3: Extend Lookback Window**:
- **Issue**: 250-day window might miss recent vol regime
- **Action**: Use 500-day window or exponential weighting (more weight to recent data)

**Option 4: Model Validation and Review**:
- **Issue**: Model assumptions might be wrong (e.g., normality assumption fails)
- **Action**: Review model assumptions, test alternative models (Monte Carlo, EVT)

**Production Workflow**:
```
1. Identify clustering period (three weeks with 18 breaches)
2. Root cause analysis: Was it vol spike? Model lag? Missing risk factors?
3. Recalibrate: Adjust vol model parameters
4. Add regime detection: Dynamic VaR adjustment
5. Re-backtest: Verify remediation works (breach rate drops to ~5%)
6. Monitor: Track breach clustering going forward
```

**Key Takeaways**:
- **Breach ratio 1.44** (44% excess) → Model understates risk
- **Kupiec test**: Might pass (borderline), but breach rate is elevated
- **Christoffersen test**: Would FAIL (clustering detected, breaches not independent)
- **Remediation**: Recalibrate vol model, add regime detection, dynamic VaR adjustment
- **Production**: Don't just rely on tests—44% excess breaches needs investigation

---

<a id="exercise-19"></a>
### Exercise 19: EVT for Tail Risk

**💡 The Problem**: Historical simulation gives VaR(99.5%) = USD 8.2M, but EVT extrapolates to USD 9.4M (+15% uplift). Understanding why EVT gives higher VaR and when to use it is critical for tail risk management.

**📚 Cross-References**: Section 28.1.10 (Extreme Value Theory), Section 28.1.10 (GPD VaR/ES formulas)

---

**Solution**

#### Part (a): Interpret ξ = 0.22

**Given**:
- GPD shape parameter: ξ = 0.22
- Threshold: 90th percentile

**Interpretation**: **ξ = 0.22 indicates a heavy-tailed distribution (fat tails)**

**Mathematical Meaning**:
- **ξ > 0**: Heavy tail (Pareto-type distribution)
- **ξ = 0**: Exponential tail (light tail)
- **ξ < 0**: Bounded tail (rare, suggests data issues)

**Tail Behavior (Power-Law Decay)**:
- **ξ = 0.22**: Tail decays as x^(-1/ξ) = x^(-4.55) (power-law, polynomial decay)
- **Comparison**: Normal distribution has ξ ≈ 0 (exponential decay e^(-x²), much faster)
- **Implication**: Extreme losses in tail decay slowly → fat tails
  
**Visual intuition**:
- **Normal tail** (ξ ≈ 0): P(loss > x) decays super-exponentially, asymptotically $\sim e^{-x^2/2}/x$ (Mills's ratio) → probability drops exponentially
- **Heavy tail** (ξ = 0.22): P(loss > x) ∝ x^(-4.55) → probability drops polynomially (slower)
- **Result**: Events at 5σ, 6σ, 7σ are much more likely than normal distribution predicts

**Financial Interpretation**:
- **Heavy tail (ξ > 0)** means large losses are more likely than under a Normal model with the same variance.
- **Practical impact**: High-quantile VaR/ES estimates based on small samples can be unstable; EVT provides a principled extrapolation (with model risk and parameter uncertainty that should be reported).

#### Part (b): Why Does EVT Uplift VaR vs Empirical at 99.5%?

**Given**:
- Empirical VaR(99.5%) = USD 8.2M (from historical simulation)
- EVT VaR(99.5%) = USD 9.4M (+15% uplift)

**Why EVT Gives Higher VaR**:

**1. Extrapolation Beyond Observed Data**:
- **Empirical VaR**: Uses observed losses directly (no extrapolation)
- **EVT VaR**: Extrapolates tail using GPD fit (models unobserved extremes)
- **Example**: If you have 250 days of data, 99.5% VaR requires 0.5% tail = 1.25 observations
- **Problem**: 1.25 observations is insufficient (need many tail observations for stable estimate)
- **EVT solution**: Fit GPD to tail (e.g., top 10% = 25 observations), extrapolate to 99.5%

**2. Heavy-Tail Parameter (ξ = 0.22)**:
- **Normal distribution**: Tail decays exponentially (fast decay)
- **GPD with ξ = 0.22**: Tail decays as power-law (slow decay, fat tail)
- **Result**: EVT predicts larger losses beyond observed data (fat tails)

**3. Limited Historical Data**:
- **250 observations**: Only ~1-2 observations in 99.5% tail
- **EVT**: Uses more data (top 10% = 25 observations) to fit tail distribution
- **Result**: More stable tail estimate, but extrapolates beyond observed maximum

**Mathematical Intuition**:

```python
def compute_evt_var_formula(u, beta, xi, n_total, n_excesses, confidence):
    """
    Compute EVT VaR using GPD (Generalized Pareto Distribution) extrapolation.
    
    Formula (ξ ≠ 0): VaR_p = u + (β/ξ) × [((n/n_u) × (1-p))^(-ξ) - 1]
    Formula (ξ = 0): VaR_p = u + β × ln(n_u / (n × (1-p)))
    
    Where:
    - u: Threshold (e.g., 90th percentile of losses)
    - β: GPD scale parameter (spread of excesses above threshold)
    - ξ: GPD shape parameter (tail heaviness)
          ξ > 0: Heavy tail (power-law decay)
          ξ = 0: Light tail (exponential decay)
          ξ < 0: Bounded tail (rarely observed)
    - n: Total number of observations (n_total)
    - n_u: Number of excesses above threshold (n_excesses)
    - p: Confidence level (e.g., 0.995 for 99.5% VaR)
    
    Key insight: This formula extrapolates beyond observed data using the
    fitted tail distribution, accounting for fat tails when ξ > 0.
    
    
    Args:
        u: Threshold value (e.g., 90th percentile = USD 5M)
        beta: GPD scale parameter (e.g., USD 1.2M)
        xi: GPD shape parameter (e.g., 0.22)
        n_total: Total observations (e.g., 250 days)
        n_excesses: Number of excesses above threshold (e.g., 25)
        confidence: VaR confidence level (e.g., 0.995 for 99.5%)
    
    Returns:
        float: EVT VaR estimate in same units as u
    """
    import numpy as np
    
    p = confidence
    
    # Tail probability adjustment factor
    # Converts from tail exceedance probability to overall probability
    tail_prob = (n_total / n_excesses) * (1 - p)
    
    if abs(xi) < 1e-6:
        # Special case: ξ ≈ 0 (exponential tail, light tail)
        # Formula reduces to logarithmic growth
        VaR_evt = u + beta * np.log(n_excesses / (n_total * (1 - p)))
    else:
        # General case: ξ ≠ 0 (power-law tail)
        # For ξ > 0 (heavy tail): VaR grows faster than exponential
        # For ξ < 0 (bounded tail): VaR has upper bound
        VaR_evt = u + (beta / xi) * ((tail_prob)**(-xi) - 1)
    
    return VaR_evt

# Example: Compare empirical vs EVT VaR
var_empirical = 8.2e6  # USD 8.2M from historical simulation
var_evt = 9.4e6        # USD 9.4M from EVT

print(f"Empirical VaR(99.5%):  ${var_empirical/1e6:.1f}M (observed data)")
print(f"EVT VaR(99.5%):        ${var_evt/1e6:.1f}M (extrapolated)")
print(f"Uplift:                ${(var_evt - var_empirical)/1e6:.1f}M ({(var_evt/var_empirical - 1)*100:.0f}% higher)")
```

**GPD extrapolation formula**:
- **u** = threshold (90th percentile)
- **β** = scale parameter
- **ξ** = shape parameter (0.22, fat tail)
- **n/n_u** = ratio (total obs / excess obs)
- **p** = 0.995 (confidence level)

**Why Extrapolation Matters**:
- **Observed maximum loss**: USD 8.2M (might be rare, but happened once)
- **99.5% quantile**: Should represent losses worse than 99.5% of observations
- **EVT**: Extrapolates to unobserved extremes (losses worse than historical maximum)
- **Result**: USD 9.4M captures tail risk beyond observed data

#### Part (c): Would Uplift Be Larger or Smaller at 99.9%?

**Answer: The uplift would be LARGER at 99.9% than at 99.5%.**

**Reasoning**:

**1. Extrapolation Distance**:
- **99.5% VaR**: Extrapolates 0.5% into tail (closer to observed data)
- **99.9% VaR**: Extrapolates 0.1% into tail (further from observed data)
- **Result**: Further extrapolation → larger difference between empirical and EVT

**2. Heavy-Tail Effect**:
- **ξ = 0.22** (heavy tail) means tail decays slowly
- **As confidence level increases**: EVT predicts increasingly larger losses (fat tail)
- **Empirical VaR**: Stays near observed maximum (no extrapolation)
- **Result**: Gap widens at higher confidence levels

**3. Empirical VaR Limitation**:
- **250 observations**: 99.9% quantile = 0.1% tail = 0.25 observations (essentially max)
- **Empirical VaR(99.9%)**: ≈ USD 8.2M (same as 99.5%, just uses max observed)
- **EVT VaR(99.9%)**: Extrapolates further → USD 12.5M (illustrative)
- **Uplift**: (USD 12.5M - USD 8.2M) / USD 8.2M ≈ **~50%** (vs 15% at 99.5%) (illustrative)

**Mathematical Example**:
```
At 99.5%:
- Empirical: USD 8.2M
- EVT: USD 9.4M
- Uplift: 15%

At 99.9% (illustrative):
- Empirical: USD 8.2M (still max observed, no more data)
- EVT: USD 12.5M (extrapolated further)
- Uplift: ~50% (larger)
```

**General Pattern**:
- **Higher confidence levels** → **Larger EVT uplift** (extrapolation effect)
- **Heavy tails (ξ > 0)** → **Larger uplift** (fat tail effect)
- **Limited data** → **Larger uplift** (more extrapolation needed)

#### Part (d): How Many Excesses with 250 Observations? Is That Adequate?

**Given**:
- Total observations: 250
- Threshold: 90th percentile

**Number of Excesses**:
```
Excesses = Observations above 90th percentile
         = 250 × (1 - 0.90)
         = 250 × 0.10
         = 25 excesses
```

**Is 25 Excesses Adequate?**

**Answer: 25 excesses is BORDERLINE/MARGINAL (minimum acceptable)**

**Adequacy Criteria**:

**1. Minimum Recommendations**:
- **Academic literature**: 50-100 excesses for stable GPD fit
- **Industry practice**: Minimum 25-30 excesses (we have 25, at minimum)
- **Regulatory guidance**: FRTB requires sufficient data for modellability (typically 24+ obs/year)

**2. Parameter Stability**:
- **With 25 excesses**: ξ and β estimates have **high variance**
- **Confidence intervals**: Wide (e.g., ξ = 0.22 ± 0.10)
- **Risk**: Parameter uncertainty propagates to VaR estimate uncertainty

**3. Tail Estimation Quality**:
- **25 excesses**: Enough to fit GPD, but **extrapolation uncertainty is high**
- **99.5% VaR**: Extrapolates 0.5% into tail (reasonable with 25 excesses)
- **99.9% VaR**: Extrapolates 0.1% into tail (high uncertainty with 25 excesses)

**4. Comparison to Alternatives**:
- **Historical simulation**: Uses all 250 observations (but no tail extrapolation)
- **EVT with 25 excesses**: Uses 25 tail observations, extrapolates (more tail-focused)

**Recommendation**:

**For 99.5% VaR**: **25 excesses is acceptable (minimum)** ✓
- Can fit GPD reasonably
- Extrapolation distance is moderate (0.5% tail)
- Parameter uncertainty is manageable

**For 99.9% VaR**: **25 excesses is insufficient** ✗
- Extrapolation too far (0.1% tail)
- High parameter uncertainty
- **Action**: Need 50+ excesses for reliable 99.9% VaR

**Production Best Practices**:

**Option 1: Lower Threshold** (if possible):
- Use 85th percentile instead of 90th → 37.5 excesses (better)
- **Trade-off**: Lower threshold means GPD approximation less valid (needs higher threshold)
- Threshold selection in practice uses a mean-excess plot (plot mean(X-u | X>u) vs u; look for linearity above the chosen u) and a parameter-stability plot (look for ξ stabilizing as u rises). At the chosen u, you want enough excesses for stable MLE *and* the GPD asymptotic to apply.

**Option 2: Get More Data**:
- Extend lookback window: 250 days → 500 days
- **Result**: 50 excesses at 90th percentile (adequate)

**Option 3: Bootstrap/Resampling**:
- Use bootstrap to assess parameter uncertainty
- **Action**: Report confidence intervals for VaR estimates (e.g., USD 9.4M ± USD 0.8M)

**Code Example**:
```python
def assess_evt_adequacy(n_total, threshold_percentile=90):
    """
    Assess if EVT sample size (number of excesses) is adequate for tail estimation.
    
    Rule of thumb:
    - Minimum 25 excesses: Borderline acceptable for 99.5% VaR
    - Minimum 50 excesses: Adequate for 99.5% VaR, borderline for 99.9% VaR
    - Minimum 100 excesses: Good for 99.9% VaR and above
    
    Trade-off in threshold selection:
    - Higher threshold (e.g., 95th %ile) → fewer excesses, but GPD fits tail better
    - Lower threshold (e.g., 85th %ile) → more excesses, but GPD approximation less valid
    
    
    Args:
        n_total: Total number of observations (e.g., 250 trading days)
        threshold_percentile: Percentile threshold (e.g., 90 means top 10%)
    
    Returns:
        dict with adequacy assessment for different VaR levels
    """
    # Calculate number of excesses above threshold
    n_excesses = int(n_total * (1 - threshold_percentile / 100))
    
    # Assess adequacy based on empirical guidelines
    adequacy = {
        'n_total': n_total,
        'n_excesses': n_excesses,
        'threshold_percentile': threshold_percentile,
        'tail_fraction': (1 - threshold_percentile / 100),
        # VaR level assessments
        'for_995_var': 'adequate' if n_excesses >= 25 else 'insufficient',
        'for_999_var': 'adequate' if n_excesses >= 50 else 'insufficient',
        # Recommendations
        'status': 'borderline' if 25 <= n_excesses < 50 else ('adequate' if n_excesses >= 50 else 'insufficient'),
        'recommendation': (
            'Extend data to 500+ days or lower threshold' if n_excesses < 25
            else 'Adequate for 99.5% VaR, extend for 99.9%' if n_excesses < 50
            else 'Adequate for both 99.5% and 99.9% VaR'
        )
    }
    
    return adequacy

result = assess_evt_adequacy(n_total=250, threshold_percentile=90)
print(f"Excesses: {result['n_excesses']}")
print(f"99.5% VaR: {result['for_995_var']}")
print(f"99.9% VaR: {result['for_999_var']}")
```

**Key Takeaways**:
- **ξ = 0.22**: Heavy tail (fat tails, extreme losses more likely)
- **EVT uplifts VaR** because it extrapolates beyond observed data using GPD (fat tail)
- **Uplift larger at 99.9%** than 99.5% (further extrapolation, fat tail effect)
- **25 excesses**: Minimum acceptable for 99.5% VaR, insufficient for 99.9% VaR (need 50+)

---

<a id="exercise-20"></a>
### Exercise 20: FRTB ES, Liquidity Horizons, PLA, and Modellability

**💡 The Problem**: FRTB-style market-risk regimes use Expected Shortfall (ES), liquidity horizons, P&L attribution diagnostics (PLA-style), and modellability concepts. Treat implementation details (thresholds, horizons, pass/fail criteria) as **policy- and jurisdiction-dependent**.

**📚 Cross-References**: Section 28.1.9 (FRTB ES & Liquidity Horizons), Section 28.4.11 (ES Backtesting, PLA & Modellability)

---

**Solution**

#### Part (a): Scaling Factor for 60-Day Liquidity Horizon

**Given**:
- Base horizon: 10 days
- Target bucket: 60-day liquidity horizon (LH)

**FRTB Scaling Formula**:

```python
import numpy as np

def compute_liquidity_horizon_scaling(lh_bucket, lh_base=10):
    """
    Compute liquidity-horizon scaling factor (FRTB-style; verify your spec).
    
    Formula: Scaling Factor = √(LH_bucket / LH_base)
    
    Policy context (FRTB-style; verify your spec):
    - A base horizon is often 10 days.
    - Risk factors may be assigned to liquidity-horizon buckets (e.g., 10d, 20d, 40d, 60d, 120d).
    - Longer horizon → larger scaled shock → typically higher capital/limits usage.
    
    Financial intuition:
    - Square-root scaling assumes diffusion process (σ√t)
    - Illiquid positions can't be exited quickly → need larger buffer
    - Example: 60-day LH requires √6 ≈ 2.45× larger shock than 10-day
    
    
    Args:
        lh_bucket: Target liquidity horizon in days (e.g., 60)
        lh_base: Base liquidity horizon in days (default 10)
    
    Returns:
        float: Scaling factor (e.g., 2.45 for 60d vs 10d base)
    
    Example:
        >>> compute_liquidity_horizon_scaling(60, 10)
        2.449...  # 60-day factor
        
        >>> compute_liquidity_horizon_scaling(120, 10)
        3.464...  # 120-day factor (correlation risk)
    """
    scaling = np.sqrt(lh_bucket / lh_base)
    return scaling

# Example: 60-day LH from 10-day base
scaling_60d = compute_liquidity_horizon_scaling(60, 10)
print(f"60-day LH scaling factor: {scaling_60d:.2f}×")
print(f"Interpretation: 60-day shock = {scaling_60d:.2f}× larger than 10-day shock")

# Table of common LH buckets
lh_buckets = [10, 20, 40, 60, 120]
print("\nCommon LH Buckets:")
for lh in lh_buckets:
    scale = compute_liquidity_horizon_scaling(lh, 10)
    print(f"  {lh:3d}d: {scale:.2f}×")
```

**Calculation**:

Scaling Factor = √(60 / 10) = √6 ≈ **2.45**

**Answer**: Scaling factor = **2.45×** (60-day LH requires 2.45× larger shock than 10-day base)

**Intuition**:
- **Square-root scaling**: Assumes returns scale with √time (standard diffusion)
- **60 days = 6× longer** than 10 days → √6 ≈ 2.45× larger shock
- **Example**: If 10-day shock is USD 100K, 60-day shock = USD 100K × 2.45 = USD 245K

#### Part (b): Two Implications of Longer LHs for Capital and Limits

**Implication 1: Higher Capital Requirements**

**Mechanism**:
- Longer LHs → Larger shocks → Higher ES → Higher capital
- **Example**: Vol-of-vol (60d LH) gets 2.45× shock vs spot (10d LH) gets 1.0× shock
- **Result**: Illiquid risk factors (long LHs) drive capital higher

**Production Impact**:
```
Desk ES breakdown:
- Spot (10d): USD 5.0M
- Skew (20d): USD 3.0M × √2 = USD 4.2M
- Vol level (40d): USD 2.0M × √4 = USD 4.0M
- Vol-of-vol (60d): USD 1.5M × √6 = USD 3.7M
- Correlation (120d): USD 1.0M × √12 = USD 3.5M

Total ES: Aggregated (with correlations) = USD 15.2M
```

**Action**: Longer LHs → Higher capital → Constrains trading in illiquid instruments

**Implication 2: Limit Constraints on Illiquid Positions**

**Mechanism**:
- Longer LHs mean positions can't be exited quickly (illiquid)
- **Risk**: If you need to reduce risk, illiquid positions can't be sold quickly
- **Action**: Set lower limits on illiquid positions (long LH buckets)

**Production Impact**:
```
Position limits by LH:
- Spot (10d): USD 50M limit (can exit quickly)
- Vol-of-vol (60d): USD 20M limit (hard to exit, lower limit)
- Correlation (120d): USD 10M limit (very illiquid, strict limit)
```

**Rationale**: Can't rely on "we'll exit if needed" for illiquid positions (120d = 6 months to exit)

**Alternative Implications** (other valid answers):

**Implication 3: Portfolio Composition Bias**:
- Longer LHs penalize illiquid strategies (e.g., exotic options, correlation trades)
- **Action**: Desks shift to liquid strategies (spot, short-dated options) to reduce capital

**Implication 4: Stress Testing Requirements**:
- Longer LHs require longer stress scenarios (60d, 120d)
- **Action**: Build multi-month stress scenarios (vs 10-day for spot)

#### Part (c): PLA Snapshot — Pass or Fail?

**Given (BCBS d352, 2016 framing)**:
- Mean Ratio (MR): +0.07
- Variance Ratio (VR): +0.04
- Correlation (R): 0.96

**PLA-style pass criteria (illustrative; check your spec)**:

**1. Mean Ratio (MR)**: Standardized mean residual.
- **Formula**: $\mathrm{MR} = (\mu_{\mathrm{HPL}} - \mu_{\mathrm{RTPL}})/\sigma_{\mathrm{HPL}}$ — measures systematic bias of risk-theoretical P&L vs hypothetical (full-revaluation) P&L, scaled by HPL std.
- **Illustrative pass band**: $|\mathrm{MR}| \le 0.10$.
- **Interpretation**: $|\mathrm{MR}| \gt 0.10$ means the risk model has a centered bias larger than 10% of HPL's daily std — signals missing factors or pricing-model drift.
- **This case**: $|\mathrm{MR}| = 0.07 \le 0.10$ → **PASS** ✓

**2. Variance Ratio (VR)**: Fraction of HPL variance the risk model fails to capture.
- **Formula**: $\mathrm{VR} = (\sigma^2_{\mathrm{HPL}} - \sigma^2_{\mathrm{RTPL}})/\sigma^2_{\mathrm{HPL}} = 1 - \sigma^2_{\mathrm{RTPL}}/\sigma^2_{\mathrm{HPL}}$.
- **Illustrative pass band**: $|\mathrm{VR}| \le 0.20$.
- **Interpretation**: VR ≈ 0 means RTPL dispersion matches HPL; VR > 0 means RTPL is too tight (model dispersion too low); VR < 0 means RTPL is too wide.
- **This case**: $|\mathrm{VR}| = 0.04 \le 0.20$ → **PASS** ✓

**3. Correlation (R)**: Linear relationship between RTPL and HPL.
- **Formula**: $R = \mathrm{corr}(\mathrm{RTPL}, \mathrm{HPL})$ (Pearson).
- **Illustrative pass threshold**: $R \ge 0.95$.
- Note: R here is Pearson correlation in [-1, 1]; for a well-functioning risk model R should be close to 1.
- **Interpretation**: $R \ge 0.95$ means the model explains the directional pattern of P&L well; $R \lt 0.95$ flags missing risk factors or pricing-model mismatch.
- **This case**: $R = 0.96 \ge 0.95$ → **PASS** ✓ (close to the threshold, so monitor).

**Summary Assessment**:
- **MR**: +0.07 → **PASS** ✓
- **VR**: +0.04 → **PASS** ✓
- **R**: 0.96 → **PASS** ✓ (borderline)
- **Overall**: **PASS** (all three criteria met).

**Financial intuition**: PLA metrics check whether risk-theoretical P&L matches the actual revaluation P&L well enough for governance. The current FRTB rule (BCBS d489, 2019) replaces MR/VR with **Spearman correlation** and a **Kolmogorov-Smirnov** statistic on RTPL/HPL CDFs; the underlying question is the same.

**However**, **R = 0.96 is close to threshold (0.95)**, so:
- **Status**: Pass, but **monitor closely** (approaching failure).
- **Action**: Investigate why correlation isn't higher (e.g., target $\ge 0.98$); look for missing risk factors (vol-of-vol, skew dynamics, basis risk).

**If R were 0.94** (below 0.95), the model would **FAIL** the correlation criterion and remediation would be required.

#### Part (d): Modellability — 18 obs/year over 2 years

**Given**:
- Observations: 18 per year
- Period: 2 years
- Total observations: 18 × 2 = **36 observations**

**Modellability criteria (illustrative; check your spec)**:
1. **Minimum observations per year**: ≥ 24 observable prices per year *(illustrative threshold; verify)*
2. **Minimum observation period**: ≥ 1 year *(illustrative; policies often use longer windows)*
3. **Maximum gap**: No large gaps (exact rule is policy-dependent)
4. **Data quality**: Prefer real observable prices/trades over purely model-implied marks

**Assessment**:
- **Obs/year**: 18 < 24 → **FAILS** ✗ under the illustrative 24 obs/year criterion
- **Period**: 2 years ≥ 1 year → **PASS** ✓ (minimum period requirement met)
- **Gap check**: Not provided, assume no large gaps → **PASS** ✓
- **Overall**: **FAILS modellability** due to insufficient observations per year

**Answer**: **NON-MODELLABLE** under the illustrative 24 obs/year criterion

**Key point**: Even with 2 years of data, 18 obs/year is insufficient under the illustrative 24 obs/year criterion. Always verify the exact “observable” definition and thresholds in the rulebook/policy you are using.

**Capital Add-On**:

**If factor is non-modellable**:
1. It may be treated more conservatively for capital/limits (policy-dependent)
2. It may require a standardized or add-on treatment rather than the internal model number
3. A common pattern is a **stress-based add-on** for a non-modellable risk factor (NMRF-style)

**Calculation**:

```python
def compute_nmrf_capital_addon(nmrf_factor, stressed_window, multiplier=1.5):
    """
    Compute an NMRF-style (non-modellable risk factor) capital/limits add-on (policy-dependent).
    
    Context: If a risk factor fails modellability criteria (insufficient data):
    - Cannot use Internal Models Approach (IMA) for this factor
    - Must compute separate stressed ES for this factor
    - Add capital add-on on top of IMA capital
    
    Process:
    1. Identify a stressed window (policy-defined)
    2. Compute stress-ES for NMRF during this stressed period
    3. Apply a multiplier (policy-defined)
    
    Financial intuition:
    - NMRF factors have sparse data → higher uncertainty → higher capital
    - Penalty encourages desks to trade modellable factors (liquid markets)
    - Stressed ES ensures capital covers tail risk even with limited data
    
    
    Args:
        nmrf_factor: Time series or shock data for non-modellable risk factor
                     (e.g., vol-of-vol observations, exotic correlation)
        stressed_window: Date range string or tuple for stressed period
                        e.g., 'YYYY-MM-DD to YYYY-MM-DD'
        multiplier: Multiplier (default 1.5×; policy-dependent)
    
    Returns:
        dict with:
            - stress_es: Stressed ES during specified window
            - multiplier: Applied multiplier
            - capital_addon: Total NMRF capital add-on
            - obs_count: Number of observations in stressed window (for verification)
    """
    # Step 1: Compute stress-ES for NMRF during stressed window
    # Use high-confidence ES (e.g., 97.5%; policy-dependent) on stressed data
    stress_es = compute_stress_es(nmrf_factor, stressed_window, confidence=0.975)
    
    # Step 2: Apply regulatory multiplier
    # Higher multiplier if risk factor is particularly illiquid or uncertain
    capital_addon = stress_es * multiplier
    
    # Step 3: Count observations for audit trail
    obs_count = len(get_observations_in_window(nmrf_factor, stressed_window))
    
    return {
        'stress_es': stress_es,
        'multiplier': multiplier,
        'capital_addon': capital_addon,
        'obs_count': obs_count,
        'stressed_window': stressed_window
    }

# Example: NMRF factor with 18 obs/year
# Option 1: Accept NMRF add-on
result = compute_nmrf_capital_addon(nmrf_vol_of_vol_factor, stressed_window='YYYY-MM-DD to YYYY-MM-DD')
print(f"Stress-ES:              ${result['stress_es']/1e6:.2f}M")
print(f"Multiplier:             {result['multiplier']:.1f}×")
print(f"NMRF Capital Add-on:    ${result['capital_addon']/1e6:.2f}M")

# Option 2: Improve modellability (preferred)
print("\nTo avoid NMRF add-on:")
print("  - Source more data: 18 → 24+ obs/year (illustrative target)")
print("  - Extend period: 2 → 3+ years")
print("  - Use alternative market data providers")
```

**Example (illustrative)**:
- Stress-ES for NMRF factor: USD 2.1M
- Multiplier: 1.5×
- **NMRF capital add-on: USD 2.1M × 1.5 = USD 3.15M**

**Action**: Source more data (increase obs/year to ≥24) or accept NMRF add-on

#### Part (e): ES vs L-VaR Usage — Regulatory Capital vs Crisis Playbooks

**Given**:
- ES(97.5%) = USD 11.0M (drives regulatory capital)
- L-VaR (Liquidity-Adjusted VaR) = exit costs during crisis

**Usage Decision**:

**(i) Regulatory Capital**: **Use ES(97.5%)**

**Reasoning**:
- In some policy/regulatory contexts, capital is based on ES at a high confidence level (often **97.5%** in FRTB-style regimes). Verify your spec.
- ES is a coherent tail-risk measure under standard conditions and captures tail severity beyond VaR.
- **Action**: Calculate capital = ES × multiplier/add-ons as defined by the rule text / internal policy.

**Example (illustrative)**:
```
Regulatory Capital = ES(97.5%) × multiplier
                  = USD 11.0M × 2.5
                  = USD 27.5M
```

**(ii) Crisis Playbooks**: **Use L-VaR (Liquidity-Adjusted VaR)**

**Reasoning**:
- **Crisis playbooks**: Focus on **exit costs** (can we reduce risk quickly?)
- **L-VaR**: Accounts for bid-ask spreads, market impact, liquidation time
- **ES**: Measures tail risk, but doesn't account for exit costs

**Example**:
```
Normal VaR: USD 5.0M
L-VaR (crisis exit): USD 8.5M (70% higher due to widened spreads, market impact)

Crisis playbook:
- If L-VaR > USD 10M: Start reducing positions (exit costs too high)
- If ES > USD 15M: Regulatory capital concern (longer-term)
```

**Key Distinction**:
- **ES**: Regulatory capital (long-term risk, tail loss expectation)
- **L-VaR**: Operational risk (exit costs, immediate crisis response)

**Production Workflow**:
```
Daily monitoring:
1. ES(97.5%): Check regulatory capital adequacy
2. L-VaR: Check if positions can be exited if crisis hits
3. If L-VaR > threshold: Start reducing positions (proactive)
4. If ES > limit: Regulatory capital issue (notify risk committee)
```

**Key Takeaways**:
- **60-day LH scaling**: √(60/10) = √6 ≈ **2.45×** (square-root time scaling for diffusion)
  - Illiquid factors (vol-of-vol, correlation) require larger shocks → higher capital
- **Longer LHs → Two impacts**: 
  - (1) **Higher capital**: 2.45× shock → 2.45× higher ES contribution
  - (2) **Lower position limits**: Can't exit quickly → must constrain position sizes
- **PLA diagnostics**: MR=+0.07, VR=+0.04, R=0.96 → **PASS** under the illustrative thresholds above (borderline on R, so monitor unexplained P&L).
- **Modellability**: 18 obs/year is **non‑modellable** under the illustrative 24 obs/year criterion.
  - NMRF-style add-on (one pattern): Stress‑ES × multiplier (policy-dependent)
  - Action: Source more data (increase obs/year), or accept higher capital/limits usage per policy
- **ES vs L-VaR usage**: 
  - **ES(97.5%)** for regulatory capital in some frameworks (verify)
  - **L-VaR** for crisis playbooks (operational, exit cost focus)
  - Different purposes → use both in production risk management

---

**End of Solutions for Exercises 16-20**

**📚 [← Part A (Exercises 1-10)](ch28_solutions_a.md) | [← Part B (Exercises 11-15)](ch28_solutions_b.md)**

**📋 [← Back to Chapter 28](../chapters/ch28_portfolio_risk_and_scenario_engine.md) | [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md)**
