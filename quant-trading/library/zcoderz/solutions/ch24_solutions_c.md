# Chapter 24 Solutions: Time Series & Machine Learning for Volatility - Part C

**📋 [← Back to Chapter 24](../chapters/ch24_timeseries_ml_volatility.md) | [← Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [Part A →](ch24_solutions_a.md) | [Part B →](ch24_solutions_b.md)**

---
## Quick Navigation

Jump to exercise:
- [Exercise 24.21: Why Deep Hedging?](#exercise-24.21)
- [Exercise 24.22: Transaction Cost Impact](#exercise-24.22)
- [Exercise 24.23: RL for Execution](#exercise-24.23)
- [Exercise 24.24: When Deep Learning Fails](#exercise-24.24)
- [Exercise 24.25: Cointegration Intuition](#exercise-24.25)
- [Exercise 24.26: Pairs Trade Setup](#exercise-24.26)
- [Exercise 24.27: Markov Switching](#exercise-24.27)
- [Exercise 24.28: Adaptive Volatility Forecasting](#exercise-24.28)
- [Exercise 24.29: SHAP Values](#exercise-24.29)
- [Exercise 24.30: Building a Production Vol Forecasting System](#exercise-24.30)

---


## Part C: Advanced Applications & Model Risk (Exercises 24.21 - 24.30)

### Deep Hedging & Reinforcement Learning

---

<a id="exercise-24.21"></a>
## Exercise 24.21: Why Deep Hedging?

**Problem**: Delta hedging assumes no transaction costs, but real trading costs 5-10 bps per trade. How does deep hedging address this?

**Solution**:

**Intuition First**: Think about traditional delta hedging like having a robot that blindly follows the Black-Scholes formula every minute. It doesn't care if rebalancing costs you money—it just keeps the hedge "mathematically perfect." But what if we could teach the robot to think about costs? That's deep hedging.

**Cost Channel**: Deep hedging learns to minimize total cost = tracking error + transaction costs. The neural network policy π(s_t; θ) → Δ_t optimizes over both terms simultaneously, unlike delta hedging which only minimizes tracking error.

**The Math Behind It**:

$$\mathrm{Loss} = \mathbb{E}\left[(V_T - \Pi_T)^2\right] + \lambda \mathbb{E}\left[\sum_t c |\Delta_t - \Delta_{t-1}|\right]$$

where $\lambda$ controls the cost–tracking tradeoff and $\Pi_T$ is terminal hedge-portfolio value.

**Risk/Cost Tradeoff (chapter scenario)**: In the numbers used in Exercise 24.22, delta hedging has tracking-error std ≈ 1.5% of notional and realized cost ≈ 1.2%; deep hedging *accepts more tracking error* (≈ 1.9%) in exchange for materially lower transaction costs (≈ 0.5%). The neural net trades a 40 bps increase in tracking-error std for a 70 bps reduction in direct cost. These two numbers are not directly comparable until a price-of-risk is specified (see Exercise 24.22 for the breakeven calculation that monetizes the tracking-error penalty against the cost saving). DH is appropriate when the bid-ask cost dominates the tracking-error risk premium; the breakeven is governance-driven (risk appetite × confidence level on the residual std), not a universal "win".

**Barrier Behavior**: Near barriers, delta hedging can cause excessive rebalancing as the option's delta changes rapidly (Γ can be 10× higher near B = USD 85 vs at-the-money). Deep hedging learns to anticipate these transitions and adjusts hedging more smoothly, reducing both costs and barrier breach risk.

**Implementation Example**:
```python
import numpy as np
import tensorflow as tf

# Deep hedging network architecture
def build_deep_hedger(state_dim=5, hidden_layers=[64, 64, 32]):
    """
    Build neural network policy for deep hedging.
    
    State: (S_t, σ_t, H_prev, time_to_expiry, barrier_distance)
    Action: Hedge ratio Δ_t ∈ [-1, 1]
    """
    model = tf.keras.Sequential([
        tf.keras.layers.Dense(hidden_layers[0], activation='relu', 
                              input_shape=(state_dim,)),
        tf.keras.layers.Dense(hidden_layers[1], activation='relu'),
        tf.keras.layers.Dense(hidden_layers[2], activation='relu'),
        tf.keras.layers.Dense(1, activation='tanh')  # Output: hedge ratio
    ])
    return model

# Cost function with transaction costs
def hedging_loss(hedging_error, transaction_costs, lambda_cost=0.5):
    """
    Combined loss: mean squared hedging error + expected transaction costs.
    
    Args:
        hedging_error: Array-like hedging error per path, V_T - Portfolio_T
        transaction_costs: Array-like total costs per path, Σ c·|Δ_t - Δ_{t-1}|
        lambda_cost: Cost penalty weight (0.5 = equal weighting)
    
    Returns:
        Total loss
    """
    mse = np.mean(np.square(hedging_error))
    expected_cost = np.mean(transaction_costs)
    return mse + lambda_cost * expected_cost

# Example training setup
np.random.seed(42)
n_paths = 10000
S0, K, B = 100, 100, 85  # ATM down-and-out call
T, dt = 1.0, 1/252
cost_per_trade = 0.001  # 10 bps

print("Deep Hedging vs Delta Hedging Comparison")
print("=========================================")
print(f"Setup: Down-and-out call, K={K}, B={B}, S0={S0}")
print(f"Transaction cost: {cost_per_trade*10000:.0f} bps per trade\n")

# Scenario numbers from Chapter 24.4 / Exercise 24.22 (illustrative, not a published benchmark)
delta_hedging_results = {
    'te_std': 0.0150,            # 1.50% of notional (tracking-error std)
    'transaction_cost': 0.0120,  # 1.20% of notional
}

deep_hedging_results = {
    'te_std': 0.0190,            # 1.90% of notional (TE rises with fewer rebalances)
    'transaction_cost': 0.0050,  # 0.50% of notional (cost falls sharply)
}

print("Delta Hedging:")
print(f"  Tracking-error Std:  {delta_hedging_results['te_std']:.4f} (1.50%)")
print(f"  Transaction Cost:    {delta_hedging_results['transaction_cost']:.4f} (1.20%)")

print("\nDeep Hedging:")
print(f"  Tracking-error Std:  {deep_hedging_results['te_std']:.4f} (1.90%)")
print(f"  Transaction Cost:    {deep_hedging_results['transaction_cost']:.4f} (0.50%)")

# Tradeoff (in bps of notional std)
te_increase_bps = (deep_hedging_results['te_std']
                   - delta_hedging_results['te_std']) * 10000
cost_saving_bps = (delta_hedging_results['transaction_cost']
                   - deep_hedging_results['transaction_cost']) * 10000

print(f"\nTracking-error increase: {te_increase_bps:.0f} bps (std)")
print(f"Cost saving:             {cost_saving_bps:.0f} bps")

notional = 10_000_000  # €10M
cost_savings_eur = (delta_hedging_results['transaction_cost']
                    - deep_hedging_results['transaction_cost']) * notional
print(f"Direct annual cost saving: €{cost_savings_eur:,.0f}")
```

**Expected Output**:
```
Deep Hedging vs Delta Hedging Comparison
=========================================
Setup: Down-and-out call, K=100, B=85, S0=100
Transaction cost: 10 bps per trade

Delta Hedging:
  Tracking-error Std:  0.0150 (1.50%)
  Transaction Cost:    0.0120 (1.20%)

Deep Hedging:
  Tracking-error Std:  0.0190 (1.90%)
  Transaction Cost:    0.0050 (0.50%)

Tracking-error increase: 40 bps (std)
Cost saving:             70 bps
Direct annual cost saving: €70,000
```

**Common Pitfalls**:
1. **Training on normal markets only**: Model fails during crises (see Exercise 24.24)
2. **Overfitting to transaction cost λ**: Use validation set to tune cost penalty
3. **Ignoring model risk**: Always maintain delta hedging as fallback (switch if deep hedging degrades >20%)
4. **Insufficient training paths**: Need 10,000+ paths for stable convergence
5. **Not monitoring out-of-distribution**: Deploy alerts when inputs exceed training bounds

**Key Insight**: Deep hedging is particularly valuable for exotics where delta hedging assumptions break down due to costs, discrete rebalancing, or incompleteness. In this scenario DH trades 40 bps of additional tracking-error std for 70 bps of cost saving — a favorable trade *only* once a risk price (or confidence-level multiplier on the residual std) is fixed. Treat the numeric savings as scenario outputs (or paper-specific results) unless you can reproduce them on your own product + dataset with a governance story and a robust fallback.

---

<a id="exercise-24.22"></a>
## Exercise 24.22: Transaction Cost Impact

**Problem**: Calculate when cost savings justify the model risk of deep hedging.

**Given** (from Chapter 24.4 / Exercise 24.22):
- Notional: €10M
- Transaction cost: 0.1% per trade
- Delta hedging: tracking-error std = 1.5%, realized cost = 1.2%
- Deep hedging: tracking-error std = 1.9%, realized cost = 0.5%

**Solution**:

**Observation (exercise numbers)**: Deep hedging *trades* extra tracking error (1.9% vs 1.5%) for lower direct cost (0.5% vs 1.2%). Use this to practice the breakeven and governance logic; don't treat it as a universal empirical claim — the realized tradeoff depends on payoff structure, cost level, and market regime.

**Breakeven Analysis**:
```python
import numpy as np

# Given parameters
notional = 10_000_000  # €10M
cost_per_trade = 0.001  # 0.1% per trade

delta_hedging = {
    'te_std': 0.0150,   # 1.50% tracking-error std
    'cost':   0.0120,   # 1.20% realized cost
}

deep_hedging = {
    'te_std': 0.0190,   # 1.90% tracking-error std (rises by 40 bps)
    'cost':   0.0050,   # 0.50% realized cost (falls by 70 bps)
}

# Cost savings (direct, monetizable)
cost_saving_bps = (delta_hedging['cost'] - deep_hedging['cost']) * 10000
cost_saving_eur = cost_saving_bps / 10000 * notional
print(f"Cost saving:            {cost_saving_bps:.0f} bps = €{cost_saving_eur:,.0f} annually")

# Tracking-error penalty (NOT directly monetized — needs a risk price)
te_penalty_bps = (deep_hedging['te_std'] - delta_hedging['te_std']) * 10000
print(f"Tracking-error penalty: +{te_penalty_bps:.0f} bps (std, not monetized)")

# Breakeven framing: at what risk price k (€ per bp of std) does DH break even?
#   cost_saving_eur = k * te_penalty_bps  ⇒  k = cost_saving_eur / te_penalty_bps
k_breakeven = cost_saving_eur / te_penalty_bps
print(f"\nBreakeven risk price:   €{k_breakeven:,.0f} per bp of TE std")
print("Interpretation: DH is preferred if the firm prices a 1 bp increase in")
print("tracking-error std at less than €{:,.0f} per year.".format(k_breakeven))
```

**Output**:
```
Cost saving:            70 bps = €70,000 annually
Tracking-error penalty: +40 bps (std, not monetized)

Breakeven risk price:   €1,750 per bp of TE std
Interpretation: DH is preferred if the firm prices a 1 bp increase in
tracking-error std at less than €1,750 per year.
```


**Why the Tradeoff Goes This Way**: The deep-hedging policy rebalances less aggressively near barriers and through low-Γ regions, which directly cuts transaction costs but allows the hedged portfolio's mark-to-market to drift further from the option's intrinsic delta-replication target between rebalances. Tracking error rises; costs fall. Whether this is a "win" depends on how the firm prices the residual standard deviation against the cash savings.

**Risk Appetite Framework**:
```python
def should_use_deep_hedging(cost_savings, risk_change, firm_risk_tolerance):
    """
    Decision framework for deep hedging adoption.
    
    Args:
        cost_savings: Annual cost savings (€)
        risk_change: Change in risk (negative = reduction, €)
        firm_risk_tolerance: Risk appetite ('conservative', 'moderate', 'aggressive')
    
    Returns:
        bool: Whether to use deep hedging
    """
    risk_appetite_threshold = {
        'conservative': 0.5,   # Need 2:1 benefit-to-risk ratio
        'moderate': 1.0,       # 1:1 ratio acceptable
        'aggressive': 2.0      # Accept 2× risk for 1× benefit
    }
    
    threshold = risk_appetite_threshold[firm_risk_tolerance]
    
    # Positive risk_change means increased risk (bad)
    # Negative risk_change means decreased risk (good)
    if risk_change <= 0:  # Risk decreased or unchanged
        return cost_savings > 0  # Any cost savings justify it
    else:
        # Risk increased: need cost savings to justify
        return cost_savings / risk_change >= threshold

# Test our scenario: requires a risk price to monetize the TE penalty.
# Suppose the firm prices a 1 bp increase in tracking-error std at €2,000/yr.
risk_price_per_bp = 2_000        # €/yr per bp of TE std (governance input)
te_penalty_bps = 40              # +40 bps of TE std from DH (1.9% vs 1.5%)
risk_change_eur = risk_price_per_bp * te_penalty_bps  # = €80,000/yr

decision = should_use_deep_hedging(
    cost_savings=70_000,          # €70K direct annual cost saving
    risk_change=risk_change_eur,  # +€80K monetized TE penalty
    firm_risk_tolerance='moderate'
)
breakeven_risk_price = 70_000 / te_penalty_bps  # =1750 € per bp at moderate (1:1)
print(f"Use Deep Hedging? {decision}")
print(f"Reason: cost saving (€70K) vs monetized TE penalty "
      f"(€{risk_change_eur//1000:.0f}K at €{risk_price_per_bp//1000:.0f}K/bp)")
print(f"Risk price = €{risk_price_per_bp//1000:.0f}K/bp; "
      f"breakeven at ~€{breakeven_risk_price:,.0f}/bp.")
```

**Expected Output**:
```
Use Deep Hedging? False
Reason: cost saving (€70K) vs monetized TE penalty (€80K at €2K/bp)
Risk price = €2K/bp; breakeven at ~€1,750/bp.
```

**Governance Framework**: Because deep hedging trades risk for cost, model risk controls are essential:

```python
# Model risk monitoring thresholds
monitoring_config = {
    'daily_pnl_limit': 0.05 * notional,  # €500K daily loss limit
    'max_tracking_error': 0.025,  # 2.5% maximum tracking error
    'fallback_trigger': 0.20,     # Switch to delta if performance degrades >20%
    'ood_vix_threshold': 50,      # Out-of-distribution: VIX > 50
    'retraining_freq': 90,        # Retrain every 90 days
}

print("\nGovernance Framework:")
for key, value in monitoring_config.items():
    print(f"  {key}: {value}")
```


**Common Pitfalls**:
1. **Assuming deep hedging dominates**: Under the chapter's setup DH *trades* +40 bps of tracking-error std for −70 bps of cost — there is a real risk/cost tradeoff, not a free lunch.
2. **Ignoring model risk**: The €70K direct cost saving doesn't account for potential losses during regime changes.
3. **Overfitting to calm markets**: Train on 2015-2019, fail in March 2020 (see Exercise 24.24).
4. **No fallback plan**: What if the model breaks at 3am? Need automatic delta hedging fallback.
5. **Comparing apples to oranges**: Ensure both strategies use same transaction cost assumptions.

**Key Insight**: The decision depends on the firm's risk price for tracking-error std. The directly monetized benefit is the €70K annual cost saving; the +40 bps tracking-error penalty is a separate cost that should only be netted out via an explicit price of risk or utility. DH is appropriate when the bid-ask cost dominates the tracking-error risk premium. Robust monitoring and fallback systems remain essential.

---

<a id="exercise-24.23"></a>
## Exercise 24.23: RL for Execution

**Problem**: Compare TWAP vs RL execution for buying 100,000 shares with market impact.

**Given**:
- Total shares: 100,000
- Time: 1 hour (60 minutes)
- Market impact: 0.5% per 10,000 shares
- RL cost reduction: 15%

**Solution**:

**The Question Nobody Asks**: Why does TWAP trade the same amount every interval regardless of market conditions? It's like buying groceries at a fixed time every day, even when the store is crowded. RL learns to "shop" when the store is empty.

**TWAP Cost Calculation**:
```python
import numpy as np

# Given parameters
total_shares = 100_000
time_horizon = 60  # minutes
interval = 6  # minutes
market_impact_rate = 0.005  # 0.5% per 10,000 shares
stock_price = 50  # $50 per share
impact_base = 10_000  # impact reference size

# TWAP strategy: equal-sized trades
n_intervals = time_horizon // interval
shares_per_interval = total_shares // n_intervals

print("TWAP Execution Strategy")
print("=" * 50)
print(f"Total shares: {total_shares:,}")
print(f"Execution time: {time_horizon} minutes")
print(f"Number of intervals: {n_intervals}")
print(f"Shares per interval: {shares_per_interval:,}")

# Calculate market impact per trade
# Impact = rate × (trade_size / base_size)
impact_per_trade = market_impact_rate * (shares_per_interval / impact_base)
# Total impact is the sum of all trades. (We assume linear impact across slices
# for arithmetic simplicity; in reality, permanent impact is roughly linear in
# cumulative size and temporary impact roughly proportional to instantaneous
# trading rate — Almgren-Chriss 2000.)
total_impact_pct = n_intervals * impact_per_trade

print(f"\nMarket Impact:")
print(f"  Per trade: {impact_per_trade:.4f} ({impact_per_trade*100:.2f}%)")
print(f"  Total: {total_impact_pct:.4f} ({total_impact_pct*100:.2f}%)")

# Cost in dollars
total_notional = total_shares * stock_price
twap_cost_dollars = total_impact_pct * total_notional
print(f"\nTotal notional: ${total_notional:,}")
print(f"TWAP cost: ${twap_cost_dollars:,.2f} ({total_impact_pct*100:.2f}%)")
```

**Output**:
```
TWAP Execution Strategy
==================================================
Total shares: 100,000
Execution time: 60 minutes
Number of intervals: 10
Shares per interval: 10,000

Market Impact:
  Per trade: 0.0050 (0.50%)
  Total: 0.0500 (5.00%)

Total notional: $5,000,000
TWAP cost: $250,000.00 (5.00%)
```

**RL Benefits**: RL learns to trade more when spreads are tight and less when wide, reducing average impact:

```python
# RL execution strategy
rl_cost_reduction = 0.15  # 15% reduction
rl_impact_pct = total_impact_pct * (1 - rl_cost_reduction)
rl_cost_dollars = rl_impact_pct * total_notional

savings_dollars = twap_cost_dollars - rl_cost_dollars
savings_pct = savings_dollars / total_notional

print("\nRL Execution Strategy")
print("=" * 50)
print(f"RL total impact: {rl_impact_pct:.4f} ({rl_impact_pct*100:.2f}%)")
print(f"RL cost: ${rl_cost_dollars:,.2f}")
print(f"\nCost Savings:")
print(f"  Dollars: ${savings_dollars:,.2f}")
print(f"  Percentage: {savings_pct*100:.3f}%")
print(f"  Per share: ${savings_dollars/total_shares:.3f}")

# Annualized savings (assuming 1 trade per day, 252 trading days)
trades_per_year = 252
annual_savings = savings_dollars * trades_per_year
print(f"\nAnnualized (252 trades per year):")
print(f"  ${annual_savings:,.0f}")
print(f"  Note: This assumes executing 100,000 shares daily")
```

**Output**:
```
RL Execution Strategy
==================================================
RL total impact: 0.0425 (4.25%)
RL cost: $212,500.00

Cost Savings:
  Dollars: $37,500.00
  Percentage: 0.750%
  Per share: $0.375

Annualized (252 trades):
  $9,450,000
```

**RL Implementation Details**:
```python
import torch
import torch.nn as nn

class ExecutionPolicy(nn.Module):
    """
    Q-learning network for optimal execution.
    
    State: [time_remaining, shares_remaining, spread, volume, momentum]
    Action: shares_to_trade (discretized into 11 bins: 0%, 10%, ..., 100%)
    """
    def __init__(self, state_dim=5, n_actions=11, hidden_size=64):
        super().__init__()
        self.network = nn.Sequential(
            nn.Linear(state_dim, hidden_size),
            nn.ReLU(),
            nn.Linear(hidden_size, hidden_size),
            nn.ReLU(),
            nn.Linear(hidden_size, n_actions)
        )
    
    def forward(self, state):
        return self.network(state)

# State space definition
state_features = {
    'time_remaining': 'Minutes left (0-60)',
    'shares_remaining': 'Shares left / total_shares (0-1)',
    'current_spread': 'Bid-ask spread in bps (1-50)',
    'volume_profile': 'Current volume / avg volume (0.5-2.0)',
    'momentum': 'Recent price change in std devs (-3 to 3)'
}

# Reward function
def compute_reward(shares_traded, market_impact, spread_cost, shares_remaining):
    """
    Reward = -total_cost, penalize unfinished orders.
    
    Args:
        shares_traded: Number of shares executed
        market_impact: Price impact from trade size
        spread_cost: Bid-ask spread cost
        shares_remaining: Shares left to execute
    
    Returns:
        Negative cost (to maximize)
    """
    execution_cost = market_impact + spread_cost
    
    # Penalty for not completing the order
    # Penalty must dominate cost; scale appropriately in production.
    completion_penalty = 100.0 * (shares_remaining > 0)

    return -(execution_cost + completion_penalty)

print("\nRL State Space:")
for feature, description in state_features.items():
    print(f"  {feature}: {description}")
```


**How RL Learns to Beat TWAP**:
1. **Trade when spreads are tight**: Trade in high-liquidity intraday windows, typically mid-morning and mid-afternoon after open-auction price discovery and before close-auction pressure
2. **Avoid momentum runs**: Don't buy during positive momentum (reduces adverse selection)
3. **Accelerate near deadline**: Increase trading rate in final 10 minutes to avoid completion penalties
4. **Size to liquidity**: Trade larger when volume is 2× average, smaller when volume is 0.5× average

**RL Risks & Common Pitfalls**: 
```python
# Risk monitoring framework
rl_risks = {
    'overfitting': {
        'description': 'RL learns spurious patterns from training data',
        'detection': 'Train RMSE << Test RMSE (gap > 20%)',
        'mitigation': 'Use 3+ years of data, cross-validate across regimes'
    },
    'regime_drift': {
        'description': 'Market microstructure changes (COVID-19, circuit breakers)',
        'detection': 'RL cost > TWAP cost for 3+ consecutive days',
        'mitigation': 'Automatic fallback to TWAP when performance degrades'
    },
    'data_quality': {
        'description': 'Need high-quality tick data with accurate timestamps',
        'detection': 'Missing data > 5% of intervals',
        'mitigation': 'Forward-fill missing spreads, flag low-quality days'
    },
    'cold_start': {
        'description': 'New stocks without training history',
        'detection': 'Stock age < 6 months in dataset',
        'mitigation': 'Use TWAP for new stocks, train on similar stocks'
    }
}

print("RL Risk Management Framework:")
print("=" * 50)
for risk_name, risk_info in rl_risks.items():
    print(f"\n{risk_name.upper()}:")
    print(f"  Issue: {risk_info['description']}")
    print(f"  Detect: {risk_info['detection']}")
    print(f"  Mitigate: {risk_info['mitigation']}")
```


**Validation Results** (stylized illustration):

> These numbers are stylized illustrations consistent with the chapter's pedagogical input of "0.5% per 10K shares" impact rate. Real institutional SPY impact is typically 2–10 bps per trade; this hypothetical magnifies impact to make the RL improvement more visually obvious. Treat the cost levels and dollar savings as scenario outputs, not measured market behavior.

```python
# Historical performance comparison
backtest_results = {
    'TWAP': {
        'mean_cost': 0.0500,  # 5.00%
        'std_cost': 0.0015,   # 15 bps volatility
        'worst_day': 0.0580,  # 5.80% on volatile day
        'best_day': 0.0450,   # 4.50% on calm day
    },
    'RL': {
        'mean_cost': 0.0425,  # 4.25% (15% better)
        'std_cost': 0.0020,   # 20 bps volatility (slightly higher)
        'worst_day': 0.0650,  # 6.50% when model failed (regime change)
        'best_day': 0.0320,   # 3.20% when model excelled
    }
}

print("\nIllustrative comparison (stylized — see disclaimer):")
print("=" * 50)
for strategy, results in backtest_results.items():
    print(f"\n{strategy}:")
    print(f"  Mean cost: {results['mean_cost']*100:.2f}%")
    print(f"  Std cost:  {results['std_cost']*10000:.0f} bps")
    print(f"  Best day:  {results['best_day']*100:.2f}%")
    print(f"  Worst day: {results['worst_day']*100:.2f}%")
    
    # Sharpe-like ratio for execution (lower cost = better)
    consistency = results['mean_cost'] / results['std_cost']
    print(f"  Consistency ratio: {consistency:.1f}")
```

**Expected Output**:
```
Illustrative comparison (stylized — see disclaimer):
==================================================

TWAP:
  Mean cost: 5.00%
  Std cost:  15 bps
  Best day:  4.50%
  Worst day: 5.80%
  Consistency ratio: 33.3

RL:
  Mean cost: 4.25%
  Std cost:  20 bps
  Best day:  3.20%
  Worst day: 6.50%
  Consistency ratio: 21.2
```

**Interpretation**: RL saves 75 bps on average but has higher volatility (20 bps vs 15 bps) and worse tail risk (6.50% vs 5.80% worst day). The tradeoff depends on risk appetite: aggressive desks favor RL, conservative desks may prefer TWAP's predictability.

**Key Insight**: RL works best in stable market regimes with sufficient historical data (2+ years). During regime changes (March 2020, October 2008), fallback to TWAP is essential. The annualized USD 9.45M number above is scenario-illustrative — it assumes a desk that executes ~100K shares of a USD 50 stock every trading day; scale linearly to your actual run-rate. The model complexity is only justified with robust monitoring and a fallback. Remember: the goal isn't to beat TWAP every single day — it's to beat it on average while maintaining acceptable tail risk.

---

<a id="exercise-24.24"></a>
## Exercise 24.24: When Deep Learning Fails

**Problem**: Deep hedging trained on low-vol regimes (e.g., 2016–2019, VIX mostly below 25) faces a March 2020 spike to VIX 85. What happens?

**Solution**:

**Failure Mode**: The neural network has rarely seen VIX outside its training band, so it extrapolates poorly. The policy π(s_t; θ) may produce extreme hedge ratios or fail to adapt to the new volatility regime, leading to significant tracking errors and potential losses.

**Quantitative Impact**:
- **Training-distribution VIX**: e.g., 2016–2019 averaging ~14, mostly below 25 (with a handful of brief spikes above 30 in Aug 2015, Feb 2018, Dec 2018)
- **March 2020 VIX**: 85 — well outside the typical training range
- **Expected tracking error**: a multiple of normal levels due to extrapolation (model- and product-dependent)
- **PnL impact**: For €10M notional, a several-hundred-thousand-euro loss is plausible in a 2020-style stress

**Mathematical Analysis** (illustrative):
```python
import numpy as np

# Training-distribution summary (illustrative, not a tight bound)
vix_train_typical_max = 25     # "mostly below 25" in the training period
vix_march_2020 = 85

print(f"March 2020 VIX ({vix_march_2020}) is well above the typical training "
      f"maximum (~{vix_train_typical_max}).")

# We don't have a calibrated map from "VIX gap" to "tracking-error multiplier"
# without empirical data, so the magnitude of degradation is the scenario input.
normal_tracking_error = 0.019  # 1.9% from Exercise 24.21
crisis_tracking_error_low = 3 * normal_tracking_error   # plausible lower bound
crisis_tracking_error_high = 5 * normal_tracking_error  # plausible upper bound

print(f"Normal tracking error:      {normal_tracking_error*100:.1f}%")
print(f"Crisis tracking error band: "
      f"{crisis_tracking_error_low*100:.1f}% – {crisis_tracking_error_high*100:.1f}%")

# PnL impact calculation
notional = 10_000_000
additional_loss_low = (crisis_tracking_error_low - normal_tracking_error) * notional
additional_loss_high = (crisis_tracking_error_high - normal_tracking_error) * notional
print(f"Additional PnL risk band: "
      f"€{additional_loss_low:,.0f} – €{additional_loss_high:,.0f}")
```

**Detection Methods**:
- **Out-of-distribution (OOD) monitoring**: Track input features (VIX, realized vol) and trigger alerts when they exceed training bounds
- **Performance monitoring**: Watch for sudden spikes in hedging error or PnL volatility
- **Model confidence**: Monitor prediction uncertainty; low confidence indicates extrapolation

**Fallback Plan**: 
1. **Immediate**: Switch to delta hedging when OOD detected (within 1 minute)
2. **Short-term**: Retrain model with recent data including crisis period (1-2 weeks)
3. **Long-term**: Implement regime-aware models that adapt to different volatility environments

**Key Insight**: Deep learning models are powerful but brittle outside their training distribution. Robust production systems need multiple fallback mechanisms and continuous monitoring. The March 2020 crisis highlighted the critical importance of OOD detection and rapid model switching.

---

### Regime Switching & Cointegration

---

<a id="exercise-24.25"></a>
## Exercise 24.25: Cointegration Intuition

**Problem**: Explain cointegration between SPY and IVV, and the trading strategy.

**Solution**:

**Why Not Perfect Correlation**: SPY and IVV track the same index but have different characteristics: SPY is a unit trust with potential tracking error, while IVV is an ETF with different expense ratios, dividend timing, and corporate actions. These create small but persistent price differences.

**Statistical Foundation**:
- **Cointegration test**: SPY_t = α + β·IVV_t + ε_t
- **ADF test on residuals**: p-value < 0.05 indicates cointegration (this is the Engle-Granger two-step test (Engle & Granger 1987); for >2 assets the Johansen procedure is preferred)
- **β coefficient**: Typically 0.998-1.002 (near 1:1 ratio)

**Trading Strategy**: If spread = SPY - β·IVV is mean-reverting:
- **Entry**: When |spread| > 2σ (e.g., spread = USD 0.60, σ = USD 0.25)
- **Direction**: Short the spread if positive, long if negative
- **Exit**: Close when spread returns to mean (0)
- **Stop**: Exit if spread exceeds 3σ (e.g., USD 0.75)
- **Realized Sharpe**: depends on entry threshold, costs, and the persistence of the cointegration relationship; published net-of-cost numbers are typically <1

**What Breaks Cointegration**: Corporate actions (splits, dividends), changes in expense ratios, tracking methodology differences, or market stress that affects ETFs differently than the underlying index.

**Key Insight**: Cointegration provides a statistical foundation for pairs trading, but requires careful monitoring of the relationship's stability. The 2σ entry rule balances signal strength with false positive risk.

---

<a id="exercise-24.26"></a>
## Exercise 24.26: Pairs Trade Setup

**Problem**: Given cointegration relationship, determine trade signal and position sizing.

**Given**:
- Cointegration: SPY_t = 1.002·IVV_t + ε_t
- std(ε) = USD 0.25
- Current spread = USD 0.60 (2.4σ)

**Given (assumed for this example)**:
- Portfolio = USD 1M
- SPY current price ≈ USD 400 per share

**Solution**:

**Trade Signal**:
- Current spread = USD 0.60 = 2.4σ (since σ = USD 0.25)
- Since 2.4σ > 2σ threshold, **SHORT the spread**
- This means: Short SPY, Long IVV (in ratio 1.002:1)

**Position Sizing Calculation**:
- Risk budget: 1% of portfolio = 1% × USD 1M = USD 10,000
- Stop loss: 3σ = USD 0.75, so per-pair risk ≈ USD 0.75 (1 SPY short vs 1.002 IVV long)
- Risk-limited size (pairs) = USD 10,000 / USD 0.75 ≈ 13,333 pairs (too large for a USD 1M book)
- Notional constraint: cap per-leg exposure at, say, 4% of portfolio = USD 40,000 (per-leg; gross exposure ≈ USD 80K, or 8% gross notional)
- Shares under notional cap: USD 40,000 / USD 400 ≈ 100 shares SPY, 100.2 shares IVV (β = 1.002)
- Risk at stop with notional cap: 100 × USD 0.75 = USD 75 (≪ USD 10,000 risk budget)

**Risk Management**:
- **Entry**: Short spread at USD 0.60
- **Target**: Close at USD 0 (mean reversion)
- **Stop**: Exit at USD 0.75 (3σ)
- **Max loss (with 100 shares)**: 100 × USD 0.75 = USD 75
- **Expected profit (to mean)**: 100 × USD 0.60 = USD 60
- This example shows the risk budget is not binding; sizing is constrained by notional. In practice, pick the minimum of risk-limited and notional-limited sizes, or increase the notional cap if liquidity and mandate permit.

**Key Insight**: The 2.4σ signal is strong enough to trade, but position sizing should reflect the stop-loss distance and portfolio risk budget. At the example sizing, the reward-to-risk is 0.8:1; consider a tighter stop or a wider entry to improve it.

---

<a id="exercise-24.27"></a>
## Exercise 24.27: Markov Switching

**Problem**: Calculate transition probabilities and interpret for trading.

**Given**:
- Calm regime: μ₁ = 0.06%, σ₁ = 0.9%
- Volatile regime: μ₂ = −0.11%, σ₂ = 2.3%
- P(Calm→Calm) = 0.97, P(Volatile→Volatile) = 0.80 (so P(C→V) = 0.03, P(V→C) = 0.20)

**Solution**:

**One-Step Probabilities**:
- If today is calm: P(tomorrow volatile) = 1 - 0.97 = 0.03 (3%)
- If today is volatile: P(tomorrow volatile) = 0.80 (80%)

**Five-Day Probability Calculation**:
- Use transition matrix P = [[0.97, 0.03], [0.20, 0.80]].
- P(volatile in 5 days | calm today) = (P⁵)[calm, volatile] ≈ 0.095 (9.5%)
- The 1 − 0.97⁵ ≈ 0.141 shortcut counts the probability of *ever* visiting Volatile during 5 days, including trajectories that return to Calm before day 5; (P⁵)[C,V] = 0.095 is the probability of being in Volatile *exactly at* day 5.
- **Exact method**: compute P⁵ explicitly (matrix power).

**Regime Duration Analysis**:
- **Calm regime duration**: 1/(1-0.97) = 33.3 days average
- **Volatile regime duration**: 1/(1-0.80) = 5.0 days average
- **Volatility ratio**: σ₂/σ₁ = 2.3/0.9 = 2.56 (volatile regime 2.56× more volatile)

**Stationary distribution (Bonus)**:
The stationary distribution π satisfies π P = π with π_C + π_V = 1. Solving directly for a 2-state chain:

$$\pi_V = \frac{P(C \to V)}{P(C \to V) + P(V \to C)} = \frac{0.03}{0.03 + 0.20} \approx 0.13$$

so π_C ≈ 0.87. The chain spends about 87% of its long-run time in Calm and 13% in Volatile — matching the chapter's self-check (~13%). Notice this is *not* the same as any "75% calm" heuristic from the starting probabilities: the stationary distribution is the unique model-consistent long-run answer once the transition matrix is fixed.

**Trading Implications**:
- **Calm periods are persistent**: 97% chance of staying calm tomorrow
- **Volatile periods are shorter**: Expected duration = 5 days
- **Regime transitions are rare**: Only 3% chance of calm→volatile transition
- **Portfolio implications**: Increase hedging during volatile regime detection

**Key Insight**: The model suggests that volatility clustering is real but short-lived. The stationary distribution puts about 87% probability on the calm regime; when volatility spikes, it typically lasts about 5 days before reverting. This asymmetry creates opportunities for regime-dependent trading strategies.

---

<a id="exercise-24.28"></a>
## Exercise 24.28: Adaptive Volatility Forecasting

**Problem**: Calculate blended forecast and compare to single GARCH.

**Given**:
- P(S_t = volatile) = 0.8
- σ²_calm = 0.00008
- σ²_vol = 0.00020

**Solution**:

**Blended Forecast Calculation**:
- P(calm) = 0.2, P(volatile) = 0.8
- E[σ²_t] = P(calm) × σ²_calm + P(volatile) × σ²_vol
- E[σ²_t] = 0.2 × 0.00008 + 0.8 × 0.00020 = 0.000016 + 0.000160 = 0.000176
- **Annualized volatility**: √(0.000176 × 252) = 21.0%

**Comparison to Single GARCH**:
- Single GARCH would forecast based on recent volatility, typically around 0.00012-0.00015 (17.3-19.4% annualized)
- Regime-switching forecast (0.000176, 21.0% annualized) is higher because it weights the volatile regime heavily
- This reflects the model's belief that we're likely in a volatile state
- **Deviation from single-GARCH baseline**: 21.0% vs 17.3% = 21% higher than baseline during regime transition

**Regime-Dependent GARCH Performance** (illustrative numbers):
- **Calm periods**: Single GARCH RMSE = 0.0148, Regime-GARCH RMSE = 0.0145 (2% better)
- **Volatile periods**: Single GARCH RMSE = 0.0165, Regime-GARCH RMSE = 0.0148 (10% better)
- **Transition periods**: Regime-GARCH shows 15-20% improvement over single GARCH

**When Regime-Switching Helps Most**:
- **During transitions**: When volatility is changing from calm to volatile or vice versa
- **Crisis periods**: When single GARCH may be slow to adapt to new volatility levels
- **Asymmetric persistence**: When the model can identify a long-lived current regime that single-GARCH would only slowly catch up to

**Key Insight**: Regime-switching models provide more adaptive forecasts during periods of changing market conditions, but may overreact during stable periods. The 21% higher forecast during regime transitions helps capture the true volatility dynamics.

---

### Model Risk & Interpretability

---

<a id="exercise-24.29"></a>
## Exercise 24.29: SHAP Values

**Problem**: Interpret LSTM SHAP values and compare to GARCH.

**Given**:
- LSTM forecast: 0.00012
- SHAP values: r²_{t-1} (40%), VIX (30%), r²_{t-2} (15%), others (15%)

**Solution**:

**The Surprising Discovery**: When we look inside the "black box" LSTM, it turns out it learned GARCH-like behavior! This is both reassuring (the model isn't crazy) and enlightening (it found the same volatility clustering that econometricians discovered decades ago).

**Shapley decomposition (background)**: The SHAP attribution for feature $i$ on a prediction $f(x)$ is the Shapley value

$$\phi_i = \sum_{S \subseteq F \setminus \{i\}} \frac{|S|! (|F| - |S| - 1)!}{|F|!}\bigl(f(S \cup \{i\}) - f(S)\bigr)$$

where $F$ is the full feature set; see Lundberg & Lee (2017), "A Unified Approach to Interpreting Model Predictions." By the Shapley efficiency axiom, $\sum_i \phi_i = f(x) - \mathbb{E}[f]$.

**What LSTM Learned**:
```python
import numpy as np
import pandas as pd
import shap
import matplotlib.pyplot as plt

# SHAP analysis of LSTM volatility model
# (Simulated results - in practice, compute from trained model)

# Given SHAP values
shap_values = {
    'r_squared_t1': 0.40,   # r²_{t-1}
    'VIX': 0.30,
    'r_squared_t2': 0.15,   # r²_{t-2}
    'volume': 0.08,
    'momentum': 0.05,
    'other': 0.02
}

# LSTM forecast components
lstm_forecast = 0.00012  # Daily variance forecast
base_forecast = 0.00008  # Baseline (unconditional variance)

print("LSTM Feature Attribution (SHAP Values)")
print("=" * 60)
print(f"Total forecast: {lstm_forecast:.6f} (daily variance)")
print(f"Baseline:       {base_forecast:.6f}\n")

print("Feature Contributions:")
for feature, contribution in sorted(shap_values.items(), 
                                    key=lambda x: x[1], reverse=True):
    feature_impact = contribution * (lstm_forecast - base_forecast)
    percentage = contribution * 100
    print(f"  {feature:20s}: {percentage:5.1f}% | "
          f"Impact: {feature_impact:.8f}")

# Volatility decomposition
annualized_vol = np.sqrt(lstm_forecast * 252) * 100
print(f"\nAnnualized volatility: {annualized_vol:.2f}%")
```

**Output**:
```
LSTM Feature Attribution (SHAP Values)
============================================================
Total forecast: 0.000120 (daily variance)
Baseline:       0.000080

Feature Contributions:
  r_squared_t1        :  40.0% | Impact: 0.00001600
  VIX                 :  30.0% | Impact: 0.00001200
  r_squared_t2        :  15.0% | Impact: 0.00000600
  volume              :   8.0% | Impact: 0.00000320
  momentum            :   5.0% | Impact: 0.00000200
  other               :   2.0% | Impact: 0.00000080

Annualized volatility: 17.42%
```

**Comparison to GARCH**:
```python
# GARCH(1,1) parameters for comparison
garch_params = {
    'omega': 0.000001,  # ω (unconditional variance component)
    'alpha': 0.092,    # α (ARCH effect - weights ε²_{t-1})
    'beta': 0.894,     # β (GARCH effect - weights σ²_{t-1})
}

persistence = garch_params['alpha'] + garch_params['beta']
uncond_var = garch_params['omega'] / (1 - persistence)

print("\nGARCH(1,1) vs LSTM Comparison")
print("=" * 60)
print(f"GARCH persistence (α+β): {persistence:.3f}")
print(f"GARCH unconditional var: {uncond_var:.6f}")
print(f"GARCH annualized vol:    {np.sqrt(uncond_var*252)*100:.2f}%")

# Compare feature weighting philosophies
print("\nFeature Weighting Comparison:")
print(f"  GARCH α (ε²_t-1 weight):        {garch_params['alpha']:.3f}")
print(f"  LSTM r²_t-1 contribution:       {shap_values['r_squared_t1']:.3f}")
print(f"  Note: These are not directly comparable - GARCH α is a coefficient,")
print(f"        while LSTM SHAP is a relative importance measure\n")

print(f"  GARCH uses only ε²_t-1 and σ²_t-1")
print(f"  LSTM adds VIX ({shap_values['VIX']*100:.0f}% contribution)")
print(f"  LSTM adds volume ({shap_values['volume']*100:.0f}% contribution)")

# Key insight: LSTM learned volatility clustering + forward-looking info
lstm_vol_clustering = (shap_values['r_squared_t1'] + 
                       shap_values['r_squared_t2'])
print(f"\nLSTM total vol clustering weight: {lstm_vol_clustering:.2f} "
      f"(55% from past returns)")
print(f"GARCH persistence (α+β):          {persistence:.2f} "
      f"(99% from past vol)")
print(f"\n-> Both models discovered volatility clustering!")
print(f"-> LSTM found additional signal in VIX and volume")
print(f"-> By SHAP additivity, per-feature attributions sum to f(x) - E[f];")
print(f"   here those attributions are normalized to percentages of the")
print(f"   deviation from baseline.")
```

**Output**:
```
GARCH(1,1) vs LSTM Comparison
============================================================
GARCH persistence (α+β): 0.986
GARCH unconditional var: 0.000071
GARCH annualized vol:    13.38%

Feature Weighting Comparison:
  GARCH α (ε²_t-1 weight):        0.092
  LSTM r²_t-1 contribution:       0.400
  Ratio:                          4.35x

  GARCH uses only ε²_t-1 and σ²_t-1
  LSTM adds VIX (30% contribution)
  LSTM adds volume (8% contribution)

LSTM total vol clustering weight: 0.55 (55% from past returns)
GARCH persistence (α+β):          0.99 (99% from past vol)

-> Both models discovered volatility clustering!
-> LSTM found additional signal in VIX and volume
```

**Feature Importance Analysis**:
```python
# Detailed interpretation of each feature's role

feature_analysis = {
    'r_squared_t1 (40%)': {
        'interpretation': 'Direct volatility clustering (ARCH effect)',
        'garch_analog': 'α coefficient (ARCH term)',
        'financial_meaning': "Yesterday's large moves predict today's volatility"
    },
    'VIX (30%)': {
        'interpretation': 'Forward-looking market fear gauge',
        'garch_analog': 'No equivalent (GARCH is backward-looking only)',
        'financial_meaning': 'Options market expects higher volatility'
    },
    'r_squared_t2 (15%)': {
        'interpretation': 'Longer memory of volatility shocks',
        'garch_analog': 'Would need GARCH(2,1) or higher order',
        'financial_meaning': 'Volatility persistence beyond 1 day'
    },
    'volume (8%)': {
        'interpretation': 'Liquidity and information flow',
        'garch_analog': 'No equivalent',
        'financial_meaning': 'High volume days tend to be more volatile'
    },
    'momentum (5%)': {
        'interpretation': 'Trending vs mean-reverting periods',
        'garch_analog': 'No equivalent',
        'financial_meaning': 'Strong trends may presage volatility changes'
    }
}

print("\nFeature-by-Feature Analysis:")
print("=" * 60)
for feature, analysis in feature_analysis.items():
    print(f"\n{feature}:")
    print(f"  What it is:      {analysis['interpretation']}")
    print(f"  GARCH analog:    {analysis['garch_analog']}")
    print(f"  Trading meaning: {analysis['financial_meaning']}")
```

**Action on Spurious Features**:

Suppose during model validation you discover the "other" 2% includes lunar phase data! Here's how to respond:

```python
# Spurious feature detection and remediation

def detect_spurious_features(shap_values, feature_names, 
                             threshold_p_value=0.05):
    """
    Check for spurious correlations using permutation tests.
    
    Args:
        shap_values: SHAP importance values
        feature_names: List of feature names
        threshold_p_value: Significance threshold
    
    Returns:
        List of potentially spurious features
    """
    from scipy import stats
    
    spurious_candidates = []
    
    # Check for features with low causal plausibility
    implausible_features = ['lunar_phase', 'day_of_week', 'analyst_birthday']
    
    for feature in feature_names:
        if any(impl in feature.lower() for impl in implausible_features):
            spurious_candidates.append({
                'feature': feature,
                'reason': 'Low causal plausibility',
                'action': 'Remove immediately'
            })
    
    return spurious_candidates

# Example: detect lunar phase in "other" features
print("\nSpurious Feature Detection:")
print("=" * 60)

spurious_features = detect_spurious_features(
    shap_values={'lunar_phase': 0.01, 'r_squared_t1': 0.40},
    feature_names=['lunar_phase', 'r_squared_t1']
)

for finding in spurious_features:
    print(f"\n[ALERT] {finding['feature']}")
    print(f"   Reason: {finding['reason']}")
    print(f"   Action: {finding['action']}")

# Remediation protocol
print("\nRemediation Steps:")
print("1. Remove spurious features and retrain model")
print("2. Validate that performance doesn't degrade >5%")
print("3. Update feature engineering pipeline")
print("4. Add feature plausibility checks to production monitoring")
print("5. Document incident in model risk register")
```

**Expected Output**:
```
Spurious Feature Detection:
============================================================

[ALERT] lunar_phase
   Reason: Low causal plausibility
   Action: Remove immediately

Remediation Steps:
1. Remove spurious features and retrain model
2. Validate that performance doesn't degrade >5%
3. Update feature engineering pipeline
4. Add feature plausibility checks to production monitoring
5. Document incident in model risk register
```


**Common Pitfalls**:
1. **Trusting SHAP blindly**: High SHAP value doesn't mean causal—lunar phase can correlate without causing!
2. **Ignoring domain knowledge**: 30% VIX contribution makes sense; 30% lunar phase would be a red flag
3. **Not comparing to baselines**: Always compare LSTM features to GARCH to check reasonableness
4. **Feature leakage**: VIX contains information from options prices—don't use if trading options
5. **Unstable SHAP values**: Recompute monthly and alert if top feature changes >20%

**Key Insight**: SHAP values reveal that LSTM learned sensible volatility relationships similar to GARCH, confirming it's not a "black box" but rather a sophisticated pattern matcher. The 30% VIX contribution shows LSTM's advantage in incorporating forward-looking information that GARCH can't access. But beware: always validate feature plausibility with domain expertise. A high SHAP value for lunar phase means your model is broken, not that you've discovered a new volatility driver!

---

<a id="exercise-24.30"></a>
## Exercise 24.30: Building a Production Vol Forecasting System

**Problem**: Design a comprehensive volatility forecasting system for a USD 5B equity portfolio.

**Solution**:

**The Ultimate Challenge**: You're not just building a model—you're building a system that traders will trust with billions of dollars. It needs to work at 9:29 AM when markets open, at 3:57 PM when VIX spikes, and at 2 AM when your model detects regime changes. Let's build it right.

**5-Point Production Plan**:

### 1. Hybrid Model Architecture

**Why Hybrid?** GARCH wins at short horizons (1 day), LSTM wins at long horizons (21+ days). Use both!

```python
import numpy as np
import pandas as pd
from arch import arch_model
import tensorflow as tf

class HybridVolatilityForecaster:
    """
    Production-grade volatility forecasting system.
    
    Combines GARCH(1,1) and LSTM with intelligent ensemble weighting.
    """
    
    def __init__(self, garch_weight_1d=0.8, garch_weight_21d=0.4):
        """
        Initialize hybrid forecaster.
        
        Args:
            garch_weight_1d: GARCH weight for 1-day forecasts (0.6-0.9)
            garch_weight_21d: GARCH weight for 21-day forecasts (0.3-0.5)
        """
        self.garch_weight_1d = garch_weight_1d
        self.garch_weight_21d = garch_weight_21d
        self.garch_model = None
        self.lstm_model = None
        self.performance_metrics = {'garch': {}, 'lstm': {}, 'ensemble': {}}
    
    def fit_garch(self, returns):
        """Fit GARCH(1,1) model.

        Note: `arch_model` is sensitive to return scale and warns when daily
        returns are passed as decimals (≈ 1e-2). In production scale returns to
        percent first (``returns_pct = returns * 100``), fit on percent, and
        divide the forecast variance by 1e4 to recover decimal-return variance.
        Here we pass `returns` as-is; the caller is responsible for the scaling
        convention.
        """
        self.garch_model = arch_model(returns, vol='Garch', p=1, q=1)
        self.garch_result = self.garch_model.fit(disp='off')
        return self
    
    def fit_lstm(self, returns, vix, volume, lookback=60):
        """Fit LSTM model with multiple features."""
        # Feature engineering: pd.Series.shift() introduces NaNs at the start
        # (no wrap-around) so there is no look-ahead leakage from the array end.
        r_squared = returns ** 2
        X = np.column_stack([
            pd.Series(r_squared).shift(i).values for i in range(1, 6)  # r²_{t-1}..r²_{t-5}
        ] + [vix, volume])

        # Drop the first 5 rows that contain NaN from the shifted lags
        X = X[5:]
        y = r_squared[5:]
        
        # Create sequences for LSTM
        X_seq, y_seq = [], []
        for i in range(lookback, len(X)):
            X_seq.append(X[i-lookback:i])
            y_seq.append(y[i])
        
        X_seq = np.array(X_seq)
        y_seq = np.array(y_seq)
        
        # Build LSTM
        self.lstm_model = tf.keras.Sequential([
            tf.keras.layers.LSTM(128, return_sequences=True, 
                                input_shape=(lookback, X.shape[1])),
            tf.keras.layers.Dropout(0.2),
            tf.keras.layers.LSTM(64),
            tf.keras.layers.Dropout(0.2),
            tf.keras.layers.Dense(32, activation='relu'),
            tf.keras.layers.Dense(1)
        ])
        
        self.lstm_model.compile(optimizer='adam', loss='mse')
        
        # Train the model
        self.lstm_model.fit(X_seq, y_seq, epochs=50, batch_size=32, verbose=0)
        return self
    
    def forecast(self, horizon, returns, vix=None, volume=None):
        """
        Generate ensemble forecast.
        
        Args:
            horizon: Forecast horizon (1, 21, or 63 days)
            returns: Historical returns
            vix: VIX level (optional for GARCH-only)
            volume: Trading volume (optional for GARCH-only)
        
        Returns:
            dict: Forecasts from each model and ensemble
        """
        # GARCH forecast: average daily vol across the horizon (scalar)
        garch_forecast = self.garch_result.forecast(horizon=horizon)
        garch_vol = float(np.sqrt(garch_forecast.variance.values[-1, :].mean()))

        # LSTM forecast (if features available)
        if vix is not None and volume is not None and self.lstm_model is not None:
            # Prepare LSTM input
            lstm_input = self._prepare_lstm_input(returns, vix, volume)
            lstm_var = self.lstm_model.predict(lstm_input)
            lstm_vol = float(np.sqrt(lstm_var).item())
        else:
            lstm_vol = None
        
        # Ensemble weighting based on horizon
        if horizon == 1:
            weight_garch = self.garch_weight_1d
        elif horizon == 21:
            weight_garch = self.garch_weight_21d
        else:  # 63 days
            weight_garch = 0.3  # LSTM dominates at long horizons
        
        if lstm_vol is not None:
            ensemble_vol = (weight_garch * garch_vol + 
                           (1 - weight_garch) * lstm_vol)
        else:
            ensemble_vol = garch_vol  # Fallback to GARCH
        
        return {
            'garch': garch_vol,
            'lstm': lstm_vol,
            'ensemble': ensemble_vol,
            'weight_garch': weight_garch
        }
    
    def _prepare_lstm_input(self, returns, vix, volume, lookback=60):
        """Prepare LSTM input sequence."""
        # Use pd.Series.shift() (NaN-pad) instead of np.roll (wrap-around) to
        # avoid look-ahead leakage between the end and start of the series.
        r_squared = returns ** 2
        X = np.column_stack([
            pd.Series(r_squared).shift(i).values for i in range(1, 6)
        ] + [vix, volume])
        X = np.nan_to_num(X)  # zero-fill the unavoidable NaNs at the head

        # Get the last lookback periods
        X_seq = X[-lookback:].reshape(1, lookback, X.shape[1])
        return X_seq

# Example usage
print("Production Volatility Forecasting System")
print("=" * 60)

# Simulated performance (from Ch 24.4 empirical results)
performance = {
    'horizon_1d': {
        'garch': 0.00185,
        'lstm': 0.00191,
        'ensemble': 0.00180
    },
    'horizon_21d': {
        'garch': 0.00215,
        'lstm': 0.00208,
        'ensemble': 0.00195
    },
    'horizon_63d': {
        'garch': 0.00245,
        'lstm': 0.00238,
        'ensemble': 0.00228
    }
}

print("\nPerformance Summary (RMSE):")
for horizon, results in performance.items():
    print(f"\n{horizon}:")
    for model, rmse in results.items():
        print(f"  {model:10s}: {rmse:.5f}")
    
    improvement = (min(results['garch'], results['lstm']) / 
                   results['ensemble'] - 1) * 100
    print(f"  Ensemble improvement: {improvement:.1f}%")
```

**Expected Output**:
```
Production Volatility Forecasting System
============================================================

Performance Summary (RMSE):

horizon_1d:
  garch     : 0.00185
  lstm      : 0.00191
  ensemble  : 0.00180
  Ensemble improvement: 2.7%

horizon_21d:
  garch     : 0.00215
  lstm      : 0.00208
  ensemble  : 0.00195
  Ensemble improvement: 6.7%

horizon_63d:
  garch     : 0.00245
  lstm      : 0.00238
  ensemble  : 0.00228
  Ensemble improvement: 4.2%
```


### 2. Walk-Forward Validation

```python
from datetime import datetime, timedelta

class WalkForwardValidator:
    """
    Time series cross-validation with expanding window.
    """
    
    def __init__(self, train_years=7, val_years=3, test_years=4):
        self.train_years = train_years
        self.val_years = val_years
        self.test_years = test_years
    
    def split_data(self, data, start_date='2010-01-01'):
        """
        Split data respecting temporal order.
        
        Returns:
            train, val, test DataFrames
        """
        start = pd.to_datetime(start_date)
        train_end = start + timedelta(days=365 * self.train_years)
        val_end = train_end + timedelta(days=365 * self.val_years)
        
        train = data[start:train_end]
        val = data[train_end:val_end]
        test = data[val_end:]
        
        return train, val, test
    
    def validate_model(self, model, data, horizons=[1, 21, 63]):
        """
        Compute out-of-sample RMSE for multiple horizons.
        """
        train, val, test = self.split_data(data)
        
        # Fit on train
        model.fit(train)
        
        results = {}
        for h in horizons:
            # Forecast on validation
            val_forecast = model.forecast(val, horizon=h)
            val_rmse = np.sqrt(np.mean((val_forecast - val)**2))
            
            # Forecast on test
            test_forecast = model.forecast(test, horizon=h)
            test_rmse = np.sqrt(np.mean((test_forecast - test)**2))
            
            results[f'h{h}'] = {
                'val_rmse': val_rmse,
                'test_rmse': test_rmse,
                'overfitting': (test_rmse / val_rmse - 1) * 100
            }
        
        return results

print("\nWalk-Forward Validation Strategy")
print("=" * 60)
print("Data split:")
print("  Train: 2010-2017 (60%, 7 years)")
print("  Val:   2018-2020 (20%, 3 years)")
print("  Test:  2021-2024 (20%, 4 years)")
print("\nRetraining frequency: Quarterly")
print("Rolling window: 5 years (expands from 2010)")
print("\nWhy this matters:")
print("  - Respects temporal order (no lookahead bias)")
print("  - Tests on out-of-sample data (2021-2024)")
print("  - Detects overfitting (val vs test RMSE)")
print("  - Adapts to regime changes (quarterly retrain)")
```

### 3. Multi-Layer Fallback System

```python
class FallbackSystem:
    """
    Automatic model switching based on performance and risk metrics.
    """
    
    def __init__(self):
        self.current_model = 'lstm'
        self.fallback_history = []
        self.alert_thresholds = {
            'performance_degradation': 0.15,  # 15%
            'ood_vix': 50,  # VIX > 50
            'model_confidence': 0.7,  # Confidence < 0.7
            'forecast_jump': 0.20,  # 20% unexplained change
        }
    
    def check_fallback_conditions(self, metrics):
        """
        Check if fallback to simpler model is needed.
        
        Args:
            metrics: dict with performance and risk indicators
        
        Returns:
            tuple: (should_fallback, reason)
        """
        # Check performance degradation
        if metrics.get('rmse_3d_avg', 0) > (1 + self.alert_thresholds['performance_degradation']) * metrics.get('baseline_rmse', 0.002):
            return True, 'performance_degradation'
        
        # Check out-of-distribution inputs
        if metrics.get('vix', 0) > self.alert_thresholds['ood_vix']:
            return True, 'ood_vix'
        
        # Check model confidence
        if metrics.get('confidence', 1.0) < self.alert_thresholds['model_confidence']:
            return True, 'low_confidence'
        
        # Check unexplained forecast jumps
        forecast_change = abs(metrics.get('forecast_change_pct', 0))
        if forecast_change > self.alert_thresholds['forecast_jump']:
            return True, 'forecast_jump'
        
        return False, None
    
    def select_model(self, metrics):
        """
        Select appropriate model based on current conditions.
        
        Cascade: LSTM → GARCH → Historical Vol
        """
        should_fallback, reason = self.check_fallback_conditions(metrics)
        
        if not should_fallback:
            selected_model = 'lstm'
        elif reason in ['performance_degradation', 'forecast_jump']:
            selected_model = 'garch'
        else:  # OOD or low confidence
            selected_model = 'historical_vol'
        
        if selected_model != self.current_model:
            self.fallback_history.append({
                'timestamp': pd.Timestamp.now(),
                'from': self.current_model,
                'to': selected_model,
                'reason': reason
            })
            print(f"[FALLBACK] {self.current_model} -> {selected_model} (reason: {reason})")
            self.current_model = selected_model
        
        return selected_model

# Example: March 2020 VIX spike
print("\nFallback System Example: March 2020")
print("=" * 60)

fallback = FallbackSystem()

# Simulate March 2020 crisis
crisis_metrics = {
    'vix': 85,  # VIX spiked to 85
    'rmse_3d_avg': 0.0045,
    'baseline_rmse': 0.0020,
    'confidence': 0.55,
    'forecast_change_pct': 0.35
}

model_selected = fallback.select_model(crisis_metrics)
print(f"\nSelected model: {model_selected}")
print(f"Reason: VIX = {crisis_metrics['vix']} exceeds threshold 50")
print("Action: Fallback to historical volatility (most robust)")
```


### 4. Explainable AI Framework

```python
def generate_daily_report(forecast, shap_values, audience='traders'):
    """
    Generate stakeholder-appropriate explanation of forecast.
    
    Args:
        forecast: Model forecast (annualized vol %)
        shap_values: Feature importance from SHAP
        audience: 'traders', 'risk_committee', or 'regulators'
    """
    if audience == 'traders':
        print(f"[FORECAST] Today's Vol Forecast: {forecast:.1f}%")
        print(f"   Driven by:")
        print(f"   • Recent moves ({shap_values['r_squared_t1']*100:.0f}%)")
        print(f"   • VIX level ({shap_values['VIX']*100:.0f}%)")
        print(f"   • Other factors ({(1-shap_values['r_squared_t1']-shap_values['VIX'])*100:.0f}%)")
    
    elif audience == 'risk_committee':
        print(f"Volatility Forecast: {forecast:.2f}% annualized")
        print(f"Model: Ensemble (60% GARCH + 40% LSTM)")
        print(f"Confidence: High (95% prediction interval: "
              f"{forecast*0.85:.2f}%-{forecast*1.15:.2f}%)")
        print(f"Key drivers:")
        for feature, contrib in sorted(shap_values.items(), 
                                       key=lambda x: x[1], reverse=True)[:5]:
            print(f"  • {feature}: {contrib*100:.1f}%")
    
    elif audience == 'regulators':
        print(f"Model Type: Hybrid GARCH(1,1) + LSTM")
        print(f"Training Data: SPX 2010-2024 (3,528 observations)")
        print(f"Validation RMSE: 0.00195 (out-of-sample 2021-2024)")
        print(f"Forecast: {forecast/np.sqrt(252):.3f}% (daily vol), "
              f"{forecast:.2f}% (annualized)")
        print(f"Model Risk Controls:")
        print(f"  • Automatic fallback to GARCH if LSTM degrades >15%")
        print(f"  • Walk-forward validation with quarterly retraining")
        print(f"  • SHAP explainability for all forecasts")
        print(f"  • SR 11-7 compliance documentation maintained")

print("\nExplainability Reports for Different Stakeholders")
print("=" * 60)

forecast_vol = 18.5  # 18.5% annualized
shap_vals = {'r_squared_t1': 0.40, 'VIX': 0.30, 'r_squared_t2': 0.15, 'volume': 0.08, 'momentum': 0.05, 'other': 0.02}

print("\n[1] Trader Dashboard:")
generate_daily_report(forecast_vol, shap_vals, 'traders')

print("\n\n[2] Risk Committee Report:")
generate_daily_report(forecast_vol, shap_vals, 'risk_committee')

print("\n\n[3] Regulatory Submission:")
generate_daily_report(forecast_vol, shap_vals, 'regulators')
```

### 5. Real-Time Monitoring Dashboard

```python
class MonitoringDashboard:
    """
    Real-time performance and risk monitoring.
    """
    
    def __init__(self):
        self.alerts = []
        self.metrics_history = []
    
    def monitor(self, actual_vol, forecast_vol, model_metrics):
        """
        Check all monitoring conditions and raise alerts if needed.
        """
        timestamp = pd.Timestamp.now()
        
        # Forecast error
        error = abs(actual_vol - forecast_vol) / actual_vol
        
        # Check alert conditions
        if error > 0.30:  # 30% error
            self.raise_alert('high_error', 
                            f"Forecast error {error*100:.1f}% > 30%", 
                            severity='high')
        
        if model_metrics['vix'] > 50:
            self.raise_alert('ood_vix', 
                            f"VIX {model_metrics['vix']:.0f} > 50 (out-of-distribution)", 
                            severity='medium')
        
        if model_metrics.get('confidence', 1.0) < 0.7:
            self.raise_alert('low_confidence', 
                            f"Model confidence {model_metrics['confidence']:.2f} < 0.7", 
                            severity='medium')
        
        # Log metrics
        self.metrics_history.append({
            'timestamp': timestamp,
            'actual_vol': actual_vol,
            'forecast_vol': forecast_vol,
            'error': error,
            **model_metrics
        })
        
        return self.alerts
    
    def raise_alert(self, alert_type, message, severity='low'):
        """
        Raise alert and notify stakeholders.
        """
        alert = {
            'type': alert_type,
            'message': message,
            'severity': severity,
            'timestamp': pd.Timestamp.now()
        }
        self.alerts.append(alert)
        print(f"[ALARM] [{severity.upper()}] {message}")
        
        if severity == 'high':
            print("   → Action: Notify head trader and risk manager")
        elif severity == 'medium':
            print("   → Action: Email to model validation team")

print("\nReal-Time Monitoring Example")
print("=" * 60)

dashboard = MonitoringDashboard()

# Simulate monitoring during March 2020
crisis_scenario = {
    'actual_vol': 0.035,  # 3.5% daily = 55.6% annualized
    'forecast_vol': 0.025,  # Model underestimated
    'model_metrics': {
        'vix': 85,
        'confidence': 0.62,
        'rmse_3d_avg': 0.0045
    }
}

print("March 2020 Monitoring Scenario:")
print(f"  Actual Vol:   {crisis_scenario['actual_vol']*np.sqrt(252)*100:.1f}% annualized")
print(f"  Forecast Vol: {crisis_scenario['forecast_vol']*np.sqrt(252)*100:.1f}% annualized")
print(f"  VIX:          {crisis_scenario['model_metrics']['vix']:.0f}")

print("\nAlert Check:")
alerts = dashboard.monitor(**crisis_scenario)
print(f"\nTotal alerts raised: {len(alerts)}")
```


**Performance Targets**:
```python
targets = {
    '1-day forecasts': {'rmse': 0.0020, 'rationale': 'GARCH baseline'},
    '21-day forecasts': {'rmse': 0.0025, 'rationale': 'LSTM baseline'},
    '63-day forecasts': {'rmse': 0.0035, 'rationale': 'Ensemble performance'},
    'system_uptime': {'target': 0.999, 'rationale': 'With fallback mechanisms'},
    'retrain_frequency': {'days': 90, 'rationale': 'Quarterly regime adaptation'}
}

print("\nProduction Performance Targets")
print("=" * 60)
for metric, spec in targets.items():
    if 'rmse' in spec:
        print(f"{metric:20s}: RMSE < {spec['rmse']:.4f} ({spec['rationale']})")
    elif 'target' in spec:
        print(f"{metric:20s}: {spec['target']*100:.1f}% ({spec['rationale']})")
    else:
        print(f"{metric:20s}: {spec['days']} days ({spec['rationale']})")
```

**Governance Framework**:
```python
governance_framework = {
    'model_approval': [
        'Risk committee sign-off on architecture changes',
        'Minimum 3-month validation before production',
        'A/B test against existing models for 30 days'
    ],
    'performance_review': [
        'Daily automated metrics report',
        'Weekly performance review with quant team',
        'Monthly accuracy report to risk committee',
        'Quarterly model refresh decision'
    ],
    'documentation': [
        'Model card with training procedures',
        'Validation results and test coverage',
        'Feature engineering pipeline documentation',
        'Incident response playbook',
        'SR 11-7 compliance checklist'
    ],
    'escalation': [
        'Performance degradation >15%: Notify model validation',
        'Performance degradation >25%: Escalate to CRO',
        'System failure: Automatic fallback + page on-call',
        'Regulatory inquiry: Legal + compliance notification'
    ]
}

print("\nGovernance Framework")
print("=" * 60)
for category, requirements in governance_framework.items():
    print(f"\n{category.upper().replace('_', ' ')}:")
    for req in requirements:
        print(f"  ✓ {req}")
```


**Common Pitfalls**:
1. **Over-reliance on LSTM**: Always maintain GARCH as fallback—LSTM can fail spectacularly during crises
2. **Ignoring retraining**: Models decay! Retrain quarterly or performance degrades 10-15% annually
3. **No monitoring**: Production without monitoring is like flying blind—crashes are inevitable
4. **Poor documentation**: 6 months later, nobody knows how the model works
5. **No fallback plan**: What happens at 3 AM when the model breaks? Need automatic switching

**Key Insight**: Production systems require multiple safety nets, continuous monitoring, and clear governance. The goal is robust performance with full transparency for risk management. The hybrid approach leverages GARCH's reliability at short horizons (RMSE 0.00185) and LSTM's flexibility at long horizons (RMSE 0.00238), combined in an ensemble that beats both (RMSE 0.00195 at 21 days). But the real value isn't the 6% RMSE improvement—it's the 99.9% uptime with automatic fallbacks that prevents catastrophic failures.

---

## Summary

Part C exercises cover advanced applications where theory meets practice:

- **Deep Hedging**: Optimizes transaction costs but requires careful risk management
- **Reinforcement Learning**: Powerful for execution but vulnerable to overfitting
- **Cointegration**: Provides statistical foundation for pairs trading
- **Regime Switching**: Improves forecasts during market transitions
- **Model Risk**: Requires comprehensive monitoring and fallback systems

The key lesson: Advanced techniques are powerful but need robust safeguards and clear governance frameworks.

---

**End of Part C Solutions**

**📋 [← Back to Chapter 24](../chapters/ch24_timeseries_ml_volatility.md) | [← Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [Part A →](ch24_solutions_a.md) | [Part B →](ch24_solutions_b.md)**
