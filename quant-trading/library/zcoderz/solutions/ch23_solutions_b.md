# Chapter 23 Solutions: Equity Model Calibration Playbooks (Part B)

**Navigation**:
- **📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md)** | **📖 [← Back to Chapter 23](../chapters/ch23_equity_model_calibration_playbooks.md)** | **📚 [← Solutions Part A](ch23_solutions_a.md)**

> **Note**: Numerical thresholds and parameters in these exercises are **toy/illustrative** unless explicitly stated otherwise in your own desk’s specs. Use them to practice decision logic and “sanity-check thinking”, not as universal production constants.

## Solutions for Exercises 23.5.1 through 23.C.3

## Quick Navigation

**Section 23.5: Bates Model Overlay and Complexity Management**
- [Exercise 23.5.1: Interpreting Jump Parameters](#exercise-23-5-1)
- [Exercise 23.5.2: Model Selection with Stopping Rules](#exercise-23-5-2)
- [Exercise 23.5.3: Recognizing Overfitting](#exercise-23-5-3)
- [Exercise 23.5.4: Quantifying Jump Contribution](#exercise-23-5-4)

**Section 23.6: Multi-Asset Calibration Awareness**
- [Exercise 23.6.1: Cross-Asset Correlation Intuition](#exercise-23-6-1)
- [Exercise 23.6.2: SABR vs SVI—When to Use Each](#exercise-23-6-2)
- [Exercise 23.6.3: Multi-Asset Greeks and Risk Management](#exercise-23-6-3)

**Comprehensive Exercises**
- [Exercise 23.C.1: Design an End-to-End Production Calibration System](#exercise-23-c-1)
- [Exercise 23.C.2: Handling Intraday Calibration Failure](#exercise-23-c-2)
- [Exercise 23.C.3: Model Upgrade Decision—Heston → Bates](#exercise-23-c-3)

---

## Section 23.5: Bates Model Overlay and Complexity Management

<a id="exercise-23-5-1"></a>
### Exercise 23.5.1: Interpreting Jump Parameters

**Solution:**

We interpret the Bates jump component (intensity + jump-size distribution) in “calendar language” and “P&L language”.

a) **Interpret the frequency** ($\lambda = 1.5$ jumps/year)

- Expected waiting time between jumps is $1/\lambda$ years: $\mathbb{E}[\tau] = \frac{1}{1.5} \approx 0.667\text{ years} \approx 8\text{ months}$.
- Expected number of jumps in one year is $\lambda = 1.5$.

b) **Interpret the average jump** ($\mu_J = -0.03$)

- The “typical” jump in price-space (small-jump approximation) is $e^{\mu_J}-1 \approx \mu_J \approx -3\\%$.
- Negative mean jump is the equity “crash bias”: left-tail events (gap downs) matter more for equity index skews than gap ups.

c) **Compute the typical jump range** ($\mu_J \pm 2\sigma_J$)

- In log space, the 95% “two-sigma” band is $[-0.03 - 2(0.05), -0.03 + 2(0.05)] = [-0.13, +0.07]$.
- In price terms (roughly):
  - Down: $e^{-0.13}-1 \approx -12.2\\%$
  - Up: $e^{0.07}-1 \approx +7.3\\%$
- The “downside looks larger” because the distribution is centered at a negative mean. The convexity of $e^x$ around 0 also amplifies the asymmetry slightly: a log move of −0.13 maps to −12.2 % in price space, while +0.07 maps to +7.3 %.

d) **Compare to Heston alone**

- Heston (diffusion) produces **continuous** paths. It can generate skew via $\rho \lt 0$ (leverage), but the tails still come from continuous shocks.
- Adding jumps explicitly introduces:
  - **discrete gap risk** (moves you can’t hedge continuously through),
  - improved ability to fit **left-wing** (OTM put) prices when the smile “wants” extra tail probability.
- Jumps are most valuable when *event risk* dominates (earnings for single names; macro shocks/crisis regimes for indices). In quiet regimes they may calibrate to near-degenerate contributions (small $\lambda$ or $\sigma_J$).

---

<a id="exercise-23-5-2"></a>
### Exercise 23.5.2: Model Selection with Stopping Rules

**Solution:**

a) **Evaluate each stopping rule**

- **Rule 1 (OOS improvement)**: $(0.32-0.28)/0.32 = 12.5\\%$ → passes the stated 10% threshold.
- **Rule 2 (stability)**: $\sigma(\lambda)=0.42$ is not automatically “bad”; it’s a flag to watch. In a table like this, you’d compare:
  - is $\lambda$ stable enough that Greeks/left-wing behavior doesn’t whipsaw day-to-day?
  - does it spike in specific regimes (which might be explainable) or drift randomly (which is often overfit)?
  Given the exercise framing, treat as **acceptable** but monitor closely.
- **Rule 3 (reliability)**: 92% vs 95% → small degradation; still above 90% threshold, so pass.
- **Rule 4 (speed)**: 4.5s < 10s → pass (even though it’s slower than Heston, it’s within budget).

b) **Analyze information criteria**

- AIC improves by 17; BIC improves by 5.
- Interpretation:
  - AIC says “the extra parameters are worth it” for in-sample likelihood.
  - BIC is more skeptical (stronger complexity penalty), but still slightly favors Bates.
  - The gap (AIC stronger than BIC) is a mild warning that you’re buying fit with complexity; it doesn’t rule it out.

c) **Make the production decision**

Under the provided stopping rules, all four pass → **recommend upgrading** to Bates *with a controlled rollout*.

Practical rollout template (policy-dependent):
- Shadow mode first (run Bates in parallel; do not change trader-facing marks immediately).
- Compare:
  - total RMSE and **RMSE by region** (OTM puts),
  - stability of $(\lambda,\mu_J,\sigma_J)$ and resulting left wing,
  - convergence rate and runtime tails (p99 time).
- Promote to production only after “no surprises” across multiple regimes.

d) **Monitor post-deployment**

Minimum set:
- **Jump contribution %** (Exercise 23.5.4 style metric).
- **Parameter stability**: rolling std / drift metrics for jump params and core Heston params.
- **Fit quality by region**: left wing residuals should improve; ensure you didn’t degrade ATM.
- **Operational reliability**: convergence, runtime, NaNs, alert volumes.
- **Rollback criteria**: a short list of objective triggers (e.g., repeated convergence failures; left-wing residuals blow out; jump fraction degenerates but adds instability).

---

<a id="exercise-23-5-3"></a>
### Exercise 23.5.3: Recognizing Overfitting

**Solution:**

a) **In-sample vs out-of-sample**

- Bates+time- $\lambda$ improves in-sample RMSE (0.22 → 0.19) but worsens OOS RMSE (0.28 → 0.31).
- That is the classic “you added degrees of freedom and fitted noise” signature.

b) **Stability / convergence / time**

