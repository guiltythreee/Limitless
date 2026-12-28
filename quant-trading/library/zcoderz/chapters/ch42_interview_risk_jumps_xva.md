# Chapter 42: Interview — Risk Management, Jumps & XVA

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 41](ch41_interview_american_exotics.md) | [Ch 33 Index](ch33_interview_index.md) | [Ch 43 →](ch43_interview_rates_cross_asset_desk.md)

---

## Fast Path (Read This First)

- **VaR / ES core (a)**: VaR is a quantile of losses, ES is the average loss in the tail. Always state the loss convention $L := -R$ before writing formulas.
- **Decomposition (b)**: marginal VaR is a gradient (∂VaR/∂wᵢ); component VaR is wᵢ·∂VaR/∂wᵢ and sums to total. Historical / parametric / Monte-Carlo are the three reval styles.
- **Stress (c)**: stress complements VaR/ES with regime shifts and joint moves. Reverse stress inverts the question — pick a loss level and search for the smallest scenario.
- **Jumps (d)**: pure-diffusion VaR understates the tail. Compensated Poisson removes the drift; Merton jump-diffusion combines GBM with a compound Poisson and prices via a series of Black-Scholes prices.
- **XVA (e)**: CVA = counterparty default cost; DVA = own-default benefit (controversial); FVA = funding cost on uncollateralized exposure; wrong-way risk = adverse correlation between exposure and counterparty PD.
- **Regulation & capital (f)**: Basel translates risk measures into capital; FRTB emphasizes ES with liquidity-horizon scaling; SIMM is the ISDA sensitivity-based initial-margin model for uncleared OTC. Treat all specific numbers as policy- and jurisdiction-dependent.

Each entry below carries a metadata table (Family / Phase / Difficulty / Deep dive).

---

## 42.a VaR / ES Core

<a id="interview-risk-mgmt"></a>
### 42.1 Explain VaR (Value at Risk) {#interview-var}

