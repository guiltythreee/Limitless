# Chapter 26 Solutions - Part B: Advanced Applications & Synthesis

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [← Chapter 26](../chapters/ch26_hedging_backtests_execution.md) | [Part A →](ch26_solutions_a.md) | [Part C →](ch26_solutions_c.md) | [Part D →](ch26_solutions_d.md)**

---
## Quick Navigation
<a id="exercise-11"></a>

Jump to exercise:
- [Exercise 11: Walk-Forward Design (see 26.5.1)](#exercise-11)
- [Exercise 12: Crisis Protocols (see 26.8.1)](#exercise-12)
- [Exercise 13: Constrained Hedging (see 26.7)](#exercise-13)
- [Exercise 14: VIX Hedge for Vega (see 26.6.1)](#exercise-14)

---


## Exercise 11: Walk-Forward Design (see 26.5.1)

### Problem
You're backtesting a hedging strategy from 2015-2024. Design a walk-forward test:

a) Propose a training/validation split that avoids look-ahead bias.  
b) Your strategy Sharpe ratio degrades from 1.8 (in-sample) to 1.2 (out-of-sample). Is this acceptable? What's the warning threshold?  
c) The 2020 COVID period is in your validation set. Your Sharpe drops to 0.3 in Q1 2020. Should you exclude this period or keep it? Defend your choice.

---

### Solution

#### (a) Walk-Forward Training/Validation Split

**🎯 Learning Objective**: Understand how to properly design backtests that simulate real-world trading conditions without falling into the trap of look-ahead bias.

**Intuition**: Walk-forward testing simulates how you would use the strategy in production. You train on historical data, then validate on future data you haven't seen. This prevents look-ahead bias—the cardinal sin of backtesting.

**What is Look-Ahead Bias?**
Look-ahead bias occurs when you use information from the future to make decisions in the past. For example:
- Using 2020 data to optimize parameters for 2019 performance
- Peeking at validation results while still tuning parameters
- Cherry-picking time periods that make your strategy look good

**The Data Split** [CONCEPT_ID: BACKTEST_001, BACKTEST_002]:

For 2015-2024 (10 years of data), a standard split is:

```
TRAINING PERIOD: 2015-2019 (5 years, ~1,260 trading days)
  - Use for: Parameter optimization, threshold calibration
  - Optimize: Rebalancing bands, hedging frequency, cost assumptions
  - Goal: Find parameters that maximize in-sample Sharpe

VALIDATION PERIOD: 2020-2024 (5 years, ~1,260 trading days)
  - Use for: Out-of-sample testing
  - Fixed parameters: Use only parameters learned from 2015-2019
  - Goal: Verify strategy works on unseen data
```

**Why 50/50 Split?**
- **Sufficient training data**: 5 years provides enough data for parameter estimation without overfitting
- **Robust validation**: 5 years of out-of-sample data tests strategy across different market regimes
- **Industry standard**: Most institutional backtests use 50/50 or 60/40 splits
- **Regulatory compliance**: Many risk frameworks require substantial out-of-sample periods

**Alternative: Expanding Window Walk-Forward** (More Realistic):

```
Iteration 1:
  Train: 2015-2017 (3 years, ~756 trading days)
  Validate: 2018-2019 (2 years, ~504 trading days)
  
Iteration 2:
  Train: 2015-2018 (4 years, ~1,008 days) ← expanding window
  Validate: 2019-2020 (2 years, ~504 days)
  
Iteration 3:
  Train: 2015-2019 (5 years, ~1,260 days)
  Validate: 2021-2022 (2 years, ~504 days)
  
... continue through 2024
```

**Why Expanding Window is More Realistic**:
In production, you don't throw away historical data. As new data arrives, you:
1. **Retrain on all available data** (expanding window)
2. **Update parameters** based on the full history
3. **Deploy the updated strategy** for the next period

This simulates the real-world process where:
- Risk managers update models monthly/quarterly
- New data improves parameter estimates
- You always use maximum available information

**Mathematical Framework**:

For each iteration $i$:
- Training period: $[t_0, t_i]$ where $t_0 = 2015$, $t_i$ increases
- Validation period: $[t_i, t_{i+1}]$ (typically 1-2 years)
- Parameters $\theta_i$ estimated on training data only
- Performance $P_i$ measured on validation data only

**Critical Rules to Avoid Look-Ahead Bias**:
1. **Never use future data**: Don't use 2020 parameters to test 2019 performance
2. **No overfitting**: Use at least 3-5 years for training to avoid fitting noise
3. **Independent validation**: Don't peek at validation results during training
4. **Fixed testing dates**: Don't cherry-pick periods that work well
5. **No data snooping**: Don't test multiple strategies and pick the best one

**Common Mistakes to Avoid**:
- ❌ Using future data for parameter optimization
- ❌ Testing multiple strategies and selecting the best performer
- ❌ Excluding periods where strategy performed poorly
- ❌ Using too short training periods (less than 3 years)
- ❌ Peeking at validation results while still tuning


---

#### (b) Sharpe Degradation Analysis

**🎯 Learning Objective**: Learn to interpret Sharpe ratio degradation and understand what constitutes acceptable vs. unacceptable performance degradation in backtesting.

**Given**: Sharpe_in = 1.8, Sharpe_out = 1.2

**What is Sharpe Degradation?**
Sharpe degradation measures how much worse your strategy performs out-of-sample compared to in-sample. It's a key indicator of overfitting.

**Degradation Calculation** [CONCEPT_ID: BACKTEST_003]:

$$
\text{Degradation} = \frac{\text{Sharpe}_{\text{in}} - \text{Sharpe}_{\text{out}}}{\text{Sharpe}_{\text{in}}} \times 100\\%
$$

$$
\text{Degradation} = \frac{1.8 - 1.2}{1.8} \times 100\\% = \frac{0.6}{1.8} \times 100\\% = 33.3\\%
$$

**Step-by-Step Calculation**:
1. **Calculate the difference**: 1.8 - 1.2 = 0.6
2. **Divide by in-sample Sharpe**: 0.6 ÷ 1.8 = 0.333
3. **Convert to percentage**: 0.333 × 100% = 33.3%

**Is This Acceptable?**

**Short answer**: **No, this is a red flag**. Degradation of 33% suggests significant overfitting.

**Industry Standards** [CONCEPT_ID: BACKTEST_004]:

```
Acceptable degradation: < 20%  (Good: strategy likely robust)
Warning threshold: 20-50%      (Concerning: investigate overfitting)
Rejection threshold: > 50%     (Bad: significant overfitting, don't deploy)
```

The 30% cutoff sometimes cited as auto-reject is a tight rule of thumb; industry practice (e.g., deflated Sharpe) treats 30-40% as a warning, not an automatic rejection. Your 33.3% degradation lands in the warning band — investigate, don't deploy as-is.

**Why These Thresholds Matter**:

```
EXPECTED DEGRADATION IN PRODUCTION:
  - Acceptable (< 20%): Strategy likely works; typical for robust models
  - Warning (20-50%): Some overfitting; tighten parameter optimization
  - Rejection (> 50%): Significant overfitting; don't deploy
  - Your case (33.3%): WARNING — investigate before deploying
```

**What Does 33% Degradation Mean in Practice?**

If you expected Sharpe of 1.8 in production based on backtests, you're likely to see:

**Return Impact**:
- **Expected Sharpe**: 1.8 (from backtest)
- **Actual Sharpe**: ~1.2 in production (33% worse)
- **Risk-adjusted return**: From 18% (1.8 × 10% vol) to 12% (1.2 × 10% vol)
- **Opportunity cost**: 33% reduction in risk-adjusted returns (18% → 12%)

**Risk Impact**:
- **Loss probability**: Under a Gaussian approximation, $P(\text{annual loss}) \approx \Phi(-\text{Sharpe})$, so Sharpe 1.8 → 1.2 raises the 1-year loss probability from ~3.6% to ~11.5% — roughly a 3× increase.
- **Drawdown risk**: Significantly higher maximum drawdown
- **Volatility**: Strategy becomes more volatile than expected

**Business Impact**:
- **Investor confidence**: Significantly eroded
- **AUM growth**: Slower asset gathering due to poor performance
- **Regulatory scrutiny**: Risk managers will question the strategy
- **Career risk**: Poor performance affects reputation

**Mathematical Interpretation**:

The Sharpe ratio degradation can be decomposed as:

$$
\text{Sharpe}_{\text{out}} = \text{Sharpe}_{\text{in}} \times (1 - \text{Degradation})
$$

For your case:

$$
1.2 = 1.8 \times (1 - 0.333) = 1.8 \times 0.667
$$

This means your out-of-sample performance is only 66.7% of your in-sample performance.

**Statistical Significance**:

To determine if this degradation is statistically significant, you can use a t-test:

$$
t = \frac{\text{Sharpe}_{\text{in}} - \text{Sharpe}_{\text{out}}}{\sqrt{\frac{\sigma_{\text{in}}^2}{n_{\text{in}}} + \frac{\sigma_{\text{out}}^2}{n_{\text{out}}}}}
$$

Where:
- $\sigma_{\text{in}}^2$ = variance of in-sample Sharpe
- $\sigma_{\text{out}}^2$ = variance of out-of-sample Sharpe
- $n_{\text{in}}, n_{\text{out}}$ = number of observations

**Historical Context**: Bailey et al. (2014) and related work warn that substantial out-of-sample degradation is a strong signal of overfitting and poor deployability.

**Root Causes of High Degradation**:

1. **Overfitting**: Too many parameters relative to data
2. **Data snooping**: Testing multiple strategies and picking the best
3. **Survivorship bias**: Using only successful historical periods
4. **Look-ahead bias**: Using future information in backtests
5. **Regime changes**: Market conditions changed between training and validation


**What to Do - Action Plan**:

1. **Immediate Actions**:
   - **Don't deploy**: Fix the overfitting before live trading
   - **Document the issue**: Create a risk report for stakeholders
   - **Stop parameter optimization**: No more tweaking until root cause is found

2. **Diagnostic Steps**:
   - **Reduce parameter complexity**: Use simpler models with fewer tuned parameters (e.g., 3 parameters instead of 10)
   - **Increase training period**: More data = less overfitting (use 7-10 years instead of 5)
   - **Add regularization**: Penalize complex models in optimization (L2 regularization on parameters)
   - **Bootstrap confidence intervals**: Are your Sharpe estimates stable? (Run 1000 bootstrap replications)

3. **Alternative Approaches**:
   - **Consider ensemble methods**: Multiple simple models often outperform one complex model
   - **Cross-validation**: Use k-fold cross-validation within training period
   - **Walk-forward analysis**: Test multiple time periods, not just one split

4. **If Degradation Persists**:
   - **Reduce position sizes**: Deploy with smaller capital allocation
   - **Add risk controls**: Implement stop-losses and position limits
   - **Consider alternative strategies**: This approach may not be viable

---

#### (c) COVID-19 Period in Validation Set

**🎯 Learning Objective**: Understand the critical importance of including crisis periods in backtesting and learn how to properly handle regime-dependent performance.

**The Choice**: Sharpe drops to 0.3 in Q1 2020. Should you exclude it?

**Short answer**: **Keep it. Never exclude crisis periods from validation.**

**Why Keep It: The Cassandra Principle**

> "If your strategy fails in a crisis, you need to know NOW, not in production when real money is at risk."

**What is the Cassandra Principle?**
Named after the Greek prophetess Cassandra, who could see the future but was never believed. In quantitative finance, it means: "If your backtest shows your strategy will fail in a crisis, believe it—don't ignore the warning signs."

**Arguments for Keeping Crisis Periods**:

1. **Regime-dependent performance is reality**: Your strategy will face crises in production
   - **2008 Financial Crisis**: Credit markets froze, correlations spiked
   - **2020 COVID-19**: Volatility exploded, liquidity dried up
   - **2022 Russia-Ukraine / Rate Hikes**: Central bank policy shifts, commodity shocks
   
2. **Crisis periods reveal vulnerabilities**:
   - **Stress tests**: If Sharpe = 0.3 in crisis, maybe it fails completely in extreme crisis
   - **Liquidity risk**: Can you hedge when spreads widen 5x?
   - **Model breakdown**: Does your attribution model work during regime changes?
   - **Correlation breakdown**: Do your diversification assumptions hold?

3. **Including crises improves strategy robustness**:
   - Forces you to add crisis protocols (Section 26.8)
   - Leads to regime-dependent hedging (VIX-based bands)
   - Identifies maximum tail risk exposures
   - Builds better risk management systems

4. **Excluding crises is unethical and dangerous**:
   - Cherry-picking favorable periods misleads stakeholders
   - Sets false expectations for risk-adjusted returns
   - Regulatory issues if you omit material risks
   - Violates fiduciary duty to investors

**Arguments for Excluding (and why they're wrong)**:

```
❌ "COVID was a 1-in-100 year event"
  → Response: We've had 3 major crises in 20 years (2008, 2020, 2022)
  → That's 15% of the time, not 1%!
  
❌ "It's not representative of normal markets"
  → Response: You need to survive ALL market conditions, not just favorable ones
  → Crisis periods are part of market reality
  
❌ "Other strategies also failed in 2020"
  → Response: That doesn't mean yours should fail too. Find what works.
  → Some strategies actually performed well in 2020
  
❌ "Sharpe is still positive (0.3 vs -0.5)"
  → Response: Sharpe of 0.3 barely compensates for risk; not acceptable
  → You need Sharpe > 0.5 to justify the risk
```

**The Proper Response - Use Crisis to Improve Strategy**:

Instead of excluding Q1 2020, **use it to improve your strategy**:

```
STEP 1: DIAGNOSE WHY SHARPE = 0.3
  - Transaction costs spiked (2 bps → 8 bps)
  - Rebalancing bands too wide (didn't hedge frequently enough)
  - Attribution model failed (cross-effects dominated)
  - Liquidity constraints prevented optimal hedging
  
STEP 2: FIX THE STRATEGY
  - Add crisis protocols (Section 26.8.1): VIX > 30 → tighten bands
  - Accept higher costs in crisis: 2-5x normal transaction costs OK
  - Add regime-dependent betas: Rate-credit beta flipped to negative
  - Implement dynamic position sizing based on volatility
  
STEP 3: RE-TEST
  - Walk-forward with fixed split including COVID period
  - Target: Sharpe > 0.5 even in crisis (acceptable vs 0.3)
  - If still fails, consider position size reduction in crisis
```

**Multi-Regime Testing Framework**:

Report performance across regimes to understand strategy behavior:

```
OVERALL (2015-2024):
  Sharpe: 1.2
  Max DD: -12%
  
BY REGIME:
  Bull market (VIX < 20): Sharpe = 1.8 ✓
  Elevated vol (VIX 20-30): Sharpe = 1.1 ✓
  Crisis (VIX ≥ 30): Sharpe = 0.3 ⚠️ ← RED FLAG
  
ACTION REQUIRED: Add crisis protocols; target Sharpe > 0.5 in crisis
```

**Mathematical Framework for Regime Analysis**:

Define regime-dependent performance as:

$$
\text{Sharpe}_{\text{regime}} = \frac{\mu_{\text{regime}}}{\sigma_{\text{regime}}}
$$

Where:
- $\mu_{\text{regime}}$ = mean return in that regime
- $\sigma_{\text{regime}}$ = volatility in that regime

**Regime Classification**:
- **Bull Market**: VIX < 20, low volatility, trending markets
- **Elevated Vol**: VIX 20-30, moderate stress, mean-reverting
- **Crisis**: VIX ≥ 30, high stress, regime change

**Real Trading Desk Example**:

> "We tested our hedging strategy from 2010-2024. In 2020, Sharpe dropped from 1.8 to 0.45. We didn't exclude it—we rebuilt the strategy with crisis protocols. The new strategy has Sharpe of 1.6 overall and 0.9 in crisis. That's the difference between acceptable and unacceptable." — Hedge Fund Risk Manager, Options Desk

**What This Example Teaches Us**:
1. **Don't hide from bad performance** - use it to improve
2. **Crisis protocols work** - they can significantly improve crisis performance
3. **Overall performance can improve** - better crisis handling helps overall Sharpe
4. **Transparency builds trust** - being honest about weaknesses builds credibility

**Regulatory and Risk Management Perspective**:

**Basel III Requirements**:
- Stress testing must include crisis periods
- VaR models must account for regime changes
- Liquidity risk must be tested under stress

**SEC Requirements** (for registered advisors):
- Performance reporting must include all periods
- Risk disclosures must mention crisis performance
- Client communications must be accurate and complete

**Best Practices for Crisis Periods**:

1. **Document everything**: Record why performance was poor
2. **Analyze root causes**: Don't just accept poor performance
3. **Implement fixes**: Use crisis periods to improve strategy
4. **Test thoroughly**: Re-test after implementing crisis protocols
5. **Communicate clearly**: Be transparent with stakeholders

**Final Verdict**: 
- **KEEP Q1 2020** in your validation set
- Use it to identify and fix weaknesses
- Target Sharpe > 0.5 in crisis before deployment
- Report performance by regime, not just overall
- Remember: Crisis periods are not bugs—they're features of market reality

---

<a id="exercise-12"></a>

## Exercise 12: Crisis Protocols (see 26.8.1)

### Problem
Your portfolio is delta-hedged daily under normal conditions. VIX jumps from 15 to 45 overnight.

a) What changes would you make to your hedging frequency? Why?  
b) Transaction costs spike from 2 bps to 8 bps. Rebalancing bands typically widen or narrow in crisis? What's the competing tension?  
c) Two pairs of correlations move at the same time: (i) two assets you held as **diversifiers** (normally $\rho \approx 0.10$) jump to $\rho \approx 0.95$; (ii) a **proxy hedge**'s correlation with what it's hedging (normally $\rho \approx 0.85$) drops to $0.40$. Per §26.8.3, these are *different* problems with different fixes — name each one and describe what you'd do.

