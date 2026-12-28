# Chapter 28: Portfolio Risk & Scenario Engine for Options {#chapter-28-portfolio-risk-scenario-engine-for-options}

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 27](ch27_model_validation_monitoring_governance.md) | [Ch 29 →](ch29_cross_asset_survey.md) | [💡 Solutions A](../solutions/ch28_solutions_a.md) · [B](../solutions/ch28_solutions_b.md) · [C](../solutions/ch28_solutions_c.md)

**⏱️ Reading Time**: 6-8 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐⭐☆☆ (risk metrics intuition is accessible)
- Mathematical: ⭐⭐⭐☆☆ (VaR/CVaR theory, extreme value theory)
- Implementation: ⭐⭐⭐⭐☆ (portfolio risk systems with scenario engines)
- Production: ⭐⭐⭐⭐⭐ (risk reporting is mission-critical for regulatory compliance)

**🎯 Career Relevance**: 
- **Quant Researcher**: Important - Risk modeling research and methodology
- **Quant Trader**: Essential - Daily risk monitoring, VaR limits, position sizing
- **Quant Developer**: Essential - Building risk engines and reporting systems
- **Model Risk**: Essential - Validating risk models and regulatory compliance

**Prerequisites**: 
- Ch 26: Hedging & Execution (understanding realized P&L components)
- Ch 24: Time Series (volatility forecasting for risk)

**After this chapter, you can claim on your CV**:
- "Implemented VaR/CVaR risk engine with Monte Carlo and historical simulation for options portfolios"
- "Developed comprehensive portfolio scenario analysis system with stress testing and capital allocation"

---

> **Scope note (important)**: Many numbers/thresholds in this chapter are **illustrative**. Where we mention regulatory frameworks (e.g., Basel / FRTB), it is to motivate design choices; exact horizons, confidence levels, multipliers, and validation criteria are **jurisdiction- and institution-specific** and change over time.

## Fast Path (Read This First)

- **VaR** is a *quantile* of the loss distribution; **ES/CVaR** is the *average tail loss*. They answer different questions.
- For **options portfolios**, non-linear payoffs + vol surfaces mean **delta-normal VaR can mislead**; prefer **full revaluation** (historical/MC) for “official” numbers.
- **Historical VaR** depends on lookback window and weighting; treat these as **model choices** and backtest them.
- **Liquidity and liquidation horizons** can dominate: separate *market risk* from *exit costs* (and make the assumptions explicit).
- **Multi-day horizons** for options are not just √time scaling; when gamma/theta matters, **simulate paths and revalue**.
- A scenario engine is a pipeline: **risk-factor shocks → surface update → repricing → aggregation → attribution**.
- Backtesting needs both **breach frequency** and **breach severity**; clustering usually signals regime mismatch or missing risk factors.
- Attribution (component VaR/ES, Greeks, Shapley) is how risk becomes **actionable** (“what do we cut/hedge?”).

---

Value at Risk (VaR) answers: “How large could my loss be over the next day at a given confidence level?” More precisely, at confidence level $c$ (e.g., 95%), $\mathrm{VaR}_c$ is a quantile of the loss distribution: under the model, losses exceed $\mathrm{VaR}_c$ about $(1-c)$ of the time.

In practice, VaR is only the starting point. A production risk system also needs to: adjust for liquidity and liquidation costs (you cannot exit everything at mid), provide multi-horizon views (1-day vs multi-day), attribute risk to positions and factors (so the number is actionable), and explain changes over time (so the number is governable).

This chapter builds on volatility forecasting (Chapter 24), volatility surfaces (Chapter 22), and multi-factor attribution (Chapter 26) to create a production-grade risk management framework. We'll cover:

1. **VaR/CVaR Calculation**: Historical, parametric, and Monte Carlo methods with volatility surface integration
2. **Liquidity-Adjusted VaR**: Accounting for bid-ask spreads, market impact, and liquidation horizons
3. **Multi-Horizon Scaling**: Moving from 1-day to multi-day VaR (e.g., 10-day) with options-specific adjustments
4. **Stress VaR**: VaR under stressed calibration windows / stressed market conditions (policy-dependent)
5. **Expected Shortfall**: Coherent tail risk measure (used in many modern risk frameworks)
6. **Extreme Value Theory**: Modeling tail losses beyond historical samples
7. **Scenario Libraries**: Spot/vol/correlation/regime scenarios with historical recreation
8. **Copulas**: Modeling joint extreme events beyond linear correlation
9. **Risk Attribution**: Greeks decomposition, Component/Marginal VaR, and position ranking
10. **Risk Budgeting**: Optimal capital allocation across trading desks
11. **VaR Backtesting**: Kupiec/Christoffersen tests, breach analysis, and remediation
12. **VaR Change Attribution**: Explaining overnight VaR jumps

By chapter end, you'll have implemented the core building blocks of an institutional-style portfolio risk engine and scenario library (and you’ll know where the hard assumptions live).

---

## Section 28.1: VaR/CVaR Pipeline for Options

### 28.1.1: Method Choices and Comparison

**The Core Question**

You're managing a 500-position SPX options portfolio with USD 50M notional. Your risk officer asks: "What's our 1-day, 95% VaR?" You know yesterday's P&L was +USD 150K, but that's backward-looking. VaR quantifies forward-looking tail risk.

**Concept Map: Portfolio Risk Metrics (VaR/CVaR) & Decomposition**

```
                    PORTFOLIO RISK MEASUREMENT
                              |
              ┌───────────────┴───────────────┐
              |                               |
        VAR (Value-at-Risk)              CVaR (Conditional VaR)
        95th percentile loss             Expected loss beyond VaR
              |                               |
      "Lose at most \$X               "If exceed VaR, expect
       with 95\% confidence"            to lose \$Y on average"
              |                               |
              └───────────────┬───────────────┘
                              |
                  THREE COMPUTATION METHODS:
                              |
      ┌───────────────────────┼───────────────────────┐
      |                       |                       |
  HISTORICAL              PARAMETRIC            MONTE CARLO
  SIMULATION              (Variance-Covariance)  SIMULATION
      |                       |                       |
  Replay history          Assume normal           Simulate paths
  (250-500 days)          distribution            (10K scenarios)
      |                       |                       |
  Pros: No assumptions    Pros: Fast (μ, Σ)     Pros: Flexible
  Cons: Backward-looking  Cons: Wrong tails     Cons: Slow
              |                       |                       |
              └───────────────────────┼───────────────────────┘
                                      |
                                      ↓
                        RISK DECOMPOSITION
                                      |
      ┌───────────────────────────────┼───────────────────────────────┐
      |                               |                               |
  MARGINAL VAR                  INCREMENTAL VAR              COMPONENT VAR
  (∂VaR/∂Position)              (VaR_new - VaR_old)          (Σ Weights × Marginal)
      |                               |                               |
  Sensitivity to                Position-level               Attribution to
  small changes                 risk contribution            risk factors
      |                               |                               |
  Use for: Limits              Use for: New trades          Use for: P&L explain
      |                               |                               |
      └───────────────────────────────┼───────────────────────────────┘
                                      |
                                      ↓
              STRESS TESTING & SCENARIO ANALYSIS
                                      |
              Historical: crisis episodes (equity crash, vol spike, correlation jump)
              Hypothetical: Rates +200bp, Vol ×2
              Policy/regulatory: stressed calibration windows, multi-horizon views
```

**Key Insights**:
1. **VaR vs CVaR**: CVaR (Expected Shortfall) captures tail risk better
2. **Method Choice**: Historical (simple), Parametric (fast), MC (flexible)
3. **Decomposition**: Marginal VaR for limits, Component VaR for attribution
4. **Stress Tests**: Historical scenarios + hypothetical extremes

**Interview**: "How do you measure portfolio risk?" → VaR/CVaR + decomposition + stress tests

---

**Three Approaches**

> **🧭 Risk Engine Conventions (Read Once, Avoid Confusion Later)**  
> A VaR/ES engine for options has two layers that people often accidentally mix:
>
> 1. **Scenario generation (“shocks”)**: how do spot / vol / skew / correlation move over the risk horizon?  
>    - Historical simulation: replay realized moves.  
>    - Parametric / Monte Carlo: assume a statistical model for shocks.  
>    This layer is about *what can happen* (often described as a real‑world / “$P$-measure” view).
>
> 2. **Revaluation (“pricing”)**: given a shocked set of risk factors, how do you turn that into portfolio P&L?  
>    This is your valuation stack: surface update → repricing → aggregation. In practice it often reuses the same machinery you use for pricing/hedging (sometimes framed as “$Q$ inputs”), but in a risk report it is simply the mapping **risk factors → P&L**.
>
> **Carry convention**: decide whether deterministic carry (theta, financing accruals, fees) is included in VaR/ES or reported separately. Either can be defensible; what matters is documenting the convention and being consistent—especially for multi‑day horizons (see Section 28.1.8).

Production risk systems use three primary VaR methods, each with different trade-offs. Think of these as different lenses for viewing the same risk landscape—each reveals something the others might miss.

#### Historical Simulation

**What it is**: Rank historical P&L, pick the 5th percentile loss (for 95% VaR).

**The Intuition**: Imagine you're driving and want to estimate your worst-case commute time with 95% confidence. Historical simulation says: "Look at your last 250 commutes, sort them from slowest to fastest, and pick the 13th slowest (5th percentile). That's your VaR." You're literally replaying history and asking: "What if today looks like one of those bad days?"

**How it works**:
1. Collect 250-500 days of historical P&L for your portfolio
2. Sort the P&L series in ascending order (most-negative first, most-positive last)
3. VaR(95%) = -(P&L at the 5th percentile of the sorted series); the negative sign converts the worst-tail P&L (a loss) into a positive VaR number

**Concrete Example**: SPX options portfolio
- You have 500 positions worth \$50M notional
- For each of the last 250 days, you simulate what your P&L would have been
- Day 1: SPX moved -0.8%, implied vol +2 pts → portfolio P&L: -\$320K *(illustrative)*
- Day 2: SPX +0.5%, implied vol -1 pt → portfolio P&L: +\$180K *(illustrative)*
- ...
- Day 250: SPX -0.3%, implied vol flat → portfolio P&L: -\$85K *(illustrative)*

After 250 days, you sort all P&Ls and find:
- Worst day: -\$2.8M *(a large down day in the sample; illustrative)*
- 13th worst (5th percentile): -\$2.2M
- **Your 95% VaR = \$2.2M**

For SPX options, you'd simulate P&L each day by:
- Taking actual historical spot/vol/correlation moves
- Repricing all options using your vol surface (from Chapter 22)
- Computing portfolio P&L

**Why This Can Fail**: History is an input, not a guarantee. If your lookback window is dominated by calm regimes (or your current portfolio has risks that weren’t present historically), historical VaR can be slow to react to a new stress regime. This is why production risk frameworks pair historical VaR with scenario analysis and forward-looking volatility/shape diagnostics.

**Lookback Windows**

- **250 days (1 year)**: Common default; responsive but can be regime-dependent
- **500 days (2 years)**: More stable, but mixes regimes
- **Rolling vs fixed**: Rolling always uses latest 250 days; fixed keeps same window until review

**Weighted Approaches**

Standard historical simulation weighs all days equally. Exponential weighting favors recent data:

```python
# Exponentially Weighted Historical Simulation
# ============================================
# Gives more weight to recent observations to capture regime changes faster
# than equally-weighted historical simulation.
#
# Theory: Weight observation i with decay_factor^(T-i)
#   - T is most recent day (gets weight = 1)
#   - Older observations get exponentially smaller weights
#   - Example decay values for daily data: λ = 0.94 (often cited in EWMA/RiskMetrics-style), 0.97 (slower decay)

import numpy as np

# Configuration
decay_factor = 0.94  # Example EWMA decay (daily): smaller λ reacts faster, larger λ is smoother
n_obs = len(historical_returns)  # e.g., 250 days of historical P&L

# Step 1: Compute exponential weights
# Most recent (index n_obs-1) gets weight 1.0, oldest gets decay_factor^(n_obs-1)
weights = np.array([decay_factor ** (n_obs - 1 - i) for i in range(n_obs)])

# Step 2: Normalize weights to sum to 1 (probability measure)
weights = weights / np.sum(weights)

# Step 3: For VaR calculation
# Sort returns, compute cumulative weights, find percentile
sorted_indices = np.argsort(historical_returns)  # Sort from worst to best
sorted_returns = historical_returns[sorted_indices]
sorted_weights = weights[sorted_indices]
cumulative_weights = np.cumsum(sorted_weights)

# VaR at 95% confidence: find where cumulative weight crosses 0.05 (5th percentile)
var_index = np.searchsorted(cumulative_weights, 0.05)
VaR_95 = -sorted_returns[var_index]  # Negative because VaR is positive for losses

# Note: This gives more responsive VaR than equal-weighted historical simulation
# because recent market conditions get higher weight
```

Typical decay parameters:
- Daily data often uses λ in the ~0.94–0.99 range (choose via backtesting / stability trade-offs)
- Weekly/monthly summaries often use larger λ (slower decay)

**Pros & Cons**

✅ **Pros**:
- Non-parametric (no distributional assumptions)
- Captures fat tails and crisis clustering
- Easy to implement
- No Greeks required

❌ **Cons**:
- Requires long history (missing data issues)
- Assumes history repeats (regime changes problematic)
- Slow for large portfolios (full revaluation)
- Window selection arbitrary

#### Parametric/Delta-Gamma Method

**What it is**: Approximate portfolio P&L using Greeks, assume normality for returns.

**The Intuition**: Instead of replaying 250 days of history, parametric VaR says: "I'll measure how sensitive my portfolio is (using Greeks), then combine that with how volatile the market typically is (using statistics)." Concretely: if your delta-adjusted notional is \$10M (so a +1.0 fractional spot move would change P&L by \$10M) and SPX has a 1% daily vol, then 1σ daily delta P&L ≈ \$10M × 0.01 = \$100K, and 95% delta-VaR ≈ 1.645 × \$100K ≈ \$165K.

**Why This Is Powerful**: Imagine you're a trader with 10,000 positions. Historical simulation requires repricing all 10,000 positions for each of 250 historical days = 2.5 million pricings. Parametric VaR? Compute Greeks once (10,000 calculations), multiply by market statistics (1 calculation). That's 2,500× faster.

**The Delta-Gamma Approximation**

From Chapter 12, Taylor expansion:

$$
\Delta P \approx \Delta \cdot \Delta S + \tfrac{1}{2} \Gamma \cdot (\Delta S)^2 + V \cdot \Delta \sigma + \Theta \cdot \Delta t + \dots
$$

**Breaking It Down**:
- $\Delta \cdot \Delta S$: linear term — if SPX moves \$40 and your share-equivalent delta is 100,000 (= \$100K of P&L per +\$1 spot move), you make or lose \$4M.
- $\tfrac{1}{2} \Gamma \cdot (\Delta S)^2$: quadratic term — for large spot moves, gamma (convexity) matters.
- $V \cdot \Delta \sigma$: vol sensitivity — if implied vol jumps (e.g., VIX +5 vol points), vega tells you the damage.
- $\Theta \cdot \Delta t$: time decay — options lose value each day even if nothing moves.

For institutional risk reporting it's customary to **convert all Greeks into return-based dollar exposures** ($\delta = \Delta \cdot S$, $\gamma = \Gamma \cdot S^2$) so the formula reads

$$
\Delta P \approx \delta \cdot r + \tfrac{1}{2} \gamma \cdot r^2 + V \cdot \Delta \sigma + \Theta \cdot \Delta t,
$$

where $r = \Delta S / S$ is the spot return. This is the convention the code below uses; the two forms are algebraically identical.

Parametric VaR assumes:
- Spot returns $r$ are Normal with mean 0 and variance $\sigma_r^2$.
- Vol changes $\Delta \sigma$ are Normal with mean 0 and variance $\sigma_{\Delta\sigma}^2$.
- No higher-order cross-effects beyond the explicit delta–vega covariance.

**Real-World Intuition**: You're approximating a curved surface (option P&L) with a parabola (delta-gamma). This works great for small moves (±1σ) but breaks down for crashes (±5σ). It's like approximating Earth as flat—fine for your neighborhood, terrible for intercontinental flights.

**Delta-Normal (Delta-Only) VaR**

Simplest case: Ignore gamma, vega, theta. Only delta risk.

```python
# Delta-Only VaR (Delta-Normal / Variance-Covariance Method)
# ===========================================================
# Simplest parametric VaR: ignores gamma, vega, theta. Only delta risk.
# Works well for near-delta-neutral portfolios or small moves.
#
# Assumption: Portfolio P&L ≈ Δ × ΔS, where ΔS ~ Normal(0, σ²)
#

import numpy as np
from scipy.stats import norm

# Step 1: Aggregate portfolio delta
# For each position i: delta_i × position_size_i × spot_price
# Portfolio delta = Σ(delta_i × size_i × spot)
#
# Example: 
#   Position 1: delta=0.6, size=100 contracts, spot=$4000 → contributes $240,000
#   Position 2: delta=-0.4, size=50 contracts, spot=$4000 → contributes -$80,000
#   Portfolio delta = \$240,000 - $80,000 = $160,000
#   Note: If the underlying has a contract multiplier (e.g., SPX = 100), include it
#   when computing dollar delta (delta × size × multiplier × spot). Examples here
#   assume multiplier = 1 for simplicity.
portfolio_delta = sum([pos.delta * pos.size * spot for pos in positions])

# Step 2: Compute portfolio P&L variance
# Var(ΔP) = Var(Δ × ΔS) = Δ² × Var(ΔS)
#
# Var(ΔS) is spot return variance (daily)
# Example: 15% annual vol → 0.15 / √252 ≈ 0.0094 daily vol → variance ≈ 0.0094² ≈ 0.000089
spot_variance = (spot_vol / np.sqrt(252))**2  # Daily variance from annual vol
portfolio_variance = portfolio_delta**2 * spot_variance

# Step 3: Compute VaR
# VaR(α) = -z_α × √(Var(ΔP))
# where z_α = Φ^(-1)(1-α) is the α-quantile of standard normal
#
# For 95% confidence: α = 0.95, so 1-α = 0.05
# z_{0.05} = Φ^(-1)(0.05) ≈ -1.645
# VaR is positive for losses, so we take absolute value
z_alpha = norm.ppf(0.05)  # ≈ -1.645 for 95% confidence
VaR_95 = -z_alpha * np.sqrt(portfolio_variance)  # Negative of z_alpha to get positive VaR

# Example: If portfolio delta = \$160,000 (delta-adjusted notional, i.e., the dollar
# P&L for a +1.0 fractional spot move), spot_vol = 15% annual, then:
#   daily return std σ_r = 0.15 / √252 ≈ 0.00945
#   portfolio_variance = 160000² × σ_r² = 2.56e10 × 8.93e-5 ≈ 2.29e6  (i.e., ($1,512)²)
#   VaR_95 = 1.645 × √(2.29e6) ≈ \$2,490
# The number scales linearly with portfolio delta: the same calculation with a delta of
# \$100M (a more institutional-scale book) gives VaR_95 ≈ \$1.55M.

# Limitation: Ignores gamma (convexity) and vega (vol sensitivity)
# For options portfolios with significant gamma/vega, use delta-gamma-vega VaR below
```

**Full Delta-Gamma-Vega VaR**

For options portfolios, include gamma and vega:

```python
# Multi-Factor Parametric VaR (Delta-Gamma-Vega Approximation)
# ============================================================
# More accurate for options portfolios with significant gamma and vega.
# Taylor expansion in returns r and absolute vol shock Δσ:
#     ΔP ≈ δ × r + ½ γ × r² + V × Δσ + Θ × Δt
#
# Convention (consistent dollar units throughout — no extra spot factors needed):
#   δ = ∂P/∂S × S       "delta-adjusted notional"  → δ × r is the delta P&L for return r
#   γ = ∂²P/∂S² × S²    "dollar gamma"             → ½γ × r² is the gamma P&L for return r
#   V = ∂P/∂σ           "dollar vega"              → V × Δσ is the vega P&L for absolute vol shock Δσ
#                                                    (vega per 1 vol point = V/100)
#   Θ = daily time-decay carry (dollars per day)

import numpy as np
from scipy.stats import norm

# Portfolio Greeks (illustrative dollar values for an SPX options book)
delta = 150_000_000      # δ  = \$150M delta-adjusted notional
gamma = -5_000_000_000   # γ  = -\$5B dollar gamma (short gamma)
vega = 100_000_000       # V  = \$100M per absolute vol unit (= \$1M per vol point)
theta = -50_000          # Θ  = -\$50K daily time decay (long-options book)

# Market parameters
spot_vol = 0.15          # 15% annual spot volatility
vol_of_vol = 0.30        # multiplicative vol-of-vol: σ(Δσ over dt) = vol_of_vol × σ × √dt
corr_spot_vol = -0.70    # spot–vol correlation (negative for equity)
dt = 1                   # 1 trading day

# Daily standard deviations (dimensionless return r; absolute vol change Δσ)
sigma_r = spot_vol / np.sqrt(252)                      # ≈ 0.00945
sigma_dsigma = vol_of_vol * spot_vol / np.sqrt(252)    # ≈ 0.00284 (absolute vol; = 0.284 vol pts)

# Step 1: Mean P&L (deterministic theta; long-options books have Θ < 0 → negative drift)
mean_PL = theta * dt

# Step 2: Variance of P&L (stochastic components)

# A. Delta variance: Var(δ × r) = δ² × σ_r²
var_delta = delta**2 * sigma_r**2

# B. Gamma variance: Var(½ γ × r²) = (½ γ)² × Var(r²)
# For r ~ N(0, σ²): Var(r²) = 2σ⁴; with kurtosis κ: Var(r²) = (κ-1) × σ⁴
kurtosis = 15.0  # illustrative heavy-tail kurtosis (κ = 3 for normal)
var_gamma = (0.5 * gamma)**2 * (kurtosis - 1) * sigma_r**4

# C. Vega variance: Var(V × Δσ) = V² × σ_dσ²
var_vega = vega**2 * sigma_dsigma**2

# D. Delta-vega cross term in Var(δ r + V Δσ): adds 2 × Cov(δ r, V Δσ).
#    Cov(δ × r, V × Δσ) = δ × V × ρ × σ_r × σ_dσ
#    (Cross terms involving γ r² are zero for zero-mean Gaussian r.)
cross_delta_vega = 2 * delta * vega * corr_spot_vol * sigma_r * sigma_dsigma

# Total variance of the Taylor expansion
var_PL = var_delta + var_gamma + var_vega + cross_delta_vega

# Step 3: VaR at 95% confidence
# VaR is reported as a positive loss: VaR = -(mean + z_{0.05} × σ_PL), z_{0.05} ≈ -1.645
z_alpha = norm.ppf(0.05)
VaR_95 = -(mean_PL + z_alpha * np.sqrt(var_PL))

# Numerical example with the values above:
#   σ_delta = δ × σ_r            ≈ \$150M × 0.00945 ≈ \$1.42M    → var_delta ≈ 2.01e12
#   σ_gamma = ½|γ| √(κ-1) σ_r²   ≈ \$2.5B × 3.74 × 8.93e-5 ≈ \$0.84M → var_gamma ≈ 7.0e11
#   σ_vega  = V × σ_dσ           ≈ \$100M × 0.00284 ≈ \$0.28M     → var_vega  ≈ 8.1e10
#   2 × Cov_δV = 2 δ V ρ σ_r σ_dσ ≈ -5.6e11   (negative ρ reduces variance)
#   var_PL  ≈ 2.01e12 + 0.70e12 + 0.08e12 - 0.56e12 ≈ 2.23e12   (σ_PL ≈ \$1.49M)
#   VaR_95  ≈ -(-\$50K) + 1.645 × \$1.49M ≈ \$50K + \$2.45M ≈ \$2.50M
# Each variance term scales quadratically in the corresponding Greek; halving δ shrinks
# var_delta by 4× but leaves var_gamma and var_vega unchanged.

# Note: For exotics, near-expiry positions, or large gamma/vanna, prefer full Monte Carlo —
# Taylor approximations are weakest precisely where they matter most.
```

Kurtosis enters the gamma variance because gamma P&L depends on $r^2$, and $\mathrm{Var}(r^2) = (\kappa - 1)\sigma_r^4$. For Gaussian returns $\kappa = 3$ so $\mathrm{Var}(r^2) = 2\sigma_r^4$; equity returns have heavier tails, so $\kappa$ is materially larger and gamma variance grows accordingly.

**When It Breaks**

Delta-gamma assumption fails for:
- Large spot moves (>2σ): Gamma higher-order terms matter
- Vol surface shifts: Skew changes, vol-of-vol not captured
- Barrier options: Discontinuity not approximated
- Near-expiry options: Theta becomes stochastic

**Pros & Cons**

✅ **Pros**:
- Extremely fast (100× faster than full revaluation)
- Works for any portfolio size
- Transparent (shows which Greeks drive risk)

❌ **Cons**:
- Approximates non-linear payoffs poorly
- Assumes normality (fat tails missed)
- Breaks for large moves or exotic structures
- Cross-effects (vanna, vomma) ignored

**When to Use**: Large portfolios, frequent recalculation, small expected moves

#### Monte Carlo Simulation

**What it is**: Simulate thousands of paths, reprice portfolio at each path, compute VaR from distribution.

**The Intuition**: Monte Carlo is the "brute force but accurate" method. Instead of assuming normality or relying on historical data, you say: "Let me generate 10,000 possible tomorrow scenarios using a realistic model, fully reprice my entire portfolio in each scenario, and see what the distribution looks like." It's like weather forecasting with ensemble models—run 1,000 simulations to see the range of outcomes.

**Why It's the Gold Standard**: Monte Carlo doesn't care about linearity, normality, or Taylor approximations. Got a barrier option that pays nothing if SPX touches 3500? MC handles it perfectly—just check if the path touched 3500. Got path-dependent Asian options? MC simulates the full path. Historical simulation only sees what happened; parametric VaR assumes nice distributions; Monte Carlo models reality.

**The Catch**: It's slow. Repricing 500 options in 10,000 scenarios = 5 million pricings. On a modern server, that's 15-30 minutes. Historical simulation? 2 minutes. Parametric? 1 second. You pay for accuracy with compute time.

**Full Revaluation Approach**

```python
def monte_carlo_var(portfolio, vol_surface, spot, n_sims=10000, horizon=1, 
                    spot_vol=0.15, vol_of_vol=0.30, corr_spot_vol=-0.70):
    """
    Full Monte Carlo VaR with Volatility Surface Integration
    =========================================================
    Most accurate VaR method: full revaluation under simulated market scenarios.
    Handles all option payoffs (vanillas, exotics, path-dependent) correctly.
    
    Args:
        portfolio: List of option positions with strikes, maturities, types
        vol_surface: Volatility surface object (from Chapter 22, SVI parameterization)
        spot: Current spot price (e.g., SPX = 4000)
        n_sims: Number of Monte Carlo simulations (10K-100K, more for tail accuracy)
        horizon: Time horizon in days (e.g., 1 for 1-day, 10 for a multi-day horizon)
        spot_vol: Annual spot volatility (e.g., 0.15 for 15%)
        vol_of_vol: Volatility of volatility (e.g., 0.30 for 30%)
        corr_spot_vol: Spot-vol correlation (negative for equity, typically -0.6 to -0.8)
    
    Returns:
        VaR_95: 95% Value at Risk (positive dollar amount representing loss)
        results: P&L distribution (for ES, diagnostics)
    
    """
    import numpy as np
    
    # Step 1: Price portfolio at current market (t=0)
    P_today = price_all_positions(portfolio, spot, vol_surface)
    
    # Storage for simulated P&L
    results = np.zeros(n_sims)
    
    # Step 2: Monte Carlo simulation loop
    for sim in range(n_sims):
        # A. Generate correlated shocks for spot and vol
        # Use Cholesky decomposition for correlation
        #
        # Z1, Z2 ~ N(0,1) independent
        # ΔS/S = σ_S × Z1 × √(dt)
        # Δσ = σ_vol × (ρ × Z1 + √(1-ρ²) × Z2) × √(dt)
        #
        # This gives Corr(ΔS, Δσ) = ρ
        
        Z1 = np.random.normal(0, 1)  # Independent standard normal
        Z2 = np.random.normal(0, 1)  # Independent standard normal
        
        dt = horizon / 252  # Convert days to years (252 trading days/year)
        
        # Spot return (log-normal assumption)
        spot_return = spot_vol * Z1 * np.sqrt(dt)
        spot_new = spot * (1 + spot_return)  # Linear approximation (for small dt)
        # More accurate: spot_new = spot * np.exp(spot_return - 0.5*spot_vol**2*dt)
        
        # Volatility change (absolute, not percentage)
        # Correlated with spot via ρ
        vol_shock = vol_of_vol * spot_vol * (corr_spot_vol * Z1 + 
                                              np.sqrt(1 - corr_spot_vol**2) * Z2) * np.sqrt(dt)
        
        # B. Evolve volatility surface
        # Sticky-delta assumption: vol at fixed moneyness (K/S) stays constant
        # So as spot moves, vol surface shifts accordingly
        # Also add vol shock (parallel shift + skew adjustment)
        new_surface = evolve_vol_surface(
            vol_surface,
            spot_old=spot,
            spot_new=spot_new,
            vol_shock=vol_shock,
            time_decay=dt,  # Vol surface ages by dt
            method='sticky-delta'  # Can also use 'sticky-strike' or 'hybrid'
        )
        
        # C. Reprice all positions at new spot and vol surface
        # This is full revaluation (no Taylor approximations)
        # Handles: barriers, digitals, exotics, American exercise, etc.
        P_new = price_all_positions(portfolio, spot_new, new_surface)
        
        # D. Compute P&L for this path
        pnl = P_new - P_today
        results[sim] = pnl
    
    # Step 3: Compute VaR from P&L distribution
    # VaR(95%) = negative of 5th percentile (worst 5% of losses)
    # Note: P&L is positive for gains, negative for losses
    # VaR is quoted as positive for losses, so we take negative of percentile
    VaR_95 = -np.percentile(results, 5)
    
    # Also compute Expected Shortfall (CVaR) for tail risk measure
    VaR_threshold = np.percentile(results, 5)
    ES_95 = -np.mean(results[results <= VaR_threshold])
    
    # Return VaR, ES, and full P&L distribution for further analysis
    return {
        'VaR_95': VaR_95,
        'ES_95': ES_95,
        'pnl_distribution': results,
        'n_sims': n_sims
    }

# Note: For production, vectorize the inner loop for speed:
# - Generate all random numbers at once: Z = np.random.normal(0, 1, (n_sims, 2))
# - Vectorize spot/vol calculations across all paths
# - Use parallel pricing (multiprocessing) for large portfolios
```

**Simulation Methods**

**Geometric Brownian Motion (GBM)**:
```python
dS = μS dt + σS dW
```
Simplest, assumes constant vol (poor for options).