| Field | Value |
| --- | --- |
| Family | VaR / ES core |
| Phase | P7 (Medium) |
| Difficulty | Mid |
| Deep dive | [Ch 28, §28.1: VaR/CVaR Pipeline](ch28_portfolio_risk_and_scenario_engine.md#section-28-1-varcvar-pipeline-for-options) |

#### The Core Question

Pick a **confidence level** $\alpha$ (typically 95% or 99%) and a **horizon** $h$ (1 day, 10 days, 1 year). VaR answers:

> "What is the loss threshold I should exceed only $(1-\alpha)$ of the time over horizon $h$?"
One number, compressing an entire P&L distribution into a single comparable threshold — "how bad is a bad day?"

Three subtleties hide inside that single sentence:

1. **It is on losses, not returns.** Sign convention matters; mixing it up is the most common interview slip.
2. **It is a quantile, not a worst case.** Whatever happens past the quantile can be arbitrarily worse — VaR sees the boundary, not the tail beyond it.
3. **Distribution-dependent.** Different estimators (parametric / historical / Monte Carlo) give different VaR on the same book.

---

#### Setup — Pin Down the Loss Convention First

Let $R$ be the portfolio return over horizon $h$. Define the **loss**

$$L := -R$$

so that "bigger $L$ = worse." Every formula below assumes $L$ is in this orientation. Always state this convention before writing any VaR/ES formula.

---

#### Definition — VaR is a Quantile of the Loss Distribution

VaR at confidence $\alpha \in (0,1)$:

$$\mathrm{VaR}_\alpha(L) = \inf\\{\ell : \mathbb P(L \le \ell) \ge \alpha\\}.$$

Equivalently: the **$\alpha$-quantile** of the loss distribution.

**Intuition.** Walk along the loss axis from the left, accumulating probability mass. The point where you have collected $\alpha$ of the mass is $\mathrm{VaR}_\alpha$. Everything to the right is the **tail** — outcomes occurring with probability $(1-\alpha)$.

**Picture.**

```
loss density:

   |         ____________
   |       _/            \___
   |    __/                  \___ ▒▒▒▒▒  ← (1-α) tail
   |___/                            \___
   +-----------------------------|------- → loss
                                 ↑
                          VaR_α (α-quantile)
```

The shaded right region carries probability $(1-\alpha)$. The boundary of the shaded region is VaR. **Big VaR ⇒ thicker / further-right body** of the distribution.

---

#### Three Ways to Compute It

| Method | Assumption | Strength | Weakness |
| --- | --- | --- | --- |
| **Parametric** | Loss is (typically) Gaussian: $L \sim \mathcal N(\mu, \sigma^2)$, so $\mathrm{VaR}_\alpha = \mu + \sigma   \Phi^{-1}(\alpha)$. | Fast, closed-form, scales linearly with positions. | Wrong distribution kills it; misses fat tails, gamma, vega. |
| **Historical** | Tomorrow's distribution = empirical window of past returns. Apply each historical shock to today's positions; sort losses; take the $\alpha$-quantile. | No distributional assumption; captures regime present in window. | Limited data (~2–3 events at 99% over 250 days); window-dependent; misses regimes never seen. |
| **Monte Carlo** | Risk-factor model (GBM, Heston, multi-factor): simulate, reprice, sort. | Captures nonlinearity, exotic payoffs, forward-looking scenarios. | Slow; only as good as the model. |

**Mental rule.** Parametric *assumes*, Historical *replays*, Monte Carlo *simulates*. Choose by book character: linear → parametric is fine; nonlinear but past is representative → historical; nonlinear and forward-looking → Monte Carlo.

---

#### Worked Example — Long Stock, Gaussian Returns

Hold USD 1M of a stock with daily $\sigma = 0.015$ (1.5% per day, ≈ 24% annualised), zero drift over a 1-day horizon, returns approximately Gaussian.

- **95% VaR**: $\sigma \cdot \Phi^{-1}(0.95) \approx 0.015 \times 1.645 = 0.0247 \to$ 2.47% of position $\to$ USD 24.7K.
- **99% VaR**: $\sigma \cdot \Phi^{-1}(0.99) \approx 0.015 \times 2.326 = 0.0349 \to$ 3.49% of position $\to$ USD 34.9K.

Same book; just dialled $\alpha$ from 95% to 99%, and the threshold jumped ~40%. **VaR is highly sensitive to the chosen $(\alpha, h)$ — always state both before comparing two VaR numbers.**

---

#### Why VaR Has Famous Limitations

**(1) Not subadditive.** It is possible — and more common than people expect with discrete loss distributions — to have

$$\mathrm{VaR}_\alpha(A + B) \gt \mathrm{VaR}_\alpha(A) + \mathrm{VaR}_\alpha(B).$$

That is the opposite of what a portfolio risk measure should do (diversification should reduce, not amplify, headline risk). Textbook counterexample: two zero-coupon bonds with independent default risk; the joint default mass concentrates exactly at the VaR threshold.

**(2) Says nothing about the tail.** Two distributions with identical VaR can have wildly different worst-1% behaviour. VaR is blind to *how bad* the bad tail is.

**(3) Unstable at high quantiles.** The 99% VaR over 250 daily samples is estimated from ~2–3 observations. Small perturbations in the window move the estimate materially.

These three limitations are precisely why regulators and practitioners increasingly prefer **Expected Shortfall** (next question), which averages over the tail and is **coherent**.

---

#### Backtesting — How Do You Know It's Working?

Run the model day-by-day. Count **exceptions**: days where the realised loss exceeded the predicted VaR.

- For 99% VaR over 250 days, expected exceptions $\approx 2.5$.
- Many more $\Rightarrow$ model under-states risk.
- Many fewer $\Rightarrow$ model over-states risk (and ties up unnecessary capital).

Formal tests:

- **Kupiec (POF) test** — checks the *rate* of exceptions matches the nominal level (binomial test).
- **Christoffersen test** — also checks **independence**: clusters of exceptions are a model failure even at the right rate (the model misses regime shifts).

Regulatory traffic-light buckets ("green / yellow / red") are policy-dependent but the underlying logic is identical: count exceptions, compare to expectation, escalate if too many.

---

#### Why This Matters in Practice

- **Trading limits.** Desks sit under VaR caps; new trades must fit beneath.
- **Capital.** Basel-style frameworks turn VaR (now ES under FRTB) into regulatory capital.
- **Risk-adjusted P&L.** Many internal performance ratios use VaR / ES in the denominator.
- **Bridge to ES.** Coherence + tail-awareness pushes practitioners toward ES; VaR remains a default for everyday trading limits because it is familiar and easy to explain to non-quants.

---

#### One-Line Memory Hooks

> VaR is the threshold loss at confidence $\alpha$ — the $\alpha$-quantile of the loss distribution.
> 
> Parametric assumes, Historical replays, Monte Carlo simulates.
> 
> VaR is not subadditive and is blind to tail severity — that is why ES exists.
---

**Difficulty**: Mid (risk management standard, ~70% of risk manager interviews)

**Follow-up questions**:

- **Q**: What is CVaR (Expected Shortfall)?  
  **A**: $\mathrm{ES} _ \alpha = \mathbb E[L \mid L \gt \mathrm{VaR} _ \alpha]$ — the **average loss** *given* you are already in the worst $(1-\alpha)$ tail. ES is **coherent** (subadditive, in particular); VaR is not. ES sees tail severity; VaR does not.

- **Q**: Parametric vs Historical vs Monte Carlo — when to use each?  
  **A**: **Parametric** — linear book, normal-ish factors, fast risk needed. **Historical** — book has nonlinearity but past window is representative. **Monte Carlo** — exotic / forward-looking; willing to pay compute and accept model dependence.

- **Q**: What is wrong with VaR?  
  **A**: (1) Not subadditive — can punish diversification. (2) Ignores tail severity beyond the quantile. (3) Unstable at high quantiles given finite data. ES fixes (1) and (2); (3) is data-driven and remains.

- **Q**: How do you backtest VaR?  
  **A**: Count daily exceptions ($L \gt \mathrm{VaR}$), compare to nominal $(1-\alpha) \cdot N$. Use **Kupiec** for the rate and **Christoffersen** for independence (clustered exceptions are a model failure even at the right rate).

**Related**: [CVaR / ES](#interview-cvar), [Stress testing](#interview-stress-testing), [Basel](#interview-basel)

---

### 42.2 Expected Shortfall (ES / CVaR) {#interview-cvar}

| Field | Value |
| --- | --- |
| Family | VaR / ES core |
| Phase | P7 (Medium) |
| Difficulty | Mid |
| Deep dive | [Ch 28, §28.1: VaR/CVaR Pipeline](ch28_portfolio_risk_and_scenario_engine.md#section-28-1-varcvar-pipeline-for-options) |

#### The Core Question

VaR sees the **boundary** of the tail. ES sees **what is beyond it**.

Two books with identical 99% VaR can have radically different worst-case behaviour: a thin-tail book might lose 1.1× VaR in the tail, while a fat-tail book might lose 5× VaR. VaR is blind to that difference; ES is not.

ES (Expected Shortfall, also called Conditional VaR / CVaR / Average VaR) answers:

> "Given that I am already in the worst $(1-\alpha)$ of outcomes, what loss should I expect on average?"
It is to VaR what **mean** is to **quantile**: same data, different summary statistic, very different decision properties.

---

#### Setup

Same loss convention as VaR: $L := -R$, so larger $L$ is worse. Confidence level $\alpha \in (0,1)$ (typically 95%, 97.5%, or 99%).

---

#### Two Equivalent Definitions

**(a) Conditional-expectation form** (intuitive, exact for continuous $L$):

$$\mathrm{ES}_\alpha(L) = \mathbb E[L \mid L \gt \mathrm{VaR}_\alpha(L)].$$

The expected loss given that we have entered the $(1-\alpha)$ tail.

**(b) Quantile-integral form** (formally correct for any $L$, including discrete):

$$\mathrm{ES}_\alpha(L) = \frac{1}{1-\alpha} \int_\alpha^1 \mathrm{VaR}_u(L)   \mathrm{d}u.$$

Average of all VaR values for confidence levels $u$ from $\alpha$ to 1.

**Why two definitions?** For continuous distributions they agree. For distributions with **atoms** (point masses) at the VaR threshold, definition (a) becomes ambiguous and definition (b) is the safe one. In practice you almost always quote (a) and reach for (b) only when discrete losses or stress scenarios put non-zero mass exactly at the quantile.

**Intuition.** ES is a *weighted average across the tail*, not a single point on its boundary. Picture: VaR is the left edge of the shaded tail region; **ES is the centre of mass of the shaded region.**

---

#### Picture

```
loss density:

   |           ___________
   |         _/           \____
   |      __/                  \___ ▒▒▒▒▒▒  ← (1-α) tail
   |  ___/                          \____
   +-----------------------|--------|------ → loss
                           ↑        ↑
                        VaR_α     ES_α
                        (edge)   (tail mean)
```

ES sits to the **right** of VaR — always. The gap $\mathrm{ES} _ \alpha - \mathrm{VaR} _ \alpha$ is a measure of **tail thickness**: small for thin-tail (Gaussian-ish) books, large for fat-tail (jumps, credit, OTM optionality) books.

---

#### Coherence — Why ES Behaves Better Than VaR

A risk measure $\rho$ on losses is **coherent** (Artzner–Delbaen–Eber–Heath, 1999) if it satisfies four axioms:

1. **Monotonicity.** $L_1 \le L_2$ a.s. $\Rightarrow$ $\rho(L_1) \le \rho(L_2)$. Less loss → less risk.
2. **Translation invariance.** $\rho(L + c) = \rho(L) + c$ for a constant cash flow $c$. Adding deterministic loss adds the same amount to risk.
3. **Positive homogeneity.** $\rho(\lambda L) = \lambda  \rho(L)$ for $\lambda \gt 0$. Doubling the position doubles the risk.
4. **Subadditivity.** $\rho(L_1 + L_2) \le \rho(L_1) + \rho(L_2)$. Diversification can only reduce risk.

VaR satisfies (1)–(3) but **not (4)** in general. ES satisfies all four.

**Why subadditivity matters operationally.** A non-subadditive risk system can *increase* a desk's reported risk after a hedge — a perverse incentive that has caused real-world capital allocation arguments. Coherent measures align internal capital allocation with economic intuition: hedging or diversification can never *raise* the headline number.

---

#### Worked Example — Gaussian Tail

For $L \sim \mathcal N(0, \sigma^2)$ the closed-form ES is

$$\mathrm{ES}_\alpha = \sigma \cdot \frac{\phi(\Phi^{-1}(\alpha))}{1-\alpha},$$

where $\phi$ is the standard normal density. Quick numbers (with $\sigma = 1$ for ratios):

| $\alpha$ | $\mathrm{VaR}_\alpha / \sigma$ | $\mathrm{ES}_\alpha / \sigma$ | Ratio ES / VaR |
| --- | --- | --- | --- |
| 95% | 1.645 | 2.063 | 1.25 |
| 97.5% | 1.960 | 2.338 | 1.19 |
| 99% | 2.326 | 2.665 | 1.15 |

ES is 15–25% larger than VaR even under a Gaussian. Under a Student $t_4$ or jump-diffusion, the ratio can easily be 2–3×. **The thicker the tail, the larger the ES/VaR gap, and the more important ES becomes.**

**FRTB convention.** Basel/FRTB uses **97.5% ES** as the headline market risk measure, calibrated so that under a Gaussian, $\mathrm{ES}$ at 97.5% is roughly equal to $\mathrm{VaR}$ at 99%. Intent: keep the headline number at a comparable scale during transition while gaining coherence and tail awareness.

---

#### Estimation — Why ES is Harder Than VaR

VaR uses one quantile; ES uses *the entire tail*. Practical implications:

- **Historical ES.** Sort losses; take the **mean of the worst $(1-\alpha) \cdot N$**. For 250 days at 99%, that's the average of ~2–3 observations — high variance.
- **Parametric ES.** Closed-form for Gaussian (above) and Student $t$. Mis-specifying the tail (using normal when reality is Student $t$) understates ES *more* than it understates VaR.
- **Monte Carlo ES.** Average the worst $(1-\alpha) \cdot M$ simulated losses. Estimator variance is *larger* than the VaR estimator for the same $M$ — you need more paths for the same precision.

**Key estimation pitfall.** Because ES averages over rare events, the estimator is noisy. Variance-reduction (importance sampling, stratified sampling, antithetic variates) buys more for ES than for VaR.

---

#### Backtesting ES — Genuinely Harder Than VaR

Backtesting VaR is straightforward: count exceptions, compare to nominal rate. Backtesting ES is **not** straightforward: ES is not "elicitable" in the technical statistical sense, meaning there is no simple loss function whose minimiser is ES. Common practical approaches:

- **Joint VaR–ES backtest** (Acerbi–Szekely, 2014) — test that the average tail loss matches predicted ES given the days that exceeded VaR.
- **Bootstrap-based tests** — resample to construct confidence intervals for the realised ES.
- **FRTB approach** — backtest the **VaR component** with traffic-light buckets, validate ES indirectly via P&L attribution and benchmarking.

For interviews, the right framing is: "ES backtesting is harder than VaR; FRTB uses VaR-based traffic-light backtests on the model and validates ES through P&L attribution and benchmarking against alternative models."

---

#### Why This Matters in Practice

- **Regulatory.** FRTB makes 97.5% ES the headline market risk measure for the Internal Models Approach (IMA).
- **Internal limits.** Many firms still use VaR for daily desk-level limits (familiar, easy to explain) and ES for tail-sensitive books or aggregated portfolio risk.
- **Insurance / catastrophe.** ES is the natural choice; the tail *is* the business.
- **Optimisation.** Portfolio optimisation against ES is **convex** (Rockafellar–Uryasev): you can write it as a linear programme. VaR-constrained optimisation is non-convex and intractable at scale. This is a major practical reason quants prefer ES for portfolio construction.

---

#### One-Line Memory Hooks

> VaR is the boundary of the tail; ES is the centre of mass of the tail.
>
> ES is coherent (subadditive in particular); VaR is not — that is why FRTB uses ES.
>
> Backtesting VaR is easy (count exceptions). Backtesting ES is hard (ES is not elicitable).
>
> Optimising against VaR is non-convex; optimising against ES is convex (Rockafellar–Uryasev).
---

**Difficulty**: Mid

**Follow-up questions**:

- **Q**: Why is ES coherent but VaR is not?  
  **A**: ES is a probability-weighted **average** over a convex set of tail outcomes — averaging plays well with the subadditivity inequality (a Jensen-style argument). VaR is a single quantile and has no such averaging structure; for discrete or skewed distributions, the quantile of a sum can sit further right than the sum of quantiles. The classic counterexample uses two independent zero-coupon bonds with default risk.

- **Q**: How do you estimate ES from historical data?  
  **A**: Sort historical losses; take the **mean of the worst $(1-\alpha) \cdot N$** observations. For 250 days at 99% you average ~2–3 observations — high variance. Mitigations: longer windows, weighted historical, Monte Carlo, importance sampling.

- **Q**: ES vs CVaR — same thing?  
  **A**: For continuous distributions, yes. For distributions with atoms at the VaR threshold, "ES" usually denotes the quantile-integral form (definition (b) above), which is well-defined; "CVaR" sometimes refers to the conditional-expectation form (definition (a)) which can be ambiguous at the threshold. In interviews, be explicit which form you mean.

- **Q**: Why did FRTB pick 97.5% ES rather than 99% VaR?  
  **A**: ES gains coherence and tail awareness over VaR. The 97.5% level is calibrated so that under a Gaussian, $\mathrm{ES}$ at 97.5% is approximately equal to $\mathrm{VaR}$ at 99% — keeping the headline number at a comparable scale during transition while gaining the better risk properties.

- **Q**: Why is ES preferred for portfolio optimisation?  
  **A**: Rockafellar–Uryasev (2000) showed that ES-constrained / ES-minimising portfolio problems can be reformulated as linear programmes (convex). VaR-constrained problems are non-convex (because VaR is a quantile of a non-smooth indicator), so they have multiple local optima and don't scale.

**Related**: [VaR](#interview-var), [Stress testing](#interview-stress-testing), [Historical vs parametric VaR](#interview-var-methods), [FRTB](#interview-frtb)

---

## 42.b VaR Decomposition

### 42.3 Historical vs Parametric VaR {#interview-var-methods}

| Field | Value |
| --- | --- |
| Family | VaR decomposition |
| Phase | P7 (Medium) |
| Difficulty | Mid |
| Deep dive | [Ch 28, §28.1: VaR/CVaR Pipeline](ch28_portfolio_risk_and_scenario_engine.md#section-28-1-varcvar-pipeline-for-options) |

#### The Core Question

42.1 introduced three engines for VaR: **parametric**, **historical**, **Monte Carlo**. They give the same VaR on a Gaussian linear book — and *very different* numbers on anything more interesting. The right interview answer is not "use Monte Carlo, it's most flexible." It is: **what assumption are you willing to make, and what is the cost of being wrong?**

This question forces you to articulate that trade-off precisely.

---

#### The Three Engines, In One Sentence Each

| Engine | One-sentence form | The bet you're making |
| --- | --- | --- |
| **Parametric** | "Assume a distribution; plug into a closed form." | The *shape* of the loss distribution is correct. |
| **Historical** | "Replay each past return on today's positions; sort." | The *recent past* is a representative sample of tomorrow's distribution. |
| **Monte Carlo** | "Simulate risk factors under a model; reprice each path; sort." | The *model* generates representative scenarios. |

Each engine has a single failure mode that swallows the others:

- **Parametric** fails when the **distribution assumption** is wrong (fat tails, optionality).
- **Historical** fails when the **window** is unrepresentative (calm period before a vol spike).
- **Monte Carlo** fails when the **model** is wrong (mis-specification, missing risk factor).

---

#### Parametric VaR (a.k.a. Variance–Covariance, Delta-Normal)

**Mechanics.** Assume risk-factor changes are joint Gaussian with mean $\mu$ and covariance $\Sigma$. Approximate portfolio P&L by a first-order (delta) Taylor expansion in the risk factors:

$$\Delta V \approx \nabla V^\top   \Delta f,$$

where $\nabla V$ is the vector of position-level deltas and $\Delta f$ is the vector of risk-factor changes. Then portfolio variance is

$$\sigma_V^2 = \nabla V^\top \Sigma   \nabla V, \qquad \mathrm{VaR}_\alpha = \mu_L + \sigma_V   \Phi^{-1}(\alpha),$$

where $\mu_L = -\nabla V^\top \mu$ is the mean **loss** (not mean P&L). For typical daily horizons drifts are negligible and the formula reduces to $\mathrm{VaR}_\alpha \approx \sigma_V \Phi^{-1}(\alpha)$.

A common refinement is **delta–gamma** (second-order), which adds a quadratic term in $\Delta f$ — partially captures convexity but still under a Gaussian assumption.

**Strengths.**

- *Closed-form.* You can compute thousands of VaRs per second.
- *Decomposable.* Linear algebra gives marginal/component VaR for free (gradient of the variance form).
- *Stable.* No simulation noise.

**Weaknesses.**

- *Linear approximation.* Misses second-order P&L terms (gamma) — these dominate for options on big moves.
- *Gaussian tail.* Real returns have fat tails; 99% VaR is systematically too low.
- *Static covariance.* Volatility regime can shift; correlations break in stress.

**When to use.** Linear / near-linear books (cash equities, FX spot, simple FRA portfolios) with a fast risk requirement (intraday repricing, hundreds of what-ifs).

---

#### Historical VaR (Empirical / Full Revaluation)

**Mechanics.** Take $N$ historical risk-factor changes $\Delta f_1, \ldots, \Delta f_N$ (typically 250–500 days). For each, fully reprice the portfolio at $f_0 + \Delta f_i$ to get $N$ hypothetical P&Ls. Sort. The $\alpha$-quantile of losses is the historical VaR.

**Strengths.**

- *No distributional assumption.* Captures whatever shape the historical window contains — fat tails, skew, jumps, regime.
- *Captures non-linearity.* Full revaluation handles options exactly.
- *Easy to explain.* "Worst day in the last year" is intuitive to non-quants.

**Weaknesses.**

- *Window-dependent.* A 250-day window from a calm year underestimates risk going into a volatile one. Crisis windows give the opposite distortion.
- *Limited tail data.* 99% over 250 days = ~2–3 observations in the tail.
- *Stale risk factors.* If a factor wasn't moving in your window (e.g., long-dated swaption vol in a calm rates regime), historical VaR thinks it can't.
- *Equal weighting.* A return from 5 years ago counts the same as yesterday's. Mitigations: **weighted historical** (exponential decay), **filtered historical** (rescale by current vol).

**When to use.** Books with material non-linearity but where a representative historical period exists. The default for many regulatory VaR engines because of the lack of distributional assumption.

---

#### Monte Carlo VaR (Model-Based, Full Revaluation)

**Mechanics.** Specify a model for risk-factor dynamics (correlated GBMs, Heston, multi-factor short rate, jump-diffusion). Simulate $M$ paths to the horizon. For each path, fully reprice the portfolio. Sort. $\alpha$-quantile.

**Strengths.**

- *Forward-looking scenarios.* Can probe scenarios the historical window has never seen.
- *Full non-linearity.* Each derivative repriced under each path.
- *Flexible.* Stochastic vol, jumps, regime-switching — any model you can simulate.
- *Coherent across asset classes.* Single risk-factor model drives the entire portfolio.

**Weaknesses.**

- *Slow.* Each path requires a full revaluation; $10^4$ paths × 1 ms per pricing ≈ 10 s per VaR — and that's with fast pricers.
- *Model risk.* The number is only as good as the model. Mis-specified jump intensity directly corrupts the VaR.
- *Calibration dependence.* Garbage in, garbage out — you need a stable, defensible calibration.
- *Simulation noise.* High-quantile estimates are noisy; need variance reduction (importance sampling, stratification).

**When to use.** Complex portfolios with material optionality, exotic exposures, or risk factors not well-captured by a historical window. Default for XVA engines (which require full path simulation anyway).

---

#### Decision Tree (Quick Reference)

```
Is the book mostly linear?
├── Yes → Parametric VaR (fast, decomposable)
│
└── No  → Need full revaluation
          │
          ├── Is the historical window representative
          │   of the regime you care about?
          │   ├── Yes → Historical VaR
          │   └── No  → Monte Carlo VaR (calibrated model)
          │
          └── Need forward-looking scenarios
              that have never happened? → Monte Carlo VaR
```

---

#### Common Pitfalls

**(1) Parametric VaR on options.** A book of OTM puts has nonlinear P&L; linearising the gamma exposure understates risk by a wide margin. The fix is at minimum a delta–gamma extension; more honestly, full revaluation.

**(2) Calm-period historical window.** A 250-day window ending in a low-vol regime can dramatically understate risk going into a stress regime. Mitigation: include a stressed period (FRTB-style **stressed VaR / sVaR**), or use a longer window with vol-rescaling (filtered historical).

**(3) Monte Carlo without convergence diagnostics.** Always report a confidence interval on the VaR estimate. Tail quantile estimators have surprisingly high variance — $10^4$ paths can give ~5% standard error on 99% VaR.

**(4) Mixing horizons.** A 1-day VaR scaled to 10 days using $\sqrt{10}$ assumes IID Gaussian — wrong under autocorrelation, fat tails, or mean reversion. FRTB liquidity-horizon scaling explicitly accounts for this.

---

#### One-Line Memory Hooks

> Parametric assumes the distribution; Historical replays the past; Monte Carlo simulates the future.
>
> Each engine's failure mode is its assumption: distribution, window, model.
>
> Linear + fast → parametric. Past is representative → historical. Forward-looking + nonlinear → Monte Carlo.
---

**Difficulty**: Mid

**Follow-up questions**:

- **Q**: Why is parametric VaR wrong for options?  
  **A**: It linearises P&L (delta-only) or quadratically approximates (delta–gamma). For OTM puts the actual P&L is highly nonlinear in spot — large moves contribute far more than the linear / quadratic term suggests. The Gaussian-tail assumption further understates the probability of those large moves. Combined effect: parametric VaR can be materially below the true 99% loss for option-heavy books (the size of the gap depends on book composition and regime; treat any specific percentage as illustrative).

- **Q**: What is filtered historical simulation (FHS)?  
  **A**: A hybrid: take historical returns, but **rescale** them by the ratio of current vol to historical vol (often via a GARCH-style filter). The resulting adjusted returns combine the **historical shape** (fat tails, skew, regime) with **current magnitude** (today's vol level). This is the most common modern variant of historical VaR.

- **Q**: How does FRTB's stressed VaR / stressed ES work?  
  **A**: FRTB requires ES to be calibrated against a **stress period** — a continuous 12-month historical window of significant stress to the trading book — not just the current calibration window. Intent: ensure the capital number reflects extreme regimes, not just calm-period correlation/volatility. Layered with liquidity-horizon scaling for less liquid risk factors.

- **Q**: Importance sampling for Monte Carlo VaR — how?  
  **A**: Tilt the simulation distribution toward the tail (shift the drift, increase volatility, or introduce a measure change), then re-weight by the likelihood ratio. The resulting estimator concentrates samples in the region of interest (the tail) and has dramatically lower variance for tail quantities. Standard reference: Glasserman, *Monte Carlo Methods in Financial Engineering*.

**Related**: [VaR](#interview-var), [ES](#interview-cvar), [Marginal VaR](#interview-marginal-var), [Stress testing](#interview-stress-testing), [FRTB](#interview-frtb)

---

### 42.4 Marginal VaR (Sensitivity to Position Size) {#interview-marginal-var}

| Field | Value |
| --- | --- |
| Family | VaR decomposition |
| Phase | P7 (Medium) |
| Difficulty | Mid |
| Deep dive | [Ch 28, §28.3: Risk Attribution Analysis](ch28_portfolio_risk_and_scenario_engine.md#section-28-3-risk-attribution-analysis) |

#### The Core Question

Headline VaR tells you "how risky is the book?" But for **trading decisions** you need a different question:

> "If I add a tiny bit more of position $i$, how much does headline VaR change?"
That sensitivity is the **marginal VaR**. It is the **gradient** of the risk number with respect to position size — a vector with one entry per position, telling you the direction in position-space along which risk grows fastest.

Marginal VaR is what makes risk **actionable**. It answers: "which trade reduces risk per dollar of P&L?", "which new position fits under the cap?", "which positions are pulling their weight in risk terms?"

---

#### Definition

Let $w_i$ denote the size (notional, dollar exposure) of position $i$, and let $\mathrm{VaR}(w)$ be portfolio VaR as a function of all positions. The **marginal VaR** of position $i$ is

$$\mathrm{mVaR}_i = \frac{\partial \mathrm{VaR}}{\partial w_i}.$$

**Units.** VaR per unit of position size. If VaR is in USD and $w_i$ is in shares, $\mathrm{mVaR}_i$ has units USD per share.

**Sign convention.** A *positive* $\mathrm{mVaR}_i$ means scaling up position $i$ **increases** portfolio VaR. A *negative* $\mathrm{mVaR}_i$ means scaling up position $i$ **reduces** VaR — the position is acting as a hedge in the current portfolio context.

---

#### Closed-Form for Parametric (Variance–Covariance) VaR

For parametric VaR with covariance $\Sigma$ and quantile multiplier $z = \Phi^{-1}(\alpha)$:

$$\mathrm{VaR}(w) = z   \sqrt{w^\top \Sigma w}.$$

Differentiate component-wise:

$$\mathrm{mVaR}_i = z   \frac{(\Sigma w)_i}{\sqrt{w^\top \Sigma w}} = z   \frac{(\Sigma w)_i}{\sigma_V}.$$

The numerator $(\Sigma w) _ i = \sum_j \Sigma_{ij} w_j$ is the **covariance of position $i$'s return with the entire portfolio's return** (the sum includes the diagonal $\Sigma_{ii} w_i$ — position $i$ contributes via its own variance, not just its covariances with other positions). So:

> Marginal VaR is the position-portfolio covariance, normalised by portfolio standard deviation, scaled by the quantile multiplier $z$.
Economic reading: a position contributes more to risk if it is **highly correlated with the rest of the book** at its current weight. Diversifying positions (low/negative covariance with the book) have small or negative mVaR.

---

#### Computing Marginal VaR for Historical / Monte Carlo

For non-parametric VaR engines, you compute the gradient by **bumping**:

$$\mathrm{mVaR}_i \approx \frac{\mathrm{VaR}(w + \epsilon e_i) - \mathrm{VaR}(w)}{\epsilon}.$$

Two subtle traps:

**(1) Quantile noise.** With $N=250$ days, the 99% VaR is the 3rd-largest loss. A small bump $\epsilon$ may move the 3rd-largest loss to the 4th, causing a discontinuity in the estimator. *Fix:* smooth the quantile (kernel estimator on the order statistic), or use a larger Monte Carlo sample ($M \ge 10^5$).

**(2) Different operative scenarios.** If the bump changes which scenario is the *worst*, you are differentiating across two different "operative" tail scenarios — large gradient noise. *Fix:* **common random numbers** — re-use the same simulated paths for the base and bumped portfolios. This typically reduces gradient variance by orders of magnitude.

A more robust closed-form alternative, valid for any VaR engine, is the **conditional-expectation formula**:

$$\mathrm{mVaR}_i = \mathbb E[r_i \mid L = \mathrm{VaR}_\alpha], \quad \text{where } r_i \text{ is per-unit return of position } i.$$

The expected per-unit P&L of position $i$ *conditional on the portfolio loss being at the VaR threshold*. Implemented via kernel smoothing on simulated paths (Hong, Liu and others have efficient estimators).

---

#### Worked Example — Two Correlated Stocks

Long USD 1M of stock $A$ (annualised vol $\sigma_A = 0.20$), USD 1M of stock $B$ ($\sigma_B = 0.15$), correlation $\rho = 0.5$. Use $w_A = w_B = 1$ in units of "USD millions."

**Portfolio std-dev (annualised, in USD M):**

$$\sigma_V = \sqrt{w_A^2 \sigma_A^2 + w_B^2 \sigma_B^2 + 2 w_A w_B \rho   \sigma_A \sigma_B} = \sqrt{0.04 + 0.0225 + 0.030} = \sqrt{0.0925} \approx 0.304.$$

So $\sigma_V \approx$ USD 0.304M per year.

**99% annualised VaR:** $z \cdot \sigma_V = 2.326 \times 0.304 \approx 0.708 \to$ USD 708K.

**Marginal VaR of $A$:**

- $(\Sigma w)_A = w_A \sigma_A^2 + w_B \rho   \sigma_A \sigma_B = 0.04 + 0.015 = 0.055.$
- $\mathrm{mVaR}_A = z \cdot 0.055 / \sigma_V = 2.326 \times 0.055 / 0.304 \approx 0.421.$

→ USD 0.42 of VaR per USD of additional $A$.

**Marginal VaR of $B$:**

- $(\Sigma w)_B = w_B \sigma_B^2 + w_A \rho   \sigma_A \sigma_B = 0.0225 + 0.015 = 0.0375.$
- $\mathrm{mVaR}_B = z \cdot 0.0375 / \sigma_V = 2.326 \times 0.0375 / 0.304 \approx 0.287.$

→ USD 0.29 of VaR per USD of additional $B$.

**Reading.** Adding USD 1 of $A$ adds USD 0.42 of headline VaR; adding USD 1 of $B$ adds only USD 0.29 — even though $B$ has lower stand-alone vol, the *marginal* contribution depends on covariance with the **current** book. To grow exposure with the smallest VaR impact per dollar, $B$ is the better pick at this point in weight-space.

**Sanity check (Euler).**

$$w_A \cdot \mathrm{mVaR}_A + w_B \cdot \mathrm{mVaR}_B = 1 \times 0.421 + 1 \times 0.287 = 0.708 = \mathrm{VaR}.$$

The marginal VaRs, weighted by position size, **sum to the total**. This is **component VaR** (next question — Euler's theorem, applied to a positively-homogeneous risk measure).

---

#### Why This Matters in Practice

- **Position sizing.** Rank positions by mVaR per unit of expected return: which trade gives the most P&L per unit of risk added? This is the basis of risk-budget allocation.
- **Trade approval.** Incremental VaR of a new trade ≈ mVaR × notional + small second-order term. Used to check trades against desk-level VaR limits before execution.
- **Hedging direction.** A *negative* mVaR identifies positions that are reducing portfolio risk — useful for understanding which trades the book "needs" for risk balance.
- **Bridge to Component VaR.** Multiplying mVaR by $w$ and summing recovers the total. Marginal is the gradient; component is gradient × position size.

---

#### Common Pitfalls

- **Treating mVaR as stand-alone.** It is a **gradient at a specific portfolio**. As the book changes, mVaRs change — so they're recomputed daily at minimum, intraday for active books.
- **Bump too small / too large.** Very small bumps amplify quantile noise; very large bumps move you out of the linear regime. Standard practice: bump by 1–5% of position size, or use closed-form Euler decomposition where available.
- **Forgetting common random numbers.** For Monte Carlo gradients, using independent simulations for base and bumped portfolios makes the gradient variance enormous. Always re-use paths.
- **Confusing marginal with stand-alone VaR.** Stand-alone VaR of position $i$ is what you'd see if $i$ were the entire book. Marginal VaR is what $i$ contributes given the rest of the book. Diversification means stand-alone is usually larger than the marginal contribution; concentration / wrong-way risk can flip the inequality.

---

#### One-Line Memory Hooks

> Marginal VaR = $\partial \mathrm{VaR} / \partial w_i$ — the gradient of the headline risk number.
>
> Parametric closed form: $\mathrm{mVaR}_i = z   (\Sigma w)_i / \sigma_V$ — covariance with the book, scaled by the quantile.
>
> For non-parametric VaR: bump-and-revalue with common random numbers, or use kernel-based conditional-expectation estimators.
>
> Sum of $w_i \cdot \mathrm{mVaR}_i$ across all $i$ = portfolio VaR (Euler's theorem → component VaR).
---

**Difficulty**: Mid

**Follow-up questions**:

- **Q**: How is marginal VaR related to component VaR?  
  **A**: Component VaR of position $i$ is $w_i \cdot \mathrm{mVaR}_i$. Sum across $i$ recovers portfolio VaR by Euler's theorem (works because VaR is positively homogeneous of degree 1 in $w$). Marginal is per-unit; component is total contribution.

- **Q**: What is incremental VaR, and how does it differ from marginal?  
  **A**: **Incremental** VaR is the *finite* change in portfolio VaR from adding a new trade in actual size. It captures second-order effects (curvature of the VaR surface in weight-space) that the linear marginal extrapolation misses. For small trades, incremental ≈ mVaR × notional; for large trades the gap is material and incremental should be reported.

- **Q**: Marginal VaR for an option position?  
  **A**: For an option, "position size" can mean number of contracts, delta-equivalent notional, or vega-equivalent exposure. Pick a definition and stick with it. mVaR for option books is typically computed via delta–gamma–vega decomposition (parametric on the Greeks) or full bump-and-revalue (Monte Carlo with common random numbers).

- **Q**: Why does marginal VaR change as the portfolio changes?  
  **A**: It is a derivative evaluated **at the current weight vector**. The covariance term $(\Sigma w)_i$ depends on all other weights — and for non-parametric VaR, even the operative tail scenario depends on weights. So mVaR is "local" in position-space; you recompute whenever the book moves materially.

**Related**: [Component VaR](#interview-component-var), [P&L Explain](#interview-pl-explain), [VaR](#interview-var)

---

### 42.5 P&L Attribution ("Explain") {#interview-pl-explain}

| Field | Value |
| --- | --- |
| Family | VaR decomposition |
| Phase | P7 (Medium) |
| Difficulty | Mid |
| Deep dive | [Ch 26, §26.1: P&L Attribution](ch26_hedging_backtests_execution.md#26-1-p-l-attribution), [Ch 27, §27.4.3: Greeks P&L Reconciliation](ch27_model_validation_monitoring_governance.md#section-27-4-3-greeks-pl-attribution-and-reconciliation) |

#### The Core Question

A trader wakes up; the book made (or lost) USD X overnight. **Why?**

Was it the spot move? The vol move? Theta decay? A model parameter that drifted? A bug in yesterday's risk feed?

**P&L Explain** (also called **P&L Attribution**, PLA) decomposes the daily realised P&L into named drivers — the contribution from each Greek, plus carry, plus a residual called the **unexplained** bucket. The unexplained number is the *most important number on the report*: it's how you discover broken models, broken data, or hedging slippage **before** they become disasters.

> P&L Explain is the operational test for "did we make money for the reasons we think we did?"
---

#### The Taylor Expansion Behind It

Write today's option price as $V_t = V(S_t, \sigma_t, r_t, t, \theta)$ — a function of spot, vol, rates, calendar time, and other model parameters $\theta$. Expand $\mathrm{d}V$ to first / second order:

$$\mathrm{d}V \approx \Delta   \mathrm{d}S + \tfrac{1}{2}\Gamma (\mathrm{d}S)^2 + \mathcal V   \mathrm{d}\sigma + \Theta   \mathrm{d}t + \rho_r   \mathrm{d}r + (\text{cross / higher-order terms}).$$

Each term is a **named, trader-readable bucket**:

| Bucket | What it captures | Driver |
| --- | --- | --- |
| **Delta P&L** | Linear spot move | $\Delta \cdot \mathrm{d}S$ |
| **Gamma P&L** | Convexity in spot | $\tfrac{1}{2} \Gamma (\mathrm{d}S)^2$ |
| **Vega P&L** | Implied vol move | $\mathcal V \cdot \mathrm{d}\sigma$ |
| **Volga P&L** | Vol convexity (vega-of-vol) | $\tfrac{1}{2} (\partial \mathcal V / \partial \sigma) (\mathrm{d}\sigma)^2$ |
| **Vanna P&L** | Spot–vol cross | $(\partial \mathcal V / \partial S) \mathrm{d}S   \mathrm{d}\sigma$ |
| **Rho P&L** | Rate move | $\rho_r \cdot \mathrm{d}r$ |
| **Theta P&L** | Time decay (carry) | $\Theta \cdot \mathrm{d}t$ |
| **Other** | Skew / term-structure shifts, dividends, basis, ... | various |
| **Unexplained** | Realised − sum above | **leftover residual** |

---

#### What "Unexplained" Tells You

Define:

$$\text{Unexplained} := \text{Realised PnL} - \sum_{\text{buckets}} \text{Greek-driven PnL}.$$

For a perfectly modelled, perfectly hedged, perfectly observed book, unexplained is **small and noisy** — driven by bid-ask, microstructure, and finite-time discretisation. Real-world signals to read:

- **Persistent signed unexplained** → model error (missing Greek, wrong functional form), missing risk factor, or stale market data.
- **Spiky unexplained on big-move days** → higher-order Greeks not in the decomposition (volga, vanna, third-order spot). Fix by extending the Taylor expansion.
- **Spiky unexplained on small-move days** → data issue (mismarked surface, wrong dividend, FX feed glitch).
- **Mean-zero, large-variance unexplained** → execution slippage, rebalancing lag, transaction costs.

> Watching unexplained over a rolling window is a leading indicator for desk risk — it surfaces problems before they show up in P&L magnitude.
---

#### The Two Views of P&L Explain

**Risk-side / FRTB PLA test.** Take the front-office model's daily P&L (the "actual") and compare against the **risk model's** sensitivity-based P&L applied to the day's market moves (the "hypothetical"). If risk model and front office agree closely, the risk model is faithfully representing the trading model — a regulatory pass condition for FRTB Internal Model Approach (IMA) approval.

The two FRTB metrics:

- **Spearman correlation** between hypothetical and actual P&L over the test period.
- **Kolmogorov–Smirnov distance** between the two empirical P&L distributions.

Both must clear thresholds (jurisdiction-specific, recalibrated periodically) for the desk to use IMA. Failing PLA forces fallback to the (capital-heavier) Standardised Approach.

**Trader / desk view.** Same arithmetic, different consumer. The trader's daily P&L summary lists Greek contributions and unexplained, and the trader uses it to **diagnose hedge effectiveness**: did delta-hedging work? Did the vega add up given the realised vol move? Where is the slippage?

---

#### Worked Example — A Single Vanilla Call

Hold a long call: $\Delta = 0.50$, $\Gamma = 0.02$ per share, $\mathcal V = 0.10$ per vol-point, $\Theta = -0.03$ per day. Spot moved $+1.50$, ATM implied vol moved $+0.5$ vol points, one calendar day passed.

| Driver | Calculation | P&L |
| --- | --- | --- |
| Delta | $0.50 \times 1.50$ | $+0.750$ |
| Gamma | $\tfrac{1}{2} \times 0.02 \times 1.50^2$ | $+0.023$ |
| Vega | $0.10 \times 0.5$ | $+0.050$ |
| Theta | $-0.03 \times 1$ | $-0.030$ |
| **Sum (explained)** | | **$+0.793$** |
| Realised (mark-to-market) | | $+0.810$ |
| **Unexplained** | $0.810 - 0.793$ | **$+0.017$** |

The +0.017 residual could be:

- **Higher-order spot:** third-order term $\tfrac{1}{6} (\partial^3 V / \partial S^3) (\mathrm{d}S)^3$.
- **Cross terms:** vanna $(\partial \mathcal V / \partial S) \mathrm{d}S   \mathrm{d}\sigma$ — likely contributor here given simultaneous spot and vol move.
- **Skew movement:** ATM vega was used with an ATM vol move, but the call's strike isn't ATM — surface-level moves at the call's strike differ.
- **Discretisation:** Greeks used are start-of-day; realised P&L integrates Greeks across the day.

For a single name on a single day, +0.017 (~2% of total P&L) is fine. **The point of P&L Explain is the *time series* of unexplained**, not any one day.

---

#### Why This Matters in Practice

- **Daily desk control.** Size and stability of the unexplained number is the single best "do I trust this risk system" signal.
- **Regulatory.** FRTB makes PLA a hard gate for IMA. Failing PLA → standardised capital, often materially heavier.
- **Model validation.** Validators inspect unexplained patterns to flag misspecified models long before they cause headline losses.
- **Hedge tuning.** Greek-by-Greek P&L tells you which Greek to hedge tighter (the one with the most P&L noise per unit of realised market move) — directly actionable.

---

#### Common Pitfalls

- **Treating residuals as noise.** Persistent, signed unexplained is **never** noise. Investigate.
- **Using start-of-day Greeks for full-day realised P&L.** Greeks change with spot. Real implementations integrate path-wise (Greeks recomputed mid-day for high-gamma books).
- **Forgetting cross terms.** On big-move days, vanna / volga / charm contribute meaningfully; omitting them inflates unexplained spuriously.
- **Inconsistent vega convention.** Vega per **vol point** vs per **percent** vs per **basis point** — pick one and audit consistency between trade capture, risk system, and P&L Explain output.

---

#### One-Line Memory Hooks

> P&L Explain decomposes realised P&L into Greek-driven buckets plus an "unexplained" residual.
>
> Unexplained is the most important number on the report — leading indicator for model / data / hedging problems.
>
> FRTB PLA test = does the risk model's sensitivity-based P&L match the front-office actual? Spearman + KS thresholds for IMA approval.
---

**Difficulty**: Mid

**Follow-up questions**:

- **Q**: What does it mean if unexplained P&L is consistently positive?  
  **A**: Realised P&L is consistently larger than the sum of explained Greek P&L. Three common causes: (1) missing positive convexity (e.g., volga not in the decomposition for a vol-of-vol-rich book); (2) carry / dividend handling mis-specified; (3) model's mark-to-market biased upward on one or more positions. All three deserve investigation.

- **Q**: Difference between FRTB PLA test and a traditional VaR backtest?  
  **A**: **VaR backtest** counts exceptions of realised loss vs predicted VaR — tests whether the *quantile* of the loss distribution is right. **PLA test** compares realised P&L to risk-model predicted P&L *day by day* — tests whether the *full P&L distribution* matches. PLA is strictly stricter; many models pass VaR backtests while failing PLA (especially for non-linear books).

- **Q**: How would you handle skew movement in P&L Explain?  
  **A**: Decompose vega further into ATM vega + skew vega + curvature vega, using a parameterisation of the surface (SVI / SABR parameters, or smile-shape Greeks). Then per-day you attribute P&L to "ATM level moved by X" + "smile slope moved by Y" + "smile curvature moved by Z." Standard practice on equity-index option desks.

- **Q**: How do you hedge the unexplained?  
  **A**: You don't hedge it directly — you **investigate** it. Persistent unexplained is a model / data signal. Once you've identified the driver (a missing Greek, a stale input, an execution lag), you fix the model or the process. Rounding errors and bid-ask noise are unhedgeable but small.

**Related**: [Surface QA](ch40_interview_calibration_production.md#interview-surface-qa), [Calibration stability](ch40_interview_calibration_production.md#interview-calibration-stability), [VaR](#interview-var), [FRTB](#interview-frtb)

> **Note on hyphenation**: this `interview-pl-explain` anchor (FRTB / regulatory P&L Attribution lens) is **distinct** from `interview-pnl-explain` in [ch43](ch43_interview_rates_cross_asset_desk.md#interview-pnl-explain) (vol-trading P&L Explain). The two slugs differ by one letter (`pl` vs `pnl`) and cover different angles on the same operational practice.

---

### 42.6 Component VaR / ES (Euler Allocation) {#interview-component-var}

| Field | Value |
| --- | --- |
| Family | VaR decomposition |
| Phase | P7 (Medium) |
| Difficulty | Senior |
| Deep dive | [Ch 28, §28.3: Risk Attribution Analysis](ch28_portfolio_risk_and_scenario_engine.md#section-28-3-risk-attribution-analysis) |

#### The Core Question

Marginal VaR (42.4) gave the gradient: "if I add a small bit of position $i$, how much does VaR change?" That is per-unit. The natural next question is:

> "How much of today's headline VaR number 'belongs' to position $i$ — in such a way that contributions across all positions sum to the total?"
The answer is **Component VaR**, defined via **Euler's theorem** for positively-homogeneous functions. Each position is allocated a piece of total risk that:

1. **Sums to the total** (no leftover, no double-counting).
2. **Reflects the position's covariance** with the rest of the book (diversification embedded automatically).
3. **Equals position size × marginal VaR** (clean economic interpretation).

It is the canonical way to attribute a portfolio risk number to its constituent positions.

---

#### Setup — Positive Homogeneity of Degree 1

A risk measure $V(w)$ is **positively homogeneous of degree 1** if scaling all positions by $\lambda \gt 0$ scales the risk measure by $\lambda$:

$$V(\lambda w) = \lambda   V(w) \quad \text{for all } \lambda \gt 0.$$

Both VaR and ES (and parametric variance-based risk) satisfy this — doubling every position doubles the headline risk. This is one of the four Artzner–Delbaen–Eber–Heath coherence axioms.

---

#### Euler's Theorem — Why Position-Weighted Marginals Sum to the Whole

For any positively homogeneous function $V$ of degree 1, **Euler's theorem** states:

$$V(w) = \sum_i w_i   \frac{\partial V}{\partial w_i}.$$

**Why it holds.** Differentiate $V(\lambda w) = \lambda V(w)$ in $\lambda$ and evaluate at $\lambda = 1$:

$$\frac{d}{d\lambda} V(\lambda w) \Big|_{\lambda = 1} \ =\  \sum_i w_i   \frac{\partial V}{\partial w_i} \ =\  V(w).$$

That's it — Euler's identity for homogeneous functions, applied to a risk measure.

**Definition.** The **Component VaR** of position $i$ is

$$\mathrm{cVaR}_i := w_i   \mathrm{mVaR}_i = w_i   \frac{\partial \mathrm{VaR}}{\partial w_i}.$$

Euler's theorem guarantees $\sum_i \mathrm{cVaR}_i = \mathrm{VaR}$ — exact additivity, no diversification leak, no rebalancing needed.

---

#### Stand-Alone vs Marginal vs Component — The Three Numbers

Three different "VaRs of position $i$" you might encounter, and they are very different beasts:

| Quantity | Definition | Captures |
| --- | --- | --- |
| **Stand-alone VaR** | VaR of position $i$ as if $i$ were the entire book | Position's intrinsic risk, ignoring diversification |
| **Marginal VaR** | $\partial \mathrm{VaR} / \partial w_i$ at current $w$ | Per-unit sensitivity at current portfolio |
| **Component VaR** | $w_i \cdot \mathrm{mVaR}_i$ | Position $i$'s share of total VaR (sums to total) |

For a typical diversified book with reasonable correlations:

$$\sum_i \mathrm{VaR}^{\text{SA}}_i \ \gg\  \mathrm{VaR}(w) \ =\  \sum_i \mathrm{cVaR}_i, \quad \text{where SA = stand-alone}.$$

The first sum *over-counts* because it ignores diversification. **Component VaR is the correct allocation that reconciles to the headline number.**

For a *concentrated* or *wrong-way-correlated* book, the inequality can flip locally: a single position's component VaR can exceed its stand-alone VaR — i.e., the position is amplifying the rest of the book's risk.

---

#### Closed-Form for Parametric VaR

Continuing from the marginal VaR derivation:

$$\mathrm{cVaR}_i = w_i \cdot z \cdot \frac{(\Sigma w)_i}{\sigma_V} = z \cdot \frac{w_i (\Sigma w)_i}{\sigma_V}.$$

**Sum check:**

$$\sum_i \mathrm{cVaR}_i = \frac{z}{\sigma_V} \sum_i w_i (\Sigma w)_i = \frac{z}{\sigma_V} \cdot w^\top \Sigma w = \frac{z}{\sigma_V} \cdot \sigma_V^2 = z \cdot \sigma_V = \mathrm{VaR}. \ \checkmark$$

The numerator $w_i (\Sigma w)_i$ is the **dollar covariance of position $i$ with the rest of the dollar portfolio** — direct economic reading.

---

#### Worked Example — Continuing the 2-Stock Book

From 42.4: $w_A = w_B = 1$ (USD M), $\sigma_V \approx 0.304$, 99% VaR $\approx 0.708$. Marginal VaRs: $\mathrm{mVaR}_A = 0.421$, $\mathrm{mVaR}_B = 0.287$.

**Component VaRs:**

| Position | $w_i$ | $\mathrm{mVaR}_i$ | $\mathrm{cVaR}_i = w_i \cdot \mathrm{mVaR}_i$ | Share of total |
| --- | --- | --- | --- | --- |
| $A$ | 1.0 | 0.421 | 0.421 | 59.5% |
| $B$ | 1.0 | 0.287 | 0.287 | 40.5% |
| **Total** | | | **0.708 = VaR** | **100%** |

Stock $A$ accounts for ~60% of the headline 99% VaR even though it is an equal-dollar position with $B$. Why: $A$ has higher vol ($\sigma_A = 0.20$ vs $\sigma_B = 0.15$), and the positive correlation amplifies its contribution to the joint book risk.

**Stand-alone comparison:**

- Stand-alone VaR of $A$ alone: $z \cdot \sigma_A \cdot w_A = 2.326 \times 0.20 \times 1 = 0.465$.
- Stand-alone VaR of $B$ alone: $z \cdot \sigma_B \cdot w_B = 2.326 \times 0.15 \times 1 = 0.349$.
- **Sum of stand-alones:** $0.814$ vs **portfolio VaR:** $0.708$.

The diversification benefit is $0.814 - 0.708 = 0.106$ — distributed across $A$ and $B$ implicitly via component VaR, with each position absorbing a piece.

---

#### Component ES (Same Story, Same Tools)

ES is also positively homogeneous of degree 1, so Euler decomposition works identically:

$$\mathrm{cES}_i := w_i   \frac{\partial \mathrm{ES}}{\partial w_i}, \qquad \sum_i \mathrm{cES}_i = \mathrm{ES}.$$

For non-parametric ES, the natural estimator is

$$\mathrm{cES}_i = \mathbb E[w_i   r_i \mid L \gt \mathrm{VaR}_\alpha],$$

i.e., the **average dollar contribution of position $i$ across the days that drove the worst $(1-\alpha)$ of losses**. This is the cleanest reading of "what was position $i$ doing on the bad days?" and is the standard FRTB-style ES decomposition.

---

#### Why This Matters in Practice

- **Limits and budgets.** Risk-budget systems allocate component VaR / ES to desks; the sums must equal the parent budget. Anything else creates accounting holes.
- **Capital allocation.** Internal capital is distributed across business lines via Component VaR / ES — Euler's theorem ensures the allocation is coherent.
- **Performance attribution.** Sharpe-like ratios computed at desk level use component risk in the denominator, ensuring the firm's risk-adjusted return is the position-weighted sum of desk-level ratios.
- **Concentration detection.** If one desk's component VaR is 80% of total despite holding 30% of capital, you've found a concentration risk **headline VaR alone would not show**.

---

#### Common Pitfalls

- **Confusing component with stand-alone.** Stand-alone over-states contribution by ignoring diversification; component is the right number for limit allocation. A single trade's stand-alone VaR can be USD 10M while its component contribution is USD 2M because it offsets other parts of the book.
- **Negative components.** Hedge positions can have *negative* component VaR/ES (they reduce total risk). The system must support this; if a desk only displays magnitudes, hedge contributions are mis-reported.
- **Applying Euler when homogeneity fails.** If the "risk measure" includes a fixed minimum capital floor, it is no longer homogeneous of degree 1, and Euler decomposition no longer sums to total. In such cases, use alternatives like Aumann–Shapley values or gradient allocation under regularisation.
- **Sample noise.** For non-parametric component VaR/ES, the conditional-expectation estimator has substantial variance. Use kernel smoothing, larger Monte Carlo samples, or weighted historical schemes.

---

#### One-Line Memory Hooks

> Component VaR_i = w_i · mVaR_i. Sum across all i = portfolio VaR (Euler's theorem).
>
> Stand-alone over-counts (no diversification). Component is the correct allocation that ties to the headline number.
>
> Euler works because VaR / ES are positively homogeneous of degree 1.
---

**Difficulty**: Senior

**Follow-up questions**:

- **Q**: What if the risk measure isn't homogeneous of degree 1?  
  **A**: Euler decomposition no longer sums to total. Common offenders: (a) capital floors / regulatory minimums, (b) concave penalty terms, (c) non-linear scoring rules. Alternatives include **Aumann–Shapley** (path-integrated marginals along $w(t) = t \cdot w$, $t \in [0,1]$) which still sums to the total but loses the simple "marginal × position" reading.

- **Q**: How does component VaR change as positions change?  
  **A**: Just like marginal VaR — it's a derivative evaluated at the current $w$. Recompute whenever the book moves materially. For active books, intraday updates are common.

- **Q**: Component VaR for a long–short pair?  
  **A**: Long position contributes positive component VaR. Short position contributes *positive* component VaR if it has its own uncorrelated tail risk, or *negative* component VaR if it acts as a hedge that reduces total tail risk. The **sign** of the component reveals the role of the position in the book.

- **Q**: ES decomposition for stress scenarios?  
  **A**: For Monte Carlo with stress paths, ES is the mean loss across the worst $(1-\alpha) \cdot M$ paths. Component ES of position $i$ is the mean dollar P&L of position $i$ across **exactly those same paths**. Sums to total ES by construction. This is the standard FRTB-style decomposition for ES capital allocation.

**Related**: [Marginal VaR](#interview-marginal-var), [Model risk limits](ch40_interview_calibration_production.md#interview-model-risk-limits), [VaR](#interview-var), [ES](#interview-cvar)

---

## 42.c Stress

### 42.7 Stress Testing {#interview-stress-testing}

| Field | Value |
| --- | --- |
| Family | Stress |
| Phase | P7 (Medium) |
| Difficulty | Mid |
| Deep dive | [Ch 28, §28.2.6: Stress Testing Framework](ch28_portfolio_risk_and_scenario_engine.md#section-28-2-6-stress-testing-framework) |

#### The Core Question

VaR and ES summarise "what does a typical bad day look like?" by sampling from a distribution anchored to the recent or modelled past. But the most damaging losses come from **the future not looking like the past** — a regime shift, a liquidity collapse, a previously decoupled correlation suddenly going to 1.

Stress testing fills the gap:

> "What would happen to my book if the world jumped — out of the recent regime — into a configuration we have specifically chosen as adverse?"
It is a **scenario question**, not a quantile question. Rather than estimating a tail probability, we pick scenarios we are worried about and ask: how big is the loss?

---

#### Stress vs VaR/ES — The Crucial Distinction

| Aspect | VaR / ES | Stress |
| --- | --- | --- |
| Question | "What is the threshold loss at confidence $\alpha$?" | "What is the loss under scenario $X$?" |
| Probability | Yes (associated with the quantile) | No (scenarios are *deterministic* shifts) |
| Coverage | Statistical body of distribution | Tail / regime-shift / structural breaks |
| Best at | Routine market days | Crisis-like or never-seen-before regimes |

The pair is complementary: VaR/ES + stress = "typical bad days + named worst-case scenarios."

---

#### Three Common Stress Families

**(1) Historical stresses.** Replay specific historical events on today's positions. Standard examples: 1987 crash (S&P −22%), Lehman week (Sep 2008), GFC peak vol period, Mar 2020 Covid shock, 2022 rate-hike + Russia regime.

- *Strength:* anchored in real, observed market behaviour.
- *Weakness:* the next crisis won't look exactly like the last one.

**(2) Hypothetical / synthetic stresses.** Constructed by analysts to probe specific failure modes: "spot −20%, vol +20 vol-points, skew steepens by +5 vol-points at 90% strike, USD funding spread +50 bps, equity-credit correlation → 0.9." Often built to mirror plausible but unobserved regime shifts.

- *Strength:* targets specific exposures.
- *Weakness:* requires judgment to design; can miss surprises.

**(3) Regulatory stresses.** Prescribed by supervisors. Standardised market-risk shocks (FRTB SA), CCAR / DFAST scenarios for US banks, EBA / Bank of England stress test scenarios for European banks.

- *Strength:* comparable across firms; mandatory.
- *Weakness:* one-size-fits-all; may not reflect a specific desk's vulnerability.

---

#### What to Actually Stress (For an Options Book)

For a derivatives book, "stress the spot −10%" misses most of the action. A real stress applies a **joint shock** to multiple risk factors that historically move together in stress:

- **Spot level** — the obvious one.
- **Implied vol level** — typically *up* in spot down-moves (negative spot–vol correlation).
- **Skew shape** — wings get expensive in stress (smile steepens).
- **Vol-of-vol** — second-order vol risk; matters for variance swaps and OTM-rich books.
- **Correlations** — equity correlations approach 1 in panic; FX correlations break; rate–equity correlations flip sign.
- **Liquidity / bid-ask** — wider in stress; transaction-cost reserves grow.
- **Funding spreads** — own and counterparty funding curves widen.
- **Model parameters** — calibration drifts outside historical range; stress the parameters too.

> *Useful template:* define a *named scenario* (e.g., "Severe market sell-off") with explicit shocks for each axis above, and reprice the book under that **joint** scenario.

---

#### Worked Example — Severe Sell-Off Stress on an Options Book

Hypothetical book: long 1000 ATM equity index calls, $\Delta \approx 500$, $\Gamma \approx 20$ per spot-point, $\mathcal V \approx 250$ per vol-point, ATM vol = 20%.

**Joint stress scenario:**

| Risk factor | Shock |
| --- | --- |
| Spot | −15% |
| ATM implied vol | +10 vol points (20% → 30%) |
| 90%-strike implied vol | +15 vol points (skew steepens) |
| USD funding spread | +50 bps |

**Approximate stress P&L** (local Greeks — fine for moderate moves; full revaluation needed for very large ones):

- **Delta P&L:** $500 \times (-0.15 \times \text{spot}) \to$ large negative (the dominant loss).
- **Gamma offset:** $\tfrac{1}{2} \times 20 \times (0.15 \times \text{spot})^2 \to$ positive (long gamma cushions).
- **Vega P&L:** $250 \times 10 = +2500$ — meaningful positive offset.
- **Skew vega:** small for an ATM call (skew shock primarily moves the wings, not the ATM strike).
- **Funding:** small for short-dated.

Net: long-call book is down materially on delta and gamma, partially offset by long vega. **The point of stress is to see this offsetting structure explicitly** and decide whether the residual loss is acceptable.

For very large moves (think 5σ+ days), local Greeks break down — the engine must full-revalue at the stressed market state.

---

#### Why This Matters in Practice

- **Board-level risk dialogue.** "How much could we lose under a severe but plausible scenario?" is more answerable with stress than with VaR.
- **Capital adequacy.** Regulatory stress tests (CCAR / DFAST / EBA) directly drive capital plans and dividend approvals.
- **Hedging design.** Stress reveals the *direction* of major exposures — useful for designing tail hedges.
- **Limit setting.** Some limits (e.g., "max stress loss under crisis scenario X") complement VaR limits to constrain tail risk.

---

#### Common Pitfalls

- **Stressing only spot.** For options books, vol / skew / correlation moves drive most of the action. Single-axis stresses paint a misleading picture.
- **Picking comfortable scenarios.** It is tempting to stress moves the book is well-positioned for (long gamma → benefits from big spot move). The job is to find the *uncomfortable* scenarios.
- **Static portfolio assumption.** In reality, stress events trigger margin calls, forced unwinds, liquidity withdrawal — model these explicitly when relevant.
- **Stale scenarios.** Stress libraries should be reviewed regularly; a 1987-only library misses the modern stress mix (correlation breakdown, liquidity, funding stress).
- **Ignoring the model itself.** Models calibrated in calm regimes can give nonsensical results under extreme stress. Stress the model parameters and validators, not just the inputs.

---

#### One-Line Memory Hooks

> VaR/ES = "typical bad days." Stress = "named worst-case scenarios."
>
> Stress is a scenario question, not a quantile question — no probability attached.
>
> For options books, stress spot–vol–skew–correlation–liquidity **jointly**. Single-axis stress is dangerously misleading.
---

**Difficulty**: Mid

**Follow-up questions**:

- **Q**: Difference between historical and hypothetical stress?  
  **A**: **Historical** replays specific past events (1987, Lehman, Mar 2020) on today's positions — anchored in observed behaviour. **Hypothetical** synthesises a scenario by applying chosen shocks — targets exposures the past hasn't tested. Both are needed: historical anchors credibility; hypothetical probes tail risks the historical window has never seen.

- **Q**: How would you stress an exotics book?  
  **A**: Beyond standard spot/vol/correlation, exotics have *idiosyncratic* exposures: barrier proximity (knock-in/out triggers), long-dated forward vol, term-structure shape, dividend curve, dividend volatility. The stress library should include scenarios that move these (e.g., "long-dated forward vol +30%", "dividend assumptions disappear for 3 years").

- **Q**: Stress vs VaR — which is more conservative?  
  **A**: Neither uniformly. Stress is conservative in the directions you stressed; VaR is conservative against the body of the historical/modelled distribution. A well-designed risk system uses both: VaR for daily limits, stress for tail / regime risk and capital planning.

- **Q**: How is stress testing related to FRTB?  
  **A**: FRTB requires **stressed ES** — calibrating the ES model on a stress period rather than just the recent window. Different from a stand-alone stress test, but motivated by the same observation: capital adequacy must reflect extreme regimes.

**Related**: [Reverse stress testing](#interview-reverse-stress), [Surface assumptions](ch37_interview_vol_surface_models.md#interview-sticky-dynamics), [VaR](#interview-var), [ES](#interview-cvar), [FRTB](#interview-frtb)

---

### 42.8 Reverse Stress Testing {#interview-reverse-stress}

| Field | Value |
| --- | --- |
| Family | Stress |
| Phase | P7 (Medium) |
| Difficulty | Senior |
| Deep dive | [Ch 28, §28.2.6: Stress Testing Framework](ch28_portfolio_risk_and_scenario_engine.md#section-28-2-6-stress-testing-framework) |

#### The Core Question

Standard stress testing asks: *"Given scenario X, what is the loss?"*

Reverse stress testing flips the direction:

> "Given a loss level (capital depletion, breach of covenant, regulatory threshold), what is the **smallest, most plausible** scenario that produces that loss?"
It is an **inverse problem**: instead of mapping scenarios → losses, you map a loss target back to the **breaking scenarios**. The output is not a number — it is a **named failure mode** you can monitor and (if you choose) hedge.

**Why it matters.** Forward stress only covers scenarios you thought to ask about. Reverse stress finds the ones you didn't — the ones already implicit in your book's structure.

---

#### Setup — The Inverse Problem

Let $L(s)$ be portfolio loss under scenario $s = (s_1, s_2, \ldots, s_k)$ (a vector of risk-factor shocks). Let $L^\star$ be a target loss level (e.g., depletion of half the firm's capital).

The forward problem (standard stress):

$$\text{given } s,\quad \text{compute } L(s).$$

The reverse problem:

$$\text{find } s^\star = \arg\min \  d(s) \quad \text{subject to} \quad L(s) \ge L^\star,$$

where $d(s)$ is some measure of "implausibility" or "distance from the current regime" (e.g., Mahalanobis distance under a calibrated factor model). The output $s^\star$ is the **most plausible scenario that produces a loss of at least $L^\star$**.

---

#### Two Pictures

**Forward stress (standard).** Pick a point in scenario-space → compute the loss.

**Reverse stress.** Pick a loss target → find the closest point in scenario-space that hits it.

```
Forward:                       Reverse:
   scenario s ─────► loss L      loss target L*  ─────► scenario s*
                                    "smallest plausible
                                     scenario hitting L*"
```

Geometrically: in scenario-space, draw the *iso-loss surface* $\{s : L(s) = L^\star\}$. Reverse stress is the **closest point on that surface to the current state**, under whatever distance metric encodes "plausibility."

---

#### Why Plausibility Matters (Avoiding Useless Answers)

Without a plausibility constraint, the inverse problem has trivial answers: "Spot −99% and vol +1000% would lose you $L^\star$" — true, but useless. What you want is the *least implausible* scenario, which is why the optimisation is over a distance metric reflecting historical / market joint behaviour.

Common plausibility metrics:

- **Mahalanobis distance** under a calibrated factor covariance matrix — penalises scenarios in low-density directions.
- **Likelihood under a fitted joint distribution** (e.g., copula, mixture model) — finds the maximum-likelihood scenario hitting the loss target.
- **Distance from a stress-period empirical distribution** — find the smallest historical-style shock that breaks the book.
- **Manhattan / box-constrained distance** — operationally simpler; bound each axis to "at most a 5σ move" and find the smallest joint shift.

The choice matters: different metrics give different "breaking scenarios."

---

#### Worked Example — Conceptual

A bank sets a "capital depletion" threshold of USD 5B (the loss level at which dividend distributions are suspended). Forward stress library doesn't show this loss under any of its existing scenarios — implicit confidence that the book is safe.

Reverse stress run:

1. Define scenario-space: spot, vol, skew, FX rates, credit spreads, equity-credit correlation.
2. Calibrate joint covariance from a 5-year window plus the GFC stress period.
3. Optimise: minimise Mahalanobis distance subject to portfolio loss $\ge$ USD 5B.

**Output:** the smallest plausible joint shock that breaches the threshold. Suppose it turns out to be:

- Spot −12%
- Vol +8 vol points
- Equity–credit correlation jumps from 0.3 to 0.85 (the *unusual* move)
- Credit spreads +120 bps

The diagnostic insight: **the threshold isn't broken by any single axis** — it's broken by a sudden equity-credit correlation jump combined with moderate spot/vol moves. That correlation move is the **structural vulnerability**. Now monitor it, and if you choose, hedge it.

---

#### Why This Matters in Practice

- **Finding hidden concentrations.** Reveals risks invisible to forward stress because no one thought to design a scenario around them.
- **Regulatory.** Many jurisdictions (UK PRA, EU EBA, others) require firms to perform reverse stress testing as part of capital planning — it is no longer optional.
- **Board / executive communication.** "Here is the smallest plausible scenario that wipes out half our capital" is a much sharper story than a list of forward-stress losses.
- **Hedge prioritisation.** Once you know the breaking scenario, you know which hedges actually matter (the ones that defend against $s^\star$, not the ones that defend against scenarios the book is already robust to).

---

#### Common Pitfalls

- **Searching only along one axis.** Single-axis reverse stress (e.g., "what spot move breaks me?") almost always finds an implausibly large shock. The real breaking scenarios are **joint** — spot + vol + correlation + liquidity, simultaneously.
- **Ignoring plausibility.** Without a distance metric, the "answer" is always a meaningless extreme. The metric is the most important modelling choice.
- **Static book assumption.** In reality, breaking scenarios trigger margin calls, forced selling, model breakdowns. Reverse stress should account for *dynamic* deterioration (a Mar 2020 liquidity collapse on top of the spot move).
- **Treating $s^\star$ as a forecast.** It is not. It is a *vulnerability map*: "this is what would have to happen for you to lose $L^\star$." Whether it will happen is a separate question.
- **Failing to monitor the breaking factors.** Once you have $s^\star$, the operational question is "are we drifting toward the breaking scenario?" Build dashboards that watch the breaking risk factors.

---

#### One-Line Memory Hooks

> Forward stress: scenario → loss. Reverse stress: loss target → smallest plausible scenario.
>
> Reverse stress is an inverse problem; the **plausibility metric** is the key modelling choice.
>
> Output is not a number — it is a **named failure mode** to monitor and hedge.
---

**Difficulty**: Senior

**Follow-up questions**:

- **Q**: How do you choose the plausibility metric?  
  **A**: It depends on what "plausible" means for the firm. **Mahalanobis** under a calibrated covariance is the standard quantitative choice — penalises moves in low-density directions of factor space. **Empirical-distance** to a stress period (GFC, Covid) is more conservative for tail behaviour. For governance/board uses, simpler metrics (each axis bounded by "not more than 5σ historically") may be required for explainability. In practice, run multiple metrics and report all results — robustness to the metric is itself a useful finding.

- **Q**: Reverse stress vs scenario discovery in Monte Carlo?  
  **A**: Standard Monte Carlo VaR generates many scenarios and reports a quantile. **Scenario discovery** can identify the worst paths from a Monte Carlo run and characterise them — this is a kind of *probabilistic* reverse stress. True reverse stress, by contrast, is deterministic: given an exact loss target, find the optimal scenario, with the plausibility metric replacing the implicit probability weight of Monte Carlo.

- **Q**: How often should you re-run reverse stress?  
  **A**: At minimum, annually with the capital plan. In practice, more often when the book changes materially (large new positions, M&A, new desk approvals) or when the market regime shifts (significant covariance changes). Embedding it in the firm's risk infrastructure as a continuous diagnostic is best practice.

- **Q**: What if the breaking scenario looks economically implausible despite hitting the metric?  
  **A**: That is a feature, not a bug. It means either (a) the plausibility metric is calibrated to a too-narrow window and the *real* breaking scenario is structurally different, or (b) the book has an unusual concentration that wouldn't appear in standard portfolios. Investigate both — recalibrate the metric and inspect the book.

**Related**: [Stress testing](#interview-stress-testing), [Model risk limits](ch40_interview_calibration_production.md#interview-model-risk-limits), [VaR](#interview-var), [Wrong-way risk](#interview-wrong-way)

---

## 42.d Jumps

### 42.9 VaR with Jumps and Tail Risk {#interview-var-jumps}

| Field | Value |
| --- | --- |
| Family | Jumps |
| Phase | P7 (Medium) |
| Difficulty | Senior |
| Deep dive | [Ch 19, §19.2.5: VaR and Capital (Operational Risk)](ch19_poisson_processes_jump_diffusion_risk.md#section-19-2-5-var-and-regulatory-capital-for-operational-risk) |

#### The Core Question

A pure-diffusion model (Black–Scholes, Heston without jumps) treats large losses as the rare lower-tail of a smooth process. But real markets have **discontinuities**: earnings surprises, central-bank announcements, single-name credit events, flash crashes. Standard Gaussian / lognormal VaR systematically **understates the loss at high quantiles** because it has no mass at the "discrete-event" tail.

> "How do I build a VaR that recognises the existence of jumps — and how badly does ignoring them hurt?"
The interview-grade answer has three pieces: (1) why diffusion-only VaR is wrong, (2) how to compute jump-aware VaR (compound Poisson / Merton-style models), (3) how to calibrate it to historical extremes.

---

#### Why Diffusion-Only VaR Underestimates the Tail

For lognormal returns, log-return is $\sim \mathcal N(\mu, \sigma^2)$. Kurtosis = 3 (the Gaussian baseline). Real equity index daily returns have kurtosis 7–15+ in calm regimes and much higher in stress.

**Where the extra kurtosis comes from:**

- **Jumps in spot.** Earnings, surprises, gap moves overnight.
- **Stochastic vol.** Vol clustering (GARCH-style) creates fat tails even without literal jumps.
- **Regime switches.** Calm/turbulent regime mixture is thicker-tailed than either component alone.

A 99% Gaussian VaR underweights events past 2.33σ; a 99% Student $t_4$ or jump-diffusion VaR can be **30–60% larger** for the same daily $\sigma$ — and the gap grows at higher confidence (99.5%, 99.9%).

**Picture (loss density, schematic).**

```
              Gaussian (thin tail)
              ----------
            __/         \___
   ________/                \___
                    │               99% Gaussian VaR
                    │    ▒▒▒▒
                    └──────────────► (1% tail, light)


              Jump-diffusion (fat left tail)
              ----------
            __/         \____
   ________/                 \___ ▒▒▒▒▒▒▒▒
                                            ← discrete jump mass
                    │           │
                    │           99% jump VaR (further right)
                    └──────────► loss
```

The jump model puts visible *mass* in the tail; the Gaussian puts *exponential decay*. Same body, very different tail.

---

#### Jump-Diffusion VaR — Merton's Model in One Shot

The standard practitioner model (Merton 1976, 42.11) for equity returns:

$$\mathrm{d}S_t / S_{t-} = (r - \lambda m)  \mathrm{d}t + \sigma \mathrm{d}W_t + (e^Y - 1) \mathrm{d}N_t,$$

where $S_{t-}$ is the left limit of $S$ at time $t$ (the value just before any jump), $N_t$ is Poisson with intensity $\lambda$ (jumps per year), $Y \sim \mathcal N(\mu_J, \sigma_J^2)$ is the log-jump size, $m = \mathbb E[e^Y - 1]$ is the martingale correction.

For VaR purposes, the key parameters are:

| Parameter | Reading | Calibration source |
| --- | --- | --- |
| $\lambda$ | Jumps per year (intensity) | Historical extreme-move frequency |
| $\mu_J$ | Mean log-jump (typically negative for equities) | Average size of historical extreme moves |
| $\sigma_J$ | Jump-size dispersion | Variability of historical extremes |
| $\sigma$ | Diffusive vol | Realised vol minus jump contribution |

**Procedure for jump-aware VaR:**

1. **Calibrate** $(\lambda, \mu_J, \sigma_J, \sigma)$ from history (MLE on returns, EM-algorithm for jump separation, or bi-power variation for non-parametric jump detection).
2. **Simulate** $M$ paths under the jump-diffusion dynamics over the VaR horizon.
3. **Reprice** the portfolio under each path's terminal market state.
4. **Sort** the resulting losses; take the $\alpha$-quantile.

This is an instance of Monte Carlo VaR (42.3) with a jump-aware risk-factor model.

---

#### Worked Example — Jump vs No-Jump Numbers

Hold a long-equity book, daily $\sigma = 0.012$ (≈ 19% annualised), zero drift over a 1-day horizon.

**Pure-diffusion 99% VaR:** $\sigma \cdot \Phi^{-1}(0.99) = 0.012 \times 2.326 \approx 0.0279 \to$ 2.79% of book.

**Add jumps:** $\lambda = 2$ per year, $\mu_J = -0.05$ (mean log-jump −5%), $\sigma_J = 0.03$. Probability of *at least one jump in 1 day* is $1 - e^{-\lambda/252} \approx 0.0079$ (≈ 0.79%). Conditional on a jump, the typical loss is around $|\mu_J| + \sigma_J \cdot \Phi^{-1}(0.99) \approx 0.05 + 0.03 \cdot 2.33 \approx 0.12$ (≈ 12%).

**Jump-aware 99% VaR** (rough): the 1% tail is now dominated by jump-day losses. Mass in the tail comes from "jump occurred" events at ~0.8% probability with losses ~12%. The 99% quantile sits closer to the jump loss, ≈ 4–5% of book — **substantially higher than the 2.79% diffusion-only VaR**.

The exact number depends on Monte Carlo, but the *order of magnitude* of the impact is clear: **adding plausible jump risk roughly doubles the 99% VaR for this book**.

---

#### Compound Poisson — Operational Risk Variant

For *frequency × severity* problems (operational losses, claim counts in insurance, credit losses), the natural model is the **compound Poisson process**:

$$X(T) = \sum_{i=1}^{N(T)} Y_i,$$

where $N(T)$ is Poisson($\lambda T$) (count of events in $[0, T]$) and the $Y_i$ are i.i.d. severity draws from some distribution (lognormal, Pareto, generalised Pareto, etc.).

**Mean and variance:**

$$\mathbb E[X(T)] = \lambda T   \mathbb E[Y], \qquad \mathrm{Var}(X(T)) = \lambda T   \mathbb E[Y^2].$$

**VaR for compound Poisson** is computed by Monte Carlo: simulate $N(T)$, sample severities, sum, repeat $M$ times, sort. **Tail behaviour** is dominated by the severity distribution: heavy-tailed severity (Pareto, lognormal with high $\sigma$) gives **Pareto-like tail** for $X(T)$ — VaR scales with quantile much more steeply than Gaussian. This is why operational-risk VaR often uses 99.9% confidence and is dominated by severity-distribution tail behaviour, not jump frequency.

---

#### Calibration Pitfalls

- **Distinguishing diffusion vol from jump variance.** Realised vol attributes *all* second moments to diffusion. Bi-power variation (Barndorff-Nielsen & Shephard) separates continuous from jump components — essential for honest calibration.
- **Stationary jump intensity.** Real markets have time-varying $\lambda$ (intensity rises in stress). For VaR over short horizons, a constant $\lambda$ assumption is usually fine; over longer horizons (10-day FRTB), consider stochastic intensity.
- **Heavy-tailed severity.** Lognormal severity is convenient but may not have sufficient tail mass. For operational risk, the generalised Pareto distribution (POT method) is the standard for the tail; see McNeil–Frey–Embrechts.
- **Correlations between intensity and severity.** Bad days often see *both* more jumps AND larger jumps. Standard models assume independence; reality has positive dependence.

---

#### Why This Matters in Practice

- **Equity index VaR.** Index returns have measurable jump risk; ignoring jumps under-states 99% VaR meaningfully and 99.9% VaR severely.
- **Credit / sovereign.** Default events are literally jumps. Any credit VaR engine must use a jump model (compound Poisson, intensity-based credit, structural models with default barriers).
- **Operational risk VaR.** Frequency × severity is the canonical compound Poisson application; Basel-style operational risk capital uses 99.9% VaR over 1 year.
- **Model risk and capital.** Regulatory capital under FRTB-IMA requires "non-modellable risk factor" treatment for jumpy / illiquid factors — directly motivated by the under-estimation problem.

---

#### Common Pitfalls

- **Treating jump-diffusion as a small correction.** For tail VaR (99%+), jumps are first-order, not a refinement.
- **Calibrating to a calm window.** A history without major jumps will calibrate $\lambda \approx 0$ and the model collapses to Black–Scholes. Always include stress periods in the calibration window or use long histories.
- **Confusing jump risk with vol-of-vol.** Stochastic vol creates fat tails *gradually*; jumps create them *discretely*. Both can be present and require different model components.
- **Reading central limit theorem too aggressively.** "VaR scales as $\sqrt{T}$" is true for thin-tail diffusion. For jumps, VaR scales with $T$ roughly linearly when jump losses dominate — so 10-day VaR is *much* more than $\sqrt{10}$ times the daily VaR.

---

#### One-Line Memory Hooks

> Diffusion-only VaR underestimates fat-tail losses; jumps put visible mass in the 99% / 99.9% tail.
>
> Jump-diffusion VaR = MC under Merton-style dynamics: $\lambda$ jumps per year, $\mathcal N(\mu_J, \sigma_J^2)$ log-sizes.
>
> Compound Poisson $X(T) = \sum_{i=1}^{N(T)} Y_i$ is the operational / credit version — tail behaviour set by severity distribution.
>
> Calibrate over windows that contain stress events; include bi-power variation to separate diffusion from jumps.
---

**Difficulty**: Senior (risk management with jumps, ~70% of risk manager interviews)

**Follow-up questions**:

- **Q**: How do you calibrate jump intensity $\lambda$ from history?  
  **A**: A common approach: define a "jump" threshold (e.g., move beyond 4σ of recent vol, or beyond a specific percentile of the empirical distribution); count threshold-exceedance events per unit time; that count divided by elapsed time is a rough $\lambda$ estimate. More careful: bi-power variation (Barndorff-Nielsen–Shephard) for non-parametric continuous-vs-jump decomposition, or EM-algorithm fit of a mixture model. Always validate that $\lambda$ is stable across sub-windows; it usually isn't.

- **Q**: What is the difference between jump-diffusion VaR and Student $t$ VaR?  
  **A**: **Student $t$** is a single-distribution fat-tail model — fat tails arise from the distribution shape itself. **Jump-diffusion** is a mixture model — diffusion (Gaussian) most of the time, plus discrete jumps with their own size distribution. Student $t$ is simpler and may suffice for symmetric fat tails; jump-diffusion captures asymmetric jumps (negative jumps in equity) and discrete event behaviour better.

- **Q**: How does FRTB handle jump risk?  
  **A**: FRTB's IMA uses ES rather than VaR (more tail-aware). For risk factors with insufficient observable price points or large jump components, the **Non-Modellable Risk Factor (NMRF)** treatment applies a stressed-scenario capital add-on rather than the model-based ES — explicitly capitalising the model-uncertainty and jump-uncertainty contributions separately.

- **Q**: VaR for a credit-default swap — what model?  
  **A**: Default is a literal jump-to-zero event. CVA / credit VaR engines use **stochastic-intensity credit models** (Cox process: default arrives at a random time governed by intensity $\lambda_t$) or **structural models** (default when an asset value crosses a barrier). Both produce tail behaviour qualitatively different from any pure-diffusion equity model. A "Gaussian VaR" on a CDS book is essentially meaningless — use the credit-specific machinery.

**Related**: [Compensated Poisson](#interview-compensated-poisson), [Merton jump-diffusion](#interview-merton-jd), [VaR](#interview-var), [ES](#interview-cvar), [FRTB](#interview-frtb)

---

### 42.10 Compensated Poisson Process {#interview-compensated-poisson}

| Field | Value |
| --- | --- |
| Family | Jumps |
| Phase | P9 (Medium-Low) |
| Difficulty | Mid |
| Deep dive | [Ch 6, Example 3: Compensated Poisson](ch06_martingales_fair_games.md#example-3-compensated-poisson-process) |

#### The Core Question

A **Poisson process** $N_t$ counts events: $N_0 = 0$, jumps of size $+1$ at random times spaced exponentially with rate $\lambda$. Its expectation grows linearly: $\mathbb E[N_t] = \lambda t$. That is a **deterministic trend** — not a martingale.

Many calculations in jump models — risk-neutral pricing, hedging, Itô / change-of-measure arguments — *require* a martingale source of jump randomness. The **compensated Poisson process** is the standard fix:

> "Subtract the predictable drift $\lambda t$ from $N_t$ to leave a pure noise process — the part that is a martingale."
The result, $M_t := N_t - \lambda t$, is the building block for all jump-aware stochastic calculus, the same way Brownian motion $W_t$ is the building block for diffusive calculus.

---

#### Definition and Why It Is a Martingale

For a Poisson process $N_t$ with intensity $\lambda$, define

$$M_t := N_t - \lambda t.$$

**Claim:** $M_t$ is a martingale with respect to its natural filtration $\mathcal F _ t = \sigma(N _ s : s \le t)$.

**Verification.** For $s \lt t$:

$$\mathbb E[M_t \mid \mathcal F_s] = \mathbb E[N_t - \lambda t \mid \mathcal F_s] = N_s + \mathbb E[N_t - N_s \mid \mathcal F_s] - \lambda t.$$

By the independent-increments property of the Poisson process, $N_t - N_s$ is independent of $\mathcal F_s$ and is Poisson-distributed with rate $\lambda (t-s)$, so $\mathbb E[N_t - N_s \mid \mathcal F_s] = \lambda(t-s)$:

$$\mathbb E[M_t \mid \mathcal F_s] = N_s + \lambda(t-s) - \lambda t = N_s - \lambda s = M_s. \ \checkmark$$

The expected drift $\lambda(t-s)$ exactly cancels with the corresponding piece of $\lambda t$.

**Intuition.** $N_t$ has two components: predictable (the deterministic trend $\lambda t$) and unpredictable (the randomness around that trend). Compensating subtracts the predictable piece, leaving only the noise. Martingales are pure-noise objects: their conditional expectation tomorrow equals today's value, no drift.

---

#### The Picture

```
   N_t (raw Poisson)              M_t = N_t - λt (compensated)

      ▲ jumps                          ▲ jumps
   3 ─┤   ┌──                       1 ─┤      ┌──
      │   │                            │      │   ─\__
   2 ─┤ ┌─┘                          0 ─┤───┐──┘       \___
      │ │                              │   │              ─\__
   1 ─┤ │                          -1 ─┤   │
      │ │           drift λt            │
      │ │ ─────────                     │
   0 ─┴─┘────────────────► t        ────┴────────────────► t

   "always counting up"           "wiggles around 0  martingale"
```

Each jump still raises $M_t$ by $+1$ instantaneously, but the constant downward slope $-\lambda$ between jumps brings $M_t$ back toward zero. **The net effect: zero expected change.**

---

#### Quadratic Variation — Where Jumps Show Up

For a continuous martingale (Brownian motion), the quadratic variation is $[W]_t = t$. For a jump martingale, the formula is different and revealing.

**Fact:** $[M]_t = N_t$ (the Poisson count itself), **not** $\lambda t$.

**Why.** Each jump contributes $(\Delta M)^2 = 1^2 = 1$ to the quadratic variation (instantaneous size of the jump squared). Between jumps, $M$ is continuous and its quadratic variation contribution is zero (drift terms have no QV). So $[M]_t$ = sum of squared jumps = number of jumps = $N_t$.

This is the **single biggest difference between Poisson-driven and Brownian-driven calculus**: jumps drive both the value process **and** its quadratic variation simultaneously.

**Predictable QV (the "compensator").** $\langle M, M \rangle_t = \lambda t$ — this is the *expected* quadratic variation. It is what you'd predict in advance, before knowing how many jumps occur.

| Object | Brownian $W$ | Compensated Poisson $M$ |
| --- | --- | --- |
| Path | continuous | piecewise linear (slope $-\lambda$) + jumps |
| Quadratic variation $[X]_t$ | $t$ | $N_t$ |
| Predictable QV $\langle X, X \rangle_t$ | $t$ | $\lambda t$ |
| Itô lemma form | $\mathrm{d}f = f' \mathrm{d}W + \tfrac{1}{2} f'' \mathrm{d}t$ | $\mathrm{d}f = -\lambda f' \mathrm{d}t + \Delta f \mathrm{d}N$ |

where $\Delta f := f(M_{t-} + 1) - f(M_{t-})$ is the post-jump-minus-pre-jump value of $f$. For $f(M_t)$, the continuous drift $-\lambda f'$ comes from $M_t$ decreasing at rate $\lambda$ between jumps; each Poisson tick then increments $M$ by $+1$, hence $f$ by $\Delta f$.

---

#### Why It Matters for Pricing

Risk-neutral pricing requires discounted asset processes to be martingales under the pricing measure $\mathbb Q$. Pure jump exposures cannot satisfy this without compensation:

**A naive jump asset.**

$$\mathrm{d}S_t = S_{t-}   (e^Y - 1) \mathrm{d}N_t$$

has $\mathbb E[\mathrm{d}S_t / S_{t-}] = \lambda   \mathbb E[e^Y - 1]   \mathrm{d}t \ne 0$ — the Poisson "ticking" creates expected drift even with mean-zero jump sizes.

**Compensated form** for risk-neutral dynamics:

$$\mathrm{d}S_t / S_{t-} = (r - \lambda m) \mathrm{d}t + \sigma \mathrm{d}W_t + (e^Y - 1) \mathrm{d}N_t,$$

where $m = \mathbb E[e^Y - 1]$. The $-\lambda m   \mathrm{d}t$ term **compensates** the jump drift so that the discounted process is a martingale. Equivalently, group the deterministic correction with the jump term to expose the compensated-jump martingale:

$$\mathrm{d}S_t / S_{t-} = r \mathrm{d}t + \sigma \mathrm{d}W_t + \big[(e^Y - 1) \mathrm{d}N_t - \lambda m \mathrm{d}t\big].$$

The bracket is the **compensated jump increment** — a martingale increment under $\mathbb Q$, since each Poisson tick contributes $(e^Y - 1)$ but its expected contribution per unit time, $\lambda m$, is subtracted continuously. The SDE now has only the risk-free drift $r \mathrm{d}t$ plus two martingale terms.

**Bottom line.** Whenever you write down jump-diffusion pricing dynamics, the **martingale correction $\lambda m$** is exactly the price of compensation. Without it, you have arbitrage.

---

#### Why This Matters in Practice

- **Risk-neutral pricing of jump models.** Merton (42.11), Bates, variance-gamma, CGMY — all use compensated Poisson (or compensated Lévy random measure) machinery. The drift correction is the key.
- **Itô lemma for jumps.** The right-hand side of Itô's lemma for a jump process uses $\mathrm{d}N_t$ for value evolution and $\mathrm{d}M_t$ for the martingale part — the distinction matters in proofs.
- **Hedging error decomposition.** When you delta-hedge a jump-diffusion option, the hedging error has a martingale piece (from $\mathrm{d}M_t$) and a predictable piece (from the compensator). Compensated Poisson is what lets you separate them cleanly.
- **Credit / counterparty modelling.** Default events are jumps; intensity models treat the default time as Poisson with stochastic intensity. Compensation is built into all reduced-form credit frameworks.

---

#### Common Pitfalls

- **Forgetting compensation in pricing.** Without $\lambda m$ correction, the discounted asset has drift $\ne r$ — direct arbitrage.
- **Confusing $[M]_t$ with $\langle M, M \rangle_t$.** Sample-path QV is $N_t$; predictable QV is $\lambda t$. Both are "quadratic variation" but mean different things; the second is what appears in Itô isometry.
- **Reading $M_t$ as "noise around a trend."** It is a martingale, but the path is **discontinuous**: stretches of slow linear drift downward at rate $\lambda$, punctuated by sudden $+1$ jumps at Poisson event times. Don't picture a smooth wiggle around zero.
- **Thinking $\mathrm{d}M_t$ is mean-zero in a measure-theoretic sense only.** It is also mean-zero **conditionally** at every time $t$ — a stronger property that's the working definition of a martingale increment.

---

#### One-Line Memory Hooks

> Compensated Poisson: $M_t = N_t - \lambda t$. Subtract the predictable drift, get a martingale.
>
> Quadratic variation: $[M]_t = N_t$ (counts jumps); predictable QV: $\langle M, M \rangle_t = \lambda t$.
>
> Risk-neutral pricing of jump models requires the martingale correction $\lambda m$ in the drift, where $m = \mathbb E[e^Y - 1]$.
---

**Difficulty**: Mid (jump processes, ~65% of researcher interviews)

**Follow-up questions**:

- **Q**: Why does $[M]_t = N_t$ rather than $\lambda t$?  
  **A**: Quadratic variation is computed *path-wise* as a limit of sums of squared increments. Between jumps, $M$ moves smoothly (drift $-\lambda$), contributing zero to QV in the limit. At each jump, $M$ moves by $+1$, contributing $1^2 = 1$ to QV. Total QV = sum of squared jump sizes = number of jumps = $N_t$. The expected QV is $\mathbb E[N_t] = \lambda t$, which is the **predictable quadratic variation** $\langle M, M \rangle_t$.

- **Q**: Is $M_t^2 - N_t$ a martingale?  
  **A**: Yes. This is the analogue of $W_t^2 - t$ being a martingale for Brownian motion. In fact for compensated Poisson **both** $M_t^2 - [M]_t = M_t^2 - N_t$ and $M_t^2 - \langle M, M \rangle_t = M_t^2 - \lambda t$ are martingales — the first subtracts the path-wise QV, the second subtracts the predictable compensator. They differ as processes (since $N_t \ne \lambda t$ along almost every path) but both have zero conditional drift. For a continuous martingale (like $W$), $[M] = \langle M, M \rangle$ and the two coincide; the distinction is genuinely a jump-martingale phenomenon.

- **Q**: Compound Poisson with random jump sizes — what is the compensator?  
  **A**: For $X_t = \sum_{i=1}^{N_t} Y_i$ with i.i.d. $Y_i$, the compensated process is $X_t - \lambda   \mathbb E[Y]   t$. The deterministic drift removed is the *expected jump rate × expected jump size*. More generally, for jumps of arbitrary size, you compensate by integrating the size against the **Lévy measure** $\nu(\mathrm dy)$.

- **Q**: How does the compensated Poisson appear in counterparty risk?  
  **A**: Default time $\tau$ has intensity $\lambda_t$ (Cox process). The indicator $1_{\{\tau \le t\}}$ jumps from 0 to 1 at default; compensating, $1_{\{\tau \le t\}} - \int_0^{t \wedge \tau} \lambda_s \mathrm ds$ is a martingale. This compensated-default martingale is the key building block in reduced-form CVA / credit pricing.

**Related**: [Merton Jump-Diffusion](#interview-merton-jd), [VaR with Jumps](#interview-var-jumps), [Itô lemma](ch34_interview_foundations_stoch_calc.md#interview-ito-lemma)

---

### 42.11 Merton Jump-Diffusion Model {#interview-merton-jd}

| Field | Value |
| --- | --- |
| Family | Jumps |
| Phase | P9 (Medium-Low) |
| Difficulty | Mid |
| Deep dive | [Ch 19, §19.1.4: Compound Poisson Process](ch19_poisson_processes_jump_diffusion_risk.md#section-19-1-4-compound-poisson-process), [Ch 20: Jump-Diffusion Overview](ch20_jump_diffusion_equity_derivatives.md#key-concepts-defined) |

#### The Core Question

Black–Scholes prices vanilla options under a smooth lognormal world: returns are continuous, fat tails are absent, the implied vol surface is flat. Real markets disagree on all three counts. The question Merton (1976) tackled:

> "What if asset prices have **two** sources of risk: ordinary diffusion (Brownian) for everyday noise, plus **discrete jumps** for events?"
The answer is the simplest, oldest, still-most-taught jump model — and the canonical way to bring jump risk into option pricing while keeping a closed-form solution. Three things Merton's model does at once:

1. Generates **fat-tailed** return distributions (excess kurtosis from the jump component).
2. Generates an **implied vol smile / skew**, particularly steep at short maturities.
3. Admits a **closed-form European option price** as an infinite series of Black–Scholes prices.

The price of these wins is a **non-completeness**: jumps cannot be hedged with the underlying alone, so Merton's model lives in an *incomplete-market* setting and requires a choice of risk-neutral measure (typically by assuming jump risk is diversifiable).

---

#### The Dynamics

Under the risk-neutral measure $\mathbb Q$ (with the standard "diversifiable jump risk" assumption):

$$\frac{\mathrm{d}S_t}{S_{t-}} = (r - \lambda m)   \mathrm{d}t + \sigma   \mathrm{d}W_t + (e^Y - 1)   \mathrm{d}N_t,$$

with parameters:

| Parameter | Reading |
| --- | --- |
| $r$ | Risk-free rate (or $r - q$ with continuous dividends $q$) |
| $\sigma$ | Diffusive volatility (the Black–Scholes-like part) |
| $W_t$ | Standard Brownian motion |
| $N_t$ | Poisson process, intensity $\lambda$ (jumps per year) |
| $Y \sim \mathcal N(\mu_J, \sigma_J^2)$ | Log-jump size (i.i.d., independent of $W$ and $N$) |
| $m = \mathbb E[e^Y - 1] = e^{\mu_J + \sigma_J^2/2} - 1$ | Mean relative jump |
| $\lambda m$ | Martingale correction in the drift |

**Reading.** Most of the time (between jumps), $S_t$ follows GBM. At Poisson event times, $S$ jumps multiplicatively by a factor $e^Y$ (lognormal jump). For equities, $\mu_J$ is typically *negative* — jumps tend to be downward.

---

#### Why the Martingale Correction λm?

For risk-neutral pricing, we need $e^{-rt} S_t$ to be a $\mathbb Q$-martingale. Without compensation:

$$\mathbb E^{\mathbb Q} \left[\frac{\mathrm{d}S_t}{S_{t-}}\right] = \mu   \mathrm{d}t + \lambda   \mathbb E[e^Y - 1]   \mathrm{d}t = (\mu + \lambda m)   \mathrm{d}t,$$

so the *expected* return per unit time is $\mu + \lambda m$, not $\mu$. To force the discounted process to be a martingale, set the drift coefficient to $r - \lambda m$ — the explicit correction in the SDE above.

**Intuition.** A Poisson "tick" with mean log-jump $\mu_J \lt 0$ but **mean relative jump** $m = e^{\mu_J + \sigma_J^2/2} - 1$ may still be positive (Jensen-type inequality from the exponential). The compensator strips out this expected jump contribution from the drift, leaving the risk-free rate.

This is exactly the compensation machinery of 42.10 applied to the drift coefficient.

---

#### Closed-Form European Option Price (the Merton Series)

The genius of Merton's model is that, **conditional on $N_T = n$ jumps**, the terminal log-price is still Gaussian:

$$\log S_T \mid \{N_T = n\} \sim \mathcal N \left(\log S_0 + (r - \lambda m - \tfrac{1}{2}\sigma^2) T + n \mu_J,\  \sigma^2 T + n \sigma_J^2\right).$$

So the option price under $n$ jumps is a Black–Scholes price with **shifted volatility** and **shifted spot/rate**. Averaging over $N_T \sim \text{Poisson}(\lambda T)$:

$$C_{\text{Merton}}(S_0, K, T) = \sum_{n=0}^{\infty} \frac{e^{-\lambda T}(\lambda T)^n}{n!}   C_{\text{BS}}(S_0, K, T, r_n, \sigma_n),$$

where the per-$n$ BS inputs are:

$$\sigma_n^2 = \sigma^2 + \frac{n \sigma_J^2}{T}, \qquad r_n = r - \lambda m + \frac{n (\mu_J + \sigma_J^2 / 2)}{T}.$$

**Interpretation.** Merton = Poisson-weighted average of Black–Scholes prices, one per possible number of jumps in $[0, T]$. In practice the sum converges fast: terms with $n \gt 10$ contribute negligibly for $\lambda T \lesssim 5$.

**Computational note.** This series is one of the fastest practitioner pricers — it gives full Greeks via term-by-term differentiation and avoids any FFT or PDE machinery.

---

#### Implied Vol Smile and Skew — Why Merton Curves the Surface

Black–Scholes implied vol is *flat* across strikes; Merton creates a **non-flat surface** by enriching the return distribution.

**Mechanism.** OTM puts pay off in large-loss scenarios — exactly when jumps matter most. Merton's distribution puts more probability mass on negative jumps than lognormal does, so OTM puts are *more expensive* under Merton than under Black–Scholes (with the same diffusive vol). To match Merton prices using Black–Scholes, you must use a *higher* implied vol for OTM puts → **negative skew**.

OTM calls are less affected (positive jumps are smaller / rarer for equities), so their implied vol is closer to ATM.

**Term structure.** Jump effects are **proportional to expected number of jumps** ≈ $\lambda T$. Short maturities have very few expected jumps but each jump is a large fraction of total move → strong smile. Long maturities have many expected jumps but the jump component is dwarfed by accumulated diffusion → smile flattens. Merton naturally produces the observed pattern: **steep smile at short tenor, flatter smile at long tenor**.

This is one reason Merton is the go-to "first stop" for explaining short-dated equity smile — and one reason it must be combined with stochastic vol (Bates model) to fit the full surface.

---

#### Worked Example — Merton vs Black–Scholes Numbers

Calibrated parameters: $\sigma = 0.18$, $\lambda = 2$ per year, $\mu_J = -0.10$, $\sigma_J = 0.15$, spot $S_0 = 100$, $T = 0.25$, $r = 0$.

**Mean jump size:** $m = e^{\mu_J + \sigma_J^2/2} - 1 = e^{-0.10 + 0.01125} - 1 = e^{-0.08875} - 1 \approx -0.085$.

**Effective ATM implied vol** for short tenor: at short $T$ the ATM Black–Scholes IV is approximately the square root of the annualised log-return variance, which under Merton is $\sigma^2 + \lambda(\mu_J^2 + \sigma_J^2)$ (the diffusive variance plus the jump-driven second moment $\lambda \mathbb E[Y^2]$). So

$$\sigma_{\text{ATM}}^2 \approx \sigma^2 + \lambda (\mu_J^2 + \sigma_J^2) = 0.0324 + 2 \times (0.01 + 0.0225) = 0.0324 + 0.065 = 0.0974,$$

$$\sigma_{\text{ATM}} \approx 0.31 \text{ (annualised)}.$$

So the ATM implied vol is ~31% even though the diffusive vol is only 18%. The remaining ~13 vol points come from the jump component.

**Smile.** A 90% strike call (OTM put) under this Merton model carries an implied vol of roughly 35–40% (depending on how the Merton series prices it), significantly above the ATM 31%. The exact number requires running the series, but the qualitative picture holds: **wings price up sharply, ATM less so**.

---

#### Why This Matters in Practice

- **Short-dated equity vol surfaces.** Merton (or Bates = Heston + Merton jumps) is the standard parametric model for equity index short-dated options, where smile is sharpest.
- **Crash hedging.** A book of OTM puts has a very different P&L profile under Merton than under Black–Scholes. Pricing under Merton (or any jump model) captures the crash-protection value.
- **Credit-equity link.** Default events are jumps to zero; jump-diffusion is the natural framework for capital-structure arbitrage (Merton structural model of default uses essentially this machinery).
- **Calibration insight.** Once you've calibrated $\lambda$ and $\sigma_J$, you have an explicit "this much of the surface is jump-driven, this much is diffusion-driven" decomposition — useful for risk management and stress testing.

---

#### Common Pitfalls

- **Forgetting the martingale correction.** Without $-\lambda m$ in the drift, you have arbitrage: the discounted process is not a martingale.
- **Treating $\sigma$ as observed vol.** $\sigma$ is the *diffusive* vol — typically smaller than market-implied total ATM vol. Calibration must respect this.
- **Single-maturity calibration.** Calibrating $\lambda, \mu_J, \sigma_J$ to a single tenor produces a degenerate fit. Use multiple tenors and check that jump parameters remain stable across them.
- **Hedging with delta only.** Merton's market is *incomplete*: you cannot replicate an option with the underlying alone. Standard practice is to delta-hedge against the diffusion component and accept jump-risk P&L, or to add a jump-risk hedge with a second option ("delta + vega hedging").
- **Confusing $\mu_J$ (log-jump mean) with $m$ (relative jump mean).** Always verify whether the formula expects mean log-jump or mean relative jump — Jensen's gives $m \ne \mu_J$ for non-zero $\sigma_J$.

---

#### One-Line Memory Hooks

> Merton jump-diffusion = GBM + Poisson jumps. SDE: $\mathrm{d}S/S_{-} = (r-\lambda m)\mathrm{d}t + \sigma \mathrm{d}W + (e^Y - 1)\mathrm{d}N$.
>
> Closed-form European option price: $\sum_n \frac{e^{-\lambda T}(\lambda T)^n}{n!}   C_{\text{BS}}(\text{shifted }\sigma_n, r_n)$.
>
> Generates fat tails AND a smile. Steep at short tenor; flatter at long tenor.
>
> Market is incomplete — jumps cannot be hedged with underlying alone. Risk-neutral measure requires a choice (typically: jump risk diversifiable).
---

**Difficulty**: Senior (jump models, ~55% of researcher interviews)

**Follow-up questions**:

- **Q**: How does Merton create the equity vol smile?  
  **A**: Negative jumps add probability mass to large-loss scenarios. OTM puts pay off there, so they price up under Merton vs Black–Scholes. To match the price using BS, you need a higher implied vol on the put → negative skew. Smile steepest at short tenors (jumps dominate), flatter at long tenors (diffusion dominates).

- **Q**: Merton vs Heston?  
  **A**: **Merton**: discrete jumps (event risk), closed-form series, 3 extra parameters ($\lambda, \mu_J, \sigma_J$). **Heston**: continuous stochastic vol (Brownian-driven), smile from vol-of-vol, mean-reverting variance. **Bates** (Heston + Merton jumps) combines them — short-dated smile from jumps, long-dated and surface dynamics from stochastic vol. Bates is the practitioner default for full equity-index surfaces.

- **Q**: How do you calibrate Merton in practice?  
  **A**: Joint calibration to multiple maturities and strikes — typically a least-squares fit to market vols using the Merton series. Initial values from historical estimation: $\lambda$ from extreme-event count, $\sigma_J$ from extreme-event size dispersion, $\mu_J$ from average extreme size. Validate that the same parameters work across the surface; if not, the model is mis-specified for that book and you need Bates / Lévy / something richer.

- **Q**: Martingale correction $\lambda m$ — why needed?  
  **A**: Without it, the discounted process has positive drift even with $\mu_J = 0$ — Jensen's inequality applied to $\mathbb E[e^Y] \gt e^{\mathbb E[Y]} = 1$ when $\sigma_J \gt 0$. The correction strips the expected jump contribution out of the drift; without it, you have arbitrage. (See 42.10 for the full compensation argument.)

- **Q**: Why is the market incomplete under Merton?  
  **A**: Jumps cannot be perfectly hedged with the underlying. To replicate an arbitrary payoff, you'd need a continuum of jump-risk hedging instruments (one per jump size), which doesn't exist in reality. Merton resolved this by assuming jump risk is *diversifiable* — that the market doesn't price it — equivalent to choosing a specific risk-neutral measure. More general models keep jump risk priced and use a market-price-of-jump-risk parameter.

**Related**: [Compensated Poisson](#interview-compensated-poisson), [VaR with Jumps](#interview-var-jumps), [Heston](ch37_interview_vol_surface_models.md#interview-heston), [Vol smile](ch37_interview_vol_surface_models.md#interview-vol-smile)

---

## 42.e XVA

### 42.12 XVA Overview {#interview-xva}

| Field | Value |
| --- | --- |
| Family | XVA |
| Phase | P7 (Medium) |
| Difficulty | Senior |
| Deep dive | [Ch 29: XVA Glossary](ch29_cross_asset_survey.md#xva-glossary) |

#### The Core Question

The Black–Scholes / Heston / Hull–White world prices derivatives in a **clean, frictionless** environment: no default, no funding cost, no capital cost, no margin. Real-world OTC trading is none of those things. **XVA** ("X" Valuation Adjustments) is the family of price corrections that close the gap between *theoretical clean price* and *what the trade actually costs the firm*:

> "What is the **all-in** price of this derivative once we account for counterparty default, our own default, funding, capital, and margin?"
For long-dated, uncollateralised OTC derivatives — interest rate swaps, FX forwards, exotics — XVA can be **larger than the clean price's own bid–ask**. After 2008, no major dealer prices a derivative without it.

The pneumonic mental map:

```
all-in price = clean price - CVA + DVA - FVA - KVA - MVA + (other adjustments)
                            └──────┘   └─┘   └─┘   └─┘   └─┘
                            counterparty  funding capital margin
                            credit
                            (DVA = own credit, often a benefit)
```

(Sign convention varies by firm and by adjustment; the table below uses the "deductions from a long position" convention.)

---

#### The XVA Family — One Sentence Each

| Adjustment | Stands for | What it captures | Sign for an in-the-money trade |
| --- | --- | --- | --- |
| **CVA** | Credit Valuation Adjustment | Cost of counterparty default | Subtract (we lose) |
| **DVA** | Debit Valuation Adjustment | Benefit from our own default | Add (we "gain") — controversial |
| **FVA** | Funding Valuation Adjustment | Cost of funding uncollateralised exposure | Subtract |
| **MVA** | Margin Valuation Adjustment | Cost of funding posted initial margin | Subtract |
| **KVA** | Capital Valuation Adjustment | Cost of regulatory capital tied up by the trade | Subtract |
| **ColVA** | Collateral Valuation Adjustment | Cost / benefit from non-standard CSA collateral terms | Either |

There are others (LVA = liquidity, RVA = replacement, AVA = additional valuation under Prudent Valuation), but the main five are CVA / DVA / FVA / MVA / KVA.

---

#### Why Each One Exists

**CVA** — counterparty default cost. If the counterparty defaults while owing us money, we recover only a fraction (LGD). CVA prices that expected loss. **Always non-negative for an exposure where we are net owed.**

**DVA** — own default benefit. By symmetric logic, our own default reduces what we'll pay. From an accounting viewpoint, this *increases* the value to us — but the benefit is realised only if we actually default, which is morally and operationally awkward. **Controversial: many firms compute it but don't include it in trader P&L.**

**FVA** — funding cost. If we're owed (positive exposure) on a uncollateralised trade, we have to fund the hedging position somewhere. Funding costs more than the risk-free rate (banks borrow at SOFR + spread). FVA is the present value of the funding spread × exposure over the trade life. **Distinct from CVA: FVA is deterministic given the funding curve; CVA is probabilistic given default.**

**MVA** — initial margin cost. For SIMM-margined uncleared OTC trades, posted IM must be funded over the trade life. MVA is the funding cost of that IM, integrated over the future projected SIMM amount. **Often dominates other XVAs for long-dated bilateral derivatives.**

**KVA** — capital cost. Regulatory capital tied up by the trade has a cost (firm-specific cost of capital × capital required × time). KVA is the lifetime present value. **Largest for high-capital-intensity products (long-dated derivatives, complex structures).**

---

#### A Visual Hierarchy

```
                Clean price (BS / Heston / Hull-White)
                              │
                      add the frictions:
                              │
              ┌──── CVA  (counterparty default) ────┐
              │                                       │
              ├──── DVA  (own default — benefit)    ─┤
              │                                       │
              ├──── FVA  (funding spread on            │
              │           uncollateralised exposure)  │
              │                                       │
              ├──── MVA  (initial-margin funding)    ─┤
              │                                       │
              └──── KVA  (regulatory capital cost) ──┘
                              │
                              ▼
                     All-in / "fair" price
```

---

#### When Does Each Adjustment Dominate?

| Trade type | Dominant XVA |
| --- | --- |
| Long-dated bilateral IR swap, IG counterparty | MVA (initial margin) and FVA |
| 1Y FX forward, IG counterparty, fully collateralised | All XVAs near zero (CSA neutralises most) |
| 5Y CDS, low-rated counterparty | CVA (counterparty default risk) |
| Long-dated complex exotic (variance swap, 30Y option) | KVA (capital intensity) and MVA |
| Cleared swap (CCP) | Mostly nil or different cost structure (CCP fees, default fund) |
| Uncollateralised swap with corporate counterparty | CVA + FVA |

---

#### Why This Matters in Practice

- **Pricing.** A trader's bid/offer must include XVA — quote without it, and you lose money on every trade you do.
- **Risk management.** XVA desks centrally manage these exposures across counterparties; individual desks book the *clean* price and the XVA desk takes the adjustment.
- **Capital planning.** KVA is directly tied to regulatory capital; MVA is tied to margin rules. Changes in regulation directly move XVA.
- **Hedging.** Each XVA component has its own Greeks (sensitivity to credit spreads, funding curves, capital cost, etc.) and its own hedging instruments (CDS for CVA, basis swaps for funding, etc.).

---

#### Common Pitfalls

- **Treating XVA as a small add-on.** For long-dated OTC, XVA can equal or exceed the clean bid–ask. Ignoring it underprices systematically.
- **Ignoring netting and CSA terms.** XVA is computed on the **netting set** (all trades with one counterparty under one ISDA Master). Two trades that net flat have near-zero CVA; two trades that don't net add their exposures. CSA collateral terms (threshold, MTA, eligible collateral, frequency) materially affect every XVA component.
- **Double-counting FVA and DVA.** Under certain assumptions, FVA and DVA overlap economically. The "FVA = -DVA" debate (Hull, Andersen–Duffie–Song) is a classic. Most firms now report both but explain the dependency.
- **Static intensity / spread assumptions.** XVA on long-dated trades requires *stochastic* credit, funding, and capital paths. Constant-spread assumptions miss the joint behaviour of exposure and credit (wrong-way risk, 42.16).
- **Not stress-testing XVA.** XVA itself can move significantly (and unpredictably) in stress periods. Stress-test the credit spreads, funding curves, and exposure profiles jointly.

---

#### One-Line Memory Hooks

> XVA = price adjustments for **C**ounterparty credit, **D**ebit (own credit), **F**unding, **M**argin, **K**apital.
>
> Clean price + XVA = all-in price. Long-dated OTC: XVA can dominate clean bid–ask.
>
> Each XVA has its own dynamics, sensitivities, and hedging instruments. XVA desks manage them centrally.
---

#### Net Bilateral Pricing Formula (Simplified)

For one counterparty with bilateral CSA:

$$V_{\text{all-in}} \approx V_{\text{clean}} - \mathrm{CVA} + \mathrm{DVA} - \mathrm{FVA} - \mathrm{MVA} - \mathrm{KVA}.$$

The next four sections (42.13–42.16) go into the mechanics of CVA, DVA, FVA, and wrong-way risk.

---

**Difficulty**: Senior

**Follow-up questions**:

- **Q**: Why is XVA usually computed on the netting set, not trade-by-trade?  
  **A**: Under an ISDA Master Agreement with netting, only the *net* exposure to a counterparty is at risk in default. So XVA must be computed at the netting-set level, not individually per trade. A trade that adds offsetting exposure to an existing book has *negative* incremental CVA. This is why XVA pricing of new trades requires the existing book context.

- **Q**: How is XVA hedged?  
  **A**: CVA via single-name CDS or CDS index (with basis risk). FVA via cross-currency basis or bond issuance to lock in funding. KVA is generally not hedged — it is a capital management problem. MVA is sometimes hedged via secondary funding but more often managed by reducing posted IM (clearing eligible trades, restructuring to net more).

- **Q**: Are CVA and FVA double-counting?  
  **A**: Long-running debate. Hull–White (2012) argued FVA double-counts — the funding cost is already implicit in the firm's discount curve. Andersen–Duffie–Song (2017) and others argued FVA is real and distinct. **In practice**, most dealers compute and report both, but apply careful internal accounting to avoid double-counting in P&L. Firm policy varies.

- **Q**: How does central clearing change XVA?  
  **A**: Cleared trades have no CVA (the CCP intermediates), no DVA, much lower FVA (margin-based collateral), but introduce **MVA** (initial margin to the CCP) and **default-fund contributions**. Net effect for liquid IR/FX is generally lower XVA but changes the *kind* of XVA from credit-driven to margin-driven.

**Related**: [CVA](#interview-cva-detail), [DVA](#interview-dva-detail), [FVA](#interview-fva-detail), [Wrong-way risk](#interview-wrong-way), [SIMM / MVA](#interview-simm), [OIS discounting](ch43_interview_rates_cross_asset_desk.md#interview-ois), [Swap pricing](ch43_interview_rates_cross_asset_desk.md#interview-irs-pricing)

---

<a id="interview-bilateral-cva"></a>
### 42.13 CVA (Credit Valuation Adjustment) {#interview-cva-detail}

| Field | Value |
| --- | --- |
| Family | XVA |
| Phase | P9 (Medium-Low) |
| Difficulty | Senior |
| Deep dive | [Ch 29, §29.2: CVA](ch29_cross_asset_survey.md#section-29-2-swap-cva-walkthrough) |

#### The Core Question

You sell a 5-year swap to a counterparty. Over those 5 years, two things matter for whether you actually get paid: (1) the swap is in-the-money to you (so the counterparty owes you), and (2) the counterparty is still solvent. If the counterparty defaults at a moment when the swap is *in your favour*, you don't recover the full amount — only LGD × (positive exposure at default).

CVA is the **expected discounted loss from this default risk**:

> "What is the present value of the expected loss from counterparty default, given how the trade's exposure profile evolves and how the counterparty's default probability evolves?"
It is the **price you charge the counterparty up-front** for taking their credit risk. Equivalently, it is the deduction from a clean price that turns it into the post-credit-risk fair value.

---

#### Three Building Blocks — Exposure, Default, Recovery

CVA combines three independent (or correlated, see WWR) ingredients:

**(1) Expected Positive Exposure (EPE).** For each future time $t$, the expected value of $\max(V_t, 0)$ where $V_t$ is the trade's mark-to-market. In words: "what do we expect to be owed at time $t$ if the counterparty defaults?"

**(2) Default probability.** The conditional probability that the counterparty defaults in the small interval $[t, t + \mathrm dt]$ given they have survived to $t$. Calibrated from market CDS spreads via the standard relation $\lambda \approx \mathrm{spread}/\mathrm{LGD}$.

**(3) Loss Given Default (LGD).** Fraction of exposure not recovered. Typical assumption: 60% (= 1 − Recovery 40%) for senior unsecured. Determined by ISDA recovery conventions and CDS quotation.

---

#### The Formula (Unilateral, Independence Assumption)

Under independence between exposure and default — the **standard assumption** that gets relaxed for wrong-way risk:

$$\mathrm{CVA} = \mathrm{LGD} \cdot \int_0^T \mathrm{EPE}(t) \cdot \mathrm{DF}(t) \cdot \mathrm{d}\mathrm{PD}(t),$$

where:

- $\mathrm{EPE}(t) = \mathbb E^{\mathbb Q}[\max(V_t, 0)]$ — risk-neutral expected positive exposure.
- $\mathrm{DF}(t)$ — discount factor (typically OIS-based for collateralised; firm funding curve for uncollateralised under FVA-aware accounting).
- $\mathrm{d}\mathrm{PD}(t)$ — incremental default probability over $[t, t+\mathrm dt]$.

In discrete form on a grid of dates $t_1 \lt t_2 \lt \cdots \lt t_n = T$:

$$\mathrm{CVA} \approx \mathrm{LGD} \cdot \sum_{i=1}^{n} \mathrm{EPE}(t_i) \cdot \mathrm{DF}(t_i) \cdot \Delta \mathrm{PD}(t_i),$$

where $\Delta \mathrm{PD}(t_i) = \mathrm{PD}(t_i) - \mathrm{PD}(t_{i-1})$ is the marginal default probability for the bucket.

---

#### The Mechanics — How EPE Is Built

EPE is **not** a single number — it's a *profile* across the life of the trade. Computing it requires simulation:

1. **Simulate** the underlying risk factors (rates, FX, equity, vol) under the risk-neutral measure $\mathbb Q$ along $M$ paths.
2. **Reprice** the trade at every time step $t_i$ on every path — collect the path-wise mark-to-market $V_{t_i}^{(j)}$ for $j = 1, \ldots, M$.
3. **Aggregate** at each time step:

$$\mathrm{EPE}(t_i) = \frac{1}{M} \sum_{j=1}^{M} \max(V_{t_i}^{(j)}, 0).$$

The output is a curve $\mathrm{EPE}: [0, T] \to \mathbb R^+$ — the expected exposure profile.

**Shape intuition for common products:**

- **IR swap** — bell-shaped EPE profile, peaking around 1/3 to 1/2 of trade life.
- **FX forward** — monotonically increasing EPE (volatility accumulates with time).
- **CDS** — depends on direction; protection seller sees increasing EPE if the protected name's spread widens.
- **Long option position** — EPE bounded by max premium gain; capped on the upside.

---

#### Worked Example — 5Y Interest Rate Swap

Counterparty: investment-grade corporate, 5Y CDS = 100 bps. LGD = 60%. Notional: USD 100M. Pay-fixed swap.

**Step 1 — Default probabilities from CDS.**

$$\lambda \approx \frac{\mathrm{CDS}}{\mathrm{LGD}} = \frac{0.01}{0.60} \approx 0.0167 \text{ per year (intensity)}.$$

Survival probability: $S(t) = e^{-\lambda t}$. Default density: $\lambda \cdot e^{-\lambda t}$.

**Step 2 — Simulate swap value.** A typical pay-fixed swap has bell-shaped EPE. Suppose the simulation produces (illustrative numbers, USD):

| $t$ (years) | EPE | $\Delta \mathrm{PD}$ | DF (OIS) | EPE × DF × $\Delta \mathrm{PD}$ |
| --- | --- | --- | --- | --- |
| 1 | 500K | 1.65% | 0.97 | 8.0K |
| 2 | 1.5M | 1.62% | 0.94 | 22.8K |
| 3 | 2.0M | 1.59% | 0.91 | 28.9K |
| 4 | 1.5M | 1.57% | 0.88 | 20.7K |
| 5 | 700K | 1.54% | 0.85 | 9.2K |
| **Sum** | | | | **89.6K** |

**Step 3 — Apply LGD:**

$$\mathrm{CVA} = 0.60 \times 89.6\text{K} \approx \mathrm{USD}\ 53.8\text{K}.$$

That is ~5.4 bps of notional — within the typical range for an IG counterparty on a 5Y swap. The number scales with: counterparty CDS spread (linearly, roughly), trade tenor, exposure peak.

---

#### Why Collateralisation Matters

The above assumes uncollateralised. With a CSA in place:

- **Daily margin call** with **threshold = 0** and **MTA = 0**: exposure is bounded by the **margin period of risk** (typically 10 business days). EPE shrinks dramatically; CVA approaches near-zero.
- **One-way CSA / large threshold**: exposure can build up before margin is called. CVA reduces but doesn't vanish.
- **No CSA**: full exposure profile; CVA at full magnitude.

This is why CSA terms — threshold, MTA, eligible collateral, currency, frequency — are negotiated *before* trade pricing, and why XVA desks treat them as first-order pricing inputs.

---

#### Hedging CVA — The Greeks

CVA has its own sensitivities:

- **Credit-spread delta.** $\partial \mathrm{CVA} / \partial s_{cp}$ where $s_{cp}$ is the counterparty CDS spread. Hedge with single-name CDS or CDS index (basis risk).
- **Market deltas.** $\partial \mathrm{CVA} / \partial F$ where $F$ is the underlying market factor (rates, FX). Hedged in the underlying instrument.
- **Cross-gamma.** $\partial^2 \mathrm{CVA} / (\partial F   \partial s_{cp})$ — the wrong-way risk sensitivity. Hard to hedge directly; usually a P&L volatility source.

**Practical hedging is centralised in a CVA desk** that takes individual trade CVAs from each desk and runs the aggregate hedge across all counterparties — often using CDS indices (CDX, iTraxx) for liquidity and accepting the basis risk on individual names.

---

#### Why This Matters in Practice

- **Pricing.** Every uncollateralised OTC trade requires CVA in the price. Mis-pricing it loses money systematically.
- **Capital.** Basel III introduced a separate CVA capital charge — VaR-like calculation on CVA itself (i.e., capital for the volatility of CVA).
- **Counterparty selection.** High CVA counterparties become uneconomic at certain trade tenors; this is one mechanism by which credit pricing flows through to trading decisions.
- **Risk management.** The CVA desk's P&L moves with credit spreads, market factors, and exposure profiles. CVA P&L Explain is its own discipline.

---

#### Common Pitfalls

- **Independence assumption.** Standard CVA assumes exposure ⊥ default. Real-world adverse correlation (wrong-way risk, 42.16) makes CVA **higher** than the standard formula gives. Adjust via copulas, stochastic intensity, or stress-scenario add-ons.
- **Ignoring CSA detail.** "Collateralised" is not binary. Threshold, MTA, eligible collateral, dispute resolution all materially affect EPE.
- **Stale CDS calibration.** Counterparty CDS can move 50–100 bps in days during stress. CVA recomputed daily at minimum.
- **Wrong discount curve.** Use OIS discounting for collateralised cash CSAs; uncollateralised trades may discount at the firm's funding curve (FVA-aware).
- **Ignoring portfolio offsets.** CVA is a **netting-set** quantity, not a per-trade quantity. New trade incremental CVA can be very different from stand-alone trade CVA.

---

#### One-Line Memory Hooks

> CVA = LGD × ∫ EPE(t) × DF(t) × dPD(t). Three ingredients: exposure, default, recovery.
>
> EPE is a **profile** over trade life, not a single number. Built by simulating the trade and averaging max(V_t, 0).
>
> Collateralisation crushes CVA. CSA terms (threshold, MTA, frequency) are first-order pricing inputs.
>
> Standard formula assumes exposure ⊥ default. Adverse correlation = wrong-way risk = CVA higher.
---

**Difficulty**: Senior (XVA standard, ~75% of CVA quant interviews)

**Follow-up questions**:

- **Q**: CVA vs DVA?  
  **A**: **CVA** — cost of *their* default while owing us money. **DVA** — benefit of *our* default while owing them. **Bilateral CVA** = CVA − DVA. DVA is controversial because "profit from own deterioration" is awkward in trader P&L; many firms compute it for reporting but exclude from active trading P&L.

- **Q**: How is CVA hedged?  
  **A**: **Credit-spread risk** — single-name CDS (direct hedge, often illiquid) or CDS indices like CDX/iTraxx (liquid, basis risk to single name). **Market risk** — hedge in the underlying market (rates, FX). **Cross-gamma / WWR** — generally not hedged directly; managed via stress reserves and conservative add-ons.

- **Q**: How do you compute CVA for a non-vanilla trade (exotic option, CDS, structured note)?  
  **A**: Same machinery: simulate underlying risk factors, reprice the trade at each time step, compute $\max(V_t, 0)$, average. The challenge is **path-wise repricing** of complex products — for an exotic, the reprice at $t$ may itself require an inner Monte Carlo or PDE. **Nested simulations** are common; variance reduction (longstaff-schwartz, regression on Greeks) is essential to keep run times tractable.

- **Q**: What is the difference between EPE, EE, and ENE?  
  **A**: **EE** (Expected Exposure) = $\mathbb E[V_t \cdot 1_{\{V_t \gt 0\}}]$ at each $t$. **EPE** (Expected Positive Exposure) often used as $\mathbb E[\max(V_t, 0)]$ (same as EE under standard usage; some references distinguish further). **ENE** (Expected Negative Exposure) = $\mathbb E[\max(-V_t, 0)]$ — used in DVA calculations. The triple are mirror images.

- **Q**: What is an "alpha factor" in regulatory CVA?  
  **A**: Some Basel-style internal-model methods scale the EPE by an alpha factor (often $\alpha \approx 1.4$) to convert the "effective" expected exposure into a stressed exposure for capital purposes. Treat the specific number as jurisdiction- and method-dependent.

**Related**: [DVA](#interview-dva-detail), [FVA](#interview-fva-detail), [XVA](#interview-xva), [Wrong-way risk](#interview-wrong-way), [SIMM](#interview-simm)

---

### 42.14 DVA (Debit Valuation Adjustment) {#interview-dva-detail}

| Field | Value |
| --- | --- |
| Family | XVA |
| Phase | P9 (Medium-Low) |
| Difficulty | Senior |
| Deep dive | [Ch 29, §29.2: DVA](ch29_cross_asset_survey.md#section-29-2-dva-detailed) |

#### The Core Question

CVA prices the risk that **the counterparty defaults while owing us**. By a perfectly symmetric argument, there is also a risk that **we default while owing the counterparty** — and in that case, the counterparty doesn't recover the full amount they were owed.

From our perspective, that future default is a "saving" — an obligation we won't have to pay in full. The expected discounted value of that saving is **DVA**:

> "If we measure the expected loss the counterparty bears from **our** default, that is a future cost to them — and a corresponding future *benefit* to us. The present value of that benefit is DVA."
It is the mirror image of CVA, computed the same way but with the roles reversed:

- CVA uses **counterparty default probabilities** and **our positive exposure**.
- DVA uses **our default probabilities** and **our negative exposure** (= what we'd owe at default).

The mathematics is symmetric. The **economics is controversial** — a topic we'll spend most of this answer on.

---

#### The Formula (Mirror of CVA)

Under independence between exposure and default:

$$\mathrm{DVA} = \mathrm{LGD}_{\text{own}} \cdot \int_0^T \mathrm{ENE}(t) \cdot \mathrm{DF}(t) \cdot \mathrm{d}\mathrm{PD}_{\text{own}}(t),$$

where:

- $\mathrm{LGD}_{\text{own}}$ — loss given default for our own debt (typically 60% senior unsecured).
- $\mathrm{ENE}(t) = \mathbb E^{\mathbb Q}[\max(-V_t, 0)]$ — **Expected Negative Exposure**: what we owe at $t$ on average.
- $\mathrm{DF}(t)$ — discount factor.
- $\mathrm{d}\mathrm{PD}_{\text{own}}(t)$ — incremental probability that we default in $[t, t+\mathrm dt]$.

Discrete version:

$$\mathrm{DVA} \approx \mathrm{LGD}_{\text{own}} \cdot \sum_i \mathrm{ENE}(t_i) \cdot \mathrm{DF}(t_i) \cdot \Delta \mathrm{PD}_{\text{own}}(t_i).$$

**Bilateral CVA** combines the two: net present value of credit-related adjustments

$$\mathrm{BCVA} = \mathrm{CVA} - \mathrm{DVA},$$

(sign depends on convention; here BCVA is a deduction from clean price).

---

#### Worked Example — Continuing the 5Y Swap

Same 5Y swap as 42.13. Our CDS: 150 bps (slightly worse credit than the counterparty's 100 bps); our LGD = 60%.

Our **own intensity:** $\lambda_{\text{own}} \approx \mathrm{CDS} / \mathrm{LGD} = 0.015 / 0.60 = 0.025$ per year.

Suppose the simulated **ENE profile** (mirror to the EPE we computed earlier; depends on whether we're a fixed payer or receiver, and the rate path):

| $t$ (years) | ENE | $\Delta \mathrm{PD}_{\text{own}}$ | DF | ENE × DF × $\Delta \mathrm{PD}_{\text{own}}$ |
| --- | --- | --- | --- | --- |
| 1 | 700K | 2.47% | 0.97 | 16.8K |
| 2 | 1.3M | 2.41% | 0.94 | 29.4K |
| 3 | 1.5M | 2.35% | 0.91 | 32.1K |
| 4 | 1.0M | 2.29% | 0.88 | 20.2K |
| 5 | 400K | 2.23% | 0.85 | 7.6K |
| **Sum** | | | | **106.1K** |

$$\mathrm{DVA} = 0.60 \times 106.1\text{K} \approx \mathrm{USD}\ 63.7\text{K}.$$

**Bilateral CVA:** CVA from 42.13 was USD 53.8K; DVA is USD 63.7K. Net:

$$\mathrm{BCVA} = \mathrm{CVA} - \mathrm{DVA} = 53.8 - 63.7 = -9.9 \text{K}.$$

The negative sign means: under bilateral pricing, the counterparty would **pay us** approximately USD 10K up-front — because their credit is *better* than ours, our DVA exceeds their CVA. The counterparty is taking more credit risk on us than we are on them.

**This is the controversial bit:** the only way that "they pay us" makes economic sense is if our default were genuinely on the table. We are pricing a benefit that materialises only if we default.

---

#### The Controversy in Detail

DVA has been debated since at least the 2008 crisis. Three threads:

**(1) Accounting paradox.** Under fair-value accounting, derivative liabilities marked at fair value include DVA as a credit. As own credit deteriorates, DVA *grows*, producing accounting *gains*. During the GFC, several banks reported large DVA gains in years they were widely regarded as struggling — "we made money this quarter because we got closer to default" is a difficult headline.

**(2) Hedgeability.** CVA can be hedged with CDS on the counterparty (with some basis risk). DVA, in principle, would be hedged by buying CDS on ourselves — but **buying CDS on yourself is a self-referential trade**: in default, the protection seller would pay you, but you don't exist to receive it. Some banks have used proxy hedges (CDS on a similar peer firm) but the economic value is questionable.

**(3) Realisation timing.** CVA losses materialise in default events. DVA "gains" only materialise if we default — and at that point we have far bigger problems. The benefit is real in expected-value terms but only meaningful if you believe the firm could fail.

**Practitioner consensus (rough):**

- **Compute DVA** for fair-value accounting.
- **Don't pay traders bonuses on DVA gains** when own credit deteriorates.
- **Don't actively hedge DVA** with self-CDS; rely on the natural offset from being long own funding (your liabilities go up in market value when your spread widens).
- **Recognise DVA in price quotes only conditionally** — typically when the counterparty insists on bilateral pricing for very long-dated trades.

---

#### Why DVA and FVA Overlap (The Hull–White / Andersen Debate)

Because *funding cost* of an unsecured liability also depends on own credit spread, FVA and DVA are partially the same economic quantity from different angles:

- **FVA (cost view):** the funding cost of an uncollateralised position, indexed by our funding spread.
- **DVA (default view):** the expected benefit of our future default, indexed by our default probability.

In the **risk-neutral pricing** measure under reasonable structural assumptions, $\text{funding spread} \approx \mathrm{LGD} \times \lambda_{\text{own}}$ — i.e., the funding spread literally *is* the default-risk-implied compensation. So FVA and DVA can double-count if naively summed.

Hull–White (2012) argued: pricing should *not* include FVA on top of DVA, because the funding cost is the credit cost. Andersen–Duffie–Song (2017) and others argued: under realistic conditions FVA and DVA are distinct and both should be priced. The actual treatment depends on firm policy and reporting jurisdiction; expect interview questions on the trade-off rather than a single "right" answer.

---

#### Why This Matters in Practice

- **Fair-value accounting.** DVA is required under IFRS 13 / ASC 820 for most derivative liabilities. Treat it as a reporting reality.
- **Bilateral pricing.** When trading with another major dealer, both sides typically include CVA and DVA — net price = CVA − DVA. Asymmetric DVA (one party including, the other not) creates pricing disputes.
- **Capital.** Regulatory capital often *excludes* DVA from CET1 capital (Basel III) — to prevent a firm's capital from inflating as its own credit deteriorates.
- **Risk management.** Even if DVA is not actively hedged, its sensitivities (own credit spread, ENE) must be tracked for accounting volatility and disclosure.

---

#### Common Pitfalls

- **Double-counting with FVA.** As above — be explicit about whether FVA is layered on top of DVA or replaces a portion of it.
- **Ignoring own-credit spread dynamics.** Stressed periods see *both* counterparty and own spreads widen; DVA can move substantially in stress and create accounting noise.
- **Including DVA in trader bonuses.** Most firms now exclude DVA from trader P&L precisely because rewarding deterioration is bad incentive design.
- **Forgetting the symmetry.** ENE is the natural counterpart to EPE. The same simulation produces both — don't recompute the engine.
- **Treating DVA and CVA as additive scalars.** They use the same exposure simulation but **different default probability curves and different exposure sides**. The structural symmetry is mathematical; the economic asymmetry is real (we control our own default; we don't control theirs).

---

#### One-Line Memory Hooks

> DVA is the mirror of CVA: own default × negative exposure × LGD × DF.
>
> Bilateral CVA = CVA − DVA. If our credit is worse than theirs, BCVA is negative — they should pay us up-front.
>
> DVA grows as our credit deteriorates → controversial accounting effect.
>
> Don't try to hedge DVA with self-CDS — circular. Most firms compute DVA for accounting, exclude it from trader P&L.
>
> DVA and FVA partially overlap — be explicit about which is included.
---

**Difficulty**: Senior (XVA controversy, ~60% of CVA quant interviews)

**Follow-up questions**:

- **Q**: Should DVA be included in trade pricing?  
  **A**: **Accounting:** yes, fair-value standards generally require it. **Trader P&L:** typically excluded — rewarding own credit deterioration is bad incentive design. **Trade quoting:** depends on counterparty preference and bilateral pricing convention. Senior dealers usually quote bilateral (CVA − DVA) when both sides are major banks; against corporates, often unilateral CVA only.

- **Q**: The DVA paradox in stressed markets?  
  **A**: In crisis periods, own credit spreads widen quickly. ENE × $\lambda_{\text{own}}$ × LGD grows mechanically, producing DVA increases that show up as accounting gains. Famous example: many US dealers reported large DVA gains in Q3 2011 (European debt crisis) and Q3 2008 (Lehman aftermath). Headline impression — the bank "made money" because it was more likely to fail — is the controversy.

- **Q**: How is DVA hedged?  
  **A**: **Effectively, not directly.** Buying CDS on yourself is self-referential and economically meaningless on default. Practical alternatives: (1) Recognise the *natural* hedge — own debt liabilities mark up when own spread widens, partially offsetting DVA-related accounting volatility. (2) Hold a peer-bank CDS proxy (introduces basis risk). (3) Don't hedge — accept the accounting volatility. Most large dealers go with (1) and (3).

- **Q**: DVA vs FVA — distinct or overlapping?  
  **A**: Overlapping, by the Hull–White / Andersen–Duffie–Song debate. In stylised models with no funding-credit basis, the funding spread *is* the credit spread and the two adjustments duplicate. In practice, real funding curves include term-funding spreads, liquidity premia, and funding-credit basis, so FVA and DVA are *partially* distinct. Most firms compute both and apply firm-specific accounting rules to avoid double-counting in P&L.

**Related**: [CVA](#interview-cva-detail), [FVA](#interview-fva-detail), [Bilateral CVA](#interview-bilateral-cva), [XVA](#interview-xva)

---

<a id="interview-csa"></a>
### 42.15 FVA (Funding Valuation Adjustment) {#interview-fva-detail}

| Field | Value |
| --- | --- |
| Family | XVA |
| Phase | P9 (Medium-Low) |
| Difficulty | Senior |
| Deep dive | [Ch 29, §29.2: FVA](ch29_cross_asset_survey.md#section-29-2-fva-detailed) |

#### The Core Question

CVA prices the risk that the counterparty *defaults*. But there is a separate cost that exists **even if no default ever happens**: when we're owed money on an uncollateralised trade, we have to **fund** that exposure with our own borrowing — and our borrowing is more expensive than the risk-free rate.

> "What is the present value of the funding spread paid (or earned) on the projected exposure profile of an uncollateralised trade, integrated over its life?"
That is FVA. It exists because the world is not frictionless: banks borrow at OIS + spread, not at OIS itself. Pre-2008, this gap was small enough to ignore. Post-2008, funding spreads can be tens to hundreds of basis points, persistent — and on long-dated uncollateralised books, the cumulative funding cost is material.

---

#### Why FVA Is Distinct From CVA

| Aspect | CVA | FVA |
| --- | --- | --- |
| Triggered by | Default | Just *being owed money* (default-free) |
| Probabilistic | Yes (default probability) | No (deterministic given funding curve) |
| Curve | Counterparty CDS | Firm's own funding spread |
| Eliminated by | Collateral (CSA) | Collateral (CSA) |
| Direction | Always cost when we're owed | Cost when owed (FDA), benefit when we owe (FBA) |
| Hedging | CDS, indices | Term funding, cross-currency basis |

The shared feature — both vanish for fully collateralised trades — is the most important practical observation. **CSA collateral neutralises both adjustments.** That is also why XVA matters most for uncollateralised OTC books.

---

#### The Formula

For uncollateralised exposure, FVA is the present value of funding spread × exposure across time:

$$\mathrm{FVA} = \int_0^T \mathrm{Funding\ Spread}(t) \cdot \mathrm{Exposure}(t) \cdot \mathrm{DF}(t)   \mathrm{d}t.$$

Discrete version:

$$\mathrm{FVA} \approx \sum_i \mathrm{FS}(t_i) \cdot \mathrm{Exp}(t_i) \cdot \mathrm{DF}(t_i) \cdot \Delta t_i.$$

where $\mathrm{FS}(t)$ is the firm's funding spread over OIS at maturity $t$, and $\mathrm{Exp}(t)$ is the projected exposure (positive or negative).

---

#### FBA vs FDA — Cost and Benefit

FVA decomposes into two pieces depending on the *sign* of exposure:

**Funding Cost Adjustment (FCA / FDA — Funding Debit Adjustment).** When exposure is *positive* (we're owed money), we need to fund the unsecured "asset" position. Cost = funding spread × positive exposure.

$$\mathrm{FCA} = \int_0^T \mathrm{FS}(t) \cdot \mathrm{EPE}(t) \cdot \mathrm{DF}(t)   \mathrm{d}t.$$

**Funding Benefit Adjustment (FBA).** When exposure is *negative* (we owe), the cash received from the trade reduces our need to borrow elsewhere — saving the funding spread on that amount, which is the benefit.

$$\mathrm{FBA} = \int_0^T \mathrm{FS}(t) \cdot \mathrm{ENE}(t) \cdot \mathrm{DF}(t)   \mathrm{d}t.$$

**Net FVA:**

$$\mathrm{FVA} = \mathrm{FCA} - \mathrm{FBA}.$$

For typical books that are net long exposure (e.g., a dealer that sold a long-dated swap), FCA dominates and FVA is a *cost*. For net-short-exposure books, FBA can dominate and FVA can be a *benefit*.

---

#### Worked Example — 5Y Uncollateralised Swap

Continuing the 5Y IR swap from 42.13. Funding spread: SOFR + 30 bps. Average projected positive exposure: USD 2M.

**Quick approximation:**

$$\mathrm{FVA} \approx 0.0030 \times 2{,}000{,}000 \times \int_0^5 \mathrm{DF}(t)   \mathrm dt.$$

For low rates and a 5Y horizon, $\int_0^5 \mathrm{DF}(t) \mathrm dt \approx 4.5$ (annuity-like), so

$$\mathrm{FVA} \approx 0.0030 \times 2{,}000{,}000 \times 4.5 = \mathrm{USD}\ 27{,}000.$$

About 2.7 bps of notional — material on top of the ~5.4 bps CVA from 42.13.

**Collateralised version (daily margin, cash CSA):** EPE drops to near-zero outside the margin period of risk; FVA shrinks correspondingly to a small fraction of the uncollateralised number. CSA terms are first-order.

---

#### The Hull–White / Andersen–Duffie–Song Debate

FVA and DVA partially overlap (already discussed in 42.14): under stylised structural models, the firm's funding spread approximately equals $\mathrm{LGD} \times \lambda_{\text{own}}$, so FVA mechanics shadow DVA mechanics.

**Hull–White (2012):** Pricing should *not* include FVA on top of DVA; it double-counts the same economic quantity.

**Andersen–Duffie–Song (2017) and others:** Real funding curves include term-funding spreads, liquidity premia, and basis effects beyond pure default risk. FVA and DVA are **economically distinct in practice** and both should be priced.

The actual treatment varies by firm and reporting framework. Interview-grade answer: name both papers, describe the trade-off, recognise that no consensus has been reached.

---

#### Hedging FVA

- **Collateralise the trade.** A CSA with daily margining and cash collateral typically reduces FVA to a small fraction of its uncollateralised level. **The single biggest FVA hedge is operational, not financial.**
- **Cross-currency basis swaps.** When exposure is in a different currency than your funding, basis swaps lock in the conversion of one funding curve to another.
- **Term funding.** Issue bonds at the matched tenor to lock in long-term funding costs at known spread.
- **Aggregate at the FVA desk.** Net FVA across all uncollateralised trades is centrally managed; trades that net offset reduce overall exposure and FVA.

---

#### Why This Matters in Practice

- **Pricing.** Uncollateralised OTC trades require FVA in the quote. Material on long-dated books.
- **Capital and balance-sheet allocation.** FVA flows into the firm's funding plan: long-dated uncollateralised trades consume balance sheet liquidity at the funding curve.
- **CSA design.** When a counterparty refuses a CSA, the resulting FVA cost can be passed through — explicitly or implicitly — into the price quote.
- **Cross-currency operations.** FVA in non-base currency requires careful basis-swap accounting; mistakes here have produced material P&L surprises.

---

#### Common Pitfalls

- **Forgetting it.** Pre-2008, FVA was not a standard adjustment. Post-2008, omitting it underprices uncollateralised trades systematically.
- **Double-counting with DVA.** Without explicit policy, FVA and DVA can double-count the own-credit component.
- **Static funding spread.** Real funding spreads vary across the curve and over time. Use a curve, not a single number.
- **Ignoring CSA dispute risk.** "Collateralised" is contractual, but disputes (margin calls challenged, eligible collateral ambiguous) extend the effective margin period of risk and bring FVA back. Worth modelling explicitly.
- **Treating FBA as a free lunch.** Negative exposure to a counterparty does generate FBA "benefit" on paper, but realising it requires the collateral to be received and reinvestable. Operational reality may differ.

---

#### One-Line Memory Hooks

> FVA = funding spread × exposure × DF, integrated over trade life.
>
> FCA (cost when owed) − FBA (benefit when we owe) = net FVA.
>
> CSA collateral neutralises FVA and CVA together — biggest hedge is operational.
>
> FVA-vs-DVA double-counting is unresolved (Hull–White vs Andersen–Duffie–Song); firm policy varies.
---

**Difficulty**: Senior (XVA essential, ~70% of XVA quant interviews)

**Follow-up questions**:

- **Q**: FVA vs CVA distinction?  
  **A**: **CVA** — default event (probabilistic, LGD × PD × EPE). **FVA** — funding cost without default (deterministic, FS × exposure). Both matter for uncollateralised trades; CSA collateral materially reduces both.

- **Q**: Why did FVA become important post-2008?  
  **A**: Pre-2008, funding spreads were tight (often single-digit basis points over OIS) and the cumulative cost was negligible. Post-2008, funding spreads widened materially (50+ bps for many dealers), persisted, and exhibited new term-structure complexity. The Lehman bankruptcy made it operationally clear that "unsecured funding cost" is not free. FVA became standard XVA practice as a result.

- **Q**: How is FVA hedged?  
  **A**: (1) **Collateralise trades** — CSA with daily cash margin reduces FVA dramatically. (2) **Cross-currency basis swaps** for foreign-currency exposures. (3) **Term funding** (bond issuance) to lock in matched-tenor funding spreads. (4) **Centralise** management at an FVA / funding desk that sees aggregate exposure and can net before hedging.

- **Q**: FBA vs FDA — what's the difference?  
  **A**: **FCA / FDA** (Funding Cost / Debit Adjustment): cost incurred when our exposure is *positive* (we're owed) — need to fund the asset position at funding spread. **FBA** (Funding Benefit Adjustment): benefit when our exposure is *negative* (we owe) — collateral or trade-derived cash can be invested at funding spread. **Net FVA** = FCA − FBA.

- **Q**: How does FVA enter discounting?  
  **A**: Some firms apply **FVA-aware discounting** to uncollateralised exposures, using the firm's funding curve (OIS + funding spread) as the discount factor. This embeds FVA into the price directly. Others compute FVA as a separate adjustment and discount with OIS. The two are economically equivalent under stylised conditions but produce different P&L and risk reporting.

**Related**: [CVA](#interview-cva-detail), [DVA](#interview-dva-detail), [XVA](#interview-xva), [CSA](#interview-csa), [SIMM / MVA](#interview-simm)

---

<a id="interview-copulas"></a>
### 42.16 Wrong-Way Risk {#interview-wrong-way}

| Field | Value |
| --- | --- |
| Family | XVA |
| Phase | P9 (Medium-Low) |
| Difficulty | Senior |
| Deep dive | [Ch 29, §29.2: Wrong-Way Risk](ch29_cross_asset_survey.md#wrong-way-risk) |

#### The Core Question

The standard CVA formula assumes **exposure and counterparty default are independent**. That assumption is mathematically convenient but economically wrong in many real-world situations. **Wrong-way risk (WWR)** is the structural problem this assumption hides:

> "What if exposure to the counterparty is **highest precisely when** the counterparty is most likely to default?"
When that happens, the standard CVA understates the actual expected loss. The two factors don't average out — they reinforce each other into a **double whammy**: large exposure × high default probability, simultaneously. CVA computed under independence gives a number that is materially too low.

The mirror question: **right-way risk (RWR)** is the case where exposure decreases when default probability increases — beneficial correlation. Less common but exists.

---

#### Two Pictures — Independence vs Wrong-Way

**Independent (standard CVA assumption):**

```
exposure profile           default probability profile
                            
   _____             ↗︎      ___                ↗︎
  /     \                  /   \                
 /       \                /     \               
/_________\______ time   /_______\_____ time   
         (peaks at 3Y)    (slowly decreasing)

EPE × PD product → moderate, computed by simple product.
```

**Wrong-way (correlated):**

```
exposure profile           default probability profile
                            
       /\                          /\           
      /  \  ←── BOTH ────→         /  \         
     /    \  spike                /    \        
    /      \  together           /      \       
___/        \________ time ____/        \___ time

EPE × PD product → spikes simultaneously → MUCH higher than independent.
```

Standard CVA = $\int \mathrm{EPE}(t) \cdot \mathrm{dPD}(t) \cdot \mathrm{LGD} \cdot \mathrm{DF}(t)$ — uses *unconditional* expectation. WWR pricing requires the *joint* distribution of exposure and default time.

---

#### Three Canonical Wrong-Way Examples

**(1) Sovereign–bank concentration.** A bank in country $X$ holds derivatives where the counterparty is the government of country $X$ (e.g., interest rate swaps with the sovereign treasury). When country $X$ enters fiscal distress: (a) sovereign rates rise, making the swap exposure to the bank larger; (b) sovereign default probability rises. **Same shock drives both.** Greek banks during the 2010 crisis are the textbook case.

**(2) Commodity-linked counterparty.** An oil exploration company sells oil forwards to lock in price. If oil crashes: (a) the forward is in-the-money to the bank (oil company owes money), and (b) the oil company's credit deteriorates because their revenue collapsed. **The same oil-price move that creates exposure simultaneously increases the counterparty's default probability.**

**(3) Self-referential CDS.** A bank sells protection on a name that is *itself a major bank counterparty* of the seller. If the protected name suffers credit deterioration: (a) the CDS is in-the-money to the bank (protection seller owes), and (b) the protected name's distress can correlate with broader sector stress, including the bank's own counterparty.

**Common pattern.** A single risk factor drives both exposure and counterparty default probability **in the same direction**.

---

#### How to Model Wrong-Way Risk

Three families of approach, roughly increasing in sophistication:

**(1) Stressed exposure / scenario approach.** Compute CVA under a stressed scenario where both exposure and PD are elevated. Take the higher CVA number. Simple, conservative, regulatorily acceptable as a first-pass approach — but does not give a single coherent expected-loss number.

**(2) Copula-based models.** Model the dependency between (default time) and (exposure) with a copula (Gaussian, $t$, Clayton, etc.). Sample joint $(\tau, V_\tau)$ from the joint distribution and compute path-wise CVA. Operationally: marginal default times from CDS curve, marginal exposure from the standard simulation, link with a copula.

**(3) Stochastic-intensity models.** Make the counterparty default intensity $\lambda_t$ a function of the same risk factors that drive exposure: $\lambda_t = f(\text{rates}, \text{FX}, \text{equity})$. The joint exposure-default dynamics emerge naturally. Most realistic; computationally heaviest.

For interviews: name all three approaches and recognise that copulas are the most common practitioner choice for tractable WWR pricing, with stochastic intensity reserved for high-risk concentrations.

---

#### Quantifying the WWR Adjustment

A common shorthand: under positive correlation $\rho$ between exposure and default,

$$\mathrm{CVA}_{\text{WWR}} \approx \mathrm{CVA}_{\text{indep}} \cdot (1 + \alpha(\rho)),$$

where $\alpha(\rho)$ is a model-dependent multiplier. For Gaussian copula with $\rho = 0.5$ on a typical IR swap, $\alpha(\rho) \approx 0.2$–0.5 — i.e., WWR adds 20–50% to the standard CVA. For higher $\rho$ or more concentrated WWR (e.g., sovereign trades), the multiplier can be 2× or more.

**These numbers are illustrative — actual WWR adjustment depends on the specific joint dynamics, the copula choice, and the trade structure.**

---

#### Right-Way Risk — The Beneficial Mirror

**RWR:** exposure *decreases* when counterparty PD increases. Examples:

- **Cleared trades with margin call.** When a counterparty (CCP) deteriorates, margin requirements increase, reducing forward exposure.
- **Bank holding government bonds as collateral on derivative trades.** If the bank's counterparty deteriorates, the bank still has the bonds.

RWR makes CVA *lower* than the independence formula. Less attention than WWR (it's a benefit, not a risk) but symmetric mathematically.

---

#### Why This Matters in Practice

- **Pricing.** WWR-adjusted CVA can be materially higher than standard CVA. For sovereign or commodity-linked counterparties, missing WWR is missing the whole story.
- **Capital.** Basel-style frameworks identify "specific WWR" trades and apply prescribed conservative treatments (often multipliers on EPE or use of stressed exposure).
- **Counterparty management.** WWR identifies *which* counterparty exposures are concentrated risks. Strategy: limit notionals, require collateral, or restructure to break the correlation.
- **Risk reporting.** WWR-adjusted exposures are a separate metric that boards and regulators expect. Most XVA engines now produce both standard and WWR-adjusted CVA.

---

#### Common Pitfalls

- **Assuming independence by default.** The independence formula is the *baseline*; WWR is a structural feature of the trade-counterparty pair that should be checked explicitly.
- **Single-name CDS as the only correlation.** Real WWR may be driven by indirect correlations (sectoral, geographic, supply chain) that aren't captured by single-name CDS spread movements.
- **Confusing WWR with general CVA volatility.** WWR is *systematic* directional dependency; CVA volatility is *unconditional* uncertainty. Both matter, but they need different mitigations.
- **Static $\rho$.** WWR correlation can change dramatically in stress periods (correlations going to 1 in panic). Stress-test the WWR assumption.
- **Forgetting RWR.** Some books have natural RWR offsets that should be recognised in the aggregate.

---

#### One-Line Memory Hooks

> Wrong-way risk: exposure and counterparty default are positively correlated → standard CVA understates expected loss.
>
> Three model families: stressed scenarios, copulas, stochastic intensity (in increasing realism / cost).
>
> Canonical patterns: sovereign-bank, commodity producer hedging own commodity, self-referential CDS.
>
> Right-way risk = beneficial correlation (rarer, mathematically symmetric).
---

**Difficulty**: Senior (advanced credit risk, ~50% of CVA / credit risk interviews)

**Follow-up questions**:

- **Q**: Examples of wrong-way risk?  
  **A**: (1) Bank in country $X$ holding derivatives with that country's sovereign or banks heavily exposed to it. (2) Oil producer selling oil forwards — when oil crashes, exposure to the bank rises and producer credit deteriorates. (3) FX carry trade in EM — when EM currency crashes, exposure rises and EM bank counterparty deteriorates. (4) Self-referential CDS where the protected name is correlated with the protection seller's own credit.

- **Q**: How is WWR modelled?  
  **A**: (1) **Copulas** — link marginal default time and marginal exposure via a joint copula (Gaussian, $t$, Clayton). Most common practitioner approach. (2) **Stochastic-intensity** models where $\lambda_t = f(\text{risk factors})$ — most realistic; computationally heavy. (3) **Stressed scenarios** — compute CVA under joint stress, take the larger number; simple and conservative, regulatorily acceptable.

- **Q**: Right-way risk?  
  **A**: Beneficial correlation: exposure *decreases* when counterparty PD increases. Examples: cleared trades with margin call (margin rises when CCP deteriorates), bank holding government bonds as collateral on a derivative with a corporate counterparty whose credit deteriorates with the same factors as the bond price. Reduces CVA — but rarer than WWR in practice.

- **Q**: Regulatory treatment of WWR?  
  **A**: Basel-style frameworks distinguish **general WWR** (broad market correlation between exposure and credit) from **specific WWR** (direct legal/economic linkage, e.g., trades with the obligor's affiliates, trades referencing the counterparty itself). Specific WWR usually requires conservative treatment (e.g., assume default at $t = 0$ for capital purposes). General WWR may require stressed-scenario add-ons or model-based treatment. Specific numbers and rules vary by jurisdiction and regime.

- **Q**: How does WWR interact with CSA collateral?  
  **A**: Collateral *reduces* exposure on average, but in a stress scenario where WWR is most acute, collateral may also be impaired (e.g., country $X$ government bonds posted as collateral when country $X$ is in distress). For high-WWR trades, eligible collateral should be selected carefully — uncorrelated to the stress scenario — and stress tests should jointly perturb exposure, default probability, and collateral value.

**Related**: [CVA](#interview-cva-detail), [Copulas](#interview-copulas), [Stress testing](#interview-stress-testing), [Reverse stress testing](#interview-reverse-stress), [Basel](#interview-basel)

---

## 42.f Regulation & Capital

### 42.17 Basel / Market Risk Capital {#interview-basel}

| Field | Value |
| --- | --- |
| Family | Regulation & capital |
| Phase | P7 (Medium) |
| Difficulty | Senior |
| Deep dive | [Ch 29: Basel III Market Risk Framework](ch29_cross_asset_survey.md#basel-iii-market-risk-framework) |

#### The Core Question

Why must banks hold capital at all? Two reasons:

1. **Loss absorption.** Capital is a buffer that absorbs losses before they become depositor / creditor losses, before they trigger insolvency, and before they require taxpayer rescue.
2. **Risk-adjusted incentive alignment.** Holding capital is costly (capital has a return requirement), so a capital framework that ties capital to risk pushes banks to be honest about the riskiness of trades.

The Basel framework — Basel II (2004), Basel 2.5 (2010 patch), Basel III (2010, in transition through the 2020s), and FRTB (within Basel III) — translates **risk measures** into **capital requirements** through formulas that aggregate market, credit, and operational risks.

> "How much capital must the firm hold against the risk of losses, and how is that number derived from VaR, ES, stress periods, and supervisory add-ons?"
This interview answer covers the **shape and intent** of the Basel framework. Specific percentages, multipliers, and floors vary by jurisdiction, regime, and over time — *cite the framework and the principle, defer specific numbers to current rule text*.

---

#### The Three Pillars (Mental Map)

Basel organises bank regulation into three pillars:

| Pillar | Topic | What it requires |
| --- | --- | --- |
| **Pillar 1** | Minimum capital requirements | Formulas for credit, market, operational risk capital |
| **Pillar 2** | Supervisory review | Banks' internal capital adequacy assessment + regulator review |
| **Pillar 3** | Market discipline | Public disclosure of risk metrics and capital positions |

Pillar 1 is where the *quant content* lives — VaR, ES, stress periods, all feed into Pillar 1 formulas. Pillar 2 is where supervisory add-ons live (e.g., management buffer for risks not in Pillar 1). Pillar 3 is the disclosure layer.

---

#### Capital Components (RWA Framework)

The headline calculation is the **Capital Ratio**:

$$\text{Capital Ratio} = \frac{\text{Eligible Capital}}{\text{Risk-Weighted Assets (RWA)}}$$

with minimum thresholds (e.g., total capital ratio $\ge$ 8% historically, with various Basel III buffers stacked on top — capital conservation buffer, countercyclical buffer, G-SIB / D-SIB buffers).

**Risk-Weighted Assets** = sum of three components:

- **Credit risk RWA** — loans, derivatives, securities. Computed via Standardised Approach (prescribed risk weights) or Internal Ratings-Based (IRB) approach (own PD/LGD models).
- **Market risk RWA** — trading book exposures. Computed via Standardised Approach (FRTB SA) or Internal Models Approach (FRTB IMA, ES-based).
- **Operational risk RWA** — losses from fraud, system failures, etc. Standardised Measurement Approach (SMA) under Basel III.

The 8% minimum applied to RWA gives the minimum capital. Real-world capital ratios run higher (10–20%) due to buffers and Pillar 2 add-ons.

---

#### Where VaR / ES Plug In

Market risk capital under Basel II–2.5 was VaR-based:

$$\text{Market Risk Capital} = m_c \cdot \mathrm{VaR}_{99\\%, 10d} + m_s \cdot \mathrm{sVaR}_{99\\%, 10d} + \text{specific add-ons},$$

where $m_c, m_s$ are multipliers (typically 3, but raised to up to 4 under traffic-light backtesting performance), and **sVaR** (stressed VaR) is calibrated to a stress period.

Under FRTB (next question), VaR is replaced by 97.5% Expected Shortfall with liquidity-horizon scaling. The intent is the same — convert a tail-risk metric into a capital number — but the metric itself is more conservative and tail-aware.

---

#### Why a Multiplier on VaR?

The "× 3 to 4" multiplier on VaR has been criticised but the rationale is robust:

1. **Model risk.** VaR is a model-dependent number; the multiplier covers the gap between the model's confidence interval and reality.
2. **Pro-cyclicality buffer.** A pure 99%-VaR-based capital number would shrink in calm regimes and balloon in crises. The multiplier dampens this.
3. **Backtesting incentive.** Multiplier scales up if backtest exceptions exceed thresholds — encourages honest model performance.

---

#### Capital Buffers (Basel III Stack)

Beyond minimum capital, Basel III adds a series of buffers intended to be drawn down in stress and refilled in good times:

```
   Total capital = Minimum (e.g. 8%)
                 + Capital Conservation Buffer (~2.5%)
                 + Countercyclical Capital Buffer (0–2.5%, jurisdiction)
                 + G-SIB / D-SIB Surcharge (1–3.5%, for systemically important banks)
                 + Pillar 2 add-on (firm- and risk-specific)
                 + Management buffer
```

Specific percentages are jurisdiction-dependent. The key idea: capital ratios aren't a single number but a stack of layers, each with its own purpose.

---

#### Why This Matters in Practice

- **Pricing.** Capital cost (KVA, 42.12) flows directly from RWA. Trades with high RWA are expensive in capital terms; pricing must include this.
- **Trade selection.** Two economically equivalent hedges can have very different RWA — the lower-RWA option is preferred from the bank's capital perspective.
- **Internal ratings.** IRB models for credit RWA are large internal projects; their approval and ongoing validation is a major model-risk function.
- **Stress capital.** Pillar 2 stress tests (CCAR, EBA) directly drive capital plans and dividend decisions.

---

#### Common Pitfalls

- **Memorising specific percentages.** They change. Cite the framework, name the principle, defer to current rule text.
- **Confusing minimum capital with held capital.** Banks hold materially more than the regulatory minimum; the gap is the management buffer plus Pillar 2 add-ons.
- **Treating Basel as monolithic.** The framework has evolved across Basel II / 2.5 / III / IV (the latter mostly the 2017 final reforms). Implementation timelines vary by jurisdiction.
- **Ignoring the leverage ratio.** Beyond risk-weighted ratios, Basel III introduced a **leverage ratio** (capital / total exposure, regardless of risk weighting) to prevent excessive build-up of low-risk-weight assets. Both ratios bind in different scenarios.
- **Conflating capital with liquidity.** Basel III also has the LCR (Liquidity Coverage Ratio) and NSFR (Net Stable Funding Ratio). These are *liquidity* requirements, separate from capital. Don't mix them up in interviews.

---

#### One-Line Memory Hooks

> Capital = buffer that absorbs losses before depositors / creditors / taxpayers do.
>
> Capital ratio = Capital / RWA. RWA = credit + market + operational risk.
>
> Market risk: VaR-based historically (Basel II–2.5), ES-based under FRTB, with stress periods and multipliers layered in.
>
> Three pillars: minimum capital (Pillar 1), supervisory review (Pillar 2), disclosure (Pillar 3).
---

**Difficulty**: Senior

**Follow-up questions**:

- **Q**: Why is there a multiplier on VaR in market risk capital?  
  **A**: Three reasons. (1) Model risk — the multiplier covers the gap between modelled VaR and worst-case reality. (2) Anti-procyclicality — without a multiplier, capital would shrink in calm regimes and explode in stress; the multiplier dampens. (3) Backtesting incentive — multiplier scales up if exceptions exceed thresholds (traffic-light test), encouraging honest model performance.

- **Q**: What is the Capital Conservation Buffer?  
  **A**: A 2.5% buffer above the minimum capital ratio that, if drawn down, restricts dividend / discretionary payments. Designed to ensure banks rebuild capital during stress before resuming distributions. Required to be funded by Common Equity Tier 1 (CET1) capital.

- **Q**: Difference between Standardised and Internal Ratings-Based credit RWA?  
  **A**: **Standardised** uses prescribed risk weights based on external ratings or asset class (e.g., 100% for unrated corporate, 20% for high-rated bank). **IRB** lets the bank use its own internal models for PD, LGD, EAD — approved by the regulator. IRB is more risk-sensitive but requires extensive validation; some jurisdictions limit IRB use after Basel IV.

- **Q**: What is a leverage ratio, and why does it exist alongside the risk-based ratio?  
  **A**: Leverage ratio = Tier 1 Capital / Total Exposure (no risk weighting). Originally a backstop introduced after the 2008 crisis, when some banks accumulated very large books of low-risk-weight assets (e.g., government bonds, low-default-rate trades) and ended up with massive total exposure but small RWA. The leverage ratio prevents this by capping unweighted exposure regardless of perceived risk.

- **Q**: How does FRTB change market risk capital?  
  **A**: Replaces VaR with ES (97.5%, multiple liquidity horizons) for IMA, introduces NMRF treatment for illiquid factors, requires P&L attribution test alongside backtesting, and imposes a more rigorous trading book / banking book boundary. SA (standardised) is also revised, more risk-sensitive than the old standardised approach. Detailed in 42.18.

**Related**: [FRTB](#interview-frtb), [Stress testing](#interview-stress-testing), [Model Risk Capital](#interview-model-risk-capital), [Model Validation](#interview-model-validation)

---

### 42.18 FRTB {#interview-frtb}

| Field | Value |
| --- | --- |
| Family | Regulation & capital |
| Phase | P7 (Medium) |
| Difficulty | Senior |
| Deep dive | [Ch 29: FRTB Overview](ch29_cross_asset_survey.md#frtb-fundamental-review-of-trading-book) |

#### The Core Question

FRTB (**Fundamental Review of the Trading Book**) is the post-2010 overhaul of the market risk capital regime within Basel III. It replaces the Basel II/2.5 framework that had become widely seen as inadequate after the GFC.

> "How does FRTB change the way market risk is measured, modelled, and capitalised — and what does it require of risk and quant infrastructure?"
The headline answer is "VaR → ES," but FRTB makes at least four substantial changes. Skipping over the details is the most common interview slip on this topic; FRTB is significantly more than a metric swap.

---

#### Five Things FRTB Changes

**(1) ES replaces VaR for capital.** The IMA (Internal Models Approach) uses **97.5% Expected Shortfall** rather than 99% VaR. ES is coherent (subadditive) and tail-aware, fixing two of VaR's three structural problems (42.2). The 97.5% level was chosen so that under Gaussian distributions, ES at 97.5% ≈ VaR at 99% — preserving headline scale during transition.

**(2) Liquidity-horizon scaling.** Risk factors are bucketed by liquidity (10 days for the most liquid, up to 120 days for illiquid). ES is computed for each bucket and aggregated. This punishes illiquid risk factors with longer horizons, which directly increases their capital. The scaling formula:

$$\mathrm{ES} = \sqrt{\mathrm{ES}^2_{T_{10d}} + \sum_j \frac{T_j - T_{j-1}}{T_{10d}} \mathrm{ES}^2_{T_j, j}}$$

(formula has variants; the principle is "more capital for less liquid factors").

**(3) Non-Modellable Risk Factors (NMRF).** A risk factor with insufficient observable price points (typically: less than 24 real prices in a 12-month window, with no gaps over 30 days) is **NMRF**. NMRFs cannot enter the IMA ES engine; they are capitalised separately via a stressed-scenario approach. NMRF capital is typically larger per unit of risk than IMA capital — the regime *intentionally* punishes risk factors with poor data, pushing desks to find better pricing data or hedge out the unobservable factor.

**(4) P&L Attribution test (PLA).** In addition to traditional VaR backtesting, each desk must pass a PLA test (42.5): the risk model's P&L must track the front office's actual P&L, with statistical thresholds (Spearman correlation, KS distance). Failing PLA forces fallback to the (capital-heavier) standardised approach. This is enforcing **model fidelity**, not just statistical accuracy.

**(5) Stricter trading book / banking book boundary.** FRTB tightens the rules on which trades sit in the trading book (capital-treated under FRTB) versus the banking book (other treatments). Reclassifications between books are restricted to prevent capital arbitrage.

---

#### IMA vs SA — Two Approaches

| Approach | Core metric | Granularity | Typical use |
| --- | --- | --- | --- |
| **IMA** (Internal Models) | 97.5% ES, multi-horizon | Desk-by-desk, validated independently | Major dealers with strong model infrastructure |
| **SA** (Standardised) | Sensitivities × prescribed risk weights | Bucketed by risk class | Smaller firms; fallback when IMA fails |

A desk on IMA that fails backtesting or PLA falls back to SA. SA capital is typically **higher** than IMA — a deliberate design choice to incentivise good model maintenance. Desk-level granularity means a single problem desk can fall back to SA without affecting the rest of the firm.

---

#### The IMA ES Capital Formula (Schematic)

The capital number under IMA roughly stacks like this:

```
Capital_IMA = max( ES_recent, ES_recent_avg ) × multiplier
            + NMRF_capital
            + DRC (Default Risk Charge)
            + (PLA / backtest failure penalties)
```

Where:

- **$\mathrm{ES}_{\text{recent}}$** is computed under recent calibration with stress-period overlay.
- **NMRF capital** is computed via stressed scenarios per non-modellable factor.
- **DRC** captures default and migration risk for credit-sensitive instruments (separate from market ES).
- **Multiplier** $\ge 1.5$, scaled up for backtesting/PLA failures.

The overall regime aggregates all of these; specific weights and thresholds are recalibrated periodically by the BCBS.

---

#### NMRF — A Closer Look

The NMRF concept is one of FRTB's most consequential novel features. The procedure:

1. **Modellability test.** For each risk factor, count observed real prices in the trailing 12 months. If < 24 prices or any 30-day gap → NMRF.
2. **Stress shock per NMRF.** A prescribed stressed shock is calibrated per NMRF (e.g., 99% / 1-year stress).
3. **Aggregate NMRF capital.** Stress shocks aggregated across NMRFs with prescribed correlations (often correlations of 0 or 0.6 between certain buckets).
4. **No diversification with the IMA bucket.** NMRF capital is layered on top of IMA ES.

**Effect.** A new exotic exposure with unobservable risk factors (e.g., very long-dated implied vol, exotic correlation) lands in NMRF treatment with materially higher capital than well-observed factors. The intent: push desks toward observable hedges or to source liquidity for the underlying factor.

---

#### Capital Floor

Basel IV (the 2017 final reforms) added a **capital floor** under FRTB: IMA capital cannot fall below a percentage (typically ~72.5% in the long run) of SA capital. This is a backstop against IMA models being aggressively optimised — even a perfectly compliant IMA is bounded from below.

---

#### Why This Matters in Practice

- **Larger market risk capital.** FRTB capital is typically materially higher than Basel II/2.5 capital for the same book — driven mainly by liquidity-horizon scaling and NMRF.
- **Data infrastructure is now a capital lever.** Sourcing more real price observations to keep risk factors modellable directly reduces capital. This has driven major investment in data partnerships, consortium pricing, and academic research.
- **Trade structuring.** Trades using NMRF risk factors are expensive; structures that route exposures through modellable factors are preferred. A real strategic consideration.
- **Model approval cycles.** IMA approval per desk is a substantial regulatory project. Failing PLA can lock a desk out of IMA for an extended period.

---

#### Common Pitfalls

- **"FRTB is just VaR → ES."** It's also liquidity horizons, NMRF, PLA, trading-book boundary. Don't reduce it to one change.
- **Treating NMRF as exotic-only.** Many seemingly liquid markets (long-dated swap spreads, illiquid CDS sectors, emerging-market vols) end up NMRF in practice. The 24-prices-in-12-months threshold is more binding than people expect.
- **Ignoring DRC.** Default Risk Charge is separate from ES and applies to credit-sensitive instruments. Often dominates capital for credit-heavy desks.
- **Forgetting the SA capital floor.** IMA capital is bounded below by ~72.5% (long-run) of SA — the IMA can't drive capital arbitrarily low.
- **Quoting specific multipliers / thresholds.** Recalibrated over time by BCBS and jurisdiction-specific. Cite the principle, defer numbers to current rule text.

---

#### One-Line Memory Hooks

> FRTB = post-2010 overhaul of market-risk capital. Five core changes: ES (not VaR), liquidity horizons, NMRF, PLA test, stricter book boundary.
>
> IMA (model-based, ES at 97.5%) vs SA (standardised, sensitivity-based). SA is fallback; typically higher capital.
>
> NMRF: insufficient real prices → factor capitalised via stressed scenario, materially higher than IMA ES.
>
> PLA test enforces model fidelity (front office P&L vs risk model P&L); failure → SA fallback.
>
> Capital floor: IMA bounded below by ~72.5% of SA (Basel IV addition).
---

**Difficulty**: Senior

**Follow-up questions**:

- **Q**: Expected shortfall vs VaR — why did FRTB make the switch?  
  **A**: ES is coherent (subadditive), tail-aware (averages over tail), and more responsive to extreme losses. VaR fails subadditivity in some cases and is blind to tail severity beyond the quantile. The 97.5% level was chosen to keep the headline number similar to 99% VaR under Gaussian distributions while gaining the better risk properties. (See 42.2 for full discussion.)

- **Q**: How is the liquidity horizon set per risk factor?  
  **A**: Prescribed by FRTB rules, ranging from 10 days for the most liquid factors (large-cap equity, G7 FX) to 120 days for the most illiquid (long-dated correlation, certain commodity volatility). Risk factors are mapped to one of five buckets. Specific assignments can be reset by BCBS periodically.

- **Q**: What is DRC and how is it computed?  
  **A**: **Default Risk Charge** captures default and migration risk for credit-sensitive instruments held in the trading book (corporate bonds, sovereign bonds, credit derivatives). Computed as a 99.9% one-year VaR-like number on default and migration losses, with prescribed PD/LGD per counterparty class. Separate from market risk ES.

- **Q**: What is a "modellable risk factor" in FRTB?  
  **A**: A risk factor with sufficient observable real prices — at least 24 real transaction or committed quote prices in the trailing 12 months, with no gaps longer than 30 days. Modellable factors enter the IMA ES engine. Failure → NMRF treatment.

- **Q**: How does FRTB treat XVA capital?  
  **A**: CVA capital is a **separate** charge under Basel III (introduced in Basel 2.5 and refined under Basel III SA-CVA / BA-CVA). FRTB itself addresses market risk in the trading book; the CVA capital framework runs in parallel with prescribed approaches (standardised, internal models). Specific rules vary across jurisdictions.

**Related**: [Expected shortfall](#interview-cvar), [Basel](#interview-basel), [P&L Explain / PLA](#interview-pl-explain), [Model Validation](#interview-model-validation), [Model Risk Capital](#interview-model-risk-capital)

---

### 42.19 Model Validation {#interview-model-validation}

| Field | Value |
| --- | --- |
| Family | Regulation & capital |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Senior |
| Deep dive | [Ch 27, §27.2: Independent Model Validation](ch27_model_validation_monitoring_governance.md#section-27-2-independent-model-validation), [Ch 27, §27.1.1: SR 11-7 and Regulatory Context](ch27_model_validation_monitoring_governance.md#section-27-1-1-sr-11-7-and-regulatory-context) |

#### The Core Question

A bank uses dozens or hundreds of models for pricing, risk, and capital. Some are wrong. Some are right under one regime and wrong under another. Some have implementation bugs. Some are calibrated to data the developer shouldn't trust. Without a structural process to **catch the wrong models before they cause real losses**, model failures hide until they manifest in P&L or in regulatory censure.

> "How does a bank systematically check, challenge, and re-check its models — independently of the people who built and use them?"
That is **model validation**. The standard regulatory framing in the US is the **SR 11-7 / OCC 2011-12** guidance, which sets out the now-canonical "three lines of defense" structure. Other jurisdictions (UK PRA SS1/23, ECB TRIM/IMI, MAS, HKMA) have their own variants on the same theme.

---

#### Three Lines of Defense

```
   L1: Front office / model developers
       └── Own the model. Build it, calibrate it, use it.
   
   L2: Independent model validation function
       └── Challenge the model. Different staff from L1.
           Reports findings to senior management.
   
   L3: Internal audit
       └── Audits the framework itself. Independent of L1 and L2.
           Tests that L2 is doing its job.
```

The structural separation matters: **L2 cannot report into L1**. If the people who validate the model report up to the people who built it, the validation will be diluted by political pressure. SR 11-7 explicitly requires the function to be independent.

---

#### Standard Validation Scope (SR 11-7 Framing)

A validator's review of any model typically covers **four pillars**:

**(1) Conceptual soundness.** Are the assumptions, equations, and parameter choices defensible?
   - Is the math right and appropriate for the use?
   - Are the assumptions stated and reasonable?
   - Is the calibration objective sensible?
   - Are the data inputs reliable and appropriate?

**(2) Outcomes analysis.** Does the model perform in practice?
   - Backtesting against historical data.
   - Benchmarking against alternative models or market consensus.
   - Stress and sensitivity testing — does the model give sensible answers under extreme inputs?

**(3) Implementation verification.** Does the code match the math?
   - Code review by qualified validator.
   - Unit and integration tests, especially edge cases.
   - Numerical stability — convergence of MC, stability of PDE schemes, behaviour at parameter boundaries.
   - Reproducibility — does the same input give the same output?

**(4) Ongoing monitoring.** How is the model performing in production?
   - Parameter stability over time.
   - Fit-quality / residual structure.
   - P&L attribution and unexplained.
   - Performance degradation triggers.

Each pillar produces specific findings, rated by severity (typically high / medium / low or 1–4 scales). Findings drive **remediation plans** with deadlines; re-validation tests that the remediation worked.

---

#### The Lifecycle of a Model

```
   [develop] → [pre-deployment validation] → [deploy] → [ongoing monitoring]
                          │                                       │
                          └──── findings → remediation ───────────┘
                          
   periodically: [revalidation] (annual / tier-driven schedule)
```

Most firms classify models into **tiers** (e.g., 1–4) based on their importance and risk:

- **Tier 1** — large P&L impact, regulatory capital implications. Annual full revalidation, deep scrutiny.
- **Tier 4** — limited use, low impact. Lighter validation cycle.

---

#### Validation vs Ongoing Monitoring — Different Roles

| Function | Cadence | Performed by | Purpose |
| --- | --- | --- | --- |
| **Validation** | Pre-deployment + periodic | Independent L2 function | Formal, deep review with documented findings |
| **Monitoring** | Continuous | Front office / risk function | Detect performance degradation, alert on drift |

Validation **sets the bar**; monitoring **tells you when it has been crossed**. They are complementary; missing either creates risk.

---

#### Model Risk Tier Examples (Illustrative)

| Tier | Examples | Validation cadence |
| --- | --- | --- |
| 1 | Capital model (FRTB IMA), CCAR stress engine, primary pricing models | Annual + on material change |
| 2 | Secondary pricing models, calibration tools, XVA engines | Biennial + on change |
| 3 | Tools used for analysis but not direct P&L | Triennial |
| 4 | One-off scripts, internal dashboards | Pre-use review only |

Real-world tier definitions are firm-specific and reviewed by validators / regulators. The principle: validation effort scales with model risk impact.

---

#### Validating XVA / CCR Models — A Special Case

Model validation for CVA, DVA, FVA, exposure engines is harder than for vanilla pricing because **observable outcomes are rare**:

- **Defaults are sparse** — you can't backtest CVA against realized losses for any single counterparty.
- **Counterparty-level data** is limited (one counterparty = one outcome).
- **Long horizons** mean validation has to wait years for outcome data on long-dated trades.

**Validator workarounds:**

- **Validate components separately.** Even if CVA itself can't be backtested, EPE profiles can be validated against realized MtM ladders. Credit curves can be validated against market CDS quotes.
- **Benchmark against alternative models.** Run multiple CVA engines on the same trade; reconcile differences.
- **P&L Explain.** CVA daily P&L should match risk-driven sensitivity decomposition.
- **Stress sensitivities.** Stress credit spreads, market factors, joint shocks; check sensitivities behave sensibly.

The principle: when direct outcomes are unavailable, validate the **mechanism** — every input and intermediate calculation that builds up to the headline number.

---

#### Why This Matters in Practice

- **Regulatory.** SR 11-7 is the explicit US framework; equivalent guidance binds banks worldwide. Non-compliance = capital add-ons, restrictions on activities.
- **Operational risk reduction.** Catching model errors before they cause losses is genuinely the point — well-validated banks have fewer P&L surprises from model failures.
- **Capital efficiency.** Failed validations can lock a desk out of internal-models capital treatment, forcing fallback to more expensive standardised approaches (FRTB, IRB, etc.).
- **Trust and disclosure.** Validation reports feed Pillar 3 disclosure, board reporting, regulator dialogue. Transparent validation builds institutional trust.

---

#### Common Pitfalls

- **L2 not actually independent.** If L2 staff report into the same chain as L1, the framework is structurally compromised. Real banks have had to reorganise validation functions to fix this.
- **Validation as box-ticking.** A validator who only checks formatting and naming conventions misses the model's substantive risk. Effective validation requires technical depth.
- **Stale validation.** A model validated 5 years ago may not still be valid in current market regime. Revalidation cadence must be enforced.
- **Treating monitoring and validation as the same.** Different functions; both needed.
- **Over-relying on backtesting for rare-event models.** XVA, operational risk, tail VaR: direct backtesting is low-signal. Need component validation.

---

#### One-Line Memory Hooks

> Model validation = independent challenge of pricing / risk / capital models, separate from the developers and users.
>
> Three lines of defense: L1 develops, L2 validates, L3 audits the framework.
>
> Four pillars: conceptual soundness, outcomes analysis, implementation verification, ongoing monitoring.
>
> SR 11-7 (US) is the canonical regulatory framework; equivalents exist in UK (PRA), EU (ECB), Asia (MAS / HKMA).
>
> XVA validation is hard (rare outcomes); validate components when direct outcome backtest is infeasible.
---

**Difficulty**: Senior

**Follow-up questions**:

- **Q**: VaR backtesting traffic-light test — how does it work?  
  **A**: Count days in a 250-day trailing window where realized loss exceeded predicted 99% VaR. Buckets are policy-dependent (commonly: ≤ 4 exceptions = green; 5–9 = yellow; ≥ 10 = red). Yellow / red triggers an increase in the regulatory multiplier on VaR capital; red can prompt regulator escalation. The intent: penalise model under-statement of risk via larger capital.

- **Q**: How is model validation different from internal audit?  
  **A**: **L2 (validation)** is a *technical* challenge: do the math, code, and outcomes hold up to scrutiny? **L3 (internal audit)** is a *process* check: is the validation function itself doing its job — covering all required models, on schedule, with sufficient depth, with findings being closed? L3 audits L2; doesn't replace it.

- **Q**: How do you validate a model where outcomes are rare (e.g., CVA with rare defaults)?  
  **A**: Validate the **components**: (1) exposure profiles against realized MtM; (2) calibration of credit curves against market CDS; (3) sensitivities to market shocks; (4) P&L attribution between days. The headline number (CVA itself) can't be backtested; the building blocks can. Combine with alternative-model benchmarking and stress-sensitivity tests.

- **Q**: What is SR 11-7?  
  **A**: US Federal Reserve / OCC supervisory guidance on model risk management (2011). Defines the three-lines-of-defense structure, requires independent validation, sets out the four-pillar scope. The most widely referenced regulatory framework on model validation; serves as a template even where it doesn't legally apply.

- **Q**: What happens if a model fails validation?  
  **A**: Depends on severity. Minor findings → remediation plan with deadline. Major findings → model use restricted (e.g., must use a more conservative reserve, or must use the standardised approach instead of internal model). Severe failures → model use suspended pending complete redevelopment. The validator's findings drive the action; senior management and regulators are informed for material findings.

**Related**: [P&L Attribution](#interview-pl-explain), [Model Risk Capital](#interview-model-risk-capital), [FRTB](#interview-frtb), [Basel](#interview-basel)

---

### 42.20 Model Risk Capital {#interview-model-risk-capital}

| Field | Value |
| --- | --- |
| Family | Regulation & capital |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Senior |
| Deep dive | [Ch 27, §27.7.2: Model Uncertainty Quantification](ch27_model_validation_monitoring_governance.md#section-27-7-2-model-uncertainty-quantification), [Ch 29: Basel III Market Risk Framework](ch29_cross_asset_survey.md#basel-iii-market-risk-framework) |

#### The Core Question

The pricing model gives a number. Validation has signed off — math is sound, code matches math, calibration is reasonable. **But the model is still a model.** It rests on assumptions that may be wrong, parameter choices that may shift in the next regime, calibrations to noisy market data that were stale within hours.

> "How does a firm hold capital — and book reserves — against the possibility that its **own models** are wrong, even after validation has passed?"
This is **model risk capital** (and the closely related **model reserve**). They are *separate* from market risk, credit risk, and operational risk capital — a distinct buffer earmarked for the moment when a model error materialises in P&L.

The economic logic: if a model's output is genuinely uncertain (parameter uncertainty + structural uncertainty), the price has a *spread*, not a point. Honest accounting recognises this spread by holding a portion of the spread back from P&L (as a reserve) and / or capital (as a buffer).

---

#### Two Mechanisms — Reserve and Capital Add-On

Model risk shows up in two distinct, complementary ways:

**(1) Model reserve (P&L holdback / Valuation Adjustment).** A balance-sheet reserve that holds back a fraction of model-priced P&L equal to a confidence band around the price. Released only as the position is exited or the uncertainty resolves.

**(2) Capital add-on.** Additional regulatory or internal capital held against models that are riskier — failed validation thresholds, NMRF treatment under FRTB, high-tier models in the firm inventory.

```
Model uncertainty:

   ┌───────────────────────────────────────────┐
   │     P&L              Capital              │
   │                                           │
   │     Model reserve   Capital add-on        │
   │     (held back)     (capital buffer)      │
   │                                           │
   │     Eats into       Eats into             │
   │     reported P&L    return on equity      │
   │                                           │
   │     Released on     Released only on      │
   │     position exit   regime / model change │
   └───────────────────────────────────────────┘
```

Both consume firm resources. They reflect the reality that a single point estimate from a model is an *expected value* — the *uncertainty around it* deserves explicit accounting.

---

#### Sources of Model Risk

Where does the uncertainty actually come from? Three layers:

**(1) Parameter uncertainty.** Calibration to noisy market data → calibrated parameters have confidence intervals. Reprice with parameters bootstrapped from the same calibration objective; the spread of repriced values is the parameter uncertainty.

**(2) Structural uncertainty.** Different equally-defensible models give different prices. SABR vs SVI for a vol surface; Heston vs local-stochastic vol; Merton vs Bates for jump-diffusion. Spread between alternative models = structural uncertainty.

**(3) Implementation uncertainty.** Numerical method choices (Monte Carlo seed, PDE grid resolution, FFT damping) introduce small but real noise. Usually small but documented.

Total model uncertainty stacks these (often in quadrature): $\sqrt{\sigma^2_{\text{param}} + \sigma^2_{\text{struct}} + \sigma^2_{\text{impl}}}$.

---

#### Sizing the Model Reserve — A Practitioner Workflow

Standard recipe used at major dealers:

1. **Bootstrap calibration parameters.** Resample (or bid–ask-perturb) calibration inputs; rerun the calibration objective; collect the distribution of calibrated parameters.
2. **Reprice the trade.** For each bootstrapped parameter set, reprice the trade. Get a distribution of trade values.
3. **Take a confidence interval.** Standard choice: mean ± 1 stdev, or 5%–95% percentile, of the repriced distribution. The width of the interval is the **parameter-uncertainty band**.
4. **Add structural uncertainty.** Reprice using an alternative defensible model (e.g., Heston vs SABR for a vol product). Add this spread in quadrature with parameter uncertainty.
5. **Reserve a policy-dependent fraction.** The full band is conservative; a typical policy is to reserve a percentage (e.g., 25–50%) of the band, balancing prudence against P&L impact.

**Sanity check:** if model uncertainty exceeds bid–ask, the reserve is doing real work. If bid–ask dominates, model reserve is a small layer on top of liquidity reserve.

---

#### Capital Add-On — How NMRF Plays Out

Under FRTB-style internal-model rules, a risk factor with insufficient observable prices is classified as **Non-Modellable Risk Factor (NMRF)**. NMRFs are capitalised via a **stressed-scenario approach** rather than the IMA ES engine — the stress shock is calibrated more conservatively, and the capital is layered on top of IMA capital with limited diversification credit.

**Effect.** A trade with a small modellable component and a large NMRF component carries materially more capital than its IMA-only equivalent. This:

- **Disincentivises** trades using factors that aren't well-priced.
- **Incentivises** investing in better data sources for risk factors (consortium pricing, industry data partnerships).
- **Routes** structurally exotic exposures into hedge structures that translate them into modellable factors.

NMRF capital is one of the practical ways FRTB pushes the industry toward more transparent, observable factor markets.

---

#### Worked Example — Model Reserve on an Exotic Vol Trade

Long a 3Y barrier option, calibrated under the local-stochastic vol model. Notional USD 50M. Calibrated price: USD 1.2M.

**Step 1 — Bootstrap calibration.** Resample the calibration grid (vol surface points) within bid–ask 100 times. Rerun the LSV calibration on each resample. Collect distribution of calibrated parameters.

**Step 2 — Reprice trade.** For each of the 100 parameter sets, reprice the barrier. Get 100 trade values.

**Step 3 — Distribution.**

```
Trade value distribution (100 resamples):

  Mean:           USD 1,200,000
  Median:         USD 1,180,000
  5%–95%:         USD 1,050,000 to USD 1,380,000
  Mean ± 1 stdev: USD 1,100,000 to USD 1,300,000
  Bid-ask:        USD 1,150,000 to USD 1,250,000 (illustrative)
```

**Step 4 — Add structural uncertainty.** Reprice under a comparable model (Bates with calibrated jumps). Difference: USD 80K.

**Total model uncertainty band:** ~USD 200K (parameter) + USD 80K (structural) ≈ **USD 220K** in quadrature, comparable to the USD 100K bid–ask half-spread.

**Step 5 — Reserve.** Firm policy: 25% of model band → reserve = USD 55K against this trade.

This reserve sits on the balance sheet; it's released as the trade is unwound or hedged out. It is a real cost; it makes model-risk-prone trades less attractive — exactly the intent.

---

#### Model Reserve vs Bid–Ask vs Other Reserves

| Reserve type | Reflects | Releases on |
| --- | --- | --- |
| **Bid–ask** | Liquidity; cost of unwinding | Trade exit |
| **Model reserve** | Unresolvable model uncertainty | Trade exit + model regime resolution |
| **Liquidity reserve** | Funding / balance-sheet liquidity premium | Cash flow / liquidation event |
| **Concentration reserve** | Position-size risk (one-way book) | Diversification / hedging |

For liquid products: bid–ask dominates; model reserve is a small overlay. For illiquid exotics: model reserve dominates; bid–ask may be negligible because no real market exists.

---

#### Why This Matters in Practice

- **Honest accounting.** Without a model reserve, P&L overstates the realisable value of model-uncertain trades — a P&L mark-to-fantasy that has historically caused major losses (e.g., gas-storage overvalue cases, structured-credit miscalibration).
- **Capital efficiency.** Larger reserves reduce ROE; smaller reserves understate risk. Firm-level discipline balances these.
- **Trade selection.** Trades with high model risk (highly exotic, sparse pricing data, sensitivity to unobservable factors) carry larger reserves; their attractiveness drops.
- **Validation feedback loop.** Model reserves are sized partly based on validation findings. A model with major findings → larger reserve. This creates aligned incentives between validators and businesses.

---

#### Common Pitfalls

- **Bootstrap with naïve resampling.** Resample within calibration noise, not arbitrary perturbations. Bid–ask-perturbed inputs (more conservative) give wider bands.
- **Ignoring structural uncertainty.** Parameter uncertainty alone misses the case where the *form* of the model is wrong, not just the parameters.
- **Releasing reserves opportunistically.** Reserves are sized for unresolved uncertainty. Release should be tied to events (trade exit, hedge realisation) — not to "the position is up, we don't need it anymore."
- **Treating reserves as P&L deferral.** They are *not* P&L deferral; they are recognition of *current* uncertainty. Different accounting treatment.
- **Quoting specific Basel / FRTB add-on percentages.** They vary by jurisdiction and recalibration cycle. Cite the principle, defer the number.

---

#### One-Line Memory Hooks

> Model risk capital = buffer for model errors that validation didn't catch.
>
> Two mechanisms: model reserve (P&L holdback) + capital add-on (regulatory buffer).
>
> Three sources of uncertainty: parameter, structural, implementation. Total stacks in quadrature.
>
> NMRF in FRTB → stressed-scenario capital, materially higher than IMA. Disincentivises poor-data risk factors.
>
> Sizing: bootstrap parameters, reprice, take confidence band, reserve a policy-dependent fraction.
---

**Difficulty**: Senior

**Follow-up questions**:

- **Q**: How do you size a model reserve in practice?  
  **A**: Standard workflow: bootstrap (or bid-ask-perturb) calibration inputs; rerun calibration on each sample; reprice the trade; take a confidence interval (e.g., mean ± 1 stdev, or 5–95% percentile); reserve a policy-dependent fraction of the band. Add structural uncertainty by repricing under an alternative defensible model and combining in quadrature. Sanity-check against bid-ask: if model uncertainty exceeds bid-ask, the reserve is doing real work.

- **Q**: What is NMRF (Non-Modellable Risk Factor) capital add-on?  
  **A**: Under FRTB IMA, a risk factor without sufficient observable price points (typically < 24 in 12 months, or any 30-day data gap) is classified NMRF. It is removed from the IMA ES engine and capitalised via a prescribed stressed-scenario approach. Per-unit-risk capital is larger than the modelled bucket — intentional, to push desks toward better data or hedging out the unobservable factor.

- **Q**: Model reserve vs bid–ask spread — same thing?  
  **A**: No. **Bid–ask** reflects market liquidity (cost of unwinding now). **Model reserve** reflects unresolvable disagreement between equally-defensible model parameterisations. On liquid products, bid–ask usually dominates and model reserve is a small overlay. On illiquid exotics, model reserve dominates because there is no real market to provide a bid–ask. Both should be reported separately for transparency.

- **Q**: How does model risk capital interact with model validation?  
  **A**: Validation findings feed reserve sizing — a model with significant findings carries a larger reserve until the findings are resolved. This creates an internal feedback: businesses are incentivised to remediate validation issues quickly because the reserve costs P&L. Conversely, a clean validation report supports a smaller reserve. Senior model risk committees typically own this calibration policy.

**Related**: [Model Validation](#interview-model-validation), [FRTB](#interview-frtb), [Basel](#interview-basel), [SIMM](#interview-simm)

---

### 42.21 SIMM (Standard Initial Margin Model) {#interview-simm}

| Field | Value |
| --- | --- |
| Family | Regulation & capital |
| Phase | P10 (Senior depth — study last) |
| Difficulty | Senior |
| Deep dive | [Ch 29, §29.7: SIMM (Standard Initial Margin Model)](ch29_cross_asset_survey.md#simm-standard-initial-margin-model) |

#### The Core Question

After the 2008 crisis, regulators required that **uncleared bilateral OTC derivatives** between in-scope financial entities exchange **initial margin (IM)** — a margin posting that protects each side against the close-out cost of a counterparty default during the margin period of risk (typically 10 business days).

How do you compute that IM? Each side could use its own VaR-like model — but then the *amounts* the two sides compute would disagree, leading to disputes and operational drag.

> "How does the industry agree on a single, standardised, sensitivity-based way to compute IM that both counterparties can implement consistently?"
The answer is **SIMM** (Standard Initial Margin Model) — published by ISDA, recalibrated annually, used by all major dealers and large buy-side counterparties for uncleared bilateral IM under the post-2008 IM rules.

Two big design choices to remember:

1. **Sensitivity-based, not scenario-based.** Desks deliver delta, vega, and curvature sensitivities; SIMM applies prescribed risk weights and correlations to aggregate them.
2. **10-day margin period of risk (MPoR).** Risk weights are scaled to a 10-day-equivalent shock, typically by $\sqrt{10}$ from a 1-day move under Gaussian assumptions.

---

#### Why Sensitivity-Based?

Two reasons SIMM was designed this way rather than scenario-based:

- **Operational consistency.** Sensitivities are well-defined per ISDA's prescribed risk-factor definition. Two firms applying SIMM to the same trade get the *same* IM number — no disputes, no settlement breaks.
- **Computational tractability.** Sensitivities are quick to compute and aggregate; scenario-based IM would require full revaluation for each scenario at each counterparty, which is operationally heavy across hundreds of bilateral relationships.

The trade-off: **sensitivity-based methods can miss tail nonlinearity** that a scenario-based VaR or ES would capture. SIMM addresses this with a **curvature** add-on (capturing convexity beyond delta-vega), but the model is fundamentally a Taylor-expansion approximation.

---

#### The SIMM Aggregation Structure

Per risk class (rates, credit, equity, FX, commodity, qualifying/non-qualifying), SIMM aggregates:

$$\mathrm{IM}_{\text{class}} = \sqrt{\mathrm{IM}_{\text{delta}}^2 + \mathrm{IM}_{\text{vega}}^2 + \mathrm{IM}_{\text{curv}}^2 + \cdots},$$

with cross-bucket correlations within each class. Total IM is then aggregated across risk classes:

$$\mathrm{IM}_{\text{total}} = \sqrt{\sum_c \mathrm{IM}_c^2 + \sum_{c \ne c'} \rho_{cc'}   \mathrm{IM}_c \mathrm{IM}_{c'}},$$

with prescribed cross-class correlations $\rho_{cc'}$ (often conservatively low, in the 0–0.3 range).

**Reading.** IM is a **square-root-of-sum-of-squares** aggregation across risk types, with limited diversification credit. The structure is intentionally conservative: real-world correlations vary, but SIMM treats them as fixed and conservative to prevent gaming.

---

#### Risk Classes and Their Drivers

| Risk class | Inputs | Typical dominant driver |
| --- | --- | --- |
| **Interest Rate** | Bucketed delta + vega per tenor | Long-dated swaption books → vega; long-dated swaps → delta |
| **Credit Qualifying** | Spread delta + vega | CDS books, CDS index, structured credit |
| **Credit Non-Qualifying** | Same as above for less liquid names | Idiosyncratic single-name CDS |
| **Equity** | Delta + vega + curvature per name | Equity options portfolios; vega often dominates |
| **FX** | Delta + vega per pair | FX options books |
| **Commodity** | Delta + vega per commodity | Commodity options / forwards |

Within each class, **buckets** further granularise (e.g., IR by currency and tenor; equity by region / sector). Risk weights and correlations are bucket-specific.

---

#### Curvature — Capturing Convexity

Beyond delta and vega, SIMM includes a **curvature** charge that captures the second-order P&L term. For an option:

$$\mathrm{Curvature\ Charge} \approx \tfrac{1}{2} |\Gamma| \cdot (\text{shock})^2 \cdot \mathrm{Risk\ Weight}.$$

The shock magnitude is calibrated by ISDA. The curvature charge applies on top of delta — *not* as a substitute. For OTM equity options with high gamma, curvature can be a meaningful fraction of total IM.

This is SIMM's nod to nonlinearity within a sensitivity-based framework.

---

#### Worked Example — Equity Options Book

A bilateral equity options portfolio with the following sensitivities (illustrative):

| Greek | Magnitude |
| --- | --- |
| Equity delta | USD 5M |
| Equity vega | USD 20M (per 1% vol move) |
| Equity gamma (curvature shock) | USD 1.5M |

Suppose the SIMM risk weights for the relevant bucket are: delta 30%, vega 40%, curvature 100% (illustrative — actual numbers from ISDA recalibration).

**Per-Greek IM** (using risk weights $w_\Delta = 0.30$, $w_{\mathcal V} = 0.40$, $w_{\text{curv}} = 1.00$ as decimals to keep math clean):

$$\mathrm{IM}_{\text{delta}} = 0.30 \times 5\text{M} = 1.5\text{M}.$$

$$\mathrm{IM}_{\text{vega}} = 0.40 \times 20\text{M} = 8.0\text{M}.$$

$$\mathrm{IM}_{\text{curv}} = 1.00 \times 1.5\text{M} = 1.5\text{M}.$$

**Aggregate within equity class** (assuming zero cross-correlation between Greeks for simplicity):

$$\mathrm{IM}_{\text{equity}} = \sqrt{1.5^2 + 8.0^2 + 1.5^2} = \sqrt{2.25 + 64 + 2.25} = \sqrt{68.5} \approx 8.3\text{M}.$$

**Reading.** Vega dominates the equity-class IM. For options books, this is typical — vega is usually the largest single contributor, ahead of delta and curvature.

---

#### Annual Recalibration

ISDA recalibrates SIMM **annually** against a historical stress period. Risk weights and correlations are reset based on the latest data. **Effect:** SIMM levels drift through the cycle — they are higher during periods of recent volatility, lower in calm regimes.

For trade-life management, this means **MVA** (Margin Valuation Adjustment, the cost of funding posted IM over the trade life) has a stochastic time-series component driven by ISDA's annual decisions, in addition to the trade-specific drift.

---

#### Why This Matters in Practice

- **MVA.** Posted IM must be funded somewhere; the funding cost over the trade life is **MVA**. For long-dated uncleared OTC, MVA can dominate other XVAs. Reducing SIMM directly reduces MVA.
- **Trade selection.** Cleared trades use CCP margin (often via SPAN or similar scenario models) instead of SIMM. For trades that can clear, the choice between bilateral SIMM and CCP margin is a real economic consideration.
- **Hedging.** Adding hedges that reduce vega (the typical SIMM-dominant Greek) can reduce IM more than just delta-hedging. SIMM-aware hedging is its own discipline.
- **Operational consistency.** SIMM disputes between counterparties are dramatically lower than they would be under firm-specific models. This is the real value of standardisation.

---

#### Common Pitfalls

- **Forgetting the curvature charge.** Delta + vega only is incomplete; curvature can be a meaningful add-on for OTM options.
- **Quoting specific risk-weight numbers.** They are recalibrated annually; cite ISDA's current methodology document for live numbers.
- **Treating SIMM and SPAN interchangeably.** Both compute initial margin, but very differently — SIMM is sensitivity-based for uncleared bilateral; SPAN is scenario-based for cleared exchange.
- **Underestimating the cross-class diversification limits.** SIMM correlations across risk classes are intentionally conservative. Don't expect strong diversification credit between (say) FX and commodity buckets.
- **Static MVA pricing.** MVA depends on the *future* SIMM evolution, which depends on annual recalibration. Static SIMM-equals-current-IM assumptions miss the cyclical drift.

---

#### One-Line Memory Hooks

> SIMM = ISDA Standard Initial Margin Model: sensitivity-based, 10-day MPoR, recalibrated annually.
>
> Inputs: delta, vega, curvature per risk class. Aggregation: square-root of sum of squares + cross-class correlations.
>
> For equity options books, vega usually dominates SIMM IM.
>
> Posted SIMM has a funding cost = MVA. Reducing SIMM (via clearing, netting, vega hedges) reduces MVA.
---

**Difficulty**: Senior

**Follow-up questions**:

- **Q**: SIMM vs SPAN?  
  **A**: **SIMM** — sensitivity-based, ISDA-published, used for uncleared bilateral OTC. **SPAN** — scenario-based (CME-style), used by exchange CCPs for cleared futures/options. SIMM tends to be lower per-instrument because sensitivity aggregation gives some implicit diversification; SPAN can be higher per-instrument but lower at portfolio level due to multilateral netting at the CCP. Trade-by-trade comparison depends on the specific book.

- **Q**: Why does SIMM matter for XVA?  
  **A**: Posted IM is funded over the trade life — funding cost = **MVA** (Margin Valuation Adjustment). For long-dated bilateral derivatives, MVA can dominate the rest of XVA. Reducing SIMM (centrally clearing where eligible, netting within counterparty, hedging vega exposures) directly reduces MVA.

- **Q**: How can a desk reduce SIMM?  
  **A**: (1) **Centrally clear** where eligible — CCP margin replaces SIMM; portfolio-level netting at the CCP often gives lower aggregate margin. (2) **Net within counterparty** — SIMM has bucket-level offsets but limited cross-class credit; same-counterparty netting helps. (3) **Reduce vega** — short-dated, deeply ITM/OTM, or hedged-vega trades carry lower vega IM, which is usually the dominant SIMM bucket. (4) **Use less SIMM-intensive structures** — replace exotic OTC with equivalent listed exposure where possible.

- **Q**: Why is SIMM sensitivity-based rather than scenario-based?  
  **A**: Operational consistency between counterparties (same sensitivities → same IM, no disputes) and computational tractability (sensitivities are fast to aggregate; scenarios require full revaluation). Trade-off: sensitivity methods can miss tail nonlinearity. Curvature charge addresses this partially within the sensitivity framework.

- **Q**: What changes annually in SIMM?  
  **A**: ISDA recalibrates risk weights and correlations against the latest historical stress period. Bucket structure may also change as new risk-class subdivisions are introduced. Effect: SIMM levels drift through the cycle — higher after recent volatility, lower in calm regimes — independent of the underlying portfolio.

**Related**: [XVA](#interview-xva), [FRTB](#interview-frtb), [Basel](#interview-basel), [Model Risk Capital](#interview-model-risk-capital), [CVA](#interview-cva-detail)

---

## References

- ISDA, "ISDA SIMM: Standard Initial Margin Model" (industry methodology document; recalibrated annually).
- Basel Committee on Banking Supervision, "Minimum capital requirements for market risk" (FRTB framework, 2019 revision and subsequent updates).
- Federal Reserve / OCC, SR 11-7 / OCC Bulletin 2011-12, "Supervisory Guidance on Model Risk Management".
- Gregory, J., *The xVA Challenge*, 4th ed., Wiley.
- Glasserman, P., *Monte Carlo Methods in Financial Engineering*, Springer (jump-diffusion VaR, MC variance-reduction for tail estimation).

---

**End of Chapter 42**

---

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 41](ch41_interview_american_exotics.md) | [Ch 33 Index](ch33_interview_index.md) | [Ch 43 →](ch43_interview_rates_cross_asset_desk.md)