---

### Solution

#### (a) Hedging Frequency Changes

**🎯 Learning Objective**: Understand how to adapt hedging protocols during market stress and learn the mathematical relationship between volatility and hedging frequency.

**Given**: Normal = daily rebalancing. VIX: 15 → 45 (tripled in one night).

**What is VIX?**
VIX (Volatility Index) measures the market's expectation of 30-day volatility. It's often called the "fear gauge" because it spikes during market stress.

**Intuition**: When volatility triples, your Greeks are changing much faster. Daily rebalancing won't cut it—you're exposing yourself to massive delta drift.

**The Regime Classification** [Section 26.8.1]:

```
VIX = 15: NORMAL regime
  - Threshold: |Δ drift| > 0.05
  - Frequency: Daily rebalancing
  - Risk level: Low
  
VIX = 45: CRISIS regime (≥ 30)
  - Threshold: |Δ drift| > 0.02 (60% reduction ≈ 2.5× tighter band;
                                 vol scaling alone would suggest 3×)
  - Frequency: HOURLY rebalancing ← ACTIVATE EMERGENCY PROTOCOLS
  - Accept: 2-5x normal transaction costs
  - Risk level: High
```

**What Changes and Why**:

1. **Tighten rebalancing bands to ~40% of normal width (≈ 2.5× tighter)**:
   - Normal: |Δ drift| > 0.05 → hedge
   - Crisis: |Δ drift| > 0.02 → hedge
   - **Why**: Delta changes 3x faster (proportional to vol). Bands must tighten to keep tracking error roughly constant; the 2.5× tightening here is somewhat less than the 3× vol scaling would imply, and is paired with the frequency change below.

2. **Increase frequency to hourly**:
   - Normal: Rebalance 1x per day (at close)
   - Crisis: Rebalance every hour (continuous monitoring)
   - **Why**: With VIX at 45, a ~1% move in 1 hour is now in the 1-σ range (vs ~0.4% in calm markets). Daily hedging leaves you with the overnight gap plus 6.5 hours of intraday drift.

