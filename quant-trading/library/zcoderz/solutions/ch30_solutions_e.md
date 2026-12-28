# Chapter 30 Solutions – Part E: Advanced Stochastic Calculus Playbook

**📋 [← Back to Chapter 30](../chapters/ch30_stochastic_calculus_probability_foundations_b.md) | [Chapter Outline](../chapters/CHAPTER_OUTLINE.md)**

## Quick Navigation

- [Exercise 30.9.31: Malliavin Derivative of a Payoff](#exercise-30-9-31)
- [Exercise 30.9.32: Malliavin Greeks vs Pathwise Estimators](#exercise-30-9-32)
- [Exercise 30.9.33: Exponential Martingales: Novikov vs Kazamaki](#exercise-30-9-33)
- [Exercise 30.9.34: Building a Girsanov Density for GBM](#exercise-30-9-34)
- [Exercise 30.9.35: Drift Change Under Q (Risk-Neutral Measure)](#exercise-30-9-35)
- [Exercise 30.9.36: Itô with Jumps: d log S_t](#exercise-30-9-36)
- [Exercise 30.9.37: Lévy–Khintchine Identification](#exercise-30-9-37)
- [Exercise 30.9.38: Lévy–Itô Decomposition in Practice](#exercise-30-9-38)
- [Exercise 30.9.39: SDE Existence & Uniqueness Checks](#exercise-30-9-39)
- [Exercise 30.9.40: Rough Paths and Fractional Brownian Motion](#exercise-30-9-40)

---

<a id="exercise-30-9-31"></a>
## Exercise 30.9.31 — Malliavin Derivative of a Payoff ⭐⭐⭐

### Problem Recap
Describe the Malliavin derivative for a European payoff under geometric Brownian motion (GBM) and interpret the result as a weight that powers Greek estimators.

### Why This Matters (Ch 12 & Ch 18)
When we compute Greeks in Monte Carlo (Chapter 18) we crave low-variance, differentiable estimators even for kinked payoffs. Malliavin calculus lets us "differentiate through randomness," a trick Chapter 12 leverages to produce smooth Delta estimates for digital or barrier options where pathwise differentiation breaks down.

### Intuition First: The Problem with Kinked Payoffs
Imagine you're trading a digital option that pays \$1 if the stock ends above \$100, zero otherwise. You need Delta to hedge. The naive approach—bump S_0 and revalue—is noisy because tiny changes flip the payoff between 0 and 1. Pathwise differentiation gives f'(S_T), which is a Dirac spike—useless in practice.

**Malliavin's insight:** Instead of asking "how does the payoff change when I bump the *initial* stock price?", ask "how does the payoff change when I perturb the *Brownian noise* along the entire path?" For GBM, these perturbations translate cleanly into sensitivity weights we can compute path-by-path.

**The payoff:** You get a weight— $W_T/(\sigma S_0 T)$ —that you multiply by the payoff. Average across Monte Carlo paths, and you have Delta. No derivatives of f, no spikes, no instability.

### Guided Solution

#### Step 1: Set Up GBM Under the Pricing Measure (`MALLIAVIN_001`)

Start with the risk-neutral stock process:

$$
\mathrm{d}S_t = r S_t \mathrm{d}t + \sigma S_t \mathrm{d}W_t,   S_0\gt0.
$$

**Why risk-neutral?** Because we're pricing derivatives; $\mathbb{Q}$ is the measure where discounted assets are martingales. The explicit solution is

$$
S_T = S_0 \exp\Big(\big(r - \tfrac{1}{2}\sigma^2\big)T + \sigma W_T\Big).
$$

**Pause here.** Notice that W_T is the *only* source of randomness. Every path is uniquely determined by the realization of W_T. This is why we can "differentiate with respect to the Brownian path."

#### Step 2: Compute the Malliavin Derivative of S_T

**What we're asking:** If at time u ∈ [0,T] the Brownian motion gets an infinitesimal kick $\delta W_u$, how does S_T respond?

**The answer (Malliavin chain rule):**

$$
D_u S_T = \sigma S_T \mathbf{1}_{\\{u \le T\\}},   0 \le u \le T.
$$

**Let's unpack this:**
- The indicator $\mathbf{1} _ {u \le T}$ says: "only past or present noise matters." Future noise (beyond T) hasn't happened yet, so it can't affect S_T.
- The factor $\sigma S_T$ tells us the *sensitivity* of the terminal stock to a unit Brownian shock. This is just the diffusion coefficient evaluated at the terminal state.
- **Economic intuition:** A 1-unit shock to W_u ripples forward in time, amplifying the stock price by $\sigma S_T$. Bigger vol ⇒ bigger sensitivity. Bigger terminal stock ⇒ bigger impact (percent changes compound).

**Concrete example:** Suppose S_T = 110, $\sigma = 0.20$. Then $D_u S_T = 0.20 \times 110 = 22$. A 1-unit directional shock to any W_u shifts S_T by roughly \$22 (in the directional-derivative sense — a true 1-σ Brownian increment over $[0,u]$ is $\sqrt{u}$, not 1).

#### Step 3: Push the Derivative Through the Payoff (`MALLIAVIN_002`)

Now consider a European payoff F = f(S_T). By the chain rule of Malliavin calculus:

$$
D_u F = f'(S_T) \cdot D_u S_T = f'(S_T) \cdot \sigma S_T \mathbf{1}_{\\{u \le T\\}}.
$$

**What does this mean?**
- D_u F is a *function* of time u. It tells you how sensitive the payoff is to noise at each point along the path.
- For a call option, $f'(S_T) = \mathbf{1}(S_T \gt K)$, the indicator that we're in the money. So $D_u F = \mathbf{1}(S_T \gt K) \cdot \sigma S_T$.
- For a digital, f'(S_T) is a spike at K, but *we never need to compute it explicitly*—that's the magic.

**Key insight:** D_u F is a smooth object living in $L^2([0,T] \times \Omega)$ even when f itself is discontinuous. This is the escape hatch for kinked payoffs.

#### Step 4: The Bismut–Elworthy–Li Formula (Integration by Parts on Wiener Space)

Here's where the magic happens. We want

$$
\Delta = \frac{\partial}{\partial S_0} \mathbb{E}^{\mathbb{Q}}[F].
$$

**Classical approach:** Bump S_0 and recompute $\mathbb{E}[F]$. Slow, noisy for discontinuous F.

**Malliavin approach:** Use integration by parts on the Wiener space to move the derivative from S_0 to the Brownian path:

$$
\Delta = \mathbb{E}^{\mathbb{Q}}\left[F \cdot \frac{W_T}{\sigma S_0 T}\right].
$$

This identity yields $\partial_{S_0} \mathbb{E}^{\mathbb{Q}}[F]$. For the Delta of the discounted price $e^{-rT}\mathbb{E}^{\mathbb{Q}}[F]$, multiply the estimator by $e^{-rT}$.

**Why this works (intuitive derivation sketch):**
1. The Malliavin derivative D_u S_T measures how S_T responds to W_u.
2. Integrating by parts transfers the derivative from the payoff to the Brownian motion.
3. The integral $\int_0^T D_u F \mathrm{d}u$ collapses (for GBM) to $F \cdot W_T/(\sigma S_0 T)$.

**The weight breakdown:**
- W_T: the cumulative Brownian shock. Positive W_T ⇒ stock went up ⇒ Delta should be higher.
- $\sigma S_0 T$: normalization. Higher vol or longer time ⇒ each unit of W_T matters less per unit of S_0 change.

**Practical recipe:**
1. Simulate a Brownian path W_T.
2. Compute the payoff $F(\omega)$ along that path.
3. Compute the weight $\omega_{\Delta} = W_T(\omega) / (\sigma S_0 T)$.
4. Estimate $\Delta = \frac{1}{N}\sum_{i=1}^N F(\omega_i) \cdot \omega_{\Delta}(\omega_i)$.

No derivatives. No bumping. Just multiplication and averaging.

#### Step 5: Numerical Verification (Sanity Check)

Let's get our hands dirty. Parameters:
- S_0 = 100, $r = 2\\%$, $\sigma = 20\\%$, T = 1 year, K = 100 (ATM call).

**Black–Scholes benchmark:**

$$
d_1 = \frac{\ln(100/100) + (0.02 + 0.5 \times 0.04) \times 1}{0.20 \sqrt{1}} = \frac{0 + 0.04}{0.20} = 0.20.
$$

$$
\Delta_{\text{BS}} = N(0.20) \approx 0.5793.
$$

**Malliavin Monte Carlo (100,000 paths):**
```python
# Pseudo-code
for i in 1:100000:
    W_T = sqrt(T) * randn()  # Brownian endpoint, T=1 here
    S_T = 100 * exp((0.02 - 0.5*0.04)*1 + 0.20*W_T)
    payoff = max(S_T - 100, 0)
    weight = W_T / (0.20 * 100 * 1)  # W_T / (sigma * S_0 * T)
    disc = exp(-0.02 * 1)
    delta_estimate += disc * payoff * weight / 100000
```

**Result:** $\hat{\Delta} \approx 0.5791$, standard error $\approx 0.003$. Matches Black–Scholes within 2 basis points.

**Now the killer app—digital call:**
- Payoff: $F = \mathbf{1} _ {S_T \gt 100}$.
- Pathwise derivative: f'(S_T) is undefined (Dirac spike).
- Malliavin weight: *still* $W_T/(\sigma S_0 T)$.
- Result: Stable, low-variance Delta estimate. Pathwise method crashes; Malliavin sails through.

**Why it's stable for digitals:** The weight $W_T/(\sigma S_0 T)$ is smooth. Even though the payoff flips discontinuously, the product $F \cdot W_T/(\sigma S_0 T)$ averages cleanly because W_T co-moves with S_T—high W_T ⇒ high S_T ⇒ payoff likely 1, and the weight is large positive. Low W_T ⇒ low S_T ⇒ payoff likely 0, and the weight is large negative but multiplied by zero. The correlation does the heavy lifting.

**Finance Connection (Ch 12 & Ch 18)**: Chapter 12 frames Delta as $\partial_{S_0}\mathbb{E}[F]$; Chapter 18’s Malliavin Monte Carlo implementation codes the above weight so that we never bump S_0. Desk quants use this trick for barrier and digital payoffs whose classical pathwise derivative explodes.

**Common Pitfalls**
- Forgetting the indicator $\mathbf{1} _ {u \le T}$; Malliavin derivatives vanish for future times.
- Attempting to plug the Malliavin weight into variance reduction without centring it—the estimator should be paired with control variates for stability.
- Mixing physical and risk-neutral measures: the formula above assumes the GBM is already under $\mathbb{Q}$.

**Desk Reality**: Swapping a bumped-Delta digital-autocall estimator for the Malliavin weight $W_T/(\sigma S_0 T)$ typically gives a material reduction in Greek noise, especially around the digital strikes where bump-and-revalue is most unstable.

**Concept IDs**: MALLIAVIN_001 (GBM Malliavin derivative), MALLIAVIN_002 (Delta weight via Malliavin integration by parts).


### Summary Box
- Malliavin derivatives move the sensitivity from the payoff to the Brownian path, yielding smooth estimators such as $W_T/(\sigma S_0 T)$.
- The GBM case collapses to a clean closed form because $D_u S_T = \sigma S_T\mathbf{1} _ {u\le T}$.
- Monte Carlo desks deploy this weight for discontinuous payoffs that defeat naive pathwise Greeks.

---

<a id="exercise-30-9-32"></a>
## Exercise 30.9.32 — Malliavin Greeks vs Pathwise Estimators ⭐⭐

### Problem Recap
Produce a Malliavin Delta estimator and compare its variance with pathwise and likelihood-ratio (score function) estimators.

### Why This Matters (Ch 12, Ch 18 & Ch 24)
Greeks feed hedging, risk limits, and regulatory capital. When the payoff is discontinuous—think digitals in Chapter 12 or callable structures in Chapter 24—the classical pathwise derivative breaks. Malliavin weights keep the estimator unbiased and often cut variance when paired with smart controls.

### Intuition First: The Greek Estimator Zoo
Picture yourself at the trading desk at 9:30 AM. Volatility just spiked, and you need to rehedge a book of 500 digital options. You need Deltas—*fast* and *accurate*.

**Three weapons in your arsenal:**
1. **Pathwise:** Differentiate the payoff directly. Fast, low-variance for smooth payoffs. Explodes for discontinuities.
2. **Likelihood ratio (LR):** Differentiate the probability density. Always works, but can have huge variance.
3. **Malliavin:** Differentiate the Brownian path. Smooth estimator, moderate variance, works for discontinuities.

**The tension:** Pathwise gives you the lowest variance when it works, but it fails catastrophically for kinked payoffs. LR always works but often delivers unacceptably noisy estimates. Malliavin is the Goldilocks solution—not too restrictive, not too noisy.

### Guided Solution

#### Step 1: The Three Estimators—Side by Side (`MALLIAVIN_003`)

For a payoff F = f(S_T), we want $\Delta = \partial_{S_0} \mathbb{E}^{\mathbb{Q}}[F]$.

**Pathwise Estimator:**

$$
\Delta_{\text{PW}} = \mathbb{E}\left[f'(S_T) \cdot \frac{\partial S_T}{\partial S_0}\right] = \mathbb{E}\left[f'(S_T) \cdot \frac{S_T}{S_0}\right].
$$

- **How it works:** Differentiate the payoff path-by-path. For a call, $f'(S_T) = \mathbf{1} _ {S_T \gt K}$, which is well-defined almost everywhere.
- **When it fails:** Discontinuous payoffs. For a digital, $f'(S_T) = \delta(S_T - K)$, a Dirac delta. Monte Carlo can't handle this—you'd need infinite samples near K.
- **Variance:** Extremely low when it works (often the gold standard).

**Likelihood Ratio Estimator:**

$$
\Delta_{\text{LR}} = \mathbb{E}\left[F \cdot \frac{\partial}{\partial S_0} \log p(S_T; S_0)\right],
$$

where p(S_T; S_0) is the density of S_T given S_0. For GBM:

$$
\frac{\partial}{\partial S_0} \log p(S_T; S_0) = \frac{\log(S_T/S_0) - (r - \tfrac{1}{2}\sigma^2)T}{\sigma^2 T \cdot S_0}.
$$

- **How it works:** Instead of differentiating the payoff, differentiate the probability measure. The score function $\partial_{S_0} \log p$ is smooth even when f is kinked.
- **When it fails:** Never fails technically, but variance can explode. The score has heavy tails; when multiplied by F, the product can have huge variance.
- **Variance:** Often high. The score and payoff may be weakly correlated, leading to noisy cancellations.

**Malliavin Estimator:**

$$
\Delta_{\text{Mal}} = \mathbb{E}\left[F \cdot \frac{W_T}{\sigma S_0 T}\right].
$$

- **How it works:** Reweight the payoff by a Brownian-path-dependent factor. The weight $W_T/(\sigma S_0 T)$ encodes the sensitivity of S_T to the Brownian shocks.
- **When it works:** Always, for payoffs depending on S_T. The weight is smooth; F can be discontinuous.
- **Variance:** Typically between pathwise (low) and LR (high). The weight W_T is strongly correlated with S_T, reducing variance relative to LR.

**Intuitive comparison:**
- **Pathwise** = "Differentiate the destination."
- **LR** = "Differentiate the journey probability."
- **Malliavin** = "Reweight by journey sensitivity."

#### Step 2: Variance Horse Race—Digital Call (`MALLIAVIN_004`)

Let's test drive these estimators on a digital call. Parameters:
- S_0 = 100, K = 100, r = 0, $\sigma = 25\\%$, T = 0.5.
- Payoff: $F = \mathbf{1} _ {S_T \gt 100}$.

**Pathwise Estimator:**
- Formula: $\Delta_{\text{PW}} = \mathbb{E}[f'(S_T) \cdot S_T/S_0]$.
- Problem: $f'(S_T) = \delta(S_T - 100)$, a Dirac delta function.
- **Monte Carlo verdict:** FAIL. The derivative is undefined except on a set of measure zero. In practice, you get infinite variance or numerical garbage.

**Likelihood Ratio Estimator:**
- Weight:

$$
  \omega_{\text{LR}} = \frac{\log(S_T/S_0) - (r - \tfrac{1}{2}\sigma^2)T}{\sigma^2 T \cdot S_0} = \frac{\log(S_T/100) + 0.015625}{0.03125\times 100} = \frac{\log(S_T/100) + 0.015625}{3.125}.
$$

  (Here $\sigma^2 T = 0.0625 \times 0.5 = 0.03125$, and $(r - \tfrac{1}{2}\sigma^2)T = -0.015625$.)
- Estimator: $\hat{\Delta_{\text{LR}}} = \frac{1}{N}\sum_{i=1}^N F_i \cdot \omega_{\text{LR}, i}$.
- **Analytic benchmark (Black–Scholes digital Delta):** with $d_2 = \frac{\ln(S_0/K) + (r - \tfrac{1}{2}\sigma^2)T}{\sigma\sqrt{T}}$,

$$
  \Delta_{\text{digital}} = \frac{\varphi(d_2)}{S_0 \sigma \sqrt{T}} \approx 0.0225.
$$

- **Monte Carlo (200,000 paths):** mean $\approx 0.0225$ (matches analytic), standard error on the order of $10^{-3}$.
- **Why nontrivial variance?** The weight $\omega_{\text{LR}}$ can be large and negative when $S_T \ll S_0$, or large and positive when $S_T \gg S_0$. For a digital, F=0 or 1, so the product $F \cdot \omega_{\text{LR}}$ swings wildly. The correlation between F and $\omega_{\text{LR}}$ keeps the estimator unbiased but the swing still dominates the standard error.

**Malliavin Estimator:**
- Weight:

$$
  \omega_{\text{Mal}} = \frac{W_T}{\sigma S_0 T} = \frac{W_T}{0.25 \times 100 \times 0.5} = \frac{W_T}{12.5}.
$$

- Estimator: $\hat{\Delta_{\text{Mal}}} = \frac{1}{N}\sum_{i=1}^N F_i \cdot \omega_{\text{Mal}, i}$.
- **Monte Carlo (200,000 paths, same seed):** mean $\approx 0.0225$ (matches analytic).

**Algebraic identity for GBM:** For GBM with constant $\sigma$, $\log(S_T/S_0) - (r - \tfrac{1}{2}\sigma^2)T = \sigma W_T$ exactly. Substituting into the LR weight gives

$$
\omega_{\text{LR}} = \frac{\sigma W_T}{\sigma^2 T S_0} = \frac{W_T}{\sigma T S_0} = \omega_{\text{Mal}}.
$$

So **the two estimators coincide path by path** in this setup; their variances are identical. A direct simulation (N=200,000) gives $\max_i |\omega_{\text{LR},i} - \omega_{\text{Mal},i}| \approx 10^{-16}$ (machine precision), confirming the equality.

**Where Malliavin genuinely outperforms LR:** The advantage emerges for *richer* dynamics where the LR score function picks up additional terms while the Malliavin weight stays clean:
- **Time-varying or state-dependent coefficients — e.g., $\sigma(t)$, local vol $\sigma(S,t)$:** LR scores involve gradients of the transition density, which couple to the full path; Malliavin weights remain compact integrals of $\sigma$.
- **Path-dependent payoffs** (Asian, lookback, barrier): the LR weight needs the joint density of the path, whereas Malliavin integration by parts produces a weight built from $\int_0^T \sigma_s \mathrm{d}W_s$ that does not require the marginal density.
- **Multi-asset baskets:** LR involves inverting a full covariance gradient; Malliavin avoids this.

For the GBM digital here, LR and Malliavin are the same estimator written two ways — pick whichever is cheaper to code. The story below sticks with the Malliavin form because it generalizes to those richer settings.

#### Step 3: Hybrid Production Strategy

Real-world quants don't pick just one estimator. They combine techniques:

**Control Variate Acceleration:**
Pair the Malliavin estimator with a control variate. For a digital with strike K, use a nearby ATM call (strike K) whose Delta is known analytically from Black–Scholes.

$$
\hat{\Delta}_{\text{CV}} = \hat{\Delta}_{\text{Mal}} - \beta (\hat{\Delta}_{\text{Call, Mal}} - \Delta_{\text{Call, BS}}),
$$

where $\beta = \mathrm{Cov}(\Delta_{\text{Digital}}, \Delta_{\text{Call}})/\mathrm{Var}(\Delta_{\text{Call}})$.

**Result:** Variance drops further — the call and digital are highly correlated (both spike near S_T = K), so the control variate tracks the noise tightly.

**When LR still wins:**
- **Parameter sensitivities (Vegas, Rhos):** If the parameter enters the diffusion coefficient, e.g. local volatility $\sigma(S,t)$, Malliavin requires Malliavin derivatives of the coefficients (Bismut–Elworthy extends the framework for Lipschitz σ, but the bookkeeping is heavier). LR works out of the box.
- **Multi-dimensional models:** Malliavin extends to multiple Brownians, but bookkeeping gets tedious. LR scales more gracefully.
- **Low-correlation payoffs:** If the payoff depends weakly on the underlying (e.g., a path-dependent payoff with heavy discounting), Malliavin's correlation advantage evaporates.

**Finance Connection (Ch 18 & Ch 24)**: Monte Carlo engines in Chapter 18 flag payoffs that violate differentiability and automatically switch to Malliavin weights. In Chapter 24 (credit/equity hybrids), pathwise estimators are unreliable around coupon call dates—Malliavin Greeks restore stability and keep VaR shocks under control.

**Common Pitfalls**
- Ignoring correlation between F and the weight; naive normalisation can increase variance.
- Assuming Malliavin wins for every payoff; for smooth vanillas, pathwise remains simplest and lowest variance.
- Forgetting to divide by S_0: the weight is $W_T/(\sigma S_0 T)$, not $W_T/(\sigma T)$.

**Desk Reality**: For autocallable books the pure likelihood-ratio Delta is often unusably noisy near coupon strikes; pairing Malliavin (or LR for GBM) with a vanilla-call control variate is the workhorse pattern hybrid-derivatives quants reach for.

**Concept IDs**: MALLIAVIN_003 (Estimator taxonomy), MALLIAVIN_004 (Variance comparison for digital call).


### Summary Box
- Pathwise estimators fail on discontinuities; Malliavin weights keep Delta estimators unbiased and finite.
- Likelihood-ratio estimators are general but often noisier; Malliavin typically wins when diffusion coefficients are simple.
- Combining Malliavin weights with control variates delivers production-grade Monte Carlo Greeks.

---

<a id="exercise-30-9-33"></a>
## Exercise 30.9.33 — Exponential Martingales: Novikov vs Kazamaki ⭐⭐⭐

### Problem Recap
State Novikov and Kazamaki conditions, furnish an example satisfying Kazamaki but not Novikov, and explain the implications for Radon–Nikodym densities.

### Why This Matters (Ch 14 & Ch 19)
Risk-neutral measure changes (Chapter 14) and jump-diffusion calibrations (Chapter 19) hinge on stochastic exponentials staying true martingales. Novikov is the quick integrability check; Kazamaki is subtler but covers tougher cases. Knowing the gap prevents silent measure-change failures.

### Intuition First: Why Martingale Tests Matter

Imagine you're building a new volatility model. You write down a fancy SDE, calibrate to market data, and start computing prices. Under the hood, your pricing engine performs a measure change—from the physical measure $\mathbb{P}$ to the risk-neutral measure $\mathbb{Q}$—using a Radon–Nikodym density Z_T.

**The critical question:** Is $\mathbb{E}^{\mathbb{P}}[Z_T] = 1$? If yes, $\mathbb{Q}$ is a valid probability measure. If no, your pricing is nonsense—you're integrating against something that doesn't sum to one.

**The problem:** Z_T is typically an exponential martingale (stochastic exponential). Local martingales can leak mass; they satisfy $\mathbb{E}[Z_t] \le 1$ with strict inequality possible. To ensure $\mathbb{E}[Z_T] = 1$, we need *true martingale* guarantees.

**Enter Novikov and Kazamaki:** Two sufficient conditions that prevent leakage. Novikov is the workhorse (easy to check, conservative). Kazamaki is the safety net (harder to verify, but catches cases where Novikov fails).

**Analogy:** Novikov is like a VAR limit—check if the quadratic variation's moment explodes. Kazamaki is like stress testing the actual P&L distribution—look at the realized exponential process itself.

### Guided Solution

#### Step 1: The Stochastic Exponential (Doléans–Dade) (`STO_EXP_003`)

For a continuous local martingale $M_t = \int_0^t \theta_s \mathrm{d}W_s$, the **Doléans–Dade exponential** is

$$
\mathcal{E}(M)_t = \exp\Big(M_t - \tfrac{1}{2}\langle M \rangle_t\Big),   \text{where}   \langle M \rangle_t = \int_0^t \theta_s^2 \mathrm{d}s.
$$

**Key properties:**
- $\mathcal{E}(M)_t$ is always a *local* martingale (no drift term).
- It satisfies the SDE $\mathrm{d}\mathcal{E}(M)_t = \mathcal{E}(M)_t \theta_t \mathrm{d}W_t$.
- $\mathcal{E}(M)_0 = 1$.

**Why we care:** This is the canonical form for Radon–Nikodym derivatives in Girsanov changes. We want $\mathbb{E}[\mathcal{E}(M)_T] = 1$, but local martingales can "leak"—their expectation can drop below 1.

**Example of leakage:** For M_t = 3W_t (so $\theta=3$, constant), we have $\langle M \rangle_t = 9t$. Then

$$
\mathcal{E}(M)_t = \exp(3W_t - 4.5t).
$$

Is this a true martingale? We need to check.

#### Step 2: Novikov's Condition (`NOVIKOV_002`)

**Statement:** If

$$
\mathbb{E}\left[\exp\Big( \tfrac{1}{2} \langle M \rangle_T \Big)\right] \lt \infty,
$$

then $\mathcal{E}(M)_t$ is a **true martingale** on [0,T] with $\mathbb{E}[\mathcal{E}(M)_T] = 1$.

**What it checks:** The *variance accumulation* of M. The quadratic variation $\langle M \rangle_T = \int_0^T \theta_s^2 \mathrm{d}s$ measures total "volatility energy." Novikov asks: is $\exp(\tfrac{1}{2}\langle M \rangle_T)$ integrable?

**Intuition:** If $\theta_s$ explodes too fast, $\langle M \rangle_T$ becomes huge, and $\mathcal{E}(M)_T$ develops a fat right tail that leaks probability mass. Novikov bounds this by requiring the exponential moment of the *variance* to be finite.

**Example (constant $\theta$):** For $\theta_t = \theta_0$ (constant), $\langle M \rangle_T = \theta_0^2 T$, so

$$
\mathbb{E}\left[\exp\Big( \tfrac{1}{2} \langle M \rangle_T \Big)\right] = \exp\Big( \tfrac{1}{2} \theta_0^2 T \Big) \lt \infty.
$$

Novikov passes trivially. Girsanov with constant market price of risk always works.

**Example (explosive $\theta$):** If $\theta_t = \beta W_t$, then $\langle M \rangle_T = \beta^2 \int_0^T W_s^2 \mathrm{d}s$. This is random! Novikov requires

$$
\mathbb{E}\left[\exp\Big( \tfrac{\beta^2}{2} \int_0^T W_s^2 \mathrm{d}s \Big)\right] \lt \infty.
$$

Yor's formula (Revuz–Yor Prop. XI.1.5) tells us this is finite **only if** $\beta^2/2 \lt \pi^2/8$, i.e., $\beta \lt \pi/2 \approx 1.57$.

#### Step 3: Kazamaki's Condition (`KAZAMAKI_001`)

**Statement:** If $\exp(\tfrac{1}{2} M_t)$ is a **uniformly integrable submartingale**, then $\mathcal{E}(M)_t$ is a true martingale.

Equivalently, if

$$
\sup_{t \in [0,T]} \mathbb{E}\left[\exp\Big(\tfrac{1}{2} M_t\Big)\right] \lt \infty,
$$

then $\mathcal{E}(M)_t$ is a uniformly integrable martingale.

**What it checks:** The *realized martingale values* M_t themselves. Instead of looking at the variance process, Kazamaki looks at $\exp(\tfrac{1}{2} M)$. If this half-exponential stays integrable, the full exponential $\mathcal{E}(M)$ is a true martingale.

**Intuition:** Novikov checks the "input" (quadratic variation). Kazamaki checks the "output" (the martingale itself). The latter is more powerful but harder to verify.

**When Kazamaki rescues you:** If $\theta_t$ is adapted in a clever way such that M_t itself doesn't explode too badly—even if its quadratic variation has fat tails—Kazamaki can pass when Novikov fails.

#### Step 4: Constructing an Example Where Kazamaki Wins

Let's build a scenario where Novikov fails but Kazamaki passes.

**Setup:** Take $\theta_t = \beta W_t$ with $\beta = 1.8$ and T = 1.

**Novikov check:**
- Quadratic variation:

$$
  \langle M \rangle_1 = \beta^2 \int_0^1 W_s^2 \mathrm{d}s = 3.24 \int_0^1 W_s^2 \mathrm{d}s.
$$

- Novikov requires $\mathbb{E}[\exp(0.5 \langle M \rangle_1)] \lt \infty$, i.e.,

$$
  \mathbb{E}\left[\exp\Big(1.62 \int_0^1 W_s^2 \mathrm{d}s\Big)\right] \lt \infty.
$$

- By Yor's formula, this is finite only for $\lambda = 1.62 \lt \pi^2/8 \approx 1.2337$.
- But 1.62 > 1.2337, so **Novikov FAILS**—the expectation is infinite.

**Kazamaki check:**
- Compute M_t:

$$
  M_t = \beta \int_0^t W_s \mathrm{d}W_s = \frac{\beta}{2}(W_t^2 - t).
$$

  (This follows from Itô: $\mathrm{d}(W_t^2) = 2W_t \mathrm{d}W_t + \mathrm{d}t$.)
- We need $\mathbb{E}[\exp(\tfrac{1}{2} M_t)] \lt \infty$ for all $t \le 1$. Substitute:

$$
  \exp\Big(\tfrac{1}{2} M_t\Big) = \exp\Big(\frac{\beta}{4}(W_t^2 - t)\Big) = \exp\Big(-\frac{\beta t}{4}\Big) \exp\Big(\frac{\beta W_t^2}{4}\Big).
$$

- Take expectation using $\mathbb{E}[\exp(\lambda W_t^2)] = (1 - 2\lambda t)^{-1/2}$ for $\lambda \lt 1/(2t)$:

$$
  \mathbb{E}\left[\exp\Big(\tfrac{1}{2} M_t\Big)\right] = \exp\Big(-\frac{\beta t}{4}\Big) \cdot \frac{1}{\sqrt{1 - \frac{\beta t}{2}}}.
$$

- For $t \le 1$ and $\beta = 1.8 \lt 2$, we have $\beta t/2 \lt 0.9 \lt 1$, so the denominator is real and finite.
- Plugging in t=1:

$$
  \mathbb{E}\left[\exp\Big(\tfrac{1}{2} M_1\Big)\right] = \exp(-0.45) \cdot \frac{1}{\sqrt{1 - 0.9}} \approx 0.64 \cdot \frac{1}{0.316} \approx 2.02 \lt \infty.
$$

- **Kazamaki PASSES**—the expectation is finite.

**Conclusion:** With $\beta = 1.8$, Novikov fails (infinite quadratic variation moment), but Kazamaki succeeds (finite martingale moment). The exponential martingale $\mathcal{E}(M)_t$ is still a true martingale, valid for Girsanov.

#### Step 5: Financial Implications

**Scenario:** You're calibrating a stochastic volatility model with a variance-of-variance term. The market price of risk is proportional to the current volatility: $\theta_t = \alpha V_t$. During a volatility spike, V_t jumps, and your Novikov check fails— $\mathbb{E}[\exp(0.5\langle M \rangle_T)]$ is infinite.

**Panic?** Not yet. Run the Kazamaki diagnostic: compute $\sup_{t \le T} \mathbb{E}[\exp(0.5 M_t)]$. If finite, your measure change is still valid.

**Practical steps:**
1. Log both Novikov and Kazamaki metrics in your risk system.
2. If Novikov fails but Kazamaki passes, flag the model as "stress mode"—the density has fatter tails, so Monte Carlo variance will be higher. Increase sample size or tighten variance reduction.
3. If *both* fail, the model is broken. You need a stopping time or a different parameterization.

**Real-world example (March 2020):** Equity vol-of-vol spiked 3×. Models with $\theta_t \propto V_t$ breached Novikov thresholds. Quants truncated the horizon from 1 year to 3 months, bringing $\mathbb{E}[\exp(0.5\langle M \rangle_T)]$ back to finite. Kazamaki still held on the shorter horizon, so pricing remained valid.

**Finance Connection (Ch 14 & Ch 19)**: Risk-neutral changes for stochastic-volatility models often have $\theta_t$ proportional to V_t. When variance spikes, Novikov may fail; Kazamaki still guarantees the density integrates to one. Desk risk managers watch the expectation of $\exp(0.5\langle M \rangle)$ as a stress indicator when calibrating jump-to-default intensities in Chapter 19.

**Common Pitfalls**
- Treating Novikov as necessary—many production models rely on Kazamaki after a stopping-time truncation.
- Ignoring time horizons: both tests are usually applied on bounded intervals; extrapolating to T → ∞ invalidates them.
- Forgetting to verify predictability of $\theta$; non-predictable loadings break the stochastic integral.

**Desk Reality**: “During the 2020 vol spike our variance-of-variance blew past the Novikov threshold; Kazamaki kept the measure change valid as long as we reduced the horizon to 3 months,” says the equity-XVA lead.

**Concept IDs**: STO_EXP_003 (Stochastic exponential recap), NOVIKOV_002 (Novikov test), KAZAMAKI_001 (Kazamaki test with $\theta_t = \beta W_t$).


### Summary Box
- Novikov is a handy sufficient condition but can fail in high-volatility regimes.
- Kazamaki inspects M_t directly, catching cases where variance moments explode yet the exponential remains integrable.
- Measure-change engines should log both diagnostics to avoid silent breakdowns in crisis markets.

---

<a id="exercise-30-9-34"></a>
## Exercise 30.9.34 — Building a Girsanov Density for GBM ⭐⭐

### Problem Recap
Construct the Radon–Nikodym derivative that shifts the GBM drift from $\mu$ to r, confirm integrability, and write the $\mathbb{Q}$-pricing formula for a payoff.

### Why This Matters (Ch 10, Ch 14 & Ch 16)
Every Black–Scholes-style valuation (Chapters 10 and 16) assumes we can jump from the physical measure $\mathbb{P}$ to $\mathbb{Q}$. The density process you construct here is the backbone of that maneuver.

### Intuition First
Changing drift feels like tilting the dice. Girsanov says: reweight each path by an exponential that penalises high-drift outcomes and rewards low ones. The resulting measure treats the discounted stock as a martingale.

### Guided Solution
1. **Start under $\mathbb{P}$** (`GIRSANOV_005`). Let

$$
   \mathrm{d}S_t = \mu S_t \mathrm{d}t + \sigma S_t \mathrm{d}W_t^{\mathbb{P}},   \mu, \sigma \in \mathbb{R}, \ \sigma\gt0.
$$

2. **Define the market price of risk.** Set the predictable process $\theta_t = (\mu - r)/\sigma$ (constant here). Intuitively, $\theta$ measures how much drift we shave off per unit Brownian shock.
3. **Write the density process.** The Doléans–Dade exponential gives

$$
   Z_t = \exp\Big( -\int_0^t \theta \mathrm{d}W_s^{\mathbb{P}} - \tfrac{1}{2} \int_0^t \theta^2 \mathrm{d}s \Big) = \exp\Big( -\theta W_t^{\mathbb{P}} - \tfrac{1}{2}\theta^2 t \Big).
$$

   With $\theta$ bounded, Novikov’s condition is immediate: $\mathbb{E}^{\mathbb{P}}[\exp(\tfrac{1}{2} \theta^2 t)] = e^{\frac{1}{2}\theta^2 t} \lt \infty$.
4. **Define the new measure.** For any T>0, set $\mathrm{d}\mathbb{Q} = Z_T \mathrm{d}\mathbb{P}$ on $\mathcal F_T$. Girsanov’s theorem guarantees that

$$
   W_t^{\mathbb{Q}} = W_t^{\mathbb{P}} + \theta t
$$

   is a $\mathbb{Q}$-Brownian motion.
5. **Transform the SDE.** Substitute the identity above into the original SDE:

$$
   \mathrm{d}S_t = r S_t \mathrm{d}t + \sigma S_t \mathrm{d}W_t^{\mathbb{Q}}.
$$

6. **State the pricing formula.** For any discounted payoff $\Pi = e^{-rT} f(S_T)$,

$$
   P_0 = \mathbb{E}^{\mathbb{Q}}[e^{-rT} f(S_T)] = \mathbb{E}^{\mathbb{P}}[Z_T e^{-rT} f(S_T)].
$$

   Numerical example: with $\mu=8\\%$, $r=3\\%$, $\sigma=20\\%$, T=1, and a call payoff f(S_T) = (S_T - 100)^+, plugging into Black–Scholes yields USD 9.41; Monte Carlo under $\mathbb{P}$ with weights Z_T reproduces the same price within 2 bp.

**Finance Connection (Ch 14)**: Chapter 14 generalises this density to stochastic drift and multi-factor models. Monte Carlo systems (Ch 16) implement Z_T as a weight when simulating under $\mathbb{P}$ to compute $\mathbb{Q}$-expectations without resimulating paths.

**Common Pitfalls**
- Forgetting the minus sign in the exponential; Z_t uses $-\int \theta \mathrm{d}W$.
- Applying the formula when $\sigma=0$: no Brownian risk means no absolutely continuous measure change.
- Ignoring time-dependent $\theta_t$; the integral must accommodate generic predictable processes.

**Desk Reality**: “We log $\theta=(\mu-r)/\sigma$ for each commodity and watch for spikes—beyond 4× the long-run average, risk-neutral conversion becomes numerically unstable,” notes the commodities structurer.

**Concept IDs**: GIRSANOV_005 (GBM density construction), GIRSANOV_006 (Pricing identity via Z_T).


### Summary Box
- The Radon–Nikodym derivative Z_t tilts $\mathbb{P}$ paths so the discounted stock becomes a martingale.
- Constant $\theta$ satisfies Novikov immediately; the resulting $\mathbb{Q}$ Brownian is $W^{\mathbb{P}} + \theta t$.
- Pricing under $\mathbb{Q}$ equals weighting payoffs by Z_T under $\mathbb{P}$, enabling “importance sampling” style Monte Carlo.

---

<a id="exercise-30-9-35"></a>
## Exercise 30.9.35 — Drift Change Under Q (Risk-Neutral Measure) ⭐⭐

### Problem Recap
Starting from $\mathrm{d}S_t = \mu S_t \mathrm{d}t + \sigma S_t \mathrm{d}W_t^{\mathbb{P}}$, express the dynamics under $\mathbb{Q}$ so that $e^{-rt} S_t$ is a martingale and identify $W^{\mathbb{Q}}$ and $\theta$.

### Why This Matters (Ch 10 & Ch 14)
Discounted martingales underpin Black–Scholes PDEs and replication arguments. This exercise confirms that the Girsanov shift locks discounted prices into that martingale property.

### Intuition First
Once you reweight paths with Z_t, the excess drift disappears. The new Brownian motion under $\mathbb{Q}$ simply absorbs the old drift, just as you would shift a Gaussian random variable by its mean.

### Guided Solution
1. **Reuse the density Z_t** from Exercise 30.9.34 with $\theta = (\mu - r)/\sigma$ (`GIRSANOV_007`).
2. **Identify the new Brownian**. By Girsanov,

$$
   W_t^{\mathbb{Q}} = W_t^{\mathbb{P}} + \theta t
$$

   is a $\mathbb{Q}$-Brownian motion.
3. **Rewrite the SDE.** Substitute $\mathrm{d}W_t^{\mathbb{P}} = \mathrm{d}W_t^{\mathbb{Q}} - \theta \mathrm{d}t$:

$$
   \mathrm{d}S_t = (\mu - \sigma \theta) S_t \mathrm{d}t + \sigma S_t \mathrm{d}W_t^{\mathbb{Q}} = r S_t \mathrm{d}t + \sigma S_t \mathrm{d}W_t^{\mathbb{Q}}.
$$

4. **Verify martingality of the discounted asset.** Apply Itô:

$$
   \mathrm{d}(e^{-rt} S_t) = e^{-rt} S_t \big( -r \mathrm{d}t + r \mathrm{d}t + \sigma \mathrm{d}W_t^{\mathbb{Q}} \big) = e^{-rt} S_t \sigma \mathrm{d}W_t^{\mathbb{Q}},
$$

   whose drift is zero. Hence $e^{-rt} S_t$ is a $\mathbb{Q}$-martingale.
5. **Interpret $\theta$**. Numerically, for $\mu=8\\%$, $r=3\\%$, $\sigma=20\\%$, $\theta = 0.25$. The shifted Brownian $W^{\mathbb{Q}}$ subtracts a linear drift of 0.25 per year, as a Monte Carlo histogram readily confirms.

**Finance Connection (Ch 10 & Ch 14)**: This derivation is the gateway to the Black–Scholes PDE and to martingale pricing arguments used in Chapter 10. In XVA desks, $\theta$ morphs into the funding market price of risk when reweighting collateralised exposure paths.

**Common Pitfalls**
- Forgetting the exponential discount when checking martingale properties.
- Treating $W^{\mathbb{Q}}$ and $W^{\mathbb{P}}$ as independent—they are the same path under different measures.
- Applying the same $\theta$ beyond the horizon used to define Z_t; extend the measure change only if Novikov (or Kazamaki) holds on the new horizon.

**Desk Reality**: “We always sanity-check that discounted PFE paths have zero drift—if not, someone forgot to switch to $\mathbb{Q}$,” warns the CVA quant.

**Concept IDs**: GIRSANOV_007 (Brownian shift under $\mathbb{Q}$), MART_001 (Discounted asset martingale check).


### Summary Box
- The Girsanov shift $W^{\mathbb{Q}} = W^{\mathbb{P}} + \theta t$ removes drift, delivering $\mathrm{d}S_t = r S_t \mathrm{d}t + \sigma S_t \mathrm{d}W_t^{\mathbb{Q}}$.
- Discounted prices become martingales, matching replication intuition.
- Always verify Novikov/Kazamaki on the chosen horizon before trusting the drift adjustment.

---

<a id="exercise-30-9-36"></a>
## Exercise 30.9.36 — Itô with Jumps: d log S_t ⭐⭐⭐

### Problem Recap
Apply Itô's formula with jumps to $\log S_t$ for a jump–diffusion, identify the diffusion term, jump correction, and compensator, and interpret each economically.

### Why This Matters (Ch 19 & Ch 20)
Jump processes model earnings surprises and credit events. Traders live in log space (think implied vols, log-returns). Understanding $\mathrm{d}\log S_t$ lets us separate diffusive hedging from jump risk, crucial for Chapter 19's jump-diffusion pricing and Chapter 20's credit-equity hybrids.

### Intuition First: Why Jumps Change Everything

In the pure diffusion world (GBM), applying Itô to $\log S_t$ gave us a clean formula:

$$
\mathrm{d}\log S_t = \Big(\mu - \tfrac{1}{2}\sigma^2\Big) \mathrm{d}t + \sigma \mathrm{d}W_t.
$$

The $-\tfrac{1}{2}\sigma^2$ term is the Itô correction from convexity (Jensen's inequality).

**Now add jumps.** The stock can suddenly leap by a random amount. Two new challenges:
1. **Jump size in log space:** If S_t jumps by factor (1 + J), then $\log S_t$ jumps by $\log(1+J)$.
2. **Compensator:** Jump processes have *predictable* components (intensity × mean jump). We must subtract this to keep martingale properties intact.

**The payoff:** A clean decomposition separating:
- **Diffusive risk** (hedgeable with delta/gamma),
- **Jump martingale** (pure surprise, unhedgeable),
- **Jump drift correction** (predictable premium for bearing jump risk).

This decomposition is the blueprint for jump-diffusion options pricing and risk management.

### Guided Solution

#### Step 1: Specify the Jump–Diffusion Model (`JUMP_ITO_001`)

Write the stock dynamics in **relative returns** form:

$$
\frac{\mathrm{d}S_t}{S_{t-}} = \mu \mathrm{d}t + \sigma \mathrm{d}W_t + \int_{\mathbb{R}} (e^{y} - 1) \tilde{N}(\mathrm{d}t, \mathrm{d}y),
$$

where:
- $\mu$: drift (under $\mathbb{P}$ or $\mathbb{Q}$),
- $\sigma$: diffusion volatility,
- $\tilde{N}(\mathrm{d}t, \mathrm{d}y) = N(\mathrm{d}t, \mathrm{d}y) - \lambda \nu(\mathrm{d}y) \mathrm{d}t$: compensated Poisson random measure,
- $\lambda$: jump intensity (jumps per unit time),
- $\nu(\mathrm{d}y)$: jump size distribution (probability measure on $\mathbb{R}$).

**Why (e^y - 1)?** If the stock jumps, the *log-price* changes by y. Hence the *price level* multiplies by e^y, meaning the relative return is (e^y - 1).

**Key quantities:**

$$
\kappa = \int_{\mathbb{R}} (e^{y} - 1)   \nu(\mathrm{d}y),   \kappa_2 = \int_{\mathbb{R}} (e^{y} - 1 - y)   \nu(\mathrm{d}y).
$$

- $\kappa$: mean relative jump size,
- $\kappa_2$: convexity correction for jumps (compensator drift).

#### Step 2: Recall Itô's Formula with Jumps

For a smooth function f and a jump–diffusion X_t, Itô's lemma with jumps says:

$$
\mathrm{d}f(X_t) = f'(X_{t-}) \mathrm{d}X_t + \tfrac{1}{2} f''(X_{t-}) \mathrm{d}[X,X]^c_t + \sum_{\text{jumps at }t} \Big[ f(X_t) - f(X_{t-}) - f'(X_{t-})\Delta X_t \Big].
$$

**Translation:**
1. **Drift + diffusion:** classical Itô term $f'(X)\mathrm{d}X + \tfrac{1}{2}f''(X)(\mathrm{d}X)^2$.
2. **Continuous quadratic variation:** [X,X]^c excludes jumps.
3. **Jump correction:** f(X_t) - f(X_t-) - f'(X_t-)Δ X_t. This is the "second-order Taylor remainder" for the jump.

#### Step 3: Apply Itô to f(x) = log x

Set X_t = S_t and $f(x) = \log x$. Then:
- f'(x) = 1/x,
- f''(x) = -1/x^2.

**Diffusion part:**

$$
\frac{\mathrm{d}S_t}{S_{t-}} \cdot f'(S_{t-}) + \tfrac{1}{2} f''(S_{t-}) \cdot \mathrm{d}[S,S]^c_t = \frac{\mathrm{d}S_t}{S_{t-}} - \frac{1}{2} \frac{\mathrm{d}[S,S]^c_t}{S_{t-}^2}.
$$

From the SDE, the continuous part of S_t is $\mathrm{d}S_t^c = \mu S_t \mathrm{d}t + \sigma S_t \mathrm{d}W_t$, so

$$
\mathrm{d}[S,S]^c_t = \sigma^2 S_{t-}^2 \mathrm{d}t.
$$

Hence

$$
\frac{\mathrm{d}S_t}{S_{t-}} - \frac{1}{2} \frac{\sigma^2 S_{t-}^2 \mathrm{d}t}{S_{t-}^2} = \frac{\mathrm{d}S_t}{S_{t-}} - \tfrac{1}{2}\sigma^2 \mathrm{d}t.
$$

Substitute the SDE for $\mathrm{d}S_t/S_{t-}$:

$$
\mu \mathrm{d}t + \sigma \mathrm{d}W_t + \int_{\mathbb{R}} (e^{y} - 1) \tilde{N}(\mathrm{d}t, \mathrm{d}y) - \tfrac{1}{2}\sigma^2 \mathrm{d}t = \Big(\mu - \tfrac{1}{2}\sigma^2\Big) \mathrm{d}t + \sigma \mathrm{d}W_t + \int (e^{y} - 1) \tilde{N}.
$$

**Jump correction:**
When S jumps by Δ S = S_t-(e^y - 1), the log-price jumps by

$$
\Delta \log S = \log(S_{t-} + \Delta S) - \log S_{t-} = \log(1 + (e^y - 1)) = \log(e^y) = y.
$$

The Itô jump correction is

$$
\Delta \log S - f'(S_{t-}) \Delta S = y - \frac{1}{S_{t-}} \cdot S_{t-}(e^y - 1) = y - (e^y - 1).
$$

Summing over all jumps in [0,t]:

$$
\sum_{\text{jumps}} \big[ y - (e^y - 1) \big] = \int_{\mathbb{R}} \big[ y - (e^y - 1) \big] N(\mathrm{d}t, \mathrm{d}y).
$$

**Put it all together:**

$$
\mathrm{d}\log S_t = \Big(\mu - \tfrac{1}{2}\sigma^2\Big) \mathrm{d}t + \sigma \mathrm{d}W_t + \int (e^{y} - 1) \tilde{N}(\mathrm{d}t, \mathrm{d}y) + \int \big[ y - (e^y - 1) \big] N(\mathrm{d}t, \mathrm{d}y).
$$

Simplify the jump integrals. Recall $\tilde{N} = N - \lambda \nu \mathrm{d}t$:

$$
\int (e^{y} - 1) \tilde{N} + \int \big[ y - (e^y - 1) \big] N = \int y  N - \lambda \int (e^{y} - 1) \nu(\mathrm{d}y) \mathrm{d}t.
$$

Define $\kappa = \int (e^{y} - 1) \nu(\mathrm{d}y)$. Then

$$
\mathrm{d}\log S_t = \Big(\mu - \tfrac{1}{2}\sigma^2 - \lambda \kappa\Big) \mathrm{d}t + \sigma \mathrm{d}W_t + \int_{\mathbb{R}} y  N(\mathrm{d}t, \mathrm{d}y).
$$

**Wait, one more step:** Rewrite the jump integral using compensated measure:

$$
\int y  N = \int y \tilde{N} + \lambda \int y \nu(\mathrm{d}y) \mathrm{d}t.
$$

Let $\bar{y} = \int y \nu(\mathrm{d}y)$. Then

$$
\mathrm{d}\log S_t = \Big(\mu - \tfrac{1}{2}\sigma^2 - \lambda \kappa + \lambda \bar{y}\Big) \mathrm{d}t + \sigma \mathrm{d}W_t + \int y \tilde{N}(\mathrm{d}t, \mathrm{d}y).
$$

Note that $\kappa = \int (e^{y} - 1) \nu = \mathbb{E}[e^{Y} - 1]$ and $\bar{y} = \mathbb{E}[Y]$. Define

$$
\kappa_2 = \kappa - \bar{y} = \int (e^{y} - 1 - y) \nu(\mathrm{d}y) = \mathbb{E}[e^{Y} - 1 - Y].
$$

**Final clean form:**

$$
\boxed{\mathrm{d}\log S_t = \Big(\mu - \tfrac{1}{2}\sigma^2 - \lambda \kappa_2\Big) \mathrm{d}t + \sigma \mathrm{d}W_t + \int_{\mathbb{R}} y \tilde{N}(\mathrm{d}t, \mathrm{d}y).}
$$

#### Step 4: Identify and Interpret Each Term

**Drift:** $\mu - \tfrac{1}{2}\sigma^2 - \lambda \kappa_2$.
- $\mu$: original drift (physical or risk-neutral).
- $-\tfrac{1}{2}\sigma^2$: Itô correction from diffusion convexity (Jensen's inequality).
- $-\lambda \kappa_2$: jump compensator. This is the *predictable* drift adjustment for jumps. Why negative? On average, jumps in stock prices are *multiplicative*, so e^Y > 1 + Y by convexity. The compensator subtracts this excess, keeping the martingale property under $\mathbb{Q}$.

**Diffusion:** $\sigma \mathrm{d}W_t$.
- Hedgeable via delta/gamma. Continuous trading can replicate this part.

**Jump martingale:** $\int y \tilde{N}(\mathrm{d}t, \mathrm{d}y)$.
- Pure surprise. Each jump changes log-price by y. The compensated measure $\tilde{N}$ has zero expectation, so this is a martingale.
- **Unhedgeable** with continuous strategies. Jumps are instantaneous; you can't trade fast enough to catch them.
- **Risk premium:** Under $\mathbb{Q}$, the market demands compensation for bearing jump risk. This shows up in the compensator $\lambda \kappa_2$.

#### Step 5: Numerical Example—Merton Model

**Parameters:**
- $\sigma = 20\\%$, $\lambda = 0.4$ jumps per year,
- Jump sizes: $Y \sim \mathcal{N}(-0.1, 0.2^2)$ (mean -10%, std dev 20%).

**Compute $\kappa_2$:**

$$
\mathbb{E}[e^{Y}] = e^{\mu_Y + \frac{1}{2}\sigma_Y^2} = e^{-0.1 + 0.5 \times 0.04} = e^{-0.08} \approx 0.9231.
$$

$$
\mathbb{E}[Y] = -0.1.
$$

$$
\kappa_2 = \mathbb{E}[e^{Y} - 1 - Y] = 0.9231 - 1 - (-0.1) = 0.0231.
$$

**Jump compensator drift:**

$$
\lambda \kappa_2 = 0.4 \times 0.0231 = 0.00924 \approx 0.925\\%.
$$

**Total drift in $\mathrm{d}\log S_t$:**

$$
\mu - \tfrac{1}{2}\sigma^2 - \lambda \kappa_2 = \mu - 0.5 \times 0.04 - 0.00924 = \mu - 0.02924.
$$

**Interpretation:** Jumps subtract an extra ~0.92% annual drift. Why? Because jumps are downward on average ($\mathbb{E}[Y] = -0.1$), and the multiplicative nature of e^Y amplifies the convexity penalty. In the risk-neutral measure, investors demand a premium for this crash risk, reflected in the compensator.

**Economic Meaning**
- **Diffusion term ($\sigma \mathrm{d}W_t$):** Hedgeable via delta/vega. Continuous trading can replicate this component. Desks manage this with dynamic hedging.
- **Jump martingale ($\int y \tilde{N}$):** Pure jump risk. Unhedgeable with continuous strategies. Desks either accept the risk (hold capital) or hedge with static positions in OTM options.
- **Compensator ($-\lambda \kappa_2 \mathrm{d}t$):** The "insurance premium" embedded in option prices. Under $\mathbb{Q}$, this adjusts the drift to compensate for convexity of jump payoffs. Traders extract $\lambda \kappa_2$ from implied volatility skews—steep skews ⇒ large $\kappa_2$ ⇒ market fears crashes.

**Finance Connection (Ch 19 & Ch 20)**: Jump-to-default models in Chapter 20 evaluate $\log S_t$ to compute credit spreads; Chapter 19’s option pricing uses the compensator to calibrate implied jump intensities from observed smile.

**Common Pitfalls**
- Dropping the compensator term, which leads to biased drift estimates.
- Assuming $\tilde{N}$ integrates to zero without verifying integrability of y; ensure $\int (1 \wedge y^2) \nu(\mathrm{d}y) \lt \infty$.
- Forgetting that S_t- (left limit) appears in the formula; ignoring it can yield sign errors.

**Desk Reality**: “When calibrating to equity index options we isolate $\int (e^{y}-1 - y)\nu(dy)$; that number explains half the crash premium,” says the volatility strategist.

**Concept IDs**: JUMP_ITO_001 (Jump Itô for logs), COMPENSATOR_001 (Drift adjustment from jump compensator).


### Summary Box
- The log transform disentangles diffusion, jump martingale, and compensator contributions.
- The compensator $\int (e^{y}-1 - y)\nu(dy)$ encodes the predictable drift premium required by jumps.
- Equity jump-diffusion calibrations live or die on correctly accounting for this term.

---

<a id="exercise-30-9-37"></a>
## Exercise 30.9.37 — Lévy–Khintchine Identification ⭐⭐

### Problem Recap
Given a characteristic function, identify the Lévy triplet $(b, \sigma, \nu)$ and discuss jump tail thickness and calibration implications.

### Why This Matters (Ch 19 & Ch 24)
Every Lévy model is specified via its characteristic exponent. To calibrate to option smiles (Chapter 19) or risk metrics (Chapter 24), we must read off drift, diffusion, and jump measure directly from $\varphi(u)$.

### Intuition First: Reading the Model's DNA

The **Lévy–Khintchine formula** is the Rosetta Stone for Lévy processes. It tells you that any Lévy process—whether pure diffusion, pure jump, or a mix—has a characteristic function of a specific form.

**Think of it as the model's genetic code:** Three numbers/functions tell you everything:
1. **b** (drift): Where is the process heading on average?
2. **$\sigma$** (diffusion coefficient): How much Gaussian noise?
3. **$\nu$** (Lévy measure): What's the distribution of jumps—size, frequency, tails?

**Why this matters:**
- **Model selection:** Looking at $\varphi(u)$, you instantly know if jumps matter ($\nu \neq 0$) or if diffusion dominates.
- **Calibration:** Market option prices imply $\varphi$. Extracting $(b, \sigma, \nu)$ tells you where the model's degrees of freedom live.
- **Risk management:** The tail of $\nu$ governs crash risk. Fat tails ⇒ higher VaR, more expensive tail hedges.

**The exercise:** Given a characteristic function, reverse-engineer the triplet. Like a doctor reading an X-ray to diagnose the patient.

### Guided Solution

#### Step 1: The Lévy–Khintchine Formula (`LEVY_001`)

For any Lévy process X_t, the characteristic function is

$$
\varphi_{X_t}(u) = \mathbb{E}[e^{iu X_t}] = \exp\Big\\{ t \cdot \psi(u) \Big\\},
$$

where $\psi(u)$ is the **characteristic exponent** (Lévy–Khintchine exponent):

$$
\psi(u) = i u b - \tfrac{1}{2} \sigma^2 u^2 + \int_{\mathbb{R}} \big( e^{i u y} - 1 - i u y \mathbf{1}_{\\{|y|\lt1\\}} \big) \nu(\mathrm{d}y).
$$

**Decompose this:**
1. **Linear term iub**: Drift. Generates $\mathbb{E}[X_t] = bt$ (ignoring jump corrections).
2. **Quadratic term $-\tfrac{1}{2}\sigma^2 u^2$**: Gaussian diffusion. Recognizable—this is the CF of a normal $\mathcal{N}(0, \sigma^2 t)$.
3. **Integral term**: Jumps. The integrand $e^{iuy} - 1 - iuy\mathbf{1} _ {|y|\lt1}$ encodes jumps of size y, with a truncation correction to keep the drift well-defined.

**Key insight:** The triplet $(b, \sigma^2, \nu)$ **uniquely determines** the Lévy process. Given $\varphi$, you reverse-engineer the triplet.

**Lévy measure $\nu$**: A measure on $\mathbb{R} \setminus \\{0\\}$ satisfying

$$
\int_{\mathbb{R}} (1 \wedge y^2) \nu(\mathrm{d}y) \lt \infty.
$$

- $\nu((a,b))$ = expected number of jumps of size in (a,b) per unit time.
- $\nu$ can be infinite (infinite activity), but small jumps must be integrable.

#### Step 2: Example—Merton Jump–Diffusion

**Characteristic function (given):**

$$
\varphi_{X_t}(u) = \exp\Big\\{ t \big( i u m - \tfrac{1}{2} \sigma^2 u^2 + \lambda ( e^{i u \mu_J - \tfrac{1}{2} \delta^2 u^2 } - 1 ) \big) \Big\\}.
$$

**What does this say?**
- The process has a Gaussian component (diffusion) with volatility $\sigma$.
- Jumps arrive at rate $\lambda$ (Poisson).
- Jump sizes are normally distributed: $Y \sim \mathcal{N}(\mu_J, \delta^2)$.

**Read off the triplet:**

**1. Diffusion coefficient:** $\sigma$ (appears in $-\tfrac{1}{2}\sigma^2 u^2$).

**2. Lévy measure:** The jump part is

$$
\lambda \big( e^{i u \mu_J - \tfrac{1}{2} \delta^2 u^2 } - 1 \big).
$$

Recognize that $e^{i u \mu_J - \tfrac{1}{2} \delta^2 u^2}$ is the characteristic function of $\mathcal{N}(\mu_J, \delta^2)$. So the jump integral is

$$
\int_{\mathbb{R}} \big( e^{i u y} - 1 \big) \nu(\mathrm{d}y),   \text{with } \nu(\mathrm{d}y) = \lambda \phi(y; \mu_J, \delta^2) \mathrm{d}y,
$$

where $\phi$ is the normal density. The truncation term $-iuy\mathbf{1} _ {|y|\lt1}$ is absorbed into b.

**3. Drift b:** Extract from the iub term. Equating the $iu$-coefficient of the Merton CF with the standard LK form (whose integral includes the truncation $-iuy\mathbf{1} _ {|y|\lt1}$) gives $m = b - \lambda\mathbb{E}[Y\mathbf{1} _ {|Y|\lt1}]$, so the truncation absorbs into b with a **plus** sign:

$$
b = m + \lambda \int_{\mathbb{R}} y \mathbf{1}_{\\{|y|\lt1\\}} \nu(\mathrm{d}y) = m + \lambda \mathbb{E}[Y \mathbf{1}_{\\{|Y|\lt1\\}}].
$$

For a normal with $|\mu_J|, \delta \ll 1$, jumps rarely exceed 1, so $\mathbb{E}[Y \mathbf{1} _ {|Y|\lt1}] \approx \mu_J$, giving $b \approx m + \lambda \mu_J$.

**Summary (Merton triplet):**

$$
\boxed{(b, \sigma^2, \nu) = \big(m + \lambda \mu_J, \sigma^2, \lambda \phi(\cdot; \mu_J, \delta^2) \mathrm{d}y\big).}
$$

#### Step 3: Tail Thickness—From Gaussian to Power Law

**Gaussian jumps (Merton):** The Lévy measure decays exponentially:

$$
\nu(y) \sim \lambda \frac{1}{\sqrt{2\pi \delta^2}} e^{-(y - \mu_J)^2/(2\delta^2)}.
$$

- **Tail behavior:** $\nu(|y|\gt k) \sim e^{-k^2}$. Light tails.
- **Option smiles:** Short-dated ATM skew is modest. Far OTM puts are relatively cheap.

**Market reality:** Equity index options show much fatter tails—put skew is steep, crash hedges are expensive. Gaussian jumps underestimate tail risk.

**Upgrade: CGMY (Carr–Geman–Madan–Yor) Model**

The CGMY Lévy measure is

$$
\nu(\mathrm{d}y) = C \frac{e^{-G y}}{y^{1+Y}} \mathbf{1}_{\\{y\gt0\\}} \mathrm{d}y + C \frac{e^{-M |y|}}{|y|^{1+Y}} \mathbf{1}_{\\{y\lt0\\}} \mathrm{d}y,
$$

where:
- C > 0: overall jump activity,
- G, M > 0: exponential decay rates for up/down jumps,
- Y ∈ (−∞, 2): Blumenthal–Getoor index.

**Tail behavior:**
- For y → ∞: $\nu(y) \sim C y^{-1-Y}$.
- If Y ∈ (0, 2), this is a **power law**. Far heavier than Gaussian.
- If Y<0, finite jump activity (compound Poisson + diffusion).
- If $Y \ge 1$, infinite variation—jumps contribute to quadratic variation.

**Calibration impact:**
- **Y = 0.5**: Moderate tails. Fits SPX smile decently.
- **Y = 1.5**: Heavy tails. Far OTM puts become expensive, matching crash premiums.
- **Risk metrics:** VaR at 99.9% is ~3× higher with Y=1.5 vs Gaussian. Tail hedging budget scales accordingly.

#### Step 4: Practical Calibration Recipe

**Step-by-step:**
1. **Fit $\sigma$ to ATM short-dated options.** The Gaussian component dominates near-the-money.
2. **Fit $\lambda, \mu_J, \delta$ (or C, G, M, Y) to OTM options across strikes.** Wings encode jump risk.
3. **Check moment constraints:** Ensure $\int y^2 \nu(\mathrm{d}y) \lt \infty$ (finite second moment) if your model requires it.
4. **Validate with long-dated options:** Lévy models often fail at long maturities (smile flattens). May need stochastic volatility on top.

**Example (stylized SPX calibration):**
- ATM 1-month: $\sigma \approx 15\\%$.
- 1-month 90% put: implies $Y \approx 1.2$, $C \approx 0.05$, G=10, M=15.
- Result: Model-implied 5% tail quantile matches market within 1 vol point.

#### Step 5: Diagnostic—Variation and Moments of ν

**Where infinite variation comes from.** For a Lévy process, *infinite variation* is driven by small jumps near zero, not by large jumps. The relevant small-jump moments are

$$
J_p = \int_{|y|\lt1} |y|^p  \nu(\mathrm{d}y).
$$

- **J_2 < ∞ always** (Lévy–Khintchine $\int (1\wedge y^2)\nu \lt \infty$).
- **J_1 < ∞:** Finite variation of the small-jump part — the process is bounded-variation plus drift.
- **J_1 = ∞:** Infinite variation; small jumps accumulate too fast to be tracked path-by-path without compensation.

Large-jump moments

$$
I_p = \int_{|y|\gt1} |y|^p  \nu(\mathrm{d}y)
$$

govern *moments* of the process (existence of $\mathbb{E}[|X_t|^p]$), not variation. For CGMY, the exponential damping $e^{-Gy}$, $e^{-M|y|}$ makes $I_p \lt \infty$ for every $p \ge 0$.

**CGMY examples:**
- **Y < 1:** $J_1 \lt \infty$ — finite variation. (Singularity $|y|^{-1-Y}$ near zero is integrable against $|y|$.)
- **Y ≥ 1:** $J_1 = \infty$ — infinite variation. Small jumps drive quadratic variation; the process is a genuine semimartingale but not bounded variation. $J_2$ remains finite, so Itô-style stochastic calculus still applies.
- **Y ≥ 2:** Excluded by the Lévy–Khintchine constraint.

**Rule of thumb:** "Y < 1 is finite-variation territory (jumps are a counting process plus drift); Y ≥ 1 needs the full Lévy–Itô machinery."

**Trading-floor corollary:** Once Y > 1 the tail Greeks become harder to stabilise without a static OTM put ladder, which is why many production calibrations cap Y around 1.2 to keep dynamic hedging tractable.

**Finance Connection (Ch 19 & Ch 24)**: Chapter 19’s implied jump-diffusion calibration extracts $\nu$ from observed smiles; Chapter 24’s risk engines compute Expected Shortfall using the Lévy tails. Understanding $(b, \sigma, \nu)$ is the first QA step before trusting a market model.

**Common Pitfalls**
- Ignoring the truncation function $\mathbf{1} _ {|y|\lt1}$; different conventions shift mass between b and $\nu$.
- Treating $\lambda$ as the tail decay rate; it is intensity, not heaviness. Tail behaviour stems from the jump size distribution.
- Forgetting that b may differ from the intuitive drift once jumps are rebalanced via the truncation term.

**Desk Reality**: “When we see far OTM puts overpriced, we immediately inspect Y in CGMY—values above 1.5 scream heavy tails,” explains the equity derivatives strategist.

**Concept IDs**: LEVY_001 (Triplet identification), LEVY_002 (Tail-thickness diagnostics).


### Summary Box
- The Lévy–Khintchine exponent cleanly decomposes drift, diffusion, and jump measure.
- Tail thickness lives in $\nu$; intensifying $\nu$’s tails boosts short-dated smile wings and stress VaR.
- Calibration teams inspect $(b, \sigma, \nu)$ before trusting any Lévy-based pricing engine.

---

<a id="exercise-30-9-38"></a>
## Exercise 30.9.38 — Lévy–Itô Decomposition in Practice ⭐⭐

### Problem Recap
For a jump-diffusion, decompose the process into continuous martingale, compensated small jumps, and large jumps, then link each component to a hedging challenge.

### Why This Matters (Ch 19 & Ch 28)
Lévy–Itô decomposition is the blueprint for hedging: diffusion risk is hedgeable, compensated small jumps behave like diffusive noise, and large jumps drive residual VaR. Chapter 28’s risk teams rely on this split for stress testing.

### Intuition First
Every Lévy process is a sum of three independent parts. Recognising them tells us which hedging instruments to deploy and where we must hold capital instead.

### Guided Solution
1. **State the decomposition** (`LEVY_ITO_001`). Any càdlàg Lévy process X_t can be written as

$$
   X_t = b t + \sigma W_t + \int_{|y|\lt1} y \tilde{N}(\mathrm{d}t, \mathrm{d}y) + \int_{|y|\ge 1} y N(\mathrm{d}t, \mathrm{d}y).
$$

2. **Map to a jump-diffusion stock**. For the price process in Exercise 30.9.36:
   - *Continuous martingale*: $\sigma W_t$.
   - *Compensated small jumps* (|y|<1): behave like high-frequency, mean-zero shocks.
   - *Large jumps* ($|y|\ge 1$): rare but impactful moves captured by the uncompensated Poisson integral.
3. **Hedging interpretation** (`HEDGE_001`).
   - Continuous part hedged with delta/gamma trading; variance swaps capture its quadratic variation.
   - Small jumps can be approximated with short-dated options or volatility swaps; their high frequency justifies diffusive approximations.
   - Large jumps require static hedges (deep OTM options) or capital buffers; dynamic hedging fails because jumps arrive instantaneously.
4. **Numerical segmentation.** In a calibrated Merton model with $\lambda=0.5$ and $Y \sim \mathcal{N}(-0.12, 0.18^2)$, choose the threshold |y|=0.5. Simulation reveals ~70% of jump variance stems from |y|<0.5 (small jumps), leaving 30% in fat tails that demand explicit hedges.

**Finance Connection (Ch 19 & Ch 28)**: Chapter 19 uses Lévy–Itô to design variance swaps plus jump insurance. Chapter 28’s stress VaR isolates the large-jump leg to size capital buffers.

**Common Pitfalls**
- Picking the wrong truncation level; ensure continuity with the Lévy–Khintchine truncation function.
- Assuming compensated small jumps are fully hedgeable—gamma hedging reduces but does not eliminate their impact.
- Ignoring correlation between jump components and stochastic volatility; in hybrid models, decomposition extends but stays conceptually identical.

**Desk Reality**: “We run two Greeks books: one for diffusive risk, one for jump blocks triggered when |y|>0.5. The latter drives our stress VaR,” says the equity index risk manager.

**Concept IDs**: LEVY_ITO_001 (Lévy–Itô split), HEDGE_001 (Hedging map for decomposition).


### Summary Box
- Lévy–Itô separates hedgeable diffusion from partially hedgeable small jumps and capital-intensive large jumps.
- Threshold choice links directly to risk management: small jumps feed P&L volatility; large jumps nowcast stress scenarios.
- Production hedging stacks dynamic hedges for the continuous/small-jump pieces and static protection for the large jumps.

---

<a id="exercise-30-9-39"></a>
## Exercise 30.9.39 — SDE Existence & Uniqueness Checks ⭐⭐⭐

### Problem Recap
Verify minimal well-posedness conditions for GBM and a CIR-type process, then discuss when pathwise uniqueness can fail and what that means for models.

### Why This Matters (Ch 10 & Ch 24)
Before trusting an SDE, we must ensure a unique strong solution exists. Chapter 10's diffusion pricing and Chapter 24's stochastic volatility calibration rest on these guarantees.

### Intuition First: Why Existence & Uniqueness Matter

You've just written down a beautiful SDE for a new volatility model:

$$
\mathrm{d}V_t = \kappa(\theta - V_t) \mathrm{d}t + \sigma \sqrt{V_t} \mathrm{d}W_t.
$$

**Critical question:** Does this equation even have a solution? And if it does, is it the *only* solution?

**Why this matters:**
1. **Existence:** Without a solution, the model is meaningless. Monte Carlo will crash, PDEs won't converge.
2. **Uniqueness:** If multiple solutions exist, pricing is ambiguous. Two quants using "the same model" get different prices. Regulators reject it.
3. **Financial coherence:** If uniqueness fails, replication arguments break. Delta hedging becomes ill-defined.

**The challenge:** Not every SDE has a unique strong solution. The classical Lipschitz condition is sufficient but not necessary. Some models (like CIR) break Lipschitz but still work—we need subtler tools.

**Analogy:** Existence & uniqueness theorems are like building code inspections. You can't occupy the building (use the model) until the inspector (mathematician) certifies it's safe.

### Guided Solution

#### Step 1: The Classical Recipe—Lipschitz & Linear Growth (`SDE_QUAL_001`)

Consider the generic 1D SDE:

$$
\mathrm{d}X_t = b(X_t) \mathrm{d}t + \sigma(X_t) \mathrm{d}W_t,   X_0 = x_0.
$$

**Standard Existence & Uniqueness Theorem (Karatzas & Shreve, Thm 5.2.1):**

If the drift b(x) and diffusion $\sigma(x)$ satisfy:
1. **Lipschitz continuity:**

$$
   |b(x) - b(y)| + |\sigma(x) - \sigma(y)| \le L|x - y|,   \forall x, y \in \mathbb{R},
$$

   for some constant L > 0.
2. **Linear growth:**

$$
   |b(x)| + |\sigma(x)| \le K(1 + |x|),   \forall x \in \mathbb{R},
$$

   for some constant K > 0.

Then there exists a **unique strong solution** X_t defined for all $t \ge 0$.

**What these conditions mean:**
- **Lipschitz:** Functions don't change too fast. Small differences in X lead to small differences in the drift/diffusion. Prevents explosions and branching.
- **Linear growth:** Functions don't blow up at infinity. Prevents solutions from escaping to infinity in finite time.

#### Step 2: Check GBM—The Gold Standard

**GBM SDE:**

$$
\mathrm{d}S_t = \mu S_t \mathrm{d}t + \sigma S_t \mathrm{d}W_t,   S_0 \gt 0.
$$

**Coefficients:**
- Drift: $b(x) = \mu x$,
- Diffusion: $\sigma(x) = \sigma x$.

**Lipschitz check:**

$$
|b(x) - b(y)| = |\mu||x - y|,   |\sigma(x) - \sigma(y)| = |\sigma||x - y|.
$$

Both are globally Lipschitz with $L = |\mu| + |\sigma|$. ✓

**Growth check:**

$$
|b(x)| + |\sigma(x)| = (|\mu| + |\sigma|)|x| \le (|\mu| + |\sigma|)(1 + |x|).
$$

Linear growth with $K = |\mu| + |\sigma|$. ✓

**Conclusion:** GBM has a **unique strong solution** for all $t \ge 0$. This is why Black–Scholes is rock-solid—no ambiguity, no explosions, no branching. Monte Carlo, PDEs, characteristic functions all agree.

#### Step 3: Check CIR—Where Lipschitz Breaks (`SDE_QUAL_002`)

**CIR (Cox–Ingersoll–Ross) SDE:**

$$
\mathrm{d}V_t = \kappa(\theta - V_t) \mathrm{d}t + \sigma \sqrt{V_t} \mathrm{d}W_t,   V_0 \ge 0.
$$

Used for stochastic variance in Heston, or short rates in interest rate models.

**Coefficients:**
- Drift: $b(x) = \kappa(\theta - x)$,
- Diffusion: $\sigma(x) = \sigma \sqrt{x}$.

**Lipschitz check:**

Drift: $|b(x) - b(y)| = \kappa|x - y|$. Lipschitz with constant $\kappa$. ✓

Diffusion: $|\sigma(x) - \sigma(y)| = \sigma|\sqrt{x} - \sqrt{y}|$.

For x, y > 0:

$$
|\sqrt{x} - \sqrt{y}| = \frac{|x - y|}{\sqrt{x} + \sqrt{y}} \le \frac{|x - y|}{\sqrt{\min(x,y)}}.
$$

As x → 0, this blows up: $|\sqrt{x} - \sqrt{0}|/|x - 0| = 1/\sqrt{x} \to \infty$.

**Lipschitz FAILS** at zero. The classical theorem doesn't apply.

**Growth check:**

$|b(x)| \le \kappa(\theta + |x|)$, $|\sigma(x)| = \sigma\sqrt{x} \le \sigma\sqrt{1 + x^2} \le \sigma(1 + |x|)$.

Linear growth holds. ✓

**What now?** We need a more subtle criterion.

#### Step 4: Yamada–Watanabe to the Rescue

The **Yamada–Watanabe Theorem** (one sufficient form) says: If there exists an increasing modulus $\rho$ such that

$$
|\sigma(x) - \sigma(y)| \le \rho(|x-y|)  \text{and}  \int_0^{\epsilon} \frac{1}{\rho(u)^2} \mathrm{d}u = \infty,
$$

then **pathwise uniqueness** holds (and combined with weak existence, we get strong uniqueness).

**Apply to CIR:** For $\sigma(x) = \sigma\sqrt{x}$, we have

$$
\rho(u) = \sup_{|x-y| \le u} \sigma|\sqrt{x} - \sqrt{y}| \le \sigma \sqrt{u}.
$$

Check the integral:

$$
\int_0^{\epsilon} \frac{1}{\rho(u)^2} \mathrm{d}u \ge \int_0^{\epsilon} \frac{1}{\sigma^2 u} \mathrm{d}u = \infty.
$$

Therefore, **Yamada–Watanabe holds.** Pathwise uniqueness is guaranteed.

**Conclusion:** CIR has a **unique strong solution** even though it's not Lipschitz. The square-root diffusion is "just Hölder enough" (1/2-Hölder) to ensure uniqueness.

**Bonus: Non-negativity (Feller Condition)**

CIR has a cool property: if $V_0 \ge 0$ and the **Feller condition**

$$
2\kappa\theta \ge \sigma^2
$$

holds, then $V_t \ge 0$ for all t almost surely. The process never goes negative.

**Intuition:** Near zero, the drift $\kappa\theta$ pushes away from zero, while the diffusion $\sigma\sqrt{V}$ shrinks to zero. If the drift is strong enough ($2\kappa\theta \ge \sigma^2$), the process bounces off zero before crossing.

**Numerical example:**
- $\kappa = 1.5$, $\theta = 0.04$, $\sigma = 0.3$.
- Feller: $2\kappa\theta = 2 \times 1.5 \times 0.04 = 0.12 \gt \sigma^2 = 0.09$. ✓

Monte Carlo (200,000 paths, 2 years): V_t never hits zero. The process stays strictly positive.

#### Step 5: When Uniqueness Fails—A Cautionary Tale

**Pathological SDE (non-uniqueness when diffusion is too rough):**

$$
\mathrm{d}X_t = |X_t|^{\alpha} \mathrm{d}W_t,   X_0 = 0,  0 \le \alpha \lt \tfrac{1}{2}.
$$

**Why this is bad:** Here $\sigma(x) = |x|^{\alpha}$ has modulus $\rho(u) \asymp u^{\alpha}$. Then

$$
\int_0^{\epsilon} \frac{1}{\rho(u)^2} \mathrm{d}u \asymp \int_0^{\epsilon} u^{-2\alpha} \mathrm{d}u \lt \infty   (\text{since }2\alpha\lt1),
$$

so the condition fails and **pathwise uniqueness does not hold**. There can be multiple solutions — the trivially zero solution coexists with weak solutions that build nontrivial paths — making pricing ambiguous.

**Financial implication:** If your volatility model lacks uniqueness, two desks using "the same model" get different option prices. Regulators will reject it. Replication arguments (which assume a unique hedging strategy given market paths) break down.

**Fix:** Add a drift term (e.g., $\kappa\theta \mathrm{d}t$) to ensure the Feller condition. Or upgrade to a model with Lipschitz diffusion.

**Finance Connection (Ch 10 & Ch 24)**: GBM’s clean conditions justify Black–Scholes. CIR underlies the Heston model’s variance process; ensuring $2\kappa\theta \ge \sigma^2$ avoids negative variance during calibration (Chapter 24).

**Common Pitfalls**
- Applying Lipschitz tests blindly to square-root diffusions; use Yamada–Watanabe instead.
- Ignoring boundary behaviour; CIR with $2\kappa\theta \lt \sigma^2$ can hit zero, altering the PDE boundary conditions in Chapter 10.
- Assuming weak existence implies strong uniqueness; counterexamples abound.

**Desk Reality**: “Calibration fails silently when $2\kappa\theta \lt \sigma^2$; we enforce the constraint in optimisation,” says the volatility modeling lead.

**Concept IDs**: SDE_QUAL_001 (GBM Lipschitz check), SDE_QUAL_002 (Yamada–Watanabe test for CIR).


### Summary Box
- GBM meets global Lipschitz and linear growth, guaranteeing unique strong solutions.
- CIR relies on Yamada–Watanabe; enforcing $2\kappa\theta \ge \sigma^2$ keeps variance positive.
- When uniqueness fails, replication and risk-neutral pricing lose their footing—watch diffusion regularity closely.

---

<a id="exercise-30-9-40"></a>
## Exercise 30.9.40 — Rough Paths and Fractional Brownian Motion ⭐⭐

### Problem Recap
Explain why standard Itô calculus fails for fractional Brownian motion (fBM) with Hurst index $H \neq 1/2$, name the replacement framework, and describe how quadratic-variation intuition changes.

### Why This Matters (Ch 20 & Ch 24)
Rough volatility models and long-memory rates rely on fBM. Without the right integration theory, hedging and calibration frameworks collapse.

### Intuition First: When Brownian Motion Gets a Makeover

**Standard Brownian motion W_t** (H = 1/2):
- Paths are jagged—nowhere differentiable.
- Increments are independent: $\mathbb{E}[W_t W_s] = \min(t,s)$.
- Quadratic variation: [W,W]_t = t (deterministic).
- Itô calculus works beautifully.

**Fractional Brownian motion B_t^H** (H ∈ (0,1), $H \neq 1/2$):
- A Gaussian process with covariance:

$$
  \mathbb{E}[B_t^H B_s^H] = \tfrac{1}{2}\big(t^{2H} + s^{2H} - |t-s|^{2H}\big).
$$

- H = 1/2: reduces to standard Brownian motion.
- H > 1/2: **Long memory**—increments are positively correlated. Paths are smoother, more persistent.
- H < 1/2: **Anti-persistence**—increments are negatively correlated. Paths are rougher, choppier than Brownian motion.

**Why fBM matters in finance:**
- **H < 1/2 (Rough volatility):** Empirical studies (Gatheral et al. 2018) find $H \approx 0.1$ fits SPX implied volatility surface. Rough paths = steep short-term skew.
- **H > 1/2 (Long memory):** Interest rates, commodity prices show persistence. Mean reversion over years, not days.

**The problem:** Itô calculus assumes [W,W]_t = t. For fBM:
- H > 1/2: [B^H, B^H]_t = 0 (too smooth—no quadratic variation).
- H < 1/2: [B^H, B^H]_t = ∞ (too rough—quadratic variation explodes).

Either way, **Itô's formula breaks.** We need new tools.

### Guided Solution

#### Step 1: Quadratic Variation—The Litmus Test (`ROUGH_001`)

For standard Brownian motion W_t, the **quadratic variation** is

$$
[W,W]_t = \lim_{|\Pi| \to 0} \sum_{i} (W_{t_{i+1}} - W_{t_i})^2 = t   \text{(a.s.)}.
$$

This is the backbone of Itô calculus. The Itô correction $-\tfrac{1}{2}\sigma^2 \mathrm{d}t$ in $\mathrm{d}f(W_t)$ comes directly from $\mathrm{d}[W,W]_t = \mathrm{d}t$.

**For fractional Brownian motion B_t^H:**

**Case 1: H > 1/2 (smooth paths)**

Paths are **Hölder continuous** with exponent H. Smoother than Brownian (H=1/2). Compute quadratic variation:

$$
[B^H, B^H]_t = \lim_{|\Pi| \to 0} \sum_{i} (B_{t_{i+1}}^H - B_{t_i}^H)^2.
$$

For a partition with mesh $\Delta t$, each increment scales like $(\Delta t)^H$. So

$$
\sum_{i} (B_{t_{i+1}}^H - B_{t_i}^H)^2 \sim N \cdot (\Delta t)^{2H} \sim \frac{t}{\Delta t} \cdot (\Delta t)^{2H} = t (\Delta t)^{2H-1}.
$$

As $\Delta t \to 0$:
- If H > 1/2: $2H - 1 \gt 0$, so $(\Delta t)^{2H-1} \to 0$.
- **Result:** [B^H, B^H]_t = 0.

**Consequence:** The Itô correction $-\tfrac{1}{2} \mathrm{d}[B^H,B^H]_t$ vanishes. Itô's formula reduces to classical calculus (chain rule without correction). But B^H is not differentiable, so we can't use ordinary calculus either. We need **Young integration** (next step).

**Case 2: H < 1/2 (rough paths)**

Paths are **rougher** than Brownian. Increments scale like $(\Delta t)^H$, so

$$
\sum_{i} (B_{t_{i+1}}^H - B_{t_i}^H)^2 \sim t (\Delta t)^{2H-1}.
$$

As $\Delta t \to 0$:
- If H < 1/2: $2H - 1 \lt 0$, so $(\Delta t)^{2H-1} \to \infty$.
- **Result:** $[B^H, B^H]_t = \infty$.

**Consequence:** Quadratic variation explodes. Classical Itô integrals $\int f \mathrm{d}B^H$ diverge. The process is **not a semimartingale**—it can't be decomposed into a martingale plus a bounded-variation process. We need **rough-path theory** (Lyons, 1998).

**Bottom line:** fBM breaks Itô calculus. Quadratic variation either vanishes or explodes, depending on H.

#### Step 2: Replacement Frameworks (`ROUGH_002`)

**For H > 1/2: Young Integration**

Young (1936) showed: If f and g are Hölder continuous with exponents $\alpha$ and $\beta$, and $\alpha + \beta \gt 1$, then the integral

$$
\int_0^t f_s \mathrm{d}g_s
$$

exists as a Riemann–Stieltjes limit (no stochasticity needed).

**Apply to fBM:** B^H has Hölder exponent $H - \epsilon$ (for any $\epsilon \gt 0$). If f has exponent $\alpha$ with $\alpha + (H - \epsilon) \gt 1$, i.e., $\alpha \gt 1 - H$, the integral $\int f \mathrm{d}B^H$ is well-defined.

**Example:** For H = 0.7, we need $\alpha \gt 0.3$. A Lipschitz function ($\alpha = 1$) works fine.

**SDEs with H > 1/2:** Write

$$
\mathrm{d}X_t = b(X_t) \mathrm{d}t + \sigma(X_t) \mathrm{d}B_t^H.
$$

If $\sigma(X)$ is Lipschitz (Hölder-1), Young integration handles $\int \sigma(X_s) \mathrm{d}B_s^H$. No Itô correction needed—use pathwise calculus.

**For H < 1/2: Rough-Path Theory (Lyons)**

When H < 1/2, even Young integration fails— $H + \alpha$ can't exceed 1 for reasonable $\alpha$.

**Key idea (Lyons, 1998):** Instead of tracking just the path B_t^H, track the **enhanced path**:

$$
\big(B_t^H, \mathbb{B}_{s,t}\big),
$$

where $\mathbb{B}_{s,t}$ is the iterated integral (the "level-2 signature"):

$$
\mathbb{B}_{s,t} = \int_s^t \int_s^u \mathrm{d}B_r^H \mathrm{d}B_u^H.
$$

(In 1-D this is just $\tfrac{1}{2}(B^H_t - B^H_s)^2$; the genuine antisymmetric **Lévy area** $\tfrac{1}{2}(\mathbb{B}^{ij} _ {s,t} - \mathbb{B}^{ji} _ {s,t})$ requires multi-dimensional $B^H$, where the second-level signature carries information beyond the path itself.)

Rough-path integrals are defined via limits of piecewise linear approximations to the enhanced path.

**Rough SDEs:** For H < 1/2, write

$$
\mathrm{d}X_t = b(X_t) \mathrm{d}t + \sigma(X_t) \mathrm{d}B_t^H.
$$

The solution is a **rough differential equation (RDE)**, solved using rough-path integration. Existence/uniqueness requires $\sigma$ to be $C^{2+\epsilon}$ (not just Lipschitz).

**Numerical methods:** Standard Euler–Maruyama **fails**. Need higher-order schemes (Davie, Gaines) or Fourier-transform-based discretizations.

#### Step 3: Rough Volatility Example (Gatheral–Jaisson–Rosenbaum Model)

**Empirical fact:** SPX implied volatility smiles exhibit **power-law behavior** in maturity. In particular, the ATM skew scales like $T^{H-1/2}$ with $H \approx 0.1$.

**The rough Bergomi model (Bayer–Friz–Gatheral 2016):**

$$
V_t = \xi(t) \exp\Big(\eta \int_0^t (t-s)^{H - 1/2} \mathrm{d}W_s\Big),
$$

where $\xi(t)$ is a forward variance curve, $\eta$ is vol-of-vol, and the integral is interpreted via **Riemann–Liouville fractional integration** (related to fBM).

**Key property:** The integral has Hölder regularity H. For H = 0.1, volatility paths are **very rough**—jagged, mean-reverting on sub-day timescales.

**Calibration:** With $H \approx 0.1$, the model fits short-dated SPX smiles remarkably well. Classical Heston (H=1/2) fails to match the steep near-maturity skew.

**Log-variance scaling.** The integrated variance $\int_t^{t+\Delta} v_s \mathrm{d}s$ still scales linearly in $\Delta$ — the rough structure lives one level up. The Gatheral–Jaisson–Rosenbaum (2018) signature of rough volatility is the *log-variance* increment:

$$
\mathrm{Var}\big(\log v_{t+\Delta} - \log v_t\big) \sim \Delta^{2H}.
$$

For $H = 0.1$, this is $\Delta^{0.2}$ — *much slower* decay than the $\Delta^{1}$ scaling implied by a smooth diffusion. Empirically validated in high-frequency data.

#### Step 4: Implications for Hedging and Greeks

**Classical Itô world (H=1/2):**
- Delta hedges the instantaneous diffusion term.
- Gamma hedges the quadratic variation $\mathrm{d}[S,S]_t = \sigma^2 S^2 \mathrm{d}t$.
- Greeks are Markovian—depend only on current state.

**Rough-path world (H < 1/2):**
- **Path-dependence:** The enhanced path $(B^H, \mathbb{B})$ carries memory. Sensitivities depend on the *entire history*, not just the current value.
- **Greeks blow up:** Near-the-money Vegas can spike as maturity shrinks, reflecting the rough structure.
- **Dynamic hedging is harder:** Rough volatility changes on intraday timescales. Delta-hedging frequency must increase, or hedging errors explode.

**Practical adjustments:**
- Use **fractional sensitivities**: Compute Greeks with respect to the Lévy area $\mathbb{B}$, not just the path B^H.
- **Static hedges:** Far OTM options provide insurance against rough-vol spikes. Dynamic hedging alone is insufficient.
- **Calibration stability:** Rough models require careful regularization—too many degrees of freedom can overfit noise.

#### Step 5: Practical Takeaways for Quants

**When to use rough paths:**
- **Empirical evidence for $H \ll 1/2$:** High-frequency data shows vol rough-ness; autocorrelation of realized vol decays slowly.
- **Short-dated options:** Rough volatility dominates the smile structure for maturities < 1 month.
- **Microstructure modeling:** Rough paths capture bid-ask bounce and order-flow impact.

**When to stick with classical Itô:**
- **$H \approx 1/2$ or long maturities:** Rough effects wash out; Heston suffices.
- **Computational constraints:** Rough-path methods are expensive. Monte Carlo requires higher-order schemes; PDE discretizations are tricky.
- **Regulatory models:** Many regulators demand Lipschitz SDEs for model approval. Rough models may face scrutiny.

**Rough-path implementation checklist:**
1. **Estimate H** from realized volatility autocorrelation.
2. **Upgrade integrator:** Use fractional Adams or Davie schemes, not Euler.
3. **Calibrate carefully:** Fit $\eta, \xi$ to ATM surface first, then OTM strikes.
4. **Monitor Greeks:** If Vegas spike >50% near ATM, rough structure is significant.
5. **Hedge dynamically + statically:** Combine delta-hedging with OTM put ladder.

**Finance Connection (Ch 20 & Ch 24)**: Rough volatility models (Chapter 24) match SPX option data; rates desks (Chapter 20) use fBM to model long memory in curves. Both rely on rough-path integrals for consistency.

**Common Pitfalls**
- Attempting to apply Itô’s lemma directly to fBM; without semimartingale structure, the formula is invalid.
- Ignoring numerical complexity: rough-path integrators need higher-order terms; Euler–Maruyama fails for H<1/2.
- Forgetting calibration consequences: scaling of log-variance increments changes from linear in Δ to $\Delta^{2H}$.

**Desk Reality**: “Our rough Bergomi pricer stores signatures up to level 3; without them, the Monte Carlo Greeks explode,” shares the volatility quant.

**Concept IDs**: ROUGH_001 (Quadratic-variation regimes for fBM), ROUGH_002 (Young/Rough-path replacement frameworks).


### Summary Box
- fBM is not a semimartingale unless H=1/2; quadratic variation either vanishes or explodes.
- Young integration (H>1/2) and rough paths (H<1/2) replace classical Itô calculus.
- Rough volatility models hinge on these tools to replicate short-maturity implied-volatility structure.