From the table:
- $\sigma(\text{params})$ jumps from 0.48 → 1.15 (parameters are unstable day-to-day).
- Convergence drops 92% → 78% (operationally painful; traders will experience outages / degraded marks).
- Runtime 4.5s → 12.5s (blows the stated budget).

c) **Stopping rules**

The exercise says Bates+time- $\lambda$ fails at least:
- Rule 1 (OOS improvement) → FAIL,
- Rule 2 (stability: $\sigma$ ≤ 2× baseline) → $1.15/0.48 \approx 2.4\times$ → FAIL,
- Rule 3 (convergence > 90%) → FAIL,
- Rule 4 (time < 10s) → FAIL.

d) **Explain to your colleague (interview-ready)**

- “More parameters *always* help in-sample; the only honest test is out-of-sample.”
- “Unstable parameters mean unstable Greeks and hedges; that’s worse than a slightly higher RMSE.”
- “A model that fails 1/5 calibrations is not a model; it’s an incident generator.”

Bottom line: do **not** deploy Bates+time- $\lambda$ under these diagnostics.

---

<a id="exercise-23-5-4"></a>
### Exercise 23.5.4: Quantifying Jump Contribution

**Solution:**

a) **Jump variance contribution**

$$
\text{Var}_{\text{jump}} = \lambda(\mu_J^2 + \sigma_J^2)
= 1.2\left((0.025)^2 + (0.048)^2\right).
$$

