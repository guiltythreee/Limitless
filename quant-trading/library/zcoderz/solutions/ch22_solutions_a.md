# Chapter 22 Solutions: Volatility Surface Engineering (SVI) for Production

**Navigation**:
- **Back to Chapter**: [Chapter 22: Volatility Surface Engineering →](../chapters/ch22_volatility_surface_engineering.md)
- **Next Part**: [Chapter 22 Solutions Part B →](ch22_solutions_b.md)
- **Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)
- **Chapter 23**: [Equity Model Calibration Playbooks →](../chapters/ch23_equity_model_calibration_playbooks.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 22.1: Understanding Moneyness Concepts ⭐](#exercise-22.1)
- [Exercise 22.2: Why Log-Moneyness? ⭐⭐](#exercise-22.2)
- [Exercise 22.3: FX Delta Conventions ⭐⭐](#exercise-22.3)
- [Exercise 22.4: Premium vs Volatility Quoting Trade-offs ⭐⭐⭐](#exercise-22.4)
- [Exercise 22.5: SVI Parameter Intuition ⭐⭐](#exercise-22.5)
- [Exercise 22.6: Multi-Start Optimization Rationale ⭐⭐⭐](#exercise-22.6)
- [Exercise 22.7: Natural SVI Advantages ⭐⭐⭐](#exercise-22.7)
- [Exercise 22.8: JW Constraints and Fit Quality ⭐⭐⭐⭐](#exercise-22.8)
- [Exercise 22.9: Butterfly Arbitrage Economic Meaning ⭐⭐](#exercise-22.9)
- [Exercise 22.10: Calendar Arbitrage Detection ⭐⭐⭐](#exercise-22.10)

---


<a id="exercise-22.1"></a>
## Exercise 22.1: Understanding Moneyness Concepts ⭐

**Problem**: You're building a volatility surface for SPX options with spot S = 5500.
**Cross-reference**: [Chapter 11: Black-Scholes Model](../chapters/ch11_black_scholes_model_via_replication.md) for forward price concepts

### (a) Intuitive explanation of "in the money" for a call

Let's walk through this step by step. For a call option with strike K = 5400 and spot S = 5500, the option is "in the money" because the strike price (5400) is below the current spot price (5500). 

**Step-by-step reasoning**:
1. **Call option gives you the right** to buy at K = 5400
2. **Current market price** is S = 5500  
3. **Immediate exercise value**: Buy at 5400, sell at 5500 → Profit = USD 100
4. **Intrinsic value** = max(S - K, 0) = max(5500 - 5400, 0) = USD 100

> **💡 Key Insight**: A call option is "in the money" when S > K. The option has intrinsic value equal to S - K. This is the minimum value the option must have (before considering time value).

**Real-world analogy**: It's like having a coupon for a USD 54 item when the store is selling it for USD 55 - you're immediately ahead by USD 1! (Scaled-down analogy: USD 54 vs USD 55 means USD 1 ahead — same ratio as USD 5400 vs USD 5500 → USD 100.) The option gives you an automatic advantage.

> **⚠️ Common Pitfall**: Students sometimes confuse "in the money" with "profitable trade". An option can be ITM but still result in a loss if you paid more than the intrinsic value for it. For example, if you paid USD 150 for this call, you'd still lose USD 50 even though it's USD 100 ITM.

### (b) Simple moneyness calculation

```
m = K/S = 5400/5500 = 0.9818
```

Note: $m \lt 1 \iff K \lt S$, so the call is ITM. Since m < 1, this tells us the call is in the money (strike below spot). For puts, m < 1 would mean out of the money.

### (c) Forward and log-moneyness calculation

**Given**: T = 1M = 1/12 year, r = 5%, q = 1.5%

**Step 1: Calculate the forward price**

The forward price accounts for cost-of-carry (interest earned minus dividends paid):

```
F = S·exp((r-q)T)
```

Let's compute this step by step:

```
F = S·exp((r-q)T) 
  = 5500·exp((0.05-0.015)·(1/12))         [Substitute values]
  = 5500·exp(0.035/12)                     [Simplify exponent]
  = 5500·exp(0.0029167)                    [Calculate 0.035/12 = 0.0029167]
  = 5500·1.00292                           [Evaluate exp(0.0029167) ≈ 1.00292]
  = 5516.06                                [Final answer]
```

> **💡 Financial Interpretation**: The forward (5516.06) is higher than spot (5500) because the risk-free rate (5%) exceeds the dividend yield (1.5%). This means you earn net interest by holding the position forward.

**Step 2: Calculate log-moneyness**

Log-moneyness measures how far the strike is from the forward in logarithmic space:

```
k = log(K/F) 
  = log(5400/5516.06)                      [Substitute values]
  = log(0.9789)                            [Calculate ratio]
  = -0.0213                                [Natural logarithm]
```

> **💡 Key Insight**: Negative log-moneyness (k < 0) means the strike is below the forward, making this an in-the-money call. The magnitude |-0.0213| ≈ 2.1% tells us it's 2.1% ITM in log-space.

**Production validation**: 
- Forward > Spot (r > q) ✓ — Net positive carry
- Log-moneyness negative (strike < forward) ✓ — ITM call
- This represents a 2.1% ITM call in log-space

> **⚠️ Common Pitfall**: Don't confuse log-moneyness with simple moneyness! Simple moneyness K/S = 0.9818 (1.8% ITM) differs from log-moneyness -2.1% ITM. Always check which convention your system uses!

### (d) Surface stability under spot moves

**If spot moves to S' = 5600:**

**Simple moneyness change** (K = 5400):
- Original: m = 5400/5500 = 0.9818
- New: m' = 5400/5600 = 0.9643
- Change: Δm = 0.9643 - 0.9818 = -0.0175

**Log-moneyness change** (K = 5400):
- New forward: F' = 5600·exp(0.035/12) = 5600·1.00292 = 5616.35
- New log-moneyness: k' = log(5400/5616.35) = log(0.9615) = -0.0393
- Change: Δk = -0.0393 - (-0.0213) = -0.0180

**Compare with a second strike (K = 5800)**:
- At K=5800: m_old = 5800/5500 = 1.0545, m_new = 5800/5600 = 1.0357 → Δm = -0.0188.
- At K=5800: k_old = log(5800/5500), k_new = log(5800/5600) → Δk = -0.0180 (same as K=5400).

**Key insight**: Δm varies by strike (−0.0175 at K=5400, −0.0188 at K=5800); Δk is uniformly −0.0180 at every strike — this is the translation-invariance of log-moneyness. In forward-based log-moneyness, the surface shifts by `k' = k − log(F'/F)`, i.e., a uniform shift of `log(F'/F)` to the left when F'>F (here ≈ 0.0180). This uniform translation in k-space preserves the smile shape across all strikes, improving stability relative to strike space.

---

<a id="exercise-22.2"></a>
## Exercise 22.2: Why Log-Moneyness? ⭐⭐
**Cross-reference**: [Chapter 21: Stochastic Volatility Models](../chapters/ch21_stochastic_volatility_models.md) for surface dynamics

### (a) Translation-invariant meaning

Here's the key insight: "Translation-invariant" means that when the underlying forward price changes, the volatility surface in log-moneyness space shifts by a constant amount (log(F'/F)) but maintains its shape. The relative structure of the smile is preserved.

**Mathematical definition**: If σ(k, T) is the surface at forward F₀, then after a move to forward F₁, the surface becomes σ(k - log(F₁/F₀), T).

**Intuitive explanation**: 
- In strike space: When spot moves from S₀ to S₁, the same strike K has different moneyness
- In log-moneyness space: When the forward moves, all k values shift by the same amount log(F₁/F₀)
- The smile shape is preserved because the shift is uniform across all strikes

**Production intuition**: Think of the smile as a rubber stamp - when you move it, the entire pattern shifts but doesn't distort. This is incredibly powerful for risk management because your Greeks calculations stay consistent!

**Financial impact**: This property is crucial for risk management because Greeks calculations remain more stable under spot moves than a strike-fixed surface.

### (b) Surface shift in k-space

If you store a surface as σ(k, T) and the forward moves from F₀ to F₁:

**The surface shifts by**: k' = k - log(F₁/F₀)

**Example**: If S₀ = 5500 and S₁ = 5600 (with r−q = 3.5%, T = 1M so F₀ ≈ 5516.06, F₁ ≈ 5616.35):
- Shift amount: log(F₁/F₀) ≈ log(5616.35/5516.06) ≈ 0.0180
- All k values shift left by ≈0.0180
- Surface shape preserved, just translated

**Detailed calculation**:
- Original: σ(k=-0.1, T=1M) = 25%
- After shift: σ(k'=-0.1-0.0180=-0.1180, T=1M) = 25%
- The 25% vol point moves from k=-0.1 to k=-0.1180

### (c) Comparison with σ(K, T) storage

**σ(K, T) storage**:
- Surface fixed in absolute strike space
- As spot moves, same strikes have different moneyness
- Surface shape changes with spot moves
- Requires recalibration for each spot level

**σ(k, T) storage**:
- Surface in log-moneyness space
- Uniform shift preserves shape
- No recalibration needed
- Natural for stochastic vol models

### (d) Production insight for sticky-delta

This property is crucial because:
1. **Sticky-delta rule**: σ(k, T) remains fixed as spot moves
2. **Shape preservation**: The smile structure is maintained
3. **Efficient implementation**: No need to refit surface for each spot scenario
4. **Risk management**: Greeks calculations are more stable

**Complete implementation with examples**:

```python
import numpy as np
from math import log, exp

def sticky_delta_shift(surface_k_T, S0, S_new, r, q):
    """
    Apply sticky-delta rule: shift surface in log-moneyness space (forward-based)
    
    Args:
        surface_k_T: dict {(k, T): sigma} in log-moneyness space
        S0: original spot
        S_new: new spot (scenario)
        r: risk-free rate (annualized)
        q: dividend/foreign yield (annualized)
    
    Returns:
        dict {(K, T): sigma} in strike space for new spot
    """
    surface_K_T = {}
    
    for (k, T), sigma in surface_k_T.items():
        F0 = S0 * exp((r - q) * T)
        F_new = S_new * exp((r - q) * T)
        log_shift_T = log(F_new / F0)
        k_new = k - log_shift_T  # Shift log-moneyness (forward-based)
        K_new = F_new * exp(k_new)  # Convert to strike using forward
        surface_K_T[(K_new, T)] = sigma
    
    return surface_K_T

# Example usage
if __name__ == "__main__":
    # Original surface at S0 = 5500
    S0 = 5500
    r = 0.05
    q = 0.015
    surface_k_T = {
        (-0.1, 1/12): 0.25,  # 25% vol at k=-0.1, 1M
        ( 0.0, 1/12): 0.20,  # 20% vol at ATM, 1M
        ( 0.1, 1/12): 0.22,  # 22% vol at k=+0.1, 1M
    }
    
    # Spot moves to 5600 (+1.8%)
    S_new = 5600
    surface_K_T = sticky_delta_shift(surface_k_T, S0, S_new, r, q)
    
    # Display results
    print(f"Spot move: {S0} → {S_new} (+{100*(S_new/S0-1):.2f}%)")
    print("\nOriginal surface (log-moneyness space):")
    for (k, T), sigma in surface_k_T.items():
        print(f"  k={k:+.3f}, T={T:.4f}: σ={sigma:.2%}")
    
    print("\nShifted surface (strike space at new spot):")
    for (K, T), sigma in sorted(surface_K_T.items()):
        F_new = S_new * exp((r - q) * T)
        k_new = log(K / F_new)
        print(f"  K={K:.2f}, T={T:.4f}: σ={sigma:.2%} (k={k_new:+.3f})")
```

**Expected output**:
```
Spot move: 5500 → 5600 (+1.82%)
Original surface (log-moneyness space):
  k=-0.100, T=0.0833: σ=25.00%
  k=+0.000, T=0.0833: σ=20.00%
  k=+0.100, T=0.0833: σ=22.00%

Shifted surface (strike space at new spot):
  K=4991.14, T=0.0833: σ=25.00% (k=-0.118)
  K=5516.07, T=0.0833: σ=20.00% (k=-0.018)
  K=6096.19, T=0.0833: σ=22.00% (k=+0.082)
```

> **⚠️ Common Pitfall**: Don't forget to shift k in the opposite direction! When spot increases, log-moneyness decreases (k_new = k - log_shift). This is counterintuitive but mathematically correct.

---

## 📚 Summary: Moneyness Concepts (Exercises 22.1-22.2)

**Key Takeaways**:
1. ✅ **Simple vs Log-Moneyness**: Simple (K/S) is intuitive but unstable; log (ln(K/F)) is stable under spot moves
2. ✅ **Translation Invariance**: Log-moneyness surfaces shift uniformly as spot moves, preserving shape
3. ✅ **Sticky-Delta Rule**: σ(k,T) fixed → instant scenario generation without recalibration
4. ✅ **Forward vs Spot**: Always use forward for moneyness, not spot (accounts for carry costs)

**Common Mistakes to Avoid**:
- ❌ Using spot instead of forward in log-moneyness calculations
- ❌ Forgetting the sign in k_new = k - log(F_new/F_old) 
- ❌ Confusing "in the money" with "profitable trade"
- ❌ Storing surfaces in strike space (poor stability)

**Practice Tips**:
1. **Always verify forward calculation**: Check if F > S when r > q, F < S when r < q
2. **Test log-moneyness shifts**: Verify that k_new = k - log_shift preserves vol levels
3. **Check coordinate systems**: Always confirm whether your data uses K, k, or m
4. **Validate implementations**: Use both approaches and compare results


---

<a id="exercise-22.3"></a>
## Exercise 22.3: FX Delta Conventions ⭐⭐

### (a) Forward calculation

**Given**: S = 1.1000, T = 1M = 1/12, r_EUR = 3%, r_USD = 5%

```
F = S·exp((r_USD - r_EUR)·T)
  = 1.1000·exp((0.05 - 0.03)·(1/12))
  = 1.1000·exp(0.02/12)
  = 1.1000·exp(0.0016667)
  = 1.1000·1.00167
  = 1.1018
```

**Production validation**: 
- Forward > Spot (r_USD > r_EUR) ✓
- EUR rate lower than USD rate ✓
- Forward premium reflects interest rate differential

### (b) Why strike K depends on σ

The delta of a put option depends on the implied volatility through the d₁ term in the Black-Scholes formula. In the FX convention used by the code below, we use the *premium-unadjusted (PU) forward delta* form:

```
Δ_put (PU forward) = N(d₁) − 1, with d₁ = [log(F/K) + 0.5·σ²·T] / (σ√T)
```

This is the PU forward-delta convention used in the code below.

Since d₁ contains σ, and delta depends on d₁, we have a circular dependency:
- To calculate K from delta, we need σ
- But σ is what we're trying to find from market quotes
- For premium-unadjusted (PU) forward delta there is a closed-form K(σ); for premium-adjusted (PA) delta you generally need an iterative solve.

**Production implementation**:
```python
from math import sqrt, exp
from scipy.stats import norm

def strike_from_delta_forward(S, T, r_dom, r_for, delta_target, sigma, option_type='put', premium_adjusted=False):
    """Closed-form K for premium-unadjusted forward delta; PA requires iteration.

    Convention: PU forward delta. For spot delta or premium-adjusted delta,
    you need a numerical solver on Δ(K) − Δ_target = 0.

    Args:
        S: spot FX rate (domestic per unit foreign)
        T: time in years
        r_dom: domestic rate (quote currency)
        r_for: foreign rate (base currency)
        delta_target: target delta (e.g., -0.25 for 25Δ put, +0.25 for call)
        sigma: implied volatility (annualized)
        option_type: 'put' or 'call'
        premium_adjusted: if True, raise NotImplementedError (requires solver)
    Returns:
        Strike K corresponding to the target delta under PU forward-delta convention.
    """
    F = S * exp((r_dom - r_for) * T)
    if premium_adjusted:
        raise NotImplementedError("Premium-adjusted delta requires numerical solve for K.")

    # PU forward delta: Δ_call = N(d1), Δ_put = N(d1) - 1
    # Preconditions: call → 0 < delta_target < 1; put → -1 < delta_target < 0
    if option_type == 'call':
        assert 0.0 < delta_target < 1.0, "call delta must lie in (0, 1)"
        d1 = norm.ppf(delta_target)
    else:  # put: delta_target < 0 ⇒ N(d1) = 1 + Δ_put
        assert -1.0 < delta_target < 0.0, "put delta must lie in (-1, 0)"
        d1 = norm.ppf(1.0 + delta_target)

    K = F * exp(-sigma * sqrt(T) * d1 + 0.5 * sigma * sigma * T)
    return K
```

Note: In FX, delta conventions vary (spot vs forward delta, premium-adjusted vs not). Use a forward-consistent definition (with F = S·exp((r - q)T)) and match the desk’s quoting convention.

### (c) Market convention stability

FX traders quote in delta-space because:
1. **Strike stability**: As spot moves, delta-based strikes adjust automatically
2. **Liquidity**: 25∆ options are more liquid than fixed strikes
3. **Hedging**: Delta-neutral strategies easier to communicate
4. **Cross-currency consistency**: Same delta across different currency pairs

**Example**: A fixed strike becomes more/less OTM as spot moves, while a “25Δ strike” is defined by the current delta convention and therefore adjusts with spot (by construction).

### (d) Intuitive meaning of "25 delta"

"25 delta" means the option’s delta is ±0.25 under a specific market delta convention (spot/forward, premium-adjusted or not). It is a *hedging ratio* definition, not a literal exercise probability.

---

<a id="exercise-22.4"></a>
## Exercise 22.4: Premium vs Volatility Quoting Trade-offs ⭐⭐⭐

**Cross-reference**: [Chapter 12: Greeks and Risk Management](../chapters/ch12_option_greeks_hedging_strategies.md) for vega calculations

### (a) Why vol spreads might be wider

The conversion from premium to vol involves the vega (∂C/∂σ), which varies with moneyness:

**For OTM options**:
- Vega is smaller (less sensitive to vol changes)
- Same premium change → larger vol change
- Bid-ask spread in vol space widens

**Mathematical relationship**:
```
Δσ ≈ ΔC / Vega
```
When vega is small (OTM), small premium changes create large vol changes. This is because:
- For ATM options: High vega → Small Δσ for given ΔC
- For OTM options: Low vega → Large Δσ for same ΔC

**Production insight**: This vega effect is why market makers quote wider spreads in vol space for OTM options, even when premium spreads are similar across strikes.

**Production example anchored to the exercise quotes**: SPY 1M ATM put, K=100, S=100, bid/ask = USD 2.50 / USD 2.75 (premium spread = USD 0.25). Inverting Black–Scholes (r ≈ 5%, q = 0, T = 30/365) gives σ_bid ≈ 23.2% and σ_ask ≈ 25.4% — a vol-space bid/ask of roughly 2.2 vol points for a USD 0.25 premium spread.

Contrast with K=95 (OTM put): same nominal USD 0.25 premium spread maps to a meaningfully *wider* vol spread because vega is smaller off-ATM:
- ATM vega per 1% vol change: ≈ 0.115 (≈ 11.5 per 1.0-vol-change × 0.01)
- OTM (K=95) vega per 1% vol change: ≈ 0.070
- Vol spread (ATM) ≈ 0.25 / 0.115 ≈ 2.2 vol pts
- Vol spread (OTM K=95) ≈ 0.25 / 0.070 ≈ 3.6 vol pts — ≈ 1.6× wider for the same premium spread

(Vega here is dollars-per-1%-vol-change; the analytic vega in part (b) is dollars-per-1.0-vol-change, ~100× larger. Always confirm whether your trading system reports vega in absolute or percent vol units.)

### (b) Vega effect on bid-ask spreads

**Vega decreases for OTM options** because:
- OTM options have lower probability of finishing ITM
- Less sensitivity to volatility changes
- Smaller vega → larger vol spread for same premium spread

**Detailed calculation**:
```
Vega = S·φ(d₁)·√T where d₁ = [log(S/K) + (r + σ²/2)T] / (σ√T)
```

**Example comparison** (r=0.05, σ=0.20, T=1/12, so σ√T ≈ 0.0577 and (r+σ²/2)T ≈ 0.00583):
- **ATM put** (K=100, S=100): d₁ ≈ 0.101, φ(d₁) ≈ 0.397, Vega = 100×0.397×√(1/12) ≈ 11.5
- **OTM put** (K=95, S=100): d₁ ≈ +0.99, φ(d₁) ≈ 0.244, Vega = 100×0.244×√(1/12) ≈ 7.0
- **Far OTM put** (K=90, S=100): d₁ ≈ +1.93, φ(d₁) ≈ 0.062, Vega = 100×0.062×√(1/12) ≈ 1.8

As you go OTM, vega decreases. For the same premium bid/ask, the implied-vol bid/ask spread typically widens because Δσ ≈ ΔC / Vega.

Note: with `log(S/K)` in d₁, OTM-put strikes (`K < S`) have `d₁ > 0`; vega depends on `φ(d₁)`, which decreases symmetrically as `|d₁|` grows away from zero.

### (c) Trader perspective on "20 vol"

Traders prefer "20 vol" over "USD 2.50" because:
1. **Scale-invariant**: Works across different spot levels
2. **Comparable**: Can compare across strikes and maturities
3. **Intuitive**: Directly relates to expected price movement
4. **Standardized**: Universal language across markets

### (d) When premium quoting is more appropriate

Premium quoting is better when:
1. **Illiquid options**: No reliable vol quotes available
2. **Exotic products**: Complex payoffs where vol concept less clear
3. **P&L/accounting**: Many systems and stakeholders reason in currency units
4. **Wide spreads**: When bid-ask in vol space becomes meaningless

---

<a id="exercise-22.5"></a>
## Exercise 22.5: SVI Parameter Intuition ⭐⭐
**Cross-reference**: [Chapter 11: Black-Scholes Model](../chapters/ch11_black_scholes_model_via_replication.md) for volatility concepts, [Chapter 12: Greeks and Risk Management](../chapters/ch12_option_greeks_hedging_strategies.md) for delta hedging

### (a) ATM total variance calculation

**Given parameters**: a = 0.042, b = 0.18, ρ = -0.65, m = 0.05, σ = 0.15

Let's calculate the ATM total variance step by step using the SVI formula at k = 0:

**SVI Formula**: w(k) = a + b[ρ(k-m) + √((k-m)² + σ²)]

**Step 1: Substitute k = 0 (ATM)**
```
w(0) = a + b[ρ(0-m) + √((0-m)² + σ²)]
     = a + b[-ρm + √(m² + σ²)]
```

**Step 2: Calculate the square root term**
```
√(m² + σ²) = √(0.05² + 0.15²)
           = √(0.0025 + 0.0225)
           = √0.025
           = 0.1581
```

**Step 3: Calculate the bracket term**
```
-ρm + √(m² + σ²) = -(-0.65)·0.05 + 0.1581
                  = 0.0325 + 0.1581
                  = 0.1906
```

**Step 4: Calculate b times the bracket**
```
b[-ρm + √(m² + σ²)] = 0.18 × 0.1906
                     = 0.0343
```

**Step 5: Add the constant term a**
```
w(0) = a + 0.0343
     = 0.042 + 0.0343
     = 0.0763
```

> **💡 Key Result**: The ATM total variance is w(0) = 0.0763. This is the "base level" of the volatility surface.

**Step 6: Convert to implied volatility**

For a 1-year option (T = 1), the ATM implied vol is:
```
σ_ATM = √(w(0)/T) = √(0.0763/1) = √0.0763 = 0.276 = 27.6%
```

> **⚠️ Common Pitfall**: Don't forget to divide by T when converting total variance to implied volatility! Many students compute √w(0) directly, which only works when T = 1 year.

### (b) Wing slopes calculation

```
s₋ = b(1 - ρ) = 0.18(1 - (-0.65)) = 0.18(1.65) = 0.297
s₊ = b(1 + ρ) = 0.18(1 + (-0.65)) = 0.18(0.35) = 0.063
```

Since ρ is negative here, the left/put wing slope is larger than the right/call wing slope: the smile is steeper on the put side (equity-style skew).

### (c) Parameter controlling equity skew

**The ρ parameter primarily controls equity skew** because:
- It determines the asymmetry between left and right wing slopes
- Negative ρ makes s₋ > s₊ (left wing steeper than right)
- This creates the typical equity "smirk" (higher vol for puts than calls)
- The skew direction is directly controlled by the sign of ρ

**Other parameters' roles**:
- **a**: vertical level offset (the floor before adding wing contributions; ATM variance is $w(0)$, not $a$)
- **b**: overall wing-scale, multiplying both wing slopes $s_\pm = b(1\pm\rho)$
- **m**: horizontal translation parameter (the minimum is at $k^\ast = m - \rho\sigma/\sqrt{1-\rho^2}$, not at $k=m$)
- **σ**: Curvature (how smooth the transition) - controls smile smoothness

**Production example**: SPX 1M surface
- ρ = -0.65 → Strong negative skew (crash fear)
- b = 0.18 → Moderate smile amplitude
- m = 0.05 → Slight shift toward calls (OTM-call side, k > 0)
- **Result**: Typical equity smirk with higher vol for puts

### (d) Market behavior differences

**Equity markets (ρ typically negative)**:
- Crash fear premium (puts more expensive)
- Downside protection demand
- Skew reflects risk aversion

**FX markets (ρ closer to zero)**:
- More symmetric risk (both directions possible)
- Less crash fear (currencies don't "crash" like stocks)
- FX skew depends on the pair: USD/JPY skew typically favors JPY-strength puts (insurance against yen rallies in risk-off, where USD/JPY falls), EM pairs skew toward USD-strength (calls on USD/EM). The symmetry varies across pairs and regimes; major G10 crosses typically show less one-sided skew than equity indices.
 
In practice, the sign and magnitude of skew are asset- and regime-dependent; the key point is that ρ controls the left/right asymmetry of the wings in raw SVI.

---

## 📚 Summary: Moneyness, Quoting Conventions, and SVI Parameter Roles (Exercises 22.3–22.5)

**Key SVI parameter roles**:
- **a**: level (shifts the smile up/down in total variance)
- **b**: wing scale (how steep the linear wings are)
- **ρ**: skew direction/asymmetry (tilts left vs right wings)
- **m**: horizontal shift (moves the minimum left/right)
- **σ**: curvature (smoothness around the minimum)

**Raw SVI wing slopes** (useful for Lee-type tail gates):
```
Left/put wing:  s₋ = b(1 - ρ)
Right/call wing: s₊ = b(1 + ρ)
```
In practice, a common safety gate is enforcing $s_-\le 2$ and $s_+\le 2$, plus non-negativity at the minimum:
```
w_min = a + bσ√(1-ρ²) ≥ 0
```

**Common Mistakes**:
- ❌ Forgetting to check wing slopes against Roger Lee bounds
- ❌ Using premium spreads instead of vol spreads for OTM options
- ❌ Ignoring the circular dependency in FX delta conventions (K depends on σ)
- ❌ Not accounting for vega when converting premium to vol spreads

---

<a id="exercise-22.6"></a>
## Exercise 22.6: Multi-Start Optimization Rationale ⭐⭐⭐
**Cross-reference**: [Chapter 18: Model Calibration](../chapters/ch18_greeks_transform_methods_calibration.md) for optimization techniques

### (a) Why SVI has multiple local minima

SVI calibration is **non-convex**: the objective is a nonlinear function of the parameters, and the same small set of quotes can often be matched in multiple ways.

> **🏔️ Mountain range analogy**: A local optimizer is “walk downhill until you can’t”. In a non‑convex landscape, that finds *a* valley, not necessarily *the deepest* valley.

Concrete reasons multiple local minima show up:

1. **Coupled parameters** (many “trade-offs”):
   - $(a,b)$ trade off level vs wing scale
   - $(b,\rho)$ trade off overall tilt vs skew sign/magnitude
   - $(m,\sigma)$ trade off horizontal shift vs curvature around the minimum

2. **Limited and noisy data**: with only a handful of liquid strikes (and weights that emphasize some quotes), different parameter sets can match the “trusted region” similarly well but behave very differently in the wings.

3. **Constraints and robust losses**: practical fits often include box bounds, penalties, or robust losses; these can introduce flat directions and sharp transitions that create additional basins.

### (b) Why Start 4 converged to worse RMSE

A “worse” fit from one start is exactly what you expect in a non‑convex problem:

- **Wrong basin**: the initial guess lands in a region where the optimizer can reduce error locally, but cannot reach the best candidate without “going uphill” first.
- **Different residual structure**: two candidates can have similar aggregate error, but one has *systematic* residuals (e.g., consistently high on puts, low on calls), which is a red flag even if the scalar objective looks close.
- **Early termination / active bounds**: optimizers can stop due to small gradients, step-size issues, or hitting parameter bounds/constraints.

Sanity check: always plot residuals vs $k$ and look for structure (shape) rather than just a single headline metric.

### (c) Production trade-off justification

Multi‑start is usually worth it if you have any meaningful downstream consumers (exotics, risk, hedging), because you’re buying **robustness**:

- fewer “bad fits” that fail QA or create unstable wings,
- more stable parameters day‑to‑day,
- more stable Greeks around ATM.

What to monitor to justify the extra compute:

- **Fit quality in the trusted strike range**, relative to bid/ask and relative to recent history.
- **Arbitrage gates**: butterfly, calendar, wing‑growth, slice positivity.
- **Parameter stability**: large unexplained jumps are suspicious (data or optimizer basin switches).
- **Greek stability**: especially around ATM where hedging and risk are most sensitive.
- **Fallback rate**: how often warm start fails and you rely on alternates.

Minimal implementation pattern (conceptual):

```text
starts = [theta_prev, jitter(theta_prev), atm_anchored_guess, random1, random2, ...]
candidates = []
for s in starts:
    theta = fit(s)
    if passes_qa(theta):
        candidates.append(theta)
if candidates:
    publish best candidate among candidates
else:
    publish last-good + alert
```

### (d) Warm start strategy risks

Warm starts are valuable because surfaces often evolve smoothly from day to day, so “yesterday’s parameters” are a reasonable guess for “today’s”.

What can go wrong:

1. **Regime/event moves**: the best basin can change abruptly (event risk, macro surprises).
2. **Bad inputs**: a few stale/outlier quotes can pull the optimizer away from the true basin.
3. **Constraint binding**: if a constraint becomes active, the warm start can “stick” to an edge solution.

Mitigation: use the warm start as *one* candidate among a small set of perturbations and random/anchored initializations, and always keep a last‑good fallback.

---

<a id="exercise-22.7"></a>
## Exercise 22.7: Natural SVI Advantages ⭐⭐⭐

### (a) Why natural parameters are "better separated"

In raw SVI, several parameters influence similar “shape features”, so the objective often has strong parameter correlations (trade‑offs). Natural SVI is designed so the main shape features are closer to “one knob each”.

Gatheral–Jacquier natural form:

$$
w(k) = \Delta + \frac{\omega}{2}\bigl[1 + \zeta\rho(k-\mu) + \sqrt{(\zeta(k-\mu)+\rho)^2 + 1 - \rho^2}\bigr].
$$

- **∆** is the **level offset** of $w$ (a vertical shift); $w(k)\ge \Delta$ for all $k$, with equality only in degenerate limits (e.g. $\omega=0$ or $|\rho|=1$).
- **ω** controls the overall **scale/curvature** of the smile.
- **ζ** controls the **skew intensity** (slope).
- **ρ** controls the **left/right asymmetry direction**.
- **μ** shifts the smile **horizontally**.

The ATM total variance is $w(0)$, which depends on $(\Delta, \mu, \rho, \omega, \zeta)$ but is dominated by $\Delta + \omega$ for small $|\mu|$. This separation often makes optimization and monitoring more stable.

### (b) Initialization strategy using the level offset

A practical seed for natural SVI is to choose Δ so that the ATM total variance matches the observed ATM implied variance:

$$
w(0) \approx \sigma_{ATM}^2(T) T.
$$

(A caveat on the prompt: $\Delta$ is the level offset of $w$, not literally $w(0)$. The ATM total variance $w(0)$ depends on all of $(\Delta,\omega,\zeta,\rho,\mu)$; for small $|\mu|$ and modest curvature it is dominated by $\Delta+\omega$, which is why $\Delta$ works well as a level anchor.)

A workable recipe is: set $\mu$ from the observed minimum, $\zeta$ from the wing curvature, $\rho$ from the skew sign, $\omega$ from the wing breadth, and finally pick $\Delta$ so that $w(0) \approx \sigma_{ATM}^2(T) T$. That gives you a stable level anchor; you can then refine the remaining parameters from a rough skew and curvature guess (or from a prior day).

### (c) Stochastic vol analogy

Natural SVI is a **parametrization of an implied smile**; Heston is a **dynamics model**. There is no universal one‑to‑one conversion between “natural SVI parameters” and “Heston parameters”.

The useful analogy is qualitative:

- The **overall variance level** (a combination of $\Delta$ and $\omega$ in natural SVI) corresponds to $v_0/\theta$ in Heston.
- The **slope** and **curvature** parameters map roughly to $\rho$ (correlation) and to $\xi$ (vol-of-vol), respectively; mean reversion also plays a role (and so does maturity).

A rough mapping at a single maturity:

| Natural SVI | Heston (qualitative) |
|---|---|
| $\Delta + \omega$ (level) | $v_0$ / $\theta$ (instantaneous and long-run variance) |
| $\zeta$ (skew intensity) | $\xi$ (vol-of-vol) |
| $\rho$ (smile asymmetry) | $\rho$ (spot–vol correlation, same sign) |
| $\mu$ (horizontal shift) | no direct analog (mostly forward placement) |

Caveat: an implied-smile parametrization (natural SVI fits one slice) and a dynamics model (Heston prices every maturity from one set of parameters) are not in one-to-one correspondence — these mappings hold per maturity, not across the whole term structure.

In practice, you use a natural SVI fit to build **good initial guesses** (level + skew direction) and then calibrate the dynamics model directly.

### (d) When to use each parameterization

Use the parameterization that gives stable fits and stable Greeks on your data:

- Prefer **raw SVI** for simplicity/legacy tooling and single-slice fits with reliable warm starts.
- Prefer **natural SVI** when you want better conditioning for optimization, more robust initialization, and easier monitoring of “level vs skew vs curvature” across time/tenor.

---

<a id="exercise-22.8"></a>
## Exercise 22.8: JW Constraints and Fit Quality ⭐⭐⭐⭐
**Cross-reference**: [Chapter 21: Stochastic Volatility Models](../chapters/ch21_stochastic_volatility_models.md) for extreme strike asymptotics

### (a) What b(1 + |ρ|) < 2 prevents

This is a **wing-growth constraint** motivated by Roger Lee–type tail bounds. In raw SVI the total-variance wings behave linearly:

- right/call wing slope: $s_+ = b(1+\rho)$
- left/put wing slope: $s_- = b(1-\rho)$

So enforcing $b(1+|\rho|)\le 2$ implies $s_+\le 2$ and $s_-\le 2$, which prevents the fitted wings from growing “too fast” as $|k|\to\infty$.

Note: Roger Lee's bound is strictly $s_\pm \lt 2$ (the slopes must be **strictly** below 2 for finite moments of one extra order); production gates typically enforce $b(1+|\rho|) \le 2 - \epsilon$ for a small safety margin $\epsilon$ rather than the non-strict inequality.

### (b) Is RMSE degradation acceptable?

Yes **if** the degradation is mainly in illiquid regions or remains within bid/ask in the trusted region. The point of a constrained fit is to prefer a surface that is *safe to consume* (pricing/risk/Greeks) over one that matches noisy quotes slightly better but fails basic economics.

It’s **not** acceptable if the constrained fit misses liquid strikes in a systematic way (e.g., wrong skew near ATM), because then the surface is not anchored to tradeable prices.

### (c) Unconstrained vs JW constrained fit

Two reasonable approaches:

**Unconstrained fit + post‑hoc checks/repair**
- **Pros**: can match quotes tightly; easier optimization; good for diagnostics (“what do quotes imply?”).
- **Cons**: can violate wing-growth/butterfly/calendar; needs a repair layer; may be less stable day‑to‑day.

**Constrained/JW-style fit**
- **Pros**: enforces key tail constraints during fitting; reduces the chance of publishing a surface that is unusable downstream.
- **Cons**: can bind hard and produce a visibly worse fit if quotes are inconsistent/noisy; may fail to find a feasible solution without good initialization.

### (d) When to reject constrained fit

You should reject a constrained fit when it is **not anchored to tradeable prices** or when it is clearly a symptom of inconsistent inputs, for example:

- The constrained fit misses liquid strikes by more than bid/ask, with a systematic residual pattern.
- The constraint is binding hard and the resulting smile shape is implausible in the trusted region.
- The constrained result fails other QA gates (butterfly/calendar on a grid, slice positivity, Greek smoothness).
- The optimizer cannot find a feasible solution even after re‑initialization (often a data quality or scope issue).

When that happens, the right “next move” is usually to (i) re‑check inputs and drop suspect quotes, (ii) tighten the trusted strike range, and/or (iii) fall back to an unconstrained fit with a post‑hoc repair gate or to last‑good.

---

<a id="exercise-22.9"></a>
## Exercise 22.9: Butterfly Arbitrage Economic Meaning ⭐⭐
**Cross-reference**: [Chapter 11: Black-Scholes Model](../chapters/ch11_black_scholes_model_via_replication.md) for option pricing foundations

### (a) What p(K, T) represents

**p(K, T)** is the **risk-neutral (pricing) density** at strike K and time T. It is the density under the pricing measure implied by option prices (not a real-world forecast).

**Why non-negative**: 
- Probability densities must be non-negative (you can't have negative probability!)
- p(K, T) represents the probability of underlying finishing at K
- Negative probability is meaningless

**Economic interpretation**: p(K, T) is the distribution that makes discounted payoffs price correctly under the pricing measure. It is implied by the surface of option prices.

**Mathematical relationship**: p(K, T) = e^(rT) · ∂²C/∂K², where C is the call price. This is why butterfly arbitrage requires ∂²C/∂K² ≥ 0 - we need positive probability densities!

This density is central because any European payoff can be expressed as an integral against $p(K,T)$ (formally, via replication).

### (b) Butterfly payoff non-negativity

**Butterfly spread**: Buy 1 put at K-Δ, sell 2 puts at K, buy 1 put at K+Δ

**Payoff at expiry** (for put butterfly):
- If S < K-Δ: Payoff = (K-Δ-S) - 2(K-S) + (K+Δ-S) = 0
- If K-Δ ≤ S < K: Payoff = 0 - 2(K-S) + (K+Δ-S) = S - K + Δ ≥ 0
- If K ≤ S < K+Δ: Payoff = 0 - 0 + (K+Δ-S) = K+Δ-S ≥ 0
- If S ≥ K+Δ: Payoff = 0

**Key insight**: The payoff is always non-negative (triangular shape), so the butterfly spread must have non-negative value to avoid arbitrage.

Note: Put-call parity transports convexity in $K$ across call/put prices, so the same density-positivity condition $\partial^2 C / \partial K^2 \ge 0$ implies $\partial^2 P / \partial K^2 \ge 0$ — a put butterfly is the same statement about $p(K,T)$.

### (c) Arbitrage exploitation

**If ∂²C/∂K² < 0 somewhere**:
- Butterfly spread has negative value
- Buying the butterfly has negative cost (i.e., the arbitrageur receives cash up-front); the payoff is non-negative; risk-free profit.

### (d) Why ∂²w/∂k² ≥ 0 is necessary but not sufficient

The density positivity condition involves both $w'(k)$ and $w''(k)$, not just “convexity of $w$”.

- A quick necessary red flag is $w''(k) \lt 0$ somewhere, but $w''(k)\ge 0$ alone does **not** certify no butterfly arbitrage.
- The standard check in implied‑vol coordinates uses the **g(k) condition**: sample $g(k)\ge 0$ on a dense grid.

One common form is:

$$
g(k) = \left(1 - \frac{k w'(k)}{2 w(k)}\right)^2 - \frac{(w'(k))^2}{4}\left(\frac{1}{w(k)} + \frac{1}{4}\right) + \frac{w''(k)}{2} \ge 0.
$$

---

<a id="exercise-22.10"></a>
## Exercise 22.10: Calendar Arbitrage Detection ⭐⭐⭐
**Cross-reference**: [Chapter 21: Stochastic Volatility Models](../chapters/ch21_stochastic_volatility_models.md) for surface dynamics

### (a) Violation identification

**Given**: w(k=-0.1, T₁=0.083) = 0.008, w(k=-0.1, T₂=0.25) = 0.007

**Check**: w(k, T₂) ≥ w(k, T₁) for all k
- w(-0.1, 0.25) = 0.007 < w(-0.1, 0.083) = 0.008
- **Violation**: 0.007 < 0.008 ✗

**This is a calendar arbitrage violation** because longer-dated options have lower total variance than shorter-dated options at the same moneyness.

**Mathematical requirement**: For no calendar arbitrage, we need ∂w/∂T ≥ 0 for all k, which means w(k, T₂) ≥ w(k, T₁) whenever T₂ > T₁.

**Sanity check (optional)**: you can convert to implied vols to get a feel for scale:
- 1M slice: $\sigma \approx \sqrt{0.008/0.083}$
- 3M slice: $\sigma \approx \sqrt{0.007/0.25}$

Note: a downward‑sloping implied‑vol term structure can be perfectly fine; the arbitrage issue here is specifically that **total variance** $w(k,T)$ decreased with maturity at fixed $k$.

### (b) Economic interpretation

**Calendar spread arbitrage**:
- Buy longer option (3M), sell shorter option (1M)
- Cost: C(K, T₂) - C(K, T₁)
- Under flat `r = q` (or after netting carry so the forward is constant in T), if w(T₂) < w(T₁), then C(T₂) < C(T₁)
- Cost is negative (receive money)
- (More generally, if `r > q` so the forward `F(T)` is non-decreasing in `T`, this same direction holds; for high-q/low-r regimes, do the price-monotonicity check directly on call prices `C(K,T)`, not just on `w`.)
- At expiry T₁, longer option still has time value
- Risk-free profit

**Market implication**: This suggests the 3M slice is underpriced relative to 1M, or there's a data quality issue.

### (c) Why dense grid is necessary

**Sparse grid problems**:
- Might miss violations between observed points
- Interpolation between points can hide violations
- False sense of security

**Dense grid benefits**:
- Catches violations at any moneyness level
- Provides comprehensive arbitrage check
- Essential for production systems

**Concrete example**: suppose at the two anchors $k=-0.10$ and $k=+0.10$ you have $w_1(\pm 0.10) = 0.012$ and $w_2(\pm 0.10) = 0.013$ (so $w_2 \ge w_1$ at both endpoints — looks fine), but the two SVI slices have different curvatures and $w_1(0) = 0.009$ while $w_2(0) = 0.008$. The slices **cross between knot points** at $k=0$ — checking only $k=\pm 0.10$ misses a real calendar violation at the ATM. This is exactly why production gates evaluate $w_2(k) - w_1(k)$ on a fine grid (e.g., 200+ points) spanning the trusted range.

### (d) Production impact (why it matters)

Calendar violations can create **static arbitrage** and can destabilize downstream pricing and Greeks (especially if you interpolate/extrapolate after fitting).

In practice you typically:
- **block publish** if the violation is material,
- try a **calendar repair** (e.g., enforce monotonicity in $T$ in total variance, then re-check butterfly/wing gates),
- or **fall back** to the last-good surface and alert for review.

---

## 🎓 Wrap-up (Exercises 22.1–22.10)

**Fast Path takeaways**:
- Work in log-moneyness: $k=\log(K/F)$ and total variance $w=\sigma_{BS}^2 T$.
- Quote conventions are part of the input: match delta conventions (especially in FX) and know when premium-vs-vol quoting matters.
- Pick fits by **fit + QA**: fit the trusted region, then enforce butterfly/calendar/wing-growth gates before publishing.
- Use multi‑start (warm start + a few alternates) and keep a last‑good fallback to avoid optimizer basin failures.

### Next steps

- Continue to Part B: [Chapter 22 Solutions Part B →](ch22_solutions_b.md) (Exercises 22.11–22.20)
- Review prerequisites:
  - [Chapter 11: Black-Scholes Model](../chapters/ch11_black_scholes_model_via_replication.md)
  - [Chapter 12: Greeks and Risk Management](../chapters/ch12_option_greeks_hedging_strategies.md)
  - [Chapter 18: Model Calibration](../chapters/ch18_greeks_transform_methods_calibration.md)

---

**End of Part 1 - Solutions for Exercises 22.1-22.10**

**Next**: [Chapter 22 Solutions Part B →](ch22_solutions_b.md) (Exercises 22.11–22.20)

---

**Navigation**:
- **Back to Chapter**: [Chapter 22: Volatility Surface Engineering →](../chapters/ch22_volatility_surface_engineering.md)
- **Next Part**: [Chapter 22 Solutions Part B →](ch22_solutions_b.md)
- **Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)
- **Chapter 23**: [Equity Model Calibration Playbooks →](../chapters/ch23_equity_model_calibration_playbooks.md)