3. **Accept higher transaction costs**:
   - Normal: 2 bps (target < 5 bps)
   - Crisis: 8-10 bps (acceptable, saves capital preservation)
   - **Why**: Risk of not hedging > cost of hedging. Cost is insurance premium.

**Mathematical Justification**:

Let me walk you through why we need hourly hedging when VIX triples.

**Understanding VIX and Volatility**:
- VIX = 45 means the market expects **45% annualized volatility** over the next 30 days
- This is a **tripling** from VIX = 15 (15% annualized vol)
- Higher volatility means larger price moves, which means delta changes faster

**Step 1: Convert annualized volatility to hourly volatility**

First, convert VIX to daily volatility:

$$
\sigma_{\text{daily}} = \frac{\text{VIX}}{100\sqrt{252}} = \frac{45}{100\sqrt{252}} = \frac{0.45}{\sqrt{252}} = 0.0283 \text{ (2.83\\% per day)}
$$

Then convert daily vol to hourly vol (assuming 6.5 trading hours per day):

$$
\sigma_{\text{hour}} = \frac{\sigma_{\text{daily}}}{\sqrt{6.5}} = \frac{0.0283}{\sqrt{6.5}} = \frac{0.0283}{2.55} = 0.0111 \text{ (1.11\\% per hour)}
$$

**Step 2: Calculate expected price move per hour**

If SPX = 4,000 (USD index level), the expected 1-standard-deviation move per hour is:

$$
\Delta S_{\text{hour}} = S \times \sigma_{\text{hour}} = 4{,}000 \times 0.0111 = 44.4 \text{ USD}
$$

**Interpretation**: In one hour, SPX is expected to move ±USD 44 (1 std dev).

**Step 3: Calculate delta drift from gamma**

Delta changes due to gamma as the underlying moves. Let Γ be your portfolio gamma, measured as change in delta per USD 1 move in the underlying. A simple approximation over one hour is:

$$
\Delta\delta \approx \Gamma \times \Delta S
$$

For example, if Γ = 0.0001 per dollar and SPX moves USD 44:

$$
\Delta\delta \approx 0.0001 \times 44 = 0.0044 \text{ (delta changes by 0.0044)}
$$

For a USD 50M portfolio, this delta drift represents:

$$
\text{Position drift} \approx 0.0044 \times 50{,}000{,}000 = 220{,}000 \text{ USD of notional exposure}
$$

**Step 4: Cumulative drift with daily hedging**

If you only hedge once per day (at market close), drift accumulates over 6.5 trading hours. Because hourly price moves are (to first order) **independent and identically distributed**, their *variances* add, not their standard deviations. The cumulative 1-σ drift is therefore:

$$
\text{Cumulative 1-}\sigma\text{ drift} \approx 220{,}000 \times \sqrt{6.5} \approx 220{,}000 \times 2.55 \approx 561{,}000 \text{ USD}
$$

