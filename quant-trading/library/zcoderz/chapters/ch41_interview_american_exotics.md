# Chapter 41: Interview Index — American & Exotic Options

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 40](ch40_interview_calibration_production.md) | [Ch 33 Index](ch33_interview_index.md) | [Ch 42 →](ch42_interview_risk_jumps_xva.md)

---

## Fast Path (Read This First)

- **Phone screen prep**: §41.a American (early exercise, LSM, parity breakdown) — these three carry the bulk of American-options interview weight.
- **Path-dependent block (§41.b)**: Barriers and Asians come up in 60–70% of exotic-options screens; lookback and forward-start are rarer but well-defined "know-the-trick" topics.
- **Multi-asset block (§41.c)**: Margrabe (exchange) and quanto adjustments are textbook results desks expect in one breath.
- **Discrete-feature block (§41.d)**: Digitals are the canonical "infinite gamma at strike" example — pair with pin risk (ch36) when prompted.
- Treat difficulty labels and "% of interviews" as heuristics, not measured statistics.

---

## Overview

This chapter covers the American & exotic-options interview topics. Each entry carries the same **60-second answer / board sketch / deep-dive** structure, plus a per-question metadata block tagging Phase and Difficulty.

Sub-sections are organized for interview reading order:

- **(a) American** — early-exercise economics, optimal-stopping boundary, LSM, parity breakdown.
- **(b) Path-dependent** — barriers, Asian, lookback, forward start.
- **(c) Multi-asset** — compound, exchange (Margrabe), quanto.
- **(d) Discrete features** — digital / binary.

Within each sub-section, entries are ordered by Phase (ascending), then Difficulty (Junior → Senior).

---

## 41.a American

<a id="interview-american"></a>
### 41.1 American Option Early Exercise & Boundary {#interview-american-exercise}

