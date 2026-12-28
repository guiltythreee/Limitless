# Chapter 21: Stochastic Volatility Models - Solutions Part B

**Navigation**:
- **Back to Chapter**: [Chapter 21: Stochastic Volatility Models →](../chapters/ch21_stochastic_volatility_models.md)
- **Previous Part**: [Chapter 21 Solutions Part A →](ch21_solutions_a.md)
- **Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 21.11: β and Smile Shape in SABR](#exercise-21.11)
- [Exercise 21.12: SABR ATM Skew (Short-Maturity Insight)](#exercise-21.12)
- [Exercise 21.13: Validating a Heston Calibration](#exercise-21.13)
- [Exercise 21.14: Reading a Local Vol Surface](#exercise-21.14)
- [Exercise 21.15: Sticky-Delta vs Sticky-Strike P&L](#exercise-21.15)
- [Exercise 21.16: Roger Lee Bounds — A Quick Wing Sanity Check](#exercise-21.16)
- [Exercise 21.17: Calibrating SABR — Why Fix β?](#exercise-21.17)
- [Exercise 21.18: Choosing Between Heston, Local Vol, and SABR](#exercise-21.18)
- [Exercise 21.19: Reading the VIX Term Structure in Stress](#exercise-21.19)
- [Exercise 21.20: Cross-Asset Smile Diagnostics](#exercise-21.20)

---

<a id="exercise-21.11"></a>
## Exercise 21.11: β and Smile Shape in SABR

**Learning objective**: See how β controls smile skewness and level effects in SABR model

**Solution**:

**Given data**: F₀ = 1.25%, T = 1y, α = 0.009, ρ = -0.15, ν = 0.42; K = 1.50%

**Context**: This exercise demonstrates how the CEV exponent β in SABR controls both the level and shape of implied volatility smiles. We'll compute implied volatilities for three different β values to see the dramatic effect on smile characteristics.

**Why this matters**: β controls the model’s **level dependence** (absolute vs relative moves), so changing β can materially change implied vols even with the same $(\alpha,\rho,\nu)$.

**Step 1: Compute z and χ(z) for each β**

**SABR auxiliary variable z**:
z = (ν/α) · (F₀K)^((1-β)/2) · ln(F₀/K)

**For β = 0 (normal/Bachelier model)**:
- z = (0.42/0.009) · (0.0125 × 0.015)^(0.5) · ln(0.0125/0.015)
- z = 46.67 · √(0.0001875) · ln(0.833)
- z = 46.67 · 0.0137 · (-0.182) = -0.116

**Financial interpretation**: β = 0 removes level scaling in the leading term; the natural quote is a **normal/Bachelier**-style volatility (absolute units).

**For β = 0.5 (square-root/CIR model)**:
- z = (0.42/0.009) · (0.0125 × 0.015)^(0.25) · ln(0.0125/0.015)
- z = 46.67 · (0.0001875)^(0.25) · (-0.182)
- z = 46.67 · 0.117 · (-0.182) = -0.996

**Financial interpretation**: β = 0.5 provides an intermediate level dependence between normal and lognormal scaling.

**For β = 1 (lognormal/Black model)**:
- z = (0.42/0.009) · (0.0125 × 0.015)^(0) · ln(0.0125/0.015)
- z = 46.67 · 1 · (-0.182) = -8.49

**Financial interpretation**: β = 1 corresponds to **lognormal/Black** scaling (vol quoted in relative units).

**Step 2: Compute χ(z) for each β**

**SABR χ(z) function**:
χ(z) = ln((√(1 - 2ρz + z²) + z - ρ)/(1 - ρ))

**Mathematical note**: This function handles the complex logarithm in SABR pricing and ensures continuity across the branch cut.

For β = 0: χ(-0.116) = ln((√(1 - 2(-0.15)(-0.116) + 0.116²) + (-0.116) - (-0.15))/(1 - (-0.15)))
χ(-0.116) = ln((√(1 - 0.0348 + 0.0135) - 0.116 + 0.15)/1.15)
χ(-0.116) = ln((√0.9787 + 0.034)/1.15) = ln(1.017/1.15) = ln(0.884) = -0.123

For β = 0.5: χ(-0.996) = ln((√(1 - 2(-0.15)(-0.996) + 0.996²) + (-0.996) - (-0.15))/(1 - (-0.15)))
χ(-0.996) = ln((√(1 - 0.299 + 0.992) - 0.996 + 0.15)/1.15)
χ(-0.996) = ln((√1.693 - 0.846)/1.15) = ln(0.454/1.15) = ln(0.395) = -0.928

For β = 1: χ(-8.49) = ln((√(1 - 2(-0.15)(-8.49) + 8.49²) + (-8.49) - (-0.15))/(1 - (-0.15)))
χ(-8.49) = ln((√(1 - 2.547 + 72.08) + (-8.49) + 0.15)/1.15)
χ(-8.49) = ln((√70.533 - 8.34)/1.15) = ln(0.059/1.15) = ln(0.0518) ≈ -2.958

**Step 3: Apply Hagan formula for each β**

**Hagan et al. (2002) SABR implied volatility formulas (leading term)**:
- For Black (lognormal) implied vol (β ≠ 0 typically; also used for β=1):
  σ_BS(F,K) ≈ [α / (F K)^((1-β)/2)] · [z/χ(z)] · {1 + [O(τ)]}
- For Normal (Bachelier) implied vol (β = 0):
  σ_N(F,K) ≈ α · [z/χ(z)] · {1 + [O(τ)]}

For β = 0 (Normal/Bachelier):
σ_N ≈ 0.009 · [(-0.116)/(≈-0.1165)] · {1 + ...} ≈ 0.0090 (0.90% normal vol)

For β = 0.5:
σ_BS = [0.009 / (0.0125 × 0.015)^(0.25)] · [-0.996/(-0.928)] · {1 + ...}
σ_BS = [0.009 / 0.117] · [1.073] · {1 + ...}
σ_BS = 0.077 · 1.073 · {1 + ...} ≈ 0.083

For β = 1:
σ_BS = [0.009 / 1] · [8.49/(≈2.958)] · {1 + ...} ≈ 0.009 · 2.874 ≈ 0.0259 (2.59%)

**Step 4: Compare results and comment on asymmetry**

**Results comparison**:
- β = 0: σ_N ≈ 0.0090 (0.90% normal vol)
- β = 0.5: σ_BS ≈ 0.083 (8.3% Black vol)
- β = 1: σ_BS ≈ 0.0259 (2.59% Black vol)

**Key observations**:
1. **Vol regime matters**: β = 0 uses normal vols; β ≥ 0.5 commonly quoted in Black vols. Comparing across regimes requires care.
2. **Level effect**: The (F K)^(-(1-β)/2) factor lowers Black vol as β increases toward 1 (holding α, ρ, ν fixed).
3. **Asymmetry driver**: z/χ(z) > 1 in our examples; sign and size depend on ρ and log-moneyness.
4. **Magnitude (this setup)**: Normal vol (β=0) ≈ α; Black vols decrease from ~8.3% (β=0.5) to ~2.6% (β=1).

**Financial interpretation**:
- β = 0 (normal): Volatility independent of price level
- β = 0.5 (square-root): Moderate level dependence
- β = 1 (lognormal): Strong level dependence (vol scales with price)

**Check**: Larger β tends to more lognormal scaling; level factor (F K)^(-(1-β)/2) matters ✓

**Practical implications**:
- Compare like with like: β = 0 corresponds to normal vols (σ_N), while β > 0 is typically quoted as Black vols (σ_BS).
- Changing β changes the level-scaling term, so you can get very different implied vols even with the same $(\alpha,\rho,\nu)$.

⚠️ **Common Mistake**: Mixing normal and Black volatilities when comparing β. For β = 0 compare normal vols; for β > 0 compare Black vols. If you decide to calibrate β, be aware it can be weakly identified from a single smile and can destabilize the $(\alpha,\beta)$ fit.

💡 **Key Insight**: The β parameter controls the "elasticity" of volatility to price changes. Think of β = 0 as "volatility doesn't care about price level" (good for rates near zero) and β = 1 as "volatility scales proportionally with price" (good for FX where relative moves matter).

**Cross-references**:
- SABR model specification: the SABR Specification section (Ch 21)
- Calibration best practices: Exercise 21.17
- Asset class conventions: Section 21.4 → Cross-Asset Smile Patterns

---

<a id="exercise-21.12"></a>
## Exercise 21.12: SABR ATM Skew (Short-Maturity Insight)

**Learning objective**: Relate ρ and ν to the ATM skew in SABR model

**Solution**:

**Given data**: α = 0.009, β = 0.5, ρ = -0.15, ν = 0.42, F = 1.25%

**Context**: This exercise demonstrates the short-maturity asymptotics of SABR, showing how correlation ρ and volatility-of-volatility ν directly control the ATM skew. This is crucial for understanding smile dynamics in interest rate markets.

**The key question**: How do you know if a market will have steep or shallow skew? The answer lies in two parameters: ρ (correlation between forward and volatility) and ν (volatility of volatility). Let's see exactly how they control the ATM skew.

**SABR ATM skew (two-term short-maturity decomposition)**:

The chapter writes the leading-order ATM skew as the sum of two physically distinct contributions:

∂σ/∂k|_{ATM} ≈ -(1-β)/2 · α/F^(1-β)  +  (ρν)/2 · 1/F^((1-β)/2)
              \\_________ backbone __________/   \\______ spot–vol coupling _____/

- The **backbone** is the deterministic CEV-level effect (depends only on β, α, F).
- The **spot–vol coupling** is the genuine stochastic-vol skew driven by correlation ρ (and scaled by vol-of-vol ν).

**Step 1: Compute the backbone term (part a)**

With α = 0.009, β = 0.5, F = 0.0125:

- F^(1-β) = F^0.5 = √0.0125 ≈ 0.111803
- backbone = -(1 - 0.5)/2 · 0.009 / 0.111803
- backbone = -0.25 · 0.009 / 0.111803 = -0.002250 / 0.111803 ≈ **-0.0201**

This term is independent of ρ and ν.

**Step 2: Compute the spot–vol coupling at ρ = -0.15 (part b)**

- F^((1-β)/2) = F^0.25 = (0.0125)^0.25 ≈ 0.334370
- coupling = (ρ ν)/2 · 1 / F^((1-β)/2)
- coupling = (-0.15 × 0.42)/2 · 1 / 0.334370
- coupling = -0.0315 · 2.9907 ≈ **-0.0942**

**Step 3: Sum the two pieces at ρ = -0.15 (part c)**

∂σ/∂k|_{ATM} ≈ backbone + coupling ≈ -0.0201 + (-0.0942) ≈ **-0.1143**

The coupling dominates here — its magnitude is ~4.7× the backbone.

**Step 4: Repeat at ρ = -0.30 and identify which piece changes (part d)**

Only the coupling term depends on ρ; the backbone is unchanged.

- backbone (unchanged): ≈ **-0.0201**
- coupling at ρ = -0.30: (-0.30 × 0.42)/2 · 1 / 0.334370 = -0.063 · 2.9907 ≈ **-0.1884**
- sum at ρ = -0.30: -0.0201 + (-0.1884) ≈ **-0.2085**

**Step 5: Interpret sign and magnitude**

**Sign interpretation**:
- Negative skew (∂σ/∂k < 0) means OTM puts more expensive than OTM calls
- The sign tells you which wing is higher; interpretation depends on the market and on whether vols are quoted in normal or Black terms

**Magnitude interpretation**:
- Units: implied vol per unit of log-moneyness k
- -0.114 at ρ = -0.15 implies about -1.14% vol per unit log-moneyness (roughly -11 bps per 1% log-moneyness)
- -0.208 at ρ = -0.30 implies about -2.08% vol per unit log-moneyness

**Parameter sensitivity (read directly from the two-term form)**:
- Backbone: independent of ρ and ν; scales linearly with α; damped by F^(1-β)
- Coupling: linear in ρ and in ν; damped only by F^((1-β)/2) (a *weaker* level damping than the backbone)

**Financial intuition**:
- Higher |ρ| → stronger correlation between rate moves and vol changes
- Higher ν → more volatile volatility → steeper smile
- Higher α → higher base volatility → proportionally higher backbone

**Check**: Doubling |ρ| from 0.15 to 0.30 doubled the coupling term (-0.094 → -0.188) and left the backbone (-0.020) unchanged, so the sum moved from -0.114 to -0.208 ✓

**Interpretation**:
- In this approximation, the **sign** of the coupling-driven skew matches the sign of ρ; the backbone always has sign -(1-β) (negative for β < 1).
- When |ρ| doubles, only the **coupling** doubles; the **backbone** is unchanged.

⚠️ **Common Mistake**: Reporting a single product ρνα/(4 F^(1-β)) for the ATM skew. That collapses the backbone and the coupling into one expression with the wrong scaling, and it loses the diagnostic that lets you separate "deterministic CEV-level skew" from "true stochastic-vol skew" when ρ moves.

💡 **Key Insight**: Splitting the ATM skew into backbone + coupling tells you which lever to pull. If a desk wants to **change skew sensitivity to ρ** (e.g. when correlation shifts in stress), only the coupling responds. If a desk wants to **change the underlying level-dependent component**, the backbone (driven by β and α) is the lever.

**Cross-references**:
- Short-maturity asymptotics: the SABR Short-Maturity ATM Skew subsection (Ch 21)
- Cross-asset smile patterns: Exercise 21.20

---

<a id="exercise-21.13"></a>
## Exercise 21.13: Validating a Heston Calibration

**Learning objective**: Sanity-check a calibrated Heston parameter set

**Solution**:

**Given data**: v₀ = 0.038, κ = 1.8, θ = 0.042, ξ = 0.28, ρ = -0.65; in-sample RMSE = 0.8%

This is a quick sanity-check pass: verify that the parameters imply plausible mean-reversion speed and that the variance process behaves well (both in continuous time and under discretization).

**Part (a): Compute half-life ln 2 / κ**

**Heston mean-reversion half-life**:
t_{1/2} = ln 2 / κ = ln 2 / 1.8 = 0.693 / 1.8 = 0.385 years

**Interpretation**: Half-life $\approx 0.385$ years (about 4.6 months) gives the model a concrete time scale for how fast variance “forgets” shocks.

**Part (b): Verify Feller condition**

**Feller condition for CIR process**:
2κθ ≥ ξ²
- Left side: 2 × 1.8 × 0.042 = 0.1512
- Right side: 0.28² = 0.0784
- Check: 0.1512 ≥ 0.0784 ✓ **Satisfied**

**Implication**: In continuous time this supports strict positivity (the boundary is not hit). Numerically, you still need a CIR-aware scheme (or truncation) and time-step refinement checks, because discretization can create negative updates even when the true process stays positive.

**Part (c): Argue whether 3M out-of-sample RMSE is likely >, ≈, or < 0.8%**

You can’t determine the 3M out-of-sample RMSE from these inputs alone, but you can reason directionally:
- If 3M is close to the calibration maturities and the smile is stable, RMSE can stay similar.
- If 3M requires extrapolation or the smile dynamics/regime shifts, RMSE often worsens.

Concrete diagnostics to apply before declaring the fit good:
- **Compare in-sample RMSE to bid–ask**: an in-sample RMSE that is *much* smaller than typical bid–ask (for example, sub-bp RMSE in a market where the bid–ask is several bps) is a classic overfit signal — the model is chasing microstructure noise rather than the smile. Heston with 5 parameters has enough flexibility to do this.
- **Inspect residuals by region**: large in-sample RMSE concentrated in the wings (with tight ATM fit) usually means the wings need extra structure (e.g. richer dynamics or a stochastic-local-vol overlay), while large ATM residuals with clean wings is more often a level-mismatch problem and easier to correct. For ρ = −0.65 specifically, you should expect the model to fit the left wing better than the right; if it does not, that itself is a calibration red flag.
- **Hold-out check at a nearby maturity**: refit on a subset of the smile (or hold out one maturity) and re-evaluate — if the held-out RMSE jumps materially, the in-sample number is misleading.

**Check**: 2κθ ≈ 0.151 > ξ² ≈ 0.078 ✓

⚠️ **Common pitfalls**:
- Treating a low in-sample RMSE as sufficient validation (it can be overfit).
- Ignoring discretization error (always do time-step refinement checks).
- Letting |ρ| drift too close to 1 (can create numerical issues and unstable hedges).

---

<a id="exercise-21.14"></a>
## Exercise 21.14: Reading a Local Vol Surface

**Learning objective**: Extract qualitative insights from σ_local(K,T) surface

**Solution**:

**Given data**: σ_local(90%,1M)=0.28, σ_local(100%,1M)=0.22, σ_local(110%,1M)=0.25; σ_local(100%,1Y)=0.20

Local vol $\sigma_{\mathrm{local}}(K,T)$ is the instantaneous volatility function that makes a diffusion match today’s European prices (Section 21.2). Interpreting the surface is mostly about reading **where** the market is assigning higher conditional variance.

**Part (a): Explain what the left-wing elevation implies**

**Left-wing elevation**: σ_local(90%,1M) = 0.28 > σ_local(100%,1M) = 0.22

**Interpretation**: The model is assigning higher instantaneous volatility to downside states at 1M. In a stochastic‑vol interpretation, this is consistent with **negative spot–vol correlation** (down moves coincide with higher variance), i.e. “leverage effect” behavior.

**Part (b): Explain ATM term-structure decay**

**ATM term-structure decay**: σ_local(100%,1M) = 0.22 > σ_local(100%,1Y) = 0.20

**Interpretation**: ATM local vol is higher at 1M than at 1Y, suggesting higher near‑term conditional variance than long‑run conditional variance. A common modeling reading is mean reversion in variance (high near‑term variance that decays toward a long‑run level).

**Part (c): Outline how you would price a down-and-out barrier using this surface**

**Down-and-out barrier option**: Payoff = max(S_T - K, 0) × 1_{min(S_t) > B}

**Pricing approach (outline)**:
1. **PDE**: Solve the local‑vol PDE with barrier boundary condition $V(B,t)=0$.
2. **Monte Carlo**: Simulate under local‑vol dynamics using an interpolated $\sigma_{\mathrm{local}}(S,t)$, and apply the barrier condition pathwise.

**Practical note**: Local vol is sensitive to noisy strike derivatives, so you typically need a smoothed, arbitrage‑filtered surface before using it for path-dependent payoffs.

**Check**: Answers should emphasize leverage effect and mean reversion ✓

⚠️ **Common Mistake**: Don't confuse local volatility with implied volatility! 
- **Implied vol**: What Black-Scholes vol gives you the market price (smile)
- **Local vol**: What instantaneous vol σ(S,t) matches all European prices (surface)
- **Key difference**: Local vol is a function of spot and time; implied vol is a function of strike and maturity

💡 **Key Insight**: The Dupire identity σ²_local(K,T) = E^Q[v_T | S_T=K] tells you that local vol is the **conditional expectation** of future realized variance under the risk-neutral measure (this is the standard "pure stochastic-vol → local-vol projection" shorthand: local variance is the Q-conditional expectation of the stochastic instantaneous variance v_T given S_T=K). This is why:
- Left wing elevated → market expects high vol on paths that end low (crash scenarios)
- ATM term structure decays → mean reversion pulls vol back to long-term average

**Sanity checks**:
- If the left wing is elevated, ask whether you expect higher variance on downside paths (spot–vol correlation intuition).
- If ATM decays with maturity, ask whether you expect variance to mean‑revert toward a long‑run level.

---

<a id="exercise-21.15"></a>
## Exercise 21.15: Sticky-Delta vs Sticky-Strike P&L

**Learning objective**: Quantify smile-dynamics P&L impact in delta-hedged portfolios

**Solution**:

**Given data**: Short 1,000 puts, K=4,500, S₀=5,000, T=0.25y, initial σ=0.25; spot drops to 4,750. Assume r = q = 0 for pricing.

We compare two smile-dynamics assumptions:
- **Sticky-strike**: implied vol at a fixed strike stays unchanged after the spot move.
- **Sticky-delta**: implied vol moves with delta; the exercise models this by repricing at σ = 0.28 after the spot drop.

**Step 1: Compute new moneyness K/S**

New moneyness = K/S₁ = 4,500/4,750 = 0.947 = 94.7%

**Step 2: Reprice under sticky-strike (σ=0.25)**

**Sticky-strike assumption**: Implied volatility stays constant at σ = 0.25 regardless of spot movement.

Using Black-Scholes with S = 4,750, K = 4,500, σ = 0.25, T = 0.25, r = q = 0:

d₁ = [ln(S/K) + (r + ½σ²)T] / (σ√T)
d₁ = [ln(4,750/4,500) + ½(0.25)²(0.25)] / (0.25√0.25)
d₁ = [ln(1.056) + 0.0078] / 0.125
d₁ = [0.054 + 0.0078] / 0.125 = 0.495

d₂ = d₁ - σ√T = 0.495 - 0.125 = 0.370

P_sticky_strike = Ke^(-rT)Φ(-d₂) - Se^(-qT)Φ(-d₁)
P_sticky_strike = 4,500 × Φ(-0.370) - 4,750 × Φ(-0.495)
P_sticky_strike ≈ 4,500 × 0.356 - 4,750 × 0.311
P_sticky_strike ≈ 1,602 - 1,477 = 125

**Step 3: Reprice under sticky-delta (σ increases to 0.28)**

**Sticky-delta assumption**: Implied volatility changes as we move along the smile curve. When spot falls, we move to higher implied vol on the smile.

Using σ = 0.28 (as specified in the exercise):
d₁ = [ln(4,750/4,500) + ½(0.28)²(0.25)] / (0.28√0.25)
d₁ = [0.054 + 0.0098] / 0.14 = 0.456

d₂ = 0.456 - 0.14 = 0.316

P_sticky_delta = 4,500 × Φ(-0.316) - 4,750 × Φ(-0.456)
P_sticky_delta ≈ 4,500 × 0.376 - 4,750 × 0.324
P_sticky_delta ≈ 1,694 - 1,539 = 155

**Step 4: Report P&L difference**

Initial premium (at S₀=5,000, K=4,500, T=0.25, σ=0.25, r=q=0): Black-Scholes gives **65.97** per contract.

Reprice the puts after the spot drop (note the move from 125 / 155 above was a rounding artefact; the unrounded BS values are 126.69 sticky-strike and 152.08 sticky-delta).

**Sticky-strike P&L** (short 1,000 puts):
- Initial premium: 65.97
- New premium (S=4,750, σ=0.25): 126.69
- P&L per contract: 65.97 − 126.69 = −60.72
- Total P&L: −60.72 × 1,000 = **−USD 60,719**

**Sticky-delta P&L**:
- Initial premium: 65.97
- New premium (S=4,750, σ=0.28): 152.08
- P&L per contract: 65.97 − 152.08 = −86.11
- Total P&L: −86.11 × 1,000 = **−USD 86,113**

**P&L difference (smile dynamics component)**: −USD 86,113 − (−USD 60,719) = **−USD 25,394**

**Additional loss from smile dynamics**: ~USD 25,000

**Step 5: Interpretation**

Under sticky‑delta the implied vol rises, increasing the put’s value after the selloff and therefore worsening P&L for the short position. The difference between the two repricings is the “smile dynamics” component.

**Check**: Sticky-delta loss should be larger by the "smile P&L" component ✓

---

<a id="exercise-21.16"></a>
## Exercise 21.16: Roger Lee Bounds — A Quick Wing Sanity Check

**Learning objective**: Apply extreme-strike bounds to filter arbitrageable surfaces

**Solution**:

**Given data**: T=1, k=log(K/F)=2

**Context**: Roger Lee bounds constrain how fast **total implied variance** can grow in the wings. A practical use is a finite‑k sanity check on total variance $w(k,T)=\sigma^2(k,T)T$.

**Step 1: Compute σ_max from w/k ≤ 2 with w=σ²T**

**Roger Lee (2004) extreme-strike bounds**:
limsup_{k→±∞} w(k,T)/|k| ≤ 2  (asymptotic, Black implied total variance)

For k = 2: a practical (conservative) check is w/k ≤ 2
w ≤ 2k = 2 × 2 = 4

Since w = σ²T and T = 1: σ² ≤ 4
Therefore: σ_max = √4 = 2 (200%)
Note: The theoretical bound is asymptotic; using it at finite k is a sanity check, not a strict requirement.

**Step 2: Test σ=0.50**

Test: σ = 0.50 (50%)
w = σ²T = (0.50)² × 1 = 0.25
w/k = 0.25/2 = 0.125

Check: 0.125 ≤ 2 ✓ **Does not violate**

**Step 3: Describe remediation if violated**

**If violation detected** (e.g., σ = 2.5, w = 6.25, w/k = 3.125 > 2):

**Remediation outline**:
1. **Data checks**: wing quotes are often noisy — validate timestamps, bid/ask, and whether the quotes are actually tradable.
2. **Extrapolation**: revise the wing extrapolation method (a common practical choice is extrapolating **total variance** $w$, not σ).
3. **Smoothing/constraints**: smooth the surface and enforce static no‑arbitrage constraints (monotonicity/convexity in strike, calendar monotonicity).
4. **Re-test**: re-run the wing and static arbitrage checks after the repair.

**Check**: σ_max = √(4) = 2 (200%); 50% does not violate; remediation focuses on extrapolation method ✓

---

<a id="exercise-21.17"></a>
## Exercise 21.17: Calibrating SABR — Why Fix β?

**Learning objective**: Understand identifiability and stability issues in SABR calibration

**Solution**:

**Given data**: β fixed at 0.5; calibrated α=0.0089, ρ=-0.15, ν=0.42; RMSE=0.3 bps

**Context**: Fixing β reduces degrees of freedom. This often improves identifiability and parameter stability at the cost of some in‑sample flexibility.

**Part (a): Discuss effect of freeing β on identifiability**

**Identifiability problems when β is free**:

1. **Parameter collinearity**: α and β both affect the level and elasticity of volatility
   - α controls initial volatility level
   - β controls how volatility scales with forward level
   - These effects are highly correlated in the data

2. **Multiple local minima**: The optimization landscape becomes complex
   - Different (α,β) combinations can produce similar smiles
   - Optimization may converge to different solutions
   - Results become unstable across different starting points

3. **Overfitting risk**: More parameters → better in-sample fit but worse out-of-sample
   - 4 parameters vs 3 parameters
   - Increased model complexity
   - Higher risk of fitting noise

**Mathematical intuition**:
- **SABR formula**: σ_BS ≈ α/(FK)^((1-β)/2) × [correction terms]
- **Parameter collinearity**: α and β both appear in the level term
- **Compensation effect**: Small changes in β can be offset by changes in α
- **Optimization landscape**: This creates a "ridge" in the objective function

**Part (b): Expected in-sample vs out-of-sample change**

**In-sample performance**:
- **Expected direction**: usually improves (more flexibility to fit a single smile)
- **Risk**: may overfit noise in the data

**Out-of-sample performance**:
- **Expected direction**: can worsen, especially if β is weakly identified and absorbs noise
- **Typical symptom**: parameters become unstable across days or across nearby maturities

**Part (c): Justify market practice of fixing β**

**Why you might fix β (practical justification)**:

1. **Stability**: Fixed β ensures consistent behavior across maturities
   - Same β for all expiries creates coherent surface
   - Avoids parameter jumps between maturities
   - Easier to interpret and communicate

2. **Identifiability**: Eliminates parameter collinearity
   - α, ρ, ν are well-identified when β is fixed
   - Unique solution for each maturity
   - Robust optimization results

3. **Quoting/model alignment**: Choosing a β that matches how vols are quoted (normal vs Black) reduces friction and interpretation errors.

**Practical benefits**:
- **Faster calibration**: 3 parameters vs 4
- **More robust**: Less sensitive to data quality
- **Easier validation**: Fewer parameters to check
- **Better out-of-sample**: Less overfitting

**Check**: Expect better in-sample, worse stability out-of-sample ✓

💡 **Parameter identifiability (rule of thumb)**:
- α: largely set by the level (near‑ATM).
- ρ: largely set by skew (slope near ATM).
- ν: largely set by curvature (smile convexity).
- β: affects level scaling and can be hard to identify from a single smile.

---

<a id="exercise-21.18"></a>
## Exercise 21.18: Choosing Between Heston, Local Vol, and SABR

**Learning objective**: Match model choice to trading objective and market characteristics

**Solution**:

**Given data**: S₀=5,000, K=5,000, T=1y, r=0.05

This is an “objective → model” question. Different models answer different questions.

**Part (a): Which model fits today's slice exactly?**

**Local volatility** (Dupire) fits today’s European slice exactly by construction (after arbitrage filtering / smoothing of inputs).

**Reasoning**:
- At each maturity, the local‑vol diffusion is defined to reproduce the observed European prices across strikes.

**Heston and SABR** are calibrated models: they can fit well, but they do not guarantee an exact fit to every strike in general.

**Part (b): Which captures future skew dynamics best?**

For smile dynamics through time, a **stochastic‑volatility** model (Heston‑class) is the natural candidate.

**Reasoning**:
- It specifies joint dynamics for spot and variance (correlation + mean reversion), which is exactly what you need when you care about how the smile moves.
- Local vol matches marginals but has deterministic smile dynamics; that can be a poor proxy for the joint dynamics you need for hedging.

**Part (c): Which is preferred for delta-hedged books and why?**

For delta‑hedged books, you usually care about **vega/vanna‑driven** P&L coming from smile dynamics, so a stochastic‑volatility model is often the better starting point than a purely local‑vol diffusion.

**Rule of thumb**:
- Need an exact fit to today’s European prices → local vol.
- Need a low‑dimensional parametric smile surface/interpolation → SABR‑style parameterization.
- Need variance dynamics / spot–vol co‑movement for hedging → stochastic vol (Heston‑class).

**Check**: local vol fits today; stochastic vol targets dynamics ✓

---

<a id="exercise-21.19"></a>
## Exercise 21.19: Reading the VIX Term Structure in Stress

**Learning objective**: Infer κ (mean-reversion) from VIX futures term structure

**Solution**:

**Given data (toy stress snapshot)**: spot VIX 80; 1M = 65; 3M = 52

**Part (a): Compute monthly slope between 1M and 3M**

**Slope calculation**:
- 1M VIX futures: 65
- 3M VIX futures: 52
- Time difference: 3 - 1 = 2 months
- Slope = (52 - 65) / (3 - 1) = -13 / 2 = -6.5 points per month

**Part (b): Label contango vs backwardation**

**Backwardation** (downward-sloping term structure)

**Evidence**:
- Spot VIX (80) > 1M futures (65) > 3M futures (52)
- Downward-sloping curve
- Market expects volatility to decline over time

**Part (c): Explain mean-reversion implication**

**Mean-reversion interpretation**:
- A high spot level with much lower futures is consistent with an expectation (under the pricing measure) that volatility will decline.
- The steeper the backwardation, the faster the implied decay, which points toward a larger mean‑reversion speed κ in a simple mean‑reverting model.

**Mathematical connection (toy)**:
If you model a volatility index as mean‑reverting,
```
V(t) ≈ θ + (V(0) - θ)e^{-κt},
```
then a steep downward term structure corresponds to a larger κ, all else equal. A numerical κ estimate requires an assumption for the long‑run level θ and a fit to the term structure.

Caveat: the closed-form expression above is a conditional-expectation sketch for an OU-like mean-reverting model; what one actually reads off the VIX futures curve is E^Q[VIX(T)] under the pricing measure, which is not exactly the conditional mean of an OU process unless the model is constructed that way. Treat the κ inferred from this exercise as a back-of-the-envelope number.

**Part (d): Argue whether calibrated κ is high or low**

**Calibrated κ is HIGH (qualitatively)**

**Reasoning**:
1. **Steep slope**: -6.5 points/month is steep, implying fast expected decay from 1M to 3M.
2. **Level**: 1M = 65 and 3M = 52 are still elevated, but the curve implies substantial mean reversion over a short horizon.

**Check**: Backwardation with steep negative slope → high κ expected ✓

---

<a id="exercise-21.20"></a>
## Exercise 21.20: Cross-Asset Smile Diagnostics

**Learning objective**: Compare equity, FX, and rates smiles and select appropriate models

**Solution**:

**Given data**: Equity vols (0.25, 0.20, 0.22); FX vols (0.11, 0.10, 0.11); Rates normal vols (85, 80, 82 bps)

**Context**: Use a simple asymmetry metric to compare smiles and map the observed shape to a reasonable model family.

**Part (a): Compute asymmetry [σ(90%) - σ(110%)]/σ(100%) for each**

**Equity asymmetry**:
[σ(90%) - σ(110%)]/σ(100%) = [0.25 - 0.22]/0.20 = 0.03/0.20 = 0.15 (15%)

**FX asymmetry**:
[σ(90%) - σ(110%)]/σ(100%) = [0.11 - 0.11]/0.10 = 0.00/0.10 = 0.00 (0%)

**Rates asymmetry**:
[σ(90%) - σ(110%)]/σ(100%) = [85 - 82]/80 = 3/80 = 0.0375 (3.75%)

**Part (b): Pick a model per asset and justify**

**Equity: Heston Model**

**Justification**:
- **Strong negative skew**: 15% asymmetry (highest)
- A Heston‑class model can generate left skew via negative spot–vol correlation (ρ < 0) and mean‑reverting variance.

**FX: Mixed approach (Heston + Local Vol)**

**Justification**:
- **Symmetric smile**: 0% asymmetry (most symmetric)
- With little skew, several model families can fit the slice; a “mixed” choice is to use a stable surface (local vol / parametric smile) for fit and a stochastic‑vol model when you need dynamics.

**Rates: SABR Model (Normal)**

**Justification**:
- **Mild asymmetry**: 3.75% asymmetry (lowest)
- Quotes are given in **normal vol** units, so a normal‑SABR parameterization (β = 0) is a natural default for a parsimonious smile surface.

**Part (c): Outline hedging differences**

**Hedging differences (high level)**:
- **Local vol**: deterministic smile dynamics; hedging is driven by the local surface $\sigma_{\mathrm{local}}(S,t)$.
- **Stochastic vol (Heston‑class)**: smile dynamics are stochastic; vega/vanna effects matter for delta‑hedged books.
- **Normal‑vol markets**: use Greeks consistent with the quoting convention (normal vs Black) to avoid unit mismatches.

**Cross-Asset Summary**:

| Asset | Model | Asymmetry | Key Feature | Common smile-dynamics assumption |
|-------|-------|-----------|-------------|----------------------------------|
| **Equity** | Heston | 15% (high) | Negative skew | Sticky-delta |
| **FX** | Mixed | 0% (symmetric) | Put-call balance | Mixed (depends on regime/pair) |
| **Rates** | SABR | 3.75% (low) | Normal vol | Local-vol-like / parametric smile |

**Check**: Recommend Heston for equity, mixed for FX, SABR/normal for rates ✓

**Cross-references**:
- Model selection framing: Exercise 21.18
- Sticky-delta vs sticky-strike P&L: Exercise 21.15

---

**Navigation**: 
- **Back to Chapter**: [Chapter 21: Stochastic Volatility Models →](../chapters/ch21_stochastic_volatility_models.md)
- **Previous Part**: [Chapter 21 Solutions Part A →](ch21_solutions_a.md)
- **Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)
