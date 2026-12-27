# Chapter 36: Black-Scholes, Greeks & Hedging Mechanics

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 35](ch35_interview_pricing_theory.md) | [Ch 33 Index](ch33_interview_index.md) | [Ch 37 →](ch37_interview_vol_surface_models.md)

---

## Fast Path (Read This First)

- **Phone screen prep (30 min)**: Q36.1 (BS PDE), Q36.2 (N(d1)/N(d2)), Q36.3 (Put-Call Parity), Q36.7 (Δ/Γ/ν), Q36.12 (Delta Hedging).
- **Trader prep (1 hour)**: add Q36.10 (BS identity), Q36.11 (Theta-Gamma), Q36.13 (Gamma Scalping), Q36.14 (Pin Risk), Q36.16-18 (Vanna / Volga / Charm).
- **Quant-dev prep (1 hour)**: add Q36.6 (IV Solver), Q36.15 (Numerical Greeks), Q36.8 (Greeks Formulas).
- **Day-before cram**: practice the BS PDE derivation board sketch and the Δ/Γ/ν formulas; rehearse the theta-gamma identity.

This chapter is the vanilla-option lingua franca. Read it before Ch 37 (vol surface) or any model chapter — interviewers expect fluency here as a baseline.

---

## Overview

18 interview entries on Black-Scholes pricing, the core Greeks (Δ, Γ, ν, Θ, ρ), the Greeks identities tying them together via the BS PDE, hedging mechanics (delta hedging, gamma scalping, pin risk, numerical Greeks), and the cross-Greeks (vanna, volga, charm).

Each entry has:

- **60-Second Answer** (what to say)
- **Board Sketch** (what to draw, where applicable)
- **Difficulty rating** (Junior / Mid / Senior)
- **Follow-up questions** (where applicable)
- **Deep dive** links into the long-form chapters
- **Related** cross-links into ch34..ch43

Family sub-sections (study order):

