## Chapter 22 Solutions Part B: Volatility Surface Engineering (Exercises 22.11–22.20)

**Navigation**:
- **Back to Chapter**: [Chapter 22: Volatility Surface Engineering →](../chapters/ch22_volatility_surface_engineering.md)
- **Main Solutions**: [Chapter 22 Solutions (Exercises 22.1-22.10) →](ch22_solutions_a.md)
- **Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)
- **Chapter 23**: [Equity Model Calibration Playbooks →](../chapters/ch23_equity_model_calibration_playbooks.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 22.11: Roger Lee Bounds Validation ⭐⭐⭐](#exercise-22.11)
- [Exercise 22.12: Surface Repair Trade-offs ⭐⭐⭐⭐](#exercise-22.12)
- [Exercise 22.13: SVI vs Spline Interpolation ⭐⭐⭐](#exercise-22.13)
- [Exercise 22.14: Wing Extrapolation Model Risk ⭐⭐⭐](#exercise-22.14)
- [Exercise 22.15: FX RR/BF Market Convention ⭐⭐⭐](#exercise-22.15)
- [Exercise 22.16: Andreasen-Huge Time Interpolation ⭐⭐⭐⭐](#exercise-22.16)
- [Exercise 22.17: Sticky Rules Hedging Implications ⭐⭐⭐](#exercise-22.17)
- [Exercise 22.18: Sticky-β Regression Methodology ⭐⭐⭐⭐](#exercise-22.18)
- [Exercise 22.19: VaR Under Different Sticky Rules ⭐⭐⭐⭐](#exercise-22.19)
- [Exercise 22.20: Production Workflow Design ⭐⭐⭐⭐⭐](#exercise-22.20)

---


<a id="exercise-22.11"></a>
## Exercise 22.11: Roger Lee Bounds Validation ⭐⭐⭐

**Problem**: Verify that SVI parameters satisfy Roger Lee bounds and understand the economic implications of violations.

### (a) Wing slopes calculation

**Given**: b = 0.18, ρ = -0.65

You'll calculate the wing slopes using the SVI asymptotic formula:

$$
s_{-} = b(1-\rho) = 0.18(1-(-0.65)) = 0.18\times 1.65 = 0.297
$$

$$
s_{+} = b(1+\rho) = 0.18(1+(-0.65)) = 0.18\times 0.35 = 0.063
$$

Note: For ρ < 0 (negative skew), the left wing slope s₋ is steeper, and the right wing slope s₊ is gentler.

**Key intuition**: Negative $\rho$ makes the left/put wing slope $s_-$ larger than the right/call wing slope $s_+$, matching the common “equity smirk” asymmetry.

### (b) Roger Lee bounds check

**Roger Lee bounds require**: s₋, s₊ ≤ 2 for no-arbitrage/martingale conditions

**Validation**:
- s₋ = 0.297 < 2 ✓
- s₊ = 0.063 < 2 ✓

**Both bounds satisfied** - no arbitrage in extreme strikes.

### (c) Extreme case violation

**Given**: b = 2.5, ρ = -0.8

$$
s_{-} = b(1-\rho) = 2.5(1-(-0.8)) = 2.5\times 1.8 = 4.5
$$

$$
s_{+} = b(1+\rho) = 2.5(1+(-0.8)) = 2.5\times 0.2 = 0.5
$$

**Check**: s₋ = 4.5 > 2 ✗

**Violation**: Left wing slope exceeds Roger Lee bound, creating arbitrage opportunity. (Both wing slopes must satisfy `s ≤ 2` independently. Here `s₊ = 0.5` passes; the `s₋ = 4.5` violation alone is enough to reject the slice.)

### (d) Economic consequence

**If Lee bounds are violated** (s₊ > 2 or s₋ > 2):

**Mathematical issue**: The wing slopes determine how fast total implied variance grows with absolute log-moneyness. If w(k)/|k| → s_± as k → ±∞ and s_± > 2, option prices violate martingale conditions—the tail distribution has "too much mass."

**Economic implications**:
- Far OTM options become too expensive relative to strike level
- Call spreads can be worth more than their maximum payoff
- Butterfly spreads have negative prices (impossible!)
- The implied risk-neutral density becomes non-integrable
In short: violating Lee-type bounds typically means the extrapolated wings are not economically consistent, and downstream pricing/Greeks in the far wings become untrustworthy (or outright arbitrageable).

### (e) Bonus: Slice Positivity Verification (w_min ≥ 0)

**Problem**: Verify slice positivity w_min ≥ 0 and locate the minimum point k* analytically. This is critical because negative total variance is economically meaningless and breaks pricing models.

**Cross-reference**: This builds on butterfly arbitrage (Exercise 22.8) and Lee bounds (Exercise 22.11). Together, they ensure the surface is economically valid. See also Ch 21 for risk-neutral density interpretation.

**Given SVI parameters**: a = 0.042, b = 0.18, ρ = -0.65, m = 0.05, σ = 0.15

**Step 1: Find minimum point $k^\ast$ analytically**

We need to minimize the SVI formula with respect to k:

$$
w(k) = a + b\left[\rho(k-m) + \sqrt{(k-m)^2 + \sigma^2}\right]
$$

$$
w'(k) = b\left[\rho + \frac{k-m}{\sqrt{(k-m)^2 + \sigma^2}}\right] = 0
$$

Setting the derivative to zero and solving for k*:

$$
\rho + \frac{k^\ast - m}{\sqrt{(k^\ast - m)^2 + \sigma^2}} = 0
$$

💡 **Key Intuition**: The minimum occurs where the directional effect (ρ term) exactly balances the curvature term. For negative ρ (equity skew), the minimum is shifted to the right of m.

$$
k^\ast = m - \frac{\rho \sigma}{\sqrt{1-\rho^2}} \approx 0.178
$$

and substituting back, $w_{\min} = a + b \sigma \sqrt{1-\rho^2}$.

**Step 2: Calculate minimum value w_min**

Using k* = 0.178 (calculated in Step 1):
```
w_min = w(k*) = a + b{ρ(k*-m) + √[(k*-m)² + σ²]}
w_min = 0.042 + 0.18{(-0.65)(0.178-0.05) + √[(0.178-0.05)² + 0.15²]}
w_min = 0.042 + 0.18{(-0.65)(0.128) + √[0.0164 + 0.0225]}
w_min = 0.042 + 0.18{-0.0832 + √0.0389}
w_min = 0.042 + 0.18{-0.0832 + 0.1972}
w_min = 0.042 + 0.18(0.1140) = 0.042 + 0.0205 = 0.0625
```

Note: The calculation uses k* ≈ 0.178. With exact k* = m - ρσ/√(1-ρ²), the result is w_min ≈ 0.0625.

**Verification**: w_min = 0.0625 > 0 ✓

**Production implementation**:
```python
import numpy as np

def verify_slice_positivity(a, b, rho, m, sigma):
    """Verify SVI slice positivity and find minimum point"""
    # Find minimum point k*
    k_star = m - rho * sigma / np.sqrt(1 - rho**2)
    
    # Calculate minimum value
    w_min = a + b * (rho * (k_star - m) + np.sqrt((k_star - m)**2 + sigma**2))
    
    return k_star, w_min, w_min >= 0

# Example usage
k_star, w_min, is_positive = verify_slice_positivity(0.042, 0.18, -0.65, 0.05, 0.15)
print(f"Minimum point: k* = {k_star:.4f}")
print(f"Minimum value: w_min = {w_min:.4f}")
print(f"Slice positivity: {is_positive}")
```

**Output**:
```
Minimum point: k* = 0.1783
Minimum value: w_min = 0.0625
Slice positivity: True
```

**Sanity checks**:
- Verify $w_{\min}\ge 0$. If it is negative, the slice is invalid (negative total variance somewhere).
- If $w_{\min}$ is very close to zero, treat the slice as numerically fragile: re-check inputs, constraints, and the trusted strike range.

---

<a id="exercise-22.12"></a>
## Exercise 22.12: Surface Repair Trade-offs ⭐⭐⭐⭐

**Problem**: Analyze the trade-off between fit quality (RMSE) and arbitrage violations when repairing volatility surfaces. This is one of the most important production decisions you'll make.

**Cross-reference**: Builds on arbitrage constraints (Exercise 22.8-22.10) and connects to production workflow (Exercise 22.20). See Ch 18 for general calibration philosophy.

### (a) Fit vs arbitrage trade-off analysis

**Comparison of three repair methods**:
- **Unconstrained fit**: RMSE = 0.28 vol pts, 5% violations (125 of 2,500 grid points)
- **Penalty method (λ=10)**: RMSE = 0.34 vol pts, 0.1% violations (2-3 grid points)  
- **Projection method**: RMSE = 0.36 vol pts, 0% violations (guaranteed)

In this toy comparison, the **penalty** method is a reasonable compromise: it reduces violations dramatically (5% → 0.1%) while keeping the fit degradation smaller than the projection method.

That said, the “right” choice depends on *where* the residuals/violations live:
- If the remaining violations are only in far wings beyond the trusted strike range, penalty can be fine.
- If violations occur near liquid strikes, you usually need a stronger repair (or to revisit inputs/weights).

### (b) Penalty parameter selection

Treat $\lambda$ as a hyper‑parameter and pick it on a **Pareto frontier**:

1. Sweep $\lambda$ over a grid.
2. For each candidate, record (i) fit error in the trusted region and (ii) arbitrage violation severity on a dense grid.
3. Choose the smallest $\lambda$ that brings violations below your tolerance **without** introducing systematic misfit in liquid strikes.

In other words: increase $\lambda$ until violations are acceptable; stop before you start “fitting the constraint” more than the market.

### (c) When to prefer projection over penalty

Prefer **projection** when you need a hard “no-arbitrage certificate” (or when downstream consumers cannot tolerate any violation).

Prefer a **penalty** approach when you want a smoother trade‑off and you can tolerate tiny residual violations in regions that are already illiquid/noisy, as long as you monitor them.

### (d) Market trust vs arbitrage enforcement

**The fundamental question**: "Trust market or enforce arbitrage?"

Rule of thumb: **trust the market where it is liquid and internally consistent**, and **enforce constraints where data is sparse or clearly inconsistent**.

Concretely:
- In liquid strikes, you generally do not want to “repair away” real price information.
- In illiquid wings, small quote inconsistencies are common; enforcing no‑arb is often safer than extrapolating noisy quotes.

---

<a id="exercise-22.13"></a>
## Exercise 22.13: SVI vs Spline Interpolation ⭐⭐⭐

### (a) Why SVI alone for production

**SVI advantages for production**:
1. **Guaranteed smoothness**: No oscillations by construction
2. **Arbitrage control**: Can enforce constraints during fitting
3. **Interpretability**: Parameters have economic meaning
4. **Stability**: Robust to data quality issues
5. **Speed**: Fast evaluation for Greeks calculations

**Production insight**: Splines can introduce arbitrage violations and oscillations that cause hedging errors in live trading.

### (b) Why not use splines despite better RMSE

**Spline problems**:
1. **Arbitrage violations**: Can create negative second derivatives
2. **Oscillations**: Runge phenomenon in wings
3. **Overfitting**: Captures noise, not signal
4. **Instability**: Sensitive to data quality
5. **Greeks errors**: Oscillations cause hedging mistakes

Even if a spline achieves lower pointwise error on quoted strikes, it can behave poorly between quotes and in the wings. In production, you usually prefer a slightly “worse” fit that gives stable, smooth Greeks and passes no‑arbitrage gates.

### (c) Residual splines approach

**Method**: σ_final(k) = σ_SVI(k) + spline(residuals)

**Implementation**:
```python
from scipy.interpolate import CubicSpline
import numpy as np
# Assumes fit_svi(vol_data) and svi_vol(k, params) are defined as in Part A.

def svi_plus_spline_fit(vol_data, k_points, vol_market):
    """Fit SVI + spline on residuals"""
    # Step 1: Fit SVI
    svi_params = fit_svi(vol_data)
    svi_vols = [svi_vol(k, svi_params) for k in k_points]
    
    # Step 2: Calculate residuals
    residuals = [vol_market[i] - svi_vols[i] for i in range(len(k_points))]
    
    # Step 3: Fit spline to residuals
    spline = CubicSpline(k_points, residuals)
    
    # Step 4: Combine
    def final_vol(k):
        return svi_vol(k, svi_params) + spline(k)
    
    return final_vol
```

**Advantages**:
- Captures local mis-fits that SVI misses
- Maintains SVI's global structure
- Can improve fit quality

**Disadvantages**:
- Still can introduce arbitrage
- More complex implementation
- Requires careful validation

### (d) Why oscillations cause hedging errors

**Greeks calculation**:

$$
\Delta_{\text{eff}} = \frac{dC}{dS} = \frac{\partial C}{\partial S}\bigg|_\sigma + \frac{\partial C}{\partial \sigma}\cdot\frac{\partial \sigma}{\partial S} = \Delta_{BS} + \mathrm{Vega}\cdot\frac{\partial \sigma}{\partial S}.
$$

**Problem**: If σ(k) oscillates, then ∂σ/∂S oscillates, causing the *smile correction* to Delta to oscillate — the BS Delta itself stays well-behaved, but the effective Delta a market-maker uses for hedging swings.

**Production impact**:
- **Hedging errors**: Delta changes erratically as spot moves
- **PnL volatility**: Unpredictable mark-to-market changes
- **Risk management**: Greeks become unreliable
- **Trading costs**: Frequent rebalancing due to Delta changes

**Example**: SPX put with oscillating vol surface
- **Spot moves**: 5500 → 5490 → 5500
- **Smooth surface**: Delta changes smoothly
- **Oscillating surface**: Delta jumps around, causing over-hedging

**Production solution**: Use SVI for smooth, stable Greeks.

---

<a id="exercise-22.14"></a>
## Exercise 22.14: Wing Extrapolation Model Risk ⭐⭐⭐

### (a) Significance of 2% price difference

**Given**: SVI gives σ(0.5) = 32%, constant gives σ(0.5) = 28%

Whether 2% is “significant” depends on context, but for wing‑sensitive products it usually is:
- It reflects **model risk** (wing assumption), not random quote noise.
- The same wing assumption can move both **price and Greeks** materially (especially for barriers/digitals).
- It can be systematic across a whole book (many trades share similar wing exposure).

### (b) Communicating model risk to traders

Good communication is explicit and structured:
1. **Trusted strike range** used to fit the slice (what was actually anchored to quotes).
2. **Extrapolation rule** used beyond that range (SVI tails vs constant vs capped slope, etc.).
3. **Sensitivity**: show prices/Greeks under a small set of wing alternatives.
4. **Monitoring plan**: what you’ll track over time (fit stability, arbitrage metrics, wing sensitivity).

### (c) SVI vs constant extrapolation comparison

**SVI linear tails**:
- **Advantage**: consistent continuation of the fitted slice; linear wings with explicit wing‑growth checks.
- **Disadvantage**: can be too steep if the fitted parameters are driven by noisy/illiquid quotes.
- **Use case**: when wings are anchored by reliable data and QA gates pass.

**Constant extrapolation**:
- **Advantage**: simple and stable.
- **Disadvantage**: ignores the observed wing trend; can under‑ or over‑state tail risk depending on context.
- **Use case**: as a conservative fallback when wings are illiquid and you want stability over shape.

### (d) Defining "illiquid" for production

“Illiquid” should be defined by a **policy** tied to data quality and fit stability, for example:
- wide and unstable bid/ask (low depth),
- stale/indicative quotes (infrequent updates),
- inconsistencies with nearby strikes/maturities or with parity,
- calibration instability (small quote perturbations cause large wing changes).

The key is not a universal threshold, but a rule that makes your surface fail safely: tag the trusted region, choose a conservative extrapolation outside it, and keep the sensitivity visible.

---

<a id="exercise-22.15"></a>
## Exercise 22.15: FX RR/BF Market Convention ⭐⭐⭐

**Problem**: Convert FX market quotes (ATM, risk reversal, butterfly) to wing volatilities, then understand why FX markets use delta-based quoting.

**Cross-reference**: Uses delta calculations from Exercise 22.2 and feeds into SVI fitting from Exercise 22.4. See Ch 11 for Black-Scholes delta formulas.

### (a) Wing vols calculation

**Given FX market quotes** (typical EUR/USD 1M):
- ATM = 10.0%
- 25∆ RR (Risk Reversal) = -1.8%
- 25∆ BF (Butterfly) = 0.6%

**Market quoting convention**: FX markets quote three points that define the smile shape. You'll decompose these into actual wing volatilities:

```
σ_25∆_call = ATM + BF + RR/2 = 10.0 + 0.6 + (-1.8)/2 = 10.6 - 0.9 = 9.7%
σ_25∆_put = ATM + BF - RR/2 = 10.0 + 0.6 - (-1.8)/2 = 10.6 + 0.9 = 11.5%
```

**Verification** (always check your arithmetic in production!):
- RR = σ_call - σ_put = 9.7% - 11.5% = -1.8% ✓
- BF = (σ_call + σ_put)/2 - ATM = (9.7 + 11.5)/2 - 10.0 = 10.6 - 10.0 = 0.6% ✓

**Convention note**: this uses RR = σ_call − σ_put (so RR < 0 means puts are more expensive). Some references (e.g., Neftci) use the opposite sign RR = σ_put − σ_call. Always confirm the convention with your data vendor.

💡 **Key Intuition**: The butterfly measures the "smile curvature" (average wing premium over ATM), while the risk reversal measures "smile skew" (put-call asymmetry). In FX, BF is typically small (0.5-1.0%) but always positive, while RR can be large and signed.

### (b) Economic interpretation of RR = -1.8%

**Risk Reversal meaning**:
- **RR < 0**: Puts more expensive than calls
- **Market expectation**: Currency depreciation (EUR weakening vs USD)
- **Risk premium**: Downside protection more expensive than upside

**Production insight**: 
- **Trading signal**: Market expects EUR/USD to fall
- **Volatility**: Asymmetric smile indicates crash fear

### (c) Why 3-point SVI initialization is well-conditioned

**3-point smile advantages**:
1. **Underdetermined but well-seeded**: 3 anchor points seed a well-posed *initialisation* of the 5-parameter SVI, but the full fit still needs more strikes or a prior/regulariser
2. **Symmetric**: Put, ATM, call covers full smile range
3. **Liquid**: 25∆ and ATM are most liquid strikes
4. **Stable**: Well-separated points prevent overfitting

**Mathematical intuition**:
- **ATM**: Anchors the level (parameter a)
- **25∆ points**: Define skew (parameter ρ) and curvature (parameter b)
- **Symmetric**: Natural for SVI parameter estimation

**Production example**: EUR/USD 1M
- **3 points**: (K_put, 11.5%), (K_ATM, 10.0%), (K_call, 9.7%)
- **SVI fit**: Converges in 3-4 iterations
- **RMSE**: 0.05 vol points (excellent fit)

### (d) FX advantages over strike-volatility pairs

**Delta-based quoting benefits**:
1. **Stability**: Delta remains constant as spot moves
2. **Liquidity**: 25∆ options most liquid across all pairs
3. **Standardization**: Same delta across different currencies
4. **Hedging**: Delta-neutral strategies easier to communicate
5. **Risk management**: Greeks more intuitive in delta space

**Strike-based problems**:
- **Stale strikes**: Fixed strikes become illiquid as spot moves
- **Inconsistency**: Different strikes for different pairs
- **Hedging complexity**: Need to adjust strikes constantly
- **Liquidity**: Strike liquidity varies with spot level

**Production workflow**:
1. **Market quotes**: ATM, 25∆ RR, 25∆ BF
2. **Convert to wing vols**: Use formulas above
3. **Solve for strikes**: Iterative delta calculation
4. **Fit SVI**: 3-point smile initialization
5. **Validate**: Check Lee bounds and arbitrage

### (e) Bonus: RR/BF → (k,w) points (sketch)

To go from (ATM, RR, BF) to an SVI slice initializer, the common workflow is:
1. Convert RR/BF into wing vols (part (a)).
2. Solve for the corresponding **delta strikes** under the market’s delta convention (iterative, because delta depends on vol).
3. Convert strikes to log‑moneyness $k=\log(K/F)$ and vols to total variance $w=\sigma^2T$.
4. Use these points as an initializer, then fit to a richer strike set and validate butterfly/calendar/wing‑growth on a grid.

---

<a id="exercise-22.16"></a>
## Exercise 22.16: Andreasen-Huge Time Interpolation ⭐⭐⭐⭐

### (a) Why w(k,T) must be non-decreasing in T

For no calendar arbitrage, option values should not decrease as you extend maturity. A standard way to enforce this in surface work is:

- for each fixed $k$, require $w(k,T)$ to be **non‑decreasing** in $T$.

This implies, in particular:
- $w_{ATM}(T)$ should be non‑decreasing in $T$;
- for linear‑wing models (like raw SVI asymptotics), the **wing slopes** should not decrease with $T$ if you want calendar monotonicity to hold even in the far wings.

### (b) Why decreasing wing slopes can create far‑wing calendar issues

In the far left wing, models like SVI behave like $w(k,T) \approx s_-(T) |k| + \text{(lower order)}$ as $k\to-\infty$. If $s_-(T)$ decreases with maturity, then for sufficiently large $|k|$ you will eventually get

$$
w(k,T_2) \lt w(k,T_1) \quad (T_2 \gt T_1),
$$

which is exactly a calendar arbitrage violation. This is why “it looks fine near ATM” is not enough — calendar checks must include the wings.

### (c) Repair options: refit-with-penalty vs monotone projection in T

Two common repair patterns:

1. **Refit with a calendar penalty/constraint**
   - **Pros**: stays within your chosen parametric family; can preserve smoothness.
   - **Cons**: more optimization complexity; can be sensitive to weights/initialization; may fail if quotes are inconsistent.

2. **Project $w(k,\cdot)$ to be monotone in $T$ for each $k$** (on a k-grid)
   - **Pros**: simple and robust; gives a hard calendar guarantee on the chosen grid.
   - **Cons**: can introduce kinks in time; may require re‑smoothing; must re‑check butterfly after projection.

### (d) Validation after time interpolation/repair

After any time interpolation/repair:
- Re‑check **calendar** monotonicity on a dense $k$-grid across all adjacent maturities.
- Re‑check **butterfly** ($g(k)\ge 0$ on a grid) and **wing‑growth** bounds.
- Inspect **Greek smoothness** across time (avoid new kinks/oscillations).
- Confirm your **trusted strike range** tags still make sense for consumers.

---

<a id="exercise-22.17"></a>
## Exercise 22.17: Sticky Rules Hedging Implications ⭐⭐⭐

**Problem**: Compare sticky-strike and sticky-delta behavior under spot shocks, then understand which paradigm better describes real equity markets.

**Cross-reference**: This is fundamental for VaR calculations (Exercise 22.19) and sticky-β estimation (Exercise 22.18). See Ch 12 for Greeks formulas and Ch 26 for hedging strategies.

### (a) Sticky-strike behavior

Under sticky‑strike, the surface is stored as $\sigma(K,T)$. So for a fixed strike $K=5000$,

$$
\sigma(K=5000) \text{ is unchanged before vs after the spot move.}
$$

What *does* change is moneyness: $K/S$ moves closer to 1 as spot falls, so the option moves closer to ATM even though the volatility at that strike is held fixed by assumption.

### (b) Sticky-delta behavior

Under sticky‑delta, the surface is stored as $\sigma(k,T)$ with $k=\log(K/F)$ (often approximated as $\log(K/S)$ for short tenors in equity examples).

- New k for the same strike K=5000: $k_{new} = \log(5000/5225) \approx -0.0440$.
- New strike $K'$ at the old log-moneyness $k_{old} = \log(5000/5500)$: $K' = 5225 e^{k_{old}} = 5225 \cdot (5000/5500) = 4750$.

So sticky‑delta “moves the strike” with spot: the vol attached to a fixed‑delta point follows moneyness, not an absolute strike.

### (c) Vega risk comparison

Sticky‑strike exposes you mostly to the **underlying move** (with vol fixed at each strike).

Sticky‑delta exposes you to the underlying move **and** to the fact that a fixed strike's moneyness coordinate changes. Under sticky‑delta the σ(k) surface is frozen, so the σ attached to a fixed strike $K$ rolls along the existing skew as $k$ changes. On a down shock for an equity skew ($\partial\sigma/\partial k \lt 0$), the put strike's $k$ moves *toward* ATM (less negative), so σ at the fixed put strike *falls* — see the chapter's §22.5.2 worked example (K=5000 put, 5% down shock from S=5500 to 5225: σ(K=5000) goes from 25% to a smaller value). Whether this helps or hurts depends on direction: a long‑put hedger loses some of the "vol up on down move" benefit it gets under sticky‑strike; a short‑put desk gets vol relief that partly offsets the delta/gamma loss. The chapter (L1725) is explicit that the *sign* of the sticky‑delta vs sticky‑strike VaR gap depends on portfolio composition and shock size.

### (d) Why equity markets closer to sticky-delta

Equity markets often behave *between* sticky-strike and sticky-local-volatility. Kamal & Gatheral (2010), "Implied Volatility from Local Volatility", find empirically C ≈ 1.5 for SPX (where `C = (∂Σ_ATM/∂S) / (∂Σ/∂K)` is the spot-vol covariance normalised by skew slope). C = 0 corresponds to sticky-moneyness (sticky-delta), C = 1 to sticky-strike, C = 2 to sticky-local-vol; SPX sits around 1.5 — between sticky-strike and sticky-local-vol. The sticky-β formulation in chapter §22.5.3 is the natural empirical compromise.

Plausible mechanisms:
- Dealers and clients often reason in **delta/moneyness** rather than absolute strikes (liquidity concentrates around standard deltas).
- Equity skew/vol is state‑dependent (risk premia and hedging demand change as spot moves).

How to test it: estimate a sticky‑β (next exercise) by running the single-regressor regression $\Delta\sigma_t = \alpha + \gamma \Delta\log S_t + \varepsilon_t$ on a fixed-strike vol series (see Ex 22.18a for why the two-regressor form is degenerate), and check stability by tenor/moneyness bucket and across regimes.

---

<a id="exercise-22.18"></a>
## Exercise 22.18: Sticky-β Regression Methodology ⭐⭐⭐⭐

**Problem**: Estimate the sticky-β parameter from historical data using regression analysis, then understand when to trust or reject the estimate.

**Cross-reference**: This bridges theory (Exercise 22.17) to practice (Exercise 22.19 VaR). The regression methodology is similar to calibration techniques in Ch 18. Production implementation in Exercise 22.19b.

### (a) Identifiability — why the two-regressor form is singular

For a fixed strike $K_{fix}$, define $k_t = \log(K_{fix}/S_t)$. Then

$$
\Delta k_t = \log(K_{fix}/S_t) - \log(K_{fix}/S_{t-1}) = -\big(\log S_t - \log S_{t-1}\big) = -\Delta\log S_t.
$$

and to first order $\Delta\log S_t \approx \Delta S_t / S_{t-1}$, so $\Delta k_t \approx -\Delta S_t/S_{t-1}$ for small spot moves.

So $\Delta k$ and $\Delta\log S$ are perfectly collinear (up to sign), and the design matrix of the two-regressor regression

$$
\Delta\sigma_t = \alpha + \beta_S \Delta S_t + \beta_k \Delta k_t + \varepsilon_t
$$

is rank-deficient (any solution $(\beta_S, \beta_k)$ can be transformed to $(\beta_S + c,\ \beta_k + c S_{t-1})$ for arbitrary $c$, using $\Delta S_t \approx S_{t-1} \Delta\log S_t$; equivalently, the response only depends on the scalar $\beta_S S_{t-1} - \beta_k$, so $\beta_S$ and $\beta_k$ are not separately identified). The usable form is the single-regressor

$$
\Delta\sigma_t = \alpha + \gamma \Delta\log S_t + \varepsilon_t.
$$

### (b) β from γ via Taylor expansion

Under the sticky-β rule $k' = k - \beta\log(S'/S)$ where $k = \log(K/S)$, the new vol at the fixed strike $K_{fix}$ is $\sigma_{new}(K_{fix}) = \sigma_{orig}(k')$. At fixed strike, $\Delta\sigma(K_{fix}) = \sigma(k_t, t) - \sigma(k_{t-1}, t-1)$. Assuming the time-direct effect is small, expanding around $k$ with $k' - k = -\beta \Delta\log S$,

$$
\Delta\sigma(K_{fix}) \approx \frac{\partial\sigma}{\partial k}\cdot(k'-k) = \frac{\partial\sigma}{\partial k}\cdot(-\beta \Delta\log S) = -\beta\cdot\frac{\partial\sigma}{\partial k}\cdot\Delta\log S.
$$

Equating to the fitted $\gamma\cdot\Delta\log S$,

$$
\gamma = -\beta\cdot\frac{\partial\sigma}{\partial k} \quad\Longrightarrow\quad \beta \approx \gamma\big/(-\partial\sigma/\partial k).
$$

Sign convention: for an equity downward-skewed smile, $\partial\sigma/\partial k \lt 0$, so the denominator $-\partial\sigma/\partial k \gt 0$.

### (c) Numerical example

With $\gamma = -0.6$ (Δσ at fixed K moves -0.6 vol-points per unit Δlog S — the equity leverage-effect direction: σ rises on spot drops) and $-\partial\sigma/\partial k = 1.6$ (so $\partial\sigma/\partial k = -1.6$),

$$
\beta = -0.6\big/1.6 = -0.375.
$$

This lies **outside [0, 1]** — neither pure sticky-strike (β=0) nor pure sticky-delta (β=1) captures this regime. A negative β is a *defensible empirical signal* of a strong leverage effect (σ moves in the opposite direction from sticky-delta at fixed K), and should be reported with explicit uncertainty bands rather than clipped to [0,1]. See chapter §22.5.3 for the same worked example.

**Action items when β lands outside [0, 1]**:
- (i) report β as a range with explicit uncertainty bands (bootstrap or rolling-window CI);
- (ii) re-check the local skew slope estimate $\partial\sigma/\partial k$ (the denominator) — it is the most fragile input;
- (iii) split the estimate by tenor and by moneyness bucket, since β need not be constant;
- (iv) only cap to [0, 1] *after* explicit governance sign-off — never silently in code.

### (d) When to reject the estimate

Reject (or shrink heavily) when the calibration is not robust:
- $\gamma$ unstable across adjacent subsamples / tenor / moneyness buckets,
- low $R^2$ (regression is noise-dominated under small spot moves),
- $\partial\sigma/\partial k$ itself unstable (the local skew slope is sensitive to fit family and trusted strike range),
- β estimate sits far outside [0, 1] without a clear regime explanation.

Mitigations: rolling-window estimation with shrinkage toward a long-run prior; report β as a range; floor/cap β to [0, 1] only *after* explicit alerting and human review — never silently. Monitor regime changes (liquidity, hedging flows, risk premia) using stability across windows rather than reacting to single-period noise.

---

<a id="exercise-22.19"></a>
## Exercise 22.19: VaR Under Different Sticky Rules ⭐⭐⭐⭐

### (a) Why sticky-delta can produce larger losses than sticky-strike (for put-heavy portfolios)

The prompt asks why sticky‑delta *can* produce larger losses than sticky‑strike. Per chapter §22.5.2 (L1725), the sign of the gap depends on portfolio direction; the natural reading of "put-heavy" is a long‑put hedge book, and for that direction sticky‑delta is the more punishing rule:

- **Long put‑heavy book (hedger)** under a down shock: sticky‑strike keeps $\sigma(K_{\text{put}})$ high, so vega delivers a positive "vol up on down move" hedge contribution alongside the spot delta. Sticky‑delta lets $\sigma(K_{\text{put}})$ *fall* (the fixed put strike's $k$ rolls toward ATM along the negative skew, and σ at smaller $|k|$ is lower), so the vega hedge benefit shrinks → larger net loss after the spot delta is absorbed.
- **Short put‑heavy book** under a down shock: pure sticky‑delta gives $\sigma(K_{\text{put}})$ relief that partly offsets the delta/gamma loss; sticky‑strike locks σ(K) at the original high level, magnifying the loss. Sticky‑strike can be the more conservative rule for this direction.
- The regime where σ at fixed $K_{\text{put}}$ *rises* on a down shock (Ex 22.18c β = -0.375) is **not** pure sticky‑delta — it is the leverage‑effect / sticky‑local‑vol regime (β > 1 or β < 0). That regime is the worst case for short‑vol books and is sometimes used as a separate conservative bound even though it sits outside the [0,1] sticky‑β interval.

### (b) Conservatism

"Conservative" should mean "produces larger losses under adverse scenarios". Per (a), which rule is more conservative depends on portfolio direction; neither pure rule dominates uniformly. Sticky‑β interpolates between the two, and the negative‑β / sticky‑local‑vol regime is a separate conservative bound for short‑vol books.

**Worked sketch** (representative long 1M 25Δ-put hedge, 10% down shock, ATM vol = 20%, initial $k_{\text{put}} \approx -0.10$, local skew $\partial\sigma/\partial k = -1.6$). Δlog S ≈ -0.105, so Δk at the fixed put strike is +0.105 (k moves toward ATM):

- **Sticky-strike**: $\Delta\sigma(K_{\text{put}}) \approx 0$. The hedge picks up no vega benefit on top of the spot delta.
- **Sticky-delta**: $\Delta\sigma(K_{\text{put}}) \approx (\partial\sigma/\partial k)\cdot\Delta k = (-1.6)\cdot(+0.105) \approx -0.17$ vol-points (σ at the fixed strike *falls* by ~17 bps because k rolled toward less‑skewed moneyness).
- **For the long put hedger**: the vol‑down move costs vega · 0.17 vol‑pts of hedge profit, so sticky‑delta VaR > sticky‑strike VaR by that vega term. With vega ≈ 0.06 per share at ATM (rough 1M short‑dated 25Δ scale), the per‑share vol loss is ≈ 0.06 × 0.17 ≈ 0.010 = 1¢ per share, comparable to a few basis points of underlying notional — small in isolation but order‑of‑magnitude relevant for a book of millions of contracts.
- **For a short‑put desk**: signs reverse. Sticky‑delta gives short‑vol relief (Δσ < 0 helps the short), so sticky‑strike is the more conservative rule for that direction.
- Sticky‑β interpolates between the two; the leverage / negative‑β regime (Ex 22.18c, β = -0.375 with σ at K *rising*) is the worst case for short‑vol books and *not* captured by either pure sticky rule.

### (c) Backtesting and operationalization

If backtests suggest an intermediate β matches realized PnL better:
- estimate β robustly (bucket by tenor/moneyness; handle outliers),
- use rolling windows + shrinkage (avoid procyclical jumps),
- communicate uncertainty (β as a range, with a conservative stress scenario).

### (d) Choosing a β range for risk reporting

Choose β as a governed range:
- a stable baseline (long-window estimate),
- a stressed value (often closer to 1),
- update rules that require stability across windows/buckets before changing the reported β.

### (e) Bonus: Sticky-β Estimation + Backtesting Sketch (Toy)

**Problem**: Estimate sticky-β from historical data and backtest VaR accuracy.
This section is a toy sketch to illustrate a workflow; exact data definitions and conventions vary by desk/system.

**Given historical data**: 3 months of daily SPX option data (63 trading days)

**Step 1: Data preparation**
```python
import pandas as pd
import numpy as np
from scipy import stats
from sklearn.linear_model import LinearRegression

def prepare_sticky_beta_data(option_data):
    """Prepare data for sticky-β estimation.

    Note: 'spot_change' here is the simple return ΔS/S_{t-1} (pct_change),
    NOT Δlog S. The regression in estimate_sticky_beta() rebuilds Δlog S
    from np.log(spot).diff(); these are equivalent to first order but not
    identical, so don't substitute one for the other.
    """
    # Calculate log-moneyness and vol changes (the *_change columns below
    # are diagnostic only — the regression uses Δlog S directly).
    option_data['k'] = np.log(option_data['strike'] / option_data['forward'])
    option_data['vol_change'] = option_data['vol'].diff()
    option_data['spot_change'] = option_data['spot'].pct_change()  # ΔS/S_{t-1}, not Δlog S
    
    # Remove NaN values
    data_clean = option_data.dropna()
    
    return data_clean

# Load sample data (in practice, load from database).
# Fixed-strike series: a single focal strike K_fix is tracked over time;
# forward is derived from spot deterministically (no independent noise).
# Note: the simulated 'vol' here is pure noise — only the methodology demo matters.
np.random.seed(42)
K_FIX = 5500
spot_series = np.random.normal(5500, 50, 63)
sample_data = pd.DataFrame({
    'date': pd.date_range('2024-01-01', periods=63, freq='B'),
    'spot': spot_series,
    'strike': [K_FIX] * 63,
    'forward': spot_series * np.exp(0.05 * 1/12),  # rf*T with T = 1 month
    'vol': np.random.normal(0.20, 0.05, 63),
})

data = prepare_sticky_beta_data(sample_data)
print(f"Data shape: {data.shape}")
print(f"Date range: {data['date'].min()} to {data['date'].max()}")
```

**Step 2: Estimate sticky-β using single-regressor regression**
```python
# Single-regressor sticky-β estimation per chapter §22.5.3; the two-regressor
# form is rank-deficient (see part (a)) because Δk = -Δlog S at fixed strike.
def estimate_sticky_beta(data, neg_dsigma_dk=1.6):
    """Estimate sticky-β from a fixed-strike vol time series.

    Fits the single-regressor model Δσ_t = α + γ·Δlog S_t + ε_t,
    then translates γ to β via β ≈ γ / (-∂σ/∂k).
    """
    # Use log-spot changes (not pct_change) for Δlog S
    dlog_S = np.log(data['spot']).diff().dropna()
    dsigma = data['vol'].diff().dropna()
    # Align
    dsigma = dsigma.loc[dlog_S.index]

    X = dlog_S.values.reshape(-1, 1)
    y = dsigma.values

    reg = LinearRegression()
    reg.fit(X, y)

    gamma = reg.coef_[0]
    alpha = reg.intercept_
    beta = gamma / neg_dsigma_dk  # β ≈ γ / (-∂σ/∂k)

    r_squared = reg.score(X, y)
    residuals = y - reg.predict(X)
    rmse = np.sqrt(np.mean(residuals**2))

    return beta, gamma, alpha, r_squared, rmse

# Estimate parameters (with assumed local skew slope -∂σ/∂k = 1.6)
beta, gamma, alpha, r_squared, rmse = estimate_sticky_beta(data, neg_dsigma_dk=1.6)

print("Sticky-β Estimation Results:")
print(f"γ (fixed-K vol slope on Δlog S): {gamma:.4f}")
print(f"β = γ / (-∂σ/∂k): {beta:.4f}")
print(f"R²: {r_squared:.4f}")
print(f"RMSE: {rmse:.4f}")
```

**Output**: omitted (depends on your data). Use $R^2$, coefficient stability across buckets/windows, and residual diagnostics as sanity checks rather than hard “targets”.

**Step 3: Backtest VaR accuracy**

> **Toy sketch.** The formulas below are *not* VaR — they're a pedagogical
> placeholder showing how rule choice would change the *shape* of a PnL
> distribution. Real VaR requires portfolio Greeks (Vega, Vanna, Volga),
> rule-specific Δσ at each strike, full revaluation, and a PnL distribution
> over Monte Carlo paths. Do not use as a methodology.

```python
def backtest_sticky_beta_variance(data, beta, test_periods=21):
    """Backtest VaR accuracy using sticky-β"""
    results = []
    
    for i in range(test_periods, len(data)):
        # Training data (up to current point)
        train_data = data.iloc[:i]
        
        # Test data (current point)
        test_data = data.iloc[i]
        
        # Estimate β from training data
        beta_train, _, _, r_squared, _ = estimate_sticky_beta(train_data, neg_dsigma_dk=1.6)
        
        # Calculate VaR using different sticky rules
        spot_shock = -0.10  # 10% down shock
        
        # Sticky-strike VaR (β = 0)
        var_sticky_strike = calculate_var_sticky_strike(test_data, spot_shock)
        
        # Sticky-delta VaR (β = 1)
        var_sticky_delta = calculate_var_sticky_delta(test_data, spot_shock)
        
        # Sticky-β VaR (estimated β)
        var_sticky_beta = calculate_var_sticky_beta(test_data, spot_shock, beta_train)
        
        # Realized VaR (actual PnL)
        realized_var = calculate_realized_var(test_data, spot_shock)
        
        results.append({
            'date': test_data['date'],
            'beta': beta_train,
            'r_squared': r_squared,
            'var_sticky_strike': var_sticky_strike,
            'var_sticky_delta': var_sticky_delta,
            'var_sticky_beta': var_sticky_beta,
            'realized_var': realized_var
        })
    
    return pd.DataFrame(results)

# NOTE: The formulas below are *not* VaR — they're a pedagogical placeholder
# showing how rule choice would change the *shape* of a PnL distribution.
# Real VaR requires portfolio Greeks (Vega, Vanna, Volga), rule-specific Δσ
# at each strike, full revaluation, and a PnL distribution over Monte Carlo
# paths. Do not use as a methodology.
portfolio_vega_proxy = 1_000_000  # illustrative notional scaling

def calculate_var_sticky_strike(data, spot_shock):
    """Toy: under sticky-strike, σ at fixed K is unchanged → only spot move bites."""
    vol = data['vol']
    return abs(spot_shock) * vol * portfolio_vega_proxy

def calculate_var_sticky_delta(data, spot_shock):
    """Toy: under sticky-delta on a down shock, σ at a fixed put strike *falls* as
    the strike's moneyness rolls toward ATM along the negative equity skew (see
    Ex 22.17(c) and Ex 22.19(b)). The toy applies a vol-decrement proportional to
    the absolute shock; this is illustrative scaling only, not a real model."""
    vol = data['vol'] * max(0.0, 1.0 - abs(spot_shock) * 0.5)
    return abs(spot_shock) * vol * portfolio_vega_proxy

def calculate_var_sticky_beta(data, spot_shock, beta):
    """Toy: convex combination between the two extremes."""
    var_strike = calculate_var_sticky_strike(data, spot_shock)
    var_delta = calculate_var_sticky_delta(data, spot_shock)
    return beta * var_delta + (1 - beta) * var_strike

def calculate_realized_var(data, spot_shock):
    """Toy: stand-in for a realized PnL draw — not a VaR computation."""
    return abs(spot_shock) * data['vol'] * portfolio_vega_proxy * (1 + np.random.normal(0, 0.1))

# Run backtest
backtest_results = backtest_sticky_beta_variance(data, beta)
print(f"Backtest completed: {len(backtest_results)} test periods")
```

**Step 4: Analyze results**
```python
def analyze_backtest_results(results):
    """Analyze backtest results and select best β"""
    # Calculate errors vs realized VaR
    results['error_strike'] = abs(results['var_sticky_strike'] - results['realized_var'])
    results['error_delta'] = abs(results['var_sticky_delta'] - results['realized_var'])
    results['error_beta'] = abs(results['var_sticky_beta'] - results['realized_var'])
    
    # Calculate average errors
    mae_strike = results['error_strike'].mean()
    mae_delta = results['error_delta'].mean()
    mae_beta = results['error_beta'].mean()
    
    # Calculate percentage errors
    results['pct_error_strike'] = results['error_strike'] / results['realized_var'] * 100
    results['pct_error_delta'] = results['error_delta'] / results['realized_var'] * 100
    results['pct_error_beta'] = results['error_beta'] / results['realized_var'] * 100
    
    mape_strike = results['pct_error_strike'].mean()
    mape_delta = results['pct_error_delta'].mean()
    mape_beta = results['pct_error_beta'].mean()
    
    print("Backtest Results:")
    print(f"Sticky-strike MAE: ${mae_strike:,.0f} (MAPE: {mape_strike:.1f}%)")
    print(f"Sticky-delta MAE: ${mae_delta:,.0f} (MAPE: {mape_delta:.1f}%)")
    print(f"Sticky-β MAE: ${mae_beta:,.0f} (MAPE: {mape_beta:.1f}%)")
    
    # Select best method
    if mae_beta < min(mae_strike, mae_delta):
        print("Recommendation: Use sticky-β (best accuracy)")
    elif mae_strike < mae_delta:
        print("Recommendation: Use sticky-strike (best accuracy)")
    else:
        print("Recommendation: Use sticky-delta (best accuracy)")
    
    return results

# Analyze results
results_analysis = analyze_backtest_results(backtest_results)
```

**Output**: omitted. In practice you’d compare exception counts (VaR breaches) and error metrics across choices, and treat differences as model risk rather than “one true” sticky rule.

**Step 5: Production implementation**
```python
def production_sticky_beta_system(data, lookback_days=63, min_r_squared=None,
                                  neg_dsigma_dk=1.6):
    """Production system for sticky-β estimation and monitoring"""
    # Estimate β from recent data
    recent_data = data.tail(lookback_days)
    beta, gamma, alpha, r_squared, rmse = estimate_sticky_beta(recent_data,
                                                              neg_dsigma_dk)
    
    # Quality checks
    if min_r_squared is not None and r_squared < min_r_squared:
        print(f"Warning: Low R² ({r_squared:.3f}), consider shrinkage / default β")
        # In practice: fallback to a governance-approved default (or a β-range).
    
    # Return production parameters
    return {
        'beta': beta,
        'gamma': gamma,
        'alpha': alpha,
        'r_squared': r_squared,
        'rmse': rmse,
        'last_updated': data['date'].iloc[-1]
    }

# Production system
prod_params = production_sticky_beta_system(data)
print("Production Parameters:")
for key, value in prod_params.items():
    print(f"{key}: {value}")
```

**Production benefits**:
- **Data-driven**: β estimated from actual market behavior
- **Adaptive**: Updates automatically as market conditions change
- **Robust**: Quality checks prevent unreliable estimates
- **Backtested**: Validated against historical performance

**Risk management / governance (high level)**:
- **Quality checks**: reject/shrink estimates that are unstable across windows/buckets.
- **Fallback**: use a governance-approved default/range when the regression is unreliable.
- **Monitoring**: alert on abrupt β changes and weakening explanatory power.
- **Review**: periodic re-validation + model-risk sign-off.

---

<a id="exercise-22.20"></a>
## Exercise 22.20: Production Workflow Design ⭐⭐⭐⭐⭐

**Problem**: Design and optimize a complete end-to-end production workflow for intraday volatility surface updates, including bottleneck identification, guard prioritization, and fallback handling.

**Cross-reference**: This integrates all previous exercises into a complete production system. Uses SVI fitting (22.4), arbitrage checks (22.8-22.12), and sticky dynamics (22.17-22.19). See Ch 25 for data engineering patterns.

### (a) Workflow steps, bottlenecks, measurement

A typical intraday refresh pipeline looks like:

1. **Data pull**: quotes + spot/forwards + rates/dividends + metadata.
2. **Validation/cleaning**: filter stale/bad quotes; normalize to $(k,T)$; record what was filtered and why.
3. **Fit**: calibrate per‑tenor slices (e.g., SVI) with warm starts and guarded multi‑start.
4. **QA**: check no‑static‑arbitrage (butterfly/calendar), wing/Lee sanity checks, slice positivity, fit residuals, parameter stability, and ATM anchor drift.
5. **Publish**: write a versioned surface + metadata; update cache; expose quality flags.
6. **Monitor**: latency + guard dashboards; alerting.

**Most likely bottlenecks** are (i) the optimizer (multi‑start across tenors) and (ii) dense‑grid QA checks.

**How to measure**: instrument each stage (timers + tracing), track p50/p95/p99 latency per stage, and log “work done” counters (quotes kept, iterations, grid points checked). That lets you distinguish “slow due to bad data” from “slow due to compute”.

**Speed levers (without sacrificing correctness)**:
- parallelize per‑tenor fits and QA where safe,
- warm‑start from the last‑good parameters,
- adapt multi‑start depth to convergence diagnostics,
- keep QA grids adaptive (denser where curvature is high).

### (b) Guards: severity and actions

A pragmatic severity ordering is:

1. **Hard safety (reject / fallback)**: static‑arbitrage violations (butterfly and calendar) and gross wing‑pathology (e.g., Lee/positivity failures in the extrapolated region). These can imply inconsistent prices or densities; downstream consumers should not rely on such a surface.
2. **Data integrity (fallback / stale)**: staleness, missing tenors/strikes, inconsistent forwards, obviously bad markets. If the input is compromised, the right response is usually “publish last‑good + flag stale” rather than forcing a fit.
3. **Fit failure / misfit (retry or fallback)**: non‑convergence, extreme residuals, repair failures. Often indicates either bad data or that the parametric family cannot explain today’s quotes.
4. **Continuity / stability (warn / review)**: parameter jumps and ATM‑anchor drift. These are frequently “either real regime change or bad inputs”; treat them as a trigger for tighter QA and human review rather than an automatic reject.

**Thresholds** should be defined per market/bucket, calibrated on historical distributions, and treated as model‑risk parameters (change‑controlled and backtested).

**Priority summary** (five guards the prompt calls out):

| # | Guard | Severity tier | Default action |
|---|---|---|---|
| 1 | Arbitrage (butterfly + calendar) | Hard safety | Reject + fallback |
| 2 | ATM anchor drift | Hard safety (anchors downstream pricing) | Reject + fallback |
| 3 | Staleness / data integrity | Data integrity | Publish last-good + stale flag |
| 4 | Fit quality (RMSE / residuals) | Fit failure | Retry, then fallback |
| 5 | Parameter stability | Continuity | Warn + human review |

### (c) Fallback scenario handling

If a calibration run fails QA, the default safe behavior is:

- **Publish**: the last‑known‑good surface (and mark it as *stale* / *fallback* in metadata).
- **Signal**: expose explicit quality flags so downstream systems can decide whether to block trading, widen limits, or proceed with caution.
- **Alert + log**: persist the input quote snapshot (or an ID to reproduce it), the filter/cleaning decisions, the optimizer diagnostics, the guard results, and the candidate parameters. Notify owners with a clear reason code.
- **Retry policy (bounded)**: optionally retry with an alternative initialization, slightly different filters, or a different repair method — but avoid endless retries that hide systemic issues.
- **Human loop**: if the failure persists, route to manual review with a compact “repro bundle” (quotes + config + logs).

A useful mental model: the fallback surface is a *business continuity* tool; the investigation path is a *root‑cause* tool. Keep them separated.

**Common root causes and responses** (illustrative):

| Likely cause | Response idea | Notes |
|---|---|---|
| Bad quotes/outliers | tighten filters; refit; compare to last‑good | log what you dropped and why |
| Stale feed / missing data | publish last‑good + stale flag | treat as data incident |
| Genuine regime change | allow wider bounds; robust loss; adjust weights | expect stability guards to trigger |
| Numerical/compute issues | restart/rollback service; run health checks | keep instrumentation for capacity planning |

### (d) Versioning trade-offs

Keeping a short history of last‑good surfaces lets you:
- rollback quickly when guards trigger,
- diagnose changes (diff parameters / guard outputs),
- support auditability (what surface produced a risk number).

Trade‑offs:
- storage/caching overhead,
- operational complexity (what counts as “good”, retention policy),
- risk of serving something stale unless consumers see flags/version IDs.

A reasonable compromise is “keep a small N per underlying/tenor‑set, plus periodic durable snapshots for audit”.

### (e) Integration of all concepts — The complete production system

One helpful way to see Chapter 22 is as one pipeline:

```
[Market Data] → [Normalization] → [Slice Fits] → [No-arb QA + Repair] → [Interpolation] → [Publish + Risk Usage]
   (22.1–22.3)        (22.1–22.3)     (22.4–22.7)       (22.8–22.12)        (22.13–22.16)      (22.17–22.20)
```

**Phase 1: Data Preparation** (Exercises 22.1-22.3, 22.15)
- **22.1**: Convert absolute strikes to log-moneyness k = log(K/F)
- **22.2**: Solve for delta-based strikes (FX 25∆ puts/calls)
- **22.3**: Build forward curve from dividends/rates
- **22.15**: Convert FX RR/BF quotes to wing vols
- **Output**: Clean (k, σ) pairs ready for fitting

**Phase 2: SVI Calibration** (Exercises 22.4-22.7, 22.12)
- **22.4**: Fit raw SVI to each time slice
- **22.5-22.6**: Use natural or JW parameterization for better constraints
- **22.7**: Use sensible optimization tooling (warm starts, multi-start, stable parameterizations)
- **22.12**: Choose between a penalty/constraint approach vs a post‑fit projection/repair
- **Output**: SVI parameters (a, b, ρ, m, σ) for each tenor

**Phase 3: Arbitrage Validation** (Exercises 22.8-22.11)
- **22.8**: Check butterfly arbitrage (Gatheral g(k) ≥ 0 on a dense k-grid; ∂²w/∂k² ≥ 0 is a quick pre-filter only — see chapter §22.3.1)
- **22.9**: Check calendar arbitrage (∂w/∂T ≥ 0)
- **22.10**: Apply repair if violations detected
- **22.11**: Verify Roger Lee bounds (b(1+|ρ|) ≤ 2) and slice positivity (w_min ≥ 0)
- **Output**: Arbitrage-free surface, or trigger rollback

**Phase 4: Surface Interpolation** (Exercises 22.13-22.16)
- **22.13**: Within-slice interpolation (SVI formula, smooth by construction)
- **22.14**: Wing extrapolation (SVI linear tails vs constant)
- **22.16**: Time interpolation (Andreasen-Huge method for calendar-arbitrage-free)
- **Output**: Continuous surface σ(k, T) for any strike and tenor

**Phase 5: Risk Management Integration** (Exercises 22.17-22.19)
- **22.17**: Implement sticky-strike and sticky-delta shift functions
- **22.18**: Estimate sticky-β from historical regression
- **22.19**: Apply a chosen sticky rule (including an estimated β) inside scenario/VaR workflows
- **Output**: Scenario-shifted surfaces for risk calculations

**Phase 6: Orchestration + Publication** (Exercise 22.20)
- **22.20**: Put it together: pipeline + instrumentation + guards + fallbacks + versioning.

**Key integrations with other chapters**:
- **Ch 11 (Black-Scholes)**: Delta calculations, forward pricing (22.1-22.3)
- **Ch 12 (Option Greeks & Hedging Strategies)**: Vanna calculations under sticky rules (22.17, 22.19)
- **Ch 18 (Calibration)**: Optimization methods, regularization (22.4, 22.7, 22.12)
- **Ch 21 (Stochastic Volatility Models)**: Arbitrage constraints from local-vol/Heston, Dupire formula context (22.8-22.10)
- **Ch 23 (Calibration Playbooks)**: End-to-end SVI → Heston workflows
- **Ch 25 (Data Engineering)**: Market data pipelines, database design
- **Ch 26 (Hedging)**: Using sticky rules for dynamic hedging
- **Ch 27 (Monitoring)**: Parameter drift detection, model performance

**Integration insight**: It’s not “20 separate exercises” — it’s one coherent workflow where every step produces artifacts (parameters, QA flags, version IDs) that the next step relies on.

### (f) Bonus: Surface Versioning and Rollback (Sketch)

This is not a separate exercise in Chapter 22, but a practical extension of (b)–(d): treat each published surface as an immutable version with enough metadata to reproduce and audit it, and support fast rollback to a last‑good version.

**Cross-reference**: Related to the versioning discussion in (d) and the guard/fallback logic in (b)–(c). See Ch 25 for database patterns and Ch 27 for monitoring.

**Given requirements**:
- Keep last few good surfaces for rollback
- Automatic rollback on guard violations
- Version tracking and audit trail
- Performance monitoring

**Step 1: Surface versioning system**
```python
import uuid
from datetime import datetime, timedelta
from dataclasses import dataclass
from typing import Dict, List, Optional
import json

@dataclass
class SurfaceVersion:
    """Surface version metadata"""
    version_id: str
    timestamp: datetime
    parameters: Dict[str, float]
    rmse: float
    arbitrage_violations: int
    quality_score: float
    status: str  # 'active', 'rollback', 'archived'
    created_by: str
    metadata: Dict

class SurfaceVersionManager:
    """Manages surface versions and rollback operations"""
    
    def __init__(self, max_versions: int = 3):
        self.max_versions = max_versions
        self.versions: List[SurfaceVersion] = []
        self.current_version: Optional[SurfaceVersion] = None
        self.rollback_history: List[Dict] = []
    
    def create_version(self, parameters: Dict, rmse: float, 
                      arbitrage_violations: int, created_by: str = "system") -> SurfaceVersion:
        """Create new surface version"""
        version_id = str(uuid.uuid4())[:8]
        quality_score = self._calculate_quality_score(rmse, arbitrage_violations)
        
        version = SurfaceVersion(
            version_id=version_id,
            timestamp=datetime.now(),
            parameters=parameters,
            rmse=rmse,
            arbitrage_violations=arbitrage_violations,
            quality_score=quality_score,
            status='active',
            created_by=created_by,
            metadata={'creation_method': 'svi_fit'}
        )
        
        # Add to versions list
        self.versions.append(version)
        
        # New accepted surfaces always become current. Callers are expected to
        # have run guards first; if guards rejected the candidate, do not call
        # create_version (see GuardSystem.process_new_surface below).
        if self.current_version is not None:
            self.current_version.status = 'archived'
        self.current_version = version
        
        # Maintain max versions (FIFO; current is never evicted)
        self._maintain_max_versions()
        
        return version
    
    def _calculate_quality_score(self, rmse: float, arbitrage_violations: int) -> float:
        """Calculate quality score (0-100).

        Weights are illustrative. In production, quality_score is a tiebreaker
        only; eviction is time-ordered (see _maintain_max_versions).
        """
        # RMSE component (0-50 points)
        rmse_score = max(0, 50 - rmse * 100)  # 0.5 vol points = 0 score
        
        # Arbitrage component (0-50 points)
        arbitrage_score = 50 if arbitrage_violations == 0 else max(0, 50 - arbitrage_violations * 10)
        
        return rmse_score + arbitrage_score
    
    def _maintain_max_versions(self):
        """Keep only the most-recent `max_versions` versions (FIFO eviction).

        Rationale: rollback to a stale 'best-quality' surface from days ago is
        dangerous (forwards, divs, regime all moved). Always keep the most-recent
        surfaces; quality_score is only used as a tiebreaker on creation.
        The current version is never evicted.
        """
        if len(self.versions) <= self.max_versions:
            return
        # Order by timestamp ascending; the most-recent are at the end.
        self.versions.sort(key=lambda v: v.timestamp)
        recent = self.versions[-self.max_versions:]
        if self.current_version is not None and self.current_version not in recent:
            # Always keep the current version, even if it's older.
            recent[0] = self.current_version
        self.versions = recent
    
    def rollback_to_version(self, version_id: str, reason: str = "guard_violation") -> bool:
        """Rollback to specific version"""
        target_version = next((v for v in self.versions if v.version_id == version_id), None)
        
        if not target_version:
            print(f"Version {version_id} not found")
            return False
        
        if target_version == self.current_version:
            print(f"Already at version {version_id}")
            return True
        
        # Record rollback
        rollback_record = {
            'timestamp': datetime.now(),
            'from_version': self.current_version.version_id if self.current_version else None,
            'to_version': version_id,
            'reason': reason,
            'quality_improvement': target_version.quality_score - (self.current_version.quality_score if self.current_version else 0)
        }
        self.rollback_history.append(rollback_record)
        
        # Update statuses
        if self.current_version:
            self.current_version.status = 'rollback'
        target_version.status = 'active'
        self.current_version = target_version
        
        print(f"Rolled back to version {version_id} (quality: {target_version.quality_score:.1f})")
        return True
    
    def get_rollback_candidates(self) -> List[SurfaceVersion]:
        """Get available rollback candidates"""
        return [v for v in self.versions if v.status != 'active']
    
    def get_version_history(self) -> List[Dict]:
        """Get complete version history"""
        return [
            {
                'version_id': v.version_id,
                'timestamp': v.timestamp.isoformat(),
                'quality_score': v.quality_score,
                'rmse': v.rmse,
                'arbitrage_violations': v.arbitrage_violations,
                'status': v.status
            }
            for v in sorted(self.versions, key=lambda x: x.timestamp, reverse=True)
        ]

# Initialize version manager
version_manager = SurfaceVersionManager(max_versions=3)
print("Surface versioning system initialized")
```

**Step 2: Guard-triggered rollback system**
```python
class GuardSystem:
    """Guard system for surface quality monitoring"""
    
    def __init__(self, version_manager: SurfaceVersionManager):
        self.version_manager = version_manager
        self.guard_thresholds = {
            'rmse_spike': 1.5,  # 1.5x rolling average
            'arbitrage_violations': 5,  # Max violations
            'parameter_jump': 3.0,  # 3x historical std
            'quality_drop': 20  # 20 point quality drop
        }
        self.rolling_rmse = []
        self.parameter_history = []
    
    def check_guards(self, new_parameters: Dict, new_rmse: float, 
                    arbitrage_violations: int) -> Dict[str, bool]:
        """Check all guards and return violation status"""
        violations = {}
        
        # RMSE spike guard
        if len(self.rolling_rmse) > 0:
            avg_rmse = sum(self.rolling_rmse[-10:]) / len(self.rolling_rmse[-10:])
            rmse_threshold = avg_rmse * self.guard_thresholds['rmse_spike']
            violations['rmse_spike'] = new_rmse > rmse_threshold
        else:
            violations['rmse_spike'] = False
        
        # Arbitrage violations guard
        violations['arbitrage_violations'] = arbitrage_violations > self.guard_thresholds['arbitrage_violations']
        
        # Parameter jump guard
        if len(self.parameter_history) > 0:
            last_params = self.parameter_history[-1]
            param_jump = self._calculate_parameter_jump(last_params, new_parameters)
            violations['parameter_jump'] = param_jump > self.guard_thresholds['parameter_jump']
        else:
            violations['parameter_jump'] = False
        
        # Quality drop guard
        if self.version_manager.current_version:
            quality_drop = self.version_manager.current_version.quality_score - self._calculate_quality_score(new_rmse, arbitrage_violations)
            violations['quality_drop'] = quality_drop > self.guard_thresholds['quality_drop']
        else:
            violations['quality_drop'] = False
        
        return violations
    
    def _calculate_parameter_jump(self, old_params: Dict, new_params: Dict) -> float:
        """Calculate parameter jump magnitude"""
        if not old_params or not new_params:
            return 0.0
        
        # Calculate Euclidean distance in parameter space
        param_names = ['a', 'b', 'rho', 'm', 'sigma']
        distance = 0.0
        
        for param in param_names:
            if param in old_params and param in new_params:
                diff = new_params[param] - old_params[param]
                distance += diff ** 2
        
        return distance ** 0.5
    
    def _calculate_quality_score(self, rmse: float, arbitrage_violations: int) -> float:
        """Calculate quality score (same as version manager)"""
        rmse_score = max(0, 50 - rmse * 100)
        arbitrage_score = 50 if arbitrage_violations == 0 else max(0, 50 - arbitrage_violations * 10)
        return rmse_score + arbitrage_score
    
    def process_new_surface(self, parameters: Dict, rmse: float, 
                           arbitrage_violations: int) -> Dict:
        """Process new candidate surface with guard checks.

        Rejected candidates are NOT promoted to current. They are logged for
        audit, the most-recent good version stays in place, and (if needed) a
        rollback to the next-best candidate is triggered.
        """
        # Check guards on the candidate first
        violations = self.check_guards(parameters, rmse, arbitrage_violations)
        
        # Always update history so the next guard check has context, even on reject
        self.rolling_rmse.append(rmse)
        self.parameter_history.append(parameters.copy())
        
        if any(violations.values()):
            print(f"Surface rejected — guard violations: "
                  f"{[k for k, v in violations.items() if v]}")
            # Try to fall back to the current (or next-best available) version.
            rollback_target = self.version_manager.current_version
            if rollback_target is None:
                rollback_candidates = self.version_manager.get_rollback_candidates()
                if rollback_candidates:
                    rollback_target = max(rollback_candidates, key=lambda v: v.quality_score)
                    self.version_manager.rollback_to_version(
                        rollback_target.version_id,
                        f"guard_violation: {[k for k, v in violations.items() if v]}"
                    )
            return {
                'action': 'rejected',
                'violations': violations,
                'version_id': rollback_target.version_id if rollback_target else None,
                'quality_score': rollback_target.quality_score if rollback_target else None,
            }

        # Passed guards → create and promote.
        version = self.version_manager.create_version(parameters, rmse, arbitrage_violations)
        return {
            'action': 'accepted',
            'violations': violations,
            'version_id': version.version_id,
            'quality_score': version.quality_score,
        }

# Initialize guard system
guard_system = GuardSystem(version_manager)
print("Guard system initialized")
```

**Step 3: Simulation and testing**
```python
def simulate_surface_updates():
    """Simulate surface updates with various scenarios"""
    scenarios = [
        # Normal update
        {'params': {'a': 0.042, 'b': 0.18, 'rho': -0.65, 'm': 0.05, 'sigma': 0.15}, 
         'rmse': 0.28, 'violations': 0, 'description': 'Normal update'},
        
        # RMSE spike
        {'params': {'a': 0.042, 'b': 0.18, 'rho': -0.65, 'm': 0.05, 'sigma': 0.15}, 
         'rmse': 0.45, 'violations': 0, 'description': 'RMSE spike'},
        
        # Arbitrage violations
        {'params': {'a': 0.042, 'b': 0.18, 'rho': -0.65, 'm': 0.05, 'sigma': 0.15}, 
         'rmse': 0.30, 'violations': 8, 'description': 'Arbitrage violations'},
        
        # Parameter jump
        {'params': {'a': 0.080, 'b': 0.35, 'rho': -0.45, 'm': 0.12, 'sigma': 0.25}, 
         'rmse': 0.32, 'violations': 2, 'description': 'Parameter jump'},
        
        # Good recovery
        {'params': {'a': 0.045, 'b': 0.20, 'rho': -0.60, 'm': 0.03, 'sigma': 0.18}, 
         'rmse': 0.25, 'violations': 0, 'description': 'Good recovery'},
    ]
    
    results = []
    
    for i, scenario in enumerate(scenarios):
        print(f"\n--- Scenario {i+1}: {scenario['description']} ---")
        
        # Process surface
        result = guard_system.process_new_surface(
            scenario['params'], 
            scenario['rmse'], 
            scenario['violations']
        )
        
        results.append({
            'scenario': scenario['description'],
            'action': result['action'],
            'violations': result['violations'],
            'quality_score': result['quality_score']
        })
        
        print(f"Action: {result['action']}")
        qs = result['quality_score']
        print(f"Quality score: {qs:.1f}" if qs is not None else "Quality score: N/A (no current)")
        print(f"Current version: {version_manager.current_version.version_id if version_manager.current_version else 'None'}")
    
    return results

# Run simulation
simulation_results = simulate_surface_updates()
print("\n=== Simulation Results ===")
for result in simulation_results:
    qs = result['quality_score']
    qs_str = f"{qs:.1f}" if qs is not None else "N/A"
    print(f"{result['scenario']}: {result['action']} (quality: {qs_str})")
```

**Step 4: Production monitoring dashboard**
```python
def generate_monitoring_dashboard():
    """Generate production monitoring dashboard"""
    print("\n=== SURFACE VERSIONING DASHBOARD ===")
    
    # Current status
    current = version_manager.current_version
    if current:
        print(f"Current Version: {current.version_id}")
        print(f"Quality Score: {current.quality_score:.1f}/100")
        print(f"RMSE: {current.rmse:.3f}")
        print(f"Arbitrage Violations: {current.arbitrage_violations}")
        print(f"Last Updated: {current.timestamp.strftime('%Y-%m-%d %H:%M:%S')}")
    else:
        print("No current version")
    
    # Available rollback candidates
    candidates = version_manager.get_rollback_candidates()
    print(f"\nRollback Candidates: {len(candidates)}")
    for candidate in candidates:
        print(f"  {candidate.version_id}: Quality {candidate.quality_score:.1f}, "
              f"RMSE {candidate.rmse:.3f}, Violations {candidate.arbitrage_violations}")
    
    # Rollback history
    history = version_manager.rollback_history
    print(f"\nRollback History: {len(history)} rollbacks")
    for rollback in history[-3:]:  # Show last 3
        print(f"  {rollback['timestamp'].strftime('%H:%M:%S')}: "
              f"{rollback['from_version']} → {rollback['to_version']} "
              f"({rollback['reason']})")
    
    # Version history
    versions = version_manager.get_version_history()
    print(f"\nVersion History: {len(versions)} versions")
    for version in versions[:5]:  # Show last 5
        print(f"  {version['version_id']}: {version['timestamp']}, "
              f"Quality {version['quality_score']:.1f}, Status {version['status']}")

# Generate dashboard
generate_monitoring_dashboard()
```

**Notes on turning this sketch into a real system**:
- treat guard thresholds and rollback rules as change‑controlled configuration (with tests and change logs),
- persist reproducibility metadata (input quote snapshot IDs, parameters, guard outputs, code/config version),
- make version IDs and quality flags visible to consumers,
- periodically drill “can we reproduce yesterday’s surface” end‑to‑end.

---

## Summary: Chapter 22 Part B (Exercises 22.11–22.20)

- **22.11**: Wing growth (Lee) and slice positivity as sanity checks.
- **22.12–22.14**: Repair and extrapolation are model‑risk decisions, not just curve‑fitting.
- **22.15**: FX quote conventions (RR/BF) as a stable interface to fits.
- **22.16**: Time interpolation and post‑repair validation.
- **22.17–22.19**: Sticky dynamics and how they propagate into scenarios/VaR.
- **22.20**: Production workflow thinking: instrumentation, guards, fallbacks, and versioning.

---

**End of Part B - Solutions for Exercises 22.11–22.20**

**Navigation**:
- **Back to Main Solutions**: [Chapter 22 Solutions (Exercises 22.1-22.10) →](ch22_solutions_a.md)
- **Back to Chapter**: [Chapter 22: Volatility Surface Engineering →](../chapters/ch22_volatility_surface_engineering.md)
- **Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)
- **Chapter 23**: [Equity Model Calibration Playbooks →](../chapters/ch23_equity_model_calibration_playbooks.md)