(Naively adding 6.5 hours of drift would give ≈ \$1.43M, but that double-counts: independent shocks don't add in standard deviations.)

**Step 5: Compare to tracking error budget**

With a USD 50M portfolio and 0.5% tracking error target:

$$
\text{TE Budget} = 50{,}000{,}000 \times 0.005 = 250{,}000 \text{ USD}
$$

Cumulative drift of ≈ \$561K still exceeds the \$250K budget, **blowing through it by roughly 2.3×** — large enough to demand intraday rebalancing, even after correcting for the √-time scaling.

**The Solution**: Hourly rebalancing keeps drift per period at ~USD 220K, which is closer to your budget.

**Why This Matters**:
1. **VIX tripled** (15 → 45), so volatility tripled
2. **Delta drift scales with vol**, so drift also increased ~3x
3. **Bands must tighten** to maintain same risk level
4. **Frequency must increase** to catch drift before it accumulates

**The Action Plan**:

```
REGIME CHANGE DETECTED: VIX: 15 → 45

Immediate Actions (within 15 minutes):
  ✓ Escalate to risk committee
  ✓ Activate crisis protocols
  ✓ Tighten bands: 0.05 → 0.02
  ✓ Schedule hourly rebalancing
  ✓ Accept 2-5x transaction costs
  
Monitoring:
  ✓ Check VIX every 15 minutes
  ✓ Monitor delta drift every hour
  ✓ Alert if delta drift > 0.02
  ✓ Emergency meeting if VIX > 50
```

**Why This Works**:
1. **Faster response**: Hourly hedging catches delta changes before they accumulate
2. **Tighter control**: Smaller bands prevent large tracking errors
3. **Cost-benefit**: Higher costs are justified by risk reduction
4. **Scalable**: Protocol can be adjusted based on VIX level

**Common Mistakes to Avoid**:
- ❌ Waiting too long to activate crisis protocols
- ❌ Not tightening bands enough (leaving too much drift)
- ❌ Focusing only on costs (ignoring risk)
- ❌ Not having clear escalation procedures


---

#### (b) Rebalancing Bands in Crisis: Widen or Narrow?

**🎯 Learning Objective**: Understand the fundamental tension between risk management and cost control during market stress, and learn how to make the right trade-offs.

**The Core Question**: When transaction costs spike 4x, should you hedge more or less frequently?

**The Tension**:

```
DANGER OF NOT HEDGING:
  - VIX jumped 3x → vol risk exploded
  - Variance of unhedged price moves (σ²) rises ~9× (3²);
    full gamma-PnL variance scales as σ⁴, i.e. ~81× at fixed Γ
  - Delta drift 3x faster
  → NARROW bands to reduce risk

COST OF HEDGING:
  - Transaction costs: 2 bps → 8 bps (4x)
  - More frequent hedging = higher total costs
  → WIDEN bands to save costs
```

**The Answer**: **NARROW bands** (tighter thresholds). Risk > cost in crisis.

**Why Narrow Bands Win**:

1. **Risk dominates in crisis**:
   - Tracking error budget: 0.5% normal → 0.2% crisis (≈ 2.5× tighter)
   - Cost of tracking error: P&L leakage, capital risk, regulatory scrutiny
   - One bad hedge in crisis can blow through your risk budget

2. **Cost increase is acceptable**:
   - 2 bps → 8 bps per hedge
   - But frequency increases from 1x daily → 6x daily (hourly)
   - Total cost: 1 trade × 2 bps = 2 bps/day (normal)
   - vs 6 trades × 8 bps = 48 bps/day (crisis)
   
   **That's 24x higher!** But it's the price of survival.

3. **Benefit-cost ratio**:
   - Normal: Risk ≈ costs (balanced)
   - Crisis: Risk >>> costs (risk dominates)
   - **Accept costs as insurance premium**

**Mathematical Framework**:

**Risk-Cost Trade-off Function**:

$$
\text{Total Cost} = \text{Frequency} \times \text{Cost per Hedge} \times \text{Band Width}
$$

**Risk Function**:

$$
\text{Risk} = \text{Delta Drift} \times \text{Time between Hedges} \times \text{Volatility}
$$

**In Crisis**:
- Volatility increases 3x
- Delta drift increases 3x
- Variance of unhedged moves (σ²) increases 9x; gamma-PnL variance (σ⁴) up to 81×
- Cost increases 4x
- **Risk increase (variance ×9) > Cost increase (×4)**

**The Competing Tension Breakdown**:

| Factor | Tension Direction | Dominance | Why |
|--------|------------------|-----------|-----|
| Delta drift speed | → NARROW | Dominates | 3x faster drift requires 3x tighter bands |
| Tracking error budget | → NARROW | Dominates | Crisis = tighter risk tolerance |
| Transaction costs | → WIDEN | Loses | 4x cost increase < 9x risk increase |
| Liquidity concerns | → WIDEN | Consider secondary | May limit execution, but risk still dominates |

**Net Decision**: **NARROW bands** (risk wins). But monitor both.

**Example Calculation**:

**Normal regime (VIX < 20)**:
```
Band width: 0.05
Hedges per day: 1
Cost per hedge: 2 bps
Total daily cost: 2 bps
Tracking error: 0.5% (within budget)
Risk level: Low
```

**Crisis regime (VIX ≥ 30)**:
```
Band width: 0.02 (≈ 2.5× tighter than normal)
Hedges per day: 6 (hourly)
Cost per hedge: 8 bps
Total daily cost: 48 bps
Tracking error: 0.2% (held below the 0.5% normal budget)
Risk level: High (but controlled)
```

**The Trade-Off Analysis**:
- **Total costs**: 24x higher in crisis (unavoidable)
- **Tracking error**: Better in crisis (0.2% vs 0.5%)
- **Risk reduction**: ≈ 2.5× tighter tracking-error envelope (matches band-width ratio)
- **Cost increase**: 24x higher costs
- **Net benefit**: Risk reduction > Cost increase

**Why This Makes Sense**:

1. **Risk scales polynomially** (variance ∝ σ²; gamma-PnL variance ∝ σ⁴): Small tracking errors compound quickly in crisis
2. **Costs are linear**: Higher costs are predictable and manageable
3. **Regulatory pressure**: Crisis periods attract more scrutiny
4. **Capital preservation**: Better to pay higher costs than lose capital

**Real Trading Desk Wisdom**:

> "In March 2020, I watched a desk widen bands to save costs. They saved USD 50K in transaction costs. Then they lost USD 2.5M from delta drift in a single day. That trade-off doesn't make sense. In crisis, risk management trumps cost control. Accept the costs or reduce positions." — Head of Options Trading

**What This Teaches Us**:
1. **Risk management is paramount** in crisis
2. **Costs are secondary** to capital preservation
3. **Short-term thinking** (saving costs) can lead to long-term losses
4. **Experience matters** - senior traders know this intuitively

**Alternative Approaches**:

If costs are truly prohibitive:
1. **Reduce position sizes**: Smaller positions = less hedging needed
2. **Use different instruments**: Maybe futures are cheaper than options
3. **Accept higher tracking error**: But document the decision
4. **Stop trading**: Sometimes the best trade is no trade


---

#### (c) Two Different Correlation Shifts — Two Different Problems

**🎯 Learning Objective**: Understand that crisis-period correlation moves split into two distinct failure modes — **diversification failure** and **hedge-basis breakdown** — and that they require *different* remedies, per §26.8.3.

The exercise gives two simultaneous shifts:
- **(i) Diversification failure**: two assets you treated as **diversifiers** (low normal correlation, here illustrated with $\rho$ moving up to $0.95$) suddenly co-move. The aggregate VaR/ES of the long book is much larger than the bottom-up sum suggests.
- **(ii) Hedge-basis breakdown**: a **proxy hedge**'s correlation with the position it is supposed to offset *drops* (here $0.85 \to 0.40$). The hedge no longer cancels the underlying risk; residual exposure is now live.

These are *opposite-signed* moves with respect to what you want: case (i) is "things that were independent now move together"; case (ii) is "things that were supposed to move together now don't". The fixes are not the same — don't lump them.

##### Case (i): Diversification Failure (worked example: ρ rising to 0.95)

**What is Correlation Risk?**
Correlation risk is the risk that assets that normally move independently will move together during market stress, destroying diversification benefits.

**Intuition**: Your diversification benefits evaporate. Assets that usually move independently now move together. Your "hedged" portfolio is actually exposed.

Below we use $\rho: 0.60 \to 0.95$ for the worked numbers (a common stress-test pairing); the qualitative conclusions are identical for the $0.10 \to 0.95$ shift stated in the exercise — the diversification benefit just collapses from a larger starting point.

**The Mathematical Framework**:

**Portfolio variance with two assets**:

$$
\sigma_p^2 = w_1^2 \sigma_1^2 + w_2^2 \sigma_2^2 + 2 w_1 w_2 \rho \sigma_1 \sigma_2
$$

Where:
- $w_1, w_2$ = portfolio weights (assume 50/50)
- $\sigma_1, \sigma_2$ = individual asset volatilities (assume 30% each)
- $\rho$ = correlation coefficient

**Step-by-Step Calculation**:

**Normal regime (ρ = 0.60)**:

$$
\sigma_p^2 = 0.5^2 \times 0.30^2 + 0.5^2 \times 0.30^2 + 2 \times 0.5 \times 0.5 \times 0.60 \times 0.30 \times 0.30
$$

$$
\sigma_p^2 = 0.0225 + 0.0225 + 0.027 = 0.072
$$

$$
\sigma_p = \sqrt{0.072} = 0.268 \text{ (26.8\\%)}
$$

**Crisis regime (ρ = 0.95)**:

$$
\sigma_p^2 = 0.0225 + 0.0225 + 2 \times 0.5 \times 0.5 \times 0.95 \times 0.30 \times 0.30
$$

$$
\sigma_p^2 = 0.0225 + 0.0225 + 0.04275 = 0.08775
$$

$$
\sigma_p = \sqrt{0.08775} = 0.296 \text{ (29.6\\%)}
$$

**Portfolio volatility increases from 26.8% to 29.6% (~10% relative)** even though individual asset vols didn't change!

**What This Means**:
- **Individual assets**: Still 30% vol each
- **Portfolio vol**: Rises from 26.8% to 29.6%
- **Diversification benefit**: Lost due to correlation spike

**Impact on Diversification**:

A useful summary statistic is the **vol reduction from diversification** relative to the equal-weighted average vol of the components:

$$
\text{vol reduction} = 1 - \frac{\sigma_p}{\bar\sigma}, \quad \bar\sigma = \tfrac{1}{2}(\sigma_1 + \sigma_2)
$$

For our 50/50, $\sigma_1 = \sigma_2 = 30\\%$ example, $\bar\sigma = 0.30$, so:

- **Normal ($\rho = 0.60$)**: $1 - 0.268/0.30 \approx 0.107$, i.e. ~11% vol reduction
- **Crisis ($\rho = 0.95$)**: $1 - 0.296/0.30 \approx 0.013$, i.e. ~1% vol reduction

i.e. the diversification benefit collapses by roughly 10× when correlations spike.

**The Diversification Assumptions Breakdown** (effective $N$ via $N_{\text{eff}} = \frac{N}{1+(N-1)\rho}$ for $N=2$):

| Assumption | Normal (ρ=0.60) | Crisis (ρ=0.95) | Impact |
|------------|-----------------|-----------------|--------|
| Effective number of independent assets | 1.25 | 1.03 | ~18% of effective assets lost |
| Portfolio vol reduction | ≈11% | ≈1% | **~90% of benefit gone** |
| VaR assumption | Diversified | Concentrated | **VaR underestimates risk** |

**Why This Happens in Crisis**:

1. **Flight to quality**: All risky assets sell off together
2. **Liquidity crunch**: Market makers pull back, correlations spike
3. **Risk-off sentiment**: Investors treat all risk assets similarly
4. **Central bank actions**: Policy responses affect all assets
5. **Margin calls**: Forced selling creates correlation

**Example: Multi-Asset Portfolio**:

**Portfolio**: SPX options hedged with SPX futures + VIX futures + Treasuries

Under a Gaussian-VaR approximation, $\mathrm{VaR} \propto \sigma_p$, so the same correlation move that raises $\sigma_p$ by the factor $\sigma_p^{\text{crisis}}/\sigma_p^{\text{normal}}$ scales VaR by the same factor. Qualitatively:

- **Normal regime ($\rho \approx 0.60$ across assets)**: meaningful diversification benefit; VaR sits comfortably inside risk limits.
- **Crisis regime ($\rho \approx 0.95$)**: the diversification benefit nearly disappears; the same dollar exposure now produces a meaningfully larger VaR — **correlation alone typically lifts VaR by 10–30%**, and in true stress (e.g., March 2020) when individual vols *also* spike the combined effect can be **100%+**, easily pushing through a previously-comfortable risk limit.

The key qualitative message: don't size positions to historical $\rho$ if your crisis stress test uses $\rho = 0.95$.

**What This Teaches Us**:

1. **Regime-dependent correlations**: Can't use historical ρ in crisis. Need dynamic correlation models.
2. **VaR models break down**: Static VaR can rise meaningfully in crisis — typically 10–30% from correlation alone; when individual vols *also* spike (e.g., March 2020), the combined effect can be 100%+
3. **Hedges become ineffective**: Your hedges move with your positions (portfolio correlation → 0.95)
4. **Need regime detection**: Update correlations in real-time (monitor 30-day rolling ρ)
5. **Stress test regularly**: Assume ρ → 0.95 in crisis stress tests, not historical ρ

**Mathematical Models for Dynamic Correlations**:

**DCC-GARCH Model**:

$$
Q_t = (1 - \alpha - \beta) \bar{Q} + \alpha \epsilon_{t-1} \epsilon_{t-1}' + \beta Q_{t-1}
$$

**Rolling Correlation**:

$$
\rho_{t,T} = \frac{\sum_{i=t-T+1}^t (r_{1,i} - \bar{r}_1)(r_{2,i} - \bar{r}_2)}{\sqrt{\sum_{i=t-T+1}^t (r_{1,i} - \bar{r}_1)^2 \sum_{i=t-T+1}^t (r_{2,i} - \bar{r}_2)^2}}
$$

**The Response**:

```
REGIME CHANGE: Correlation spiked from 0.60 → 0.95

Immediate Actions:
  1. Recalculate VaR using ρ = 0.95 (crisis correlations)
  2. Check if VaR exceeds limits
  3. If yes, reduce positions by 30-40%
  4. Alert risk committee: Diversification failed
  
System Update:
  5. Add regime-dependent correlation estimates
  6. Monitor correlation in real-time
  7. Auto-reduce positions if ρ > 0.90
  8. Stress test with ρ = 0.99 (worst case)
```

**Real Example**: March 2020

> "On March 9, 2020, our multi-asset portfolio showed VaR of USD 2.1M using normal correlations. But correlations spiked to 0.92. When we recalculated VaR with crisis correlations, it was USD 4.8M—2.3x higher. We had to reduce positions by 45% immediately. Our diversification assumptions were completely wrong." — Risk Manager, Multi-Asset Desk

**What This Example Teaches Us**:
1. **Correlation risk is real** - it can double your VaR overnight
2. **Static models fail** - you need dynamic correlation models
3. **Risk management matters** - having protocols saved the day
4. **Communication is key** - alerting the risk committee quickly

##### Case (ii): Hedge-Basis Breakdown (ρ_hedge,underlying: 0.85 → 0.40)

The second shift is structurally different. Here the relevant correlation is between a **proxy hedge** and the position it is supposed to offset, and the move is in the *wrong* direction — the hedge is *supposed* to co-move (high $\rho$) with the underlying. A drop from $0.85$ to $0.40$ means the hedge has substantially **decoupled** from what it is hedging.

**Why this is not a diversification problem.** $\rho \to 1$ on a diversifier **hurts** you (no offset across the book). $\rho \to 0$ on a hedge **also** hurts you, but for a different reason — it leaves you with **residual delta / vega / skew exposure that the hedge was supposed to remove**. The aggregate-VaR fix from case (i) doesn't address the broken hedge; conversely, swapping in a more direct hedge doesn't help the diversifier book.

**Detection signals** (per §26.8.3):
- Regression $\beta$ of position P&L on hedge instrument drifts beyond a pre-set $|\Delta\beta|$ threshold;
- Regression $R^2$ collapses below ~0.5;
- Or worse: the sign of $\beta$ flips.

**Remedy (proxy-hedge case)**:
1. **Reduce reliance on the proxy.** Stop sizing as if the hedge were still effective; haircut the assumed hedge ratio toward zero until it stabilises.
2. **Switch to a more direct instrument if one is available** (e.g., hedge the actual basis-defining instrument rather than a correlated proxy).
3. **Re-estimate the hedge ratio on a shorter window**; if it does not stabilise across multiple stress windows, **de-risk** rather than recalibrate aggressively to a moving target.
4. **Widen residual-risk limits and flag hedge effectiveness in daily attribution** — be explicit that the proxy is no longer pulling its weight.
5. **Accept a higher tracking error** until you can put on a direct hedge, or **reduce the underlying exposure** so the residual risk fits inside your tolerance.

In one sentence: *case (i) is fixed on the long book (de-risk co-moving positions); case (ii) is fixed on the hedge side (stop trusting the proxy)*. Mislabelling them and applying the wrong fix is the classic §26.8.3 mistake.

**Best Practices for Correlation Risk**:

1. **Monitor correlations daily**: Use rolling 30-day correlations
2. **Stress test regularly**: Assume ρ = 0.95 in stress tests
3. **Use dynamic models**: DCC-GARCH, regime-switching models
4. **Have protocols**: Clear procedures for correlation spikes
5. **Diversify across regimes**: Don't rely on one type of diversification


---

<a id="exercise-13"></a>
## Exercise 13: Constrained Hedging (see 26.7)

### Problem
You want to hedge Δ = -USD 5M notional, but face constraints:

- Position limit: Max USD 3M in SPX futures
- Margin limit: Max USD 1.5M initial margin
- Liquidity constraint: Max 10% of ADV per day

a) Can you fully hedge using only SPX futures if each contract is USD 200K notional?  
b) Propose a multi-instrument hedge using SPX futures (USD 3M) + SPY ETF + SPX options. What's the trade-off?  
c) If you can't fully hedge, what is your residual tracking error? Is this acceptable for a risk manager?