1. [BS pricing & assumptions](#family-a-bs-pricing-assumptions) — 6 entries
2. [Core Greeks (Δ, Γ, ν)](#family-b-core-greeks) — 3 entries
3. [Greeks identities](#family-c-greeks-identities) — 2 entries
4. [Hedging mechanics](#family-d-hedging-mechanics) — 4 entries
5. [Cross-Greeks](#family-e-cross-greeks) — 3 entries

Within each sub-section, entries are sorted Phase ascending, then Difficulty ascending.

---

## Family (a) — BS Pricing & Assumptions {#family-a-bs-pricing-assumptions}

### 36.1 Derive Black-Scholes PDE {#interview-bs-pde}

| Field | Value |
| --- | --- |
| Family | BS pricing & assumptions |
| Phase | P0 (Already Done) |
| Difficulty | Junior |
| Deep dive | [Ch 11, §11.4: Deriving the BS PDE](ch11_black_scholes_model_via_replication.md#section-11-4-deriving-the-black-scholes-pde) |

**The Core Question**:

Given a stock $S_t$ that diffuses randomly and an option $V(S_t, t)$ written on it, what equation must $V$ satisfy if no arbitrage is allowed?

The answer is the **Black-Scholes PDE**. The path to it — Itô + replication + no-arbitrage — is the single most important argument in derivatives pricing. Master it once, and you'll see the same skeleton in local-vol, stochastic-vol, jump-diffusion, and rates models.

**Setup**:

You are given two ingredients:

- A stock following geometric Brownian motion under the real-world measure $\mathbb{P}$:

$$dS_t = \mu S_t dt + \sigma S_t dW_t$$

- An option price $V(S, t)$ — a smooth function (twice-differentiable in $S$, once in $t$). You don't yet know $V$; the PDE you derive *defines* it implicitly.

No measure change. No expectation. Pure local hedging.

**Step 1 — Itô on $V(S, t)$**:

Itô's lemma for a smooth function of a diffusion gives:

$$dV = V_t dt + V_S dS + \frac{1}{2} V_{SS} (dS)^2$$

The quadratic variation is $(dS)^2 = \sigma^2 S^2 dt$ (heuristically, $dW^2 = dt$). Substitute $dS$ and group:

$$dV = \left[V_t + \mu S V_S + \frac{1}{2}\sigma^2 S^2 V_{SS}\right] dt + \sigma S V_S dW$$

The $dW$ term is the option's source of randomness. *Killing it is the whole game.*

**Step 2 — Build a Self-Financing Hedge**:

Hold one option long, short $\Delta$ shares:

$$\Pi = V - \Delta S$$

Differentiate, treating $\Delta$ as locally constant — this is the **self-financing** assumption (we rebalance using only the existing portfolio, never injecting fresh cash):

$$d\Pi = dV - \Delta dS$$

Plug in both pieces:

$$d\Pi = \left[V_t + \mu S V_S + \frac{1}{2}\sigma^2 S^2 V_{SS} - \mu S \Delta\right] dt + \left[\sigma S V_S - \sigma S \Delta\right] dW$$

**Choose $\Delta = V_S$.** Two miracles happen at once:

- The $dW$ coefficient $\sigma S(V_S - \Delta) = 0$ — the portfolio is locally **risk-free**.
- The $\mu$-bearing terms $\mu S V_S - \mu S \Delta$ also cancel — the drift $\mu$ disappears entirely.

What remains is purely deterministic:

$$d\Pi = \left[V_t + \frac{1}{2}\sigma^2 S^2 V_{SS}\right] dt$$

**Step 3 — No-Arbitrage Closes the Equation**:

A locally risk-free portfolio must earn the risk-free rate $r$ — otherwise you arbitrage it against a bank deposit:

$$d\Pi = r \Pi dt = r(V - V_S S) dt$$

Equate the two expressions for $d\Pi$ and rearrange:

$$\boxed{V_t + r S V_S + \frac{1}{2}\sigma^2 S^2 V_{SS} - r V = 0}$$

This is the **Black-Scholes PDE** — a backward parabolic equation, solved from a known terminal condition (the payoff at $T$) backward to today.

**Why $\mu$ Disappears (the Headline Insight)**:

The most counterintuitive feature: $\mu$, the stock's expected return, **does not appear** in the PDE. Two equivalent ways to see why:

- **Hedging view**: once you set $\Delta = V_S$, the option's drift exposure $\mu S V_S$ is exactly offset by the hedge's drift exposure $\mu S \Delta$. The hedger profits from *moves around the drift* — captured by $\sigma$ — not from the drift itself.
- **Risk-neutral view**: pricing depends only on risk-adjusted drift, which for tradable assets is $r$. The real-world drift $\mu$ contains a risk premium, but a hedged book carries no risk and so claims none of that premium.

**Practical consequence**: two traders with opposite views on whether $S$ goes up or down can still agree exactly on the option's fair value — provided they agree on $\sigma$ and $r$. This is why option desks talk in *vols*, not in *forecasts*.

**The PDE Term-by-Term (Greeks identity in disguise)**:

| Term | Greek | Meaning |
| --- | --- | --- |
| $V_t$ | $\Theta$ (theta) | Time decay |
| $r S V_S$ | $r S \Delta$ | Carry on the delta hedge |
| $\frac{1}{2}\sigma^2 S^2 V_{SS}$ | $\frac{1}{2}\sigma^2 S^2 \Gamma$ | Convexity from quadratic variation |
| $-rV$ | — | Discounting of value |

Read aloud: **theta + carry + gamma convexity = discounting**. This is the same identity that links theta and gamma for a delta-hedged book (see Q36.10 and Q36.11).

**Boundary / Terminal Conditions**:

The PDE alone doesn't pin down a unique solution; you also specify:

- **Terminal condition**: $V(S, T) = \mathrm{payoff}(S)$. For a European call, $V(S, T) = \max(S - K, 0)$.
- **Spatial boundaries**: $V(0, t) = 0$ (call) or $K e^{-r(T-t)}$ (put), plus growth conditions as $S \to \infty$.

Different payoffs $\to$ same PDE, different solutions. The PDE is universal; the boundary data is contract-specific.

**Five Standing Assumptions (and how reality breaks each)**:

1. **Constant $\sigma$** — violated by the implied volatility smile.
2. **Continuous trading** — violated by discrete rehedging windows and market closes.
3. **No transaction costs** — violated by spreads, fees, market impact.
4. **Borrow / lend freely at $r$** — violated by funding spreads (FVA, repo specials).
5. **GBM dynamics, no jumps** — violated by gap risk, earnings, central-bank surprises.

Every assumption fails in real markets, yet BS remains the universal language: Greeks are defined relative to it, implied vol is the trader's quote, and richer models reduce to BS as their extra parameters vanish.

**Three Routes to Solve the PDE**:

- **Closed form** (lognormal payoffs): substitute $x = \ln S$, $\tau = T - t$ to reduce to the heat equation, then to a Gaussian integral. Yields the Black-Scholes formula $C = S N(d_1) - K e^{-rT} N(d_2)$ for European calls.
- **Finite differences**: discretize $(S, t)$ and step backward via implicit, explicit, or Crank-Nicolson schemes. Robust for arbitrary payoffs and the standard tool for American exercise.
- **Feynman-Kac**: convert the PDE to an expectation $V = e^{-rT} \mathbb{E}^{\mathbb{Q}}[\mathrm{payoff}(S_T)]$ and evaluate by Monte Carlo or quadrature. Same answer, computed by simulating $S$ under the risk-neutral measure $\mathbb{Q}$.

All three yield the same number; the choice among them is an engineering decision (payoff smoothness, dimensionality, early exercise).

**Why This Matters in Practice**:

- **Greeks live inside this PDE.** Every $\Delta$, $\Gamma$, $\Theta$, $\nu$, $\rho$ on a desk's risk report is a partial derivative of a solution to it.
- **The PDE is a template.** Local vol replaces $\sigma^2$ with $\sigma(S, t)^2$. Continuous dividends shift drift to $r - q$. Stochastic rates upgrade $r$ to $r(t)$. The skeleton survives every extension.
- **Hedging is a real mechanism, not a derivation trick.** Real desks rebalance $\Delta$ continuously and *realize* the gamma convexity that the PDE prices in. Theta P&L is what they pay for the privilege.

**One-Line Memory Hook**:

> Itô gives randomness, the hedge $\Delta = V_S$ kills randomness, no-arbitrage forces the rest to grow at $r$.
>
> $\mu$ disappears the moment you set $\Delta = V_S$ — that's why two traders with opposite views can agree on the option price.

**Board Sketch**:
```
1. Apply Itô to V(S,t) → drift + diffusion terms
2. Hedge: Π = V - ΔS, choose Δ=V_S
3. dΠ = [V_t + ½σ²S²V_SS] dt (no dW!)
4. No-arb: dΠ = rΠ dt
5. BS PDE: V_t + ½σ²S²V_SS + rSV_S - rV = 0
   [Note: μ disappeared!]
```

**Difficulty**: Junior (most-asked derivation, appears in 85% of interviews)

**Follow-up questions**:
- **Q**: Why does $\mu$ disappear?
  **A**: The hedge portfolio $\Pi = V - V_S \cdot S$ is locally risk-free (no $dW$ term). By no-arbitrage, it must grow at risk-free rate $r$, not risky rate $\mu$. The hedge removes exposure to $\mu$.
- **Q**: What if stock pays dividends at rate $q$?
  **A**: Replace $rS V_S$ with $(r-q)S V_S$ in the PDE. Intuition: under $\mathbb{Q}$ the cum-dividend total return must be $r$, so the price drift becomes $r - q$ (the holder picks up $q$ from dividends).
- **Q**: What are the assumptions?
  **A**: (1) Constant $\sigma$, (2) continuous trading, (3) no transaction costs, (4) can borrow/lend at $r$, (5) log-normal stock price (no jumps).
- **Q**: How do you solve the PDE?
  **A**: Terminal condition $V(S,T) = \max(S-K,0)$ for call. Solve backward in time using finite differences, or transform to heat equation, or use Feynman-Kac to convert to expectation.

**Deep dive**: [Ch 11, §11.4: Deriving the BS PDE](ch11_black_scholes_model_via_replication.md#section-11-4-deriving-the-black-scholes-pde)

**Related**: [Itô's lemma](ch34_interview_foundations_stoch_calc.md#interview-ito-lemma), [No-arbitrage](ch35_interview_pricing_theory.md#interview-no-arbitrage), [Replication](ch35_interview_pricing_theory.md#interview-replication), [Greeks](#interview-greeks)

---

### 36.2 Explain N(d₁) vs N(d₂) in Black-Scholes {#interview-d1-d2}

| Field | Value |
| --- | --- |
| Family | BS pricing & assumptions |
| Phase | P0 (Already Done) |
| Difficulty | Junior |
| Deep dive | [Ch 11, §11.5.2: Black-Scholes Formula](ch11_black_scholes_model_via_replication.md#section-11-5-2-the-closed-form-solution---the-black-scholes-formula), [Ch 14, §14.5: Applications (P→Q)](ch14_change_of_measure_girsanov.md#section-14-5-applications-of-girsanov-theorem) |

**The Core Question**:

In the Black-Scholes call formula

$$C = S \cdot N(d_1) - K e^{-rT} \cdot N(d_2)$$

what *exactly* are $N(d_1)$ and $N(d_2)$, and why do they differ by $\sigma\sqrt{T}$?

The shallow answer — that $N(d_1)$ is delta and $N(d_2)$ is the probability of finishing ITM — is true but hides the deeper structure. Both $N(d_1)$ and $N(d_2)$ are **probabilities of finishing ITM** — but **under different probability measures**. The $\sigma\sqrt{T}$ gap is the price of switching measures, and it's the same gap that drives the change-of-numeraire trick everywhere else in pricing.

**Setup**:

The two arguments:

$$d_1 = \frac{\ln(S/K) + (r + \frac{1}{2}\sigma^2)T}{\sigma\sqrt{T}}, \qquad d_2 = d_1 - \sigma\sqrt{T}$$

So $d_1$ has $+\frac{1}{2}\sigma^2 T$ in the numerator and $d_2$ has $-\frac{1}{2}\sigma^2 T$. The shift $\sigma\sqrt{T}$ between them is small for short maturities and large for long ones. *Where does this shift come from?*

**The Standard Decomposition**:

Risk-neutral pricing gives:

$$C = e^{-rT} \mathbb{E}^{\mathbb{Q}}\left[(S_T - K)^+\right] = e^{-rT} \mathbb{E}^{\mathbb{Q}}\left[S_T \mathbf{1}_{S_T \gt K}\right] - K e^{-rT} \mathbb{Q}(S_T \gt K)$$

Two pieces:

- **Term A** $= e^{-rT} \mathbb{E}^{\mathbb{Q}}[S_T \mathbf{1}_{S_T \gt K}]$ — discounted expected stock value, *paid only when ITM*.
- **Term B** $= -K e^{-rT} \mathbb{Q}(S_T \gt K)$ — discounted strike, paid only when ITM.

The job ahead is to show Term A $= S \cdot N(d_1)$ and Term B $= -K e^{-rT} \cdot N(d_2)$, with each $N(\cdot)$ a probability *under a different measure*.

**Term B — $N(d_2)$ is the Risk-Neutral ITM Probability**:

Under $\mathbb{Q}$, the log-stock is Gaussian:

$$\ln S_T = \ln S_0 + \left(r - \frac{1}{2}\sigma^2\right) T + \sigma\sqrt{T} Z, \quad Z \sim N(0, 1)$$

The $-\frac{1}{2}\sigma^2$ is Itô's correction in $d \ln S = (r - \frac{1}{2}\sigma^2) dt + \sigma dW$ — the level drift is $r$, but the log drift is lower. So:

$$\mathbb{Q}(S_T \gt K) = \mathbb{Q}\left(Z \gt \frac{\ln(K/S) - (r - \frac{1}{2}\sigma^2)T}{\sigma\sqrt{T}}\right) = N(d_2)$$

In words: $N(d_2)$ is **the risk-neutral probability that the call finishes in the money**.

**Term A — $N(d_1)$ Lives Under a Different Measure**:

Term A is harder because of the $S_T$ inside the expectation. The slick approach is to **change the numeraire**.

Define the *stock-numeraire measure* $\mathbb{Q}^S$ via the Radon-Nikodym derivative

$$\frac{d \mathbb{Q}^S}{d \mathbb{Q}} = \frac{S_T / B_T}{S_0 / B_0} = \frac{e^{-rT} S_T}{S_0}, \qquad B_t = e^{rt}$$

Under $\mathbb{Q}^S$, prices measured *in units of stock* are martingales. Substituting the RN weight into Term A:

$$e^{-rT} \mathbb{E}^{\mathbb{Q}}\left[S_T \mathbf{1}_{S_T \gt K}\right] = S_0 \cdot \mathbb{E}^{\mathbb{Q}^S}\left[\mathbf{1}_{S_T \gt K}\right] = S_0 \cdot \mathbb{Q}^S(S_T \gt K)$$

So $S \cdot N(d_1)$ literally means: **today's stock price, times the probability of finishing ITM measured under the stock-numeraire**.

Under $\mathbb{Q}^S$, Girsanov shifts the drift of $\ln S$ by $+\sigma^2$, giving log-drift $r + \frac{1}{2}\sigma^2$. The Gaussian calculation now yields:

$$\mathbb{Q}^S(S_T \gt K) = N\left(\frac{\ln(S/K) + (r + \frac{1}{2}\sigma^2)T}{\sigma\sqrt{T}}\right) = N(d_1)$$

The $+\frac{1}{2}\sigma^2 T$ in the $d_1$ numerator is the *new* drift correction — exactly $\sigma^2 T$ above the $d_2$ drift, which after dividing by $\sigma\sqrt{T}$ yields the $\sigma\sqrt{T}$ gap between $d_1$ and $d_2$.

**Side-by-Side**:

| Property | $N(d_1)$ | $N(d_2)$ |
| --- | --- | --- |
| Probability of | $S_T \gt K$ | $S_T \gt K$ |
| Under measure | $\mathbb{Q}^S$ (stock numeraire) | $\mathbb{Q}$ (bank-account / money-market numeraire) |
| Drift of $\ln S$ | $r + \frac{1}{2}\sigma^2$ | $r - \frac{1}{2}\sigma^2$ |
| Also equals | $\Delta = \partial C / \partial S$ | risk-neutral exercise prob |
| Used for | hedging (shares per option) | risk-neutral pricing |

Same event ("call ends ITM"). Different measure. Different number.

**Why the Two Probabilities Differ (the intuition)**:

- Under $\mathbb{Q}$, the *log* drift of $S$ is $r - \frac{1}{2}\sigma^2$ — Itô's correction lowers it even though the level drift is $r$.
- Under $\mathbb{Q}^S$, measuring wealth in shares up-weights paths where $S_T$ is large, because paths with high $S_T$ carry larger Radon-Nikodym weight $S_T / (S_0 e^{rT})$. Since "ITM" is itself a high $S_T$ event, $\mathbb{Q}^S(\mathrm{ITM}) \gt \mathbb{Q}(\mathrm{ITM})$.

So $N(d_1) \gt N(d_2)$ for any $\sigma, T \gt 0$ — the gap is exactly the Girsanov drift shift induced by switching numeraires from cash to shares.

**Two Probabilities, Two Jobs**:

The two terms in the BS formula are doing **different jobs**:

- $S \cdot N(d_1)$ — the *stock leg* of the replicating portfolio. Hold $N(d_1)$ shares to replicate the call's stock exposure. Hence $N(d_1) = \Delta$.
- $K e^{-rT} \cdot N(d_2)$ — the *bond leg*. Borrow this amount of cash today; on exercise it pays the strike $K$. The factor $N(d_2)$ accounts for "only borrow if you'll exercise."

The call decomposes into: long $N(d_1)$ shares, short $K e^{-rT} N(d_2)$ in cash. Each leg lives naturally under its own numeraire.

**Concrete Numerical Feel**:

Take $S = K = 100$, $r = 5\\%$, $\sigma = 30\\%$, $T = 1$ year:

- $d_1 = (0 + 0.0950) / 0.30 \approx 0.317 \Rightarrow N(d_1) \approx 0.624$
- $d_2 = d_1 - 0.30 \approx 0.017 \Rightarrow N(d_2) \approx 0.507$
- Gap: $0.624 - 0.507 = 0.117$ — sizeable for a 1-year ATM option.

Reading the numbers:

- Risk-neutral probability of finishing ITM ≈ **51%** — barely better than a coin flip.
- Stock-numeraire probability ≈ **62%** — paths with high $S_T$ get extra weight.
- Delta ≈ **0.624** — hedge by holding 62 shares per 100-call.

Limits:

- $T \to 0$ at ATM: both $N(d_1)$ and $N(d_2)$ tend to $0.5$ (no time, no convexity).
- $T \to \infty$: $d_1 \to +\infty$ so $N(d_1) \to 1$ (the stock-leg saturates at $S$), and $K e^{-rT} N(d_2) \to 0$ because the discount factor crushes the strike-leg, so $C \to S$ (the no-dividend ceiling).

**Put Analogue**:

For the European put:

$$P = K e^{-rT} \cdot N(-d_2) - S \cdot N(-d_1)$$

Same decomposition, opposite signs. Put delta: $\Delta_{\text{put}} = -N(-d_1) = N(d_1) - 1$, always negative.

**Why This Matters in Practice**:

- **Hedging is $N(d_1)$, pricing is $N(d_2)$.** A trader rebalancing delta uses $N(d_1)$; a structurer estimating exercise probability uses $N(d_2)$. They are not interchangeable.
- **Change of numeraire is the master tool.** This decomposition is the prototype: anytime you see a price as a difference of expected payoffs, ask "what is each term's natural numeraire?" Forward measures, $T$-forward measures, and swap-rate measures all use the same trick.
- **Don't quote $N(d_2)$ as "the probability of exercise."** It's the probability under $\mathbb{Q}$. The real-world probability uses the stock's true drift $\mu$, not $r$ — they coincide only when the equity risk premium is zero.

**One-Line Memory Hook**:

> $N(d_1)$ is the ITM probability when you measure in **shares**; $N(d_2)$ is the ITM probability when you measure in **dollars**. The $\sigma\sqrt{T}$ gap is the cost of switching numeraires.
>
> Same event, different lenses: $N(d_1) = \Delta$ for hedging; $N(d_2) = \mathbb{Q}(\mathrm{ITM})$ for pricing.

**Board Sketch**:
```
C = S·N(d₁) - K·e^(-rT)·N(d₂)
    ↑           ↑
  Delta      Q(ITM)
  = Q^S(ITM)

d₁ = [ln(S/K) + (r+½σ²)T] / σ√T   ← under Q^S (stock-numeraire)
d₂ = [ln(S/K) + (r-½σ²)T] / σ√T   ← under Q (bank-account-numeraire)
     d₂ = d₁ - σ√T   (the σ√T gap is the Girsanov shift)
```

**Difficulty**: Mid (subtle measure change, asked in 60% of interviews for researchers/traders)

**Follow-up questions**:
- **Q**: What measure for $N(d_2)$?
  **A**: Risk-neutral measure $\mathbb{Q}$ (bank-account numeraire $B_t = e^{rt}$): $N(d_2) = \mathbb{Q}(S_T \gt K)$.
- **Q**: What measure for $N(d_1)$?
  **A**: Stock-numeraire measure $\mathbb{Q}^S$ (numeraire $S_t$): $N(d_1) = \mathbb{Q}^S(S_T \gt K)$. Also equals $\Delta = \frac{\partial C}{\partial S}$.
- **Q**: For put, what are the expressions?
  **A**: $P = K e^{-rT} N(-d_2) - S \cdot N(-d_1)$. Put delta: $\Delta_{put} = N(d_1) - 1 = -N(-d_1)$ (negative, as expected).
- **Q**: Why the $\frac{1}{2}\sigma^2 T$ term?
  **A**: It comes from Itô's correction in $d \ln S$. Under $\mathbb{Q}$, the level drift of $S$ is $r$, but the log drift is $r - \tfrac{1}{2}\sigma^2$. Under $\mathbb{Q}^S$, Girsanov shifts the log drift up by $\sigma^2$ to $r + \tfrac{1}{2}\sigma^2$. The $\sigma\sqrt{T}$ gap between $d_1$ and $d_2$ is exactly this Girsanov drift adjustment, divided by $\sigma\sqrt{T}$.

**Deep dive**: [Ch 11, §11.5.2: Black-Scholes Formula](ch11_black_scholes_model_via_replication.md#section-11-5-2-the-closed-form-solution---the-black-scholes-formula), [Ch 14, §14.5: Applications (P→Q)](ch14_change_of_measure_girsanov.md#section-14-5-applications-of-girsanov-theorem)

**Related**: [Risk-neutral pricing](ch35_interview_pricing_theory.md#interview-risk-neutral), [Delta](#interview-delta), [Girsanov](ch35_interview_pricing_theory.md#interview-girsanov), [Change of numeraire](ch35_interview_pricing_theory.md#interview-numeraire)

---

### 36.3 Derive Put-Call Parity {#interview-put-call-parity}

| Field | Value |
| --- | --- |
| Family | BS pricing & assumptions |
| Phase | P0 (Already Done) |
| Difficulty | Junior |
| Deep dive | [Ch 11: Put-Call Parity](ch11_black_scholes_model_via_replication.md#verification-put-call-parity) |

**The Core Question**:

For European options on the same underlying with the same strike $K$ and expiry $T$, what's the relationship between the call price $C$ and the put price $P$?

The answer is **put-call parity**:

$$C - P = S - K e^{-rT}$$

What makes this remarkable is that the identity is **model-free**. It doesn't matter whether the stock follows GBM, jumps, has stochastic vol, or fat tails — the parity holds as a pure no-arbitrage relation, provided the underlying is tradable and you can lend or borrow at $r$.

**Setup — Two Portfolios with Identical Payoffs**:

Compare two portfolios at maturity:

| Portfolio | Today's Cost | Payoff at $T$ |
| --- | --- | --- |
| A: long call, short put | $C - P$ | $\max(S_T - K, 0) - \max(K - S_T, 0)$ |
| B: long stock, borrow $K e^{-rT}$ | $S - K e^{-rT}$ | $S_T - K$ |

Portfolio A's payoff resolves cleanly:

- If $S_T \gt K$: call pays $S_T - K$, put is worthless, total $= S_T - K$.
- If $S_T \lt K$: call is worthless, short-put liability is $K - S_T$, total $= -(K - S_T) = S_T - K$.
- At $S_T = K$: both legs zero, total $= 0 = S_T - K$.

So Portfolio A pays $S_T - K$ **regardless of path or distribution**. Portfolio B pays $S_T - K$ trivially. Same payoff $\Rightarrow$ same price.

**The Argument (Static, Model-Free Replication)**:

Two portfolios with identical payoffs at $T$ must have identical prices today — otherwise the cheap one is bought, the expensive one sold, and the difference pocketed for free. Hence:

$$C - P = S - K e^{-rT}$$

What makes this argument unusually strong:

- **No model**: GBM, Heston, Merton jumps, Bachelier — all yield the same identity.
- **Static replication**: no dynamic hedging required. Set up A or B today, hold to expiry, done.
- **Universal underlyings**: equities, indexes, FX, commodities — anywhere a call and a put make sense.

Any pricing model that violates put-call parity for European options is broken.

**Failure Modes (Real-World Frictions)**:

The frictionless ideal is rare. Real markets introduce small corrections:

- **American options** — early exercise breaks the symmetry. The American put has extra value from exercising before $T$, so $P_{\text{Am}} \gt P_{\text{Eur}}$. Parity becomes a two-sided inequality:

$$S - K \le C_{\text{Am}} - P_{\text{Am}} \le S - K e^{-rT}$$

- **Discrete dividends** — pay $d_i$ at time $t_i$. Replace $S$ with $S - D$ where $D = \sum d_i e^{-r t_i}$:

$$C - P = S - D - K e^{-rT}$$

- **Stock-loan / borrow cost** — shorting requires paying a borrow rate $b$. The stock leg becomes $S e^{-bT}$:

$$C - P = S e^{-bT} - K e^{-rT}$$

- **Funding spreads** (post-2008) — strike payment and stock leg may discount on different curves (FVA shows up here).
- **Bid-ask spreads** — any apparent violation must exceed the round-trip transaction cost to be tradable.
- **Pin risk at expiry** — assignment uncertainty for ATM options can break observed parity at the close.

Each friction adds a small term but preserves the "spread between call, put, stock, bond is tightly bounded" structure.

**Arbitrage Detection (How to Profit from a Violation)**:

Suppose you observe $C - P \gt S - K e^{-rT}$ (beyond frictions) — call overpriced relative to put-stock-bond. The arbitrage:

1. **Short the call** — collect $C$.
2. **Long the put** — pay $P$.
3. **Long the stock** — pay $S$.
4. **Borrow $K e^{-rT}$** at rate $r$ — receive cash now, owe $K$ at $T$.

Today's net cash: $C - P - S + K e^{-rT} \gt 0$ — locked-in profit at $t = 0$.

At expiration:

- If $S_T \gt K$: short call assigned (deliver stock at $K$); put worthless; pay back loan $K$. Net flow $= 0$.
- If $S_T \lt K$: short call expires; put pays $K - S_T$; sell stock at $S_T$, pay loan $K$. Net flow $= 0$.

Risk-free profit at $t = 0$, zero exposure thereafter. Reverse all four legs if the inequality flips (put overpriced).

**Practical Uses of Put-Call Parity**:

- **Synthetic positions** — call $-$ put $=$ forward; long call + short put + lend $K e^{-rT}$ replicates long stock. Useful when the stock is hard to borrow or carry costs differ across legs.
- **Implied dividend / borrow extraction** — market makers don't read dividend forecasts; they back $D$ (or borrow rate $b$) out of observed $C, P, S, K, r, T$. The implied number is what the market is *actually* pricing.
- **Sanity checks for any options model** — must reproduce put-call parity for Europeans. A discrepancy means a bug.
- **Conversion / reversal trades** — market-maker mainstay. Lock in tiny mispricings between $C$, $P$, $S$, and the bond.

**Sign Conventions to Remember**:

Put-call parity is most often written as $C - P = S - K e^{-rT}$, but other arrangements appear:

- $C + K e^{-rT} = P + S$ — "call plus discounted strike equals put plus stock"
- $P - C = K e^{-rT} - S$ — flipped sign (used when $K e^{-rT} \gt S$)

All equivalent. Pick the form whose left-hand side is what you have and right-hand side is what you want.

**One-Line Memory Hook**:

> Same payoff at $T$ implies same price today. The call-put-stock-bond rectangle is the most rigid structure in pricing — any model that breaks it is broken.
>
> $C - P = S - K e^{-rT}$. Memorize this; everything else is friction.

**Board Sketch**:
```
Portfolio A: Buy call C, sell put P
→ Payoff_T = (S_T - K)⁺ - (K - S_T)⁺ = S_T - K

Portfolio B: Buy stock S, borrow Ke^(-rT)
→ Payoff_T = S_T - K

No-arbitrage: Cost_A = Cost_B
→ C - P = S - Ke^(-rT) ✓
```

**Difficulty**: Junior (standard question, 85% of interviews)

**Follow-up questions**:
- **Q**: Does this hold for American options?
  **A**: No! American put has early exercise value, so $P_{Am} \gt P_{Eur}$. This breaks parity. Inequality: $S - K \leq C_{Am} - P_{Am} \leq S - K e^{-rT}$.
- **Q**: What if stock pays dividends?
  **A**: Replace $S$ with $S - PV(\text{divs})$: $C - P = S - D - K e^{-rT}$ where $D = \sum d_i e^{-r t_i}$.
- **Q**: How to detect arbitrage from put-call parity violation?
  **A**: If $C - P \gt S - K e^{-rT} + \epsilon$ (beyond bid-ask spreads): sell the (overpriced) call, buy the put, buy the stock, **borrow** $K e^{-rT}$. Today's net cash is $C - P - S + K e^{-rT} = \epsilon \gt 0$; at $T$ the four legs settle to zero regardless of $S_T$. (Reverse all four legs if the inequality flips.)
- **Q**: Real-world frictions?
  **A**: (1) Borrow costs (stock loan), (2) bid-ask spreads, (3) pin risk at expiration, (4) early assignment risk (American), (5) transaction costs.

**Deep dive**: [Ch 11: Put-Call Parity](ch11_black_scholes_model_via_replication.md#verification-put-call-parity)

**Related**: [No-arbitrage](ch35_interview_pricing_theory.md#interview-no-arbitrage), [American options](ch41_interview_american_exotics.md#interview-american), [Dividends](#interview-dividends), [Replication](ch35_interview_pricing_theory.md#interview-replication)

---

### 36.4 Black-Scholes Assumptions {#interview-bs-assumptions}

| Field | Value |
| --- | --- |
| Family | BS pricing & assumptions |
| Phase | P0 (Already Done) |
| Difficulty | Junior |
| Deep dive | [Ch 11, §11.7: Model Assumptions](ch11_black_scholes_model_via_replication.md#section-11-7-1-the-seven-assumptions-revisited) |

**The Core Question**:

What assumptions does the Black-Scholes model rely on, and what does each one buy you mathematically?

The model lives in a fictional "perfect market" where every assumption matters: removing any single one either kills the closed-form solution or invalidates the hedging argument. Knowing each assumption — and how reality breaks it — is what separates "I memorized BS" from "I understand BS."

**The Seven Standing Assumptions**:

| # | Assumption | What it buys mathematically | How reality breaks it | Model that fixes it |
| --- | --- | --- | --- | --- |
| 1 | Lognormal stock: $dS = \mu S dt + \sigma S dW$ | Closed-form $C = S N(d_1) - K e^{-rT} N(d_2)$; $S$ stays positive | Fat tails, jumps on earnings/news | Merton jump-diffusion; Lévy models |
| 2 | Constant volatility $\sigma$ | Single parameter; BS PDE has constant coefficients | Implied vol smile / skew is real | Local vol (Dupire); stochastic vol (Heston, SABR) |
| 3 | Constant risk-free rate $r$ | Discount factor $e^{-rT}$ has a closed form | Term structure; post-2008 multi-curves | Hull-White; HJM; multi-curve discounting |
| 4 | Continuous trading; no transaction costs | Self-financing condition closes the PDE | Discrete rehedging; bid-ask + fees | Whalley-Wilmott bands; replication-with-cost |
| 5 | No dividends (or continuous yield $q$) | Stock has clean drift; no jumps at ex-date | Discrete equity dividends, special divs | Forward-price formulation; trees with ex-div nodes |
| 6 | Borrow / lend freely at $r$ | Same rate on both legs of the hedge | Funding spreads, repo specials | FVA / multi-curve frameworks |
| 7 | No arbitrage; markets clear | Sets price = cost of replication | Limits to arbitrage; illiquid names | Bid-ask quotes; model risk capital |

The "Standard 5" interview answer is usually 1, 2, 4, 5, plus a "no-arbitrage" catch-all — but a senior interviewer expects you to mention rates and funding too.

**Why Each Assumption Matters (the mechanism)**:

- **Lognormal $S$** — keeps $S$ positive (stocks can't go below zero) and gives the $\frac{1}{2}\sigma^2 T$ Itô correction. Without it, the BS formula doesn't follow.
- **Constant $\sigma$** — turns the BS PDE into a linear PDE with constant coefficients, hence a closed form via the heat equation.
- **Constant $r$** — lets you discount the strike payment with a single factor $e^{-rT}$. With time-varying $r(t)$ the discount becomes $\exp\left(-\int_0^T r(s) ds\right)$ — solvable, not closed-form.
- **Continuous trading + no costs** — lets you hold $\Delta = V_S$ shares *exactly*. With discrete trading or costs, the hedge has tracking error and realized P&L deviates from theoretical.
- **No dividends** — keeps the stock from jumping at ex-dates. With dividends, replace $S$ with $S - D$ (PV of divs) or use a forward-price formulation.
- **Borrow / lend at $r$** — the hedge portfolio earns $r$ on long cash and pays $r$ on short. With a funding spread, the right discount rate for hedging differs from the curve rate.
- **No arbitrage** — the engine of the BS argument. If any tradable wedge exists between $V$ and the replicating portfolio, the model price is not the market price.

**Where the Pricing Fails Most Visibly**:

- **Implied vol smile** (#2 broken) — empirically, OTM puts trade richer than BS predicts. Cause: market assigns extra probability to large downward moves (crash risk).
- **Earnings / event jumps** (#1 broken) — GBM assigns near-zero probability to $\gt 5\sigma$ moves; reality has them often.
- **Discrete dividends** (#5 broken) — equity options on AAPL, MSFT, etc. show dislocations near ex-dates.
- **Funding-induced bid-ask** (#6 broken) — post-2008 funding spreads inflate hedge costs, especially for long-dated options.
- **High borrow** (small caps, hard-to-borrow names) — synthetic forward $C - P$ implies a different "stock price" than the listed $S$.

**What Survives Despite All Seven Violations**:

Despite every assumption being violated, BS remains the universal language of options trading because:

- **Implied vol is the trader's quote.** Nobody quotes options in dollars; everyone quotes in BS-implied vol. This factors out everything BS gets right and leaves $\sigma_{\text{imp}}$ as the residual market signal.
- **Greeks are defined relative to BS.** $\Delta$, $\Gamma$, $\Theta$, $\nu$, $\rho$ are partial derivatives of the BS price. Even when traders use Heston or local vol, they often translate back to "BS-equivalent" Greeks for risk reports.
- **Richer models reduce to BS in limiting cases.** Heston with $\xi \to 0$ is BS; local vol with constant $\sigma(S, t)$ is BS; jump-diffusion with zero jump intensity is BS. They are all corrections, not replacements.
- **Static hedges (parity, butterflies, calendar spreads) need none of the dynamic assumptions** and remain robust beyond BS.

**Practical Diagnostic — Should I Use BS Here?**

When someone hands you a BS price for a real option, ask:

1. **Is implied vol available from a liquid market?** If yes, the BS price with market $\sigma_{\text{imp}}$ is the right benchmark.
2. **Is the option short-dated and ATM?** BS approximates well; smile bias is small.
3. **Is the option OTM, long-dated, or near earnings?** BS will systematically misprice. Use a smile-aware model.
4. **Are there discrete dividends or special events before expiry?** Adjust the forward; raw BS will miss.

**One-Line Memory Hook**:

> BS assumes a frictionless market: constant $\sigma$, constant $r$, GBM stock, no jumps, no dividends, continuous trading, no arbitrage.
>
> Every assumption fails in real markets — yet BS survives because implied vol is the language, Greeks are defined on BS, and richer models are corrections, not replacements.

**Difficulty**: Junior (foundational, 85% of interviews)

**Deep dive**: [Ch 11, §11.7: Model Assumptions](ch11_black_scholes_model_via_replication.md#section-11-7-1-the-seven-assumptions-revisited)

**Related**: [Black-Scholes PDE](#interview-bs-pde), [Vol smile](ch37_interview_vol_surface_models.md#interview-implied-vol), [Transaction costs](ch43_interview_rates_cross_asset_desk.md#interview-transaction-costs), [Dividends](#interview-dividends-bs)

---

### 36.5 Implied Volatility Solver {#interview-implied-vol-solver}

<a id="interview-newton-raphson"></a>

| Field | Value |
| --- | --- |
| Family | BS pricing & assumptions |
| Phase | P3 (High Priority) |
| Difficulty | Junior |
| Deep dive | [Ch 18, §18.3.1: Implied Vol Inversion](ch18_greeks_transform_methods_calibration.md#section-18-3-1-implied-volatility-inversion-3-pages) |

**The Core Question**:

You see a market call price $C_{\text{mkt}}$. The Black-Scholes formula $C_{\text{BS}}(\sigma)$ is a function of one unknown — volatility $\sigma$. The inverse problem is to find the $\sigma_{\text{imp}}$ such that

$$C_{\text{BS}}(\sigma_{\text{imp}}) = C_{\text{mkt}}$$

There's no closed form. You need a numerical solver, and the standard answer is Newton-Raphson — but a senior interviewer will probe what breaks it and how production code handles edge cases.

**Why the Inverse Problem Is Well-Posed**:

For European calls, $C_{\text{BS}}(\sigma)$ has a clean structure:

- **Monotone in $\sigma$** — vega $\nu = \partial C / \partial \sigma \gt 0$ always, so at most one $\sigma_{\text{imp}}$ exists.
- **Continuous and smooth** — $C_{\text{BS}}$ is infinitely differentiable in $\sigma$.
- **Range covers all sensible prices** — as $\sigma \to 0$, $C \to (S - K e^{-rT})^+$ (the discounted-forward intrinsic). As $\sigma \to \infty$, $C \to S$. Any market quote in $\left[(S - K e^{-rT})^+, S\right]$ has a unique $\sigma_{\text{imp}}$.

If $C_{\text{mkt}}$ falls outside that range, there's a no-arbitrage violation (or a bad quote). Always range-check first.

**Newton-Raphson Iteration**:

Define $f(\sigma) = C_{\text{BS}}(\sigma) - C_{\text{mkt}}$. We want $f(\sigma_{\text{imp}}) = 0$. Newton's method:

$$\sigma_{n+1} = \sigma_n - \frac{f(\sigma_n)}{f'(\sigma_n)} = \sigma_n - \frac{C_{\text{BS}}(\sigma_n) - C_{\text{mkt}}}{\nu(\sigma_n)}$$

Each iteration: price the option, compute vega, step toward the root. With a reasonable starting guess, **convergence is quadratic** — typically 3-5 iterations to machine precision.

**Initial Guess (the under-rated step)**:

Newton is fast *given* a good start. Common choices:

- **Brenner-Subrahmanyam (ATM-forward)** — for $S = K e^{-rT}$ (i.e., the call is struck at the forward), the BS formula collapses to $C \approx S \sigma \sqrt{T} / \sqrt{2\pi}$, so:

$$\sigma_0 \approx \sqrt{\frac{2\pi}{T}} \cdot \frac{C_{\text{mkt}}}{S}$$

The same formula is used as a *first guess* away from ATM-forward — accuracy degrades as $|S - K e^{-rT}|$ grows, but Newton recovers in 1–2 iterations.

- **Corrado-Miller** — a smile-aware extension that handles moderately OTM strikes.
- **Naive default** — $\sigma_0 = 0.20$ or $0.30$. Surprisingly robust for typical equity options.
- **Previous quote** — in production, the most recent $\sigma_{\text{imp}}$ for the same strike is the warmest start.

A good initial guess matters because Newton can overshoot or oscillate from a bad start.

**Where Newton-Raphson Breaks**:

- **Zero vega** — deep OTM or deep ITM options have $\nu \to 0$. The Newton step $f / \nu$ explodes. Fix: switch to bisection when $\nu$ falls below a threshold.
- **Non-arbitrage-bounded quote** — if $C_{\text{mkt}} \lt (S - K e^{-rT})^+$ or $C_{\text{mkt}} \gt S$, no $\sigma_{\text{imp}}$ exists. Return an error.
- **Negative iterates** — the Newton step can drive $\sigma_n \lt 0$. Fix: clip to $[\sigma_{\min}, \sigma_{\max}]$ (e.g., $[0.001, 5.0]$) after each step.
- **Bid-ask ambiguity** — if the bid-ask spans a non-trivial $\sigma$ range, "the" implied vol isn't a unique number. Quote $\sigma_{\text{bid}}$ and $\sigma_{\text{ask}}$ separately.
- **Discrete dividends near expiry** — the BS model isn't exactly the market's model; iteration may converge to a slightly "wrong" $\sigma$.

**Production-Quality Solver**:

Real solvers do more than vanilla Newton:

1. **Range check** — confirm $C_{\text{mkt}}$ is inside the no-arbitrage bounds.
2. **Bracket** — find $[\sigma_{\text{lo}}, \sigma_{\text{hi}}]$ where $f$ changes sign. Bisection on this bracket is guaranteed to converge.
3. **Hybrid Newton-bisection** — use Newton when vega is healthy, fall back to bisection or Brent's method when not.
4. **Closed-form-ish** — Jäckel's "Let's Be Rational" (2015) inverts BS to ~16-digit precision in essentially one rational-function evaluation. Used in low-latency pricers.
5. **Vectorized** — compute a whole vol surface at once with SIMD or GPU. Each strike runs its own iterate in parallel.

**Convergence Order Comparison**:

| Method | Order | Robustness | When to use |
| --- | --- | --- | --- |
| Newton-Raphson | Quadratic | Fragile (zero vega, neg iterates) | Hot path, healthy vega |
| Bisection | Linear | Bulletproof if bracketed | Fallback / verification |
| Secant | Superlinear (~1.6) | No derivative needed | When vega is expensive |
| Brent's method | Superlinear | Hybrid, very robust | General-purpose default |
| Jäckel rational | Constant-time | Bulletproof; closed-form-ish | Production, low-latency |

**Concrete Example**:

ATM-spot 3-month call: $S = K = 100$, $r = 5\\%$, $T = 0.25$. Market quotes $C_{\text{mkt}} = 4.80$.

Brenner-Subrahmanyam initial guess (ATM-forward formula, used here as a first guess):

$$\sigma_0 \approx \sqrt{\frac{2\pi}{0.25}} \cdot \frac{4.80}{100} = \sqrt{25.13} \cdot 0.048 \approx 0.241$$

Because the call is ATM-spot rather than ATM-forward (the forward is $S e^{rT} \approx 101.26$, so the strike is slightly ITM relative to forward), the guess overshoots the true $\sigma_{\text{imp}}$. Newton then converges in 2 iterations:

- At $\sigma_0 = 0.241$: $C_{\text{BS}} \approx 5.43$, $\nu \approx 19.6$. Step: $\sigma_1 = 0.241 - (5.43 - 4.80)/19.6 \approx 0.209$.
- At $\sigma_1 = 0.209$: $C_{\text{BS}} \approx 4.80$, residual $\sim 10^{-4}$. Converged.

True implied vol: $\sigma_{\text{imp}} \approx 0.2094$. The B-S guess is within ~3 vol points and Newton closes the gap in two steps — quadratic convergence in practice.

**Why This Matters in Practice**:

- **Implied vol is the trader's quote.** Every options quote on every screen is the output of an IV solver. Speed and reliability matter at exchange-data scale.
- **Vol surface construction** repeats this for every strike and expiry, often hundreds per name. Throughput is a real engineering constraint.
- **Calibration** of richer models (Heston, SABR, local vol) starts from BS-implied vols. A flaky IV solver corrupts everything downstream.

**One-Line Memory Hook**:

> Newton-Raphson on $C_{\text{BS}}(\sigma) = C_{\text{mkt}}$, step $\Delta \sigma = -(C - C_{\text{mkt}}) / \nu$. Quadratic when vega is healthy.
>
> When vega vanishes (deep OTM/ITM), bail out to bisection. Range-check first — if the quote is outside no-arb bounds, the quote is wrong, not the solver.

**Difficulty**: Junior (standard algorithm, 85% of interviews)

**Deep dive**: [Ch 18, §18.3.1: Implied Vol Inversion](ch18_greeks_transform_methods_calibration.md#section-18-3-1-implied-volatility-inversion-3-pages)

**Related**: [Implied vol](ch37_interview_vol_surface_models.md#interview-implied-vol), [Vega](#interview-greeks), [Newton-Raphson](#interview-newton-raphson), [Numerical methods](ch38_interview_numerical_mc.md#interview-monte-carlo)

---

### 36.6 Dividends in Black-Scholes {#interview-dividends-bs}

<a id="interview-dividends"></a>

| Field | Value |
| --- | --- |
| Family | BS pricing & assumptions |
| Phase | P8 (Medium) |
| Difficulty | Junior |
| Deep dive | [Ch 11: Dividends, Carry, and Forwards](ch11_black_scholes_model_via_replication.md#dividends-carry-and-forwards-blackscholesmerton-an) |

**The Core Question**:

Black-Scholes assumes the stock pays no dividends. Real stocks do. How do you adapt the BS framework to handle them?

There are two cases — **continuous dividend yield** $q$ and **discrete cash dividends** — each with its own adjustment. The continuous case is a one-line patch; the discrete case takes more bookkeeping and creates real arbitrage opportunities for American options near ex-dates.

**Case 1 — Continuous Dividend Yield**:

Assume the stock pays a continuous yield $q$ (an idealization that works well for indexes, FX, and commodities). Stock dynamics under $\mathbb{Q}$:

$$dS_t = (r - q) S_t dt + \sigma S_t dW_t$$

**Why the drift becomes $r - q$**: a tradable asset whose holder receives dividends $q S dt$ must be priced under $\mathbb{Q}$ such that the total return (price appreciation + dividends) equals $r$. Since the holder collects $q$ from dividends, the price itself drifts at $r - q$.

The BS formula updates by replacing $S$ with the forward price $F = S e^{(r-q)T}$ — equivalently, multiply the stock leg by $e^{-qT}$:

$$C = S e^{-qT} N(d_1) - K e^{-rT} N(d_2)$$

with

$$d_1 = \frac{\ln(S/K) + (r - q + \frac{1}{2}\sigma^2)T}{\sigma\sqrt{T}}, \quad d_2 = d_1 - \sigma\sqrt{T}$$

**Economic intuition**: dividends are paid to shareholders, not reinvested in the stock. Under $\mathbb{Q}$ the stock grows slower, the call (which doesn't receive dividends) is worth less, and the put (a short-stock claim) is worth more.

**Greeks pick up an $e^{-qT}$ factor** wherever the stock leg appears:

- $\Delta_{\text{call}} = e^{-qT} N(d_1)$ — slightly less than $N(d_1)$.
- $\Delta_{\text{put}} = -e^{-qT} N(-d_1)$.
- Vega and gamma similarly adjusted; theta gets an extra term from the dividend stream.

**Case 2 — Discrete Cash Dividends**:

Real equity dividends are paid as a fixed cash amount $d_i$ on a known ex-date $t_i$. On the ex-date, the stock price drops by approximately $d_i$ (the dividend is paid to old holders).

Two standard approaches:

**(a) Forward-price (PV-shift) model** — replace today's spot $S$ with the dividend-adjusted spot

$$S_{\text{adj}} = S - D, \qquad D = \sum_i d_i e^{-r t_i}$$

(the present value of all dividends paid before $T$), then run BS on $S_{\text{adj}}$ with no dividends. Intuition: only the non-dividend part of the stock price grows risk-neutrally over $[0, T]$ — the dividend stream is "owed" to existing holders and must be carved out.

This is **standard for European options**: works well, simple, and recovers put-call parity in the form $C - P = S - D - K e^{-rT}$.

**(b) Binomial / trinomial tree with ex-dividend nodes** — at each ex-date, every node value drops by $d_i$. The tree explicitly tracks the discrete drop. **Necessary for American options** because the early-exercise decision depends on whether to capture the dividend before it leaves the stock.

**Why Discrete Dividends Matter for American Calls**:

For a non-dividend-paying stock, an American call is **never optimally exercised early** (always worth more than intrinsic). Cash dividends change this:

- Just before an ex-date, the call holder sees the stock about to drop by $d_i$.
- If $d_i$ is large enough that the early-exercise value $S - K$ exceeds the post-ex-date call value, exercise just before ex-date.
- Rule of thumb: exercise early if $d_i \gt K \cdot (1 - e^{-r(T - t_i)})$ — the dividend must exceed the time value of the strike's discount over the remaining life.

This is the only setting where American calls are exercised early. Tree-based pricing automates the decision.

**Vol Surface Effects Near Ex-Dates**:

Around a cash ex-date:

- **Implied vol jumps** — the spot drops on ex-date but option prices barely move, so the BS-implied vol spikes if you're not careful with the forward. Fix: use forward-based moneyness (strike relative to the dividend-adjusted forward).
- **Skew kinks** — the discrete dividend stream creates a discontinuity in the implied vol surface as a function of expiry. Models that don't bake in the dividend stream produce visible artifacts.
- **Special dividends** (one-time, non-recurring) — trigger one-off skew anomalies and can break naive smile interpolation.

**Quick Comparison**:

| Aspect | Continuous yield $q$ | Discrete cash dividends |
| --- | --- | --- |
| Drift adjustment | $r \to r - q$ | $S \to S - D$ (PV of divs) |
| BS formula | Multiply stock leg by $e^{-qT}$ | Run BS on adjusted spot |
| American calls | Same as no-divs (no early ex.) | Can be optimal to exercise pre-ex-date |
| Best for | Indexes, FX, commodities | Single-stock equity options |
| Tree needed? | No (analytic) | Yes for American |

**Why This Matters in Practice**:

- **Equity options pricing** — ignoring discrete dividends introduces systematic mispricing for any stock paying meaningful yield (banks, telecoms, dividend aristocrats).
- **American call early exercise** — desk decisions depend on dividend forecasts. A wrong forecast leads to a wrong exercise decision and real P&L impact.
- **Implied dividend extraction** — market makers solve put-call parity for $D$ to get the **market-implied** dividend, often more reliable than analyst forecasts.
- **Index vs single-stock options** — indexes use continuous-yield $q$ (dividends spread out). Single-stock options use discrete-$D$ (each name has its own schedule).

**One-Line Memory Hook**:

> Continuous yield: shift drift $r \to r - q$, multiply stock leg by $e^{-qT}$. Done.
>
> Discrete dividends: subtract PV of divs from spot, run BS on the adjusted spot (European). For American calls, early exercise just before ex-date can be optimal — that's the **only** case where American calls are exercised early.

**Difficulty**: Junior (essential extension, 80% of interviews)

**Deep dive**: [Ch 11: Dividends, Carry, and Forwards](ch11_black_scholes_model_via_replication.md#dividends-carry-and-forwards-blackscholesmerton-an)

**Related**: [Black-Scholes](#interview-bs-pde), [Put-call parity](#interview-put-call-parity), [American calls](ch41_interview_american_exotics.md#interview-american-exercise), [Forward price](ch43_interview_rates_cross_asset_desk.md#interview-forward-vs-future)

---

## Family (b) — Core Greeks (Δ, Γ, ν) {#family-b-core-greeks}

### 36.7 Explain Delta, Gamma, Vega {#interview-greeks}

<a id="interview-delta"></a>

| Field | Value |
| --- | --- |
| Family | Core Greeks (Δ, Γ, ν) |
| Phase | P0 (Already Done) |
| Difficulty | Junior |
| Deep dive | [Ch 12, §12.1: Core Greeks](ch12_option_greeks_hedging_strategies.md#section-12-1-the-five-core-greeks---definitions-intuition), [Ch 18, §18.1: Greeks via Simulation](ch18_greeks_transform_methods_calibration.md#section-18-1-greeks-computation-via-simulation-8-10-pages) |

**The Core Question**:

The "first three" Greeks — **delta** ($\Delta$), **gamma** ($\Gamma$), and **vega** ($\nu$) — are the dimensions in which every option position breathes. Delta tells you the position's directional exposure, gamma tells you how that exposure changes, and vega tells you the volatility exposure. Knowing all three by feel is the price of admission for any trading or quant desk.

**Setup — All Three Are Partial Derivatives**:

For an option price $V(S, t; \sigma, r)$:

$$\Delta = \frac{\partial V}{\partial S}, \qquad \Gamma = \frac{\partial^2 V}{\partial S^2}, \qquad \nu = \frac{\partial V}{\partial \sigma}$$

In words:

- $\Delta$ — first derivative w.r.t. spot. **How much the option moves when the stock moves USD 1.**
- $\Gamma$ — second derivative w.r.t. spot. **How much $\Delta$ changes when the stock moves USD 1.**
- $\nu$ — first derivative w.r.t. implied volatility. **How much the option moves when implied vol moves 1 vol point.**

All three formulas share a common backbone, $N'(d_1) = \frac{1}{\sqrt{2\pi}} e^{-d_1^2 / 2}$ (the standard normal density at $d_1$).

**Delta — Directional Exposure (and Hedge Ratio)**:

For European calls and puts:

$$\Delta_{\text{call}} = N(d_1) \in (0, 1), \qquad \Delta_{\text{put}} = N(d_1) - 1 = -N(-d_1) \in (-1, 0)$$

**Reading delta**:

- $\Delta = 0.6$ on a call means each USD 1 the stock rises adds about USD 0.60 to the option's value.
- Hedge ratio interpretation: hold $-\Delta$ shares per long call to neutralize directional risk. A 100-call contract on 100 shares each, with $\Delta = 0.6$, requires shorting 60 shares.

**Behavior across moneyness**:

| Spot vs strike | Call $\Delta$ | Put $\Delta$ |
| --- | --- | --- |
| Deep ITM ($S \gg K$) | $\to 1$ | $\to 0$ |
| ATM | $\approx 0.5$ | $\approx -0.5$ |
| Deep OTM ($S \ll K$) | $\to 0$ | $\to -1$ |

Quick mental model: deep-ITM calls trade like the stock; deep-OTM calls trade like cheap lottery tickets. Delta interpolates between these regimes.

**Time effect**: as $T \to 0$, $\Delta$ becomes binary (0 or 1), creating "pin risk" (Q36.14). This is also why charm (Q36.18) is non-zero — delta drifts toward its terminal binary value as time passes.

**Gamma — Convexity (and Hedging-Error Speed)**:

$$\Gamma = \frac{N'(d_1)}{S \sigma \sqrt{T}}$$

Same formula for calls and puts (gamma is symmetric).

**Reading gamma**:

- $\Gamma = 0.012$ means each USD 1 stock move changes $\Delta$ by about 0.012.
- Convexity interpretation: option P&L from a stock move $\Delta S$ is approximately $\Delta \cdot \Delta S + \frac{1}{2} \Gamma (\Delta S)^2$. The first term is delta exposure (hedgeable); the second is gamma profit — the actual source of long-option upside.

**Where gamma peaks**:

- **Spot dimension**: maximum at $d_1 = 0$, i.e., near ATM (just above ATM-forward).
- **Time dimension**: $\Gamma \propto 1 / \sqrt{T}$, so gamma explodes as $T \to 0$ for ATM options. This is the source of pin risk near expiry.
- **Vol dimension**: lower vol gives a tighter peak around ATM (less time-value spread); higher vol gives a broader, lower peak.

**Why gamma matters**:

- **Long gamma** = long convexity = profit from realized moves regardless of direction. The cost is theta (Q36.10): you pay daily decay for the privilege.
- **Short gamma** = short convexity = profit from quiet markets, vulnerable to large moves and gap risk.

**Vega — Volatility Exposure**:

$$\nu = S \sqrt{T} N'(d_1)$$

Same formula for calls and puts (vega is also symmetric).

**Reading vega**:

- Convention: desks quote vega **per 1 vol point** (a 0.01 absolute change in $\sigma$). The math vega $\nu = \partial V/\partial \sigma$ is the raw partial derivative; the trader's "vega per vol point" $= \nu \cdot 0.01$ per share, or $\nu$ per 100-share contract. The two coincide when "vega is 38" is read as USD 38 per 100-share contract per 1-vol-point rise.
- Long options have positive vega; short options have negative vega.
- Vega measures sensitivity to **implied** vol — the market's expected vol over the option's life — not realized vol. Short-term realized moves can deviate from implied without affecting vega P&L directly.

**Where vega peaks**:

- **Spot dimension**: maximum near ATM (same $d_1 = 0$ logic as gamma).
- **Time dimension**: $\nu \propto \sqrt{T}$ — vega grows with maturity. Long-dated options carry more vega than short-dated.
- This is the opposite of gamma's time scaling. Vega is for vol traders; gamma is for delta hedgers.

**Why vega matters**:

- Vol surfaces shift together (parallel shifts, smile twists). Vega measures exposure to parallel shifts.
- Vega risk dominates for long-dated structures (LEAPS, structured notes) where gamma is small but vega is large.
- Variance swaps and volatility futures are pure-vega instruments; you can hedge vega without taking on gamma or theta.

**Side-by-Side Summary**:

| Greek | $\Delta$ | $\Gamma$ | $\nu$ |
| --- | --- | --- | --- |
| Definition | $\partial V / \partial S$ | $\partial^2 V / \partial S^2$ | $\partial V / \partial \sigma$ |
| Call value | $N(d_1)$ | $N'(d_1) / (S \sigma \sqrt{T})$ | $S \sqrt{T} N'(d_1)$ |
| Put value | $N(d_1) - 1$ | Same as call | Same as call |
| Sign for long position | + (call), $-$ (put) | + always | + always |
| Peaks near | depends on moneyness | ATM, $T \to 0$ | ATM, large $T$ |
| What it measures | Direction | Convexity | Vol exposure |
| Hedged with | Shares | Other options | Other options / variance swaps |

**Concrete Example — ATM 1-Year Call**:

$S = K = 100$, $r = 5\\%$, $\sigma = 30\\%$, $T = 1$:

- $d_1 \approx 0.317$, $d_2 \approx 0.017$, $N'(d_1) \approx 0.380$.
- $\Delta \approx 0.624$ — hedge with 62 short shares per 100-share contract.
- $\Gamma = N'(d_1)/(S \sigma \sqrt{T}) \approx 0.380 / (100 \cdot 0.30 \cdot \sqrt{1}) \approx 0.0127$ — $\Delta$ moves by 0.013 per USD 1 of $S$.
- $\nu = S \sqrt{T} N'(d_1) \approx 100 \cdot 1 \cdot 0.380 = 38.0$ in raw $\partial V/\partial \sigma$ units. Per 1 vol point (a 0.01 absolute rise in $\sigma$), the option value rises by $\nu \cdot 0.01 = 0.38$ per share — or about USD 38 per 100-share contract, the number desks actually quote.

**The Three Greeks Live Inside the BS PDE**:

The Greeks aren't independent. Plugging into the BS PDE:

$$V_t + r S \Delta + \frac{1}{2} \sigma^2 S^2 \Gamma - r V = 0$$

For a **delta-hedged book financed at $r$**, the option's drift net of hedge financing collapses to $\Theta + \frac{1}{2} \sigma^2 S^2 \Gamma = 0$ — the **theta-gamma identity** (Q36.10 and Q36.11). Note vega doesn't appear in the PDE because BS assumes constant $\sigma$; vega quantifies sensitivity to a parameter the model treats as fixed.

**Why This Matters in Practice**:

- **First risk-report row.** Every option desk's risk system shows delta, gamma, and vega per book. A trader reads these three numbers and immediately knows the position's directional, convexity, and vol exposure.
- **Hedging frequency.** Gamma sets how fast delta decays. High gamma + low transaction cost means rehedge often. Low gamma means a lazy hedger wins.
- **Vol regime changes.** When VIX moves 5 points, vega P&L dominates; when spot moves 5%, delta + gamma P&L dominate. Knowing which dominates today shapes your strategy.
- **Maturity scaling.** Near expiry, gamma and theta dominate; vega becomes nearly irrelevant. Far from expiry, vega dominates and gamma is small.

**One-Line Memory Hook**:

> $\Delta$ moves with the stock ($N(d_1)$ for calls). $\Gamma$ tells you how fast $\Delta$ moves; both peak ATM, gamma explodes near expiry. $\nu$ measures vol exposure; peaks ATM, grows with $\sqrt{T}$.
>
> Long gamma is long convexity, paid for via theta. Long vega is long vol moves, mostly important for long-dated books.

**Board Sketch**:
```
Δ = ∂V/∂S:  Hedge ratio, speed
Γ = ∂²V/∂S²: Convexity, acceleration
ν = ∂V/∂σ:  Vol exposure

ATM-spot call (S=K=100, T=1yr, r=5%, σ=30%):
Δ ≈ 0.62  (62 shares per 100-call contract)
Γ ≈ 0.013 (Δ changes by 0.013 per $1 move)
ν ≈ 38    (Value rises ~$38 per 1 vol-pt rise)

(Δ ≈ 0.5 is the ATM-forward mnemonic;
ATM-spot under r>0 sits a touch above 0.5.)
```

**Difficulty**: Junior (essential for all roles, 95% of interviews)

**Follow-up questions**:
- **Q**: How do you compute Greeks numerically?
  **A**: **Finite difference**: Bump parameter, reprice. $\Delta \approx (V(S+h) - V(S-h))/(2h)$, $\Gamma \approx (V(S+h) - 2V(S) + V(S-h))/h^2$. Choose $h \approx 0.01 S$ (avoid numerical noise).
- **Q**: When is Gamma highest?
  **A**: ATM, short maturity. Formula: $\Gamma \approx \frac{N'(d_1)}{S \sigma \sqrt{T}}$ where $N'(d_1) = \frac{1}{\sqrt{2\pi}} e^{-d_1^2/2}$. Max when $d_1 \approx 0$ (ATM).
- **Q**: How do Vega and Theta relate?
  **A**: For European calls/puts, $\Theta + rS\Delta + \frac{1}{2}\sigma^2 S^2 \Gamma = rV$ (Black-Scholes PDE). Also, increasing vol usually increases value, so Vega $\gt 0$ and Theta $\lt 0$ often go together (time decay vs vol value).
- **Q**: What is Vanna and Volga?
  **A**: **Vanna**: $\frac{\partial^2 V}{\partial S \partial \sigma}$ (cross-sensitivity, how Delta changes with vol). **Volga** (Vomma): $\frac{\partial^2 V}{\partial \sigma^2}$ (convexity in vol, used in vol surface interpolation).

**Deep dive**: [Ch 12, §12.1: Core Greeks](ch12_option_greeks_hedging_strategies.md#section-12-1-the-five-core-greeks---definitions-intuition), [Ch 18, §18.1: Greeks via Simulation](ch18_greeks_transform_methods_calibration.md#section-18-1-greeks-computation-via-simulation-8-10-pages)

**Related**: [Hedging](#interview-hedging), [Black-Scholes](#interview-bs-pde), [Vanna](#interview-vanna), [Finite difference](ch39_interview_numerical_pde_transform.md#interview-finite-difference)

---

### 36.8 Greeks Formulas Summary {#interview-greeks-formulas}

| Field | Value |
| --- | --- |
| Family | Core Greeks (Δ, Γ, ν) |
| Phase | P2 (High Priority) |
| Difficulty | Junior |
| Deep dive | [Ch 12, §12.1: Core Greeks](ch12_option_greeks_hedging_strategies.md#section-12-1-the-five-core-greeks---definitions-intuition), [Ch 18, §18.1: Greeks via Simulation](ch18_greeks_transform_methods_calibration.md#section-18-1-greeks-computation-via-simulation-8-10-pages) |

**The Core Question**:

Given the Black-Scholes formula $C = S N(d_1) - K e^{-rT} N(d_2)$, all Greeks fall out by differentiation. What do those formulas look like, what structure do they share, and how do you compute them in production?

**Setup — One BS Formula, Five Greeks**:

European call:

$$C = S N(d_1) - K e^{-rT} N(d_2)$$

with

$$d_1 = \frac{\ln(S/K) + (r + \frac{1}{2}\sigma^2) T}{\sigma \sqrt{T}}, \qquad d_2 = d_1 - \sigma \sqrt{T}$$

Differentiate w.r.t. $S$, $\sigma$, $t$, and $r$. The five core Greeks fall out. They share a backbone: every formula features $N'(d_1) = \frac{1}{\sqrt{2\pi}} e^{-d_1^2 / 2}$ — the standard normal density at $d_1$.

**The Five Core Greeks (call values)**:

| Greek | Symbol | Formula | Per unit |
| --- | --- | --- | --- |
| Delta | $\Delta$ | $N(d_1)$ | per USD 1 in $S$ |
| Gamma | $\Gamma$ | $\frac{N'(d_1)}{S \sigma \sqrt{T}}$ | per USD 1 in $S$ (squared) |
| Vega | $\nu$ | $S \sqrt{T} N'(d_1)$ | per 1 vol point in $\sigma$ |
| Theta | $\Theta$ | $-\frac{S \sigma N'(d_1)}{2 \sqrt{T}} - r K e^{-rT} N(d_2)$ | per unit time |
| Rho | $\rho$ | $K T e^{-rT} N(d_2)$ | per unit in $r$ |

**Put Versions**:

| Greek | Put value |
| --- | --- |
| Delta | $N(d_1) - 1 = -N(-d_1)$ |
| Gamma | Same as call |
| Vega | Same as call |
| Theta | $-\frac{S \sigma N'(d_1)}{2 \sqrt{T}} + r K e^{-rT} N(-d_2)$ |
| Rho | $-K T e^{-rT} N(-d_2)$ |

Gamma and vega are symmetric across calls and puts because they involve only $N'(d_1)$, which is identical for both.

**The $N'(d_1)$ Backbone — Why Every Greek Looks Similar**:

$N'(d_1)$ appears everywhere because the call price is fundamentally a Gaussian integral. Differentiating w.r.t. parameters that enter $d_1$ (i.e., $S$, $\sigma$, $T$) brings down a factor of the Gaussian density at $d_1$. Consequences:

- Every Greek that involves $N'(d_1)$ **peaks near ATM** (since $N'$ is maximal at zero).
- Every such Greek **decays exponentially** as you move into deep OTM or deep ITM territory ($|d_1| \to \infty$).
- The only Greek without $N'(d_1)$ is rho — it differentiates only the discount factor.

**Where Each Greek Peaks (and Why)**:

| Greek | Peaks at | Why |
| --- | --- | --- |
| Delta | $S \to \infty$ for call | $N(d_1) \to 1$ |
| Gamma | ATM, $T \to 0$ | $N'(d_1) / \sqrt{T}$ explodes |
| Vega | ATM, large $T$ | $\sqrt{T} N'(d_1)$ grows with maturity |
| Theta | ATM, $T \to 0$ | Same $N'(d_1) / \sqrt{T}$ structure as gamma |
| Rho | Deep ITM, large $T$ | $T \cdot N(d_2)$ grows |

Gamma and theta share their "ATM, near expiry" peak — no accident. The BS PDE links them: $\Theta + \frac{1}{2} \sigma^2 S^2 \Gamma = 0$ for delta-hedged books (Q36.11).

**Higher-Order (Cross) Greeks**:

| Greek | Definition | What it measures |
| --- | --- | --- |
| Vanna | $\partial \Delta / \partial \sigma = \partial \nu / \partial S$ | How $\Delta$ moves with vol |
| Volga (Vomma) | $\partial \nu / \partial \sigma$ | Vega convexity |
| Charm | $\partial \Delta / \partial t$ | How $\Delta$ drifts over time |
| Speed | $\partial \Gamma / \partial S$ | How $\Gamma$ changes with spot |
| Color | $\partial \Gamma / \partial t$ | How $\Gamma$ drifts over time |

The first three appear in this chapter (Q36.16-18). Speed and color are higher-order; rarely asked but useful for vol-sensitive books.

**Three Ways to Compute Greeks Numerically**:

| Method | Cost (for $n$ Greeks) | Accuracy | When to use |
| --- | --- | --- | --- |
| **Finite difference** (bump-reprice) | $O(n)$ | Sensitive to bump size | Quick prototype; non-smooth payoffs |
| **Pathwise derivatives** (Monte Carlo) | $O(1)$ extra per path | Low variance for smooth payoffs | MC pricing of vanillas |
| **Adjoint Algorithmic Differentiation (AAD)** | $O(1)$ for all Greeks | Machine precision | Production for large books |

**Finite difference**:

$$\Delta \approx \frac{V(S + h) - V(S - h)}{2 h}, \qquad \Gamma \approx \frac{V(S + h) - 2 V(S) + V(S - h)}{h^2}$$

Choose $h \approx 0.01 S$. Too small and floating-point noise dominates; too large and second-order error grows. Use central differences for symmetry.

**Pathwise derivative**: differentiate inside the Monte Carlo expectation. For a smooth payoff $\Phi(S_T)$ in BS:

$$\Delta = e^{-rT} \mathbb{E}^{\mathbb{Q}}\left[\Phi'(S_T) \frac{S_T}{S}\right]$$

Works for smooth $\Phi$ (calls, puts). Fails for digitals and barriers — $\Phi'$ is a delta-function or discontinuous.

**AAD**: reverse-mode automatic differentiation. Compute the BS price as a forward computational graph; back-propagate to get all Greeks. Cost is independent of the number of inputs — 1000 Greeks cost the same as 1.

**Practical Formula Reminders**:

- **Per-share vs per-contract** — equity option contracts cover 100 shares, so contract Greeks are 100 times the per-share Greeks.
- **Vega units** — usually quoted per 1 vol point (1%). Some systems quote per 1bp (0.01 vol point); confirm convention with the desk.
- **Theta units** — usually quoted per calendar day. Annual theta divided by 365 (or 252 for trading days).
- **FX options** — replace $r$ with $r_d$ (domestic) and add $r_f$ (foreign) in the role of dividend yield. Formulas pick up an $e^{-r_f T}$ factor on the spot leg.

**Why This Matters in Practice**:

- **Risk-report consistency.** Every system uses the same backbone, but small convention differences (per share vs per contract, vol point vs 1bp) cause real bugs. Always confirm units before comparing two systems.
- **Compute budget at scale.** A book with 100k options has 500k Greeks per evaluation. AAD makes this tractable; FD does not.
- **Smoothness gotchas.** Pathwise breaks on digitals and barriers; AAD on discrete events; FD on noisy MC. Production code mixes methods by payoff type.

**One-Line Memory Hook**:

> Every BS Greek is built from $N'(d_1)$ plus either $N(d_1)$ or $N(d_2)$. Differentiate the parameter you care about; cancel $S$ and $\sigma$ as needed; multiply or divide by $\sqrt{T}$ as the dimensions demand.
>
> Compute via finite difference for prototyping, pathwise for Monte Carlo, AAD for production. AAD is the only method whose cost doesn't grow with the number of risk factors.

**Difficulty**: Junior (fundamental, 95% of interviews)

**Deep dive**: [Ch 12, §12.1: Core Greeks](ch12_option_greeks_hedging_strategies.md#section-12-1-the-five-core-greeks---definitions-intuition), [Ch 18, §18.1: Greeks via Simulation](ch18_greeks_transform_methods_calibration.md#section-18-1-greeks-computation-via-simulation-8-10-pages)

**Related**: [Delta](#interview-greeks), [Gamma](#interview-greeks), [Vega](#interview-greeks), [Theta](#interview-greeks-identity), [AAD](ch38_interview_numerical_mc.md#interview-aad)

---

### 36.9 Explain Rho {#interview-rho}

| Field | Value |
| --- | --- |
| Family | Core Greeks (Δ, Γ, ν) |
| Phase | P2 (High Priority) |
| Difficulty | Junior |
| Deep dive | [Ch 12, §12.1: Core Greeks](ch12_option_greeks_hedging_strategies.md#section-12-1-the-five-core-greeks---definitions-intuition) |

**The Core Question**:

Rho $\rho = \partial V / \partial r$ is the option's sensitivity to the risk-free rate. It's the smallest of the core Greeks for short-dated equity options — but for long-dated rates derivatives, it's the dominant Greek. Knowing when rho is small (and can be ignored) versus when it dominates (and must be hedged) is a real desk-level skill.

**Setup — The Two Channels Through Which $r$ Affects an Option**:

In the Black-Scholes formula $C = S N(d_1) - K e^{-rT} N(d_2)$, the rate $r$ enters in two places:

1. **The discount factor** $e^{-rT}$ multiplying the strike payment. Higher $r$ shrinks the present value of $K$ paid at $T$, making the strike "cheaper" relative to spot.
2. **The drift in $d_1, d_2$** through $(r + \frac{1}{2}\sigma^2) T$. Higher $r$ shifts the risk-neutral distribution of $S_T$ to the right.

Both channels push the **call** value up when $r$ rises (so $\rho_{\text{call}} \gt 0$) and push the **put** value down (so $\rho_{\text{put}} \lt 0$).

**Formulas**:

$$\rho_{\text{call}} = K T e^{-rT} N(d_2), \qquad \rho_{\text{put}} = -K T e^{-rT} N(-d_2)$$

Note rho is the only core Greek without an $N'(d_1)$ factor — it differentiates only the discount on $K$, leaving the cumulative normal as is.

**Reading Rho**:

- $\rho = 0.05$ on a call (per 1% in $r$) means a 1% rise in $r$ adds about USD 0.05 to the option value. Per basis point, divide by 100.
- Sign mnemonic: **higher rates make calls more valuable** because you can borrow cheaply to fund the long-stock leg of replication. Puts are the mirror image.

**Magnitude — Why Rho Is Tiny for Equity Options**:

Plug in typical equity numbers: $S = K = 100$, $r = 5\\%$, $\sigma = 20\\%$, $T = 1$ year.

- $d_2 = (r - \tfrac{1}{2}\sigma^2)/\sigma = 0.03/0.20 = 0.15$, $N(d_2) \approx 0.56$.
- $\rho_{\text{call}} = 100 \cdot 1 \cdot e^{-0.05} \cdot 0.56 \approx 53.3$ per unit change in $r$ (i.e., a 100% rate jump).
- Per 1% in $r$: $\rho/100 \approx 0.53$. Per basis point: $\rho/10{,}000 \approx 0.0053$ — about half a cent per share.

In contrast, the same option has $\Delta \approx 0.6$ (so $0.60$ per share, USD 60 per 100-share contract per USD 1 stock move) and trader-vega per vol point $\approx 0.38$ per share ($\approx 38$ per 100-share contract). Rho is two orders of magnitude smaller than delta or vega for typical equity exposures.

**When Rho Matters (and When It Dominates)**:

| Product | Typical $T$ | Rho importance |
| --- | --- | --- |
| Short-dated equity options | weeks to months | Negligible — usually omitted from risk reports |
| Long-dated equity (LEAPS, structured notes) | 1-5 years | Material; tracked alongside delta and vega |
| Bond options | 1-10 years | Dominant — the underlying *is* a rate product |
| Swaptions | 1-30 years | Dominant; the whole product is a rate bet |
| Cap / floor portfolios | 1-30 years | Dominant; multi-curve rho is the core risk |
| FX options (G10) | weeks to years | Two rhos — one per currency |

Rho scales roughly linearly with $T$ (the $K T e^{-rT}$ structure), so a 10-year swaption can have rho an order of magnitude larger than its delta-equivalent.

**Post-2008: Multi-Curve Rho**:

Pre-2008, "the rate" was unambiguous. Post-2008, banks and dealers track multiple curves simultaneously:

- **Discount curve** (OIS, near-risk-free) for present-valuing cash flows.
- **Forward curve** (LIBOR, SOFR, EURIBOR) for projecting floating payments.
- **Funding curve** for the bank's own cost of capital (drives FVA).

A modern rho is a **vector**: sensitivity to each curve separately. Hedging requires zeroing out each component, often with different instruments (OIS swaps for discount, FRAs for forwards, etc.).

**Rho and XVA**:

- **FVA (funding value adjustment)** captures the cost of funding an uncollateralized derivative book. It's essentially a rho-like sensitivity to the bank's funding spread, integrated over the book.
- **CVA / DVA** (counterparty / debit value adjustment) have rho components too — discount-rate moves change the PV of expected exposures.
- For long-dated structures, XVA rho can exceed the underlying option's rho.

**Quick Comparison with Other Greeks** (1-year ATM equity, $S = K = 100$, $r = 5\\%$, $\sigma = 20\\%$):

| Greek | Per-unit move | Per share | Per 100-share contract |
| --- | --- | --- | --- |
| Delta | per USD 1 in $S$ | ~0.64 | ~64 (shares to short) |
| Gamma | per USD 1 in $S$ (squared) | ~0.013 | ~1.3 |
| Vega | per 1 vol point ($\Delta\sigma = 0.01$) | ~0.38 | ~38 |
| Theta | per calendar day | ~$-0.018$ | ~$-1.8$ |
| Rho | per 1% in $r$ | ~0.53 | ~53 |

In rates products (e.g., a 10-year swaption), rho's magnitude can exceed all of the above by 10-100x because the product *is* a rate bet.

**Why This Matters in Practice**:

- **Equity desks** treat rho as a reconciliation Greek, not a hedging Greek — small enough to ignore on the day-to-day risk view.
- **Rates desks** treat rho as the primary Greek; it's their delta. Delta-on-rates = rho.
- **Cross-asset structured products** straddle both: rho dominates the long end, vega the middle, delta the short end.
- **XVA desks** are entirely rho-driven: funding spreads, credit spreads, and discount-curve moves are the daily P&L.

**One-Line Memory Hook**:

> $\rho_{\text{call}} = K T e^{-rT} N(d_2) \gt 0$. $\rho_{\text{put}} = -K T e^{-rT} N(-d_2) \lt 0$.
>
> Tiny for short equity options, dominant for rates products. Post-2008 it's a vector across discount, forward, and funding curves. FVA is rho in disguise.

**Board Sketch**:
```
ρ = ∂V/∂r
Call: ρ = KT·e^(-rT)·N(d₂) > 0
Put: ρ = -KT·e^(-rT)·N(-d₂) < 0

Example: 1yr ATM call, S=K=100, r=5%, σ=20%
Rho ≈ 53 per 100% in r
     ≈ 0.53 per 1% in r
     ≈ 0.005 per bp per share  (small!)

Rates products (T=10yr): rho 10x larger
and dominates the risk report.
```

**Difficulty**: Junior (standard Greek, 50% of interviews)

**Deep dive**: [Ch 12, §12.1: Core Greeks](ch12_option_greeks_hedging_strategies.md#section-12-1-the-five-core-greeks---definitions-intuition)

---

## Family (c) — Greeks Identities {#family-c-greeks-identities}

### 36.10 Greeks Relationships and Black-Scholes Identity {#interview-greeks-identity}

| Field | Value |
| --- | --- |
| Family | Greeks identities |
| Phase | P2 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 12, §12.1: Greeks](ch12_option_greeks_hedging_strategies.md#section-12-1-the-five-core-greeks---definitions-intuition) |

**The Core Question**:

The Greeks are not independent — they are linked by the Black-Scholes PDE itself, an identity that reads:

$$\Theta + r S \Delta + \frac{1}{2} \sigma^2 S^2 \Gamma = r V$$

This single equation tells you that **a delta-hedged option is a fair bet between theta (you pay) and gamma (you collect).** Understanding this identity is the difference between memorizing Greeks and *trading* them.

**Setup — The PDE Is Already a Greeks Identity**:

The Black-Scholes PDE (Q36.1) is

$$V_t + r S V_S + \frac{1}{2} \sigma^2 S^2 V_{SS} - r V = 0$$

Identify each partial as a Greek:

- $V_t = \Theta$ (theta)
- $V_S = \Delta$ (delta)
- $V_{SS} = \Gamma$ (gamma)

Substituting yields the **Greeks identity**:

$$\boxed{\Theta + r S \Delta + \frac{1}{2} \sigma^2 S^2 \Gamma = r V}$$

This holds for *every* option whose price satisfies the BS PDE — calls, puts, digitals, barriers (where defined), and any portfolio of them.

**Reading the Identity Term by Term**:

| Term | Greek role | Economic meaning |
| --- | --- | --- |
| $\Theta$ | Time decay | Value lost per unit time (negative for long options) |
| $r S \Delta$ | Carry on the hedge | Interest cost of holding $\Delta$ shares |
| $\frac{1}{2} \sigma^2 S^2 \Gamma$ | Gamma convexity | Expected P&L from quadratic variation |
| $r V$ | Discounting of value | What the option's PV grows at if perfectly hedged |

The equation says: **theta + carry + convexity = discounting**. Each piece is observable; the identity is a bookkeeping constraint that pins them together.

**The Delta-Hedged Special Case (the Trader's Identity)**:

The cleanest version is for a single delta-hedged option (long the option, short $V_S$ shares, financed by borrowing/lending at $r$). The PDE says

$$\Theta + r S \Delta + \tfrac{1}{2} \sigma^2 S^2 \Gamma = r V,$$

so the option's instantaneous "non-hedged" P&L is $\Theta + \tfrac{1}{2}\sigma^2 S^2 \Gamma = r(V - S\Delta)$. The hedge financing earns/pays exactly $r(V - S\Delta)$ per unit time on the residual cash $V - S\Delta$ borrowed to set up the hedge — so once you net financing against the option's drift, the whole package collapses to:

$$\Theta + \tfrac{1}{2} \sigma^2 S^2 \Gamma = 0 \quad \Leftrightarrow \quad \Theta = -\tfrac{1}{2} \sigma^2 S^2 \Gamma$$

(when $\Theta$ is interpreted as the hedged-package theta — i.e., theta net of carry and discounting, which is exactly what desk systems report). Reading this aloud: **theta and gamma are equal in magnitude and opposite in sign**.

- Long options: $\Gamma \gt 0$, so $\Theta \lt 0$ (you pay daily decay).
- Short options: $\Gamma \lt 0$, so $\Theta \gt 0$ (you collect daily decay).

**No free lunch.** A trader who wants the convexity of long gamma must pay for it through theta bleed. Conversely, an income trader who collects theta accepts short gamma — and gap risk.

**The P&L Decomposition (Where Gamma Scalping Lives)**:

Consider a delta-hedged long-gamma book. Over a small time step $\Delta t$:

$$\text{PnL} \approx \frac{1}{2} \Gamma (\Delta S)^2 + \Theta \Delta t$$

Substituting the identity $\Theta = -\frac{1}{2} \sigma_{\text{imp}}^2 S^2 \Gamma$:

$$\text{PnL} \approx \frac{1}{2} \Gamma S^2 \left[\left(\frac{\Delta S}{S}\right)^2 - \sigma_{\text{imp}}^2 \Delta t\right]$$

The bracket is **realized variance minus implied variance** over $\Delta t$. So:

- If realized vol > implied vol, the long-gamma trader makes money.
- If realized vol < implied vol, they lose money (theta bleed exceeds gamma gain).
- Total P&L over the option's life depends on the **integrated path-realized variance** versus the option's implied variance — this is exactly the variance swap payoff.

This is the engine of **gamma scalping** (Q36.13).

**Concrete Example — A 1-Day Move**:

ATM 1-year call: $S = K = 100$, $\sigma_{\text{imp}} = 30\\%$, $\Gamma = 0.013$. The identity $\Theta = -\tfrac{1}{2} \sigma^2 S^2 \Gamma$ then pins daily $\Theta$ at:

$$\Theta_{\text{day}} \approx -\frac{1}{2} \cdot 0.09 \cdot 10{,}000 \cdot 0.013 \cdot \frac{1}{252} \approx -0.023 \text{ per day}.$$

- Theta bleed for one day: $-0.023$ per option.
- Required move for gamma to break even: solve $\frac{1}{2} \Gamma (\Delta S)^2 = 0.023 \Rightarrow (\Delta S)^2 \approx 3.54 \Rightarrow |\Delta S| \approx 1.88$, or about 1.89% of spot.
- Annualized: $1.89\\% \cdot \sqrt{252} \approx 30\\%$ — exactly the implied vol, as the BS identity requires.

So under BS-implied vol the bet is fair: the long-gamma trader is exposed to *realized* vol coming in above or below 30%, with no edge built into the daily theta-gamma trade itself.

**Vega Doesn't Appear — Why?**

The BS PDE assumes constant $\sigma$. So $\partial / \partial \sigma$ doesn't show up in the PDE at all. Vega is therefore not bound by the Greeks identity — it lives outside the PDE, measuring sensitivity to a parameter the model treats as fixed.

In practice, vega P&L from an unexpected vol change is *additional* to the identity-bound theta-gamma trade.

**Sign-Check Tools (Useful in Interviews)**:

- A **long ATM call** has $\Gamma \gt 0$, $\Theta \lt 0$, $\nu \gt 0$, $\Delta \in (0, 1)$. Identity holds.
- A **short ATM straddle** has $\Gamma \lt 0$, $\Theta \gt 0$, $\nu \lt 0$, $\Delta \approx 0$ (already delta-neutral). The trader collects theta, accepts gap risk.
- A **bond** has $\Gamma = 0$, $\Theta = 0$ (no time decay if $r$ is constant), so the identity reduces to $r S \Delta = r V$, i.e., $V = S \Delta$ — trivially true.

**Why This Matters in Practice**:

- **P&L attribution.** Every desk runs a daily P&L breakdown that splits realized P&L into delta, gamma, theta, vega, and "residual" components. The Greeks identity is the basis for that decomposition.
- **Sanity check.** If your numerical Greeks fail $\Theta + r S \Delta + \frac{1}{2} \sigma^2 S^2 \Gamma \approx r V$ to a few basis points, your pricer has a bug.
- **Strategy selection.** Long gamma vs short gamma is a fundamental choice; the identity makes the trade-off rigorous.
- **Greeks consistency.** When porting an option to a richer model (Heston, local vol), the identity changes — it picks up extra terms for the new state variables. Knowing the BS identity tells you *what* needs to be added.

**One-Line Memory Hook**:

> $\Theta + r S \Delta + \frac{1}{2} \sigma^2 S^2 \Gamma = r V$. Plug $\Delta = 0$ and you get $\Theta = -\frac{1}{2} \sigma^2 S^2 \Gamma$ — theta exactly pays for gamma.
>
> Long-gamma P&L per step is $\frac{1}{2} \Gamma S^2 \cdot$ (realized variance $-$ implied variance). If realized > implied, you win; otherwise you bleed.

**Board Sketch**:
```
BS PDE: V_t + ½σ²S²V_SS + rSV_S = rV
Identify: Θ=V_t, Γ=V_SS, Δ=V_S
Result: Θ + ½σ²S²Γ + rSΔ = rV

Hedged & financed at r:
  option drift net of hedge financing
  = Θ + ½σ²S²Γ = 0
→ Theta pays for gamma (no free lunch!)
```

**Difficulty**: Mid (fundamental relationship, 70% of trader interviews)

**Deep dive**: [Ch 12, §12.1: Greeks](ch12_option_greeks_hedging_strategies.md#section-12-1-the-five-core-greeks---definitions-intuition)

---

### 36.11 Theta-Gamma Relationship {#interview-theta-gamma}

| Field | Value |
| --- | --- |
| Family | Greeks identities |
| Phase | P2 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 12, §12.1.8: Greeks Identity](ch12_option_greeks_hedging_strategies.md#section-12-1-8-the-greeks-identity-behavioral-patterns) |

**The Core Question**:

Inside the Greeks identity (Q36.10), there's one corollary that desk traders quote constantly:

$$\Theta = -\frac{1}{2} \sigma_{\text{imp}}^2 S^2 \Gamma$$

for any **delta-hedged** book. The trader's interpretation: **theta is the price you pay for gamma**. This question explores why that equality is exact, what it means for daily P&L, and how it underwrites gamma-scalping strategies.

**Setup — Where the Identity Comes From**:

The BS PDE for an option price $V(S, t)$ reads

$$V_t + r S V_S + \frac{1}{2} \sigma^2 S^2 V_{SS} - r V = 0$$

Replace partials with Greek symbols ($V_t = \Theta$, $V_S = \Delta$, $V_{SS} = \Gamma$):

$$\Theta + r S \Delta + \tfrac{1}{2} \sigma^2 S^2 \Gamma = r V$$

For a delta-hedged book financed at $r$ (long the option, short $\Delta$ shares, residual cash $V - S\Delta$ borrowed/lent at $r$), the option's drift $\Theta + \tfrac{1}{2}\sigma^2 S^2 \Gamma = r(V - S\Delta)$ is exactly offset by the cost of carrying that residual cash. Once you net financing against the option's drift, the package collapses to:

$$\Theta + \frac{1}{2} \sigma^2 S^2 \Gamma = 0$$

(with $\Theta$ here interpreted as theta net of carry — what desk systems show on the risk page). $\Theta$ and $\tfrac{1}{2} \sigma^2 S^2 \Gamma$ are then **equal in magnitude, opposite in sign**.

**Reading the Identity (Trader Style)**:

- **Long options** ($\Gamma \gt 0$) $\Rightarrow$ $\Theta \lt 0$. You collect convexity from moves; you pay theta daily.
- **Short options** ($\Gamma \lt 0$) $\Rightarrow$ $\Theta \gt 0$. You collect time decay daily; you pay convexity when the stock moves.

The identity says these two flows are **exactly fair** under BS-implied vol — *no free lunch*.

**The Daily P&L Decomposition**:

For a delta-hedged portfolio over a small time step $\Delta t$, second-order Taylor expansion gives:

$$\Delta V \approx \Delta \cdot \Delta S + \frac{1}{2} \Gamma (\Delta S)^2 + \Theta \Delta t$$

With $\Delta = 0$ at the book level, the first term vanishes. Substitute the identity $\Theta = -\frac{1}{2} \sigma_{\text{imp}}^2 S^2 \Gamma$:

$$\text{daily PnL} \approx \frac{1}{2} \Gamma S^2 \left[\left(\frac{\Delta S}{S}\right)^2 - \sigma_{\text{imp}}^2 \Delta t\right]$$

The bracket is **realized variance over $\Delta t$ minus implied variance over $\Delta t$**.

**The Gamma Scalper's Trade**:

This identity is the math behind gamma scalping (Q36.13):

- **Buy options** (long $\Gamma$). You pay daily theta.
- **Delta-hedge** continuously. You collect $\frac{1}{2} \Gamma (\Delta S)^2$ from each rebalance.
- **Net P&L** depends on whether realized variance over the option's life exceeds implied variance.

If you think realized vol will exceed implied, buy gamma. If you think realized vol will fall short, sell gamma.

**Breakeven Daily Move**:

The break-even square move $|\Delta S|^2$ for a long-gamma trader to recoup theta over $\Delta t$:

$$|\Delta S|^2_{\text{breakeven}} = \sigma_{\text{imp}}^2 S^2 \Delta t \quad \Leftrightarrow \quad \left|\frac{\Delta S}{S}\right|_{\text{breakeven}} = \sigma_{\text{imp}} \sqrt{\Delta t}$$

For $\sigma_{\text{imp}} = 30\\%$ and $\Delta t = 1/252$ (one trading day):

$$\left|\frac{\Delta S}{S}\right|_{\text{breakeven}} = 0.30 \cdot \sqrt{1/252} \approx 0.0189 = 1.89\\%$$

Translation: a long-gamma trader breaks even on a typical day if the stock moves at least 1.9%. Bigger moves are profit; smaller moves are theta bleed.

**Concrete Example — A Quiet vs Volatile Day**:

ATM 3-month call: $S = 100$, $\sigma_{\text{imp}} = 30\\%$, $\Gamma = 0.025$. The identity then forces daily $\Theta \approx -\tfrac{1}{2} \cdot 0.09 \cdot 10{,}000 \cdot 0.025 / 252 \approx -0.045$ per day.

| Daily move | Gamma P&L | Theta P&L | Net |
| --- | --- | --- | --- |
| Stock flat (0%) | 0 | $-0.045$ | $-0.045$ |
| 1% move | $\frac{1}{2}(0.025)(1)^2 = 0.0125$ | $-0.045$ | $-0.0325$ |
| 2% move | $\frac{1}{2}(0.025)(2)^2 = 0.05$ | $-0.045$ | $+0.005$ |
| 3% move | $\frac{1}{2}(0.025)(3)^2 = 0.1125$ | $-0.045$ | $+0.0675$ |
| 5% move | $\frac{1}{2}(0.025)(5)^2 = 0.3125$ | $-0.045$ | $+0.2675$ |

Quadratic in the move — small moves bleed; large moves print. The breakeven daily move sits at $|\Delta S/S| \approx \sigma_{\text{imp}} \sqrt{1/252} \approx 1.89\\%$, just above the 2% row.

**Why This Matters in Practice**:

- **P&L attribution.** Daily P&L on a delta-hedged book splits cleanly into theta (predictable, smooth) and gamma (path-dependent, variance-driven). The identity is the framework.
- **Vol arbitrage.** The identity implies that a delta-hedged option position is a clean bet on realized vs implied vol. This underpins all "vol RV" trades.
- **Risk budgeting.** A book's daily theta tells you the "rent" you pay for the convexity it carries. Compare to expected gamma capture to size positions.
- **Pricing identity violations.** If your numerical Greeks don't satisfy $\Theta + \frac{1}{2} \sigma^2 S^2 \Gamma \approx 0$ for a delta-hedged book, your pricer has a bug.

**One-Line Memory Hook**:

> Delta-hedged: $\Theta + \frac{1}{2} \sigma^2 S^2 \Gamma = 0$. Theta is the price of gamma; gamma is the convexity payoff for theta.
>
> Long-gamma daily P&L $= \frac{1}{2} \Gamma S^2 \cdot (\text{realized variance} - \text{implied variance})$. Realized greater than implied means win; smaller means bleed.

**Difficulty**: Mid (fundamental for traders, 75% of trader interviews)

**Deep dive**: [Ch 12, §12.1.8: Greeks Identity](ch12_option_greeks_hedging_strategies.md#section-12-1-8-the-greeks-identity-behavioral-patterns)

**Related**: [Gamma scalping](#interview-gamma-scalping), [Theta](#interview-greeks), [Gamma](#interview-greeks), [BS identity](#interview-greeks-identity)

---

## Family (d) — Hedging Mechanics {#family-d-hedging-mechanics}

### 36.12 Delta Hedging Mechanics {#interview-delta-hedging}

<a id="interview-hedging"></a>

| Field | Value |
| --- | --- |
| Family | Hedging mechanics |
| Phase | P0 (Already Done) |
| Difficulty | Junior |
| Deep dive | [Ch 12, §12.2: Delta Hedging](ch12_option_greeks_hedging_strategies.md#section-12-2-delta-hedging-in-practice) |

**The Core Question**:

A market maker who's just sold a call doesn't want directional risk on the stock. **Delta hedging** is the procedure for stripping that risk out: hold $\Delta = \partial V / \partial S$ shares of the underlying per option short. The hedged position is locally insensitive to small spot moves, leaving only second-order risks (gamma, vega, etc.).

This question is not just "what is delta hedging" — it's "how does a real desk execute it, where does the P&L come from, and how often should they rehedge?"

**Setup — The Hedging Identity**:

For an option price $V(S, t)$, hold $-V_S$ shares for each option you're long (or $+V_S$ shares short for each option short). The hedged portfolio:

$$\Pi = V - V_S \cdot S$$

has $\partial \Pi / \partial S = 0$ at the moment of construction. Locally (small spot moves), $\Pi$ doesn't move with $S$ — *but* the hedge ratio $\Delta = V_S$ itself depends on $S$, so as the stock moves, the hedge becomes wrong.

**The Process (Step by Step)**:

1. **Compute $\Delta$ from your pricer.** For an ATM 1-year call with $\sigma = 30\\%$, $\Delta \approx 0.62$.
2. **Trade shares to neutralize.** A 100-call contract on 100 shares each requires shorting 62 shares per contract.
3. **Wait.** As the stock moves, the option's delta changes (gamma is non-zero), and the portfolio is no longer delta-neutral.
4. **Rebalance.** When delta drifts past a threshold (say 0.05), trade more shares to bring the position back to flat.
5. **Repeat until expiry.** At expiry, the option payoff and the accumulated hedge cash flows should approximately replicate the option's value.

The accuracy of the replication depends on rehedging frequency, transaction costs, and gamma magnitude.

**P&L Sources for a Delta-Hedged Option**:

The daily P&L of a delta-hedged option position decomposes into three pieces:

| Source | Sign | Predictability |
| --- | --- | --- |
| **Theta** | Negative for long options | Predictable (smooth time decay) |
| **Gamma** | Positive for long, scales with $(\Delta S)^2$ | Path-dependent (random) |
| **Transaction costs** | Always negative | Cost per rehedge |

Per Q36.11, the theta-gamma trade-off is fair under BS implied vol. So the *real* question is whether realized vol exceeds implied vol, and whether transaction costs eat the gamma profit.

**The Rehedging Frequency Trade-off**:

How often should you rehedge? Two competing forces:

- **Rehedge often** $\Rightarrow$ low tracking error (small $\Delta S$, small $\Gamma (\Delta S)^2$ residual). But many rebalances $\Rightarrow$ high cumulative transaction cost.
- **Rehedge rarely** $\Rightarrow$ low transaction cost, but tracking error grows (gamma exposure to large unhedged moves).

Optimal frequency balances the two. The classical result (Whalley-Wilmott, Leland) gives a no-trade band of width

$$\Delta_{\text{band}} \propto \left(\frac{c}{\Gamma S^2}\right)^{1/3}$$

where $c$ is per-trade cost (proportional to volume). Inside the band, do nothing; outside, rehedge to the edge.

**Practical heuristic (no model required)**:

- ATM short-dated options: rehedge **daily** (large gamma, fast delta drift).
- Long-dated options: rehedge **weekly or monthly** (small gamma).
- Around earnings or events: rehedge **intraday** (vol spikes, gamma changes fast).

**Concrete Example — Daily Rehedging Cost vs Gain**:

ATM 3-month call, $S = 100$, $\Gamma = 0.025$ per share, $\sigma_{\text{imp}} = 30\\%$. The BS identity pins daily $\Theta \approx -0.045$ per share (matching $\sigma = 30\\%$, see Q36.11). Half-spread cost = USD 0.005 per share traded. All figures **per 100-share contract** below.

Stock moves 1.5% (about typical for $\sigma = 30\\%$ over one day):

- $\Delta S = 1.50$, gamma P&L $= 100 \cdot \tfrac{1}{2}(0.025)(1.50)^2 = 2.81$ per contract.
- Theta P&L $= 100 \cdot (-0.045) = -4.50$ per contract.
- Net before costs: $-1.69$ per contract.

Delta change requiring rehedge: $\Gamma \cdot \Delta S \cdot 100 = 0.025 \cdot 1.5 \cdot 100 = 3.75$ shares per contract. Hedge cost: $3.75 \cdot 0.005 = 0.019$ per contract.

Net daily P&L $\approx -1.71$ per contract. The trader was long gamma but realized vol fell short of the BS-implied 30% ($1.5\\% \lt 1.89\\%$ breakeven). Theta dominates.

If instead the stock moves 3%:

- Gamma P&L $= 100 \cdot \tfrac{1}{2}(0.025)(3)^2 = 11.25$ per contract.
- Theta P&L $= -4.50$ per contract.
- Hedge cost $\approx 0.038$ per contract (twice the size of the 1.5% rehedge).
- Net $\approx +6.71$ per contract — a clean win because the move blew past the 1.89% breakeven.

A 3% move comfortably covers theta + costs. The 1.89% / 3% gap is what gamma scalping needs to "feel": you need realized vol *significantly* above implied to win consistently after costs.

**Common Failures of Naïve Delta Hedging**:

- **Discrete rebalancing error.** Continuous-time theory assumes infinitesimal rebalances; real rebalancing leaves residual exposure proportional to $\sqrt{\Delta t}$.
- **Vol mismatch.** If you hedge using the wrong $\sigma$ (e.g., historical when implied is higher), your delta is biased and your tracking error is structurally non-zero.
- **Skew effects.** If the vol surface is skewed and the spot moves, the right delta isn't BS delta — you need a *sticky-strike* or *sticky-delta* adjustment (Q37 in vol surface chapter).
- **Gap moves.** Earnings or news creates discontinuous moves; gamma P&L scales with $(\Delta S)^2$, but you can't rehedge during the gap. Pin risk and news risk are unhedgeable here.
- **Transaction costs at scale.** A 5bps round-trip cost on a high-gamma book can erode a year's gamma profit. Real desks model this and trade off accordingly.

**Why This Matters in Practice**:

- **Market-making.** Every option dealer runs a delta-hedged book. The dealer's P&L is essentially the spread on the option times the number of contracts traded, minus rehedging costs and adverse vol moves.
- **Structured products.** Banks selling principal-protected notes or autocallables hedge these dynamically through delta + vega + correlation books.
- **Volatility arbitrage.** Realized-vs-implied vol trades depend on disciplined delta hedging to isolate vol exposure from directional exposure.
- **Regulator requirements.** Risk capital under FRTB depends on Greek sensitivities; banks must maintain hedged books to lower capital charges.

**One-Line Memory Hook**:

> Hold $-V_S$ shares per long option. Rebalance when delta drifts past your no-trade band; band width scales like $(c / \Gamma S^2)^{1/3}$.
>
> Daily P&L = theta (predictable bleed) + gamma (path-dependent, $\propto (\Delta S)^2$) - costs. You profit only when realized variance exceeds implied variance plus rehedging costs.

**Difficulty**: Junior (essential skill, 90% of interviews)

**Deep dive**: [Ch 12, §12.2: Delta Hedging](ch12_option_greeks_hedging_strategies.md#section-12-2-delta-hedging-in-practice)

**Related**: [Delta](#interview-greeks), [Gamma](#interview-greeks), [Transaction costs](ch43_interview_rates_cross_asset_desk.md#interview-transaction-costs), [Optimal hedging](ch43_interview_rates_cross_asset_desk.md#interview-transaction-costs)

---

### 36.13 Gamma Scalping Mechanics {#interview-gamma-scalping}

| Field | Value |
| --- | --- |
| Family | Hedging mechanics |
| Phase | P2 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 12, §12.3: Gamma Trading](ch12_option_greeks_hedging_strategies.md#section-12-3-gamma-and-convexity) |

**The Core Question**:

Gamma scalping is the trade where you **buy options, delta-hedge them, and harvest the convexity** as the stock moves. The thesis: realized vol will exceed implied vol over the option's life, so the gamma P&L from rebalancing exceeds the theta cost.

This is the cleanest way for a trader to take a directional bet on **realized vs implied volatility** without taking directional bets on the stock.

**Setup — The Mechanics**:

1. **Buy options.** Long calls, puts, or straddles — anything with positive gamma.
2. **Delta-hedge immediately.** Short shares (for calls) or buy shares (for puts) to neutralize delta at $t = 0$.
3. **Wait for the stock to move.** The hedge is now wrong — gamma has changed delta, so the position is no longer flat.
4. **Rehedge.** Trade shares to reset to delta-neutral. Each rehedge crystallizes a small profit if the move was in either direction (gamma is symmetric).
5. **Repeat until expiry or exit.** Your cumulative gamma profit must exceed cumulative theta and transaction costs.

**Why It Works (the mathematical engine)**:

For a delta-hedged position, P&L from a small move $\Delta S$ over time $\Delta t$:

$$\Delta \Pi \approx \frac{1}{2} \Gamma (\Delta S)^2 + \Theta \Delta t$$

Substitute the BS theta-gamma identity ($\Theta = -\frac{1}{2} \sigma_{\text{imp}}^2 S^2 \Gamma$):

$$\Delta \Pi \approx \frac{1}{2} \Gamma S^2 \left[\left(\frac{\Delta S}{S}\right)^2 - \sigma_{\text{imp}}^2 \Delta t\right]$$

The bracket is **realized variance over $\Delta t$ minus implied variance over $\Delta t$**. Sum over the option's life:

$$\text{cumulative PnL} \approx \frac{1}{2} \Gamma S^2 \cdot \left(\sigma_{\text{realized}}^2 - \sigma_{\text{imp}}^2\right) T$$

(approximately, treating $\Gamma S^2$ as roughly constant). Beautiful: **the P&L is $\Gamma S^2 / 2$ times the variance gap**.

**The Breakeven Vol**:

The trade breaks even when realized vol equals implied vol — that's the BS pricing identity. But once we add transaction costs, breakeven shifts:

$$\sigma_{\text{breakeven}}^2 = \sigma_{\text{imp}}^2 + \frac{2 \cdot \text{costs}}{\Gamma S^2 T}$$

**Long-gamma profit conditions**:

- Realized vol > implied vol + cost wedge: Profit.
- Realized vol = implied vol + cost wedge: Breakeven.
- Realized vol < implied vol + cost wedge: Loss (theta + costs > gamma capture).

**Why P&L Is Quadratic in Vol**:

Notice the P&L formula scales with $\sigma_{\text{realized}}^2$ — quadratic, not linear. Doubling realized vol quadruples the P&L (everything else equal). This is **why gamma scalping is so attractive when vol surprises to the upside**: a 30% realized vs 20% implied is much more profitable than a 22% realized vs 20% implied.

**Concrete Example — A Volatile Quarter**:

ATM 3-month call: $S_0 = 100$, $K = 100$, $\sigma_{\text{imp}} = 25\\%$, $T = 0.25$, $\Gamma = 0.05$ (effective average).

Trader buys 100 calls (notional 10,000 shares), pays USD 5.50 per call (BS price), and delta-hedges.

Realized vol scenarios:

| Realized $\sigma$ | Variance gap | P&L per share | Total P&L (10k shares) |
| --- | --- | --- | --- |
| 20% | $-0.0225$ | $-1.41$ | $-14{,}063$ |
| 25% (= implied) | 0 | 0 | 0 |
| 30% | $+0.0275$ | $+1.72$ | $+17{,}188$ |
| 40% | $+0.0975$ | $+6.09$ | $+60{,}938$ |
| 60% | $+0.2975$ | $+18.59$ | $+185{,}938$ |

P&L per share ≈ $\frac{1}{2} \Gamma S^2 \cdot (\sigma_r^2 - \sigma_i^2) \cdot T = 0.5 \cdot 0.05 \cdot 100^2 \cdot (\sigma_r^2 - 0.0625) \cdot 0.25 = 62.5 \cdot (\sigma_r^2 - 0.0625)$.

The quadratic scaling shows up clearly. A vol spike from 25% to 60% delivers 11x the profit of a modest spike to 30%.

**When to Put on the Trade**:

Gamma scalping is profitable when you have a **realized-vol view that exceeds implied vol**. Common setups:

- **Pre-event**: earnings, central bank meetings, drug trials. Implied vol prices in *expected* event vol; if you think the event surprises, buy gamma.
- **Vol regime shifts**: VIX compressed below historical norms (e.g., 12 vs 18 average) — thesis: "vol mean-reverts up".
- **News-driven dispersion**: macro stress, geopolitical risk. Realized vol on individual names can dwarf index vol.

Gamma scalping fails when:

- Vol is **already high** and likely to mean-revert down (selling gamma is the trade).
- Markets are in a calm regime with falling realized vol.
- Transaction costs are high relative to gamma (illiquid names, long-dated options on small caps).

**Practical Considerations**:

- **Vega risk**: long gamma usually means long vega too. A drop in implied vol kills the position even before realized vol matters. Hedge vega with offsetting options if you want pure gamma exposure.
- **Skew effects**: vol surfaces are skewed; ATM gamma is highest, but OTM puts pick up vega + vanna. The "right" structure depends on what risk you want.
- **Rebalancing discipline**: under-hedging means residual delta exposure pollutes the gamma trade. Over-hedging burns transaction costs.
- **Path matters**: even if integrated realized vol ≈ implied, the path of moves affects rebalancing P&L. Lots of small moves with one big move can underperform if the rebalances don't capture the move.

**Why This Matters in Practice**:

- **Hedge fund strategy**: dispersion trading, convertible bond arbitrage, and many multi-strat funds use gamma scalping as a core book.
- **Market making**: dealers don't always intend to scalp gamma, but their hedged option books *are* a scalping position by construction.
- **Realized vol monitoring**: dedicated desks watch real-time variance to gauge whether their gamma is paying off.
- **Variance swap pricing**: a variance swap pays exactly the integrated $\sigma_{\text{realized}}^2 - K_{\text{var}}^2$ — it's a pure-form gamma scalp without rebalancing risk.

**One-Line Memory Hook**:

> Buy options, delta-hedge, rebalance. Cumulative P&L $\approx \frac{1}{2} \Gamma S^2 (\sigma_{\text{realized}}^2 - \sigma_{\text{imp}}^2) T$ — quadratic in realized vol.
>
> Profit if realized vol exceeds implied (plus transaction-cost wedge). Lose if realized vol falls short.

**Board Sketch**:
```
1. Buy options: Long Γ>0, pay Θ<0 daily
2. Delta-hedge: Short ΔS to neutralize direction
3. Rebalance: As S moves, adjust hedge
4. Profit: From ½Γ(ΔS)² on each move

Per-day breakeven (Θ daily, σ annualized):
|ΔS/S|_be = √(2|Θ_day|/(Γ·S²))
           = σ_imp · √Δt   (under BS identity, Δt=1/252)
Profit if realized |ΔS/S| beats this regularly.
```

**Difficulty**: Mid (core trading strategy, 65% of trader interviews)

**Deep dive**: [Ch 12, §12.3: Gamma Trading](ch12_option_greeks_hedging_strategies.md#section-12-3-gamma-and-convexity)

---

### 36.14 Pin Risk at Expiration {#interview-pin-risk}

| Field | Value |
| --- | --- |
| Family | Hedging mechanics |
| Phase | P2 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 12, §12.3: Gamma Risk](ch12_option_greeks_hedging_strategies.md#section-12-3-gamma-and-convexity) |

**The Core Question**:

When a stock closes very close to a strike on expiration day, the option holder faces a genuine dilemma: **exercise or not?** And the option writer faces a mirror dilemma: **will I be assigned?** This is **pin risk** — the unhedgeable risk of unknown assignment paired with explosive gamma exactly when you can do least about it.

**Setup — Why Gamma Explodes Near Expiry**:

The BS gamma for an ATM option:

$$\Gamma_{\text{ATM}} = \frac{N'(d_1)}{S \sigma \sqrt{T}} \propto \frac{1}{\sqrt{T}}$$

As $T \to 0$, $\Gamma \to \infty$. Concretely, ATM gamma the morning of expiration is many times its value the day before, and the day before is many times its value a week earlier.

**What this means for delta**: tiny moves in spot create enormous swings in delta. With ATM stock, $\Delta$ is whipsawing between numbers near 0 and near 1.

**The Pin Risk Scenario**:

Imagine you are short 10{,}000 calls struck at USD 100, expiring Friday at the close. Each contract is on 100 shares (so 1{,}000{,}000 shares notional).

- At 3:55 pm Friday, stock is at USD 99.99. Calls are slightly OTM. Holders likely don't exercise. Your delta hedge is approximately 0 shares.
- At 4:00 pm close, stock prints USD 100.00. Calls are exactly ATM. The holder's exercise decision is genuinely uncertain (they may exercise if they expect the stock to gap up Monday, or skip if they're unsure).
- After-hours news at 4:15 pm pushes implied opening higher. Some holders submit exercise notices retroactively (depending on venue rules).
- Saturday morning you don't know: are you assigned? If yes, you owe 1{,}000{,}000 shares of stock at USD 100. If no, you're flat.
- Monday opens at USD 102 (gap up). If you were assigned, you must buy 1{,}000{,}000 shares at the open — costing USD 2{,}000{,}000 more than the strike. If you weren't assigned, you're flat — no problem.

The asymmetry — **assignment surprise can move 1M shares overnight, against you, with no hedge possible** — is pin risk in action.

**Why Pin Risk Is Especially Acute**:

| Source | Why it matters |
| --- | --- |
| **Gamma explosion** | $\Gamma \propto 1/\sqrt{T}$, so the hedge ratio is unstable for tiny spot moves. |
| **Delta uncertainty** | At expiry, $\Delta$ is binary (0 or 1). Anywhere ATM, you can't know which it'll resolve to. |
| **Assignment timing** | Exercise notices have venue-specific deadlines, often after market close. You don't know your final delivery obligation until well after you can hedge. |
| **Gap risk** | Weekend or overnight gaps amplify any unhedged exposure. |
| **Liquidity** | At-the-close ATM options trade thinly; spreads widen; you can't unwind quickly. |
| **Operational** | Legal stay periods, cutoff times, and exercise-by-exception rules vary by venue. Mistakes are expensive. |

**How Desks Manage Pin Risk**:

Real desks have several tools:

1. **Reduce ATM gamma into expiry** — close out or roll positions where strike $\approx$ spot a few days before expiration. The implicit cost is missing gamma capture in the last few days; the avoidance benefit is dodging pin risk.
2. **Pre-emptive hedging** — assume the worst (full assignment) and hedge accordingly. If assignment doesn't happen, unwind the precautionary hedge Monday morning.
3. **Position concentration limits** — hard caps on net ATM gamma into expiry, enforced by risk systems.
4. **Customer notice / exercise hints** — a market maker may know its larger institutional customers' likely exercise behavior; a retail-heavy book is more uncertain.
5. **Cash-settled venues** — for index options (SPX, NDX), settlement is in cash, not shares. Pin risk is reduced (no delivery obligations) but settlement-price ambiguity remains.

**Pin Risk is Not Just a Friction — It's a Real Cost**:

Pin risk has tangible P&L consequences:

- **Gap losses**: shorting an ATM call that gets assigned and gapping against you can produce losses many times the option premium received.
- **Hedging costs**: pre-emptive hedging means accepting some directional risk through Friday afternoon and Monday morning, which itself isn't free.
- **Reduced market depth**: market makers widen spreads on ATM options near expiry, so liquidity dries up exactly when traders most want to unwind.

**Numerical Feel — 1-Day-to-Expiry ATM Gamma**:

ATM call: $S = K = 100$, $\sigma = 30\\%$, $T = 1/365$ (1 day):

- $d_1 \approx 0.0083$, $N'(d_1) \approx 0.399$
- $\Gamma = 0.399 / (100 \cdot 0.30 \cdot \sqrt{1/365}) \approx 0.254$

A 1% move ($\Delta S = 1$) shifts delta by $\Gamma \cdot \Delta S \approx 0.254$. So a single 1% move blows the hedge out of balance by 25 percentage points. At expiry close, delta is essentially binary; the gamma is "infinite" in the sense that any small move flips delta from 0 to 1.

Compare to a 1-year ATM call with $\Gamma \approx 0.013$ — about 20× smaller. The same 1% move there shifts delta by only 1.3 points.

**Why This Matters in Practice**:

- **Risk reports flag pin risk**. Most desk systems compute gamma and "delta-at-expiry" separately near expiration and alert when net ATM positions exceed thresholds.
- **Triple-witching expiries** (third Friday of March, June, September, December) concentrate pin risk on index futures, options, and single-stock options simultaneously. Desks prepare risk-budget headroom in advance.
- **Earnings overlaps** with expiration dates create compound pin risk — gamma and event vol exploding together.
- **Operational discipline** — pre-expiration checklists, notional caps, exercise-policy automation. Pin risk is as much an ops problem as a math problem.

**One-Line Memory Hook**:

> ATM gamma $\propto 1/\sqrt{T}$ — explodes near expiry. At the strike on expiration, delta is binary (0 or 1) but you don't know which until after you can hedge.
>
> Pin risk = unknown assignment + gap risk + zero liquidity. Desks defuse it by reducing ATM gamma days before expiration, accepting the gamma-capture haircut as insurance.

**Board Sketch**:
```
Γ = φ(d₁)/(S·σ√T)
As T→0 for ATM: Γ → ∞

Stock at $100.00, K=$100, Friday close
Weekend gap risk: Don't know assignment
Monday open $102 → Unhedged 1M shares!

Many desks: Reduce ATM gamma into expiry
(policy/venue dependent)
```

**Difficulty**: Mid (risk management essential, 60% of trader interviews)

**Deep dive**: [Ch 12, §12.3: Gamma Risk](ch12_option_greeks_hedging_strategies.md#section-12-3-gamma-and-convexity)

---

### 36.15 Numerical Greeks Computation {#interview-greeks-computation}

| Field | Value |
| --- | --- |
| Family | Hedging mechanics |
| Phase | P2 (High Priority) |
| Difficulty | Mid |
| Deep dive | [Ch 18, §18.1: Greeks via Simulation](ch18_greeks_transform_methods_calibration.md#section-18-1-greeks-computation-via-simulation-8-10-pages) |

**The Core Question**:

Once the BS pricer is written, you need its Greeks. There's no closed form for general payoffs (American options, exotics, Monte Carlo pricing), so you compute Greeks **numerically**. Three families dominate: **finite differences**, **pathwise derivatives**, and **adjoint algorithmic differentiation (AAD)**. Knowing when to reach for which is a real engineering skill.

**Setup — What "Computing a Greek" Means**:

A Greek is a partial derivative: $\Delta = \partial V / \partial S$, $\Gamma = \partial^2 V / \partial S^2$, $\nu = \partial V / \partial \sigma$, etc. Numerically, three approaches:

1. **Bump and reprice** (finite difference): perturb input, reprice, take a difference quotient.
2. **Pathwise**: differentiate the payoff inside the Monte Carlo expectation.
3. **AAD**: build a computational graph for the price; back-propagate to recover *all* Greeks.

Each has its own cost, accuracy, and applicability profile.

**Method 1 — Finite Difference (FD)**:

The textbook approach. For $\Delta$:

$$\Delta \approx \frac{V(S + h) - V(S - h)}{2 h}$$

For $\Gamma$:

$$\Gamma \approx \frac{V(S + h) - 2 V(S) + V(S - h)}{h^2}$$

**Pros**:

- Works on any pricer — black-box compatible.
- Easy to implement; one bump per Greek.
- Useful for Greeks the pricer doesn't expose directly.

**Cons**:

- Cost is $O(n)$ for $n$ Greeks — each requires its own bump-and-reprice cycle.
- Accuracy is sensitive to the bump size $h$. Too small means floating-point noise dominates; too large means second-order error grows.
- Catastrophic for Monte Carlo pricers — the noise in $V(S + h)$ and $V(S - h)$ doesn't cancel unless you reuse the same random seeds (common-random-numbers technique).
- Produces wrong answers for discontinuous payoffs (digitals, barriers) unless smoothed.

**Bump-size heuristic**: $h \approx 0.01 S$ for delta. For gamma, $h \approx 0.05 S$ (need larger bump to overcome second-difference noise). For vega, $h \approx 0.01$ (one vol point).

**Method 2 — Pathwise Derivatives**:

For Monte Carlo pricing of a European-style payoff $\Phi(S_T)$:

$$V = e^{-rT} \mathbb{E}^{\mathbb{Q}}[\Phi(S_T)]$$

If $\Phi$ is differentiable and we can write $S_T = S_T(S_0, \sigma, \ldots)$ explicitly, swap derivative and expectation:

$$\Delta = \frac{\partial V}{\partial S_0} = e^{-rT} \mathbb{E}^{\mathbb{Q}}\left[\Phi'(S_T) \frac{\partial S_T}{\partial S_0}\right]$$

For BS GBM, $\partial S_T / \partial S_0 = S_T / S_0$. So:

$$\Delta = e^{-rT} \mathbb{E}^{\mathbb{Q}}\left[\Phi'(S_T) \frac{S_T}{S_0}\right]$$

**Pros**:

- Same Monte Carlo paths reused for price and Greek — common-random-numbers automatic.
- Low variance compared to FD (no cancellation error).
- $O(1)$ extra cost per Greek per path.

**Cons**:

- Requires $\Phi$ to be (almost everywhere) differentiable. Fails for **digitals** (Heaviside payoff), **barriers** (path-dependent indicator), and **American options** (early-exercise discontinuity).
- For non-differentiable payoffs, alternatives are: **likelihood ratio method** (differentiate the density instead), **Malliavin calculus**, or **smoothing the payoff**.

**Method 3 — Adjoint Algorithmic Differentiation (AAD)**:

AAD treats the entire pricing computation as a function $V = f(\theta_1, \theta_2, \ldots, \theta_n)$ from $n$ inputs to one output. Reverse-mode AD computes **all $n$ partial derivatives in roughly the same wall-clock time as one forward price evaluation**.

The trick: build a tape (computational graph) of operations during the forward pass; walk backward through the tape to accumulate sensitivities via the chain rule.

**Pros**:

- $O(1)$ for all Greeks regardless of $n$. A book with 10{,}000 risk factors gets all 10{,}000 sensitivities for the cost of ~3-5 forward prices.
- Machine precision (no truncation error).
- Works for arbitrary computations — implicit functions, iterative solvers, etc.

**Cons**:

- Requires source-code transformation, operator overloading, or AD-aware libraries (e.g., dco/c++, JAX, PyTorch).
- Memory cost scales with the size of the computational graph (the "tape").
- Discontinuous operations (max, min, branches) need careful handling.
- Initial implementation effort is high; long-term payoff is enormous.

**Comparison Table**:

| Method | Cost (n Greeks) | Accuracy | Smooth payoffs | Discontinuous | Implementation |
| --- | --- | --- | --- | --- | --- |
| Finite difference | $O(n)$ | Bump-size sensitive | OK | Bad (needs smoothing) | Trivial |
| Pathwise | $O(1)$ extra/path | Machine precision | Excellent | Fails (use likelihood ratio) | Per-payoff |
| AAD | $O(1)$ for all | Machine precision | Excellent | Needs careful handling | High up-front |

**When to Use Each**:

| Situation | Best method |
| --- | --- |
| Quick prototype, one Greek | Finite difference |
| Monte Carlo pricer, smooth payoff | Pathwise |
| Production trading book, hundreds of Greeks | AAD |
| Discontinuous payoffs (barriers, digitals) | Smoothing + FD; or likelihood ratio |
| American options | Tree + FD; or LSM with regression-based Greeks |
| New exotic, no analytic Greeks available | Start with FD; migrate to AAD when production-bound |

**Concrete Example — When Cost Dominates**:

A trading book with 100 vanilla options on 10 stocks plus 5 macro factors (rates, FX, vol). Total Greeks needed: $100 \times (10 \text{ deltas} + 10 \text{ gammas} + 5 \text{ vegas} + ...) \approx 3{,}000$ sensitivities.

- **FD**: $3{,}000$ repricings per book valuation. If each price takes 10ms (Monte Carlo), full Greek computation takes 30 seconds. Untenable for real-time risk.
- **Pathwise**: $\approx 5\times$ price cost = 50ms. Tractable, but only for smooth payoffs.
- **AAD**: $\approx 3\times$ price cost = 30ms. All 3{,}000 sensitivities for the price of 3 prices. Production-grade.

For exotic books (autocallables, structured notes) with 10{,}000+ risk factors, AAD is the only practical choice.

**Numerical Pitfalls**:

- **FD bump too small**: floating-point cancellation. $V(S+h) \approx V(S-h)$ to many digits, the difference loses precision.
- **FD bump too large**: $O(h^2)$ truncation error grows.
- **Pathwise on barriers**: indicator function has a delta-function derivative; pathwise picks up infinity. Use likelihood ratio method instead.
- **AAD memory**: large MC simulations with millions of paths blow up the tape. Use checkpointing to recompute parts of the forward pass during backward.
- **Discontinuous Heaviside**: use a smoothed approximation (sigmoid) or a regularized indicator.

**Why This Matters in Practice**:

- **Real-time risk**: a trading book that takes 30 seconds to compute Greeks can't be hedged in real time. AAD is the only way to scale.
- **XVA computation**: CVA/DVA/FVA require Greeks across the entire bank-wide portfolio, often 10{,}000-1{,}000{,}000 risk factors. Without AAD, these calculations are infeasible.
- **Calibration**: model calibration requires Greeks of the calibration error w.r.t. parameters. Pathwise and AAD speed this up by orders of magnitude.
- **Backtesting**: simulating thousands of historical scenarios needs efficient sensitivity computation. AAD is standard.

**One-Line Memory Hook**:

> FD: bump and reprice — $O(n)$, simple, brittle. Pathwise: differentiate inside the expectation — $O(1)$ per path, smooth payoffs only. AAD: reverse-mode AD — $O(1)$ for all Greeks, production-grade.
>
> Quick prototype use FD. Monte Carlo with smooth payoffs use pathwise. Production books with thousands of Greeks use AAD.

**Difficulty**: Mid (essential for quant developers, 75% of developer interviews)

**Deep dive**: [Ch 18, §18.1: Greeks via Simulation](ch18_greeks_transform_methods_calibration.md#section-18-1-greeks-computation-via-simulation-8-10-pages)

**Related**: [AAD](ch38_interview_numerical_mc.md#interview-aad), [Pathwise](ch38_interview_numerical_mc.md#interview-pathwise-derivatives), [Finite difference](ch39_interview_numerical_pde_transform.md#interview-finite-difference), [Greeks](#interview-greeks)

---

## Family (e) — Cross-Greeks {#family-e-cross-greeks}

### 36.16 Explain Vanna (Cross-Greek) {#interview-vanna}

| Field | Value |
| --- | --- |
| Family | Cross-Greeks |
| Phase | P6 (Medium-High) |
| Difficulty | Mid |
| Deep dive | [Ch 12, §12.6: Advanced Greeks & Cross-Sensitivities](ch12_option_greeks_hedging_strategies.md#section-12-6-advanced-greeks-cross-sensitivities), [Ch 26, §26.1: Cross-Effects (Vanna)](ch26_hedging_backtests_execution.md#section-261-multi-factor-pl-attribution-cross-effe) |

**The Core Question**:

**Vanna** is the cross-Greek that measures how delta changes with volatility — equivalently, how vega changes with spot:

$$\mathrm{Vanna} = \frac{\partial^2 V}{\partial S \partial \sigma} = \frac{\partial \Delta}{\partial \sigma} = \frac{\partial \nu}{\partial S}$$

Vanna is the dominant cross-Greek in market crises, when spot and implied vol move together. Knowing vanna is what separates "I delta-hedged" from "my hedge held up during the sell-off."

**Setup — Why Cross-Greeks Matter**:

Standard Greeks (delta, gamma, vega) give linear and quadratic exposures to single variables. But real markets move multiple variables at once:

- Spot and vol are **negatively correlated** for equity indexes ($\rho \approx -0.7$ to $-0.85$).
- During sell-offs, spot drops *and* vol spikes simultaneously.
- Pure delta + gamma + vega misses the joint move.

Cross-Greeks fill the gap. Vanna captures **spot $\times$ vol** joint exposure.

**Formula and Sign Behavior**:

For a Black-Scholes call (no dividends):

$$\mathrm{Vanna} = -\frac{N'(d_1) \cdot d_2}{\sigma} = -\frac{\nu \cdot d_2}{S \sigma \sqrt{T}}$$

(The two forms are identical because $\nu = S \sqrt{T} N'(d_1)$.)

**Sign across strikes** (using $\mathrm{Vanna} = -N'(d_1) d_2 / \sigma$, so the sign is opposite that of $d_2$):

- **OTM call** ($d_2 \lt 0$): vanna $\gt 0$. Higher vol raises the chance of finishing ITM, so $\Delta = N(d_1)$ increases with $\sigma$.
- **ATM-forward** ($S = K e^{-rT}$, so $d_2 = -\sigma\sqrt{T}/2 \lt 0$): vanna $\gt 0$, small in magnitude.
- **ITM call** ($d_2 \gt 0$): vanna $\lt 0$. The option is already "stock-like"; raising vol disperses outcomes and pulls $\Delta$ back down toward 0.5.

The sign flip happens at $d_2 = 0$ (i.e., $S = K e^{-(r - \sigma^2/2)T}$). For puts, the *formula* gives the same vanna (identical $-N'(d_1) d_2 / \sigma$), so the sign pattern is the same — but the trader's interpretation differs because put delta is negative.

**Where Vanna Is Largest**:

Vanna peaks at moderate moneyness — neither deep-ITM nor deep-OTM. Specifically, vanna $\propto N'(d_1) d_2$, which has local extrema where $|d_2| \approx 1$ (one standard deviation away from ATM-forward).

**The P&L from Vanna in a Joint Move**:

For a small joint move $(\Delta S, \Delta \sigma)$:

$$\Delta V_{\text{vanna}} \approx \mathrm{Vanna} \cdot \Delta S \cdot \Delta \sigma$$

(This is a **second-order** correction beyond linear delta and vega — but for correlated moves, it can dominate.)

**Concrete Crisis Example**:

A trader's book has:

- Vega $= +500{,}000$ USD per vol point
- Vanna $= +75{,}000$ USD per (1% spot move) per (vol point)

Then a market shock of $\Delta S = -5\\%$ and $\Delta \sigma = +5$ vol points produces:

- **Linear delta P&L** $\approx 0$ (assume the book is delta-hedged).
- **Vega P&L** $= 500{,}000 \cdot 5 = +2{,}500{,}000$ USD (vol up, long vega = profit).
- **Vanna P&L** $= 75{,}000 \cdot (-5) \cdot 5 = -1{,}875{,}000$ USD.
- **Gamma P&L** $= \tfrac{1}{2} \cdot \Gamma_D \cdot (\Delta S / S)^2$ where $\Gamma_D$ is *dollar gamma* (USD-denominated, $\Gamma_D = \Gamma \cdot S^2$) — for a book with $\Gamma_D \sim 4 \cdot 10^8$, a 5% spot move yields gamma P&L $\sim 500{,}000$ USD.

So vanna dominates gamma during the joint move. Ignoring it means missing nearly USD 2M of unaccounted P&L.

**Why Vanna Matters in Practice**:

- **Equity index books**: spot-vol correlation is consistently negative. Long-vega books typically have vanna risk concentrated in OTM puts (where the smile lives).
- **Risk reversals** (long put + short call): vanna-rich because the two strikes have opposite-sign vannas that don't fully cancel.
- **Smile dynamics**: as spot moves, the at-the-money implied vol shifts. Vanna captures this *sticky-strike vs sticky-delta* dynamic.
- **Stress testing**: regulatory stress scenarios always include joint spot-vol shocks. Vanna determines the dominant P&L term in such scenarios.

**Hedging Vanna**:

Pure vanna hedging is hard because it requires offsetting the cross-derivative. Approaches:

1. **Risk reversals at different strikes**: combine long OTM put + short OTM call (or vice versa) to create a vanna-targeted exposure that offsets the book's net vanna.
2. **Calendar spreads**: vanna varies with expiry, so combining different-tenor options creates a tunable vanna profile.
3. **Dynamic delta adjustment**: in a sticky-strike framework, when vol moves, adjust delta accordingly. This is a *vanna-aware* hedging policy rather than a static hedge.
4. **Variance swaps**: pure-vega instruments with nearly zero vanna; useful for stripping vega out of an option book.

**The Smile Connection**:

Vanna is mathematically equivalent to the slope of the implied vol smile w.r.t. moneyness. A steeper smile $\Rightarrow$ larger vanna for OTM strikes. This is why:

- Equity smiles (skewed, OTM puts richer) generate big vanna for index options.
- FX smiles (more symmetric) generate smaller vanna.
- Interest rate smiles (often sticky-delta) generate vanna that depends on whether you parameterize by absolute strike or moneyness.

**Why This Matters in Practice**:

- **Crisis P&L attribution**: when a desk loses USD 5M during a sell-off, attributing the loss to delta vs gamma vs vega vs vanna requires properly tracked cross-Greeks. Vanna often closes the gap.
- **Capital under FRTB**: the standardized approach explicitly assigns capital to vega and curvature; cross-Greeks like vanna feed into "diversification" or "concentration" charges.
- **Smile-aware delta**: market makers use sticky-delta or sticky-strike rules that modify naive BS delta by a vanna term.
- **Trade construction**: structured products (autocallables, accumulators) have large vanna by design; pricing them requires careful vanna modeling.

**One-Line Memory Hook**:

> Vanna $= \partial \Delta / \partial \sigma = \partial \nu / \partial S$. Sign flips around ATM; peaks at $|d_2| \approx 1$.
>
> In equity crises (spot drops, vol spikes), vanna P&L often dominates gamma P&L. Ignore vanna and you'll be surprised on a sell-off.

**Board Sketch**:
```
Vanna = ∂²V/∂S∂σ = ∂Δ/∂σ = ∂ν/∂S

BS call: Vanna = -N'(d₁) · d₂ / σ
                = -ν · d₂ / (S·σ·√T)

Sign: opposite to d₂.
- OTM call (d₂<0): Vanna > 0
- ATM-fwd (d₂<0):  Vanna > 0 (small)
- ITM call (d₂>0): Vanna < 0

Crisis (spot↓, vol↑):
Vanna P&L = Vanna × ΔS × Δσ
(sign depends on book composition)
```

**Difficulty**: Mid (cross-Greek essential for stress, 75% of trader interviews)

**Follow-up questions**:
- **Q**: Is vanna always positive?
  **A**: No — vanna's sign is opposite to $d_2$. For a call: positive on the OTM side ($d_2 \lt 0$), negative on the ITM side ($d_2 \gt 0$), zero at $d_2 = 0$.
- **Q**: How do you hedge vanna risk?
  **A**: (1) Trade options at different strikes/expirations (offsetting vanna), (2) use a smile-aware delta (sticky-strike or sticky-delta) instead of naive BS delta, (3) use variance swaps (pure vega, near-zero vanna).
- **Q**: Which is bigger during crisis: gamma P&L or vanna P&L?
  **A**: Vanna often bigger when spot and vol move together. Gamma scales as $(\Delta S)^2$; vanna scales as $\Delta S \cdot \Delta \sigma$. For a 5% spot move and a 5-vol-point spike, vanna can dominate on books with material smile exposure.
- **Q**: Units check?
  **A**: Vanna in USD/(spot-unit × vol-pt). So Vanna × $\Delta S$ × $\Delta \sigma_{\text{vol-pt}}$ has units USD. Convention varies on whether $\Delta S$ is absolute or in % of spot — confirm with the desk.

**Deep dive**: [Ch 12, §12.6: Advanced Greeks & Cross-Sensitivities](ch12_option_greeks_hedging_strategies.md#section-12-6-advanced-greeks-cross-sensitivities), [Ch 26, §26.1: Cross-Effects (Vanna)](ch26_hedging_backtests_execution.md#section-261-multi-factor-pl-attribution-cross-effe)

**Related**: [Gamma](#interview-gamma-scalping), [Vega](#interview-greeks), [Volga](#interview-volga), [Smile dynamics](ch37_interview_vol_surface_models.md#interview-implied-vol)

---

### 36.17 Explain Volga/Vomma (Vega Convexity) {#interview-volga}

| Field | Value |
| --- | --- |
| Family | Cross-Greeks |
| Phase | P6 (Medium-High) |
| Difficulty | Mid |
| Deep dive | [Ch 12, §12.6: Advanced Greeks & Cross-Sensitivities](ch12_option_greeks_hedging_strategies.md#section-12-6-advanced-greeks-cross-sensitivities), [Ch 22: Smile/Surface Definitions](ch22_volatility_surface_engineering.md#volatility-surface-smile-skew-definitions) |

**The Core Question**:

**Volga** (also called Vomma) is the **convexity of vega**:

$$\mathrm{Volga} = \frac{\partial^2 V}{\partial \sigma^2} = \frac{\partial \nu}{\partial \sigma}$$

It tells you how vega itself changes when implied vol moves. The sign depends on moneyness — positive in the wings (where most vol-rich positions live), slightly negative near the ATM-forward — but for long *wing* options, volga gives a convexity bonus on top of the linear vega P&L when vol rises.

If gamma is the second derivative w.r.t. spot, volga is the analogous second derivative w.r.t. vol. The two play parallel roles in their respective dimensions.

**Setup — Why Vega Itself Has Convexity**:

Vega is not constant in $\sigma$. Increasing $\sigma$ widens the distribution of $S_T$, which fattens the option's payoff distribution non-linearly. Differentiating once gives vega; differentiating again gives volga.

For a Black-Scholes call:

$$\mathrm{Volga} = \frac{\nu \cdot d_1 \cdot d_2}{\sigma}$$

(Using $\nu = S \sqrt{T} N'(d_1)$.)

**Sign behavior** (volga $\propto d_1 \cdot d_2$, since $\nu, \sigma \gt 0$):

- **ATM-forward** ($S = K e^{-rT}$): $d_1 = +\sigma\sqrt{T}/2$, $d_2 = -\sigma\sqrt{T}/2$, so $d_1 d_2 = -(\sigma\sqrt{T}/2)^2 \lt 0$ — **volga is slightly negative at the ATM-forward**.
- **Zeros of volga**: at $d_1 = 0$ (so $S = K e^{-(r + \sigma^2/2) T}$) and at $d_2 = 0$ (so $S = K e^{-(r - \sigma^2/2) T}$). Volga is *negative between these two strikes* (where $d_1, d_2$ have opposite signs).
- **Wings** (deep OTM, $d_1, d_2 \lt 0$; or deep ITM, $d_1, d_2 \gt 0$): volga is **positive** (long options have vega convexity in the wings).
- **Very deep OTM/ITM**: volga eventually decays back to zero because $\nu = S\sqrt{T} N'(d_1) \to 0$.

**Where volga peaks**: at moderate moneyness on either side of the central "negative" zone. Magnitude is largest where $|d_1|, |d_2|$ are both around 1 — roughly one standard deviation from the strikes that zero out volga.

**P&L from a Vol Move**:

For a vol move $\Delta \sigma$:

$$\Delta V \approx \nu \cdot \Delta \sigma + \frac{1}{2} \mathrm{Volga} \cdot (\Delta \sigma)^2$$

The first term is linear vega P&L; the second is the convexity bonus.

**Why this matters**: vol moves are often large in regime shifts. A 10-point vol move (e.g., VIX from 15 to 25) makes the volga term significant relative to vega.

**Concrete Example — Vol Spike**:

A book has vega $= 100{,}000$ USD per vol point and volga $= 8{,}000$ USD per vol point squared.

Implied vol jumps from 20% to 30% ($\Delta \sigma = 10$ vol points):

- **Linear vega P&L** $= 100{,}000 \cdot 10 = +1{,}000{,}000$ USD.
- **Volga correction** $= \frac{1}{2} \cdot 8{,}000 \cdot 10^2 = +400{,}000$ USD.
- **Total vol P&L** $\approx +1{,}400{,}000$ USD — a 40% boost from convexity.

For really large moves (e.g., March 2020, Feb 2018 VIX spike), the volga term can rival or exceed the linear vega term.

**Why Volga Matters for Vol Surface Construction**:

Volga is the **curvature of the smile** in implied-vol space. Specifically:

- ATM-forward volga is small in magnitude (and slightly negative — see the sign discussion above): vega is near its maximum there, so its slope w.r.t. $\sigma$ is small.
- Wing volga is large and positive: vega rises steeply with $\sigma$ as you move into the OTM/ITM tails.

This curvature is exactly what models like SABR and SVI parameterize. Calibrating the smile means matching market volga at the wings; if your model has wrong volga, your smile shape is wrong.

**The Vanna-Volga Pricing Method**:

A simple smile-aware pricing scheme used in FX:

1. Start with the ATM-forward BS price.
2. Add corrections for vanna (smile slope) and volga (smile curvature) based on the difference between market vega/vanna/volga and BS vega/vanna/volga.

This gives a fast, intuitive bridge between BS-flat-vol pricing and a fully calibrated smile model. It's a classic "industry hack" that captures most of the smile's first-order effects.

**Hedging Volga**:

To neutralize a book's volga:

1. **Trade options at different strikes** — ATM and wing options have different volga; combine them to zero net volga.
2. **Calendar spreads** — different expiries have different volga magnitudes.
3. **Variance swaps and VIX options** — pure-vol instruments with their own volga profile that can be combined.
4. **Strike-spreads (e.g., risk reversals, butterflies)** — engineered structures designed to hit specific volga targets.

Volga hedging is more nuanced than vega hedging because volga changes sign and magnitude across the surface; you need to think in terms of which strikes contribute most.

**Volga vs Vanna — Which Matters When**:

| Scenario | Dominant cross-Greek |
| --- | --- |
| Equity sell-off (spot down, vol up together) | **Vanna** |
| Vol regime shift (VIX up while spot flat) | **Volga** |
| Calm market, gradual smile reshape | Neither dominant; both small |
| Earnings pre-announcement | Vanna (event-driven correlation) |
| Quantitative easing announcements | Volga (vol regime change) |

**Why This Matters in Practice**:

- **Vol traders' instincts**: when VIX moves from 12 to 30 (a regime shift), volga turns a paper vega gain into a much larger realized P&L.
- **Risk reports**: any serious vol-trading desk shows volga alongside vega for ATM books.
- **Smile calibration**: model volga must match market volga or the smile fits poorly.
- **Stress tests**: regulators include volga (or "vega convexity") in stress P&L calculations for vol-rich books.
- **Variance swaps and VIX trading**: both are volga-rich; understanding volga is part of understanding why these instruments behave as they do.

**One-Line Memory Hook**:

> Volga $= \partial \nu / \partial \sigma = \nu \cdot d_1 d_2 / \sigma$. Sign tracks $d_1 d_2$: slightly negative at ATM-forward, positive in the wings.
>
> Linear vega P&L plus $\frac{1}{2} \mathrm{Volga} \cdot (\Delta \sigma)^2$. The convexity bonus matters in regime shifts (VIX 12 to 30) and is the curvature of the smile.

**Board Sketch**:
```
Volga = ∂²V/∂σ² = ∂ν/∂σ

BS call: Volga = ν × (d₁ × d₂) / σ

Sign of d₁·d₂:
- ATM-fwd: d₁=+σ√T/2, d₂=-σ√T/2 → Volga < 0 (small)
- Wings: d₁,d₂ same sign → Volga > 0 (large)
- Zeros at d₁=0 and d₂=0

Vol spike: σ: 20% → 30% (Δσ = 10 vol pts)
Linear: ν × Δσ = $100K × 10 = $1M
Volga correction: +½ × Volga × (Δσ)²
If Volga = +8000 (wing book): +½·8000·100 = +$400K extra
Total: ~$1.4M (40% boost from convexity)
```

**Difficulty**: Mid (vol trading essential, 60% of vol trader interviews)

**Follow-up questions**:
- **Q**: Why is volga important for vol surface construction?
  **A**: Volga determines how **smile wings** move when ATM vol changes. Wing volga is positive, so when overall vol rises, the wings rise faster than ATM unless the model is recalibrated. SABR and SVI parameterize exactly this curvature.
- **Q**: How do you hedge volga?
  **A**: Trade options at **different strikes** — wing options carry positive volga, near-ATM options carry small or slightly negative volga. Build a portfolio whose net volga is zero (often via butterflies or strangles vs. ATM straddles).
- **Q**: Volga vs vanna — which matters more?
  **A**: **Vanna during crises** (spot–vol correlated moves). **Volga during vol regimes** (VIX 15→25 without large spot move, e.g., vol compression/decompression).
- **Q**: Can volga be negative?
  **A**: Yes — volga is **slightly negative near ATM-forward** (where $d_1, d_2$ have opposite signs) and **positive in the wings** (where $d_1, d_2$ have the same sign). The "ATM has maximum positive volga" rule of thumb is a common myth; the actual peaks are off-ATM.

**Deep dive**: [Ch 12, §12.6: Advanced Greeks & Cross-Sensitivities](ch12_option_greeks_hedging_strategies.md#section-12-6-advanced-greeks-cross-sensitivities), [Ch 22: Smile/Surface Definitions](ch22_volatility_surface_engineering.md#volatility-surface-smile-skew-definitions)

**Related**: [Vanna](#interview-vanna), [Vega](#interview-greeks), [Gamma](#interview-greeks), [Vol smile](ch37_interview_vol_surface_models.md#interview-implied-vol)

---

### 36.18 Explain Charm (Delta Decay) {#interview-charm}

| Field | Value |
| --- | --- |
| Family | Cross-Greeks |
| Phase | P6 (Medium-High) |
| Difficulty | Mid |
| Deep dive | [Ch 12, §12.6: Advanced Greeks & Cross-Sensitivities](ch12_option_greeks_hedging_strategies.md#section-12-6-advanced-greeks-cross-sensitivities) |

**The Core Question**:

**Charm** is the cross-Greek that measures how delta changes with **time**:

$$\mathrm{Charm} = \frac{\partial \Delta}{\partial t} = \frac{\partial^2 V}{\partial S \partial t}$$

The trader's reading: **even if the stock doesn't move, your delta hedge will be wrong tomorrow.** Charm is the time-driven drift of delta. Near expiry it dominates rehedging — and is the reason short-dated option books need intraday delta adjustments even on quiet days.

**Setup — Why Delta Drifts in Time**:

Delta isn't constant. It depends on $d_1$, which depends on time-to-expiry $T - t$. As $t$ advances toward $T$:

- **Deep ITM call**: $d_1 \to +\infty$, $\Delta = N(d_1) \to 1$.
- **Deep OTM call**: $d_1 \to -\infty$, $\Delta \to 0$.
- **ATM call**: $d_1$ depends on the drift correction; delta hovers near 0.5 but resolves to 0 or 1 at expiry depending on the final spot.

So the natural drift of delta is **toward its terminal value (0 or 1)**. Charm captures this drift per unit time.

**Formula**:

For a Black-Scholes call (no dividends), measuring time as $\tau = T - t$ remaining:

$$\mathrm{Charm}_{\text{call}} = -N'(d_1) \cdot \frac{2 r \tau - d_2 \sigma \sqrt{\tau}}{2 \tau \sigma \sqrt{\tau}}$$

Sign behavior (charm $= \partial\Delta/\partial t$ — calendar-time, with $\tau = T-t$ shrinking as $t$ grows):

- **ITM call** (large $S$, $d_2 \gt 0$): the bracket $2 r \tau - d_2 \sigma \sqrt{\tau}$ is typically **negative**, so charm $\gt 0$. Delta increases toward 1 as time passes — consistent with the call becoming "stock-like" near expiry.
- **OTM call** ($d_2 \lt 0$): the bracket is **positive** (both terms positive), so charm $\lt 0$. Delta decreases toward 0.
- **ATM-forward** ($d_2 = -\sigma\sqrt{\tau}/2 \lt 0$): bracket $\gt 0$, so charm $\lt 0$ — small but non-zero.

(Be careful with sign conventions: some sources define charm w.r.t. calendar time $t$, others w.r.t. time-to-expiry $\tau$. The two differ by a sign. The chapter uses calendar time throughout.)

**Where Charm Is Largest**:

Charm scales like:

$$\mathrm{Charm} \propto \frac{1}{(T - t)^{3/2}}$$

so it explodes as expiry approaches — even faster than gamma's $1 / \sqrt{T - t}$ scaling.

**Practical implication**: short-dated options (especially weekly options on Friday) have huge charm. Even a flat market produces enough delta drift in a single day to require multiple intraday rehedges.

**Concrete Example — Weekly Option on Friday**:

Slightly OTM weekly call: $S = 99$, $K = 100$, $\sigma = 30\\%$, $r = 5\\%$, time-to-expiry $= 1$ day at Friday open.

- $d_1 \approx -0.62$, $d_2 \approx -0.64$, $N'(d_1) \approx 0.329$.
- Starting delta $\Delta = N(d_1) \approx 0.27$.
- $\Gamma \approx 0.21$ per share — very large.
- Calendar-time charm computes to roughly $-0.11$ per day at this moneyness: delta drifts down by about 0.11 over the trading day, *even with no spot move*.

A market maker short 10{,}000 of these calls (single-option granularity, no contract multiplier) at starting delta $\approx 0.27$ is hedged by 2{,}700 long shares. With charm pulling delta from 0.27 toward 0 over the day, by Friday close the option-leg delta is $\approx 0.16$ even if spot stays at 99 — the hedger should now hold only 1{,}600 shares. That's 1{,}100 shares of unwanted long stock acquired *purely from charm*. Strikes closer to ATM make the charm much larger and can even flip its sign across $d_2 = 0$.

The fix: **rehedge multiple times during the day**, even if the stock doesn't move. Charm forces the position out of balance.

**Charm vs Theta — Different Things**:

Both are "time Greeks" but measure different effects:

- **Theta** $= \partial V / \partial t$ — change in *option value* per unit time. P&L impact directly.
- **Charm** $= \partial \Delta / \partial t$ — change in *delta* per unit time. Hedging impact, indirectly P&L through rehedging.

Theta is in your daily P&L; charm shows up as hedging cost or tracking error if not managed.

Both are linked through the BS PDE — differentiating the PDE w.r.t. $S$ produces a relation between $\partial \Delta / \partial t$, $\partial^2 V / \partial S^2$, and other terms.

**Hedging Charm**:

You can't "hedge" charm in the same way you hedge delta or gamma — charm is **deterministic** in the sense that it predictably moves your delta even with no random shocks. The play is to anticipate it:

1. **Increase rehedging frequency near expiry**. For weekly options on Friday, intraday rehedges become standard.
2. **Use calendar spreads**. A long far-dated option + short near-dated option has charms with opposite signs (the near-dated dominates), so the spread has reduced charm.
3. **Trade fewer short-dated options near expiry**. Pre-emptively roll positions away from short tenors to avoid the worst charm.
4. **Automated rebalancing**. Systematic algos can rebalance hourly or every spot-tick, removing the need for manual charm management.

**Charm in Vol Surface Modeling**:

Time evolution of delta is captured by **theta-charm-color** — a triplet:

- $\Theta$: time decay of value
- $\mathrm{Charm}$: time decay of delta
- $\mathrm{Color}$: time decay of gamma ($\partial \Gamma / \partial t$)

Together, they describe how the entire Greek surface drifts in time. Vol surface models like SABR or local-vol implicitly contain all three; getting them right is part of getting smile dynamics right.

**Why This Matters in Practice**:

- **Weekly options trading**: weekly expiries (introduced widely in 2010+) are charm-dominated near expiry. Market makers widen spreads on Friday afternoon to cover the rehedging cost.
- **0DTE (zero-day-to-expiry) options**: a relatively new product where charm is the dominant Greek. Books on 0DTE require continuous algorithmic rehedging.
- **End-of-day mark-to-market**: even without spot moves, charm-driven delta drift produces a small but real P&L wedge between the close-of-day Greeks and the next morning's.
- **Backtesting**: realistic hedging simulations must include charm-driven rehedging, otherwise short-dated option strategies look more profitable than they actually are.

**One-Line Memory Hook**:

> Charm $= \partial \Delta / \partial t$. Delta drifts toward 0 or 1 as time passes — predictably, even with no spot move.
>
> Charm $\propto 1 / (T - t)^{3/2}$ — explodes near expiry. Weekly Friday options require intraday rehedging just to stay delta-neutral.

**Board Sketch**:
```
Charm = ∂Δ/∂t = ∂²V/∂S∂t

BS call (no divs, τ = T-t):
Charm = -N'(d₁) × [2rτ - d₂·σ·√τ] / [2τ·σ·√τ]

Near expiry (τ → 0):
- ATM: |Charm| → ∞ (delta drifts toward 0 or 1)
- ITM: Delta → 1 (call becomes stock)
- OTM: Delta → 0 (call worthless)

Hedging frequency: Rehedge every Δt such that
|Charm × Δt| < acceptable delta error (e.g., 0.01)
```

**Difficulty**: Mid (time Greeks less asked but important, 40% of interviews)

**Follow-up questions**:
- **Q**: How do you hedge charm?
  **A**: You can't fully hedge time decay—it's deterministic. But you can **adjust delta more frequently** or use **calendar spreads** (long far-dated, short near-dated options have offsetting charm).
- **Q**: Charm vs theta—what's the difference?
  **A**: **Theta** = P&L from time decay (dollars per day). **Charm** = Delta change from time decay (delta per day). Related: $\Theta + \frac{1}{2}\sigma^2 S^2 \Gamma + rS\Delta = rV$, so charm appears when you differentiate delta w.r.t. time.
- **Q**: When is charm largest?
  **A**: **ATM options near expiration** ($T-t \lt 1$ week). Charm $\propto 1/(T-t)^{3/2}$ → explodes as $T-t \to 0$.
- **Q**: Production impact?
  **A**: For weekly options on Friday: charm requires **hourly delta adjustments** ATM. Market makers widen spreads to compensate for hedging costs.

**Deep dive**: [Ch 12, §12.6: Advanced Greeks & Cross-Sensitivities](ch12_option_greeks_hedging_strategies.md#section-12-6-advanced-greeks-cross-sensitivities)

**Related**: [Delta](#interview-greeks), [Gamma](#interview-greeks), [Theta](#interview-greeks-identity), [Pin risk](#interview-pin-risk)

---

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 35](ch35_interview_pricing_theory.md) | [Ch 33 Index](ch33_interview_index.md) | [Ch 37 →](ch37_interview_vol_surface_models.md)