Compute:
- $(0.025)^2 = 0.000625$
- $(0.048)^2 = 0.002304$
- Sum: $0.002929$
- Multiply by 1.2: $\text{Var}_{\text{jump}} \approx 0.0035148$

b) **Total instantaneous variance (and vol)**

- Given $v_0 = 0.04$, total: $v_0 + \text{Var}_{\text{jump}} \approx 0.04 + 0.003515 = 0.043515$.

- Total vol: $\sqrt{0.043515} \approx 0.2086 \approx 20.9\\%$.

c) **Jump contribution percentage**

$$
\text{Jump fraction} =
\frac{\text{Var}_{\text{jump}}}{v_0 + \text{Var}_{\text{jump}}}
\approx \frac{0.003515}{0.043515}
\approx 0.0808 \approx 8.1\\%.
$$

So jumps contribute about **8%** of the instantaneous variance in this calibration.

d) **Decision framework**

Under the provided buckets, 8% lies in the “meaningful contribution” range → jumps are not degenerate, so Bates can be justified **if** your other stopping rules (OOS / stability / reliability / speed) pass.

e) **Sanity check narrative**

- $\lambda=1.2$ → “about one jump per year” (rare-event tail model, not high-frequency microstructure).
- $\mu_J=-2.5\\%$ and $\sigma_J=4.8\\%$ → distribution centered slightly negative with moderate dispersion.
- The implied “two-sigma” log band is $-2.5\\% \pm 9.6\\%$, i.e. about $[-12.1\\%, +7.1\\%]$ in the exercise statement — coherent as a *toy* crash-risk overlay.

---

## Section 23.6: Multi-Asset Calibration Awareness

<a id="exercise-23-6-1"></a>
### Exercise 23.6.1: Cross-Asset Correlation Intuition (Interview Prep)

**Solution (interview-ready framing):**

a) **Economic intuition for negative correlation**

- A negative SPX–EURUSD correlation means “risk-on” equity rallies tend to coincide with USD strength (EURUSD down) in the chosen window — the exact macro story depends on the regime.
- For multi-national portfolios: equity exposure and FX translation interact; correlation changes can dominate incremental single-asset vol changes.

b) **Quanto pricing impact**

Heuristic: if the equity and FX legs move together in the “good state”, the foreign payout tends to be larger when the underlying is up.

- If correlation becomes **more positive**, equity up tends to coincide with EURUSD up → EUR payout translates to more USD → **quanto call becomes more valuable** (all else equal).
- If correlation is **more negative**, equity up tends to coincide with EURUSD down → natural hedge → **quanto call becomes less valuable**.

c) **Historical vs implied**

- **Implied** correlation (when inferable from liquid quanto pricing) is closer to “market consensus forward-looking pricing input.”
- **Historical/realized** correlation is more of a risk/hedging diagnostic (and is window-dependent).
- They differ because:
  - correlation is regime-dependent,
  - markets price risk premia and tail states,
  - realized windows can be dominated by recent events.

d) **Answer template**

Use a short, decision-oriented answer:
- “Use implied where liquid; otherwise use a stable realized estimator; always stress-test correlation because it is noisy and regime-dependent.”

---

<a id="exercise-23-6-2"></a>
### Exercise 23.6.2: SABR vs SVI—When to Use Each (Interview Prep)

**Solution:**

a) **FX (EURUSD)**

- FX smiles are often closer to symmetric around ATM than equity index smiles; desks traditionally want a parameterization that handles smile level + skew + curvature cleanly and calibrates fast.
- SABR’s parameters have an interpretable decomposition (level/backbone/skew/vol-of-vol) and is widely used in FX/rates quoting ecosystems.

