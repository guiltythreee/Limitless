# Chapter 34: Interview Foundations I — Stochastic Calculus

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 33 Index](ch33_interview_index.md) | [Ch 35 →](ch35_interview_pricing_theory.md)

---

## Fast Path (Read This First)

This chapter consolidates the 17 stochastic-calculus interview questions every quant candidate is expected to answer cold. They are universal prerequisites for everything in ch35–ch43.

- **Phone screen prep (30 min)**: Master §34.a (BM, Itô, quadratic variation) and §34.b (martingale, filtration). These are the four highest-frequency items in stochastic-calculus phone screens.
- **Full interview prep (2–3 hours)**: Add §34.c (SDE solutions) and skim §34.d (senior depth).
- **Day-before cram (60 min)**: Re-read 60-second answers; redraw the board sketches for Itô's Lemma and the quadratic-variation argument.
- **Senior signaling**: §34.d (Itô isometry, multi-dim Itô, Stratonovich, Doob's inequality, stochastic exponential) plus the four bonus identities (Tower, Jensen, OST, Local Martingales).

Each entry carries a metadata block — Phase, Difficulty — so you can sort by what you still owe yourself.

---

## Overview

This chapter contains 17 entries across four families:

- **a. BM & Itô core** — Brownian motion, Itô's lemma, quadratic variation.
- **b. Filtrations & martingales** — martingale definition, filtrations and adapted processes, stopping times.
- **c. SDEs & weak/strong solutions** — existence/uniqueness for SDEs, strong vs weak.
- **d. Senior depth** — Doob's inequality, Itô isometry, integration by parts, multi-dim Itô, stochastic exponential, Stratonovich vs Itô, plus bonus probability identities (Tower, Jensen, Optional Stopping, Local Martingales vs True Martingales).

Within each family entries are ordered Phase ascending → Difficulty ascending.

---

## 34.a BM & Itô Core

---

### 34.1 Explain Brownian Motion {#interview-brownian-motion}

| Field | Value |
| --- | --- |
| Family | BM & Itô core |
| Phase  | P0 (Already Done) |
| Difficulty | Junior |
| Deep dive | [Ch 7, §7.1: Definition and Construction](ch07_brownian_motion_path_properties.md#section-7-1-definition-and-construction-8-pages), [Ch 7, §7.3: Quadratic Variation](ch07_brownian_motion_path_properties.md#section-7-3-quadratic-variation-of-brownian-motion-15-pages) |

#### The Core Question

What process should we use to model "random fluctuations in continuous time" — the universal source of noise in stock prices, interest rates, and physical diffusion? Brownian motion is the canonical answer, and almost every object in stochastic calculus is built directly on top of its peculiar properties.

#### Definition — Four Axioms

A **Brownian motion** (also called the **Wiener process**) is a continuous-time stochastic process $W_t$ satisfying:

1. **Starts at zero**: $W_0 = 0$.

2. **Independent increments**: For $0 \le s \lt t$, the increment $W_t - W_s$ is independent of the past — i.e. independent of the σ-algebra $\sigma(W_u : 0 \le u \le s)$.

3. **Gaussian increments**: $W_t - W_s \sim \mathcal{N}(0, t-s)$. Mean zero, variance equal to elapsed time.

4. **Continuous sample paths**: $t \mapsto W_t$ is continuous almost surely.

Surprisingly little input — yet these four axioms uniquely pin down (up to law) an extremely rich object with strong, counter-intuitive properties.

#### Intuition — The Continuous-Time Random Walk

Take a simple symmetric random walk $S_n = X_1 + X_2 + \dots + X_n$ with $X_i = \pm 1$ equally likely. Rescale: take steps of size $\sqrt{\Delta t}$ every $\Delta t$ seconds, and let $\Delta t \to 0$. The result, in distribution, is Brownian motion.

The $\sqrt{\Delta t}$ scaling is the entire story:

- One step has variance $(\sqrt{\Delta t})^2 = \Delta t$.

- $N$ steps over total time $T = N \Delta t$ have total variance $N \Delta t = T$ — finite and non-zero.

If steps were $O(\Delta t)$, the limit collapses to a deterministic line (variance vanishes). If steps were $O(\sqrt[4]{\Delta t})$, the variance explodes. Only $\sqrt{\Delta t}$ gives a finite, non-trivial limit. This is the content of **Donsker's invariance principle**: any "reasonable" centred random walk, properly rescaled, converges in distribution to Brownian motion.

> **Mental picture**: BM is what a $\pm 1$ random walk looks like once you zoom out far enough that the steps become infinitesimal but the variance per unit time stays $1$.

#### The Headline Property — Quadratic Variation

The single most important fact about Brownian motion:

$$
[W]_t = \lim_{\\|\Pi\\| \to 0} \sum_i (W_{t_i} - W_{t_{i-1}})^2 = t.
$$

The sum of squared increments converges (in $L^2$, hence in probability) to a **deterministic** limit — even though every individual term is random. The randomness of the squared increments averages out, and you are left with exactly $t$.

This is the rigorous content behind the heuristic identity

$$
(dW)^2 = dt,
$$

which is the source of the second-derivative term in Itô's lemma. Three consequences worth memorising:

- **Squared increments behave like time, not like time-squared.** This is fundamentally different from smooth functions, where squared increments are $O(\Delta t^2)$ and vanish faster than $\Delta t$.

- **Finite quadratic variation but infinite total variation.** Paths wiggle so much that the lengths of the wiggles add up to infinity, but the *squared* lengths add up to exactly $t$.

- **Nowhere differentiable a.s.** A $C^1$ function has zero quadratic variation. BM has positive QV, so paths cannot be smooth at any point. This is structural, not a technicality — and it is precisely why we need a new calculus (Itô's) rather than Riemann–Stieltjes.

#### Properties at a Glance

| Property | Statement |
| --- | --- |
| Mean | $\mathbb{E}[W_t] = 0$ |
| Variance | $\mathrm{Var}(W_t) = t$ |
| Covariance | $\mathrm{Cov}(W_s, W_t) = \min(s, t)$ |
| Marginal law | $W_t \sim \mathcal{N}(0, t)$ |
| Quadratic variation | $[W]_t = t$ |
| Total variation | $\infty$ on every interval |
| Differentiability | Nowhere differentiable a.s. |
| Markov property | $W_{t+h} \mid \mathcal{F}_t \sim \mathcal{N}(W_t, h)$ |
| Martingale | $\mathbb{E}[W_t \mid \mathcal{F}_s] = W_s$ for $s \le t$ |
| Self-similarity | $W_{ct} \stackrel{d}{=} \sqrt{c} W_t$ for $c \gt 0$ (as a process equality, not just a single-time marginal) |
| Time reversal | $\tilde W_t := W_T - W_{T-t}$ is BM on $[0,T]$ |

#### Simulation — Discretise and Sample

To simulate $W_t$ on a grid $0 = t_0 \lt t_1 \lt \dots \lt t_N = T$:

$$
W_{t_{i+1}} = W_{t_i} + \sqrt{t_{i+1} - t_i} \cdot Z_{i+1},
$$

where $Z_1, Z_2, \dots$ are iid standard normals $\mathcal{N}(0,1)$. Each step adds a fresh Gaussian scaled by $\sqrt{\Delta t}$. This is **exact, not an approximation** — BM has Gaussian increments by definition, so the discretisation matches the true law on any time grid.

#### Why This Matters in Practice

- **Modelling**: Stock log-returns over short horizons are well approximated by Gaussian increments. Black–Scholes builds GBM directly on top of $W_t$.

- **Itô calculus**: The whole machinery of stochastic integration rests on $[W]_t = t$. Without it, no Itô's lemma, no SDEs, no risk-neutral pricing.

- **Vol annualisation**: $\sqrt{\Delta t}$ scaling is the reason daily vol $\approx (\text{annual vol}) / \sqrt{252}$. Every annualisation/de-annualisation on a trading desk uses this identity.

- **First-passage / barriers**: The reflection principle gives closed forms for $\max_{s \le t} W_s$, which feeds straight into barrier-option pricing under BM-based dynamics.

#### Common Pitfalls

- **"BM is differentiable somewhere."** No — almost every path is nowhere differentiable. There is no $dW/dt$ in the classical sense; only the differential symbol $dW$ inside an Itô integral.

- **"The process $W_t^2$ is a martingale."** It is not — $\mathbb{E}[W_t^2] = t$ grows linearly. The compensated process $W_t^2 - t$ is the martingale; subtracting $t$ removes the deterministic drift.

- **"The square $(dW)^2$ is small / negligible."** It is not — it equals $dt$, the leading order kept in Itô expansions. Dropping it gives ordinary calculus and breaks Black–Scholes.

#### Memory Hook

> **Four axioms** — start at zero, independent Gaussian increments with variance $\Delta t$, continuous paths.
>
> **One organising number** — $[W]_t = t$, equivalently $(dW)^2 = dt$. This is what makes Itô calculus non-trivial.
>
> **One scaling** — $\sqrt{\Delta t}$ per step, the unique scaling that survives the random-walk limit (Donsker).

---

**Board Sketch**:
```
[Draw wiggly continuous path starting at origin]
W_t
 |     /\  /\
 |    /  \/  \  /
 |___/__________\_____> t
 
Key property: ΔW ~ √Δt × Z, where Z ~ N(0,1)
Quadratic variation: [W]_t = lim Σ(ΔW_i)² = t
```

**Difficulty**: Junior (fundamental concept, appears in 95% of interviews)

**Follow-up questions**:
- **Q**: What is quadratic variation and why does it matter?  
  **A**: $[W]_t = \lim \sum (\Delta W_i)^2 = t$ in probability. It captures the "accumulated randomness" and explains why Itô's lemma has a second-derivative term: $(dW)^2 = dt$ at order $dt$, not $dt^2$.
- **Q**: How do you simulate Brownian motion?  
  **A**: Discretize time: $W(t + \Delta t) = W(t) + \sqrt{\Delta t} \cdot Z$ where $Z \sim N(0,1)$. For N steps, generate N independent normals.
- **Q**: Is Brownian motion a martingale?  
  **A**: Yes! $\mathbb{E}[W_t | \mathcal{F}_s] = W_s$ for $t \gt s$ (conditional expectation equals current value → fair game).
- **Q**: Why are paths nowhere differentiable?  
  **A**: Quadratic variation is O(t), not O(t²). If paths were smooth, quadratic variation would vanish. Non-differentiability is essential, not a technicality.

**Deep dive**: [Ch 7, §7.1: Definition and Construction](ch07_brownian_motion_path_properties.md#section-7-1-definition-and-construction-8-pages), [Ch 7, §7.3: Quadratic Variation](ch07_brownian_motion_path_properties.md#section-7-3-quadratic-variation-of-brownian-motion-15-pages)

**Related**: [Quadratic variation](#interview-quadratic-variation), [Martingale](#interview-martingale), [Itô's lemma](#interview-ito-lemma), [Simulation](ch38_interview_numerical_mc.md#interview-euler-maruyama)

---

### 34.2 State Itô's Lemma {#interview-ito-lemma}

| Field | Value |
| --- | --- |
| Family | BM & Itô core |
| Phase  | P0 (Already Done) |
| Difficulty | Junior |
| Deep dive | [Ch 9, §9.1: Itô's Lemma (1D)](ch09_ito_lemma_applications.md#section-91-itos-lemma-one-dimension) |

#### The Core Question

If $X_t$ is a random process driven by Brownian motion, what are the dynamics of a smooth function $f(X_t, t)$? In ordinary calculus the answer is the chain rule. In stochastic calculus the answer has an extra term — the **Itô correction** — and forgetting it is the single most common error in derivative pricing.

#### The Statement (One Dimension)

Let $X_t$ be an Itô process

$$dX_t = \mu_t dt + \sigma_t dW_t,$$

and let $f(x, t)$ be twice continuously differentiable in $x$ and once in $t$. Then

$$
df(X_t, t) = \left[ \partial_t f + \mu_t \partial_x f + \tfrac{1}{2} \sigma_t^2 \partial_{xx} f \right] dt + \sigma_t \partial_x f dW_t.
$$

The drift gets three contributions: the direct time term $\partial_t f$, the ordinary chain-rule piece $\mu_t \partial_x f$, and the **Itô correction** $\tfrac{1}{2} \sigma_t^2 \partial_{xx} f$ — the genuinely new ingredient. The diffusion coefficient $\sigma_t \partial_x f$ is volatility of $X$ multiplied by sensitivity of $f$.

#### Intuition — Taylor + Quadratic Variation

Take a Taylor expansion of $f$ to second order, treating $dX$ as small:

$$
df = \partial_t f \cdot dt + \partial_x f \cdot dX + \tfrac{1}{2} \partial_{xx} f \cdot (dX)^2 + \dots
$$

In ordinary calculus, $(dX)^2$ is $O(dt^2)$ and we drop it. Not so here. Plug in $dX = \mu dt + \sigma dW$:

$$
(dX)^2 = \mu^2 (dt)^2 + 2 \mu \sigma \cdot dt \cdot dW + \sigma^2 (dW)^2.
$$

Apply the Itô multiplication table — $(dt)^2 = 0$, $dt \cdot dW = 0$, and the crucial $(dW)^2 = dt$ — to get

$$
(dX)^2 = \sigma^2 dt.
$$

The squared-Brownian term contributes at order $dt$, **not** $dt^2$. So the second-derivative piece does not vanish — it survives as the Itô correction $\tfrac{1}{2} \sigma^2 \partial_{xx} f \cdot dt$.

> **One-sentence summary**: The Itô correction exists because $(dW)^2 = dt$ rather than $(dW)^2 = 0$. Brownian motion has just enough quadratic variation to make second derivatives matter.

#### The Itô Multiplication Table

Memorise this once:

| · | $dt$ | $dW_t$ |
| --- | --- | --- |
| $dt$ | $0$ | $0$ |
| $dW_t$ | $0$ | $dt$ |

Use it to compute $(dX)^2$ for any Itô process $X$. The single non-zero entry $dW \cdot dW = dt$ is the engine of the entire theory.

#### Worked Example 1 — $f(W_t) = W_t^2$

With $f(x) = x^2$, we have $f_x = 2x$ and $f_{xx} = 2$. Take $X_t = W_t$ (so $\mu = 0$, $\sigma = 1$):

$$
d(W_t^2) = \left( 0 + 0 + \tfrac{1}{2} \cdot 1 \cdot 2 \right) dt + 1 \cdot 2 W_t dW_t = dt + 2 W_t dW_t.
$$

Integrate from $0$ to $T$:

$$
W_T^2 = T + 2 \int_0^T W_t dW_t \quad \Longrightarrow \quad \int_0^T W_t dW_t = \tfrac{1}{2} W_T^2 - \tfrac{1}{2} T.
$$

The $-\tfrac{1}{2} T$ is the **fingerprint of Itô calculus**. Ordinary calculus would give $\int W dW = \tfrac{1}{2} W^2$ and stop there.

#### Worked Example 2 — Log-Stock for GBM

Suppose $dS_t = \mu S_t dt + \sigma S_t dW_t$ (geometric Brownian motion). Let $f(S) = \ln S$, so $f_S = 1/S$ and $f_{SS} = -1/S^2$. Itô gives

$$
d(\ln S_t) = \left[ \mu - \tfrac{1}{2} \sigma^2 \right] dt + \sigma dW_t.
$$

The drift of $\ln S$ is $\mu - \tfrac{1}{2}\sigma^2$, **not** $\mu$. Integrating:

$$
S_t = S_0 \exp\left( (\mu - \tfrac{1}{2} \sigma^2) t + \sigma W_t \right).
$$

The $-\tfrac{1}{2}\sigma^2$ is the most famous Itô correction in finance — the difference between *expected return* and *log-return*, and the source of "volatility drag".

#### Multi-Dimensional Itô (Preview)

For $f(X^1_t, \dots, X^n_t, t)$ with Itô processes $X^i$, add a cross-term for each pair of Brownian drivers:

$$
df = \partial_t f \cdot dt + \sum_i \partial_{x_i} f \cdot dX^i + \tfrac{1}{2} \sum_{i,j} \partial_{x_i x_j} f \cdot d[X^i, X^j].
$$

If the drivers have correlation $\rho_{ij}$, then $d[X^i, X^j] = \rho_{ij} \sigma^i \sigma^j dt$. The cross-correlation term is the entire content of multi-asset hedging, basket options, and Heston's leverage-effect skew.

#### Why This Matters in Practice

- **Black–Scholes PDE**: Apply Itô to $V(S_t, t)$, hedge with $\Delta = V_S$ shares of stock, and the Itô-correction term is exactly what gives the $\tfrac{1}{2} \sigma^2 S^2 V_{SS}$ term in the PDE. No correction → no PDE.

- **Risk-neutral pricing**: Discounted price processes are martingales under $\mathbb{Q}$ precisely because Itô's lemma converts SDEs into drift expressions that one can balance.

- **Greeks and hedging**: Gamma ($V_{SS}$) is the *practical name* for the second-derivative term. A delta-hedged book profits from gamma when realised variance exceeds implied — the Itô-correction P&L identity in disguise.

- **Volatility drag**: $-\tfrac{1}{2}\sigma^2$ in the log-drift is why high-vol assets compound below their expected return. Every levered-ETF prospectus is implicitly explaining this.

#### Common Pitfalls

- **"Just use the chain rule."** Skipping the second-derivative term is the single most common error. Without it, Black–Scholes collapses, and your hedge is wrong by exactly $\tfrac{1}{2} \sigma^2 V_{SS}$.

- **"The square $(dt)^2$ matters."** It does not — only $(dW)^2 = dt$ contributes at order $dt$. Cross-terms $dt \cdot dW$ are also zero at this order.

- **Confusing $\mu$ and $\mu - \tfrac{1}{2}\sigma^2$.** The arithmetic drift of $S$ is $\mu$; the geometric/log drift of $\ln S$ is $\mu - \tfrac{1}{2}\sigma^2$. Mixing them flips signs in pricing formulas.

- **Smoothness assumption forgotten.** Itô needs $f \in C^{2,1}$. Discontinuous payoffs (digital, knock-out) require local-time corrections (Tanaka's formula).

#### Memory Hook

> **Itô = chain rule + Taylor's second-order term, kept because $(dW)^2 = dt$.**
>
> **The new ingredient** is $\tfrac{1}{2} \sigma^2 \partial_{xx} f \cdot dt$ — also known as gamma, also known as volatility drag, also known as the reason Black–Scholes is a PDE.
>
> **Sanity check**: when $\sigma = 0$, Itô must collapse to the ordinary chain rule. It does — the correction vanishes.

---

**Board Sketch**:
```
Taylor expand f(X_t, t):
df = f_t dt + f_x dX + ½f_{xx} (dX)² + ...

Substitute dX = μdt + σdW:
(dX)² = (μdt)² + 2μσ dt dW + σ²(dW)²
      ≈ σ²(dW)² = σ² dt  [KEY STEP: (dW)² = dt]

Result: df = [f_t + μf_x + ½σ²f_{xx}]dt + σf_x dW
            ↑________________↑
            Drift (deterministic)    Diffusion (random)
```

**Difficulty**: Junior (most important formula in stochastic calculus, asked in 90% of interviews)

**Follow-up questions**:
- **Q**: Why does the second-derivative term appear?  
  **A**: Quadratic variation of Brownian motion: $(dW)^2 = dt$ at leading order. In a Taylor expansion, the $(dX)^2$ piece contributes at order $dt$ rather than vanishing.
- **Q**: What happens when $\sigma = 0$?  
  **A**: The Itô correction vanishes and you recover the ordinary chain rule.
- **Q**: Multi-dimensional Itô?  
  **A**: Add cross-terms weighted by the instantaneous correlations of the driving Brownian motions; covered in §34.11.
- **Q**: How does this lead to the Black–Scholes PDE?  
  **A**: Apply Itô to the option price $V(S_t, t)$, build a delta hedge, and the resulting drift balance gives $V_t + \tfrac{1}{2}\sigma^2 S^2 V_{SS} + rS V_S - rV = 0$.

**Deep dive**: [Ch 9, §9.1: Itô's Lemma (1D)](ch09_ito_lemma_applications.md#section-91-itos-lemma-one-dimension)

**Related**: [Brownian motion](#interview-brownian-motion), [Quadratic variation](#interview-quadratic-variation), [Black-Scholes PDE](ch36_interview_black_scholes_greeks.md#interview-bs-pde), [SDE](#interview-sde)

---

### 34.3 Quadratic Variation {#interview-quadratic-variation}

| Field | Value |
| --- | --- |
| Family | BM & Itô core |
| Phase  | P0 (Already Done) |
| Difficulty | Junior |
| Deep dive | [Ch 7, §7.3: Quadratic Variation](ch07_brownian_motion_path_properties.md#section-7-3-quadratic-variation-of-brownian-motion-15-pages), [Ch 8, §8.1: Itô Integral Definition](ch08_stochastic_integration.md) |

#### The Core Question

For a smooth function $f(t)$, the sum of squared increments $\sum (f(t_i) - f(t_{i-1}))^2$ vanishes as the partition refines — that is why ordinary Riemann calculus works. For Brownian motion, the same sum converges to a positive constant, $t$. That single fact is what splits stochastic calculus from ordinary calculus and is the structural reason Itô's lemma carries its "extra" second-derivative term.

#### Definition

Fix a partition $\Pi_n = \\{0 = t_0 \lt t_1 \lt \dots \lt t_n = t\\}$ of $[0, t]$ with mesh $\\|\Pi_n\\| = \max_i (t_i - t_{i-1})$. The **quadratic variation** of a process $X$ on $[0, t]$ is

$$
[X]_t = \lim_{\\|\Pi_n\\| \to 0} \sum_{i=1}^n (X_{t_i} - X_{t_{i-1}})^2,
$$

with the limit taken in probability (and, for Brownian motion, in $L^2$). For a generic process the limit may not exist; for **continuous semimartingales** — the workhorse class in mathematical finance — it always does.

#### The Punchline — $[W]_t = t$

For standard Brownian motion the limit is **deterministic**:

$$
[W]_t = t.
$$

This is striking. The pre-limit sums $Q_n(t) := \sum_i (W_{t_i} - W_{t_{i-1}})^2$ are random — they depend on the realised Brownian path. Yet as the mesh tends to zero the randomness is *extinguished*, and every refinement gives the same answer, $t$.

For a Brownian motion with volatility $\sigma$, the result rescales:

$$
[\sigma W]_t = \sigma^2 t.
$$

#### Why Deterministic? — The Two-Line Argument

The proof is short. Each squared increment $(W_{t_i} - W_{t_{i-1}})^2$ is the square of a $\mathcal{N}(0, \Delta_i)$ random variable, where $\Delta_i = t_i - t_{i-1}$. Two facts about the moments of a centred Gaussian squared:

- $\mathbb{E}[(W_{t_i} - W_{t_{i-1}})^2] = \Delta_i$,
- $\mathrm{Var}[(W_{t_i} - W_{t_{i-1}})^2] = 2 \Delta_i^2$.

Independence of increments lets us sum:

$$
\mathbb{E}[Q_n(t)] = \sum_i \Delta_i = t \quad \text{for every } n,
$$

$$
\mathrm{Var}[Q_n(t)] = 2 \sum_i \Delta_i^2 \le 2 \\|\Pi_n\\| \cdot t \to 0.
$$

The mean is exactly $t$ for every partition; the variance vanishes as the mesh refines. So $Q_n(t) \to t$ in $L^2$, hence in probability. The randomness averages out at order $\\|\Pi_n\\|$.

> **Slogan**: The sum has the right *expectation* by linearity, and *zero variance in the limit* by independence. Two ingredients, one constant.

#### Smooth Functions Have Zero Quadratic Variation

Compare with a $C^1$ function $f$ on $[0, t]$. Since $|f'|$ is bounded by some constant $M$, the mean-value theorem gives $|f(t_i) - f(t_{i-1})| \le M \Delta_i$. So

$$
\sum_i (f(t_i) - f(t_{i-1}))^2 \le M^2 \\|\Pi_n\\| \sum_i \Delta_i = M^2 \\|\Pi_n\\| \cdot t \to 0.
$$

Smooth functions have **zero** quadratic variation. Brownian motion does not. This single inequality is what separates "calculus you learned in college" from "calculus you learn for finance".

| Process | First (total) variation | Quadratic variation |
| --- | --- | --- |
| $C^1$ function $f$ | finite | $0$ |
| Brownian motion $W$ | $\infty$ a.s. | $t$ |
| Itô process $dX = \mu dt + \sigma dW$ | $\infty$ if $\sigma \ne 0$ | $\int_0^t \sigma_s^2 ds$ |

#### Beyond Brownian Motion — Itô Processes

For an Itô process

$$
dX_t = \mu_t dt + \sigma_t dW_t,
$$

the quadratic variation is

$$
[X]_t = \int_0^t \sigma_s^2 ds.
$$

Two implications worth carrying:

- The drift $\mu$ contributes **nothing** to $[X]_t$ — drifts are first-order and squared increments kill them.

- $[X]_t$ is exactly the **integrated variance** of the diffusion. It is what variance swaps pay.

#### The Heuristic $(dW)^2 = dt$

The compact identity used in every Itô-calculus calculation:

$$
(dW)^2 = dt, \quad (dt)^2 = 0, \quad dt \cdot dW = 0.
$$

These are *not* algebraic equalities — they are shorthand for the corresponding quadratic-variation and covariation limits. They tell you which terms survive in a Taylor expansion at order $dt$. Combined with the QV identity, you can re-derive Itô's lemma in a single line.

#### Why This Matters in Practice

- **Itô's lemma**: The second-derivative term $\tfrac{1}{2} \sigma^2 f_{xx} dt$ is a direct consequence of $[W]_t = t$. No QV → no Itô correction → no Black–Scholes.

- **Realised volatility / variance swaps**: A variance swap pays $[\ln S]_T - K^2 T = \int_0^T \sigma_s^2 ds - K^2 T$. Replication via the static log-contract plus delta hedge is *the* model-free use of QV.

- **Realised vs implied vol P&L**: A delta-hedged option position locks in $\tfrac{1}{2} \Gamma S^2 (\sigma_{\text{realised}}^2 - \sigma_{\text{implied}}^2) dt$ — the gamma–vega–theta identity is built from QV.

- **Why the Itô integral exists at all**: $[W]_t = t$ underwrites the Itô isometry $\mathbb{E}[(\int H dW)^2] = \mathbb{E}[\int H^2 dt]$, which is what lets you define the integral by $L^2$ completion.

#### Common Pitfalls

- **"The QV $[W]_t$ is random."** It is not — it is deterministic, equal to $t$. The pre-limit *sums* are random; the *limit* is not.

- **"The square $(dW)^2$ is small."** It equals $dt$. If you treat $(dW)^2$ as $O(dt^2)$ you will lose the Itô correction and your prices will be wrong by exactly the gamma term.

- **"Quadratic variation = total variation."** They are different. Brownian motion has **infinite** total variation (sum of absolute increments) but **finite** quadratic variation (sum of squared increments). Only the quadratic version survives in the limit.

- **"Drift contributes."** It does not. $[X]_t = \int_0^t \sigma_s^2 ds$ depends only on the diffusion coefficient.

#### Memory Hook

> **One identity** — $[W]_t = t$. Equivalently: $(dW)^2 = dt$.
>
> **Two-line proof** — mean is $t$ by linearity; variance is $\le 2 \\|\Pi\\| t \to 0$ by independence. Hence $L^2$ convergence to a constant.
>
> **One generalisation** — for any Itô process $dX = \mu dt + \sigma dW$, $[X]_t = \int_0^t \sigma_s^2 ds$ (drift drops out; only diffusion contributes).

---

**Board Sketch**:
```
Partition Π_n = {0 = t_0 < t_1 < ... < t_n = t}
Q_n(t) = Σ (W_{t_i} - W_{t_{i-1}})²

E[Q_n(t)]   = Σ (t_i - t_{i-1}) = t            (every n)
Var[Q_n(t)] = 2 Σ (t_i - t_{i-1})² ≤ 2 ‖Π_n‖ t → 0

⇒ Q_n(t) → t  in L² (and in probability) as ‖Π_n‖ → 0
⇒ [W]_t = t   (deterministic, even though sums are random)

Heuristic shorthand: (dW)² = dt
Smooth f(t):  Σ (f(t_i) - f(t_{i-1}))² → 0  (zero QV)
```

**Difficulty**: Junior (foundational, appears in 70%+ of stoch-calc interviews)

**Follow-up questions**:
- **Q**: Why is the limit deterministic when the pre-limit sums are random?  
  **A**: The expectation of the sum is exactly $t$ for every partition, and its variance is bounded by $2 \|\Pi_n\| \cdot t \to 0$. So the sum converges in $L^2$ to a constant; randomness averages out at order $\|\Pi_n\|$.
- **Q**: What is the quadratic variation of a smooth function?  
  **A**: Zero. The squared increments are dominated by $\|\Pi_n\| \cdot \text{total variation}$, which goes to $0$.
- **Q**: How does this give $(dW)^2 = dt$?  
  **A**: $(dW)^2 = dt$ is shorthand for the QV identity $[W]_t = t$. Terms of order $(dW)^2$ in a Taylor expansion contribute at order $dt$ — the second-derivative correction in Itô's lemma.
- **Q**: What about $[X]_t$ for an Itô process $dX = \mu dt + \sigma dW$?  
  **A**: $[X]_t = \int_0^t \sigma_s^2 ds$. Drifts have zero QV; only the diffusion contributes.
- **Q**: Connection to variance swaps?  
  **A**: A variance swap pays $[\log S]_T - K^2 T$. Replication uses the static log-contract plus delta hedging — the QV identity is what tells you what you are buying.

**Deep dive**: [Ch 7, §7.3: Quadratic Variation](ch07_brownian_motion_path_properties.md#section-7-3-quadratic-variation-of-brownian-motion-15-pages), [Ch 8: Stochastic Integration](ch08_stochastic_integration.md)

**Related**: [Brownian motion](#interview-brownian-motion), [Itô's lemma](#interview-ito-lemma), [Itô isometry](#interview-ito-isometry), [Variance swap](ch43_interview_rates_cross_asset_desk.md#interview-variance-swap)

---

## 34.b Filtrations & Martingales

---

### 34.4 Define Martingale and Give Examples {#interview-martingale}

| Field | Value |
| --- | --- |
| Family | Filtrations & martingales |
| Phase  | P0 (Already Done) |
| Difficulty | Junior |
| Deep dive | [Ch 6, §6.1: Martingale Definition and Examples](ch06_martingales_fair_games.md#section-6-1-martingale-definition-and-examples) |

#### The Core Question

What is the rigorous mathematical content of the phrase "fair game" — a process whose future is, on average, neither rising nor falling, conditional on everything you currently know? That is the martingale property, and it is the structural backbone of modern asset pricing: every no-arbitrage price is a martingale under some measure.

#### Definition — Three Conditions

A stochastic process $M_t$ is a **martingale** with respect to a filtration $\mathcal{F}_t$ if it satisfies:

1. **Adapted**: $M_t$ is $\mathcal{F}_t$-measurable for every $t$ — its current value is known once the current information is. No peeking into the future.

2. **Integrable**: $\mathbb{E}[|M_t|] \lt \infty$ for every $t$ — required so the conditional expectation in (3) makes sense.

3. **Fair-game property**: For every $0 \le s \le t$,

$$
\mathbb{E}[M_t \mid \mathcal{F}_s] = M_s.
$$

Conditions (1) and (2) are bookkeeping. Condition (3) is the substantive one.

#### Intuition — "Best Forecast = Current Value"

Imagine a portfolio $M_t$ being marked to market continuously. The martingale property says: given everything up to today, my expectation of tomorrow's value is *exactly* today's value. There is **no predictable trend**. Equivalently:

$$
\mathbb{E}[M_t - M_s \mid \mathcal{F}_s] = 0,
$$

i.e. expected future increments are zero. If you bought $M$ now, your expected P&L until any later time is zero — that is "fair game".

> **Slogan**: Martingale = the best forecast of the future, using all current information, equals the current value.

#### Standard Examples

| Process | Why it's a martingale |
| --- | --- |
| Brownian motion $W_t$ | Independent zero-mean increments give the fair-game property directly. |
| $W_t^2 - t$ | $\mathbb{E}[W_t^2 \mid \mathcal{F}_s] = W_s^2 + (t - s)$, so subtracting $t$ kills the drift. |
| $\mathcal{E}_t = \exp(\sigma W_t - \tfrac{1}{2}\sigma^2 t)$ | Stochastic exponential — Itô gives $d\mathcal{E} = \sigma \mathcal{E} dW$, drift-free. |
| Discounted price $e^{-rt} S_t$ under $\mathbb{Q}$ | The defining property of the risk-neutral measure (FTAP). |
| $\mathbb{E}[X \mid \mathcal{F}_t]$ for integrable $X$ | "Doob martingale" — the tower property gives the martingale property for free. |

#### Sub- and Super-Martingales

Two one-sided variants:

- **Submartingale**: conditional expectation tomorrow ≥ today (drift up on average). Examples: $W_t^2$ (variance grows linearly); $|M_t|$ for any martingale $M$ (Jensen).

- **Supermartingale**: conditional expectation tomorrow ≤ today (drift down on average). Examples: an American option price (it loses time value); a discounted stock whose expected return is below $r$.

Mnemonic: "super" / "sub" point the *opposite* way you might expect. A *super*-martingale **decreases** in expectation. A *sub*-martingale **increases**. A *true* martingale stays put.

#### Why $W_t^2$ is *Not* a Martingale (and the Fix)

$\mathbb{E}[W_t^2] = t$ — the expected value grows linearly with time, so it cannot satisfy $\mathbb{E}[W_t^2 \mid \mathcal{F}_s] = W_s^2$. Spelling out the conditional expectation:

$$
\mathbb{E}[W_t^2 \mid \mathcal{F}_s] = \mathbb{E}[(W_t - W_s + W_s)^2 \mid \mathcal{F}_s] = (t - s) + W_s^2.
$$

Subtract the deterministic drift $t$ to compensate:

$$
\mathbb{E}[W_t^2 - t \mid \mathcal{F}_s] = W_s^2 - s.
$$

Now $W_t^2 - t$ is a martingale. This is the prototype of the **Doob–Meyer decomposition**: any submartingale can be written as a martingale plus a predictable, increasing compensator. Here the compensator is $t$ — exactly the quadratic variation $[W]_t$.

#### Why Finance Cares

- **Fundamental theorem of asset pricing (FTAP)**: A market is arbitrage-free iff there exists an equivalent measure $\mathbb{Q}$ under which discounted asset prices are martingales. Pricing reduces to computing $\mathbb{Q}$-expectations.

- **Risk-neutral pricing**: $V_t = e^{-r(T-t)} \mathbb{E}^{\mathbb{Q}}[\Phi(S_T) \mid \mathcal{F}_t]$. The discounted option value is a $\mathbb{Q}$-martingale; the tower property is what makes the formula consistent across times.

- **Optional stopping theorem**: A martingale stopped at a bounded stopping time still has $\mathbb{E}[M_\tau] = \mathbb{E}[M_0]$. Workhorse for first-passage and barrier-pricing arguments.

- **Hedging**: A self-financing strategy in a complete market is exactly a martingale transform — its discounted P&L is a $\mathbb{Q}$-martingale. No drift = no arbitrage.

#### Common Pitfalls

- **Confusing real-world and risk-neutral measures.** Under $\mathbb{P}$ a stock has drift $\mu$; under $\mathbb{Q}$ the **discounted** price is the martingale. The whole point of a measure change is to **make** something a martingale.

- **Dropping the filtration.** A process is a martingale **with respect to a specified filtration**. The same process can be a martingale w.r.t. one filtration and not another. Default in practice: the natural filtration of $W$.

- **Forgetting adaptedness.** Without adaptedness, the fair-game condition $\mathbb{E}[M_t \mid \mathcal{F}_s] = M_s$ is meaningless.

- **Local vs true martingale.** Stochastic integrals are *local* martingales by construction — to upgrade to a true martingale you need integrability (e.g. Novikov's condition for stochastic exponentials). Skipping this distinction breaks Girsanov-style arguments.

#### Memory Hook

> **Three conditions** — adapted, integrable, $\mathbb{E}[M_t \mid \mathcal{F}_s] = M_s$. The first two are bookkeeping; the third is the definition.
>
> **Three canonical examples** — $W_t$, $W_t^2 - t$, $\exp(\sigma W_t - \tfrac{1}{2}\sigma^2 t)$. Memorise these and you can answer 80% of follow-ups.
>
> **Two finance applications** — FTAP says no-arbitrage iff discounted prices are martingales under some $\mathbb{Q}$; risk-neutral pricing is just $\mathbb{Q}$-conditional expectation.

---

**Board Sketch**:
```
𝔼[M_t | ℱ_s] = M_s  for t > s
    ↑       ↑
 Future  Current (conditional on past ℱ_s)
 
Examples:
1. W_t: 𝔼[W_t | ℱ_s] = W_s ✓
2. W²_t - t: 𝔼[W²_t - t | ℱ_s] = W²_s - s ✓
3. e^(-rt) S_t under ℚ: 𝔼^ℚ[e^(-rt)S_t | ℱ_s] = e^(-rs)S_s ✓
```

**Difficulty**: Junior (foundational, 80% of interviews)

**Follow-up questions**:
- **Q**: What is a submartingale? Supermartingale?  
  **A**: **Submartingale**: conditional expectation tomorrow ≥ today (upward drift, e.g., $W_t^2$). **Supermartingale**: conditional expectation tomorrow ≤ today (downward drift, e.g., American option price loses time value).
- **Q**: Why is $W_t^2 - t$ a martingale, not $W_t^2$?  
  **A**: Variance grows linearly: $\mathbb{E}[W_t^2 \mid \mathcal{F}_s] = W_s^2 + (t-s)$, so $W_t^2$ has an upward drift of $t$. Subtracting $t$ removes the drift.
- **Q**: Optional stopping theorem?  
  **A**: For a bounded stopping time τ, $\mathbb{E}[M_\tau] = \mathbb{E}[M_0]$. Intuition: you cannot beat a fair game by clever stopping. Covered in §34.16.
- **Q**: Why are martingales important in finance?  
  **A**: Discounted asset prices must be martingales under $\mathbb{Q}$ (FTAP). Risk-neutral pricing and option-pricing PDEs both arise from this martingale condition.

**Deep dive**: [Ch 6, §6.1: Martingale Definition and Examples](ch06_martingales_fair_games.md#section-6-1-martingale-definition-and-examples)

**Related**: [Brownian motion](#interview-brownian-motion), [Risk-neutral pricing](ch35_interview_pricing_theory.md#interview-risk-neutral), [Stopping times](#interview-stopping-time), [Doob's inequality](#interview-doob)

---

### 34.5 Explain Filtration and Adapted Processes {#interview-filtration}

| Field | Value |
| --- | --- |
| Family | Filtrations & martingales |
| Phase  | P0 (Already Done) |
| Difficulty | Junior |
| Deep dive | [Ch 5, §5.1: Filtrations as Information Flow](ch05_filtrations_information_adapted_processes.md#section-5-1-filtrations-as-information-flow) |

#### The Core Question

How do you encode "the information available at time $t$" in a way that is rigorous enough to talk about conditional expectations, predictable strategies, and arbitrage? The answer is the **filtration**: an increasing family of σ-algebras. Together with the notion of an **adapted process**, it formalises the absolute prohibition in finance against using tomorrow's prices today.

#### Definition — Filtration

A **filtration** is a family of σ-algebras $\mathcal{F}_t$ (for $t \ge 0$) on a probability space $(\Omega, \mathcal{F}, \mathbb{P})$ with two properties:

1. Each $\mathcal{F}_t$ is a sub-σ-algebra of $\mathcal{F}$.

2. **Monotone in time**: $\mathcal{F}_s \subseteq \mathcal{F}_t$ whenever $s \le t$.

Read $\mathcal{F}_t$ as **the events whose occurrence is determined by what has happened up to time $t$** — i.e. the information available to you at time $t$. Property (2) says information only accumulates; you never forget.

#### Definition — Adapted Process

A stochastic process $X_t$ is **adapted** to $\\{\mathcal{F}_t\\}$ if $X_t$ is $\mathcal{F}_t$-measurable for every $t$. Plainly: by time $t$, you can compute the value of $X_t$ from the information you have. No look-ahead.

> **Slogan**: Adaptedness = causality. An adapted process cannot depend on the future.

#### The Natural Filtration

The most common choice in finance is the **natural filtration** of a Brownian motion (or a price process):

$$
\mathcal{F}_t^W = \sigma(W_s : 0 \le s \le t).
$$

This is the smallest σ-algebra that makes every $W_s$ for $s \le t$ measurable. Intuitively, $\mathcal{F}_t^W$ knows the entire path of $W$ from time $0$ to time $t$ — and nothing else.

Most stochastic-calculus theorems are stated with respect to the natural filtration of $W$, or a filtration that contains it (an *enlargement*). The **usual conditions** are two technical regularity assumptions:

- **Completeness**: $\mathbb{P}$-null sets belong to $\mathcal{F}_0$.
- **Right-continuity**: for every $t$, the σ-algebra $\mathcal{F} _ t$ equals $\bigcap _ {s \gt t} \mathcal{F} _ s$.

Both make stopping-time theory work cleanly.

#### Adapted vs Predictable — A Subtle Distinction

Two adjacent concepts that often get conflated:

| Property | Means | Where it matters |
| --- | --- | --- |
| **Adapted** | $X_t$ is $\mathcal{F}_t$-measurable | You know $X_t$ at time $t$ — used for general processes, Itô integrands. |
| **Predictable** | $X_t$ is $\mathcal{F}_{t-}$-measurable | You know $X_t$ *just before* time $t$ — used for trading strategies in continuous time. |

For continuous processes (Itô diffusions) the two notions coincide — you cannot distinguish "knowing $X_t$ at $t$" from "knowing $X_t$ just before $t$". For processes with jumps the distinction matters: a predictable strategy cannot react to a jump *at the instant* it happens.

In Itô calculus the integrand is required to be progressively measurable (a.s. equivalent to predictable here); this is the rigorous form of "no peeking".

#### Why This Matters in Practice

- **Defining conditional expectations**: a conditional expectation given $\mathcal{F}_t$ requires a σ-algebra. Filtrations are what make conditional expectations time-indexed.

- **Martingale definitions**: a martingale is always a martingale **with respect to a specified filtration**. Change the filtration, and the same process may stop being a martingale.

- **Trading strategies**: a self-financing strategy must be predictable (or at least adapted) — you cannot rebalance using prices you have not yet observed. This is the no-arbitrage form of causality.

- **Insider information**: modelling an "insider" amounts to enlarging the filtration to include extra knowledge (e.g. the terminal price). Standard no-arbitrage results break under such enlargements — see the *initial enlargement* literature (Jacod, Protter).

#### Common Pitfalls

- **"Filtration = filter."** It is **not** a smoothing filter. It is a flow of information through time.

- **"Adapted is the same as predictable."** It is not, for jump processes. Adapted means known **at** time $t$; predictable means known **just before** time $t$. Itô integrands need predictability.

- **"Enlarging the filtration leaves prices unchanged."** It can break the martingale property. A martingale w.r.t. the natural filtration need not be a martingale w.r.t. an enlarged filtration that knows the terminal price.

#### Memory Hook

> **Filtration** = an increasing family of σ-algebras $\mathcal{F}_t$ — the information you have by time $t$.
>
> **Adapted** = $X_t$ is $\mathcal{F}_t$-measurable for every $t$ — you can compute $X_t$ from current information.
>
> **Why**: Filtrations make "no peeking into the future" a precise mathematical constraint, and let you write conditional expectations $\mathbb{E}[\cdot \mid \mathcal{F}_t]$ that depend on time consistently.

---

**Board Sketch**:
```
Timeline: ℱ₀ ⊆ ℱ₁ ⊆ ℱ₂ ⊆ ... (information grows)
          |     |     |
        t=0   t=1   t=2

X_t is adapted if X_t ∈ ℱ_t (measurable at time t)
Natural filtration: ℱ_t = σ(W_s: s≤t)
```

**Difficulty**: Mid (foundational concept, 50% of researcher interviews)

**Deep dive**: [Ch 5, §5.1: Filtrations as Information Flow](ch05_filtrations_information_adapted_processes.md#section-5-1-filtrations-as-information-flow)

---

### 34.6 Stopping Times {#interview-stopping-time}

| Field | Value |
| --- | --- |
| Family | Filtrations & martingales |
| Phase  | P8 (Medium) |
| Difficulty | Mid |
| Deep dive | [Ch 5, §5.4: Stopping Times](ch05_filtrations_information_adapted_processes.md), [Ch 6, §6.3: Optional Stopping Theorem](ch06_martingales_fair_games.md#section-6-3-optional-stopping-theorem) |

#### The Core Question

How do you mathematically describe a "random time at which an event first happens" — a default, a barrier crossing, an early exercise — in a way that respects causality? You cannot use future information to decide *when* something happened. The notion of a **stopping time** captures this constraint precisely, and is the workhorse behind barrier pricing, American options, default modelling, and the optional stopping theorem.

#### Definition

Let $\\{\mathcal{F}_t\\}$ be a filtration (for $t \ge 0$). A **stopping time** $\tau$ is a random time (a $[0, \infty]$-valued random variable) such that for every $t \ge 0$,

$$
\\{\tau \le t\\} \in \mathcal{F}_t.
$$

In words: at any time $t$, using only information available by $t$, you can determine whether $\tau$ has already happened. No look-ahead — the same causality constraint that adapted processes obey, applied to *times* instead of values.

> **One-sentence test**: Can you decide "has $\tau$ happened yet?" using only what you have observed up to $t$? If yes, $\tau$ is a stopping time.

#### Canonical Examples

| Random time | Definition | Why it's a stopping time |
| --- | --- | --- |
| **First hitting time** | $\tau_a = \inf\\{t \ge 0 : W_t = a\\}$ | Whether the path has hit $a$ by time $t$ depends only on $W_{[0,t]}$. |
| **First exit time** | $\tau_{a,b} = \inf\\{t : W_t \notin (a, b)\\}$ | Same reason — exit is determined by past path. |
| **American exercise** | $\tau^\ast = \inf\\{t : V(S_t, t) = \Phi(S_t)\\}$ | The exercise rule is a function of the past price path. |
| **Default time** | $\tau_D = \inf\\{t : V_t \lt L_t\\}$ (firm-value model) | Default is determined by observed firm value. |
| Deterministic time | $\tau \equiv T$ | Trivially $\\{T \le t\\}$ is either $\Omega$ or $\emptyset$. |

#### The Canonical Non-Example

Define the time at which Brownian motion attains its maximum on $[0, T]$:

$$
\tau^\star := \arg\max_{0 \le t \le T} W_t.
$$

This is **not** a stopping time. To know whether $\tau^\star$ has occurred by time $t \lt T$ you would need to compare $W_{[0, t]}$ against the future $W_{[t, T]}$. The set $\\{\tau^\star \le t\\}$ is *not* $\mathcal{F}_t$-measurable.

This is the quintessential trick question. If a candidate proposes a time that requires global information (final time, the maximum, the median path), it is almost certainly not a stopping time.

#### The Stopped Process

Given a process $M_t$ and a stopping time $\tau$, the **stopped process** is

$$
M^\tau_t := M_{t \wedge \tau}.
$$

It runs $M$ until $\tau$, then freezes the value $M_\tau$ thereafter.

The fundamental theorem: **if $M$ is a martingale, so is $M^\tau$.** Stopping cannot create or destroy the fair-game property — you can freeze a martingale at any stopping time and it stays a martingale. This is the technical heart of the optional stopping theorem, and the reason barrier-pricing and first-passage arguments work.

#### Algebra of Stopping Times

Stopping times are closed under the natural operations:

- $\tau_1 \wedge \tau_2$ (minimum) — first time *either* event occurs.

- $\tau_1 \vee \tau_2$ (maximum) — first time *both* events have occurred.

- $\tau_1 + \tau_2$ — sum of two stopping times (under the usual conditions).

- $\sup_n \tau_n$ for any sequence — limits of stopping times stay stopping times.

The minimum is by far the most useful in applications: knock-out at the *earlier* of two barriers, default at the *first* default time, etc.

#### Why This Matters in Practice

- **Barrier options**: A knock-out payoff is $\Phi(S_T) \mathbf{1}_{\\{\tau \gt T\\}}$ where $\tau = \inf\\{t : S_t = B\\}$ is the first hitting time of the barrier. Pricing reduces to computing the joint law of $(S_T, \tau)$.

- **American options**: The optimal exercise rule $\tau^\ast$ is the first time $V_t$ touches the payoff $\Phi(S_t)$. Pricing is an *optimal stopping problem*: $V_0 = \sup_{\tau \le T} \mathbb{E}^{\mathbb{Q}}[e^{-r\tau} \Phi(S_\tau)]$.

- **Default modelling**: In structural (Merton, KMV) and reduced-form (Cox process) credit, default is a stopping time. The intensity $\lambda_t$ controls its $\mathcal{F}_t$-conditional distribution.

- **Optional stopping theorem (OST)**: If $\tau$ is bounded and $M$ a martingale, $\mathbb{E}[M_\tau] = \mathbb{E}[M_0]$. This is the engine behind closed-form first-passage formulas (e.g. probability that BM hits $a$ before $-b$).

#### Common Pitfalls

- **Confusing "random time" with "stopping time".** Every stopping time is a random time, but most random times are not stopping times. The argmax is the canonical counter-example.

- **Forgetting the filtration.** Whether $\tau$ is a stopping time depends on the chosen $\\{\mathcal{F}_t\\}$. Enlarging the filtration can turn a non-stopping-time into a stopping time (insider information).

- **Open vs closed sets.** First hitting times of *closed* sets are stopping times for any filtration; for *open* sets you typically need right-continuity of the filtration (the "usual conditions").

- **OST with unbounded $\tau$.** The classical counterexample: $W_t$ stopped at $\tau = \inf\\{t : W_t = 1\\}$. Then $W_\tau \equiv 1$ but $\mathbb{E}[W_0] = 0$. OST fails because $\tau$ is finite a.s. but **not bounded**, and $W$ on $[0, \tau]$ is not uniformly integrable.

#### Memory Hook

> **Definition** — $\\{\tau \le t\\} \in \mathcal{F}_t$ for every $t$. Read: "by time $t$, you can tell whether $\tau$ has happened".
>
> **Examples to memorise** — first hitting time, first exit time, American exercise, default. **Non-example** — the argmax (uses the future).
>
> **Why it matters** — the stopped process $M^\tau$ inherits the martingale property; OST $\mathbb{E}[M_\tau] = \mathbb{E}[M_0]$ is the engine of barrier and first-passage pricing.

---

**Board Sketch**:
```
τ stopping time iff {τ ≤ t} ∈ ℱ_t  (decision uses past only)

Examples (all stopping times):
  τ_a   = inf{t : W_t = a}            (first hitting time)
  τ_ab  = inf{t : W_t ∉ (a,b)}        (first exit time)
  τ_ex  = first t with V(S_t,t) = payoff(S_t)   (American exercise)

Counter-example (NOT a stopping time):
  τ* = argmax_{0≤t≤T} W_t            (needs the whole future)

Stopped process: M^τ_t = M_{t∧τ} is a martingale if M is.
Optional stopping (bounded τ): 𝔼[M_τ] = 𝔼[M_0].
```

**Difficulty**: Mid (definitional but trips junior candidates; 60% of researcher interviews)

**Follow-up questions**:
- **Q**: Why is the running maximum's argmax not a stopping time?  
  **A**: To know whether the argmax has occurred by time $t$, you need to compare against all future values; that information is not in $\mathcal{F}_t$.
- **Q**: Is the first hitting time of a closed set always a stopping time?  
  **A**: Yes for continuous adapted processes hitting a closed set; for open sets it is a stopping time for **right-continuous** filtrations (the "usual conditions"), which is why texts state stopping-time theory under those conditions.
- **Q**: Is the minimum of two stopping times a stopping time?  
  **A**: Yes — both $\tau_1 \wedge \tau_2$ and $\tau_1 \vee \tau_2$ are stopping times, and $\tau_1 + \tau_2$ also is.
- **Q**: How is this used to price barrier options?  
  **A**: Knock-out payoffs are written as $\Phi(S_T) \mathbf{1}_{\\{\tau \gt T\\}}$ where $\tau$ is the first hitting time of the barrier. Risk-neutral pricing uses the joint law $(S_T, \tau)$; the reflection principle gives closed forms under BM.
- **Q**: When does optional stopping fail?  
  **A**: When $\tau$ is unbounded and the martingale is not uniformly integrable. The classical example: $W_t$ stopped at $\tau = \inf\\{t : W_t = 1\\}$. Then $W_\tau \equiv 1$ but $\mathbb{E}[W_0] = 0$ — the inequality fails because $\tau$ is finite a.s. but unbounded.

**Deep dive**: [Ch 5, §5.4: Stopping Times](ch05_filtrations_information_adapted_processes.md), [Ch 6, §6.3: Optional Stopping Theorem](ch06_martingales_fair_games.md#section-6-3-optional-stopping-theorem)

**Related**: [Filtration](#interview-filtration), [Martingale](#interview-martingale), [Optional Stopping Theorem](#interview-optional-stopping), [Doob's Inequality](#interview-doob), [American Exercise](ch41_interview_american_exotics.md#interview-american-exercise), [Barrier Options](ch41_interview_american_exotics.md#interview-barrier-options)

---

## 34.c SDEs & Weak/Strong Solutions

---

### 34.7 SDE Solutions: Strong vs Weak {#interview-sde}

| Field | Value |
| --- | --- |
| Family | SDEs & weak/strong solutions |
| Phase  | P1 (Critical) |
| Difficulty | Mid |
| Deep dive | [Ch 10, §10.1: SDE Definition and Existence](ch10_stochastic_differential_equations.md#section-10-1-sde-definition-and-existence-8-pages) |

#### The Core Question

Given an SDE

$$
dX_t = \mu(X_t, t) dt + \sigma(X_t, t) dW_t, \quad X_0 = x_0,
$$

what does it mean for a process $X_t$ to "solve" it? Surprisingly, there are **two non-equivalent answers**, and the distinction matters for both theory (when does a solution exist?) and practice (what can we simulate vs. what can we merely price?).

#### Strong Solution — "Path-by-Path"

**Setup**: A probability space $(\Omega, \mathcal{F}, \mathbb{P})$ and a *specific* Brownian motion $W$ are given to you in advance.

**Definition**: A **strong solution** is a process $X_t$ such that

- $X_t$ is adapted to the filtration $\mathcal{F}^W_t$ generated by $W$ — meaning $X_t$ is a measurable function of the Brownian path up to time $t$.

- The integral form holds almost surely:

$$
X_t = x_0 + \int_0^t \mu(X_s, s) ds + \int_0^t \sigma(X_s, s) dW_s.
$$

**Intuition**: Hand me a specific Brownian path $\omega$. A strong solution gives me back a specific path $X(\omega)$. Same BM in $\to$ same $X$ out. The map $W \mapsto X$ is deterministic at the path level.

**Analogy**: Like solving an ODE $\dot{x} = f(x, t)$ for a given forcing function. The forcing $W$ is fixed; the solution is *built from it*.

#### Weak Solution — "Distributional"

**Setup**: You are given only the coefficients $\mu, \sigma$ and the initial distribution of $X_0$. The probability space and the Brownian motion are **not** fixed in advance.

**Definition**: A **weak solution** is a triple $(\widetilde{\Omega}, \widetilde{\mathbb{P}}, \widetilde{W}, \widetilde{X})$ — you get to *construct* a probability space, a BM $\widetilde{W}$, **and** a process $\widetilde{X}$ such that the SDE holds.

**Intuition**: Weak solutions care only about the **joint law** of $(\widetilde{X}, \widetilde{W})$. We are not asking "what is $X$ given this $W$?" — we are asking "does there exist any probabilistic setup where the SDE makes sense?" The Brownian motion is part of the answer, not part of the question.

#### Strong vs Weak — Side-by-Side

| Aspect | Strong | Weak |
| --- | --- | --- |
| Brownian motion | Given in advance | Constructed |
| What is unique | The path $X(\omega)$ | The law of $X$ |
| Adapted to | Filtration of given $W$ | Some filtration |
| Implication | Strong $\Rightarrow$ Weak | Strictly weaker notion |
| Used for | Simulation, hedging | Pricing (expectations) |

#### Two Notions of Uniqueness

The existence dichotomy mirrors a uniqueness dichotomy:

- **Pathwise uniqueness**: If $X^{(1)}$ and $X^{(2)}$ are two strong solutions on the same Brownian motion, then $\mathbb{P}(X^{(1)}_t = X^{(2)}_t \text{ for all } t) = 1$. Solutions agree pathwise.

- **Uniqueness in law**: Any two weak solutions have the same distribution, possibly on different probability spaces.

Pathwise uniqueness is strictly stronger than uniqueness in law.

##### Yamada–Watanabe Theorem (the Bridge)

$$
\boxed{\text{Weak existence} + \text{Pathwise uniqueness} \Longrightarrow \text{Strong existence} + \text{Uniqueness in law}}
$$

This is why pathwise uniqueness is so powerful — it **upgrades** a weak solution into a strong one. In particular, you can sometimes prove pathwise uniqueness (a path-level property) without needing Lipschitz coefficients, then invoke Yamada–Watanabe to get strong existence.

#### The Standard Existence & Uniqueness Theorem (Itô)

If the coefficients satisfy:

**(i) Lipschitz in space**: there exists $K \gt 0$ such that for all $x, y, t$,

$$
|\mu(x, t) - \mu(y, t)| + |\sigma(x, t) - \sigma(y, t)| \le K |x - y|;
$$

**(ii) Linear growth**:

$$
|\mu(x, t)| + |\sigma(x, t)| \le K (1 + |x|);
$$

and $\mathbb{E}[|X_0|^2] \lt \infty$, then a unique **strong solution** exists for all $t \ge 0$, with $\mathbb{E}[\sup_{s \le t} |X_s|^2] \lt \infty$ on $[0, T]$.

##### Why These Two Conditions?

- **Lipschitz $\Rightarrow$ uniqueness.** Two candidate solutions cannot diverge faster than exponentially; a Gronwall inequality argument forces them to agree.

- **Linear growth $\Rightarrow$ no explosion.** Coefficients cannot blow up faster than linearly in $x$, so $X_t$ stays finite for all $t$. Without linear growth, you can get $X_t \to \infty$ in finite time (the SDE *explodes*).

##### Proof Sketch (Picard Iteration)

Define the sequence

$$
X^{(n+1)}_t = x_0 + \int_0^t \mu(X^{(n)}_s, s) ds + \int_0^t \sigma(X^{(n)}_s, s) dW_s.
$$

Lipschitz + Itô isometry shows this is Cauchy in $L^2$. The limit is the strong solution. Same Picard idea as for ODEs, just adapted to handle the stochastic integral.

#### Three Canonical Examples

**(a) Geometric Brownian Motion**: $dS = \mu S dt + \sigma S dW$.

Coefficients linear in $S$ $\Rightarrow$ Lipschitz ✓, linear growth ✓.

$\Rightarrow$ Unique strong solution: $S_t = S_0 \exp\left( (\mu - \tfrac{1}{2}\sigma^2) t + \sigma W_t \right)$.

**(b) CIR Process**: $dr = \kappa(\theta - r) dt + \sigma \sqrt{r} dW$.

The $\sqrt{r}$ is **not** Lipschitz at $r = 0$ — its derivative blows up. But Yamada–Watanabe with a Hölder $1/2$ modulus rescues us → pathwise uniqueness still holds.

$\Rightarrow$ Strong solution exists, but the standard theorem does not directly apply. The Feller condition $2\kappa\theta \ge \sigma^2$ keeps $r$ strictly positive.

**(c) Tanaka's SDE**: $dX_t = \mathrm{sgn}(X_t) dW_t$, $X_0 = 0$.

$\mathrm{sgn}$ is not Lipschitz (jump at $0$).

$\Rightarrow$ A weak solution exists (and $X$ is itself a Brownian motion!), but **no strong solution** exists.

This is the canonical counter-example showing strong $\ne$ weak.

#### Why This Matters in Practice

- **Monte Carlo simulation**: You sample a BM path and construct $X$ from it. Requires a strong solution. Euler–Maruyama only converges when one exists.

- **Pricing**: $V_0 = e^{-rT} \mathbb{E}^{\mathbb{Q}}[\Phi(S_T)]$ depends only on the distribution of $S_T$. A weak solution suffices. This is why risk-neutral pricing and FTAP live happily in the weak world.

- **Hedging / replication**: Strategies are functions of the realised path. Needs strong.

- **Models with non-Lipschitz coefficients** (CIR, CEV, local-vol $\sigma(S) \sim S^\beta$): the standard theorem fails — invoke Yamada–Watanabe or Stroock–Varadhan instead.

#### Common Pitfalls

- **"All solutions are strong."** No — Tanaka's SDE has only a weak solution. The distinction is real.

- **"Lipschitz is necessary."** It is sufficient, not necessary. Yamada–Watanabe (square-root) and Stroock–Varadhan (continuous bounded) handle weaker conditions.

- **"Weak = no information."** A weak solution pins down the **law** of $X$ — enough for pricing, just not for path-level reasoning.

- **"You can always simulate."** Numerical schemes (Euler–Maruyama) require a strong solution to converge in the strong sense; otherwise convergence is only in distribution.

#### Memory Hook

> **Strong** = pathwise on a given BM. **Weak** = distributional, BM constructed.
>
> **Lipschitz kills divergence; linear growth kills explosion** $\Rightarrow$ unique strong solution.
>
> **Tanaka's $dX = \mathrm{sgn}(X) dW$** is the proof that weak $\ne$ strong — and the question every interviewer reaches for to test whether you really know the difference.

---

**Board Sketch**:
```
SDE:  dX_t = μ(X_t,t) dt + σ(X_t,t) dW_t,   X_0 given

Strong solution: X is adapted to the filtration of THIS W
                 (path of X is a functional of path of W)

Weak solution:   ∃ probability space + (W̃, X̃) with X̃ solving the SDE
                 (joint law correct; specific BM not pinned down)

Existence/uniqueness (strong):
  |μ(x)−μ(y)| + |σ(x)−σ(y)| ≤ K |x−y|   (Lipschitz)
  |μ(x)|     + |σ(x)|       ≤ K(1+|x|)  (linear growth)
  ⇒ unique strong solution; 𝔼[‖X_t‖²] < ∞

Tanaka: dX = sign(X) dW
  σ not Lipschitz → no strong solution
  but unique weak solution (any BM works)

Yamada–Watanabe: pathwise uniqueness + weak existence ⇒ strong existence.
```

**Difficulty**: Mid (standard theorem, 50% of mid+ interviews)

**Follow-up questions**:
- **Q**: Why does CIR ($dr = \kappa(\theta - r) dt + \sigma \sqrt{r} dW$) have a strong solution despite $\sqrt{r}$ failing Lipschitz?  
  **A**: $\sqrt{r}$ is $\frac{1}{2}$-Hölder, and Yamada–Watanabe relaxes the Lipschitz requirement on $\sigma$ to $|\sigma(x)-\sigma(y)|^2 \le \rho(|x-y|)$ with $\int_{0+} \rho(u)^{-1} du = \infty$. $\rho(u) = u$ qualifies, so existence + uniqueness hold, and the Feller condition $2\kappa\theta \ge \sigma^2$ keeps $r$ strictly positive.
- **Q**: Difference between pathwise uniqueness and uniqueness in distribution?  
  **A**: Pathwise: any two strong solutions on the same probability space (with same $X_0$ and same $W$) agree a.s. Uniqueness in distribution (weak): all weak solutions have the same finite-dimensional laws. Yamada–Watanabe says pathwise uniqueness + weak existence $\Rightarrow$ strong existence.
- **Q**: When do you need weak solutions?  
  **A**: When the diffusion coefficient is degenerate or discontinuous (e.g., Tanaka, switching diffusions), or in the **martingale problem** formulation used for proving existence by tightness arguments. In pricing you almost always work with strong solutions.
- **Q**: What is the standard moment bound?  
  **A**: Under Lipschitz + linear-growth, $\mathbb{E}[\sup_{s \le t} |X_s|^2] \le C_T (1 + \mathbb{E}[|X_0|^2])$ for $t \in [0,T]$ — this is what justifies using Itô's lemma on $X$ and exchanging integration/expectation.

**Deep dive**: [Ch 10, §10.1: SDE Definition and Existence](ch10_stochastic_differential_equations.md#section-10-1-sde-definition-and-existence-8-pages), [Ch 10: Itô vs Stratonovich](ch10_stochastic_differential_equations.md#ito-vs-stratonovich-interlude)

**Related**: [Itô's Lemma](#interview-ito-lemma), [Brownian Motion](#interview-brownian-motion), [Stochastic Exponential](#interview-stochastic-exponential), [Euler–Maruyama](ch38_interview_numerical_mc.md#interview-euler-maruyama)

---

## 34.d Senior Depth

---

<a id="interview-doob"></a>
### 34.8 State Doob's Martingale Inequality {#interview-doob-inequality}

| Field | Value |
| --- | --- |
| Family | Senior depth |
| Phase  | P8 (Medium) |
| Difficulty | Senior |
| Deep dive | [Ch 6, §6.2: Doob's Inequalities](ch06_martingales_fair_games.md#section-6-2-properties-of-martingales) |

#### The Core Question

A martingale $M_t$ has zero expected drift, yet its **path** can excursion arbitrarily far up or down before settling back. How do you bound the **running maximum** $M^\ast_T := \sup_{0 \le s \le T} |M_s|$ in terms of the *terminal* value $M_T$? Doob's inequalities give the answer, and they are the key reason every stochastic integral, every $L^2$-completion argument, every risk-bound for hedged portfolios, ultimately works.

#### Doob's Maximal Inequality (Tail Bound)

Let $M_t$ be a non-negative submartingale (or take $|M_t|$ for a martingale). For any $\lambda \gt 0$ and $p \ge 1$,

$$
\mathbb{P}\left( \sup_{0 \le s \le T} |M_s| \gt \lambda \right) \le \frac{\mathbb{E}[|M_T|^p]}{\lambda^p}.
$$

In particular, for $p = 1$:

$$
\mathbb{P}\left( \sup_{s \le T} |M_s| \gt \lambda \right) \le \frac{\mathbb{E}[|M_T|]}{\lambda}.
$$

This is **Markov's inequality applied to the running maximum** — but with the surprise that the right-hand side uses only $M_T$, not $\sup_s |M_s|$. The martingale property is what lets you turn pointwise control into uniform control.

#### Doob's $L^p$ Inequality (Norm Bound)

For $p \gt 1$:

$$
\mathbb{E}\left[ \sup_{0 \le s \le T} |M_s|^p \right] \le \left( \frac{p}{p - 1} \right)^p \mathbb{E}[|M_T|^p].
$$

The most-used case is $p = 2$:

$$
\mathbb{E}\left[ \sup_{s \le T} M_s^2 \right] \le 4 \mathbb{E}[M_T^2].
$$

Equivalent statement: the $L^p$ norm of the running maximum is comparable (within a constant) to the $L^p$ norm of the terminal value. **You lose at most a factor of $4$ in $L^2$.**

#### Why It Works — One-Line Intuition

A martingale has $\mathbb{E}[M_t \mid \mathcal{F}_s] = M_s$ — no drift. The only reason $\sup |M_s|$ can be large is random excursion. Combine the optional-stopping lemma at the first crossing time of $\lambda$ (a stopping time!) with Markov:

$$
\lambda \cdot \mathbb{P}(M^\ast_T \ge \lambda) \le \mathbb{E}[M_T \cdot \mathbf{1}_{\\{M^\ast_T \ge \lambda\\}}] \le \mathbb{E}[|M_T|].
$$

Divide by $\lambda$. That is the entire one-paragraph proof of the $p = 1$ maximal inequality. The general $p$ form follows by integrating the tail bound.

#### Worked Example — Brownian Motion

Take $M_t = W_t$ with $W_0 = 0$. Since $W_t^2 - t$ is a martingale, $W_t^2$ is a non-negative submartingale. So

$$
\mathbb{P}\left( \sup_{s \le T} |W_s| \gt \lambda \right) \le \frac{\mathbb{E}[W_T^2]}{\lambda^2} = \frac{T}{\lambda^2}.
$$

For $\lambda = 3, T = 1$: the probability that BM exceeds $3$ in absolute value somewhere on $[0, 1]$ is at most $1/9 \approx 0.11$ (about 11 percent). The reflection principle gives a much sharper bound for BM specifically — but Doob is **distribution-free** and applies to any martingale.

#### Why This Matters in Practice

- **Itô-integral construction**: Doob's $L^2$ inequality shows that approximating sequences of simple-process integrals are Cauchy in $L^2$, and that the limiting Itô integral has bounded running maximum. **Without Doob, no Itô calculus.**

- **Burkholder–Davis–Gundy (BDG)**: For continuous local martingales, $\mathbb{E}[\sup_{s \le T} |M_s|^p] \asymp \mathbb{E}[\langle M \rangle_T^{p/2}]$ — running maximum is comparable to quadratic variation. The Swiss-army-knife of stochastic-analysis bounds.

- **Risk management**: Bounds on **maximum drawdown** of a delta-hedged book come from Doob applied to the discounted P&L (a martingale under $\mathbb{Q}$).

- **Numerical methods**: Strong-error estimates for Euler–Maruyama use $L^2$-Doob to control path-supremum discretisation errors.

- **Convergence theorems**: Doob's $L^1$-inequality underpins the martingale convergence theorem (used in analysing American options, optimal stopping).

#### Common Pitfalls

- **"It bounds $\mathbb{E}[\sup |M_s|]$ by $\mathbb{E}[|M_T|]$."** Not in general. The norm bound only holds for $p \gt 1$. At $p = 1$ you get a tail-probability bound, **not** a norm bound — there are martingales with $\mathbb{E}[|M_T|] \lt \infty$ but $\mathbb{E}[\sup |M_s|] = \infty$.

- **"Works for any process."** No. You need martingale (or non-negative submartingale) structure. For a general adapted process, the running max can be arbitrarily large with small terminal value.

- **"The constant $\frac{p}{p-1}$ is loose."** It is **tight**. The bound $\le 4 \mathbb{E}[M_T^2]$ for $p = 2$ is exactly $(2/(2-1))^2 = 4$, and cannot be improved.

- **"Doob bounds the variance."** It does not directly. It bounds the second moment of the running maximum by the second moment of the terminal value.

#### Memory Hook

> **Two inequalities** — the **tail** form (Markov-style, $\mathbb{P}(M^\ast \gt \lambda) \le \mathbb{E}[|M_T|^p] / \lambda^p$) and the **norm** form ($\mathbb{E}[(M^\ast)^p] \le (p/(p-1))^p \mathbb{E}[|M_T|^p]$ for $p \gt 1$).
>
> **The constant** for $p = 2$ is **$4$** — memorise. The norm form fails at $p = 1$.
>
> **Why it matters** — Doob is what lets you control the running maximum of a martingale by its terminal value. Itô's integral exists because Doob does.

---

**Board Sketch**:
```
ℙ(max M_s > λ) ≤ 𝔼[|M_T|^p] / λ^p
   s≤T

Example: Brownian motion W_t
ℙ(max W_s > 3) ≤ Var(W_T)/9 = T/9
   s≤T

Risk mgmt: Bound max drawdown of hedged portfolio
```

**Difficulty**: Senior (advanced probability, 40% of researcher interviews)

**Deep dive**: [Ch 6, §6.2: Doob's Inequalities](ch06_martingales_fair_games.md#section-6-2-properties-of-martingales)

---

### 34.9 State Itô Isometry {#interview-ito-isometry}

| Field | Value |
| --- | --- |
| Family | Senior depth |
| Phase  | P10 (Senior depth — study last) |
| Difficulty | Mid |
| Deep dive | [Ch 8, §8.3: Itô Isometry](ch08_stochastic_integration.md#section-8-3-itô-isometry-and-l²-extension-10-pages) |

#### The Core Question

Once you have defined the Itô integral $\int_0^T H_s dW_s$ for "simple" predictable processes (step functions), how do you extend the definition to arbitrary square-integrable integrands? You need an isometry — an identity that preserves an $L^2$-norm — to take limits. **Itô's isometry** is exactly that identity, and it is the engine that powers the entire $L^2$-construction of stochastic integration.

#### The Statement

For a predictable process $H_s$ satisfying $\mathbb{E}[\int_0^T H_s^2 ds] \lt \infty$:

$$
\mathbb{E}\left[ \left( \int_0^T H_s dW_s \right)^2 \right] = \mathbb{E}\left[ \int_0^T H_s^2 ds \right].
$$

In words: the **second moment of the stochastic integral** equals the **expected time-integral of the squared integrand**.

> **Slogan**: $\mathrm{Var}(\int H dW) = \mathbb{E}[\int H^2 dt]$. If you treat $\int H dW$ as a mean-zero random variable, its variance is the **integrated variance of the position**.

#### Why It's Called an Isometry

Define an inner product on integrands by $\langle H, K \rangle := \mathbb{E}[\int_0^T H_s K_s ds]$, with the corresponding norm $\\|H\\|_W := \sqrt{\mathbb{E}[\int_0^T H_s^2 ds]}$. The Itô integral, viewed as a map

$$
H \mapsto I(H) := \int_0^T H_s dW_s,
$$

sends this norm to the standard $L^2(\Omega)$ norm of the resulting random variable:

$$
\\|I(H)\\|_{L^2(\Omega)} = \\|H\\|_W.
$$

That is precisely an **isometry of $L^2$ spaces**. It is what lets you complete the integral from simple integrands to all of $L^2$.

#### Proof Sketch — Simple Processes

For a simple integrand $H$ that is constant equal to $h_i$ on each subinterval $(t_i, t_{i+1}]$ (with each $h_i$ being $\mathcal{F}_{t_i}$-measurable and bounded), the integral is

$$
I(H) = \sum_{i=0}^{n-1} h_i (W_{t_{i+1}} - W_{t_i}).
$$

Square and take expectation:

$$
\mathbb{E}[I(H)^2] = \sum_i \mathbb{E}[h_i^2 (\Delta W_i)^2] + \sum_{i \ne j} \mathbb{E}[h_i h_j (\Delta W_i)(\Delta W_j)].
$$

The cross-terms vanish: by **independent increments** of $W$ and predictability of $h_i$, $\mathbb{E}[h_i h_j (\Delta W_i)(\Delta W_j)] = 0$ for $i \ne j$ — one of the two increments is independent of everything else and has mean zero. The diagonal terms give

$$
\sum_i \mathbb{E}[h_i^2] (t_{i+1} - t_i) = \mathbb{E}\left[ \int_0^T H^2 ds \right].
$$

Done. The general $L^2$ case follows by approximation — which is what the isometry permits.

#### Connection to Quadratic Variation

The isometry is the second-moment shadow of the quadratic-variation identity. Recall $[W]_t = t$, equivalently $(dW)^2 = dt$. Then

$$
\left( \int_0^T H dW \right)^2 \approx \int_0^T H^2 (dW)^2 = \int_0^T H^2 dt,
$$

modulo cross-terms that independent-increments kill. The isometry is the rigorous version of this heuristic.

More generally, for two integrands $H, K$ (polarisation):

$$
\mathbb{E}\left[ \int_0^T H dW \cdot \int_0^T K dW \right] = \mathbb{E}\left[ \int_0^T H K ds \right].
$$

This is how you compute covariances of stochastic integrals.

#### Why This Matters in Practice

- **Defining the Itô integral**: Without the isometry you cannot extend the integral from simple to general $L^2$ predictable integrands. **Itô isometry is the construction.**

- **Variance of stochastic integrals**: Given a hedging position $H_s$ (delta-equivalent shares) on a stock with vol $\sigma_s$, the variance of cumulative P&L over $[0, T]$ is $\mathbb{E}\left[ \int_0^T H_s^2 \sigma_s^2 ds \right]$ — a direct application of the isometry.

- **Variance reduction in Monte Carlo**: Control-variate estimators built from Itô-integral martingales rely on knowing the variance, which the isometry gives.

- **Filter / Kalman theory**: The covariance recursion in continuous-time Kalman filtering is essentially the isometry applied to innovation processes.

- **PDE connections**: The isometry appears in Feynman–Kac error bounds and in finite-element analyses of Kolmogorov backward equations.

#### Common Pitfalls

- **Forgetting the expectation.** The isometry says $\mathbb{E}[(\int H dW)^2] = \mathbb{E}[\int H^2 ds]$ — both sides are expectations. The pathwise statement $(\int H dW)^2 = \int H^2 ds$ is **false**.

- **Non-predictable integrands.** The isometry needs predictability (or progressive measurability). Without it, the cross-term argument breaks and the integral itself may not be well-defined.

- **Generalising to $L^p$ for $p \ne 2$.** It does not. For other moments you need BDG-type inequalities, not Itô's isometry.

- **Confusing with quadratic variation.** $[W]_t = t$ is a *pathwise* statement; the Itô isometry is a *second-moment* statement. They are related but not identical.

#### Memory Hook

> **One identity** — $\mathbb{E}[(\int_0^T H dW)^2] = \mathbb{E}[\int_0^T H^2 ds]$.
>
> **One picture** — the Itô integral is an isometry from $L^2$-of-integrands to $L^2$-of-random-variables. That is what makes the integral well-defined for all square-integrable predictable $H$.
>
> **One use** — variance of cumulative P&L = integrated variance of position. Every textbook hedging-error bound is this identity in disguise.

---

**Board Sketch**:
```
𝔼[(∫₀ᵀ H dW)²] = 𝔼[∫₀ᵀ H² dt]
   ↑                ↑
Variance of      Integrated variance
stochastic       of integrand
integral

Proof: Expand (ΣH_i ΔW_i)², cross-terms vanish
Extensions: L² completion, martingale property
```

**Difficulty**: Mid (core identity, 65% of researcher interviews)

**Deep dive**: [Ch 8, §8.3: Itô Isometry](ch08_stochastic_integration.md#section-8-3-itô-isometry-and-l²-extension-10-pages)

---

### 34.10 Explain Stochastic Integration by Parts {#interview-integration-by-parts}

| Field | Value |
| --- | --- |
| Family | Senior depth |
| Phase  | P10 (Senior depth — study last) |
| Difficulty | Mid |
| Deep dive | [Ch 8, §8.5: Integration by Parts](ch08_stochastic_integration.md#section-85-integration-by-parts) |

#### The Core Question

Ordinary calculus has the product rule $d(xy) = x dy + y dx$. What is the analogue for two stochastic processes? It must include an "extra term" — the **quadratic covariation** $d[X, Y]_t$ — that captures the joint randomness of $X$ and $Y$. Without this term, every Black–Scholes-style derivation breaks; with it, you can manipulate stochastic-calculus expressions as fluently as ordinary ones.

#### The Statement

For two Itô processes $X_t$ and $Y_t$,

$$
d(X_t Y_t) = X_t dY_t + Y_t dX_t + dX_t dY_t.
$$

The first two terms are exactly the ordinary product rule. The new piece is

$$
dX_t dY_t = d[X, Y]_t,
$$

the differential of the **quadratic covariation** of $X$ and $Y$. In integral form,

$$
X_T Y_T = X_0 Y_0 + \int_0^T X_t dY_t + \int_0^T Y_t dX_t + [X, Y]_T.
$$

#### Computing $dX_t dY_t$ — The Itô Multiplication Table

| · | $dt$ | $dW^1_t$ | $dW^2_t$ |
| --- | --- | --- | --- |
| $dt$ | $0$ | $0$ | $0$ |
| $dW^1_t$ | $0$ | $dt$ | $\rho dt$ |
| $dW^2_t$ | $0$ | $\rho dt$ | $dt$ |

If $X$ and $Y$ are driven by Brownian motions with instantaneous correlation $\rho$,

$$
dX_t = \mu^X dt + \sigma^X dW^1_t, \quad dY_t = \mu^Y dt + \sigma^Y dW^2_t,
$$

then

$$
dX_t dY_t = \sigma^X \sigma^Y \rho dt.
$$

If $X$ and $Y$ are driven by **the same** Brownian motion ($\rho = 1$, $W^1 = W^2 = W$), then $dX dY = \sigma^X \sigma^Y dt$. If they are driven by **independent** Brownian motions ($\rho = 0$), then $dX dY = 0$, and Itô IBP collapses to the ordinary product rule.

#### Worked Example 1 — $d(W_t^2)$

Take $X_t = Y_t = W_t$. Both are driven by the same Brownian motion, so

$$
d(W_t \cdot W_t) = W_t dW_t + W_t dW_t + dW_t dW_t = 2 W_t dW_t + dt.
$$

Integrate from $0$ to $T$:

$$
W_T^2 = 2 \int_0^T W_t dW_t + T \quad \Longrightarrow \quad \int_0^T W_t dW_t = \tfrac{1}{2} W_T^2 - \tfrac{1}{2} T.
$$

The $-\tfrac{1}{2} T$ is the **signature of Itô calculus** — ordinary integration would give $\tfrac{1}{2} W^2$ alone.

#### Worked Example 2 — Discounted Stock $e^{-rt} S_t$

Take $X_t = e^{-rt}$ (deterministic, so $dX_t = -r e^{-rt} dt$) and $Y_t = S_t$ with $dS_t = \mu S_t dt + \sigma S_t dW_t$. Then $dX_t dY_t = 0$ (one factor is deterministic, no quadratic covariation), and IBP simplifies:

$$
d(e^{-rt} S_t) = e^{-rt} dS_t - r e^{-rt} S_t dt = e^{-rt} S_t \left[ (\mu - r) dt + \sigma dW_t \right].
$$

Under the risk-neutral measure $\mathbb{Q}$ (where $\mu = r$), the drift vanishes and $e^{-rt} S_t$ is a martingale. **This is the IBP argument behind risk-neutral pricing.**

#### When is the Cross-Term Zero?

$dX_t dY_t = 0$ exactly when $X$ and $Y$ have **zero quadratic covariation**:

- One of $X$ or $Y$ is of finite variation (e.g., deterministic). Drifts kill cross-terms.

- $X$ and $Y$ are driven by orthogonal (independent) Brownian motions: $dW^1 dW^2 = 0$.

In all other cases, the cross-term contributes and **must not be forgotten**.

#### Connection to the General Itô Lemma

Itô IBP is just the multi-dimensional Itô lemma applied to $f(x, y) = xy$:

$$
d(XY) = f_x dX + f_y dY + \tfrac{1}{2} f_{xx} d[X] + \tfrac{1}{2} f_{yy} d[Y] + f_{xy} d[X, Y].
$$

For $f(x, y) = xy$, the pure-$x$ and pure-$y$ second derivatives vanish, the cross-derivative is $1$, and you recover IBP. Memorising IBP gives you a fast shortcut for any product without re-running Itô from scratch.

#### Why This Matters in Practice

- **Zero-coupon bond pricing**: $d(e^{-rt} P_t) = e^{-rt} dP_t - r e^{-rt} P_t dt$. The IBP version of risk-neutral pricing.

- **Stochastic discounting / numéraire change**: differentiating a product of a discount factor and a numéraire uses IBP, often producing neat product expressions for forward prices.

- **Change of measure (Girsanov)**: differentiating the Radon–Nikodym density times a $\mathbb{P}$-martingale uses IBP, which is what shows the product is a $\mathbb{Q}$-martingale.

- **Affine model derivations**: computing the differential of an exponential-affine bond-price ansatz in the Riccati ODE derivation uses IBP plus Itô.

#### Common Pitfalls

- **Forgetting the cross-term.** $d(XY) = X dY + Y dX$ alone is **wrong** in stochastic calculus. The term $dX dY$ is the difference between Itô and Riemann integration.

- **Using the wrong correlation.** $dX dY = \sigma^X \sigma^Y \rho dt$ — $\rho$ here is the *instantaneous* correlation of the *driving Brownian motions*, not the historical correlation of $X$ and $Y$.

- **Treating constant drift as adding to the cross-term.** Constant or deterministic drift gives **zero** quadratic covariation. Only the Brownian / diffusion components matter.

- **Confusing $dX \cdot dY$ with $dX dY$ from differential algebra.** Same notation. The answer is always one of $0$, $dt$, or $\rho dt$.

#### Memory Hook

> **The rule** — $d(XY) = X dY + Y dX + dX dY$. The third term is the new ingredient.
>
> **The table** — $(dt)^2 = 0$, $dt \cdot dW = 0$, $(dW)^2 = dt$, $dW^1 dW^2 = \rho dt$. Memorise.
>
> **The fingerprint** — $\int_0^T W dW = \tfrac{1}{2} W_T^2 - \tfrac{1}{2} T$. The $-\tfrac{1}{2} T$ is what tells you you are in Itô-land, not Riemann-land.

---

**Board Sketch**:
```
Ordinary: d(xy) = x dy + y dx
Itô: d(XY) = X dY + Y dX + dX dY

Multiplication table:
  dt   dW
dt  0    0
dW  0   dt

Example: d(W²) = 2W dW + dW·dW = 2W dW + dt
```

**Difficulty**: Mid (fundamental tool, 70% of interviews)

**Deep dive**: [Ch 8, §8.5: Integration by Parts](ch08_stochastic_integration.md#section-85-integration-by-parts)

---

### 34.11 Multi-Dimensional Itô's Lemma {#interview-multi-ito}

| Field | Value |
| --- | --- |
| Family | Senior depth |
| Phase  | P10 (Senior depth — study last) |
| Difficulty | Mid |
| Deep dive | [Ch 9, §9.3: Multi-Dimensional Itô](ch09_ito_lemma_applications.md#section-93-multidimensional-itos-lemma) |

#### The Core Question

The 1D Itô lemma has an "extra" second-derivative term coming from $(dW)^2 = dt$. What does this look like when $f$ depends on multiple correlated processes — say a basket of stocks, or a stock and its stochastic volatility? The cross-derivative $\partial_{xy} f$ now matters, weighted by the **instantaneous correlation** between drivers. This single piece of structure powers basket pricing, stochastic-vol skew, multi-curve rates models, and quanto adjustments.

#### The Statement (General $n$-Dimensional)

Let $X_t = (X^1_t, \dots, X^n_t)$ be a vector of Itô processes,

$$
dX^i_t = \mu^i_t dt + \sum_k \sigma^{ik}_t dW^k_t,
$$

where $W = (W^1, \dots, W^d)$ is a $d$-dimensional Brownian motion. Let $f : \mathbb{R}^n \times [0, T] \to \mathbb{R}$ be $C^{2,1}$. Then

$$
df = \partial_t f \cdot dt + \sum_i \partial_i f \cdot dX^i + \tfrac{1}{2} \sum_{i, j} \partial_{ij} f \cdot d[X^i, X^j].
$$

The covariation differential is

$$
d[X^i, X^j] = \sum_k \sigma^{ik} \sigma^{jk} dt =: \Sigma^{ij} dt,
$$

where $\Sigma$ is the **instantaneous covariance matrix** of the diffusion. Plug back in:

$$
df = \left[ \partial_t f + \sum_i \mu^i \partial_i f + \tfrac{1}{2} \sum_{i, j} \Sigma^{ij} \partial_{ij} f \right] dt + \sum_{i, k} \sigma^{ik} \partial_i f \cdot dW^k.
$$

#### The 2D Case (the One You'll Actually Use)

Two processes,

$$
dX = \mu_X dt + \sigma_X dW^X, \quad dY = \mu_Y dt + \sigma_Y dW^Y, \quad d[W^X, W^Y] = \rho dt.
$$

For $f(X_t, Y_t, t)$,

$$
df = f_t dt + f_X dX + f_Y dY + \tfrac{1}{2} f_{XX} (dX)^2 + \tfrac{1}{2} f_{YY} (dY)^2 + f_{XY} dX dY,
$$

where, by the multiplication table,

$$
(dX)^2 = \sigma_X^2 dt, \quad (dY)^2 = \sigma_Y^2 dt, \quad dX dY = \rho \sigma_X \sigma_Y dt.
$$

#### The Cross-Term — Where Correlation Lives

The new ingredient compared with 1D Itô is the **mixed second-derivative term**

$$
f_{XY} \cdot \rho \sigma_X \sigma_Y dt.
$$

Three readings:

- $\rho = 0$: cross-term vanishes; the equation reduces to two independent 1D Itô formulas.

- $\rho \ne 0$: the cross-term contributes proportional to $f_{XY}$. If $f$ is convex in the joint variable — for instance the basket-call payoff $\max(X + Y - K, 0)$ — the cross-term **raises the drift** and hence the option price.

- $|\rho| = 1$: $X$ and $Y$ are perfectly co-moving; the cross-term is at maximum magnitude.

#### Worked Example 1 — Heston Stochastic Volatility

In Heston, the stock $S_t$ and the variance $V_t$ satisfy

$$
dS_t = \mu S_t dt + \sqrt{V_t} S_t dW^S_t, \quad dV_t = \kappa(\theta - V_t) dt + \xi \sqrt{V_t} dW^V_t,
$$

with $d[W^S, W^V] = \rho dt$ (typically $\rho \lt 0$ — the **leverage effect**).

For an option $C(S, V, t)$, multi-dim Itô gives

$$
dC = \left[ C_t + \mu S C_S + \kappa(\theta - V) C_V + \tfrac{1}{2} V S^2 C_{SS} + \tfrac{1}{2} \xi^2 V C_{VV} + \rho \xi V S C_{SV} \right] dt + (\dots) dW^S + (\dots) dW^V.
$$

The $\rho \xi V S C_{SV}$ term is the source of **Heston skew**. With $\rho \lt 0$, declining stock prices coincide with rising variance — exactly the empirical equity-index pattern, and exactly the structure that creates a downward-sloping implied-vol smile.

#### Worked Example 2 — Quanto / Cross-Currency Drift Adjustment

Consider a foreign stock $S^f$ and an exchange rate $X$ (domestic units per foreign). The domestic-currency value of the foreign stock is $S^d_t = X_t S^f_t$. With

$$
dX = \mu_X X dt + \sigma_X X dW^X, \quad dS^f = \mu_S S^f dt + \sigma_S S^f dW^S, \quad d[W^X, W^S] = \rho dt,
$$

multi-dim Itô (or directly IBP) gives

$$
dS^d_t = S^d_t \left[ (\mu_X + \mu_S + \rho \sigma_X \sigma_S) dt + \sigma_X dW^X + \sigma_S dW^S \right].
$$

The $\rho \sigma_X \sigma_S$ correction is the **quanto drift adjustment** — a pure multi-dim Itô artefact. Without it, the discounted domestic-currency price of a foreign asset would not be a martingale under the domestic risk-neutral measure.

#### Why This Matters in Practice

- **Basket options**: Pricing payoffs on a weighted sum of stocks requires the joint dynamics of all of them — multi-dim Itô gives the joint diffusion of the basket and its variance.

- **Stochastic-vol skew**: As above, the cross-term is the carrier of skew in Heston, SABR, and friends.

- **Multi-curve interest-rate models**: HJM dynamics for a forward-rate curve involve cross-correlations across maturities; multi-dim Itô is the calculus.

- **Cross-currency / quanto products**: Drift adjustments under measure changes between domestic and foreign use multi-dim Itô.

- **Risk decomposition**: The instantaneous variance of a portfolio is the covariance-weighted Hessian — multi-dim-Itô bookkeeping that appears in every VaR / risk-attribution calculation.

#### Common Pitfalls

- **Forgetting the cross-term.** $f_{XY}$ contributions are easy to drop and almost always wrong to drop. If $\rho \ne 0$, you must include them.

- **Confusing correlation of $X, Y$ with correlation of drivers $W^X, W^Y$.** The Itô cross-term uses $d[W^X, W^Y]$, not $\mathrm{Corr}(X_t, Y_t)$. The two are usually close but not identical (especially when drifts differ).

- **Non-PSD covariance matrix.** $\Sigma^{ij}$ must be positive semi-definite — otherwise the SDE is ill-defined. Always Cholesky-factor before simulating.

- **Wrong dimensionality of $\sigma^{ik}$.** If you have $n$ processes and $d$ Brownian drivers, $\sigma$ is $n \times d$, and $\Sigma = \sigma \sigma^\top$ is $n \times n$. Mixing these up is a frequent simulation bug.

#### Memory Hook

> **The formula** — drift gets $\sum_i \mu^i f_i$ plus a covariance-weighted Hessian $\tfrac{1}{2} \sum_{i, j} \Sigma^{ij} f_{ij}$; diffusion is $\sum_{i, k} \sigma^{ik} f_i dW^k$.
>
> **The picture** — 1D Itô is a special case with one driver. Each extra correlated driver adds a cross-term $\rho \sigma_i \sigma_j f_{ij} dt$.
>
> **One use** — Heston's $\rho \xi V S C_{SV}$ skew and the quanto adjustment $\rho \sigma_X \sigma_S$ are both pure multi-dim Itô consequences. Memorise either and you have memorised the lemma.

---

**Board Sketch**:
```
2D multiplication:
  dX = μ_X dt + σ_X dW^X
  dY = μ_Y dt + σ_Y dW^Y
  
Cross: dW^X · dW^Y = ρ dt

Result: df = [...] + ½f_XX σ_X² dt + ½f_YY σ_Y² dt 
                   + f_XY ρσ_Xσ_Y dt
```

**Difficulty**: Mid (multi-asset models, 60% of interviews)

**Deep dive**: [Ch 9, §9.3: Multi-Dimensional Itô](ch09_ito_lemma_applications.md#section-93-multidimensional-itos-lemma)

---

### 34.12 Explain Stochastic Exponential {#interview-stochastic-exponential}

| Field | Value |
| --- | --- |
| Family | Senior depth |
| Phase  | P10 (Senior depth — study last) |
| Difficulty | Mid |
| Deep dive | [Ch 10, §10.1: SDE Definition and Existence](ch10_stochastic_differential_equations.md#section-10-1-sde-definition-and-existence-8-pages) |

#### The Core Question

In ordinary calculus, $e^x$ is special because it satisfies the simplest possible ODE $\frac{dy}{dx} = y$. What is the stochastic analogue — a process $\mathcal{E}_t$ satisfying $d\mathcal{E}_t = \mathcal{E}_t dX_t$ for a given Itô process $X_t$? The answer is the **Doléans-Dade exponential** (or *stochastic exponential*), and it is the right object whenever you need a multiplicative form, a Radon–Nikodym density, or a martingale built from a stochastic integral.

#### Definition

For an Itô process $X_t$ with $X_0 = 0$ and quadratic variation $[X]_t$, the **stochastic exponential** is

$$
\mathcal{E}(X)_t := \exp\left( X_t - \tfrac{1}{2} [X]_t \right).
$$

The defining property is that it solves the linear SDE

$$
d\mathcal{E}(X)_t = \mathcal{E}(X)_t dX_t, \quad \mathcal{E}(X)_0 = 1.
$$

That is the entire raison d'être: $\mathcal{E}(X)$ is to $X$ as the ordinary exponential is to a deterministic integrator.

#### Why the $-\tfrac{1}{2} [X]_t$ Correction?

If we naïvely wrote $Y_t = e^{X_t}$ and applied Itô's lemma, we would get

$$
dY_t = e^{X_t} dX_t + \tfrac{1}{2} e^{X_t} d[X]_t = Y_t dX_t + \tfrac{1}{2} Y_t d[X]_t.
$$

There is an unwanted drift term $\tfrac{1}{2} Y d[X]$. **Subtracting $\tfrac{1}{2} [X]_t$ inside the exponential exactly cancels it.** Setting $\mathcal{E}_t = \exp(X_t - \tfrac{1}{2} [X]_t)$ and applying Itô gives

$$
d\mathcal{E}_t = \mathcal{E}_t (dX_t - \tfrac{1}{2} d[X]_t) + \tfrac{1}{2} \mathcal{E}_t d[X]_t = \mathcal{E}_t dX_t.
$$

Clean — exactly the SDE we wanted. The $-\tfrac{1}{2} [X]_t$ is the **Itô correction** in disguise: the same one that gives the $-\tfrac{1}{2}\sigma^2$ in the log-drift of GBM.

#### Special Case 1 — Pure Brownian Drift

Take $X_t = \sigma W_t$, so $[X]_t = \sigma^2 t$. Then

$$
\mathcal{E}(\sigma W)_t = \exp\left( \sigma W_t - \tfrac{1}{2} \sigma^2 t \right).
$$

This is the **canonical example** — and a martingale (verified momentarily).

#### Special Case 2 — Geometric Brownian Motion

Take $X_t = \mu t + \sigma W_t$ (drift plus diffusion). The quadratic variation is still $[X]_t = \sigma^2 t$ (drift is of finite variation, contributes nothing). So

$$
\mathcal{E}(X)_t = \exp\big( (\mu - \tfrac{1}{2}\sigma^2) t + \sigma W_t \big).
$$

This is **geometric Brownian motion**: the unique solution of $dS_t = \mu S_t dt + \sigma S_t dW_t$ with $S_0 = 1$. The $-\tfrac{1}{2}\sigma^2$ in the log-drift is *the* Itô correction in finance, the source of "volatility drag", and the difference between expected return and log return.

#### When is $\mathcal{E}(X)_t$ a True Martingale?

$\mathcal{E}(X)_t$ is **always** a non-negative local martingale (assuming $X$ is a continuous local martingale starting at zero). But it is **not always** a true martingale. The standard sufficient condition:

##### Novikov's Condition

If

$$
\mathbb{E}\left[ \exp\left( \tfrac{1}{2} [X]_T \right) \right] \lt \infty,
$$

then $\mathcal{E}(X)_t$ is a true martingale on $[0, T]$. For $X_t = \int_0^t \theta_s dW_s$, this reads $\mathbb{E}[\exp(\tfrac{1}{2} \int_0^T \theta_s^2 ds)] \lt \infty$, which holds whenever $\theta$ is bounded.

When Novikov fails, $\mathcal{E}(X)$ is a **strict local martingale**: $\mathbb{E}[\mathcal{E}(X)_t] \lt 1$ for some $t$, even though $\mathcal{E}(X)_0 = 1$. Pricing arguments built on $\mathcal{E}$ being a true martingale break under such conditions.

#### Role in Girsanov's Theorem

The stochastic exponential is the **Radon–Nikodym density** for measure changes. If $\theta_t$ is a predictable process with $\mathbb{E}[\mathcal{E}(\theta \cdot W)_T] = 1$, then

$$
\left. \frac{d\mathbb{Q}}{d\mathbb{P}} \right|_{\mathcal{F}_T} = \mathcal{E}(\theta \cdot W)_T = \exp\bigg( \int_0^T \theta_s dW_s - \tfrac{1}{2} \int_0^T \theta_s^2 ds \bigg)
$$

defines an equivalent measure $\mathbb{Q}$ under which

$$
\widetilde W_t := W_t - \int_0^t \theta_s ds
$$

is a $\mathbb{Q}$-Brownian motion. This is **Girsanov's theorem**, and the entire risk-neutral-pricing framework rests on it.

The catch: every Girsanov argument needs $\mathcal{E}(\theta \cdot W)$ to be a true martingale — hence Novikov, Kazamaki, or similar conditions.

#### Why This Matters in Practice

- **GBM and Black–Scholes**: under $\mathbb{Q}$ the stock is $S_t = S_0 \mathcal{E}(rt + \sigma W)_t$, and the *discounted* stock $e^{-rt} S_t = S_0 \mathcal{E}(\sigma W)_t$ is the canonical martingale — the Itô correction is built into both.

- **Girsanov / risk-neutral pricing**: The Radon–Nikodym density $d\mathbb{Q}/d\mathbb{P}$ is a stochastic exponential. Every measure change in finance uses this construction.

- **Affine and exponential models**: Bond prices and options under affine dynamics are stochastic exponentials of solutions to Riccati ODEs — pure stochastic-exponential machinery.

- **Doob–Meyer / supermartingale identification**: Many positive supermartingales decompose as a stochastic exponential of a local martingale times a decreasing finite-variation factor. Used in optimal-stopping theory and credit modelling.

#### Common Pitfalls

- **Forgetting the $-\tfrac{1}{2}[X]_t$ correction.** Writing plain $\exp(X_t)$ instead of $\exp(X_t - \tfrac{1}{2}[X]_t)$ introduces an extra drift. Most off-by-Itô-correction errors in derivations come from this.

- **Confusing local and true martingale.** The stochastic exponential is always a local martingale; it is a true martingale only under Novikov / Kazamaki. Skipping this distinction breaks Girsanov.

- **Applying outside the continuous case.** For jump processes, the Doléans-Dade exponential has a different form involving a product over jumps. The continuous formula is not enough.

- **Wrong factor in the correction.** The factor of $\tfrac{1}{2}$ in $-\tfrac{1}{2}[X]_t$ comes from the second-order Taylor term — getting it wrong is a classic interview red flag.

#### Memory Hook

> **Definition** — $\mathcal{E}(X)_t = \exp\left( X_t - \tfrac{1}{2}[X]_t \right)$.
>
> **Defining SDE** — $d\mathcal{E}(X) = \mathcal{E}(X) dX$, $\mathcal{E}(X)_0 = 1$.
>
> **Why the $-\tfrac{1}{2}[X]_t$** — to cancel the Itô-correction drift you would otherwise pick up in $\exp(X_t)$. Same correction that gives the $-\tfrac{1}{2}\sigma^2$ in GBM's log-drift.
>
> **Where it lives** — Radon–Nikodym density in Girsanov, GBM solution, every multiplicative SDE in finance.

---

**Board Sketch**:
```
Stochastic exp: ℰ(X)_t = exp(X_t - ½[X]_t)

For dX = σdW:
ℰ(X)_t = exp(σW_t - ½σ²t)

GBM: S_t = S₀ exp((r-½σ²)t + σW_t)
           = S₀ ℰ(∫(r dt + σ dW))

Why -½σ²? Makes 𝔼[S_t]=S₀e^(rt) (martingale under ℚ)
```

**Difficulty**: Mid (geometric processes, 55% of interviews)

**Deep dive**: [Ch 10, §10.1: SDE Definition and Existence](ch10_stochastic_differential_equations.md#section-10-1-sde-definition-and-existence-8-pages)

---

### 34.13 Stratonovich vs Itô Integral {#interview-stratonovich}

| Field | Value |
| --- | --- |
| Family | Senior depth |
| Phase  | P10 (Senior depth — study last) |
| Difficulty | Senior |
| Deep dive | [Ch 10: Itô vs Stratonovich](ch10_stochastic_differential_equations.md#ito-vs-stratonovich-interlude), [Ch 9: Itô vs Stratonovich pitfalls](ch09_ito_lemma_applications.md#section-95-ito-vs-stratonovich) |

#### The Core Question

Brownian paths are nowhere differentiable, so the "natural" integral $\int H_t dW_t$ depends on **which Riemann sum** you take. Different choices of evaluation point — **left endpoint** versus **midpoint** — give different limits, and these limits behave differently under the chain rule. The two canonical choices are the **Itô integral** (left endpoint) and the **Stratonovich integral** (midpoint). Both are mathematically valid; they answer different modelling questions.

#### The Two Definitions

For a partition $\\{t_i\\}$ of $[0, T]$ and a smooth-enough integrand $H$:

- **Itô integral** (left endpoint):

$$
\int_0^T H_t dW_t := \lim \sum_i H_{t_i} (W_{t_{i+1}} - W_{t_i}).
$$

- **Stratonovich integral** (midpoint):

$$
\int_0^T H_t \circ dW_t := \lim \sum_i \frac{H_{t_i} + H_{t_{i+1}}}{2} (W_{t_{i+1}} - W_{t_i}).
$$

Both limits exist (for sufficiently regular $H$), and they differ — the cross-term between $H$ and $W$ inside each subinterval lands differently.

#### The Key Difference — Chain Rule

This is the reason both integrals are even worth defining:

- **Itô's chain rule** (Itô's lemma) has the second-derivative correction:

$$
df(X_t) = f'(X_t) dX_t + \tfrac{1}{2} f''(X_t) d[X]_t.
$$

- **Stratonovich's chain rule** is just the ordinary chain rule:

$$
df(X_t) = f'(X_t) \circ dX_t.
$$

No correction term. Stratonovich was **designed** to behave like ordinary calculus.

The price: Stratonovich integrands must be evaluated at midpoints, which are **not adapted** — they involve information slightly beyond $t_i$. Itô integrands are adapted (predictable); Stratonovich integrands are not.

#### Conversion Formula

For two Itô processes $H$ and $X$:

$$
\int_0^T H \circ dX = \int_0^T H dX + \tfrac{1}{2} [H, X]_T.
$$

The Stratonovich integral equals the Itô integral plus half the quadratic covariation between integrand and integrator. That covariation term is the entire difference between the two formalisms.

For $X = W$ and $H_t = h(W_t)$ smooth: $[h(W), W]_T = \int_0^T h'(W_t) dt$, so

$$
\int_0^T h(W_t) \circ dW_t = \int_0^T h(W_t) dW_t + \tfrac{1}{2} \int_0^T h'(W_t) dt.
$$

#### Side-by-Side Comparison

| Aspect | Itô | Stratonovich |
| --- | --- | --- |
| Evaluation point | Left endpoint | Midpoint |
| Adapted integrand? | Yes | No (uses near-future) |
| Chain rule | Itô's lemma (with $\tfrac{1}{2} \sigma^2 f''$ correction) | Ordinary chain rule |
| Martingale property | Itô integral is a (local) martingale | Not generally |
| Convergence of smooth approximations | Limit of left-endpoint sums | Limit of midpoint sums (Wong–Zakai) |
| Geometric / coordinate change | Awkward | Natural |
| Used in | Finance, probability | Physics, control, geometry on manifolds |

#### Why Finance Uses Itô

Three reasons it is the only sensible choice in finance:

- **Adaptedness = causality.** A trading strategy $\theta_t$ can use only past prices. Itô integrals enforce this; Stratonovich integrals do not.

- **Martingale property.** An Itô integral $\int H dW$ is a local martingale. Stratonovich integrals are not. Risk-neutral pricing rests on the martingale property of discounted price processes.

- **No-arbitrage and self-financing.** The self-financing condition $dV = \theta dS$ (with $\theta$ predictable) requires the Itô interpretation. Using Stratonovich changes the meaning of $\theta$ and breaks the FTAP.

#### Why Physics Uses Stratonovich

A physical SDE often arises as a smooth-noise approximation,

$$
dX^\epsilon_t = \mu(X^\epsilon_t) dt + \sigma(X^\epsilon_t) \xi^\epsilon_t dt,
$$

with $\xi^\epsilon$ a smooth approximation to white noise (mollification of $dW/dt$). The limiting SDE as $\epsilon \to 0$ is in **Stratonovich** form, not Itô form:

$$
dX_t = \mu(X_t) dt + \sigma(X_t) \circ dW_t.
$$

This is the **Wong–Zakai theorem**. The reason: the smooth-noise approximation evaluates $\sigma(X_s)$ on average between time-steps — exactly the midpoint rule. Stratonovich is the natural "physical" limit.

Stratonovich also respects coordinate changes on manifolds, making it the right calculus for SDEs on Lie groups, geometric Brownian motion on spheres, and similar geometric settings.

#### Worked Example — $\int_0^T W \circ dW$ vs $\int_0^T W dW$

For $h(w) = w$, the conversion formula gives

$$
\int_0^T W_t \circ dW_t = \int_0^T W_t dW_t + \tfrac{1}{2} T = \left( \tfrac{1}{2} W_T^2 - \tfrac{1}{2} T \right) + \tfrac{1}{2} T = \tfrac{1}{2} W_T^2.
$$

Stratonovich gives the answer expected from ordinary calculus: $\int W \circ dW = \tfrac{1}{2} W^2$. Itô's $-\tfrac{1}{2} T$ is what makes the integral a martingale. Both are correct — they answer different questions.

#### Common Pitfalls

- **"Stratonovich is just Itô with extra spaces."** No. The integrals differ by half the quadratic covariation $[H, X]$. For non-trivial integrands the difference is real and dynamically meaningful.

- **"Stratonovich integrals are martingales."** They are **not**. The midpoint evaluation breaks the martingale property. If you need a martingale, you need Itô.

- **"Either is fine for finance."** Not so. Self-financing trading strategies and the martingale property of discounted prices both require Itô. Stratonovich would change every Black–Scholes hedge.

- **Confusing the symbol.** $\int H \circ dW$ (Stratonovich) vs $\int H dW$ (Itô). The little circle is the only thing distinguishing them in print, and it matters.

#### Memory Hook

> **Two integrals** — Itô (left endpoint, adapted) and Stratonovich (midpoint, non-adapted).
>
> **Chain rule** — Itô has the $\tfrac{1}{2} \sigma^2 f''$ correction; Stratonovich has the ordinary chain rule (clean!).
>
> **Conversion** — $\int H \circ dX = \int H dX + \tfrac{1}{2}[H, X]$.
>
> **Finance picks Itô** for causality, martingale property, no-arbitrage. **Physics picks Stratonovich** for smooth-noise limits (Wong–Zakai) and coordinate-change naturalness.

---

**Board Sketch**:
```
Itô: ∫H dW (left endpoint, adapted)
Stratonovich: ∫H∘dW (midpoint, non-adapted)

Chain rule:
Itô: df = f_t + μf_x + ½σ²f_xx dt + σf_x dW
Stratonovich: df = f_t + μf_x dt + σf_x ∘dW (clean!)

Finance → Itô (causality)
Physics → Stratonovich (symmetry)
```

**Difficulty**: Senior (theoretical subtlety, 30% of researcher interviews)

**Deep dive**: [Ch 10: Itô vs Stratonovich](ch10_stochastic_differential_equations.md#ito-vs-stratonovich-interlude), [Ch 9: Itô vs Stratonovich pitfalls](ch09_ito_lemma_applications.md#section-95-ito-vs-stratonovich)

---

> **Note (bonus, unnumbered but high-frequency)**: The next four items are "must know" probability identities. They are not part of the main topic numbering, but they show up constantly in interviews.

---

### 34.14 Tower Property of Conditional Expectation {#interview-tower-property}

| Field | Value |
| --- | --- |
| Family | Senior depth (bonus identity) |
| Phase  | — (bonus, not in CSV) |
| Difficulty | Junior |
| Deep dive | [Ch 4, §4.3: Conditional Expectation (Definition)](ch04_random_variables_conditional_expectation.md#section-4-3-conditional-expectation---definition-10-pages) |

#### The Core Question

If $\mathcal{F}_s \subseteq \mathcal{F}_t$ ("less information at $s$ than at $t$"), what is the relationship between $\mathbb{E}[X \mid \mathcal{F}_s]$ and $\mathbb{E}[X \mid \mathcal{F}_t]$? The **tower property** says: averaging in two stages — first over the $\mathcal{F}_t$-uncertainty, then over the $\mathcal{F}_s$-uncertainty — gives the same answer as averaging once over all the $\mathcal{F}_s$-uncertainty. This is the **Law of Iterated Expectations**, and it underpins every multi-period pricing formula, every dynamic-programming recursion, and the very definition of a martingale.

#### The Statement

For $s \le t$ and integrable $X$:

$$
\mathbb{E}\left[ \mathbb{E}[X \mid \mathcal{F}_t] \mid \mathcal{F}_s \right] = \mathbb{E}[X \mid \mathcal{F}_s].
$$

In words: **the conditional expectation of a conditional expectation, with the smaller σ-algebra outermost, is the conditional expectation with the smaller σ-algebra alone.**

The other direction also holds:

$$
\mathbb{E}\left[ \mathbb{E}[X \mid \mathcal{F}_s] \mid \mathcal{F}_t \right] = \mathbb{E}[X \mid \mathcal{F}_s] \quad (s \le t),
$$

trivially because $\mathbb{E}[X \mid \mathcal{F}_s]$ is already $\mathcal{F}_s$-measurable, hence $\mathcal{F}_t$-measurable, so conditioning it on $\mathcal{F}_t$ leaves it unchanged. **Smaller σ-algebra wins** in either order.

#### Intuition — "Best Forecast of Forecast = Best Forecast"

Read $\mathbb{E}[X \mid \mathcal{F}_t]$ as "the best estimate of $X$ using all information up to $t$". The tower property says:

> If today (at $s$) you forecast what your forecast will be tomorrow (at $t$), you get back today's forecast. There is no information you can extract from "your future forecast" beyond what you already know now.

Equivalently: information **refines** over time ($\mathcal{F}_s \subseteq \mathcal{F}_t$), so conditioning on $\mathcal{F}_s$ "undoes" the finer $\mathcal{F}_t$-conditioning.

#### Plain-Language Decomposition

If you want $\mathbb{E}[X \mid \mathcal{F}_s]$, you can compute it in two stages:

1. **Inner expectation**: Compute $Y_t := \mathbb{E}[X \mid \mathcal{F}_t]$ — the best forecast using the finer information available at $t$.

2. **Outer expectation**: Take $\mathbb{E}[Y_t \mid \mathcal{F}_s]$ — average over the finer-stage uncertainty using only what you knew at $s$.

The result is the same as a one-shot $\mathbb{E}[X \mid \mathcal{F}_s]$. This is the **two-stage / nested Monte-Carlo** structure that underlies everything from American-option pricing to optimal control.

#### Worked Example — Multi-Period Option Pricing

Under the risk-neutral measure $\mathbb{Q}$, the discounted option price is

$$
\widetilde V_t := e^{-rt} V_t = \mathbb{E}^{\mathbb{Q}}[e^{-rT} \Phi(S_T) \mid \mathcal{F}_t].
$$

For $s \le t$, the tower property gives

$$
\widetilde V_s = \mathbb{E}^{\mathbb{Q}}\left[ \widetilde V_t \mid \mathcal{F}_s \right].
$$

So $\widetilde V_t$ is a $\mathbb{Q}$-martingale. **The martingale property of the discounted price is the tower property in disguise.** It is also why backward induction in tree pricing works: you can compute $V_t$ from $V_T$ in stages, period by period, without losing information.

#### Why This Matters in Practice

- **Martingale definition**: A process $M_t$ with $M_t = \mathbb{E}[X \mid \mathcal{F}_t]$ for some integrable $X$ is automatically a martingale (the **Doob martingale**) — by tower.

- **Risk-neutral pricing across times**: the option price is a conditional $\mathbb{Q}$-expectation of the discounted payoff, and the price-update rule across times is exactly tower.

- **Dynamic programming (Bellman equations)**: the value-function recursion "today's value = max over actions of expected reward plus tomorrow's value, conditional on today" is tower in disguise. Used in American options, optimal stopping, optimal control.

- **Variance reduction**: the law of total variance, $\mathrm{Var}(X) = \mathrm{Var}(\mathbb{E}[X \mid \mathcal{F}]) + \mathbb{E}[\mathrm{Var}(X \mid \mathcal{F})]$, is a tower-property identity. Used in conditional Monte-Carlo and control variates.

- **Bayesian updating**: Iterated posteriors are tower-property statements about successive sub-σ-algebras.

#### Common Pitfalls

- **Outer always wins.** Whether the outer σ-algebra is the smaller or the larger one, the answer collapses to the conditional expectation with the **smaller** σ-algebra. Memorise the rule, not a particular order.

- **Confusing with independence.** Tower does **not** require $X$ to be independent of any σ-algebra. It works for any integrable $X$.

- **Forgetting integrability.** Conditional expectations need $\mathbb{E}[|X|] \lt \infty$ to be well-defined.

- **Mixing measures.** Tower respects the chosen probability measure. Switching measure midway is a Girsanov calculation, not a tower-property move.

#### Memory Hook

> **The identity** — $\mathbb{E}[\mathbb{E}[X \mid \mathcal{F}_t] \mid \mathcal{F}_s] = \mathbb{E}[X \mid \mathcal{F}_s]$ for $s \le t$.
>
> **The picture** — smaller σ-algebra wins. Whichever order you nest the conditional expectations, the outer (smaller) σ-algebra collapses the inner one.
>
> **Why it matters** — Doob martingales, multi-period pricing, dynamic programming, law of total variance — all are tower-property bookkeeping.

---

**Board Sketch**:
```
𝔼[𝔼[X|ℱ_t]|ℱ_s] = 𝔼[X|ℱ_s]  for s<t
   ↑        ↑
Tomorrow  Today

Example: Option pricing
V_t = 𝔼^ℚ[e^(-r(T-t))Φ(S_T)|ℱ_t]
V_s = 𝔼^ℚ[V_t|ℱ_s] (tower!)
```

**Difficulty**: Junior (fundamental, 75% of interviews)

**Deep dive**: [Ch 4, §4.3: Conditional Expectation (Definition)](ch04_random_variables_conditional_expectation.md#section-4-3-conditional-expectation---definition-10-pages)

---

### 34.15 Jensen's Inequality for Conditional Expectations {#interview-jensen}

| Field | Value |
| --- | --- |
| Family | Senior depth (bonus identity) |
| Phase  | — (bonus, not in CSV) |
| Difficulty | Mid |
| Deep dive | [Ch 4, §4.4: Properties of Conditional Expectation](ch04_random_variables_conditional_expectation.md#section-4-4-properties-of-conditional-expectation-10-pages) |

#### The Core Question

If $\phi$ is a convex function and $X$ is a random variable, how does $\phi(\mathbb{E}[X])$ compare with $\mathbb{E}[\phi(X)]$? Are they equal? Is one always larger? Jensen's inequality answers definitively: **the function-of-average is bounded by the average-of-function**, in a direction determined by curvature. This is the structural reason for the volatility smile, convexity adjustments in rates, and the cost of hedging gamma.

#### The Statement

**Unconditional Jensen.** If $\phi : \mathbb{R} \to \mathbb{R}$ is convex and $X$ is integrable with $\mathbb{E}[\phi(X)]$ defined, then

$$
\phi(\mathbb{E}[X]) \le \mathbb{E}[\phi(X)].
$$

**Conditional Jensen.** For a sub-σ-algebra $\mathcal{G}$,

$$
\phi(\mathbb{E}[X \mid \mathcal{G}]) \le \mathbb{E}[\phi(X) \mid \mathcal{G}].
$$

For a **strictly** convex $\phi$, equality holds iff $X$ is $\mathcal{G}$-measurable (or, unconditionally, iff $X$ is constant a.s.).

For **concave** $\phi$ (e.g., $\log$, $\sqrt{\cdot}$), the inequality flips:

$$
\mathbb{E}[\phi(X) \mid \mathcal{G}] \le \phi(\mathbb{E}[X \mid \mathcal{G}]).
$$

#### Geometric Intuition — Chord Above Curve

A function $\phi$ is convex iff for every $x_1, x_2$ and $\lambda \in [0, 1]$,

$$
\phi\big(\lambda x_1 + (1 - \lambda) x_2\big) \le \lambda \phi(x_1) + (1 - \lambda) \phi(x_2).
$$

The right-hand side is the chord between $(x_1, \phi(x_1))$ and $(x_2, \phi(x_2))$ — Jensen's two-point version of "chord above curve". Replacing the two-point average by the **expectation** (a continuous mixture) gives Jensen's inequality.

> **Picture**: The graph of a convex function lies **below** every chord. So averaging in $x$ before applying $\phi$ pulls the result down compared with applying $\phi$ first and then averaging.

#### Worked Example 1 — $\phi(x) = x^2$ (Variance)

For any non-constant $X$:

$$
\mathbb{E}[X^2] - (\mathbb{E}[X])^2 = \mathrm{Var}(X) \ge 0,
$$

which is exactly Jensen's inequality for the squaring function. The strict inequality holds whenever $X$ is non-degenerate. **Variance is Jensen's gap for $x^2$.**

#### Worked Example 2 — $\phi(x) = e^x$ (Lognormal Drift)

For convex $\phi(x) = e^x$:

$$
\mathbb{E}[e^X] \ge e^{\mathbb{E}[X]}.
$$

If $X \sim \mathcal{N}(\mu, \sigma^2)$, the moment-generating function gives $\mathbb{E}[e^X] = e^{\mu + \sigma^2/2}$, so the Jensen gap is $e^{\sigma^2/2} \ge 1$. **This is the exact source of the Itô correction in GBM**: requiring the drift of the level $S_t$ to equal $\mu$ forces the log-drift to be $\mu - \tfrac{1}{2}\sigma^2$ — exactly Jensen's gap subtracted off.

#### Worked Example 3 — $\phi = \log$ (Concave Flip)

For concave $\log$:

$$
\mathbb{E}[\log X] \le \log(\mathbb{E}[X]).
$$

Equivalently, geometric mean $\le$ arithmetic mean — the **AM–GM inequality is just Jensen for $\log$.**

#### Why This Matters in Practice

- **Implied volatility smile**: a call price $C(K) = \mathbb{E}^{\mathbb{Q}}[(S_T - K)^+]$ is the expectation of a payoff convex in $S_T$. If $S_T$ is more dispersed than the lognormal at the BS-implied vol (e.g., heavier tails from stochastic vol), Jensen-style arguments give $C(K) \gt C_{\text{BS}}(K)$ at the same forward — the implied vol you back out is higher, hence the **smile**.

- **Convexity adjustment (FRA vs futures)**: Eurodollar futures use a daily-margined martingale (the futures rate $F_t$); FRA forward rates differ from futures rates by a **convexity adjustment** of order $\rho \sigma_F \sigma_R T$ — Jensen applied to the rate-discount-factor product.

- **Compounding bias / volatility drag**: Geometric mean of returns is below arithmetic mean; the gap is on the order of $\tfrac{1}{2}\sigma^2$ per period. This is **why high-vol assets compound below their expected return** — the level-vs-log version of Jensen.

- **Hedging gamma P&L**: A delta-hedged option position locks in $\tfrac{1}{2} \Gamma S^2 (\sigma_{\text{real}}^2 - \sigma_{\text{imp}}^2) \cdot dt$ — a Jensen-style identity for the gap between realised and implied variance.

- **Risk measures**: VaR is **not** convex in portfolio weights (VaR is not a coherent risk measure). Expected Shortfall is. Jensen-coherence is what makes ES the regulator's preferred risk measure.

#### Common Pitfalls

- **Wrong direction.** For convex $\phi$, the function-of-average is $\le$ the average-of-function; concave flips it. Mnemonic: graph below chord, function-of-average pulled down.

- **Forgetting strictness.** For strictly convex $\phi$ and non-constant $X$, the inequality is **strict**. Most useful applications (smile, convexity adjustment) come from the strict gap.

- **Conditional vs unconditional.** They are different statements; both are true. Use the conditional version when applying to martingales / pricing.

- **Treating Jensen as exact.** It is an inequality. The leading-order gap is $\tfrac{1}{2} \phi'' \cdot \mathrm{Var}(X)$ — the delta-method approximation, correct only to leading order.

#### Memory Hook

> **The inequality** — for $\phi$ convex: $\phi(\mathbb{E}[X \mid \mathcal{G}]) \le \mathbb{E}[\phi(X) \mid \mathcal{G}]$. Concave flips.
>
> **The picture** — graph of a convex function lies below every chord; averaging in $x$ pulls the result down.
>
> **Three fingerprints** — $\mathrm{Var}(X) \ge 0$, $\mathbb{E}[e^X] \ge e^{\mathbb{E}[X]}$, AM $\ge$ GM. All Jensen.
>
> **Why it matters** — vol smile, convexity adjustments, volatility drag, gamma P&L, why ES is coherent and VaR is not.

---

**Board Sketch**:
```
φ convex: 𝔼[φ(X)] ≥ φ(𝔼[X])
         ↑         ↑
      Average    Function
      of fn      of average

Finance: 𝔼[S_T²] > (𝔼[S_T])²
→ Variance > 0 (obvious!)
→ Stochastic vol → smile
```

**Difficulty**: Mid (convexity everywhere, 60% of interviews)

**Deep dive**: [Ch 4, §4.4: Properties of Conditional Expectation](ch04_random_variables_conditional_expectation.md#section-4-4-properties-of-conditional-expectation-10-pages)

---

### 34.16 Explain Optional Stopping Theorem {#interview-optional-stopping}

| Field | Value |
| --- | --- |
| Family | Senior depth (bonus identity) |
| Phase  | — (bonus, not in CSV) |
| Difficulty | Mid |
| Deep dive | [Ch 6, §6.3: Optional Stopping Theorem](ch06_martingales_fair_games.md#section-6-3-optional-stopping-theorem) |

#### The Core Question

A martingale $M_t$ is a "fair game": $\mathbb{E}[M_t \mid \mathcal{F}_s] = M_s$. Can you cheat the fair-game property by **choosing a clever moment to stop** — say, stopping only when the game has gone in your favour? The optional stopping theorem (OST) says: under reasonable conditions, **no**. The expected value at the stopping time still equals the expected starting value. This is the engine behind first-passage formulas, barrier-option pricing, and the impossibility of "doubling-strategy" arbitrage.

#### The Statement

Let $M_t$ be a martingale and $\tau$ a stopping time. Then $\mathbb{E}[M_\tau] = \mathbb{E}[M_0]$ holds **whenever any one of the following is satisfied**:

1. $\tau$ is **bounded**: $\tau \le T$ a.s. for some constant $T$.

2. $M$ is **bounded on $[0, \tau]$**: $|M_{t \wedge \tau}| \le K$ a.s. for some constant $K$.

3. $\tau$ is a.s. finite **and** the family $\\{M_{t \wedge \tau}\\}_t$ is **uniformly integrable**.

Bounded $\tau$ is the cleanest. Uniform integrability is the technical generalisation needed when $\tau$ can be unbounded.

#### Intuition — You Cannot Game Fairness

OST formalises the statement: **you cannot beat a fair game by waiting for a favourable moment to cash out.** Any stopping rule that uses only past information (a stopping time) preserves the expected value. There is no clever exit strategy that turns expected $0$ into expected $\gt 0$.

> **Slogan**: A martingale stays a martingale when stopped — its expected value is preserved.

#### Worked Example — First Passage of BM (Gambler's Ruin)

Let $W_t$ be standard BM, and define the first exit time

$$
\tau = \inf\{ t \ge 0 : W_t \notin (-a, b) \}
$$

for some $a, b \gt 0$. The stopped process $W^\tau$ is bounded — $|W_{t \wedge \tau}| \le \max(a, b)$ — so OST condition (2) applies:

$$
0 = \mathbb{E}[W_0] = \mathbb{E}[W_\tau] = -a \cdot p_{-a} + b \cdot p_b,
$$

where $p_{-a} = \mathbb{P}(W_\tau = -a)$ and $p_b = \mathbb{P}(W_\tau = b)$. Combined with $p_{-a} + p_b = 1$:

$$
p_b = \frac{a}{a + b}, \quad p_{-a} = \frac{b}{a + b}.
$$

The probability of hitting the upper barrier first is $a / (a + b)$ — **gambler's ruin formula**, derived in two lines via OST.

For $\mathbb{E}[\tau]$, apply OST to the martingale $W_t^2 - t$:

$$
\mathbb{E}[W_\tau^2 - \tau] = 0 \quad \Longrightarrow \quad \mathbb{E}[\tau] = \mathbb{E}[W_\tau^2] = a^2 p_{-a} + b^2 p_b = ab.
$$

Two stopping-time integrals, two OST applications, two famous identities.

#### Why OST Can Fail — The Gambler's Doubling Strategy

OST is **not** a free lunch — the conditions are essential. The classical counter-example:

Take $W_t$ and $\tau = \inf\\{t : W_t = 1\\}$. By recurrence of BM, $\tau \lt \infty$ almost surely, so $W_\tau \equiv 1$ and $\mathbb{E}[W_\tau] = 1 \ne 0 = \mathbb{E}[W_0]$.

What went wrong? $\tau$ is finite a.s. but **not bounded**, and $\\{W_{t \wedge \tau}\\}$ is **not uniformly integrable** (the process can drop arbitrarily low before eventually hitting $1$). Neither of OST's sufficient conditions holds.

This is the exact mathematical content of the gambler's "I will keep doubling until I win" fallacy — the strategy has positive expected gain only because it implicitly assumes infinite bankroll and infinite waiting time.

#### Why This Matters in Practice

- **Barrier-option pricing**: Knock-out and knock-in payoffs are expressed via stopping times at the barrier; OST plus the reflection principle give closed-form prices.

- **First-passage probabilities**: Default times in structural credit, hitting times for interest-rate models, optimal-exercise boundaries — all rely on OST applied to suitable martingales.

- **Wald's identities**: for a random walk $S_n$ with iid steps of mean $\mu$ and a stopping time $\tau$, OST gives $\mathbb{E}[S_\tau] = \mu \mathbb{E}[\tau]$ — the foundational identity of sequential analysis.

- **Optimal stopping / American options**: $V_0 = \sup_{\tau \le T} \mathbb{E}^{\mathbb{Q}}[e^{-r\tau} \Phi(S_\tau)]$ is an OST-flavoured optimisation; the Snell envelope is the smallest supermartingale dominating the payoff.

- **Doob's martingale convergence theorem**: a close cousin of OST; $L^1$-bounded martingales converge a.s.

#### Common Pitfalls

- **Forgetting the conditions.** OST without bounded $\tau$ or UI is **false**. The gambler's doubling counter-example is the classic trap.

- **Applying to local martingales.** OST is for **true** martingales. For local martingales, you need the additional UI condition explicitly.

- **Using sub-/super-martingales.** OST gives inequalities, not equalities. For a submartingale, $\mathbb{E}[M_\tau] \ge \mathbb{E}[M_0]$; for a supermartingale, $\le$.

- **Confusing the random-time vs fixed-time expectation.** $M_T$ is the value at a fixed time; $M_\tau$ is at a random time. OST relates $\mathbb{E}[M_\tau]$ to $\mathbb{E}[M_0]$.

#### Memory Hook

> **The identity** — $\mathbb{E}[M_\tau] = \mathbb{E}[M_0]$, valid when $\tau$ is bounded, $M$ is bounded on $[0, \tau]$, or $\\{M_{t \wedge \tau}\\}$ is UI.
>
> **The slogan** — you cannot game a fair game by clever stopping.
>
> **The trap** — gambler's doubling: $\tau$ finite a.s. is **not enough**, you need bounded or UI. Without those, OST fails.
>
> **Two famous applications** — gambler's ruin $\mathbb{P}(W \text{ hits } b \text{ before } -a) = a / (a + b)$, and $\mathbb{E}[\tau] = ab$.

---

**Board Sketch**:
```
M_t martingale, τ stopping time
If τ bounded: 𝔼[M_τ] = 𝔼[M_0]

Example: W_t stopped at ±a
τ = inf{t: |W_t|=a}
𝔼[W_τ] = 0 (martingale preserved)

Failure: Doubling strategy with τ=∞
𝔼[M_τ]=∞ (not bounded, not UI)
```

**Difficulty**: Mid (stopping times, 55% of researcher interviews)

**Deep dive**: [Ch 6, §6.3: Optional Stopping Theorem](ch06_martingales_fair_games.md#section-6-3-optional-stopping-theorem)

---

### 34.17 Local Martingales vs True Martingales {#interview-local-martingale}

| Field | Value |
| --- | --- |
| Family | Senior depth (bonus identity) |
| Phase  | — (bonus, not in CSV) |
| Difficulty | Senior |
| Deep dive | [Ch 30, §30.3.1: Local Martingales](ch30_stochastic_calculus_probability_foundations_a.md#3031-local-martingales) |

#### The Core Question

Stochastic integrals $\int_0^t H_s dW_s$ are **always** local martingales — but they are **not always** true martingales. The distinction is technical but consequential: it is the reason Novikov's condition exists, the reason some Girsanov measure changes are invalid, and the reason "every stochastic integral is a martingale" is a near-true statement that can quietly mislead. Knowing exactly when a local martingale becomes a true martingale is the senior-level subtlety this question tests.

#### Definition

A process $M_t$ is a **local martingale** if there exists a sequence of stopping times $\tau_n \uparrow \infty$ a.s. such that for every $n$, the **stopped process**

$$
M^{\tau_n}_t := M_{t \wedge \tau_n}
$$

is a true martingale. The $\\{\tau_n\\}$ are called a **localising sequence**.

In words: $M$ is a martingale on each "stopped" interval, and the intervals exhaust all of time. But the global process need not itself be a true martingale.

#### Recall — True Martingale (for Comparison)

A **true martingale** $M_t$ satisfies (for every $0 \le s \le t$):

1. **Adapted** to $\mathcal{F}_t$.
2. **Integrable**: $\mathbb{E}[|M_t|] \lt \infty$.
3. **Fair-game**: $\mathbb{E}[M_t \mid \mathcal{F}_s] = M_s$.

The integrability requirement (2) is the single thing local martingales can fail. They satisfy (1) and a *localised* version of (3), but global integrability can be lost.

#### The Hierarchy

| Class | Property |
| --- | --- |
| **True martingale** | $\mathbb{E}[M_t] = M_0$ for all $t$; integrable globally |
| **Local martingale** | $M^{\tau_n}$ is a true martingale for some localising sequence $\tau_n \uparrow \infty$ |
| **Strict local martingale** | A local martingale that is **not** a true martingale |

Every true martingale is a local martingale (take $\tau_n = n$). The converse is false — strict local martingales exist.

#### Canonical Counter-Example — Inverse 3D Bessel

Let $B$ be three-dimensional Brownian motion started at $x_0 \ne 0$, and put $M_t := 1/|B_t|$. The map $f(x) = 1/|x|$ is harmonic on $\mathbb{R}^3 \setminus \\{0\\}$, so multi-dim Itô gives drift-free dynamics

$$
dM_t = \nabla f(B_t) \cdot dB_t.
$$

A localising sequence is $\tau_n = \inf\\{t : |B_t| = 1/n\\}$ — by recurrence properties of 3D BM, $\tau_n \uparrow \infty$ a.s. (3D BM never visits the origin), and $M^{\tau_n}$ is bounded by $n$, hence a true martingale. So $M$ is a continuous **local martingale**.

But $M$ is **not** a true martingale: 3D BM is transient, so $|B_t| \to \infty$ a.s., giving $\mathbb{E}[M_t] \to 0 \ne 1/|x_0| = \mathbb{E}[M_0]$. The expectation strictly decreases — $M$ is a strict local martingale. (Why we need higher dimensions: a smooth $f(W_t)$ of 1D BM that is a local martingale must satisfy $f'' = 0$, hence $f$ is linear and $f(W_t)$ is already a true martingale.)

#### When Does Local Become True?

A local martingale $M$ is a true martingale whenever **any one** of the following holds:

- **Bounded**: $|M_t| \le K$ a.s. for some constant $K$.

- **Uniformly integrable**: the family $\\{M_t\\}$ on $[0, T]$ is UI.

- **$L^p$-bounded for some $p \gt 1$**: $\sup_t \mathbb{E}[|M_t|^p] \lt \infty$.

- **Novikov's condition** for stochastic exponentials of the form $\mathcal{E}(X)$: $\mathbb{E}[\exp(\tfrac{1}{2}[X]_T)] \lt \infty$.

The last is the workhorse condition for Girsanov-type measure changes.

#### Why This Matters in Practice

- **Itô integrals**: $\int_0^t H_s dW_s$ is **always** a local martingale (no integrability assumed on $H$ beyond predictability). Upgrading to a true martingale requires $\mathbb{E}[\int_0^T H_s^2 ds] \lt \infty$.

- **Girsanov / measure change**: $\mathcal{E}(\theta \cdot W)$ is a local martingale by construction. To define a probability measure $\mathbb{Q}$ via $d\mathbb{Q}/d\mathbb{P} = \mathcal{E}(\theta \cdot W)_T$, you need $\mathbb{E}[\mathcal{E}(\theta \cdot W)_T] = 1$ — i.e., the true-martingale property. Novikov's condition ensures this.

- **No-arbitrage**: An equivalent **local** martingale measure (ELMM) is weaker than an equivalent (true) martingale measure (EMM). With only an ELMM, arbitrage opportunities may exist that FTAP cannot rule out — see Delbaen–Schachermayer's NFLVR framework.

- **Asset bubbles**: A rigorous mathematical-finance definition of an asset bubble is: the discounted price is a **strict local martingale**, not a true martingale. Bubbles violate the "expectation is preserved" property of fair games.

#### Common Pitfalls

- **"Stochastic integrals are martingales."** Only **local** martingales without integrability assumptions. If you need true-martingale behaviour ($\mathbb{E}[M_t] = M_0$), check Novikov / boundedness / UI.

- **Wrong direction of expectation.** A strict local martingale that is non-negative is always a *supermartingale*: $\mathbb{E}[M_t] \le M_0$. You lose mass over time, never gain. Useful interview check: "in which direction does $\mathbb{E}[M_t]$ deviate?"

- **Using OST without checking.** The optional stopping theorem needs true-martingale property (plus the UI conditions). Applying OST to a strict local martingale gives wrong answers.

- **Confusing local with localised.** "Localising" sequence refers to the stopping times that make $M^{\tau_n}$ a true martingale. The "local" in "local martingale" is about that time-window structure, not "small neighbourhood".

#### Memory Hook

> **Definition** — local martingale: there exist stopping times $\tau_n \uparrow \infty$ such that each stopped process $M^{\tau_n}$ is a true martingale.
>
> **Hierarchy** — true martingale $\subset$ local martingale; the gap is non-empty (strict local martingales exist).
>
> **Canonical bad example** — inverse 3D Bessel $M_t = 1/|B_t|$: a continuous local martingale with $\mathbb{E}[M_t] \to 0 \lt M_0$, so strictly local.
>
> **Why it matters** — Itô integrals are local by construction; Novikov / boundedness / UI upgrade them to true. Without that upgrade, Girsanov, OST, and FTAP arguments break.

---

**Board Sketch**:
```
Local mart: M_(t∧τ_n) is martingale
           for τ_n↑∞ (localizing sequence)

True mart: 𝔼[M_t|ℱ_s]=M_s for all t,s
          + 𝔼[|M_t|]<∞ (integrable)

Example: M_t = 1/|B_t| (B = 3D Brownian motion, B_0≠0)
→ Local mart (1/|x| harmonic on ℝ³\{0}, drift-free)
→ NOT mart (transience ⇒ 𝔼[M_t]→0 < 𝔼[M_0]=1/|x_0|)

Finance: Need TRUE mart for pricing!
```

**Difficulty**: Senior (technical distinction, 30% of researcher interviews)

**Deep dive**: [Ch 30, §30.3.1: Local Martingales](ch30_stochastic_calculus_probability_foundations_a.md#3031-local-martingales)

---

## References

- Lawler, *Stochastic Calculus: An Introduction with Applications*, §2.8 (quadratic variation theorem $Q(t;\Pi_n) \to t$ in probability for Brownian motion).
- Klebaner, *Introduction to Stochastic Calculus with Applications* (2nd ed.), Theorem 3.4 (QV of BM is $t$); §5.6 (weak vs strong solutions; Tanaka's example); §5.7 (martingale-problem construction); Theorem 6.20 (Zvonkin) and the linear-growth + Lipschitz strong-solution result.
- Glasserman, *Monte Carlo Methods in Financial Engineering*, Appendix B.2.1 (Existence and Uniqueness of Solutions: Lipschitz + linear growth, $L^2$-bounded $X_0$).
- Shreve, *Stochastic Calculus for Finance II*, Ch. 1–4 (filtrations, martingales, stopping times, Itô calculus); §3.3 (Brownian quadratic variation); §4.2 (Itô integral and isometry).
- Karatzas–Shreve, *Brownian Motion and Stochastic Calculus*, §1.2 (stopping times), §1.5 (Doob's maximal inequality), §3.2 (Itô integral and stochastic exponentials), §5.2 (strong vs weak solutions, Yamada–Watanabe).

---

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 33 Index](ch33_interview_index.md) | [Ch 35 →](ch35_interview_pricing_theory.md)
