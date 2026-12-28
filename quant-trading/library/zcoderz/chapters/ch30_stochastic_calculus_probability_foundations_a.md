# Chapter 30: Stochastic Calculus & Probability Foundations (Part A)

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 29](ch29_cross_asset_survey.md) | [Part B →](ch30_stochastic_calculus_probability_foundations_b.md) | [Ch 31 →](ch31_numerical_methods_and_applied_mathematics.md)

> **Scope note**: This file contains Sections 30.0–30.4. Exercises and solution links are collected in [Part B](ch30_stochastic_calculus_probability_foundations_b.md).

**⏱️ Reading Time**: 8-10 hours<br>
**📊 Difficulty**:
- Conceptual: ⭐⭐⭐⭐☆ (many moving parts, but tightly connected)
- Mathematical: ⭐⭐⭐⭐⭐ (measure theory, semimartingales, convergence)
- Implementation: ⭐⭐⭐☆☆ (validations and estimators, not code-heavy)
- Production: ⭐⭐⭐⭐☆ (assumptions here become audit/validation items later)

**🎯 Career Relevance**:
- **Quant Researcher**: Essential - conditions/proofs behind pricing and convergence
- **Quant Trader**: Useful - understand what breaks in hedging and simulation
- **Quant Developer**: Important - implement checks that match the theory
- **Model Risk**: Essential - validate assumptions, not just outputs

**Prerequisites**:
- Ch 3: Measure Theory & Probability Spaces
- Ch 5: Filtrations and Adapted Processes
- Ch 8: Stochastic Integration
- Ch 13: American Options (optional, for stopping intuition)

**After this chapter, you can claim on your CV**:
- "Can state and validate assumptions behind measure changes, martingale arguments, and convergence claims"
- "Can translate no-arbitrage and optimal stopping statements into rigorous functional-analytic and martingale language"

> **Motivation Box** – This chapter is our rigorous launchpad for the rest of the book. We will keep proofs precise, explanations friendly, and every concept tied back to how quants price, hedge, and manage risk on the desk. Think of Chapter 30 as sharpening every tool before we tackle the most delicate jobs.

---

## Fast Path (Read This First)

- The **first object** to keep straight is a filtered probability space with the **usual conditions** (right-continuity + completeness).
- The **most common confusion** is mixing up a **terminal density** $\frac{d\mathbb Q}{d\mathbb P}$ with the **density process** $Z_t=\frac{d\mathbb Q}{d\mathbb P}\big|_{\mathcal F_t}$.
- Every “obvious” martingale identity has a **gate condition**: bounded stopping vs **uniform integrability** (optional stopping), Novikov/Kazamaki (Girsanov), $\int_0^T H_t^2 \mathrm dt \lt \infty$ (Itô).
- In continuous time, always separate **finite variation** from **quadratic variation**: this is where Itô’s second-order term comes from.
- For American options, the **Snell envelope** and a **verification theorem** are the clean conceptual spine; smooth pasting is a diagnostic, not magic.
- For numerics, say *which* convergence you have: **CLT** gives distributional limits; error bars need **L^2/UI** control; planning uses Berry–Esseen or concentration.
- For GARCH/DCC, memorize the three gates: **covariance stationarity**, **strict stationarity**, and **moment existence** (they are different).
- Production habit: turn each theorem’s assumptions into a short **checklist** you can test (or at least document) in a model validation memo.

**Concept Map: Stochastic Calculus Foundations Hierarchy**

```
                    PROBABILITY SPACE
                   (Ω, ℱ, (ℱₜ), ℙ)
                          |
      ┌───────────────────┼───────────────────┐
      |                   |                   |
  FILTRATION        STOCHASTIC           MEASURE
  (Information)     PROCESSES            THEORY
      |                   |                   |
      ↓                   ↓                   ↓
  Adapted          Martingales         Radon-Nikodym
  Predictable      Semimartingales     Change of Measure
  Stopping Times   Local Martingales   Girsanov
      |                   |                   |
      └───────────────────┼───────────────────┘
                          |
                          ↓
              STOCHASTIC INTEGRATION
                (Itô Integral)
                          |
              ┌───────────┴───────────┐
              |                       |
        ITÔ'S LEMMA            QUADRATIC VARIATION
              |                       |
      (Chain rule for              [X,X]ₜ
       stochastic processes)    (Volatility accumulation)
              |                       |
              └───────────┬───────────┘
                          |
                          ↓
              APPLICATIONS TO FINANCE
                          |
      Risk-Neutral Pricing, PDE Methods,
      Option Greeks, Hedging Strategies
```

**Key Foundation Concepts**:
1. **Filtration**: Information flow over time (ℱₜ grows)
2. **Martingales**: "Fair game" (E[Xₜ|ℱₛ] = Xₛ)
3. **Semimartingales**: General integrators (M + FV)
4. **Itô Integral**: Stochastic integration theory
5. **Quadratic Variation**: Volatility accumulation

---

## Table of Contents