| Field | Value |
| --- | --- |
| Family | American — Early Exercise |
| Phase | P8 (Medium) |
| Difficulty | Mid |
| Deep dive | [Ch 13, §13.2: Early Exercise](ch13_american_options_early_exercise.md#section-13-2-when-to-exercise-early---economic-intuition) |

#### The Core Question

A European option can only be exercised at maturity. An American option grants the same payoff, but with one extra right: **you choose when to exercise**, any time on $[0, T]$. So the buyer is solving an optimal-stopping problem — at every instant they ask, *"Is the payoff I get now worth more than the option I'd be giving up?"*

Two practical answers fall out, and they are famously asymmetric:

- **American calls on a non-dividend-paying stock** — it is *never* optimal to exercise early. The American value equals the European.

- **American puts** — early exercise is *sometimes* optimal. The cutoff price below which you should exercise — the **exercise boundary** $S^\star(t)$ — is exactly what makes the American-put pricing problem genuinely harder than the European-put problem.

Understanding *why* this asymmetry exists tells you almost everything you need to know about American options.

---

#### The Decision Rule — Intrinsic vs. Continuation

At any time $t$ with stock price $S_t$, the holder of an American option has two choices:

- **Exercise now** and collect the **intrinsic value** $g(S_t)$ — for a put, $(K - S_t)^+$; for a call, $(S_t - K)^+$.

- **Continue** to hold the option, worth $C(S_t, t)$ — the **continuation value**, the discounted risk-neutral expectation of the option's value going forward.

The optimal rule is brutally simple:

$$
V^{\mathrm{Am}}(S_t, t) = \max\Big( \underbrace{g(S_t)}_{\text{exercise now}},\ \underbrace{C(S_t, t)}_{\text{continue}} \Big).
$$

Exercise if and only if intrinsic exceeds continuation. This is the optimal-stopping principle in one line.

> *Memory hook*: **American value = European value + early-exercise premium.** The premium is the extra you pay for an extra right; it equals zero exactly when early exercise is never optimal.

---

#### Why Calls (No Dividends) Should Never Be Exercised Early

This is the cleanest result in derivatives. Worth memorising both the formal and the intuitive arguments.

**Intuition**. To exercise the call early at time $t$, you pay strike $K$ now and receive the stock $S_t$, locking in $S_t - K$. If you wait until $T$ instead, you pay the *same* $K$, but in the meantime your strike money has been earning interest in the bank. You also keep the embedded protection: if $S_T \lt K$ at expiry you simply walk away. Three benefits to waiting, all positive — so waiting strictly dominates.

**Bound argument** (the version you write on the whiteboard). For any non-dividend-paying stock, no-arbitrage forces

$$
C^{\mathrm{Am}}_t \ge C^{\mathrm{Eur}}_t \ge S_t - K e^{-r(T-t)} \gt S_t - K = (S_t - K)^+ \quad \text{when } S_t \gt K.
$$

The European call is already worth strictly more than its intrinsic value (because $K e^{-r(T-t)} \lt K$ when $r \gt 0$), so the American call is too. Exercising early would *throw value away*. Hence

$$
C^{\mathrm{Am}} = C^{\mathrm{Eur}} \qquad (\text{no dividends, } r \gt 0).
$$

**Three things you lose by exercising the call early**:

1. **Interest** on the strike — you pay $K$ now instead of at $T$, forfeiting $K(e^{r(T-t)} - 1)$.

2. **Optionality** — the stock could fall after you exercise; you would prefer to have kept the right to walk away.

3. **Insurance** — by put–call parity the call has an embedded put; once you exercise, that protection vanishes.

> *Pay strike later = interest-free loan. Why give that up?*

**Caveat — dividends**. If the stock pays a dividend $D$ before maturity, exercising early just before the ex-dividend date can become optimal: you trade time value of the strike for the dividend cash flow. Rough condition: $D$ must roughly exceed the time-value-of-strike piece $K(1 - e^{-r \Delta t})$ plus the put-protection piece, where $\Delta t$ is the remaining tail.

---

#### Why Puts Are Different — The Asymmetry

Run the symmetric argument for a put and one ingredient flips sign.

| Aspect | American Call (no div) | American Put |
| --- | --- | --- |
| Intrinsic at $S$ | $S - K$ | $K - S$ |
| Effect of moving cash early | You **pay** $K$ — bad | You **receive** $K$ — good |
| Optionality after exercise | Lost (own stock outright) | Lost (own cash, no upside) |
| Net bias | Always wait | Trade-off |

For the put, exercising early means **collecting $K$ now** and depositing it in the bank, where it earns $rK$ per unit time. *That is the early-exercise benefit.* You give up the time value of the option (the right to wait for an even lower stock price). When the option is **deep in the money**, the upside from waiting is small (the put payoff is bounded above by $K$), so the interest income wins.

**Three forces on the American put**:

| Force | Direction | Magnitude |
| --- | --- | --- |
| Interest on strike $rK$ | $+$ exercise | Positive whenever $r \gt 0$ |
| Time value of option | $-$ exercise | Large unless deep ITM |
| Dividends (if any) | $-$ exercise | Lost cash flow if you sell |

Result: there exists a critical level $S^\star(t) \lt K$ — the **exercise boundary** — below which the interest income dominates and you should exercise immediately. Above $S^\star(t)$ you continue.

> *Calls hate early exercise (you pay strike); puts love early exercise (you receive strike).*

---

#### The Exercise Boundary

Properties worth committing to memory:

- **Definition** — $S^\star(t)$ is the largest stock price at which intrinsic equals continuation: $\big(K - S^\star(t)\big)^+ = C\big(S^\star(t), t\big)$.

- **Decision rule (put)** — exercise if $S_t \le S^\star(t)$, continue otherwise. The boundary is the *interface* between the exercise region and the continuation region.

- **Shape** — $S^\star(t)$ is monotonically increasing in $t$. As expiry approaches, the boundary climbs toward the strike.

- **Terminal value** — $S^\star(T) = K$. At expiry, exercise iff in the money; there is no future to wait for.

- **Smooth-pasting** — at the boundary the option value matches intrinsic *and so does its first derivative*: $\partial_S V\big(S^\star(t), t\big) = -1$. Smooth pasting selects the optimal $S^\star$ from infinitely many candidate boundaries.

- **No closed form** for finite-maturity American puts. The only exact closed form is the perpetual case below.

**The free-boundary PDE.** Inside the continuation region $S \gt S^\star(t)$, the put value satisfies the standard Black–Scholes PDE:

$$
\frac{\partial V}{\partial t} + \tfrac{1}{2} \sigma^2 S^2 \frac{\partial^2 V}{\partial S^2} + r S \frac{\partial V}{\partial S} - r V = 0.
$$

Inside the exercise region $S \le S^\star(t)$ the value is just intrinsic: $V = K - S$. The two pieces glue together at $S^\star(t)$ via smooth pasting — and finding $S^\star(t)$ *and* $V$ simultaneously is what makes the problem genuinely hard. This is the classical example of a **free-boundary problem** in financial mathematics.

---

#### Perpetual American Put — The One Closed Form

Set $T = \infty$. Time-homogeneity kicks in: $S^\star$ is now a *constant*, not a function of time. The PDE drops the $\partial_t$ term and becomes the ODE $\tfrac{1}{2}\sigma^2 S^2 V'' + r S V' - r V = 0$, an Euler equation. Substituting $V = S^p$ gives the indicial equation $\tfrac{1}{2}\sigma^2 p(p-1) + r p - r = 0$ with roots $p = 1$ and $p = -2r/\sigma^2$, so the general solution is $V(S) = A \cdot S^{-\gamma} + B \cdot S$. The far-field condition $V(S) \to 0$ as $S \to \infty$ forces $B = 0$, leaving the power law $V(S) = A \cdot S^{-\gamma}$ with

$$
\gamma = \frac{2 r}{\sigma^2} \gt 0 .
$$

Imposing value-matching and smooth-pasting at $S^\star$ fixes both $A$ and $S^\star$:

$$
S^\star = \frac{2 r}{2 r + \sigma^2} \cdot K = \frac{r}{r + \tfrac{1}{2}\sigma^2} \cdot K, \qquad V(S) = (K - S^\star) \left(\frac{S}{S^\star}\right)^{-\gamma}.
$$

**Read the formula like a story**:

- **Higher $r$ $\Rightarrow$ higher $S^\star$.** More interest income to capture by exercising early, so exercise sooner (at higher $S$).

- **Higher $\sigma$ $\Rightarrow$ lower $S^\star$.** More volatility means more upside from waiting, so wait longer (only exercise once you are very deep ITM).

- **Limit $r \to 0$.** $S^\star \to 0$ — never exercise. There is nothing to gain from holding cash if it earns no interest.

- **Limit $\sigma \to 0$.** $S^\star \to K$. With no volatility there is no time value, so exercise the moment you are ITM.

**Sanity-check numbers**: take $K = 100$, $r = 0.05$, $\sigma = 0.30$. Then

$$
S^\star = 100 \cdot \frac{0.10}{0.10 + 0.09} \approx 52.6.
$$

So exercise the perpetual put once the stock falls below roughly $52.6$.

For *finite* maturity, $S^\star(t)$ asymptotes from below to $K$ as $t \to T$, and is approximately the perpetual value when there is plenty of time left.

---

#### Three Canonical Examples

**(a) American call, no dividends, $r \gt 0$** — never exercise early. American value equals European; closed-form Black–Scholes applies.

**(b) American call on a stock with discrete dividend $D$ at time $t_D \lt T$** — early exercise is potentially optimal *only* immediately before $t_D$. Practical pricing: tree or PDE; check the exercise condition just before the ex-dividend node.

**(c) American put, $r \gt 0$** — early exercise is *always* potentially optimal once $S$ falls far enough. No finite-$T$ closed form. Pricing: tree, PDE with the early-exercise constraint, or Longstaff–Schwartz Monte Carlo (see [Q41.2](#interview-lsm)).

---

#### Why This Matters in Practice

- **Pricing**. American puts and dividend-paying American calls have no closed form. Production tools: Cox–Ross–Rubinstein binomial tree, Brennan–Schwartz PDE with projected SOR, or Longstaff–Schwartz Monte Carlo for path-dependent / high-dimensional cases.

- **Hedging**. Delta has a *kink* at $S^\star(t)$ (it equals $-1$ in the exercise region and is some smooth value above), so gamma spikes near the boundary. Near expiry the spike is sharp and rebalancing costs grow.

- **Listed equity index options**. SPX is European (no early-exercise feature) precisely because the early-exercise complication adds modelling cost without adding much economic value when rates are low.

- **Listed single-stock options**. Almost all are American. The early-exercise premium is small for calls (unless the stock pays a fat near-term dividend) and modest for puts (mostly noticeable when deep ITM with non-trivial rates).

---

#### Common Pitfalls

- **"American call always equals European call."** Only true with **no dividends**. A heavy dividend just before expiry can make early exercise of the call optimal. Always ask about dividends before pricing.

- **Treating $S^\star$ as a constant.** $S^\star(t)$ moves: it climbs to $K$ as $t \to T$. Treating it as a single number gives wrong exercise decisions late in the life.

- **Confusing "deep ITM" with "always exercise."** Even a deep-ITM put may be worth holding if vol is high or rates are tiny. The decision is intrinsic $\gt$ continuation, not "ITM enough."

- **Forgetting smooth-pasting in the perpetual derivation.** Continuity of $V$ alone is not enough; you need $\partial_S V = -1$ at $S^\star$ to pin down the optimum. Skipping the condition gives infinitely many "solutions."

---

#### Memory Hook

> **Decision rule** — exercise iff $g(S) \gt$ continuation value. One line, all you need.
>
> **Calls (no dividends) never exercise early** — pay strike later, save interest.
>
> **Puts exercise early when deep ITM** — receive strike now, earn $rK$.
>
> **Perpetual put boundary** — $S^\star = \dfrac{r K}{r + \tfrac{1}{2}\sigma^2}$. The only exact closed form. Higher $r$ raises it; higher $\sigma$ lowers it.

---

#### Follow-up Questions Interviewers Ask

- **Q**: Why is early exercise of an American call on a *dividend-paying* stock sometimes optimal?
  **A**: Just before an ex-dividend date, exercising captures the dividend $D$ as a cash flow to the stockholder. If $D$ exceeds the time value of the strike $K(1 - e^{-r \Delta t})$ plus the embedded put protection, exercising is optimal. In practice, calls are exercised, if at all, *immediately before* the last large dividend.

- **Q**: What is smooth-pasting and why is it needed?
  **A**: At the optimal boundary $S^\star$ you have continuity of value ($V = K - S$) — this is value-matching. Smooth-pasting adds $\partial_S V = -1$ at $S^\star$. Without it, infinitely many boundaries solve the PDE; the smooth-pasting condition selects the *value-maximising* one. It is a first-order optimality condition for the free boundary.

- **Q**: How would you price a finite-maturity American put?
  **A**: Three standard tools — (i) **binomial tree** (CRR) with backward induction comparing intrinsic to continuation at each node, (ii) **PDE** with the early-exercise constraint as a penalty / projected SOR, (iii) **Longstaff–Schwartz Monte Carlo**. For benchmarking, use small $\sigma$ and short $T$ so the answer is close to the European, then verify all three methods agree.

- **Q**: How does dividend yield $q$ affect $S^\star$?
  **A**: Yes — a positive $q$ on the put **raises** $S^\star$ slightly (dividends accrue to the stockholder, reducing the value of waiting), while on the call $q$ creates the early-exercise incentive. For perpetual American calls with $q \gt 0$, a closed form exists with $S^\star = K \cdot \beta_+ / (\beta_+ - 1)$ where $\beta_+$ is a positive root of an indicial equation involving $r, q, \sigma$.

- **Q**: Roughly how big is the early-exercise premium for an ATM put?
  **A**: $\mathrm{EEP} = V^{\mathrm{Am}} - V^{\mathrm{Eur}}$. For ATM puts with $r = 0.05$, $\sigma = 0.25$, $T = 1$: typically 1–3% of the European price. It grows with $r$, with $T$, and as the put goes deep ITM. For calls on a non-dividend stock it is exactly zero.

---

**Difficulty**: Mid (American options standard, ~70% of derivatives interviews — but the *why* and the perpetual-put closed form are senior-level differentiators)

**See also**: Optimal-stopping framing maps the early-exercise problem to a free-boundary PDE; the perpetual-put closed form is the classical sanity check, and Longstaff–Schwartz (LSM) is the standard MC numerical scheme — see [Q41.2](#interview-lsm). Practical reference: [Ch 13](ch13_american_options_early_exercise.md).

---

### 41.2 Longstaff–Schwartz (LSM) Algorithm {#interview-lsm}

| Field | Value |
| --- | --- |
| Family | American — LSM |
| Phase | P8 (Medium) |
| Difficulty | Mid |
| Deep dive | [Ch 13, §13.9: LSM Method](ch13_american_options_early_exercise.md#section-13-9-bermudan-options-and-lsm-method) |

#### The Core Question

How do you price an American option when the model has no closed form?

The two classical answers — binomial trees and PDE solvers — work fine in 1D. They break down once the state space gets larger: stochastic vol, multi-asset baskets, path-dependent payoffs (Asian-callable, lookback-callable, max-of-rainbow). For those problems Monte Carlo is the natural tool — *except* American options need a **backward** decision (compare exercise vs continuation at each step), and Monte Carlo simulates **forward**.

This is the puzzle Longstaff and Schwartz solved in 2001. Their answer: at each exercise date, *regress* the discounted future cashflow on a basis of functions of the current state. The fitted regression estimates the continuation value path-by-path. Once you have that, the optimal-stopping rule fires automatically — exercise if intrinsic exceeds the regression-estimated continuation, otherwise hold.

That single trick is what made Monte Carlo work for Americans, and it is the reason every desk pricing path-dependent or high-dimensional callable payoffs uses LSM today.

---

#### The Setup — Bermudan First, American as a Limit

Practically, you price a **Bermudan** option (exercise allowed at $M$ discrete dates $t_1 \lt t_2 \lt \dots \lt t_M = T$) and let $M \to \infty$ to approximate American. Three reasons:

- A real-world American is rarely exercised between days; daily exercise is a fine approximation.

- LSM doesn't actually need continuous exercise — it operates on a discrete grid.

- Most callable structured products *are* Bermudan (quarterly call dates, monthly coupon dates).

For each path $i$ at each exercise date $t_k$, you need three quantities:

- **State** $X^{(i)} _ {t_k}$ — usually the stock price, but can include path summaries (running average, max, vol).

- **Intrinsic** $g(X^{(i)} _ {t_k})$ — the payoff if exercised right now.

- **Continuation** $C(X^{(i)} _ {t_k}, t_k)$ — the discounted expected payoff under the *optimal* future policy.

LSM is just a clever way to estimate the third quantity from the simulated paths.

---

#### The Algorithm — Six Lines

**Step 0**. Simulate $N$ paths $X^{(i)} _ t$ forward from $0$ to $T$ under $\mathbb Q$.

**Step 1**. Initialise terminal cashflows and exercise times on each path: $\mathrm{CF}^{(i)} \leftarrow g(X^{(i)} _ T)$, $\tau_i \leftarrow T$.

**Step 2**. Loop backward $k = M-1, M-2, \dots, 1$. At each date $t_k$:

  **(a) Filter to ITM paths.** Index set $\mathcal I_k = \{i : g(X^{(i)} _ {t_k}) \gt 0\}$. Continuation only matters where intrinsic is positive.

  **(b) Build the regression target.** $Y^{(i)} = e^{-r(\tau_i - t_k)} \cdot \mathrm{CF}^{(i)}$ for $i \in \mathcal I_k$ — the path's future cashflow at $\tau_i$, discounted back to $t_k$.

  **(c) Regress on basis functions.** Find coefficients $\hat\beta$ minimising $\sum_{i \in \mathcal I_k} \big(Y^{(i)} - \sum_j \beta_j \phi_j(X^{(i)} _ {t_k})\big)^2$. The fitted value $\hat C^{(i)} = \sum_j \hat\beta_j \phi_j(X^{(i)} _ {t_k})$ is the estimate of continuation.

  **(d) Apply the optimal-stopping rule.** For each $i \in \mathcal I_k$, if $g(X^{(i)} _ {t_k}) \gt \hat C^{(i)}$, override the future and set $\mathrm{CF}^{(i)} \leftarrow g(X^{(i)} _ {t_k})$ and $\tau_i \leftarrow t_k$.

**Step 3**. At time $0$, average and discount:

$$
\hat V_0 = \frac{1}{N} \sum_{i=1}^{N} e^{-r \tau_i} \mathrm{CF}^{(i)}.
$$

That is the entire engine. Six lines, modulo bookkeeping.

> *Memory hook*: **Forward to maturity, then backward through exercise dates with regression.** The regression is what bridges forward simulation and backward optimisation.

---

#### Why Regression Works — The Crystal Ball

At time $t_k$, on each path you don't know the true continuation value $C(X_{t_k}, t_k)$ — it's an unknown smooth function. But you **do** observe what happened on each path going forward — the realised discounted cashflow $Y^{(i)}$. This is a noisy unbiased estimate of $C$ evaluated at $X^{(i)} _ {t_k}$:

$$
Y^{(i)} = C(X^{(i)}_{t_k}, t_k) + \varepsilon^{(i)}, \qquad \mathbb E[\varepsilon^{(i)} \mid X^{(i)}_{t_k}] = 0.
$$

So you have $N_{\mathcal I}$ noisy observations of an unknown smooth function. Use least-squares regression on a basis $\{\phi_0, \phi_1, \dots, \phi_K\}$ to fit it. The fitted function $\hat C(X)$ converges to the true $C(X)$ as $N \to \infty$ and the basis becomes complete.

**The brilliant subtlety**: in the original Longstaff–Schwartz paper, the regression is run on a limited basis (small $K$). The fitted $\hat C$ is biased — but it is used **only for the exercise decision**, not as the price itself. The price is computed by averaging the realised discounted cashflows under the exercise policy implied by $\hat C$. So the regression bias affects the **policy**, not the valuation given the policy. Done right, the resulting price is a low-biased Monte Carlo estimate of the optimal value (because the policy is at best optimal, possibly sub-optimal).

> *In one line*: **The regression estimates the policy; the simulation prices the policy.**

---

#### Choosing the Basis

Standard choices:

- **Laguerre polynomials** $L_0, L_1, L_2, L_3$ — orthogonal on $[0, \infty)$ with weight $e^{-x}$. Default for stock-price regressions; well-behaved tails. The original Longstaff–Schwartz paper used these.

- **Hermite polynomials** — orthogonal on $\mathbb R$ with Gaussian weight. Useful when the state is log-price (Gaussian under GBM).

- **Monomials** $1, x, x^2, x^3$ — simplest, but ill-conditioned (Vandermonde matrix); prone to numerical instability. Use only with proper rescaling such as $x = S/K - 1$.

**Degree**: 2–4 basis functions in $X_{t_k}$ alone is usually enough for a vanilla put. For multi-asset / path-dependent payoffs, include **cross-terms** and additional state variables (running max, running average, second asset). A typical multi-asset Bermudan: 6–10 basis functions per exercise date.

**ITM-only filter**: out-of-the-money paths have $g = 0$ — there is no exercise decision to make, and including them adds *noise* to the regression (you would be fitting a curve through a flat region of mostly zeros). Restricting to ITM concentrates the regression where the decision actually matters.

---

#### Worked Example — 3-Date Bermudan Put

Setup: $S_0 = 100$, $K = 100$, $r = 0.05$, $\sigma = 0.30$, exercise dates $t_1 = 0.33$, $t_2 = 0.67$, $t_3 = T = 1.0$.

Take $N = 8$ illustrative paths (production uses $N \ge 50{,}000$):

| Path $i$ | $S_{t_1}$ | $S_{t_2}$ | $S_T$ |
| --- | --- | --- | --- |
| 1 | 95 | 90 | 88 |
| 2 | 105 | 110 | 115 |
| 3 | 90 | 85 | 80 |
| 4 | 100 | 95 | 92 |
| 5 | 85 | 92 | 100 |
| 6 | 110 | 105 | 100 |
| 7 | 88 | 86 | 90 |
| 8 | 102 | 98 | 95 |

**Step 1 — Terminal cashflows**: $\mathrm{CF}^{(i)} = (100 - S_T^{(i)})^+$, giving $(12, 0, 20, 8, 0, 0, 10, 5)$.

**Step 2 ($t_2$)**:

- Discount forward cashflows by $e^{-0.05 \cdot 0.33} \approx 0.984$, giving $Y^{(i)} \approx (11.8, 0, 19.7, 7.9, 0, 0, 9.8, 4.9)$.

- ITM paths at $t_2$ (where $S_{t_2} \lt 100$): $\mathcal I_2 = \{1, 3, 4, 5, 7\}$.

- Regress $Y$ on $\{1, S, S^2\}$ over those five points; obtain $\hat C(S)$.

- For each ITM path, compare intrinsic $(100 - S_{t_2})^+$ to $\hat C(S_{t_2})$. Override $\mathrm{CF}^{(i)}$ with intrinsic where intrinsic wins.

**Step 3 ($t_1$)** — same procedure: build $Y^{(i)} = e^{-r(\tau_i - t_1)} \mathrm{CF}^{(i)}$ for ITM paths (each path's $\tau_i$ may be $t_2$ or $t_3 = T$ depending on Step 2's override), regress, and override where intrinsic at $t_1$ wins.

**Step 4** — average the discounted-to-zero cashflows over all eight paths to get $\hat V_0$.

(Numbers are illustrative; an 8-path regression is too small for a real fit. Production uses $N \ge 50{,}000$ paths and the regression behaves as advertised.)

---

#### Bias and the Andersen–Broadie Upper Bound

LSM gives a **low-biased** estimate of the true Bermudan value:

$$
\hat V^{\mathrm{LSM}} \le V^{\star}.
$$

Why? The exercise policy implied by $\hat C$ is at best optimal; if $\hat C$ misses the true continuation, the policy mis-exercises on some paths and the resulting realised cashflow falls short of the optimum.

A standard way to bound the gap is the **Andersen–Broadie (2004) dual formulation** (a constructive instance of the Rogers / Haugh–Kogan duality), which constructs an *upper* bound from a martingale derived from the LSM continuation values:

$$
V^{\star} \le \mathbb E \left[ \max_{0 \le k \le M} \big( e^{-r t_k} g(X_{t_k}) - M_{t_k} \big) \right],
$$

where $M_t$ is any martingale with $M_0 = 0$; Andersen–Broadie give a specific construction from the LSM-fitted continuation $\hat C$. With the optimal martingale, the inequality becomes equality. The gap between $\hat V^{\mathrm{LSM}}$ (low-biased) and this dual upper bound certifies how close to optimal the LSM policy is. In production, a 0.5–1% gap is typical for vanilla Bermudans; wider gaps indicate that the basis is under-resolving the continuation.

---

#### Why This Matters in Practice

- **The standard MC tool for Americans / Bermudans / callables.** Used on equity desks (Bermudan puts on indices, callable autocallables), commodities (storage, swing), credit (callable bonds, CoCos), and rates (Bermudan swaptions in HJM / LMM models).

- **Scales to high dimensions where trees and PDEs fail.** A 5-asset Bermudan basket is hopeless on a grid; LSM handles it the same way it handles a 1-asset put.

- **Handles path-dependent payoffs naturally.** Use the running average / running max / Bermudan call schedule as additional state variables in the regression.

- **Integrates with risk engines.** XVA, regulatory exposure, and stress testing pipelines are already MC-based; pricing inside them via LSM is "free."

---

#### Common Pitfalls

- **Including OTM paths in the regression.** Adds noise without signal; biases the policy toward not exercising. *Always filter to ITM.*

- **Too many basis functions.** A 10-degree polynomial with 200 ITM paths fits noise — exercise decisions become random. Stick to 2–4 basis functions and validate via a tree benchmark.

- **Too few basis functions.** With only an intercept, $\hat C$ is constant in $S$; you exercise based on a $\{0, 1\}$ indicator that is wrong on most paths. Always include at least linear and quadratic terms.

- **Look-ahead / in-sample bias.** If you regress on the same paths you value, the regression "knows" the future and the price is biased *up*. Mitigation: use separate path sets for fitting and valuation, or cross-validation. (With $N \ge 50{,}000$ the bias is small in practice.)

- **Forgetting to discount inside the regression target.** $Y^{(i)} = e^{-r(t_{k+1} - t_k)} \cdot \mathrm{CF}^{(i)}$, not $\mathrm{CF}^{(i)}$. The discount factor is what makes the regression estimate a *risk-neutral expected value*, not just an expected payoff.

- **Using monomials with extreme stock prices.** $S^4$ at $S = 200$ is $1.6 \times 10^9$ — Vandermonde matrix becomes rank-deficient. Either rescale ($x = S/K - 1$) or use Laguerre / Hermite polynomials.

- **Negative continuation estimates.** A misspecified regression can predict $\hat C \lt 0$. Floor at zero by replacing $\hat C$ with $\max(\hat C, 0)$, or use a non-negative basis.

---

#### Memory Hook

> **The LSM trick** — at each exercise date, regress discounted future cashflows on a basis of functions of the current state. The fitted curve is the continuation value.
>
> **The algorithm** — forward simulate, then backward loop comparing intrinsic to regression-estimated continuation; ITM paths only, 2–4 basis functions.
>
> **The bias** — LSM gives a low-biased price (sub-optimal policy); pair with Andersen–Broadie for a tight upper bound.
>
> **One sentence** — *LSM is the bridge from "MC works for Europeans" to "MC works for Americans," using regression as the missing piece of backward induction.*

---

#### Follow-up Questions Interviewers Ask

- **Q**: Why do you regress *only on ITM paths*?
  **A**: OTM paths have intrinsic zero — there's no exercise decision to make, so they carry no information about the continuation-vs-exercise boundary. Including them adds noise to the regression (you'd be fitting a curve through a region where most points have payoff 0 just because they're OTM today). Restricting to ITM concentrates the regression where the decision actually matters.

- **Q**: Does LSM converge to the true price as $N$ increases?
  **A**: Yes, in two senses. With a *fixed* basis as $N \to \infty$, the regression converges to the best $L^2$-projection of the true continuation onto the basis. As the basis becomes complete (more functions) AND $N \to \infty$, the policy converges to the optimal policy and the price converges to the true Bermudan value. In practice, with 3–4 basis functions and $N \sim 10^5$, errors are typically below 0.1%.

- **Q**: What's the relationship between LSM and a binomial tree?
  **A**: A binomial tree is a *deterministic-grid* version of the same dynamic-programming idea. At each node it computes continuation as the discounted up/down expectation, exactly. LSM replaces the deterministic grid with simulated paths and the exact expectation with a regression estimate. Trees converge faster in 1D, but LSM is the only viable method when the state is high-dimensional or the payoff is genuinely path-dependent.

- **Q**: How would you price a Bermudan swaption in an HJM / LMM model with LSM?
  **A**: State variables at each exercise date are the relevant LIBOR / forward rates (or factor representation in HJM). Intrinsic at $t_k$ is the value of the underlying swap at that date. Use a basis in those rates (or factors), restrict to ITM paths, and run the standard backward recursion. Production: $N = 10^4 \text{--} 10^5$ paths, 6–10 basis functions including cross-terms. Validate against a tree on a 1- or 2-factor case.

- **Q**: What is the Andersen–Broadie bound and why does it matter?
  **A**: It's a **dual** upper bound for the Bermudan price, constructed from a martingale derived from the LSM continuation values. Pricing both LSM (low-biased) and Andersen–Broadie (high-biased) gives a confidence interval on the *true price*, not just on the Monte Carlo noise. A tight bound (≤ 1% gap) certifies that the LSM policy is essentially optimal; a wide bound flags that more basis functions or paths are needed.

- **Q**: How does LSM handle Greeks?
  **A**: After running LSM you have an exercise time $\tau_i$ on each path. Treating $\tau_i$ as fixed, the price is just an MC expectation of $g(X_{\tau_i}) e^{-r \tau_i}$, and standard pathwise / likelihood-ratio Greek methods apply. The subtlety is the dependence of $\tau_i$ on parameters — but at the optimal boundary, by an envelope-theorem argument, this dependence drops out to first order.

---

**Difficulty**: Mid (standard for American / Bermudan pricing, ~65% of derivatives interviews — the *bias* and *Andersen–Broadie* pieces are senior differentiators)

**Deep dive**: [Ch 13, §13.9: LSM Method](ch13_american_options_early_exercise.md#section-13-9-bermudan-options-and-lsm-method)

**Related**: [American exercise](#interview-american-exercise), [Monte Carlo](ch38_interview_numerical_mc.md#interview-monte-carlo), [Carr–Madan FFT](ch39_interview_numerical_pde_transform.md#interview-fft), [Calibration](ch40_interview_calibration_production.md#interview-calibration)

---

### 41.3 American Put-Call Parity Breakdown {#interview-american-parity}

| Field | Value |
| --- | --- |
| Family | American — Parity |
| Phase | P8 (Medium) |
| Difficulty | Mid |
| Deep dive | [Ch 13, §13.8: American Parity](ch13_american_options_early_exercise.md#section-13-8-put-call-parity-for-americans) |

#### The Core Question

Put–call parity for European options is one of the cleanest no-arbitrage results in finance:

$$
C - P = S - K e^{-rT}.
$$

It is an **exact equality**, holds in every model, and follows from a simple static replication. So why does the same argument fail for American options? And what replaces it?

The short answer: **early exercise destroys the static replication**. The portfolio that replicates a European call+put combination assumes both options live to expiry. American options can be exercised at any time on $[0, T]$, so the cashflows of the two sides occur at different (random) times — and "buy a static portfolio today, hold it" no longer pins the prices to a single equality. What survives is a pair of one-sided **bounds**, not an equality.

This is the textbook reason American option pricing has no clean closed form: the equality that pins down everything in the European world becomes an *inequality* in the American world, and an inequality leaves a price *range*, not a price.

---

#### European Parity — The Two-Portfolio Recap

The two-portfolio argument, briefly, so the failure for Americans is clear by contrast.

**Portfolio A**: long European call, $K e^{-rT}$ in cash. Cost today: $C + K e^{-rT}$.

**Portfolio B**: long European put, long one share. Cost today: $P + S$.

At time $T$:

- $S_T \gt K$ — A pays $S_T - K + K = S_T$. B pays $0 + S_T = S_T$. Same.
- $S_T \le K$ — A pays $0 + K = K$. B pays $K - S_T + S_T = K$. Same.

Both portfolios have **identical** terminal payoff with **no intermediate cashflows**. By no-arbitrage their initial costs must be equal:

$$
C + K e^{-rT} = P + S \quad\Longleftrightarrow\quad C - P = S - K e^{-rT}.
$$

The argument is *static* (no rebalancing) and *exact* (no inequality).

---

#### Why It Breaks for Americans

Run the same setup with American $C^{\mathrm{Am}}$ and $P^{\mathrm{Am}}$. Now either option might be exercised early. If the put is exercised at $t \lt T$, Portfolio B suddenly produces a cashflow $K - S_t$ today and the share is gone — but Portfolio A is still holding the call and the cash bond. The *terminal* equality breaks because the two portfolios no longer have the same cashflow stream.

What is left is a pair of **arbitrage bounds**:

$$
\boxed{ S - K \le C^{\mathrm{Am}} - P^{\mathrm{Am}} \le S - K e^{-rT} }
$$

(no dividends, $r \ge 0$.) Each bound has a clean derivation.

---

#### Deriving the Lower Bound

The cleanest derivation is a **two-portfolio dominance** argument that adapts the European proof to the early-exercise setting.

**Portfolio A**: long American call + $K$ in cash.

**Portfolio B**: long American put + 1 share.

Hold A *passively* (never exercise the call) and let B's holder do whatever they like with the put. Compare values at any time $\tau \in [0, T]$:

- If B's holder exercises the put at $\tau$, they receive $K$ in cash and surrender the share, leaving $B_\tau = K$. A's holder still has $A_\tau = C^{\mathrm{Am}} _ \tau + K \ge K$ (the call is non-negative), so $A_\tau \ge B_\tau$.

- If B's put is never exercised and both portfolios run to maturity, $A_T = (S_T - K)^+ + K = \max(K, S_T)$ and $B_T = (K - S_T)^+ + S_T = \max(K, S_T)$, equal.

So $A_\tau \ge B_\tau$ in every state — equivalently, the static portfolio "long A, short B" never loses money. By no-arbitrage, $A_0 \ge B_0$:

$$
C^{\mathrm{Am}} + K \ge P^{\mathrm{Am}} + S \quad\Longleftrightarrow\quad C^{\mathrm{Am}} - P^{\mathrm{Am}} \ge S - K .
$$

The bound is *path-independent* and holds for any exercise policy chosen for either side. Note that the cash leg of Portfolio A is held at $K$ (not invested at $r$); investing the cash sharpens the bound but is not needed for $S - K$.

---

#### Deriving the Upper Bound

Two ingredients:

- For a **non-dividend** stock, $C^{\mathrm{Am}} = C^{\mathrm{Eur}}$ (early exercise is never optimal; see [Q41.1](#interview-american-exercise)).

- $P^{\mathrm{Am}} \ge P^{\mathrm{Eur}}$ (an American option is worth at least its European counterpart).

Combine:

$$
C^{\mathrm{Am}} - P^{\mathrm{Am}} \le C^{\mathrm{Eur}} - P^{\mathrm{Eur}} = S - K e^{-rT}.
$$

The inequality is strict whenever the American put has *positive* early-exercise premium — which it does, in general, for any $r \gt 0$.

---

#### Both Bounds in One Picture

| Quantity | Value | Comes from |
| --- | --- | --- |
| Lower bound | $S - K$ | Intrinsic-parity arbitrage on cashflows at any exercise time |
| Upper bound | $S - K e^{-rT}$ | European parity, using $C^{\mathrm{Am}} = C^{\mathrm{Eur}}$ and $P^{\mathrm{Am}} \ge P^{\mathrm{Eur}}$ |
| Width | $K - K e^{-rT} = K(1 - e^{-rT})$ | Time-value of the strike — exactly the put's early-exercise premium (worst case) |

So the **width of the bounds is the maximum possible early-exercise premium of the put**, which is $K(1 - e^{-rT})$. That's the mathematical content of "parity breaks."

---

#### When Are the Bounds Tight?

The bounds collapse to equality (parity holds exactly) when the early-exercise premium of the put is zero. Two regimes:

- **Short maturity** ($T \to 0$): $K(1 - e^{-rT}) \to 0$. Bound width vanishes; American parity converges to European parity.

- **Zero rates** ($r \to 0$): same algebra. Without interest income to gain, early exercise of the put has no benefit.

- **Deep OTM / deep ITM positions for one side**: when a put is so far OTM that $P^{\mathrm{Am}} \approx P^{\mathrm{Eur}} \approx 0$, both bounds collapse onto the European value.

The bounds are **loose** in the opposite regime — long-maturity, ATM, $r$ non-trivial — which is exactly the regime where the put's early-exercise premium is *largest*.

> *Memory hook*: **Bound width = early-exercise premium = $K(1 - e^{-rT})$ at most**.

---

#### Worked Example

Take $S = 100$, $K = 100$, $r = 0.05$, $T = 1$.

- European: $C^{\mathrm{Eur}} - P^{\mathrm{Eur}} = 100 - 100 \cdot e^{-0.05} \approx 100 - 95.12 = 4.88$.

- American bounds:

$$
S - K = 0 \le C^{\mathrm{Am}} - P^{\mathrm{Am}} \le S - K e^{-rT} \approx 4.88.
$$

So the American spread $C^{\mathrm{Am}} - P^{\mathrm{Am}}$ can lie anywhere in $[0, 4.88]$. Width $\approx 4.88$, equal to $K(1 - e^{-rT}) = 100 (1 - 0.9512) \approx 4.88$. Confirmed.

If you observe a quote with $C^{\mathrm{Am}} - P^{\mathrm{Am}} = 5.50$ — that's outside the upper bound — you have an arbitrage. Sell the call, buy the put, buy the stock, fund with $K$ borrowed: the long position is hedged forever, and you collect the spread.

---

#### Dividends — How the Bounds Adjust

With **continuous dividend yield $q$** or known discrete dividends $D$ over $[0, T]$, both bounds shift:

- **Continuous $q$**: $S e^{-qT} - K \le C^{\mathrm{Am}} - P^{\mathrm{Am}} \le S - K e^{-rT}$.

- **Discrete $D$** (PV of dividends to expiry): $S - D - K \le C^{\mathrm{Am}} - P^{\mathrm{Am}} \le S - K e^{-rT}$.

The **lower bound shifts down** (you "lose" dividends if you exercise the call early), and the upper bound is unchanged in form. Bound width grows with dividends — because the call now has its own early-exercise premium too, on top of the put's.

---

#### Why This Matters in Practice

- **Arbitrage monitoring**. Desks compute the bounds in real time and flag any quote outside them as a potential arbitrage or stale quote. Cheap, model-free check.

- **Sanity test for option pricers**. Any model implementation must produce $C^{\mathrm{Am}} - P^{\mathrm{Am}} \in [S - K,\ S - K e^{-rT}]$. Violations indicate a bug (often: wrong early-exercise condition, or sign error in dividend handling).

- **Quoting / market-making**. When liquid quotes exist for one side (say, the put), bounds give a fast model-free range for the other side. Market makers use this for pre-trade risk checks.

- **Educational anchor**. The bounds are the cleanest example of why American options need numerical methods: an equation becomes a band, and you need a model to pick a point inside the band.

---

#### Common Pitfalls

- **Writing parity as equality for Americans.** $C^{\mathrm{Am}} - P^{\mathrm{Am}} \ne S - K e^{-rT}$ in general. Forgetting this in a screen / homework is a fast way to lose marks.

- **Forgetting dividends.** With dividends the lower bound shifts to $S - D - K$ (or $S e^{-qT} - K$). Using the no-dividend bound on a dividend-paying stock can flag a real quote as arbitrage when it isn't.

- **Confusing the two bounds.** Lower $= S - K$ is the intrinsic-parity bound; upper $= S - K e^{-rT}$ is the European-parity bound. Mnemonic: lower is "if exercised right now"; upper is "if held to expiry."

- **Assuming bounds are tight for ATM long-maturity options.** They're at their loosest there. Bound-based arbitrage checks are most useful for short-dated or deep-ITM/OTM names.

---

#### Memory Hook

> **European parity** — exact equality $C - P = S - K e^{-rT}$ from static replication.
>
> **American parity** — pair of bounds $S - K \le C^{\mathrm{Am}} - P^{\mathrm{Am}} \le S - K e^{-rT}$. Same numbers as European parity, just both as inequalities.
>
> **Bound width** — $K(1 - e^{-rT})$, the maximum early-exercise premium of the put. Vanishes as $T \to 0$ or $r \to 0$.
>
> **Why it breaks** — early exercise creates random-time cashflows that no static portfolio can replicate.

---

#### Follow-up Questions Interviewers Ask

- **Q**: Why exactly is European parity an equality but American parity only a bound?
  **A**: The two-portfolio replication for European parity has *no intermediate cashflows* — both portfolios pay only at $T$. American options can be exercised early, producing a cashflow at a random time. Two portfolios that produce different cashflow timings cannot be locked into equality by static no-arbitrage; only inequalities survive.

- **Q**: How would you tighten the bounds in a specific model (say, Black–Scholes)?
  **A**: Compute the European spread $C^{\mathrm{Eur}} - P^{\mathrm{Eur}} = S - K e^{-rT}$ exactly, then subtract the put's early-exercise premium (computed numerically — tree, PDE, LSM) from it. The result is the model-implied $C^{\mathrm{Am}} - P^{\mathrm{Am}}$ — a single number inside the bounds, not a range.

- **Q**: What goes wrong if there are dividends?
  **A**: The lower bound shifts to $S - D - K$ (discrete) or $S e^{-qT} - K$ (continuous). Conceptually, the stock holder "loses" dividends if the call is exercised early or the put forces early sale of the stock — so the cashflow asymmetry now hits both sides, and the bound is wider.

- **Q**: Can the bounds be violated empirically? What does that imply?
  **A**: In liquid markets, no — desks arbitrage them away within seconds. Apparent violations usually mean (i) stale quotes, (ii) wrong dividend or rate input, (iii) one side is European and the other American, or (iv) genuine market dislocation (rare; lasts seconds). Treat any violation as a data-quality flag first, an arbitrage second.

- **Q**: How does the bound width compare to typical option values?
  **A**: For ATM 1-year options with $r = 0.05$, the width is $K(1 - e^{-rT}) \approx 0.05 K$ — about 5% of the strike. For an option worth ~10% of the strike, that's a 50% range, which is wide. For short-dated options the width is tiny and the bounds are nearly tight.

---

**Difficulty**: Mid (arbitrage bounds, ~60% of derivatives interviews — the *why parity breaks* and *bound width* arguments are the senior differentiators)

**Deep dive**: [Ch 13, §13.8: Put-Call Parity for Americans](ch13_american_options_early_exercise.md#section-13-8-put-call-parity-for-americans)

**Related**: [American exercise](#interview-american-exercise), [LSM](#interview-lsm), [Risk-neutral pricing](ch35_interview_pricing_theory.md#interview-risk-neutral).

---

## 41.b Path-dependent

<a id="interview-path-dependent"></a><a id="interview-knockout"></a>
### 41.4 Barrier Options {#interview-barrier-options}

| Field | Value |
| --- | --- |
| Family | Path-dependent — Barriers |
| Phase | P8 (Medium) |
| Difficulty | Mid |
| Deep dive | [Ch 17, §17.2.6: Brownian-Bridge Corrections for Barriers](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-6-brownian-bridge-corrections-for-barriers-1-2-pages) |

#### The Core Question

A vanilla call pays $(S_T - K)^+$ regardless of what the path did between $0$ and $T$. A **barrier option** layers a path condition on top: the contract is *killed* (knock-out) or *activated* (knock-in) the moment spot touches a level $H$. Because a barrier removes some scenarios from the payoff, barrier options are always **cheaper** than the corresponding vanilla — and that's their reason to exist: a buyer who has a view on where spot will *not* go pays less than for a vanilla.

The whole topic comes down to three facts:

- **Eight types**, but they collapse to one identity (in-out parity).

- **Closed-form** prices exist under Black–Scholes via the reflection principle.

- **Hedging** near the barrier is brutal — gamma blows up — which is the entire reason this is a senior-quant topic, not a junior one.

---

#### The Eight Types — And Why It's Really Two

A barrier option is specified by:

- **Direction**: down (barrier $H \lt S_0$) vs up ($H \gt S_0$).

- **Trigger**: **in** (option activates when spot first hits $H$) vs **out** (option terminates when spot first hits $H$).

- **Payoff type**: call vs put.

That gives $2 \times 2 \times 2 = 8$ contracts: down-and-out call, down-and-in call, up-and-out call, up-and-in call, and the four corresponding puts.

But there is a single identity that ties them all together — **in-out parity**:

$$
\boxed{ \text{KO}(S, K, H) + \text{KI}(S, K, H) = \text{Vanilla}(S, K) }
$$

If you own both the knock-out and the knock-in version of the same call (same strike $K$, same barrier $H$, same direction), you own the vanilla — because either the barrier is hit (KI activates, KO is dead) or the barrier is missed (KO survives, KI never activates). In every state of the world exactly one of the two pays the vanilla payoff.

Consequence: **you only ever need to price one of the two**, and the other follows by subtraction. Most desks price the knock-out side; the knock-in is implied.

---

#### Pricing Idea — The Reflection Principle

Under Black–Scholes, the price of a continuously-monitored barrier option has a **closed form** built from the reflection principle.

For a Brownian motion, the joint law of (terminal value, running max/min) is known explicitly: a path that *ever* crosses $H$ can be "reflected" about $H$, mapping the barrier-crossing region to a tractable Gaussian region. The result for a down-and-out call with $H \le K$ and $S \gt H$ is:

$$
C_{\mathrm{do}}(S, K, H) = C_{\mathrm{BS}}(S, K) - \left(\frac{H}{S}\right)^{2 \mu / \sigma^2} C_{\mathrm{BS}}\left(\frac{H^2}{S}, K\right),
$$

where $\mu = r - q - \tfrac{1}{2}\sigma^2$ (or the analogous combination for your chosen drift conventions) and $C_{\mathrm{BS}}$ is the standard Black–Scholes call. The second term is the **image** of the vanilla call reflected through the barrier: it represents exactly the value of the paths that *do* hit $H$, which we want to subtract from the vanilla.

You don't need to memorise the exponent for an interview — the takeaways that matter are:

- **The price decomposes as vanilla minus an image term.** This is the geometric content of the reflection principle.

- **The image is a vanilla on a "reflected spot" $H^2/S$**, a multiplicative reflection through the barrier in log-space.

- **It only works for continuous monitoring** of geometric Brownian motion. Different dynamics (jumps, stochastic vol, discrete monitoring) require different machinery.

> *Memory hook*: **Barrier price = Vanilla − Image (reflected through the barrier).**

---

#### Discrete vs Continuous Monitoring

Real-world barriers are *almost never* continuous. They are **discretely monitored** — typically the daily 4 pm close, sometimes a single intraday fixing.

This matters because a continuously-monitored barrier is *much more likely* to be touched than a daily-monitored one (intraday spikes through the barrier and back are not events for the daily monitor). So:

- **Continuous price ≠ discrete price**, even with the same barrier level.

- **Discrete monitoring → cheaper KI, more expensive KO** (KI activates less often; KO survives more often).

The standard adjustment is the **Broadie–Glasserman–Kou (1997) shift**: replace the continuous barrier $H$ with an effective barrier

$$
H_{\mathrm{eff}} = H \cdot \exp\big(\pm \beta_1 \sigma \sqrt{\Delta t}\big), \qquad \beta_1 \approx 0.5826,
$$

where $\Delta t$ is the monitoring interval and the sign depends on whether $H$ is below ($-$) or above ($+$) spot. Plug $H_{\mathrm{eff}}$ into the continuous-monitoring closed form and you recover the discretely-monitored price to leading order. The constant $0.5826$ comes from the asymptotic expansion of the running max of discretely-sampled Brownian motion.

---

#### Why Hedging Is Brutal — Gamma Near the Barrier

Near a knockout barrier, the option value is **discontinuous in spot**: it equals the vanilla just above $H$ and zero just below. As expiry approaches, the transition gets sharper and the **gamma blows up**:

$$
\Gamma(S, t) \to \infty \quad \text{as } t \to T \text{ and } S \to H.
$$

Practical implications:

- **Delta jumps**, sometimes from 0.7 to $-0.3$ in a single tick. Rebalancing during a barrier event can be impossible at fair prices.

- **Vega flips sign** near the barrier — buying volatility actually *helps* a knockout holder once they're near $H$ (more chance of a rebound), so the structure has unusual cross-Greeks.

- **Pin risk** — if spot ends close to $H$ at expiry on the day of the final fixing, the difference between "barrier hit" and "barrier not hit" is one tick of stock price for a payoff difference of the entire vanilla.

Market makers respond by:

- **Widening spreads** 5–10× near the barrier vs vanilla.

- Using **soft barriers** in some products: the option pays a smoothly-decreasing function of "distance into the no-trade region" instead of a hard 0/full payoff, which keeps gamma finite.

- Booking **barrier reserves** for the residual unhedgeable risk near $H$.

---

#### Three Pricing Approaches in One Glance

| Method | Best for | Trade-off |
| --- | --- | --- |
| **Closed form (image method)** | Continuous monitoring, BS dynamics, vanilla payoff | Exact; only works in BS |
| **PDE / FDM** with barrier as boundary | Local-vol, stoch-vol, complex payoffs | Handles smile and exotics; expensive in high $d$ |
| **Monte Carlo** with **Brownian-bridge correction** | Path-dependent / multi-asset / complex models | Universal; correction needed because discrete-time MC misses intra-step touches |

The Brownian-bridge correction is worth a sentence: between MC time-steps $t_i$ and $t_{i+1}$, even if both endpoints are above the barrier, the path *might* have crossed $H$ in between. The probability of a crossing given the two endpoints is computable in closed form (it's a function of $|S_{t_i} - H|$, $|S_{t_{i+1}} - H|$, and $\sigma\sqrt{\Delta t}$). Subtracting this probability from the survival mass de-biases the discrete-MC estimate of the continuous-monitoring price.

---

#### Why This Matters in Practice

- **FX desks**. Reverse knockout (RKO) options — a call on EURUSD with a barrier above strike — are the bread-and-butter exotic in FX. Cheaper than vanilla by 30–50% when the barrier is realistic.

- **Equity exotics**. Down-and-out put with $H$ at, say, 70% of spot is a common structured-note ingredient: the buyer gets put protection unless the index *really* crashes.

- **Autocallables**. Auto-call structures embed barriers (the autocall trigger) and contingent puts (the worst-case knock-in). The whole product is a barrier option in disguise.

- **Risk reporting**. Barrier portfolios need a separate "barrier proximity" KRI — gamma-near-barrier is not captured by standard delta/vega summaries.

---

#### Common Pitfalls

- **Quoting a continuous-monitoring price for a discrete-monitoring contract.** The Broadie–Glasserman–Kou shift is mandatory, not optional.

- **Ignoring smile.** Closed-form barrier prices use a single $\sigma$. Real markets have a smile, and the *path* of vol matters for barriers (not just the terminal). Calibrate to a vol surface or use a local/stochastic-vol model.

- **Treating in-out parity as an equality on noisy quotes.** Parity is exact in *theory*; quoted KO + KI may not equal vanilla due to bid-ask. The identity is a sanity check, not a model output.

- **Hedging through the barrier event.** Once spot is within a few sigma of $H$ near expiry, gamma is so high that delta-hedging is more dangerous than not hedging. Switch to static-replication strategies (Carr's "barrier replication") or accept the residual risk.

- **Forgetting which side is which.** "Down-and-out call" means the call dies if spot goes *down* to $H$. Not "down" in payoff, "down" in spot path. Easy to flip in a hurry.

---

#### Memory Hook

> **Eight types** — direction × trigger × payoff. But *only one matters*: in-out parity ties KO and KI together.
>
> **Closed form** under BS via the reflection principle: barrier price = vanilla − image-through-barrier.
>
> **Discrete vs continuous** — multiply the barrier by $\exp(\pm 0.5826 \sigma \sqrt{\Delta t})$ to convert continuous-monitor price into discrete-monitor price.
>
> **Hedging risk** — gamma blows up at the barrier near expiry; widen spreads, book reserves, prefer static replication.

---

#### Follow-up Questions Interviewers Ask

- **Q**: Why is a barrier option cheaper than the corresponding vanilla?
  **A**: A KO option has *strictly fewer* scenarios in which it pays — the barrier-touching paths are removed. By no-arbitrage the price must drop. By how much depends on the proximity of the barrier and the volatility (closer barrier and higher vol → bigger probability of touching → bigger discount). Typical discounts on traded barriers run 15–40%.

- **Q**: State and use in-out parity.
  **A**: $\text{KO}(K, H) + \text{KI}(K, H) = \text{Vanilla}(K)$ for matched strike $K$ and barrier $H$ on the same side. *Use*: price one side via closed form / numerics, get the other for free. Also a model-validation check: any pricer must reproduce parity to the discount factor.

- **Q**: Sketch the reflection-principle argument.
  **A**: For a Brownian motion $W_t$ with hitting time $\tau_H$ for the level $H$, the reflected process $\tilde W_t = W_{\tau_H \wedge t} + (W_t - W_{\tau_H \wedge t}) \cdot \mathbf{1}\{t \gt \tau_H\} \cdot (-1)$ is also Brownian motion. The joint law of $(W_T, \max_{s \le T} W_s)$ is computable from this symmetry. For a stock under GBM the same argument in log-space gives the closed form, with the "image term" being a vanilla evaluated at the reflected spot $H^2/S$.

- **Q**: How would you price a barrier under a local-volatility model?
  **A**: PDE with the barrier as a Dirichlet boundary condition (value zero on the barrier for KO). Solve forward in time on a (S, t) grid using Crank–Nicolson or Rannacher start; place grid nodes exactly on $H$ to avoid extrapolation error. Greeks come from finite differences of the PDE solution. Monte Carlo with Brownian-bridge correction is an alternative if the path includes additional state variables.

- **Q**: What's a "soft" or "smoothed" barrier and why is it used?
  **A**: A soft barrier replaces the hard step with a continuous transition: the option pays a smoothly-decreasing function as spot moves into the no-trade region. This caps gamma to a finite number, dramatically reducing hedging cost near $H$ at the expense of a slightly higher premium. Many quoted "barrier" products are really softer than they appear in the term sheet — read the small print.

- **Q**: How does the Broadie–Glasserman–Kou shift work and why $0.5826$?
  **A**: The shift accounts for the fact that a discretely-sampled Brownian motion's running max underestimates the true continuous-time running max. The asymptotic correction shifts the *effective* barrier by $\beta_1 \sigma \sqrt{\Delta t}$, where $\beta_1 = -\zeta(1/2)/\sqrt{2\pi} \approx 0.5826$ is computed from the Riemann zeta function evaluated at $1/2$. Plug the shifted barrier into the continuous-monitoring closed form to get the discretely-monitored price to leading order in $\sqrt{\Delta t}$.

---

**Difficulty**: Mid–Senior (exotic options standard, ~60% of derivatives interviews — but the *gamma-near-barrier* and *Broadie–Glasserman–Kou* pieces are firmly senior topics)

**Deep dive**: [Ch 17, §17.2.6: Brownian-Bridge Corrections for Barriers](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-6-brownian-bridge-corrections-for-barriers-1-2-pages)

**Related**: [Exotic options](#interview-exotic), [Knock-out](#interview-knockout), [Path-dependent](#interview-path-dependent), [Greeks near barrier](ch36_interview_black_scholes_greeks.md#interview-greeks), [Pin risk](ch36_interview_black_scholes_greeks.md#interview-pin-risk)

---

### 41.5 Asian Options {#interview-asian}

| Field | Value |
| --- | --- |
| Family | Path-dependent — Asian |
| Phase | P8 (Medium) |
| Difficulty | Mid |
| Deep dive | [Ch 17: Asian Worked Example](ch17_finite_difference_methods_advanced_monte_carlo.md#step-4-asian-option-monte-carlo-qmc), [Ch 16, §16.3.2: Variance Reduction](ch16_feynman_kac_computational_pricing.md#section-16-3-2-two-focused-variance-reduction-techniques) |

#### The Core Question

An Asian option's payoff depends on the **average** of the underlying over the option's life, not on the terminal price. The simplest example — a fixed-strike arithmetic-average Asian call:

$$
\Phi(\text{path}) = \left( \frac{1}{T} \int_0^T S_t \ dt - K \right)^+ .
$$

Why does this contract exist? Two reasons, both economically grounded:

- **The buyer wants average exposure, not point exposure.** A refiner buying jet-fuel options doesn't care what the price is on a single day — they care about the *average price* over the delivery month, which is what they'll actually pay. Asian options match the underlying economic risk.

- **The contract is harder to manipulate.** A vanilla option with strike $K$ creates a strong incentive for end-of-day price-pushing near expiry (pin risk). An average over many fixings dilutes that incentive — single-day manipulation moves the average by much less than the strike.

A consequence the desk cares about: averaging *reduces effective volatility*, which means Asian options are **cheaper** than the corresponding vanilla — typically by 20–40%. That's their second-most-quoted property.

---

#### The Taxonomy — Four Dimensions

An Asian option is specified by four choices:

- **Average type**: arithmetic ($\bar S = \tfrac{1}{n} \sum S_{t_i}$) vs geometric ($\bar G = (\prod S_{t_i})^{1/n}$).

- **Sampling**: continuous (integral) vs discrete (sum over a fixing schedule).

- **Strike type**: fixed-strike (payoff $(\bar S - K)^+$) vs floating-strike (payoff $(S_T - \bar S)^+$, where the average plays the *strike* role).

- **Direction**: call vs put.

Most traded products are **arithmetic, discrete, fixed-strike** Asians — that's the contract that matches commodity-hedging economics and the contract that has *no closed form* under Black–Scholes (which is why it's a textbook topic).

---

#### Why Averaging Cuts Volatility — The 1/3 Rule

Consider a continuous arithmetic average $\bar S_T = \tfrac{1}{T} \int_0^T S_t \ dt$ of a low-vol lognormal stock. To leading order in $\sigma$, $\log \bar S_T$ is approximately Gaussian, and a calculation using Itô / Fubini gives

$$
\mathrm{Var}(\log \bar S_T) \approx \sigma^2 T \cdot \tfrac{1}{3}.
$$

Compare: $\mathrm{Var}(\log S_T) = \sigma^2 T$. So the *effective volatility* of the average is

$$
\sigma_{\mathrm{eff}} \approx \frac{\sigma}{\sqrt{3}} \approx 0.577 \cdot \sigma .
$$

A continuous-monitor arithmetic Asian is approximately equivalent to a **vanilla with about 58% of the volatility**. That alone explains the 20–40% premium discount. Discrete Asians with $n$ equally spaced fixings at $t_i = iT/n$ give an effective vol $\sigma\sqrt{(n+1)(2n+1)/(6n^2)}$, which converges to $\sigma/\sqrt{3}$ as $n \to \infty$ (within 1% for $n \ge 30$).

> *Memory hook*: **Asian effective vol = $\sigma/\sqrt{3}$.** This number falls out of $(1/T) \int_0^T B_t \ dt$ having variance $T/3$, the famous identity.

---

#### Geometric Asian — The One With Closed Form

Define the geometric average $\bar G_T = \exp\big(\tfrac{1}{T} \int_0^T \log S_t \ dt\big)$. Because $\log S_t$ is a Brownian motion with drift under GBM, the time-average $\tfrac{1}{T}\int_0^T \log S_t \ dt$ is exactly Gaussian, so $\bar G_T$ is exactly **lognormal**.

That's a huge analytical win: the geometric Asian price has a **Black–Scholes-like closed form**. Roughly, replace the BS inputs as follows:

| BS input | Geometric Asian replacement |
| --- | --- |
| $S_0$ | $S_0 e^{-\tfrac{1}{2}(r - q - \tfrac{1}{6}\sigma^2) T}$ (effective forward) |
| $\sigma$ | $\sigma / \sqrt{3}$ (effective volatility) |
| $r, q$ | Same plus a small drift correction |

Plug into BS, get the price. Closed form, vega, delta, gamma — all in one shot. Production code uses this all the time as a sanity check.

The geometric Asian is rarely quoted in the market — buyers want an *arithmetic* average that reflects average cash spending. But the closed form is invaluable as a **control variate** for the arithmetic price.

---

#### Arithmetic Asian — No Closed Form, Three Workarounds

The sum (or integral) of lognormals is *not* lognormal. So the arithmetic Asian price has no closed form under Black–Scholes. Three standard production approaches:

**(1) Monte Carlo with the geometric Asian as a control variate.**

Simulate $N$ paths under $\mathbb Q$. On each path compute *both* the arithmetic Asian payoff $\Phi^{\mathrm{arith}}$ and the geometric Asian payoff $\Phi^{\mathrm{geo}}$. Form the control-variate estimator:

$$
\hat V^{\mathrm{cv}} = \frac{1}{N} \sum_i \Phi^{\mathrm{arith}}_i - \beta \left( \frac{1}{N} \sum_i \Phi^{\mathrm{geo}}_i - V^{\mathrm{geo}}_{\mathrm{exact}} \right).
$$

The optimal $\beta = \mathrm{Cov}(\Phi^{\mathrm{arith}}, \Phi^{\mathrm{geo}}) / \mathrm{Var}(\Phi^{\mathrm{geo}}) \approx 1$. Because correlation between arithmetic and geometric averages is *enormous* — typically 0.999+ — variance reduction is 50–500× on a desk run, *for free* per path. This is the canonical example of variance reduction in textbooks.

**(2) PDE with augmented state.**

Add the running average $A_t = \tfrac{1}{t} \int_0^t S_u \ du$ as a second state variable; solve the 2D PDE $V(S, A, t)$. Boundary conditions and the augmented coefficient (drift in $A$ is $(S - A)/t$) come from Itô's lemma on $A$. Used when calibration to a smile is needed (local-vol or stoch-vol) and MC is too slow.

**(3) Analytical approximations.**

Several closed-form approximations exist — Turnbull–Wakeman (moment matching with a shifted lognormal), Levy (lognormal approximation for the average), Curran (conditional-on-geometric-mean expansion). Accurate to a few basis points for typical parameters; useful inside a fast pricer or for closed-form Greeks.

---

#### Discrete vs Continuous Averaging

Real-world Asians use a **fixing schedule** — typically daily or weekly closes during a window. The pricing impact is small but real:

- Continuous-average price < discrete-average price, by an amount proportional to $\sigma\sqrt{\Delta t}$ where $\Delta t$ is the fixing interval.

- The geometric-Asian closed form has discrete and continuous versions; pick the one matching the contract.

- For MC, just sample on the fixing schedule — there is no Brownian-bridge-style adjustment needed (unlike barriers).

---

#### Floating-Strike Asians — A Different Animal

Instead of averaging the underlying and comparing to a fixed strike, a **floating-strike** Asian uses the average *as the strike*:

$$
\Phi^{\mathrm{float}} = (S_T - \bar S_T)^+
$$

Economic story: payoff is positive if the terminal price exceeds the average — a kind of "did the trend go up?" trade.

Pricing-wise: floating-strike Asians have closed-form solutions under specific exchange-option-like reductions (Kemna–Vorst); they reduce to a Margrabe-type problem with the average as a "second asset." Slightly easier than fixed-strike arithmetic.

---

#### Why This Matters in Practice

- **Commodity desks live on Asians.** Crude oil, natural gas, refined products, base metals — almost all "physical hedge" derivatives are average-price contracts. The OTC market is overwhelmingly Asian.

- **FX TWAP hedges.** Corporates with regular FX flows hedge with Asian options (TWAP = Time-Weighted Average Price), which match their actual averaging cost.

- **Cheaper than vanilla = popular structured-note ingredient.** A note offering "75% of upside on the average" is cheaper for the issuer than the corresponding vanilla; the note is sold to retail at a markup.

- **The control-variate textbook example.** Every variance-reduction tutorial (and most quant interviews on MC pricing) uses the arithmetic Asian + geometric control variate. Worth knowing cold.

---

#### Common Pitfalls

- **Confusing arithmetic and geometric.** They are *not* the same. Arithmetic ≥ geometric (AM-GM inequality), so an arithmetic call ≥ geometric call (same strike). Get the inequality direction right.

- **Forgetting the running-average drift in the PDE.** The augmented PDE has $\partial_t V + \tfrac{S-A}{t} \partial_A V + \tfrac{1}{2}\sigma^2 S^2 \partial_{SS} V + r S \partial_S V - r V = 0$. The $A$-drift term is non-standard and easy to drop.

- **Using vanilla vega for an Asian.** Asian vega is roughly $1/\sqrt{3}$ of vanilla vega due to the volatility scaling. Hedging an Asian with a vanilla 1-for-1 over-hedges.

- **Ignoring fixing irregularity.** Some contracts have geometric or volume-weighted averages, or "Asian-tail" averaging only in the last $k$ days. The standard $1/\sqrt{3}$ rule does not apply directly; recompute.

- **Treating sum of lognormals as lognormal.** Common moment-matching approximations (Levy, Turnbull–Wakeman) are useful but biased — at high vol or short horizons the error grows. Always validate against MC.

---

#### Memory Hook

> **Asian payoff** — based on the *average* of $S_t$ over the option's life, not on $S_T$.
>
> **Effective vol** — $\sigma_{\mathrm{eff}} \approx \sigma / \sqrt{3}$ for a continuous arithmetic average; that's the entire reason Asians are cheaper.
>
> **Geometric has closed form** (lognormal); **arithmetic does not** (sum-of-lognormals).
>
> **Production trick** — MC for arithmetic + geometric control variate gives 50–500× variance reduction. The textbook example.

---

#### Follow-up Questions Interviewers Ask

- **Q**: Why exactly does averaging cut volatility?
  **A**: $\mathrm{Var}\big(\tfrac{1}{T}\int_0^T B_t \ dt\big) = T/3$, not $T$. The mid-points of a Brownian path are positively correlated with each other and with the endpoints, so the average's variance is one-third of the endpoint's. Translating from log to level (under GBM, low-vol limit) gives effective vol $\sigma/\sqrt{3}$ for a continuous arithmetic average.

- **Q**: Why does the geometric Asian have a closed form but the arithmetic does not?
  **A**: $\log \bar G = (1/T) \int \log S_t \ dt$ is a linear functional of the log-price, which is Brownian motion with drift. Linear functionals of Gaussian processes are Gaussian, so $\bar G$ is lognormal — and lognormal payoffs price like Black–Scholes. The arithmetic average is a sum of lognormals, which has no convenient distribution.

- **Q**: Walk through the geometric-Asian-as-control-variate trick.
  **A**: For each MC path, compute both $\Phi^{\mathrm{arith}}$ and $\Phi^{\mathrm{geo}}$. The two are extremely correlated (>0.99). Replace the naive estimator $\bar\Phi^{\mathrm{arith}}$ with $\bar\Phi^{\mathrm{arith}} - \beta(\bar\Phi^{\mathrm{geo}} - V^{\mathrm{geo}} _ {\mathrm{exact}})$, where $\beta$ is fitted from the simulated paths and $V^{\mathrm{geo}} _ {\mathrm{exact}}$ comes from the closed form. Because the correlation is so high, the residual after subtracting the geometric component has tiny variance, and you get a 50–500× speedup over plain MC.

- **Q**: Compare Asian to vanilla — what about Greeks?
  **A**: Delta is roughly the same shape but smaller magnitude (the average tracks $S$ more slowly). Gamma is *much smaller* than vanilla (averaging smooths the payoff — no kink at $K$ in the payoff seen from $S_t$ for $t \lt T$). Vega is roughly $1/\sqrt{3}$ of vanilla. Theta is also smaller. The "smaller everywhere" pattern is consistent with the lower effective vol.

- **Q**: How does an Asian option help with manipulation risk?
  **A**: A vanilla pinned at expiry day creates a one-day window in which closing-price manipulation has maximum impact on payoff. An Asian over $n$ fixings dilutes that to $1/n$ of the impact per day — *and* makes the manipulation visible across multiple days, raising regulatory red flags. For commodities with thin spot markets and observed fix manipulation history (e.g., LIBOR), Asian payoffs are a structural deterrent.

- **Q**: When does the $\sigma/\sqrt{3}$ rule break down?
  **A**: At very high vol, the lognormal-of-average approximation degrades — the arithmetic average's distribution is increasingly skew-heavy. Also, with short averaging windows or only a few fixings, $\sigma_{\mathrm{eff}}$ depends on the discrete schedule (use $\sigma\sqrt{(n+1)(2n+1)/(6n^2)}$ for fixings at $t_i = iT/n$). And under stochastic vol, the rule applies to the *forward vol path*, not a single number — calibration matters.

---

**Difficulty**: Mid (path-dependent standard, ~70% of derivatives interviews — the *control-variate trick* and *geometric closed form* are the senior differentiators)

**Deep dive**: [Ch 17: Asian Worked Example](ch17_finite_difference_methods_advanced_monte_carlo.md#step-4-asian-option-monte-carlo-qmc), [Ch 16, §16.3.2: Variance Reduction](ch16_feynman_kac_computational_pricing.md#section-16-3-2-two-focused-variance-reduction-techniques)

**Related**: [Control variates](ch38_interview_numerical_mc.md#interview-variance-reduction), [Path-dependent](#interview-path-dependent), [Monte Carlo](ch38_interview_numerical_mc.md#interview-monte-carlo), [Exotic options](#interview-exotic), [Lookback](#interview-lookback)

---

<a id="interview-exotic"></a>
### 41.6 Lookback Options {#interview-lookback}

| Field | Value |
| --- | --- |
| Family | Path-dependent — Lookback |
| Phase | P8 (Medium) |
| Difficulty | Mid |
| Deep dive | [Ch 17, §17.2: Advanced Monte Carlo (Path Dependence)](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-advanced-monte-carlo-methods-10-12-pages) |

#### The Core Question

A vanilla call pays off based on the **terminal** stock price. A lookback option pays off based on the **best (or worst) price the stock ever reached** during the option's life. The buyer gets perfect hindsight — they always exercise at the optimal time, even though they couldn't see the future when they bought.

That sounds too good to be true, and the price reflects it. Lookback options are typically **40–80% more expensive than vanilla** — they are the most expensive simple exotic. Their reason to exist:

- **Executive compensation** — pay the CEO based on the *highest* stock price over a year, not the year-end price.

- **Currency hedging** with regret minimisation — lock in the best FX rate observed during a window.

- **Volatility plays** — lookback prices are highly sensitive to realised volatility; long-lookback positions are essentially long-vol bets.

The whole topic comes down to two ideas: **what does "max-over-path" mean as a random variable** (the reflection principle from Brownian motion) and **how do you price something that depends on a continuous-time supremum** (closed form via Goldman–Sosin–Gatto under BS).

---

#### The Four Variants — Fixed vs Floating Strike

Just like Asians, lookbacks come in two strike conventions:

**Fixed-strike lookbacks** (compare extreme to a fixed strike $K$):

- Fixed-strike call: $\Phi = (S_{\max} - K)^+$, where $S_{\max} = \max_{0 \le t \le T} S_t$.

- Fixed-strike put: $\Phi = (K - S_{\min})^+$, where $S_{\min} = \min_{0 \le t \le T} S_t$.

**Floating-strike lookbacks** (compare terminal value to extreme):

- Floating-strike call: $\Phi = S_T - S_{\min}$ (always non-negative — you get the spread between final and worst price).

- Floating-strike put: $\Phi = S_{\max} - S_T$ (you get the spread between best and final).

The floating versions have a clean economic interpretation: "you bought at the lowest price, sold at the terminal price" (call) or "you sold at the highest price, bought back at the terminal price" (put). The fixed versions are option-on-extreme: "strike of $K$ on the running max."

> *Memory hook*: **Floating lookback = guaranteed-best execution. Fixed lookback = option on the running extreme.**

---

#### Why Are Lookbacks So Expensive?

The path-supremum $S_{\max}$ is *strictly* larger than $S_T$ on every path with non-trivial volatility. So a lookback call's payoff dominates a vanilla call's payoff at the same $K$:

$$
(S_{\max} - K)^+ \ge (S_T - K)^+ \qquad \text{path-by-path} .
$$

By no-arbitrage, the lookback price is at least the vanilla price. The gap between them is what you pay for hindsight. Quantitatively, for a continuous-monitor lookback under BS:

- The premium scales roughly as $\sigma\sqrt{T}$ (more vol → bigger expected gap between max and terminal).

- For ATM 1-year options at $\sigma = 0.30$, the lookback is typically 60–80% more expensive than vanilla.

- For tiny $\sigma$ or short $T$, max ≈ terminal and the lookback approaches the vanilla price.

This is the volatility-bet interpretation — a lookback is a vanilla *plus* an additional position in realised vol over the option's life.

---

#### The Reflection Principle — Why Sup Has a Closed Form

The running maximum of a Brownian motion has a famous explicit law. For $W_t$ standard BM with $W_0 = 0$:

$$
\mathbb P\big( \max_{0 \le s \le T} W_s \ge a \big) = 2 \cdot \mathbb P( W_T \ge a ) \quad\text{for } a \gt 0 .
$$

This is the **reflection principle**: every path that reaches $a$ before $T$ can be reflected after the first hitting time, mapping the event "max ≥ $a$" onto two equally likely terminal-value events. The factor of 2 is the entire content.

Translating to GBM (multiplicative reflection in log-space) gives the joint density of $(S_T, S_{\max})$ in closed form. Integrating against the lookback payoff yields the **Goldman–Sosin–Gatto (1979) formula** — a Black–Scholes-like expression in the cumulative normal $N(\cdot)$, with extra terms reflecting the running-max distribution.

You don't need to memorise the closed form for an interview. The takeaways that matter:

- **Closed form exists** under continuous-monitor BS, derived from the reflection principle.

- **Floating-strike lookbacks** have particularly clean closed forms (Goldman–Sosin–Gatto).

- **Discrete-monitoring corrections** apply: the discretely-sampled running max underestimates the continuous one. The Broadie–Glasserman–Kou shift used for barriers also applies here:

$$
S^{\mathrm{cts}}_{\max} \approx S^{\mathrm{discrete}}_{\max} \cdot \exp\big(\beta_1 \sigma \sqrt{\Delta t}\big), \qquad \beta_1 \approx 0.5826 .
$$

---

#### Pricing — Three Approaches

| Method | Best for | Notes |
| --- | --- | --- |
| **Closed form** (Goldman–Sosin–Gatto, BS) | Continuous monitoring, vanilla payoff | Exact under BS; Greeks via differentiation |
| **PDE with augmented state** | Local-vol or stoch-vol calibration | Add running max $M_t$ as a state variable; 2D PDE |
| **Monte Carlo with bridge correction** | Path-dependent / multi-asset / complex models | Without bridge correction, discrete MC underestimates the continuous max |

The **PDE augmented state** approach uses Itô's lemma on the running max. The pair $(S_t, M_t)$ with $M_t = \max_{s \le t} S_s$ is Markov, and $M_t$ has a degenerate dynamic: $dM_t = 0$ for $S_t \lt M_t$, with reflection at $S_t = M_t$. The PDE has a Neumann boundary condition $\partial_M V = 0$ on the diagonal.

The **MC bridge correction** for the running max: between time-steps $t_i$ and $t_{i+1}$, the path may have a higher max than either endpoint. Conditioning on the two endpoints, the conditional distribution of the intra-step max is known in closed form (it's a Brownian bridge result). Add this expected intra-step max to the discrete-time max for a de-biased MC estimate.

---

#### Why This Matters in Practice

- **Executive compensation / employee stock options**. "ESOs" with high-water-mark vesting are essentially fixed-strike lookbacks. Pricing them correctly affects company financial reporting under IFRS 2 / ASC 718.

- **Structured products**. Many retail notes embed lookbacks: "100% of the highest index value over 5 years" type wrappers. The lookback premium is what makes the issuer profit.

- **FX hedging with regret aversion**. A treasurer who wants to hedge FX *and* not feel bad about it later buys a floating-strike lookback put: they always sell at the period high, no regret.

- **Volatility-strategy benchmark**. Lookback returns scale with realised vol, making them natural building blocks for vol-targeting and vol-trading strategies.

---

#### Common Pitfalls

- **Confusing fixed and floating.** Fixed-strike: $\max - K$ or $K - \min$. Floating-strike: $S_T - \min$ or $\max - S_T$. Get the convention right before computing anything.

- **Continuous-monitor pricing for discretely-monitored contracts.** Same Broadie–Glasserman–Kou shift as for barriers — without it, you over-price the discrete contract.

- **Underestimating sensitivity to vol.** Lookback vega is much higher than vanilla vega — the entire premium scales with realised vol. Hedging a lookback with vanilla vega 1-for-1 leaves a huge residual.

- **Ignoring the running-max correlation with terminal.** $S_{\max}$ and $S_T$ are positively correlated under GBM, but not perfectly. Models that assume independence (or perfect correlation) misprice lookbacks.

- **Using "lookback" loosely.** A "max of period closes" lookback is *not* the same as a "continuous max" lookback even within the same window — the former is a discrete-monitor variant. Term sheets often gloss over this distinction; pricers must not.

---

#### Memory Hook

> **Lookback payoff** — based on $S_{\max}$ or $S_{\min}$, not $S_T$. You always get the best historical price.
>
> **Premium** — typically 40–80% above vanilla; scales with realised vol, the price of "perfect hindsight."
>
> **Closed form** — Goldman–Sosin–Gatto under continuous BS, derived from the reflection principle.
>
> **Discrete monitoring** — multiply the continuous max by $\exp(0.5826 \sigma \sqrt{\Delta t})$ to convert (same constant as for barriers).
>
> **Hedging** — high vega, sensitive to *path*, not just terminal. Hedge with vol products, not vanilla.

---

#### Follow-up Questions Interviewers Ask

- **Q**: Why does the running maximum of Brownian motion have a closed-form distribution?
  **A**: The reflection principle. Any path that reaches level $a$ before time $T$ can be reflected about $a$ after the first hitting time, mapping the event "max ≥ $a$" onto equivalent terminal-value events. So $\mathbb P(\max \ge a) = 2 \mathbb P(W_T \ge a)$. The same idea, in log-space, gives the joint law of $(\log S_T, \log S_{\max})$ under GBM, which integrates against the lookback payoff to give a closed-form price.

- **Q**: Why are floating-strike lookbacks particularly tractable?
  **A**: The floating-strike payoff $S_T - S_{\min}$ depends only on the spread between terminal and minimum, and that spread has a clean distribution from the reflection principle (it is distributed as $|W_T - W_{\min}|$ scaled appropriately). Goldman–Sosin–Gatto wrote down the 1979 closed form for floating-strike lookbacks; fixed-strike versions have similar closed forms but slightly more terms.

- **Q**: How does a lookback compare to a vanilla in terms of Greeks?
  **A**: Delta: positive but smaller in magnitude than vanilla (the option already "has" some upside locked in). Gamma: typically smaller (the payoff is smoother because of the max-smoothing effect). Vega: substantially larger — the premium scales with realised vol, so vega is the dominant Greek. Theta: high in magnitude — losing time means losing potential further gains in $S_{\max}$.

- **Q**: How would you discretely simulate a lookback option?
  **A**: Standard MC with two refinements: (1) sample the running max on the contract's monitoring schedule (daily fix, etc.); (2) if the contract specifies continuous monitoring, apply the Broadie–Glasserman–Kou shift or the Brownian-bridge correction to estimate the intra-step max. Path-dependent MC with $N \sim 10^5$ converges to a few basis points; for stochastic-vol models, common random numbers across path sets help variance.

- **Q**: What's the difference between a lookback and an Asian, Greeks-wise?
  **A**: Asian: averaging reduces vol → lower vega than vanilla. Lookback: maxing amplifies tail sensitivity → higher vega than vanilla. They are opposite-direction modifications: Asians dampen path effects, lookbacks magnify them. Pricing-wise, Asians are cheaper than vanilla, lookbacks are more expensive.

- **Q**: Are lookbacks typically issued in practice, or just textbook exotics?
  **A**: Both. They are common in (a) executive compensation (high-water-mark vesting), (b) structured retail notes (especially in Asia and Europe), (c) FX hedging with regret-minimisation overlays, and (d) some commodity contracts. Pure lookback markets are not deep, but lookback features embedded in larger structured products are widespread.

---

**Difficulty**: Mid–Senior (exotic options, ~50% of derivatives interviews — *reflection principle* and *Goldman–Sosin–Gatto* are senior differentiators)

**Deep dive**: [Ch 17, §17.2: Advanced Monte Carlo (Path Dependence)](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-2-advanced-monte-carlo-methods-10-12-pages)

**Related**: [Asian options](#interview-asian), [Barrier options](#interview-barrier-options), [Path-dependent](#interview-path-dependent), [Exotic options](#interview-exotic), [Monte Carlo](ch38_interview_numerical_mc.md#interview-monte-carlo)

---

<a id="interview-cliquet"></a><a id="interview-eso"></a><a id="interview-homogeneity"></a>
### 41.7 Forward Start Options {#interview-forward-start}

| Field | Value |
| --- | --- |
| Family | Path-dependent — Forward Start |
| Phase | P8 (Medium) |
| Difficulty | Mid |
| Deep dive | [Ch 29: Forward Start Options](ch29_cross_asset_survey.md#forward-start-options) |

#### The Core Question

A vanilla call has its strike set today at trade time. A **forward start** option has a different deal: the contract is *signed* today (and the premium paid today), but the strike is *set later*, at some future date $T_1$, based on the spot at that time. After $T_1$, the contract behaves like a vanilla call (or put) with strike $K = \alpha \cdot S_{T_1}$ for some moneyness multiplier $\alpha$ (often $\alpha = 1$, i.e., struck ATM at $T_1$).

Why does this exist? Two main use cases:

- **Employee stock options (ESOs)**. The grant date is today, but the strike is set on the *vest date* (typically 1–3 years out, ATM at vest). This delays the strike-setting until the employee has actually performed.

- **Cliquet (ratchet) options**. A series of consecutive forward-start options — period 1 sets strike at $S_{T_1}$ and pays at $T_2$; period 2 sets strike at $S_{T_2}$ and pays at $T_3$; and so on. Used for long-dated structured products that "lock in" annual gains.

The reason this is a textbook topic is the **homogeneity trick**: under Black–Scholes, the price scales linearly with spot, so the entire forward-start contract has a Black–Scholes-like closed form that depends only on the *forward volatility* between $T_1$ and $T_2$ — not on spot today.

---

#### The Setup

A forward-start call with strike-setting time $T_1$, expiry $T_2 \gt T_1$, and moneyness multiplier $\alpha$ has payoff at $T_2$:

$$
\Phi(\text{path}) = (S_{T_2} - \alpha \cdot S_{T_1})^+ .
$$

At time $T_1$, conditional on knowing $S_{T_1}$, this becomes a vanilla call with strike $K^{T_1} = \alpha \cdot S_{T_1}$ and remaining maturity $T_2 - T_1$. So the contract is effectively "a vanilla call to be issued at $T_1$ with strike at $\alpha$ times then-current spot."

---

#### The Homogeneity Trick — Why the Formula Is Clean

Under Black–Scholes, the vanilla call price is **linearly homogeneous** in $(S, K)$:

$$
C_{\mathrm{BS}}(S, K, \sigma, T) = S \cdot c_{\mathrm{BS}}\left(\frac{K}{S}, \sigma, T\right) \cdot \text{(deflators)} ,
$$

i.e., scaling $S$ and $K$ by the same factor scales the price by the same factor. So at time $T_1$, the value of the forward-start call is

$$
V_{T_1} = e^{-q(T_2 - T_1)} \cdot S_{T_1} \cdot c_{\mathrm{BS}}(\alpha, \sigma_{\mathrm{fwd}}, T_2 - T_1),
$$

where $\sigma_{\mathrm{fwd}}$ is the (forward) Black–Scholes volatility for the period $[T_1, T_2]$ and $c_{\mathrm{BS}}$ is the BS call value with $S_0 = 1$ and strike $\alpha$. The dependence on $S_{T_1}$ is *only* through the linear factor in front.

To get the price today, take the time-zero risk-neutral expectation:

$$
V_0 = e^{-r T_1} \cdot \mathbb E^{\mathbb Q}[V_{T_1}] = e^{-q (T_2 - T_1)} \cdot \mathbb E^{\mathbb Q}[e^{-r T_1} \cdot S_{T_1}] \cdot c_{\mathrm{BS}}(\alpha, \sigma_{\mathrm{fwd}}, T_2 - T_1) .
$$

Under risk-neutral GBM with continuous dividend yield $q$, $e^{-r T_1} \mathbb E^{\mathbb Q}[S_{T_1}] = S_0 e^{-q T_1}$. So:

$$
\boxed{ V_0^{\mathrm{forward-start}} = S_0 \cdot e^{-q T_1} \cdot c_{\mathrm{BS}}(\alpha, \sigma_{\mathrm{fwd}}, T_2 - T_1) }
$$

For ATM-at-vest ($\alpha = 1$), this is the BS value of an ATM call with maturity $T_2 - T_1$, scaled by today's dividend-discounted spot.

> *Memory hook*: **Forward start = vanilla on a "unit spot" with the period-2 forward vol, scaled by dividend-adjusted spot today.**

---

#### What "Forward Vol" Means

The volatility $\sigma_{\mathrm{fwd}}$ entering the formula is **not** today's spot volatility. It's the **expected volatility of $S$ between $T_1$ and $T_2$** — the *forward variance* over that window:

$$
\sigma_{\mathrm{fwd}}^2 \cdot (T_2 - T_1) = \int_{T_1}^{T_2} \sigma^2(t) \ dt ,
$$

(in a deterministic-vol model) or, more generally, the implied vol of an ATM option *struck at* $S_{T_1}$ and expiring at $T_2$ — which is a forward-volatility object that requires a stochastic-vol or local-vol model to calibrate properly.

This is why forward-start pricing is **diagnostic for vol-surface models**:

- **Black–Scholes (constant $\sigma$)**: $\sigma_{\mathrm{fwd}} = \sigma$, full stop. But then forward-start has the same vol as spot start — empirically wrong.

- **Local volatility**: forward-vol is determined by the local-vol surface. Local-vol models tend to give *too low* forward vols (the smile flattens as $T_1$ grows — the so-called "forward-skew problem").

- **Stochastic volatility (Heston, SABR)**: forward vols are stochastic and can be calibrated to match observed forward-skew. This is the main reason stoch-vol models exist in production.

> *Practical*: pricing forward-start options correctly requires getting the forward-skew right. Local-vol prices forward-start options too cheap; stoch-vol prices them in the right ballpark; stoch-local-vol blends both.

---

#### Cliquet — Forward Starts in a Chain

A cliquet is a sum of forward-start options on consecutive periods:

$$
\text{Cliquet payoff} = \sum_{i=1}^{n} \big( \alpha_i \cdot S_{T_i} - \beta_i \cdot S_{T_{i-1}} \big)^+
$$

Each summand is itself a forward-start call (with the strike set at the start of period $i$). Common variants:

- **Plain cliquet** — sum of forward-start calls (long-vol bet on forward smile).

- **Floored cliquet** — each period's payoff floored at zero (already true for calls); plus a *global* cap on total payoff.

- **Reverse cliquet** — pays a *fixed* coupon minus realized losses (short-vol structure).

Cliquets are extremely sensitive to forward-vol assumptions — they are used by structurers as a way to express vol-surface views, and by quants to test vol models.

---

#### Why This Matters in Practice

- **Employee stock option (ESO) accounting**. IFRS 2 / ASC 718 require fair-value accounting for ESOs; many ESOs have grant-date strike-setting features that make them forward-start in form. Expense recognition over the vesting period uses forward-start pricing.

- **Cliquet structured notes**. Common in retail and institutional structured-product markets, especially in Europe and Asia. Sensitive to forward smile, hence to vol-model choice.

- **Vega bucketing**. Forward-start options give vega in the $[T_1, T_2]$ bucket *only* — they're a clean instrument for trading the forward-vol curve. Used for hedging long-dated options whose vega is concentrated in specific forward periods.

- **Vol-model validation**. Pricing forward-start options is a sharp test of any vol-surface model. Models that match vanilla prices but get forward-start wildly wrong are common; the forward-vol calibration is the discriminator.

---

#### Common Pitfalls

- **Using spot vol instead of forward vol.** Most common error. Always use the forward implied vol for the period $[T_1, T_2]$ — not today's vol of an option expiring at $T_2$.

- **Local-vol underprices forward starts.** The local-vol model's forward smile is flatter than the spot smile at time $T_1$, so it under-prices forward-start options. Calibrate to a stochastic-vol or local-stochastic-vol blend if forward starts matter.

- **Forgetting dividend yield $q$.** The factor $e^{-q T_1}$ in front of the BS price is essential — for high-dividend names, ignoring it underprices the contract by 5–15%.

- **Confusing "forward start" with "deferred start."** A deferred-start option has strike fixed today but only becomes exercisable later. Forward-start has strike set later. Different beasts; different prices.

- **Ignoring path-dependence of the strike.** With $\alpha \ne 1$, or with strikes set as the *average* over a window leading up to $T_1$, the contract is more complex than the simple homogeneity formula admits.

---

#### Memory Hook

> **Forward start** — strike set at $T_1$ as $\alpha \cdot S_{T_1}$; option expires at $T_2 \gt T_1$.
>
> **Homogeneity formula** — $V_0 = S_0 \cdot e^{-q T_1} \cdot c_{\mathrm{BS}}(\alpha, \sigma_{\mathrm{fwd}}, T_2 - T_1)$. The price scales linearly in spot.
>
> **Forward vol, not spot vol** — the BS input is the forward implied vol $\sigma_{\mathrm{fwd}}$ over $[T_1, T_2]$, not today's spot vol.
>
> **Diagnostic for vol models** — local-vol underprices forward starts; stoch-vol gets them right. Cliquets are extreme cases.

---

#### Follow-up Questions Interviewers Ask

- **Q**: Walk through the homogeneity argument from scratch.
  **A**: Under BS, $C(S, K, \sigma, T) = S \cdot N(d_1) - K e^{-rT} N(d_2)$. Both $d_1$ and $d_2$ depend on $\log(S/K)$, so they are unchanged if $S$ and $K$ both scale by a common factor; the rest of the formula is linear in $(S, K)$. Hence $C(\lambda S, \lambda K) = \lambda C(S, K)$. At time $T_1$, the forward-start call has $K = \alpha S_{T_1}$, so its value is $S_{T_1} \cdot c(\alpha)$ for some function $c$. Take risk-neutral expectation: $\mathbb E^{\mathbb Q}[e^{-rT_1} S_{T_1}] = S_0 e^{-qT_1}$, giving the closed form.

- **Q**: How does the vol-model choice affect forward-start prices?
  **A**: Black–Scholes (constant vol) — forward vol equals spot vol. Local-vol — forward vol is determined by the local-vol surface and tends to be too flat (smile-flattening property). Stochastic-vol (Heston, SABR) — forward vols are stochastic and reflect the term structure of vol-of-vol; can match observed forward smile. Stoch-local-vol — best of both; production standard for forward-start books.

- **Q**: What's the forward-skew problem?
  **A**: In equity options, the spot smile is downward-sloping ("smirk"). Local-vol models match this perfectly today — but as time passes, the model's *forward* smile (the smile observed at a future date) becomes much flatter than what's observed in real markets. Forward-start options are sensitive to this forward smile, so local-vol systematically *underprices* them. Fix: stochastic-vol or local-stoch-vol models.

- **Q**: How would you hedge a forward-start option before $T_1$?
  **A**: Before $T_1$, the option has linear delta in spot (from the $S_0 \cdot e^{-qT_1}$ factor) and forward-vega concentrated in $[T_1, T_2]$. Hedge: long $e^{-qT_1} \cdot c_{\mathrm{BS}}(\alpha, \sigma, T_2-T_1)$ shares of stock for delta; long forward-vol via variance swaps in the relevant period or vanilla options at $T_1$ and $T_2$ for vega. Re-hedge as forward vols move.

- **Q**: How does a cliquet differ from a single long-dated vanilla?
  **A**: A vanilla pays based on terminal-vs-strike. A cliquet pays based on the *sum of period-by-period gains*, with the strike resetting each period. Two consequences: (a) the cliquet has *less* exposure to the long-term drift (each period restarts ATM), and (b) much *more* exposure to forward vol/skew. Cliquets are nearly pure forward-vol products, while vanillas have mixed forward/spot vol exposure.

---

**Difficulty**: Mid–Senior (structured products, ~55% of derivatives interviews — *forward-vol* and *vol-model diagnostics* are clear senior topics)

**Deep dive**: [Ch 29: Forward Start Options](ch29_cross_asset_survey.md#forward-start-options)

**Related**: [Cliquet options](#interview-cliquet), [Employee stock options](#interview-eso), [Homogeneity](#interview-homogeneity), [Vol term structure](ch37_interview_vol_surface_models.md#interview-forward-vol), [Asian options](#interview-asian)

---

## 41.c Multi-asset

<a id="interview-installment"></a><a id="interview-bivariate"></a>
### 41.8 Compound Options {#interview-compound}

| Field | Value |
| --- | --- |
| Family | Multi-asset — Compound |
| Phase | P8 (Medium) |
| Difficulty | Mid |
| Deep dive | [Ch 13, §13.5: Tree Methods (for compound options)](ch13_american_options_early_exercise.md#section-13-5-binomial-and-trinomial-tree-methods) |

#### The Core Question

A vanilla option gives you the right to buy (or sell) the *underlying stock* at a specified price. A **compound option** gives you the right to buy (or sell) *another option* at a specified price. It is an **option on an option**.

This sounds like a textbook curiosity — and to a first approximation, it is — but it solves three real problems:

- **Installment options**. Pay the premium in pieces over time; abandon if you no longer want the option. Each payment-or-abandon decision is a compound option.

- **Real options in capital budgeting**. The right to invest in a project that itself contains future flexibility (the right to expand, extend, abandon) is a compound option. This is the "compound real options" framework that underpins modern project finance.

- **Sequential decisions under uncertainty**. Any structure where you make a decision today that grants you the right to make another decision later is, mathematically, a compound option.

The reason it's a senior topic: pricing involves a **bivariate normal CDF** under Black–Scholes — there is a closed form (Geske 1979), but it's the first place where most candidates meet $\mathcal{N}_2(\rho)$ in practice.

---

#### The Four Variants

A compound option is parameterised by:

- The *outer* option's type (call or put on the inner option).

- The *inner* option's type (call or put on the underlying).

- Two strikes — $K_1$ for the outer (the price you pay at $T_1$ to acquire the inner) and $K_2$ for the inner (the strike of the underlying option).

- Two maturities — $T_1$ (outer expiry) and $T_2$ (inner expiry), with $T_1 \lt T_2$.

The four variants:

| Type | Payoff at $T_1$ | Economic meaning |
| --- | --- | --- |
| **Call on call** | $(C(S_{T_1}, T_2 - T_1, K_2) - K_1)^+$ | Right to *buy* a call at $T_1$ for $K_1$ |
| **Put on call** | $(K_1 - C(S_{T_1}, T_2 - T_1, K_2))^+$ | Right to *sell* a call at $T_1$ for $K_1$ |
| **Call on put** | $(P(S_{T_1}, T_2 - T_1, K_2) - K_1)^+$ | Right to *buy* a put at $T_1$ for $K_1$ |
| **Put on put** | $(K_1 - P(S_{T_1}, T_2 - T_1, K_2))^+$ | Right to *sell* a put at $T_1$ for $K_1$ |

Where $C(S, T, K)$ and $P(S, T, K)$ are the BS values of the inner call/put.

---

#### The Geske Closed Form — Why It's Bivariate

For a **call on a call** under BS, the price has a closed form involving the bivariate normal CDF:

$$
V_0 = S_0 \cdot \mathcal N_2(d_1^\ast, d_1; \rho) - K_2 \cdot e^{-r T_2} \cdot \mathcal N_2(d_2^\ast, d_2; \rho) - K_1 \cdot e^{-r T_1} \cdot N(d_2^\ast) ,
$$

where:

- $S^\ast$ is the **critical spot** at $T_1$ that makes the inner call worth exactly $K_1$ (solved numerically — $C(S^\ast, T_2 - T_1, K_2) = K_1$).

- $d_1^\ast, d_2^\ast$ are BS-style $d_1, d_2$ for the **outer** maturity $T_1$ with the critical strike $S^\ast$ in place of $K$.

- $d_1, d_2$ are BS-style $d_1, d_2$ for the *combined* maturity $T_2$ with strike $K_2$.

- $\rho = \sqrt{T_1 / T_2}$ is the correlation parameter for the bivariate normal (the natural correlation between two log-prices observed at $T_1$ and $T_2$).

Three things to notice:

- **Nested structure**. The formula has an outer-and-inner decomposition: the outer integral runs over $S_{T_1}$ above the critical level $S^\ast$ (where exercise is optimal); the inner integral is the BS expectation over $S_{T_2}$.

- **Bivariate normal, not univariate**. The price depends on the *joint* distribution of $S_{T_1}$ and $S_{T_2}$, with the natural Brownian-motion correlation $\rho = \sqrt{T_1/T_2}$.

- **Critical spot $S^\ast$**. You exercise the outer option iff the inner is worth at least $K_1$ at $T_1$; that condition pins down $S^\ast$. No closed form for $S^\ast$, but a 1D root-find.

> *Memory hook*: **Compound option = vanilla on a vanilla. Closed form: bivariate normal with $\rho = \sqrt{T_1/T_2}$ and a critical spot $S^\ast$ where the inner equals the outer strike.**

---

#### The Installment Option — A Compound in Disguise

An **installment option** lets the buyer pay the premium in instalments over the option's life. After each instalment payment, they can either continue (paying the next instalment) or abandon (no further payments, no payoff). Each payment date is a compound-option decision.

Concretely: an option with $n$ instalment dates is a *call on a call on a call ... on a call* — an $n$-fold compound option. Each layer of compounding is the option to pay the next instalment.

For $n = 2$ this is just a Geske-style call-on-call. For larger $n$, no closed form — but trees and finite-difference methods scale linearly in $n$ (apply the compound-option logic at each instalment date).

Use case: a corporate hedger uncertain whether they'll need protection over a long horizon. Buy a vanilla put now and pay full premium today, *or* buy a 4-instalment installment put and pay 25% each quarter, with the option to abandon at any quarter. The latter is cheaper if you might not need it.

---

#### Pricing — Three Approaches

| Method | Best for | Notes |
| --- | --- | --- |
| **Closed form (Geske)** | Black–Scholes, two layers | Bivariate normal CDF; root-find for $S^\ast$ |
| **Binomial / trinomial tree** | More layers, dividend dates, smile via local-vol grid | Backward induction with two-layer payoff |
| **Monte Carlo** | High-dimensional, multi-asset compounds | Need to *estimate* inner option value at $T_1$ on each path — typically with regression (Longstaff–Schwartz style) |

The MC approach for compound options is essentially the same as LSM for Americans — the inner-option value at $T_1$ is unknown along a simulated path, so you estimate it via regression on path state. This connects compound options conceptually to American-option pricing.

---

#### Why This Matters in Practice

- **Real options / capital budgeting**. The "option to invest" in a project that has further "options to expand or abandon" is the canonical compound real option. Financial valuations of multi-stage R&D or pharma pipelines explicitly use compound-option pricing (Schwartz–Trigeorgis, Copeland–Antikarov).

- **Installment-premium structures**. Used in OTC markets for buyers who want flexibility around premium payment timing. Common in commodities and FX hedging.

- **Vol term-structure trades**. Compound options have *two* vegas — vol over $[0, T_1]$ and vol over $[T_1, T_2]$ — and they appear with different signs and magnitudes. A compound option is a clean way to express views on the vol term structure.

- **Pricing engine validation**. The Geske formula is one of the canonical "closed-form sanity checks" for any production pricer that handles bivariate-normal terms. If your pricer gets compound options right, the bivariate-normal CDF code is well tested.

---

#### Common Pitfalls

- **Wrong correlation in $\mathcal{N}_2$.** The natural correlation is $\rho = \sqrt{T_1/T_2}$ (covariance of two BM observations divided by stdev product). Using independence ($\rho = 0$) badly underprices.

- **Forgetting the critical spot $S^\ast$.** Without solving $C(S^\ast, T_2-T_1, K_2) = K_1$, the formula is meaningless. $S^\ast$ has no closed form — use Newton or bisection.

- **Confusing two strikes and two maturities.** $K_1$ is the cost to buy the inner option at $T_1$; $K_2$ is the strike of the inner. $T_1 \lt T_2$ always. Mixing them gives wrong prices.

- **Ignoring forward-vol effects.** Like forward-start options, compound prices depend on vol over $[T_1, T_2]$ — not just spot vol today. Local-vol models tend to underprice; calibration to forward smile matters.

- **Treating an installment option as a single compound.** It's an $n$-fold nested compound, not just a 2-fold. Each instalment date is a fresh decision.

---

#### Memory Hook

> **Compound option** — option whose underlying is itself an option. Two strikes ($K_1$, $K_2$), two maturities ($T_1 \lt T_2$).
>
> **Geske formula** — closed form for call-on-call under BS using $\mathcal{N}_2(\rho)$ with $\rho = \sqrt{T_1/T_2}$ and a critical spot $S^\ast$ where inner $= K_1$.
>
> **Installment option** — chain of compound options; each instalment is the option to continue.
>
> **Real options** — the framework for valuing multi-stage projects with embedded flexibility.

---

#### Follow-up Questions Interviewers Ask

- **Q**: Sketch the Geske pricing argument.
  **A**: The outer call is exercised at $T_1$ iff the inner call is worth at least $K_1$, which corresponds to $S_{T_1} \ge S^\ast$ for some critical spot $S^\ast$. Risk-neutral pricing: $V_0 = e^{-rT_1} \mathbb E^{\mathbb Q}[(C(S_{T_1}, T_2 - T_1, K_2) - K_1)^+]$. Substitute the BS form for the inner call and integrate; the result is a bivariate-normal expression because the integrand depends on both $S_{T_1}$ (via the indicator $S_{T_1} \ge S^\ast$) and $S_{T_2}$ (via the inner payoff at $T_2$). The natural correlation between log-prices at $T_1$ and $T_2$ is $\sqrt{T_1/T_2}$.

- **Q**: Where does $\rho = \sqrt{T_1/T_2}$ come from?
  **A**: Under GBM, $\log S_{T_1}$ and $\log S_{T_2}$ are jointly normal with $\mathrm{Cov}(\log S_{T_1}, \log S_{T_2}) = \sigma^2 T_1$ (covariance of $W_{T_1}$ and $W_{T_2}$ is $\min(T_1, T_2) = T_1$). Standard deviations are $\sigma\sqrt{T_1}$ and $\sigma\sqrt{T_2}$. So the correlation is $\sigma^2 T_1 / (\sigma^2 \sqrt{T_1 T_2}) = \sqrt{T_1/T_2}$.

- **Q**: How do you find the critical spot $S^\ast$?
  **A**: It's the unique $S$ that makes the inner option worth exactly $K_1$ at $T_1$: $C^{\mathrm{BS}}(S^\ast, T_2 - T_1, K_2, \sigma, r, q) = K_1$. Since $C^{\mathrm{BS}}$ is monotonically increasing in $S$, this is a 1D root-find. Use Newton (with explicit BS delta as the derivative) or bisection on $[\epsilon, 100K_2]$. Production code converges in ~5 iterations.

- **Q**: How does an installment option compare in price to a vanilla?
  **A**: An installment option is *cheaper than the upfront-vanilla equivalent* (you're paying for less of the time-value over the contract's life because of the abandon-on-each-instalment optionality). Roughly, the installment premium adds up to less than the vanilla premium, and the difference is the value of the embedded sequential abandonment options.

- **Q**: How does compound-option vega differ from vanilla vega?
  **A**: A vanilla has one vega — sensitivity to spot vol. A compound has *two* vegas: (a) sensitivity to vol over $[0, T_1]$, which moves the distribution of $S_{T_1}$ at the outer expiry, and (b) sensitivity to vol over $[T_1, T_2]$, which moves the value of the inner option at $T_1$. These two vegas can have different signs and very different magnitudes, making compound options useful for trading vol-term-structure views.

- **Q**: What's the connection between compound options and Bermudan options?
  **A**: Both involve sequential decisions under uncertainty. A compound option is the simplest 2-stage Bermudan (decide at $T_1$ whether to continue to a vanilla expiring at $T_2$). An $n$-instalment compound is essentially a Bermudan option with $n$ exercise dates and a particular cost structure. Pricing methods (LSM, trees) overlap directly.

---

**Difficulty**: Senior (exotic structures, ~40% of derivatives interviews — *bivariate normal pricing* and *real-options* connection are clear senior topics)

**Deep dive**: [Ch 13, §13.5: Tree Methods (for compound options)](ch13_american_options_early_exercise.md#section-13-5-binomial-and-trinomial-tree-methods)

**Related**: [Exotic options](#interview-exotic), [Bivariate normal](#interview-bivariate), [Installment](#interview-installment), [Vol term structure](ch37_interview_vol_surface_models.md#interview-forward-vol), [Forward start](#interview-forward-start), [LSM](#interview-lsm)

---

<a id="interview-spread"></a>
### 41.9 Exchange Options (Margrabe) {#interview-exchange}

| Field | Value |
| --- | --- |
| Family | Multi-asset — Exchange |
| Phase | P8 (Medium) |
| Difficulty | Mid |
| Deep dive | [Ch 14, §14.5.4B: Exchange Option (Margrabe)](ch14_change_of_measure_girsanov.md#1454b-application---exchange-option-margrabe-formu), [Ch 29: Multi-Asset Exotics](ch29_cross_asset_survey.md#multi-asset-exotics) |

#### The Core Question

A vanilla call gives you the right to buy a stock at a *fixed* strike $K$ in cash. An **exchange option** (also called a Margrabe option, after William Margrabe's 1978 paper) gives you the right to exchange one risky asset for another. Payoff:

$$
\Phi = (S_1 - S_2)^+
$$

The "strike" is now *another stochastic asset* $S_2$, not a fixed cash amount. You can think of $S_2$ as a "stochastic strike" — and the question becomes: what's the option to swap one risky thing for another worth?

The answer is famously elegant: **the same Black–Scholes formula, with no interest rate and an effective volatility built from the joint distribution of the two assets.** The pricing argument is also a textbook example of the **change-of-numeraire trick** — using $S_2$ itself as the numeraire turns the two-asset problem into a one-asset problem.

This makes Margrabe's formula one of the cleanest results in derivatives, and the canonical entry point to multi-asset option pricing.

---

#### The Margrabe Formula

Under Black–Scholes-style dynamics where each asset has GBM dynamics with volatility $\sigma_1, \sigma_2$ and correlation $\rho$, paying continuous dividend yields $q_1, q_2$:

$$
V_0 = S_1 e^{-q_1 T} N(d_1) - S_2 e^{-q_2 T} N(d_2)
$$

where

$$
d_1 = \frac{\ln(S_1 / S_2) + (q_2 - q_1 + \tfrac{1}{2} \hat\sigma^2) T}{\hat\sigma \sqrt{T}}, \qquad d_2 = d_1 - \hat\sigma \sqrt{T}
$$

and the **effective volatility** is the volatility of the ratio $S_1/S_2$:

$$
\boxed{ \hat\sigma^2 = \sigma_1^2 + \sigma_2^2 - 2 \rho \sigma_1 \sigma_2 }
$$

Three things to read off the formula:

- **No interest rate $r$ appears.** The risk-free rate cancels out — the option is on a *ratio* of two assets, both of which are tradable, and the riskless asset is irrelevant.

- **The effective vol is the vol of $S_1/S_2$.** Computed from $\sigma_1$, $\sigma_2$, $\rho$ exactly the way you'd compute the vol of any ratio of correlated lognormals.

- **The structure is Black–Scholes with $S_2$ as the strike.** Replace $S$ with $S_1$ and $K e^{-rT}$ with $S_2 e^{-q_2 T}$ in BS, and use $\hat\sigma$ as the vol; you get exactly the Margrabe formula.

---

#### Why Correlation Is Everything

The effective volatility $\hat\sigma^2 = \sigma_1^2 + \sigma_2^2 - 2 \rho \sigma_1 \sigma_2$ is the entire reason this contract exists. Three regimes worth memorising:

| Correlation $\rho$ | $\hat\sigma$ | Option price | Intuition |
| --- | --- | --- | --- |
| $\rho = +1$ | $\lvert\sigma_1 - \sigma_2\rvert$ | Cheap | Ratio is nearly constant — little chance of payoff |
| $\rho = 0$ | $\sqrt{\sigma_1^2 + \sigma_2^2}$ | Mid-range | Independent assets |
| $\rho = -1$ | $\sigma_1 + \sigma_2$ | Expensive | Ratio is highly volatile |

The exchange option is **long correlation-vol**: holding it benefits from any divergence between $S_1$ and $S_2$, regardless of which one moves. Conversely, *high correlation kills the option's value*. This is the canonical "correlation trade" in equity exotics.

> *Memory hook*: **Margrabe = BS with vol-of-ratio. High correlation = low spread vol = cheap.**

---

#### The Derivation — Change of Numeraire in One Slide

The slick proof of Margrabe uses **the dividend-reinvested $S_2$ as numeraire** — i.e. $\tilde S_2(t) = S_2(t) e^{q_2 t}$, the value of "hold one share of asset 2 and reinvest its dividends." Under the measure $\mathbb Q^{\tilde S_2}$, the deflated tradeable $S_1 e^{q_1 t} / \tilde S_2$ is a martingale, and the ratio $X_t = S_{1,t} / S_{2,t}$ has dynamics

$$
\frac{\mathrm dX_t}{X_t} = (q_2 - q_1) \ \mathrm dt + \sigma_1 \ \mathrm dW^{*,1}_t - \sigma_2 \ \mathrm dW^{*,2}_t
$$

with diffusion volatility $\hat\sigma$ given by the formula above. (In the no-dividend case $q_1 = q_2 = 0$, the drift vanishes and $X$ is itself a martingale, the textbook simplification.)

The exchange-option payoff $(S_1 - S_2)^+ = S_2 \cdot (X_T - 1)^+$, deflated by $\tilde S_2(T) = S_2(T) e^{q_2 T}$, becomes a *single-asset* expectation in $X$:

$$
\frac{V_0}{S_{2,0}} = e^{-q_2 T} \cdot \mathbb E^{\mathbb Q^{\tilde S_2}}\big[(X_T - 1)^+\big] .
$$

Under $\mathbb Q^{\tilde S_2}$, $X_T$ is lognormal with drift $q_2 - q_1$ and vol $\hat\sigma$, so the expectation is a Black–Scholes value with rate $q_2$, yield $q_1$, spot $X_0 = S_{1,0}/S_{2,0}$, strike $1$. Multiplying through by $S_{2,0}$ unfolds to the Margrabe formula. The change-of-numeraire trick is what kills both the interest rate (the riskless asset never enters) and one of the two stochastic dimensions (now a 1D problem in $X$).

> *Memory hook*: **Use the dividend-reinvested $S_2$ as numeraire — the problem reduces to a vanilla call on the ratio $X = S_1/S_2$, with rate $q_2$, yield $q_1$, and the riskless rate $r$ gone entirely.**

---

#### Worked Example

Take $S_1 = 100$, $S_2 = 100$ (ATM exchange), $\sigma_1 = 0.30$, $\sigma_2 = 0.25$, $T = 1$, $q_1 = q_2 = 0$.

**Case A — uncorrelated ($\rho = 0$)**:

$$
\hat\sigma = \sqrt{0.09 + 0.0625} = \sqrt{0.1525} \approx 0.391 .
$$

Price ≈ ATM BS at $\hat\sigma \approx 0.39$, $T = 1$ — about $15.5$.

**Case B — highly correlated ($\rho = +0.8$)**:

$$
\hat\sigma = \sqrt{0.09 + 0.0625 - 2(0.8)(0.30)(0.25)} = \sqrt{0.0325} \approx 0.180 .
$$

Price ≈ ATM BS at $\hat\sigma \approx 0.18$ — about $7.2$. **Less than half** of Case A.

**Case C — anti-correlated ($\rho = -0.5$)**:

$$
\hat\sigma = \sqrt{0.09 + 0.0625 + 2(0.5)(0.30)(0.25)} = \sqrt{0.2275} \approx 0.477 .
$$

Price ≈ ATM BS at $\hat\sigma \approx 0.48$ — about $19.0$.

The exchange option price varies by *2–3×* across plausible correlation values. This is why the implied correlation in two-asset products is the single most important calibration parameter.

---

#### Why This Matters in Practice

- **M&A and stock-for-stock deals**. When firm A bids for firm B with shares (instead of cash), the target's shareholders effectively own an exchange option: receive $\alpha$ shares of A in exchange for $1$ share of B. Pricing the "M&A risk arbitrage" trade reduces to Margrabe.

- **Spread options on commodities**. WTI–Brent crude spread, heating oil–gasoline (crack spread), light–heavy crude differential. All are exchange options on energy markets, with embedded correlation views.

- **Quality spread / convergence trades**. Long the cheap asset, short the expensive one — exchange options are the natural way to express such trades with optionality.

- **Asset allocation flexibility**. A pension fund's right to switch between two asset classes (e.g., equities vs bonds) is a multi-period exchange option; Margrabe is the building block.

- **Outperformance options**. "Pay 100% × max(stock A return, stock B return)" — embed exchange options on the relative performance.

---

#### Common Pitfalls

- **Using $\sigma_1^2 + \sigma_2^2$ without the correlation term.** The most common mistake. Without $-2\rho\sigma_1\sigma_2$, you implicitly assume independence and badly misprice for correlated assets (typical equity-equity $\rho \sim 0.5$–0.7).

- **Forgetting dividend yields are different.** $q_1$ and $q_2$ both appear in $d_1$, but with opposite signs (only $q_2 - q_1$ matters). Mixing them flips the price's response to dividend changes.

- **Treating $\rho$ as observable.** Correlation between two equity returns is famously *unstable* — it spikes during crises, drifts in normal times, and depends on the estimation window. Pricing-day correlation may not match settlement-day correlation.

- **Skipping the numeraire change.** Trying to compute $\mathbb E[(S_{1,T} - S_{2,T})^+]$ directly under $\mathbb Q$ is a 2D integral over a non-trivial domain. The numeraire trick reduces it to a 1D BS expectation. Always use it.

- **Assuming Margrabe handles three or more assets.** The formula is two-asset. Spread options on baskets (e.g., crack spread = unleaded + heating oil $-$ 2 × WTI) need higher-dimensional methods (Kirk's approximation, Bachelier-style Gaussian approximation, MC).

---

#### Memory Hook

> **Exchange option** — payoff $(S_1 - S_2)^+$. The "strike" is another stochastic asset, not a fixed cash amount.
>
> **Margrabe formula** — Black–Scholes with $S_2$ in place of strike, no interest rate, and effective vol $\hat\sigma$.
>
> **Effective vol** — $\hat\sigma^2 = \sigma_1^2 + \sigma_2^2 - 2 \rho \sigma_1 \sigma_2$. This is the vol of the ratio $S_1/S_2$.
>
> **Correlation matters** — high $\rho$ → low $\hat\sigma$ → cheap option. Low/negative $\rho$ → expensive option.
>
> **Trick** — change to $S_2$-numeraire. The ratio $X = S_1/S_2$ is a driftless GBM under that measure, and the problem becomes 1D.

---

#### Follow-up Questions Interviewers Ask

- **Q**: Walk through the change-of-numeraire derivation.
  **A**: Take the dividend-reinvested $\tilde S_2 = S_2 e^{q_2 t}$ as numeraire; under $\mathbb Q^{\tilde S_2}$ the tradeable $S_1 e^{q_1 t}/\tilde S_2$ is a martingale, so the ratio $X = S_1/S_2$ has SDE $dX/X = (q_2 - q_1) dt + \hat\sigma dW^*$ with $\hat\sigma = \sqrt{\sigma_1^2 + \sigma_2^2 - 2\rho\sigma_1\sigma_2}$. (In the no-dividend case the drift vanishes and $X$ is a martingale.) The payoff $(S_1 - S_2)^+ = S_2 (X - 1)^+$, deflated by $\tilde S_2(T)$, gives $V_0/S_{2,0} = e^{-q_2 T} \mathbb E^{\mathbb Q^{\tilde S_2}}[(X_T - 1)^+]$. Evaluate the lognormal expectation (BS-style with rate $q_2$, yield $q_1$), multiply by $S_{2,0}$, and the Margrabe formula appears.

- **Q**: Why does the interest rate not appear in the Margrabe formula?
  **A**: The change of numeraire to $S_2$ removes any reference to the riskless asset — the only deflator is $S_2$ itself. Since the payoff and both "underlying" assets are denominated in the same units (no cash flows), the riskless rate is irrelevant. Equivalently, you can hedge the exchange option using only $S_1$ and $S_2$ — no bonds needed.

- **Q**: What's the sensitivity of Margrabe price to correlation $\rho$?
  **A**: Negative — higher $\rho$ gives lower $\hat\sigma$ gives lower price. The "correlation vega" $\partial V / \partial \rho$ is negative and large. Specifically, a 0.1 change in $\rho$ from 0.5 to 0.6 typically reduces the price by 10–15% for ATM exchange options. This is why correlation calibration is central in multi-asset pricing.

- **Q**: How does Margrabe extend to three or more assets?
  **A**: It doesn't — there's no clean closed form for $(S_1 - S_2 - S_3)^+$. Common workarounds: **Kirk's approximation** (treat $S_2 + S_3$ as approximately lognormal, apply Margrabe), **Bachelier approximation** (use Gaussian for the spread instead of lognormal), or **Monte Carlo** (always works, slower). For a basket of $n \gt 2$ assets, MC is the production standard.

- **Q**: How does Margrabe pricing change with stochastic volatility?
  **A**: Under stochastic vol (e.g., Heston for both assets), the joint dynamics of $S_1, S_2$ no longer give a deterministic $\hat\sigma$. The exchange-option price now depends on the *correlation between vols* (vol-of-vol correlation) and the *forward smile of the ratio*. Closed forms break down; you use stoch-vol Monte Carlo or PDE in 4 dimensions ($S_1, S_2, v_1, v_2$). In practice, market prices imply a "correlation skew" — implied $\rho$ depends on moneyness — which Heston-style models can capture.

- **Q**: What's the connection between Margrabe and the M&A risk-arbitrage spread?
  **A**: When firm A announces a stock-for-stock takeover of firm B at a fixed exchange ratio $\alpha$, the target's shareholders effectively own an exchange option (right to receive $\alpha S_A$ in exchange for $S_B$, contingent on deal close). The deal spread = $\alpha S_A - S_B$. Risk arbitrageurs bet on the spread's distribution — long $\alpha$ shares of A, short 1 share of B is the static hedge of the exchange option's intrinsic. The "deal break" risk is captured by the exchange-option's time value.

---

**Difficulty**: Mid–Senior (multi-asset options, ~60% of derivatives interviews — *change of numeraire derivation* and *correlation sensitivity* are clear senior topics)

**Deep dive**: [Ch 14, §14.5.4B: Exchange Option (Margrabe)](ch14_change_of_measure_girsanov.md#1454b-application---exchange-option-margrabe-formu), [Ch 29: Multi-Asset Exotics](ch29_cross_asset_survey.md#multi-asset-exotics)

**Related**: [Correlation](ch43_interview_rates_cross_asset_desk.md#interview-correlation-trading), [Multi-asset](ch34_interview_foundations_stoch_calc.md#interview-multi-ito), [Change of numeraire](ch35_interview_pricing_theory.md#interview-numeraire), [Spread options](#interview-spread), [Quanto options](#interview-quanto)

---

<a id="interview-fx-deriv"></a>
### 41.10 Quanto Options {#interview-quanto}

| Field | Value |
| --- | --- |
| Family | Multi-asset — Quanto |
| Phase | P8 (Medium) |
| Difficulty | Senior |
| Deep dive | [Ch 29, §29.3: Quanto Options](ch29_cross_asset_survey.md#quanto-options-basics) |

#### The Core Question

Imagine you're a Japanese investor who wants exposure to the S&P 500. You can buy the index in dollars — but then your P&L depends on both the S&P (good) and the JPY/USD exchange rate (extra noise you may not want). A **quanto option** removes the FX risk: you get the S&P 500 return *paid in JPY at a fixed FX rate*, regardless of where the actual JPY/USD rate ends up at expiry.

The "quanto" name is short for "quantity-adjusted" — the *quantity* of foreign currency converted is fixed, not floating. Examples:

- A SPX call paid in EUR at 1:1 (one dollar of payoff = one euro of payoff, regardless of EURUSD).

- A Nikkei 225 call paid in USD at 1 USD per JPY of payoff.

- An emerging-markets equity index paid in your local currency at a fixed conversion rate.

The pricing puzzle: you're paying a *foreign-currency* asset's payoff in *domestic* currency. What's the right risk-neutral drift for the foreign asset under the *domestic* measure? The answer is the **quanto drift adjustment** — and it depends crucially on the correlation between the foreign asset and the FX rate.

This is the cleanest application of **change of measure** (Girsanov) in production pricing — it's the textbook example of why measure choice matters.

---

#### The Setup — Two Currencies, One Asset

Let $S^f_t$ denote the price of a foreign asset in foreign currency (e.g., SPX in USD). Let $X_t$ denote the FX rate in **domestic-per-foreign** units (e.g., JPY per USD, so a USD asset rises in JPY value when $X$ rises).

Under the **foreign risk-neutral measure** $\mathbb Q^f$ (where the foreign cash account $e^{r^f t}$ is the numeraire), the foreign asset has the standard dynamics:

$$
\frac{dS^f_t}{S^f_t} = (r^f - q^f) \ dt + \sigma_S \ dW^{f,S}_t,
$$

where $r^f$ is the foreign rate and $q^f$ the foreign dividend yield. The FX rate also has its own dynamics under $\mathbb Q^f$.

The quanto problem: price a contract that pays $f(S^f _ T)$ at time $T$ in **domestic** currency, regardless of $X_T$. The price today (in domestic currency) is

$$
V_0 = e^{-r^d T} \cdot \mathbb E^{\mathbb Q^d}\big[f(S^f _ T)\big] ,
$$

where $\mathbb Q^d$ is the **domestic** risk-neutral measure. So we need to know the dynamics of $S^f$ under $\mathbb Q^d$, not under $\mathbb Q^f$.

---

#### The Quanto Drift Adjustment

Under the domestic measure $\mathbb Q^d$ (Girsanov change from $\mathbb Q^f$ via the FX), the foreign asset's drift gets a correlation correction:

$$
\boxed{ \frac{dS^f_t}{S^f_t} = \big(r^f - q^f - \rho \sigma_S \sigma_X\big) \ dt + \sigma_S \ dW^{d,S}_t }
$$

where $\rho$ is the correlation between $S^f$ and $X$ (a pathwise invariant — same under both measures), $\sigma_X$ is the FX volatility. The correction term $-\rho \sigma_S \sigma_X$ is the **quanto adjustment**.

Equivalently, you can absorb this into an effective dividend yield:

$$
q^{Q} = r^d - r^f + q^f + \rho \sigma_S \sigma_X ,
$$

so under the domestic measure the foreign asset has dynamics like a domestic asset with rate $r^d$ and "synthetic dividend" $q^Q$:

$$
\frac{dS^f_t}{S^f_t} = (r^d - q^Q) \ dt + \sigma_S \ dW^{d,S}_t .
$$

Plug into Black–Scholes with this effective dividend yield, and you get the **Quanto BS formula**:

$$
V_0 = e^{-r^d T} \big[ S^f_0 \cdot e^{(r^d - q^Q) T} \cdot N(d_1) - K \cdot N(d_2) \big] ,
$$

where $d_1, d_2$ are the standard BS expressions with the quanto-adjusted drift. The exponent simplifies to $r^d - q^Q = r^f - q^f - \rho\sigma_S\sigma_X$, so the leading factor is $S^f_0 \cdot e^{(r^f - q^f - \rho\sigma_S\sigma_X)T}$.

> *Memory hook*: **Quanto = BS with effective dividend yield $q^Q = r^d - r^f + q^f + \rho \sigma_S \sigma_X$.** Discount at the domestic rate.

---

#### The Economic Intuition — Why the Correlation Term?

The quanto adjustment $-\rho \sigma_S \sigma_X$ has a sharp economic interpretation. Think about hedging the quanto contract:

- You owe a payoff in domestic currency tied to a foreign asset.

- To hedge, you'd buy the foreign asset (in foreign currency) — but you need to convert your hedging gains back to domestic.

- If $\rho \gt 0$ (foreign asset and FX move together), then when $S^f$ rises, $X$ also rises, and your foreign-asset hedging gain converts to *more* domestic currency than expected. **You over-hedge.**

- To avoid the over-hedge, the expected drift of $S^f$ under $\mathbb Q^d$ must be lower than under $\mathbb Q^f$ — by exactly $\rho \sigma_S \sigma_X$. That is the quanto adjustment.

In short: positive correlation → quanto contract is *cheaper* than the corresponding non-quanto contract; negative correlation → quanto is *more expensive*.

---

#### Worked Example

Take a 1-year SPX call, $S^f_0 = K = 100$, paid in EUR at 1:1 conversion. Parameters:

- $\sigma_S = 0.20$ (SPX vol).

- $\sigma_X = 0.10$ (EURUSD vol).

- $r^d = 0.02$ (EUR rate), $r^f = 0.05$ (USD rate), $q^f = 0$.

Three correlation regimes:

**Case A — $\rho = 0$ (independent)**:

$q^Q = r^d - r^f + q^f + \rho\sigma_S\sigma_X = 0.02 - 0.05 + 0 + 0 = -0.03$. The synthetic dividend is *negative* (rate differential alone). BS price ≈ 11.0 (compared to a domestic-rate-discounted vanilla call ≈ 9.3).

**Case B — $\rho = +0.3$ (typical risky-asset correlation)**:

$q^Q = -0.03 + (0.3)(0.20)(0.10) = -0.024$. Slightly higher dividend, slightly lower price ≈ 10.5.

**Case C — $\rho = -0.3$ (flight-to-quality)**:

$q^Q = -0.03 - 0.006 = -0.036$. Slightly lower dividend, slightly higher price ≈ 11.5.

The quanto adjustment $\rho \sigma_S \sigma_X$ is small in absolute terms (typically 0.5–2% per year), but it can shift price by 5–15%. Its sign is *very* sensitive to $\rho$ — getting the correlation wrong matters.

---

#### Why This Matters in Practice

- **ADRs, GDRs, and offshore listings**. Hong Kong listings of A-share Chinese stocks, ADRs of European firms in NY — all involve quanto-like FX-conversion features. Mispricing the quanto adjustment leads to large misvaluations on long-dated structured notes.

- **Currency-hedged ETFs and funds**. A "JPY-hedged" S&P 500 fund is essentially a continuously rebalanced quanto position. The cost of running the FX overlay = the quanto adjustment integrated over time.

- **Cross-asset structured products**. "Pay X% of the Nikkei return in dollars" type retail notes embed quanto features. Investors often don't understand the embedded FX risk.

- **Commodity quanto trades**. Oil and gold are USD-priced; selling a JPY-paid oil call is a quanto contract. Common in commodity hedging for non-USD industrial users.

- **Why correlation calibration is hard**. There's no liquid market in implied $\rho$ between (say) SPX and JPYUSD. Most desks use historical correlation, with the model risk that it shifts in stress. Quanto correlation risk is one of the more poorly hedged risks on FX-equity desks.

---

#### Common Pitfalls

- **Using $r^d$ in place of $r^f - \rho \sigma_S \sigma_X$ for the foreign asset's drift.** Wrong — it's a one-line bug that mis-prices by 5–20%.

- **Wrong sign on $\rho$.** Convention matters: is FX in domestic-per-foreign or foreign-per-domestic? Different conventions flip the sign of $\rho$. *Always* check the sign by sanity-checking limits ($\rho = 0$ should give $q^Q = r^d - r^f$).

- **Treating quanto pricing as model-independent.** $\sigma_S$, $\sigma_X$, and $\rho$ all matter — and the model-implied vol *surface* of the FX matters for non-vanilla quanto payoffs. Closed forms assume constant vols; production uses local-stoch-vol with cross-asset calibration.

- **Forgetting that $\rho$ is *between log-returns*, not levels.** Statistical estimation of $\rho$ from level-correlations is biased. Always compute $\rho$ on log-returns (or close-to-close returns).

- **Ignoring quanto vega-vega.** Quanto options have cross-vegas: sensitivity to $\sigma_X$ depends on $\sigma_S$ and $\rho$. Single-vol-bump Greeks miss these and lead to under-hedged FX-equity vega.

---

#### Memory Hook

> **Quanto option** — pays a foreign asset's payoff in domestic currency at a *fixed* FX rate (no spot FX conversion).
>
> **Quanto drift adjustment** — under domestic measure, foreign asset drift becomes $r^f - q^f - \rho \sigma_S \sigma_X$. Equivalently, treat as a domestic asset with effective dividend yield $q^Q = r^d - r^f + q^f + \rho \sigma_S \sigma_X$.
>
> **Sign intuition** — positive $\rho$ → cheaper quanto (you over-hedge in the natural direction). Negative $\rho$ → more expensive.
>
> **Pricing** — Black–Scholes with $q^Q$ as dividend yield, discount at domestic rate $r^d$.

---

#### Follow-up Questions Interviewers Ask

- **Q**: Walk through the change-of-measure argument for the quanto drift.
  **A**: Under $\mathbb Q^f$ (foreign measure), $S^f$ has drift $r^f - q^f$. The Radon–Nikodym derivative for $\mathbb Q^d / \mathbb Q^f$ is determined by the FX rate $X$. By Girsanov, switching measures shifts the Brownian motion driving $S^f$ by an amount proportional to $-\rho \sigma_X$. Substituting into the SDE, the new drift is $r^f - q^f - \rho \sigma_S \sigma_X$. The diffusion $\sigma_S$ is unchanged (a pathwise invariant under change of measure).

- **Q**: Why does the FX rate $X_t$ not appear in the final pricing formula?
  **A**: Because the contract pays a fixed amount, proportional to $f(S^f _ T)$, in domestic currency, regardless of where $X_T$ ends up. The randomness in $X$ has been averaged out by the change of measure. What survives is only the correlation of $X$ with $S^f$ (the quanto adjustment) and FX vol — both of which affect the drift, not the path of $X$.

- **Q**: How does quanto pricing compare to ordinary multi-currency option pricing?
  **A**: A non-quanto USD-paid call on an SPX stock priced in JPY would be a vanilla call on $S^f \cdot X$ — single-asset pricing in USD, no quanto adjustment needed (the FX is implicitly converted at expiry rates). A quanto call on the same stock paid at fixed FX is two-currency math with the Girsanov drift adjustment. Both are real products — quanto is for "I want pure asset exposure, no FX," non-quanto for "I want both."

- **Q**: How sensitive is the quanto price to correlation $\rho$?
  **A**: Sensitivity = $\partial V / \partial \rho \approx -V \cdot T \cdot \sigma_S \sigma_X / (\sigma_S \sqrt{T})$ ≈ a few percent per 0.1 change in $\rho$ for ATM options. For long-dated quantos (5+ years), the effect compounds and can be 20–30% of the price for a 0.5 swing in $\rho$. *Quanto correlation risk is a real position in itself.*

- **Q**: How would you hedge the quanto correlation risk?
  **A**: There's no liquid implied-correlation market between (say) SPX and EURUSD, so you can't hedge it directly with vanillas. The standard imperfect hedges are: (1) cross-vega from FX options (sensitivity to $\sigma_X$ partially captures $\rho$ moves), (2) historical-correlation overlays adjusted in stress, (3) statistical hedges using regression-based portfolios. In practice, residual quanto correlation risk is a known unhedgeable, and desks reserve capital against it.

- **Q**: How does the quanto formula change with stochastic vol?
  **A**: Replace constant $\sigma_S$, $\sigma_X$ with their stochastic processes; the quanto drift becomes $-\rho_t \sigma_{S,t} \sigma_{X,t}$ (state-dependent). Under Heston-like models for both assets, the joint dynamics are 4-dimensional ($S^f, X, v_S, v_X$). Closed forms break down; production uses MC or PDE in 4D. The implied $\rho$ becomes a "skew" — depends on moneyness — which is a real market feature.

---

**Difficulty**: Senior (FX derivatives / change-of-numeraire pricing, ~45% of derivatives interviews — *Girsanov derivation* and *correlation hedging* are clear senior topics)

**Deep dive**: [Ch 29, §29.3: Quanto Options](ch29_cross_asset_survey.md#quanto-options-basics)

**Related**: [FX derivatives](#interview-fx-deriv), [Change of numeraire](ch35_interview_pricing_theory.md#interview-numeraire), [Drift adjustments](ch35_interview_pricing_theory.md#interview-convexity-adjustments), [Correlation](ch43_interview_rates_cross_asset_desk.md#interview-correlation-trading), [Margrabe](#interview-exchange)

---

## 41.d Discrete features

### 41.11 Digital / Binary Options {#interview-digital}

| Field | Value |
| --- | --- |
| Family | Discrete features — Digital |
| Phase | P8 (Medium) |
| Difficulty | Junior |
| Deep dive | [Ch 18, §18.1.3: Likelihood Ratio (Digitals)](ch18_greeks_transform_methods_calibration.md#section-18-1-3-likelihood-ratio-method-3-pages), [Ch 17, §17.1.2: Schemes and Stability](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-2-explicit-implicit-and-crank-nicolson-schemes-4-pag) |

#### The Core Question

A vanilla call has a *gradually increasing* payoff: $(S_T - K)^+$ goes from 0 at the strike up to whatever happens to spot at expiry. A **digital option** (also called **binary**, **cash-or-nothing**, or **all-or-nothing** option) has a *discontinuous step* payoff:

$$
\Phi(\text{path}) = \begin{cases} 1 & \text{if } S_T \gt K \\ 0 & \text{if } S_T \le K \end{cases}
$$

A digital call pays a **fixed amount** (typically USD 1, or some larger notional) if and only if the option finishes in the money — *no matter how much* in the money. The payoff is geometrically a step function, which makes digitals the cleanest example of a *discontinuous* payoff.

This step function is responsible for everything that's interesting about digitals:

- **Pricing is trivial** — the digital price is essentially the risk-neutral probability of finishing ITM.

- **Greeks are pathological** — gamma blows up at the strike near expiry, making hedging extremely hard.

- **Replication via call spreads** — a digital can be approximated as a tight spread, which is the standard market-making approach.

- **Building block for exotics** — touch options, range accruals, autocallables, and most "if-then" payoff structures are sums of digitals.

This is the most basic *exotic* payoff and a near-universal topic in derivatives interviews.

---

#### Pricing — Risk-Neutral Probability in Disguise

Under any model with risk-neutral measure $\mathbb Q$, the digital call price is

$$
V_0 = e^{-rT} \cdot \mathbb E^{\mathbb Q}[\mathbf 1\{S_T \gt K\}] = e^{-rT} \cdot \mathbb Q(S_T \gt K) .
$$

Under Black–Scholes specifically, this evaluates to the famous

$$
\boxed{ V_0^{\mathrm{digital}} = e^{-rT} \cdot N(d_2) }
$$

where $d_2 = (\log(S_0/K) + (r - q - \tfrac{1}{2}\sigma^2) T) / (\sigma\sqrt{T})$ is the standard Black–Scholes $d_2$. Notice this is *exactly* the second term inside the BS call formula:

$$
C^{\mathrm{BS}} = S_0 e^{-qT} N(d_1) - K e^{-rT} N(d_2) .
$$

So in BS, a digital call is the *cash leg* of a vanilla call — quite literally. The interpretation: $N(d_2)$ is the risk-neutral probability that $S_T \gt K$, and $e^{-rT}$ is the discount factor.

> *Memory hook*: **Digital call price $= e^{-rT} \cdot N(d_2) = e^{-rT} \cdot \mathbb Q(\mathrm{ITM})$. The cash leg of vanilla.**

---

#### The Pathological Greeks — Why Digitals Are Hard

The discontinuous payoff means the **terminal payoff** is a step function, but the *option value* before expiry is a smooth $N(d_2)$. As $T \to 0$ and $S \to K$, the smoothness collapses to the discontinuity:

- **Delta of digital call** $= \partial V / \partial S = e^{-rT} N'(d_2) / (S_0 \sigma \sqrt{T})$. As $T \to 0$, $\sigma\sqrt{T} \to 0$ in the denominator and $N'(d_2)$ becomes a tall narrow Gaussian peak at $S = K$. So delta peaks ever higher in a narrower window around the strike.

- **Gamma of digital call** $= \partial^2 V / \partial S^2$ — derivative of a peaking delta, becomes a **dipole** (positive on one side of $K$, negative on the other), with magnitudes diverging as $T \to 0$.

- **Vega of digital call** can flip sign across the strike, which is non-intuitive.

Quantitatively, near expiry, gamma scales as $1/(\sigma \sqrt{T})^2 = 1/(\sigma^2 T)$ — for $\sigma = 0.20$ and $T = 1/365$, that's gamma in the thousands. *Hedging at this gamma is impossible at fair prices*; a single tick move forces enormous rebalancing.

This is the **pin-risk problem** — an option whose strike is near the current spot at expiry has hedging costs that grow without bound. Digitals are the canonical pin-risk product.

---

#### The Call-Spread Replication

The standard market-making approach to digitals: approximate (or hedge) using a tight **call spread**. The centered spread is the natural *price proxy* for a digital paying \$1 if $S_T \gt K$:

$$
\boxed{ \mathrm{Digital}(K) \approx \frac{1}{\epsilon} \big[ C(K - \tfrac{\epsilon}{2}) - C(K + \tfrac{\epsilon}{2}) \big] }
$$

— long $1/\epsilon$ calls struck at $K - \epsilon/2$ and short $1/\epsilon$ calls struck at $K + \epsilon/2$. The spread payoff is 0 below $K - \epsilon/2$, ramps linearly from 0 to 1 across $[K - \epsilon/2, K + \epsilon/2]$, and is 1 above. As $\epsilon \to 0$ this converges to the digital step.

For *strict* one-sided replication, shift the spread:

- **Over-replication** (spread $\ge$ digital everywhere): use the "below" spread $\frac{1}{\epsilon}[C(K - \epsilon) - C(K)]$, whose ramp ends at $K$. The spread is 1 above $K$ (matching the digital) and lies strictly above the digital on $(K - \epsilon, K)$. Selling the digital and buying this spread gives a static *upper-bound hedge* — risk-free non-negative residual.

- **Under-replication** (spread $\le$ digital everywhere): use the "above" spread $\frac{1}{\epsilon}[C(K) - C(K + \epsilon)]$, whose ramp starts at $K$. Buying the digital and selling this spread gives a static *lower-bound hedge*.

In production, market makers price digitals from a moderately tight centered spread (typically $\epsilon$ = 1–5% of strike) and bracket the price with the over- and under-replicating shifted spreads to control residual pin risk. Wider spreads = safer hedge but worse client price; narrower = tighter price but residual gamma blowup at the strike.

> *Memory hook*: **Centered spread (width $\epsilon$) is the price proxy; shifted spreads (below for over-replication, above for under-replication) are the strict static hedges.** As $\epsilon \to 0$, all three converge to the digital.

---

#### Why MC Greeks Are Tricky for Digitals

Naive Monte Carlo for a digital's delta:

1. Bump $S_0$ to $S_0 + h$.

2. Compute $V(S_0 + h) - V(S_0)$ using the same paths.

3. Divide by $h$.

The problem: the digital payoff is a step function, and on most paths the bumping does *nothing* (the path is far from the strike). On the small set of paths near the strike, bumping flips the indicator from 0 to 1, contributing a huge delta estimate. The resulting MC estimate has *enormous variance* — sometimes infinite for any fixed $N$.

The standard fix: **likelihood-ratio method** (LR) or **smoothing**. LR replaces the indicator's derivative with a likelihood-ratio score function:

$$
\frac{\partial V}{\partial S_0} = e^{-rT} \cdot \mathbb E^{\mathbb Q}\big[ \mathbf 1\{S_T \gt K\} \cdot \mathrm{Score}(S_T; S_0) \big] ,
$$

where the score function is well-behaved and gives a smooth Greek estimator. This is the canonical example of *why LR exists* — for smooth payoffs, pathwise differentiation works; for discontinuous payoffs (like digitals), only LR or smoothing avoids exploding variance.

Alternative: **payoff smoothing** — replace the indicator by a smooth approximation like a logistic function, parameterised by smoothing scale $\delta$. Bias scales with $\delta$, variance grows as $\delta \to 0$; pick $\delta$ to balance.

---

#### Use Cases — Building Block for Exotics

Many traded exotic structures are essentially sums of digitals:

- **Touch / no-touch options** (FX): pays a fixed amount if spot ever touches a barrier (touch) or if it never does (no-touch). Decomposition involves digital probabilities of crossing levels.

- **Range accruals**: pays a coupon for each day spot is inside a range — a sum of one-day digitals on the path.

- **Autocallables**: trigger on early-redemption dates — each redemption is a digital condition.

- **Cliquets and capped/floored structures**: cap and floor levels are digitals on the realized return.

- **Credit derivatives**: a CDS payoff at default is a digital on the default time.

The ubiquity is the reason **digital options are the building block for the entire exotic-payoff toolkit**.

---

#### Common Pitfalls

- **Treating gamma as bounded.** Near the strike at expiry, gamma is *unbounded*. Risk reports must include strike-proximity flags; standard delta-vega summaries miss the pin risk entirely.

- **Naive bumping for Greeks.** Don't use finite differences for digital Greeks under MC — variance explodes. Use likelihood-ratio or smoothing.

- **Ignoring smile.** A vanilla call spread is strike-dependent; the implied vol at $K - \epsilon/2$ differs from that at $K + \epsilon/2$ because of the skew. The exact replication price uses these different vols, not a single vol. Especially important for FX touch options where smile matters.

- **Forgetting the discount factor.** Digital pays \$1 at $T$, so the present value is $e^{-rT} \cdot \mathbb Q(\mathrm{ITM})$, not just $\mathbb Q(\mathrm{ITM})$. Easy mistake.

- **Confusing cash-or-nothing with asset-or-nothing.** A *cash-or-nothing* call pays \$1 if ITM; an *asset-or-nothing* call pays $S_T$ if $S_T \gt K$. Both are digital-flavored, but they're different products with different prices ($e^{-rT} N(d_2)$ vs $S_0 e^{-qT} N(d_1)$). Vanilla call = asset-or-nothing $-$ cash-or-nothing $\times K$.

- **Quoting a continuous-monitoring digital for a discrete-monitor product.** Same Broadie–Glasserman–Kou shift caveats as for barriers — most touch / no-touch options are daily-monitored, not continuous.

---

#### Memory Hook

> **Digital payoff** — \$1 if $S_T \gt K$, else 0. The cleanest discontinuous payoff.
>
> **Digital BS price** — $e^{-rT} \cdot N(d_2)$. The cash leg of a vanilla call.
>
> **Gamma blows up at the strike near expiry** — pin risk. Hedging is essentially impossible at fair prices in the last few hours.
>
> **Replicate via call spread** — long $1/\epsilon$ at $K - \epsilon/2$, short $1/\epsilon$ at $K + \epsilon/2$ as the centered price proxy; shift to $[K - \epsilon, K]$ for strict over-replication, $[K, K + \epsilon]$ for under-replication.
>
> **Building block** — touch options, range accruals, autocallables, CDS payoffs all decompose into digitals.

---

#### Follow-up Questions Interviewers Ask

- **Q**: Why is the digital call price $e^{-rT} N(d_2)$ rather than $e^{-rT} N(d_1)$?
  **A**: $N(d_2)$ is the risk-neutral probability that $S_T \gt K$ — exactly what a digital pays off on. $N(d_1)$ is the *delta* of a vanilla call, which equals the probability that $S_T \gt K$ under a different measure (the stock-numeraire measure). Digital pricing uses the standard risk-neutral measure, so $N(d_2)$, not $N(d_1)$.

- **Q**: Sketch the call-spread replication argument.
  **A**: The centered spread — long $1/\epsilon$ calls at $K - \epsilon/2$, short $1/\epsilon$ at $K + \epsilon/2$ — has payoff 0 below $K - \epsilon/2$, ramps linearly from 0 to 1 across $[K - \epsilon/2, K + \epsilon/2]$, and 1 above. As $\epsilon \to 0$ it converges to the digital step. For strict bounds, shift the spread: the "below" spread $[C(K - \epsilon) - C(K)]/\epsilon$ has its ramp ending at $K$ and dominates the digital pointwise (over-replication, upper bound on price); the "above" spread $[C(K) - C(K + \epsilon)]/\epsilon$ has its ramp starting at $K$ and is dominated by the digital (under-replication, lower bound). The digital price is squeezed between the two shifted-spread prices, with width $O(\epsilon)$.

- **Q**: Why does a digital's gamma blow up near expiry?
  **A**: The vanilla call's gamma is $N'(d_1) / (S \sigma \sqrt{T})$ — a Gaussian in $\log(S/K)$, peaked at the strike, with peak height $1/\sigma\sqrt{T}$. As $T \to 0$, the Gaussian's variance shrinks ($\sigma\sqrt{T} \to 0$), so the peak grows like $1/\sqrt{T}$. The digital is the *derivative* of a vanilla in strike space, so its gamma is one derivative steeper, scaling like $1/(\sigma\sqrt{T})^2 = 1/(\sigma^2 T)$. For very short $T$ near the strike, this is huge.

- **Q**: How do market makers actually hedge digital options?
  **A**: They don't try to delta-hedge through the strike near expiry — that's a losing game. Instead, (1) they *over-replicate* with a finite call spread (locks in the upper bound, leaves a small but bounded P&L gap as a quoted margin), or (2) they widen the bid–ask spread to compensate for the residual pin risk, or (3) they try to offset their digital book against natural inventory in vanilla options or other digitals. *In a thin/illiquid market, the spread can blow out to 5–10× the equivalent vanilla.*

- **Q**: How do digital options interact with the volatility smile?
  **A**: The digital price is the slope of the call price with respect to strike: $\partial C / \partial K = -e^{-rT} \mathbb Q(S_T \gt K) = -V^{\mathrm{digital}}$. So the digital price is sensitive not just to the implied vol *level* but to the *slope of the smile* at the strike. In equity index markets with a strong smile (steep skew), the digital price differs significantly from naive flat-vol BS, and you need to use smile-consistent pricing.

- **Q**: What's the relation between cash-or-nothing and asset-or-nothing?
  **A**: Both are digital-flavored. Cash-or-nothing call: pays \$1 if $S_T \gt K$; price $e^{-rT} N(d_2)$. Asset-or-nothing call: pays $S_T$ if $S_T \gt K$; price $S_0 e^{-qT} N(d_1)$. Vanilla call decomposes as: $C = \text{asset-or-nothing} - K \cdot \text{cash-or-nothing} = S_0 e^{-qT} N(d_1) - K e^{-rT} N(d_2)$, which is just the standard BS formula. So vanillas are linear combinations of these two digitals.

---

**Difficulty**: Mid (exotics essential, ~65% of derivatives interviews — *gamma blowup* and *call-spread replication* are senior topics, and the *LR/smoothing for MC Greeks* is firmly senior)

**Deep dive**: [Ch 18, §18.1.3: Likelihood Ratio (Digitals)](ch18_greeks_transform_methods_calibration.md#section-18-1-3-likelihood-ratio-method-3-pages), [Ch 17, §17.1.2: Schemes and Stability](ch17_finite_difference_methods_advanced_monte_carlo.md#section-17-1-2-explicit-implicit-and-crank-nicolson-schemes-4-pag)

**Related**: [Gamma](ch36_interview_black_scholes_greeks.md#interview-greeks), [Pin risk](ch36_interview_black_scholes_greeks.md#interview-pin-risk), [Barrier options](#interview-barrier-options), [Exotic payoffs](#interview-exotic), [Variance reduction / LR](ch38_interview_numerical_mc.md#interview-variance-reduction)

---

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 40](ch40_interview_calibration_production.md) | [Ch 33 Index](ch33_interview_index.md) | [Ch 42 →](ch42_interview_risk_jumps_xva.md)