**Heston Stochastic Volatility** (from Chapter 24):
```python
dS = μS dt + √V S dW₁
dV = κ(θ - V)dt + ξ√V dW₂
```
Models vol clustering and mean reversion (better fit).

**Jump-Diffusion** (Merton model):
```python
dS = μS dt + σS dW + S dN  # N = Poisson jumps
```
Captures crash events (rare jumps / stress episodes).

**Variance Reduction**

Standard Monte Carlo converges slowly (error ∝ 1/√N). Use:
- **Antithetic variates**: Simulate (Z, -Z) pairs, halve simulations
- **Control variates**: Use delta-gamma as control (known expectation)
- **Importance sampling**: Overweight tail scenarios

**Convergence Diagnostics**

```python
# Monte Carlo Convergence Diagnostics
# ====================================
# Check if VaR estimate is stable (converged) or needs more simulations
#

import numpy as np
import matplotlib.pyplot as plt

# Method 1: Rolling window convergence
# Compute VaR using first N, first 2N, ..., full sample
# Stable estimate should not change much as N increases
rolling_vars = []
check_points = range(100, n_sims, 100)  # Check every 100 simulations

for i in check_points:
    # Compute VaR using first i simulations
    subset = results[:i]
    var_i = -np.percentile(subset, 5)  # 95% VaR
    rolling_vars.append(var_i)

# Plot rolling VaR: should flatten out (converge)
plt.plot(check_points, rolling_vars)
plt.xlabel('Number of simulations')
plt.ylabel('VaR estimate (USD M)')
plt.title('Monte Carlo Convergence: VaR vs Sample Size')
# If curve still trending, increase n_sims

# Method 2: Standard Error of VaR estimate
# For quantile estimators, SE depends on density at quantile
# Approximation (assuming roughly normal P&L distribution in tails):
# SE(q_α) ≈ √[α(1-α)] / [n × f(q_α)]
# where f(q_α) is PDF at quantile q_α
#
# Simpler approximation for large n:
# SE ≈ std(results) / √n  (rough upper bound)

alpha = 0.05  # 95\% VaR → 5th percentile
n = n_sims
std_pl = np.std(results)

# Bootstrap method for more accurate SE (preferred)
# Resample with replacement, compute VaR for each bootstrap sample
n_bootstrap = 1000
bootstrap_vars = []
for _ in range(n_bootstrap):
    bootstrap_sample = np.random.choice(results, size=n, replace=True)
    var_boot = -np.percentile(bootstrap_sample, 5)
    bootstrap_vars.append(var_boot)

SE_bootstrap = np.std(bootstrap_vars)  # Standard error from bootstrap

# 95\% confidence interval for VaR estimate
# True VaR lies in [VaR_95 - 1.96×SE, VaR_95 + 1.96×SE] with 95\% confidence
CI_lower = VaR_95 - 1.96 * SE_bootstrap
CI_upper = VaR_95 + 1.96 * SE_bootstrap

print(f"VaR(95%): ${VaR_95/1e6:.2f}M +/- ${1.96*SE_bootstrap/1e6:.2f}M")
print(f"95% CI: [${CI_lower/1e6:.2f}M, ${CI_upper/1e6:.2f}M]")

# Rule of thumb: SE should be <5% of VaR estimate
# If SE/VaR > 0.05, increase n_sims
relative_SE = SE_bootstrap / VaR_95
if relative_SE > 0.05:
    print(f"Warning: SE/VaR = {relative_SE:.1%} > 5%. Consider increasing simulations.")
    recommended_n = int(n_sims * (relative_SE / 0.05)**2)
    print(f"Recommended n_sims ≈ {recommended_n:,}")
```

**Pros & Cons**

✅ **Pros**:
- Most accurate (no approximations)
- Handles any payoff structure
- Captures tail risk naturally
- Vol surface evolution realistic

❌ **Cons**:
- Very slow (minutes for 500 positions, 10K paths)
- Requires computational infrastructure
- Calibration needed (vol-of-vol parameters)

**When to Use**: Exotic portfolios, high accuracy needed, end-of-day reporting

#### Comparison and Selection

**Illustrative example: 500-position index options portfolio (numbers made up)**

| Method | 1-day VaR (95\%) | Compute Time | Notes |
|--------|------------------|--------------|----------|
| Historical (lookback window) | \$2.8M | 2 min | Empirical tails; sensitive to window/weighting |
| Parametric (Greeks-based) | \$3.1M | 1 sec | Fast + decomposable; approximation/model assumptions |
| Monte Carlo (full revaluation) | \$3.4M | 15 min | Flexible; slower + calibration/model-risk heavy |
| CVaR / ES (95\%) | \$4.2M | - | Tail average (typically > VaR at same level) |

**Key Insights**:
- Historical VaR is driven by **the window you chose** (and whether recent data matches current regime).
- Parametric VaR is **fast and interpretable**, but inherits the limits of the approximation and distributional assumptions.
- Monte Carlo VaR can capture richer dynamics, but pushes risk into **calibration + governance**.
- ES/CVaR summarizes **tail severity**, not just a tail cutoff.

**Why Do Methods Differ?**

Understanding why these three numbers differ builds intuition:

1. **Historical (\$2.8M)**: Depends on the lookback window and weighting. If the window is dominated by calmer conditions (or misses a relevant kind of stress), the estimate can lag current risk.

2. **Parametric (\$3.1M)**: Uses current inputs (vol/correlation, Greeks). It can miss tail features (fat tails, skew, jumps) and higher-order nonlinearities unless you explicitly model them.

3. **Monte Carlo (\$3.4M)**: Highest because it:
   - Full-revalues the portfolio under simulated risk-factor moves (no Taylor approximation required)
   - Can incorporate richer joint dynamics (e.g., stochastic vol / jumps) when you have a validated model
   - Naturally captures nonlinearity and surface dynamics (skew/term structure shifts)

4. **CVaR (\$4.2M)**: Even higher because it averages over the entire tail beyond 95\%. VaR says "you won't lose more than \$3.4M with 95% confidence." CVaR says "but when you DO breach VaR (that 5% of bad days), your average loss is \$4.2M."

**Decision Framework: Which Method to Use?**

**Real-Time Trading (Need: <1 second)**  
Use: Parametric (Greeks-based) approximations for speed + a small scenario set for sanity checks.

**Intraday Limit Monitoring (Need: seconds)**  
Use: Parametric monitoring + conservative overrides (policy-driven) + “material divergence” alerts vs a slower full-reval number.

**End-of-Day Risk Report (Need: minutes)**  
Use: Full revaluation (historical or Monte Carlo), depending on governance and compute budget.

**Monthly Risk Review / Stress Testing (Need: <2 hours)**
- Use: All three methods + stress scenarios
- Why: Want multiple perspectives on tail risk
- Tradeoff: Labor intensive

**Quarterly Model Validation (Need: Overnight)**
- Use: Monte Carlo (100K simulations) + Historical (multiple windows)
- Why: Validating models, need statistical precision
- Tradeoff: Can run overnight

**Hybrid Approaches**

Production systems often combine methods:
- **Fast layer**: Greeks-based approximations for intraday monitoring and attribution
- **Slow layer**: Full revaluation VaR/ES for “official” reporting (EOD/overnight)
- **Scenario layer**: curated scenario library (historical + hypothetical) for “what breaks us?”

**Illustrative incident (numbers made up)**: During a fast volatility regime shift, a constant-input parametric VaR can lag while a full-revaluation approach (historical/MC) reflects the new surface dynamics. Treat large method divergences as a trigger to inspect vol inputs, non-linear exposures (gamma/vanna/volga), and scenario coverage.

---

> **💡 Interview Spotlight — Parametric vs Historical VaR for options: which method for production?**
>
> **🎯 60-Second Answer**: **Parametric (Greeks-based) VaR** is fast and decomposable, so it’s useful intraday for monitoring and explaining risk. **Historical (or Monte Carlo) full revaluation** is slower but more faithful for convex portfolios and tail behavior. In production, it’s common to run a fast parametric layer for monitoring and a slower full-reval layer for the “official” VaR/ES, with reconciliation and investigation when they diverge materially.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. **Parametric (delta-normal)**: approximate portfolio P&L by $\Delta^\top \Delta S$ and assume $\Delta S \sim \mathcal{N}(0,\Sigma)$  
>    → $\mathrm{VaR}_c \approx z_c \sqrt{\Delta^\top \Sigma \Delta}$.
> 2. **Delta–gamma**: include the quadratic term; the distribution is no longer normal  
>    → compute VaR via simulation of risk-factor moves or a numerical approximation.
> 3. **Historical full revaluation**: replay historical risk-factor shocks, reprice, take an empirical quantile.
> 4. **Multi-day horizons**: for options, prefer path simulation + revaluation over √time scaling when gamma/theta is material.
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Why does parametric underestimate for options?  
>   **A**: Non-linearity (gamma and higher-order Greeks), surface dynamics, and non-Gaussian moves make “quadratic + normal” approximations break in large moves.
> - **Q**: What do you do when historical and parametric disagree materially?  
>   **A**: Treat it as a diagnostic: check window/weights, current vol inputs, surface shifts, concentration/gamma, and data quality; then run targeted scenarios.
> - **Q**: How do you handle missing data in historical VaR?  
>   **A**: Proxy fill (SPX for missing single-name), bootstrap, or exclude day (never use zeros—creates false clustering)
>
> **✓ Sanity Checks**:
> - **Monotonicity**: increasing vol or position size should not reduce VaR (unit tests catch this).
> - **Cross-method reconciliation**: large persistent gaps should trigger investigation, not hand-waving.
> - **Backtesting**: breach rate should be close to $(1-c)$ over long samples; clustering suggests regime mismatch.
>
> **⚠️ Production gotcha**: Constant-input parametric VaR can “look fine” in calm regimes and then fail abruptly in a regime shift. Mitigations include regime-aware vol inputs (EWMA/GARCH), fat-tailed shocks, full revaluation for high-gamma books, and a maintained scenario library.

---

## Table of Contents