- [Fast Path (Read This First)](#fast-path-read-this-first)
- [30.0 Notation, Conventions & Core Spaces](#300-notation-conventions--core-spaces)
- [30.1 Measure Theory Extensions](#301-measure-theory-extensions)
- [30.2 Functional Analysis for Asset Pricing](#302-functional-analysis-for-asset-pricing)
- [30.3 Local Martingales & Semimartingales](#303-local-martingales--semimartingales)
- [30.4 Advanced Stochastic Calculus](#304-advanced-stochastic-calculus)
- [Continue to Part B →](ch30_stochastic_calculus_probability_foundations_b.md)

---



<a id="300-notation-conventions--core-spaces"></a>
## 30.0 Notation, Conventions & Core Spaces

> **Motivation Box** – Before we dive into the deep waters of stochastic calculus, we need a shared language. Clear notation and conventions prevent mistakes in proofs, coding, and communication with colleagues. Let's get our mathematical workspace organized with warmth and patience.

> **Cheat-Sheet Sidebar**
> - Probability space: $\left(\Omega, \mathcal F, (\mathcal F_t)_{t\ge0}, \mathbb P\right)$
> - Expectation operators: $\mathbb E[\cdot], \mathbb E^{\mathbb Q}[\cdot]$
> - Process classes: adapted, predictable, optional, finite variation, semimartingale
> - Function spaces: $L^p$, $H^k$
> - Variation: total variation $\mathrm{Var}_{0,t}(X)$, quadratic variation $[X,X]_t$

> **Filtration Timeline Diagram (alt-text: timeline showing growing σ-algebras along time axis)**
>
> time → $t_0 \quad t_1 \quad t_2 \quad \cdots \quad T$
>
> info:
>
> $$
> \mathcal F_{t_0} \subseteq \mathcal F_{t_1} \subseteq \mathcal F_{t_2} \subseteq \cdots \subseteq \mathcal F_T
> $$
>
> rule: use only events in $\mathcal F_{t}$ at the current time $t$


<a id="3001-probability-space--filtrations"></a>
### 30.0.1 Probability Space & Filtrations

#### Motivation


We need a probability space because every asset price, volatility level, and exercise decision is ultimately a random variable. Having a consistent quadruple $\left(\Omega, \mathcal F, (\mathcal F_t)_{t\ge0}, \mathbb P\right)$ keeps our definitions aligned with Chapters 3–6 while adding the extra regularity conditions demanded by continuous-time finance.

#### Intuition
Think of Ω as the set of “possible market universes,” ℱ as the list of market events we can talk about, $(\mathcal F_t)$ as the information revealed over time, and ℙ as the statistical lens describing how frequently each universe occurs. The “usual conditions”  simply make sure we are not blindsided by pathological edge cases when we integrate or take limits.

#### Informal Preview
We will insist that $(\mathcal F_t)$ is right-continuous and complete. Right-continuity prevents “information gaps” between times, and completeness ensures all ℙ-null events are officially part of our knowledge. The natural filtration of a process X  captures exactly what the path of X reveals and nothing more.

### Example 30.0.1: Usual Conditions for a Binomial Model

**Setup**: Consider a single-period binomial world with $\Omega = \\{u, d\\}$, S_0 = 100, and up/down factors u = 1.1, d = 0.9. Define $\mathbb P(u) = 0.6$, $\mathbb P(d) = 0.4$.

**Goal**: Build a filtration that satisfies the usual conditions.

**Solution**:
- *Step 1 (Terminal information)*: Let $\mathcal F_1 = 2^{\Omega}$.
- *Step 2 (Initial information)*: Set $\mathcal F_0 = \\{\emptyset, \Omega\\}$.
- *Step 3 (Completeness)*: Since there are no ℙ-null singletons here, the filtration is automatically complete.
- *Step 4 (Right-continuity)*: With only two times, right-continuity is automatic because $\mathcal F_0 = \bigcap_{s \gt 0} \mathcal F_s = \mathcal F_0$. In continuous time we assume $(\mathcal F_t)$ is right-continuous by construction (the “usual conditions”).

**Result**: $\left(\Omega, \mathcal F, (\mathcal F_t), \mathbb P\right)$ satisfies the usual conditions.

**Interpretation**: Even in simple models we should state “natural filtration completed and right-continuous” to avoid ambiguity when passing to limits.

**Financial Context**: This is the same setup we evolve toward Chapter 11 when the binomial tree converges to Black–Scholes; locking in the usual conditions now ensures a smooth transition to continuous time.

**Takeaway**: Always declare the filtration properties explicitly—interviewers love this detail.

#### Formal Definition

> **Definition 30.0.1 (Filtered Probability Space)** – A filtered probability space is a tuple $\left(\Omega, \mathcal F, (\mathcal F_t)_{t\ge0}, \mathbb P\right)$ where:
> 1. $(\Omega, \mathcal F, \mathbb P)$ is a probability space.
> 2. $(\mathcal F_t) _{t\ge0}$ is an increasing family of sub-σ-algebras of ℱ.
> 3. The usual conditions hold: (a) completeness – every $A\in\mathcal F$ with $\mathbb P(A)=0$ lies in each ℱ_t; (b) right-continuity – $\mathcal F_t = \bigcap_{s \gt t}\mathcal F_s$ for all $t\ge0$.

#### Finance Connection
🏦 **Finance Application (Ch 14)**: When we change measure from ℙ to ℚ via Radon–Nikodym densities, the density process must be adapted to the same right-continuous, complete filtration. Desk reality: if risk asks you to simulate under several risk-neutral measures, you need to assert the filtration satisfies the usual conditions so your Monte Carlo engine does not accidentally "peek" at future moves.

---

> **💡 Interview Spotlight — Why do we need the usual conditions?**
>
> **🎯 60-Second Answer**: The **usual conditions** (right-continuity and completeness of the filtration) prevent pathological edge cases in continuous-time theory. **Right-continuity** eliminates information jumps at individual time points (ensures ℱ_t = ∩_{s>t} ℱ_s). **Completeness** adds all null sets to each ℱ_t, ensuring that modifications of processes (equal a.s.) remain adapted. Without these, martingales and stopping times behave badly—optional stopping fails, stopped processes may not be measurable, and Doob-Meyer decomposition requires additional assumptions.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. Natural filtration: ℱ_t^X = σ(X_s : s ≤ t) may have gaps (information jumps at isolated times)
> 2. Right-continuity: ℱ_t = ∩_{s>t} ℱ_s closes these gaps (no information appears "out of nowhere" at time t)
> 3. Completeness: Add all N with ℙ(N)=0 to ℱ₀, saturate upward (null sets measurable at all times)
> 4. Result: (Ω, ℱ, (ℱ_t), ℙ) satisfies usual conditions → martingale theory works smoothly
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Give an example where usual conditions matter  
>   **A**: Optional stopping: without right-continuity, X_{τ∧t} might not be ℱ_t-measurable for all stopping times τ
> - **Q**: What if we skip completeness?  
>   **A**: Indistinguishable processes (X_t = Y_t a.s. for all t) might have different measurability properties
> - **Q**: Do we always need them in practice?  
>   **A**: For continuous-time martingales and stochastic integrals, yes—without them, key theorems require extra hypotheses
>
> **✓ Sanity Checks** (Do This at the Board):
> - Containment: ℱ_s ⊆ ℱ_t for s < t always holds (filtration is increasing)
> - Trivial case: Discrete-time automatically right-continuous (ℱ_t = ℱ_t for discrete t)
> - Null sets: All subsets of null sets measurable (completeness ensures P-a.s. properties preserved)
>
> **⚠️ Production Gotcha**: On the desk, you almost never explicitly verify usual conditions—most standard setups (Brownian motion on (Ω, ℱ, ℙ) = (C[0,T], Borel, Wiener)) automatically satisfy them. But when you **change measure** (Girsanov), the new filtration must also satisfy usual conditions under the new measure ℚ. Don't assume this carries over automatically—it does if the Radon-Nikodym density is adapted to the original filtration, but verify during model validation. State it explicitly in model documentation: "We work on a filtered probability space satisfying the usual conditions."

---

### 30.0.2 Function Spaces

#### Motivation
Payoffs and portfolio values live in L^p spaces . Knowing the norms and dual spaces keeps pricing functionals well behaved and prepares us for the Hahn–Banach theorem in §30.2.2.

#### Intuition
An L^p space is a friendly neighborhood where random variables with finite p-th moments reside. The norm $\lVert X \rVert_p = (\mathbb E[|X|^p])^{1/p}$ measures “average size,” while L^2 doubles as a Hilbert space with inner product $\langle X, Y \rangle = \mathbb E[XY]$. This is the geometric backbone for conditional expectations as projections in §30.1.2.

#### Simple Example
Let X be the discounted payoff of a call option in a one-period binomial model: with $S_1 \in \\{110, 90\\}$ and strike K = 100, payoff H = (S_1 - K)^+ takes values 10 or 0. Then $\lVert H \rVert_2 = \sqrt{0.6\cdot 10^2 + 0.4\cdot 0^2} = \sqrt{60} \approx 7.75$, which quantifies the option’s “energy” in L^2. This same quantity feeds into variance calculations for Monte Carlo pricing in Chapter 16.

#### Formal Definition

> **Definition 30.0.2 (L^p Spaces)** – For $1 \le p \lt \infty$, the space $L^p(\Omega, \mathcal F, \mathbb P)$ consists of equivalence classes of random variables X with $\lVert X \rVert_p \lt \infty$. Two representatives are identified if they agree almost surely. Equipped with the norm $\lVert \cdot \rVert_p$, L^p is a Banach space. The case p = 2 carries the inner product $\langle X, Y \rangle = \mathbb E[XY]$.

#### Worked Example

### Example 30.0.2: Comparing L^1 and L^2 for Payoff Stability

**Setup**: Suppose X is an out-of-the-money call payoff that is 5 with probability 0.05 and 0 otherwise. Let Y be a deep-in-the-money put payoff worth 15 with probability 0.9 and 0 otherwise.

**Goal**: Assess how L^1 and L^2 norms reflect risk.

**Solution**:
- *Step 1*: $\lVert X \rVert_1 = 0.05 \times 5 = 0.25$; $\lVert X \rVert_2 = \sqrt{0.05 \times 25} = \sqrt{1.25} \approx 1.12$.
- *Step 2*: $\lVert Y \rVert_1 = 0.9 \times 15 = 13.5$; $\lVert Y \rVert_2 = \sqrt{0.9 \times 225} = \sqrt{202.5} \approx 14.23$.
- *Step 3*: The ratio $\lVert X \rVert_2 / \lVert X \rVert_1 \approx 4.48$ shows rare but large payoffs inflate L^2 relative to L^1. For Y, $\lVert Y \rVert_2 / \lVert Y \rVert_1 \approx 1.05$.

**Result**: L^1 captures expected payoff; L^2 reacts strongly to tail risk.

**Interpretation**: Monte Carlo variance estimates hinge on L^2, while pricing uses L^1. This dual perspective matters when calibrating Greeks (Ch 18).

**Financial Context**: Desk quants monitor both metrics: L^1 for average exposure, L^2 for variance-driven capital charges.

**Takeaway**: Choose the norm that matches your risk measure. Interview tip: mention L^2 when discussing variance reduction.

#### Finance Connection
🏦 **Finance Application (Ch 16)**: When estimating option prices with Monte Carlo, the RMSE is σ/sqrt(n) where $\sigma^2 = \lVert H \rVert_2^2 - (\mathbb E[H])^2$. A risk analyst at a bank will ask you to “quote the L^2 norm of your payoff” to ensure the variance is manageable before approving a simulation budget.


### 30.0.3 Process Classes and Sigma-Algebras

#### Motivation
To define stochastic integrals and stopping rules we need precise process classes: adapted, predictable, optional . These tags decide which trading strategies are admissible.

#### Intuition
An adapted process only looks at current information, a predictable process is “announced just before it happens,” and the optional σ-algebra captures processes observable in real time. Picture a trader updating a quote screen: the adapted price is what she sees; the predictable strategy is the limit order she already placed.

#### Concrete Example First

### Example 30.0.3: Adapted vs Predictable Strategy in Discrete Time

**Setup**: Let S_t follow a binomial tree with daily steps. Consider two trading strategies:
1. $\phi^{(1)}_ t = \mathbf 1(S_{t-1} \gt 100)$, decided after observing yesterday’s close.
2. $\phi^{(2)}_ t = \mathbf 1(S_t \gt 100)$, decided using today’s close.

**Goal**: Classify each strategy.

**Solution**:
- *Step 1*: $\phi_t^{(1)}$ is $\mathcal F_ {t-1}$-measurable, hence predictable.
- *Step 2*: $\phi_t^{(2)}$ is $\mathcal F_t$-measurable; it is adapted but not predictable.

**Result**: Only $\phi^{(1)}$ is allowed in stochastic integrals because predictable strategies avoid look-ahead bias. In discrete-time summations, adapted strategies suffice; for continuous-time Itô integrals, predictability is required.

**Interpretation**: Predictability enforces “decide before the move happens.”

**Financial Context**: Exchanges reject strategies that rely on future data; compliance teams check for predictability to prevent manipulative algorithms.

**Takeaway**: Always ensure hedging ratios are predictable when defining self-financing strategies (Ch 10).

#### Formal Definitions

> **Definition 30.0.3 (Adapted & Predictable Processes)** – A process $X = (X_t)_{t\ge0}$ is adapted if X_t is ℱ_t-measurable for every t. It is predictable if it is measurable with respect to the predictable σ-algebra 𝒫, generated by left-continuous adapted processes .

> **Definition 30.0.4 (Optional σ-Algebra)** – The optional σ-algebra 𝒪 on $\Omega \times [0, \infty)$ is generated by all adapted càdlàg processes. Processes measurable with respect to 𝒪 are called optional.

> **Measurability conventions**: Adapted means X_t is ℱ_t-measurable for each fixed t. Predictable means measurable on $\Omega\times(0,\infty)$ with respect to the predictable σ-algebra 𝒫 (generated by left-continuous adapted processes). Optional means measurable with respect to 𝒪, the σ-algebra generated by adapted càdlàg processes.

#### Finance Connection
🏦 **Finance Application (Ch 10)**: The stochastic integral $\int_0^T \phi_t \mathrm dS_t$ requires φ to be predictable. Desk reality: if you code a hedging algorithm that uses S_t+Δ inside the trading rule, you are implicitly breaking predictability and might compute arbitrage profits that vanish in live trading.


### 30.0.4 Stopping Times

#### Motivation
Stopping times  formalize “exercise when the stock first hits K” or “liquidate at drawdown 5%.” They are the backbone of American options in Chapter 13.

#### Intuition
A stopping time τ says, “at each instant, we already know whether we will stop now.” The sigma-algebra ℱ_τ  records everything observable up to τ.

#### Simple Example
Let $\tau = \inf\\{t \ge 0 : S_t \ge 105\\}$ where S is adapted and has càdlàg paths. Then $\\{\tau \le t\\} = \bigcup_{q\in\mathbb Q\cap[0,t]}\\{S_q \ge 105\\}$, which belongs to ℱ_t. Hence τ is a stopping time.

#### Worked Example

### Example 30.0.4: First Passage Stopping Time in a GBM Simulation

**Setup**: Suppose S_t follows geometric Brownian motion with drift $\mu = 0.05$ and volatility $\sigma = 0.2$. Starting from S_0 = 100, we simulate daily steps of size Δ t = 1/252.

**Goal**: Estimate the distribution of $\tau = \inf\\{t : S_t \le 90\\}$.

**Solution**:
- *Step 1*: Discretize: $S_{t+\Delta t} = S_t \exp\big((\mu - \tfrac{1}{2}\sigma^2)\Delta t + \sigma \sqrt{\Delta t} Z_t\big)$ with $Z_t \sim \mathcal N(0,1)$.
- *Step 2*: Track $\tau^{(i)}$ for 10,000 simulated paths over a long horizon (say 5 years).
- *Step 3*: With positive drift $\mu = 0.05$, $\mathbb P(\tau \lt \infty) \lt 1$ — many paths never hit 90. Among paths that **do** hit, the conditional median hitting time is on the order of 0.9 years (illustrative); the unconditional median can exceed any finite simulation horizon.

**Result**: The (defective) hitting-time distribution guides risk limits; report both the hit probability and the conditional quantiles.

**Interpretation**: Knowing when S hits 90 informs when a delta hedge becomes unstable.

**Financial Context**: In Chapter 13 we use similar simulations to estimate early exercise probabilities for American puts.

**Takeaway**: Computing first passage stopping times is standard interview fodder—emphasize predictability and simulation accuracy.

#### Finance Connection
🏦 **Finance Application (Ch 13)**: The optimal exercise time for an American put is a stopping time defined by the Snell envelope. Desk reality: risk teams monitor hitting times of drawdown triggers to decide when to unwind positions.


### 30.0.5 Variation & Quadratic Variation

#### Motivation
Distinguishing finite variation from quadratic variation  prepares us for semimartingale calculus in §30.3 and hedging error analysis in Chapter 26.

#### Intuition
Finite variation paths accumulate change linearly, while Brownian motion accumulates “roughness” quadratically. Quadratic variation is the fuel for Itô’s formula.

#### Simple Example
Consider a deterministic function f(t) = 3t. Its total variation on [0,1] is 3, and its quadratic variation is 0. Contrast with a Brownian motion W_t, whose quadratic variation on [0,t] is t.

#### Worked Example

### Example 30.0.5: Quadratic Variation of a Simulated Brownian Path

**Setup**: Simulate W_t on [0,1] with n = 10,000 steps of size Δ t = 10^-4.

**Goal**: Estimate [W,W]_1.

**Solution**:
- *Step 1*: Generate increments $\Delta W_i \sim \mathcal N(0, \Delta t)$.
- *Step 2*: Sum squares: $Q_n = \sum_{i=1}^n (\Delta W_i)^2$.
- *Step 3*: Observe Q_n concentrates near 1 with standard deviation about 0.014.

**Result**: The estimator reproduces quadratic variation [W,W]_1 = 1.

**Interpretation**: This is the “realized variance” used in Chapter 24 to back out volatility from high-frequency data.

**Financial Context**: Traders compute realized variance intraday to adjust vega hedges.

**Takeaway**: Quadratic variation is observable from tick data; highlight this in interviews about volatility estimation.

#### Finance Connection
🏦 **Finance Application (Ch 24)**: Realized variance swaps pay based on quadratic variation. Desk reality: operations teams compute $\sum (\Delta S_i/S_{i-1})^2$ to settle variance contracts—understanding the limit behavior keeps P&L reconciliations clean.


### 30.0.6 Weak Derivatives & Viscosity Notation

#### Motivation
We need weak derivatives  and viscosity solution notation  to communicate with Chapter 31, where PDE methods underpin numerical schemes.

#### Intuition
Weak derivatives allow us to differentiate payoff functions with kinks, such as (x-K)^+, by shifting derivatives onto smooth test functions. Viscosity language captures solutions of PDEs when classical derivatives fail, crucial for American option PDEs.

#### Simple Example
The call payoff u(x) = (x-K)^+ has no classical derivative at x = K, but its weak derivative exists: in distributional form, $u'(x) = \mathbf 1_{\\{x \gt K\\}}$.

#### Comparison and Stability Snapshots
Viscosity solutions are meaningful only when comparison and stability properties hold. The **comparison principle**  says that if u is a subsolution and v a supersolution with $u \le v$ on the boundary, then $u \le v$ everywhere. This gives uniqueness—the bedrock for the American option PDE in Chapter 31. Stability (also recorded in ) promises that locally uniform limits of viscosity solutions remain solutions, a property engineers rely on when refining finite-difference meshes. Think of these results as our “quality assurance plan”: they guarantee that the weak/viscosity notation we are adopting behaves like classical calculus even when payoffs develop kinks or free boundaries.

#### Worked Example

### Example 30.0.6: Weak Derivative of a Piecewise Function

**Setup**: Let

$$
u(x) = \begin{cases}
x^2 & x \lt 0,\\
2x & x \ge 0
\end{cases}
$$

**Goal**: Compute the weak derivative.

**Solution**:
- *Step 1*: For $\varphi \in C_c^\infty(\mathbb R)$, integrate by parts: $\int_{\mathbb R} u(x) \varphi'(x) \mathrm dx = -\int_{\mathbb R} u'(x) \varphi(x) \mathrm dx$.
- *Step 2*: Compute classical derivatives away from 0: for x<0, u'(x) = 2x; for x>0, u'(x) = 2.
- *Step 3*: Since u is continuous at 0 (piecewise C^1 with a slope kink), its first distributional derivative has no Dirac mass at 0; the delta appears in the second derivative when capturing the slope jump.

**Result**: The weak derivative is the function

$$
u'(x) = 2x \mathbf 1_{\\{x \lt 0\\}} + 2 \mathbf 1_{\\{x \gt 0\\}},
$$

with no Dirac mass at 0 (the function is continuous, so its first distributional derivative carries no delta; the delta arises in the second derivative due to the kink in slope).

**Interpretation**: Weak derivatives accommodate payoffs with kinks when we apply PDE tools in §31.1.

**Financial Context**: Smooth pasting conditions in §30.6.4 rely on weak derivatives to justify boundary behavior of value functions.

#### Finance Connection
🏦 **Finance Application (Ch 31)**: Weak derivatives and viscosity notation enable convergence proofs for finite-difference schemes. Desk reality: quants coding PDE solvers for American options rely on viscosity theory to guarantee monotone schemes converge.


### Table 30.2: Process Class Properties & Hierarchy

| Process Class | Definition | Quadratic Variation | Finite Variation | Role in $\int H \mathrm dX$ | Finance Examples |
|---------------|------------|--------------------|-----------------|-----------------------------|------------------|
| **Martingale** | $\mathbb E[X_t \mid \mathcal F_s] = X_s$ | Finite a.s. on finite horizons | No for **continuous** martingales (a continuous FV martingale starting at 0 is identically 0); pure-jump martingales (e.g., compensated Poisson) can be FV | Integrator (also semimartingale) | Discounted price under ℚ (Ch 15) |
| **Local Martingale** | $X^{\tau_n}$ martingale, $\tau_n\uparrow\infty$ | May be infinite | No | Integrator | Girsanov density $Z_t$ (true mart under Novikov) (Ch 14); deflated prices with bubbles |
| **Submartingale** | $\mathbb E[X_t \mid \mathcal F_s] \ge X_s$ | Finite via Doob–Meyer | No (generally) | Integrator (via Doob–Meyer) | $W_t^2$, option value processes (Ch 13) |
| **Semimartingale** | $X = M + A$ (local mart + FV) | Well-defined $[X,X]_t$ | No (M part) | Integrator (largest class) | All Itô processes, Lévy, jump-diffusions (Ch 10, 20) |
| **Finite Variation** | $\int_0^t \lvert \mathrm dX_s\rvert \lt \infty$ | $[X,X]_t = \sum_{s\le t}(\Delta X_s)^2$ (continuous FV: $[X,X]_t \equiv 0$) | Yes | Integrator (Stieltjes) and admissible integrand | Deterministic functions, pure jump processes |
| **Brownian Motion** | Gaussian increments, continuous | $[W,W]_t = t$ | No | Fundamental integrator | Market noise, Wiener process (Ch 8) |
| **Lévy Process** | Stationary independent increments | $[X,X]_t$ includes jumps | Yes when there is no Brownian part and $\int (\lvert x\rvert \wedge 1) \nu(\mathrm dx) \lt \infty$ (e.g., compound Poisson); No otherwise | Integrator (via compensator) | Jump models: Merton, Kou, VG (Ch 19-20) |
| **Itô Process** | $\mathrm dX = b \mathrm dt + \sigma \mathrm dW$ | $[X,X]_t = \int_0^t \sigma_s^2 \mathrm ds$ | No | Integrator | GBM, Heston volatility, CIR (Ch 10) |
| **Fractional BM** | Hurst $H \neq 1/2$, non-Markov | $[W^H,W^H]_t = 0$ if $H \gt 1/2$; diverges if $H \lt 1/2$ | No | NOT a semimartingale: needs rough path / Young theory | Rough volatility models (Ch 29) |

> **Process Class Hierarchy – Inclusion Diagram**
>
> (alt-text: inclusion relationships among semimartingales, local martingales, martingales, finite variation, deterministic)
>
> ```
>            ┌──────────────────────────────┐
>            │     SEMIMARTINGALE           │  ← Largest class for Itô integral
>            │  (Local Martingale + FV)     │
>            └───────┬──────────────────────┘
>                    │
>        ┌───────────┴───────────┐
>        │                       │
>        ▼                       ▼
> ┌──────────────┐      ┌────────────────┐
> │ FINITE       │      │ LOCAL          │
> │ VARIATION    │      │ MARTINGALE     │
> └──────────────┘      └───────┬────────┘
>        │                      │
>        │                      ▼
>        │              ┌───────────────┐
>        │              │  MARTINGALE   │  ← Strictest class: E[M_t|F_s]=M_s
>        │              └───────────────┘
>        │
>        └─────────────────────┐
>                              ▼
>                      ┌─────────────────┐
>                      │ DETERMINISTIC   │
>                      └─────────────────┘
>
> Key Relationships:
> • Martingale ⊂ Local Martingale ⊂ Semimartingale
> • Finite Variation ⊂ Semimartingale
> • Brownian Motion ∈ Local Martingale (but NOT finite variation)
> • Fractional BM (H≠1/2) ∉ Semimartingale
> ```
>
> **How to Use This Table**
> - **Model validation**: Check if your price process is a semimartingale. If not (e.g., fractional BM with H<1/2), standard Itô calculus fails—need rough path methods.
> - **Integration**: Stochastic integrals $\int H \mathrm dX$ require X to be a semimartingale and H predictable.
> - **Hedging**: Self-financing strategies require trading in semimartingales (Ch 10, 12).
> - **Interview prep**: "Is every local martingale a martingale?" Answer: No—strict local martingales exist (e.g., the inverse of a 3D Bessel process). "Is every semimartingale a martingale?" No—semimartingales have drift.
> - **Desk reality**: When calibrating models, ensure processes are semimartingales to guarantee Itô's formula applies. Risk control flags non-semimartingale processes for special handling.

### Process Class Hierarchy Diagram (alt-text: nested process classes showing inclusion relationships)

```
Finite Variation ⊂ Semimartingale ⊃ Local Martingale ⊃ Martingale
                    ⬑ optional σ-algebra: processes observable in real time
```


### Summary Box – Section 30.0

> **What to remember**
> - Always specify the filtered probability space with usual conditions (–).
> - Function spaces L^p and their norms organize payoff analysis (–).
> - Predictable strategies power stochastic integrals; stopping times formalize optimal exercise decisions (–).
> - Quadratic variation differentiates rough paths from smooth ones; weak derivatives handle payoff kinks (–).
>
> **Where used in finance**
> - Measure changes and Girsanov (Ch 14) rely on adapted density processes.
> - FTAP (Ch 15) needs L^p geometry; American options (Ch 13) depend on stopping times.
>
> **Common mistake to avoid**
> - Forgetting predictability when defining trading strategies—this invalidates self-financing proofs.


### Concept IDs Introduced
-  – Filtered probability space with usual conditions.
-  – Usual conditions (completeness and right-continuity).
-  – Natural filtration of a process.
-  – $L^p(\Omega, \mathcal F, \mathbb P)$ spaces.
-  – L^p norm $\lVert \cdot \rVert_p$.
-  – L^2 inner product structure.
-  – Predictable σ-algebra 𝒫.
-  – Optional σ-algebra 𝒪.
-  – Adapted process definition.
-  – Stopping time with respect to $(\mathcal F_t)$.
-  – Stopping time σ-algebra ℱ_τ.
-  – Quadratic variation [X,X]_t.
-  – Total variation $\mathrm{Var}_{0,t}(X)$.
-  – Weak derivative in distributional sense.
-  – Viscosity solution notation for PDEs (comparison principle and stability markers).


### Mini-Glossary
- **Filtered Probability Space**: A probability space enhanced with an information flow; anchors every stochastic process definition (Ch 14).
- **Predictable Process**: Strategy measurable with respect to past information; required for self-financing portfolios (Ch 10).
- **Stopping Time**: Random time decided using current information; essential for American option exercise (Ch 13).
- **Quadratic Variation**: Limit of squared increments; observed as realized variance in volatility trading (Ch 24).
- **Weak Derivative**: Generalized derivative capturing payoff kinks; underpins viscosity solutions (Ch 31).


<a id="301-measure-theory-extensions"></a>
## 30.1 Measure Theory Extensions

> **Motivation Box** – Measure theory can feel abstract, so we will tie every theorem to the practical need to change measures, condition on information, and prove convergence of hedging strategies. We will move slowly, celebrate progress, and make each proof feel like a guided walk rather than a sprint.

> **Warning Box** – ⚠️ Keep track of absolute continuity assumptions. Forgetting them is the fastest way to make a Radon–Nikodym or conditional expectation statement incorrect.

### 30.1.0 Roadmap
We will:
- Prove the Radon–Nikodym theorem with full commentary .
- Build conditional expectation as a projection in L^2 .
- Understand when martingales converge .
- Revisit integration theorems that justify interchanging limits and expectations .

This section powers Chapter 14’s measure changes, Chapter 12’s convergence of hedging gains, and Chapter 16’s Monte Carlo justifications.


### 30.1.1 Radon–Nikodym Theorem – Proof with Commentary

#### Motivation
We need Radon–Nikodym to define densities when switching from the real-world measure ℙ to a risk-neutral measure ℚ. Without it, $Z_t = \frac{\mathrm d\mathbb Q}{\mathrm d\mathbb P}\big|_{\mathcal F_t}$ would be hand-waving.

#### Informal Preview
If ν is absolutely continuous with respect to μ (written ν ≪ μ), Radon–Nikodym says there exists a density function f so that $\nu(A) = \int_A f \mathrm d\mu$. Think of f as a “weighting function” that reweights probabilities. In finance, f is the state price density.

#### Building Blocks: Signed Measures and Hahn Decomposition
Before proving the theorem we pause for two classical building blocks. A **signed measure** λ on (Ω, ℱ) is countably additive but can take negative values. Its **total variation** |λ| captures the maximal mass λ assigns in absolute value. The Hahn decomposition theorem guarantees we can split the universe into two measurable pieces, P and N, so that λ(A) ≥ 0 for all A ⊆ P and λ(A) ≤ 0 for all A ⊆ N. This decomposition is our first "aha": it tells us every signed measure behaves like a non-negative measure once we look at the right side of the chessboard.

Because the Radon–Nikodym theorem converts one measure into another, we will study the signed measure $\lambda = \nu - \nu(\Omega)\mu / \mu(\Omega)$ on finite subspaces. Hahn decomposition lets us squeeze λ between positive and negative parts, while the Jordan decomposition λ = λ^+ - λ^- rewrites it using two bona fide measures. Our eventual density f will be the "derivative" $\mathrm d\lambda^+ / \mathrm d\mu - \mathrm d\lambda^- / \mathrm d\mu$. Keeping this picture in mind prevents the proof from feeling like sorcery; we are simply quantifying how much more mass ν assigns than μ on each positive piece (and how much less on each negative piece).

> ### Theorem 30.1.0 (Hahn Decomposition)
>
> **Statement**: Let λ be a signed measure on (Ω, ℱ). Then there exist disjoint sets P, N ∈ ℱ with P ∪ N = Ω such that:
> 1. For all A ∈ ℱ with A ⊆ P, we have λ(A) ≥ 0.
> 2. For all A ∈ ℱ with A ⊆ N, we have λ(A) ≤ 0.
>
> Moreover, the decomposition is essentially unique: if (P', N') is another such pair, then λ(P Δ P') = 0.
>
> **Proof Strategy**: Construct P by iteratively building sets with maximal positive mass, using a greedy algorithm that exhausts all "positivity" in Ω.
>
> **Proof Sketch**:
> *Step 1 (Maximal positive set)*: Call $A \in \mathcal F$ a **positive set** if $\lambda(B) \ge 0$ for every measurable $B \subseteq A$. Let $\alpha = \sup\\{\lambda(A) : A \text{ positive}\\}$. Since $\lambda$ omits at least one of $\pm\infty$, we have $\alpha \lt \infty$. Choose positive sets $A_n$ with $\lambda(A_n) \to \alpha$.
>
> *Step 2 (Take the union)*: Set $P = \bigcup_{n=1}^\infty A_n$. The countable union of positive sets is positive (any measurable $B \subseteq P$ decomposes disjointly as $B = \bigcup_n B \cap (A_n \setminus \bigcup_{k\lt n} A_k)$, each piece sits in a positive set, and countable additivity gives $\lambda(B) \ge 0$). Hence $\lambda(P) \ge \lambda(A_n) \to \alpha$, and by definition of $\alpha$, $\lambda(P) = \alpha$.
>
> *Step 3 (Define N)*: Set $N = \Omega \setminus P$. We claim $N$ is **negative**: every measurable $A \subseteq N$ satisfies $\lambda(A) \le 0$. Suppose not — say $\lambda(A) \gt 0$ for some $A \subseteq N$. By a maximality / exhaustion argument (extract from $A$ a positive sub-piece; iterate), one finds a positive set $A^\ast \subseteq A$ with $\lambda(A^\ast) \gt 0$. Then $P \cup A^\ast$ is positive and $\lambda(P \cup A^\ast) \gt \alpha$, contradicting the definition of $\alpha$.
>
> *Step 4 (Uniqueness)*: If $(P', N')$ is another decomposition, then $P \triangle P' = (P \cap N') \cup (N \cap P')$. Since $P \cap N' \subseteq P$ has non-negative $\lambda$-measure, and $P \cap N' \subseteq N'$ has non-positive $\lambda$-measure, we must have $\lambda(P \cap N') = 0$. Similarly $\lambda(N \cap P') = 0$, so $\lambda(P \triangle P') = 0$. ∎
>
> **Intuition**: Think of P as the "donor" region where λ contributes positive mass, and N as the "recipient" region where it withdraws. The proof is a greedy search for all positivity.

> ### Corollary 30.1.0a (Jordan Decomposition)
>
> **Statement**: Every signed measure λ can be written uniquely as λ = λ^+ - λ^- where $\lambda^+$ and $\lambda^-$ are non-negative finite measures (at least one finite) with disjoint support.
>
> **Construction**: Using the Hahn decomposition (P, N), define

> $$
> \lambda^+(A) = \lambda(A \cap P), \lambda^-(A) = -\lambda(A \cap N).
> $$

> Both are non-negative measures, and $\lambda(A) = \lambda^+(A) - \lambda^-(A)$ by construction.
>
> **Total Variation**: $|\lambda|(A) = \lambda^+(A) + \lambda^-(A)$.

### Example 30.1.0a: Hahn Decomposition for Charge Distribution

**Setup**: Consider Ω = {1, 2, 3, 4} with ℱ = 2^Ω. Define signed measure λ by:

$$
\lambda(\\{1\\}) = 5, \lambda(\\{2\\}) = -3, \lambda(\\{3\\}) = 2, \lambda(\\{4\\}) = -1.
$$

**Goal**: Find the Hahn decomposition.

**Solution**:

- *Step 1*: Identify positive and negative atoms. {1} and {3} are positive; {2} and {4} are negative.
- *Step 2*: Set P = {1, 3} and N = {2, 4}.
- *Step 3*: Verify: any A ⊆ P has λ(A) ≥ 0. Indeed, λ({1}) = 5, λ({3}) = 2, λ({1,3}) = 7.
- *Step 4*: Verify: any A ⊆ N has λ(A) ≤ 0. Indeed, λ({2}) = -3, λ({4}) = -1, λ({2,4}) = -4.

**Result**: (P, N) = ({1,3}, {2,4}) is the Hahn decomposition.

**Jordan measures**: λ^+ = (5, 0, 2, 0) and λ^- = (0, 3, 0, 1), giving λ = λ^+ - λ^-.

**Interpretation**: In continuous cases, P and N may be intervals or more complex Borel sets. The discrete case builds intuition for the general construction.

**Finance Context**: When computing hedging errors that can be positive or negative across states, the Jordan decomposition separates gains from losses cleanly, enabling risk attribution.

#### Simple Example – Discrete Case

### Example 30.1.1: Discrete Radon–Nikodym Density

**Setup**: Consider $\Omega = \\{\omega_1, \omega_2, \omega_3\\}$. Let μ assign probabilities (0.5, 0.3, 0.2) and ν assign (0.4, 0.4, 0.2).

**Goal**: Find $f = \frac{\mathrm d\nu}{\mathrm d\mu}$.

**Solution**:
- *Step 1*: Since ν({ω_i}) > 0 whenever μ({ω_i}) > 0, we have ν ≪ μ.
- *Step 2*: Define $f(\omega_i) = \nu(\\{\omega_i\\}) / \mu(\\{\omega_i\\})$.
- *Step 3*: Compute values: $f(\omega_1) = 0.4/0.5 = 0.8$; $f(\omega_2) = 0.4/0.3 \approx 1.333$; $f(\omega_3) = 0.2/0.2 = 1$.

**Result**: $\nu(A) = \sum_{\omega_i \in A} f(\omega_i) \mu(\\{\omega_i\\})$.

**Interpretation**: f reweights scenarios; the second outcome is amplified.

**Financial Context**: This mirrors a two-period binomial equity model where ν is risk-neutral and μ real-world.

**Takeaway**: In discrete models the Radon–Nikodym derivative is just a ratio of probabilities – say this out loud during interviews.

#### Formal Statement

> ### Theorem 30.1.1 (Radon–Nikodym Representation)
>
> **Motivation**: Makes measure changes rigorous, enabling ℚ-pricing in Chapter 14.
>
> **Statement**: Let $(\Omega, \mathcal F)$ be a measurable space and μ, ν be σ-finite measures with ν ≪ μ. Then there exists a measurable function $f : \Omega \to [0, \infty)$ such that for every $A \in \mathcal F$,

> $$ \nu(A) = \int_A f \mathrm d\mu. $$

> Moreover, f is unique μ-almost surely.
>
> **Intuition**: f rescales μ to match ν; it is the density of ν relative to μ.
>
> **Proof Strategy**: We proceed in five steps:
> 1. Reduce to finite measures using a dominating measure.
> 2. Use Hahn decomposition to control positive and negative parts.
> 3. Embed the problem into $L^2(\lambda)$ and define a linear functional.
> 4. Apply the Riesz representation theorem to obtain an L^2 density candidate.
> 5. Verify the candidate is the desired f and prove uniqueness.
>
> **Proof** (Full Detail):
> 
> *Step 1 (Construct Dominating Measure)*: 
> Define $\lambda = \mu + \nu^+ + \nu^-$ where $\nu = \nu^+ - \nu^-$ is the Jordan decomposition. Since ν ≪ μ, we have $\nu^+, \nu^- \ll \mu$, so λ dominates all three measures. Moreover, λ is σ-finite because μ is σ-finite.
>
> By the construction, μ, ν^+, and ν^- are all absolutely continuous with respect to λ. If we can prove the theorem for ν^+ and ν^- relative to λ, then we obtain densities for μ relative to λ as well.
>
> *Claim*: It suffices to prove the theorem for finite measures and a common dominating measure.
>
> *Proof of Claim*: If μ or ν are σ-finite, write $\Omega = \bigcup_n \Omega_n$ with $\mu(\Omega_n), \nu(\Omega_n) \lt \infty$. Apply the finite-measure result on each $\Omega_n$ to get densities $f_n$. Piece them together to form $f = \sum_n f_n \mathbf 1_{\Omega_n}$. This is the desired density.
>
> *Step 2 (Hahn Decomposition Control)*: 
> Focus on ν^+ first (same argument applies to ν^-). Since ν^+ ≪ λ and ν^+ is a finite non-negative measure, all measures in sight are non-negative, eliminating sign headaches.
>
> *Step 3 (Hilbert Space Setup)*: 
> Consider $L^2(\Omega, \mathcal F, \lambda)$. Define the linear functional

> $$
> T : L^2(\lambda) \to \mathbb R, T(\varphi) = \int_\Omega \varphi \mathrm d\nu^+.
> $$

>
> *Claim*: $T$ is bounded on $L^2(\lambda)$.
>
> *Proof of Boundedness*: After the Step 1 reduction we may assume $\lambda(\Omega) \lt \infty$ and, since $\nu^+ \le \mu + \nu^+ + \nu^- = \lambda$ as measures, $\nu^+(\Omega) \le \lambda(\Omega) \lt \infty$. For any $\varphi \in L^2(\lambda)$, Cauchy–Schwarz against the constant function $1 \in L^2(\lambda)$ gives

> $$
> |T(\varphi)| = \Big|\int \varphi \mathrm d\nu^+\Big| \le \int |\varphi| \mathrm d\nu^+ \le \int |\varphi| \mathrm d\lambda \le \sqrt{\lambda(\Omega)} \lVert \varphi \rVert_{L^2(\lambda)}.
> $$

> Hence $T$ is a bounded linear functional on $L^2(\lambda)$ with $\lVert T \rVert \le \sqrt{\lambda(\Omega)}$. (Note: this argument does **not** assume the density exists — it only uses that $\nu^+$ is dominated by $\lambda$ as a measure, which follows from the construction $\lambda = \mu + \nu^+ + \nu^-$.)


>
> *Step 4 (Riesz Representation)*: 
> By the Riesz representation theorem for Hilbert spaces, there exists a unique $g \in L^2(\lambda)$ such that

> $$
> T(\varphi) = \langle \varphi, g \rangle_{L^2(\lambda)} = \int \varphi g \mathrm d\lambda \text{for all } \varphi \in L^2(\lambda).
> $$

>
> *Step 5 (Verification)*: 
> For any $A \in \mathcal F$, take $\varphi = \mathbf 1_A$. Then

> $$
> \nu^+(A) = T(\mathbf 1_A) = \int_A g \mathrm d\lambda.
> $$

> Thus $g = \frac{\mathrm d\nu^+}{\mathrm d\lambda}$ is the desired density.
>
> For the original measures, define

> $$
> f = \frac{\mathrm d\nu^+}{\mathrm d\lambda} - \frac{\mathrm d\nu^-}{\mathrm d\lambda}.
> $$

> Then

> $$
> \nu(A) = \nu^+(A) - \nu^-(A) = \int_A f \mathrm d\lambda.
> $$

> Since $\mu \ll \lambda$, write $\mu(A) = \int_A h \mathrm d\lambda$. Then

> $$
> \nu(A) = \int_A \frac{f}{h} \mathrm d\mu,
> $$

> giving the Radon–Nikodym derivative $\frac{\mathrm d\nu}{\mathrm d\mu} = \frac{f}{h}$.
>
> *Step 6 (Uniqueness)*: 
> Suppose $f_1$ and $f_2$ both satisfy $\nu(A) = \int_A f_i \mathrm d\mu$. Then for all $A$,

> $$
> \int_A (f_1 - f_2) \mathrm d\mu = 0.
> $$

> Take $A = \\{f_1 \gt f_2\\}$. Then $\int_A (f_1 - f_2) \mathrm d\mu \ge 0$, so the integral must be zero. Since $f_1 - f_2 \gt 0$ on $A$, we must have $\mu(A) = 0$. Similarly, $\mu(\\{f_2 \gt f_1\\}) = 0$. Thus $f_1 = f_2$ μ-almost surely. ∎
>
> **Remarks**:
> - When ν and μ are probability measures, f integrates to 1. 
> - If f > 0 μ-a.s., then μ and ν are equivalent measures. 
> - Choosing $\lambda = \mu + |\nu|$ ensures the density $\frac{\mathrm d|\nu|}{\mathrm d\lambda}$ exists and keeps the functional analysis argument firmly grounded in non-negative measures.
> - The proof relies on Hilbert space geometry; this links directly to conditional expectations as projections in §30.1.2.
>
> **Finance Connection**: 🏦 (Ch 14) The density f becomes the terminal state-price density. Desk reality: on an equity derivatives desk you compute $f(S_T) = e^{-rT}\frac{\mathrm d\mathbb Q}{\mathrm d\mathbb P}$ to reconcile P&L between historical and risk-neutral simulations.

#### Worked Example – Gaussian Measure Change

### Example 30.1.2: Gaussian Radon–Nikodym Density

**Setup**: Let $\mu = \mathcal N(0,1)$ and $\nu = \mathcal N(\theta,1)$ on ℝ.

**Goal**: Compute $f(x) = \frac{\mathrm d\nu}{\mathrm d\mu}(x)$.

**Solution**:
- *Step 1*: Use Gaussian density formulae: $\varphi_\theta(x) = (2\pi)^{-1/2} e^{-\frac{1}{2}(x-\theta)^2}$, $\varphi_0(x) = (2\pi)^{-1/2} e^{-x^2/2}$.
- *Step 2*: Take ratio: $f(x) = e^{\theta x - \theta^2/2}$.
- *Step 3*: Confirm integrability: $\int f(x) \varphi_0(x) \mathrm dx = 1$.

**Result**: $f(x) = e^{\theta x - \theta^2/2}$ is the likelihood ratio.

**Interpretation**: This is the continuous-time limit of a Girsanov density.

**Financial Context**: In Chapter 14 we set θ_t = (μ_t - r_t)/σ_t and the density process becomes $Z_T = \exp\\{-\int_0^T \theta_s \mathrm dW_s - \tfrac{1}{2}\int_0^T \theta_s^2 \mathrm ds\\}$.

**Desk Reality**: Traders calibrate θ to align real-world drift with risk-neutral drift, ensuring discounted asset prices are ℚ-martingales.

#### Worked Example – Mixture Distribution

### Example 30.1.2a: Radon–Nikodym Density for Mixture

**Setup**: Let $\mu = \mathcal N(0, 1)$ be standard Gaussian on ℝ. Define ν as a mixture:

$$
\nu = 0.7 \mathcal N(2, 1) + 0.3 \mathcal N(-1, 0.5^2).
$$

**Goal**: Compute the Radon–Nikodym derivative $f(x) = \frac{\mathrm d\nu}{\mathrm d\mu}(x)$.

**Solution**:

- *Step 1*: Write densities explicitly. The base measure has density
  $\varphi_\mu(x) = \frac{1}{\sqrt{2\pi}} e^{-x^2/2}$.

- *Step 2*: The mixture has density
  $\varphi_\nu(x) = 0.7 \cdot \frac{1}{\sqrt{2\pi}} e^{-(x-2)^2/2} + 0.3 \cdot \frac{1}{\sqrt{2\pi \cdot 0.25}} e^{-(x+1)^2/(2 \cdot 0.25)}$.

- *Step 3*: Compute the ratio (each component to standard normal):
  - For $\mathcal N(2,1)$: $\varphi(x-2)/\varphi_\mu(x) = e^{2x - 2}$.
  - For $\mathcal N(-1, 0.5^2)$:
    $\frac{\varphi_{(-1, 0.5^2)}(x)}{\varphi_\mu(x)} = 2 \exp\big( -\tfrac{3}{2} x^2 - 4x - 2\big)$.

  Hence
  $f(x) = \frac{\varphi_\nu(x)}{\varphi_\mu(x)} = 0.7 e^{2x - 2} + 0.6 e^{-\tfrac{3}{2} x^2 - 4x - 2}$.

- *Step 4*: Verify integrability: $\int_{\mathbb R} f(x) \varphi_\mu(x) \mathrm dx = 1$ by construction.

**Result**: The likelihood ratio $f(x) = 0.7 e^{2x - 2} + 0.6 e^{-\tfrac{3}{2} x^2 - 4x - 2}$ reweights standard Gaussian samples to match the mixture distribution.

**Interpretation**: When pricing with historical simulation under ℙ, state-price densities often resemble mixtures capturing multiple market regimes. The R-N derivative quantifies regime probabilities.

**Desk Reality**: Risk-neutral calibration engines estimate mixture weights by matching implied volatility smiles; the resulting f is stored as a lookup table for Monte Carlo importance sampling.

**Finance Context**: In Chapter 24, volatility smile calibration implicitly constructs such densities. Variance risk premium models in Chapter 29 use mixture R-N derivatives to connect realized and implied moments.

#### Common Pitfalls
- Assuming ν ≪ μ without checking support: if ν has mass where μ doesn't, R-N fails.
- Forgetting uniqueness is only almost sure: two functions differing on a μ-null set are "the same" density.
- Mixing up the terminal density function f with the Radon–Nikodym derivative **process** $Z_t = \frac{\mathrm d\mathbb Q}{\mathrm d\mathbb P}\big|_{\mathcal F_t}$: the former is a static density on Ω, the latter is an adapted process (Z_t) evolving with the filtration.


### 30.1.2 Conditional Expectation – Geometric View

#### Motivation
Conditional expectation is the projection of X onto the subspace of 𝒢-measurable random variables . This geometric picture clarifies tower and Jensen properties.

#### Intuition
Imagine shining a flashlight from X onto the wall of 𝒢-information: you capture the component of X that 𝒢 can see. Everything orthogonal (uncorrelated) gets washed away.

#### Formal Statement

> **Definition 30.1.2 (Conditional Expectation)** – Let $X \in L^1(\Omega, \mathcal F, \mathbb P)$ and $\mathcal G \subseteq \mathcal F$ be a sub-σ-algebra. A random variable Y is a conditional expectation of X given 𝒢 if:
> 1. Y is 𝒢-measurable; and
> 2. $\int_G Y \mathrm d\mathbb P = \int_G X \mathrm d\mathbb P$ for all $G \in \mathcal G$.
> We write $Y = \mathbb E[X \mid \mathcal G]$. Existence and uniqueness hold ℙ-a.s.

#### Projection Proof Sketch
Let $L^2(\mathcal G)$ denote the closed subspace of $L^2(\mathcal F)$ consisting of $\mathcal G$-measurable square-integrable random variables. For $X \in L^2$, the orthogonal projection $\Pi(X)$ onto $L^2(\mathcal G)$ satisfies $\langle X - \Pi(X), Y \rangle = 0$ for all $Y \in L^2(\mathcal G)$, and this $\Pi(X)$ coincides with $\mathbb E[X \mid \mathcal G]$.

For $X \in L^1$, the operator $\mathbb E[\cdot \mid \mathcal G]$ is **not** literally an orthogonal projection (there is no Hilbert structure on $L^1$); instead, it is the unique extension of the $L^2$-projection to a contraction $L^1 \to L^1$ ($\lVert \mathbb E[X\mid\mathcal G]\rVert_1 \le \lVert X\rVert_1$), constructed by $L^2$-density of $L^1$ on a finite measure space. The geometric picture survives qualitatively but should not be taken as Hilbert-projection geometry on $L^1$.

#### Worked Example – Binomial Projection

### Example 30.1.3: Conditional Expectation on a Two-Step Binomial Tree

**Setup**: Two periods, stock S takes paths uu, ud, du, dd with u = 1.1, d = 0.9; real-world probabilities 0.6 for u each step.

**Goal**: Compute $\mathbb E^{\mathbb P}[S_2 \mid \mathcal F_1]$.

**Solution**:
- *Step 1*: Condition on ℱ_1, which distinguishes u and d.
- *Step 2*: If S_1 = 110, future values are 121 or 99 with conditional expectation $0.6 \cdot 121 + 0.4 \cdot 99 = 112.4$.
- *Step 3*: If S_1 = 90, future expectation is $0.6 \cdot 99 + 0.4 \cdot 81 = 93.6$.

**Result**: $\mathbb E[S_2 \mid \mathcal F_1] = 112.4$ on the up branch, 93.6 on the down branch.

**Interpretation**: Conditional expectation is the “best ℱ_1-measurable approximation” of S_2.

**Finance Connection**: In Chapter 12 this becomes the predictable component of delta hedging gains.

#### Worked Example – Gaussian Conditioning

### Example 30.1.4: Conditioning a Bivariate Gaussian

**Setup**: Let (X, Y) be jointly Gaussian with means 0, unit variances, and correlation $\rho = 0.5$.

**Goal**: Compute $\mathbb E[Y \mid X]$.

**Solution**:
- *Step 1*: Use formula $\mathbb E[Y \mid X = x] = \rho x$.
- *Step 2*: Therefore 𝔼[Y | X] = 0.5 X.
- *Step 3*: Verify $\mathbb E[XY - 0.5 X^2] = 0$, confirming orthogonality.

**Result**: 𝔼[Y | X] = 0.5 X.

**Financial Context**: In Chapter 5 this describes “best linear predictor” of one factor given another. In Chapter 24 it underpins Kalman filter updates when distributions are Gaussian.

#### Key Properties
- **Tower Property **: If 𝒣 ⊆ 𝒢, then $\mathbb E[\mathbb E[X \mid \mathcal G] \mid \mathcal H] = \mathbb E[X \mid \mathcal H]$.
- **Taking Out What Is Known**: If Y is 𝒢-measurable and integrable, $\mathbb E[XY \mid \mathcal G] = Y \mathbb E[X \mid \mathcal G]$.
- **Jensen **: For convex φ, $\phi(\mathbb E[X \mid \mathcal G]) \le \mathbb E[\phi(X) \mid \mathcal G]$.

#### Regular Conditional Probabilities

When $(\Omega, \mathcal F)$ is a standard Borel space (Polish space equipped with its Borel σ-algebra), every conditional expectation can be realized through a **regular conditional probability** $\mathbb P(\cdot \mid \mathcal G)(\omega)$ . This is a probability measure in the first slot and a measurable function of ω in the second, satisfying

$$
\mathbb E[\mathbf 1_A \mid \mathcal G] (\omega) = \mathbb P(A \mid \mathcal G)(\omega) \text{for all } A \in \mathcal F.
$$

> **Definition 30.1.2a (Regular Conditional Probability)** – Let $X : \Omega \to \mathbb R^d$ be a random vector. A **regular conditional distribution** (RCD) of X given 𝒢 is a function $\mu(\omega, A)$ where:

> 1. For each $\omega \in \Omega$, $\mu(\omega, \cdot)$ is a probability measure on $(\mathbb R^d, \mathcal B(\mathbb R^d))$.
> 2. For each $A \in \mathcal B(\mathbb R^d)$, $\omega \mapsto \mu(\omega, A)$ is 𝒢-measurable.
> 3. For every bounded measurable $f : \mathbb R^d \to \mathbb R$,

> $$
> \mathbb E[f(X) \mid \mathcal G] (\omega) = \int_{\mathbb R^d} f(x) \mu(\omega, \mathrm dx) \mathbb P\text{-almost surely}.
> $$

**Intuition**: Regular conditional probabilities let us "slice" the probability space along 𝒢, giving us a probability measure for each "state of knowledge" ω. Think of it as conditioning on a continuous random variable without running into measure-theoretic traps.

**Disintegration Formula**: For a random vector (X,Y), there exists a kernel K(y, A) so that 

$$
\mathbb P(X \in A, Y \in B) = \int_B K(y, A) \mu_Y(\mathrm dy),
$$

where $\mu_Y$ is the marginal distribution of Y. This turns conditional expectation into a probabilistic integral and is the rigorous backbone behind conditioning on continuous random variables discussed informally in Chapters 4 and 24.

**Construction Sketch**: The existence of RCD for standard Borel spaces follows from:
1. Polish spaces admit nice topologies where probability measures can be approximated by simple ones.
2. The monotone class theorem extends the RCD from a generating algebra to the full σ-algebra.
3. Uniqueness holds up to ℙ-null sets in the ω argument.

### Example 30.1.2b: Regular Conditional Distribution for Bivariate Gaussian

**Setup**: Let $(X, Y) \sim \mathcal N(0, \Sigma)$ with

$$
\Sigma = \begin{pmatrix} 1 & \rho \\ \rho & 1 \end{pmatrix}.
$$

**Goal**: Construct the regular conditional distribution of X given Y = y.

**Solution**:

- *Step 1*: By Gaussian theory, $X \mid Y = y \sim \mathcal N(\rho y, 1 - \rho^2)$.
- *Step 2*: Define the kernel $K(y, A) = \int_A \frac{1}{\sqrt{2\pi(1-\rho^2)}} \exp\Big(-\frac{(x - \rho y)^2}{2(1-\rho^2)}\Big) \mathrm dx$.
- *Step 3*: Verify measurability: for each A, $K(\cdot, A)$ is Borel-measurable in y.
- *Step 4*: Verify the disintegration formula: $\mathbb P(X \in A, Y \in B) = \int_B K(y, A) \varphi_Y(y) \mathrm dy$,
  where $\varphi_Y(y) = \frac{1}{\sqrt{2\pi}} e^{-y^2/2}$ is the marginal density of Y.

**Result**: K(y, A) is the RCD of X given Y.

**Interpretation**: For each observation Y = y, the conditional distribution is Gaussian with mean shrunk toward zero by factor ρ and variance deflated by the correlation.

**Finance Context**: In Chapter 24, Kalman filtering updates asset return distributions given noisy observations. The Kalman gain is exactly the ρ in this formula. In factor models, conditioning on observable factors uses RCD to predict latent returns.

**Desk Reality**: Credit risk models condition default probabilities on macro factors; the RCD machinery formalizes the "conditional PD" curves displayed on risk dashboards.

#### When RCD Fails

Regular conditional distributions exist for:
- **Polish spaces** (complete separable metric spaces with Borel σ-algebra)—covers $\mathbb R^n$, continuous function spaces, etc.

They may fail for:
- **Non-separable spaces** or spaces with pathological topologies
- **Non-measurable conditioning** (e.g., conditioning on a non-measurable set)

**Practical Rule**: If your state space is $\mathbb R^d$ or a nice subset (intervals, manifolds), RCD exists. If you're working with exotic function spaces, verify separability before invoking RCD theorems.

#### Finance Connection
🏦 **Finance Application (Ch 4 & Ch 15)**: Pricing at time t is $V_t = \mathbb E^{\mathbb Q}[e^{-\int_t^T r_s \mathrm ds} H \mid \mathcal F_t]$. Desk reality: risk managers ask for conditional expectations to compute exposure profiles (EE, PFE) in counterparty credit risk.

### 30.1.3 Martingale Convergence Theorems

#### Motivation
We simulate hedging strategies on finer and finer grids and need assurance that martingales converge when discretization gets dense. Doob’s convergence theorem  and uniform integrability  are the keys.

#### Intuition
A martingale is a fair game; convergence theorems tell us whether observing it longer stabilizes our beliefs. Uniform integrability prevents mass from escaping to infinity.

#### Theorem Statements

> ### Theorem 30.1.3 (Doob’s Martingale Convergence)
>
> **Motivation**: Guarantees almost sure convergence of hedging gains under mild integrability control.
>
> **Statement**: Let (M_n) be a submartingale with sup_n 𝔼[M_n^+] < ∞. Then there exists an integrable random variable $M_\infty$ such that $M_n \to M_\infty$ almost surely. Moreover, if (M_n) is uniformly integrable (e.g., class D), then $M_n \to M_\infty$ also in `L^1`.
>
> **Intuition**: Upcrossing arguments limit oscillations; bounded expectations prevent explosion.
>
> **Finance Connection**: 🏦 (Ch 12) Ensures discrete hedging P&L converges to the continuous limit when payoffs have finite expectation.

> ### Theorem 30.1.4 (Backward Martingale Convergence)
>
> If $(\mathcal F_n)$ decreases to $\mathcal F_\infty$ and X ∈ L^1, then
>
> $$
> \mathbb E[X \mid \mathcal F_n] \to \mathbb E[X \mid \mathcal F_\infty]
> $$
>
> almost surely and in L^1.
>
> **Finance Connection**: 🏦 (Ch 26) Used for risk aggregation when we reveal more and more coarse information.

> **Definition 30.1.3 (Uniform Integrability)** – A family $\\{X_n\\}$ is uniformly integrable if
>
> $$
> \lim_{K\to\infty} \sup_n \mathbb E[|X_n| \mathbf 1_{\\{|X_n| \gt K\\}}] = 0.
> $$
>
> Uniform integrability + X_n→ X in probability implies 𝔼[X_n] -> 𝔼[X]. 

#### Worked Example – Converges a.s. but not in L^1

### Example 30.1.5: Doob Martingale Counterexample

**Setup**: Let $X_n = 2^n \mathbf 1_{A_n}$ where A_n are disjoint events with $\mathbb P(A_n) = 2^{-n}$. Define $M_n = \mathbb E\big[\sum_{k\ge n} X_k \mid \mathcal F_n\big]$.

**Goal**: Show (M_n) converges almost surely but not in L^1.

**Solution Sketch**:
- The tail sums $\sum_{k\ge n} X_k$ converge almost surely to 0 because only finitely many A_k occur.
- However, $\mathbb E[|M_n|] = 1$ for all n, while $\mathbb E[|M_\infty|] = 0$.
- Thus M_n → 0 a.s., but not in L^1.

**Interpretation**: Lack of uniform integrability blocks L^1 convergence.

**Financial Context**: Warns us that even if hedging errors vanish pathwise, expected shortfall may not converge without UI.

#### Worked Example – UI vs Non-UI

### Example 30.1.6: Uniform Integrability Comparison

**Setup**: Let $X_n = n \mathbf 1_{A_n}$ where $A_n$ are events with $\mathbb P(A_n) = 1/n$. Let $Y_n = \min(X_n, 1)$.

**Goal**: Determine which family is UI.

**Solution**:
- For $X_n$: $\mathbb E[X_n] = n \cdot (1/n) = 1$, but for any fixed $K$ and any $n \gt K$ we have $\\{X_n \gt K\\} = A_n$, hence $\mathbb E[X_n \mathbf 1(X_n \gt K)] = n \cdot (1/n) = 1$. Therefore $\sup_n \mathbb E[X_n \mathbf 1(X_n \gt K)] \ge 1$ for every $K$, so the limit as $K \to \infty$ is at least 1, not 0: the family is **not UI**.
- For $Y_n$: $|Y_n| \le 1$, so $\mathbb E[|Y_n| \mathbf 1(|Y_n| \gt K)] = 0$ for all $K \ge 1$ — UI holds trivially.

**Result**: Uniform integrability distinguishes aggressive from capped payoffs.

**Finance Connection**: Truncated payoffs (e.g., digital options with capped losses) maintain UI and more stable valuations.


### 30.1.4 Integration Theorems – Interchanging Limits

#### Motivation
Monte Carlo estimators and numerical PDE solvers rely on swapping expectation and limit. Dominated convergence , monotone convergence, Fatou’s lemma, and Fubini  tell us when we are allowed to do so.

#### Intuition
Dominated convergence: if a single integrable random variable dominates a sequence X_n, we can pass limits inside expectations. Monotone convergence handles increasing sequences. Fubini controls double integrals.

#### Theorems
- **Dominated Convergence (DCT)**: If $|X_n| \le Y$ with Y∈ L^1 and X_n → X a.s., then 𝔼[X_n] -> 𝔼[X].
- **Monotone Convergence (MCT)**: For $X_n \uparrow X$ a.s. with $X_n \ge 0$, we have 𝔼[X_n] ↑ 𝔼[X].
- **Fubini/Tonelli**: On product spaces, if 𝔼[|X|] < ∞ then iterated integrals exist and $\int \int X \mathrm d\mu \mathrm d\nu = \int \int X \mathrm d\nu \mathrm d\mu$; for non-negative X, Tonelli allows swapping without integrability assumptions.

#### Worked Example – Option Pricing Limit

### Example 30.1.7: MCT for European Call Pricing

**Setup**: Consider payoffs $H_n = e^{-rT} (S_T - K)^+ \mathbf 1_{\\{S_T \le n\\}}$ producing truncated calls.

**Goal**: Justify $\lim_{n\to\infty} \mathbb E[H_n] = \mathbb E[e^{-rT}(S_T-K)^+]$.

**Solution**:
- $|H_n| \le e^{-rT} S_T$, which has finite expectation under ℚ thanks to $\mathbb E[S_T] = S_0 e^{rT}$.
- $H_n \uparrow e^{-rT}(S_T-K)^+$ pointwise.
 - Apply MCT (monotone convergence) to swap limit and expectation.

**Result**: Truncating payoffs numerically converges to the true price.

**Finance Connection**: Monte Carlo code often clips extreme payoffs; MCT tells us the bias vanishes as the clip grows.

#### Worked Example – Fubini for Variance

### Example 30.1.8: Variance as Double Integral

**Setup**: Let H be a payoff with density f_H.

**Goal**: Express $\mathrm{Var}(H)$ as a double integral via Fubini.

**Solution**:
- Use $\mathrm{Var}(H) = \mathbb E[H^2] - (\mathbb E[H])^2$.
- Write $\mathbb E[H^2] = \int x^2 f_H(x) \mathrm dx$.
- $(\mathbb E[H])^2 = \int \int xy f_H(x) f_H(y) \mathrm dx \mathrm dy$.

**Result**: Fubini justifies swapping integrals in the second term.

**Finance Connection**: Variance swap payouts require accurate variance estimates. Desk quants integrate kernels over implied density surfaces.

#### Warning Box – ⚠️ When DCT Fails
If |X_n| is not dominated, limits may fail. Classic counterexample: $X_n = n \mathbf 1_{(0, 1/n)}$ on [0,1] with Lebesgue measure – integrals stay at 1 while pointwise limit is 0.


### Table 30.1: Measure Theory Theorems – Conditions & Applications

| Theorem | Key Conditions | Conclusion | Finance Application |
|---------|----------------|------------|---------------------|
| **Radon–Nikodym** | ν ≪ μ (σ-finite) | $\nu(A) = \int_A f \mathrm d\mu$ | Density process $Z_t = \frac{\mathrm d\mathbb Q}{\mathrm d\mathbb P}\big\rvert_{\mathcal F_t}$ in Girsanov (Ch 14) |
| **Hahn Decomposition** | λ signed measure | $\Omega = P \cup N$, $\lambda\geq 0$ on P | Breaks signed measures into pos/neg parts for R-N proof |
| **Conditional Expectation** | X ∈ L^1, sub-σ-algebra 𝒢 | $\mathbb E[X\mid\mathcal G]$ unique 𝒢-measurable | Pricing formula $V_t = \mathbb E^{\mathbb Q}[e^{-\int_t^T r \mathrm ds} H \mid \mathcal F_t]$ (Ch 4, 15) |
| **Tower Property** | 𝒣 ⊆ 𝒢 | $\mathbb E[\mathbb E[X\mid\mathcal G]\mid\mathcal H] = \mathbb E[X\mid\mathcal H]$ | Multi-period pricing, risk aggregation (Ch 26) |
| **Doob Convergence** | sup_n 𝔼[M_n^+] < ∞ | $M_n \to M_\infty$ a.s. | Discrete hedging → continuous limit (Ch 12) |
| **Uniform Integrability** | $\lim_{K\to\infty} \sup_n \mathbb E[\lvert X_n\rvert\mathbf 1_{\\{\lvert X_n\rvert \gt K\\}}] = 0$ | UI + X_n → X in prob ⇒ 𝔼[X_n] → 𝔼[X] | Ensures L^1 convergence of hedging gains |
| **Dominated Convergence** | $\lvert X_n\rvert \le Y$, Y ∈ L^1, X_n → X a.s. | 𝔼[X_n] → 𝔼[X] | Justify truncation limits in MC (Ch 16) |
| **Monotone Convergence** | $X_n \uparrow X$, $X_n \ge 0$ | 𝔼[X_n] ↑ 𝔼[X] | Increasing payoff sequences |
| **Fubini/Tonelli** | $\mathbb E[\lvert X\rvert] \lt \infty$ (Fubini); $X\ge0$ (Tonelli) | $\int \int f \mathrm d\mu \mathrm d\nu = \int \int f \mathrm d\nu \mathrm d\mu$ | Variance computations, nested integrals (Ch 24, 28) |

> **How to Use This Table**
> - **Verification workflow**: When proving convergence, check if domination or monotonicity applies. For measure changes, verify absolute continuity.
> - **Interview prep**: Memorize the "Key Conditions" column—interviewers love asking "When does Radon–Nikodym apply?" or "Why do we need UI for martingale convergence?"
> - **Desk reality**: Risk managers cite these theorems when validating model convergence (MC sample size, hedging frequency) or measure change validity (Girsanov, importance sampling).

### Section Summary – Measure Theory Extensions

> **Summary Box**
> - Hahn/Jordan decompositions tame signed measures en route to Radon–Nikodym (–, ).
> - Radon–Nikodym provides densities for measure changes (–).
> - Conditional expectations are orthogonal projections (–).
> - Martingale convergence hinges on uniform integrability (–).
> - Integration theorems justify interchanging limits in pricing algorithms (–).
>
> **Finance Applications**
> - Measure change in Girsanov (Ch 14), FTAP proofs (Ch 15).
> - Monte Carlo convergence diagnostics (Ch 16–17).
> - Hedging error limits (Ch 12) and variance swap pricing (Ch 24).
>
> **Common Pitfalls**
> - Ignoring absolute continuity; assuming UI without verifying tails; swapping limits without domination.


### Concept IDs Introduced
-  – Radon–Nikodym theorem statement.
-  – Probability density normalization under Radon–Nikodym.
-  – Equivalence of measures via positive densities.
-  – Conditional expectation as L^2 projection.
-  – Tower property of conditional expectation.
-  – Jensen’s inequality (conditional version).
-  – Doob martingale convergence theorem.
-  – Uniform integrability criterion.
-  – Backward martingale convergence and UI.
-  – Dominated convergence theorem.
-  – Monotone convergence and Fatou’s lemma.
-  – Fubini/Tonelli for stochastic integration.
-  – Hahn and Jordan decompositions for signed measures.
-  – Regular conditional probabilities and disintegration.


### Mini-Glossary
- **Radon–Nikodym Density**: Derivative $\frac{\mathrm d\nu}{\mathrm d\mu}$ representing how one measure reweights another; enables risk-neutral pricing (Ch 14).
- **Conditional Expectation**: Projection of X onto 𝒢-measurable variables; core of pricing and filtering (Ch 4, Ch 24).
- **Uniform Integrability**: Family of variables with controlled tails; ensures convergence of expectations (Ch 12).
- **Dominated Convergence**: Criterion for swapping limit and expectation; used in Monte Carlo error analysis (Ch 16).
- **Fubini’s Theorem**: Allows order of integration to change; critical in variance and Greeks computation (Ch 18, Ch 24).


<a id="302-functional-analysis-for-asset-pricing"></a>
## 30.2 Functional Analysis for Asset Pricing

> **Motivation Box** – Functional analysis gives us the geometry of pricing. We will draw pictures of cones, hyperplanes, and dual spaces to show how no-arbitrage becomes a separating hyperplane problem. Expect patient explanations and real trading metaphors.

> **Intuition Box** – 💡 Think of L^p spaces as high-dimensional rooms of payoffs, and pricing functionals as spotlights shining from the dual space. Hahn–Banach tells us we can extend a spotlight; separating hyperplanes tell us arbitrage-free cones can be illuminated from the right angle.

### 30.2.0 Roadmap
- Revisit L^p spaces and duality (–).
- Prove Hahn–Banach and interpret as pricing extension (–).
- Use separating hyperplanes to encode no-arbitrage (–).
- Discuss weak topologies and closures for NFLVR (–).
- Present Kreps–Yan and outline FTAP (–).


### 30.2.1 Banach Spaces & L^p Geometry

#### Motivation
We price contingent claims by applying bounded linear functionals, so we need to know our domain is a Banach space and how duals look.

#### Intuition
Completeness means limits of acceptable payoffs remain acceptable. Dual spaces describe pricing measures.

#### Formal Highlights
- L^p is complete for $1 \le p \le \infty$ .
- Duality: $(L^p)^* \cong L^q$ for $1 \lt p \lt \infty$. 
- L^2 is Hilbert, enabling orthogonal decompositions .

#### Worked Example – Inner Product for Call Option

### Example 30.2.1: L^2 Inner Product of Payoffs

**Setup**: Payoffs H_1 = (S_T - 100)^+, H_2 = (120 - S_T)^+ under Black–Scholes with S_0 = 100, $r = 5\\%$, $\sigma = 20\\%$, T=1.

**Goal**: Compute $\langle H_1, H_2 \rangle = \mathbb E^{\mathbb Q}[H_1 H_2]$.

**Solution Sketch**:
- Simulate or compute analytically using joint distribution of $S_T$.
- The product is non-zero only when $S_T \in (100, 120)$.
- Evaluate $\langle H_1, H_2 \rangle = \int_{100}^{120} (s-100)(120-s) f_{S_T}(s) \mathrm ds$, where $f_{S_T}$ is the lognormal density of $S_T$ under $\mathbb Q$. The integrand is bounded by $(20/2)^2 = 100$ on the support, so $\langle H_1, H_2 \rangle$ lives on the order of tens; the precise number depends on $f_{S_T}$ (compute by quadrature or Monte Carlo).

**Interpretation**: Shows how payoff co-movements live in L^2.

**Finance Connection**: Covariance of payoffs feeds into variance-optimal hedging (Ch 12).

#### Example – L^2 Norm of Payoff

### Example 30.2.2: Computing $\lVert H_1 \rVert_2$

Using the same parameters, $\lVert H_1 \rVert_2 = \sqrt{\mathbb E^{\mathbb Q}[H_1^2]}$, computed either by quadrature against the lognormal density $f_{S_T}$ or by Monte Carlo. The square $\mathbb E^{\mathbb Q}[H_1^2]$ controls the variance term in Monte Carlo error analysis: $\mathrm{Var}(H_1) = \mathbb E[H_1^2] - (\mathbb E[H_1])^2$, so a quote of $\lVert H_1 \rVert_2$ is essentially a quote of the simulation budget needed for a target standard error.

#### Finance Connection
🏦 **Finance Application (Ch 15)**: Pricing functionals are elements of the dual space L^q. Desk reality: calibrating state-price densities requires understanding payoff geometry; analysts approximate $\Lambda(H) = \int H f \mathrm d\mathbb Q$ with f ∈ L^q.


### 30.2.2 Hahn–Banach – Extending Pricing Functionals

#### Motivation
We can price vanilla options on a subspace of payoffs. Hahn–Banach says we can extend this pricing rule to exotic payoffs without violating consistency.

#### Intuition
Imagine pricing known instruments forms a plane. Hahn–Banach extends the pricing plane to the entire payoff room while keeping the slope (norm) unchanged.

> ### Theorem 30.2.1 (Hahn–Banach Extension)
>
> **Motivation**: Guarantees consistent pricing of new claims in incomplete markets.
>
> **Statement**: Let X be a real normed space, $M \subset X$ a subspace, and Λ_0 : M -> ℝ bounded linear. Then there exists a bounded linear $\Lambda : X \to \mathbb R$ extending Λ_0 with $\lVert \Lambda \rVert = \lVert \Lambda_0 \rVert$. 
>
> **Intuition**: No matter how we price traded assets, we can extend the pricing rule to all payoffs without increasing arbitrage risk.
>
> **Proof Strategy**: Extend the pricing map in one extra direction at a time while keeping the operator norm intact. If the process could get stuck, Zorn's lemma produces a maximal extension, which must already live on the whole space because any remaining vector would create a contradiction with maximality.
>
> **Proof** (Detailed Construction):
>
> *Step 1 (One-dimensional extension)*: Suppose $M \subsetneq X$. Pick $x_0 \in X \setminus M$ and let $M_1 = \mathrm{span}\\{M, x_0\\}$. We will extend Λ_0 to $\Lambda_1 : M_1 \to \mathbb R$ with $\lVert \Lambda_1 \rVert = \lVert \Lambda_0 \rVert$.
>
> Every element of M_1 has the form y + t x_0 for unique y ∈ M, $t \in \mathbb R$. Define

> $$
> \Lambda_1(y + t x_0) = \Lambda_0(y) + t \alpha,
> $$

> where $\alpha \in \mathbb R$ is to be chosen. Linearity holds by construction.
>
> *Step 2 (Norm control)*: We need

> $$
> |\Lambda_1(y + t x_0)| \le \lVert \Lambda_0 \rVert \cdot \lVert y + t x_0 \rVert.
> $$

> For $t \neq 0$, this becomes

> $$
> \Big| \Lambda_0(y) + t \alpha \Big| \le \lVert \Lambda_0 \rVert \cdot \lVert y + t x_0 \rVert.
> $$

> Dividing by |t| and setting z = y/t, we need

> $$
> |\Lambda_0(z) + \alpha| \le \lVert \Lambda_0 \rVert \cdot \lVert z \pm x_0 \rVert,
> $$

> for all z ∈ M (taking t > 0 and t < 0 separately).
>
> Step 3 (Choosing α): Rearrange inequalities:

> $$
> \Lambda_0(z) - \lVert \Lambda_0 \rVert \cdot \lVert z + x_0 \rVert \le \alpha \le -\Lambda_0(z) + \lVert \Lambda_0 \rVert \cdot \lVert z - x_0 \rVert.
> $$

> Such an α exists if

> $$
> \sup_{z \in M} \Big[ \Lambda_0(z) - \lVert \Lambda_0 \rVert \cdot \lVert z + x_0 \rVert \Big] \le \inf_{w \in M} \Big[ -\Lambda_0(w) + \lVert \Lambda_0 \rVert \cdot \lVert w - x_0 \rVert \Big].
> $$

> By triangle inequality and properties of Λ_0, this holds. Pick any α in the feasible interval.
>
> *Step 4 (Iteration via Zorn's lemma)*: Consider the family $\mathcal E$ of all extensions of Λ_0 to intermediate subspaces $M \subseteq N \subseteq X$ with norm $\le \lVert \Lambda_0 \rVert$. Partially order by extension: $(\Lambda', N') \le (\Lambda'', N'')$ if $N' \subseteq N''$ and $\Lambda''|_{N'} = \Lambda'$.
>
> Any chain in $\mathcal E$ has an upper bound (union of domains, patchwork of functionals). By Zorn's lemma, there exists a maximal element $(\tilde{\Lambda}, \tilde{N})$.
>
> Step 5 (Maximality implies $\tilde{N} = X$): If $\tilde{N} \subsetneq X$, Step 1 produces a strict extension, contradicting maximality. Hence $\tilde{N} = X$.
>
> *Step 6 (Norm preservation)*: By construction at each step, $\lVert \tilde{\Lambda} \rVert = \lVert \Lambda_0 \rVert$. ∎
>
> **Intuition Recap**: The proof is a "gradual spotlight" process: extend one direction at a time, control the norm, and use Zorn to handle uncountably many steps. Thinking of the proof as "gradually shining a spotlight across the entire payoff room" keeps the set-theoretic machinery friendly.
>
> **Remarks**:
> - The choice of α is non-unique, leading to multiple extensions. This reflects incomplete market pricing: many risk-neutral measures can coexist.
> - The norm preservation $\lVert \Lambda \rVert = \lVert \Lambda_0 \rVert$ ensures no arbitrage is introduced by the extension.
> - Hahn–Banach guarantees extension and norm control but does not ensure the extension is positive; additional assumptions (e.g., dominated extensions/sublinear functionals) are used to preserve positivity.
> - In practice, we often use Hahn–Banach with a sublinear functional (dominated extension), giving finer control.
>
> **Finance Connection**: 🏦 (Ch 15) If we know static prices for vanillas, Hahn–Banach ensures there is at least one linear functional pricing any exotic consistently. Model risk teams check that different extensions produce prices within bid-ask bounds.

#### Worked Example – Extending Prices in Binomial Tree

### Example 30.2.3: Extend Pricing Functional in 3-State Model

**Setup**: Consider a single-period model with three states $\Omega = \\{\omega_1, \omega_2, \omega_3\\}$. Two traded assets:
- Bond: B_0 = 1, B_1 = 1.05 in all states.
- Stock: S_0 = 100, $S_1(\omega_1) = 120$, $S_1(\omega_2) = 100$, $S_1(\omega_3) = 80$.

Any risk-neutral measure ℚ in this one-period model is a probability vector `(q_1,q_2,q_3)` satisfying:
1. `q_1+q_2+q_3 = 1`, $q_i \ge 0$,
2. $\mathbb E^{\mathbb Q}[S_1] = S_0 B_1 = 105$ (discounted stock is a martingale).

Let $M = \mathrm{span}\\{B_1, S_1\\}$ be the space of replicable payoffs. Define Λ_0 : M -> ℝ by

$$
\Lambda_0(a B_1 + b S_1) = a B_0 + b S_0 = a + 100b.
$$

**Goal**: Price an exotic barrier option $H = \mathbf 1_{\\{S_1 \ge 110\\}} \cdot (S_1 - 100)$, which pays off only if stock exceeds 110. This payoff is **not** in M (cannot be replicated by stock and bond alone in this 3-state model).

**Solution**:

Step 1 (Verify Λ_0 is well-defined): For any $X \in M$ of the form `X = aB_1 + bS_1`,

$$
\frac{1}{B_1}\mathbb E^{\mathbb Q}[X]
= \frac{1}{1.05}\Big(a\mathbb E^{\mathbb Q}[B_1] + b\mathbb E^{\mathbb Q}[S_1]\Big)
= \frac{1}{1.05}\big(a\cdot 1.05 + b\cdot 105\big)
= a + 100b
= \Lambda_0(X),
$$

so Λ_0 matches risk-neutral pricing on the traded span and is independent of which admissible ℚ you pick.

One admissible choice (not unique) is $\mathbb Q=(0.50,0.25,0.25)$, since

$$
\mathbb E^{\mathbb Q}[S_1] = 0.5 \cdot 120 + 0.25 \cdot 100 + 0.25 \cdot 80 = 105 = S_0 \cdot 1.05. \checkmark
$$

*Step 2 (Operator norm note)*: Endow payoffs with the sup norm $\lVert X \rVert_\infty = \sup_\omega |X(\omega)|$. Then Λ_0 is continuous on M and its operator norm is

$$
\lVert \Lambda_0 \rVert = \sup_{\lVert X \rVert_\infty = 1} |\Lambda_0(X)|.
$$

*Step 3 (Apply Hahn–Banach)*: Extend Λ_0 to $\Lambda : M \oplus \mathrm{span}\\{H\\} \to \mathbb R$. The exotic payoff is

$$
H(\omega_1) = 20, H(\omega_2) = 0, H(\omega_3) = 0.
$$

By Hahn–Banach, **at least one** norm-preserving linear extension exists. Different choices of the admissible martingale measure $\mathbb Q$ give different extensions; for instance the choice $\mathbb Q = (0.50, 0.25, 0.25)$ from Step 1 yields

$$
\Lambda(H) = \frac{1}{1.05} \mathbb E^{\mathbb Q}[H] = \frac{1}{1.05}(0.5 \cdot 20) = \frac{10}{1.05} \approx 9.52.
$$

Note that 9.52 is **not** the unique norm-preserving extension — every other admissible $\mathbb Q$ gives another valid Hahn–Banach extension; that is exactly the source of the price interval in Step 4.

*Step 4 (Compute the no-arbitrage price interval)*: Since the market is incomplete (3 states, 2 traded assets), there are infinitely many admissible martingale measures. Here we can compute the tight bounds explicitly.

Let $\mathbb Q=(q_1,q_2,q_3)$ with $q_i\ge 0$, `q_1+q_2+q_3=1`, and `120q_1 + 100q_2 + 80q_3 = 105`. Solving gives

$$
q_1 - q_3 = 0.25,\qquad q_2 = 0.75 - 2q_3,\qquad q_3 \in [0, 0.375].
$$

So $q_1 \in [0.25, 0.625]$ and therefore

$$
\Lambda(H)
= \frac{1}{1.05}\mathbb E^{\mathbb Q}[H]
= \frac{20q_1}{1.05}
\in \Big[\frac{20\cdot 0.25}{1.05}, \frac{20\cdot 0.625}{1.05}\Big]
= [4.76, 11.90] \quad (\text{approx}).
$$

**Result**: Hahn–Banach guarantees extensions exist; this finite-state computation shows the tight no-arbitrage price interval is approximately `[4.76, 11.90]`.

**Interpretation**: In incomplete markets, the “price of a non-replicable payoff” is a set, not a number; the interval width reflects missing hedges/instruments.

**Desk Reality**: Extra constraints (vanilla option quotes, bid/ask, liquidity) shrink this interval by restricting the admissible set of ℚ.

#### Example – Non-Uniqueness in Incomplete Markets

### Example 30.2.4: Variance Swap Pricing Bounds in Heston Model

**Setup**: Consider a Heston stochastic volatility model where the stock S_t and variance v_t evolve under ℙ as:

$$
\begin{cases}
\mathrm dS_t = \mu S_t \mathrm dt + \sqrt{v_t} S_t \mathrm dW_t^S, \\
\mathrm dv_t = \kappa(\theta - v_t) \mathrm dt + \sigma_v \sqrt{v_t} \mathrm dW_t^v, \\
\mathrm dW_t^S \cdot \mathrm dW_t^v = \rho \mathrm dt.
\end{cases}
$$

The market is incomplete: only S_t is traded, so variance risk v_t is unhedgeable. We can trade in stock and bond, but not in variance directly.

**Goal**: Compute the no-arbitrage price interval for a variance swap with payoff

$$
H = \int_0^T v_t \mathrm dt - K_{\text{var}} \cdot T,
$$

where $K_{\text{var}}$ is the strike.

**Solution**:

*Step 1 (Set of EMMs)*: Any equivalent martingale measure ℚ must satisfy:

$$
\mathrm dS_t = r S_t \mathrm dt + \sqrt{v_t} S_t \mathrm dW_t^{S, \mathbb Q}.
$$

But the drift of v_t can be adjusted by a **variance risk premium** $\lambda(v_t, t)$:

$$
\mathrm dv_t = [\kappa(\theta - v_t) - \lambda(v_t, t)] \mathrm dt + \sigma_v \sqrt{v_t} \mathrm dW_t^{v, \mathbb Q}.
$$

Different choices of λ yield different EMMs, all of which correctly price the stock.

*Step 2 (Super-hedging bound)*: The maximal price is achieved by the EMM that maximizes $\mathbb E^{\mathbb Q}[H]$. Consider $\lambda = -\sigma_v \sqrt{v_t}$ (maximal upward drift for variance). Then

$$
\mathbb E^{\mathbb Q_{\max}}[v_t] \ge \mathbb E^{\mathbb P}[v_t].
$$

Compute

$$
\overline{\pi} = e^{-rT} \sup_{\mathbb Q \in \mathcal M} \mathbb E^{\mathbb Q}[H].
$$

*Step 3 (Sub-hedging bound)*: The minimal price is achieved by the EMM that minimizes $\mathbb E^{\mathbb Q}[H]$. Consider $\lambda = +\sigma_v \sqrt{v_t}$ (maximal downward drift). Then

$$
\underline{\pi} = e^{-rT} \inf_{\mathbb Q \in \mathcal M} \mathbb E^{\mathbb Q}[H].
$$

*Step 4 (Numerical example)*: Take parameters v_0 = 0.04, $\kappa = 2$, $\theta = 0.04$, $\sigma_v = 0.3$, $\rho = -0.7$, T = 1, r = 0.03. Monte Carlo simulation with 100,000 paths gives:

- Under ℙ (no adjustment): $\mathbb E^{\mathbb P}[\int_0^1 v_t \mathrm dt] \approx 0.040$.
- Under $\mathbb Q_{\max}$ ($\lambda = -\sigma_v \sqrt{v_t}$): $\mathbb E^{\mathbb Q_{\max}}[\int_0^1 v_t \mathrm dt] \approx 0.055$.
- Under $\mathbb Q_{\min}$ ($\lambda = +\sigma_v \sqrt{v_t}$): $\mathbb E^{\mathbb Q_{\min}}[\int_0^1 v_t \mathrm dt] \approx 0.032$.

For a variance strike $K_{\text{var}} = 0.040$, the price interval is:

$$
[\underline{\pi}, \overline{\pi}] = e^{-0.03} \cdot [(0.032 - 0.040) \cdot 1, (0.055 - 0.040) \cdot 1] = [-0.0078, 0.0146].
$$

**Result**: The no-arbitrage price of the variance swap lies in [-0.0078, 0.0146]. A dealer quoting outside this range creates arbitrage.

**Interpretation**: The width of the interval $\overline{\pi} - \underline{\pi} \approx 0.022$ reflects the unhedgeable variance risk. Market convention sets the fair strike $K_{\text{var}}$ such that the contract has zero value at inception, typically by choosing a mid-market EMM.

**Desk Reality**: XVA desks compute these bounds using **dual optimization**: maximize/minimize over the set of EMMs subject to calibration constraints (e.g., matching vanilla option prices). Regulators demand proof that desk prices stay within no-arbitrage bounds; breaches trigger capital add-ons.

**Model Risk Workflow**:

1. Calibrate baseline Heston model to vanilla options → determines $v_0, \kappa, \theta, \sigma_v, \rho$ under a chosen $\mathbb Q_0$.
2. Vary variance risk premium λ within reasonable bounds → generates set 𝓜 of EMMs.
3. Optimize payoff expectation over 𝓜 → obtains $[\underline{\pi}, \overline{\pi}]$.
4. Quote bid = $\underline{\pi}$, offer = $\overline{\pi}$, mid = $(\underline{\pi} + \overline{\pi})/2$.

**Finance Connection**: This example illustrates  (non-uniqueness) and  (incomplete market pricing intervals). Chapter 28 discusses similar calculations for CVA and FVA.


### 30.2.3 Separating Hyperplane – Geometry of No-Arbitrage

#### Motivation
No-arbitrage means the attainable cone K does not intersect strictly positive claims. The separating hyperplane theorem provides the pricing functional.

> ### Theorem 30.2.2 (Separating Hyperplane)
>
> **Motivation**: Gives us state-price vectors as normals to supporting hyperplanes.
>
> **Statement**: If C and D are non-empty, disjoint, convex subsets of a normed space with C open, then there exists a non-zero continuous linear functional Λ and scalar α such that $\Lambda(x) \lt \alpha \le \Lambda(y)$ for all x ∈ C, y ∈ D. 
>
> **Finance Connection**: 🏦 (Ch 15) Let $C = K - L_{++}^\infty$. Separation produces $\Lambda\ge0$ such that $\Lambda(K) \le 0$ and Λ is positive on positive claims: a candidate pricing measure.

#### Visual Diagram (alt-text: 2D cone and separating line)

```
 payoff_2 ↑
           \
            \        • normal = state price vector
             \_______|______→ payoff_1
                     |
```

Axes: horizontal = payoff_1, vertical = payoff_2. The shaded cone K denotes attainable payoffs; the separating hyperplane’s normal is the state price vector.

#### Example – 2D Arbitrage Check

### Example 30.2.5: Arbitrage vs No-Arbitrage in 2D

**Setup**: Two states; cone K generated by vectors (1,0) and (-1,2).

**Goal**: Determine if K intersects positive orthant.

**Solution**:
- Solve for a(1,0)+b(-1,2) = (x,y) with $x,y\ge0$.
- Conditions: $x = a-b \ge 0$, $y = 2b \ge 0$, $a,b \ge 0$.
- Take b>0; set a = b ⇒ x=0, y=2b>0. Intersection occurs ⇒ arbitrage.

**Result**: Arbitrage present; no separating hyperplane.

**Finance Connection**: This toy illustrates how to detect arbitrage via linear programming.

#### Example – Separating Functional in Discrete Model

### Example 30.2.6: State Price Vector

**Setup**: Discrete model with payoffs (1,1) (bond) and (1.1,0.9) (stock). No arbitrage.

**Goal**: Find separating hyperplane.

**Solution**:
- Solve p = (p_1, p_2) with p_1, p_2 > 0 such that $p \cdot (1,1) = 1$ and $p \cdot (1.1,0.9) = S_0/B_0$. For example, taking S_0/B_0 = 1 yields p_1 + p_2 = 1 and 1.1 p_1 + 0.9 p_2 = 1, giving p_1 = 0.5, p_2 = 0.5. Different S_0/B_0 values lead to different state prices.

**Result**: p defines pricing functional $\Lambda(x_1,x_2) = p_1 x_1 + p_2 x_2$ .

**Desk Reality**: State price vectors correspond to Arrow–Debreu prices in Chapter 11.


### 30.2.4 Weak Topologies & Closedness

#### Motivation
NFLVR (No Free Lunch with Vanishing Risk) requires closures in weaker topologies. Understanding weak and weak* topologies ensures we separate cones correctly.

#### Key Points
- Weak topology $\sigma(X,X^*)$ defined by convergence under all linear functionals .
- Convex sets closed in norm are also weakly closed.
- Banach–Alaoglu: unit ball in dual space is weak*-compact .
- In $L^\infty$, weak* compactness supports existence of pricing measures.

#### Finance Connection
🏦 **Finance Application (Ch 15)**: NFLVR uses closures in L^0 topology. Desk reality: when stress-testing portfolios, quants consider sequences of almost-arbitrage trades; weak closures catch these sequences before they manifest as real arbitrage.


### 30.2.5 Kreps–Yan Theorem

#### Motivation
We need to move from simple no-arbitrage to the stronger NFLVR condition that bridges to equivalent martingale measures.

> ### Theorem 30.2.3 (Kreps–Yan)
>
> **Motivation**: Connects absence of free lunches to separating functionals in L^0.
>
> **Statement**: Let K be a convex cone in $L^\infty$ containing $-L_+^\infty$. If the closure of K in `L^0` intersects `L^0_{++}` only at 0, then there exists $\mathbb Q \sim \mathbb P$ such that $\mathbb E^{\mathbb Q}[X] \le 0$ for all $X \in K$. 
>
> **Intuition**: If you cannot approximate a risk-free profit, an equivalent pricing measure exists.
>
> **Finance Connection**: 🏦 (Ch 15) This theorem is a pillar of the FTAP. Desk reality: risk departments rely on NFLVR to argue no arbitrage opportunities remain after accounting for transaction costs.


### 30.2.6 Application to the Fundamental Theorem of Asset Pricing

#### Motivation
Combine Hahn–Banach, separating hyperplanes, and Kreps–Yan to derive the FTAP statements (–). This is the "aha moment" where abstract functional analysis becomes the rigorous foundation for derivatives pricing.

#### The Big Picture: From No-Arbitrage to Martingale Measures

Let's pause to see how everything connects. We start with an economic intuition—"can't make money from nothing"—and end with a mathematical object—the risk-neutral measure ℚ. Here's the roadmap:

1. **Economic assumption**: NFLVR (no free lunch with vanishing risk) formalizes "no arbitrage after accounting for limits."
2. **Geometric translation**: NFLVR ⟺ the cone of attainable claims K doesn't intersect strictly positive claims (after closure in the right topology).
3. **Functional analysis tool**: Separating hyperplane theorem ⟹ existence of a positive linear functional Λ that "prices" claims.
4. **Measure theory translation**: This functional corresponds to an equivalent probability measure ℚ ~ ℙ.
5. **Martingale property**: Under ℚ, discounted asset prices become (local) martingales, enabling risk-neutral pricing.

Now let's make each step rigorous.

#### FTAP Proof Architecture – Flowchart

```
┌─────────────────────────────────────────────────────────────────┐
│ Starting Point: Market Model with Price Process S_t            │
│ Question: When can we price claims via E^Q[discounted payoff]? │
└───────────────────────┬─────────────────────────────────────────┘
                        │
                        ▼
         ┌──────────────────────────────┐
         │  Assume: NFLVR Condition     │
         │  (No Free Lunch with         │
         │   Vanishing Risk)            │
         └──────────┬───────────────────┘
                    │
                    ▼
    ┌────────────────────────────────────────┐
    │ Step 1: Geometric Setup                │
    │ Define cone K = attainable claims      │
    │ via trading strategies                 │
    │ (self-financing, admissible)           │
    └────────────┬───────────────────────────┘
                 │
                 ▼
    ┌────────────────────────────────────────┐
    │ Step 2: Closure in L^0 Topology        │
    │ Form C = closure of (K - L^∞_+)       │
    │ NFLVR ⟹ C ∩ L^0_{++} = ∅             │
    │ (can't approximate free lunch)         │
    └────────────┬───────────────────────────┘
                 │
                 ▼
    ┌────────────────────────────────────────┐
    │ Step 3: Apply Kreps–Yan Theorem        │
    │ Separating hyperplane exists:          │
    │ ∃ continuous linear Λ ≥ 0 such that   │
    │   Λ(x) ≤ 0  ∀x ∈ K                    │
    │   Λ(y) > 0  ∀y ∈ L^0_{++}            │
    └────────────┬───────────────────────────┘
                 │
                 ▼
    ┌────────────────────────────────────────┐
    │ Step 4: Λ is a Probability Measure     │
    │ Via Riesz representation, Λ(X) = E^Q[X]│
    │ for some probability Q ~ P             │
    │ (equivalent means Q and P mutually     │
    │  absolutely continuous)                │
    └────────────┬───────────────────────────┘
                 │
                 ▼
    ┌────────────────────────────────────────┐
    │ Step 5: Discounted Prices are Q-       │
    │         Martingales (or σ-martingales) │
    │ For any admissible strategy, the gains│
    │ process satisfies E^Q[G_t|F_s] = G_s   │
    │ ⟹ S_t/B_t is Q-martingale            │
    └────────────┬───────────────────────────┘
                 │
                 ▼
         ┌──────────────────────────────────┐
         │ Conclusion: FTAP Statement        │
         │ NFLVR ⟺ ∃Q ~ P such that         │
         │ discounted prices are Q-          │
         │ σ-martingales (Delbaen–           │
         │ Schachermayer 1998).              │
         │ For locally bounded S, "σ-mart"  │
         │ collapses to "local martingale". │
         │                                   │
         │ Complete Market ⟺ Q unique       │
         │ Incomplete ⟺ multiple Q          │
         └───────────────────────────────────┘
```

> **Pedagogical Note**: This flowchart is your mental map. When someone asks "Why does no-arbitrage imply a risk-neutral measure?", trace this diagram top-to-bottom. Each arrow is a theorem: Kreps–Yan (step 3), Riesz representation (step 4), martingale property from admissibility (step 5). Desk quants keep this architecture in mind when validating new models—if NFLVR breaks, the whole edifice collapses.

#### Detailed Outline

**Step 1: Define the Attainable Cone**
Let K be the set of terminal values achievable by self-financing strategies starting with zero capital:

$$
K = \left\\{ \int_0^T \phi_t \mathrm dS_t : \phi \text{ predictable, admissible} \right\\}.
$$

"Admissible" means the strategy doesn't produce arbitrage (e.g., value process bounded from below, ensuring no doubling strategies). 

**Step 2: NFLVR and Closure**
NFLVR (stronger than simple no-arbitrage) asserts:

$$
\text{closure of } (K - L_+^\infty) \cap L^0_{++} = \emptyset,
$$

where closure is in L^0 topology (convergence in probability). Intuitively: you can't approximate a free lunch by a sequence of admissible trades.

**Step 3: Kreps–Yan Separation**
Working inside the Banach space $L^\infty$, the Kreps–Yan theorem (a Hahn–Banach-type separation argument; see §30.2.5) yields a **strictly positive** continuous linear functional $\Lambda \in (L^\infty)^*$ — equivalently, an element $Z \in L^1_+$ with $\mathbb P(Z \gt 0) = 1$ — such that

$$
\Lambda(X) = \mathbb E^{\mathbb P}[Z X] \le 0 \quad \forall X \in C, \qquad \Lambda(Y) \gt 0 \quad \forall Y \in L^\infty_+ \setminus \\{0\\}.
$$

Here $C = \overline{K - L^\infty_+}$ (closure in the topology required for NFLVR; in the Delbaen–Schachermayer formulation this is the Fatou closure / weak-$\ast$ closure). NFLVR is the geometric input that lets the separation produce a *strictly* positive functional, which is what gives equivalence of $\mathbb Q$ and $\mathbb P$.

**Step 4: Construct ℚ**
Interpreting Λ as a positive, countably additive linear functional on $L^\infty$, the Daniell–Stone/Riesz representation yields a (σ-additive) probability measure ℚ ~ ℙ with

$$
\Lambda(X) = \mathbb E^{\mathbb Q}[X] \forall X \in L^\infty.
$$

Equivalence ℚ ~ ℙ follows from $\Lambda \gt 0$ on L^0_++. 

**Step 5: Martingale Property**
For any admissible self-financing strategy φ, the value process $V_t = V_0 + \int_0^t \phi_s \mathrm dS_s$ satisfies $\mathbb E^{\mathbb Q}[V_T] \le V_0$ (because gains are in K and $\Lambda(K)\le 0$). Varying φ shows that the discounted price $S_t/B_t$ is a $\mathbb Q$-**σ-martingale** (Delbaen–Schachermayer 1998). When $S$ is locally bounded, the σ-martingale collapses to a local martingale; when discounted prices are also UI on $[0,T]$, it is a true martingale.

**Complete vs Incomplete Markets**
- **Complete**: Every contingent claim can be replicated by trading in S. Then ℚ is unique (unique separating hyperplane). 
- **Incomplete**: Some claims not replicable. Then infinitely many ℚ exist, leading to bid-ask price intervals $[\underline{\pi}, \overline{\pi}]$. 

#### Worked Example – Complete Market

### Example 30.2.7: Unique Martingale Measure

**Setup**: Black–Scholes model. Payoffs spanned by stock and bond.

**Goal**: Show uniqueness of ℚ.

**Solution**:
- The drift-matching condition $\mathbb E^{\mathbb Q}[S_T/B_T] = S_0/B_0$ pins down the *Brownian* drift change (Girsanov with $\theta = (\mu - r)/\sigma$).
- Uniqueness, however, is a *filtration* fact: the underlying probability space carries a single Brownian driver $W$, and the **martingale representation theorem** (§30.3.7) says every $L^2$-martingale on the Brownian filtration is a stochastic integral against $W$. So once you fix the law of $W$ under $\mathbb Q$, the measure $\mathbb Q$ is determined on $\mathcal F_T$.

**Result**: Completeness of the Black–Scholes market $\Leftrightarrow$ uniqueness of the equivalent martingale measure (one-to-one correspondence with martingale representation under the Brownian filtration).

#### Worked Example – Incomplete Market Pricing Interval

### Example 30.2.8: Range of Prices in Stochastic Volatility Model

**Setup**: Heston model with unhedgeable volatility risk.

**Goal**: Compute super- and sub-hedging prices for variance swap.

**Solution Sketch**:
- Define K as attainable claims via trading in stock and bond.
- Apply dual formulation: $\underline{\pi} = \inf_{\mathbb Q\in\mathcal M} e^{-rT}\mathbb E^{\mathbb Q}[H]$ (sub-hedging / lower bound), $\overline{\pi} = \sup_{\mathbb Q\in\mathcal M} e^{-rT}\mathbb E^{\mathbb Q}[H]$ (super-hedging / upper bound).
- Set obtained via optimization over 𝓜, the set of EMMs.

**Result**: Price interval reflects non-uniqueness of separating hyperplanes.

**Desk Reality**: Traders quote bid-ask spreads reflecting this range; risk control ensures strategies stay within NFLVR boundaries.

#### Finance Connection
🏦 **Finance Application (Ch 15)**: FTAP states no arbitrage $\Rightarrow$ existence of ℚ making discounted prices martingales. Desk reality: verifying no-arbitrage in models before deployment uses these functional analytic tools.


### Summary – Functional Analysis Toolkit

> **Summary Box**
> - L^p geometry and duality frame payoffs and prices (–).
> - Hahn–Banach extends pricing to new instruments (–).
> - Separating hyperplanes encode no-arbitrage geometrically (–).
> - Weak topologies and Kreps–Yan link NFLVR to equivalent measures (–).
> - FTAP emerges from these pieces (–).
>
> **Finance Applications**
> - FTAP proofs (Ch 15), calibration constraints (Ch 18), valuation adjustments (Ch 28).
>
> **Common Pitfalls**
> - Forgetting that Hahn–Banach does not ensure positivity; ignoring topology choice in closures; assuming uniqueness of EMM in incomplete markets.


### Concept IDs Introduced
-  – Completeness of L^p spaces.
-  – Duality (L^p)^* = L^q.
-  – Hilbert structure of L^2.
-  – Hahn–Banach extension theorem.
-  – Non-uniqueness of extensions in incomplete markets.
-  – Norm-preserving pricing extensions.
-  – Separating hyperplane theorem.
-  – State price vector construction.
-  – Arbitrage detection via geometric separation.
-  – Weak topology $\sigma(X,X^*)$.
-  – Banach–Alaoglu weak* compactness.
-  – Weak closures of convex cones.
-  – Kreps–Yan theorem.
-  – NFLVR formulation in L^0.
-  – Existence of separating measure from Kreps–Yan.
-  – FTAP discrete-time outline.
-  – Complete markets ⇔ unique martingale measure.
-  – Incomplete markets ⇒ pricing interval via dual measures.


### Mini-Glossary
- **Hahn–Banach Extension**: Extends linear pricing from traded assets to all claims while preserving norm (Ch 15).
- **Separating Hyperplane**: Linear functional distinguishing attainable claims from arbitrage opportunities (Ch 15).
- **Weak Topology**: Convergence tested via pricing functionals; crucial for NFLVR (Ch 15, Ch 28).
- **Kreps–Yan Theorem**: Links absence of free lunches to existence of equivalent pricing measures (Ch 15).
- **Equivalent Martingale Measure (EMM)**: Probability measure making discounted prices martingales; produced via functional analysis (Ch 11–15).


<a id="303-local-martingales--semimartingales"></a>
## 30.3 Local Martingales & Semimartingales

> **Motivation Box** – Not every process that “looks” fair is a martingale. We will gently distinguish martingales, local martingales, and semimartingales, keeping an eye on hedging interpretation and risk management.

> **Process Hierarchy Diagram (alt-text: nested sets)**
>
> ```
> finite variation ⊂ semimartingale ⊃ local martingale ⊃ martingale
>                               ⬑ all integrators for Itô calculus live here
> ```

### 30.3.0 Roadmap
- Define local martingales and show when they become true martingales (–).
- Introduce semimartingales and canonical decomposition (–).
- Present Doob–Meyer, quadratic variation, integration rules, inequalities, and representation theorems.


<a id="3031-local-martingales"></a>
### 30.3.1 Local Martingales

#### Motivation
Local martingales capture processes that are martingales up to stopping times. Density processes in Girsanov are classic examples.

#### Intuition
Think of a game that remains fair until your fortune hits a barrier; if you stop before the barrier, expected gain stays zero. 

#### Formal Definition

> **Definition 30.3.1 (Local Martingale)** – An adapted càdlàg process $M$ with $M_0 \in L^1$ is a **local martingale** if there exists a sequence of stopping times $\tau_n \uparrow \infty$ a.s. such that each stopped process $M^{\tau_n}_t := M_{t \wedge \tau_n}$ is a uniformly integrable martingale. The sequence $(\tau_n)$ is called a **localizing sequence**.

#### Example – Stochastic Exponential

### Example 30.3.1: When `ℰ(cW)` Is Not a Martingale

**Setup**: Let $M_t = \exp\big(c W_t - \tfrac{1}{2} c^2 t\big)$.

**Goal**: Determine for which c the process is a true martingale.

**Solution**:
- Novikov condition (general form): $\mathbb E\big[\exp\big(\tfrac{1}{2} \int_0^t \theta_s^2 \mathrm ds\big)\big] \lt \infty$ ensures $\mathcal E(-\int_0^t \theta_s \mathrm dW_s)$ is a true martingale. For constant $\theta_s \equiv c$, this quantity equals $\exp(\tfrac{1}{2} c^2 t)$, hence the condition holds trivially for all c.
- Consequently, $\mathbb E[M_t] = 1$ for all t, and M is a (true) martingale in the constant-c case.
- In contrast, for stochastic or time-varying θ that fails Novikov/Kazamaki, $\mathcal E\big(\int \theta \mathrm dW\big)$ can be a **strict local martingale** (see the Bessel example below).

**Interpretation**: Exponentials of Brownian motion with heavy drifts may only be local martingales.

**Finance Connection**: Checking Novikov prevents using density processes that explode (Ch 14).

#### Example – Strict Local Martingale

### Example 30.3.2: Reciprocal 3D Bessel

**Setup**: Let R_t be 3D Bessel; define M_t = 1/R_t.

**Goal**: Show M is local but not true martingale.

**Solution Sketch**:
- Use Itô’s formula to show M_t solves SDE with local martingale component.
- $\mathbb E[M_t] \lt M_0$ for t>0, so not martingale.

**Finance Connection**: When the discounted price $S_t/B_t$ is a strict local martingale (not a true martingale) under $\mathbb Q$, it is a **supermartingale**, so $\mathbb E^{\mathbb Q}[S_T/B_T \mid \mathcal F_t] \lt S_t/B_t$ — the *current price exceeds the discounted fundamental value*. This gap is the **bubble** (Cox–Hobson, Jarrow–Protter–Shimbo). Interview alert!

#### Conditions for True Martingale
- Bounded local martingale ⇒ martingale. 
- Uniform integrability is sufficient .
- Novikov/Kazamaki conditions for exponentials .

#### Finance Connection
🏦 **Finance Application (Ch 14)**: Density processes must be true martingales to define equivalent measures. Desk reality: risk systems test Novikov numerically by estimating $\mathbb E[\exp(\tfrac{1}{2}\int_0^T \theta_s^2 ds)]$.

### 30.3.2 Semimartingales

#### Motivation
Semimartingales are the broadest class for which Itô integration works. Every realistic price process is modeled as a semimartingale.

#### Definition

> **Definition 30.3.2 (Semimartingale)** – An adapted càdlàg process X is a semimartingale if it can be decomposed as X = M + A where M is a local martingale and A is a finite variation process. 

#### Canonical Decomposition
Decomposition X = X_0 + M + A with unique M, A (up to indistinguishability). 

#### Predictable Characteristics Snapshot
Every semimartingale carries a predictable triplet $(B,C,\nu)$ . Here B captures the finite variation drift, C is the quadratic variation of the continuous martingale part, and $\nu(\omega; \mathrm dt, \mathrm dx)$ is the compensator of the jump measure. This triplet is the DNA of the process: change B and you tilt the drift, tweak C and you modify diffusion risk, alter ν and you reshape jumps. Girsanov and Esscher transforms in §30.4 act by nudging $(B,C,\nu)$, which is why desk quants keep these characteristics close at hand when calibrating models with mixed diffusion and jump features.

#### Examples
- Itô processes (GBM) are semimartingales.
- Lévy processes (jump-diffusions) are semimartingales.
- Fractional Brownian motion ($H\neq 1/2$) is not. 

#### Finance Connection
🏦 **Finance Application (Ch 10, Ch 20)**: Self-financing strategies require integration w.r.t. semimartingales. Desk reality: when calibrating to high-frequency data, you check whether the estimated model remains a semimartingale; otherwise hedging formulas break.

---

> **💡 Interview Spotlight — What is a semimartingale and why does it matter?**
>
> **🎯 60-Second Answer**: A **semimartingale** is an adapted càdlàg process X_t that decomposes as X_t = M_t + A_t where M is a **local martingale** (unpredictable noise) and A is **finite variation** (predictable trend). Semimartingales are the **most general class** for which stochastic integration works—if you can trade continuously against X, it must be a semimartingale. Every realistic price process (GBM, Heston, jump-diffusions) is a semimartingale. Fractional Brownian motion (H ≠ ½) is NOT—hence can't be used directly for pricing without rough path theory.
>
> **📝 Whiteboard Derivation** (4 steps):
> 1. Definition: X_t = M_t + A_t where M is local martingale (𝔼[M_t|ℱ_s] = M_s on localizing sets), A is finite variation
> 2. Local martingale: ∃ stopping times τ_n↑∞ s.t. M^{τ_n} is martingale (weaker than true martingale)
> 3. Finite variation: ∫₀^T |dA_s| < ∞ a.s. (bounded total variation—can be written as difference of increasing processes)
> 4. Integration: For predictable H, ∫H dX = ∫H dM + ∫H dA is well-defined (Itô + Riemann-Stieltjes)
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: Why not just use martingales?  
>   **A**: Discounted prices e^{-rt}S_t are martingales under ℚ, but raw prices S_t have drift → semimartingale
> - **Q**: Give an example of a process that's NOT a semimartingale  
>   **A**: Fractional Brownian motion with H ≠ ½ (infinite variation, not local martingale + FV)
> - **Q**: What's the relationship to Itô processes?  
>   **A**: Itô processes dX = b dt + σ dW are semimartingales (M = ∫σ dW, A = ∫b ds)
>
> **✓ Sanity Checks** (Do This at the Board):
> - GBM check: dS = μS dt + σS dW → M_t = ∫₀^t σS dW (local mart), A_t = ∫₀^t μS ds (FV) ✓
> - Poisson check: compensated Poisson $\tilde N_t = N_t - \lambda t$ is a martingale, $N_t$ itself is finite-variation, so $N_t = \tilde N_t + \lambda t$ is a semimartingale ✓
> - FBM check: fBM with H < ½ has infinite variation, H > ½ not local martingale → NOT semimartingale ✓
>
> **⚠️ Production Gotcha**: When calibrating to high-frequency data, check that your estimated model remains a semimartingale. Example: A quant fits fractional Brownian motion (H=0.7) to realize it has "memory" in returns. The model fits well but is NOT a semimartingale—self-financing strategies don't replicate, hedging formulas break. The fix: use rough volatility models (fBM for volatility, Brownian for price) or hybrid models where the price S_t is a semimartingale even if volatility has rough paths. Always verify: can you write dS = [drift] dt + [vol] dW + [jumps]? If not, you're outside the semimartingale framework.

---

### 30.3.3 Doob–Meyer Decomposition – Geometric Interpretation

#### Motivation
Submartingales split into a martingale and an increasing process. This identifies drift in price processes and underpins the risk-neutral pricing formula: under the correct measure, discounted prices have no drift component.

#### Geometric Picture: Decomposing Trend from Noise

Think of observing a stock price S_t over time. The price wiggles randomly (martingale part) but also exhibits a systematic upward or downward drift (finite variation part). Doob–Meyer teases these two components apart:

```
Stock Price S_t
     │
     ▼
Decomposition: S_t = M_t + A_t
                      │      │
                      │      └─ Predictable drift (trend)
                      │         • Deterministic given filtration
                      │         • Captures risk premium
                      │         • Bounded variation
                      │
                      └─ Martingale noise
                          • Fair game (zero expected change)
                          • Captures randomness
                          • Infinite variation (for continuous martingales)

Visual Interpretation (simplified paths):

M_t (Martingale):       A_t (Drift):           X_t = M + A:
    /\  /\                   ───┐                   ___/─
   /  \/  \                     └───                ─/  \──
  /        \                        └──            /      \─
```

The key insight: **Under risk-neutral measure ℚ, discounted prices have A ≡ 0**. If A ≠ 0, either you picked the wrong measure or arbitrage exists.

> ### Theorem 30.3.1 (Doob–Meyer Decomposition)
>
> **Statement**: Let $X$ be a càdlàg submartingale of class D (the family $\\{X_\tau : \tau \text{ stopping time}\\}$ is uniformly integrable). Then there exist unique processes:
> 1. **Martingale part** $M_t$: a uniformly integrable martingale with $M_0 = 0$, $\mathbb E[M_t \mid \mathcal F_s] = M_s$ for all $s \le t$.
> 2. **Compensator** $A_t$: predictable, **right-continuous**, nondecreasing, with $A_0 = 0$.
>
> such that $X_t = X_0 + M_t + A_t$. The decomposition is unique up to indistinguishability.
>
> **Intuition**: The martingale M captures unpredictable jumps; the compensator A accumulates predictable growth. At each instant, A adjusts to keep the conditional expectation of the next increment equal to dA_t.
>
> **Proof Strategy**: 
> 1. **Discrete case**: For submartingale (X_n), set $A_n = \sum_{k=1}^n \mathbb E[X_k - X_{k-1}|\mathcal F_{k-1}]$ and M_n = X_n - A_n. By construction, M_n is a martingale and A_n is predictable increasing.
> 2. **Continuous time**: Take limits of discrete approximations. Class D (uniform integrability of the family $\\{X_\tau : \tau\le T\\}$ over all stopping times) ensures the necessary uniform integrability to control the limit and obtain the compensator.
> 3. **Uniqueness**: Suppose X = M + A = M' + A'. Then M - M' = A' - A. The left side is a local martingale; the right side is **predictable** (since both A, A' are predictable) and of finite variation. A predictable finite-variation local martingale starting at 0 is identically zero, implying uniqueness.
>
> **Remarks**:
> - **Class D**: Ensures the family $\\{X_\tau : \tau\le T\\}$ is uniformly integrable. Without this, the compensator may not exist in the desired class.
> - **Predictability**: A_t is predictable, meaning it's measurable with respect to the predictable σ-algebra. Intuitively, you "see it coming."
> - **Dual process**: For a supermartingale, -X is a submartingale, so apply Doob–Meyer to get X = M - A with A increasing.
>
> **Finance Connection**: 🏦 (Ch 15) Discounted asset prices under ℚ must have $A\equiv0$; non-zero A signals arbitrage or wrong measure. 
> 
> **Desk Reality**: Risk managers check if simulated price paths exhibit non-zero drift after discounting. If A_T > 0, either the simulation uses the wrong measure or there's a coding bug.

#### Worked Example

### Example 30.3.3: Doob–Meyer for W_t^2 – Step-by-Step

**Setup**: Let X_t = W_t^2.

**Goal**: Decompose into M + A and verify all Doob–Meyer conditions.

**Solution**:

*Step 1 (Apply Itô's formula)*: For f(x) = x^2, we have f'(x) = 2x, f''(x) = 2. Itô gives:

$$
\mathrm d(W_t^2) = 2W_t \mathrm dW_t + \frac{1}{2} \cdot 2 \mathrm d[W,W]_t = 2W_t \mathrm dW_t + \mathrm dt.
$$

*Step 2 (Identify martingale part)*: The stochastic integral $M_t = 2 \int_0^t W_s \mathrm dW_s$ is a martingale because:

- W_s is adapted and $\mathbb E[\int_0^T W_s^2 \mathrm ds] = \int_0^T s \mathrm ds = T^2/2 \lt \infty$.
- By Itô isometry, $\mathbb E[M_t^2] = 4\mathbb E[\int_0^t W_s^2 \mathrm ds] = 4 \int_0^t s \mathrm ds = 2t^2 \lt \infty$.

Verification: $\mathbb E[M_t \mid \mathcal F_s] = M_s$ for s < t by martingale property of stochastic integrals.

*Step 3 (Identify compensator)*: The predictable increasing process is A_t = t. Verify:
- A_0 = 0: ✓
- A_t is continuous and increasing: ✓
- A_t is predictable (deterministic, hence adapted to ℱ_{t-}): ✓

*Step 4 (Verify decomposition)*: Integrate the SDE:

$$
W_t^2 = \int_0^t 2W_s \mathrm dW_s + \int_0^t 1 \mathrm ds = M_t + A_t.
$$

**Step 5 (Class-D check on $[0,T]$)**: Is $\\{W_\tau^2 : \tau \text{ stopping time, } \tau \le T\\}$ uniformly integrable?

- Optional stopping for the martingale $W_t^2 - t$ gives $\mathbb E[W_\tau^2] = \mathbb E[\tau] \le T \lt \infty$.
- For the 4th moment, $W_t^4 - 6\int_0^t W_s^2 \mathrm ds$ is a martingale (apply Itô to $f(x)=x^4$). Optional stopping plus Tonelli gives $\mathbb E[W_\tau^4] = 6 \mathbb E\big[\int_0^\tau W_s^2 \mathrm ds\big] \le 6 \int_0^T s \mathrm ds = 3T^2$.
- By Cauchy–Schwarz, $\mathbb E[W_\tau^2 \mathbf 1\\{W_\tau^2 \gt K\\}] \le \sqrt{\mathbb E[W_\tau^4] \mathbb P(W_\tau^2 \gt K)} \le \sqrt{3T^2} \sqrt{T/K}$, which $\to 0$ uniformly in $\tau$.
- Hence $W_t^2$ is of class D on $[0,T]$.

*Step 6 (Uniqueness)*: Suppose $W_t^2 = M_t + A_t = M_t' + A_t'$ are two Doob–Meyer decompositions. Then $M_t - M_t' = A_t' - A_t$. The left side is a martingale starting at 0; the right side is **predictable** and of finite variation. A predictable finite-variation local martingale null at zero is indistinguishable from 0. Hence $M_t = M_t'$ and $A_t = A_t'$ a.s. for every $t$.

**Result**:

$$
W_t^2 = \underbrace{2\int_0^t W_s \mathrm dW_s}_ {\mathrm{martingale}} + \underbrace{t}_ {\mathrm{compensator}}.
$$

**Interpretation**: The drift t emerges from the quadratic variation of Brownian motion. This is the "price" of the rough path: to make W_t^2 a submartingale, nature adds deterministic linear growth.

**Finance Connection**: 
- **Gamma hedging**: The P&L from delta-hedging a squared position accumulates predictable variation A_t = t. Risk managers use this to forecast hedging costs.
- **Variance swaps**: The payoff $\int_0^T v_t \mathrm dt$ is related to the compensator of $(\log S_t)^2$ under suitable scaling. Chapter 24 exploits this for variance swap replication.
- **Discrete hedging error**: In Chapter 12, discrete rebalancing introduces error proportional to gamma times quadratic variation. The Doob–Meyer decomposition separates systematic from random components.

**Desk Reality**: When pricing gamma-heavy products (short-dated options), quants estimate the compensator A_T to budget for expected rebalancing costs. The martingale part M_T represents residual risk.

#### Example – Submartingale from Discounted Wealth

### Example 30.3.4: Doob–Meyer in Pricing

Let $X_t = e^{-rt} S_t$ under the real-world measure $\mathbb P$, with $\mathrm dS_t = \mu S_t \mathrm dt + \sigma S_t \mathrm dW_t$. By Itô's formula,
$\mathrm dX_t = (\mu - r) X_t \mathrm dt + \sigma X_t \mathrm dW_t$. So $X_t$ is a $\mathbb P$-submartingale when $\mu \gt r$ (a $\mathbb P$-supermartingale when $\mu \lt r$). The Doob–Meyer compensator is the **path-dependent** drift accumulator $A_t = (\mu - r)\int_0^t X_s \mathrm ds$ — it depends on the realised path of $S$, not just on calendar time. Under the equivalent risk-neutral measure $\mathbb Q$, Girsanov subtracts $\sigma\theta = \mu - r$ from the drift, and $A$ collapses to 0 — so $X$ becomes a $\mathbb Q$-martingale. Desk reality: traders verify the *simulated* $A_T$ vanishes (numerically) under the ℚ-measure to confirm discounting/measure changes are correctly wired.


<a id="3034-quadratic-variation--covariation"></a>
### 30.3.4 Quadratic Variation & Covariation

#### Motivation
Quadratic variation drives hedging formulas and realized variance. 

#### Key Identities
- $[X,Y]_ t = [M^c_X, M^c_Y]_ t + \sum_ {s\le t} \Delta X_s \Delta Y_s$.
- Kunita–Watanabe: $|[X,Y]_t| \le ([X,X]_t [Y,Y]_t)^{1/2}$.

#### Practitioner's Recipe for Computing Quadratic Variation from Tick Data

**Goal**: Estimate [S,S]\_T from high-frequency observations $S_ {t_1}, \ldots, S_ {t_n}$ where t\_i = iΔ t and Δ t = T/n.

**Steps**:
1. **Compute returns**: Prefer log-returns $r_i = \log(S_{t_i}/S_{t_{i-1}})$ for variance swaps (scale-invariant); raw price increments Δ S_i are used for dollar-variance studies.
2. **Sum of squares**: $RV_n = \sum_{i=1}^n r_i^2$ (realized variance estimator for log-returns).
3. **Convergence check**: As $n \to \infty$ (or $\Delta t \to 0$), $RV_n \xrightarrow{p} [S,S]_T$.
4. **Bias correction**: If returns have microstructure noise (bid-ask bounce), apply subsampling or kernel methods.
5. **Standard error**: Under a continuous diffusion for log-returns, $\mathrm{Var}(RV_n) \approx \tfrac{2}{n} \mathrm{IQ}$ and $\mathrm{SE}(RV_n) \approx \sqrt{\tfrac{2}{n} \mathrm{IQ}}$, where the integrated quarticity $\mathrm{IQ} = \int_0^T \sigma_s^4 \mathrm ds$.

**Desk Workflow**:
- Intraday traders compute RV_t every 5 minutes on 1-second tick data.
- Compare RV_t to implied variance from options to detect mispricings.
- Feed RV_t into variance swap settlement formulas (Chapter 24).

### Example 30.3.4a: Quadratic Variation of Geometric Brownian Motion

**Setup**: $S_t = S_0 \exp\big((r - \tfrac{1}{2}\sigma^2)t + \sigma W_t\big)$.

**Goal**: Compute [S,S]_t explicitly.

**Solution**:

*Step 1 (SDE for S_t)*: By Itô's lemma,

$$
\mathrm dS_t = r S_t \mathrm dt + \sigma S_t \mathrm dW_t.
$$

*Step 2 (Quadratic variation of Itô process)*: For $\mathrm dX_t = \mu_t \mathrm dt + \sigma_t \mathrm dW_t$, we have $[X,X]_t = \int_0^t \sigma_s^2 \mathrm ds$. Thus

$$
[S,S]_t = \int_0^t (\sigma S_s)^2 \mathrm ds = \sigma^2 \int_0^t S_s^2 \mathrm ds.
$$

*Step 3 (Explicit integral)*: Since $S_s = S_0 \exp\big((r - \tfrac{1}{2}\sigma^2)s + \sigma W_s\big)$, we have

$$
S_s^2 = S_0^2 \exp\big(2(r - \tfrac{1}{2}\sigma^2)s + 2\sigma W_s\big).
$$

The integral $\int_0^t S_s^2 \mathrm ds$ does not have a closed form in general, but we can compute its expectation:

$$
\mathbb E[S_s^2] = S_0^2 \exp\big(2rs + \sigma^2 s\big) = S_0^2 e^{(2r + \sigma^2)s}.
$$

Thus

$$
\mathbb E[[S,S]_t] = \sigma^2 \int_0^t S_0^2 e^{(2r + \sigma^2)s} \mathrm ds = \frac{\sigma^2 S_0^2}{2r + \sigma^2} \big(e^{(2r + \sigma^2)t} - 1\big).
$$

**Result**: $[S,S]_t = \sigma^2 \int_0^t S_s^2 \mathrm ds$, with expected value growing exponentially.

**Interpretation**: Quadratic variation of S accumulates faster when the stock price is higher. In practice, realized variance uses log-returns to normalize this effect.

**Finance Connection**: Equity variance swaps are written on the quadratic variation of the log price: $[\log S, \log S]_T = \int_0^T \sigma_s^2 \mathrm ds$ (plus jump terms, if any). Use log-returns when constructing realized variance.

### Example 30.3.4b: Covariation of Two Correlated Stocks

**Setup**: Two stocks follow

$$
\begin{cases}
\mathrm dS_t^{(1)} = r S_t^{(1)} \mathrm dt + \sigma_1 S_t^{(1)} \mathrm dW_t^{(1)}, \\
\mathrm dS_t^{(2)} = r S_t^{(2)} \mathrm dt + \sigma_2 S_t^{(2)} \mathrm dW_t^{(2)},
\end{cases}
$$

where $\mathrm dW_t^{(1)} \cdot \mathrm dW_t^{(2)} = \rho \mathrm dt$.

**Goal**: Compute [S^(1), S^(2)]_t.

**Solution**:

*Step 1 (Covariation formula)*: For Itô processes $\mathrm dX = \mu^X \mathrm dt + \sigma^X \mathrm dW^X$ and $\mathrm dY = \mu^Y \mathrm dt + \sigma^Y \mathrm dW^Y$,

$$
[X,Y]_t = \int_0^t \sigma_s^X \sigma_s^Y \mathrm d[W^X, W^Y]_s = \rho \int_0^t \sigma_s^X \sigma_s^Y \mathrm ds.
$$

*Step 2 (Apply to stocks)*:

$$
[S^{(1)}, S^{(2)}]_t = \rho \int_0^t (\sigma_1 S_s^{(1)}) (\sigma_2 S_s^{(2)}) \mathrm ds = \rho \sigma_1 \sigma_2 \int_0^t S_s^{(1)} S_s^{(2)} \mathrm ds.
$$

*Step 3 (Realized correlation)*: Define realized covariance

$$
RC_t = \sum_{i=1}^n \Delta S_{t_i}^{(1)} \Delta S_{t_i}^{(2)} \xrightarrow{p} [S^{(1)}, S^{(2)}]_t \text{as } n \to \infty.
$$

Realized correlation:

$$
\hat{\rho}_t = \frac{RC_t}{\sqrt{RV_t^{(1)} RV_t^{(2)}}}.
$$

**Result**: $[S^{(1)}, S^{(2)}]_t = \rho \sigma_1 \sigma_2 \int_0^t S_s^{(1)} S_s^{(2)} \mathrm ds$.

**Interpretation**: Covariation captures co-movement of two assets. High ρ means joint jumps in the same direction.

**Finance Connection**:

- **Portfolio hedging**: Delta-hedging a basket option requires estimating [S^(1), S^(2)] to compute cross-gammas.
- **Correlation swaps**: Payoffs depend on realized correlation $\hat{\rho}_T$, estimated from realized covariance and the realized variances of log-returns.
- **Risk management**: Intraday covariance matrices $\Sigma_t = \\{[\log S^{(i)}, \log S^{(j)}]_t\\}$ feed into portfolio VaR and stress tests.

**Desk Reality**: High-frequency desks use kernel-based estimators (Hayashi-Yoshida, Malliavin-Mancino) to handle asynchronous tick data when computing realized covariance.

### Example 30.3.4c: Jump-Diffusion Quadratic Variation

**Setup**: Merton jump-diffusion model

$$
\mathrm dS_t = r S_t \mathrm dt + \sigma S_t \mathrm dW_t + S_t J_t \mathrm dN_t,
$$

where N_t is Poisson with intensity λ and jumps J_t are iid log-normal.

**Goal**: Compute [S,S]_t.

**Solution**:

*Step 1 (Decompose into continuous and jump parts)*:

$$
[S,S]_t = \underbrace{\int_0^t (\sigma S_s)^2 \mathrm ds}_{\text{continuous}} + \underbrace{\sum_{s \le t} (\Delta S_s)^2}_{\text{jumps}}.
$$

*Step 2 (Jump contribution)*: At each jump time $T_i$, $\Delta S_{T_i} = S_{T_i-} J_i$, so

$$
\sum_{s \le t} (\Delta S_s)^2 = \sum_{i : T_i \le t} \big(S_{T_i-} J_i\big)^2.
$$

*Step 3 (Expected quadratic variation)*:

$$
\mathbb E[[S,S]_t] = \mathbb E\Big[\int_0^t \sigma^2 S_s^2 \mathrm ds\Big] + \mathbb E\Big[\sum_{i : T_i \le t} S_{T_i-}^2 J_i^2\Big].
$$

By the compensation formula (or Campbell's theorem) the jump term equals $\lambda \int_0^t \mathbb E[S_{s-}^2] \mathbb E[J^2] \mathrm ds$ when $J$ is independent of $S_-$ and the jump intensity is $\lambda$. (For a single time horizon $t$, this is $\lambda \cdot \mathbb E[J^2] \cdot \int_0^t \mathbb E[S_{s-}^2] \mathrm ds$, **not** $\lambda t \cdot \mathbb E[S_t^2] \cdot \mathbb E[J^2]$.)

**Result**: Jump models add discrete spikes to quadratic variation. Realized variance estimators capture both diffusion and jump components.

**Interpretation**: Variance swaps on equities embed jump risk premia because [S,S]_T includes jumps. This explains why variance swap rates exceed implied vol squared—the market charges for jump risk.

**Finance Connection**: Chapter 20 discusses jump models in detail. Quadratic variation tests (e.g., bi-power variation) decompose [S,S]_t into continuous and jump parts to identify crash risk.

#### Finance Connection
🏦 **Finance Application (Ch 24)**: Realized covariance estimation uses [X,Y]. Desk reality: risk desks compute realized covariance matrices intraday to size hedges, using specialized libraries (e.g., QuantLib, highfrequency R package) that handle microstructure noise.

### 30.3.5 Integration with Semimartingales

#### Motivation
Stochastic integration extends beyond Brownian motion via predictable integrands. 

#### Key Formula
Integration by parts: $X_t Y_t = X_0 Y_0 + \int X_{-} \mathrm dY + \int Y_{-} \mathrm dX + [X,Y]_t$.

#### Worked Example – Brownian Motion with Drift

### Example 30.3.5: Integrating Predictable Strategy

**Setup**: $S_t = S_0 + \mu t + \sigma W_t$. Strategy $\phi_t = \mathbf 1_{\\{t \lt \tau\\}}$ for stopping time τ.

**Goal**: Compute $\int_0^T \phi_t \mathrm dS_t$.

**Solution**:
- The integral equals $\mu (T \wedge \tau) + \sigma W_{T \wedge \tau}$.
- Predictability of φ ensures validity.

**Finance Connection**: Models a stop-loss strategy; optional stopping applies when verifying fairness under ℚ.


### 30.3.6 Martingale Inequalities – Doob & BDG

#### Motivation
When hedging or running Monte Carlo simulations, we need probability bounds on the maximum deviation of a martingale from its starting value. Doob's maximal inequality and the Burkholder–Davis–Gundy (BDG) inequality provide these guarantees, linking path suprema to terminal values or quadratic variation.

#### Doob's Maximal Inequality (L^p version)

> **Theorem 30.3.2 (Doob's L^p Inequality)**
>
> Let M be a continuous martingale with M_0 = 0. For p > 1,

> $$
> \mathbb E\Big[\sup_{s \le t} |M_s|^p\Big] \le \Big(\frac{p}{p-1}\Big)^p \mathbb E[|M_t|^p].
> $$

> 
>
> **Intuition**: The path supremum $\sup_s |M_s|$ is at most a constant factor larger (in L^p norm) than the terminal value |M_t|. The constant (p/(p-1))^p is sharp.
>
> **Why It Matters**: Even if M_t has bounded variance, the maximum excursion along the path can be much larger. Doob quantifies this precisely.

**Example Application**: If $\mathbb E[M_T^2] = 1$, then $\mathbb E[\sup_{t \le T} M_t^2] \le 4$. This tells risk managers the expected maximum loss is at most twice the expected terminal loss (in L^2).

#### Burkholder–Davis–Gundy (BDG) Inequalities

> **Theorem 30.3.3 (BDG Inequalities)**
>
> Let M be a continuous local martingale with M_0 = 0. For $0 \lt p \lt \infty$, there exist universal constants c_p, C_p > 0 such that

> $$
> c_p \mathbb E\big[[M,M]_t^{p/2}\big] \le \mathbb E\Big[\sup_{s\le t} |M_s|^p\Big] \le C_p \mathbb E\big[[M,M]_t^{p/2}\big].
> $$

> 
>
> **Intuition**: The supremum of the martingale is controlled by its **quadratic variation** [M,M]_t, not just the terminal value. For continuous martingales, quadratic variation is the "energy" driving the path's volatility.
>
> **Key Insight**: Unlike Doob's inequality (which relates supremum to terminal value), BDG relates supremum to accumulated variance. This is crucial for hedging, where quadratic variation tracks gamma exposure.
>
> **Constants**:
> - For $p=2$: $c_2 = 1$, $C_2 = 4$ (these match Doob's $L^2$ inequality and are universal — these specific values are sharp).
> - For general $p$: sharp constants $c_p, C_p$ exist (Davis 1970 for $p=1$; Burkholder for $p \gt 1$) but do not have simple closed forms. Reference texts (e.g., Karatzas–Shreve, Revuz–Yor) keep them as abstract universal constants.
> - Asymptotically, $C_p$ grows like $\sqrt{p}$ as $p \to \infty$.
>
> **Proof Sketch** (for p=2): 
> 1. Use Itô's formula on $M_t^2 = 2\int M_s \mathrm dM_s + [M,M]_t$.
> 2. The integral $\int M_s \mathrm dM_s$ is a martingale with expectation zero.
> 3. Apply optional stopping at $\tau = \inf\\{t : |M_t| \ge K\\}$ and optimize over K to control the supremum.
> 4. The quadratic variation term [M,M]_t provides the variance budget.

#### Table 30.5: Martingale Inequality Comparison

| Inequality | Relates | Best For | Constant (p=2) | Finance Application |
|------------|---------|----------|-------------------|---------------------|
| **Doob Maximal** | $\sup \Vert M \Vert^p$ vs $\Vert M_T \Vert^p$ | Bounded terminal moments | (p/(p-1))^p = 4 | P&L path max given terminal P&L |
| **Doob L^1** | $\mathbb P(\sup M \ge \lambda)$ vs $\mathbb E[M_T^+]$ | Tail probability of peak | $1/\lambda$ | Stop-loss trigger probability |
| **BDG (Upper)** | $\sup \Vert M \Vert^p$ vs [M,M]^p/2 | Quadratic variation known | C_2 = 4 | Hedging error from gamma exposure |
| **BDG (Lower)** | $\sup \Vert M \Vert^p$ vs [M,M]^p/2 | Proving path is large | c_2 = 1 | Proving realization >  threshold |
| **Azuma-Hoeffding** | Martingale diff. with $\Vert D_i \Vert \le c_i$ | Discrete bounded increments | $\exp(-t^2/(2\sum c_i^2))$ | Digital hedging with capped moves |

#### Worked Example – Hedging Error Bound via BDG

### Example 30.3.6: Bounding Maximum Hedging Error

**Setup**: A trader delta-hedges a call option using discrete rebalancing. The hedging error is

$$
H_t = \int_0^t \gamma_s \mathrm dW_s,
$$

where $\gamma_s$ is the gamma at time s. Assume $\int_0^T \gamma_s^2 \mathrm ds = 0.04$ (integrated gamma-squared).

**Goal**: Choose a threshold K so that $\mathbb P(\sup_{t\le T} |H_t| \gt K) \le 5\\%$. Compare to a 20 bps target.

**Solution**:

*Step 1*: Compute quadratic variation. Since H_t is a martingale integral,

$$
[H,H]_T = \int_0^T \gamma_s^2 \mathrm ds = 0.04.
$$

*Step 2*: Apply BDG with p=2. The upper inequality gives

$$
\mathbb E\Big[\sup_{t \le T} |H_t|^2\Big] \le C_2 \mathbb E\big[[H,H]_T\big] = 4 \times 0.04 = 0.16.
$$

*Step 3*: Use Markov's inequality to solve for K. With p=2:

$$
\mathbb P\Big(\sup_{t \le T} |H_t| \gt K\Big) = \mathbb P\Big(\sup_{t \le T} |H_t|^2 \gt K^2\Big) \le \frac{\mathbb E[\sup |H_t|^2]}{K^2} \le \frac{0.16}{K^2}.
$$

To achieve a 5\% bound, choose $K_{0.05} = \sqrt{0.16/0.05} \approx 1.79$.

*Step 4 (Comparison to 20 bps)*: For K = 0.002 (20 bps), the bound 0.16/0.000004 is vacuous (>1). BDG is conservative for small thresholds; use it to set planning thresholds (as above) and complement with empirical percentiles for tight small-error targets.

**Result**: BDG provides rigorous—but conservative—upper bounds and a recipe for selecting K for a target exceedance probability. In practice, combine BDG with historical simulation to calibrate realistic risk limits.

**Interpretation**: The key takeaway is that **quadratic variation drives path supremum**. High gamma positions accumulate quadratic variation quickly, leading to larger potential hedging errors. Risk limits often cap $\int \gamma_s^2 \mathrm ds$ to control worst-case error.

**Finance Connection**: 🏦 (Ch 12, Ch 26) Quant teams use BDG to design risk limits on hedging errors. For example, a desk might mandate $\mathbb E[[H,H]_T] \le 0.01$. By Cauchy–Schwarz applied to the $p=2$ BDG bound, $\mathbb E[\sup_t |H_t|] \le \sqrt{\mathbb E[\sup_t |H_t|^2]} \le \sqrt{C_2 \cdot \mathbb E[[H,H]_T]} = \sqrt{4 \cdot 0.01} = 0.2$.

#### Additional Example – Monte Carlo Path Control

### Example 30.3.7: Controlling Simulated Path Volatility

**Setup**: Simulate martingale paths $M_t = \sum_{i=1}^{n(t)} \Delta M_i$ with $\mathbb E[\Delta M_i^2|\mathcal F_{i-1}] = \sigma^2 \Delta t$.

**Goal**: Ensure simulated paths don't exceed threshold K with high probability.

**Solution**: Use BDG with $p=2$ followed by Markov: $\mathbb P(\sup_t |M_t| \gt K) \le \mathbb E[\sup_t |M_t|^2]/K^2 \le C_2 \mathbb E[[M,M]_T] / K^2 = 4\sigma^2 T / K^2$. Choose K large enough that this probability is acceptably small (e.g., < 0.01).

**Desk Reality**: Monte Carlo engines implement "kill switches" that terminate paths exceeding BDG-based thresholds, preventing numerical instability.

#### Common Pitfalls
- **Using Doob when you should use BDG**: Doob relates supremum to terminal value; BDG relates it to quadratic variation. For hedging error (where terminal value can be zero but path oscillates), BDG is appropriate.
- **Ignoring constants**: The constants c_p, C_p in BDG grow with p. Don't naively extrapolate p=2 results to p=10.
- **Applying to non-martingales**: Both inequalities require martingale structure. For processes with drift, decompose via Doob–Meyer first.

#### Interview Prep
**Q**: "How do you bound the maximum hedging error given the integrated gamma?"  
**A**: "Use BDG inequality with p=2: $\mathbb E[\sup |H_t|^2] \le 4 \mathbb E[[H,H]_T] = 4 \int \gamma^2 \mathrm ds$ (the constant 4 is from Doob's $L^2$ + Itô isometry). Then apply Markov or Chebyshev for tail bounds."

**Q**: "Why is quadratic variation more important than terminal value for path control?"  
**A**: "Quadratic variation accumulates all the randomness encountered along the path. Even if the terminal value is small (due to offsetting moves), the path can oscillate wildly. BDG captures this via [M,M]_t."


<a id="3037-martingale-representation-theorem"></a>
### 30.3.7 Martingale Representation Theorem

#### Motivation
Brownian filtrations allow every square-integrable martingale to be represented as an integral with respect to W. This links to replication in complete markets. 

> ### Theorem 30.3.4 (Martingale Representation)
>
> Under the completed Brownian filtration, any L^2 martingale M admits $M_t = M_0 + \int_0^t H_s \mathrm dW_s$ for predictable H. 
>
> **Finance Connection**: 🏦 (Ch 11) Delta hedging obtains H_t as the unique integrand replicating payoffs.

#### Extension with Jumps
For Poisson process N, integrals involve compensated jumps: $M_t = M_0 + \int H_s \mathrm dW_s + \int K(s,x) \tilde{N}(\mathrm ds, \mathrm dx)$. 


### Summary – Semimartingale Toolbox

> **Summary Box**
> - Local martingales generalize fairness; check UI for true martingale status (–).
> - Semimartingales decompose into martingale + finite variation (–).
> - Doob–Meyer, quadratic variation, and integration rules structure hedging (–).
> - Martingale inequalities and representation theorem provide risk bounds and replication strategies (–, –).
>
> **Finance Applications**
> - Girsanov densities (Ch 14), self-financing strategies (Ch 10), hedging error analysis (Ch 12, Ch 26).
>
> **Common Pitfalls**
> - Assuming optional stopping holds for all local martingales; ignoring jumps in quadratic variation; misapplying BDG constants.


### Concept IDs Introduced
-  – Motivation for local martingales.
-  – Definition via localization.
-  – Bounded local martingale ⇒ martingale.
-  – Uniform integrability criterion for local martingales.
-  – Novikov/Kazamaki conditions.
-  – Doob’s L^p inequality.
-  – Doob’s maximal inequality.
-  – BDG inequality (lower bound).
-  – BDG inequality (upper bound).
-  – Optional stopping caveats.
-  – Strict local martingale example (Bessel).
-  – Bubble interpretation.
-  – Hedging error tail bounds.
-  – Localization techniques in practice.
-  – Stochastic integration with predictable strategies.
-  – Semimartingale definition.
-  – Canonical decomposition.
-  – Non-example (fractional Brownian motion).
-  – Doob–Meyer theorem.
-  – Predictable decomposition.
-  – Quadratic variation identity.
-  – Kunita–Watanabe inequality.
-  – Integration by parts for semimartingales.
-  – Predictable characteristics $(B,C,\nu)$ of semimartingales.
-  – Martingale representation setup.
-  – Brownian martingale representation.
-  – Representation with jumps.


### Mini-Glossary
- **Local Martingale**: Martingale after localization; includes density processes (Ch 14).
- **Semimartingale**: Sum of local martingale and finite variation process; universal integrator (Ch 10, Ch 20).
- **Doob–Meyer Decomposition**: Splits submartingale into martingale + predictable drift (Ch 15).
- **Quadratic Variation**: Accumulated squared increments controlling hedging (Ch 24, Ch 26).
- **Martingale Representation**: Expresses martingales as Brownian integrals; basis for replication (Ch 11).


<a id="304-advanced-stochastic-calculus"></a>
## 30.4 Advanced Stochastic Calculus

> **Motivation Box** – We now stretch beyond classical Itô calculus: Malliavin derivatives for Greeks, stochastic exponentials for measure changes, jump calculus for sudden moves, rough paths for fractional models, and rigorous SDE theory.

> **Visualization** – Picture a toolbox: gradient symbol (Malliavin), exponential (stochastic exponentials), jump arrow, rough path squiggle, SDE block, measure-change dial.

### 30.4.0 Roadmap
- Malliavin calculus basics and Greeks (–).
- Stochastic exponentials and Novikov/Kazamaki (–).
- Jump integration and Lévy decompositions (–).
- Rough paths concepts (–).
- SDE existence/uniqueness via Yamada–Watanabe (–).
- Esscher transform, Girsanov, local time, stochastic Fubini (–).


### 30.4.1 Malliavin Calculus Essentials

#### Motivation
Finite-difference Greeks are noisy. Malliavin calculus differentiates payoffs with respect to path perturbations, delivering unbiased estimators.

#### Intuition
The Malliavin derivative D_t F measures sensitivity of F to small wiggles of W around time t. Think of nudging the Brownian path and seeing how payoff shifts. 

#### Wiener Chaos Picture
Every square-integrable functional of Brownian motion decomposes into an orthogonal sum of iterated stochastic integrals—this **Wiener chaos** expansion  is our mental sketchpad. Chaos of order zero is just constants, order one captures linear functionals of W, order two brings in quadratic pieces, and so on. When we compute a Malliavin derivative we simply slide the chaos order down by one: differentiating a second-order term spits out a first-order term, which is why D_t behaves like a directional derivative along the Brownian path.

#### Key Definitions
- Malliavin derivative D_t F for smooth cylindrical functionals: differentiate with respect to Brownian increments. 
- Sobolev space 𝔻^{1,2} of square-integrable functionals with square-integrable derivative. 
- Clark–Ocone formula: $F = \mathbb E[F] + \int_0^T \mathbb E[D_t F \mid \mathcal F_t] \mathrm dW_t$. 

#### Clark–Ocone Interpretation
Clark–Ocone rewrites any square-integrable payoff as “initial price + hedging integral.” The conditional expectation $\mathbb E[D_t F \mid \mathcal F_t]$ is the hedging weight we apply at time t. In Chapter 18 we will literally code this formula: estimate D_t F, average it given current information, and feed the result into a Monte Carlo loop that returns deltas with dramatically lower variance than finite-difference bumps.

#### Worked Example – Malliavin Derivative of Call Payoff

### Example 30.4.1: Computing D_t (S_T - K)^+ – Full Detail

**Setup**: $S_T = S_0 e^{(r-\frac{1}{2}\sigma^2)T + \sigma W_T}$.

**Goal**: Determine `D_t H` for `H = e^{-rT}(S_T - K)^+`.

**Solution**:

*Step 1 (Express payoff in terms of W_T)*: Let $X = \log(S_T/S_0) = (r - \tfrac{1}{2}\sigma^2)T + \sigma W_T$. Then S_T = S_0 e^X and

$$
H = e^{-rT} (S_0 e^X - K)^+ = e^{-rT} S_0 (e^X - K/S_0)^+.
$$

*Step 2 (Apply Malliavin chain rule)*: For F(W_T), the Malliavin derivative is

$$
D_t F(W_T) = F'(W_T) \cdot D_t W_T = F'(W_T) \cdot \mathbf 1_{\\{t \le T\\}}.
$$

For `H = e^{-rT}(S_T - K)^+`, we have

$$
\frac{\partial H}{\partial W_T} = e^{-rT} \mathbf 1_{\\{S_T \gt K\\}} \cdot \frac{\partial S_T}{\partial W_T} = e^{-rT} \mathbf 1_{\\{S_T \gt K\\}} \cdot S_T \sigma.
$$

*Step 3 (Compute D_t H)*:

$$
D_t H = e^{-rT} \sigma S_T \mathbf 1_{\\{S_T \gt K\\}} \mathbf 1_{\\{t \le T\\}}.
$$

For $t \le T$, this simplifies to

$$
D_t H = e^{-rT} \sigma S_T \mathbf 1_{\\{S_T \gt K\\}}.
$$

*Step 4 (Verify integrability)*: Check $\mathbb E[\int_0^T (D_t H)^2 \mathrm dt] \lt \infty$:

$$
\mathbb E\Big[\int_0^T e^{-2rT} \sigma^2 S_T^2 \mathbf 1_{\\{S_T \gt K\\}} \mathrm dt\Big] = T \cdot e^{-2rT} \sigma^2 \mathbb E[S_T^2 \mathbf 1_{\\{S_T \gt K\\}}] \lt \infty.
$$

Since $\mathbb E[S_T^2] = S_0^2 e^{(2r + \sigma^2)T} \lt \infty$, the integral is finite.

**Result**: $D_t H = e^{-rT} \sigma S_T \mathbf 1_{\\{S_T \gt K\\}}$ for $t \le T$.

**Interpretation**: The Malliavin derivative captures how the payoff changes when we perturb the Brownian path at time t. For in-the-money paths (S_T > K), a small wiggle in W_t propagates through to the payoff with sensitivity $\sigma S_T$.

**Finance Connection**: 
- **Delta**: Using $D_t H = e^{-rT}\sigma S_T \mathbf 1_{\\{S_T \gt K\\}}$ above (independent of $t \in [0,T]$), the pathwise delta becomes $\Delta = \mathbb E^{\mathbb Q}[D_t H / (\sigma S_0)] = \mathbb E^{\mathbb Q}[e^{-rT} S_T \mathbf 1_{\\{S_T \gt K\\}}]/S_0 = N(d_1)$ — the standard Black–Scholes delta.
- **Monte Carlo Greeks**: Either (i) pathwise estimator: average $e^{-rT} \mathbf 1_{\\{S_T \gt K\\}} S_T/S_0$; or (ii) Malliavin IBP estimator: average $H \cdot W_T/(S_0 \sigma T)$. Both avoid resimulation.

### Example 30.4.1a: Malliavin Delta for Digital Option

**Setup**: Digital payoff $H = e^{-rT} \mathbf 1_{\\{S_T \gt K\\}}$.

**Goal**: Compute D_t H and interpret.

**Solution**:

*Step 1 (Smooth approximation)*: The indicator is not differentiable, so approximate with

$$
H_\epsilon = e^{-rT} \Phi\Big(\frac{\log(S_T/K)}{\epsilon}\Big),
$$

where $\Phi$ is the standard normal CDF. As $\epsilon \to 0$, $H_\epsilon \to H$.

*Step 2 (Compute derivative)*: For smooth $H_\epsilon$,

$$
D_t H_\epsilon = e^{-rT} \phi\Big(\frac{\log(S_T/K)}{\epsilon}\Big) \cdot \frac{1}{\epsilon S_T} \cdot \sigma S_T = e^{-rT} \frac{\sigma}{\epsilon} \phi\Big(\frac{\log(S_T/K)}{\epsilon}\Big).
$$

As $\epsilon \to 0$, this concentrates mass near S_T = K.

*Step 3 (Limit as distribution)*: In the limit, D_t H is a **Dirac delta** at S_T = K:

$$
D_t H = e^{-rT} \sigma S_T \delta_{S_T = K}.
$$

This is a **generalized function** (distribution), not a pointwise derivative.

**Result**: Digital options require distributional Malliavin calculus or kernel smoothing.

**Interpretation**: Near the strike, tiny path wiggles flip the payoff from 0 to 1, so the **Malliavin derivative of the payoff itself** is a Dirac distribution concentrated at $\\{S_T = K\\}$ — a generalized function, not a pointwise sensitivity. The pricing delta $\partial V_0/\partial S_0 = e^{-rT}\phi(d_2)/(\sigma S_0\sqrt T)$ is finite for $T \gt 0$. Off the strike ($S_0 \ne K$) it tends to 0 as $T \to 0^+$ because $d_2 \to \pm\infty$; **at the strike** ($S_0 = K$, where $d_2 = -\tfrac{1}{2}\sigma\sqrt T \to 0$), the formula reduces to $e^{-rT}/(\sigma S_0\sqrt T \sqrt{2\pi})$, which **diverges** as $T \to 0^+$. That divergence at the money is the well-known explosion of digital hedging near expiry.

**Desk Reality**: 
- Traders **never hedge digitals with Malliavin** near expiry—too unstable.
- Instead, use call spreads $(C_K - C_{K+\epsilon})/\epsilon$ to approximate digitals, which have finite Malliavin derivatives.
- Monte Carlo implementations smooth the indicator with a narrow window: $\mathbf 1_{\\{S_T \gt K\\}} \approx \Phi((S_T - K)/\epsilon)$ with $\epsilon \sim 0.01 K$.

### Example 30.4.1b: Malliavin Vega for European Call

**Setup**: Same Black–Scholes setup. Compute vega $\frac{\partial V}{\partial \sigma}$.

**Goal**: Derive Malliavin weight for vega estimation.

**Solution**:

*Step 1 (Set up Malliavin IBP)*: Let $X = \log S_T = \log S_0 + (r - \tfrac{1}{2}\sigma^2)T + \sigma W_T$. Then $\partial_\sigma X = W_T - \sigma T$ and $D_s X = \sigma$ for $s \in [0,T]$. Hence

$$
\partial_\sigma \mathbb E^{\mathbb Q}[F(X)] = \mathbb E^{\mathbb Q}\Big[F'(X)(W_T - \sigma T)\Big] = \mathbb E^{\mathbb Q}\Big[\int_0^T u_s D_s F(X) \mathrm ds\Big],
$$

with the constant-in-$s$ choice $u_s = (W_T - \sigma T)/(\sigma T)$.

*Step 2 (Skorohod integral)*: By the Malliavin duality $\mathbb E[\int u D F \mathrm ds] = \mathbb E[F \cdot \delta(u)]$, the Malliavin weight is

$$
\pi_{\mathrm{vega}} = \delta(u) = u \cdot W_T - \int_0^T D_s u_s \mathrm ds = \frac{(W_T - \sigma T) W_T}{\sigma T} - \frac{1}{\sigma} = \frac{W_T^2}{\sigma T} - W_T - \frac{1}{\sigma}.
$$

So vega = $\mathbb E^{\mathbb Q}\big[H\cdot \pi_{\mathrm{vega}}\big]$ for $H = e^{-rT}(S_T - K)^+$ (Fournié, Lasry, Lebuchoux, Lions, Touzi 1999).

*Step 3 (Closed form for the call)*: The standard Black–Scholes vega is

$$
\mathcal V = S_0 \sqrt{T} \phi(d_1), \quad d_1 = \frac{\log(S_0/K) + (r + \tfrac{1}{2}\sigma^2)T}{\sigma\sqrt T},
$$

where $\phi$ is the standard-normal PDF. The Monte Carlo estimator $\frac{1}{N}\sum H^{(i)} \pi_{\mathrm{vega}}^{(i)}$ converges to this same number.

**Result**: Malliavin vega estimator is $\mathbb E^{\mathbb Q}[H \cdot (W_T^2/(\sigma T) - W_T - 1/\sigma)]$.

**Interpretation**: The weight $W_T^2/(\sigma T) - W_T - 1/\sigma$ has mean zero under $\mathbb Q$ (a sanity check: $\mathbb E[W_T^2] = T$, $\mathbb E[W_T] = 0$, so $\mathbb E[\pi_{\mathrm{vega}}] = 1/\sigma - 0 - 1/\sigma = 0$). It re-weights paths so that high realized variance ($W_T^2 \gg T$) and low realized variance ($W_T^2 \ll T$) contribute with opposite signs, isolating the vega.

**Desk Reality**: 
- Vega estimates from Malliavin have **lower variance** than finite differences, especially for long-dated options where path dependency is strong.
- Production libraries (QuantLib Malliavin module, Premia) implement these weights automatically.

### Computational Recipe – Malliavin Monte Carlo Greeks

**Algorithm**: Compute delta and vega for a European call in one simulation run.

**Pseudocode (runnable Python)**:
```python
from typing import Optional
import numpy as np

def mc_greeks_call(
    S0: float,
    K: float,
    r: float,
    sigma: float,
    T: float,
    n_paths: int = 200_000,
    seed: Optional[int] = 42,
    clip_exponent: Optional[float] = 50.0,
):
    """Monte Carlo price, Delta (pathwise & Malliavin), and Vega (Malliavin).

    Reproducibility: controlled by `seed` via NumPy Generator.
    Numerical stability: when `clip_exponent` is not None, clamp the lognormal
    exponent to [-clip_exponent, clip_exponent] to avoid overflow.
    """
    if sigma <= 0 or T <= 0:
        raise ValueError("sigma and T must be positive for Malliavin/pathwise estimators")

    rng = np.random.default_rng(seed)
    W_T = np.sqrt(T) * rng.standard_normal(n_paths)

    # Simulate terminal price (lognormal); optional clipping for stability
    exponent = (r - 0.5 * sigma**2) * T + sigma * W_T
    if clip_exponent is not None:
        exponent = np.clip(exponent, -float(clip_exponent), float(clip_exponent))
    S_T = S0 * np.exp(exponent)

    # Discounted payoff
    disc = np.exp(-r * T)
    H = disc * np.maximum(S_T - K, 0.0)

    # Delta estimators
    delta_pw = disc * (S_T / S0) * (S_T > K)
    delta_mall = H * (W_T / (S0 * sigma * T))

    # Vega (Malliavin) estimator: weight = W_T^2/(sigma*T) - W_T - 1/sigma
    vega_mall = H * (W_T**2 / (sigma * T) - W_T - 1.0 / sigma)

    # Means and 95% CI half-widths
    def mean_ci(x: np.ndarray):
        m = x.mean()
        s = x.std(ddof=1)
        hw = 1.96 * s / np.sqrt(x.size)
        return m, hw

    V, V_hw = mean_ci(H)
    Delta_pw, Delta_pw_hw = mean_ci(delta_pw)
    Delta_mall, Delta_mall_hw = mean_ci(delta_mall)
    Vega_mall, Vega_mall_hw = mean_ci(vega_mall)

    return {
        "price": (V, V_hw),
        "delta_pathwise": (Delta_pw, Delta_pw_hw),
        "delta_malliavin": (Delta_mall, Delta_mall_hw),
        "vega_malliavin": (Vega_mall, Vega_mall_hw),
    }

# Example usage
if __name__ == "__main__":
    res = mc_greeks_call(S0=100.0, K=100.0, r=0.02, sigma=0.2, T=1.0, n_paths=100_000)
    for k, (m, hw) in res.items():
        print(f"{k}: {m:.6f} ± {hw:.6f} (95% CI)")
```

**Comparison Table**: Malliavin vs Finite Difference vs Pathwise

| Method | Variance | Bias | Complexity | Best Use Case |
|--------|----------|------|------------|---------------|
| **Finite Difference** | High (resampling noise) | $O(\epsilon)$ | Low (2 pricings) | Quick sanity checks |
| **Pathwise** | Low | Zero | Medium (analytical deriv) | Vanilla options with smooth payoffs |
| **Malliavin** | Low | Zero | High (weight engineering) | Path-dependent, barriers, Asian |

**Finance Connection**: Chapter 18 expands on these techniques. Malliavin shines for path-dependent exotics where pathwise differentiation breaks down (e.g., barrier options).


### 30.4.2 Greeks via Malliavin Weights

#### Motivation
We want deltas and vegas without bumping S_0. Malliavin integration by parts provides weights. 

#### Key Formula
- Delta (Malliavin IBP): for a European call, one admissible weight is $\Delta = \mathbb E^{\mathbb Q}\big[ H \cdot W_T / (S_0 \sigma T) \big]$. This differs from the pathwise estimator $\mathbb E^{\mathbb Q}[ e^{-rT} (S_T/S_0) \mathbf 1_{\\{S_T \gt K\\}} ]$; both are unbiased but use different weights. 
- Vega: analogous weights using derivatives w.r.t. the volatility path. 

#### Worked Example – Barrier Option Delta

### Example 30.4.2: Malliavin Delta for Up-and-Out Call

**Setup**: Up-and-out barrier at B=130, strike K=100.

**Goal**: Derive Malliavin weight.

**Solution Sketch**:
- Express payoff indicator using smooth approximation.
- Compute Malliavin derivative and conditional expectation.
- Obtain weight involving local time at barrier.

**Result**: Delta expressed as expectation of payoff times weight, enabling stable Monte Carlo.

**Desk Reality**: Quants use Malliavin weights to compute Greeks for path-dependent payoffs efficiently.


### 30.4.3 Stochastic Exponentials

#### Motivation
Density processes and lognormal asset dynamics rely on Doléans–Dade exponentials.

#### Definition

> **Definition 30.4.1 (Doléans–Dade Exponential)** – For a semimartingale $X$ with $X_0 = 0$,
> $$\mathcal E(X)_t = \exp\Big(X_t - \tfrac{1}{2}[X^c,X^c]_t\Big) \prod_{0 \lt s\le t}(1+\Delta X_s) e^{-\Delta X_s}.$$
> The infinite product converges absolutely a.s.: each factor satisfies $\log\big((1+\Delta X_s)e^{-\Delta X_s}\big) = O(|\Delta X_s|^2)$, and a semimartingale has $\sum_{s\le t}|\Delta X_s|^2 \lt \infty$ a.s. (this is part of the semimartingale jump structure).

#### Properties
- Solves SDE $\mathrm d\mathcal E(X)_ t = \mathcal E(X)_ {t-} \mathrm dX_t$. 
- Always a local martingale; true martingale under Novikov/Kazamaki .

#### Why the $-\tfrac{1}{2}[X,X]$ Term?
Apply Itô’s formula to $Y_t = \exp(X_t)$ when X has continuous martingale part. The second-order term introduces $\tfrac{1}{2}\mathrm d[X^c,X^c]_ t$, so subtracting it inside the exponential neutralizes the drift created by Itô’s correction. For jump parts, the product $\prod_ {s\le t}(1+\Delta X_s) e^{-\Delta X_s}$ plays the same balancing act: it removes the first-order Taylor term so that $\mathcal E(X)$ behaves like an honest exponential of X without leaking extra drift. Remembering this short derivation keeps Novikov’s condition from feeling mysterious; we are simply undoing Itô’s second-order effect.

#### Example – Novikov Check

### Example 30.4.3: Novikov for Constant Drift

**Setup**: $\theta_t \equiv 0.2$, T=1.

**Goal**: Verify $\mathbb E[\exp(\tfrac{1}{2}\int_0^1 \theta^2 \mathrm dt)] = e^{0.02} \lt \infty$.

**Result**: Condition satisfied; $\mathcal E(-\int \theta \mathrm dW)$ is martingale.

**Finance Connection**: Enables risk-neutral measure in Chapter 14.


### 30.4.4 Jump Integrals & Lévy Processes

#### Motivation
Markets jump; Brownian motion cannot capture overnight moves. We need Poisson random measures and Lévy calculus.

#### Key Concepts
- Poisson random measure $N(\mathrm dt, \mathrm dx)$ counts jumps. 
- Compensated measure $\tilde{N} = N - \nu$ yields martingale integrals. 
- Itô formula with jumps includes jump correction term. 
- Lévy–Khintchine formula characterizes Lévy processes. 
- Lévy–Itô decomposition splits process into Brownian, small jump, big jump parts. 

#### Worked Example – Merton Jump-Diffusion

### Example 30.4.4: Itô Formula with Jumps

**Setup**: (Merton jump-diffusion, one common parameterization.) Let

$$
\frac{\mathrm dS_t}{S_{t-}} = (\mu - \lambda \kappa) \mathrm dt + \sigma \mathrm dW_t + \int_{\mathbb R}(e^{y}-1) N(\mathrm dt, \mathrm dy),
$$

where $N(\mathrm dt, \mathrm dy)$ is a Poisson random measure with intensity $\lambda \mathrm dt \cdot F_Y(\mathrm dy)$, the i.i.d. log-jump sizes $Y_i \sim F_Y$, and $\kappa = \mathbb E[e^{Y}-1]$. Equivalently, summing over jump times $T_i \le t$, the jump term is $\sum_{i: T_i \le t} S_{T_i-}(e^{Y_i}-1)$.

Equivalently,

$$
S_t = S_0 \exp\Big((\mu-\lambda\kappa-\tfrac{1}{2}\sigma^2)t + \sigma W_t\Big)\prod_{i=1}^{N_t} e^{Y_i}.
$$

**Goal**: Apply Itô’s formula to $\log S_t$.

**Solution**:

- Apply Itô’s formula with jumps (semimartingale form) to $f(s)=\log s$:
  - `f'(s)=1/s`, `f''(s)=-1/s^2`,
  - $\Delta S_t = S_{t-}(e^{Y}-1)$ so $\Delta(\log S_t)=\log(S_t)-\log(S_{t-})=Y$.

Collecting terms gives the clean decomposition

$$
\mathrm d\log S_t = (\mu-\lambda\kappa-\tfrac{1}{2}\sigma^2) \mathrm dt + \sigma \mathrm dW_t + Y \mathrm dN_t.
$$

**Convention warning**: Some texts parameterize jumps by the *relative jump size* `J` with `S_t = S_{t-}(1+J)` at jump times. In that case, the jump increment in $\log S$ is $\log(1+J)$ (not `J`), and the Doléans–Dade exponential contains the correction term $\log(1+\Delta X)-\Delta X$ for the driving semimartingale `X`.

**Interpretation**: Decomposition shows drift adjustment for jumps.

**Finance Connection**: Pricing Merton jump options in Chapter 20.

#### Example – Lévy–Khintchine for Poisson Process

### Example 30.4.5: Characteristic Function

For Poisson(λ), $\mathbb E[e^{iu N_t}] = \exp(\lambda t (e^{iu} - 1))$. 


### 30.4.5 Rough Path Theory & Fractional Brownian Motion

#### Motivation

Empirical realized variance suggests volatility paths are **rough**: in rough-volatility models the *log-volatility* is driven by fractional Brownian motion with Hurst $H \approx 0.05$–$0.15$, well below the semimartingale value $H=1/2$. The price process $S_t$ itself is still a semimartingale (it's driven by a standard Brownian motion modulated by the rough volatility), but the **volatility driver** is not — so classical Itô calculus does not apply to integrals against the volatility path. Rough-path / Young-integration techniques fill that gap.

#### Highlights
- Fractional Brownian motion (fBm) with Hurst H < 1/2 is not semimartingale. 
- Young integration works when H > 1/2; rough path theory extends to H < 1/2. 
- Volatility modeling uses rough Bergomi; requires alternative calculus. 

#### Finance Connection
🏦 **Finance Application (Ch 29)**: Rough volatility models match implied vol smiles; practitioners rely on fractional calculus for Monte Carlo.


### 30.4.6 SDE Existence & Uniqueness (Yamada–Watanabe)

#### Motivation
Before solving or simulating an SDE, ensure solutions exist and are unique (strong vs weak).

#### Key Results
- Lipschitz & linear growth ⇒ unique strong solution. 
- Yamada–Watanabe: pathwise uniqueness + weak existence ⇒ strong existence. 
- Non-Lipschitz cases: CIR, squared Bessel processes .

#### Worked Example – Verifying Conditions

### Example 30.4.6: GBM Lipschitz Check

Coefficients $b(x)=\mu x$, $\sigma(x)=\sigma x$ satisfy global Lipschitz and linear growth; hence unique strong solution exists. 

#### Desk Reality
When calibrating stochastic volatility models, quants ensure parameters lead to well-posed SDEs to avoid simulation blow-ups.

### 30.4.7 Esscher Transform & Jump Measure Changes

#### Motivation
Measure changes for jump models require reweighting jump sizes; Esscher transform provides tractable formulas.

#### Definition
For jump size J, Esscher transform with parameter θ sets $\frac{\mathrm d\mathbb Q_\theta}{\mathrm d\mathbb P} \propto e^{\theta J}$. Equivalence requires appropriate moment conditions (finite MGF in a neighborhood of 0); the martingale condition (discounted price is a ℚ_θ-martingale) imposes a drift-matching constraint via jump MGF. 

#### Example – Merton Model

### Example 30.4.7: Esscher Parameter Selection

**Goal**: Choose θ so discounted S_t is martingale under ℚ_θ.

**Solution**:
- Require $\mathbb E^{\mathbb Q_\theta}[S_T] = S_0 e^{rT}$.
- Leads to equation involving jump MGF: $\mathbb E[e^{(\theta+1)Y}] / \mathbb E[e^{\theta Y}]$.
- Solve numerically.

**Finance Connection**: Pricing equity options in jump-diffusion frameworks (Ch 20).


<a id="3048-girsanov-theorem--changing-brownian-drift"></a>
### 30.4.8 Girsanov Theorem – Changing Brownian Drift

#### Motivation
In finance, asset prices have real-world drift μ under ℙ but must have risk-free drift r under the risk-neutral measure ℚ. Girsanov theorem makes this transition rigorous by showing how to "tilt" the measure to change the drift of Brownian motion. This is the mathematical engine behind risk-neutral pricing.

#### The Big Idea: Measure Change Removes Drift

Start with a process under ℙ:

$$
\mathrm dS_t = \mu S_t \mathrm dt + \sigma S_t \mathrm dW_t,
$$

where W_t is ℙ-Brownian motion. We want to find a new measure ℚ such that under ℚ, the discounted process `e^{-rt}S_t` is a martingale (no drift). Girsanov tells us:

1. Define a **market price of risk** θ_t = (μ_t - r_t)/σ_t.
2. Construct **density process** $Z_t = \mathcal E(-\int_0^t \theta_s \mathrm dW_s)$ (stochastic exponential).
3. Set $\frac{\mathrm d\mathbb Q}{\mathrm d\mathbb P}\big|_{\mathcal F_T} = Z_T$.
4. Under ℚ, the process $W_t^{\mathbb Q} = W_t + \int_0^t \theta_s \mathrm ds$ **is a Brownian motion**.
5. Rewrite the SDE: $\mathrm dS_t = r S_t \mathrm dt + \sigma S_t \mathrm dW_t^{\mathbb Q}$.

Now `e^{-rt}S_t` is a ℚ-martingale, enabling risk-neutral pricing $V_t = e^{-r(T-t)} \mathbb E^{\mathbb Q}[H(S_T) | \mathcal F_t]$.

> ### Theorem 30.4.1 (Girsanov - Continuous Case)
>
> **Setup**: Let $\left(\Omega, \mathcal F, (\mathcal F_t), \mathbb P\right)$ be a filtered probability space and W_t a ℙ-Brownian motion. Let $\theta = (\theta_t)_{0 \le t \le T}$ be an adapted process.
>
> **Novikov Condition**: Assume

> $$
> \mathbb E^{\mathbb P}\Big[\exp\Big(\frac{1}{2} \int_0^T \theta_s^2 \mathrm ds\Big)\Big] \lt \infty.
> $$

> 
>
> **Density Process**: Define

> $$
> Z_t = \exp\Big(- \int_0^t \theta_s \mathrm dW_s - \frac{1}{2} \int_0^t \theta_s^2 \mathrm ds\Big) = \mathcal E\Big(-\int_0^t \theta_s \mathrm dW_s\Big).
> $$

> 
>
> Then:
> 1. Z_t is a ℙ-martingale with $\mathbb E^{\mathbb P}[Z_T] = 1$.
> 2. Define measure ℚ by $\frac{\mathrm d\mathbb Q}{\mathrm d\mathbb P}\big|_{\mathcal F_T} = Z_T$.
> 3. Under ℚ, the process

> $$
> W_t^{\mathbb Q} = W_t + \int_0^t \theta_s \mathrm ds
> $$

> is a Brownian motion. 
>
> **Intuition**: Girsanov says "adding a deterministic drift to Brownian motion is equivalent to changing the probability measure." The density Z_t reweights paths so that what looked like drift under ℙ becomes pure noise under ℚ.
>
> **Why Novikov?**: Ensures Z_t is a true martingale (not just local). Without it, ℚ may not be a probability measure (fails normalization $\mathbb E[Z_T] = 1$).
>
> **Proof Strategy**:
> 1. **Step 1**: Show Z_t is a local martingale using Itô's formula.
> 2. **Step 2**: Novikov condition implies Z_t is a true martingale (via exponential martingale inequality).
> 3. **Step 3**: Apply Lévy's characterization of Brownian motion: show $W_t^{\mathbb Q}$ has continuous paths, zero drift under ℚ, and quadratic variation t.
> 4. **Step 4**: Verify $\mathbb E^{\mathbb Q}[f(W_T^{\mathbb Q})] = \mathbb E^{\mathbb P}[Z_T f(W_T + \int \theta_s \mathrm ds)]$ via change of measure formula.
>
> **Key Formula (Drift Adjustment)**:
> If $\mathrm dX_t = b_t \mathrm dt + \sigma_t \mathrm dW_t$ under ℙ, then under ℚ (with $\theta_t = b_t/\sigma_t$):

> $$
> \mathrm dX_t = (\underbrace{b_t}_{\mathbb P\text{-drift}} - \sigma_t \theta_t) \mathrm dt + \sigma_t \mathrm dW_t^{\mathbb Q} = 0 \cdot \mathrm dt + \sigma_t \mathrm dW_t^{\mathbb Q}.
> $$

> Choosing $\theta_t = b_t/\sigma_t$ removes the drift.

#### Worked Example – GBM Measure Change

### Example 30.4.8: Risk-Neutral Transform for GBM

**Setup**: Under real-world measure ℙ, stock follows GBM:

$$
\mathrm dS_t = \mu S_t \mathrm dt + \sigma S_t \mathrm dW_t, \quad S_0 = 100, \quad \mu = 0.08, \quad \sigma = 0.2, \quad r = 0.03.
$$

**Goal**: Find ℚ such that `e^{-rt}S_t` is a ℚ-martingale.

**Solution**:

*Step 1*: Compute market price of risk:

$$
\theta_t = \frac{\mu - r}{\sigma} = \frac{0.08 - 0.03}{0.2} = 0.25.
$$

*Step 2*: Check Novikov condition:

$$
\mathbb E\Big[\exp\Big(\frac{1}{2} \int_0^T \theta^2 \mathrm ds\Big)\Big] = \exp\Big(\frac{1}{2} \theta^2 T\Big) = \exp(0.03125 T) \lt \infty. \checkmark
$$

*Step 3*: Define density process:

$$
Z_T = \exp\Big(-\theta W_T - \frac{1}{2} \theta^2 T\Big) = \exp(-0.25 W_T - 0.03125 T).
$$

*Step 4*: Under ℚ, define $W_T^{\mathbb Q} = W_T + \theta T = W_T + 0.25 T$. Then:

$$
\mathrm dS_t = r S_t \mathrm dt + \sigma S_t \mathrm dW_t^{\mathbb Q}.
$$

*Step 5*: Verify martingale property:

$$
\mathbb E^{\mathbb Q}[e^{-rT} S_T] = e^{-rT} \mathbb E^{\mathbb Q}[S_0 e^{(r - \frac{1}{2}\sigma^2)T + \sigma W_T^{\mathbb Q}}] = S_0. \checkmark
$$

**Result**: Under ℚ, the stock has drift r instead of μ, enabling Black-Scholes pricing.

**Desk Reality**: Traders input implied volatility σ and observe market price V_0; Girsanov justifies using r (not μ) in the pricing PDE.

#### Worked Example – Time-Dependent Market Price of Risk

### Example 30.4.9: Calibrating θ_t to Match Forward Curve

**Setup**: Interest rates follow

$$
\mathrm dr_t = \kappa(\bar{r} - r_t) \mathrm dt + \sigma_r \mathrm dW_t.
$$

Market forward rates imply time-varying drift under ℙ. To match market quotes under ℚ, calibrate θ_t.

**Solution**:
1. Compute θ_t from market-implied drifts using observed forward curve.
2. Check $\int_0^T \theta_t^2 \mathrm dt \lt \infty$ numerically.
3. Simulate under ℚ using $W_t^{\mathbb Q} = W_t + \int_0^t \theta_s \mathrm ds$.

**Desk Reality**: Calibration engines store θ_t as a time-series; risk systems verify Novikov daily.

#### Common Pitfalls
- **Forgetting Novikov**: If $\mathbb E[\exp(\frac{1}{2}\int \theta^2)] = \infty$, Z_t is only a local martingale and ℚ fails to be a probability measure. Always verify Novikov.
- **Mixing ℙ and ℚ dynamics**: Under ℚ, use $W^{\mathbb Q}$, not W. Simulating with wrong Brownian motion produces arbitrage.
- **Ignoring time-dependence**: If θ_t varies, numerical integration of $\int \theta_s \mathrm ds$ requires care. Use Euler or Milstein schemes.

#### Interview Prep
**Q**: "Why do we need Girsanov for risk-neutral pricing?"  
**A**: "Under real-world measure ℙ, stocks have drift μ. To price derivatives, we need discounted prices to be martingales, which requires drift r. Girsanov constructs the measure ℚ that shifts the drift from μ to r via the density $Z_T = \mathcal E(-\int \theta \mathrm dW)$ where $\theta = (\mu - r)/\sigma$."

**Q**: "What happens if Novikov fails?"  
**A**: "The density Z_t becomes a strict local martingale with $\mathbb E[Z_T] \lt 1$. Then ℚ is not a probability measure (doesn't sum to 1), and the pricing formula breaks. In practice, this signals model misspecification or parameter blow-up."

#### Finance Connection
🏦 **Finance Application (Ch 14)**: Remove real-world drift to price under risk-neutral measure. Desk reality: calibrating θ_t to match implied drifts from market quotes. Quant teams verify Novikov numerically by computing $\int_0^T \theta_t^2 \mathrm dt$ on historical/simulated paths. If this quantity explodes, the model requires regularization (e.g., capping θ_t).

---

> **💡 Interview Spotlight — State the Girsanov theorem precisely**
>
> **🎯 60-Second Answer**: **Girsanov theorem** says that changing the drift of Brownian motion is equivalent to changing the probability measure. Given ℙ-Brownian motion W_t and adapted process θ_t, define density Z_T = exp(-∫₀^T θ_s dW_s - ½∫₀^T θ_s² ds). Under **Novikov condition** 𝔼[exp(½∫₀^T θ_s² ds)] < ∞, we have 𝔼[Z_T]=1, and under measure ℚ defined by dℚ/dℙ = Z_T, the process W_t^ℚ = W_t + ∫₀^t θ_s ds **is a Brownian motion**. This is the foundation of risk-neutral pricing: change from drift μ to r.
>
> **📝 Whiteboard Derivation** (5 steps):
> 1. Start: W_t is ℙ-Brownian motion, dX_t = μ dt + σ dW_t (real-world drift μ)
> 2. Define market price of risk: θ_t = (μ_t - r_t)/σ_t
> 3. Density process: Z_t = 𝓔(-∫₀^t θ_s dW_s) where 𝓔 is stochastic exponential
> 4. Girsanov: Under ℚ with dℚ/dℙ = Z_T, W_t^ℚ = W_t + ∫₀^t θ_s ds is ℚ-Brownian
> 5. Result: dX_t = (μ - σθ) dt + σ dW_t^ℚ = r dt + σ dW_t^ℚ (risk-neutral drift r)
>
> **🔄 Follow-Up Questions** (Expect These):
> - **Q**: What's the Novikov condition for?  
>   **A**: Ensures Z_t is a true martingale (not just local) so 𝔼[Z_T]=1 → ℚ is a probability measure
> - **Q**: What if Novikov fails?  
>   **A**: Z_t is only local martingale, 𝔼[Z_T]<1 possible → ℚ is a sub-probability (not normalized)
> - **Q**: Does this work for jump processes?  
>   **A**: Need generalized Girsanov for Lévy processes (changes both drift and jump measure via Esscher)
>
> **✓ Sanity Checks** (Do This at the Board):
> - Normalization: 𝔼^ℙ[Z_T] = 1 (verify via martingale property E[Z_T|ℱ_0] = Z_0 = 1)
> - Drift removal: Under ℚ, 𝔼^ℚ[dW_t^ℚ] = 0 (Brownian has zero drift)
> - Quadratic variation: [W^ℚ, W^ℚ]_t = t (unchanged by measure change—volatility intrinsic)
>
> **⚠️ Production Gotcha**: Girsanov is used daily on desks to price under risk-neutral measure ℚ, but **hedging happens under real-world ℙ**. A common error: A junior quant simulates under ℚ (with drift r) to compute hedge ratios. Wrong! Hedging requires real-world dynamics (drift μ) because actual P&L realizes under ℙ. Girsanov is for **pricing** (expectation under ℚ), not **hedging** (realized paths under ℙ). Mixing these causes delta mismatches. Always separate: price under ℚ, hedge under ℙ, with μ ≠ r in your simulations.

---

### 30.4.9 Local Time & Tanaka's Formula

#### Motivation
Non-smooth payoffs (absolute value, digital) require Tanaka’s formula involving local time.

#### Tanaka Formula
For a **continuous** semimartingale $X$,

$$ |X_t - a| = |X_0 - a| + \int_0^t \mathrm{sign}(X_s - a) \mathrm dX_s + L_t^a, $$

where $L_t^a$ is the (semimartingale) local time of $X$ at level $a$ and the value of $\mathrm{sign}$ at 0 is irrelevant under continuous $X$ since the set $\\{s : X_s = a\\}$ has Lebesgue measure zero (we adopt $\mathrm{sign}(0) = -1$ by convention). For a càdlàg semimartingale **with jumps**, the integrand should be the left limit $\mathrm{sign}(X_{s-}-a)$, and the formula picks up an extra sum $\sum_{s\le t}\big[|X_s - a| - |X_{s-} - a| - \mathrm{sign}(X_{s-} - a)\Delta X_s\big]$ accounting for jump contributions.

#### Finance Connection
🏦 **Finance Application (Ch 18)**: Barrier/digital option Greeks involve local time. Desk reality: quant libraries approximate local time to stabilize discrete hedging near barriers.


### 30.4.10 Stochastic Fubini Theorem

#### Statement
Let $H(t,s,\omega)$ be jointly measurable on $[0,T]\times [0,T]\times\Omega$, predictable in $s$ for each $t$, and satisfy
$\int_0^T \int_0^T \mathbb E[|H(t,s)|^2] \mathrm ds \mathrm dt \lt \infty$ (Protter, Theorem IV.65). Then the iterated stochastic / Lebesgue integrals exist and swapping the integration order is valid:

$$ \int_0^T \left( \int_0^t H(t,s) \mathrm dW_s \right) \mathrm dt = \int_0^T \left( \int_s^T H(t,s) \mathrm dt \right) \mathrm dW_s. $$


#### Finance Connection

🏦 **Finance Application (Ch 31)**: Used in Fourier pricing and variance reduction when interchanging time and randomness integrals. Desk reality: quant libraries rely on stochastic Fubini to justify rearranging loops in simulations for efficiency.


### Summary – Advanced Calculus Toolkit

> **Summary Box**
> - Malliavin calculus delivers Greeks without bumps (–).
> - Stochastic exponentials and Girsanov underpin measure changes (–).
> - Jump calculus handles Lévy models (–).
> - Rough path concepts extend to fractional models (–).
> - SDE existence and Esscher transforms guarantee well-defined dynamics and risk-neutral measures (–).
> - Local time and stochastic Fubini support kinked payoffs and integral manipulations (–).


### Mini-Glossary
- **Malliavin Derivative**: Pathwise sensitivity operator enabling Greek computation (Ch 18).
- **Stochastic Exponential**: Solution to $\mathrm dY_t = Y_t \mathrm dX_t$; density process in measure changes (Ch 14).
- **Poisson Random Measure**: Random counting measure for jumps (Ch 19, Ch 20).
- **Rough Path**: Enhanced path object enabling integration against irregular processes (Ch 29).
- **Yamada–Watanabe**: Criterion ensuring strong solutions to SDEs exist; essential for model validity (Ch 10).
- **Esscher Transform**: Measure tilt for jump models; ensures risk-neutral dynamics (Ch 20).
- **Local Time**: Cumulative time process spends at a level; appears in kinked payoff analysis (Ch 18).
- **Stochastic Fubini**: Swaps stochastic and deterministic integrals; crucial for efficient computation (Ch 31).