---

### Solution

#### (a) Can You Fully Hedge with SPX Futures?

**🎯 Learning Objective**: Learn how to analyze hedging constraints and understand when you need multi-instrument hedging strategies.

**Given**: Need to hedge Δ = -USD 5M notional

**What are Hedging Constraints?**
Hedging constraints are limits imposed by risk management, regulatory requirements, or operational considerations that prevent you from using your preferred hedging instrument.

**SPX Futures Contract Details**:
- **Notional per contract**: USD 200K
- **Delta per contract**: ≈ 1.0 (one contract ≈ 1 share × USD 200K)
- **Margin requirement**: ~15% of notional
- **Liquidity**: Very high (ADV ≈ USD 50B)

**Step 1: Calculate Required Contracts**

**Required contracts for full hedge**:

$$
\text{Contracts needed} = \frac{|\Delta|}{\text{Contract notional}} = \frac{5 \text{ M USD}}{200 \text{ K USD}} = 25 \text{ contracts}
$$

**Step 2: Calculate Total Notional**

$$
\text{Total notional} = 25 \text{ contracts} \times 200 \text{ K USD} = 5 \text{ M USD}
$$

**Step 3: Check Each Constraint**

**Constraint Analysis Table**:

| Constraint | Limit | Required | Status | Impact |
|------------|-------|----------|--------|--------|
| Position limit | USD 3M | USD 5M | **❌ VIOLATION** | Exceeds by USD 2M |
| Margin limit | USD 1.5M | USD 750K | ✅ OK | Well within limit |
| Liquidity | 10% ADV | 0.01% | ✅ OK | Well within limit |

**Detailed Analysis**:

**Position Limit Check**:
- **Required**: USD 5M notional
- **Allowed**: USD 3M notional
- **Gap**: USD 2M shortfall
- **Verdict**: **CANNOT fully hedge with SPX futures alone**

**Margin Check** (assuming 15% margin requirement):
- **Required margin**: USD 5M × 15% = USD 750K
- **Available margin**: USD 1.5M
- **Surplus**: USD 750K available
- **Verdict**: **Margin is sufficient**, but position limit prevents it

**Liquidity Check** (assuming SPX futures ADV = USD 50B):
- **Required notional**: USD 5M
- **ADV participation**: USD 5M / USD 50B = 0.01%
- **Limit**: 10% of ADV
- **Verdict**: **Liquidity is not a constraint**

**Why Position Limits Exist**:
1. **Risk management**: Limits exposure to any single instrument
2. **Regulatory requirements**: Basel III, Dodd-Frank limits
3. **Operational limits**: Trading desk capacity
4. **Concentration risk**: Avoid over-reliance on one hedge

**Answer**: **NO, you cannot fully hedge** using only SPX futures. Position limit caps you at USD 3M maximum, leaving USD 2M unhedged.

**What This Means**:
- **60% hedged**: USD 3M out of USD 5M (60% hedge ratio)
- **40% unhedged**: USD 2M residual delta exposure
- **Risk**: Significant unhedged exposure remains

---

#### (b) Multi-Instrument Hedge Design

**🎯 Learning Objective**: Learn how to design multi-instrument hedging strategies when single-instrument hedging is constrained, and understand the trade-offs involved.

**Available Instruments**: SPX futures, SPY ETF, SPX options

**Strategy**: Multi-instrument constrained optimization [Section 26.7]

**What is Multi-Instrument Hedging?**
When you can't use enough of your preferred hedging instrument due to constraints, you use multiple instruments to achieve the same hedging objective.

**Step 1: Allocate Delta Across Instruments**

**SPX FUTURES (constrained to USD 3M)**:
```
- Use maximum allowed: $3M notional
- Contracts needed: $3M / $200K = 15 contracts
- Delta hedged: $3M ✓
- Remaining delta to hedge: $5M - $3M = $2M
- Transaction cost: 0.7 bps (basis points) of notional
- Total cost: $3M × 0.00007 = $210
  (Calculation: 0.7 bps = 0.007%, which is 0.00007 in decimal)
```

**SPY ETF (for remaining USD 2M)**:
```
- Need: $2M notional
- SPY price: ≈ $400/share (typical)
- Shares needed: $2M / $400 = 5,000 shares
- Delta hedged: $2M ✓
- Transaction cost: 2.5 bps of notional
- Total cost: $2M × 0.00025 = $500
  (Calculation: 2.5 bps = 0.025%, which is 0.00025 in decimal)
```

**TOTAL MULTI-INSTRUMENT HEDGE**:
```
- SPX futures: $3M (15 contracts) → Cost: $210
- SPY ETF: $2M (5,000 shares) → Cost: $500
- Total delta hedged: $5M ✓
- Total transaction cost: $210 + $500 = $710
```

**Note on Basis Points**: 
- 1 basis point (bp) = 0.01% = 0.0001 in decimal
- 0.7 bps = 0.007% = 0.00007
- 2.5 bps = 0.025% = 0.00025

**Step 2: Mathematical Verification**

Each instrument contributes to delta:

$$
\Delta_{\text{total}} = \Delta_{\text{SPX}} + \Delta_{\text{SPY}} = 3 \text{ M USD} + 2 \text{ M USD} = 5 \text{ M USD}
$$

**Step 3: Constraint Verification**

| Constraint | SPX | SPY | Total | Limit | Status |
|------------|-----|-----|-------|-------|--------|
| Position | USD 3M | USD 2M | USD 5M | N/A | ✓ Hedged fully |
| Margin | USD 450K | USD 0 | USD 450K | USD 1.5M | ✓ OK |
| Liquidity | Check | Check | - | 10% ADV | ✓ If ADV ≥ USD 20M |

**Why This Works**:
1. **Delta additivity**: Total delta = sum of individual deltas
2. **Constraint satisfaction**: Each instrument stays within its limits
3. **Full hedge**: Achieves 100% delta hedge
4. **Cost optimization**: Uses cheapest instruments first

**The Trade-Offs Analysis**:

**1. Cost Trade-off**:
- **SPX futures only** (if no constraint): Would cost USD 5M × 0.00007 = USD 350
- **But constraint limits us to**: USD 3M → cost = USD 210
- **Multi-instrument** (SPX + SPY): USD 210 + USD 500 = USD 710
- **Cost increase**: From USD 210 (partial hedge) to USD 710 (full hedge)
- **Why**: SPY ETF (2.5 bps) costs more than SPX futures (0.7 bps), but we get full coverage

**2. Tracking Error Trade-off**:
- **SPX futures**: Perfect hedge (0 bps tracking error)
- **SPY ETF**: Basis risk vs SPX (2 bps avg, 8 bps max)
- **Net tracking error**: ~2-8 bps from SPY-SPX divergence
- **Why**: SPY and SPX can diverge due to different calculation methods

**3. Liquidity Trade-off**:
- **SPX futures**: Very liquid (ADV ≈ USD 50B)
- **SPY ETF**: Very liquid (ADV ≈ USD 30-50B)
- **Net impact**: No liquidity constraints
- **Why**: Both instruments are highly liquid

**4. Operational Complexity Trade-off**:
- **Single instrument**: Simpler monitoring
- **Multi-instrument**: More positions to track
- **Net impact**: Manageable complexity increase
- **Why**: Modern systems can handle multiple instruments

**Alternative: Add SPX Options** (Optional)

If SPY basis risk is too high, you could hedge with SPX options:

```
SPX FUTURES: $3M (as before)
SPX OPTIONS: $2M hedge
  - Buy ITM options (delta ≈ 0.85 per contract)
  - Need: $2M / 0.85 ≈ $2.35M notional
  - Cost: 3.0 bps
  - Total cost: $2.35M × 0.0003 = $705
  
Total cost: $210 + $705 = $915
Tracking error: Lower (SPX options track SPX better)
Complexity: Higher (options have Greeks to manage)
```

**Strategy Comparison Matrix**:

| Strategy | Instruments | Total Cost | Tracking Error | Complexity | Liquidity |
|----------|-------------|------------|----------------|------------|-----------|
| SPX futures only (partial) | 1 | USD 210 | 0 bps | Low | Excellent |
| SPX + SPY (full hedge) | 2 | USD 710 | 2-8 bps | Medium | Excellent |
| SPX + Options (full hedge) | 2 | USD 915 | 1-3 bps | High | Good |

**Note on Strategy Costs**:
- **SPX only**: Only hedges USD 3M of USD 5M (60%), leaves USD 2M unhedged
- **SPX + SPY**: Full USD 5M hedge, but SPY costs more (2.5 bps vs 0.7 bps)  
- **SPX + Options**: Full hedge with lower tracking error, but highest cost (3.0 bps)