b) **Equity (SPX)**

- Equity index smiles are typically strongly skewed (left wing much steeper).
- SVI is a very flexible slice parameterization designed to fit implied total variance curves with controlled shape parameters; it is common in equity vol surface work because it fits skew well.

c) **Quanto (multi-asset)**

- Use the “local best tool” per leg:
  - equity surface: SVI (skew handling),
  - FX surface: SABR (smile/quoting convention),
  - correlation: separate estimate/calibration (preferably implied when liquid).

d) **One-sentence interview answer**

“Model choice is mostly about smile shape and market convention: SABR is a common FX/rates smile workhorse; SVI is a common equity surface parameterization for skewed smiles; for quanto you mix-and-match per leg and handle correlation explicitly.”

---

<a id="exercise-23-6-3"></a>
### Exercise 23.6.3: Multi-Asset Greeks and Risk Management

**Solution:**

a) **Which Greek is largest (ATM quanto call)**

For an ATM-ish quanto:
- Equity delta and equity vega are usually large in absolute terms (because the payoff is equity-driven).
- FX delta can also matter materially (payout currency).
- Correlation vega can be surprisingly large *when correlation moves are plausible and the product is designed to load on it*.

In interviews, a safe answer is:
- “Equity delta is usually the biggest day-one risk, but correlation vega can dominate in stressed regime shifts; you must stress both.”

b) **Cross-gamma $\partial^2 V / (\partial S \partial X)$**

- Measures how your equity delta changes when FX moves (and vice versa).
- Practical meaning: hedging SPX delta alone leaves you exposed to “FX moves changing the effective hedge”.
- In implementation, cross terms show up when you compute hedge P&L attribution: equity move + FX move + cross term.

c) **Correlation scenario**

- Given $\partial V/\partial \rho = +30$ and $\Delta\rho = (-0.10)-(-0.30)=+0.20$:
  $\Delta V \approx 30 \times 0.20 = +6$, so \$15 → \$21 as in the exercise.
- Why correlation risk can be large:
  - correlation is noisy,
  - correlation shifts are “macro/regime” and can be abrupt,
  - correlation loads can be nonlinear for multi-asset exotics.

d) **Hedging strategy**

- Hedge deltas: SPX futures (equity delta) + EURUSD forward/spot (FX delta).
- Manage higher-order: watch cross-gamma and correlation vega via stress tests; if liquid instruments exist (rare), hedge correlation explicitly; otherwise keep conservative limits and scenario-based reserves.

---

## Comprehensive Exercises

<a id="exercise-23-c-1"></a>
### Exercise 23.C.1: Design an End-to-End Production Calibration System

**Solution (one-page system design outline):**

a) **Data preparation pipeline**

- **Ingestion**: direct exchange feeds where possible; otherwise vendor consolidated feeds. Timestamp everything; keep raw snapshots for replay.
- **Cleaning checks** (minimum):
  - put–call parity / obvious arbitrage flags,
  - stale quote detection (age, unchanged quotes),
  - crossed/locked markets, negative bids, missing sizes,
  - calendar monotonicity sanity checks for total variance.
- **Filtering**: prefer rules that are transparent and stable (min size, max spread %, min OI/volume). The exact thresholds are desk-dependent; the key is to avoid wing garbage dominating calibration.
- **Fallback if too few strikes**: widen filters gradually (e.g., allow slightly wider spreads), or reduce scope (calibrate only the most liquid maturities) and mark the surface “degraded”.

b) **Model selection strategy**

- Default to the simplest model that meets fit + stability targets.
- Use upgrade triggers tied to *repeated* left-wing residuals and regime diagnostics (stress days, event days), not one-off outliers.
- Re-evaluate model choice periodically (weekly/monthly) and event-driven (earnings season for single names).
- Allow per-underlying configuration: index vs single-name have different event structures; forcing one global model is rarely optimal.