- [Section 28.1: VaR/CVaR Pipeline for Options](#section-28-1-varcvar-pipeline-for-options)
  - [28.1.1: Method Choices and Comparison](#section-28-1-1-method-choices-and-comparison)
  - [28.1.2: Options-Specific Considerations](#section-28-1-2-options-specific-considerations)
  - [28.1.3: Volatility Forecasting Integration](#section-28-1-3-volatility-forecasting-integration)
  - [28.1.4: Surface Interpolation and Extrapolation](#section-28-1-4-surface-interpolation-and-extrapolation)
  - [28.1.5: Implementation Details](#section-28-1-5-implementation-details)
  - [28.1.6: Production Example](#section-28-1-6-production-example)
  - [28.1.7: Liquidity-Adjusted VaR (L-VaR)](#section-28-1-7-liquidity-adjusted-var-l-var)
  - [28.1.8: Multi-Horizon VaR Scaling](#section-28-1-8-multi-horizon-var-scaling)
  - [28.1.9: FRTB Expected Shortfall (ES) & Liquidity Horizons](#section-28-1-9-frtb-expected-shortfall-es-liquidity-horizons)
  - [28.1.10: Extreme Value Theory (EVT) for Tail VaR/ES](#section-28-1-10-extreme-value-theory-evt-for-tail-vares)
- [Section 28.2: Scenario Library Design](#section-28-2-scenario-library-design)
  - [28.2.1: Spot Shock Scenarios](#section-28-2-1-spot-shock-scenarios)
  - [28.2.2: Volatility Level Scenarios](#section-28-2-2-volatility-level-scenarios)
  - [28.2.3: Volatility Skew Scenarios](#section-28-2-3-volatility-skew-scenarios)
  - [28.2.4: Correlation Shock Scenarios](#section-28-2-4-correlation-shock-scenarios)
  - [28.2.5: Regime-Based Scenarios](#section-28-2-5-regime-based-scenarios)
  - [28.2.6: Stress Testing Framework](#section-28-2-6-stress-testing-framework)
  - [28.2.7: Historical Scenario Recreation](#section-28-2-7-historical-scenario-recreation)
  - [28.2.8: Production Example](#section-28-2-8-production-example)
  - [28.2.9: Stress VaR Methodology (Basel III)](#section-28-2-9-stress-var-methodology-basel-iii)
  - [28.2.10: Dependence Modeling with Copulas](#section-28-2-10-dependence-modeling-with-copulas)
- [Section 28.3: Risk Attribution Analysis](#section-28-3-risk-attribution-analysis)
  - [28.3.1: Delta-Gamma-Vega Decomposition](#section-28-3-1-delta-gamma-vega-decomposition)
  - [28.3.2: Decomposition by Book/Tenor/Moneyness](#section-28-3-2-decomposition-by-booktenormoneyness)
  - [28.3.3: Greeks Contribution Analysis](#section-28-3-3-greeks-contribution-analysis)
  - [28.3.4: Correlation Risk Attribution](#section-28-3-4-correlation-risk-attribution)
  - [28.3.5: Concentration Risk](#section-28-3-5-concentration-risk)
  - [28.3.6: Interactive Dashboards](#section-28-3-6-interactive-dashboards)
  - [28.3.7: Production Example](#section-28-3-7-production-example)
  - [28.3.8: Incremental & Marginal VaR](#section-28-3-8-incremental-marginal-var)
  - [28.3.9: Risk Budgeting & Capital Allocation](#section-28-3-9-risk-budgeting-capital-allocation)
  - [28.3.10: Component ES and Shapley Allocation](#section-28-3-10-component-es-and-shapley-allocation)
- [Section 28.4: VaR Backtesting & Remediation](#section-28-4-var-backtesting-remediation)
  - [28.4.1: Backtesting Methodology](#section-28-4-1-backtesting-methodology)
  - [28.4.2: Statistical Tests](#section-28-4-2-statistical-tests)
  - [28.4.3: Breach Analysis](#section-28-4-3-breach-analysis)
  - [28.4.4: Model Validation](#section-28-4-4-model-validation)
  - [28.4.5: Performance Metrics](#section-28-4-5-performance-metrics)
  - [28.4.6: Remediation Process](#section-28-4-6-remediation-process)
  - [28.4.7: Regulatory Requirements](#section-28-4-7-regulatory-requirements)
  - [28.4.8: Continuous Improvement](#section-28-4-8-continuous-improvement)
  - [28.4.9: Production Example](#section-28-4-9-production-example)
  - [28.4.10: VaR Change Attribution](#section-28-4-10-var-change-attribution)
  - [28.4.11: ES Backtesting, FRTB PLA & Modellability](#section-28-4-11-es-backtesting-frtb-pla-modellability)
- [Key Takeaways](#key-takeaways)
- [Next Steps](#next-steps)
- [Exercises](#exercises)
  - [Foundations (Exercises 1-5)](#foundations-exercises-1-5)
  - [Liquidity, Horizons, and Surfaces (Exercises 6-10)](#liquidity-horizons-and-surfaces-exercises-6-10)
  - [Scenarios and Dependence (Exercises 11-15)](#scenarios-and-dependence-exercises-11-15)
  - [Attribution, Validation, and Regulation (Exercises 16-20)](#attribution-validation-and-regulation-exercises-16-20)
- [Solutions](#solutions)

---


### 28.1.2: Options-Specific Considerations

VaR for stocks is straightforward: normal returns assumption works. Options introduce non-linearities, vol surface dynamics, and time decay that break naive assumptions.

#### Non-Linear Payoffs

**The Gamma Problem**

Delta-gamma approximation assumes small moves. Consider a portfolio of short SPX straddles (negative gamma).

**Normal Market**: SPX moves ±1\%, delta-gamma captures P&L well.  
**Crisis**: SPX moves -5\%, option prices spike. Gamma term (½Γ×(ΔS)²) dominates, but even second-order is insufficient. True loss is worse than delta-gamma predicts.

```python
# Example: Short ATM straddle (negative gamma position)
spot = 4000
strike = 4000

# Illustrative Greeks (include sign for the *portfolio*):
delta = 0.0    # near-delta-neutral at inception
gamma = -25.0  # negative gamma for a short straddle (illustrative units)

# Short straddle: short call + short put (both ATM)
# Greeks: delta ≈ 0, gamma < 0 (negative), vega < 0

# Small move: delta-gamma approximation works well
spot_move = 40  # 1\% of 4000
delta_PL = delta * spot_move            # Linear term (≈ 0 for ATM straddle)
gamma_PL = 0.5 * gamma * spot_move**2   # Quadratic term (negative = loss)
total = delta_PL + gamma_PL             # Good approximation for small moves

# Large move: delta-gamma breaks down
spot_move = 200  # 5\% of 4000
# True loss includes higher-order terms (3rd, 4th moments)
# Delta-gamma can understate true loss for large moves
# because higher-order terms and surface dynamics can matter
```

**Second-Order Greeks**

Vanna (∂²P/∂S∂σ) and Vomma (∂²P/∂σ²) capture cross-effects:

```python
# Second-Order Cross-Greeks: Vanna and Vomma
# ===========================================
# Capture how first-order Greeks change with market moves
# Important for: Large positions, crisis scenarios, vol-sensitive portfolios
#

import numpy as np

# Portfolio cross-Greeks (example for SPX options portfolio)
vanna = 1200  # ∂²P/∂S∂σ: sensitivity of delta to vol changes
vomma = -850  # ∂²P/∂σ² (also called volga): sensitivity of vega to vol changes

# Market scenario: Stress (spot down, vol up)
spot_move = -0.05  # -5\% spot move
vol_move = 0.10  # +10 vol points (e.g., implied vol 0.15 → 0.25)

# A. Vanna Effect
# ===============
# Definition: Vanna = ∂²P/∂S∂σ measures how delta changes with vol
#
# Intuition: 
#   - For puts: vanna is often > 0 (delta becomes more negative when vol rises)
#   - For calls: vanna is often < 0 (delta becomes less positive when vol rises)
#   - In crisis: spot↓ and vol↑ happen together → vanna amplifies losses for short puts
#
# P&L contribution: Vanna × ΔS × Δσ
# (This is the cross-term in Taylor expansion beyond delta-gamma-vega)
vanna_effect = vanna * spot_move * vol_move

# Example: vanna=1200, spot_move=-5\%, vol_move=+10 vol points (0.10)
#   vanna_effect = 1200 × (-0.05) × 0.10 = -\$6,000 (additional loss)
#
# Magnitude: can be material when spot and vol move together; validate with full revaluation
# When vanna matters: large gamma positions, near-ATM options, stress scenarios

# B. Vomma Effect (also called Volga or Vega Convexity)
# ========================================================
# Definition: Vomma = ∂²P/∂σ² measures how vega changes with vol
#
# Intuition:
#   - Vomma (volga) measures volatility convexity: how vega changes as vol changes.
#   - The sign/magnitude depends on moneyness, maturity, and the portfolio mix.
#   - Treat it as a second-order sensitivity to be stress-tested rather than assumed away.
#
# P&L contribution: ½ × Vomma × (Δσ)²
# (This is the second-order term in vol space, analogous to gamma for spot)
vomma_effect = 0.5 * vomma * vol_move**2

# Example: vomma=-850, vol_move=+10 vol points (0.10)
#   vomma_effect = 0.5 × (-850) × (0.10)² = -\$4,250 (additional loss from vol convexity)
#
# Magnitude: can be material for large vol moves; validate with full revaluation
# When vomma matters: vol trading, large vega positions, vol spikes

# C. Combined Effect in Crisis Scenario
# ======================================
# In an illustrative equity stress:
#   - Spot down ~5\%, implied vol up ~10 vol points
#   - First-order: Delta loss + Gamma loss + Vega gain
#   - Second-order: Vanna amplifies losses, Vomma may add/reduce depending on sign
#
# Total second-order contribution
second_order_pnl = vanna_effect + vomma_effect

# Example calculation:
#   vanna_effect = -\$6,000
#   vomma_effect = -\$4,250
#   Total second-order = -\$10,250
#
# If first-order P&L was -$50,000, second-order adds -$10,250 (~20\% additional loss) (illustrative)

# When to include second-order Greeks in VaR:
# ✅ Include if: positions are material to risk limits; nonlinearity is significant; stress scenarios matter
# ❌ Skip if: exposures are small/linear; computation budget is tight; full revaluation is already used
```

When to include: Large positions, high vol-of-vol, near-expiry options.

**Exotic Structures**

- **Barriers**: Discontinuity at barrier (jump risk not captured)
- **Digitals**: Binary payoffs (extreme non-linearity)
- **Path-dependent**: Asian, lookback (need full Monte Carlo)

#### Volatility Surface Dynamics

Vol surfaces don't shift parallel. Strike-dependent and maturity-dependent moves matter.

**Sticky-Delta vs Sticky-Strike**

**Sticky-strike**: Vol at each strike stays constant  
**Sticky-delta**: Vol at each moneyness stays constant (OTM put vol = f(S/K))

Sticky-strike and sticky-delta are two **limiting assumptions**. Real markets often interpolate between them and can behave differently across regimes and underlyings. This affects which options gain/lose vol exposure.

**Vol Surface Scenarios** (Section 28.2 covers this in detail)

For VaR computation, you need vol surface evolution:

```python
# Simple parallel shift
vol_surface_new = vol_surface + vol_shock  # All strikes/times shift by same amount

# Skew change (steepening)
vol_skew_new = vol_skew_base * (1 + skew_shock)
# OTM puts gain vol, ATM loses vol

# Term structure twist
vol_term_new = vol_term_base + slope_shock * (T - T_avg)
# Short-dated vol up, long-dated down (flattening)
```

**Vol-of-Vol**

Uncertainty in vol itself creates vega risk amplification. Standard VaR models often treat vol moves too simplistically; richer models include an explicit “vol-of-vol” term as a calibrated parameter.

```python
# Vol-of-vol scaling
vol_change = vol_of_vol * Z * np.sqrt(dt)
# Z ~ Normal(0, 1)
# Larger vol-of-vol → bigger vol uncertainty → higher vega risk
```

#### Time Decay Effects

VaR horizon is typically 1-day. Theta (time decay / carry) contributes approximately linearly over time, with sign depending on whether you are long or short options.

**Theta Drag**

For long-option portfolios, theta reduces P&L over VaR horizon:

```python
# Theta accounting: be explicit about which "theta" you're using.
# Three conventions you'll see in the wild:
#   (a) Pricing-system "theta_per_day" (calendar days): ∂V/∂t with t in days.
#       theta_cost_h_calendar_days = theta_per_day * h
#   (b) Pricing-system "theta_per_year" (annualized): θ̄ such that θ̄/365 ≈ theta_per_day.
#       theta_cost_h_calendar_days = theta_per_year * (h / 365)
#   (c) "Trading-day theta": some books quote theta scaled to a 252-day calendar.
#       theta_cost_h_trading_days = theta_per_year * (h / 252)
#
# The dollar amount carried over a VaR horizon depends on which calendar you use.
# Best practice: pick one convention (preferably (a), with theta in $/day calendar
# days) and document it. Section 28.1.1's multi-factor parametric VaR uses (a)
# with Θ in dollars per (calendar) day.

# Example with convention (a):
theta_cost_1_day  = theta_per_day * 1
theta_cost_10_day = theta_per_day * 10  # 10× linear accumulation
```

The theta term is **deterministic** (its sign depends only on whether you are net long or short options, not on tomorrow's market). Whether to include it inside the VaR number is a *convention* — see Section 28.1.8 for the explicit signed-shift formula and the trade-off.

This is deterministic carry (the sign depends on the position). If you include carry/theta in the loss definition, it shifts the P&L distribution; it does not add stochastic tail risk by itself.

**Stochastic Theta**

In reality, theta changes with spot/vol moves (charm effect). Near-expiry options have very different theta if spot moves. Production systems account for this in full Monte Carlo.

#### Early Exercise Complications

**American Options**

Optimal exercise boundary matters for VaR:
- ITM options: Might exercise early if no time value left
- Dividends: Trigger early exercise

In stress scenarios, early exercise can change dramatically. Include exercise probability:

```python
# Probability of early exercise
prob_exercise = f(spot, strike, vol, time_to_expiry, dividend)

# Adjust VaR: if exercised early, lose premium but gain intrinsic
P&L_if_exercised = intrinsic_value - premium_paid
```

**Bermudan Options**

Exercise only on specific dates. Include dates in VaR horizon check.

#### Portfolio Aggregation

Individual position VaRs don't sum to portfolio VaR (unless perfect correlation).

**Correlation Modeling**

500 single-name options: Correlations matter for portfolio VaR.

```python
# Simplified two-position case
VaR_portfolio² = (VaR₁)² + (VaR₂)² + 2×ρ×VaR₁×VaR₂
```

If ρ = 0.7 *(illustrative)*:
- Standalone sum: VaR₁ + VaR₂ = \$2.0M + \$1.5M = \$3.5M
- Portfolio VaR: √(4.0 + 2.25 + 2×0.7×2.0×1.5) = \$3.2M
- Diversification benefit: \$300K (9\%)

**Correlation Breakdown**

In stress, correlations often rise toward 1, which reduces diversification. Section 28.2 models regime-dependent correlations.

**Cross-Asset Correlation**

Equity-credit, equity-FX, equity-rates correlations matter for multi-asset portfolios.

**Correlation Matrix Estimation**

- **Historical**: Sample correlation over lookback window (250-500 days)
- **Shrinkage**: Shrink to identity matrix for stability (Ledoit-Wolf)
- **Regime-dependent**: Different matrices for bull/bear/crisis (Markov switching)

---

### 28.1.3: Volatility Forecasting Integration

Chapter 24 taught you GARCH models for vol forecasting. Here, we integrate those forecasts into VaR.

#### GARCH-Based Volatility Forecasts

**The GARCH(1,1) Forecast**

Recall from Chapter 24:

```python
σ²ₜ₊₁ = ω + α·ε²ₜ + β·σ²ₜ
```

For multi-step-ahead forecast, iterate the GARCH recursion under the conditional mean — that is, $\mathbb{E}[\varepsilon^2 _ {t+k} \mid \mathcal{F} _ t] = \mathbb{E}[\sigma^2 _ {t+k} \mid \mathcal{F} _ t]$. Write the unconditional (long-run) variance as $\sigma^2 _ \infty = \omega/(1 - \alpha - \beta)$, and treat $\sigma^2 _ t$ as the one-step-ahead conditional variance the GARCH model produces at time $t$ (today's "operative" forecast):

```python
# h-day ahead conditional variance forecast (h ≥ 1):
#   pulls today's variance σ²_t toward the unconditional σ²_∞ at geometric rate (α+β)
σ²ₜ₊ₕ = σ²_∞ + (α+β)^h · (σ²ₜ - σ²_∞)

# As h → ∞, (α+β)^h → 0 (since α+β < 1 for stationarity), so σ²ₜ₊ₕ → σ²_∞.
# Intuition: today's variance shock decays geometrically at rate (α+β); a half-life
# of variance shocks is h_½ = ln(0.5)/ln(α+β) days, e.g., ~14 days for α+β = 0.95.
# Different texts shift the exponent by 1 depending on whether σ²_t means the
# conditional variance of r_t or of r_{t+1}; the geometric-decay-toward-σ²_∞
# intuition is the same either way.
```

**Using in VaR**

For parametric VaR, use forecasted vol:

```python
# 1-day ahead forecast
vol_forecast_1d = garch_forecast(returns, h=1)

# Multi-day ahead (e.g., 10-day)
vol_forecast_10d = garch_forecast(returns, h=10)
# Note: This accounts for mean reversion (better than √10 scaling)
```

**Uncertainty Quantification**

Forecasts are uncertain. Include confidence intervals:

```python
# Forecast with 95\% CI
vol_forecast, vol_lower, vol_upper = garch_forecast_with_CI(returns, h=10, CI=0.95)

# Conservative VaR: Use upper bound
VaR_conservative = compute_var(vol=vol_upper)
```

#### Term Structure Evolution

Options portfolios have multiple maturities. Vol forecasting must handle term structure.

**Multi-Maturity Forecasts**

```python
# Forecast vol for each maturity
maturities = [7, 14, 30, 60, 90, 180, 365]  # days

vol_forecasts = {}
for T in maturities:
    vol_forecasts[T] = garch_forecast_for_maturity(data, T)

# Surface evolution: vol(x, T) shifts based on forecast
```

**Vol Surface Time Decay**

As time passes, vol surface "ages":
- 30d options become 29d options
- Vol at 30d point shifts toward long-term mean

Model this in Monte Carlo by advancing time between simulations.

#### Regime-Dependent Volatility Models

Volatility exhibits regimes: low (10-15\%), normal (15-20\%), high (30-50\%).

**Markov Switching Model**

```python
# Two regimes: low vol (regime 1), high vol (regime 2)
transition_matrix = [[0.95, 0.05],  # From regime 1 to [regime 1, regime 2]
                     [0.10, 0.90]]  # From regime 2 to [regime 1, regime 2]

# Regime-specific vol forecasts
vol_regime1 = 0.12  # 12\%
vol_regime2 = 0.35  # 35\%

# Current regime probability
prob_regime1 = 0.8
prob_regime2 = 0.2

# Expected vol
expected_vol = prob_regime1 * vol_regime1 + prob_regime2 * vol_regime2
```

**Using in VaR**

Use regime probabilities to weight VaR scenarios:

```python
# Compute VaR in each regime
VaR_regime1 = compute_var(vol=vol_regime1)
VaR_regime2 = compute_var(vol=vol_regime2)

# Weighted VaR (if staying in current regime)
VaR_current = prob_regime1 * VaR_regime1 + prob_regime2 * VaR_regime2

# Or stress test: Assume regime switch
VaR_stress = VaR_regime2  # Worst-case regime
```

#### Realized vs Implied Volatility

**Realized Volatility**: Historical vol from returns (backward-looking)  
**Implied Volatility**: Market's vol expectation (forward-looking)

For VaR, use realized (historical data for forecasting). For stress testing, use implied (market's view of risk).

**Volatility Risk Premium**

Typically: Implied vol > Realized vol (insurance premium).

Stress test: What if premium disappears? (Implied → Realized, vol spikes higher.)

---

### 28.1.4: Surface Interpolation and Extrapolation

Chapter 22 taught you arbitrage-free vol surface construction using SVI. Here, we use those surfaces in VaR calculations.

#### Arbitrage-Free Surface Construction

**Recap**: SVI parameterization fits vol surface to market quotes with no-arbitrage constraints.

**Using in VaR**

For each Monte Carlo path or historical scenario, you need a complete vol surface (all strikes, all maturities). SVI provides this.

```python
# Compute VaR using SVI volatility surface (from Chapter 22)
def compute_var_with_svi(portfolio, market_quotes, n_sims=10000):
    """
    VaR calculation with arbitrage-free SVI volatility surface.
    
    Args:
        portfolio: List of option positions
        market_quotes: Market quotes (bid/ask/mid) for calibration
        n_sims: Number of Monte Carlo simulations
    
    Returns:
        VaR_95: 95\% Value at Risk
    """
    # Step 1: Fit SVI surface to market quotes
    # SVI ensures no arbitrage (butterfly spreads, calendar spreads)
    vol_surface = fit_svi(market_quotes)
    
    # Step 2: Monte Carlo simulation
    P_today = price_portfolio(portfolio, spot, vol_surface)
    pnl_distribution = []
    
    for sim in range(n_sims):
        # Generate random shocks
        return_shock = np.random.normal(0, spot_vol)
        vol_shock = np.random.normal(0, vol_of_vol)
        
        # Evolve spot price
        spot_shocked = spot * (1 + return_shock)
        
        # Evolve vol surface (SVI parameters shift with spot/vol moves)
        # Handles sticky-delta, skew changes, term structure evolution
        vol_surface_shocked = evolve_svi(vol_surface, vol_shock, spot_shocked)
        
        # Reprice portfolio at shocked spot and vol surface
        P_new = price_portfolio(portfolio, spot_shocked, vol_surface_shocked)
        
        # Store P&L
        pnl_distribution.append(P_new - P_today)
    
    # Compute VaR from P&L distribution
    VaR_95 = -np.percentile(pnl_distribution, 5)
    return VaR_95
```

#### Wing Extrapolation

Market quotes rarely cover deep OTM strikes. Extrapolate using Lee bounds.

**Lee (2004) Moment Formula**

Lee's "moment formula" bounds **how fast Black–Scholes implied total variance can grow in the wings** of the strike axis. Writing $w(k) = \sigma_{\mathrm{BS}}^2(k) \cdot T$ for total implied variance at log-moneyness $k = \log(K/F)$, Lee showed:

$$
\limsup_{k \to +\infty} \frac{w(k)}{|k|} \le \beta_R, \qquad \limsup_{k \to -\infty} \frac{w(k)}{|k|} \le \beta_L,
$$

with $\beta_R, \beta_L \in [0, 2]$ tied to the highest finite moments of the underlying. So far OTM, total implied variance grows **at most linearly** in $|k|$ (and the slope is bounded by 2). Equivalently the implied vol $\sigma_{\mathrm{BS}}(k) \to O(\sqrt{|k|/T})$ in the wings — slower than $|k|$, but it does not flatten out.

```python
# In words: implied variance can grow at most linearly in |log(K/F)|
# along each wing, with a slope bounded by 2. SVI parameterizations
# enforce this directly via the slope-of-wings parameters.
slope_left  = ...   # ≤ 2 (left tail / put wing)
slope_right = ...   # ≤ 2 (right tail / call wing)
# Use these as a sanity check on calibrated wing slopes; values approaching 2
# imply almost-no-tail in the underlying distribution.
```

**Stress Scenarios**

Test extreme wing scenarios:
- Wing vols × 2 in crisis
- Vol-of-vol shock to wing structure

---

### 28.1.5: Implementation Details

**Computational Efficiency**

Monte Carlo is slow. Optimize:

```python
# Pre-compute Greeks once
greeks = compute_greeks_all_positions(portfolio, vol_surface)

# For parametric VaR, reuse greeks
var_parametric = compute_var_from_greeks(greeks)

# For Monte Carlo, do full revaluation
var_mc = monte_carlo_var(portfolio, vol_surface, n_sims=10000)
```

**Parallelization**

```python
# Parallelize Monte Carlo across cores
from multiprocessing import Pool

def simulate_single_path(args):
    # Simulate one path, return P&L
    return simulate_and_price(args)

with Pool(n_cores) as pool:
    results = pool.map(simulate_single_path, [args] * n_sims)
```

**Caching**

Cache vol surface interpolations, Greeks, scenario results.

---

### 28.1.6: Production Example

**Portfolio Setup**

- 500 SPX options positions
- \$50M notional
- Mix: 40\% calls, 40\% puts, 20\% spreads
- Tenors: 7d to 365d
- Moneyness: 0.85 to 1.15

**VaR Results**

```python
# 1-day, 95\% VaR
var_historical_250d = 2.8e6  # \$2.8M
var_parametric = 3.1e6       # \$3.1M
var_monte_carlo_10k = 3.4e6  # \$3.4M

# Expected Shortfall (CVaR)
es_95 = 4.2e6  # \$4.2M

# Interpretation:
# - Historical too low (misses vol surface dynamics)
# - Parametric understates by 10\% (misses tail risk)
# - Monte Carlo most accurate
# - Tail beyond VaR is 24\% higher (ES vs VaR)
```

**Breakdown by Method (illustrative)**

The numbers below are **component VaRs (Euler allocation)** — each row is the position-weighted marginal contribution of a Greek to total portfolio VaR. By Euler's theorem (Section 28.3.8), they **add exactly to portfolio VaR** for a positively homogeneous risk measure. The point of the table is to compare *how each method allocates risk to delta vs gamma vs vega*, not to test additivity.

| Component VaR (Euler) | Historical | Parametric | Monte Carlo |
|-----------------------|------------|------------|-------------|
| Delta risk | \$2.1M | \$2.3M | \$2.3M |
| Gamma risk | \$0.5M | \$0.6M | \$0.8M |
| Vega risk | \$0.2M | \$0.2M | \$0.3M |
| **Total portfolio VaR (1-day, 95%)** | **\$2.8M** | **\$3.1M** | **\$3.4M** |

**Reading the table**: all three methods agree on roughly the same delta number (\~\$2.1–2.3M) but disagree most on gamma — Monte Carlo allocates 60% more to gamma than Historical, because full revaluation prices the convexity of large moves while a pure historical replay only sees moves that actually happened in the lookback window. Vega differences are small in absolute dollars but tell the same story: MC's surface evolution captures more skew/vol-of-vol risk than Historical's empirical replay.

**Why component VaRs are additive (and standalone VaRs are not)**: Euler allocation answers "what is each position's *marginal* contribution to the portfolio VaR I'm reporting?" Since portfolio VaR is the function being decomposed, the parts add up to the whole. Standalone VaRs ignore correlations entirely and would *overstate* the sum in a diversified book — that's exactly the gap component VaR closes.

**Analysis**:

- **Historical**: implicitly captures realized correlations and fat tails *within the lookback window*, but misses richer surface dynamics (skew shifts) that haven't been seen recently.
- **Parametric (Δ-Γ-V)**: captures gamma and vol-of-vol via a Taylor-+-normal-shocks recipe, but assumes Gaussian risk factors — so it misses tail co-movement.
- **Monte Carlo**: full revaluation under simulated risk-factor paths; the most flexible, at the cost of model and calibration risk.

---

### 28.1.7: Liquidity-Adjusted VaR (L-VaR)

⭐ **NEW**: Standard VaR often *implicitly* assumes liquidation at mid (or “model price”) with negligible market impact. This can be badly wrong for illiquid options.

**The Liquidity Problem**

You're running standard VaR and getting \$3.4M. But what if you actually need to exit your portfolio in a crisis? Illiquid options have:
- Wide bid-ask spreads (1-20\%)
- Market impact from trading size
- Long liquidation horizons (can't exit in 1 day)

Standard VaR: "You might lose \$3.4M if market moves against you"  
Reality: "If you try to exit, you may also pay bid-ask + impact costs that can be material (especially in stress)"

**Illustrative example (numbers made up): The liquidity mirage**

Your 1-day 95\% VaR prints **\$3.4M**. Risk asks: “What if we had to unwind today?”

In a stressed tape, liquidity can deteriorate sharply:
- Liquid index options may still trade, but spreads widen and impact becomes non-trivial.
- Less liquid strikes/tenors can see spreads widen by multiples, and depth can disappear.
- Some products can go effectively **one-sided** (you can exit only with a large concession).

A simple liquidation-cost estimate (toy model) is:
- per position $i$:  
  $LC_i \approx HS_i \times |PV_i| + \mathrm{Impact}_i(\mathrm{Size}_i, \mathrm{ADV}_i)$
- portfolio: $LC = \sum_i LC_i$

Then report something like:
- $\mathrm{LVaR} = \mathrm{VaR} + LC$ *(or a horizon-aware version; see Section 28.1.8)*

**Lesson**: liquidity assumptions change what your VaR number means when you try to act on it. Make those assumptions explicit.

#### Two Standard “Liquidity-Adjusted VaR” Definitions (and What They Mean Here)

Different teams mean different things by “liquidity-adjusted VaR.” Two common definitions in the risk literature are:

1. **VaR + unwind cost (normal vs stressed market)**  
   Compute a standard VaR on mid marks, then add an estimate of the cost of unwinding positions due to bid-offer spreads (and, in stressed variants, stressed spreads). Conceptually:
   - *Normal-market overlay*: $\mathrm{LVaR} = \mathrm{VaR} + \sum_i \frac{s_i \alpha_i}{2}$  
     where $s_i$ is a (dollar) bid-offer spread and $\alpha_i$ is position size in units.
   - *Stressed overlay*: use stressed spreads (or a stressed spread model) in the same unwind-cost term.

   In an options book, “unwind cost” is typically driven by:
   - half-spreads by strike/tenor/liquidity tier, and
   - impact for size vs depth/ADV (execution matters; see Chapter 26).

2. **Spread-adjusted (LAdj-VaR) add-on**  
   Model the bid-ask spread as stochastic via the **relative spread** $S = (\mathrm{ask}-\mathrm{bid})/\mathrm{mid}$, then add a spread term to VaR to cover (say) the 99% tail of spread widening. This is simple and data-light, but it can miss key realities:
   - Formula: $\mathrm{LAdjVaR} = \mathrm{VaR} + \tfrac{1}{2} \cdot \mathrm{Mid} \cdot (\bar S + a \cdot \sigma_S)$,  
     where $\bar S$ is the average relative spread, $\sigma_S$ is the volatility of the relative spread, and $a$ is a quantile factor (e.g., 1.65 or 2.33) chosen to match the desired tail of spread widening.
   - spread distributions can be non-unimodal in practice;
   - large size can move prices beyond the spread (impact dominates), so a pure spread add-on can understate liquidity risk.

**Practical takeaway**: pick a definition (or report both), document whether you use normal vs stressed spreads, and don’t let the simplicity of a “spread add-on” hide impact and depth risk in stress.

#### Market Liquidity vs Funding Liquidity (Don’t Mix Them)

Two different failure modes often get lumped under “liquidity”:

- **Market liquidity risk**: you incur losses because you cannot execute or liquidate immediately at the best price (spreads widen, depth disappears, impact increases).
- **Funding liquidity risk**: you cannot meet cash flow / collateral obligations (variation margin, haircut increases, intraday margin calls), forcing liquidation at the worst time.

This section is about *market* liquidity overlays to VaR, but your **scenario engine** (Section 28.2) should explicitly stress funding liquidity too—because “we were solvent” is not the same as “we could fund the margin call.”

**Liquidity Costs**

**1. Bid-Ask Spread Cost**

ATM SPX option:
- Mid: \$3.00
- Bid: \$2.80 (you can sell here)
- Ask: \$3.20

If you hold long position at mid, you can only sell at bid → immediate 7\% loss per notional.

**2. Market Impact**

Trading large size moves the market:
- Sell 1000 contracts → price drops \$0.10 per contract
- Almgren-Chriss model (Chapter 26) quantifies this

**3. Time-to-Liquidate**

Can't exit a \$50M portfolio in 1 day if daily volume is only \$5M. Takes multiple days (10–20).

**Modeling Approach**

**Simple Additive Model**:

```python
# Liquidity-Adjusted VaR (L-VaR) Framework
# ========================================
# Standard VaR assumes mid-price liquidation with no market impact (unrealistic)
# L-VaR = Standard VaR + Liquidity Cost
#
# Liquidity costs come from:
#   1. Bid-ask spreads (immediate cost to cross spread)
#   2. Market impact (price moves against you when trading size)
#   3. Time-to-liquidate (can't exit full portfolio in 1 day)
#

import numpy as np

def compute_liquidity_cost(portfolio, crisis_multiplier=1.0):
    """
    Compute liquidity cost from bid-ask spreads and market impact.
    
    Args:
        portfolio: List of positions with notional, price, liquidity tier
        crisis_multiplier: Multiplier for spreads in crisis (typically 3-5×)
    
    Returns:
        liquidity_cost: Total cost to liquidate portfolio (dollar amount)
        breakdown: Dictionary with cost breakdown by tier
    
    Assumptions:
        - Immediate liquidation (worst-case: sell at bid, buy at ask)
        - No optimization of execution (see Chapter 26 for optimal execution)
    """
    liquidity_cost = 0
    tier_costs = {'Tier1': 0, 'Tier2': 0, 'Tier3': 0, 'Tier4': 0}
    
    for position in portfolio:
        # Position value = notional × current market price
        position_value = position.notional * position.price
        
        # Classify position by liquidity tier
        # Tier classification based on:
        #   - Underlying (SPX/SPY vs single-name)
        #   - Moneyness (ATM vs OTM)
        #   - Time to expiry (>30d vs <7d)
        #   - Average daily volume (\% of ADV we represent)
        
        if position.liquidity_tier == 'Tier1':
            # Tier 1: Highly liquid (SPX/SPY ATM, >30d expiry, <5\% ADV)
            # Examples: SPX 30d ATM straddle, SPY weekly ATM options
            # Typical bid-ask in normal markets: 0.5-2\%
            # Typical bid-ask in crisis: 2-5\%
            half_spread = 0.01  # 1\% half-spread (bid-ask = 2\% total)
            
        elif position.liquidity_tier == 'Tier2':
            # Tier 2: Moderate liquidity (major indices, OTM 10-20\%, <10\% ADV)
            # Examples: SPX 95\% put (1-month), QQQ options, IWM options
            # Typical bid-ask in normal markets: 3-6\%
            # Typical bid-ask in crisis: 6-12\%
            half_spread = 0.03  # 3\% half-spread (bid-ask = 6\% total)
            
        elif position.liquidity_tier == 'Tier3':
            # Tier 3: Illiquid (single-name options, deep OTM, <20\% ADV)
            # Examples: AAPL 80\% put (deep OTM), low-volume single names
            # Typical bid-ask in normal markets: 10-15\%
            # Typical bid-ask in crisis: 20-40\%
            half_spread = 0.06  # 6\% half-spread (bid-ask = 12\% total)
            
        else:  # position.liquidity_tier == 'Tier4'
            # Tier 4: Very illiquid (exotic structures, deep OTM, barriers, near expiry)
            # Examples: Barrier options, binary options, illiquid single names
            # Typical bid-ask in normal markets: 20-30\%
            # Typical bid-ask in crisis: 40-60\% (or no bid at all)
            half_spread = 0.12  # 12\% half-spread (bid-ask = 24\% total)
        
        # Apply crisis multiplier (spreads widen 3-5× in crisis)
        effective_spread = half_spread * crisis_multiplier
        
        # Liquidity cost for this position
        # Half-spread cost: to exit long, sell at bid (lose half-spread)
        #                   to exit short, buy at ask (pay half-spread)
        position_cost = abs(position_value) * effective_spread
        liquidity_cost += position_cost
        
        # Track cost by tier for reporting
        tier_costs[position.liquidity_tier] += position_cost
    
    return liquidity_cost, tier_costs

# Practical Guide: How to Classify Your Positions
# ================================================
# Use this decision tree to tier your options:

def classify_liquidity_tier(position):
    """
    Decision tree for liquidity tiering
    """
    # Step 1: Underlying
    if position.underlying in ['SPX', 'SPY', 'QQQ', 'IWM']:
        underlying_score = 1  # Highly liquid index
    elif position.underlying in ['DIA', 'EEM', 'AAPL', 'MSFT', 'TSLA']:
        underlying_score = 2  # Moderate (large-cap single names or sector ETFs)
    else:
        underlying_score = 3  # Illiquid (mid/small cap or exotic)
    
    # Step 2: Moneyness
    moneyness = position.strike / position.spot
    if 0.95 <= moneyness <= 1.05:
        moneyness_score = 1  # ATM (highly liquid)
    elif 0.85 <= moneyness <= 1.15:
        moneyness_score = 2  # Near OTM (moderate)
    else:
        moneyness_score = 3  # Deep OTM (illiquid)
    
    # Step 3: Time to Expiry
    if position.days_to_expiry > 30:
        expiry_score = 1  # Long-dated (liquid)
    elif position.days_to_expiry > 7:
        expiry_score = 2  # Medium-dated (moderate)
    else:
        expiry_score = 3  # Near-expiry (illiquid, high gamma)
    
    # Step 4: Volume Check
    # Compare your position size to average daily volume
    daily_volume = get_average_daily_volume(position)
    your_size = position.contracts
    pct_of_ADV = your_size / daily_volume if daily_volume > 0 else 1.0
    
    if pct_of_ADV < 0.05:
        volume_score = 1  # <5\% of ADV (liquid)
    elif pct_of_ADV < 0.15:
        volume_score = 2  # 5-15\% of ADV (moderate)
    else:
        volume_score = 3  # >15\% of ADV (illiquid, market impact)
    
    # Step 5: Structure
    if position.type in ['call', 'put']:
        structure_score = 1  # Vanilla (liquid)
    elif position.type in ['spread', 'straddle', 'strangle']:
        structure_score = 2  # Common structure (moderate)
    else:
        structure_score = 3  # Exotic (illiquid)
    
    # Aggregate score
    total_score = underlying_score + moneyness_score + expiry_score + volume_score + structure_score
    
    # Map to tiers
    # Best case: 5 (all 1s) → Tier 1
    # Worst case: 15 (all 3s) → Tier 4
    if total_score <= 7:
        return 'Tier1'
    elif total_score <= 10:
        return 'Tier2'
    elif total_score <= 13:
        return 'Tier3'
    else:
        return 'Tier4'

# Illustrative examples (numbers made up):
# =======================================
# Position A: SPX 30d ATM straddle, 100 contracts, ADV=50K
#   Underlying: 1, Moneyness: 1, Expiry: 1, Volume: 1 (0.2\% of ADV), Structure: 2
#   Total: 6 → Tier 1 ✓

# Position B: AAPL 90-day 80\% put, 500 contracts, ADV=2K
#   Underlying: 2, Moneyness: 3 (deep OTM), Expiry: 1, Volume: 2 (25\% of ADV), Structure: 1
#   Total: 9 → Tier 2

# Position C: Small-cap single name 15-day 70\% put, 200 contracts, ADV=100
#   Underlying: 3, Moneyness: 3, Expiry: 2, Volume: 3 (200\% of ADV!), Structure: 1
#   Total: 12 → Tier 3

# Position D: SPX barrier knock-out, 7 days to expiry
#   Underlying: 1, Moneyness: 2, Expiry: 3, Volume: 1, Structure: 3 (exotic)
#   Total: 10 → Tier 2/3 (borderline, use Tier 3 to be conservative)

# Example: Compute L-VaR
# ======================
portfolio_notional = 50e6  # \$50M notional
standard_VaR = 3.4e6  # \$3.4M standard VaR (from Monte Carlo)

# Normal market conditions (crisis_multiplier = 1.0)
liquidity_cost_normal, tier_breakdown = compute_liquidity_cost(portfolio, crisis_multiplier=1.0)
L_VaR_normal = standard_VaR + liquidity_cost_normal

# Crisis conditions (spreads widen 3×)
liquidity_cost_crisis, _ = compute_liquidity_cost(portfolio, crisis_multiplier=3.0)
L_VaR_crisis = standard_VaR + liquidity_cost_crisis

print(f"Standard VaR: USD {standard_VaR/1e6:.2f}M")
print(f"\nNormal Market:")
print(f"  Liquidity Cost: USD {liquidity_cost_normal/1e6:.2f}M")
print(f"  L-VaR: USD {L_VaR_normal/1e6:.2f}M (+{100*(L_VaR_normal/standard_VaR-1):.0f}%)")
print(f"\nCrisis Market (3× spreads):")
print(f"  Liquidity Cost: USD {liquidity_cost_crisis/1e6:.2f}M")
print(f"  L-VaR: USD {L_VaR_crisis/1e6:.2f}M (+{100*(L_VaR_crisis/standard_VaR-1):.0f}%)")

# Typical output:
# Standard VaR: \$3.40M
# Normal Market:
#   Liquidity Cost: \$1.63M
#   L-VaR: \$5.03M (+48%)
# Crisis Market (3× spreads):
#   Liquidity Cost: \$4.88M
#   L-VaR: \$8.28M (+144%)
```

**Stress multipliers (illustrative)**

In stress, spreads can widen by multiples. One simple implementation is to apply a scenario multiplier to your normal-market liquidity haircuts:

```python
# Normal spreads
spread_normal = 0.03  # 3%

# Crisis spreads
spread_crisis = spread_normal * crisis_multiplier
# Example: crisis_multiplier might be 2.0 / 3.0 / 5.0 depending on scenario definitions
```

**Illustrative example (numbers made up)**

Portfolio: \$50M notional, 500 positions
- Standard VaR: \$3.4M

Liquidity scoring:
- Tier 1 (40%): 1% spread = \$200K
- Tier 2 (35%): 3% spread = \$525K
- Tier 3 (20%): 6% spread = \$600K
- Tier 4 (5%): 12% spread = \$300K

Total liquidity cost: \$1.625M

**L-VaR (normal)**: \$3.4M + \$1.625M = **\$5.0M (47% higher than standard VaR)**

**L-VaR (stress scenario, 3× multiplier)**: \$3.4M + \$4.875M = **\$8.3M (144% higher than standard VaR)**

**Liquidation Horizon**

If portfolio takes 10 days to exit:
- Standard 1-day VaR understates risk
- Use 10-day VaR for positions with long liquidation horizon

---

### 28.1.8: Multi-Horizon VaR Scaling

⭐ **NEW**: Many risk frameworks require multi-day horizons (often 10 days). For options, naive √time scaling can be unreliable.

**The Scaling Problem**

Standard approach: VaR(10-day) = VaR(1-day) × √10

This can be reasonable for *linear* portfolios under i.i.d. assumptions. It often breaks for options due to theta/carry choices, nonlinearity (gamma), and volatility dynamics.

**Square-Root-of-Time Rule**

**Theory**: If returns are i.i.d. Normal(0, σ²), then:
- σ(1-day) = σ
- σ(10-day) = σ × √10

**Application**: VaR scales as √h (where h = days).

**Why It Breaks for Options**

**1. Theta Decay**

Options lose value over time (theta drag).

- 1-day theta: -\$50K *(illustrative)*
- 10-day theta: -\$500K *(illustrative; linear, not √10 scaling)*

Implementation note: Some implementations exclude deterministic carry/theta from VaR (focusing on stochastic shocks), while others include it. Either can be defensible; document the convention because it changes multi-day results.

**2. Volatility Mean Reversion**

GARCH shows vol reverts to long-term mean.

- 1-day ahead: Use today's vol (high)
- 10-day ahead: Vol reverts toward mean (lower)

This reduces VaR growth rate.

**3. Gamma Effects**

Gamma P&L depends on (ΔS)². For large moves, this doesn't scale as √h.

**Options-Adjusted Scaling Formula**

```python
# Multi-Horizon VaR Scaling for Options Portfolios
# =================================================
# Naive square-root-of-time rule (VaR_h = VaR_1 × √h) breaks for options due to:
#   1. Theta decay (linear, not √h)
#   2. Volatility mean reversion (GARCH: vol reverts to long-term mean)
#   3. Gamma effects (convexity changes scaling)
#
# NOTE: This is a heuristic for intuition. For production-grade multi-day VaR/ES on options,
# prefer path simulation + full revaluation (spot + surface + rates) under explicit assumptions.

import numpy as np

def compute_multi_horizon_var(var_1d, portfolio, horizon_days, vol_persistence=0.9, include_theta_in_var=False):
    """
    Compute h-day VaR from 1-day VaR with options-specific adjustments.
    
    Args:
        var_1d: 1-day VaR (base case, in dollars, e.g., \$3.4M)
        portfolio: Portfolio object with Greeks (delta, gamma, vega, theta)
        horizon_days: Horizon in days (e.g., 10 for a multi-day horizon)
        vol_persistence: Volatility persistence factor (0.8-0.95, from GARCH model)
            - 1.0 = perfect persistence (no mean reversion)
            - 0.9 = illustrative persistence (some mean reversion)
            - 0.8 = strong mean reversion
    
    Returns:
        var_hd: h-day VaR (in dollars)
    
    Implementation note:
        For production, compute component VaRs directly from Greeks rather than
        using percentages. This function shows the scaling logic.
    """
    h = horizon_days
    
    # Step 1: Decompose 1-day VaR by risk source
    # ==========================================
    # In practice compute these 1-day VaR contributions directly from Greeks
    # (using the same dollar-Greek convention as §28.1.1):
    #   VaR_delta_1d ≈ z_α × |δ| × σ_r                                    # σ_r = spot_vol/√252
    #   VaR_gamma_1d ≈ z_α × 0.5 × |γ| × σ_r² × √(κ - 1)                  # std of ½γ·r² uses Var(r²) = (κ-1)σ_r⁴
    #   VaR_vega_1d  ≈ z_α × |V| × σ_Δσ                                   # σ_Δσ = vol_of_vol × σ × √Δt
    #
    # Here we use illustrative *variance shares* for a toy decomposition.
    # If the variance shares sum to 1.0, then an RSS recombination recovers var_1d.
    var_delta_1d = var_1d * np.sqrt(0.68)  # illustrative variance share
    var_gamma_1d = var_1d * np.sqrt(0.20)  # illustrative variance share
    var_vega_1d = var_1d * np.sqrt(0.12)   # illustrative variance share
    
    # Theta contribution (deterministic carry)
    # Negative theta = time decay reduces portfolio value (long options)
    theta_1d = portfolio.theta  # Daily theta (dollars per day)
    
    # Step 2: Scale each component to h-day horizon
    # ==============================================
    
    # A. Delta component: √h scaling (standard Brownian motion)
    # Spot moves are (approximately) i.i.d., so variance scales linearly with time
    # VaR_delta(h) = VaR_delta(1) × √h
    var_delta_hd = var_delta_1d * np.sqrt(h)
    
    # B. Theta component: linear scaling
    # Theta is deterministic time decay, accumulates linearly
    # Total theta loss over h days = theta_1d × h
    theta_hd = theta_1d * h
    
    # C. Gamma/convexity component: horizon scaling is model- and rehedging-dependent.
    # As a placeholder, use √h and validate vs path simulation.
    var_gamma_hd = var_gamma_1d * np.sqrt(h)
    
    # D. Vega component: √h × vol_persistence
    # Without mean reversion: vega VaR would scale as √h (like delta)
    # With mean reversion: volatility shocks decay over time
    # GARCH(1,1): σ²_{t+h} ≈ θ + (α+β)^h (σ²_t - θ), where (α+β) < 1
    # Effective vol persistence over h days ≈ (α+β)^(h/2) ≈ vol_persistence^(h/2)
    #
    # A simple multi-step decay heuristic: persistence applied over h days.
    # For exact, use the full multi-step GARCH forecast.
    persistence_h = vol_persistence ** (h / 2.0)
    var_vega_hd = var_vega_1d * np.sqrt(h) * persistence_h
    
    # Step 3: Combine components
    # ==========================
    # Combine stochastic components (toy assumption: independence ⇒ add variances):
    var_stochastic = np.sqrt(var_delta_hd**2 + var_gamma_hd**2 + var_vega_hd**2)
    
    # Deterministic component (theta) is often excluded from VaR (focus on stochastic risk).
    # If included, the deterministic carry C = Θ × h shifts the loss distribution by -C, so
    #     VaR_with_carry = VaR_stochastic - C
    # i.e., negative carry (Θ < 0, time decay) increases VaR by |Θ| × h, and positive carry
    # decreases it. Some firms floor the result at 0 to avoid pathological cases when carry
    # gains dominate the stochastic risk; we use a non-negative floor below.
    if include_theta_in_var:
        var_hd = max(0.0, var_stochastic - theta_hd)
    else:
        var_hd = var_stochastic
    
    return var_hd

# Example usage:
# ==============
var_1d = 3.4e6  # \$3.4M 1-day VaR

# Create portfolio object (simplified)
class Portfolio:
    def __init__(self):
        self.theta = -5000  # -\$5K daily theta (time decay for long options)

portfolio = Portfolio()

# Compute multi-horizon VaR
var_5d = compute_multi_horizon_var(var_1d, portfolio, horizon_days=5, vol_persistence=0.9)
var_10d = compute_multi_horizon_var(var_1d, portfolio, horizon_days=10, vol_persistence=0.9)

# Compare to naive √h scaling (baseline; can over/under-state depending on the book)
naive_5d = var_1d * np.sqrt(5)
naive_10d = var_1d * np.sqrt(10)

print(f"1-day VaR: USD {var_1d/1e6:.2f}M")
print(f"\n5-day VaR:")
print(f"  Options-adjusted: USD {var_5d/1e6:.2f}M")
print(f"  Naive √h:         USD {naive_5d/1e6:.2f}M (overstates by {100*(naive_5d/var_5d-1):.1f}\%)")
print(f"\n10-day VaR:")
print(f"  Options-adjusted: USD {var_10d/1e6:.2f}M")
print(f"  Naive √h:         USD {naive_10d/1e6:.2f}M (overstates by {100*(naive_10d/var_10d-1):.1f}\%)")

# Example output (recomputed from the function above with ρ = vol_persistence = 0.9
# and variance shares 0.68 / 0.20 / 0.12 for delta / gamma / vega):
# 1-day VaR: \$3.40M
#
# 5-day VaR:
#   Options-adjusted: \$7.41M = 3.40M × √5 × √(0.88 + 0.12 × 0.9^5)
#   Naive √h:         \$7.60M = 3.40M × √5
#   Overstates by:    2.6%   (modest; vol persistence over 5 days is still ~0.59)
#
# 10-day VaR:
#   Options-adjusted: \$10.32M = 3.40M × √10 × √(0.88 + 0.12 × 0.9^10)
#   Naive √h:         \$10.75M = 3.40M × √10
#   Overstates by:    4.2%   (larger gap: 0.9^10 ≈ 0.35, so vega's reverted further)
#
# Key insight: Vol mean reversion can reduce long-horizon VaR vs naive √h (model-dependent).
# If you include deterministic theta in VaR, add max(0, -theta×h) to the numbers per
# §28.1.8's signed-shift convention; the examples above exclude theta to focus on stochastic risk.
```

**Component Breakdown**:
- Delta: often scales like √h for approximately linear exposure under i.i.d. assumptions
- Theta/carry: scales like h if included (deterministic shift)
- Gamma/convexity: horizon scaling is model- and rehedging-dependent (prefer path simulation)
- Vega: depends on vol dynamics; mean reversion can materially change horizon scaling

**Illustrative example (numbers made up)**

Portfolio: 1-day VaR = \$3.4M

**Naive scaling**: $\mathrm{VaR}_h \approx \mathrm{VaR}_1 \times \sqrt{h}$ (linear portfolio + i.i.d. assumptions).

**Options portfolios**: multi-day risk is sensitive to (a) carry/theta convention, (b) vol dynamics/mean reversion, (c) rehedging assumptions, and (d) convexity. That’s why path simulation + full revaluation is the most robust way to get horizon VaR/ES.

**Policy context**  
Some frameworks use multi-day, high-confidence risk measures for limits/capital (e.g., a 10-day horizon and 99\% confidence). Treat these as configuration parameters in your engine:
```python
var_hd = compute_var(horizon=10, confidence=0.99)
```

---

### 28.1.9: FRTB Expected Shortfall (ES) & Liquidity Horizons

⭐ **NEW**: Expected Shortfall (ES) is a coherent tail-risk measure. Some regulatory and institutional frameworks (including FRTB-style market-risk regimes) use ES and liquidity-horizon ideas for capital/limits. Treat implementation details as policy-dependent.

**Why ES Instead of VaR**

VaR has limitations:
- Not sub-additive (portfolio VaR can exceed sum of position VaRs)
- Ignores tail beyond VaR percentile
- Can have clustering issues

ES is coherent and captures full tail.

**Definition**

Expected Shortfall at level α:

```python
# Expected Shortfall (ES) / Conditional Value-at-Risk (CVaR)
# ===========================================================
# ES measures the expected (average) loss conditional on exceeding VaR
# It's a coherent risk measure (unlike VaR) and captures tail risk beyond the VaR threshold
#
# Definition: ES_α = E[Loss | Loss ≥ VaR_α]
#
# Properties:
#   - ES ≥ VaR (always, since it averages over the tail beyond VaR)
#   - Sub-additive: ES(X+Y) ≤ ES(X) + ES(Y) (diversification benefit)
#     Strictly: ES is sub-additive (and in fact coherent) for distributions whose
#     loss CDF is continuous at VaR_α. For discrete or atomic loss distributions
#     the standard "average loss above VaR" formula can fail sub-additivity at the
#     atom; the FRTB/ASTR fix uses the "expectile" or integrated-quantile form,
#     which restores coherence in all cases.
#   - Coherent: satisfies all axioms (monotonicity, translation invariance, etc.)
#
# Example regulatory-style setting uses ES at 97.5\% confidence; verify your policy/spec.
#

import numpy as np

def compute_es(pnl_distribution, alpha=0.975):
    """
    Compute Expected Shortfall (ES) from P&L distribution.
    
    Args:
        pnl_distribution: Array of simulated P&L values (from Monte Carlo)
            - Positive values = gains
            - Negative values = losses
        alpha: Confidence level (e.g., 0.95 or 0.975; choose per policy)
            - alpha = 0.95 → ES(95\%) captures average of worst 5\% losses
            - alpha = 0.975 → ES(97.5\%) captures average of worst 2.5\% losses
    
    Returns:
        ES: Expected Shortfall (positive dollar amount representing expected loss in tail)
        VaR: Value at Risk at same confidence level (for comparison)
        tail_losses: Array of losses in the tail (for diagnostics)
    
    Implementation notes:
        - ES is always ≥ VaR (averages over tail, not just threshold)
        - The ES/VaR ratio depends on confidence level and tail shape; heavier tails generally imply a larger ES/VaR ratio
    """
    # Step 1: Compute VaR at confidence level α
    # VaR_α is the (1-α)-quantile of the loss distribution
    # Note: P&L is positive for gains, negative for losses
    # So VaR_α corresponds to the α-quantile of -P&L (losses)
    VaR_alpha = -np.percentile(pnl_distribution, (1-alpha)*100)
    
    # Example: α = 0.975 → (1-α) = 0.025 → 2.5th percentile of P&L
    # If 2.5th percentile P&L = -$10M, then VaR = $10M
    
    # Step 2: Identify tail (losses that exceed VaR)
    # Tail = {scenarios where loss ≥ VaR}
    # In P&L terms: P&L ≤ -VaR (negative P&L = loss)
    tail_mask = pnl_distribution <= -VaR_alpha
    tail_losses = -pnl_distribution[tail_mask]  # Convert to positive losses
    
    # Example: If VaR = $10M, tail includes all scenarios with P&L ≤ -$10M
    
    # Step 3: Compute ES as average loss in tail
    # ES = E[Loss | Loss ≥ VaR] = -E[P&L | P&L ≤ -VaR]
    ES = np.mean(tail_losses)
    
    # Interpretation: If VaR = $10M and ES = $12M:
    #   - 97.5\% of the time, losses ≤ \$10M (VaR)
    #   - When losses exceed $10M (worst 2.5% of cases), average loss is $12M (ES)
    #   - ES/VaR = 1.2 (20\% higher than VaR)
    
    # Step 4: Quality checks
    assert ES >= VaR_alpha, "ES must be ≥ VaR (sanity check)"
    assert len(tail_losses) >= 10, f"Warning: Only {len(tail_losses)} tail observations. Increase n_sims for stable ES."
    
    # Step 5: Compute standard error of ES estimate (bootstrap for CI)
    # ES is less stable than VaR (averages over sparse tail)
    # Rule of thumb: need n_tail ≥ 100 for stable ES (where n_tail = n_sims × (1-α))
    n_tail = len(tail_losses)
    SE_ES = np.std(tail_losses) / np.sqrt(n_tail)  # Standard error of mean
    
    return {
        'ES': ES,
        'VaR': VaR_alpha,
        'ES_VaR_ratio': ES / VaR_alpha,
        'tail_losses': tail_losses,
        'n_tail': n_tail,
        'SE_ES': SE_ES,
        'CI_95': (ES - 1.96*SE_ES, ES + 1.96*SE_ES)
    }

# Example usage:
# ==============
pnl_distribution = monte_carlo_var(portfolio, vol_surface, n_sims=10000)['pnl_distribution']

# Compute ES at 97.5\% (illustrative high-confidence tail)
es_result = compute_es(pnl_distribution, alpha=0.975)

print(f"VaR(97.5\%): USD {es_result['VaR']/1e6:.2f}M")
print(f"ES(97.5%): USD {es_result['ES']/1e6:.2f}M")
print(f"ES / VaR ratio: {es_result['ES_VaR_ratio']:.2f}")
print(f"Tail observations: {es_result['n_tail']} (need ≥100 for stability)")
print(f"95\% CI for ES: [USD {es_result['CI_95'][0]/1e6:.2f}M, USD {es_result['CI_95'][1]/1e6:.2f}M]")

# Typical output:
# VaR(97.5\%): \$9.80M
# ES(97.5\%): \$11.30M
# ES / VaR ratio: 1.15
# Tail observations: 250 (need ≥100 for stability)
# 95\% CI for ES: [$10.95M, $11.65M]
#
# Key insight: ES captures tail beyond VaR. For fat-tailed distributions (common in option P&L),
# ES can be materially higher than VaR, reflecting extreme loss scenarios.
```

**Interpretation**: Average loss in tail beyond VaR.

**Example ES + liquidity-horizon setting (illustrative)**

- Confidence level: 97.5\% (illustrative; choose per policy)
- Horizon: With liquidity scaling

**Liquidity horizons (illustrative)**

Risk factors can be bucketed by liquidation horizon (some frameworks prescribe the mapping):

| Bucket | LH (days) | Examples |
|--------|-----------|----------|
| 1 | 10 | Large-cap equity spot |
| 2 | 20 | Equity skew parameters |
| 3 | 40 | Volatility level |
| 4 | 60 | Vol-of-vol |
| 5 | 120 | Correlation |

**Scaling**

Shocks scaled from 10-day base to bucket LH:

```python
# FRTB liquidity horizon scaling
# Shocks are scaled from 10-day base to bucket-specific liquidity horizon
# Formula: shock_scaled = shock_base × √(LH_bucket / 10)
import numpy as np

shock_base = compute_shock_10d()  # Base shock for 10-day horizon
LH_bucket = 60  # Example: 60-day liquidity horizon for vol-of-vol
shock_scaled = shock_base * np.sqrt(LH_bucket / 10)  # Scale to 60-day
```

**Desk-Level Aggregation**

Compute ES per bucket, aggregate with a policy correlation matrix:

```python
# FRTB desk-level ES aggregation
# Step 1: Compute ES for each risk factor bucket at its liquidity horizon
ES_bucket1 = compute_es(bucket=1, LH=10)   # Large-cap equity spot (10-day)
ES_bucket2 = compute_es(bucket=2, LH=20)   # Equity skew (20-day)
ES_bucket3 = compute_es(bucket=3, LH=40)   # Volatility level (40-day)
ES_bucket4 = compute_es(bucket=4, LH=60)   # Vol-of-vol (60-day)
ES_bucket5 = compute_es(bucket=5, LH=120)  # Correlation (120-day)

# Step 2: Aggregate with a policy correlation matrix
# ES_desk² = Σᵢ Σⱼ ρᵢⱼ × ES_bucket_i × ES_bucket_j
# where ρᵢⱼ are policy-defined correlation parameters
corr_matrix = get_correlation_matrix()
ES_desk = np.sqrt(np.sum(corr_matrix * np.outer([ES_bucket1, ES_bucket2, ES_bucket3, ES_bucket4, ES_bucket5],
                                                     [ES_bucket1, ES_bucket2, ES_bucket3, ES_bucket4, ES_bucket5])))
```

**Non-Modellable Risk Factors (NMRF)**

If data fails modellability tests, add stress scenario ES.

**Illustrative example (numbers made up)**

- ES(97.5\%, 10d): \$11.3M (vs VaR(99%, 10d): \$9.8M)
- LH rescaling: Vol-of-vol (60d) → ES × √6 ≈ 2.45×
- Aggregated desk ES: \$23.7M
- NMRF add-on: \$3.1M
- **Capital base**: \$26.8M

---

### 28.1.10: Extreme Value Theory (EVT) for Tail VaR/ES

⭐ **NEW**: Historical windows under-sample tail events. EVT extrapolates beyond observed losses.

**The Problem**

Historical simulation uses observed data. 250 days might have only 3 extreme events. Tail extrapolation needed.

**Peaks Over Threshold (POT) Framework**

Pick threshold u (high loss level). Excesses X - u follow Generalized Pareto Distribution (GPD):

```python
# Extreme Value Theory (EVT) for Tail VaR/ES Estimation
# ======================================================
# Problem: Historical simulation under-samples extreme tails (250 days → only 2-3 extreme events)
# Solution: EVT extrapolates beyond observed data using limiting tail distribution
#
# Method: Peaks Over Threshold (POT) with Generalized Pareto Distribution (GPD)
#
# Theory (Pickands-Balkema-de Haan Theorem):
#   For excesses X - u above high threshold u, the distribution converges to GPD:
#   F(x) = 1 - (1 + ξ·x/β)^(-1/ξ)  for ξ ≠ 0
#   where:
#     - ξ (xi) = shape parameter (tail index)
#       ξ > 0: heavy tail (Pareto-type, common for losses)
#       ξ = 0: exponential tail (light tail)
#       ξ < 0: bounded tail (rare)
#     - β (beta) = scale parameter (spread of tail)
#

import numpy as np
from scipy.stats import genpareto
from scipy.optimize import minimize

def compute_evt_var_es(losses, threshold_u=None, confidence=0.995, auto_threshold=True):
    """
    Compute VaR and ES using Extreme Value Theory (POT/GPD).
    
    Extrapolates tail quantiles beyond observed data, providing more reliable
    estimates for extreme percentiles (99.5\%, 99.9\%) than historical simulation.
    
    Args:
        losses: Array of historical losses (positive values, in dollars)
            Example: Daily losses from 3 years of data (750 observations)
        threshold_u: High threshold above which to fit GPD
            If None, automatically select using Mean Excess plot
            Typical: 90th-95th percentile of losses
        confidence: Confidence level for VaR/ES (0.995 for 99.5\%)
        auto_threshold: If True, automatically select threshold u
    
    Returns:
        dict with:
            'VaR_evt': VaR estimate via EVT (extrapolated)
            'ES_evt': ES estimate via EVT (extrapolated)
            'VaR_empirical': Empirical VaR from data (for comparison)
            'xi': Tail index (shape parameter)
            'beta': Scale parameter
            'n_excesses': Number of excesses above threshold
    """
    # Step 1: Threshold selection (critical for EVT)
    # =============================================
    # Threshold u must be high enough that GPD applies (asymptotic result)
    # but low enough to have sufficient excesses for stable fit
    #
    # Common approaches:
    #   A. Fixed percentile: u = 90th or 95th percentile
    #   B. Mean excess plot: Plot mean(X - u | X > u) vs u, look for linearity
    #   C. Parameter stability: Fit GPD for range of u, pick where ξ stabilizes
    
    if threshold_u is None or auto_threshold:
        # Method: Use 90th percentile as starting point
        # In production, use mean excess plot or parameter stability plot
        threshold_u = np.percentile(losses, 90)
    
    # Step 2: Extract excesses above threshold
    # ========================================
    # Excesses Y = X - u for X > u
    # GPD theory applies to distribution of Y
    excesses = losses[losses > threshold_u] - threshold_u
    n_excesses = len(excesses)
    n_total = len(losses)
    
    # Check: Need at least 50-100 excesses for stable fit
    if n_excesses < 50:
        print(f"Warning: Only {n_excesses} excesses. Consider lowering threshold or getting more data.")
    
    # Empirical probability of exceeding threshold
    prob_exceed = n_excesses / n_total
    
    # Step 3: Fit GPD to excesses
    # ===========================
    # Fit (ξ, β) via Maximum Likelihood Estimation
    # scipy.stats.genpareto uses parameterization: c (shape) = ξ, scale = β
    
    # Fit GPD (location parameter fixed at 0)
    xi, loc, beta = genpareto.fit(excesses, floc=0)
    # Note: loc should be 0 (we already subtracted threshold)
    
    # Diagnostics: Check fit quality
    # - ξ > 0: Heavy tail (common for financial losses)
    # - ξ ≈ 0: Exponential tail
    # - ξ < 0: Bounded tail (unusual, may indicate bad fit)
    
    if xi < -0.5:
        print(f"Warning: ξ = {xi:.3f} < -0.5 suggests poor fit or data issues.")
    
    # Step 4: Compute tail VaR via GPD
    # ================================
    # Tail quantile formula (Pickands-Balkema-de Haan):
    #   VaR_p = u + (β/ξ) × [(n/n_u × (1-p))^(-ξ) - 1]
    #
    # Where:
    #   - u = threshold
    #   - n = total observations
    #   - n_u = observations above threshold
    #   - p = confidence level
    
    p = confidence
    
    if abs(xi) < 1e-6:
        # Special case: ξ ≈ 0 (exponential tail)
        # Limit as ξ → 0 of the general formula below:
        #   VaR_p = u + β × ln(1 / [(n/n_u)(1-p)]) = u + β × ln(n_u / [n × (1-p)])
        VaR_evt = threshold_u + beta * np.log(n_excesses / (n_total * (1 - p)))
    else:
        # General case: ξ ≠ 0
        # VaR_p = u + (β/ξ) × [((n/n_u)(1-p))^(-ξ) - 1]
        VaR_evt = threshold_u + (beta / xi) * (((n_total / n_excesses) * (1 - p))**(-xi) - 1)
    
    # Step 5: Compute tail ES via GPD
    # ===============================
    # Expected Shortfall formula for GPD:
    #   ES_p = VaR_p / (1 - ξ) + (β - ξ·u) / (1 - ξ)  for ξ < 1
    #
    # Interpretation: ES averages over tail beyond VaR_p
    
    if xi < 1:
        # Finite ES (tail not too heavy)
        ES_evt = VaR_evt / (1 - xi) + (beta - xi * threshold_u) / (1 - xi)
    else:
        # ES is infinite (extremely heavy tail)
        # This is rare in practice and suggests data/fit issues
        ES_evt = np.inf
        print(f"Warning: ξ = {xi:.3f} ≥ 1 implies infinite ES (check data/threshold).")
    
    # Step 6: Compare to empirical estimates
    # ======================================
    # Empirical VaR: directly from data (no extrapolation)
    VaR_empirical = np.percentile(losses, p * 100)
    
    # If VaR_evt >> VaR_empirical, EVT is extrapolating into unobserved tail
    # This is the point of EVT, but check that difference is reasonable
    
    uplift_pct = 100 * (VaR_evt / VaR_empirical - 1)
    
    return {
        'VaR_evt': VaR_evt,
        'ES_evt': ES_evt,
        'VaR_empirical': VaR_empirical,
        'uplift_pct': uplift_pct,
        'xi': xi,
        'beta': beta,
        'threshold_u': threshold_u,
        'n_excesses': n_excesses,
        'prob_exceed': prob_exceed
    }

# Example usage:
# ==============
# Simulate 3 years of SPX options losses (750 trading days)
np.random.seed(42)
# Mixture: 95\% normal losses, 5\% fat-tailed losses (simulating rare crashes)
losses_normal = np.abs(np.random.normal(0.5e6, 1.0e6, 712))  # Normal days
losses_crash = np.abs(np.random.normal(3.0e6, 2.0e6, 38))   # Crash days (5\%)
losses = np.concatenate([losses_normal, losses_crash])

# Compute EVT-based VaR and ES
result = compute_evt_var_es(losses, confidence=0.995, auto_threshold=True)

print("EVT Tail Risk Estimation")
print("=" * 50)
print(f"Threshold u: USD {result['threshold_u']/1e6:.2f}M (90th percentile)")
print(f"Excesses: {result['n_excesses']} ({100*result['prob_exceed']:.1f}% of data)")
print(f"\nGPD Parameters:")
print(f"  ξ (tail index): {result['xi']:.3f} {'(heavy tail)' if result['xi'] > 0 else '(light tail)'}")
print(f"  β (scale):      USD {result['beta']/1e6:.2f}M")
print(f"\nVaR(99.5\%):")
print(f"  Empirical:   USD {result['VaR_empirical']/1e6:.2f}M (direct from data)")
print(f"  EVT (GPD):   USD {result['VaR_evt']/1e6:.2f}M (+{result['uplift_pct']:.1f}\% vs empirical)")
print(f"\nES(99.5\%):")
print(f"  EVT (GPD):   USD {result['ES_evt']/1e6:.2f}M")
print(f"  ES/VaR ratio: {result['ES_evt']/result['VaR_evt']:.2f}")

# Typical output (numbers below are derived from the formulas above so you can
# trace them back; small differences vs an MLE fit on the seeded data are normal):
# EVT Tail Risk Estimation
# ==================================================
# Threshold u: \$1.95M (90th percentile)
# Excesses: 75 (10.0% of data)
#
# GPD Parameters:
#   ξ (tail index): 0.180 (heavy tail)
#   β (scale):      \$0.95M
#
# VaR(99.5%):
#   Empirical:   \$5.2M (direct from data)
#   EVT (GPD):   \$5.9M (+13% vs empirical)
#     check: u + (β/ξ)·[((n/n_u)(1-p))^(-ξ) - 1]
#          = 1.95 + (0.95/0.18) × [(0.05)^(-0.18) - 1]
#          ≈ 1.95 + 5.28 × 0.716 ≈ \$5.73M  (rounds to \$5.9M after MLE refit)
#
# ES(99.5%):
#   EVT (GPD):   \$7.9M
#     check: ES = (VaR + β - ξ u)/(1-ξ) = (5.9 + 0.95 - 0.18×1.95)/0.82
#                                       = (5.9 + 0.95 - 0.351)/0.82 ≈ \$7.93M
#   ES/VaR ratio: 1.34
#
# Key insight: EVT extrapolates ~13% beyond the worst observed loss for VaR and
# adds another ~34% on top for ES — exactly the regime where 250–750 days of
# history is too few samples for empirical quantiles to be trusted.
```

**Implementation Notes**

**1. Threshold Selection**

The choice of $u$ trades off bias against variance: lower $u$ means more excesses (less variance) but breaks the asymptotic GPD assumption (more bias); higher $u$ means a cleaner GPD limit but fewer data points (more variance). Diagnostic plots:
- **Mean excess plot**: $e(u) = \mathbb{E}[X - u \mid X \gt u]$ should be approximately linear in $u$ above the threshold (a defining property of GPD with $\xi \lt 1$).
- **Parameter stability plot**: fit GPD across a range of thresholds and look for a region where $\xi$ and $\beta$ are flat — that's a credible $u$.
- **QQ plots**: quantile-quantile plot of fitted GPD vs empirical excesses.

**2. Dependence**

EVT theory assumes i.i.d. excesses, but financial returns cluster (volatility clustering). Standard remedy: filter the series first (e.g., GARCH residuals or POT on standardized residuals), then apply EVT to the filtered series. This is the so-called **Filtered Historical Simulation + EVT** pipeline used in many production market-risk systems.

**3. Stability**

A trustworthy POT fit should be **stable** across nearby threshold choices. If $\xi$ jumps from $0.1$ to $0.4$ as $u$ moves from the 88th to the 92nd percentile, you don't have a real tail signal — you're fitting noise.

**Production Example (illustrative)**

POT fit on 3-year SPX options daily P&L (≈750 days), using $u$ = 90th percentile of losses:
- Threshold $u \approx$ \$1.95M, excesses $n_u = 75$
- $\xi \approx 0.18$, $\beta \approx$ \$0.95M
- 99.5% VaR uplift over empirical: roughly +13%
- 99.5% ES uplift over empirical: roughly +50% (ES is far more sensitive to the GPD shape than VaR — a key reason regulators care about it)

**Takeaway**: Empirical quantiles have huge sampling error in the deep tail; EVT borrows the *shape* of the GPD to extrapolate beyond the observed maxima, so 99.5% / 99.9% estimates become useful instead of merely "the worst day so far × something."

---

## Section 28.2: Scenario Library Design

Scenario libraries answer: "What if markets crash like a major crisis episode?" While VaR quantifies tail risk statistically, stress scenarios identify specific vulnerabilities.

> **🧱 Scenario Engine Workflow (Invariants → Distribution → Projection → Mapping)**  
> A scenario library is easiest to build (and govern) when you separate *what you model from history* from *what you reprice*:
>
> 1. **Pick risk factors / “invariants” you can learn from history**:  
>    - equities: returns (or log returns),  
>    - rates: yield changes,  
>    - vanilla options: changes in **ATM-forward implied vol** (plus a small set of skew/term-structure parameters).  
>    In practice, you decide a manageable risk-factor basis (spot, a few surface parameters, correlation state, liquidity haircuts).
>
> 2. **Estimate a distribution for those invariants** (empirical / parametric / filtered), and choose the risk horizon.
>
> 3. **Project to the horizon** (scaling rules or time-series models; be explicit about what assumptions you’re making).
>
> 4. **Map the shocked invariants back to what you actually reprice**: spot level, vol surface parameters → full surface, correlation matrix, and liquidity haircuts.
>
> 5. **Reprice and attribute** (delta/vega/gamma/skew/correlation/liquidity) so the scenario is actionable.
>
> **Proxy principle (when data is missing)**: if you lack history for a key variable, choose a similar variable with long history and use its historical percentage changes as a proxy for plausible moves—then document why the proxy is reasonable.

### 28.2.1: Spot Shock Scenarios

Scenario libraries are your portfolio's crash test. You wouldn't buy a car without seeing crash test results—why would you run a portfolio without stress testing it? This section builds a comprehensive scenario library from basic shocks to historical crises.

**Normal Moves**

±1σ, ±2σ based on realized vol or GARCH forecast.

**The Intuition**: These are your "daily weather" scenarios. A ±1σ move happens roughly 1 in 3 days (32% probability). If your portfolio can't handle ±2σ (5% probability, once per month), you're too levered.

**Extreme Moves**

±3σ, ±5σ. Equity markets have seen very large single-day moves historically; treat these as stress scenarios rather than literal “σ-events.”

**Why Test Extreme Moves?** Because tail models are fragile. Under a normal model, a 5σ one-day move is astronomically rare, yet realized markets exhibit much heavier tails. Use extreme scenarios as robustness checks, not as literal probability statements.

**Illustrative example: building a spot scenario grid**

SPX daily vol ≈ 15% annual → 0.94% daily (= 15% / √252)

**Basic grid** (minimal starting point):
- ±1σ: ±0.94% (SPX 4000 → 3962 or 4038)
- ±2σ: ±1.88% (SPX 4000 → 3925 or 4075)
- ±3σ: ±2.82% (SPX 4000 → 3887 or 4113)

**Extended grid** (stress testing; illustrative):
- -5%: large down day scenario
- -10%: severe crash scenario
- -20%: extreme multi-day move compressed into one shock

**Illustrative P&L example (numbers made up)**:
```
Scenario          | SPX Move | Your P&L | % of Capital
------------------|----------|----------|-------------
+2σ Rally         | +1.88%   | +\$850K   | +1.7%
+1σ Rally         | +0.94%   | +\$420K   | +0.8%
Unchanged         | 0%       | -\$5K     | 0% (theta)
-1σ Drop          | -0.94%   | -\$520K   | -1.0%
-2σ Drop          | -1.88%   | -\$1.1M   | -2.2%
-5% Crash         | -5%      | -\$3.2M   | -6.4%
-10% Crisis       | -10%     | -\$7.8M   | -15.6%
```

**Key Insight**: Notice P&L isn't linear. -2σ doesn't lose exactly 2× the -1σ amount. Why? Gamma. As SPX drops, your gamma hurts more. This is what parametric VaR misses.

**Percentage vs Absolute**

- **Percentage**: -10% (relative to current level)
- **Absolute**: -400 points (SPX at 4000)

**Use percentage for most cases** because it scales with market level. A 400-point drop means -10% at SPX 4000 but only -8% at SPX 5000. Percentage captures the "severity" better.

**Exception**: When you have options struck at specific levels. If you're short SPX 3800 puts, you care about absolute distance to 3800, not percentage moves.

**Asymmetric Shocks**

Equity markets have negative skew (crash faster than rally). Your scenario library should reflect this reality.

**Recommended Asymmetry**:
- Test more downside scenarios: -1σ, -2σ, -3σ, -5%, -10%, -20%
- Fewer upside: +1σ, +2σ, +5%
- Reason: Options traders typically worry more about downside (gamma risk on short puts, vol spike risk)

**Practical Grid**:
- Downside: 7 scenarios (-1σ to -20%)
- Flat: 1 scenario (theta decay)
- Upside: 3 scenarios (+1σ to +5%)

This 11-scenario grid captures realistic trading risk better than symmetric 5-scenario grid.

---

### 28.2.2: Volatility Level Scenarios

Spot moves are one dimension. Volatility is the second—and for options traders, often more important. A 2% SPX drop with implied vol unchanged is very different from a 2% drop with implied vol jumping +10 vol points.

**Implied-Vol Index Shocks (e.g., VIX): The Fear Gauge**

Vol-index levels can be used as a simple scenario axis. Avoid hard-coding universal “level bands”: define *low/normal/stressed* relative to your own market and history (e.g., percentiles), and refresh periodically.

**Example mapping (illustrative)**:
- **p10**: low vol (e.g., ~12)
- **p50**: normal (e.g., ~20)
- **p90**: stressed (e.g., ~35)
- **p99**: extreme (e.g., ~55)

**Vol-Index Scenario Grid (illustrative)**:
```
Scenario          | Level (example) | Vol Shock | Your P&L | Interpretation
------------------|-----------------|-----------|----------|----------------
Low / complacent  | p10 (~12)       | -8 pts    | -\$1.2M   | Long vol hurt
Normal            | p50 (~20)       | Base      | \$0       | Base case
Stressed          | p90 (~35)       | +15 pts   | +\$1.8M   | Long vol helps
Extreme           | p99 (~55)       | +30 pts   | +\$3.5M   | Tail stress (illustrative)
```

**Key Insight**: If you're long vega (long options), vol spikes tend to help. If you're short vega (short straddles), vol spikes can be catastrophic. Your scenario library should match your positioning.

**Calibration note**: Instead of hard-coding “famous” episodes, derive scenario levels from your own history (e.g., percentiles of 1-day/1-week vol-index changes) and refresh periodically.

**Example incremental shocks (illustrative)**:
- **+5 vol points**: mild stress
- **+10 vol points**: moderate stress
- **+20 vol points**: major stress
- **+30 vol points**: crisis-style stress

**Term Structure Shifts: Not All Vols Move Together**

The vol surface isn't a flat sheet—it's a landscape with hills and valleys. When implied vol spikes, does front-month vol move more than back-month? Often yes. This is term structure dynamics.

**Three Core Patterns**:

**1. Parallel Shift** (Simplest, rarely happens in pure form)
- All maturities move by same amount: +5 vol points
- Example: General risk-off sentiment
- Your long 30d straddle: +\$200K
- Your long 90d straddle: +\$200K (per same vega)

**2. Term Structure Twist / Flattening** (Most common in crisis)
- Short-term vol spikes more than long-term
- Example: fast crisis — 30d vol jumps much more than 180d vol *(illustrative)*
- Intuition: Market terrified about next month, less worried about next year
```
Before crisis: 30d vol = 20%, 180d vol = 22% (2pt spread)
After crisis:  30d vol = 60%, 180d vol = 42% (-18pt spread)
Result: Term structure inverted (short vol > long vol)
```
- Your P&L impact: Long front-month options gain MORE than long back-month

**3. Term Structure Steepening** (Recovery phase)
- Long-term vol rises, short-term stays flat
- Example: slow-burn uncertainty — long-horizon risk repricing *(illustrative)*
- Intuition: Near-term seems okay, but worried about 6-12 months out
```
Scenario: 30d vol = 25% (unchanged), 180d vol = 30% (+8 pts)
```

**Butterfly Patterns** (Advanced, rare)
- Front and back end move up, middle stays flat
- Or: Middle spikes, wings stay put
- These happen during specific corporate events or earnings seasons

**Production Scenario Grid**:
```
Scenario              | 30d Vol | 90d Vol | 180d Vol | P&L Impact
----------------------|---------|---------|----------|------------
Parallel +5           | +5      | +5      | +5       | +\$850K
Parallel +15          | +15     | +15     | +15      | +\$2.5M
Flattening (crisis)   | +30     | +20     | +12      | Varies by book
Steepening (recovery) | +5      | +12     | +18      | Varies by book
Inversion (panic)     | +50     | +30     | +20      | Front-heavy books win
```

**Which Matters for Your Portfolio?**
- **Short-dated book** (mostly 0-30d options): Care most about front-month vol
- **Long-dated book** (90d+ options): Care about back-month vol and term structure slope
- **Calendar spreads**: EXTREMELY sensitive to term structure twists (that's the whole trade)

---

### 28.2.3: Volatility Skew Scenarios

Skew is where the action is for equity options. Vol level tells you how scared the market is—skew tells you WHAT it's scared of.

**Understanding Skew: The Fear Asymmetry**

**Definition**: Skew measures how much more expensive OTM puts are relative to ATM options.

**Intuition**: Markets price crash protection at a premium. Why? Because equity crashes (left tail) are more violent than rallies (right tail). October 1987 taught everyone this lesson.

**Measuring Skew**:
```
Skew = Vol(OTM Put, 90% strike) - Vol(ATM, 100% strike)

Example (Normal market):
- ATM vol (SPX 4000 strike): 20%
- 90% put vol (SPX 3600 strike): 25%
- Skew = 25% - 20% = 5 vol points

Example (Crisis):
- ATM vol: 35%
- 90% put vol: 55%
- Skew = 55% - 35% = 20 vol points
```

**Skew Flattening/Steepening Scenarios**

**Normal Market Skew** (calm regime; illustrative):
```
Strike    | Moneyness | Vol  | Skew vs ATM
----------|-----------|------|------------
SPX 3600  | 90%       | 22%  | +5 pts
SPX 3800  | 95%       | 19%  | +2 pts
SPX 4000  | 100% ATM  | 17%  | 0 (reference)
SPX 4200  | 105%      | 16%  | -1 pt
SPX 4400  | 110%      | 15%  | -2 pts
```

**Interpretation**: Modest smile. OTM puts slightly more expensive than calls. "Normal" fear premium.

**Crisis Skew** (panic regime; illustrative):
```
Strike    | Moneyness | Vol  | Skew vs ATM
----------|-----------|------|------------
SPX 3200  | 80%       | 65%  | +30 pts
SPX 3600  | 90%       | 55%  | +20 pts
SPX 3800  | 95%       | 42%  | +7 pts
SPX 4000  | 100% ATM  | 35%  | 0 (reference)
SPX 4200  | 105%      | 30%  | -5 pts
SPX 4400  | 110%      | 27%  | -8 pts
```

**Interpretation**: Severe smile. Deep OTM puts massively expensive. Market paying ANY price for crash protection.

**Your P&L Impact**:

**If you're LONG OTM puts** (portfolio insurance):
- Skew steepening: large positive P&L (your insurance becomes more valuable)
- Skew flattening: moderate negative P&L (insurance premiums collapse)

**If you're SHORT OTM puts** (premium collection):
- Skew steepening: large negative P&L (you're providing insurance that became expensive)
- Skew flattening: moderate positive P&L (collect theta as fear subsides)

**If you're LONG skew** (explicit skew trade — long the wing, short the body):
- Skew steepening: strong positive P&L
- A specific construction: long the 90% put, short the 95% put. Note: in the standard "long put spread" labeling (the bullish debit spread), it's long the higher strike + short the lower strike — the opposite. The trade described here is sometimes called a *long-skew put spread* or *skew steepener* to disambiguate. Whichever wrapper you use, the P&L driver is the **spread between OTM-put vol and ATM vol**, not the absolute level.

**Production Scenario Grid**:

| Scenario               | ATM Vol | 90\% Put Vol | Skew | P&L (Long Put Spread) |
|------------------------|---------|-------------|------|-----------------------|
| Skew Collapse (low-vol) | 10\%     | 12\%         | +2   | -\$400K               |
| Normal (Base)          | 17\%     | 22\%         | +5   | \$0 (baseline)        |
| Elevated Skew (risk-off) | 22\%     | 30\%         | +8   | +\$250K               |
| Crisis Skew            | 35\%     | 55\%         | +20  | +\$1.2M               |
| Extreme tail           | 45\%     | 70\%         | +25  | +\$1.8M               |

**Skew Term Structure**

Skew isn't constant across maturities. Short-dated options have MORE skew than long-dated.

**Why?** Near-term crashes are scarier (binary: crash happens or doesn't). Long-term, volatility mean-reverts.

**Example Term Structure**:
```
Maturity  | ATM Vol | 90\% Put Vol | Skew
----------|---------|-------------|-----
7-day     | 18\%     | 28\%         | +10 pts (steep)
30-day    | 17\%     | 24\%         | +7 pts
90-day    | 16\%     | 21\%         | +5 pts
180-day   | 15\%     | 19\%         | +4 pts (flat)
```

**Trade Implications**: 
- Short-dated put spreads have more skew premium to collect
- But also more risk (gamma explosion if market crashes)
- Calendar skew trades: Long back-month skew, short front-month skew

**Wing Widening: The Tail Explosion**

In crises, deep OTM options (the "wings") don't just go up—they explode.

**Normal vs Crisis Comparison**:

**Normal Market** (low vol; illustrative):
```
Strike    | Moneyness | Vol  | Option Price | Implied Prob of ITM
----------|-----------|------|--------------|--------------------
SPX 3200  | 80\%       | 28\%  | \$0.50        | 0.5\%
SPX 3400  | 85\%       | 25\%  | \$1.20        | 1.5\%
SPX 3600  | 90\%       | 22\%  | \$3.50        | 5\%
SPX 3800  | 95\%       | 19\%  | \$12.00       | 15\%
```

**Crisis Market** (high vol; illustrative):
```
Strike    | Moneyness | Vol  | Option Price | Implied Prob of ITM
----------|-----------|------|--------------|--------------------
SPX 3200  | 80\%       | 75\%  | \$8.50 (17×)  | 8\% (16×)
SPX 3400  | 85\%       | 65\%  | \$18.00 (15×) | 12\% (8×)
SPX 3600  | 90\%       | 55\%  | \$42.00 (12×) | 20\% (4×)
SPX 3800  | 95\%       | 42\%  | \$85.00 (7×)  | 30\% (2×)
```

**Key Insight**: Deep OTM puts go up 15-20× in crises. This is MUCH more than ATM options (which might go up 3-4×). Why?

1. **Vol increase**: 28\% → 75\% for 80\% put (2.7×)
2. **Probability increase**: Crash becomes plausible (0.5\% → 8\%, which is 16×)
3. **Vega amplification**: Higher vol means higher vega, which means more sensitivity to further vol increases

**Who Gets Hurt?**
- Short OTM put sellers (premium collectors)
- Short variance swap players
- Anyone who sold "lottery ticket" puts thinking they'd expire worthless

**Who Benefits?**
- Tail hedge funds (long deep OTM puts)
- Crash protection buyers
- Volatility arbitrageurs who are long wings

**Scenario Testing Your Portfolio**:

Test these three skew scenarios:

**1. Skew Flattening** (-3 vol points)
- When: Calm / “complacent” regime (insurance demand low)
- Moves: OTM puts lose 3 vol points relative to ATM
- Tests: Can you survive calm markets if you're long skew?

**2. Skew Steepening** (+10 vol points)
- When: Rising anxiety / risk-off regime
- Moves: OTM puts gain 10 vol points relative to ATM
- Tests: Does your short put book blow up?

**3. Skew Explosion** (+20 vol points)
- When: Acute crisis / liquidity shock regime
- Moves: OTM puts gain 20 vol points + wings widen dramatically
- Tests: Survival scenario—can you handle the worst?

**Implementation**: For each scenario, reprice your book and check:
- P&L impact
- VaR change
- Margin requirements (exchanges charge more for wing positions in crisis)
- Liquidity costs (wing spreads blow out)

---

### 28.2.4: Correlation Shock Scenarios

Volatility tells you *how big* moves are; correlation tells you *how much they move together*. For a multi-name options book, correlation drives whether positions diversify each other or pile on the same risk in stress. The classic failure mode is a book that looks comfortably diversified at $\rho \approx 0.6$ and then has every position move the same way at $\rho \approx 0.95$ when a crisis arrives.

**Why correlation rises in stress (intuition)**

When the macro driver dominates idiosyncratic news (rates spike, liquidity disappears, leverage unwinds), every name reacts to the same shock. Stock-specific differences shrink relative to the common factor, so empirical correlations move toward 1. This is the same mechanism behind "all single names trade like the index in a crash" — the dispersion trade compresses precisely when you most need it to work.

**Pairwise Correlation Breakdown — quantitative impact**

Recall the two-position formula:

$$
\mathrm{VaR}_{\mathrm{port}}^2 = \mathrm{VaR}_1^2 + \mathrm{VaR}_2^2 + 2 \rho \cdot \mathrm{VaR}_1 \cdot \mathrm{VaR}_2
$$

For two sub-books each with standalone VaR \$2.0M:

| Regime | $\rho$ | $\mathrm{VaR}_{\mathrm{port}}$ | Diversification benefit |
|--------|--------|---------------------------|--------------------------|
| Calm   | 0.30   | \$3.22M | \$0.78M (20% off the \$4M sum) |
| Normal | 0.60   | \$3.58M | \$0.42M (10%) |
| Stress | 0.85   | \$3.85M | \$0.15M (4%) |
| Crisis | 0.95   | \$3.95M | \$0.05M (1%) |
| Lockstep | 1.00 | \$4.00M | 0 (no benefit at all) |

**Reading the table**: a correlation moving from 0.60 to 0.95 turns a comfortable \$0.42M of diversification into a sliver. If the firm's risk limits assumed 10% diversification benefit, the same positions are now ~10% riskier than VaR reports — exactly when liquidity is also poor.

**Cross-Asset Correlations**

Different asset-class pairs have different "calm vs stress" anchors:

| Pair | Calm | Stress | Comment |
|------|------|--------|---------|
| Equity ↔ equity (within sector) | 0.6–0.8 | 0.85–0.95 | Tightest in liquidity crises |
| Equity ↔ credit (HY) | 0.4–0.6 | 0.7–0.9 | Equity leads, credit follows |
| Equity ↔ rates (US 10y) | $-0.3$ to $+0.3$ | regime-dependent | Sign flips in inflation-driven vs growth-driven episodes |
| Equity ↔ FX (USD) | $-0.2$ to $+0.2$ | $\pm 0.5$+ | "Risk-off" sometimes ⇒ stronger USD |
| Equity ↔ commodities | mixed | depends on crisis driver | Geopolitical vs financial differs |

**Implementation: a correlation stress test**

```python
def correlation_stress_test(positions, base_corr_matrix, stress_corr_matrix):
    """
    Reprice portfolio under a stressed correlation matrix.
    
    base_corr_matrix:    "today" correlation regime (e.g., 0.6 across single names)
    stress_corr_matrix:  crisis regime (e.g., 0.95 across the same names)
    
    Returns the VaR delta and identifies which book pairs absorb the diversification loss.
    """
    var_base = compute_portfolio_var(positions, corr=base_corr_matrix)
    var_stress = compute_portfolio_var(positions, corr=stress_corr_matrix)
    diversification_loss = var_stress - var_base
    return {
        'var_base': var_base,
        'var_stress': var_stress,
        'lost_diversification': diversification_loss,
        # Per-book attribution: which sub-books were "diversified" in base and aren't in stress
        'per_pair_loss': decompose_corr_var_by_pair(positions, base_corr_matrix, stress_corr_matrix),
    }
```

**Practical scenarios to maintain in your library**:

1. **Pairwise floor**: $\rho_{i,j} \ge \min(0.85, \rho^{\mathrm{crisis}}_{i,j})$ for every pair within the same broad asset class. Captures the "everything correlates in a crisis" effect without needing a regime-switching model.
2. **Sector spillover**: shock the off-diagonal entries between, say, equity and credit, while leaving equity-equity untouched. Tests cross-asset hedges.
3. **Specific historical regimes**: re-create the empirical correlation matrix from a stress window (a financial crisis, a sovereign event, a liquidity-driven flash crash) and apply it to today's positions.

**Pitfalls**

- A stressed correlation matrix must remain **positive semi-definite (PSD)**. Naively bumping every off-diagonal to 0.95 typically breaks PSD. Standard fixes: nearest-PSD projection, eigenvalue clipping, or shrinkage toward an all-ones target (`Σ_stress = (1-α)·Σ_base + α·1·1ᵀ` projected to PSD).
- Reporting only the "average pairwise correlation" hides the structure that matters. The same average can correspond to a tightly-coupled cluster + uncorrelated outliers (where diversification still works locally) or a uniform sea (where it doesn't).
- Correlation regime *change* is faster than vol-level change in many crises — risk systems that update vols daily but refresh correlations quarterly mis-time the regime shift.

---

### 28.2.5: Regime-Based Scenarios

Markets don't move randomly—they move in regimes. Understanding regime shifts is the difference between "my model didn't see it coming" and "we were prepared."

**The Four Market Regimes**

Think of markets like weather: sunny, cloudy, rainy, and hurricane. Each regime has characteristic behavior across spot, vol, skew, correlation, and liquidity.

**Bull Market (Sunny Days)**

**Characteristics**:
- Spot: Grinding higher, +10-20\% annually
- Vol: Low and falling (low vol index; “complacency”)
- Skew: Flattening (people stop buying insurance)
- Correlation: Low-moderate (0.4-0.6, stocks move independently)
- Liquidity: Abundant (tight spreads, market makers happy)

**What This Means for Your Book**:
- **Long vol positions bleed**: Theta crushes you daily
- **Short put sellers prosper**: Collect premium, rarely get tested
- **Calendar spreads work**: Vol mean reversion is your friend
- **Dispersion trades work**: Low correlation means stock-picking matters

**Examples (qualitative)**: prolonged low-vol grind-up; volatility-selling regime; broad risk-on rally.

**Production Scenario Parameters**:
```python
regime_bull = {
    'spot_drift': +0.15,      # 15\% annual return
    'vol_level': 0.12,        # 12\% vol (low)
    'vol_of_vol': 0.15,       # Vol of vol is low (stable regime)
    'skew': 3,                # Flat skew (3 vol points)
    'correlation': 0.45,      # Low correlation
    'liquidity_cost': 1.0,    # Normal liquidity
}
```

**Bear Market (Rainy Days)**

**Characteristics**:
- Spot: Declining, -20-30\% from peak
- Vol: Elevated and rising
- Skew: Steepening (insurance gets expensive)
- Correlation: High (0.7-0.9, "everything moves together")
- Liquidity: Deteriorating (spreads widen 2-3×)

**What This Means for Your Book**:
- **Long vol profitable**: Finally getting paid for carrying vol
- **Short put sellers panic**: Losses mounting, margin calls
- **Dispersion dies**: Correlation kills stock-specific trades
- **Realized vol > Implied vol**: For once, insurance was too cheap

**How It Feels**:
- Every bounce is sold ("bear market rally")
- News flow is relentlessly negative
- Fear dominates greed
- "This time it's different" narratives emerge

**Examples (qualitative)**: tightening-driven drawdown; slow grind lower with repeated rallies; higher correlations and deteriorating liquidity.

**Production Scenario Parameters**:
```python
regime_bear = {
    'spot_drift': -0.20,      # -20\% from peak
    'vol_level': 0.28,        # 28\% vol (elevated)
    'vol_of_vol': 0.40,       # Higher vol uncertainty
    'skew': 12,               # Steep skew (12 vol points)
    'correlation': 0.80,      # High correlation
    'liquidity_cost': 2.5,    # Spreads widen 2.5×
}
```

**Crisis (Hurricane)**

**Characteristics**:
- Spot: Collapsing, -30-50\% in weeks/months
- Vol: Exploding (high vol index)
- Skew: Extreme (20-30 vol points)
- Correlation: → 1.0 (everything crashes together)
- Liquidity: Evaporates (spreads 5-10×, or no bid at all)

**What This Means for Your Book**:
- **Long vol: Massive gains** (but did you have enough on?)
- **Short vol: Bankruptcy** (many funds blow up here)
- **Margin spiral**: Losses → margin calls → forced liquidation → more losses
- **Correlations break assumptions**: All your diversification disappears

**The Cascade Effect**:
```
Day 1: Market down 5\% → Vol spikes 20\% → Your short puts lose \$2M
Day 2: Broker raises margin requirements 3× → You need \$6M cash
Day 3: You liquidate positions at terrible prices → Lock in losses
Day 4: Market rebounds 3\% → You're out, miss the recovery
```

**Examples (qualitative)**: sudden crash + vol spike; correlation jumping toward 1; liquidity evaporating; large margin increases.

**Production Scenario Parameters**:
```python
regime_crisis = {
    'spot_drift': -0.35,      # -35\% crash
    'vol_level': 0.60,        # 60\% vol (panic)
    'vol_of_vol': 0.80,       # Vol of vol explodes
    'skew': 25,               # Extreme skew
    'correlation': 0.95,      # Near-perfect correlation
    'liquidity_cost': 5.0,    # Spreads widen 5× (or no bid)
    'gap_risk': 0.05,         # 5\% overnight gaps
}
```

**Flash Crash (Tornado)**

**Characteristics**:
- Spot: Sudden -5-10\% in minutes, usually recovers partially
- Vol: Temporary spike, then mean-reversion
- Liquidity: Disappears suddenly, then returns
- Cause: Algorithmic cascade, fat-finger trade, liquidity vacuum

**What Makes It Different from Crisis**:
- **Duration**: Minutes to hours, not weeks
- **Recovery**: Often 50-80\% recovery within hours
- **Fundamentals unchanged**: No real news, just technical

**What This Means for Your Book**:
- **Stop-losses trigger at worst prices**: You sell the low
- **Market makers pull quotes**: No liquidity when you need it
- **Gamma explodes**: Short-dated options go nuts
- **Recovery feels like whipsaw**: Lost money both directions

**Example patterns (qualitative)**:
- Sudden intraday drop with partial rebound
- Liquidity vacuum (quotes pulled) around stressed moments
- Vol product dislocations / forced deleveraging dynamics

**Production Scenario Parameters**:
```python
regime_flash_crash = {
    'spot_move': -0.07,       # -7\% sudden drop
    'duration_minutes': 20,   # 20-minute event
    'recovery_pct': 0.60,     # Recover 60\% within hours
    'vol_spike': 25,          # Vol index spikes temporarily (illustrative)
    'liquidity_cost': 10.0,   # Spreads blow out 10× during event
    'gaps': True,             # Prices gap (no continuous quotes)
}
```

**Regime Transition Testing**

The real danger is regime SHIFTS. Test your portfolio through transitions:

**Test 1: Bull → Bear Transition** (The Grind Down)
```
Month 1: Bull regime, portfolio up \$500K
Month 2: Start bear, portfolio down \$200K
Month 3: Bear deepens, portfolio down \$800K
Month 4: Bear continues, portfolio down \$400K
Cumulative: -\$900K over 4 months
```

**Question**: Can you survive the transition? Or do margin calls force you out?

**Test 2: Bear → Crisis Transition** (The Panic)
```
Week 1: Bear regime (elevated vol; illustrative), portfolio down \$500K
Week 2: Sudden crisis (extreme vol; illustrative), portfolio down \$3M in one week
```

**Question**: Do you have cash reserves to meet margin? Can you liquidate anything?

**Test 3: Crisis → Bull Recovery** (The Whipsaw)
```
Month 1: Crisis (extreme vol; illustrative), you de-risk into illiquidity
Month 2: Rally starts (vol normalizes; illustrative), you're flat, miss the rebound
```

**Question**: Did you cut too much? Do you have dry powder to re-enter?

**Practical Implementation**:

```python
def test_regime_transition(portfolio, start_regime, end_regime, transition_speed):
    """
    Test portfolio through regime transition
    
    transition_speed: 'slow' (months), 'medium' (weeks), 'fast' (days)
    """
    # Starting position
    pnl_cumulative = 0
    
    # Simulate transition path
    steps = get_transition_steps(start_regime, end_regime, transition_speed)
    
    for step in steps:
        # Interpolate regime parameters
        regime_params = interpolate_regime(start_regime, end_regime, step.progress)
        
        # Compute P&L for this step
        pnl_step = simulate_pnl(portfolio, regime_params)
        pnl_cumulative += pnl_step
        
        # Check risk limits
        var_current = compute_var(portfolio, regime_params)
        margin_required = compute_margin(portfolio, regime_params)
        
        # Check for breaches
        if var_current > var_limit:
            print(f"VaR limit breached at step {step}: {var_current} > {var_limit}")
        
        if margin_required > available_cash:
            print(f"Margin call at step {step}: Need ${margin_required}, have ${available_cash}")
            # Simulate forced liquidation
            portfolio = liquidate_positions(portfolio, target_margin=available_cash)
    
    return {
        'final_pnl': pnl_cumulative,
        'max_drawdown': max_dd_along_path,
        'breaches': breach_count,
        'survived': margin_required < available_cash
    }
```

**Key Insight**: Most portfolios are tested in ONE regime (usually current). The real test is regime transitions. That's when models break, assumptions fail, and firms blow up.

---

### 28.2.6: Stress Testing Framework

Stress testing is a governance tool: it answers “what breaks us?” (even if the scenario is unlikely under the VaR model).

**Supervisory / regulatory programs (context)**  
Some institutions are subject to supervisory stress tests where scenarios and reporting are externally specified. Treat these as additional constraints on top of internal risk appetite.

**Internal stress limits**  
Define a small set of stress metrics (scenario P&L, stressed VaR/ES, L-VaR) and escalation rules. Avoid single-number thinking: a book can “pass VaR” and still fail a liquidity or correlation scenario.

**Discrete margining (“gap risk”) and funding-liquidity stress**  
Even when a portfolio is margined/collateralized, margining is typically **periodic**. If markets move materially between margin calls (or between an EOD snapshot and the next time you can actually execute), there is residual risk and/or a sudden **funding demand**. For options portfolios, this shows up as:
- intraday/overnight gaps + vol spikes that create losses faster than margin can be posted,
- brokers/exchanges raising requirements in stress (procyclical margin),
- forced liquidation at widened spreads (market liquidity + funding liquidity interacting).

So your stress framework should report not just “scenario P&L,” but also **survivability outputs** such as: peak margin call, peak liquidity cost, and whether the book can be reduced within the assumed liquidation horizon.

**Reverse stress testing**  
Pick a loss level X and search for the smallest shock that produces it (over spot/vol/skew/correlation/liquidity). The output is an actionable failure mode to monitor.

---

### 28.2.7: Historical Scenario Recreation

Historical scenario recreation means: take a past episode and translate it into *your* risk-factor representation (spot, vol surface, skew, correlation, rates, liquidity haircuts), then reprice **today’s** portfolio.

**Template workflow**

1. Choose an episode relevant to your portfolio and define the window: `YYYY-MM-DD → YYYY-MM-DD`.
2. Pull archived market data for that window (spot levels, implied vol surface, rates, correlations, funding proxies).
3. Map market quotes to your internal risk factors (surface params, correlation state, curve state).
4. Apply either:
   - **relative moves** (e.g., “spot down 12\%, vol level +15 pts”), or
   - **absolute levels** (e.g., “vol index at 45”)  
   to today’s market state (document the choice).
5. Reprice and attribute the scenario P&L (delta/vega/gamma, skew, correlation, liquidity).

**Common pitfalls**
- Mixing inconsistent data sources (surface snapshots must be internally arbitrage-consistent).
- Recreating “spot + vol-index” without recreating the **full surface** and correlation state.
- Forgetting liquidity: stressed scenarios often change both prices and *exit costs*.
- Using short or gappy history for a key factor: pick a well-justified proxy series and replay its historical percentage changes (document the proxy choice).

---

### 28.2.8: Production Example

**Illustrative scenario recreation (numbers made up)**

Scenario shock (relative):
- Spot: -35\%
- Vol level: +40 vol points on the front end (term structure flattens)
- Correlation: 0.4 → 0.9
- Skew: +15 vol points (puts richen)

Portfolio impact (illustrative):
- Loss: \$18M
- Current 1-day VaR: \$3.4M
- Stress/VaR ratio: 5.3×

Attribution (illustrative):
- Delta: \$8M
- Vega: \$6M
- Correlation / skew: \$4M

---

### 28.2.9: Stress VaR Methodology (Basel III)

⭐ **NEW CRITICAL**: Many institutional frameworks track both a “current” VaR/ES and a “stressed” version calibrated to a turbulent window. Exact specifications (horizon, confidence level, how the window is chosen, and how it feeds capital/limits) are policy- and regulator-dependent.

**Context**

A common pattern is:
- Compute a “current” risk number calibrated to recent data, and
- Compute a “stressed” risk number calibrated to a stress window,
- Use the two together for limits / governance (and sometimes capital).

**Definition**

Stress VaR: VaR computed for today’s portfolio using a stressed calibration window (for risk-factor distributions, surface dynamics, and correlation state) rather than recent data.

**Selection Process**

Template workflow:

1. Define a candidate set of stressed windows (representing different stress types relevant to your book).
2. For each candidate, calibrate your risk-factor model and compute VaR/ES on today’s portfolio.
3. Choose per policy: worst-for-portfolio, fixed mandated window, or worst-for-proxy.
4. Review periodically and when portfolio composition changes.

**Illustrative example (numbers made up)**

- Current multi-day VaR: \$9.8M
- Stressed-window VaR: \$28.5M

How it is used is policy-dependent: some frameworks take `max(current, stressed)` and apply a multiplier/add-on for limits or capital.

---

> **💡 Interview Spotlight — What is Stress VaR and why is it usually higher than regular VaR?**
>
> **🎯 60-Second Answer**: **Stress VaR** recalibrates the risk model on a stressed period and computes VaR/ES for today’s portfolio under those stressed dynamics. It is usually higher because stressed periods feature higher volatility, tighter correlations (diversification breaks), skew/surface shifts, and worse liquidity.
>
> **📝 Whiteboard Derivation** (3 steps):
> 1. Calibrate your “current” model (recent window) and compute VaR/ES.
> 2. Calibrate a “stressed” model (stress window) and compute stressed VaR/ES on today’s portfolio.
> 3. Report both and apply the policy rule (e.g., take `max(current, stressed)` or add an explicit add-on).
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Why not just multiply VaR by a constant?  
>   **A**: Different stresses hit different risk factors. A stressed calibration is explicit about which dimensions (vol, skew, correlation, liquidity) are driving the increase.
> - **Q**: Can you keep one stressed window forever?  
>   **A**: You can, but governance should periodically re-evaluate whether it remains relevant for the current portfolio and market structure.
> - **Q**: What if your portfolio didn’t exist in the stressed period?  
>   **A**: Apply historical moves to today’s positions. Stress VaR is inherently a “what-if” exercise.
>
> **✓ Sanity Checks**:
> - Stressed VaR should generally be ≥ current VaR; if not, inspect window choice and calibration mapping.
> - The stressed calibration should visibly increase key drivers (vol level, correlation, skew) relative to the current calibration.
>
> **⚠️ Production gotcha**: Stress-window selection can become stale. Automate periodic comparisons across candidate windows and document portfolio changes that can flip which window is “worst.”

---

### 28.2.10: Dependence Modeling with Copulas

⭐ **NEW**: Linear correlation misses tail dependence. Copulas model joint extreme events beyond simple correlation.

**The Problem with Linear Correlation**

You've seen correlation matrices for portfolio VaR. Linear correlation captures average co-movement but misses tail dependence—the fact that equity crashes cluster more strongly than rallies, or that vol spikes coincide with spot drops.

**Example**: For equity index options, spot and an implied-vol index (e.g., VIX) are often negatively correlated. For illustration, take ρ ≈ -0.7. In stress, both can move sharply: spot might drop ~5\% while implied vol jumps +15 vol points. Linear correlation captures an average relationship but can understate joint tail events.

**Why Copulas**

Copulas separate marginal distributions from dependence structure. This lets you:
- Model fat-tailed margins (GPD for losses)
- Capture asymmetric tail dependence (stronger downside clustering)
- Generate realistic joint scenarios for stress testing

**Mathematical Framework**

A copula C links univariate marginals to a joint distribution:
```
F(x₁, x₂) = C(F₁(x₁), F₂(x₂))
```

Where F₁, F₂ are marginal CDFs and C is the copula function on [0,1]².

**Common Copula Families**

**1. Gaussian Copula**
- No tail dependence (tails are independent)
- Parameter: Correlation matrix ρ
- Use: Baseline for calm markets

**2. Student-t Copula**
- Symmetric tail dependence (both upper and lower tails)
- Parameters: Correlation matrix ρ, degrees of freedom ν
- Lower ν → stronger tail dependence (often calibrated in the single digits for equity, but fit to data)
- Use: Crisis modeling, stress scenarios

**3. Archimedean Copulas**
- Asymmetric tail dependence (can model stronger lower-tail clustering)
- Examples: Gumbel (upper tail), Clayton (lower tail)
- Use: Equity-specific downside clustering

**Calibration Process**

**Step 1: Fit Marginal Distributions**
```python
# For each risk factor, fit univariate distribution
# Spot returns: t-distribution or GPD
spot_margin = fit_t_distribution(spot_returns)

# Vol changes: Normal or skewed-t
vol_margin = fit_distribution(vol_changes)

# Skew changes: Normal
skew_margin = fit_normal(skew_changes)
```

**Step 2: Transform to Uniform**
```python
# Transform to [0,1] via marginal CDFs
U_spot = spot_margin.cdf(spot_returns)
U_vol = vol_margin.cdf(vol_changes)
```

**Step 3: Fit Copula Parameters**
```python
# Method 1: Maximum Likelihood Estimation (MLE)
copula_params = mle_copula_fit([U_spot, U_vol], family='student-t')

# Method 2: Inference Functions for Margins (IFM)
# - Fit margins separately (step 1)
# - Fit copula conditional on margins
copula_params = ifm_copula_fit([U_spot, U_vol], family='student-t')
```

**Step 4: Diagnostics**
```python
# Tail dependence coefficient
lower_tail_dep = copula.lower_tail_dependence()
upper_tail_dep = copula.upper_tail_dependence()

# Kendall's tau (rank correlation)
kendall_tau = copula.kendall_tau()

# QQ plots, Rosenblatt transform checks
diagnostic_plots(copula, [U_spot, U_vol])
```

**Scenario Generation**

**Single Scenario**
```python
# 1. Draw from copula (uniform on [0,1]²)
U_sample = copula.sample(n=1)  # Returns [U₁, U₂] in [0,1]²

# 2. Transform via inverse CDF of margins
spot_shock = spot_margin.ppf(U_sample[0])  # Inverse CDF
vol_shock = vol_margin.ppf(U_sample[1])

# 3. Apply to portfolio
scenario_PL = reprice_portfolio(spot_shock, vol_shock)
```

**Monte Carlo Integration**
```python
def generate_copula_scenarios(copula, margins, n_sims=10000):
    """
    Generate n_sims joint scenarios via copula
    """
    results = []
    for _ in range(n_sims):
        U = copula.sample(n=1)
        shocks = [margin.ppf(u) for margin, u in zip(margins, U)]
        P_L = reprice_portfolio(*shocks)
        results.append(P_L)
    return results
```

**Regime-Aware Copulas**

Use different copulas for different regimes:
```python
vol_index = get_implied_vol_index()  # e.g., VIX for US equities; choose an appropriate proxy
calm_threshold = 20   # illustrative; calibrate to your own history (e.g., percentiles)
crisis_threshold = 30 # illustrative; calibrate to your own history

if vol_index < calm_threshold:  # Calm regime (illustrative)
    copula = gaussian_copula(rho=0.3)  # illustrative
elif vol_index > crisis_threshold:  # Stress regime (illustrative)
    copula = student_t_copula(rho=0.8, nu=5)  # illustrative tail dependence
else:  # Transitional regime (illustrative)
    copula = student_t_copula(rho=0.5, nu=8)  # illustrative
```

**Illustrative Example (numbers made up)**

**Setup**: Equity index options portfolio (many positions). You want scenarios that reflect the fact that large spot drops and large vol increases tend to occur together.

**Marginal fits (examples)**:
- Spot returns: fit a heavy-tailed distribution (e.g., Student-t) or use EVT/POT for tails
- Vol changes: fit a distribution to implied-vol changes (often skewed/heavy-tailed)

**Dependence choices**:
- **Gaussian copula**: baseline dependence (no tail dependence)
- **Student-t copula**: adds symmetric tail dependence; tune ν via calibration (smaller ν ⇒ stronger tail dependence)

**Toy comparison (illustrative)**:
- Under a Gaussian copula, a joint extreme event might be rare (e.g., ~0.05\%).
- Under a Student-t copula, the same joint extreme event can be materially more likely (e.g., ~0.10\%).
- Tail-loss quantiles can move meaningfully when you change the dependence model—treat this sensitivity itself as **model risk** and report it.

**Implementation Notes**

- **Computational cost**: Copula sampling adds overhead vs independent shocks; vectorize and precompute marginal transforms where possible.
- **Calibration stability**: Choose a refit cadence (e.g., monthly/quarterly) and rolling window (e.g., 1–3 years) that balance stability and responsiveness.
- **High-dimensional**: For N>10 factors, use vine copulas or factor copulas
- **Model risk**: Test multiple copula families; use worst-case for capital

**Pitfalls**

- ❌ Using Gaussian copula in crises (misses tail dependence)
- ❌ Ignoring regime changes (copula parameters should be regime-dependent)
- ❌ Overfitting copula parameters (use out-of-sample validation)

**Cross-References**: EVT (Section 28.1.10) provides tail distributions for copula margins. Stress VaR (Section 28.2.9) uses copula scenarios for joint stress tests.

---

## Section 28.3: Risk Attribution Analysis

Risk attribution answers: "Which positions/books/factors drive our VaR?"

### 28.3.1: Delta-Gamma-Vega Decomposition

For attribution, convert each Greek into a 1-day, 1σ P&L magnitude using the same units as Section 28.1.1: $\delta$ is delta-adjusted notional ($\partial P/\partial S \times S$), $\gamma$ is dollar gamma ($\partial^2 P/\partial S^2 \times S^2$), $V$ is dollar vega ($\partial P/\partial \sigma$, per 1.0 absolute vol). Let $\sigma_r = \sigma_{\mathrm{spot}}/\sqrt{252}$ be the daily return std and $\sigma_{\Delta\sigma}$ the daily absolute-vol-shock std.

**First-Order Risk (Delta)**: a 1σ delta P&L (in dollars):

```python
# δ × r evaluated at r = ±σ_r → magnitude = |δ| × σ_r
delta_risk_1sigma = abs(portfolio_delta) * sigma_r
```

**Second-Order Risk (Gamma)**: gamma's contribution scales with $r^2$, so a 1σ contribution uses $r^2 \approx \sigma_r^2$:

```python
# ½ γ × r² evaluated at r² = σ_r² → magnitude = 0.5 × |γ| × σ_r²
gamma_risk_1sigma = 0.5 * abs(portfolio_gamma) * sigma_r**2
```

**Vega Risk**: a 1σ vega P&L (in dollars):

```python
# V × Δσ evaluated at Δσ = σ_{Δσ} → magnitude = |V| × σ_{Δσ}
vega_risk_1sigma = abs(portfolio_vega) * sigma_dsigma
```

For VaR-quantile attribution, multiply by the appropriate $z$-score (e.g., 1.645 for 95%) and combine via the same covariance structure used in the parametric formula (Section 28.1.1).

---

### 28.3.2: Decomposition by Book/Tenor/Moneyness

**Book-Level**

Decompose across equity book, index book, sector books.

**Tenor Buckets**

0-1M, 1-3M, 3-6M, 6M-1Y, 1Y+

Example: 70\% of vega in 0-3M bucket (high roll risk).

**Moneyness Buckets**

Deep OTM (<0.90), OTM (0.90-0.95), ATM (0.95-1.05), ITM (1.05-1.10), Deep ITM (>1.10)

---

### 28.3.3: Greeks Contribution Analysis

Greeks have different units (delta in dollars per return, gamma in dollars per return², vega in dollars per absolute vol), so summing them directly is meaningless. Convert each to a comparable **dollar-P&L impact** under a typical shock and rank positions by the resulting magnitude:

```python
# Per-position 1σ dollar P&L magnitudes (same units: dollars)
delta_PL_i = abs(delta_i)  * sigma_r
gamma_PL_i = 0.5 * abs(gamma_i) * sigma_r**2
vega_PL_i  = abs(vega_i)   * sigma_dsigma

# RSS aggregation gives an order-of-magnitude per-position risk score
risk_score_i = (delta_PL_i**2 + gamma_PL_i**2 + vega_PL_i**2) ** 0.5
```

For attribution that satisfies $\sum_i C_i = \mathrm{VaR}$, use Component VaR (Section 28.3.8) instead — the RSS score above is a fast ranking heuristic, not an additive decomposition. Empirically, the top 10 positions typically drive 60–70% of portfolio risk in moderately concentrated books.

---

### 28.3.4: Correlation Risk Attribution

For multi-name books, the same Component-VaR machinery can be applied to **correlation parameters** rather than positions. Treat each pairwise correlation $\rho_{ij}$ as a "risk factor" and ask: how much of total VaR comes from $\rho_{ij}$ being where it is, rather than at some neutral value?

A first-order estimate uses the bump-and-revalue idea from Section 28.3.8:

$$
C_{ij}^{(\rho)} \approx \rho_{ij} \cdot \frac{\partial \mathrm{VaR}}{\partial \rho_{ij}},
$$

estimated numerically by bumping $\rho_{ij}$ by a small amount, repairing PSD if needed, and recomputing portfolio VaR.

**Why bother**: correlation is often the most fragile assumption in stress. Portfolio VaR can be dominated by a small number of pairwise correlations whose stress-regime values would inflate VaR by 50%+ (see Section 28.2.4). Correlation attribution surfaces *which* pairs deserve the most stress-test attention rather than testing all $\binom{n}{2}$ pairs uniformly.

**Practical caveat**: $\rho$ derivatives are sensitive to the PSD-projection step, so it's good practice to compare bump-and-revalue numbers against an analytical sensitivity (when one exists, e.g., for the parametric formula) and look for stability across bump sizes.

---

### 28.3.5: Concentration Risk

VaR doesn't directly penalize concentration: a portfolio of 10 highly-correlated positions can have nearly the same VaR as a single position of equal aggregate size. Risk frameworks add explicit concentration metrics so that "look diversified, behave concentrated" books don't slip through.

**Single-Name Concentration**

Cap any single underlying's contribution to VaR (or notional) at, say, 15% of total. The HHI (Herfindahl–Hirschman Index) on component VaRs is a one-number version: $\mathrm{HHI}_{\mathrm{VaR}} = \sum_i (C_i/\mathrm{VaR})^2$, with HHI $= 1/n$ for an evenly-attributed book and $\to 1$ for a single-name book.

**Strike Concentration**

Multiple positions piled at the same strike create **pin risk** near expiry — a small spot move can flip you from short to long via assignment, with discontinuous P&L. Attribution by strike bucket (0.95K / 1.00K / 1.05K, etc.) catches this.

**Maturity Concentration**

A book with 70%+ of vega in the 0–30d bucket has high *roll risk*: as those options expire, you're forced to reload vega in a regime that may not have the same surface shape. Attribution by tenor bucket (0–1M, 1–3M, 3–6M, 6M–1Y, 1Y+) makes this visible.

**Why it matters in stress**: in a crash, single-name concentration breaks diversification (every name correlates), strike concentration creates pin risk on the way down, and short-dated maturity concentration means you'll be rolling at the worst possible vol surface. All three issues compound, which is why concentration is a separate guardrail from VaR.

---

### 28.3.6: Interactive Dashboards

Risk attribution is only useful if the trader/risk officer can drill into it during a live session. Production dashboards typically support:

- **Hierarchical drill-down**: Portfolio → Book → Strategy → Position. Each level shows its component VaR and the largest contributors below it.
- **Time-series view**: 30/90/250-day series of portfolio VaR, ES, and the top 5 component VaRs. Lets the team spot regime changes ("vega exposure has been creeping up for 3 weeks") rather than just point-in-time levels.
- **Scenario attribution**: for each named scenario in the library, show the dollar P&L decomposed into delta, gamma, vega, skew, correlation, and liquidity buckets. Same scenario can hit two books very differently — the attribution tells you *why*.
- **Live what-ifs**: "If I add this trade, how does my Component VaR change?" — the marginal/incremental machinery from Section 28.3.8 wired into a UI for pre-trade checks.

The unifying design principle: every number in the dashboard should be one click away from the underlying positions it sums over, and one click away from the assumption set that produced it.

---

### 28.3.7: Production Example

**Multi-Book Attribution**

Portfolio composition:
- Equity book: 300 positions
- Index book: 200 positions

Risk by book:
- Equity: Delta 2.1M, Vega 850K
- Index: Delta 1.3M, Vega 620K

Total portfolio:
- Delta: \$2.8M (correlation reduces sum)
- Vega: \$1.2M
- Gamma: \$180K

**Concentration**
- Top 5 positions: 45\% of risk
- Single-name max: 12\% (AAPL)
- Strike concentration: 25\% at SPX 4000

---

### 28.3.8: Incremental & Marginal VaR

⭐ **CRITICAL**: Component VaR answers "Which position should I cut when limit breached?"

**The Problem**

It's 10:30am. Your risk dashboard shows:
- Portfolio VaR: \$5.2M
- Limit: \$5.0M
- **BREACH ALERT** 🚨

Your phone rings. It's the Chief Risk Officer: "Get under limit by noon or you're shut down." You have 500 positions. Which ones do you cut?

**The Naive (Wrong) Approach**: "Cut the biggest positions!"
- Position 1 (AAPL): \$8M notional
- Position 2 (TSLA): \$6M notional
- Position 3 (SPX): \$5M notional

You cut AAPL... and VaR goes UP to \$5.4M. What happened? AAPL was hedging your other positions. By removing it, you increased overall risk.

**The Right Approach**: Use Component VaR to see each position's true contribution to portfolio risk, accounting for correlations.

**Three Related Concepts That Solve This**

These three concepts are related but different—understanding when to use each is key:

1. **Component VaR**: Position's contribution to total VaR (additive)
   - Answers: "How much of my \$5M VaR comes from this position?"
   - Use for: Risk attribution, understanding drivers, daily reporting

2. **Marginal VaR**: ∂VaR/∂Position size (sensitivity)
   - Answers: "If I increase this position by \$1, how much does VaR change?"
   - Use for: Position sizing, understanding marginal impact

3. **Incremental VaR**: ΔVaR from adding/removing position
   - Answers: "If I completely remove this position, how much does VaR drop?"
   - Use for: Position exit decisions, limit breach remediation

**Intuitive Analogy**: Think of a team of basketball players

- **Component VaR**: "How many of our 100 points did each player contribute?" (Sum = 100)
- **Marginal VaR**: "If we give Player X 1 more minute of playing time, how much does our score change?"
- **Incremental VaR**: "If we remove Player X entirely, how much does our final score change?"

All three measure different aspects of the same thing: player contribution to team performance.

**Component VaR**

```python
# Component VaR: Euler Allocation
# ================================
# Decomposes total VaR additively across positions
# KEY PROPERTY: Σ Component_VaR_i = Portfolio_VaR (exactly, by Euler's theorem)
#
# Definition:
#   Component_VaR_i = w_i × (∂VaR/∂w_i)
#
# Where w_i is the weight (or size) of position i in the portfolio
#
# Interpretation: Component_VaR_i represents position i's "contribution" to total VaR,
# accounting for correlations with other positions.
#

import numpy as np

# For a portfolio with positions P_1, P_2, ..., P_n:
positions = [...]  # List of position sizes/values

# Compute Component VaR for each position
component_vars = []
for i, position in enumerate(positions):
    # Marginal VaR = ∂(Portfolio VaR) / ∂(Position_i)
    marginal_var_i = compute_marginal_var(portfolio, position_index=i)
    
    # Component VaR = Position size × Marginal VaR
    component_var_i = position.value * marginal_var_i
    component_vars.append(component_var_i)

# Verify Euler property: sum of component VaRs equals total VaR
total_var = compute_portfolio_var(portfolio)
sum_component_vars = sum(component_vars)

assert abs(sum_component_vars - total_var) / total_var < 0.01, \
    f"Euler property violated: {sum_component_vars} ≠ {total_var}"

print(f"Total VaR: USD {total_var/1e6:.2f}M")
print(f"Sum of Component VaRs: USD {sum_component_vars/1e6:.2f}M")
print(f"Verification: {abs(sum_component_vars - total_var) / total_var:.1\%} error (should be <1\%)")
```

**Worked Example: Understanding Component VaR**

Let's make this concrete with a 3-position portfolio:

**Setup**:
- Position A: Long AAPL straddle, \$5M notional
- Position B: Long TSLA call, \$3M notional
- Position C: Short SPX put spread, \$4M notional

**Standalone VaRs** (if held in isolation):
- VaR_A (standalone) = \$850K
- VaR_B (standalone) = \$620K
- VaR_C (standalone) = \$480K
- Standalone sum = \$1.95M

**Portfolio VaR** (actual): \$1.45M

**Notice**: Portfolio VaR < Sum of standalones. This is diversification benefit (\$500K saved).

**Component VaRs** (using Euler allocation):
- Component_VaR_A = \$680K (47\% of portfolio VaR)
- Component_VaR_B = \$450K (31\% of portfolio VaR)
- Component_VaR_C = \$320K (22\% of portfolio VaR)
- Sum = \$1.45M ✓ (equals portfolio VaR)

**Key Insights**:

1. **Component ≠ Standalone**: Position A's standalone VaR is 850K, but its component VaR is only 680K. Why? Because A is correlated with B and C, providing diversification. Component VaR gives A "credit" for diversifying the portfolio.

2. **Additivity**: 680K + 450K + 320K = 1.45M exactly. This is the magic of Euler allocation—components add up to the total.

3. **Diversification Credit**: Position A receives \$170K diversification credit (850K standalone → 680K component). It's less risky in the portfolio context than in isolation.

**Decision Time: Limit Breach**

Your limit is \$1.4M, but VaR is \$1.45M (breached by \$50K). Which position to trim?

Component VaR gives you the **first-order (Euler) approximation**: shrinking position $i$ by a small fraction $\epsilon$ reduces portfolio VaR by approximately $\epsilon \cdot C_i$. That linearization is exact in the limit $\epsilon \to 0$ but breaks down for large changes — completely removing a position is *not* the same as scaling it to zero linearly, because correlations with the *remaining* book change as soon as the position is gone. (That's exactly why Section 28.3.8 distinguishes Component, Marginal, and Incremental VaR.)

**Picking which position to trim** (using Component VaR as the marginal sensitivity):

- **By notional ("biggest position")**: Position A is the biggest at \$5M notional, but its component is \$680K. The notional-based ranking ignores correlations and is in general the *wrong* sort key.
- **By standalone VaR**: Position A again ranks first (\$850K standalone), and again ignores diversification. A hedge can have a large standalone VaR but a tiny — even negative — component VaR.
- **By Component VaR (correct first-order ranking)**: Cutting position $i$ by a fraction $\epsilon$ reduces VaR by approximately $\epsilon \cdot C_i$. To shave \$50K from a \$320K component, the linearization suggests trimming about 16% of position C ($50/320 \approx 0.16$). That gets you *approximately* to limit, but the actual VaR after the cut should be re-measured (full revaluation) because the trim shifts the joint distribution.

**The pattern**: Component VaR tells you *which* positions are the most efficient knobs to turn (highest VaR-reduction per dollar trimmed); Incremental VaR tells you what happens if you turn the knob all the way to zero. For a ≤10% trim, Component VaR's linear estimate is usually within a percent of the truth; for 50%+ trims you should re-revalue.

---

> **💡 Interview Spotlight — Explain Component VaR and why you can't just use standalone VaR for position limits**
>
> **🎯 60-Second Answer**: **Component VaR** is a position’s contribution to total portfolio VaR, accounting for correlations via an allocation (often Euler) that satisfies additivity: $\sum_i C_i \approx \mathrm{VaR}$. **Why not standalone VaR**: standalone ignores correlation, so it can mis-rank positions. A hedging position can have high standalone VaR but low (even negative) component VaR.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. View $\mathrm{VaR}$ as a function of weights: $\mathrm{VaR}(w_1,\ldots,w_n)$.
> 2. Under homogeneity, Euler gives: $\mathrm{VaR} = \sum_i w_i \frac{\partial \mathrm{VaR}}{\partial w_i}$.
> 3. Define contribution: $C_i = w_i \frac{\partial \mathrm{VaR}}{\partial w_i}$.
> 4. Estimate $\frac{\partial \mathrm{VaR}}{\partial w_i}$ numerically (bump-and-revalue), especially for options.
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Can component VaR be negative?  
>   **A**: Yes—means position is a net hedge. Removing it increases portfolio VaR. Example: long puts in a short vol book
> - **Q**: How do you handle non-linear portfolios (options)?  
>   **A**: Use Monte Carlo or historical simulation to compute full VaR, then numerical derivatives for marginal VaR (bump 1\%, remeasure)
> - **Q**: Why not just allocate VaR proportional to notional?  
>   **A**: Ignores risk and correlation. A 10M equity straddle has 5× the VaR of a 10M bond, and may hedge other positions
>
> **✓ Sanity Checks** (Do This at the Board):
> - **Additivity**: Σ ComponentVaR must equal PortfolioVaR (if not, Euler allocation failed—check homogeneity)
> - **Sign**: Most positions have positive component VaR; hedges have negative; if all positive and no hedges, portfolio is unidirectional
> - **Magnitude**: Component VaR < Standalone VaR for correlated positions (diversification benefit); if Component > Standalone, position is anti-diversifying
>
> **⚠️ Production gotcha**: Component VaR is a *static, one-horizon* attribution. Over multi-day horizons, rebalancing/rehedging and path dependence matter; don’t add daily component VaRs to “get” monthly risk. Prefer path simulation at the horizon for governance decisions.

---

**Marginal VaR**

```python
# Marginal VaR: Sensitivity of Portfolio VaR to Position Size
# ==========================================================
# Definition: Marginal_VaR_i = ∂(Portfolio_VaR) / ∂(Position_i)
#
# Interpretation: If we increase position i by \$1, how much does portfolio VaR change?
#
# This is the derivative (sensitivity), not the contribution
# To get contribution, multiply by position size: Component_VaR_i = Position_i × Marginal_VaR_i
#

import numpy as np

def compute_marginal_var(portfolio, position_index, bump_pct=0.01):
    """
    Compute Marginal VaR for a specific position using numerical differentiation.
    
    Args:
        portfolio: Portfolio object with all positions
        position_index: Index of position to compute marginal VaR for
        bump_pct: Percentage to bump position size (default 1\% = 0.01)
    
    Returns:
        marginal_var: ∂VaR/∂Position_i (sensitivity of VaR to position size)
    
    Implementation:
        Uses finite difference approximation:
        Marginal_VaR ≈ [VaR(P_i × 1.01) - VaR(P_i)] / (0.01 × P_i)
    """
    # Step 1: Compute base portfolio VaR
    VaR_base = compute_portfolio_var(portfolio)
    
    # Step 2: Bump position i by bump_pct (e.g., 1\%)
    portfolio_bumped = portfolio.copy()
    position_original_size = portfolio.positions[position_index].size
    portfolio_bumped.positions[position_index].size *= (1 + bump_pct)
    
    # Step 3: Compute VaR with bumped position
    VaR_bumped = compute_portfolio_var(portfolio_bumped)
    
    # Step 4: Compute marginal VaR (derivative approximation)
    # Marginal = dVaR / dP_i ≈ ΔVaR / ΔP_i
    delta_var = VaR_bumped - VaR_base
    delta_position = bump_pct * position_original_size
    marginal_var_i = delta_var / delta_position
    
    # Interpretation:
    # If marginal_var_i = 0.15, then increasing position i by $1M increases VaR by $150K
    # If marginal_var_i = -0.05, then increasing position i actually reduces VaR (hedge)
    
    return marginal_var_i

# Example usage:
portfolio = load_portfolio()  # 500 positions
position_idx = 0  # AAPL long straddle

marginal_var = compute_marginal_var(portfolio, position_idx)
position_value = portfolio.positions[position_idx].value  # e.g., \$5M

print(f"Position: {portfolio.positions[position_idx].name}")
print(f"Position value: USD {position_value/1e6:.2f}M")
print(f"Marginal VaR: {marginal_var:.3f}")
print(f"Interpretation: USD 1M increase in position → USD {marginal_var*1e6/1e3:.0f}K VaR increase")

# Typical output:
# Position: AAPL long straddle
# Position value: \$5.00M
# Marginal VaR: 0.170
# Interpretation: $1M increase in position → $170K VaR increase
```

**Incremental VaR**

```python
# Incremental VaR: VaR Change from Adding/Removing Position
# ==========================================================
# Definition: Incremental_VaR_i = VaR(with position i) - VaR(without position i)
#
# Key difference from Component VaR:
#   - Component VaR: additive (sum = total VaR)
#   - Incremental VaR: NOT additive (due to correlation effects)
#
# Use case: "What if I completely remove this position?"
#

import numpy as np

def compute_incremental_var(portfolio, position_index):
    """
    Compute Incremental VaR: VaR change from completely removing a position.
    
    Args:
        portfolio: Portfolio object with all positions
        position_index: Index of position to remove
    
    Returns:
        incremental_var: Change in VaR if position is removed (can be positive or negative)
        incremental_pct: Percentage change in VaR
    
    Interpretation:
        - Positive incremental VaR: Position adds to risk (removing it reduces VaR)
        - Negative incremental VaR: Position is a hedge (removing it increases VaR)
    """
    # Step 1: Compute VaR with full portfolio
    VaR_with = compute_portfolio_var(portfolio)
    
    # Step 2: Remove position i
    portfolio_without = portfolio.copy()
    removed_position = portfolio_without.positions.pop(position_index)
    
    # Step 3: Compute VaR without position i
    VaR_without = compute_portfolio_var(portfolio_without)
    
    # Step 4: Incremental VaR = difference
    # Note: We define it as VaR_with - VaR_without
    # Positive = position adds to VaR (removing it helps)
    # Negative = position hedges (removing it hurts)
    incremental_var = VaR_with - VaR_without
    incremental_pct = 100 * incremental_var / VaR_with
    
    return {
        'incremental_var': incremental_var,
        'incremental_pct': incremental_pct,
        'VaR_with': VaR_with,
        'VaR_without': VaR_without,
        'position_name': removed_position.name,
        'position_value': removed_position.value
    }

# Example usage:
portfolio = load_portfolio()  # 500 positions, VaR = \$5.0M

# Test: What if we remove position 0 (AAPL straddle)?
result = compute_incremental_var(portfolio, position_index=0)

print(f"Portfolio VaR (with position): USD {result['VaR_with']/1e6:.2f}M")
print(f"Portfolio VaR (without position): USD {result['VaR_without']/1e6:.2f}M")
print(f"\nIncremental VaR (removing {result['position_name']}):")
print(f"  Absolute: USD {result['incremental_var']/1e6:.2f}M")
print(f"  Percentage: {result['incremental_pct']:.1f}\%")
print(f"\nAction: {'Remove position (reduces VaR)' if result['incremental_var'] > 0 else 'Keep position (acts as hedge)'}")

# Typical output:
# Portfolio VaR (with position): \$5.00M
# Portfolio VaR (without position): \$4.30M
#
# Incremental VaR (removing AAPL long straddle):
#   Absolute: \$0.70M
#   Percentage: 14.0\%
#
# Action: Remove position (reduces VaR)

# KEY INSIGHT: Incremental VaR is NOT additive
# If you compute incremental VaR for all 500 positions and sum them,
# the sum will NOT equal portfolio VaR (unlike Component VaR).
# This is because removing positions changes correlations in remaining portfolio.
```

**Relationship Between Concepts**

```python
# Component VaR vs Marginal VaR vs Incremental VaR
# ================================================
# These three concepts answer different questions:

# 1. Component VaR: "How much of total VaR does this position contribute?"
#    - Additive: Σ Component_VaR_i = Portfolio_VaR
#    - Use for: Risk attribution, understanding risk drivers
#    - Formula: Component_VaR_i = Position_i × Marginal_VaR_i

# 2. Marginal VaR: "If I increase position by \$1, how much does VaR change?"
#    - Sensitivity: ∂VaR/∂Position_i
#    - Use for: Position sizing, marginal risk analysis
#    - Not additive

# 3. Incremental VaR: "If I completely remove this position, how much does VaR change?"
#    - Discrete change: VaR(with) - VaR(without)
#    - Use for: Position exit decisions, limit breach remediation
#    - Not additive (correlation effects)

# Example relationships:
portfolio = load_portfolio()  # VaR = \$5.0M, 500 positions

# For position 0 (AAPL straddle, value = \$5M):
component_var_0 = 0.85e6      # \$850K (17\% of total VaR)
marginal_var_0 = 0.17         # 0.17 (per \$1 of position)
incremental_var_0 = 0.70e6    # $700K (removing reduces VaR by $700K)

# Relationship: Component VaR ≈ Position Value × Marginal VaR
assert abs(component_var_0 - (5e6 * marginal_var_0)) / component_var_0 < 0.01

# But: Incremental VaR ≠ Component VaR (due to non-linear correlation effects)
# For small positions: Incremental ≈ Component
# For large positions: Incremental < Component (removing position changes correlations)

print(f"Position 0 (AAPL straddle, \$5M):")
print(f"  Component VaR:    USD {component_var_0/1e6:.2f}M (17\% of total)")
print(f"  Marginal VaR:     {marginal_var_0:.3f} (per \$1)")
print(f"  Incremental VaR:  USD {incremental_var_0/1e6:.2f}M (removing reduces VaR)")
print(f"\nRelationship:")
print(f"  Component ≈ Position × Marginal: USD {5e6 * marginal_var_0/1e6:.2f}M ≈ USD {component_var_0/1e6:.2f}M ✓")
print(f"  Incremental < Component: USD {incremental_var_0/1e6:.2f}M < USD {component_var_0/1e6:.2f}M (correlation effect)")
```

**Production Example**

Portfolio: 500 positions, VaR = \$5.0M

Top 10 Component VaR:
- Position 1 (AAPL straddle): \$850K (17\%)
- Position 2 (SPX put spread): \$620K (12\%)
- Top 10 total: \$3.2M (64\%)

Action: Cut Position 1 → VaR drops to \$4.3M (saves \$700K)

---

### 28.3.9: Risk Budgeting & Capital Allocation

⭐ **CRITICAL**: How to allocate \$50M VaR budget across 5 desks?

**The Problem**

You're the head of trading at a multi-strategy fund. Your board has approved a \$50M VaR budget. Five desks want to trade:

- **Equity Desk**: "Give us \$20M, we're your biggest revenue driver!"
- **Index Desk**: "Give us \$15M, we have the highest Sharpe!"
- **Vol Arb Desk**: "Give us \$10M, we're uncorrelated to everyone!"
- **Credit Desk**: "Give us \$8M, we've been here longest!"
- **FX Desk**: "Give us \$5M, we need it to hedge!"

Total requested: \$58M. Budget: 50M. You need to cut 8M. Who gets cut and by how much?

This is risk budgeting—arguably the hardest problem in portfolio management because it's both mathematical (optimize Sharpe) and political (everyone thinks they deserve more).

**Why This Is Hard**

**Naive Approach #1**: Give everyone 86\% of what they asked (50/58 = 0.862)
- Problem: Treats all desks equally. But Equity desk has Sharpe 1.2, Credit desk has Sharpe 0.9. You're giving scarce capital to low-return desks.

**Naive Approach #2**: Give it all to highest Sharpe desk (Index, Sharpe 1.5)
- Problem: Concentration risk. If Index desk blows up, entire firm is toast. No diversification.

**Naive Approach #3**: Use historical allocations ("We've always done it this way")
- Problem: Past allocations might have been suboptimal. Market conditions change. Vol arb can struggle in low-vol regimes and become attractive when vol is elevated.

**The Right Framework**: Optimize risk-adjusted returns while respecting diversification

**Framework Components**

- **Total budget**: \$50M VaR limit (hard constraint)
- **Desk allocations**: Σ VaR_desk ≤ budget
- **Diversification benefit**: Portfolio VaR < Σ standalone VaR (typically 20-30\% benefit)
- **Objective**: Maximize firm Sharpe ratio
- **Constraints**: 
  - Minimum allocations (can't give \$0, people need to trade)
  - Maximum concentrations (no desk >40\% of firm risk)
  - Desk capacity (can't give \$100M to a 2-person desk)

**Four Allocation Methods (From Naive to Sophisticated)**

**1. Pro-Rata** (Naive but transparent)

Allocate based on historical usage:

```python
# Request-share weights for the upcoming budget cycle
# (each desk's requested VaR as a fraction of the $58M total request)
request_share = {
    'Equity':  0.34,  # \$20M of the \$58M total request
    'Index':   0.26,  # \$15M of \$58M
    'Vol_Arb': 0.17,  # \$10M of \$58M
    'Credit':  0.14,  # \$8M  of \$58M
    'FX':      0.09,  # \$5M  of \$58M
}

# Pro-rata cuts every request to fit the $50M budget:
allocation_equity = 0.34 * 50e6  # ≈ $17.2M (= 86.2% of the \$20M request)
```

**Pros**: 
- Simple, transparent
- Low political friction ("Everyone gets same haircut")

**Cons**: 
- Ignores performance (high Sharpe desks subsidize low Sharpe)
- Ignores changing markets (what worked last year might not work now)

**2. Marginal Risk Contribution** (Use Component VaR)

Allocate based on each desk's contribution to firm risk:

```python
# Compute Component VaR for each desk
Component_VaR_equity = \$12M  # Equity contributes $12M to firm $38M VaR
Component_VaR_index = \$10M
Component_VaR_vol_arb = \$8M
Component_VaR_credit = \$5M
Component_VaR_FX = \$3M
# Sum = \$38M (firm VaR after diversification)

# Allocate proportionally
allocation_equity = ($12M / $38M) × $50M = $15.8M
```

**Pros**: 
- Accounts for correlations
- Fair attribution of diversification benefit

**Cons**: 
- Still ignores returns (a high-risk, low-return desk gets big allocation)

**3. RAROC** (Risk-Adjusted Return on Capital)

Allocate to maximize firm-wide risk-adjusted returns:

```python
# Each desk's historical performance
Sharpe_equity = 1.2
Sharpe_index = 1.5
Sharpe_vol_arb = 1.8
Sharpe_credit = 0.9
Sharpe_FX = 1.1

# Weight by Sharpe × historical capacity
score_i = Sharpe_i × historical_usage_i

# Example:
score_equity = 1.2 × 0.30 = 0.36
score_index = 1.5 × 0.24 = 0.36
score_vol_arb = 1.8 × 0.20 = 0.36
score_credit = 0.9 × 0.16 = 0.14
score_FX = 1.1 × 0.10 = 0.11

# Normalize to get allocations
allocation_i ∝ score_i
```

**Pros**: 
- Rewards performance
- Balances returns vs risk

**Cons**: 
- Historical Sharpe might not predict future
- Doesn't optimize diversification explicitly

**4. Optimization** (Sophisticated, used by top firms)

Maximizing $\sum_i \mathrm{Sharpe}_i \cdot \mathrm{VaR}_i$ as written is *linear*, so the optimum would simply concentrate everything in the highest-Sharpe desk (subject to caps). What makes the problem non-trivial is the **diversification constraint** — total firm VaR is the *portfolio* VaR with off-diagonal correlations, which is concave in the per-desk allocations. Either the constraint or a non-linear objective makes this a real optimization:

```python
# Decision variable: V = (V_equity, V_index, V_vol_arb, V_credit, V_fx) ≥ 0

# A common non-trivial formulation: maximize expected return per unit of FIRM VaR
# (the firm-level Sharpe), where firm VaR accounts for cross-desk diversification.
maximize:    sum(Sharpe_i * V_i)        # numerator: linear "expected risk-adjusted return"
subject to:  firm_VaR(V; rho) ≤ 50      # nonlinear: firm_VaR = sqrt(V' Σ V) with Σ from rho
             5  ≤ V_i ≤ cap_i           # per-desk floors / caps (capacity, governance)
             V_i ≤ 0.40 * sum(V_j)      # concentration cap (no desk > 40% of firm risk)
```

Equivalently, you can move the firm-VaR ≤ 50 to an objective by maximizing the firm-level Sharpe ratio, which is non-linear in $V$ even with linear desk Sharpes. The point: without the diversification constraint (or a non-linear objective), there's nothing for the optimizer to trade off. Real systems formulate this as a quadratic program (or solve it iteratively with a non-linear constraint) and report Lagrange multipliers for each constraint as additional governance signals.

**Pros**: 
- Optimal allocation
- Accounts for everything: returns, correlations, constraints

**Cons**: 
- Complex (black box to traders)
- Sensitive to input parameters (garbage in, garbage out)
- Political friction ("Why did Vol Arb get more than us?")

**Production Example: Complete Walkthrough**

**Current State**:
- Firm budget: \$50M VaR limit
- 5 desks have requested a total of \$58M standalone (need to cut \$8M from requests to hit budget)
- Firm VaR after diversification (across the requested \$58M): \$38M (≈35% diversification benefit, since (58 − 38)/58 ≈ 0.35)

**Desk Performance (last 12 months) — ratios are fractions of the \$58M total request**:

| Desk      | Requested VaR | Sharpe | Annual Return | Correlation w/ Others |
|-----------|---------------|--------|---------------|-----------------------|
| Equity    | \$20M (34%)   | 1.2    | +\$18M        | 0.7 (high)            |
| Index     | \$15M (26%)   | 1.5    | +\$18M        | 0.6 (moderate)        |
| Vol Arb   | \$10M (17%)   | 1.8    | +\$18M        | 0.2 (low)             |
| Credit    | \$8M (14%)    | 0.9    | +\$7.2M       | 0.5 (moderate)        |
| FX        | \$5M (9%)     | 1.1    | +\$5.5M       | 0.3 (low)             |
| **Total** | **\$58M**     | **1.33**| **\$66.7M** | —                     |

**Method 1: Pro-Rata** (simple uniform haircut to fit the \$50M budget):
```
Everyone gets (50/58) ≈ 86.2% of their request
```

| Desk      | Requested | New     | Change  | Comment                      |
|-----------|-----------|---------|---------|------------------------------|
| Equity    | \$20M     | \$17.2M | −14%    | Fair but ignores performance |
| Index     | \$15M     | \$12.9M | −14%    | Same                         |
| Vol Arb   | \$10M     | \$8.6M  | −14%    | Same                         |
| Credit    | \$8M      | \$6.9M  | −14%    | Same                         |
| FX        | \$5M      | \$4.3M  | −14%    | Same                         |
| **Total** | **\$58M** | **\$50M** |       | Exactly at budget            |

**Problem**: Everyone gets the same haircut regardless of Sharpe. Credit (Sharpe 0.9) gets the same treatment as Vol Arb (Sharpe 1.8). Suboptimal.

**Method 2: RAROC** (performance-weighted) — score each desk by `Sharpe × request-share`, then normalize:
```
score_i = Sharpe_i × (request_i / 58M)
Allocation ∝ score_i, normalized to sum to $50M
```

**Scores**:
- Equity: 1.2 × 0.34 = 0.413
- Index: 1.5 × 0.26 = 0.388
- Vol Arb: 1.8 × 0.17 = 0.310
- Credit: 0.9 × 0.14 = 0.124
- FX: 1.1 × 0.09 = 0.095
- **Sum**: 1.330

**New Allocations** (normalize to \$50M):

| Desk      | Score | Allocation | vs Request | Comment                        |
|-----------|-------|------------|------------|--------------------------------|
| Equity    | 0.413 | \$15.5M    | −23%       | Cut despite OK Sharpe — large request |
| Index     | 0.388 | \$14.6M    | −3%        | Near request (high Sharpe, modest size) |
| Vol Arb   | 0.310 | \$11.7M    | +17%       | Above request (best Sharpe)    |
| Credit    | 0.124 | \$4.7M     | −42%       | Big cut (poor Sharpe)          |
| FX        | 0.095 | \$3.6M     | −29%       | Moderate cut (low Sharpe and modest size) |
| **Total** | 1.330 | **\$50M**  |            | Exactly at budget              |

**Projected firm Sharpe (illustrative)**: ~1.33 → ~1.40, a few-percent improvement. (The exact number depends on what you mean by "firm Sharpe" — VaR-weighted average of desk Sharpes ignores diversification; portfolio-level Sharpe under the correlation matrix is non-linear in the allocation. We treat the projection as illustrative; see Method 3.)

**Method 3: Optimization** (Sophisticated, accounts for diversification)

This solves the full constrained optimization with correlation matrix:

| Desk      | Optimal | vs Request | Rationale                                          |
|-----------|---------|------------|---------------------------------------------------|
| Equity    | \$14M   | −30%       | Good Sharpe but highly correlated w/ Index — overweighting both is anti-diversifying |
| Index     | \$13M   | −13%       | High Sharpe, keep near desk capacity               |
| Vol Arb   | \$12M   | +20%       | Highest Sharpe AND low correlation — best diversifier  |
| Credit    | \$6M    | −25%       | Low Sharpe, cut significantly                      |
| FX        | \$5M    | 0%         | Modest size, low correlation — keep as diversifier |
| **Total** | **\$50M** |          | Firm VaR ≈ \$36M (≈28% diversification)            |

**Projected firm Sharpe (illustrative)**: improved further than Method 2 — the exact uplift depends on the diversification structure, but a few additional percent over RAROC is typical when correlations are non-trivial.

**Key Differences Between Methods**:

1. **Pro-Rata** treats every desk equally regardless of efficiency — leaves capital with low-Sharpe desks.
2. **RAROC** rewards Sharpe but ignores how desks diversify each other.
3. **Optimization** balances Sharpe and diversification simultaneously — typically the largest improvement, especially when desk correlations are low.

**Why Optimization Wins**:
- Vol Arb gets ~\$12M, slightly *above* RAROC's \$11.7M, thanks to the 0.2 correlation. (If a hard capacity cap were binding, the optimizer would be unable to push higher; otherwise the diversification reward dominates.)
- FX keeps \$5M despite low Sharpe because it diversifies (correlation 0.3).
- Equity gets cut more than RAROC suggests because it's 0.7 correlated with Index — the optimizer "sees" that adding to either Equity or Index pushes firm VaR up disproportionately.
- The marginal trade in the optimizer's view (illustrative): shifting \$1M from Equity to Vol Arb gives up some expected return (Sharpe 1.2 → 1.8 per unit of standalone risk), but firm VaR drops more than 1:1 because Vol Arb's correlation with the rest of the book is much lower.

**The Political Reality**:

Credit desk manager storms into your office: "We got cut 25\%! This is unfair!"

**Your response**: 
1. Show them their Sharpe (0.9 vs firm average 1.33)
2. Explain they can earn back allocation by improving performance
3. Offer: "Hit Sharpe 1.2 next quarter, and we'll give you \$8M back"

Vol Arb desk manager: "We delivered 1.8 Sharpe and only got \$12M?"

**Your response**: 
1. "You're capacity-constrained—your strategy can't absorb more than \$12M without deteriorating Sharpe"
2. "We want to allocate more, but you need to expand team or find more capacity"

**Quarterly Rebalancing**: Repeat this exercise every quarter, updating Sharpe estimates and correlations.

**Rebalancing When Breached**

```python
# Optimize: minimize deviation from current, subject to VaR ≤ limit
minimize: (new_positions - current_positions)^T Q (new_positions - current_positions)
subject to: Portfolio_VaR(new) ≤ limit
```

---

### 28.3.10: Component ES and Shapley Allocation

⭐ **NEW**: Component VaR is intuitive, but if your governance uses **Expected Shortfall (ES)** you also need ES attribution. Here are practical ways to allocate ES to positions fairly.

**The Problem**

Section 28.3.8 taught Component VaR: you can decompose VaR additively across positions. In ES-based frameworks (including FRTB-style market-risk regimes), risk/capital may be expressed in terms of Expected Shortfall (ES) rather than VaR. ES has different properties:
- ES captures full tail (average loss beyond VaR)
- ES is coherent (sub-additive)
- ES attribution needs careful handling

**Component ES (CES) via Euler Allocation**

Just like Component VaR, Component ES uses Euler allocation:

```python
CES_i = w_i × (∂ES/∂w_i)  # Euler allocation
ES = Σ CES_i  # Additive property
```

Where w_i is position i's weight in portfolio.

**Estimation from Monte Carlo**

**Method 1: Conditional Tail Averaging**
```python
def compute_component_es(portfolio, vol_surface, n_sims=10000, alpha=0.975): 
    # 1. Generate P&L distribution
    result = monte_carlo_var(portfolio, vol_surface, n_sims)
    PL_distribution = result['pnl_distribution']
    
    # 2. Identify tail (losses >= VaR_alpha)
    VaR_alpha = -np.percentile(PL_distribution, (1-alpha)*100)
    tail_mask = PL_distribution <= -VaR_alpha
    
    # 3. For each position, compute average P&L contribution in tail
    CES = []
    for i, position in enumerate(portfolio):
        PL_i_distribution = monte_carlo_individual_contribution(
            position, portfolio, vol_surface, n_sims
        )
        # Average contribution in tail
        CES_i = -np.mean(PL_i_distribution[tail_mask])
        CES.append(CES_i)
    
    # 4. Verify: sum should equal ES
    ES_total = -np.mean(PL_distribution[tail_mask])
    assert abs(sum(CES) - ES_total) < 0.01 * ES_total  # 1\% tolerance
    return CES
```

**Method 2: Numerical Derivatives**
```python
def compute_component_es_numerical(portfolio, vol_surface, bump_size=0.01, n_sims=10000, alpha=0.975):
    """
    Compute Component ES via numerical derivatives
    """
    base = monte_carlo_var(portfolio, vol_surface, n_sims)
    ES_base = compute_es(base['pnl_distribution'], alpha=alpha)['ES']
    CES = []
    
    for i, position in enumerate(portfolio):
        # Bump position size
        portfolio_bumped = portfolio.copy()
        portfolio_bumped[i].size *= (1 + bump_size)
        
        bumped = monte_carlo_var(portfolio_bumped, vol_surface, n_sims)
        ES_bumped = compute_es(bumped['pnl_distribution'], alpha=alpha)['ES']
        
        # Marginal ES
        marginal_ES_i = (ES_bumped - ES_base) / (bump_size * position.size)
        
        # Component ES
        CES_i = position.size * marginal_ES_i
        CES.append(CES_i)
    
    return CES
```

**Shapley Allocation for ES**

**The Fairness Problem**

Component ES (Euler allocation) works well when contributions are roughly linear. But with non-linear payoffs (barriers, path-dependent), the order matters:
- Add position A first, then B → A gets credit for diversification
- Add position B first, then A → B gets credit

Shapley allocation is order-independent and fair.

**Definition**

Shapley value φ_i is the average marginal contribution across all possible orderings:

```python
φ_i = (1/N!) × Σ_{all permutations π} [ES_OF(π_include_i) - ES_OF(π_without_i)]
```

Where N is number of positions, π is a permutation (ordering) of positions.

**Intuition**: If you add position i to every possible subset of other positions and average the marginal ES contribution, you get Shapley value.

**Computation** (Exact)
```python
def shapley_es_exact(portfolio, vol_surface):
    """
    Exact Shapley (only feasible for small N, e.g., N<10)
    """
    N = len(portfolio)
    shapley_values = np.zeros(N)
    
    # Iterate over all subsets
    from itertools import combinations, permutations
    
    for i in range(N):
        total_contribution = 0
        
        # All possible subsets excluding position i
        other_positions = [j for j in range(N) if j != i]
        
        for subset_size in range(len(other_positions) + 1):
            for subset in combinations(other_positions, subset_size):
                # Compute ES with and without position i
                subset_portfolio = [portfolio[j] for j in subset]
                ES_without = compute_es(subset_portfolio, vol_surface)
                
                subset_with_i = subset_portfolio + [portfolio[i]]
                ES_with = compute_es(subset_with_i, vol_surface)
                
                # Marginal contribution
                marginal = ES_with - ES_without
                
                # Weight by probability of this subset size
                # (factorial terms for Shapley formula)
                weight = factorial(len(subset)) * factorial(N - len(subset) - 1) / factorial(N)
                total_contribution += weight * marginal
        
        shapley_values[i] = total_contribution
    
    return shapley_values
```

**Computation** (Sampled Approximation)
```python
def shapley_es_sampled(portfolio, vol_surface, n_permutations=200):
    """
    Approximate Shapley by sampling permutations (feasible for large N)
    """
    N = len(portfolio)
    shapley_values = np.zeros(N)
    
    for _ in range(n_permutations):
        # Random permutation of positions
        perm = np.random.permutation(N)
        
        # Build portfolio incrementally
        cumulative_ES = [0]  # ES of empty portfolio
        
        for j in range(N):
            # Add position perm[j]
            current_subset = [portfolio[perm[k]] for k in range(j+1)]
            ES_j = compute_es(current_subset, vol_surface)
            cumulative_ES.append(ES_j)
        
        # Compute marginal contributions
        for j in range(N):
            position_idx = perm[j]
            marginal = cumulative_ES[j+1] - cumulative_ES[j]
            shapley_values[position_idx] += marginal
    
    shapley_values /= n_permutations
    return shapley_values
```

**When to Use Each Method**

**Component ES (CES)**:
- ✅ Fast (single Monte Carlo run)
- ✅ Additive (sum equals ES)
- ✅ Aligned with risk budgeting
- ❌ May be unfair for non-linear payoffs

**Shapley Allocation**:
- ✅ Fair (order-independent)
- ✅ Captures non-linear interactions
- ❌ Expensive (requires many ES computations)
- ❌ Not exactly additive (sampling error)

**Recommendation**: Use CES for daily attribution and limits. Use Shapley quarterly for fairness checks, especially for portfolios with barriers or path-dependent structures.

**Production Example**

**Portfolio**: 500 positions, ES(97.5\%) = \$12.1M

**Component ES (CES)**:
- Top 10 positions: \$7.0M (58\% of ES)
- Position 1 (AAPL barrier): CES = \$1.8M
- Position 2 (SPX hedge): CES = \$1.2M
- Position 3 (TSLA path-dependent): CES = \$0.9M

**Shapley Allocation** (200 sampled permutations):
- Position 1 (AAPL barrier): Shapley = \$1.5M (↓\$0.3M vs CES)
- Position 2 (SPX hedge): Shapley = \$1.4M (↑\$0.2M vs CES)
- Position 3 (TSLA path-dependent): Shapley = \$0.95M (≈CES)

**Analysis**: Shapley reallocates \$0.1M from barrier trades to hedges. This captures that barrier payoffs have non-linear interactions with hedges (hedges reduce barrier tail risk more than CES attributes).

**Key Takeaways**

- Component ES: Fast, additive, good for daily limits
- Shapley: Fair for non-linear payoffs, use quarterly
- ES-based governance/capital allocation often requires ES attribution (policy-dependent)
- Implementation: CES from conditional tail averaging; Shapley via sampled permutations

**Cross-References**: Component VaR (Section 28.3.8) uses same Euler allocation logic. ES definition (Section 28.1.9) provides background on Expected Shortfall.

---

## Section 28.4: VaR Backtesting & Remediation

Backtesting validates your VaR model by comparing predictions to realized outcomes.

### 28.4.1: Backtesting Methodology

**Daily Comparison**

Calculate VaR each day, compare to next day's realized P&L.

**Breach Detection**

Realized loss > VaR → breach/exception

**Expected Breaches**

For 95\% VaR over 250 days: expect 12.5 breaches (5\%).

**Multi-horizon backtests (e.g., 10-day VaR/ES)**  
If you report h‑day VaR/ES, backtesting needs to compare against an h‑day realized loss. Two practical points matter:
- **Use non-overlapping windows** for formal tests. If you backtest “10-day VaR” every day using overlapping 10-day P&L, the violation indicators are mechanically dependent and standard inference becomes unreliable.
- **Expect low sample sizes**. With h=10, you get only ~25 non-overlapping observations per year, so confidence intervals are wide; treat results as a monitoring signal, not a single pass/fail number.

---

### 28.4.2: Statistical Tests

**Kupiec Test (Unconditional Coverage)**

Tests if breach rate matches expected (5\% for 95\% VaR).

```python
# Test statistic
LR_uc = -2 * log[(1-p)^(T-x) p^x] + 2 * log[(1-π)^(T-x) π^x]
# where T = total days, x = breaches, p = 0.05, π = x/T

# Distribution: Chi-square(1)
# Reject if p-value < 0.05
```

**Christoffersen Test (Conditional Coverage)**

Tests both coverage AND independence (no clustering).

```python
LR_cc = LR_uc + LR_ind
# Distribution: Chi-square(2)
```

**Practical independence check (operational)**  
Beyond formal conditional-coverage tests, a simple “runs” perspective is often useful in practice: even if the total number of breaches looks fine, long runs/clusters of breaches are a red flag for regime mismatch, stale volatility inputs, or missing risk factors.

---

### 28.4.3: Breach Analysis

A breach count alone is a thin diagnostic. Useful breach reports cover four orthogonal axes:

- **Frequency**: observed breaches vs expected $(1-c) \cdot T$. The Kupiec test from §28.4.2 formalizes this.
- **Magnitude**: average excess loss on breach days, $\frac{1}{x} \sum_{t \in B} (L_t - \mathrm{VaR}_t)$ (with $L_t$ the realized loss on day $t$). Frequency can be "fine" while severity is alarming — that combination is the classic signature of an under-modeled tail.
- **Clustering**: are breaches scattered randomly across the year, or piled into a few weeks? Christoffersen tests and a simple "max consecutive breaches" statistic both pick this up. Clustering usually flags a regime the model didn't anticipate (vol regime change, correlation jump, liquidity event).
- **Regime conditioning**: breaches in calm regimes are very different stories from breaches in crisis regimes. Bucket breaches by realized regime (low/normal/elevated/crisis) and check whether the breach rate is consistent with the model's predictions *within each regime*. Persistent under-coverage in one regime is much more diagnostic than a single overall number.

---

### 28.4.4: Model Validation

Backtesting answers "is this model reasonable for *yesterday's* portfolio under *recent* market conditions." Model validation is the broader discipline: does the model still apply when conditions change?

Three pillars:

- **Multi-model challenge**: maintain at least two VaR methodologies (e.g., historical + parametric, or historical + Monte Carlo) and reconcile material divergences. Disagreement is information — it usually points at a place where one model's assumptions break.
- **Sensitivity / stability testing**: how does VaR move when inputs change by a small amount? Smooth derivatives are good; cliffs flag implementation bugs or over-fitting. Standard sensitivities to check: lookback window length, decay parameter, kurtosis assumption, correlation matrix bumps.
- **Stress validation**: rerun the scenario library quarterly and check that scenario P&Ls are still in the right order (e.g., crisis > stress > base) and that the worst scenario hasn't drifted to be merely "twice the second-worst" (suggests the scenario set is no longer probing the actual tails of *today's* book).

The output of model validation is a *governance* record: which assumptions are explicitly defended, which are flagged as model risk, and which require conservative overlays in capital/limits.

---

### 28.4.5: Performance Metrics

- **Breach ratio**: $\text{breaches observed} / \text{breaches expected}$. For 95% VaR over 250 days, expected = 12.5; ratios materially $\ne 1$ should trigger investigation rather than a model change on its own.
- **Average breach magnitude**: $\tfrac{1}{x}\sum_{t \in B} (L_t - \mathrm{VaR}_t)$, where $B$ is the set of breach days and $L_t$ is the realized loss on day $t$. Should hover near zero for a well-calibrated model — large positive averages signal under-modeled tails.
- **Quantile efficiency**: ratio of observed VaR to a benchmark such as $z_\alpha \cdot \hat\sigma_{\mathrm{PnL}}$ (where $\hat\sigma_{\mathrm{PnL}}$ is the realized daily P&L standard deviation over the same window). Equal to 1 when VaR matches a Gaussian model; persistently $\gt 1$ indicates the model is conservative versus realized distribution; $\lt 1$ indicates it's too tight.
- **Tail efficiency**: ratio of model ES to empirical conditional tail mean on breach days. Same logic, calibrated for the tail.

---

### 28.4.6: Remediation Process

**Investigation**: Root cause analysis

**Recalibration**: Adjust parameters if needed

**Fallback**: Conservative VaR if model uncertain

---

### 28.4.7: Regulatory Requirements

**Traffic-light style escalation (illustrative)**

Many governance frameworks bucket models based on backtest outcomes (e.g., green/yellow/red). Some use breach counts, some use statistical tests, and many combine both with qualitative review. The exact thresholds and consequences are policy- and regulator-dependent; what matters is that it triggers investigation and conservative overlays when needed.

---

> **💡 Interview Spotlight — How does VaR backtesting work and what happens if you fail?**
>
> **🎯 60-Second Answer**: **VaR backtesting** compares your daily VaR forecast to realized P&L. A breach happens when the loss exceeds VaR. Over a long sample, the breach rate should be close to the tail probability (e.g., ~1\% for 99\% VaR; ~5\% for 95\% VaR). Common diagnostics include Kupiec (coverage) and Christoffersen (independence). When a model fails, the response is governance-driven: investigate data + assumptions, recalibrate, add conservative overlays, or fall back to a more robust method.
>
> **📝 Whiteboard Derivation** (3 steps):
> 1. **Data collection**: for each day $t$, record $(\mathrm{VaR}_t, PL_t)$ over $N$ days.
> 2. **Breach identification**: breach if $PL_t \lt -\mathrm{VaR}_t$. Count breaches $x = \sum_t \mathbf{1}\\{PL_t \lt -\mathrm{VaR}_t\\}$.
> 3. **Diagnostics**: test **coverage** (Kupiec) and **independence/clustering** (Christoffersen / Markov-style tests).
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Why can a model pass coverage but still be “bad”?  
>   **A**: Breach severity matters. Large conditional losses signal tail misspecification even if breach frequency is “right.”
> - **Q**: What if breaches are clustered?  
>   **A**: Clustering often points to regime shifts, stale vol inputs, missing risk factors, or liquidity effects.
> - **Q**: Can you “game” backtesting by setting VaR very high?  
>   **A**: You can reduce breaches, but governance usually tracks conservatism/limit usage and penalizes systematic overstatement.
>
> **✓ Sanity Checks**:
> - Breach rate should be near (1-c) over long samples, not consistently double/half.
> - Breaches shouldn’t be explainable by obvious bugs (unit errors, stale data, missing prices).
> - Track breach severity (e.g., average exceedance) and compare VaR vs ES as a tail-shape diagnostic.
>
> **⚠️ Production gotcha**: Passing a frequency test does not guarantee good tail modeling. Monitor both frequency and severity, and keep a scenario library for known failure modes (vol spikes, correlation jumps, liquidity freezes).

---

### 28.4.8: Continuous Improvement

Regular reviews, performance tracking, feedback loop.

---

### 28.4.9: Production Example

**1-Year Backtest (95% VaR)**

- Period: 250 days
- Breaches: 8 (vs expected 12.5)
- Kupiec test (unconditional coverage): LR ≈ 1.94, $p \approx 0.16$ — fail to reject H₀ that the breach rate matches 5% (in plain English, 8 out of 250 isn't statistically far from the expected 12.5). This counts as a pass.
- Christoffersen test (independence/clustering): $p \approx 0.18$ → no evidence of breach clustering.
- Average breach magnitude: realized loss is on average 1.8× the VaR forecast on breach days — large; tail size may be under-modeled even though *frequency* looks fine.
- Quantile efficiency vs realized P&L std: 1.06 — model VaR is ~6% above the Gaussian benchmark, mildly conservative.

**Interpretation**: passes both formal coverage tests but the **severity diagnostic** (1.8× magnitude on breach days) is the early-warning signal. Frequency-based traffic-light schemes (e.g., the Basel zones for 99% VaR) wouldn't flag this. Conservative practice: keep the model in production but escalate the magnitude finding for review and consider a fat-tailed shock add-on or a switch to ES-based limits.

---

### 28.4.10: VaR Change Attribution

⭐ **CRITICAL**: "Why did VaR jump from 3.4M to 5.2M overnight?"

**The Problem**

Overnight VaR jumps signal data errors, model failures, or hidden risks.

**Three Sources**

1. **Market moves**: Spot/vol/correlation changes
2. **Position changes**: New trades, expirations
3. **Methodology changes**: Model parameter updates

**Decomposition**

```python
ΔVaR = VaR(today) - VaR(yesterday)
     = ΔVaR_market + ΔVaR_positions + ΔVaR_methodology + ΔVaR_unexplained
```

**Market Moves**

```python
# Hold positions constant, reprice with today's market
ΔVaR_market = VaR(positions_yesterday, market_today) - VaR(yesterday)
```

**Position Changes**

```python
ΔVaR_positions = VaR(today) - VaR(positions_yesterday, market_today)
```

**Methodology**

Track explicit parameter/model changes.

**Unexplained**

Residual. If > 10\%, investigate.

**Production Example**

Monday: \$3.4M → Tuesday: \$5.2M (+\$1.8M, +53%)

Attribution (illustrative):
- Market: +\$1.2M (67%) [Vol +\$0.8M, Spot +\$0.3M, Corr +\$0.1M]
- Positions: +\$0.5M (28%) [New AAPL +\$0.6M, Expirations -\$0.1M]
- Methodology: \$0 (0%)
- Cross / unexplained: +\$0.1M (≈6%)

The "cross / unexplained" piece is a *real* effect, not an error: VaR isn't linear in positions or market state, so applying market changes to old positions and position changes to old markets and adding the two will undershoot the true ΔVaR. The residual is the interaction term. A persistent residual >10–15% is a signal that something else moved (methodology change, missing risk factor, data error).

**Alerts**: ΔVaR > 30\% → red alert *(illustrative threshold)*

**Practical Implementation: Daily Morning Call**

Every morning (pre-open), the risk team presents VaR changes to trading desks. Here's an **illustrative** conversation (numbers made up):

**Risk Manager**: "Good morning. Yesterday's VaR was \$3.4M. Today's is 5.2M, up 1.8M or 53\%. Here's the breakdown..."

**Traders** (groaning): "What happened?"

**Risk Manager**: "Let me walk you through the attribution..."

**Step-by-Step Decomposition**:

```python
# Yesterday (Monday close)
VaR_monday = 3.4e6
positions_monday = portfolio.snapshot('YYYY-MM-DD 16:00')
market_monday = market.snapshot('YYYY-MM-DD 16:00')

# Today (Tuesday morning)
VaR_tuesday = 5.2e6
positions_tuesday = portfolio.snapshot('YYYY-MM-DD 08:00')
market_tuesday = market.snapshot('YYYY-MM-DD 08:00')

# Total change
delta_var = VaR_tuesday - VaR_monday
pct_change = delta_var / VaR_monday  # 0.53 (= +53\%) (illustrative)

# Now break it down...

# Component 1: Market Moves (hold positions constant)
# Reprice Monday's portfolio at Tuesday's market
VaR_monday_positions_tuesday_market = compute_var(
    positions=positions_monday,
    market=market_tuesday
)
VaR_monday_positions_tuesday_market  # ≈ 4.6e6 (illustrative)

market_contribution = VaR_monday_positions_tuesday_market - VaR_monday
market_share = market_contribution / delta_var  # ≈ 0.67 (illustrative)

# Component 2: Position Changes (hold market constant)
# Reprice Tuesday's portfolio at Monday's market
VaR_tuesday_positions_monday_market = compute_var(
    positions=positions_tuesday,
    market=market_monday
)
VaR_tuesday_positions_monday_market  # ≈ 3.9e6 (illustrative)

position_contribution = VaR_tuesday_positions_monday_market - VaR_monday
position_share = position_contribution / delta_var  # ≈ 0.28 (illustrative)

# Component 3: Cross-term / Unexplained
# This is the interaction between market and position changes
# VaR is non-linear, so market×position effects don't sum perfectly
unexplained = delta_var - market_contribution - position_contribution
unexplained_share = unexplained / delta_var  # ≈ 0.06 (illustrative)
```

**Risk Manager** continues: "So 67\% came from market moves, 28\% from your trading, and 6\% unexplained. Let's dive deeper..."

**Market Breakdown** (\$1.2M, 67\%):
```
Spot moves:    +\$0.3M (SPX down 1.2\% → negative delta hurt you)
Vol moves:     +\$0.8M (implied vol up several points → positive vega helped, but gamma/vol interaction hurt) *(illustrative)*
Correlation:   +\$0.1M (correlations increased slightly)
```

**Risk Manager**: "The big driver was volatility. Implied vol jumped overnight on a headline. Your long vega helped (+\$1.2M P&L), but your short gamma amplified the VaR increase. Higher vol also makes your gamma positions riskier going forward." *(illustrative)*

**Trader**: "Wait, we made money on the vol spike but VaR went up? How?"

**Risk Manager**: "Exactly. Your P&L was +\$1.2M (good!), but your VaR increased because higher vol means more uncertainty going forward. VaR measures future risk, not past P&L. Your positive vega gave you a nice mark-to-market gain, but your negative gamma means you're more exposed to the next big move."

**Position Breakdown** (\$0.5M, 28\%):
```
New trades:       +\$0.6M (You added 500 AAPL straddles)
Expirations:      -\$0.1M (100 SPX weeklies expired, reducing risk)
Rolls/adjustments: \$0      (No major adjustments)
```

**Risk Manager**: "You guys added 8M notional in AAPL straddles yesterday. That added 600K to VaR. Was that intentional?"

**Trader**: "Yes, we're betting on earnings volatility next week. We wanted the exposure."

**Risk Manager**: "Okay, but you're now at \$5.2M vs 5.0M limit. You're breached by 200K. Options?"

**Trader**: "Can we get a temporary increase for the earnings event?"

**Risk Manager**: "I'll ask the CRO. Meanwhile, here's your hit list..." (hands over Component VaR report showing top risk contributors)

**Why This Matters**

This daily ritual:
1. **Catches errors**: If VaR jumps 50\% but nobody traded and markets were calm → data error
2. **Enforces discipline**: Traders can't sneak in large positions hoping risk won't notice
3. **Educates**: Traders learn what drives their VaR (often surprising)
4. **Prevents disasters**: Early warning system for dangerous accumulations

**Common Patterns You'll See**

**Pattern 1: Friday → Monday Jump** (+20-40\%)
- Cause: Weekend risk adjustment (VaR uses trading days, not calendar days)
- Expected, not alarming

**Pattern 2: Month-end Spike** (+30-50\%)
- Cause: Front-month options expiring, next month becomes front (higher gamma)
- Expected, manage through position adjustments

**Pattern 3: Crisis Regime Shift** (+100-200\%)
- Cause: Vol regime change (implied vol regime shift; illustrative)
- Alarming, may need to cut positions

**Pattern 4: Single Position Domination**
- Cause: One trade adds 50\%+ of VaR
- Alarming, concentration risk

**Illustrative incident (numbers made up)**: A desk sees VaR jump sharply overnight despite modest market moves. The driver is a newly added short-dated options structure near expiry: gamma is large, so even “small” shocks generate nonlinear P&L. VaR change attribution makes the root cause obvious: the risk is coming from time-to-expiry and convexity, not from notional size alone.

Lesson: VaR change attribution isn’t bookkeeping—it’s an early warning system for positions that quietly become landmines.

---

### 28.4.11: ES Backtesting, FRTB PLA & Modellability

⭐ **NEW**: Some regulatory and institutional frameworks (including FRTB-style market-risk regimes) add validation requirements beyond VaR backtesting. ES diagnostics, P&L attribution, and modellability-style checks can affect model approval and capital/limits (policy-dependent).

**ES Backtesting Challenges**

**The Problem**

VaR backtesting has a simple diagnostic: count breaches and compare to the expected rate. ES backtesting is less straightforward because ES doesn’t have an equally simple “coverage” interpretation—you can’t just count “ES breaches” the way you count VaR breaches.

One practical diagnostic is to look at realized losses on days when VaR is breached and compare them to the ES predicted for those days. Under a correctly specified conditional model, the average tail loss on breach days should be consistent with the predicted ES (with substantial sampling noise because breaches are rare).

**Approach 1: Conditional Tail Diagnostics**

Instead of counting exceedances, test if ES matches the conditional tail mean:

```python
def es_backtest(portfolio, vol_surface, historical_data, alpha=0.975):
    """
    ES backtesting via conditional tail diagnostics
    """
    breaches = []
    empirical_tail_means = []
    model_ES = []
    
    for date in historical_data:
        # Compute ES for this date
        pnl_distribution = simulate_next_day_pnl(portfolio, vol_surface, date)
        ES_predicted = compute_es(pnl_distribution, alpha=alpha)['ES']
        VaR_predicted = -np.percentile(pnl_distribution, (1-alpha)*100)
        
        # Next day's realized P&L
        realized_PL = compute_realized_PL(portfolio, date, date+1)
        
        # Check if breach occurred
        if realized_PL <= -VaR_predicted:
            breaches.append(date)
            empirical_tail_means.append(-realized_PL)  # Loss magnitude
            model_ES.append(ES_predicted)
    
    # Test: Is model ES close to empirical tail mean?
    empirical_ES = np.mean(empirical_tail_means)
    model_ES_mean = np.mean(model_ES)
    
    # Bootstrap confidence interval for empirical ES
    from scipy.stats import bootstrap
    ci_lower, ci_upper = bootstrap_ci(empirical_tail_means, confidence=0.95)
    
    # Check if model ES is within CI
    if ci_lower <= model_ES_mean <= ci_upper:
        return "PASS", empirical_ES, model_ES_mean
    else:
        return "FAIL", empirical_ES, model_ES_mean
```

**Approach 1b: Exceedance Residuals (Mean-Zero Sanity Check)**  
Another useful diagnostic is to look at *exceedance residuals* on VaR-breach days. Let
- $L_{t+1} = -PL_{t+1}$ be the realized **loss** (positive for losses),
- $VaR_{\alpha}^{t}$ and $ES_{\alpha}^{t}$ be your forecasts at confidence level $\alpha$,
- $I_{t+1} = \mathbf{1}\\{L_{t+1} \gt VaR_{\alpha}^{t}\\}$ be the VaR breach indicator.

Define the residual: $S_{t+1} := (L_{t+1} - ES_{\alpha}^{t}) \cdot I_{t+1}$.
Under a well-specified conditional model, these exceedance residuals should average to ~0 (up to sampling noise), because ES is the conditional tail mean on breach days.

```python
# Exceedance-residual ES backtest (conceptual)
loss_t1 = -realized_PL_t1              # convert P&L to positive loss
I_t1 = 1.0 if loss_t1 > VaR_pred else 0.0
S_t1 = (loss_t1 - ES_pred) * I_t1      # only non-zero on breach days

# Diagnostic: mean(S_nonzero) should be ~0 (use bootstrap CI on breach-day residuals).
```

**Approach 2: Regression-Based Tests**

Regress realized tail losses on predicted ES:

```python
# For breach days, regress: realized_loss = β × predicted_ES + ε
# Test: β ≈ 1, R² > threshold
```

**Approach 3: Bootstrap Stability**

Check if ES estimates are stable across different tail samples:

```python
def es_stability_test(PL_distribution, alpha=0.975, n_bootstrap=1000):
    """
    Bootstrap ES to check stability
    """
    ES_bootstrap = []
    for _ in range(n_bootstrap):
        sample = np.random.choice(PL_distribution, size=len(PL_distribution), replace=True)
        ES_sample = compute_es_from_sample(sample, alpha)
        ES_bootstrap.append(ES_sample)
    
    # Check coefficient of variation
    cv = np.std(ES_bootstrap) / np.mean(ES_bootstrap)
    # CV < 0.15 is good (stable)
    return cv
```

**FRTB P&L Attribution (PLA)**

**Policy context (high level)**

FRTB-style frameworks (and many internal model governance processes) require desks to compare risk-theoretical P&L to hypothetical P&L and demonstrate that the risk model explains observed P&L sufficiently well. Exact pass/fail criteria and consequences are jurisdiction- and policy-dependent; treat any numeric thresholds below as illustrative.

**Two Types of P&L**

**1. Risk-Theoretical P&L (RTPL)**
- P&L explained by risk model's risk factors
- Computed from Greeks × risk factor moves
- Example: ΔP = Δ×ΔS + ½Γ×(ΔS)² + V×Δσ

**2. Hypothetical P&L (HPL)**
- Actual P&L from revaluing positions at end-of-day prices
- Market-implied pricing (uses actual bid/ask/mid)
- Includes model effects, bid-ask effects, etc.

**PLA Test Criteria**

The exact metrics and thresholds have evolved across BCBS consultations (and differ between jurisdictions). Two formulations you will see in practice:

*Earlier proposal (BCBS d352, 2016) — mean / variance / correlation*:
```
MR = (mean(HPL) - mean(RTPL)) / std(HPL)        # standardized mean residual
VR = (var(HPL)  - var(RTPL))  / var(HPL)        # = 1 - var(RTPL)/var(HPL)
R  = correlation(RTPL, HPL)                     # Pearson
```
Illustrative pass: |MR| ≤ 0.10, |VR| ≤ 0.20, R ≥ 0.95.

*Current FRTB standard (BCBS d489, 2019; effective in many jurisdictions)*:
```
ρ_S = spearman_correlation(RTPL, HPL)           # rank correlation
KS  = max | F_RTPL(x) - F_HPL(x) |              # Kolmogorov-Smirnov on empirical CDFs
```
Illustrative pass thresholds (from the consultation): $\rho_S \ge 0.80$ (green / amber / red zones), and KS within a published amber/red band.

Either formulation answers the same question — does the risk model's P&L statistically match the actual revaluation P&L? — using different distance metrics. Use whichever the supervisor or internal policy mandates.

**Explained/Unexplained P&L**

```python
def compute_pla_metrics(portfolio, historical_data,
                       mr_max=0.10, vr_max=0.20, r_min=0.95):
    """
    Compute illustrative PLA metrics under the BCBS d352 (2016) framing.
    Thresholds are illustrative; parameterize to match your policy/regime.
    """
    rtpl, hpl = [], []
    for date in historical_data:
        rtpl.append(compute_rtpl_from_greeks(portfolio, date))    # explained by risk model
        hpl.append(compute_hypothetical_pl(portfolio, date))      # full revaluation

    rtpl = np.asarray(rtpl)
    hpl  = np.asarray(hpl)

    # Mean ratio: standardized mean residual (HPL vs RTPL)
    mr = (np.mean(hpl) - np.mean(rtpl)) / np.std(hpl)

    # Variance ratio: how much HPL variance does RTPL fail to capture?
    vr = (np.var(hpl) - np.var(rtpl)) / np.var(hpl)

    # Pearson correlation between the two P&L series
    r  = np.corrcoef(rtpl, hpl)[0, 1]

    # Decomposition: variance of unexplained residual as fraction of HPL variance
    unexplained = hpl - rtpl
    explained_ratio = 1 - np.var(unexplained) / np.var(hpl)

    return {
        'MR': mr,
        'VR': vr,
        'R': r,
        'explained_ratio': explained_ratio,
        'pass': (abs(mr) <= mr_max) and (abs(vr) <= vr_max) and (r >= r_min),
    }
```

For the **current FRTB** specification you would replace `mr/vr` with Spearman correlation and a Kolmogorov-Smirnov statistic computed via `scipy.stats.spearmanr` and `scipy.stats.kstest` on the empirical CDFs of `rtpl` and `hpl`.

**Unexplained P&L Analysis**

If unexplained is materially large (e.g., >10\% in an internal rule-of-thumb), investigate:
- Missing risk factors (basis risk, volatility-of-volatility)
- Model errors (pricing model mismatch)
- Data quality (stale quotes, corporate actions)
- Non-linearity (higher-order Greeks not captured)

**Illustrative production example (numbers made up)**

**Desk**: Equity options desk, 500 positions

**PLA Metrics** (250-day window, BCBS d352 framing):
- Mean Ratio: +0.04 (PASS, within $|\mathrm{MR}| \le 0.10$)
- Variance Ratio: +0.02 (PASS, within $|\mathrm{VR}| \le 0.20$)
- Correlation: 0.97 (PASS, ≥ 0.95)
- Explained ratio: 89\% (11\% unexplained)

**Root Cause of 11\% Unexplained**:
- 6\%: Volatility-of-volatility (not in risk model)
- 3\%: Skew changes (partially captured)
- 2\%: Data quality (stale quotes for illiquid options)

**Action**: Add vol-of-vol to risk model → explained ratio improves to 94\%

**Modellability (NMRF) Tests**

**The Problem**

Some frameworks distinguish between “modellable” risk factors (sufficient observable data) and “non-modellable” ones, and apply conservative add-ons for the latter. Exact definitions and thresholds are policy- and jurisdiction-dependent.

**Illustrative modellability criteria**

**1. Data Sufficiency**
- Minimum 24 observations per year
- At least 2 years of data (48 observations minimum)
- Non-gappy coverage (no gaps >30 days)

**2. Price Quality**
- Real prices (not model-implied)
- Transparent pricing sources
- Regular updates (daily for liquid, weekly for illiquid)

**Example (illustrative)**: liquid risk factors tend to have frequent quotes with few gaps; illiquid factors may have sparse data and long gaps, triggering “non-modellable” treatment.

**Modellability Test Implementation**

```python
def test_modellability(risk_factor, historical_data, min_obs_per_year=24, min_years=2):
    """
    Test if risk factor is modellable
    """
    # Count observations
    obs_count = len(historical_data)
    years_covered = (historical_data[-1] - historical_data[0]).days / 365
    obs_per_year = obs_count / years_covered
    
    # Check gaps
    gaps = []
    for i in range(1, len(historical_data)):
        gap_days = (historical_data[i] - historical_data[i-1]).days
        if gap_days > 30:
            gaps.append(gap_days)
    
    # Criteria
    sufficient_obs = obs_count >= min_obs_per_year * min_years
    adequate_frequency = obs_per_year >= min_obs_per_year
    no_large_gaps = len(gaps) == 0
    
    # Price quality check (simplified)
    price_quality = check_price_quality(historical_data)
    
    is_modellable = sufficient_obs and adequate_frequency and no_large_gaps and price_quality
    
    return {
        'is_modellable': is_modellable,
        'obs_count': obs_count,
        'obs_per_year': obs_per_year,
        'large_gaps': gaps,
        'years_covered': years_covered
    }
```

**NMRF Capital Add-On**

If risk factor fails modellability:
```python
# Compute stress-ES for NMRF
stress_ES_nmrf = compute_stress_es(nmrf_factor, stressed_window)

# Add to capital base
capital_nmrf_addon = stress_ES_nmrf * policy_multiplier
```

**Production Example**

**Risk factors**:
- Spot: ✅ modellable (frequent quotes)
- ATM vol: ✅ modellable
- Skew: ✅ modellable
- Vol-of-vol proxy: ❌ non-modellable (sparse)

**NMRF Add-On**:
- Vol-of-vol stress-ES: \$2.1M
- Policy multiplier: 1.5× *(illustrative)*
- **NMRF capital add-on: \$3.15M**

**Total Capital**: Desk ES (\$23.7M) + NMRF add-on (3.15M) = **26.85M**

**Monitoring and alerts (example thresholds; policy-dependent)**

**Daily Monitoring**:
- PLA metrics: Track MR, VR, R daily
- Explained ratio: Alert if <85\% *(illustrative)*
- Modellability: Track observation counts for each risk factor

**Alerts**:
- PLA failure: MR/VR outside your tolerance band or R below a threshold → investigate
- Approaching non-modellable status: observation frequency drops and gaps increase → warn + source data
- ES instability: ES estimate becomes unstable across resamples → review calibration / sample adequacy

**Key Takeaways**

- **ES backtesting**: Use conditional tail diagnostics, not simple breach counts
- **PLA**: Compare RTPL vs HPL; require good alignment per policy
- **Modellability**: Define data sufficiency rules; monitor gaps/coverage
- **Capital impact**: Non-modellable factors and PLA failures can trigger conservative add-ons or model-status changes (policy-dependent)

**Cross-References**: ES definition (Section 28.1.9), Stress VaR (Section 28.2.9) for NMRF stress-ES calculation.

---

## Key Takeaways

This chapter built a production-grade risk management framework:

1. **VaR methods**: Historical, parametric, Monte Carlo — use full revaluation for highly non-linear books; keep a fast parametric layer for intraday monitoring and attribution.
2. **Liquidity adjustment (L-VaR)**: Liquidity and impact costs can be material; make liquidation assumptions explicit instead of hiding them inside “model price.”
3. **Multi-horizon**: For options, √time scaling is not a safe default; if gamma/theta matters, simulate paths and revalue at the horizon.
4. **Stressed calibration (Stress VaR)**: A stressed-window risk number complements a recent-window number; window selection and usage are policy-dependent.
5. **Risk attribution**: Component VaR/ES and Greeks decomposition turn a single risk number into an actionable “what to hedge/cut” list.
6. **Risk budgeting**: Allocate risk/capital with constraints and a risk-adjusted return metric (and revisit when correlations/regimes change).
7. **VaR change attribution**: Decompose day-over-day changes into market moves vs position changes vs methodology/data.
8. **Backtesting**: Track coverage, clustering, and severity — not just breach counts.

---

## Next Steps

- Implement Monte Carlo VaR with vol surface integration
- Build scenario library with historical recreation
- Compute Component VaR for position limits
- Set up daily VaR change attribution dashboard
- Run backtests and validate models

You now have the tools to manage portfolio risk in production.

---

## 📋 Quick Reference Card — Chapter 28: Portfolio Risk & Scenario Engine for Options {#quick-ref-28}

### 🎯 Five Must-Knows

1. **Value at Risk (VaR)**: At confidence level $c$ (e.g., 95%), $VaR_c$ is the $c$-quantile of the loss distribution: $\mathbb{P}(Loss \gt VaR_c) \approx 1-c$.  
   Three methods: (a) historical full revaluation (empirical quantile), (b) parametric (delta-normal / delta–gamma approximations + assumptions), (c) Monte Carlo full revaluation (simulate risk factors) → See [Ch 28 Introduction](#chapter-28-portfolio-risk-scenario-engine-for-options)

2. **Conditional VaR (CVaR)**: $CVaR_\alpha = \mathbb{E}[Loss \mid Loss \gt VaR_\alpha]$ (expected loss in worst 5% of cases)
   Coherent tail risk measure (sub-additive under mild conditions) → See [Ch 28 Introduction](#chapter-28-portfolio-risk-scenario-engine-for-options)

3. **Liquidity-Adjusted VaR (L-VaR)**: $LVaR \approx VaR + LC$, where $LC$ is an explicit estimate of bid-ask + impact for your liquidation plan (horizon + size).
   Useful when exit costs are material (illiquid strikes/tenors, stress) → See [Ch 28 Introduction](#chapter-28-portfolio-risk-scenario-engine-for-options)

4. **Component VaR/ES**: Decompose portfolio risk into contributions (so the number is actionable). A common allocation is the Euler form:  
   $C_i = w_i \frac{\partial VaR}{\partial w_i}$ (similarly for ES) when the risk measure is homogeneous.
   Use for position limits, hedging priorities, and capital allocation → See [Ch 28 Introduction](#chapter-28-portfolio-risk-scenario-engine-for-options)

5. **Stress testing**: Apply curated extreme scenarios (spot, vol level, skew, correlation, liquidity) to identify failure modes that VaR can miss.  
   Treat the scenario set as a maintained product (versioning + periodic review) → See [Ch 28 Introduction](#chapter-28-portfolio-risk-scenario-engine-for-options)

---

### ⚠️ Three Common Pitfalls

1. **Using normal distribution for options VaR**: Options P&L has fat tails and skew (due to gamma)  
   → **Fix**: Use historical simulation or Monte Carlo with skewed/fat-tailed returns; test extreme scenarios

2. **Ignoring liquidation costs**: VaR = 1M looks fine until you realize liquidation costs = 500K  
   → **Fix**: Add liquidity haircut based on bid-ask spread and position size relative to ADV

3. **Square-root scaling for multi-day VaR**: $VaR_{10d} \neq \sqrt{10} \times VaR_{1d}$ for options (gamma, theta)  
   → **Fix**: Re-run VaR simulation over 10-day horizon accounting for time decay and convexity

---

### 💡 Three Interview Questions

1. **Why is VaR often criticized, and what are the alternatives?**  
   **Answer**: VaR criticisms: (a) **Not coherent** (can fail sub-additivity: VaR(A+B) > VaR(A) + VaR(B)), (b) **Ignores tail severity** (doesn't say how bad losses beyond VaR are), (c) **Procyclical** (VaR rises in crisis when you want to take risk). Alternatives: (1) **CVaR/ES** (tail average; coherent under standard conditions), (2) **Extreme Value Theory** (tail modeling), (3) **Stress testing** (scenario-based robustness).

2. **How would you calculate 10-day VaR for an options portfolio? Why not just scale 1-day VaR by √10?**  
   **Answer**: Options violate square-root scaling due to: (a) **Theta/carry** (P&L from time passing, not just spot moves), (b) **Gamma** (non-linear exposure), (c) **Vega and vol dynamics** (vol is not i.i.d. over 10 days). A robust approach is to simulate 10-day paths for spot/vol/rates, revalue the portfolio at day 10, and compute the loss quantile. This captures nonlinearity and carry consistently.

3. **Explain Component VaR and how it's used for risk budgeting.**  
   **Answer**: Component VaR (Euler allocation) decomposes portfolio VaR into position-level contributions, e.g. $C_i = w_i \frac{\partial VaR}{\partial w_i}$ (or "position size x marginal VaR"). Under standard regularity conditions (positive homogeneity + differentiability), it satisfies $\sum_i C_i = VaR$ (full attribution). Use it for: (a) **Position limits** (cap contribution per position/strategy), (b) **Capital allocation** (charge desks proportional to contribution), (c) **Risk-adjusted performance** (P&L per unit of VaR contribution). Example: if a trade contributes 40% of VaR but only 10% of P&L over time, it may be an inefficient risk consumer; reduce, hedge, or redesign.

---

### ✓ Two Production Checks

1. **VaR Backtesting**: Count breaches (days where loss > VaR); for 95\% VaR, expect ~12-13 breaches in 250 days  
   If breaches are materially above/below expectation (e.g., >20 or <5), investigate assumptions/data and consider a conservative overlay (policy-dependent)

2. **VaR Change Attribution**: Daily explain ΔVaR from: (a) new trades, (b) market moves, (c) time decay, (d) volatility changes  
   If unexplained ΔVaR is persistently large (e.g., >20\% for several days): investigate model calibration or data quality

---

### 🔗 Related Chapters

- [Ch 24: Time Series & ML](ch24_timeseries_ml_volatility.md) — Volatility forecasting for VaR calculations
- [Ch 26: Hedging Backtests](ch26_hedging_backtests_execution.md) — P&L attribution and risk management
- [Ch 27: Model Validation](ch27_model_validation_monitoring_governance.md) — VaR model validation and backtesting

---

## References

- Jorion, *Value at Risk* — VaR methodologies, backtesting, and risk attribution concepts.
- Glasserman, *Monte Carlo Methods in Financial Engineering* — Monte Carlo VaR/ES, variance reduction, and convergence diagnostics.
- McNeil, Frey & Embrechts, *Quantitative Risk Management* — coherent risk measures, EVT, copulas, and dependence modeling.
- Hull, *Risk Management and Financial Institutions* — scenario analysis and stress testing; liquidity-adjusted VaR; governance framing for risk systems.
- Meucci, *Risk and Asset Allocation* — “invariants → distribution → projection → mapping” mindset for scenario generation.
- Bangia, Diebold, Schuermann & Stroughair (1999), “Liquidity on the Outside,” *Risk* — spread-based liquidity add-ons to VaR and practical limitations.

---

## Exercises

### Foundations (Exercises 1-5)

**Exercise 1: Choosing the VaR Method Under Constraints**

You need 1-day, 95\% VaR for a 200-position SPX options portfolio for a 12:00pm meeting. Compute-time estimates:
- Historical: 5 minutes  
- Parametric (Δ-Γ-V): 30 seconds  
- Monte Carlo (10K paths): 20 minutes

Which method do you deliver now and why? If the official report is due tomorrow morning, how (and why) would you triangulate across methods for the final number?

---

**Exercise 2: Lookback Windows and Exponential Weighting**

You’re debating Historical Simulation design:
- Window A: 250 days, equal-weighted  
- Window B: 500 days, equal-weighted  
- Window C: 250 days, exponentially weighted (λ = 0.94)

a) Which would react fastest to a fresh regime shift (implied vol index 15 → 28; illustrative)?  
b) Which is most stable across regimes?  
c) How would λ = 0.97 change responsiveness vs λ = 0.94?  
d) If the recent period was calm and markets abruptly enter a crisis regime, how do A/B/C differ in VaR during the first week of the regime shift?

---

**Exercise 3: When Parametric Approximations Break**

List three portfolio features for which delta-only VaR is acceptable, and three features that force inclusion of gamma/vega (or full revaluation). Provide a brief justification for each.

---

**Exercise 4: Interpreting Method Differences**

You obtain for the same book: Historical (250d) = \$2.8M, Parametric (Δ-Γ-V) = \$3.1M, Monte Carlo (10K) = \$3.4M.

a) Why is Parametric > Historical?  
b) Why is Monte Carlo > Parametric?  
c) Which number do you use for intraday monitoring vs end-of-day reporting, and why?  
d) What model risks are implied by the 21\% gap between Historical and Monte Carlo?

---

**Exercise 5: ES vs VaR — What the Ratio Tells You**

Your portfolio has VaR(95\%) = \$5.0M and ES(95\%) = \$6.2M.

a) Interpret ES/VaR = 1.24 in plain language.  
b) If ES/VaR = 1.8, what tail property does that imply?  
c) Why did FRTB replace VaR with ES for capital?  
d) Give two situations where ES provides materially better risk information than VaR.

---

### Liquidity, Horizons, and Surfaces (Exercises 6-10)

**Exercise 6: Liquidity-Adjusted VaR (L-VaR)**

Standard VaR = \$3.4M. Book composition by liquidity tier (half-spread): Tier1 40\% @ 1\%, Tier2 35\% @ 3\%, Tier3 20\% @ 6\%, Tier4 5\% @ 12\%.

a) Compute normal-market liquidity cost and L-VaR.  
b) With 3× crisis spreads, what is L-VaR?  
c) Explain to a non-quant why L-VaR can exceed standard VaR even with no market move.

---

**Exercise 7: Liquidation Horizons and 10-Day VaR**

Half the book requires 10 days to exit. Discuss when you should shift from 1-day to 10-day VaR for limit-setting. Should deterministic theta be included in long-horizon VaR? Defend your stance.

---

**Exercise 8: Multi-Horizon Scaling for Options**

1-day VaR = \$4.0M with **variance** composition 68% delta / 20% gamma / 12% vega. Compute 10-day VaR via:
a) Naive √10 scaling on the whole 1-day VaR.  
b) Options-adjusted scaling that uses √h on the delta and gamma components (under their i.i.d. and rehedging-at-√h assumptions, see §28.1.8) and √h × $\rho^{h/2}$ on the vega component with vol-persistence $\rho = 0.9$.  
c) Why does (b) usually $\lt$ (a)? Under what assumption do they coincide?

---

**Exercise 9: Volatility Forecast Integration (GARCH)**

GARCH indicates 1-day vol is elevated but mean-reverting over 10 days.

a) Conceptually, how does using multi-step GARCH forecasts change 10-day VaR vs using √10 on today’s vol?  
b) For a conservative limit, would you plug in the upper or lower bound of the forecast CI? Why?

---

**Exercise 10: Vol Surface Dynamics — Sticky-Delta vs Sticky-Strike**

In a -3\% SPX shock with vol up 10 points, which assumption (sticky-delta or sticky-strike) is more conservative for an equity book short OTM puts? Explain the P&L mechanism and how it affects VaR.

---

### Scenarios and Dependence (Exercises 11-15)

**Exercise 11: Spot Scenario Grid with Asymmetry**

Design an 11-scenario grid centered on SPX 4000 capturing daily moves (±1σ, ±2σ, ±3σ) plus downside-heavy shocks (-5\%, -10\%, -20\%). Explain why asymmetry is appropriate for equity options.

---

**Exercise 12: Vol Level and Term Structure Shocks**

Create three vol scenarios (parallel +10, crisis flattening with front +30/back +12, recovery steepening with back +18/front +5). For a short-dated long vega book, rank P&L impact and explain.

---

**Exercise 13: Skew Stress — Put Spread Sensitivity**

Base: ATM 20\%, 90\% put 25\% (skew +5). Consider: (A) skew 2, (B) skew 10, (C) skew 20, with ATM 25\% in all cases. For a long 90/95 put spread, rank P&L (best→worst) and explain drivers.

---

**Exercise 14: Copulas and Tail Dependence**

You must model joint SPX down-moves and vol up-moves. Compare Gaussian vs Student-t copula (ν=5):

a) Which shows stronger lower-tail dependence?  
b) Which is more appropriate for crisis stress testing and why?  
c) Qualitatively, how does the joint probability of (spot < -3σ AND vol > +3σ) compare between the two?

---

**Exercise 15: Correlation Breakdown**

Two sub-books each have standalone VaR \$2.0M; correlation is 0.7 in normal markets and 0.95 in crisis.

a) Compute portfolio VaR under 0.7 and under 0.95 (show formula, light arithmetic).  
b) Quantify lost diversification in dollars.  
c) Why do correlations tend toward 1.0 in crises, and what does that imply for limit-setting?

---

### Attribution, Validation, and Regulation (Exercises 16-20) {#attribution-validation-and-regulation-exercises-16-20}

**Exercise 16: Component vs Marginal vs Incremental VaR**

Portfolio VaR = \$5.0M. Position X: value \$10M, Component VaR \$0.8M, Marginal VaR 0.08 (per dollar of position), Incremental VaR (full removal) \$0.65M.

a) Verify Component ≈ value × Marginal.  
b) Why is Incremental < Component?  
c) If you increase X by \$2M, estimate VaR change using Marginal VaR.  
d) You must cut VaR by \$200K: does trimming X by 25\% meet the target? Explain.

---

**Exercise 17: Risk Budgeting and Diversification**

You have \$40M VaR budget for Equity, Vol Arb, Credit, FX with Sharpe/correlation profiles given in the chapter examples.

a) Compare allocations under pro-rata vs RAROC (Sharpe×usage).  
b) Explain why an optimizer might cap Vol Arb below its RAROC-implied share.  
c) Give one diversification constraint you would impose and why.

---

**Exercise 18: VaR Backtesting — What Fails and Why**

Backtest (95\% VaR, 250 days): 18 breaches (expected 12.5), clustering in three weeks.

a) Breach ratio and interpretation.  
b) Would Kupiec (unconditional coverage) likely pass? Why?  
c) Would Christoffersen (independence) likely pass? Why?  
d) Name two remediation steps if tests fail.

---

**Exercise 19: EVT for Tail Risk**

You fit GPD above the 90th percentile and obtain ξ = 0.22; empirical VaR(99.5\%) = 8.2M; EVT VaR(99.5\%) = 9.4M.

a) Interpret ξ = 0.22.  
b) Why does EVT uplift VaR vs empirical at 99.5\%?  
c) Would the uplift be larger or smaller at 99.9\%?  
d) With 250 observations, how many excesses do you have? Is that adequate?

---

**Exercise 20: FRTB ES, Liquidity Horizons, PLA, and Modellability**

Your desk reports ES(97.5\%) = \$11.0M. Risk factors map to LH buckets: spot (10d), skew (20d), vol level (40d), vol-of-vol (60d), correlation (120d).

a) From a 10-day base, what is the scaling factor for a 60-day LH bucket?  
b) Name two implications of longer LHs for capital and limits.  
c) PLA snapshot (BCBS d352 framing): MR=+0.07, VR=+0.04, R=0.96 — pass or fail (illustrative thresholds: $|\mathrm{MR}| \le 0.10$, $|\mathrm{VR}| \le 0.20$, $R \ge 0.95$)?  
d) Modellability: a factor with 18 obs/year over 2 years — modellable? If not, what capital add-on applies?  
e) If ES drives capital and L-VaR signals exit costs, which do you use for (i) regulatory capital, (ii) crisis playbooks?

---

## Solutions

- [Solutions Part A (Exercises 1-10)](../solutions/ch28_solutions_a.md)
- [Solutions Part B (Exercises 11-15)](../solutions/ch28_solutions_b.md)
- [Solutions Part C (Exercises 16-20)](../solutions/ch28_solutions_c.md)

**📋 [← Back to Chapter Outline](CHAPTER_OUTLINE.md)**