**Recommendation**: SPX futures + SPY ETF is a good balance:
- **Cost**: Moderate (USD 710 total = USD 210 SPX + USD 500 SPY)
- **Coverage**: Complete 100% delta hedge (vs 60% with SPX only)
- **Tracking error**: Acceptable (2-8 bps basis risk from SPY-SPX divergence)
- **Complexity**: Manageable (two liquid instruments, easy to monitor)
- **Liquidity**: Excellent (both SPX futures and SPY ETF are highly liquid)
- **Risk**: Low (both instruments are actively traded with tight spreads)

**Implementation Considerations**:

1. **Execution**: Execute both hedges simultaneously to avoid timing risk
2. **Monitoring**: Track both positions and their combined delta
3. **Rebalancing**: Rebalance both instruments when delta changes
4. **Risk management**: Monitor basis risk between SPY and SPX

**Common Mistakes to Avoid**:
- ❌ Not considering basis risk between instruments
- ❌ Executing hedges at different times
- ❌ Ignoring operational complexity
- ❌ Not monitoring both positions


---

#### (c) Residual Tracking Error Without Full Hedge

**🎯 Learning Objective**: Understand how to calculate and assess residual tracking error when you can't fully hedge, and learn when partial hedging is acceptable vs. unacceptable.

**What if you can't fully hedge?**

**Scenario**: Suppose you can only use SPX futures, capped at USD 3M by position limit.

**Step 1: Calculate Hedge Ratio**

**Partial Hedge**:

$$
\text{Hedge ratio} = \frac{\text{Actual hedge}}{\text{Required hedge}} = \frac{3 \text{ M USD}}{5 \text{ M USD}} = 0.60 \text{ (60\\% hedged)}
$$

**Residual Delta Exposure**:

$$
\Delta_{\text{residual}} = 5 \text{ M USD} - 3 \text{ M USD} = 2 \text{ M USD} \text{ (40\\% unhedged)}
$$

**Step 2: Calculate Tracking Error**

**Tracking Error Calculation** [Section 26.1]:

For a partially hedged position, tracking error arises from the unhedged exposure. Let me walk you through the proper calculation.

**Understanding What We're Measuring**:
- We have USD 2M of unhedged delta exposure
- This means the portfolio's P&L will vary with market moves on this USD 2M
- Tracking error measures the standard deviation of these P&L variations

**Daily P&L Volatility from Unhedged Delta**:

The daily P&L from the unhedged portion is:

$$
\mathrm{PnL}_{\text{daily}} = \Delta_{\text{residual}} \times \frac{\Delta S}{S}
$$

Where:
- $\Delta_{\text{residual}} = 2$ M USD (unhedged notional)
- $\frac{\Delta S}{S}$ = percentage change in SPX

**Step 3: Calculate Daily Tracking Error**

The standard deviation of daily P&L (tracking error) is:

$$
\text{TE}_{\text{daily}} = |\Delta_{\text{residual}}| \times \sigma_{\text{daily}}
$$

Where:
- $\sigma_{\text{daily}} = 1.0\\%$ (daily volatility, assuming annual vol of 16%: $\frac{16\\%}{\sqrt{252}} \approx 1.0\\%$)

Calculation:

$$
\text{TE}_{\text{daily}} = 2{,}000{,}000 \times 0.01 = 20{,}000 \text{ USD per day}
$$

**Interpretation**: Each day, the unhedged USD 2M exposure creates P&L volatility of USD 20,000 (1 standard deviation).

**Step 4: Annualize Tracking Error**

To annualize (standard deviation scales with √time):

$$
\text{TE}_{\text{annual}} = \text{TE}_{\text{daily}} \times \sqrt{252} = 20{,}000 \times 15.87 \approx 317{,}400 \text{ USD}
$$

**Step 5: Calculate Percentage**

Express as percentage of total notional (assuming portfolio AUM = USD 5M — i.e., a 100% delta-equivalent book, so the delta and the AUM coincide):

$$
\text{Tracking Error \\%} = \frac{\text{TE}_{\text{annual}}}{\text{Portfolio AUM}} = \frac{317{,}400}{5{,}000{,}000} = 6.35\\%
$$

**Step 6: Interpret Results**

**Interpretation**: With 40% of delta unhedged, you expect tracking error of **6.35% annually** from the residual exposure. 

**Critical Insight**: This is NOT a small tracking error! Let's understand what this really means:
- **6.35% annual tracking error** on a USD 5M portfolio means ±USD 317,400 P&L volatility per year
- This comes from the USD 2M unhedged exposure moving with the market
- In dollar terms: USD 20,000 daily volatility is material

**Is This Acceptable for a Risk Manager?**

**Industry Benchmarks** [Section 26.5]:

```
Excellent: < 0.25%
Good: 0.25% - 0.50%
Acceptable: 0.50% - 1.00%
Poor: > 1.00%
Very Poor: > 5.00%
```

Your **6.35% tracking error is Very Poor** and would immediately be rejected by any competent risk manager.

**Why This Is Unacceptable**:
1. **Way above acceptable limits**: 6.35% >> 1.00% threshold
2. **Material dollar exposure**: USD 317K annual volatility is significant
3. **Violates risk budgets**: Most portfolios target < 1% tracking error
4. **Regulatory issues**: Partial hedging with this level of tracking error violates most risk frameworks

**BUT**: The problem goes beyond just tracking error. With 40% unhedged, you have:

**Step 7: Assess Actual Risk**

**Actual Risk Analysis**:

Let me calculate the Value at Risk (VaR) from this unhedged exposure:

**1-Day VaR at 95% confidence** (1.65 standard deviations):

$$
\mathrm{VaR}_{95\\%} = 1.65 \times \mathrm{TE}_{\text{daily}} = 1.65 \times 20{,}000 = 33{,}000 \text{ USD}
$$

**1-Day VaR at 99% confidence** (2.33 standard deviations):

$$
\mathrm{VaR}_{99\\%} = 2.33 \times 20{,}000 = 46{,}600 \text{ USD}
$$

| Risk Measure | Value | Benchmark | Assessment |
|--------------|-------|-----------|------------|
| Tracking error (annual) | 6.35% | < 1.00% | ❌ **Very Poor** |
| Tracking error (daily) | USD 20,000 | N/A | ⚠️ **Material** |
| Residual delta | USD 2M (40%) | N/A | ❌ **Unacceptable** |
| 1-day VaR (95%) | USD 33,000 | Check limit | ⚠️ **Likely breaches** |
| 1-day VaR (99%) | USD 46,600 | Check limit | ❌ **Likely breaches** |

**The Real Problem**: **Large Unhedged Exposure Creates Unacceptable Risk**

With 40% unhedged delta (USD 2M), let's look at realistic scenarios:

**Normal Market Days**:
- If market moves 1% (typical day): P&L impact = USD 2M × 1% = **±USD 20,000** (daily)
- If market moves 2% (volatile day): P&L impact = USD 2M × 2% = **±USD 40,000** (weekly occurrence)

**Stress Scenarios**:
- If market moves 5% (stress day): P&L impact = USD 2M × 5% = **±USD 100,000** (happens ~1-2x per year)
- If market moves 10% (crisis): P&L impact = USD 2M × 10% = **±USD 200,000** (tail risk)

**Why This Matters**:
- **USD 20K daily volatility** is significant for most desks
- **USD 40K swings** on volatile days create P&L noise
- **USD 100K+ losses** in stress periods are career-threatening
- **Downside is unlimited** if market moves against you

**Step 8: Compare Metrics**

**Comparing metrics**:
- **Tracking error (6.35%)**: Very high, exceeds all acceptable thresholds
- **Daily TE (USD 20K)**: Material dollar impact every single day
- **Residual exposure (USD 2M)**: HIGH, represents 40% of required hedge
- **VaR impact (USD 33K-USD 47K)**: Material, likely breaches limits

**Step 9: Risk Manager's Decision**

**Risk Manager's Verdict**: **NOT ACCEPTABLE** without:
1. Approval from senior risk (documented exception)
2. Position limit increase (temporary override)
3. Or reduction of overall delta exposure (best option)

**Why This Matters**:
1. **Tracking error is misleading**: It only measures volatility, not exposure
2. **Residual exposure is the real risk**: USD 2M unhedged is significant
3. **VaR limits matter**: USD 33K–USD 47K daily VaR may breach limits
4. **Regulatory compliance**: Partial hedging may violate risk rules

**The Proper Approach**:

```
STEP 1: REVIEW POSITION LIMITS
  - Current limit: $3M
  - Needed: $5M
  - Gap: $2M
  
STEP 2: ASSESS RISK
  - Residual exposure: $2M (40%)
  - 1-day VaR @ 95%: ~$33K; @ 99%: ~$47K
  - Capital allocation: Do you have margin for $2M exposure?
  
STEP 3: DECISIONS
  Option A: Request limit increase (temporary)
  Option B: Reduce base delta by 40%
  Option C: Accept residual risk (with approval)
  Option D: Multi-instrument hedge (recommended)
  
STEP 4: RECOMMENDATION
  Use Option D: Multi-instrument hedge (SPX + SPY)
  - Full delta hedge ✓
  - All constraints satisfied ✓
  - Tracking error acceptable (2-8 bps) ✓
  - Cost manageable ($710 total vs $210 partial hedge, but worth it for complete coverage)
```

**Real Risk Manager Example**:

> "A trader came to me with a USD 5M delta position and a USD 3M limit. He proposed a partial hedge. I calculated the residual VaR: USD 85K per day, with a 1% chance of USD 200K loss. That's too much. I approved a temporary limit increase for one week while he phased into a multi-instrument hedge. Never accept residual delta exposure unless you explicitly budget for it in VaR." — Chief Risk Officer

**What This Example Teaches Us**:
1. **Tracking error ≠ Risk**: Low tracking error doesn't mean low risk
2. **Exposure matters**: USD 2M unhedged is significant regardless of tracking error
3. **VaR limits**: Risk managers care about VaR, not just tracking error
4. **Solutions exist**: Multi-instrument hedging can solve the problem

**Best Practices for Partial Hedging**:

1. **Calculate both metrics**: Tracking error AND residual exposure
2. **Check VaR limits**: Ensure residual exposure doesn't breach limits
3. **Get approval**: Document any exceptions
4. **Monitor closely**: Track both hedged and unhedged positions
5. **Have a plan**: Know how to fully hedge when possible


**Final Answer**: 
- **Tracking error: 6.35% annually (very poor, far exceeds 1% threshold)**
- **Daily tracking error: USD 20,000 (material dollar impact)**
- **Residual exposure: USD 2M or 40% unhedged (unacceptable)**
- **1-day VaR: USD 33K (95%) to USD 47K (99%) - likely breaches limits**
- **Risk manager should REJECT partial hedge** and require either:
  1. **Full hedge via multi-instrument approach** (SPX + SPY for USD 710 total cost), OR
  2. **Reduction of base delta position** by 40% to match hedge capacity

---

<a id="exercise-14"></a>

## Exercise 14: VIX Hedge for Vega (see 26.6.1)

### Problem
You have a large vega position: Vega_portfolio = +USD 50K per vol point. You consider VIX futures hedging.

- Each VIX futures contract has vega ≈ USD 1000 per VIX point
- Typical vega hedge ratio: 0.40 (from regression)

a) How many VIX futures contracts would you need to fully hedge vega (using the 0.40 hedge ratio)?  
b) Why isn't the hedge ratio 1.0? What's the difference between portfolio vega and VIX vega?  
c) In a crisis, VIX futures premium widens (from +1 to +4 VIX points over spot). How does this affect your hedge?

---

### Solution

#### (a) VIX Futures Contracts Needed

**🎯 Learning Objective**: Learn how to calculate VIX futures hedge ratios and understand the mechanics of cross-asset vega hedging.

**Given**: 
- Portfolio vega: +USD 50K per vol point
- VIX futures vega: USD 1,000 per VIX point per contract
- Hedge ratio: 0.40

**What is VIX?**
VIX (Volatility Index) is a measure of market expectations of 30-day volatility derived from SPX options. VIX futures allow you to hedge volatility risk.

**The Hedge Ratio Concept** [Section 26.6.1]:

The hedge ratio of $0.40$ here is the **empirical slope** $k = \Delta \text{VIX} / \Delta \sigma_{\text{SPX}}$ (VIX points per +1 SPX vol-point move), per §26.6.1. With $\nu$ = portfolio vega per SPX vol-point and $M$ = VIX-futures dollar multiplier (= USD 1,000 per VIX point), the number of contracts needed is:

$$
N^\ast = \frac{\nu}{k \cdot M}
$$

In plain English: **1 VIX contract neutralises about USD 400 of portfolio vega per +1 SPX vol-point move** (i.e., $k \cdot M = 0.40 \times 1{,}000 = 400$ USD of vega absorbed per contract per SPX vol-point), not the full USD 1,000.

**Why the hedge ratio is less than 1.0?**

Empirically, VIX futures only partially hedge portfolio vega because:
1. **Tenor mismatch**: VIX is 30-day implied vol, portfolio may have mixed tenors
2. **Correlation**: SPX vol is not perfectly correlated with VIX
3. **Basis risk**: VIX has its own drift (contango/backwardation)
4. **Vol surface complexity**: Portfolio spans multiple strikes/tenors

From regression: **0.40 linkage** means USD 1,000 of VIX vega hedges USD 400 of portfolio vega.

**Step-by-Step Contract Calculation**:

**Step 1: Calculate effective hedge per contract**

$$
\text{Effective vega per contract} = M \cdot k = 1{,}000 \times 0.40 = 400 \text{ USD per SPX vol-point}
$$

**Step 2: Calculate contracts needed**

$$
N^\ast = \frac{\nu}{k \cdot M} = \frac{50{,}000}{0.40 \times 1{,}000} = 125 \text{ contracts}
$$

**Alternative form** [CONCEPT_ID: CROSSASSET_001]:

$$
N^\ast = \frac{\text{portfolio vega per SPX vol-pt}}{\text{VIX vega per contract per VIX-pt} \times k}
$$

**Answer**: **125 VIX futures contracts** (short to hedge long vega)

**Hedge Direction: Why SHORT VIX Futures?**

**Correct Sign Convention** [Section 26.0 Notation]:

Vega is defined as: $\frac{\partial V}{\partial \sigma}$ where σ is implied volatility.

- **Positive vega**: Gains when vol rises
- **Negative vega**: Gains when vol falls

**VIX Futures Hedge Logic**:

- **Long vega portfolio**: Gains when vol rises
- **VIX rises when vol rises** (VIX measures 30-day implied vol)
- **To hedge long vega**: **SHORT** VIX futures
- **When vol rises**: VIX rises, short VIX loses money, offsetting long vega gains ✓

**Mathematical Verification**:

**Important:** propagate from a **single primitive** — the SPX vol change $\Delta\sigma_{\text{SPX}}$ — using $\Delta \text{VIX} \approx k \cdot \Delta\sigma_{\text{SPX}}$ with $k = 0.40$. Don't apply the 0.40 again to the **realized** futures P&L: a short futures position pays the **full** futures move per contract; the 0.40 lives in the **contract count**, not in the per-contract P&L.

Let $\Delta\sigma_{\text{SPX}} = +1$ SPX vol-point. Then:

**Portfolio side (long vega)**:
- Portfolio vega $\nu = +50{,}000$ USD per SPX vol-point.
- Gain $= \nu \cdot \Delta\sigma_{\text{SPX}} = +50{,}000$ USD.

**Hedge side (short 125 VIX futures)**:
- Implied VIX move: $\Delta \text{VIX} = k \cdot \Delta\sigma_{\text{SPX}} = 0.40 \times 1 = 0.40$ VIX-points.
- Per-contract short P&L $= -M \cdot \Delta \text{VIX} = -1{,}000 \times 0.40 = -400$ USD.
- Total hedge P&L $= -N^\ast \cdot M \cdot \Delta \text{VIX} = -125 \times 1{,}000 \times 0.40 = -50{,}000$ USD.

**Net** $= +50{,}000 - 50{,}000 = 0$ USD. The hedge nets to zero by construction; the 0.40 factor entered exactly once, via the contract count $N^\ast = \nu/(k\cdot M)$.

**What This Means**:
1. **Full hedge**: 125 contracts completely offset portfolio vega
2. **Cross-asset**: Using VIX futures to hedge SPX options vega
3. **Imperfect hedge**: 0.40 ratio means some basis risk remains
4. **Direction**: Short VIX futures to offset long vega

**Implementation Considerations**:

1. **Execution**: Execute hedge simultaneously with portfolio
2. **Monitoring**: Track both portfolio vega and VIX position
3. **Rebalancing**: Adjust hedge as portfolio vega changes
4. **Basis risk**: Monitor VIX-SPX vol correlation

**Common Mistakes to Avoid**:
- ❌ Using hedge ratio of 1.0 (over-hedging)
- ❌ Wrong direction (long instead of short)
- ❌ Ignoring basis risk
- ❌ Not monitoring correlation

**Final Answer**: **SHORT 125 VIX futures contracts**

---

#### (b) Why Hedge Ratio ≠ 1.0?

**The Question**: Why isn't the hedge ratio 1.0?

**Intuition**: Portfolio vega and VIX vega are **different animals**. They're both measures of vol sensitivity, but they capture different aspects of the vol surface.

**Difference 1: Tenor Mismatch**

| Instrument | Vega Measures | Typical Tenor |
|------------|---------------|---------------|
| Portfolio (SPX options) | Implied vol of options | Mixed (30, 60, 90 days) |
| VIX futures | 30-day implied vol only | Fixed at 30 days |

**Example**:
- You have 90-day options in your portfolio
- VIX is 30-day vol
- When 90-day vol rises, 30-day vol might rise less (or more) → imperfect hedge

**Difference 2: Vol Surface vs Single Point**

VIX is a **single point** on the vol surface (30-day ATM).
Your portfolio spans **multiple points**:
- Different strikes (ATM, OTM, ITM)
- Different tenors (30, 60, 90 days)
- Different moneyness levels

**Vol Surface Dynamic**:

$$
\text{VIX} \approx \text{Vol}_{\text{30-day ATM}}
$$

But your portfolio vega might respond to:
- Vol skew changes
- Term structure shifts
- Relative movements between strikes/tenors

**Difference 3: VIX is Forward-Looking, Portfolio is Multi-Dimensional**

**VIX measures**: Forward 30-day implied volatility expectation (from SPX option prices)
**Portfolio vega measures**: Sensitivity to changes in YOUR specific options' implied volatilities

The key insight:

$$
\text{Portfolio Vega} = \sum_i \frac{\partial V_i}{\partial \sigma_i} \text{ (sensitivity to each option's implied vol)}
$$

$$
\text{VIX} = \text{Weighted average of SPX options across strikes (30-day forward vol)}
$$

**Why They Differ**:
- VIX is a **market-wide** vol measure (aggregated across many strikes)
- Your portfolio vega depends on **specific** strikes, tenors, and positions
- When VIX moves, it represents a shift in market sentiment about future vol
- Your portfolio vega responds to how YOUR specific options reprice
- The 0.40 slope (with correlation ≈ 0.82) captures this imperfect relationship

**Why the 0.40 Linkage?**

From empirical regression [Section 26.6.1]:

$$
\Delta \text{Portfolio Value} = \beta \times \Delta \text{VIX} + \epsilon
$$

Typical result: β = 0.35 - 0.50 (not 1.0)

**Reasons**:

1. **Non-linearity**: Vega changes as vol changes (second-order effect)
2. **Decay mismatch**: VIX has time decay; portfolio has theta
3. **Basis risk**: VIX vs SPX vol surface can diverge
4. **Market microstructure**: VIX futures have their own dynamics

**Production Example**:

```
CALIBRATION DATA (2018-2024):

Regression: ΔPortfolio_Value vs ΔVIX_Futures
  Intercept: -$2K (not significant, p-value 0.45)
  Beta: 0.38 (R² = 0.68, std error = 0.06)
  T-statistic: 6.3 (highly significant)
  Durbin-Watson: 2.1 (no autocorrelation)
  
Interpretation:
  - When VIX futures move $1, portfolio moves $0.38
  - Correlation: √0.68 ≈ 0.82 (good but not perfect)
  - Hedge ratio: 0.38 ≈ 0.40 (the rounder number for desk use). NOTE: rounding
                  k UP gives a SMALLER contract count N* = ν/(k·M), i.e. an
                  UNDER-hedge for a long-vega book — this is the LESS
                  conservative choice if your concern is residual long-vega.
  - Confidence: 95% CI = [0.26, 0.50], hedge ratio statistically significant
  
Why not 1.0:
  - Basis risk: ±15% typical (VIX vs SPX vol surface diverge)
  - Decay effects: Portfolio theta ≠ VIX decay (time decay mismatch)
  - Tenor mismatch: Mixed tenors vs 30-day VIX (portfolio has 30/60/90-day options)
  - Vol surface distortion: Skew/twist not captured by VIX (VIX is single point, portfolio is surface)
  
Recalibration Schedule:
  - Monthly updates recommended (first business day)
  - Alert if beta drifts outside [0.30, 0.50] range
  - During crisis, beta may spike to 0.60-0.70 (vol linkage strengthens)
```

**The Trade-Off**:

| Hedge Ratio | Hedge Effectiveness | Basis Risk | Tracking Error |
|-------------|---------------------|------------|----------------|
| 1.0 (naive) | Over-hedged | Low | **Over-hedged!** |
| 0.40 (calibrated) | Optimal | Moderate | Acceptable |
| 0.20 (under-hedged) | Under-hedged | Low | **Risk remains** |

**Source**: Section 26.6.1 "VIX Hedging for Vega Exposure"; Carr & Wu (2009)

**Answer**: Hedge ratio ≠ 1.0 because:
1. Tenor mismatch (portfolio has mixed tenors, VIX is 30-day)
2. Vol surface complexity (your portfolio spans the surface, VIX is one point)
3. Empirical linkage is 0.40 from regression (not 1.0)
4. Basis risk exists (VIX can diverge from SPX vol)

---

#### (c) VIX Premium Widening Impact

**The Scenario**: 
- Normal: VIX futures premium = +1 VIX point
- Crisis: VIX futures premium = +4 VIX points

**What This Means**:

VIX futures premium measures **contango**:

$$
\text{Premium} = \text{VIX Futures Price} - \text{VIX Spot}
$$

**Normal Times**:
- VIX spot: 15
- VIX futures: 16
- Premium: +1 (small contango)

**Crisis Times**:
- VIX spot: 45
- VIX futures: 49
- Premium: +4 (larger contango)

**Impact on the Hedge**:

**Time Decay Effect**:

Each day, VIX futures lose value due to contango decay:

$$
\text{Daily Decay} = -\frac{\text{Premium}}{\text{Days to Expiry}}
$$

**Normal (premium = +1, 30 days to expiry)**:

$$
\text{Daily Decay} = -\frac{1}{30} \approx -0.033 \text{ VIX points/day}
$$

$$
\text{Decay Cost} = 125 \times 1{,}000 \times (-0.033) \approx -4{,}125 \text{ USD/day}
$$

$$
\text{Monthly Decay} \approx -4{,}125 \times 22 \approx -90{,}750 \text{ USD/month}
$$

**Crisis (premium = +4, 30 days to expiry)**:

$$
\text{Daily Decay} = -\frac{4}{30} \approx -0.133 \text{ VIX points/day}
$$

$$
\text{Decay Cost} = 125 \times 1{,}000 \times (-0.133) \approx -16{,}625 \text{ USD/day}
$$

$$
\text{Monthly Decay} \approx -16{,}625 \times 22 \approx -365{,}750 \text{ USD/month}
$$

**The Hedge Becomes Expensive!**

But there's a twist:

**Reality Check**: In crisis, VIX futures usually **gain** in value (because vol spikes).

**Example**: March 2020 Crisis

The right way to read a clean hedge walkthrough is to **drive everything from a single primitive** — here $\Delta\sigma_{\text{SPX}}$ — and use $\Delta \text{VIX} = k \cdot \Delta\sigma_{\text{SPX}}$ to translate. The short-futures P&L is then the FULL VIX move per contract; the 0.40 already lives in the contract count $N^\ast = \nu/(k\cdot M) = 125$.

**Scenario A — vol-driven move, $k$ stable (clean hedge, basis unchanged):**

```
PRIMITIVE: SPX implied vol rises by Δσ_SPX = +30 vol-points
  ⇒ VIX rises by ΔVIX = k · Δσ_SPX = 0.40 × 30 = +12 VIX-points
  
PORTFOLIO P&L (long vega):
  ν · Δσ_SPX = $50K × 30 = +$1.5M ✓
  
HEDGE P&L (SHORT 125 VIX futures, full futures move):
  -N* · M · ΔVIX = -125 × $1,000 × 12 = -$1.5M ✓
  (no extra 0.40 — it's already in N* = ν/(k·M))
  
NET vega P&L: ≈ $0 ✓ (hedge constructed to net by design)

PLUS DECAY COSTS:
  10 days × $16,625/day ≈ -$166,250 (contango decay bleed)
  — this is the "insurance premium" you pay for the hedge
```

**Reality check on the "+30 VIX-points" framing.** Some narratives quote the crisis VIX move directly (e.g., "VIX spot 15 → 45, so ΔVIX = +30"). To stay consistent, the equivalent SPX-vol move is then $\Delta\sigma_{\text{SPX}} = \Delta\text{VIX}/k = 30/0.40 = 75$ SPX vol-points, giving portfolio gain $\nu \cdot \Delta\sigma_{\text{SPX}} = 50{,}000 \times 75 = +3.75 \text{M}$ USD and hedge loss $N^\ast \cdot M \cdot \Delta\text{VIX} = 125 \times 1{,}000 \times 30 = -3.75 \text{M}$ USD. Same net $\approx 0$ — same $k$ applied exactly once via the contract count.

**Scenario B — premium widens (basis cost is real, separate from the vol move):**

If the VIX-futures premium widens beyond what $k$ predicts (e.g., spot moves $+30$ but futures move $+33$), the *extra* $+3$ VIX-points is a **basis cost** the hedger pays on top of the vol-driven offset. The basis cost is exactly $N^\ast \cdot M \cdot (\Delta\text{VIX} - k \cdot \Delta\sigma_{\text{SPX}})$ — i.e., the gap between the realized futures move and what the empirical linkage $k$ predicts. This is what the "+4 premium" scenario is really pricing in.

**Key Insight**: The short VIX position LOSES money when vol spikes, but that loss exactly offsets your portfolio's vega GAINS — by construction, because $N^\ast$ was sized so $N^\ast \cdot M \cdot k = \nu$. The hedge works correctly; the *costs* are decay (contango) and any *unanticipated* basis change.

**Smaller scenario (for sanity)**:

```
DAY 0 (before crisis):
  Portfolio vega: +$50K per SPX vol-point
  VIX hedge: SHORT 125 contracts (N* = ν/(k·M))
  Premium: +1 VIX point
  Daily decay cost: -$4,125/day
  
DAY 5: SPX vol rises Δσ_SPX = +15 vol-points (so ΔVIX = 0.40 × 15 = +6 VIX-pts)
  Portfolio P&L: ν · Δσ_SPX = $50K × 15 = +$750K ✓
  Hedge P&L:     -N* · M · ΔVIX = -125 × $1,000 × 6 = -$750K ✓
  Net vega P&L: ≈ $0 (hedge worked)
  
  Accumulated decay costs: -$4,125 × 5 = -$20,625
```

**In Crisis (Premium Widens to +4)**:

```
DAY 0:
  Premium: +4 VIX points (4x wider than normal)
  Daily decay cost: -$16,625/day (4x higher than normal)
  
DAY 5: Δσ_SPX = +15 SPX vol-points ⇒ ΔVIX = k · Δσ_SPX = 0.40 × 15 = +6 VIX-pts
  Portfolio vega P&L: ν · Δσ_SPX = $50K × 15 = +$750K (gains when vol spikes)
  VIX hedge P&L: -N* · M · ΔVIX = -125 × $1,000 × 6 = -$750K
  Net vega P&L: ≈ $0 ✓ (hedge worked as intended)
  
But accumulated decay costs: -$16,625 × 5 = -$83,125
VS normal premium: -$4,125 × 5 = -$20,625
Difference: -$62,500 (~4x higher decay cost in crisis)
```

**Answer**: Premium widening **increases the cost** of the VIX hedge:

1. **Daily decay quadruples**: From ~USD 4,125/day to ~USD 16,625/day
2. **Cumulative costs increase**: 4x the monthly cost
3. **But hedge still works**: VIX gains offset portfolio vega losses
4. **Net effect**: You pay more for crisis protection (premium insurance)

**The Real-World Wisdom**:

> "VIX hedging is insurance. In calm times, you pay 5-10% annual decay. In crisis, premiums widen, decay increases, but that's when you need the protection most. The March 2020 spike showed: you can't avoid paying for insurance. The question isn't whether to hedge, but how much premium you're willing to pay for crisis protection." — VIX Options Trader


---

## References

- Bailey, D. H., Borwein, J. M., López de Prado, M. & Zhu, Q. J. (2014), "Pseudo-Mathematics and Financial Charlatanism: The Effects of Backtest Overfitting on Out-of-Sample Performance", *Notices of the AMS*, 61(5), 458–471. Origin of the deflated Sharpe / out-of-sample-degradation arguments referenced in Exercise 11(b).
- Carr, P. & Wu, L. (2009), "Variance Risk Premiums", *Review of Financial Studies*, 22(3), 1311–1341. Source for the VIX vs SPX-vol linkage and basis-risk treatment used in Exercise 14(b).
- Chapter 26 §26.5.1 (walk-forward design), §26.6.1 (VIX hedging for vega), §26.7 (constrained hedging), §26.8.1 (crisis protocols), §26.8.3 (correlation breakdown management) — primary cross-references for all four exercises.