c) **Calibration workflow (daily vs intraday)**

Daily:
- full surface pass, heavier checks, deeper optimization.

Intraday:
- fewer maturities/strikes, more aggressive time budget,
- stronger warm-start logic,
- faster fallbacks (SVI-only update) if the dynamic model fails.

Core design principle:
- treat calibration as a pipeline with “gates”: data quality → prefit → dynamic calibration → validation → publish.
- publish only if validation passes; otherwise publish degraded mode with explicit flags.

d) **Monitoring dashboard**

- Separate *fit*, *stability*, and *ops*.
- Include region-level diagnostics (left wing vs ATM), because desk pain is rarely uniform.
- Alerts should map to actions: “log only”, “email”, “page”, “stop quoting / degrade”.

e) **Failure handling and fallbacks**

- Tiered fallbacks should prioritize keeping quotes alive with bounded model risk:
  - last-good parameters (time-limited),
  - SVI-only surface with conservative Greeks,
  - manual intervention trigger if repeated failures.
- Trading halt trigger should be rare and objective (e.g., repeated inability to produce consistent marks/Greeks across core tenors).

---

<a id="exercise-23-c-2"></a>
### Exercise 23.C.2: Interview Scenario—Handling Intraday Calibration Failure

**Solution (10-minute runbook answer):**

a) **Immediate triage (2 min)**

- Check whether this is:
  - bad data (stale quotes, violations),
  - numerical instability (NaNs in pricing / CF),
  - optimizer stuck (flat objective, bounds, constraints).
- Given “VIX +6 in an hour”, treat as **regime break** until proven otherwise.

b) **Short-term fix (3 min)**

Fast, desk-friendly answer:
- Publish a **degraded mode** surface that is stable and fast:
  - If SVI prefit is robust and fast, publish SVI-only marks + conservative Greeks while retrying the dynamic model in the background.
- If you must pick one of the listed options:
  - Option 2 (SVI-only) is usually the quickest way to restore “reasonable marks” during a regime shock,
  - Option 3 is “best if it works” but risks an outage; do it only if you can keep quoting on a fallback simultaneously,
  - Option 1 is acceptable if your governance allows “stale but stable” parameters and you explicitly label them stale.

c) **Root cause diagnosis (3 min)**

Order of operations:
1. Data quality (fast to check, rules out garbage-in),
2. regime/warm-start logic (likely culprit given VIX shock),
3. constraint/penalty interactions (Feller, bounds) and numerical stability.

d) **Long-term prevention (2 min)**

- Improve regime detection features (not just VIX; also smile shape distance / residual drift).
- Precompute safe fallbacks frequently (so you can flip instantly).
- Add “early abort” rules (plateau detection) + automated fallback.
- Maintain incident logs and review thresholds periodically.

---

<a id="exercise-23-c-3"></a>
### Exercise 23.C.3: Model Upgrade Decision—Heston → Bates

**Solution (presentation-ready):**

a) **Evidence checklist**

Use multiple lenses:
- pricing error focus: is the left wing repeatedly underfit by Heston?
- OOS validation: does Bates improve OOS materially and consistently?
- stability: do jump parameters behave coherently across days/regimes?
- operational: does the model still converge reliably and on time?

b) **Risk–benefit**

- Benefits: better left-tail fit (OTM puts) and tail risk story.
- Costs: more parameters → identification risk; potentially noisier Greeks; higher runtime and occasional convergence issues.

c) **Rollout plan (risk-managed)**

- Shadow mode → pilot on the most liquid underlying → gradual expansion.
- Predefine rollback triggers (objective, not vibes).

d) **Interview “desk head” summary**

One-paragraph version:
- “Heston is systematically missing the left wing; Bates provides consistent OOS improvement while staying within runtime/reliability budgets. We deploy with a shadow period and strict monitoring of jump contribution, stability, and convergence, with an explicit rollback plan.”
